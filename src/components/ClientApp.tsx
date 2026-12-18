"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { EmailGate } from "@/components/EmailGate";
import { AppShell } from "@/components/AppShell";
import { LocaleProvider } from "@/lib/i18n/LocaleContext";
import { authClient } from "@/lib/auth-client";
import { clearSession, isValidEmail, unlockSession } from "@/lib/session";
import { isTkaOnboarded, markTkaOnboarded } from "@/lib/tka/onboardingLock";

export function ClientApp({ children }: { children: React.ReactNode }) {
  const [ready, setReady] = useState(false);
  const [email, setEmail] = useState<string | null>(null);
  const [role, setRole] = useState<"admin" | "student">("student");
  const pathname = usePathname();

  useEffect(() => {
    let active = true;

    async function syncSession() {
      try {
        const res = await authClient.getSession();
        if (!active) return;
        const user = res?.data?.user as { email?: string; role?: string } | undefined;
        const verifiedEmail = (user?.email ?? "").trim().toLowerCase();
        if (verifiedEmail && isValidEmail(verifiedEmail)) {
          unlockSession(verifiedEmail);
          if (isTkaOnboarded(verifiedEmail)) markTkaOnboarded(verifiedEmail);
          setEmail(verifiedEmail);
          setRole(user?.role === "admin" ? "admin" : "student");
        } else {
          clearSession();
          setEmail(null);
          setRole("student");
        }
      } catch {
        if (!active) return;
        setEmail(null);
        setRole("student");
      } finally {
        if (active) setReady(true);
      }
    }

    void syncSession();

    function onFocus() {
      void syncSession();
    }
    window.addEventListener("focus", onFocus);
    return () => {
      active = false;
      window.removeEventListener("focus", onFocus);
    };
  }, []);

  // Public pages that must render without signing in (e.g. for Google OAuth branding review).
  if (pathname === "/privacy") {
    return (
      <LocaleProvider>
        {email ? (
          <AppShell email={email} isAdmin={role === "admin"} onSignOut={() => setEmail(null)}>
            {children}
          </AppShell>
        ) : (
          <main className="site-main">{children}</main>
        )}
      </LocaleProvider>
    );
  }

  if (!ready) {
    return <div className="boot-screen" aria-hidden />;
  }

  return (
    <LocaleProvider>
      {!email ? (
        <EmailGate
          onUnlock={(nextEmail, nextRole) => {
            setEmail(nextEmail);
            setRole(nextRole ?? "student");
          }}
        />
      ) : (
        <AppShell
          email={email}
          isAdmin={role === "admin"}
          onSignOut={() => {
            setEmail(null);
            setRole("student");
          }}
        >
          {children}
        </AppShell>
      )}
    </LocaleProvider>
  );
}
