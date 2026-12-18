import { betterAuth, APIError } from "better-auth";
import { nextCookies } from "better-auth/next-js";
import { emailOTP } from "better-auth/plugins";
import { Pool } from "pg";
import { SCHOOL } from "@/config/school";
import { isValidEmail } from "@/lib/session";
import { sendOtpMail } from "@/lib/otp-mailer";
import { getRuntimeDatabaseUrl } from "@/lib/db-url";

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
  try {
    await sendOtpMail(normalized, otp);
  } catch {
    throw new APIError("INTERNAL_SERVER_ERROR", {
      message: "Failed to send verification code email.",
    });
  }
}

let cachedPool: Pool | null = null;
function getPgPool(): Pool | undefined {
  const url = getRuntimeDatabaseUrl() ?? "";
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
