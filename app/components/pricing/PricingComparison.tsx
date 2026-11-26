import { Check, X } from "lucide-react";

const COMPARISON_ROWS = [
  {
    feature: "Upfront listing fee",
    exitly: "$0 (Free)",
    broker: "$2,500 – $10,000 retainer",
  },
  {
    feature: "Success commission",
    exitly: "4% (capped at $40,000)",
    broker: "10% – 15% uncapped",
  },
  {
    feature: "Buyer proof-of-funds check",
    exitly: true,
    broker: "Manual / inconsistent",
  },
  {
    feature: "Automated Stripe & bank verification",
    exitly: true,
    broker: false,
  },
  {
    feature: "NDA-gated private data room",
    exitly: true,
    broker: true,
  },
  {
    feature: "Median time from listing to close",
    exitly: "38 days",
    broker: "6 – 9 months",
  },
];

export default function PricingComparison() {
  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-xs font-semibold tracking-wider text-brand uppercase">
            Why founders choose Exitly
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Exitly vs. traditional M&amp;A brokers
          </h2>
        </div>

        <div className="mt-10 overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-2xs">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50/70">
                <th className="px-5 py-4 font-semibold text-slate-700">
                  Feature
                </th>
                <th className="px-5 py-4 font-bold text-brand">Exitly</th>
                <th className="px-5 py-4 font-semibold text-slate-500">
                  Traditional Broker
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {COMPARISON_ROWS.map((row) => (
                <tr key={row.feature}>
                  <td className="px-5 py-4 font-medium text-slate-800">
                    {row.feature}
                  </td>
                  <td className="px-5 py-4 font-semibold text-slate-900">
                    {typeof row.exitly === "boolean" ? (
                      <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                        <Check className="h-3.5 w-3.5 stroke-[2.5]" />
                      </span>
                    ) : (
                      row.exitly
                    )}
                  </td>
                  <td className="px-5 py-4 text-slate-500">
                    {typeof row.broker === "boolean" ? (
                      row.broker ? (
                        <Check className="h-4 w-4 text-slate-400" />
                      ) : (
                        <X className="h-4 w-4 text-slate-300" />
                      )
                    ) : (
                      row.broker
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}