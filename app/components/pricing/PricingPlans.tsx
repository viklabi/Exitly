import { Check } from "lucide-react";
import Button from "@/components/ui/Button";
import type { PricingAudience } from "./PricingHero";

interface PricingPlan {
  name: string;
  badge?: string;
  price: string;
  priceSubtext: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
  highlighted?: boolean;
  features: string[];
}

const SELLER_PLANS: PricingPlan[] = [
  {
    name: "Standard Listing",
    badge: "Most popular",
    price: "4%",
    priceSubtext: "success fee on close · $0 upfront",
    description:
      "Everything you need to verify revenue, attract proof-of-funds buyers, and close safely in escrow.",
    ctaLabel: "List your startup for free",
    ctaHref: "/signup?role=seller",
    highlighted: true,
    features: [
      "$0 to draft, verify, and publish your listing",
      "Automatic Stripe, Paddle & bank revenue verification",
      "NDA-gated data room with full competitor privacy",
      "Direct access to 2,300+ proof-of-funds buyers",
      "Minimum $1,500 fee · Capped at $40,000 per deal",
      "Escrow-protected asset handover & wire settlement",
    ],
  },
  {
    name: "Guided M&A Advisory",
    price: "6%",
    priceSubtext: "for $1M+ exits · dedicated advisor",
    description:
      "Hands-on valuation modeling, buyer outreach, and LOI negotiation led by an Exitly deal specialist.",
    ctaLabel: "Talk to the deal team",
    ctaHref: "/signup?role=seller",
    features: [
      "Everything in Standard Listing included",
      "Dedicated M&A advisor & custom P&L recast",
      "Targeted outreach to strategic & PE acquirers",
      "LOI structuring and due-diligence coordination",
      "Priority placement in Featured Listings",
      "Capped at $75,000 regardless of exit size",
    ],
  },
];

const BUYER_PLANS: PricingPlan[] = [
  {
    name: "Explorer",
    price: "$0",
    priceSubtext: "free forever · browse all listings",
    description:
      "Search revenue-verified startups, save custom alerts, and track market multiples at no cost.",
    ctaLabel: "Create free buyer account",
    ctaHref: "/signup?role=buyer",
    features: [
      "Unlimited browsing across 1,284+ verified startups",
      "Save custom search filters & weekly deal alerts",
      "View verified MRR, growth, and annual profit summaries",
      "Bookmark startups and compare valuation multiples",
    ],
  },
  {
    name: "Verified Acquirer",
    badge: "Recommended",
    price: "$99",
    priceSubtext: "per year · after ID & POF check",
    description:
      "Unlock private founder data rooms, sign instant one-click NDAs, and submit binding offers.",
    ctaLabel: "Get verified to bid",
    ctaHref: "/signup?role=buyer",
    highlighted: true,
    features: [
      "Everything in Explorer included",
      "Verified Acquirer badge with Proof-of-Funds status",
      "One-click NDA requests & full data room access",
      "Direct messaging with founders & LOI builder",
      "0% buyer commission on closed acquisitions",
      "Escrow closing support on every deal",
    ],
  },
];

export default function PricingPlans({
  audience,
}: {
  audience: PricingAudience;
}) {
  const plans = audience === "sellers" ? SELLER_PLANS : BUYER_PLANS;

  return (
    <section className="mx-auto max-w-5xl px-4 pb-16 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {plans.map((plan) => (
          <div
            key={plan.name}
            className={`flex flex-col justify-between rounded-3xl border p-7 sm:p-8 ${
              plan.highlighted
                ? "border-brand bg-white shadow-xl shadow-indigo-950/5 ring-2 ring-[#4338CA]/10"
                : "border-slate-200/80 bg-white shadow-2xs"
            }`}
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-lg font-bold text-slate-900">{plan.name}</h2>
                {plan.badge && (
                  <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-brand">
                    {plan.badge}
                  </span>
                )}
              </div>

              <div className="mt-5 flex items-baseline gap-2">
                <span className="text-4xl font-bold tracking-tight text-slate-900">
                  {plan.price}
                </span>
                <span className="text-xs font-medium text-slate-500">
                  {plan.priceSubtext}
                </span>
              </div>

              <p className="mt-3 text-xs leading-relaxed text-slate-600 sm:text-sm">
                {plan.description}
              </p>

              <div className="mt-6">
                <Button
                  href={plan.ctaHref}
                  variant={plan.highlighted ? "primary" : "secondary"}
                  size="lg"
                  fullWidth
                >
                  {plan.ctaLabel}
                </Button>
              </div>

              <ul className="mt-7 space-y-3 border-t border-slate-100 pt-6">
                {plan.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-2.5 text-xs text-slate-700 sm:text-sm"
                  >
                    <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                      <Check className="h-3 w-3 stroke-[2.5]" />
                    </span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}