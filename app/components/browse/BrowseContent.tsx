"use client";

import { useMemo, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  LayoutGrid,
  List,
  SlidersHorizontal,
  X,
} from "lucide-react";
import BrowseNavbar from "./BrowseNavbar";
import BrowseHeader from "./BrowseHeader";
import FilterSidebar, { type BrowseFilters } from "./FilterSidebar";
import ListingCard from "./ListingCard";
import BrowseFooter from "./BrowseFooter";
import { BROWSE_LISTINGS, type StartupListing } from "@/data/browseData";

const DEFAULT_FILTERS: BrowseFilters = {
  categories: ["SaaS", "Marketplace"],
  minPrice: 50000,
  maxPrice: 1000000,
  minMrr: 5000,
  profitableOnly: true,
  minAnnualProfit: 50000,
  ageBuckets: ["1-3 yrs", "3-5 yrs"],
  techStack: ["Next.js"],
};

export default function BrowseContent() {
  const [searchQuery, setSearchQuery] = useState("");
  const [location, setLocation] = useState("Any location");
  const [activePopularTag, setActivePopularTag] = useState<string | null>(null);
  const [searchSaved, setSearchSaved] = useState(false);

  // Start with full dataset visible by default while showing active filter chips,
  // or filter dynamically as user interacts with controls
  const [hasInteractedWithFilters, setHasInteractedWithFilters] = useState(false);
  const [filters, setFilters] = useState<BrowseFilters>(DEFAULT_FILTERS);

  const [sortBy, setSortBy] = useState("recommended");
  const [layout, setLayout] = useState<"grid" | "list">("grid");
  const [bookmarkedIds, setBookmarkedIds] = useState<string[]>([
    "pagewise",
    "forma-studio",
  ]);
  const [currentPage, setCurrentPage] = useState(1);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const updateFilters = (updater: (prev: BrowseFilters) => BrowseFilters) => {
    setHasInteractedWithFilters(true);
    setFilters(updater);
  };

  const handleToggleCategory = (category: StartupListing["category"]) => {
    updateFilters((prev) => ({
      ...prev,
      categories: prev.categories.includes(category)
        ? prev.categories.filter((c) => c !== category)
        : [...prev.categories, category],
    }));
  };

  const handleToggleAgeBucket = (bucket: StartupListing["ageBucket"]) => {
    updateFilters((prev) => ({
      ...prev,
      ageBuckets: prev.ageBuckets.includes(bucket)
        ? prev.ageBuckets.filter((b) => b !== bucket)
        : [...prev.ageBuckets, bucket],
    }));
  };

  const handleToggleTech = (tech: string) => {
    updateFilters((prev) => ({
      ...prev,
      techStack: prev.techStack.includes(tech)
        ? prev.techStack.filter((t) => t !== tech)
        : [...prev.techStack, tech],
    }));
  };

  const handleResetFilters = () => {
    setHasInteractedWithFilters(true);
    setSearchQuery("");
    setLocation("Any location");
    setActivePopularTag(null);
    setFilters({
      categories: [],
      minPrice: 0,
      maxPrice: 2000000,
      minMrr: 0,
      profitableOnly: false,
      minAnnualProfit: 0,
      ageBuckets: [],
      techStack: [],
    });
  };

  const filteredListings = useMemo(() => {
    let list = [...BROWSE_LISTINGS];

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      list = list.filter(
        (item) =>
          item.name.toLowerCase().includes(q) ||
          item.tagline.toLowerCase().includes(q) ||
          item.category.toLowerCase().includes(q)
      );
    }

    if (location !== "Any location") {
      list = list.filter((item) => item.location === location);
    }

    if (activePopularTag === "Under $100K") {
      list = list.filter((item) => item.askingPrice <= 100000);
    } else if (activePopularTag === "Shopify apps") {
      list = list.filter((item) => item.techStack.includes("Shopify"));
    }

    if (hasInteractedWithFilters) {
      if (filters.categories.length > 0) {
        list = list.filter((item) =>
          filters.categories.includes(item.category)
        );
      }
      list = list.filter(
        (item) =>
          item.askingPrice >= filters.minPrice &&
          item.askingPrice <= filters.maxPrice
      );
      if (filters.minMrr > 0) {
        list = list.filter((item) => item.mrr >= filters.minMrr);
      }
      if (filters.profitableOnly) {
        list = list.filter((item) => item.annualProfit > 0);
      }
      if (filters.minAnnualProfit > 0) {
        list = list.filter(
          (item) => item.annualProfit >= filters.minAnnualProfit
        );
      }
      if (filters.ageBuckets.length > 0) {
        list = list.filter((item) =>
          filters.ageBuckets.includes(item.ageBucket)
        );
      }
      if (filters.techStack.length > 0) {
        list = list.filter((item) =>
          filters.techStack.some((t) => item.techStack.includes(t))
        );
      }
    }

    if (sortBy === "price-asc") {
      list.sort((a, b) => a.askingPrice - b.askingPrice);
    } else if (sortBy === "price-desc") {
      list.sort((a, b) => b.askingPrice - a.askingPrice);
    } else if (sortBy === "mrr-desc") {
      list.sort((a, b) => b.mrr - a.mrr);
    } else if (sortBy === "growth-desc") {
      list.sort((a, b) => b.threeMoGrowth - a.threeMoGrowth);
    }

    return list;
  }, [
    searchQuery,
    location,
    activePopularTag,
    hasInteractedWithFilters,
    filters,
    sortBy,
  ]);

  const toggleBookmark = (id: string) => {
    setBookmarkedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const resultsCount = hasInteractedWithFilters ? filteredListings.length : 148;

  return (
    <div className="min-h-screen bg-[#FAFAFC] text-slate-900">
      <BrowseNavbar savedCount={bookmarkedIds.length} />

      <main>
        <BrowseHeader
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          location={location}
          onLocationChange={setLocation}
          activePopularTag={activePopularTag}
          onSelectPopularTag={(tag) =>
            setActivePopularTag((prev) => (prev === tag ? null : tag))
          }
          searchSaved={searchSaved}
          onToggleSaveSearch={() => setSearchSaved((prev) => !prev)}
        />

        {/* Main Sidebar + Results Grid */}
        <section className="mx-auto mt-6 max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Desktop Left Sidebar */}
            <div className="hidden lg:col-span-3 lg:block">
              <FilterSidebar
                filters={filters}
                totalMatching={resultsCount}
                onToggleCategory={handleToggleCategory}
                onPriceChange={(minPrice, maxPrice) =>
                  updateFilters((prev) => ({ ...prev, minPrice, maxPrice }))
                }
                onSelectMinMrr={(minMrr) =>
                  updateFilters((prev) => ({ ...prev, minMrr }))
                }
                onToggleProfitable={() =>
                  updateFilters((prev) => ({
                    ...prev,
                    profitableOnly: !prev.profitableOnly,
                  }))
                }
                onMinAnnualProfitChange={(minAnnualProfit) =>
                  updateFilters((prev) => ({ ...prev, minAnnualProfit }))
                }
                onToggleAgeBucket={handleToggleAgeBucket}
                onToggleTech={handleToggleTech}
                onReset={handleResetFilters}
              />
            </div>

            {/* Right Results Area */}
            <div className="lg:col-span-9">
              {/* Top Results Toolbar */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  {/* Mobile Filter Drawer Trigger */}
                  <button
                    type="button"
                    onClick={() => setMobileFiltersOpen(true)}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 lg:hidden cursor-pointer"
                  >
                    <SlidersHorizontal className="h-3.5 w-3.5" />
                    <span>Filters</span>
                  </button>

                  <span className="text-xs font-bold text-slate-900">
                    {resultsCount} results
                  </span>

                  {/* Active Filter Chips */}
                  {filters.categories.map((cat) => (
                    <span
                      key={cat}
                      className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-medium text-slate-700"
                    >
                      {cat}
                      <button
                        type="button"
                        onClick={() => handleToggleCategory(cat)}
                        aria-label={`Remove ${cat}`}
                        className="text-slate-400 hover:text-slate-700 cursor-pointer"
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </span>
                  ))}

                  {filters.maxPrice < 2000000 && (
                    <span className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-medium text-slate-700">
                      ${Math.round(filters.minPrice / 1000)}K–$
                      {filters.maxPrice >= 1000000
                        ? `${(filters.maxPrice / 1000000).toFixed(0)}M`
                        : `${Math.round(filters.maxPrice / 1000)}K`}
                      <button
                        type="button"
                        onClick={() =>
                          updateFilters((prev) => ({
                            ...prev,
                            minPrice: 0,
                            maxPrice: 2000000,
                          }))
                        }
                        aria-label="Remove price filter"
                        className="text-slate-400 hover:text-slate-700 cursor-pointer"
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </span>
                  )}

                  {filters.minMrr > 0 && (
                    <span className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-medium text-slate-700">
                      MRR ${Math.round(filters.minMrr / 1000)}K+
                      <button
                        type="button"
                        onClick={() =>
                          updateFilters((prev) => ({ ...prev, minMrr: 0 }))
                        }
                        aria-label="Remove MRR filter"
                        className="text-slate-400 hover:text-slate-700 cursor-pointer"
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </span>
                  )}

                  {filters.profitableOnly && (
                    <span className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-medium text-slate-700">
                      Profitable
                      <button
                        type="button"
                        onClick={() =>
                          updateFilters((prev) => ({
                            ...prev,
                            profitableOnly: false,
                          }))
                        }
                        aria-label="Remove profitable filter"
                        className="text-slate-400 hover:text-slate-700 cursor-pointer"
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </span>
                  )}
                </div>

                {/* Sort Dropdown & Grid/List Switcher */}
                <div className="flex items-center gap-2.5">
                  <div className="flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs">
                    <span className="text-slate-400">Sort by</span>
                    <select
                      aria-label="Sort listings"
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value)}
                      className="bg-transparent font-semibold text-slate-900 focus:outline-none cursor-pointer"
                    >
                      <option value="recommended">Recommended</option>
                      <option value="mrr-desc">Highest MRR</option>
                      <option value="growth-desc">Fastest growth</option>
                      <option value="price-asc">Asking price: Low to High</option>
                      <option value="price-desc">Asking price: High to Low</option>
                    </select>
                  </div>

                  <div className="hidden items-center rounded-xl border border-slate-200 bg-white p-1 sm:flex">
                    <button
                      type="button"
                      onClick={() => setLayout("grid")}
                      aria-label="Grid view"
                      className={`flex h-7 w-7 items-center justify-center rounded-lg cursor-pointer ${
                        layout === "grid"
                          ? "bg-indigo-50 text-brand"
                          : "text-slate-400 hover:text-slate-700"
                      }`}
                    >
                      <LayoutGrid className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setLayout("list")}
                      aria-label="List view"
                      className={`flex h-7 w-7 items-center justify-center rounded-lg cursor-pointer ${
                        layout === "list"
                          ? "bg-indigo-50 text-brand"
                          : "text-slate-400 hover:text-slate-700"
                      }`}
                    >
                      <List className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Cards Grid or List */}
              {filteredListings.length === 0 ? (
                <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-12 text-center">
                  <p className="text-sm font-semibold text-slate-900">
                    No startups match your current filters
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    Try widening your asking price range or clearing a category
                    filter.
                  </p>
                  <button
                    type="button"
                    onClick={handleResetFilters}
                    className="mt-4 rounded-xl bg-brand px-4 py-2 text-xs font-semibold text-white hover:bg-brand-hover cursor-pointer"
                  >
                    Reset all filters
                  </button>
                </div>
              ) : (
                <div
                  className={
                    layout === "grid"
                      ? "mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3"
                      : "mt-5 space-y-3"
                  }
                >
                  {filteredListings.map((listing) => (
                    <ListingCard
                      key={listing.id}
                      listing={listing}
                      isBookmarked={bookmarkedIds.includes(listing.id)}
                      onToggleBookmark={toggleBookmark}
                      layout={layout}
                    />
                  ))}
                </div>
              )}

              {/* Bottom Pagination Bar */}
              <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-slate-200/70 pt-6 sm:flex-row">
                <p className="text-xs text-slate-500">
                  Showing{" "}
                  <span className="font-semibold text-slate-900">
                    1–{filteredListings.length}
                  </span>{" "}
                  of{" "}
                  <span className="font-semibold text-slate-900">
                    {resultsCount}
                  </span>
                </p>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                    disabled={currentPage === 1}
                    className="inline-flex h-8 items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 text-xs font-medium text-slate-600 hover:bg-slate-50 disabled:opacity-40 cursor-pointer"
                  >
                    <ChevronLeft className="h-3.5 w-3.5" />
                    <span>Prev</span>
                  </button>

                  {[1, 2, 3].map((page) => (
                    <button
                      key={page}
                      type="button"
                      onClick={() => setCurrentPage(page)}
                      className={`flex h-8 w-8 items-center justify-center rounded-lg text-xs font-semibold cursor-pointer ${
                        currentPage === page
                          ? "bg-brand text-white"
                          : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                      }`}
                    >
                      {page}
                    </button>
                  ))}

                  <span className="px-1 text-xs text-slate-400">…</span>

                  <button
                    type="button"
                    onClick={() => setCurrentPage(17)}
                    className={`flex h-8 w-8 items-center justify-center rounded-lg text-xs font-semibold cursor-pointer ${
                      currentPage === 17
                        ? "bg-brand text-white"
                        : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                    }`}
                  >
                    17
                  </button>

                  <button
                    type="button"
                    onClick={() => setCurrentPage((p) => Math.min(17, p + 1))}
                    className="inline-flex h-8 items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 text-xs font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
                  >
                    <span>Next</span>
                    <ChevronRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Mobile Slide-Over Filter Drawer */}
      {mobileFiltersOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-slate-900/40 backdrop-blur-xs lg:hidden">
          <div className="h-full w-full max-w-sm overflow-y-auto bg-[#FAFAFC] p-4 shadow-2xl">
            <div className="mb-3 flex items-center justify-between">
              <span className="text-sm font-bold text-slate-900">
                Filter startups
              </span>
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                aria-label="Close filters"
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <FilterSidebar
              filters={filters}
              totalMatching={resultsCount}
              onToggleCategory={handleToggleCategory}
              onPriceChange={(minPrice, maxPrice) =>
                updateFilters((prev) => ({ ...prev, minPrice, maxPrice }))
              }
              onSelectMinMrr={(minMrr) =>
                updateFilters((prev) => ({ ...prev, minMrr }))
              }
              onToggleProfitable={() =>
                updateFilters((prev) => ({
                  ...prev,
                  profitableOnly: !prev.profitableOnly,
                }))
              }
              onMinAnnualProfitChange={(minAnnualProfit) =>
                updateFilters((prev) => ({ ...prev, minAnnualProfit }))
              }
              onToggleAgeBucket={handleToggleAgeBucket}
              onToggleTech={handleToggleTech}
              onReset={handleResetFilters}
              onApplyMobile={() => setMobileFiltersOpen(false)}
            />
          </div>
        </div>
      )}

      <BrowseFooter />
    </div>
  );
}