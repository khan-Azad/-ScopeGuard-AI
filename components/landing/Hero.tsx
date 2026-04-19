"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Sparkles, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/Button";

function MockInterface() {
  return (
    <div className="relative mx-auto max-w-xl overflow-hidden rounded-card border border-white/10 bg-gradient-to-br from-brand-card to-brand-primary p-4 shadow-2xl">
      <div className="mb-3 flex items-center justify-between">
        <div className="flex gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-red-400/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
        </div>
        <span className="text-[10px] font-medium uppercase tracking-wider text-brand-muted">
          Live preview
        </span>
      </div>
      <div className="space-y-3">
        <div className="h-3 w-2/3 animate-pulse rounded bg-white/10" />
        <div className="h-16 rounded-lg border border-white/10 bg-white/5 p-2">
          <div className="h-2 w-full rounded bg-white/10" />
          <div className="mt-2 h-2 w-5/6 rounded bg-white/10" />
        </div>
        <div className="flex items-center justify-between gap-3">
          <div className="h-8 flex-1 rounded-lg bg-brand-accent/30" />
          <div className="h-8 w-24 rounded-lg bg-white/10" />
        </div>
        <motion.div
          className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 p-3 text-xs text-emerald-100"
          animate={{ y: [0, -4, 0] }}
          transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
        >
          <div className="mb-1 flex items-center gap-2 font-semibold">
            <ShieldCheck className="h-4 w-4" />
            Verdict ready
          </div>
          <div className="text-emerald-200/90">Confidence 9/10 · Clause matched</div>
        </motion.div>
      </div>
      <motion.div
        className="pointer-events-none absolute -right-6 -top-6 h-32 w-32 rounded-full bg-brand-accent/25 blur-2xl"
        animate={{ opacity: [0.4, 0.8, 0.4], scale: [1, 1.1, 1] }}
        transition={{ duration: 5, repeat: Infinity }}
      />
    </div>
  );
}

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-white/5 bg-brand-bg pt-28 pb-20 sm:pt-32 sm:pb-24">
      <div className="pointer-events-none absolute inset-0 bg-mesh-gradient opacity-90" />
      <div className="pointer-events-none absolute inset-0">
        {[...Array(18)].map((_, i) => (
          <motion.span
            key={i}
            className="absolute h-1 w-1 rounded-full bg-white/20"
            style={{
              left: `${(i * 17) % 100}%`,
              top: `${(i * 23) % 100}%`,
            }}
            animate={{ opacity: [0.1, 0.5, 0.1], y: [0, -8, 0] }}
            transition={{
              duration: 4 + (i % 5),
              repeat: Infinity,
              delay: i * 0.15,
            }}
          />
        ))}
      </div>
      <div className="grain relative mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ staggerChildren: 0.08, delayChildren: 0.05 }}
              className="space-y-6"
            >
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-semibold text-indigo-200"
              >
                <Sparkles className="h-3.5 w-3.5" />
                AI scope protection for freelancers
              </motion.div>
              <motion.h1
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.05 }}
                className="font-display text-4xl font-extrabold leading-tight tracking-tight text-brand-text sm:text-5xl lg:text-[3rem]"
              >
                Stop Working For Free. Get Paid.
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.12 }}
                className="max-w-xl text-base leading-relaxed text-brand-muted sm:text-lg"
              >
                AI instantly detects if client requests are in your contract.
                Auto-generate invoices for out-of-scope work. Used by 500+
                freelancers &amp; agencies globally.
              </motion.p>
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.18 }}
                className="flex flex-col gap-3 sm:flex-row sm:items-center"
              >
                <Link href="/signup">
                  <Button type="button" className="w-full sm:w-auto px-8 py-4 text-base">
                    Start Free — No Credit Card
                  </Button>
                </Link>
                <a href="#demo">
                  <Button
                    type="button"
                    variant="ghost"
                    className="w-full border-white/15 sm:w-auto"
                  >
                    See Live Demo ↓
                  </Button>
                </a>
              </motion.div>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.28 }}
                className="flex flex-col gap-2 text-sm text-brand-muted sm:flex-row sm:flex-wrap sm:items-center sm:gap-6"
              >
                <span>⭐⭐⭐⭐⭐ Rated 4.9/5 by 200+ freelancers</span>
                <span className="hidden h-4 w-px bg-white/10 sm:inline-block" />
                <span>💰 Average user recovers $800/month in unbilled work</span>
              </motion.div>
            </motion.div>
            <div className="mt-8 flex flex-wrap gap-3">
              <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-semibold text-brand-text">
                No setup required
              </span>
              <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-semibold text-brand-text">
                Works in 30 seconds
              </span>
            </div>
          </div>
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.15, duration: 0.5 }}
            className="relative hidden lg:block"
          >
            <MockInterface />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
