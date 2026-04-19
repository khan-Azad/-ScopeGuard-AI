"use client";

import { motion, useMotionValue, useTransform, PanInfo } from "framer-motion";
import type { ScopeCheckRow } from "@/lib/types";

export function HistoryTable({ rows }: { rows: ScopeCheckRow[] }) {
  if (!rows.length) {
    return (
      <p className="text-sm text-brand-muted">
        No checks yet. Run your first scope check to populate this list.
      </p>
    );
  }

  return (
    <div className="space-y-3 lg:hidden">
      {rows.map((r) => (
        <SwipeRow key={r.id} row={r} />
      ))}
    </div>
  );
}

function SwipeRow({ row }: { row: ScopeCheckRow }) {
  const x = useMotionValue(0);
  const hint = useTransform(x, [-80, 0, 80], [1, 0, 1]);

  return (
    <motion.div
      drag="x"
      dragConstraints={{ left: 0, right: 0 }}
      style={{ x }}
      onDragEnd={(_e: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
        if (Math.abs(info.offset.x) > 70) {
          void navigator.clipboard.writeText(row.client_message);
        }
      }}
      className="rounded-card border border-white/10 bg-brand-card/70 p-4"
    >
      <div className="flex items-center justify-between gap-2">
        <p className="text-xs font-semibold uppercase tracking-wide text-brand-muted">
          {new Date(row.created_at).toLocaleString()}
        </p>
        <span className="rounded-full bg-white/10 px-2 py-0.5 text-[10px] font-bold text-brand-text">
          {row.verdict.replaceAll("_", " ")}
        </span>
      </div>
      <p className="mt-2 line-clamp-3 text-sm text-brand-text">{row.client_message}</p>
      <motion.p style={{ opacity: hint }} className="mt-2 text-[10px] text-brand-muted">
        Swipe to copy message
      </motion.p>
    </motion.div>
  );
}

export function HistoryTableDesktop({ rows }: { rows: ScopeCheckRow[] }) {
  if (!rows.length) {
    return null;
  }
  return (
    <div className="hidden overflow-x-auto rounded-card border border-white/10 lg:block">
      <table className="min-w-full text-left text-sm">
        <thead className="bg-white/5 text-xs uppercase tracking-wide text-brand-muted">
          <tr>
            <th className="px-4 py-3">When</th>
            <th className="px-4 py-3">Verdict</th>
            <th className="px-4 py-3">Message</th>
            <th className="px-4 py-3">Confidence</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.id} className="border-t border-white/10">
              <td className="px-4 py-3 text-xs text-brand-muted">
                {new Date(r.created_at).toLocaleString()}
              </td>
              <td className="px-4 py-3 text-xs font-semibold text-brand-text">
                {r.verdict.replaceAll("_", " ")}
              </td>
              <td className="max-w-md px-4 py-3 text-xs text-brand-muted">
                {r.client_message}
              </td>
              <td className="px-4 py-3 text-xs text-brand-text">{r.confidence}/10</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
