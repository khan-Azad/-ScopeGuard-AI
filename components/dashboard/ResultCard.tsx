"use client";

import { motion } from "framer-motion";
import { Copy, Share2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import type { ScopeCheckResult } from "@/lib/groq";

export function ResultCard({
  result,
  onCopy,
}: {
  result: ScopeCheckResult;
  onCopy: () => void;
}) {
  async function share() {
    const text = `${result.verdict} (${result.confidence}/10)\n\n${result.suggested_reply}`;
    if (navigator.share) {
      try {
        await navigator.share({ title: "ScopeGuard verdict", text });
      } catch {
        /* user cancelled */
      }
    } else {
      await navigator.clipboard.writeText(text);
      onCopy();
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-4 rounded-card border border-white/10 bg-brand-card/80 p-5"
    >
      <div className="flex flex-wrap items-center gap-2">
        <span
          className={`rounded-full px-3 py-1 text-xs font-bold ${
            result.verdict === "OUT_OF_SCOPE"
              ? "bg-red-500/20 text-red-100"
              : result.verdict === "IN_SCOPE"
                ? "bg-emerald-500/20 text-emerald-100"
                : "bg-amber-500/20 text-amber-100"
          }`}
        >
          {result.verdict.replaceAll("_", " ")}
        </span>
        <span className="text-xs text-brand-muted">
          Confidence {result.confidence}/10
        </span>
      </div>
      <div>
        <p className="text-xs font-semibold uppercase tracking-wide text-brand-muted">
          Clause
        </p>
        <p className="mt-1 text-sm text-brand-text">
          {result.relevant_clause ?? "—"}
        </p>
      </div>
      <div>
        <p className="text-xs font-semibold uppercase tracking-wide text-brand-muted">
          Reasoning
        </p>
        <p className="mt-1 text-sm text-brand-muted">{result.reasoning}</p>
      </div>
      <div>
        <p className="text-xs font-semibold uppercase tracking-wide text-brand-muted">
          Suggested reply
        </p>
        <p className="mt-1 text-sm leading-relaxed text-brand-text">
          {result.suggested_reply}
        </p>
      </div>
      <div className="flex flex-col gap-2 sm:flex-row">
        <Button type="button" variant="secondary" className="flex-1" onClick={onCopy}>
          <Copy className="h-4 w-4" />
          Copy reply
        </Button>
        <Button type="button" variant="ghost" className="flex-1" onClick={() => void share()}>
          <Share2 className="h-4 w-4" />
          Share
        </Button>
      </div>
      <p className="text-xs text-brand-muted">{result.disclaimer}</p>
    </motion.div>
  );
}
