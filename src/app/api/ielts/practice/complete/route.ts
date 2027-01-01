import { NextResponse } from "next/server";
import { requireAccountEmail } from "@/lib/tka/session";
import { submitIeltsPractice } from "@/lib/tka/service";
import type { IeltsGiven } from "@/lib/ielts/scoring";
import { StoreUnavailableError } from "@/lib/tka/store";

export async function POST(req: Request) {
  const email = await requireAccountEmail(req);
  if (!email) return NextResponse.json({ error: "auth" }, { status: 401 });
  const body = (await req.json().catch(() => null)) as {
    setId?: string;
    answers?: Record<string, IeltsGiven>;
    complete?: boolean;
  } | null;
  if (!body?.setId) {
    return NextResponse.json({ error: "body" }, { status: 400 });
  }
  try {
    const result = await submitIeltsPractice({
      email,
      setId: body.setId,
      answers: body.answers,
      complete: Boolean(body.complete),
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
