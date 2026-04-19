export default function PrivacyPage() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-24 text-sm leading-relaxed text-brand-muted">
      <h1 className="font-display text-3xl font-bold text-brand-text">Privacy Policy</h1>
      <p className="mt-6">
        ScopeGuard AI collects the minimum data required to run the product: your email
        address, authentication identifiers, contract text you choose to store, and
        usage logs that power fair rate limits.
      </p>
      <p className="mt-4">
        Contract text is stored in Supabase. Configure your project in the EU region if
        that matches your compliance posture. When{" "}
        <code className="rounded bg-white/10 px-1 py-0.5 text-xs text-brand-text">
          CONTRACT_ENCRYPTION_KEY
        </code>{" "}
        is set, we encrypt contract bodies at rest before writing them to the database.
      </p>
      <p className="mt-4">
        We never sell your data. Groq receives only the contract excerpt and client message
        required to generate a verdict — not marketing partners.
      </p>
      <p className="mt-4">
        You may request account deletion and data export by emailing{" "}
        <a
          href="mailto:privacy@scopeguard.ai"
          className="text-indigo-300 hover:underline"
        >
          privacy@scopeguard.ai
        </a>
        . We respond with a structured export where technically feasible.
      </p>
      <p className="mt-4">
        Cookies: we use essential cookies for Supabase authentication. Marketing cookies are
        not part of the default deployment.
      </p>
    </article>
  );
}
