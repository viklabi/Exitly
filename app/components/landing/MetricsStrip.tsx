import { HERO_METRICS } from "@/data/LandingData";

export default function MetricsStrip() {
  return (
    <section className="border-y border-slate-100 bg-white">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-6 px-4 py-10 sm:px-6 lg:grid-cols-4 lg:px-8">
        {HERO_METRICS.map((metric) => (
          <div key={metric.label}>
            <p className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              {metric.value}
            </p>
            <p className="mt-1 text-xs text-slate-500 sm:text-sm">
              {metric.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}