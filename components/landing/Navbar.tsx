"use client";

import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";
import { LogoMark, LogoText } from "@/components/landing/Logo";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { href: "#features", label: "Features" },
    { href: "#pricing", label: "Pricing" },
    { href: "#demo", label: "Demo" },
    { href: "/blog", label: "Blog" },
  ];

  return (
    <header
      className={`fixed top-0 z-50 w-full transition-all ${
        scrolled ? "border-b border-white/10 bg-brand-primary/70 backdrop-blur-xl" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2">
          <LogoMark className="h-9 w-9" />
          <LogoText />
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm font-medium text-brand-muted transition hover:text-brand-text"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:block">
          <Link href="/signup">
            <Button type="button" className="animate-pulse-soft px-6">
              Start Free
            </Button>
          </Link>
        </div>

        <button
          type="button"
          className="touch-target inline-flex items-center justify-center rounded-button border border-white/10 text-brand-text md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "spring", stiffness: 260, damping: 28 }}
            className="fixed inset-0 z-40 flex flex-col bg-brand-bg/98 p-6 pt-24 md:hidden"
          >
            <button
              type="button"
              aria-label="Close menu overlay"
              className="absolute inset-0 -z-10"
              onClick={() => setOpen(false)}
            />
            <div className="relative z-10 flex flex-col gap-4">
              {links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="touch-target flex items-center rounded-button border border-white/10 px-4 py-3 text-base font-semibold text-brand-text"
                >
                  {l.label}
                </a>
              ))}
              <Link href="/signup" onClick={() => setOpen(false)}>
                <Button type="button" className="w-full">
                  Start Free
                </Button>
              </Link>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
