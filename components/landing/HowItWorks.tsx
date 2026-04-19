"use client";

import { motion } from "framer-motion";
import { FileUp, MessageSquareText, Wallet } from "lucide-react";

const steps = [
  {
    title: "Upload contract",
    body: "Paste or upload your project contract so ScopeGuard understands what you agreed to ship.",
    icon: FileUp,
  },
  {
    title: "Check requests",
    body: "Paste any client message instantly. Get a clear verdict with clause-level reasoning.",
    icon: MessageSquareText,
  },
  {
    title: "Get paid",
    body: "Send diplomatic replies and invoice drafts for out-of-scope work before it silently piles up.",
    icon: Wallet,
  },
];

export function HowItWorks() {
  return (
    <section className="border-b border-white/5 bg-brand-bg py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-12 text-center">
          <h2 className="font-display text-3xl font-bold text-brand-text sm:text-4xl">
            How it works
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-brand-muted">
            Three calm steps between you and predictable revenue.
          </p>
        </div>
        <div className="grid gap-8 md:grid-cols-3">
          {steps.map((s, idx) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ delay: idx * 0.08 }}
              className="glass rounded-card p-6"
            >
              <motion.div
                className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-brand-accent/20 text-indigo-100"
                animate={{ y: [0, -4, 0] }}
                transition={{ repeat: Infinity, duration: 3.2, delay: idx * 0.2 }}
              >
                <s.icon className="h-6 w-6" />
              </motion.div>
              <h3 className="font-display text-lg font-bold text-brand-text">
                {idx + 1}. {s.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-brand-muted">{s.body}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
