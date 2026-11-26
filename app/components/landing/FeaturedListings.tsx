"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Bookmark } from "lucide-react";
import { FEATURED_LISTINGS } from "@/data/LandingData";

export default function FeaturedListings() {
  const [savedIds, setSavedIds] = useState<string[]>([]);
  const [activeSlide, setActiveSlide] = useState(0);

  const toggleSave = (id: string) => {
    setSavedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <section className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold tracking-wider text-brand uppercase">
              Featured listings
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Hand-picked, revenue-verified
            </h2>
          </div>

          <Link
            href="/browse"
            className="inline-flex items-center gap-1 text-xs font-semibold text-brand hover:text-brand-hover sm:text-sm"
          >
            <span className="hidden sm:inline">View all 1,284 listings</span>
            <span className="sm:hidden">View all</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Desktop 3x2 Grid */}
        <div className="mt-10 hidden grid-cols-3 gap-5 md:grid">
          {FEATURED_LISTINGS.map((item) => {
            const isSaved = savedIds.includes(item.id);
            return (
              <div
                key={item.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-5 transition-shadow hover:shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span
                      className={`flex h-10 w-10 items-center justify-center rounded-xl text-sm font-bold text-white ${item.iconBg}`}
                    >
                      {item.name[0]}
                    </span>
                    <button
                      type="button"
                      onClick={() => toggleSave(item.id)}
                      aria-label={`Bookmark ${item.name}`}
                      className={`flex h-8 w-8 items-center justify-center rounded-lg border transition-colors cursor-pointer ${
                        isSaved
                          ? "border-indigo-200 bg-indigo-50 text-brand"
                          : "border-slate-200 text-slate-400 hover:text-slate-600"
                      }`}
                    >
                      <Bookmark className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  <div className="mt-4 flex items-center gap-2">
                    <h3 className="font-semibold text-slate-900">{item.name}</h3>
                    <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600">
                      {item.tag}
                    </span>
                  </div>

                  <p className="mt-1.5 text-xs leading-relaxed text-slate-500">
                    {item.tagline}
                  </p>
                </div>

                <div className="mt-6 flex items-end justify-between border-t border-slate-100 pt-4">
                  <div>
                    <p className="text-[11px] text-slate-400">Asking price</p>
                    <p className="mt-0.5 text-base font-bold text-slate-900">
                      {item.askingPrice}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-[11px] text-slate-400">MRR</p>
                    <div className="mt-0.5 flex items-center gap-1.5">
                      <span className="text-xs font-semibold text-slate-800">
                        {item.mrr}
                      </span>
                      <span className="rounded bg-emerald-50 px-1.5 py-0.5 text-[10px] font-semibold text-emerald-700">
                        ↑ {item.growth}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Mobile Horizontal Carousel */}
        <div className="mt-6 md:hidden">
          <div
            onScroll={(e) => {
              const idx = Math.round(e.currentTarget.scrollLeft / 280);
              setActiveSlide(Math.min(idx, FEATURED_LISTINGS.length - 1));
            }}
            className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4"
          >
            {FEATURED_LISTINGS.map((item) => (
              <div
                key={item.id}
                className="w-68.75 shrink-0 snap-start rounded-2xl border border-slate-200 bg-white p-4"
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`flex h-9 w-9 items-center justify-center rounded-xl text-sm font-bold text-white ${item.iconBg}`}
                  >
                    {item.name[0]}
                  </span>
                  <button
                    type="button"
                    onClick={() => toggleSave(item.id)}
                    aria-label={`Bookmark ${item.name}`}
                    className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-400"
                  >
                    <Bookmark className="h-3.5 w-3.5" />
                  </button>
                </div>

                <h3 className="mt-3.5 font-semibold text-slate-900">
                  {item.name}
                </h3>
                <p className="mt-1 text-xs text-slate-500">{item.tagline}</p>

                <div className="mt-5 flex items-end justify-between border-t border-slate-100 pt-3">
                  <div>
                    <p className="text-[10px] text-slate-400">Asking price</p>
                    <p className="text-sm font-bold text-slate-900">
                      {item.askingPrice}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] text-slate-400">MRR</p>
                    <div className="flex items-center gap-1">
                      <span className="text-xs font-semibold text-slate-800">
                        {item.mrr}
                      </span>
                      <span className="rounded bg-emerald-50 px-1 py-0.5 text-[10px] font-semibold text-emerald-700">
                        ↑ {item.growth}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-2 flex justify-center gap-1.5">
            {FEATURED_LISTINGS.slice(0, 4).map((item, idx) => (
              <span
                key={item.id}
                className={`h-1.5 rounded-full transition-all ${
                  activeSlide === idx ? "w-5 bg-brand" : "w-1.5 bg-slate-300"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}