import nodemailer from "nodemailer";
import { SCHOOL } from "@/config/school";

export const DEFAULT_EMAIL_FROM = "Pilar Compass <pilarcompass@gmail.com>";

export type SmtpConfig = {
  host: string;
  port: number;
  secure: boolean;
  auth: { user: string; pass: string };
};

/** Returns null when SMTP_USER or SMTP_PASS is missing. */
export function readSmtpConfig(env: Record<string, string | undefined> = process.env): SmtpConfig | null {
  const user = env.SMTP_USER?.trim();
  const pass = env.SMTP_PASS;
  if (!user || !pass) return null;
  const port = Number(env.SMTP_PORT?.trim() || "465");
  return {
    host: env.SMTP_HOST?.trim() || "smtp.gmail.com",
    port: Number.isFinite(port) ? port : 465,
    secure: (Number.isFinite(port) ? port : 465) === 465,
    auth: { user, pass },
  };
}

export function otpSender(env: Record<string, string | undefined> = process.env): string {
  return env.AUTH_EMAIL_FROM?.trim() || DEFAULT_EMAIL_FROM;
}

export function buildOtpMessage(to: string, otp: string, from = otpSender()) {
  return {
    from,
    to,
    subject: `Kode masuk ${SCHOOL.productName}: ${otp}`,
    text: [
      `Kode verifikasi ${SCHOOL.productName} kamu adalah: ${otp}`,
      "",
      "Kode ini berlaku selama 5 menit. Jangan bagikan kode ini kepada siapa pun.",
      "Jika kamu tidak meminta kode ini, abaikan email ini.",
    ].join("\n"),
    html: `
      <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; max-width: 480px; margin: 0 auto; padding: 24px; color: #111827;">
        <p style="font-size: 13px; text-transform: uppercase; letter-spacing: 0.08em; color: #6b7280; margin: 0 0 8px;">${SCHOOL.name}</p>
        <h1 style="font-size: 20px; margin: 0 0 16px;">Kode masuk ${SCHOOL.productName}</h1>
        <p style="font-size: 15px; line-height: 1.5; margin: 0 0 20px;">Gunakan kode 6 digit di bawah ini untuk masuk ke akun <strong>${to}</strong>:</p>
        <div style="font-size: 32px; font-weight: 700; letter-spacing: 0.25em; background: #f3f4f6; border-radius: 10px; padding: 16px 20px; text-align: center; margin: 0 0 20px;">${otp}</div>
        <p style="font-size: 13px; color: #6b7280; margin: 0;">Kode berlaku selama 5 menit. Jangan bagikan kode ini kepada siapa pun.</p>
      </div>
    `,
  };
}

export type MailTransport = { sendMail: (msg: ReturnType<typeof buildOtpMessage>) => Promise<unknown> };

/**
 * Send a 6-digit sign-in code over SMTP (Gmail by default).
 * Without SMTP credentials: logs the code in development, throws in production.
 */
export async function sendOtpMail(
  to: string,
  otp: string,
  createTransport: (cfg: SmtpConfig) => MailTransport = (cfg) => nodemailer.createTransport(cfg),
): Promise<void> {
  const cfg = readSmtpConfig();
  if (!cfg) {
    if (process.env.NODE_ENV === "production") {
      throw new Error("SMTP_USER and SMTP_PASS are not configured.");
    }
    console.info(`[dev-otp] ${to} -> ${otp}`);
    return;
  }
  await createTransport(cfg).sendMail(buildOtpMessage(to, otp));
}
