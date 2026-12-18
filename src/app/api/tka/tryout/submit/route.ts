import { NextResponse } from "next/server";
import { requireAccountEmail } from "@/lib/tka/session";
import { submitTryout } from "@/lib/tka/service";
import type { LessonCheck } from "@/lib/tka/scoring";
import { StoreUnavailableError } from "@/lib/tka/store";

export async function POST(req: Request) {
  const email = await requireAccountEmail(req);
  if (!email) return NextResponse.json({ error: "auth" }, { status: 401 });
  const body = (await req.json().catch(() => null)) as {
    packId?: string;
    durationSeconds?: number;
    answers?: Record<string, LessonCheck>;
  } | null;
  if (!body?.packId || !body.answers) {
    return NextResponse.json({ error: "body" }, { status: 400 });
  }
  try {
    const result = await submitTryout({
      email,
      packId: body.packId,
      durationSeconds: Number(body.durationSeconds) || 0,
      answers: body.answers,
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
