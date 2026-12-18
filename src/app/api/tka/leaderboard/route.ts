import { NextResponse } from "next/server";
import { requireAccountEmail } from "@/lib/tka/session";
import { getProfile, leaderboard } from "@/lib/tka/service";
import { StoreUnavailableError } from "@/lib/tka/store";

export async function GET(req: Request) {
  const email = await requireAccountEmail(req);
  if (!email) return NextResponse.json({ error: "auth" }, { status: 401 });
  const url = new URL(req.url);
  const scope = url.searchParams.get("scope") === "class" ? "class" : "school";
  try {
    const me = await getProfile(email);
    const rows = await leaderboard(scope, me?.kelas);
    return NextResponse.json({ scope, kelas: me?.kelas ?? null, rows });
  } catch (err) {
    if (err instanceof StoreUnavailableError) {
      return NextResponse.json({ error: "storage_unavailable" }, { status: 503 });
    }
    throw err;
  }
}
