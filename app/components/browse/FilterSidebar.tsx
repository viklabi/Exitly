"use client";

import { SlidersHorizontal } from "lucide-react";
import Button from "@/components/ui/Button";
import {
  AGE_BUCKETS,
  CATEGORY_OPTIONS,
  REVENUE_TIERS,
  TECH_STACK_OPTIONS,
  type StartupListing,
} from "@/data/browseData";

export interface BrowseFilters {
  categories: StartupListing["category"][];
  minPrice: number;
  maxPrice: number;
  minMrr: number;
  profitableOnly: boolean;
  minAnnualProfit: number;
  ageBuckets: StartupListing["ageBucket"][];
  techStack: string[];
}

interface FilterSidebarProps {
  filters: BrowseFilters;
  totalMatching: number;
  onToggleCategory: (category: StartupListing["category"]) => void;
  onPriceChange: (min: number, max: number) => void;
  onSelectMinMrr: (minMrr: number) => void;
  onToggleProfitable: () => void;
  onMinAnnualProfitChange: (amount: number) => void;
  onToggleAgeBucket: (bucket: StartupListing["ageBucket"]) => void;
  onToggleTech: (tech: string) => void;
  onReset: () => void;
  onApplyMobile?: () => void;
}

export default function FilterSidebar({
  filters,
  totalMatching,
  onToggleCategory,
  onPriceChange,
  onSelectMinMrr,
  onToggleProfitable,
  onMinAnnualProfitChange,
  onToggleAgeBucket,
  onToggleTech,
  onReset,
  onApplyMobile,
}: FilterSidebarProps) {
  const formatCompact = (val: number) => {
    if (val >= 1000000) return `$${(val / 1000000).toFixed(val % 1000000 === 0 ? 0 : 1)}M`;
    if (val >= 1000) return `$${Math.round(val / 1000)}K`;
    return `$${val}`;
  };

  return (
    <aside className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-2xs">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-100 pb-3.5">
        <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
          <SlidersHorizontal className="h-4 w-4 text-slate-600" />
          <span>Filters</span>
        </div>
        <button
          type="button"
          onClick={onReset}
          className="text-xs font-semibold text-brand hover:text-brand-hover cursor-pointer"
        >
          Reset
        </button>
      </div>

      {/* Category */}
      <div className="border-b border-slate-100 py-4">
        <p className="text-[10px] font-bold tracking-wider text-slate-400 uppercase">
          Category
        </p>
        <div className="mt-3 space-y-2.5">
          {CATEGORY_OPTIONS.map((cat) => {
            const checked = filters.categories.includes(cat.label);
            return (
              <label
                key={cat.label}
                className="flex items-center justify-between text-xs cursor-pointer"
              >
                <span className="flex items-center gap-2.5 text-slate-700">
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => onToggleCategory(cat.label)}
                    className="h-4 w-4 rounded border-slate-300 accent-brand"
                  />
                  <span className={checked ? "font-medium text-slate-900" : ""}>
                    {cat.label}
                  </span>
                </span>
                <span className="text-[11px] text-slate-400">{cat.count}</span>
              </label>
            );
          })}
        </div>
      </div>

      {/* Asking Price */}
      <div className="border-b border-slate-100 py-4">
        <div className="flex items-center justify-between">
          <p className="text-[10px] font-bold tracking-wider text-slate-400 uppercase">
            Asking price
          </p>
          <span className="text-[11px] font-semibold text-slate-700">
            {formatCompact(filters.minPrice)} – {formatCompact(filters.maxPrice)}
          </span>
        </div>

        {/* Visual Range Track */}
        <div className="mt-3">
          <input
            type="range"
            min={10000}
            max={2000000}
            step={10000}
            value={filters.maxPrice}
            onChange={(e) =>
              onPriceChange(filters.minPrice, Number(e.target.value))
            }
            aria-label="Maximum asking price"
            className="h-1.5 w-full cursor-pointer accent-brand"
          />
        </div>

        <div className="mt-3 grid grid-cols-2 gap-2">
          <div className="rounded-xl border border-slate-200 px-2.5 py-1.5">
            <label className="block text-[10px] text-slate-400">Min</label>
            <input
              type="number"
              step={5000}
              value={filters.minPrice}
              onChange={(e) =>
                onPriceChange(Number(e.target.value) || 0, filters.maxPrice)
              }
              className="mt-0.5 w-full text-xs font-semibold text-slate-900 focus:outline-none"
            />
          </div>
          <div className="rounded-xl border border-slate-200 px-2.5 py-1.5">
            <label className="block text-[10px] text-slate-400">Max</label>
            <input
              type="number"
              step={10000}
              value={filters.maxPrice}
              onChange={(e) =>
                onPriceChange(filters.minPrice, Number(e.target.value) || 2000000)
              }
              className="mt-0.5 w-full text-xs font-semibold text-slate-900 focus:outline-none"
            />
          </div>
        </div>
      </div>

      {/* Monthly Revenue */}
      <div className="border-b border-slate-100 py-4">
        <p className="text-[10px] font-bold tracking-wider text-slate-400 uppercase">
          Monthly revenue
        </p>
        <div className="mt-3 grid grid-cols-2 gap-2">
          {REVENUE_TIERS.map((tier) => {
            const active = filters.minMrr === tier.minMrr;
            return (
              <button
                key={tier.label}
                type="button"
                onClick={() => onSelectMinMrr(tier.minMrr)}
                className={`h-9 rounded-xl border text-xs font-semibold transition-all cursor-pointer ${
                  active
                    ? "border-brand bg-indigo-50/70 text-brand"
                    : "border-slate-200 bg-white text-slate-700 hover:border-slate-300"
                }`}
              >
                {tier.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Profit */}
      <div className="border-b border-slate-100 py-4">
        <p className="text-[10px] font-bold tracking-wider text-slate-400 uppercase">
          Profit
        </p>
        <div className="mt-3 flex items-center justify-between">
          <span className="text-xs font-medium text-slate-700">
            Profitable only
          </span>
          <button
            type="button"
            role="switch"
            aria-checked={filters.profitableOnly}
            onClick={onToggleProfitable}
            className={`relative inline-flex h-5 w-9 shrink-0 items-center rounded-full transition-colors cursor-pointer ${
              filters.profitableOnly ? "bg-brand" : "bg-slate-200"
            }`}
          >
            <span
              className={`inline-block h-3.5 w-3.5 transform rounded-full bg-white transition-transform ${
                filters.profitableOnly ? "translate-x-4.5" : "translate-x-1"
              }`}
            />
          </button>
        </div>

        <div className="mt-3 rounded-xl border border-slate-200 px-3 py-2">
          <label className="block text-[10px] text-slate-400">
            Min annual profit
          </label>
          <select
            value={filters.minAnnualProfit}
            onChange={(e) => onMinAnnualProfitChange(Number(e.target.value))}
            className="mt-0.5 w-full bg-transparent text-xs font-semibold text-slate-900 focus:outline-none cursor-pointer"
          >
            <option value={0}>Any profit</option>
            <option value={25000}>$25,000+</option>
            <option value={50000}>$50,000+</option>
            <option value={100000}>$100,000+</option>
            <option value={250000}>$250,000+</option>
          </select>
        </div>
      </div>

      {/* Business Age */}
      <div className="border-b border-slate-100 py-4">
        <p className="text-[10px] font-bold tracking-wider text-slate-400 uppercase">
          Business age
        </p>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {AGE_BUCKETS.map((bucket) => {
            const active = filters.ageBuckets.includes(bucket);
            return (
              <button
                key={bucket}
                type="button"
                onClick={() => onToggleAgeBucket(bucket)}
                className={`rounded-full border px-3 py-1 text-xs font-medium transition-colors cursor-pointer ${
                  active
                    ? "border-brand bg-indigo-50 text-brand font-semibold"
                    : "border-slate-200 bg-white text-slate-600 hover:border-slate-300"
                }`}
              >
                {bucket}
              </button>
            );
          })}
        </div>
      </div>

      {/* Tech Stack */}
      <div className="py-4">
        <p className="text-[10px] font-bold tracking-wider text-slate-400 uppercase">
          Tech stack
        </p>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {TECH_STACK_OPTIONS.map((tech) => {
            const active = filters.techStack.includes(tech);
            return (
              <button
                key={tech}
                type="button"
                onClick={() => onToggleTech(tech)}
                className={`rounded-full border px-3 py-1 text-xs font-medium transition-colors cursor-pointer ${
                  active
                    ? "border-brand bg-indigo-50 text-brand font-semibold"
                    : "border-slate-200 bg-white text-slate-600 hover:border-slate-300"
                }`}
              >
                {tech}
              </button>
            );
          })}
        </div>
      </div>

      <Button
        type="button"
        variant="primary"
        size="md"
        fullWidth
        onClick={onApplyMobile}
      >
        Show {totalMatching} results
      </Button>
    </aside>
  );
}