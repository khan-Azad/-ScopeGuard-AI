import { Navbar } from "@/components/landing/Navbar";
import { Hero } from "@/components/landing/Hero";
import {
  ComparisonTable,
  ExitIntentOffer,
  HeroTicker,
  LiveCounter,
  StickyPromoBar,
} from "@/components/landing/ConversionWidgets";
import { LiveDemo } from "@/components/landing/LiveDemo";
import { HowItWorks } from "@/components/landing/HowItWorks";
import { Features } from "@/components/landing/Features";
import { PainVsSolution } from "@/components/landing/PainVsSolution";
import { Testimonials } from "@/components/landing/Testimonials";
import { Pricing } from "@/components/landing/Pricing";
import { FAQ } from "@/components/landing/FAQ";
import { TrustBadges } from "@/components/landing/TrustBadges";
import { Footer } from "@/components/landing/Footer";
import { Button } from "@/components/ui/Button";
import Link from "next/link";

export default function LandingPage() {
  return (
    <main className="bg-brand-bg">
      <Navbar />
      <Hero />
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <HeroTicker />
        <div className="mt-3">
          <LiveCounter />
        </div>
      </div>
      <TrustBadges />
      <LiveDemo />
      <HowItWorks />
      <Features />
      <PainVsSolution />
      <Testimonials />
      <Pricing />
      <ComparisonTable />
      <FAQ />
      <section className="border-b border-white/5 bg-gradient-to-b from-brand-primary to-brand-bg py-20">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
          <h2 className="font-display text-3xl font-bold text-brand-text sm:text-4xl">
            Start recovering lost revenue today
          </h2>
          <p className="mt-3 text-brand-muted">
            Join 500+ freelancers who stopped working for free. Your first checks are
            on us.
          </p>
          <div className="mt-8 flex justify-center">
            <Link href="/signup">
              <Button type="button" className="px-10 py-4 text-base">
                Start Free — No Credit Card
              </Button>
            </Link>
          </div>
        </div>
      </section>
      <Footer />
      <ExitIntentOffer />
      <StickyPromoBar />
    </main>
  );
}
