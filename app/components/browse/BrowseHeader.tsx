"use client";

import { Bell, Globe, Search } from "lucide-react";
import Button from "@/components/ui/Button";
import { POPULAR_TAGS } from "@/data/browseData";

interface BrowseHeaderProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  location: string;
  onLocationChange: (value: string) => void;
  activePopularTag: string | null;
  onSelectPopularTag: (tag: string) => void;
  searchSaved: boolean;
  onToggleSaveSearch: () => void;
}

export default function BrowseHeader({
  searchQuery,
  onSearchChange,
  location,
  onLocationChange,
  activePopularTag,
  onSelectPopularTag,
  searchSaved,
  onToggleSaveSearch,
}: BrowseHeaderProps) {
  return (
    <section className="mx-auto max-w-7xl px-4 pt-6 sm:px-6 lg:px-8">
      <div className="rounded-2xl border border-indigo-100/70 bg-linear-to-r from-[#F4F5FF] via-[#F7F7FC] to-[#F1F1FB] p-5 shadow-2xs sm:p-7">
        {/* Title & Save Search Row */}
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-[28px]">
              Browse startups
            </h1>
            <p className="mt-1 text-xs text-slate-600 sm:text-sm">
              <span className="font-semibold text-slate-900">1,284</span>{" "}
              revenue-verified businesses for sale ·{" "}
              <span className="font-semibold text-slate-900">46</span> new this
              week
            </p>
          </div>

          <button
            type="button"
            onClick={onToggleSaveSearch}
            className="inline-flex items-center gap-1.5 self-start text-xs font-semibold text-brand hover:text-brand-hover cursor-pointer"
          >
            <Bell className="h-3.5 w-3.5" />
            <span>{searchSaved ? "Search saved ✓" : "Save this search"}</span>
          </button>
        </div>

        {/* Search Input + Location Selector + Button */}
        <form
          onSubmit={(e) => e.preventDefault()}
          className="mt-5 flex flex-col gap-2 rounded-2xl border border-slate-200/90 bg-white p-1.5 shadow-xs sm:flex-row sm:items-center"
        >
          <div className="relative flex flex-1 items-center">
            <Search className="pointer-events-none absolute left-3.5 h-4 w-4 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder='Search by name, niche or keyword — e.g. "B2B SaaS under $500K"'
              className="h-10 w-full bg-transparent pr-3 pl-10 text-xs text-slate-900 focus:outline-none sm:text-sm"
            />
          </div>

          <div className="hidden h-6 w-px bg-slate-200 sm:block" />

          <div className="relative flex items-center px-2 sm:w-44">
            <Globe className="pointer-events-none h-4 w-4 shrink-0 text-slate-400" />
            <select
              aria-label="Filter by location"
              value={location}
              onChange={(e) => onLocationChange(e.target.value)}
              className="h-10 w-full bg-transparent pr-2 pl-2 text-xs font-medium text-slate-700 focus:outline-none cursor-pointer"
            >
              <option value="Any location">Any location</option>
              <option value="United States">United States</option>
              <option value="United Kingdom">United Kingdom</option>
              <option value="Europe">Europe</option>
              <option value="Canada">Canada</option>
            </select>
          </div>

          <Button type="submit" variant="primary" size="md" className="sm:px-6">
            Search
          </Button>
        </form>

        {/* Popular Pills */}
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <span className="text-xs text-slate-500">Popular:</span>
          {POPULAR_TAGS.map((tag) => {
            const isActive = activePopularTag === tag;
            return (
              <button
                key={tag}
                type="button"
                onClick={() => onSelectPopularTag(tag)}
                className={`rounded-full border px-3 py-1 text-xs font-medium transition-colors cursor-pointer ${
                  isActive
                    ? "border-brand bg-indigo-50 text-brand"
                    : "border-slate-200/80 bg-white text-slate-600 hover:border-slate-300 hover:text-slate-900"
                }`}
              >
                {tag}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}