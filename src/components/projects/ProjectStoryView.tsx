"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { ProjectRecord } from "@/data/projects";
import { SmokyText } from "@/components/ui/SmokyText";

interface ProjectStoryViewProps {
  project: ProjectRecord;
  nextProject: ProjectRecord;
}

export function ProjectStoryView({ project, nextProject }: ProjectStoryViewProps) {
  const [selectedLayerIdx, setSelectedLayerIdx] = useState(0);
  const [activeDemoIdx, setActiveDemoIdx] = useState(0);

  const activeLayer = project.story.systemArchitecture.layers[selectedLayerIdx];
  const activeDemo = project.story.demonstrations[activeDemoIdx];

  // Visual personality differentiation
  const isPrism = project.personality === "prism";
  const isCircuit = project.personality === "circuit";

  return (
    <article className="min-h-screen bg-[#030305] pt-24 pb-24">
      {/* Personality-driven hero banner */}
      <header
        className="relative overflow-hidden border-b border-white/[0.08] px-6 pb-20 pt-12 md:px-12 md:pb-28 md:pt-16"
        style={{
          background: isPrism
            ? `radial-gradient(circle at 80% 20%, ${project.accentHex}1c, transparent 55%), #030305`
            : isCircuit
              ? `linear-gradient(135deg, ${project.accentHex}12 0%, #030305 60%)`
              : `radial-gradient(circle at 50% 0%, ${project.accentHex}14, transparent 60%), #030305`,
        }}
      >
        <div className="mx-auto max-w-[1280px]">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 font-mono-tech text-xs uppercase tracking-[0.2em] text-[#9297a3] transition-colors hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Selected Projects
          </Link>

          <div className="mt-10 flex flex-wrap items-center gap-3">
            <span
              className="font-mono-tech text-xs"
              style={{ color: project.accentHex }}
            >
              {project.recordStatus}
            </span>
            <span className="text-[#5a5f6b]">·</span>
            <span className="font-mono-tech text-xs text-[#9297a3]">
              {project.category}
            </span>
            {project.year ? (
              <span className="font-mono-tech text-xs text-[#5a5f6b]">
                · {project.year}
              </span>
            ) : null}
          </div>

          <h1 className="mt-6">
            <SmokyText
              text={project.name}
              appearTrigger="default"
              animationMode="multiLine"
              intensity={6}
              appearTransition={{ type: "tween", ease: "easeOut", duration: 1.3, delay: 0.05 }}
              className={`font-display block font-extrabold tracking-tight ${
                isPrism
                  ? "text-4xl sm:text-6xl lg:text-7xl"
                  : isCircuit
                    ? "max-w-4xl text-4xl sm:text-5xl lg:text-6xl"
                    : "max-w-5xl text-4xl uppercase sm:text-6xl"
              }`}
            />
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#9297a3] md:text-lg">
            {project.shortDescription}
          </p>

          <div className="mt-8 flex flex-wrap gap-x-5 gap-y-2">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="font-mono-tech text-xs text-[#9297a3]"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </header>

      {/* 10-Part Storytelling Body */}
      <div className="mx-auto max-w-[1280px] space-y-24 px-6 pt-20 md:px-12">
        {/* 1. Introduction + 2. Problem Statement + 3. Why It Matters */}
        <section className="grid gap-12 lg:grid-cols-3">
          <div className="border-t border-white/[0.08] pt-6">
            <span className="font-mono-tech text-[10px] uppercase tracking-[0.22em] text-[#5a5f6b]">
              01 // Project Introduction
            </span>
            <p className="mt-4 text-sm leading-relaxed text-[#d4d9e2] md:text-base">
              {project.story.introduction}
            </p>
          </div>

          <div className="border-t border-white/[0.08] pt-6">
            <span className="font-mono-tech text-[10px] uppercase tracking-[0.22em] text-[#5a5f6b]">
              02 // Problem Statement
            </span>
            <p className="mt-4 text-sm leading-relaxed text-[#9297a3] md:text-base">
              {project.story.problemStatement}
            </p>
          </div>

          <div className="border-t border-white/[0.08] pt-6">
            <span className="font-mono-tech text-[10px] uppercase tracking-[0.22em] text-[#5a5f6b]">
              03 // Why the Problem Matters
            </span>
            <p className="mt-4 text-sm leading-relaxed text-[#9297a3] md:text-base">
              {project.story.whyItMatters}
            </p>
          </div>
        </section>

        {/* 4. Our Approach + 5. Proposed Solution */}
        <section className="grid gap-8 rounded-lg border border-white/[0.08] bg-[#09090d] p-8 md:grid-cols-2 md:p-12">
          <div>
            <span
              className="font-mono-tech text-[10px] uppercase tracking-[0.22em]"
              style={{ color: project.accentHex }}
            >
              04 // Our Approach
            </span>
            <h2 className="font-display mt-3 text-2xl font-bold text-white">
              Engineering Strategy
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#9297a3] md:text-base">
              {project.story.ourApproach}
            </p>
          </div>

          <div className="border-t border-white/[0.08] pt-6 md:border-l md:border-t-0 md:pl-10 md:pt-0">
            <span
              className="font-mono-tech text-[10px] uppercase tracking-[0.22em]"
              style={{ color: project.accentHex }}
            >
              05 // Proposed Solution
            </span>
            <h2 className="font-display mt-3 text-2xl font-bold text-white">
              Target System Design
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#d4d9e2] md:text-base">
              {project.story.proposedSolution}
            </p>
          </div>
        </section>

        {/* 6. Interactive System Architecture */}
        <section>
          <div className="max-w-2xl">
            <span className="font-mono-tech text-[10px] uppercase tracking-[0.22em] text-[#5a5f6b]">
              06 // System Architecture
            </span>
            <h2 className="font-display mt-3 text-3xl font-bold text-white">
              Layered Topology
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#9297a3] md:text-base">
              {project.story.systemArchitecture.overview}
            </p>
          </div>

          <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_1.2fr]">
            <div className="space-y-3">
              {project.story.systemArchitecture.layers.map((layer, idx) => {
                const active = idx === selectedLayerIdx;
                return (
                  <button
                    key={layer.layer}
                    type="button"
                    onClick={() => setSelectedLayerIdx(idx)}
                    className={`flex w-full items-center justify-between rounded-lg border p-4 text-left transition-colors ${
                      active
                        ? "border-white/40 bg-[#0e0f14] text-white"
                        : "border-white/[0.08] bg-[#07080b] text-[#9297a3] hover:border-white/25 hover:text-white"
                    }`}
                  >
                    <div>
                      <span className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#5a5f6b]">
                        {layer.layer}
                      </span>
                      <p className="font-display mt-1 text-base font-semibold">
                        {layer.component}
                      </p>
                    </div>
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{
                        backgroundColor: active ? project.accentHex : "rgba(255,255,255,0.15)",
                      }}
                    />
                  </button>
                );
              })}
            </div>

            <div className="flex flex-col justify-between rounded-lg border border-white/[0.08] bg-[#09090d] p-8">
              <div>
                <span
                  className="font-mono-tech text-[11px] uppercase tracking-[0.22em]"
                  style={{ color: project.accentHex }}
                >
                  {activeLayer.layer}
                </span>
                <h3 className="font-display mt-3 text-2xl font-bold text-white">
                  {activeLayer.component}
                </h3>
                <p className="mt-4 text-base leading-relaxed text-[#d4d9e2]">
                  {activeLayer.responsibility}
                </p>
              </div>
              <div className="mt-8 border-t border-white/[0.08] pt-4 font-mono-tech text-[11px] text-[#5a5f6b]">
                LAYER {selectedLayerIdx + 1} OF {project.story.systemArchitecture.layers.length}
              </div>
            </div>
          </div>
        </section>

        {/* 7. Technical Implementation + 8. Technology Stack */}
        <section className="grid gap-12 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <span className="font-mono-tech text-[10px] uppercase tracking-[0.22em] text-[#5a5f6b]">
              07 // Technical Implementation
            </span>
            <h2 className="font-display mt-3 text-2xl font-bold text-white md:text-3xl">
              Engineering Decisions
            </h2>
            <ul className="mt-6 space-y-4">
              {project.story.technicalImplementation.map((item, idx) => (
                <li
                  key={idx}
                  className="flex gap-4 border-b border-white/[0.06] pb-4 text-sm leading-relaxed text-[#d4d9e2] md:text-base"
                >
                  <span className="font-mono-tech text-xs text-[#5a5f6b]">
                    0{idx + 1}
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <span className="font-mono-tech text-[10px] uppercase tracking-[0.22em] text-[#5a5f6b]">
              08 // Technology Stack
            </span>
            <h2 className="font-display mt-3 text-2xl font-bold text-white md:text-3xl">
              System Components
            </h2>
            <div className="mt-6 space-y-6">
              {project.story.technologyStack.map((group) => (
                <div
                  key={group.group}
                  className="border-t border-white/[0.08] pt-5"
                >
                  <p className="font-mono-tech text-xs text-[#9297a3]">
                    {group.group}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
                    {group.items.map((tech) => (
                      <span
                        key={tech}
                        className="text-sm text-white"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 9. Demonstrations */}
        <section>
          <span className="font-mono-tech text-[10px] uppercase tracking-[0.22em] text-[#5a5f6b]">
            09 // Interactive Demonstrations
          </span>
          <h2 className="font-display mt-3 text-2xl font-bold text-white md:text-3xl">
            System Behavior & Flow
          </h2>

          <div className="mt-6 flex flex-wrap gap-2">
            {project.story.demonstrations.map((demo, idx) => (
              <button
                key={demo.title}
                type="button"
                onClick={() => setActiveDemoIdx(idx)}
                className={`rounded-md border px-4 py-2 text-xs tracking-wide transition-colors ${
                  idx === activeDemoIdx
                    ? "border-white bg-white text-black"
                    : "border-white/15 text-[#9297a3] hover:border-white/35 hover:text-white"
                }`}
              >
                {demo.title}
              </button>
            ))}
          </div>

          <div className="mt-5 rounded-lg border border-white/[0.08] bg-[#07080c] p-8 md:p-12">
            <div className="flex flex-col justify-between gap-4 border-b border-white/[0.08] pb-6 sm:flex-row sm:items-center">
              <div>
                <h3 className="font-display text-xl font-bold text-white">
                  {activeDemo.title}
                </h3>
                <p className="mt-1.5 text-sm text-[#9297a3]">{activeDemo.caption}</p>
              </div>
              <span className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#5a5f6b]">
                VIEW // {activeDemo.mode}
              </span>
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-4">
              {project.story.systemArchitecture.layers.map((l, i) => (
                <div
                  key={l.layer}
                  className="rounded-md border border-white/[0.08] bg-[#030305] p-4"
                >
                  <span
                    className="font-mono-tech text-[10px]"
                    style={{ color: project.accentHex }}
                  >
                    STEP 0{i + 1}
                  </span>
                  <p className="mt-2 text-sm font-medium text-white">{l.component}</p>
                  <p className="mt-1 text-xs text-[#5a5f6b]">{l.layer}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 10. Results and Learnings (only populated when supplied) */}
        <section className="rounded-lg border border-white/[0.08] bg-[#09090d] p-8 md:p-10">
          <span className="font-mono-tech text-[10px] uppercase tracking-[0.22em] text-[#5a5f6b]">
            10 // Results & Learnings
          </span>
          {project.story.resultsAndLearnings &&
          project.story.resultsAndLearnings.length > 0 ? (
            <ul className="mt-5 space-y-3">
              {project.story.resultsAndLearnings.map((item) => (
                <li key={item} className="text-sm text-[#d4d9e2] md:text-base">
                  • {item}
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#9297a3]">
              This entry is a {project.recordStatus.toLowerCase()}. Measured production outcomes and post-deployment learnings will be published here once client project data is supplied.
            </p>
          )}
        </section>

        {/* Next Project Navigation */}
        <section className="flex flex-col items-start justify-between gap-6 border-t border-white/[0.08] pt-12 sm:flex-row sm:items-center">
          <div>
            <span className="font-mono-tech text-[10px] uppercase tracking-[0.22em] text-[#5a5f6b]">
              Next System Study
            </span>
            <h3 className="font-display mt-2 text-2xl font-bold text-white">
              {nextProject.name}
            </h3>
          </div>
          <Link
            href={`/projects/${nextProject.slug}`}
            className="inline-flex items-center gap-2 border border-white/20 px-5 py-3 text-xs uppercase tracking-[0.18em] text-white transition-colors hover:border-white hover:bg-white hover:text-black"
          >
            Explore Project
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </section>
      </div>
    </article>
  );
}
