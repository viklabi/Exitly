"use client";

import { useState } from "react";
import { FileEdit, Plug, Inbox, Handshake } from "lucide-react";
import { PROCESS_STEPS } from "@/data/LandingData";

const STEP_ICONS = [FileEdit, Plug, Inbox, Handshake];

export default function HowItWorks() {
  const [role, setRole] = useState<keyof typeof PROCESS_STEPS>("sellers");
  const steps = PROCESS_STEPS[role];

  return (
    <section id="how-it-works" className="bg-surface-muted py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header + Toggle */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold tracking-wider text-brand uppercase">
              How it works
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              From listing to wire in four steps
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              A structured process that protects both sides — no cold DMs, no
              guesswork.
            </p>
          </div>

          <div className="inline-flex w-full rounded-xl border border-slate-200 bg-white p-1 shadow-2xs sm:w-auto">
            <button
              type="button"
              onClick={() => setRole("sellers")}
              className={`flex-1 rounded-lg px-4 py-2 text-xs font-semibold transition-all cursor-pointer sm:flex-initial ${
                role === "sellers"
                  ? "bg-brand text-white shadow-xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              For sellers
            </button>
            <button
              type="button"
              onClick={() => setRole("buyers")}
              className={`flex-1 rounded-lg px-4 py-2 text-xs font-semibold transition-all cursor-pointer sm:flex-initial ${
                role === "buyers"
                  ? "bg-brand text-white shadow-xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              For buyers
            </button>
          </div>
        </div>

        {/* Desktop 4-Card Grid */}
        <div className="mt-10 hidden grid-cols-4 gap-5 md:grid">
          {steps.map((step, idx) => {
            const Icon = STEP_ICONS[idx];
            const isEmerald = step.color === "emerald";

            return (
              <div
                key={step.num}
                className="rounded-2xl border border-slate-200/70 bg-white p-6 shadow-2xs"
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`flex h-10 w-10 items-center justify-center rounded-xl ${
                      isEmerald
                        ? "bg-emerald-50 text-emerald-600"
                        : "bg-indigo-50 text-brand"
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                  </span>
                  <span className="text-xs font-semibold text-slate-400">
                    {step.num}
                  </span>
                </div>
                <h3 className="mt-6 text-base font-semibold text-slate-900">
                  {step.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-500">
                  {step.desktopDesc}
                </p>
              </div>
            );
          })}
        </div>

        {/* Mobile Numbered Vertical Stepper */}
        <div className="mt-8 space-y-6 md:hidden">
          {steps.map((step, idx) => {
            const isEmerald = step.color === "emerald";
            return (
              <div key={step.shortNum} className="relative flex gap-4">
                {idx < steps.length - 1 && (
                  <span className="absolute top-8 left-3.5 h-full w-px border-l border-dashed border-indigo-200" />
                )}
                <span
                  className={`relative z-10 flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold text-white ${
                    isEmerald ? "bg-emerald-600" : "bg-brand"
                  }`}
                >
                  {step.shortNum}
                </span>
                <div>
                  <h3 className="text-sm font-semibold text-slate-900">
                    {step.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-500">
                    {step.mobileDesc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}