import { createServerSupabase } from "@/lib/supabase-server";
import { createServiceSupabase } from "@/lib/supabase";
import { HistoryTable, HistoryTableDesktop } from "@/components/dashboard/HistoryTable";
import type { ScopeCheckRow } from "@/lib/types";

export default async function HistoryPage() {
  const supabase = await createServerSupabase();
  const { data } = await supabase.auth.getUser();
  const service = createServiceSupabase();
  let rows: ScopeCheckRow[] = [];

  if (data.user && service) {
    const { data: checks } = await service
      .from("scope_checks")
      .select("id, client_message, verdict, confidence, created_at")
      .eq("user_id", data.user.id)
      .order("created_at", { ascending: false })
      .limit(100);
    rows = (checks as ScopeCheckRow[] | null) ?? [];
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl font-bold text-brand-text">History</h1>
        <p className="mt-2 max-w-2xl text-sm text-brand-muted">
          Every verdict you run while signed in is stored for your audit trail.
        </p>
      </div>
      <HistoryTable rows={rows} />
      <HistoryTableDesktop rows={rows} />
    </div>
  );
}
