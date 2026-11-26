import Link from "next/link";
import { Lock } from "lucide-react";
import Logo from "./Logo";

const FOOTER_COLUMNS = [
  {
    heading: "Marketplace",
    links: [
      { label: "Browse startups", href: "/browse" },
      { label: "List your startup", href: "/signup?role=seller" },
      { label: "Valuation tool", href: "/pricing" },
      { label: "Recently sold", href: "/browse?status=sold" },
    ],
  },
  {
    heading: "Company",
    links: [
      { label: "About", href: "/#how-it-works" },
      { label: "Careers", href: "/#faq" },
      { label: "Blog", href: "/#faq" },
      { label: "Contact", href: "/#faq" },
    ],
  },
  {
    heading: "Trust",
    links: [
      { label: "Escrow", href: "/#how-it-works" },
      { label: "Buyer verification", href: "/#faq" },
      { label: "Privacy", href: "/privacy" },
      { label: "Terms", href: "/terms" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-slate-200/80 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-5">
            <Logo />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-slate-500">
              The trusted marketplace for buying and selling profitable internet
              businesses.
            </p>
            <div className="mt-5 flex items-center gap-2.5 text-slate-400">
              {["X", "in", "YT"].map((network) => (
                <span
                  key={network}
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-slate-200 text-xs font-semibold text-slate-500 hover:border-slate-300 hover:text-slate-700"
                >
                  {network}
                </span>
              ))}
            </div>
          </div>

          {/* Link Columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            {FOOTER_COLUMNS.map((col) => (
              <div key={col.heading}>
                <h3 className="text-xs font-semibold text-slate-900">
                  {col.heading}
                </h3>
                <ul className="mt-3.5 space-y-2.5">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-sm text-slate-500 transition-colors hover:text-slate-900"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Copyright & Security Bar */}
        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-slate-100 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center">
          <p>© 2025 Exitly, Inc. All rights reserved.</p>
          <div className="inline-flex items-center gap-1.5 text-slate-500">
            <Lock className="h-3.5 w-3.5 text-slate-400" />
            <span>SOC 2 Type II · 256-bit encryption</span>
          </div>
        </div>
      </div>
    </footer>
  );
}