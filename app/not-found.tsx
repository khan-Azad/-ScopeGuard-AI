import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-brand-bg px-4 text-center">
      <p className="text-sm font-semibold uppercase tracking-wide text-indigo-300">404</p>
      <h1 className="mt-3 font-display text-3xl font-bold text-brand-text">
        This page drifted out of scope
      </h1>
      <p className="mt-3 max-w-md text-brand-muted">
        The URL may be mistyped, or the page may have moved. Head back to the landing
        experience and keep billing what you ship.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex touch-target items-center justify-center rounded-button bg-brand-accent px-8 text-sm font-semibold text-white"
      >
        Return home
      </Link>
    </div>
  );
}
