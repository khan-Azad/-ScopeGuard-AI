import { NextResponse } from "next/server";
import { runScopeCheck } from "@/lib/groq";
import { createServerSupabase } from "@/lib/supabase-server";
import { createServiceSupabase } from "@/lib/supabase";
import { sanitizeClientMessage, sanitizeContractText } from "@/lib/sanitize";
import { checkScopeRateLimit, type UserPlan } from "@/lib/rate-limit";

function getClientIp(request: Request): string {
  const xf = request.headers.get("x-forwarded-for");
  if (xf) return xf.split(",")[0]?.trim() ?? "unknown";
  const real = request.headers.get("x-real-ip");
  if (real) return real.trim();
  return "unknown";
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON body." },
      { status: 400 }
    );
  }

  if (!body || typeof body !== "object") {
    return NextResponse.json({ ok: false, error: "Invalid payload." }, { status: 400 });
  }

  const contractRaw = (body as { contractText?: unknown }).contractText;
  const messageRaw = (body as { clientMessage?: unknown }).clientMessage;

  if (typeof contractRaw !== "string" || typeof messageRaw !== "string") {
    return NextResponse.json(
      { ok: false, error: "contractText and clientMessage must be strings." },
      { status: 400 }
    );
  }

  const contractSan = sanitizeContractText(contractRaw);
  if (!contractSan.ok) {
    return NextResponse.json({ ok: false, error: contractSan.error }, { status: 400 });
  }

  const messageSan = sanitizeClientMessage(messageRaw);
  if (!messageSan.ok) {
    return NextResponse.json({ ok: false, error: messageSan.error }, { status: 400 });
  }

  const ip = getClientIp(request);
  let userId: string | null = null;
  let plan: UserPlan = "free";

  try {
    const supabase = await createServerSupabase();
    const { data } = await supabase.auth.getUser();
    userId = data.user?.id ?? null;
    if (userId) {
      const service = createServiceSupabase();
      if (service) {
        const { data: profile } = await service
          .from("profiles")
          .select("plan")
          .eq("id", userId)
          .maybeSingle();
        if (
          profile?.plan === "pro" ||
          profile?.plan === "agency" ||
          profile?.plan === "free"
        ) {
          plan = profile.plan;
        }
      }
    }
  } catch {
    userId = null;
    plan = "free";
  }

  const limit = await checkScopeRateLimit({ userId, ip, plan });
  if (!limit.ok) {
    return NextResponse.json(
      { ok: false, error: limit.message },
      { status: limit.status }
    );
  }

  try {
    const result = await runScopeCheck(contractSan.text, messageSan.text);

    if (userId) {
      const service = createServiceSupabase();
      if (service) {
        await service.from("scope_checks").insert({
          user_id: userId,
          contract_id: null,
          client_message: messageSan.text,
          verdict: result.verdict,
          confidence: result.confidence,
          relevant_clause: result.relevant_clause,
          reasoning: result.reasoning,
          suggested_reply: result.suggested_reply,
          invoice_needed: result.invoice_needed,
          estimated_hours: result.estimated_extra_hours,
          suggested_price: result.suggested_price_usd,
        });
      }
    }

    return NextResponse.json({ ok: true, result });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Unexpected error during scope check.";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}
