"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { useToast } from "@/components/ui/Toast";
import { createClient } from "@/lib/supabase-browser";

export default function SettingsPage() {
  const router = useRouter();
  const { push } = useToast();
  const [email, setEmail] = useState<string | null>(null);

  useEffect(() => {
    void (async () => {
      try {
        const supabase = createClient();
        const { data } = await supabase.auth.getUser();
        setEmail(data.user?.email ?? null);
      } catch {
        setEmail(null);
      }
    })();
  }, []);

  async function signOut() {
    try {
      const supabase = createClient();
      await supabase.auth.signOut();
      push("Signed out.", "success");
      router.push("/");
      router.refresh();
    } catch {
      push("Could not sign out.", "error");
    }
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display text-3xl font-bold text-brand-text">Settings</h1>
        <p className="mt-2 max-w-2xl text-sm text-brand-muted">
          Manage authentication for this workspace. Billing controls live in Paddle’s
          customer portal once subscriptions are active.
        </p>
      </div>
      <div className="rounded-card border border-white/10 bg-brand-card/60 p-6">
        <p className="text-xs font-semibold uppercase tracking-wide text-brand-muted">
          Account email
        </p>
        <p className="mt-2 text-sm text-brand-text">{email ?? "Loading…"}</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Button type="button" variant="secondary" onClick={() => void signOut()}>
            Sign out
          </Button>
        </div>
      </div>
    </div>
  );
}
