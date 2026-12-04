"use client";

import { useState } from "react";
import { siteConfig } from "@/config/site";
import { SectionHeader } from "@/components/layout/SectionHeader";

export function ApproachSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const currentStep = siteConfig.approach[activeIndex];

  return (
    <section
      id="approach"
      aria-labelledby="approach-heading"
      className="border-t border-white/[0.08] bg-[#030305] px-6 py-28 md:px-12 md:py-36"
    >
      <div className="mx-auto max-w-[1360px]">
        <SectionHeader
          eyebrow="05 / OUR APPROACH"
          title="Disciplined engineering from ambiguity to scale."
          subtitle="Five sequential phases designed to eliminate architectural guesswork before production deployment."
        />

        {/* Interactive 5-phase rail */}
        <div className="mt-14 grid gap-3 sm:grid-cols-5">
          {siteConfig.approach.map((step, idx) => {
            const active = idx === activeIndex;
            return (
              <button
                key={step.number}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-pressed={active}
                className={`group flex flex-col justify-between rounded-sm border p-5 text-left transition-all focus:outline-none focus-visible:ring-1 focus-visible:ring-white/50 ${
                  active
                    ? "border-white/40 bg-[#0e0f14] text-white"
                    : "border-white/[0.08] bg-[#07080b] text-[#9297a3] hover:border-white/20 hover:text-white"
                }`}
              >
                <div className="flex w-full items-center justify-between">
                  <span
                    className={`font-mono-tech text-xs ${
                      active ? "text-[#b6ccd8]" : "text-[#5a5f6b]"
                    }`}
                  >
                    {step.number}
                  </span>
                  <span
                    className={`h-1.5 w-1.5 rounded-full transition-colors ${
                      active ? "bg-white" : "bg-white/15"
                    }`}
                  />
                </div>
                <div className="mt-6">
                  <h3 className="font-display text-lg font-bold tracking-tight">
                    {step.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#9297a3]">
                    {step.summary}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Selected phase detail panel */}
        <div className="mt-6 grid gap-8 rounded-sm border border-white/[0.08] bg-[#09090d] p-6 md:grid-cols-[1.4fr_1fr] md:p-10">
          <div>
            <span className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[#b6ccd8]">
              Phase {currentStep.number} // {currentStep.title}
            </span>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#d4d9e2] md:text-lg">
              {currentStep.detail}
            </p>
          </div>

          <div className="border-t border-white/[0.08] pt-6 md:border-l md:border-t-0 md:pl-8 md:pt-0">
            <span className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#5a5f6b]">
              Key Outputs
            </span>
            <ul className="mt-4 space-y-2.5">
              {currentStep.outputs.map((output) => (
                <li key={output} className="flex items-center gap-3 text-sm text-white/90">
                  <span className="h-px w-4 bg-[#b6ccd8]" />
                  {output}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
