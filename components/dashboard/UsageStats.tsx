import type { ProfileRow } from "@/lib/types";

export function UsageStats({ profile }: { profile: ProfileRow | null }) {
  if (!profile) {
    return (
      <div className="rounded-card border border-white/10 bg-brand-card/60 p-4 text-sm text-brand-muted">
        Usage metrics will appear once your profile is synced with Supabase.
      </div>
    );
  }
  const used = profile.checks_this_month ?? 0;
  const cap = profile.plan === "free" ? profile.checks_limit ?? 5 : "∞";
  return (
    <div className="grid gap-4 sm:grid-cols-3">
      <div className="rounded-card border border-white/10 bg-brand-card/60 p-4">
        <p className="text-xs font-semibold uppercase tracking-wide text-brand-muted">
          Plan
        </p>
        <p className="mt-2 font-display text-2xl font-bold capitalize text-brand-text">
          {profile.plan}
        </p>
      </div>
      <div className="rounded-card border border-white/10 bg-brand-card/60 p-4">
        <p className="text-xs font-semibold uppercase tracking-wide text-brand-muted">
          Checks this month
        </p>
        <p className="mt-2 font-display text-2xl font-bold text-brand-text">
          {used}
          <span className="text-base text-brand-muted"> / {cap}</span>
        </p>
      </div>
      <div className="rounded-card border border-white/10 bg-brand-card/60 p-4">
        <p className="text-xs font-semibold uppercase tracking-wide text-brand-muted">
          Billing
        </p>
        <p className="mt-2 text-sm text-brand-muted">
          {profile.paddle_subscription_id
            ? "Active Paddle subscription on file."
            : "No active subscription — you are on the free tier limits."}
        </p>
      </div>
    </div>
  );
}
