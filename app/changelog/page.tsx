export default function ChangelogPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-24">
      <h1 className="font-display text-3xl font-bold text-brand-text">Changelog</h1>
      <ul className="mt-8 space-y-6 text-sm text-brand-muted">
        <li>
          <p className="font-semibold text-brand-text">2026-04-19</p>
          <p className="mt-1">
            Initial public shell: landing experience, authenticated dashboard, Groq-backed
            scope checks, Paddle-ready checkout hooks, and Supabase schema for profiles,
            contracts, checks, and abuse counters.
          </p>
        </li>
      </ul>
    </div>
  );
}
