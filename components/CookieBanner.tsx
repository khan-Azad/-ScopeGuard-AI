"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";

const STORAGE_KEY = "sg_cookie_consent";

export function CookieBanner({ isEu }: { isEu: boolean }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!isEu) return;
    try {
      const v = window.localStorage.getItem(STORAGE_KEY);
      if (!v) setVisible(true);
    } catch {
      setVisible(true);
    }
  }, [isEu]);

  if (!isEu || !visible) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-[150] border-t border-white/10 bg-brand-card/95 p-4 backdrop-blur">
      <div className="mx-auto flex max-w-5xl flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-brand-text">
          We use essential cookies to keep you signed in and protect your account.
          No marketing trackers. Read our{" "}
          <a href="/privacy" className="text-indigo-300 underline-offset-4 hover:underline">
            Privacy Policy
          </a>
          .
        </p>
        <Button
          type="button"
          variant="primary"
          className="shrink-0"
          onClick={() => {
            try {
              window.localStorage.setItem(STORAGE_KEY, "1");
            } catch {
              /* ignore */
            }
            setVisible(false);
          }}
        >
          Accept essential cookies
        </Button>
      </div>
    </div>
  );
}
