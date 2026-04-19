"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { useToast } from "@/components/ui/Toast";
import { getCheckoutPriceId, type BillingInterval } from "@/lib/paddle";

type PlanKey = "free" | "pro" | "agency";

export function Pricing() {
  const { push } = useToast();
  const [interval, setInterval] = useState<BillingInterval>("monthly");
  const [end] = useState(() => Date.now() + 3 * 24 * 60 * 60 * 1000);
  const [now, setNow] = useState(Date.now());

  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const remaining = Math.max(0, end - now);
  const days = Math.floor(remaining / (24 * 60 * 60 * 1000));
  const hours = Math.floor((remaining % (24 * 60 * 60 * 1000)) / (60 * 60 * 1000));
  const minutes = Math.floor((remaining % (60 * 60 * 1000)) / (60 * 1000));

  function openCheckout(plan: Exclude<PlanKey, "free">) {
    const priceId = getCheckoutPriceId(plan, interval);
    if (!priceId || priceId.includes("XXXXXXXXX")) {
      push("Billing is not configured yet. Set Paddle price IDs in your environment.", "info");
      return;
    }
    if (!window.Paddle) {
      push("Checkout is still loading. Try again in a moment.", "error");
      return;
    }
    const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? "https://scopeguard.ai";
    window.Paddle.Checkout.open({
      items: [{ priceId, quantity: 1 }],
      settings: { successUrl: `${appUrl}/dashboard?upgraded=true` },
    });
  }

  const tiers: Array<{
    key: PlanKey;
    name: string;
    price: string;
    description: string;
    features: string[];
    cta: string;
    popular?: boolean;
  }> = [
    {
      key: "free",
      name: "Free",
      price: "$0",
      description: "Forever — prove value on your next project.",
      features: [
        "5 scope checks / month",
        "1 active contract",
        "Basic AI verdicts",
        "Community support",
      ],
      cta: "Start Free",
    },
    {
      key: "pro",
      name: "Pro",
      price: interval === "monthly" ? "$9/mo" : "$90/yr",
      description: "Unlimited checks, replies, and invoice drafts.",
      features: [
        "Unlimited scope checks",
        "Unlimited contracts",
        "AI reply generation",
        "Invoice drafts",
        "History & exports",
        "Email support",
        "Priority AI processing",
      ],
      cta: "Start Pro Trial",
      popular: true,
    },
    {
      key: "agency",
      name: "Agency",
      price: interval === "monthly" ? "$29/mo" : "$290/yr",
      description: "Team workflows with reporting that looks client-ready.",
      features: [
        "Everything in Pro",
        "5 team members",
        "White-label reports",
        "API access",
        "Priority support",
        "Custom branding",
      ],
      cta: "Start Agency Trial",
    },
  ];

  return (
    <section id="pricing" className="border-b border-white/5 bg-brand-bg py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-8 flex flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
          <div>
            <h2 className="font-display text-3xl font-bold text-brand-text sm:text-4xl">
              Simple pricing in USD
            </h2>
            <p className="mt-2 text-brand-muted">
              Billed securely through Paddle as Merchant of Record.
            </p>
          </div>
          <div className="inline-flex rounded-full border border-white/10 bg-brand-card p-1 text-xs font-semibold">
            <button
              type="button"
              className={`touch-target rounded-full px-4 py-2 ${
                interval === "monthly" ? "bg-white text-brand-primary" : "text-brand-muted"
              }`}
              onClick={() => setInterval("monthly")}
            >
              Monthly
            </button>
            <button
              type="button"
              className={`touch-target rounded-full px-4 py-2 ${
                interval === "annual" ? "bg-white text-brand-primary" : "text-brand-muted"
              }`}
              onClick={() => setInterval("annual")}
            >
              Annual
            </button>
          </div>
        </div>

        <div className="mb-6 rounded-card border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-center text-sm text-amber-100">
          🔥 Limited time: first month 50% off for early customers · ends in{" "}
          <span className="font-mono font-semibold">
            {String(days).padStart(2, "0")}d {String(hours).padStart(2, "0")}h{" "}
            {String(minutes).padStart(2, "0")}m
          </span>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {tiers.map((t) => (
            <motion.div
              key={t.key}
              whileHover={{ y: -6 }}
              className={`relative flex flex-col rounded-card border p-6 ${
                t.popular
                  ? "border-brand-accent/60 bg-gradient-to-b from-brand-accent/15 to-brand-card shadow-[0_0_40px_rgba(99,102,241,0.25)]"
                  : "border-white/10 bg-brand-card/70"
              }`}
            >
              {t.popular ? (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-brand-accent px-3 py-1 text-[10px] font-bold uppercase tracking-wide text-white">
                  Most popular
                </span>
              ) : null}
              <h3 className="font-display text-xl font-bold text-brand-text">{t.name}</h3>
              <p className="mt-2 text-sm text-brand-muted">{t.description}</p>
              <p className="mt-6 font-display text-3xl font-extrabold text-brand-text">
                {t.price}
              </p>
              <ul className="mt-6 flex-1 space-y-3 text-sm text-brand-muted">
                {t.features.map((f) => (
                  <li key={f} className="flex gap-2">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-8">
                {t.key === "free" ? (
                  <Link href="/signup" className="block">
                    <Button type="button" variant="secondary" className="w-full">
                      {t.cta}
                    </Button>
                  </Link>
                ) : (
                  <Button
                    type="button"
                    className="w-full"
                    onClick={() => {
                      if (t.key === "pro") openCheckout("pro");
                      else if (t.key === "agency") openCheckout("agency");
                    }}
                  >
                    {t.cta}
                  </Button>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        <p className="mt-8 text-center text-sm text-brand-muted">
          🔒 Payments secured by Paddle · Cancel anytime · 7-day money back guarantee
        </p>
        <p className="mt-3 text-center text-sm text-brand-text">
          ⚡ Average freelancer recovers $800/month with ScopeGuard. That is an 88x
          return on a $9 Pro plan.
        </p>
      </div>
    </section>
  );
}
