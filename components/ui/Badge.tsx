import type { ReactNode } from "react";

const tones: Record<string, string> = {
  default: "bg-white/10 text-brand-text border-white/10",
  success: "bg-emerald-500/15 text-emerald-300 border-emerald-500/30",
  warning: "bg-amber-500/15 text-amber-200 border-amber-500/30",
  danger: "bg-red-500/15 text-red-200 border-red-500/30",
  accent: "bg-brand-accent/20 text-indigo-100 border-brand-accent/40",
};

export function Badge({
  children,
  tone = "default",
  className = "",
}: {
  children: ReactNode;
  tone?: keyof typeof tones;
  className?: string;
}) {
  return (
    <span
      className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold ${tones[tone]} ${className}`}
    >
      {children}
    </span>
  );
}
