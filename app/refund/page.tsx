export default function RefundPage() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-24 text-sm leading-relaxed text-brand-muted">
      <h1 className="font-display text-3xl font-bold text-brand-text">Refund policy</h1>
      <p className="mt-6">
        Paid plans are processed by Paddle as Merchant of Record. If you qualify for a
        refund under our 7-day policy, contact support with your Paddle receipt ID and we
        will coordinate with Paddle’s support workflows.
      </p>
      <p className="mt-4">
        Abuse of refunds — for example repeated signups solely to extract model outputs —
        may lead to account closure.
      </p>
    </article>
  );
}
