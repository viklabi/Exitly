import Button from "@/components/ui/Button";

export default function CtaBanner() {
  return (
    <section className="bg-surface-muted pt-6 pb-16 sm:pb-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 rounded-3xl bg-linear-to-r from-[#1E1B4B] via-[#26206B] to-[#17153B] p-8 text-white shadow-xl sm:p-12 lg:flex-row lg:items-center">
          <div>
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
              Ready to find your buyer?
            </h2>
            <p className="mt-2 text-sm text-indigo-200">
              Get a free valuation estimate in under five minutes.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <Button href="/signup?role=seller" variant="white" size="lg">
              List your startup
            </Button>
            <Button href="/browse" variant="outlineLight" size="lg">
              Browse startups
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}