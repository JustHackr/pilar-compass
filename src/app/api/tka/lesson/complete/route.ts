import { NextResponse } from "next/server";
import { requireAccountEmail } from "@/lib/tka/session";
import { completeLesson } from "@/lib/tka/service";
import type { ItemOutcome } from "@/lib/tka/scoring";
import { StoreUnavailableError } from "@/lib/tka/store";

export async function POST(req: Request) {
  const email = await requireAccountEmail(req);
  if (!email) return NextResponse.json({ error: "auth" }, { status: 401 });
  const body = (await req.json().catch(() => null)) as {
    skillId?: string;
    outcomes?: Record<string, ItemOutcome>;
  } | null;
  if (!body?.skillId || !body.outcomes || typeof body.outcomes !== "object") {
    return NextResponse.json({ error: "body" }, { status: 400 });
  }
  try {
    const result = await completeLesson({
      email,
      skillId: body.skillId,
      outcomes: body.outcomes,
    });
    if (!result.ok) return NextResponse.json({ error: result.error }, { status: 400 });
    return NextResponse.json(result);
  } catch (err) {
    if (err instanceof StoreUnavailableError) {
      return NextResponse.json({ error: "storage_unavailable" }, { status: 503 });
    }
    throw err;
  }
}
