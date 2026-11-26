"use client";

import { useState } from "react";
import {
  Search,
  ArrowRight,
  ShieldCheck,
  Lock,
  Landmark,
  BadgeCheck,
  Bookmark,
  TrendingUp,
} from "lucide-react";
import Button from "@/components/ui/Button";
import AppImage from "@/components/ui/AppImage";

export default function Hero() {
  const [saved, setSaved] = useState(false);

  return (
    <section className="relative overflow-hidden bg-linear-to-b from-[#F5F5FF] via-[#F9F9FF] to-white pt-10 pb-16 sm:pt-16 sm:pb-24">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-2 sm:px-4 lg:grid-cols-12 lg:gap-10 lg:px-6">
        {/* Left Copy Column */}
        <div className="lg:col-span-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-white px-3 py-1 text-xs font-medium text-slate-600 shadow-2xs">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            <span>212 startups listed this month</span>
          </div>

          <h1 className="mt-5 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl lg:leading-[1.12]">
            Your startup deserves the{" "}
            <span className="text-brand">right buyer</span>
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600">
            Exitly connects founders with verified investors, acquirers and
            indie hackers. List in minutes, share financials privately, and
            close with escrow-backed confidence.
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Button
              href="/browse"
              variant="primary"
              size="lg"
              leftIcon={<Search className="h-4 w-4" />}
            >
              Browse startups
            </Button>
            <Button
              href="/signup?role=seller"
              variant="secondary"
              size="lg"
              rightIcon={<ArrowRight className="h-4 w-4" />}
            >
              List your startup
            </Button>
          </div>

          {/* Trust Badges */}
          <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2.5 text-xs font-medium text-slate-600">
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-4 w-4 text-brand" />
              Verified financials
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Lock className="h-4 w-4 text-brand" />
              NDA-gated data rooms
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Landmark className="h-4 w-4 text-brand" />
              Escrow on every deal
            </span>
          </div>
        </div>

        {/* Right Interactive Ledgerly Card */}
        <div className="relative lg:col-span-6">
          <div className="rounded-3xl border border-indigo-100/80 bg-white/70 p-3 shadow-xl shadow-indigo-950/5 backdrop-blur-xs sm:p-4">
            <div className="rounded-2xl border border-slate-100 bg-white p-5 sm:p-6">
              {/* Card Top Row */}
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-sky-600 text-white shadow-xs">
                    <span className="text-base font-bold">L</span>
                  </div>
                  <div>
                    <div className="flex items-center gap-1.5">
                      <span className="font-semibold text-slate-900">
                        Ledgerly
                      </span>
                      <BadgeCheck className="h-4 w-4 text-brand" />
                    </div>
                    <p className="text-xs text-slate-500">
                      Bookkeeping for Shopify merchants
                    </p>
                  </div>
                </div>
                <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700">
                  +3.8% MoM
                </span>
              </div>

              {/* Financial Metric Boxes */}
              <div className="mt-5 grid grid-cols-3 gap-2.5">
                <div className="rounded-xl border border-slate-100 bg-slate-50/70 p-3">
                  <p className="text-[11px] text-slate-500">Asking</p>
                  <p className="mt-0.5 text-sm font-bold text-slate-900 sm:text-base">
                    $1.35M
                  </p>
                </div>
                <div className="rounded-xl border border-slate-100 bg-slate-50/70 p-3">
                  <p className="text-[11px] text-slate-500">MRR</p>
                  <p className="mt-0.5 text-sm font-bold text-slate-900 sm:text-base">
                    $46.5K
                  </p>
                </div>
                <div className="rounded-xl border border-slate-100 bg-slate-50/70 p-3">
                  <p className="text-[11px] text-slate-500">Profit/yr</p>
                  <p className="mt-0.5 text-sm font-bold text-slate-900 sm:text-base">
                    $402K
                  </p>
                </div>
              </div>

              {/* 12-Month MRR Chart */}
              <div className="mt-4 rounded-xl border border-slate-100 bg-slate-50/40 p-3.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-500">MRR · last 12 months</span>
                  <span className="font-semibold text-emerald-600">+51% YoY</span>
                </div>
                <svg
                  viewBox="0 0 320 64"
                  className="mt-3 h-14 w-full overflow-visible"
                  aria-label="12 month MRR growth chart"
                >
                  <defs>
                    <linearGradient id="mrrFill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#4338CA" stopOpacity="0.22" />
                      <stop offset="100%" stopColor="#4338CA" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M0,54 L32,50 L64,52 L96,44 L128,41 L160,37 L192,38 L224,28 L256,22 L288,15 L320,8 L320,64 L0,64 Z"
                    fill="url(#mrrFill)"
                  />
                  <path
                    d="M0,54 L32,50 L64,52 L96,44 L128,41 L160,37 L192,38 L224,28 L256,22 L288,15 L320,8"
                    fill="none"
                    stroke="#4338CA"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                </svg>
              </div>

              {/* Card Bottom CTA */}
              <div className="mt-4 flex items-center gap-2.5">
                <Button href="/browse" variant="primary" fullWidth>
                  Make an offer
                </Button>
                <button
                  type="button"
                  onClick={() => setSaved((prev) => !prev)}
                  aria-label="Save Ledgerly"
                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border transition-colors cursor-pointer ${
                    saved
                      ? "border-indigo-200 bg-indigo-50 text-brand"
                      : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                  }`}
                >
                  <Bookmark className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Floating Notification Pills */}
          <div className=" mt-3 flex flex-wrap items-center justify-between gap-2.5 sm:-mt-5 sm:px-2">
            <div className=" z-20 inline-flex items-center gap-2.5 rounded-xl border border-slate-100 bg-white px-3.5 py-2 shadow-md">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600">
                <TrendingUp className="h-3.5 w-3.5" />
              </span>
              <div>
                <p className="text-[10px] text-slate-400">New offer</p>
                <p className="text-xs font-bold text-slate-900">$1,280,000</p>
              </div>
            </div>

            <div className="z-20 inline-flex items-center gap-2.5 rounded-xl border border-slate-100 bg-white px-3.5 py-2 shadow-md">
              <AppImage
                src="/images/avatars/amara-okafor.png"
                alt="Amara Okafor"
                width={28}
                height={28}
                fallbackText="Amara Okafor"
                containerClassName="h-7 w-7 rounded-full"
                className=""
                priority={false}
                fill={false}
              />
              <div>
                <p className="text-xs font-semibold text-slate-900">
                  Amara Okafor
                </p>
                <p className="text-[10px] text-brand">
                  ✓ Verified acquirer · $5M POF
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}