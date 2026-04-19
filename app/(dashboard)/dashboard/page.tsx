import Link from "next/link";
import dynamic from "next/dynamic";
import { createServerSupabase } from "@/lib/supabase-server";
import { createServiceSupabase } from "@/lib/supabase";
import { UsageStats } from "@/components/dashboard/UsageStats";
import type { ProfileRow, ScopeCheckRow } from "@/lib/types";
import { Card } from "@/components/ui/Card";

const ScopeChecker = dynamic(
  () =>
    import("@/components/dashboard/ScopeChecker").then((m) => m.ScopeChecker),
  { ssr: false, loading: () => <p className="text-sm text-brand-muted">Loading checker…</p> }
);

export default async function DashboardHome() {
  const supabase = await createServerSupabase();
  const { data } = await supabase.auth.getUser();
  const user = data.user;
  let profile: ProfileRow | null = null;
  let recent: ScopeCheckRow[] = [];

  const service = createServiceSupabase();
  if (user && service) {
    const { data: p } = await service
      .from("profiles")
      .select("*")
      .eq("id", user.id)
      .maybeSingle();
    profile = (p as ProfileRow | null) ?? null;

    const { data: checks } = await service
      .from("scope_checks")
      .select("id, client_message, verdict, confidence, created_at")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false })
      .limit(5);
    recent = (checks as ScopeCheckRow[] | null) ?? [];
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display text-3xl font-bold text-brand-text">
          Overview
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-brand-muted">
          Your command center for scope decisions, saved contracts, and recoverable
          revenue.
        </p>
      </div>

      <UsageStats profile={profile} />

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <h2 className="font-display text-lg font-bold text-brand-text">
            Quick scope check
          </h2>
          <p className="mt-2 text-sm text-brand-muted">
            Paste an active agreement and a fresh client message. Results are logged
            when Supabase is configured.
          </p>
          <div className="mt-4">
            <ScopeChecker />
          </div>
        </Card>
        <Card>
          <h2 className="font-display text-lg font-bold text-brand-text">
            Recent activity
          </h2>
          <ul className="mt-4 space-y-3 text-sm text-brand-muted">
            {recent.length === 0 ? (
              <li>No checks logged yet.</li>
            ) : (
              recent.map((c) => (
                <li key={c.id} className="rounded-lg border border-white/5 p-3">
                  <p className="text-xs text-brand-muted">
                    {new Date(c.created_at).toLocaleString()}
                  </p>
                  <p className="mt-1 text-brand-text">{c.client_message}</p>
                  <p className="mt-1 text-xs font-semibold text-indigo-200">
                    {c.verdict.replaceAll("_", " ")} · {c.confidence}/10
                  </p>
                </li>
              ))
            )}
          </ul>
          <Link
            href="/dashboard/history"
            className="mt-4 inline-block text-sm font-semibold text-indigo-300 hover:underline"
          >
            View full history →
          </Link>
        </Card>
      </div>
    </div>
  );
}
