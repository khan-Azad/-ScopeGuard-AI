"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { useToast } from "@/components/ui/Toast";
import { createClient } from "@/lib/supabase-browser";

export default function LoginPage() {
  const router = useRouter();
  const { push } = useToast();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    try {
      const supabase = createClient();
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) {
        push(error.message, "error");
        return;
      }
      push("Signed in successfully.", "success");
      router.push("/dashboard");
      router.refresh();
    } catch {
      push("Supabase is not configured in this environment.", "error");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-brand-bg px-4 py-16">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md rounded-card border border-white/10 bg-brand-card/80 p-8 shadow-2xl backdrop-blur"
      >
        <h1 className="font-display text-2xl font-bold text-brand-text">
          Welcome back
        </h1>
        <p className="mt-2 text-sm text-brand-muted">
          Sign in to protect your scope across every client thread.
        </p>
        <form className="mt-8 space-y-4" onSubmit={(e) => void onSubmit(e)}>
          <div>
            <label className="text-xs font-semibold text-brand-muted">Email</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1 w-full rounded-button border border-white/10 bg-brand-bg px-3 py-3 text-sm text-brand-text outline-none ring-brand-accent/30 focus:ring-2"
            />
          </div>
          <div>
            <label className="text-xs font-semibold text-brand-muted">Password</label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-1 w-full rounded-button border border-white/10 bg-brand-bg px-3 py-3 text-sm text-brand-text outline-none ring-brand-accent/30 focus:ring-2"
            />
          </div>
          <Button type="submit" className="w-full" disabled={loading}>
            {loading ? "Signing in…" : "Sign in"}
          </Button>
        </form>
        <p className="mt-6 text-center text-xs text-brand-muted">
          No account yet?{" "}
          <Link href="/signup" className="text-indigo-300 hover:underline">
            Create one
          </Link>
        </p>
      </motion.div>
    </div>
  );
}
