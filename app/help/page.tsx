import Link from "next/link";

export default function HelpPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-24">
      <h1 className="font-display text-3xl font-bold text-brand-text">Help center</h1>
      <p className="mt-4 text-brand-muted">
        Start with the interactive demo on the home page, then connect Supabase for saved
        contracts and authenticated history.
      </p>
      <ul className="mt-8 space-y-3 text-sm text-indigo-200">
        <li>
          <Link href="/#demo" className="hover:underline">
            Live demo
          </Link>
        </li>
        <li>
          <Link href="/privacy" className="hover:underline">
            Privacy policy
          </Link>
        </li>
        <li>
          <a href="mailto:support@scopeguard.ai" className="hover:underline">
            Email support
          </a>
        </li>
      </ul>
    </div>
  );
}
