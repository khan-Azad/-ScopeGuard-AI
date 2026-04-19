import type { Metadata } from "next";

const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? "https://scopeguard.ai";

export const siteMetadata: Metadata = {
  metadataBase: new URL(appUrl),
  title: "ScopeGuard AI — Stop Working For Free | AI Scope Creep Detector",
  description:
    "AI instantly detects if client requests are in your contract. Auto-generate professional invoices for out-of-scope work. Used by 500+ freelancers globally. Free to start.",
  keywords: [
    "scope creep detector",
    "freelancer contract tool",
    "AI contract analysis",
    "scope creep prevention",
    "freelancer invoice generator",
    "out of scope detector",
    "client request checker",
    "freelance project management",
    "scope creep software 2026",
    "AI scope checker",
  ],
  openGraph: {
    title: "ScopeGuard AI — Stop Working For Free",
    description: "AI detects scope creep in seconds. Recover $800+/month.",
    url: "https://scopeguard.ai",
    siteName: "ScopeGuard AI",
    images: [{ url: "/opengraph-image", width: 1200, height: 630 }],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "ScopeGuard AI — Stop Working For Free",
    description: "AI scope creep detector for freelancers",
    images: ["/opengraph-image"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  alternates: {
    canonical: "https://scopeguard.ai",
  },
};

export function jsonLdStringify(data: unknown) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
