import Link from "next/link";
import { redirect } from "next/navigation";
import { createServerSupabase } from "@/lib/supabase-server";
import { Sidebar } from "@/components/dashboard/Sidebar";
import { MobileNav } from "@/components/dashboard/MobileNav";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = await createServerSupabase();
  const { data } = await supabase.auth.getUser();
  if (!data.user) {
    redirect("/login");
  }

  return (
    <div className="flex min-h-screen bg-brand-bg">
      <Sidebar />
      <div className="flex min-h-screen flex-1 flex-col">
        <header className="flex items-center justify-between border-b border-white/10 px-4 py-3 lg:hidden">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-wide text-brand-muted">
              Signed in
            </p>
            <p className="text-xs text-brand-text">{data.user.email}</p>
          </div>
          <Link
            href="/dashboard/settings"
            className="touch-target rounded-button border border-white/10 px-3 py-2 text-xs font-semibold text-brand-text"
          >
            Settings
          </Link>
        </header>
        <div className="hidden border-b border-white/10 px-8 py-4 lg:block">
          <p className="text-xs font-semibold uppercase tracking-wide text-brand-muted">
            Workspace
          </p>
          <p className="text-sm text-brand-text">{data.user.email}</p>
        </div>
        <div className="flex-1 px-4 py-6 pb-28 lg:px-8 lg:pb-10">{children}</div>
      </div>
      <MobileNav />
    </div>
  );
}
