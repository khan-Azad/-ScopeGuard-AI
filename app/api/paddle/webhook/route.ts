import { createHmac, timingSafeEqual } from "crypto";
import { NextResponse } from "next/server";
import { createServiceSupabase } from "@/lib/supabase";

export const runtime = "nodejs";

function verifyPaddleSignature(rawBody: string, signatureHeader: string | null) {
  const secret = process.env.PADDLE_WEBHOOK_SECRET;
  if (!secret || !signatureHeader) return false;

  const parts = Object.fromEntries(
    signatureHeader.split(";").map((p) => {
      const [k, v] = p.split("=");
      return [k.trim(), v?.trim()];
    })
  ) as Record<string, string | undefined>;

  const ts = parts.ts;
  const h1 = parts.h1;
  if (!ts || !h1) return false;

  const tsNum = Number(ts);
  if (!Number.isFinite(tsNum)) return false;
  const nowSec = Math.floor(Date.now() / 1000);
  if (Math.abs(nowSec - tsNum) > 600) {
    return false;
  }

  const payload = `${ts}:${rawBody}`;
  const expected = createHmac("sha256", secret).update(payload).digest("hex");

  try {
    return timingSafeEqual(Buffer.from(expected), Buffer.from(h1));
  } catch {
    return false;
  }
}

export async function POST(request: Request) {
  const rawBody = await request.text();
  const signature =
    request.headers.get("paddle-signature") ??
    request.headers.get("Paddle-Signature");

  if (!verifyPaddleSignature(rawBody, signature)) {
    return NextResponse.json({ ok: false, error: "Invalid signature." }, { status: 401 });
  }

  let parsed: { event_id?: string; event_type?: string; data?: Record<string, unknown> };
  try {
    parsed = JSON.parse(rawBody) as typeof parsed;
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON." }, { status: 400 });
  }

  const eventId = parsed.event_id ?? parsed.data?.id?.toString();
  if (!eventId) {
    return NextResponse.json({ ok: false, error: "Missing event id." }, { status: 400 });
  }

  const supabase = createServiceSupabase();
  if (supabase) {
    const { data: existing } = await supabase
      .from("paddle_events")
      .select("id")
      .eq("id", eventId)
      .maybeSingle();
    if (existing) {
      return NextResponse.json({ ok: true, duplicate: true });
    }

    await supabase.from("paddle_events").insert({
      id: eventId,
      event_type: parsed.event_type ?? "unknown",
      payload: parsed as unknown as Record<string, unknown>,
    });

    const customData = (parsed.data?.custom_data ?? {}) as Record<string, unknown>;
    const userId =
      typeof customData.userId === "string"
        ? customData.userId
        : typeof customData.user_id === "string"
          ? customData.user_id
          : null;

    const type = parsed.event_type ?? "";

    if (userId) {
      if (type.startsWith("subscription.")) {
        const status = String(parsed.data?.status ?? "");
        const plan =
          status === "active" || status === "trialing"
            ? "pro"
            : status === "canceled"
              ? "free"
              : null;
        if (plan) {
          await supabase
            .from("profiles")
            .update({
              plan,
              paddle_subscription_id: String(parsed.data?.id ?? ""),
              paddle_customer_id: String(parsed.data?.customer_id ?? ""),
            })
            .eq("id", userId);
        }
      }
    }
  }

  // Structured server log without sensitive payloads
  console.info("[paddle-webhook]", parsed.event_type ?? "unknown", eventId);

  return NextResponse.json({ ok: true });
}
