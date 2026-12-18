"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { SCHOOL } from "@/config/school";
import { authClient } from "@/lib/auth-client";
import { isValidEmail, unlockSession } from "@/lib/session";
import { isTkaOnboarded, markTkaOnboarded } from "@/lib/tka/onboardingLock";
import { useLocale } from "@/lib/i18n/LocaleContext";
import { LocaleToggle } from "@/lib/i18n/LocaleToggle";
import { logClientActivity } from "@/lib/tka/client";

type Props = {
  onUnlock: (email: string, role?: "admin" | "student") => void;
};

export function EmailGate({ onUnlock }: Props) {
  const { t, locale } = useLocale();
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [step, setStep] = useState<"email" | "otp">("email");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const otpRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (step === "email") inputRef.current?.focus();
    else otpRef.current?.focus();
  }, [step]);

  async function handleGoogleSignIn() {
    setError("");
    setBusy(true);
    try {
      const res = await authClient.signIn.social({
        provider: "google",
        callbackURL: "/",
      });
      if (res?.error) {
        setError(res.error.message || (locale === "id" ? "Gagal masuk dengan Google." : "Google sign-in failed."));
        setBusy(false);
      }
    } catch {
      setError(locale === "id" ? "Gagal masuk dengan Google." : "Google sign-in failed.");
      setBusy(false);
    }
  }

  async function handleSendOtp(e: FormEvent) {
    e.preventDefault();
    const key = email.trim().toLowerCase();
    if (!isValidEmail(key)) {
      setError(t("gate.error"));
      return;
    }
    setBusy(true);
    setError("");
    setNotice("");
    try {
      const res = await authClient.emailOtp.sendVerificationOtp({
        email: key,
        type: "sign-in",
      });
      if (res.error) {
        setError(res.error.message || (locale === "id" ? "Gagal mengirim kode." : "Could not send code."));
        setBusy(false);
        return;
      }
      setEmail(key);
      setStep("otp");
      setNotice(
        locale === "id"
          ? `Kode 6 digit sudah dikirim ke ${key}. Berlaku 5 menit.`
          : `A 6-digit code was sent to ${key}. Valid for 5 minutes.`,
      );
    } catch {
      setError(locale === "id" ? "Gagal mengirim kode verifikasi." : "Could not send verification code.");
    } finally {
      setBusy(false);
    }
  }

  async function handleVerifyOtp(e: FormEvent) {
    e.preventDefault();
    const code = otp.replace(/\D/g, "").slice(0, 6);
    if (code.length !== 6) {
      setError(locale === "id" ? "Masukkan 6 digit kode verifikasi." : "Enter the 6-digit verification code.");
      return;
    }
    setBusy(true);
    setError("");
    try {
      const res = await authClient.signIn.emailOtp({
        email: email.trim().toLowerCase(),
        otp: code,
      });
      if (res.error) {
        setError(res.error.message || (locale === "id" ? "Kode tidak valid atau sudah kedaluwarsa." : "Invalid or expired code."));
        setBusy(false);
        return;
      }
      const user = res.data?.user as { email?: string; role?: string } | undefined;
      const verifiedEmail = (user?.email ?? email).trim().toLowerCase();
      const role: "admin" | "student" = user?.role === "admin" ? "admin" : "student";
      unlockSession(verifiedEmail);
      if (isTkaOnboarded(verifiedEmail)) markTkaOnboarded(verifiedEmail);
      const dest = role === "admin" ? "/admin" : "/";
      router.replace(dest);
      onUnlock(verifiedEmail, role);
      logClientActivity("site_unlock", dest, "Verified email OTP sign-in");
    } catch {
      setError(locale === "id" ? "Verifikasi gagal. Coba lagi." : "Verification failed. Please try again.");
      setBusy(false);
    }
  }

  return (
    <div className="gate-screen">
      <div className="gate-lang">
        <LocaleToggle />
      </div>
      <div className="gate-panel animate-rise">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/spi-logo.png"
          alt={SCHOOL.name}
          width={180}
          height={45}
          style={{ height: 45, width: "auto", marginBottom: 12 }}
        />
        <p className="eyebrow">{t("gate.eyebrow")}</p>
        <h1 className="brand-title">{SCHOOL.productName}</h1>
        <p className="lede">{t("gate.lede")}</p>

        <div className="gate-actions" style={{ marginBottom: 16 }}>
          <button
            type="button"
            className="btn-primary"
            disabled={busy}
            onClick={() => void handleGoogleSignIn()}
          >
            {locale === "id"
              ? `Masuk dengan Google (@${SCHOOL.emailDomain})`
              : `Sign in with Google (@${SCHOOL.emailDomain})`}
          </button>
        </div>

        <div className="gate-divider" role="separator">
          <span>{locale === "id" ? "atau kode email 6 digit" : "or 6-digit email code"}</span>
        </div>

        {step === "email" ? (
          <form onSubmit={handleSendOtp} className="gate-form">
            <label htmlFor="email" className="field-label">
              {t("gate.email")}
            </label>
            <input
              ref={inputRef}
              id="email"
              type="email"
              autoComplete="email"
              placeholder={`name@${SCHOOL.emailDomain}`}
              value={email}
              disabled={busy}
              onChange={(e) => {
                setEmail(e.target.value);
                setError("");
              }}
              className="field-input"
            />
            {error ? <p className="field-error">{error}</p> : null}
            <div className="gate-actions">
              <button type="submit" className="btn-secondary" disabled={busy}>
                {busy
                  ? locale === "id" ? "Mengirim kode..." : "Sending code..."
                  : locale === "id" ? "Kirim kode verifikasi" : "Send verification code"}
              </button>
            </div>
          </form>
        ) : (
          <form onSubmit={handleVerifyOtp} className="gate-form">
            {notice ? <p className="fine-print" style={{ marginTop: 0 }}>{notice}</p> : null}
            <label htmlFor="otp" className="field-label">
              {locale === "id" ? "Kode verifikasi 6 digit" : "6-digit verification code"}
            </label>
            <input
              ref={otpRef}
              id="otp"
              type="text"
              inputMode="numeric"
              autoComplete="one-time-code"
              maxLength={6}
              placeholder="123456"
              value={otp}
              disabled={busy}
              onChange={(e) => {
                setOtp(e.target.value.replace(/\D/g, "").slice(0, 6));
                setError("");
              }}
              className="field-input"
            />
            {error ? <p className="field-error">{error}</p> : null}
            <div className="gate-actions">
              <button type="submit" className="btn-primary" disabled={busy}>
                {busy
                  ? locale === "id" ? "Memverifikasi..." : "Verifying..."
                  : locale === "id" ? "Verifikasi & Masuk" : "Verify & Sign in"}
              </button>
              <button
                type="button"
                className="btn-secondary"
                disabled={busy}
                onClick={() => {
                  setStep("email");
                  setOtp("");
                  setError("");
                  setNotice("");
                }}
              >
                {locale === "id" ? "Ganti email" : "Use a different email"}
              </button>
            </div>
          </form>
        )}

        <p className="fine-print">{t("gate.fine")}</p>
        <p className="fine-print">
          <Link href="/privacy" style={{ textDecoration: "underline" }}>
            {locale === "id" ? "Kebijakan Privasi" : "Privacy Policy"}
          </Link>
        </p>
      </div>
    </div>
  );
}
