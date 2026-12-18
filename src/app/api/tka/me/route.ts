import { NextResponse } from "next/server";
import { requireAuthSession } from "@/lib/tka/session";
import { ensureAdminProfile, publicMe } from "@/lib/tka/service";
import { TKA_DONE_COOKIE } from "@/lib/tka/onboardingLock";
import { StoreUnavailableError } from "@/lib/tka/store";

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  const session = await requireAuthSession(req);
  if (!session) return NextResponse.json({ error: "auth" }, { status: 401 });
  try {
    await ensureAdminProfile(session.email, session.role === "admin");
    const me = await publicMe(session.email, session.role);
    const res = NextResponse.json(me);
    if (me.profile?.onboardingCompletedAt) {
      res.cookies.set(TKA_DONE_COOKIE, session.email, {
        path: "/",
        maxAge: 60 * 60 * 24 * 365,
        httpOnly: true,
        sameSite: "lax",
        secure: process.env.NODE_ENV === "production",
      });
    }
    return res;
  } catch (err) {
    if (err instanceof StoreUnavailableError) {
      return NextResponse.json({ error: "storage_unavailable" }, { status: 503 });
    }
    throw err;
  }
}
