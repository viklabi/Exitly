"use client";

import { useState } from "react";
import { MessageSquare, Plus, X } from "lucide-react";
import { FAQ_ITEMS } from "@/data/LandingData";
import Button from "@/components/ui/Button";

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="bg-surface-muted pt-16 pb-10 sm:pt-24 sm:pb-14">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        {/* Left Intro */}
        <div className="lg:col-span-4">
          <p className="text-xs font-semibold tracking-wider text-brand uppercase">
            FAQ
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Questions, answered
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-600">
            Can&apos;t find what you need? Our deal team replies within one
            business day.
          </p>
          <div className="mt-5">
            <Button
              href="/signup"
              variant="secondary"
              size="sm"
              leftIcon={<MessageSquare className="h-3.5 w-3.5 text-brand" />}
            >
              Talk to the deal team
            </Button>
          </div>
        </div>

        {/* Right Accordion */}
        <div className="space-y-3 lg:col-span-8">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.question}
                className="rounded-2xl border border-slate-200/80 bg-white px-5 py-4 shadow-2xs"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  className="flex w-full items-center justify-between gap-4 text-left cursor-pointer"
                >
                  <span className="text-sm font-semibold text-slate-900">
                    {item.question}
                  </span>
                  <span className="shrink-0 text-slate-400">
                    {isOpen ? (
                      <X className="h-4 w-4" />
                    ) : (
                      <Plus className="h-4 w-4" />
                    )}
                  </span>
                </button>
                {isOpen && (
                  <p className="mt-3 text-xs leading-relaxed text-slate-600 sm:text-sm">
                    {item.answer}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}