"use client";

import { useState } from "react";
import { Calculator } from "lucide-react";
import Button from "@/components/ui/Button";

export default function FeeCalculator() {
  const [salePrice, setSalePrice] = useState(480000);

  const rawFee = salePrice * 0.04;
  const exitlyFee = Math.min(40000, Math.max(1500, rawFee));
  const netProceeds = salePrice - exitlyFee;
  const brokerFee = salePrice * 0.12;
  const savings = Math.max(0, brokerFee - exitlyFee);

  const feeNote =
    salePrice * 0.04 < 1500
      ? "Minimum $1,500 success fee applied"
      : salePrice * 0.04 > 40000
      ? "Maximum $40,000 fee cap applied"
      : "Standard 4% success fee";

  return (
    <section className="bg-surface-muted py-16 sm:py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xs sm:p-10">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            {/* Left Slider Controls */}
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-brand">
                <Calculator className="h-3.5 w-3.5" />
                <span>Seller proceeds estimator</span>
              </div>

              <h2 className="mt-3 text-2xl font-bold tracking-tight text-slate-900">
                Calculate your net exit wire
              </h2>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-500 sm:text-sm">
                Adjust your target acquisition price to see Exitly&apos;s capped
                4% success fee compared to a traditional 12% business broker.
              </p>

              <div className="mt-7">
                <div className="flex items-baseline justify-between">
                  <label
                    htmlFor="sale-price-slider"
                    className="text-xs font-semibold text-slate-700"
                  >
                    Estimated sale price
                  </label>
                  <span className="text-2xl font-bold text-slate-900">
                    ${salePrice.toLocaleString()}
                  </span>
                </div>

                <input
                  id="sale-price-slider"
                  type="range"
                  min={25000}
                  max={2000000}
                  step={5000}
                  value={salePrice}
                  onChange={(e) => setSalePrice(Number(e.target.value))}
                  className="mt-4 h-2 w-full cursor-pointer accent-brand"
                />

                <div className="mt-2 flex justify-between text-[11px] text-slate-400">
                  <span>$25K</span>
                  <span>$500K</span>
                  <span>$1M</span>
                  <span>$2M+</span>
                </div>
              </div>
            </div>

            {/* Right Breakdown Card */}
            <div className="rounded-2xl border border-indigo-100 bg-surface-tint/70 p-6 lg:col-span-5">
              <div className="space-y-3.5 border-b border-indigo-100 pb-4 text-sm">
                <div className="flex items-center justify-between">
                  <span className="text-slate-600">Sale price</span>
                  <span className="font-semibold text-slate-900">
                    ${salePrice.toLocaleString()}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-slate-600">Exitly success fee</span>
                    <p className="text-[10px] text-brand">{feeNote}</p>
                  </div>
                  <span className="font-semibold text-slate-900">
                    -${exitlyFee.toLocaleString()}
                  </span>
                </div>
              </div>

              <div className="mt-4 flex items-baseline justify-between">
                <span className="text-xs font-semibold text-slate-700">
                  Your net payout
                </span>
                <span className="text-2xl font-bold text-emerald-600">
                  ${netProceeds.toLocaleString()}
                </span>
              </div>

              <div className="mt-3 rounded-xl bg-white px-3.5 py-2.5 text-xs text-slate-600">
                You save{" "}
                <span className="font-bold text-slate-900">
                  ${savings.toLocaleString()}
                </span>{" "}
                vs. a traditional 12% M&amp;A broker.
              </div>

              <div className="mt-5">
                <Button
                  href="/signup?role=seller"
                  variant="primary"
                  size="md"
                  fullWidth
                >
                  Get a free valuation
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}