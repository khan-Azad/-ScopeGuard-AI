import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Sora } from "next/font/google";
import { headers } from "next/headers";
import "./globals.css";
import { siteMetadata } from "@/lib/seo";
import { Providers } from "@/components/providers";
import { PaddleScript } from "@/components/PaddleScript";
import { CookieBanner } from "@/components/CookieBanner";
import { LegalDisclaimer } from "@/components/LegalDisclaimer";

const display = Sora({
  subsets: ["latin"],
  variable: "--font-cabinet",
  display: "swap",
});

const body = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-general",
  display: "swap",
});

export const metadata: Metadata = siteMetadata;

const EU = new Set([
  "AT",
  "BE",
  "BG",
  "HR",
  "CY",
  "CZ",
  "DK",
  "EE",
  "FI",
  "FR",
  "DE",
  "GR",
  "HU",
  "IE",
  "IT",
  "LV",
  "LT",
  "LU",
  "MT",
  "NL",
  "PL",
  "PT",
  "RO",
  "SK",
  "SI",
  "ES",
  "SE",
  "IS",
  "LI",
  "NO",
]);

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const h = await headers();
  const country = h.get("cf-ipcountry") ?? "";
  const isEu = country ? EU.has(country) : false;

  return (
    <html lang="en" className="dark">
      <head>
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
      </head>
      <body
        className={`${display.variable} ${body.variable} min-h-screen bg-brand-bg pb-24 font-body antialiased lg:pb-0`}
      >
        <Providers>
          <PaddleScript />
          {children}
          <div className="pointer-events-none fixed bottom-20 left-2 right-2 z-[5] opacity-80 sm:bottom-24 lg:bottom-4">
            <LegalDisclaimer />
          </div>
          <CookieBanner isEu={isEu} />
        </Providers>
      </body>
    </html>
  );
}
