"use client";

import { motion } from "framer-motion";

export function PainVsSolution() {
  return (
    <section className="border-b border-white/5 bg-brand-bg py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-10 text-center">
          <h2 className="font-display text-3xl font-bold text-brand-text sm:text-4xl">
            The quiet cost of “just one more tweak”
          </h2>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          <motion.div
            className="rounded-card border border-red-500/25 bg-red-500/5 p-6"
            initial={{ opacity: 0, x: -12 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h3 className="font-display text-lg font-bold text-red-100">
              Without ScopeGuard AI
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-red-100/90">
              <li>😤 Working extra hours for free.</li>
              <li>😰 Awkward client conversations you keep postponing.</li>
              <li>💸 Losing $800+/month in unbilled work.</li>
              <li>😩 No proof when disputes arise.</li>
            </ul>
          </motion.div>
          <motion.div
            className="rounded-card border border-emerald-500/25 bg-emerald-500/5 p-6"
            initial={{ opacity: 0, x: 12 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h3 className="font-display text-lg font-bold text-emerald-100">
              With ScopeGuard AI
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-emerald-100/90">
              <li>✅ Every request checked in seconds.</li>
              <li>✅ Professional replies auto-generated.</li>
              <li>✅ Recover $800+/month on average.</li>
              <li>✅ Full audit trail for disputes.</li>
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
