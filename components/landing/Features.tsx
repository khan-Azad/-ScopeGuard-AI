"use client";

import { motion } from "framer-motion";
import {
  Brain,
  Gauge,
  MessageCircle,
  FileSpreadsheet,
  History,
  Globe2,
} from "lucide-react";

export function Features() {
  return (
    <section id="features" className="border-b border-white/5 bg-brand-primary py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-12 text-center">
          <h2 className="font-display text-3xl font-bold text-brand-text sm:text-4xl">
            Everything you need to protect your scope
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-brand-muted">
            A modular bento grid built for clarity — not enterprise bloat.
          </p>
        </div>

        <div className="grid auto-rows-[minmax(140px,auto)] gap-4 md:grid-cols-4">
          <motion.div
            className="glass row-span-2 rounded-card p-6 md:col-span-2 md:row-span-2"
            whileHover={{ y: -4 }}
          >
            <Brain className="mb-4 h-8 w-8 text-indigo-300" />
            <h3 className="font-display text-xl font-bold text-brand-text">
              AI contract analysis
            </h3>
            <ul className="mt-4 space-y-2 text-sm text-brand-muted">
              <li>Groq reads your contract in seconds.</li>
              <li>Flags the majority of common scope creep patterns.</li>
              <li>Works with PDF uploads, pasted text, and messy drafts.</li>
            </ul>
          </motion.div>

          <motion.div
            className="glass rounded-card p-6 md:col-span-2"
            whileHover={{ y: -4 }}
          >
            <Gauge className="mb-3 h-7 w-7 text-emerald-300" />
            <h3 className="font-display text-lg font-bold text-brand-text">
              Instant verdicts
            </h3>
            <p className="mt-2 text-sm text-brand-muted">
              IN SCOPE or OUT OF SCOPE with a 1–10 confidence score and the
              clause that matters most.
            </p>
          </motion.div>

          <motion.div
            className="glass rounded-card p-6 md:col-span-2"
            whileHover={{ y: -4 }}
          >
            <MessageCircle className="mb-3 h-7 w-7 text-indigo-200" />
            <h3 className="font-display text-lg font-bold text-brand-text">
              Professional replies
            </h3>
            <p className="mt-2 text-sm text-brand-muted">
              Warm, diplomatic language you can send as-is — then verify like a
              pro.
            </p>
          </motion.div>

          <motion.div className="glass rounded-card p-5" whileHover={{ y: -4 }}>
            <FileSpreadsheet className="mb-3 h-6 w-6 text-amber-200" />
            <h3 className="font-display text-base font-bold text-brand-text">
              Invoice drafts
            </h3>
            <p className="mt-2 text-xs text-brand-muted">
              One click to copy a structured draft with amounts when the model
              suggests them.
            </p>
          </motion.div>

          <motion.div className="glass rounded-card p-5" whileHover={{ y: -4 }}>
            <History className="mb-3 h-6 w-6 text-sky-200" />
            <h3 className="font-display text-base font-bold text-brand-text">
              History dashboard
            </h3>
            <p className="mt-2 text-xs text-brand-muted">
              Log checks per project and export summaries when you need receipts.
            </p>
          </motion.div>

          <motion.div className="glass rounded-card p-5" whileHover={{ y: -4 }}>
            <Globe2 className="mb-3 h-6 w-6 text-emerald-200" />
            <h3 className="font-display text-base font-bold text-brand-text">
              Global &amp; secure
            </h3>
            <p className="mt-2 text-xs text-brand-muted">
              Built for remote teams worldwide with encryption-minded storage
              patterns.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
