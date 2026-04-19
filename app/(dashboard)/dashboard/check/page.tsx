import dynamic from "next/dynamic";

const ScopeChecker = dynamic(
  () =>
    import("@/components/dashboard/ScopeChecker").then((m) => m.ScopeChecker),
  { ssr: false }
);

export default function CheckPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl font-bold text-brand-text">
          Scope check
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-brand-muted">
          Full-width focus mode for when a client message just landed in your inbox.
        </p>
      </div>
      <div className="rounded-card border border-white/10 bg-brand-card/60 p-4 lg:p-6">
        <ScopeChecker />
      </div>
    </div>
  );
}
