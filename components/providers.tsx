"use client";

import { Analytics } from "@vercel/analytics/react";
import type { ReactNode } from "react";
import { ToastProvider } from "@/components/ui/Toast";

export function Providers({ children }: { children: ReactNode }) {
  return (
    <ToastProvider>
      {children}
      <Analytics />
    </ToastProvider>
  );
}
