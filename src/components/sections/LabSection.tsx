"use client";

import { useState } from "react";
import { siteConfig } from "@/config/site";
import { SectionHeader } from "@/components/layout/SectionHeader";

export function LabSection() {
  const [expandedId, setExpandedId] = useState<string>(siteConfig.labExperiments[0].id);

  return (
    <section
      id="lab"
      aria-labelledby="lab-heading"
      className="border-t border-white/[0.08] bg-[#050508] px-6 py-28 md:px-12 md:py-36"
    >
      <div className="mx-auto max-w-[1360px]">
        <SectionHeader
          eyebrow="07 / THE LAB"
          title="Experimental engineering & active research."
          subtitle="A dedicated sandbox for proofs of concept, spatial interfaces, and emerging systems—kept strictly separate from production client deliverables."
        />

        <div className="mt-14 divide-y divide-white/[0.08] border-y border-white/[0.08]">
          {siteConfig.labExperiments.map((exp) => {
            const isOpen = exp.id === expandedId;
            return (
              <div key={exp.id} className="py-6">
                <button
                  type="button"
                  onClick={() => setExpandedId(isOpen ? "" : exp.id)}
                  aria-expanded={isOpen}
                  className="flex w-full flex-col justify-between gap-4 text-left sm:flex-row sm:items-center focus:outline-none focus-visible:ring-1 focus-visible:ring-white/40"
                >
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:gap-6">
                    <span className="font-mono-tech text-xs text-[#b6ccd8]">
                      {exp.code}
                    </span>
                    <h3 className="font-display text-xl font-semibold text-white md:text-2xl">
                      {exp.title}
                    </h3>
                  </div>

                  <div className="flex items-center gap-4">
                    <span className="font-mono-tech rounded-sm border border-white/10 px-2.5 py-1 text-[10px] uppercase tracking-[0.18em] text-[#9297a3]">
                      {exp.status}
                    </span>
                    <span className="font-mono-tech text-xs text-[#5a5f6b]">
                      {isOpen ? "[ − ]" : "[ + ]"}
                    </span>
                  </div>
                </button>

                {isOpen ? (
                  <div className="mt-5 grid gap-6 border-t border-white/[0.05] pt-5 md:grid-cols-[1.5fr_1fr]">
                    <div>
                      <p className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#5a5f6b]">
                        Research Hypothesis
                      </p>
                      <p className="mt-2 text-sm leading-relaxed text-[#d4d9e2] md:text-base">
                        {exp.hypothesis}
                      </p>
                    </div>
                    <div>
                      <p className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#5a5f6b]">
                        Technical Focus
                      </p>
                      <p className="mt-2 font-mono-tech text-xs text-[#b6ccd8]">
                        {exp.focus}
                      </p>
                    </div>
                  </div>
                ) : null}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
