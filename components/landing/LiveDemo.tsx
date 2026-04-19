"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Loader2, Copy, FileText } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { useToast } from "@/components/ui/Toast";
import type { ScopeCheckResult } from "@/lib/groq";

const DEFAULT_CONTRACT = `I will build a 5-page website including:
Home, About, Services, Contact, Portfolio.
Payment: $1500. Timeline: 3 weeks.
Excluded: E-commerce, Blog, Logo design.`;

export function LiveDemo() {
  const { push } = useToast();
  const [contract, setContract] = useState(DEFAULT_CONTRACT);
  const [message, setMessage] = useState(
    "Can you also add a blog section?"
  );
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [result, setResult] = useState<ScopeCheckResult | null>(null);
  const progressRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (progressRef.current) window.clearInterval(progressRef.current);
    };
  }, []);

  async function analyze() {
    setLoading(true);
    setResult(null);
    setProgress(0);
    if (progressRef.current) window.clearInterval(progressRef.current);
    progressRef.current = window.setInterval(() => {
      setProgress((p) => (p >= 92 ? p : p + 6));
    }, 160);

    try {
      const res = await fetch("/api/check-scope", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ contractText: contract, clientMessage: message }),
      });
      const data = (await res.json()) as
        | { ok: true; result: ScopeCheckResult }
        | { ok: false; error: string };

      if (!res.ok || !("ok" in data) || !data.ok) {
        const err =
          "ok" in data && !data.ok
            ? data.error
            : "Something went wrong. Please try again.";
        push(err, "error");
        return;
      }
      setProgress(100);
      setResult(data.result);
      push("Analysis complete.", "success");
    } catch {
      push("Network error. Check your connection and try again.", "error");
    } finally {
      if (progressRef.current) window.clearInterval(progressRef.current);
      setLoading(false);
    }
  }

  function verdictLabel(v: ScopeCheckResult["verdict"]) {
    if (v === "IN_SCOPE") return "IN SCOPE";
    if (v === "OUT_OF_SCOPE") return "OUT OF SCOPE";
    return "UNCLEAR";
  }

  function copyReply() {
    if (!result?.suggested_reply) return;
    void navigator.clipboard.writeText(result.suggested_reply);
    push("Reply copied to clipboard.", "success");
  }

  function draftInvoice() {
    if (!result) return;
    const lines = [
      "INVOICE DRAFT (ScopeGuard AI)",
      "",
      `Line item: Additional work — ${verdictLabel(result.verdict)}`,
      result.suggested_price_usd
        ? `Suggested amount: $${result.suggested_price_usd.toFixed(2)} USD`
        : "Suggested amount: (set your rate)",
      result.estimated_extra_hours
        ? `Estimated hours: ${result.estimated_extra_hours}`
        : "",
      "",
      "Notes:",
      result.reasoning,
      "",
      result.disclaimer,
    ].filter(Boolean);
    void navigator.clipboard.writeText(lines.join("\n"));
    push("Invoice draft copied. Paste into your billing tool.", "success");
  }

  return (
    <section id="demo" className="border-b border-white/5 bg-brand-primary py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-10 text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-indigo-300">
            Live interactive demo
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold text-brand-text sm:text-4xl">
            Try ScopeGuard on a real message — no signup
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-brand-muted">
            Paste a contract snippet and a client request. We call Groq on the
            server and return structured JSON you can trust in your workflow.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          <div className="space-y-4">
            <label className="block text-sm font-semibold text-brand-text">
              Contract text
            </label>
            <textarea
              value={contract}
              onChange={(e) => setContract(e.target.value)}
              rows={10}
              className="w-full resize-y rounded-card border border-white/10 bg-brand-card/80 p-4 text-sm leading-relaxed text-brand-text outline-none ring-brand-accent/40 focus:ring-2"
            />
            <label className="block text-sm font-semibold text-brand-text">
              Client message
            </label>
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              rows={3}
              maxLength={500}
              className="w-full resize-y rounded-card border border-white/10 bg-brand-card/80 p-4 text-sm text-brand-text outline-none ring-brand-accent/40 focus:ring-2"
            />
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <Button
                type="button"
                onClick={() => void analyze()}
                disabled={loading}
                className="w-full sm:w-auto"
              >
                {loading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Analyzing…
                  </>
                ) : (
                  "Analyze with AI"
                )}
              </Button>
              <span className="text-xs text-brand-muted">
                Server-side AI · inputs sanitized · rate limited for abuse
                protection
              </span>
            </div>
            {loading ? (
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs text-brand-muted">
                  <span>Analyzing contract…</span>
                  <span>{progress}%</span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-white/10">
                  <motion.div
                    className="h-full rounded-full bg-gradient-to-r from-brand-accent to-purple-400"
                    initial={{ width: 0 }}
                    animate={{ width: `${progress}%` }}
                    transition={{ type: "spring", stiffness: 120, damping: 18 }}
                  />
                </div>
              </div>
            ) : null}
          </div>

          <div className="rounded-card border border-white/10 bg-brand-card/60 p-6">
            {!result ? (
              <div className="flex h-full min-h-[280px] flex-col items-center justify-center gap-3 text-center text-brand-muted">
                <FileText className="h-10 w-10 text-indigo-300/80" />
                <p className="max-w-xs text-sm">
                  Your verdict, clause match, confidence, and a diplomatic reply
                  will appear here.
                </p>
              </div>
            ) : (
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-4"
              >
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-bold ${
                      result.verdict === "OUT_OF_SCOPE"
                        ? "bg-red-500/20 text-red-200"
                        : result.verdict === "IN_SCOPE"
                          ? "bg-emerald-500/20 text-emerald-200"
                          : "bg-amber-500/20 text-amber-100"
                    }`}
                  >
                    {result.verdict === "OUT_OF_SCOPE"
                      ? "❌ OUT OF SCOPE"
                      : result.verdict === "IN_SCOPE"
                        ? "✅ IN SCOPE"
                        : "⚠ UNCLEAR"}
                  </span>
                  <span className="text-xs text-brand-muted">
                    Confidence: {result.confidence}/10
                  </span>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-brand-muted">
                    Relevant clause
                  </p>
                  <p className="mt-1 text-sm text-brand-text">
                    {result.relevant_clause ?? "No single clause stood out."}
                  </p>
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
                  <Button
                    type="button"
                    variant="secondary"
                    onClick={copyReply}
                    className="flex-1"
                  >
                    <Copy className="h-4 w-4" />
                    Copy reply
                  </Button>
                  <Button
                    type="button"
                    variant="ghost"
                    onClick={draftInvoice}
                    className="flex-1"
                  >
                    Generate invoice draft
                  </Button>
                </div>
                <p className="text-xs text-brand-muted">{result.disclaimer}</p>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
