import Header from "@/components/layout/Header";
import Footer from "./Footer";

interface LegalSection {
  heading: string;
  body: string;
}

interface LegalLayoutProps {
  badge: string;
  title: string;
  lastUpdated: string;
  summary: string;
  sections: LegalSection[];
}

export default function LegalLayout({
  badge,
  title,
  lastUpdated,
  summary,
  sections,
}: LegalLayoutProps) {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Header />
      <main>
        <section className="bg-linear-to-b from-[#F5F5FF] to-white pt-12 pb-10 sm:pt-16">
          <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
            <span className="inline-flex rounded-full border border-indigo-100 bg-white px-3 py-1 text-xs font-semibold text-brand">
              {badge}
            </span>
            <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              {title}
            </h1>
            <p className="mt-2 text-xs text-slate-500">
              Last updated: {lastUpdated}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-slate-600">
              {summary}
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-3xl px-4 pb-20 sm:px-6 lg:px-8">
          <div className="space-y-8 border-t border-slate-100 pt-8">
            {sections.map((section) => (
              <div key={section.heading}>
                <h2 className="text-base font-bold text-slate-900">
                  {section.heading}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {section.body}
                </p>
              </div>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}