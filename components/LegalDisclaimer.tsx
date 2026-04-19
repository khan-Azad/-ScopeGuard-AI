export function LegalDisclaimer({ className = "" }: { className?: string }) {
  return (
    <p
      className={`pointer-events-auto text-center text-xs leading-relaxed text-brand-muted ${className}`}
    >
      ScopeGuard AI provides AI-assisted suggestions only. Not legal advice.
      Results may not be 100% accurate. By using this service you agree to our{" "}
      <a href="/terms" className="text-brand-text underline-offset-4 hover:underline">
        Terms of Service
      </a>
      .
    </p>
  );
}
