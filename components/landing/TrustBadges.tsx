import { Lock, BadgeCheck, Shield, RotateCcw } from "lucide-react";

const badges = [
  { label: "SSL Secured", icon: Lock },
  { label: "Paddle Verified", icon: BadgeCheck },
  { label: "GDPR Ready", icon: Shield },
  { label: "7-Day Refund", icon: RotateCcw },
];

export function TrustBadges() {
  return (
    <div className="mx-auto flex max-w-4xl flex-wrap items-center justify-center gap-3 px-4 py-6 sm:gap-4">
      {badges.map((b) => (
        <div
          key={b.label}
          className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-semibold text-brand-text"
        >
          <b.icon className="h-4 w-4 text-indigo-300" />
          {b.label}
        </div>
      ))}
    </div>
  );
}
