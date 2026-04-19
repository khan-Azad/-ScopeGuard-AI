"use client";

import { useState } from "react";
import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { useToast } from "@/components/ui/Toast";
import type { ScopeCheckResult } from "@/lib/groq";
import { ResultCard } from "@/components/dashboard/ResultCard";

export function ScopeChecker({ defaultContract }: { defaultContract?: string }) {
  const { push } = useToast();
  const [contract, setContract] = useState(
    defaultContract ??
      "Describe what is in and out of scope, payment terms, and timeline."
  );
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<ScopeCheckResult | null>(null);

  async function run() {
    setLoading(true);
    setResult(null);
    try {
      const res = await fetch("/api/check-scope", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ contractText: contract, clientMessage: message }),
      });
      const data = (await res.json()) as
        | { ok: true; result: ScopeCheckResult }
        | { ok: false; error: string };
      if (!res.ok || !data.ok) {
        push("ok" in data && !data.ok ? data.error : "Check failed.", "error");
        return;
      }
      setResult(data.result);
      push("Scope check complete.", "success");
    } catch {
      push("Network error.", "error");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-4">
      <div>
        <label className="text-sm font-semibold text-brand-text">Active contract</label>
        <textarea
          value={contract}
          onChange={(e) => setContract(e.target.value)}
          rows={8}
          className="mt-2 w-full rounded-card border border-white/10 bg-brand-bg p-3 text-sm text-brand-text outline-none ring-brand-accent/30 focus:ring-2"
        />
      </div>
      <div>
        <label className="text-sm font-semibold text-brand-text">Client message</label>
        <textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          rows={3}
          maxLength={500}
          className="mt-2 w-full rounded-card border border-white/10 bg-brand-bg p-3 text-sm text-brand-text outline-none ring-brand-accent/30 focus:ring-2"
        />
      </div>
      <Button
        type="button"
        onClick={() => void run()}
        disabled={loading}
        className="w-full sm:w-auto"
      >
        {loading ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Checking…
          </>
        ) : (
          "Run scope check"
        )}
      </Button>
      {result ? (
        <ResultCard
          result={result}
          onCopy={() => {
            void navigator.clipboard.writeText(result.suggested_reply);
            push("Copied suggested reply.", "success");
          }}
        />
      ) : null}
    </div>
  );
}
