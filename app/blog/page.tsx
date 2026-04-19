import Link from "next/link";

export default function BlogPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-24">
      <p className="text-sm font-semibold uppercase tracking-wide text-indigo-300">
        Blog
      </p>
      <h1 className="mt-3 font-display text-3xl font-bold text-brand-text">
        Notes for freelancers who invoice calmly
      </h1>
      <p className="mt-4 text-brand-muted">
        We are drafting essays on scope control, change orders, and negotiation scripts.
        For now, try the live demo on the home page — it is the fastest way to see ScopeGuard
        in action.
      </p>
      <Link
        href="/#demo"
        className="mt-8 inline-flex touch-target items-center justify-center rounded-button bg-brand-accent px-6 text-sm font-semibold text-white"
      >
        Open live demo
      </Link>
    </div>
  );
}
