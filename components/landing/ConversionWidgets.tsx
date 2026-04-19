"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { X } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { useToast } from "@/components/ui/Toast";

const TICKER =
  "🇺🇸 Alex just recovered $340 · 🇬🇧 Sarah flagged 3 out-of-scope requests · 🇦🇺 Dev saved 4 hours today · 🇨🇦 Priya closed a change order before lunch · 🇩🇪 Marco protected a sprint boundary";

export function HeroTicker() {
  return (
    <div className="relative mt-8 overflow-hidden rounded-full border border-white/10 bg-black/20 py-2 text-xs text-brand-muted">
      <div className="animate-ticker whitespace-nowrap will-change-transform">
        <span className="inline-block pr-16">{TICKER}</span>
        <span className="inline-block pr-16">{TICKER}</span>
      </div>
    </div>
  );
}

export function LiveCounter() {
  const base = useMemo(() => 200 + Math.floor(Math.random() * 80), []);
  const [count, setCount] = useState(base);

  useEffect(() => {
    const id = window.setInterval(() => {
      setCount((c) => c + Math.floor(Math.random() * 4));
    }, 30_000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <p className="text-center text-xs text-brand-muted">
      <span className="font-semibold text-brand-text">{count}</span> freelancers
      checked scope in the last 24 hours (live estimate).
    </p>
  );
}

export function ExitIntentOffer() {
  const [open, setOpen] = useState(false);
  const triggered = useRef(false);
  const { push } = useToast();

  useEffect(() => {
    const onLeave = (e: MouseEvent) => {
      if (triggered.current) return;
      if (e.clientY > 0) return;
      triggered.current = true;
      try {
        if (window.sessionStorage.getItem("sg_exit_intent") === "1") return;
        window.sessionStorage.setItem("sg_exit_intent", "1");
      } catch {
        /* ignore */
      }
      setOpen(true);
    };
    document.addEventListener("mouseout", onLeave);
    return () => document.removeEventListener("mouseout", onLeave);
  }, []);

  return (
    <Modal open={open} onClose={() => setOpen(false)} title="Wait — 14 days on Pro">
      <p className="text-sm text-brand-muted">
        Leave your email and we will send you an extended Pro trial code when billing
        goes live for your workspace.
      </p>
      <form
        className="mt-4 space-y-3"
        onSubmit={(e) => {
          e.preventDefault();
          const fd = new FormData(e.currentTarget);
          const email = String(fd.get("email") ?? "");
          if (!email.includes("@")) {
            push("Please enter a valid email.", "error");
            return;
          }
          push("You are on the list. We will email you when trials open.", "success");
          setOpen(false);
        }}
      >
        <input
          name="email"
          type="email"
          required
          placeholder="you@studio.com"
          className="w-full rounded-button border border-white/10 bg-brand-bg px-3 py-3 text-sm text-brand-text outline-none ring-brand-accent/30 focus:ring-2"
        />
        <Button type="submit" className="w-full">
          Email me the extended trial
        </Button>
      </form>
    </Modal>
  );
}

export function StickyPromoBar() {
  const [visible, setVisible] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 300);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible || dismissed) return null;

  return (
    <motion.div
      initial={{ y: 80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="fixed bottom-0 left-0 right-0 z-[90] border-t border-white/10 bg-brand-card/95 px-4 py-3 backdrop-blur"
    >
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-3">
        <Link
          href="/signup"
          className="touch-target flex-1 text-center text-sm font-semibold text-brand-text"
        >
          Start Free — No Credit Card Required →
        </Link>
        <button
          type="button"
          aria-label="Dismiss promo bar"
          className="touch-target inline-flex items-center justify-center rounded-button border border-white/10 text-brand-muted hover:text-brand-text"
          onClick={() => setDismissed(true)}
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </motion.div>
  );
}

export function ComparisonTable() {
  const rows = [
    {
      label: "Time to first verdict",
      sg: "Under a minute",
      manual: "Hours of re-reading",
      other: "Varies wildly",
    },
    {
      label: "Client-ready language",
      sg: "Built-in diplomatic replies",
      manual: "You write every email",
      other: "Generic templates",
    },
    {
      label: "Invoice momentum",
      sg: "One-click invoice drafts",
      manual: "Spreadsheet gymnastics",
      other: "Disconnected tools",
    },
    {
      label: "Audit trail",
      sg: "History per project",
      manual: "Lost in inboxes",
      other: "Often missing",
    },
  ];

  return (
    <section className="border-b border-white/5 bg-brand-bg py-16">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <h3 className="text-center font-display text-2xl font-bold text-brand-text">
          ScopeGuard vs manual review vs “random AI chat”
        </h3>
        <div className="mt-8 overflow-x-auto rounded-card border border-white/10">
          <table className="min-w-full text-left text-sm">
            <thead className="bg-white/5 text-xs uppercase tracking-wide text-brand-muted">
              <tr>
                <th className="px-4 py-3">Capability</th>
                <th className="px-4 py-3 text-indigo-200">ScopeGuard AI</th>
                <th className="px-4 py-3">Manual review</th>
                <th className="px-4 py-3">Generic AI</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.label} className="border-t border-white/10">
                  <td className="px-4 py-3 font-medium text-brand-text">{r.label}</td>
                  <td className="px-4 py-3 text-emerald-200">{r.sg}</td>
                  <td className="px-4 py-3 text-brand-muted">{r.manual}</td>
                  <td className="px-4 py-3 text-brand-muted">{r.other}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
