import { auth, isConfiguredAdminEmail } from "@/lib/auth";
import { isValidEmail } from "@/lib/session";

export type VerifiedAccountSession = {
  userId: string;
  email: string;
  name: string;
  role: "admin" | "student";
};

/**
 * Resolve the authenticated user strictly from the verified Better Auth session cookie.
 * Never reads or trusts client-supplied identity headers such as x-pilar-email.
 */
export async function requireAuthSession(req: Request): Promise<VerifiedAccountSession | null> {
  try {
    const session = await auth.api.getSession({ headers: req.headers });
    const rawEmail = session?.user?.email;
    if (!rawEmail) return null;
    const email = rawEmail.toLowerCase().trim();
    if (!isValidEmail(email)) return null;
    const rawRole = (session.user as { role?: string | null }).role;
    const role: "admin" | "student" =
      rawRole === "admin" || isConfiguredAdminEmail(email) ? "admin" : "student";
    return {
      userId: session.user.id,
      email,
      name: session.user.name ?? email.split("@")[0] ?? "Student",
      role,
    };
  } catch {
    return null;
  }
}

export async function requireAccountEmail(req: Request): Promise<string | null> {
  const session = await requireAuthSession(req);
  return session?.email ?? null;
}

export async function requireAdminSession(req: Request): Promise<VerifiedAccountSession | null> {
  const session = await requireAuthSession(req);
  if (!session || session.role !== "admin") return null;
  return session;
}
