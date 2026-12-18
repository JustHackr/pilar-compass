import { afterEach, describe, expect, it, vi } from "vitest";
import { buildOtpMessage, DEFAULT_EMAIL_FROM, readSmtpConfig, sendOtpMail } from "./otp-mailer";

afterEach(() => {
  vi.unstubAllEnvs();
});

describe("SMTP OTP mailer", () => {
  it("defaults to Gmail SMTP on port 465 with TLS", () => {
    expect(readSmtpConfig({ SMTP_USER: "sender@gmail.com", SMTP_PASS: "app-pass" })).toEqual({
      host: "smtp.gmail.com",
      port: 465,
      secure: true,
      auth: { user: "sender@gmail.com", pass: "app-pass" },
    });
  });

  it("honours SMTP_HOST/SMTP_PORT and disables implicit TLS off port 465", () => {
    const cfg = readSmtpConfig({
      SMTP_HOST: "smtp.example.com",
      SMTP_PORT: "587",
      SMTP_USER: "u",
      SMTP_PASS: "p",
    });
    expect(cfg).toMatchObject({ host: "smtp.example.com", port: 587, secure: false });
  });

  it("returns null when credentials are missing", () => {
    expect(readSmtpConfig({})).toBeNull();
    expect(readSmtpConfig({ SMTP_USER: "u" })).toBeNull();
  });

  it("sends from AUTH_EMAIL_FROM or the default Gmail sender", async () => {
    vi.stubEnv("SMTP_USER", "sender@gmail.com");
    vi.stubEnv("SMTP_PASS", "app-pass");
    vi.stubEnv("AUTH_EMAIL_FROM", "");
    const sent: ReturnType<typeof buildOtpMessage>[] = [];
    const fake = () => ({ sendMail: async (m: ReturnType<typeof buildOtpMessage>) => void sent.push(m) });

    await sendOtpMail("ada@pilar.sch.id", "123456", fake);
    expect(sent[0].from).toBe(DEFAULT_EMAIL_FROM);
    expect(sent[0].to).toBe("ada@pilar.sch.id");
    expect(sent[0].subject).toContain("123456");

    vi.stubEnv("AUTH_EMAIL_FROM", "Pilar Compass <custom@example.com>");
    await sendOtpMail("ada@pilar.sch.id", "654321", fake);
    expect(sent[1].from).toBe("Pilar Compass <custom@example.com>");
  });

  it("does not send in production when SMTP is not configured", async () => {
    vi.stubEnv("SMTP_USER", "");
    vi.stubEnv("SMTP_PASS", "");
    vi.stubEnv("NODE_ENV", "production");
    const create = vi.fn();
    await expect(sendOtpMail("ada@pilar.sch.id", "123456", create)).rejects.toThrow();
    expect(create).not.toHaveBeenCalled();
  });
});
