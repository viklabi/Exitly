"use client";

import { ShieldCheck } from "lucide-react";

export type PricingAudience = "sellers" | "buyers";

interface PricingHeroProps {
  audience: PricingAudience;
  onAudienceChange: (audience: PricingAudience) => void;
}

export default function PricingHero({
  audience,
  onAudienceChange,
}: PricingHeroProps) {
  return (
    <section className="bg-linear-to-b from-[#F5F5FF] via-[#F9F9FF] to-white pt-12 pb-10 sm:pt-16 sm:pb-14">
      <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <div className="inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-white px-3.5 py-1 text-xs font-medium text-slate-600 shadow-2xs">
          <ShieldCheck className="h-3.5 w-3.5 text-brand" />
          <span>No upfront listing fees · Aligned incentives</span>
        </div>

        <h1 className="mt-5 text-3xl font-bold tracking-tight text-slate-900 sm:text-5xl">
          Simple, transparent{" "}
          <span className="text-brand">success-based</span> pricing
        </h1>

        <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
          Founders list for free and only pay when funds clear escrow. Buyers
          can browse every verified listing at no cost before upgrading for
          instant NDA data rooms.
        </p>

        {/* Audience Toggle */}
        <div className="mt-8 inline-flex rounded-xl border border-slate-200 bg-white p-1 shadow-2xs">
          <button
            type="button"
            onClick={() => onAudienceChange("sellers")}
            className={`rounded-lg px-5 py-2 text-xs font-semibold transition-all cursor-pointer sm:text-sm ${
              audience === "sellers"
                ? "bg-brand text-white shadow-xs"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            For sellers
          </button>
          <button
            type="button"
            onClick={() => onAudienceChange("buyers")}
            className={`rounded-lg px-5 py-2 text-xs font-semibold transition-all cursor-pointer sm:text-sm ${
              audience === "buyers"
                ? "bg-brand text-white shadow-xs"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            For buyers
          </button>
        </div>
      </div>
    </section>
  );
}