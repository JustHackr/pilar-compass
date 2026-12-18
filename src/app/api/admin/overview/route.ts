import { NextResponse } from "next/server";
import { buildAdminOverview } from "@/lib/tka/admin";
import { requireAuthSession } from "@/lib/tka/session";
import { readStore, StoreUnavailableError } from "@/lib/tka/store";

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  const session = await requireAuthSession(req);
  if (!session) return NextResponse.json({ error: "auth" }, { status: 401 });
  if (session.role !== "admin") {
    return NextResponse.json({ error: "forbidden" }, { status: 403 });
  }
  try {
    const db = await readStore();
    return NextResponse.json(buildAdminOverview(db));
  } catch (err) {
    if (err instanceof StoreUnavailableError) {
      return NextResponse.json({ error: "storage_unavailable" }, { status: 503 });
    }
    throw err;
  }
}
