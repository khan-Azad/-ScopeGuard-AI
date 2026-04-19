"use client";

import { useState } from "react";
import { UploadCloud, Loader2 } from "lucide-react";
import { useToast } from "@/components/ui/Toast";

export function ContractUpload({
  onUploaded,
}: {
  onUploaded?: (payload: { name: string; text: string }) => void;
}) {
  const { push } = useToast();
  const [name, setName] = useState("New agreement");
  const [busy, setBusy] = useState(false);

  async function upload(file: File | null) {
    if (!file) return;
    setBusy(true);
    try {
      const fd = new FormData();
      fd.append("file", file);
      fd.append("name", name);
      const res = await fetch("/api/upload-contract", {
        method: "POST",
        body: fd,
      });
      const data = (await res.json()) as
        | { ok: true; contract: { name: string; original_text: string } }
        | { ok: false; error: string };
      if (!res.ok || !data.ok) {
        push("ok" in data && !data.ok ? data.error : "Upload failed.", "error");
        return;
      }
      push("Contract saved from PDF.", "success");
      onUploaded?.({
        name: data.contract.name,
        text: data.contract.original_text,
      });
    } catch {
      push("Network error during upload.", "error");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="space-y-4 rounded-card border border-white/10 bg-brand-card/60 p-5">
      <div>
        <label className="text-sm font-semibold text-brand-text">Contract name</label>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="mt-2 w-full rounded-button border border-white/10 bg-brand-bg px-3 py-3 text-sm text-brand-text outline-none ring-brand-accent/30 focus:ring-2"
        />
      </div>
      <div>
        <label className="text-sm font-semibold text-brand-text">PDF upload</label>
        <p className="mt-1 text-xs text-brand-muted">
          We extract readable text on the server. Scanned PDFs may need OCR outside
          ScopeGuard.
        </p>
        <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-center">
          <label className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-button border border-dashed border-white/20 bg-brand-bg px-4 py-6 text-sm text-brand-muted hover:border-brand-accent/60 hover:text-brand-text sm:flex-1">
            <UploadCloud className="h-5 w-5" />
            <span>Choose PDF</span>
            <input
              type="file"
              accept="application/pdf"
              className="hidden"
              disabled={busy}
              onChange={(e) => void upload(e.target.files?.[0] ?? null)}
            />
          </label>
          {busy ? (
            <span className="inline-flex items-center gap-2 text-xs text-brand-muted">
              <Loader2 className="h-4 w-4 animate-spin" />
              Extracting text…
            </span>
          ) : null}
        </div>
      </div>
    </div>
  );
}
