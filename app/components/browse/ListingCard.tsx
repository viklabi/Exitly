"use client";

import { BadgeCheck, Bookmark, Calendar, DollarSign } from "lucide-react";
import type { StartupListing } from "@/data/browseData";

interface ListingCardProps {
  listing: StartupListing;
  isBookmarked: boolean;
  onToggleBookmark: (id: string) => void;
  layout?: "grid" | "list";
}

const STATUS_BADGE_STYLES: Record<
  NonNullable<StartupListing["statusBadge"]>,
  string
> = {
  Featured: "bg-indigo-50 text-[#4338CA]",
  "Under offer": "bg-amber-50 text-amber-700",
  New: "bg-emerald-50 text-emerald-700",
};

export default function ListingCard({
  listing,
  isBookmarked,
  onToggleBookmark,
  layout = "grid",
}: ListingCardProps) {
  const isPositive = listing.threeMoGrowth >= 0;

  if (layout === "list") {
    return (
      <article className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200/80 bg-white p-5 transition-shadow hover:shadow-md sm:flex-row sm:items-center">
        <div className="flex items-start gap-3.5">
          <span
            className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-sm font-bold text-white ${listing.iconBg}`}
          >
            {listing.name[0]}
          </span>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-sm font-bold text-slate-900">
                {listing.name}
              </h3>
              <BadgeCheck className="h-4 w-4 text-brand" />
              {listing.statusBadge && (
                <span
                  className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                    STATUS_BADGE_STYLES[listing.statusBadge]
                  }`}
                >
                  {listing.statusBadge}
                </span>
              )}
            </div>
            <p className="mt-1 text-xs text-slate-500">{listing.tagline}</p>
            <div className="mt-2 flex flex-wrap items-center gap-2 text-[11px] text-slate-500">
              <span className="rounded-md bg-slate-100 px-2 py-0.5 font-medium text-slate-700">
                {listing.category}
              </span>
              <span>· {listing.ageYears} yrs</span>
              <span>· {listing.annualProfitLabel}</span>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between gap-6 border-t border-slate-100 pt-3 sm:border-t-0 sm:pt-0">
          <div>
            <p className="text-[10px] text-slate-400">Asking price</p>
            <p className="text-base font-bold text-slate-900">
              ${listing.askingPrice.toLocaleString()}
            </p>
          </div>
          <div>
            <p className="text-[10px] text-slate-400">MRR</p>
            <p className="text-sm font-bold text-slate-900">
              ${listing.mrr.toLocaleString()}
            </p>
          </div>
          <span
            className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${
              isPositive
                ? "bg-emerald-50 text-emerald-700"
                : "bg-rose-50 text-rose-600"
            }`}
          >
            {isPositive ? `↗ +${listing.threeMoGrowth}%` : `↘ ${listing.threeMoGrowth}%`}
          </span>
          <button
            type="button"
            onClick={() => onToggleBookmark(listing.id)}
            aria-label={`Bookmark ${listing.name}`}
            className={`flex h-8 w-8 items-center justify-center rounded-lg border transition-colors cursor-pointer ${
              isBookmarked
                ? "border-indigo-200 bg-indigo-50 text-brand"
                : "border-slate-200 text-slate-400 hover:text-slate-600"
            }`}
          >
            <Bookmark
              className={`h-3.5 w-3.5 ${isBookmarked ? "fill-brand" : ""}`}
            />
          </button>
        </div>
      </article>
    );
  }

  return (
    <article className="flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-5 transition-all hover:border-slate-300 hover:shadow-md">
      <div>
        {/* Top Icon + Status + Bookmark */}
        <div className="flex items-center justify-between gap-2">
          <span
            className={`flex h-10 w-10 items-center justify-center rounded-xl text-sm font-bold text-white shadow-2xs ${listing.iconBg}`}
          >
            {listing.name[0]}
          </span>

          <div className="flex items-center gap-2">
            {listing.statusBadge && (
              <span
                className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                  STATUS_BADGE_STYLES[listing.statusBadge]
                }`}
              >
                {listing.statusBadge}
              </span>
            )}
            <button
              type="button"
              onClick={() => onToggleBookmark(listing.id)}
              aria-label={`Bookmark ${listing.name}`}
              className={`flex h-8 w-8 items-center justify-center rounded-lg border transition-colors cursor-pointer ${
                isBookmarked
                  ? "border-indigo-200 bg-indigo-50 text-brand"
                  : "border-slate-200 text-slate-400 hover:text-slate-600"
              }`}
            >
              <Bookmark
                className={`h-3.5 w-3.5 ${
                  isBookmarked ? "fill-brand" : ""
                }`}
              />
            </button>
          </div>
        </div>

        {/* Name + Verified Check */}
        <div className="mt-4 flex items-center gap-1.5">
          <h3 className="text-sm font-bold text-slate-900">{listing.name}</h3>
          <BadgeCheck className="h-4 w-4 text-brand" />
        </div>

        <p className="mt-1 line-clamp-1 text-xs text-slate-500">
          {listing.tagline}
        </p>

        {/* Metadata Chips Row */}
        <div className="mt-3 flex flex-wrap items-center gap-2 text-[11px] text-slate-500">
          <span className="rounded-md bg-slate-100 px-2 py-0.5 font-medium text-slate-700">
            {listing.category}
          </span>
          <span className="inline-flex items-center gap-1">
            <Calendar className="h-3 w-3 text-slate-400" />
            {listing.ageYears} {listing.ageYears === 1 ? "yr" : "yrs"}
          </span>
          <span className="inline-flex items-center gap-1">
            <DollarSign className="h-3 w-3 text-slate-400" />
            {listing.annualProfitLabel}
          </span>
        </div>
      </div>

      {/* Financials Footer */}
      <div className="mt-5 border-t border-slate-100 pt-4">
        <div className="flex items-end justify-between">
          <div>
            <p className="text-[10px] text-slate-400">Asking price</p>
            <p className="mt-0.5 text-base font-bold text-slate-900">
              ${listing.askingPrice.toLocaleString()}
            </p>
          </div>
          <div className="text-right">
            <p className="text-[10px] text-slate-400">MRR</p>
            <p className="mt-0.5 text-sm font-bold text-slate-900">
              ${listing.mrr.toLocaleString()}
            </p>
          </div>
        </div>

        <div className="mt-3 flex items-center justify-between">
          <span className="text-[11px] text-slate-400">3-mo growth</span>
          <span
            className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${
              isPositive
                ? "bg-emerald-50 text-emerald-700"
                : "bg-rose-50 text-rose-600"
            }`}
          >
            {isPositive
              ? `↗ +${listing.threeMoGrowth}%`
              : `↘ ${listing.threeMoGrowth}%`}
          </span>
        </div>
      </div>
    </article>
  );
}