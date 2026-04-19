import { createHash } from "crypto";
import { createServiceSupabase } from "@/lib/supabase";

export type UserPlan = "free" | "pro" | "agency";

type LimitCheck =
  | { ok: true }
  | { ok: false; status: number; message: string };

function hashIp(ip: string): string {
  return createHash("sha256").update(ip).digest("hex").slice(0, 32);
}

function ym(d: Date): string {
  return `${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, "0")}`;
}

function ymd(d: Date): string {
  return `${ym(d)}-${String(d.getUTCDate()).padStart(2, "0")}`;
}

function minuteKey(d: Date): string {
  return d.toISOString().slice(0, 16);
}

export async function checkAbuseIp(ip: string): Promise<LimitCheck> {
  if (!ip || ip === "unknown") return { ok: true };
  const supabase = createServiceSupabase();
  if (!supabase) return { ok: true };

  const id = `ip:${hashIp(ip)}:hour`;
  const hourBucket = new Date();
  hourBucket.setUTCMinutes(0, 0, 0);
  const hourStr = hourBucket.toISOString();

  const { data } = await supabase
    .from("abuse_counters")
    .select("hour_bucket, request_count")
    .eq("id", id)
    .maybeSingle();

  if (!data) {
    await supabase.from("abuse_counters").insert({
      id,
      hour_bucket: hourStr,
      request_count: 1,
    });
    return { ok: true };
  }

  if (data.hour_bucket !== hourStr) {
    await supabase
      .from("abuse_counters")
      .update({ hour_bucket: hourStr, request_count: 1 })
      .eq("id", id);
    return { ok: true };
  }

  const next = (data.request_count ?? 0) + 1;
  if (next > 50) {
    return {
      ok: false,
      status: 429,
      message: "Too many requests from this network. Please try again later.",
    };
  }
  await supabase
    .from("abuse_counters")
    .update({ request_count: next })
    .eq("id", id);
  return { ok: true };
}

export async function checkScopeRateLimit(params: {
  userId: string | null;
  ip: string;
  plan: UserPlan;
}): Promise<LimitCheck> {
  const abuse = await checkAbuseIp(params.ip);
  if (!abuse.ok) return abuse;

  const supabase = createServiceSupabase();
  if (!supabase) return { ok: true };

  const now = new Date();
  const identifier = params.userId
    ? `user:${params.userId}`
    : `anon:${hashIp(params.ip)}`;

  const { data: profile } = params.userId
    ? await supabase
        .from("profiles")
        .select("plan, checks_this_month, checks_limit")
        .eq("id", params.userId)
        .maybeSingle()
    : { data: null };

  const effectivePlan: UserPlan =
    (profile?.plan as UserPlan | undefined) ?? params.plan;

  const minuteLimit = effectivePlan === "free" ? 1 : 5;
  const dayLimit = effectivePlan === "free" ? 10 : 100;

  if (effectivePlan === "free" && params.userId && profile) {
    const used = profile.checks_this_month ?? 0;
    const cap = profile.checks_limit ?? 5;
    if (used >= cap) {
      return {
        ok: false,
        status: 429,
        message: "Monthly limit reached. Upgrade to Pro for unlimited checks.",
      };
    }
  }

  const { data: row } = await supabase
    .from("scope_usage")
    .select("*")
    .eq("identifier", identifier)
    .maybeSingle();

  const mKey = minuteKey(now);
  const dKey = ymd(now);
  const moKey = ym(now);

  const base = row ?? {
    identifier,
    minute_key: mKey,
    minute_count: 0,
    day_key: dKey,
    day_count: 0,
    month_key: moKey,
    month_count: 0,
    updated_at: now.toISOString(),
  };

  let minute_count = base.minute_count ?? 0;
  let day_count = base.day_count ?? 0;
  let month_count = base.month_count ?? 0;

  if (base.minute_key !== mKey) minute_count = 0;
  if (base.day_key !== dKey) day_count = 0;
  if (base.month_key !== moKey) month_count = 0;

  if (minute_count >= minuteLimit) {
    return {
      ok: false,
      status: 429,
      message: "Slow down — you are sending checks too quickly.",
    };
  }
  if (day_count >= dayLimit) {
    return {
      ok: false,
      status: 429,
      message: "Daily limit reached. Upgrade to Pro.",
    };
  }

  if (!params.userId && effectivePlan === "free" && month_count >= 5) {
    return {
      ok: false,
      status: 429,
      message: "Monthly limit reached. Create a free account for tracked limits.",
    };
  }

  const payload = {
    identifier,
    minute_key: mKey,
    minute_count: minute_count + 1,
    day_key: dKey,
    day_count: day_count + 1,
    month_key: moKey,
    month_count: month_count + 1,
    updated_at: now.toISOString(),
  };

  if (row) {
    await supabase.from("scope_usage").update(payload).eq("identifier", identifier);
  } else {
    await supabase.from("scope_usage").insert(payload);
  }

  if (params.userId && profile && effectivePlan === "free") {
    await supabase
      .from("profiles")
      .update({ checks_this_month: (profile.checks_this_month ?? 0) + 1 })
      .eq("id", params.userId);
  }

  return { ok: true };
}
