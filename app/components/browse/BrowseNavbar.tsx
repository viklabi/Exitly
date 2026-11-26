"use client";

import { useState } from "react";
import Link from "next/link";
import { Bell, Bookmark, Menu, X } from "lucide-react";
import Logo from "@/components/layout/Logo";
import AppImage from "@/components/ui/AppImage";

const MARKETPLACE_LINKS = [
  { label: "Browse", href: "/browse", active: true },
  { label: "Saved searches", href: "/browse?tab=saved", active: false },
  { label: "My offers", href: "/browse?tab=offers", active: false },
  { label: "Recently sold", href: "/browse?tab=sold", active: false },
];

export default function BrowseNavbar({ savedCount = 2 }: { savedCount?: number }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-100 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-8">
          <Logo size="sm" />

          <nav className="hidden items-center gap-1.5 md:flex">
            {MARKETPLACE_LINKS.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                  link.active
                    ? "bg-indigo-50 text-brand font-semibold"
                    : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        {/* Right User Status & Icons */}
        <div className="flex items-center gap-2.5 sm:gap-3.5">
          <button
            type="button"
            aria-label="Saved startups"
            className="relative flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-800 cursor-pointer"
          >
            <Bookmark className="h-4 w-4" />
            {savedCount > 0 && (
              <span className="absolute top-1.5 right-1.5 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-brand text-[9px] font-bold text-white">
                {savedCount}
              </span>
            )}
          </button>

          <button
            type="button"
            aria-label="Notifications"
            className="relative flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-800 cursor-pointer"
          >
            <Bell className="h-4 w-4" />
            <span className="absolute top-2 right-2 h-1.5 w-1.5 rounded-full bg-emerald-500" />
          </button>

          {/* Verified Buyer Pill */}
          <div className="hidden items-center gap-2.5 rounded-full border border-slate-200/80 bg-slate-50/70 py-1 pr-3.5 pl-1.5 sm:flex">
            <AppImage
              src="/images/avatars/daniel-brooks.png"
              alt="Daniel Brooks"
              width={28}
              height={28}
              fallbackText="Daniel Brooks"
              containerClassName="h-7 w-7 rounded-full"
            />
            <div className="leading-tight">
              <p className="text-xs font-semibold text-slate-900">
                Daniel Brooks
              </p>
              <p className="text-[10px] font-medium text-emerald-600">
                ✓ Verified buyer
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Toggle menu"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 md:hidden"
          >
            {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="border-t border-slate-100 bg-white px-4 py-3 md:hidden">
          <nav className="flex flex-col space-y-1">
            {MARKETPLACE_LINKS.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`rounded-lg px-3 py-2 text-xs font-medium ${
                  link.active
                    ? "bg-indigo-50 text-brand font-semibold"
                    : "text-slate-600"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}