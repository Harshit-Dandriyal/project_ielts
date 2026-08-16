import type { Metadata } from "next";
import { FinalCTA } from "@/components/landing/final-cta";
import { Footer } from "@/components/landing/footer";
import { Hero } from "@/components/landing/hero";
import { HowItWorks } from "@/components/landing/how-it-works";
import { ModuleCards } from "@/components/landing/module-cards";
import { Navbar } from "@/components/landing/navbar";
import { Pricing } from "@/components/landing/pricing";
import { TrustSection } from "@/components/landing/trust-section";

export const metadata: Metadata = {
  title: "IELTS Master — Know Your Band, Improve With Precision",
  description:
    "Premium IELTS preparation with realistic practice, AI-powered feedback, band estimates, and personalized learning paths.",
};

export default function Home() {
  return (
    <div className="min-h-screen bg-white font-sans text-slate-900">
      <Navbar />
      <main>
        <Hero />
        <TrustSection />
        <ModuleCards />
        <HowItWorks />
        <Pricing />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}
