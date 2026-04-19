import Link from "next/link";
import { Github, Linkedin, Twitter } from "lucide-react";
import { LogoMark, LogoText } from "@/components/landing/Logo";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-brand-primary py-14">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-10 md:grid-cols-4">
          <div>
            <div className="flex items-center gap-2">
              <LogoMark className="h-9 w-9" />
              <LogoText />
            </div>
            <p className="mt-3 text-sm text-brand-muted">
              Stop working for free. Get paid for every request.
            </p>
            <div className="mt-4 flex gap-3 text-brand-muted">
              <a
                href="https://twitter.com"
                className="touch-target inline-flex items-center justify-center rounded-button border border-white/10 hover:text-brand-text"
                aria-label="Twitter"
              >
                <Twitter className="h-4 w-4" />
              </a>
              <a
                href="https://github.com"
                className="touch-target inline-flex items-center justify-center rounded-button border border-white/10 hover:text-brand-text"
                aria-label="GitHub"
              >
                <Github className="h-4 w-4" />
              </a>
              <a
                href="https://linkedin.com"
                className="touch-target inline-flex items-center justify-center rounded-button border border-white/10 hover:text-brand-text"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-4 w-4" />
              </a>
            </div>
          </div>
          <div>
            <p className="text-sm font-semibold text-brand-text">Product</p>
            <ul className="mt-3 space-y-2 text-sm text-brand-muted">
              <li>
                <a href="#features" className="hover:text-brand-text">
                  Features
                </a>
              </li>
              <li>
                <a href="#pricing" className="hover:text-brand-text">
                  Pricing
                </a>
              </li>
              <li>
                <a href="#demo" className="hover:text-brand-text">
                  Demo
                </a>
              </li>
              <li>
                <Link href="/changelog" className="hover:text-brand-text">
                  Changelog
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <p className="text-sm font-semibold text-brand-text">Legal</p>
            <ul className="mt-3 space-y-2 text-sm text-brand-muted">
              <li>
                <Link href="/privacy" className="hover:text-brand-text">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-brand-text">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="/gdpr" className="hover:text-brand-text">
                  GDPR
                </Link>
              </li>
              <li>
                <Link href="/refund" className="hover:text-brand-text">
                  Refund Policy
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <p className="text-sm font-semibold text-brand-text">Support</p>
            <ul className="mt-3 space-y-2 text-sm text-brand-muted">
              <li>
                <Link href="/help" className="hover:text-brand-text">
                  Help Center
                </Link>
              </li>
              <li>
                <a href="mailto:support@scopeguard.ai" className="hover:text-brand-text">
                  Contact
                </a>
              </li>
              <li>
                <a href="https://status.scopeguard.ai" className="hover:text-brand-text">
                  Status
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-10 border-t border-white/10 pt-6 text-center text-xs text-brand-muted">
          © 2026 ScopeGuard AI · AI suggestions only — not legal advice · Made with care
          for freelancers worldwide
        </div>
      </div>
    </footer>
  );
}
