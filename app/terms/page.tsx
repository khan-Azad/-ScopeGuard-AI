export default function TermsPage() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-24 text-sm leading-relaxed text-brand-muted">
      <h1 className="font-display text-3xl font-bold text-brand-text">Terms of Service</h1>
      <p className="mt-6">
        ScopeGuard AI is an AI-assisted productivity tool. It is not a law firm and does
        not provide legal advice. You remain responsible for reviewing every suggestion
        before it is sent to clients or entered into formal agreements.
      </p>
      <p className="mt-4">
        To the maximum extent permitted by law, our liability is limited to the fees you
        paid us in the thirty days preceding any claim. If you are on a free plan, that
        amount may be zero.
      </p>
      <p className="mt-4">
        You agree not to use ScopeGuard for unlawful contracts, harassment, spam, or to
        attempt to bypass rate limits and abuse protections.
      </p>
      <p className="mt-4">
        Governing law: choose the jurisdiction that matches your entity in your commercial
        agreement with ScopeGuard. In the absence of a signed agreement, disputes should
        be resolved in line with the dispute resolution path described in your checkout
        provider’s terms (Paddle).
      </p>
    </article>
  );
}
