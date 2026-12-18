import { NextResponse } from "next/server";
import { checkRateLimit } from "@/lib/rate-limit";
import { requireAccountEmail } from "@/lib/tka/session";
import { logActivity } from "@/lib/tka/service";
import { StoreUnavailableError } from "@/lib/tka/store";

const TYPE_RE = /^[a-z0-9_]{2,40}$/;

export async function POST(req: Request) {
  const email = await requireAccountEmail(req);
  if (!email) {
    return NextResponse.json({ error: "auth" }, { status: 401 });
  }
  const rl = checkRateLimit(`activity:${email}`, 60, 60_000);
  if (!rl.allowed) {
    return NextResponse.json(
      { error: "rate_limited" },
      { status: 429, headers: { "Retry-After": String(rl.retryAfterSeconds) } },
    );
  }
  const body = (await req.json().catch(() => null)) as {
    type?: string;
    path?: string;
    detail?: string;
  } | null;
  const type = (body?.type ?? "page_view").toLowerCase();
  if (!TYPE_RE.test(type)) {
    return NextResponse.json({ error: "type" }, { status: 400 });
  }
  try {
    await logActivity({
      email,
      type,
      path: typeof body?.path === "string" ? body.path.slice(0, 200) : undefined,
      detail: typeof body?.detail === "string" ? body.detail.slice(0, 240) : undefined,
    });
    return NextResponse.json({ ok: true });
  } catch (err) {
    if (err instanceof StoreUnavailableError) {
      return NextResponse.json({ error: "storage_unavailable" }, { status: 503 });
    }
    throw err;
  }
}
