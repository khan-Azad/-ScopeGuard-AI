"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";

const items = [
  {
    name: "Alex M.",
    title: "Web Developer",
    flag: "🇺🇸",
    quote:
      "Recovered $2,400 in one month just from scope creep I used to do for free. This tool paid for itself many times over.",
  },
  {
    name: "Sarah K.",
    title: "Freelance Designer",
    flag: "🇬🇧",
    quote:
      "Client asked for 12 small changes that would have taken 15 hours. ScopeGuard flagged them as out-of-scope. I charged extra and the client happily paid.",
  },
  {
    name: "Reza A.",
    title: "Full Stack Developer",
    flag: "🇦🇺",
    quote:
      "Finally a tool built for freelancers, not enterprises. Simple, fast, and it actually works.",
  },
];

function Avatar({ seed }: { seed: string }) {
  return (
    <div
      className="h-11 w-11 rounded-full"
      style={{
        background: `linear-gradient(135deg, hsl(${(seed.charCodeAt(0) * 7) % 360}, 80%, 55%), hsl(${(seed.charCodeAt(1) * 5) % 360}, 70%, 45%))`,
      }}
      aria-hidden
    />
  );
}

export function Testimonials() {
  return (
    <section className="border-b border-white/5 bg-brand-primary py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-10 text-center">
          <h2 className="font-display text-3xl font-bold text-brand-text sm:text-4xl">
            Loved by freelancers who invoice on time
          </h2>
        </div>
        <div className="relative overflow-hidden">
          <motion.div
            className="flex gap-6"
            animate={{ x: ["0%", "-50%"] }}
            transition={{ duration: 26, repeat: Infinity, ease: "linear" }}
          >
            {[...items, ...items].map((t, idx) => (
              <div
                key={`${t.name}-${idx}`}
                className="glass min-w-[280px] max-w-sm shrink-0 rounded-card p-6 sm:min-w-[320px]"
              >
                <div className="flex items-center gap-3">
                  <Avatar seed={t.name} />
                  <div>
                    <p className="text-sm font-semibold text-brand-text">
                      {t.name}{" "}
                      <span className="text-base" aria-hidden>
                        {t.flag}
                      </span>
                    </p>
                    <p className="text-xs text-brand-muted">{t.title}</p>
                  </div>
                </div>
                <div className="mt-3 flex gap-0.5 text-amber-300">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <p className="mt-4 text-sm leading-relaxed text-brand-muted">
                  “{t.quote}”
                </p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
