"use client";

import { useState } from "react";
import Header from "@/components/layout/Header";
import PricingHero, { type PricingAudience } from "@/components/pricing/PricingHero";
import PricingPlans from "@/components/pricing/PricingPlans";
import FeeCalculator from "@/components/pricing/FeeCalculator";
import PricingComparison from "@/components/pricing/PricingComparison";
import FaqSection from "@/components/landing/FaqSection";
import CtaBanner from "@/components/landing/CtaBanner";
import Footer from "@/components/layout/Footer";

export default function PricingPage() {
  const [audience, setAudience] = useState<PricingAudience>("sellers");

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Header />
      <main>
        <PricingHero audience={audience} onAudienceChange={setAudience} />
        <PricingPlans audience={audience} />
        <FeeCalculator />
        <PricingComparison />
        <FaqSection />
        <CtaBanner />
      </main>
      <Footer />
    </div>
  );
}