import { NextResponse } from "next/server";
import { requireAccountEmail } from "@/lib/tka/session";
import { restoreStudentSnapshot } from "@/lib/tka/service";
import type { TkaPublicMe } from "@/lib/tka/types";
import { StoreUnavailableError } from "@/lib/tka/store";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  const email = await requireAccountEmail(req);
  if (!email) return NextResponse.json({ error: "auth" }, { status: 401 });
  const body = (await req.json().catch(() => null)) as TkaPublicMe | null;
  if (!body?.email) return NextResponse.json({ error: "body" }, { status: 400 });
  try {
    const result = await restoreStudentSnapshot(email, body);
    if (!result.ok) return NextResponse.json({ error: result.error ?? "invalid" }, { status: 400 });
    return NextResponse.json({ ok: true });
  } catch (err) {
    if (err instanceof StoreUnavailableError) {
      return NextResponse.json({ error: "storage_unavailable" }, { status: 503 });
    }
    throw err;
  }
}
