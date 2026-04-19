"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    q: "How accurate is the AI?",
    a: "ScopeGuard is tuned for practical freelance agreements. Accuracy depends on how clearly your contract is written. When language is ambiguous, the model lowers confidence and marks the verdict as UNCLEAR so you can decide.",
  },
  {
    q: "What contract formats are supported?",
    a: "You can paste plain text on the landing demo. In the product dashboard you can upload PDFs for text extraction. DOCX support can be layered in later, but PDF and text cover most real projects today.",
  },
  {
    q: "Is my contract data safe?",
    a: "Contract text is processed on secure infrastructure and stored only when you are signed in and choose to save it. Configure encryption keys in production so stored text is ciphertext at rest.",
  },
  {
    q: "Do I need technical skills?",
    a: "No. If you can paste a message and read a short verdict card, you can use ScopeGuard. The dashboard mirrors the same flow with history for power users.",
  },
  {
    q: "What languages does it support?",
    a: "The model can reason across many languages, but the highest reliability is still for English contracts. If you work internationally, paste the controlling language version first.",
  },
  {
    q: "Can I use it for any industry?",
    a: "Yes — from design retainers to engineering statements of work. The more specific your contract, the sharper the boundaries ScopeGuard can enforce with you.",
  },
  {
    q: "How does billing work?",
    a: "Paid plans are billed through Paddle, which acts as Merchant of Record and handles VAT in supported regions. You can cancel anytime from your billing portal.",
  },
  {
    q: "What if I want a refund?",
    a: "We offer a 7-day money-back window on eligible subscriptions. Email support and we will route you through Paddle’s standard refund flow.",
  },
];

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="border-b border-white/5 bg-brand-primary py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <div className="mb-10 text-center">
          <h2 className="font-display text-3xl font-bold text-brand-text sm:text-4xl">
            Frequently asked questions
          </h2>
        </div>
        <div className="space-y-3">
          {faqs.map((item, idx) => {
            const isOpen = open === idx;
            return (
              <div
                key={item.q}
                className="overflow-hidden rounded-card border border-white/10 bg-brand-card/70"
              >
                <button
                  type="button"
                  className="flex w-full touch-target items-center justify-between gap-4 px-4 py-4 text-left text-sm font-semibold text-brand-text sm:text-base"
                  onClick={() => setOpen(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                >
                  <span>{item.q}</span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-brand-muted transition ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen ? (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                    >
                      <p className="px-4 pb-4 text-sm leading-relaxed text-brand-muted">
                        {item.a}
                      </p>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
