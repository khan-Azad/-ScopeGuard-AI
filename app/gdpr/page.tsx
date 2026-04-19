export default function GdprPage() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-24 text-sm leading-relaxed text-brand-muted">
      <h1 className="font-display text-3xl font-bold text-brand-text">GDPR overview</h1>
      <p className="mt-6">
        ScopeGuard is designed so you can operate with a lean data footprint: account
        details, optional stored contracts, and scope check history when you are signed in.
      </p>
      <p className="mt-4">
        Row Level Security in Supabase ensures each authenticated user can only access
        their own rows. Service role keys must never ship to the browser.
      </p>
      <p className="mt-4">
        EU visitors see a cookie consent surface powered by Cloudflare’s{" "}
        <code className="rounded bg-white/10 px-1 py-0.5 text-xs text-brand-text">
          cf-ipcountry
        </code>{" "}
        header so we only prompt where it is expected.
      </p>
    </article>
  );
}
