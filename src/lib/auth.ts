import { betterAuth, APIError } from "better-auth";
import { nextCookies } from "better-auth/next-js";
import { emailOTP } from "better-auth/plugins";
import { Pool } from "pg";
import { Resend } from "resend";
import { SCHOOL } from "@/config/school";
import { isValidEmail } from "@/lib/session";

const DEFAULT_EMAIL_FROM = "Pilar Compass <pilarcompass@radr.nxtdev.xyz>";

export function getAdminEmailSet(): Set<string> {
  const raw = process.env.ADMIN_EMAILS ?? "";
  return new Set(
    raw
      .split(",")
      .map((s) => s.trim().toLowerCase())
      .filter((s) => s.length > 0 && isValidEmail(s)),
  );
}

export function isConfiguredAdminEmail(email: string | null | undefined): boolean {
  const key = (email ?? "").toLowerCase().trim();
  if (!key) return false;
  return getAdminEmailSet().has(key);
}

export function assertAllowedSchoolEmail(email: string): string {
  const normalized = email.toLowerCase().trim();
  if (!isValidEmail(normalized)) {
    throw new APIError("FORBIDDEN", {
      message: `Hanya akun @${SCHOOL.emailDomain} yang dapat masuk ke ${SCHOOL.productName}.`,
    });
  }
  return normalized;
}

async function sendOtpEmail(email: string, otp: string): Promise<void> {
  const normalized = assertAllowedSchoolEmail(email);
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.AUTH_EMAIL_FROM || DEFAULT_EMAIL_FROM;

  if (!apiKey) {
    if (process.env.NODE_ENV === "production") {
      throw new APIError("INTERNAL_SERVER_ERROR", {
        message: "Email authentication provider is not configured.",
      });
    }
    console.info(`[dev-otp] ${normalized} -> ${otp}`);
    return;
  }

  const resend = new Resend(apiKey);
  const { error } = await resend.emails.send({
    from,
    to: [normalized],
    subject: `Kode masuk ${SCHOOL.productName}: ${otp}`,
    text: [
      `Kode verifikasi ${SCHOOL.productName} kamu adalah: ${otp}`,
      "",
      "Kode ini berlaku selama 5 menit. Jangan bagikan kode ini kepada siapa pun.",
      `Jika kamu tidak meminta kode ini, abaikan email ini.`,
    ].join("\n"),
    html: `
      <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; max-width: 480px; margin: 0 auto; padding: 24px; color: #111827;">
        <p style="font-size: 13px; text-transform: uppercase; letter-spacing: 0.08em; color: #6b7280; margin: 0 0 8px;">${SCHOOL.name}</p>
        <h1 style="font-size: 20px; margin: 0 0 16px;">Kode masuk ${SCHOOL.productName}</h1>
        <p style="font-size: 15px; line-height: 1.5; margin: 0 0 20px;">Gunakan kode 6 digit di bawah ini untuk masuk ke akun <strong>${normalized}</strong>:</p>
        <div style="font-size: 32px; font-weight: 700; letter-spacing: 0.25em; background: #f3f4f6; border-radius: 10px; padding: 16px 20px; text-align: center; margin: 0 0 20px;">${otp}</div>
        <p style="font-size: 13px; color: #6b7280; margin: 0;">Kode berlaku selama 5 menit. Jangan bagikan kode ini kepada siapa pun.</p>
      </div>
    `,
  });

  if (error) {
    throw new APIError("INTERNAL_SERVER_ERROR", {
      message: "Failed to send verification code email.",
    });
  }
}

let cachedPool: Pool | null = null;
function getPgPool(): Pool | undefined {
  const url = process.env.DATABASE_URL ?? "";
  if (!url.startsWith("postgres://") && !url.startsWith("postgresql://")) {
    return undefined;
  }
  if (!cachedPool) {
    cachedPool = new Pool({
      connectionString: url,
      max: 5,
    });
  }
  return cachedPool;
}

function resolveBaseUrl(): string {
  if (process.env.BETTER_AUTH_URL) return process.env.BETTER_AUTH_URL;
  if (process.env.VERCEL_URL) return `https://${process.env.VERCEL_URL}`;
  return "http://localhost:3000";
}

function resolveSecret(): string {
  if (process.env.BETTER_AUTH_SECRET) return process.env.BETTER_AUTH_SECRET;
  // Build-time / local dev fallback so `next build` never crashes when runtime secrets are unset.
  // In production runtime, BETTER_AUTH_SECRET must be configured in Vercel env vars.
  return "pilar-compass-build-placeholder-secret-32chars";
}

const isProd = process.env.NODE_ENV === "production";
const googleClientId = process.env.GOOGLE_CLIENT_ID;
const googleClientSecret = process.env.GOOGLE_CLIENT_SECRET;

export const auth = betterAuth({
  appName: SCHOOL.productName,
  baseURL: resolveBaseUrl(),
  secret: resolveSecret(),
  ...(getPgPool() ? { database: getPgPool() } : {}),
  user: {
    additionalFields: {
      role: {
        type: "string",
        required: false,
        defaultValue: "student",
        input: false,
      },
    },
  },
  ...(googleClientId && googleClientSecret
    ? {
        socialProviders: {
          google: {
            clientId: googleClientId,
            clientSecret: googleClientSecret,
            hd: SCHOOL.emailDomain,
            prompt: "select_account",
          },
        },
      }
    : {}),
  databaseHooks: {
    user: {
      create: {
        before: async (user) => {
          const email = assertAllowedSchoolEmail(user.email);
          const role = isConfiguredAdminEmail(email) ? "admin" : "student";
          return {
            data: {
              ...user,
              email,
              role,
            },
          };
        },
      },
    },
    session: {
      create: {
        before: async (session) => {
          return { data: session };
        },
      },
    },
  },
  rateLimit: {
    enabled: true,
    window: 60,
    max: 30,
    customRules: {
      "/email-otp/send-verification-otp": { window: 60, max: 5 },
      "/sign-in/email-otp": { window: 60, max: 10 },
    },
  },
  advanced: {
    useSecureCookies: isProd,
    defaultCookieAttributes: {
      httpOnly: true,
      sameSite: "lax",
      secure: isProd,
    },
  },
  plugins: [
    emailOTP({
      otpLength: 6,
      expiresIn: 300,
      allowedAttempts: 5,
      sendVerificationOTP: async ({ email, otp }) => {
        await sendOtpEmail(email, otp);
      },
    }),
    nextCookies(),
  ],
});

export type AuthSession = typeof auth.$Infer.Session;
