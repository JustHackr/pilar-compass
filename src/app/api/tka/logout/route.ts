import { NextResponse } from "next/server";
import { requireAccountEmail } from "@/lib/tka/session";
import { logActivity } from "@/lib/tka/service";
import { TKA_DONE_COOKIE } from "@/lib/tka/onboardingLock";
import { StoreUnavailableError } from "@/lib/tka/store";

export async function POST(req: Request) {
  const email = await requireAccountEmail(req);
  if (email) {
    try {
      await logActivity({ email, type: "logout", detail: "Signed out" });
    } catch (err) {
      if (!(err instanceof StoreUnavailableError)) throw err;
    }
  }
  const res = NextResponse.json({ ok: true });
  res.cookies.set(TKA_DONE_COOKIE, "", {
    path: "/",
    maxAge: 0,
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
  });
  return res;
}
