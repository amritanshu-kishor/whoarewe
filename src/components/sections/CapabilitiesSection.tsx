"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { siteConfig, type CapabilityItem } from "@/config/site";
import { SectionHeader } from "@/components/layout/SectionHeader";

function CapabilityVisualizer({ mode }: { mode: CapabilityItem["visualMode"] }) {
  return (
    <div className="relative flex h-64 w-full items-center justify-center overflow-hidden rounded-sm border border-white/[0.08] bg-[#07080c] md:h-72">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(182,204,216,0.09),transparent_65%)]"
      />

      {mode === "neural" && (
        <svg viewBox="0 0 320 180" className="h-full w-full p-6" aria-hidden="true">
          <g stroke="rgba(212,217,226,0.2)" strokeWidth="1">
            <line x1="50" y1="45" x2="160" y2="35" />
            <line x1="50" y1="90" x2="160" y2="35" />
            <line x1="50" y1="90" x2="160" y2="90" />
            <line x1="50" y1="135" x2="160" y2="145" />
            <line x1="160" y1="35" x2="270" y2="65" />
            <line x1="160" y1="90" x2="270" y2="65" />
            <line x1="160" y1="90" x2="270" y2="115" />
            <line x1="160" y1="145" x2="270" y2="115" />
          </g>
          {[
            [50, 45],
            [50, 90],
            [50, 135],
            [160, 35],
            [160, 90],
            [160, 145],
            [270, 65],
            [270, 115],
          ].map(([cx, cy], idx) => (
            <circle
              key={idx}
              cx={cx}
              cy={cy}
              r={idx >= 6 ? 5 : 3.5}
              fill={idx >= 3 && idx < 6 ? "#b6ccd8" : "#f5f6f8"}
              opacity={0.85}
            />
          ))}
        </svg>
      )}

      {mode === "flow" && (
        <svg viewBox="0 0 320 180" className="h-full w-full p-6" aria-hidden="true">
          <path
            d="M 30 90 C 90 35, 130 35, 160 90 C 190 145, 230 145, 290 90"
            fill="none"
            stroke="rgba(182,204,216,0.55)"
            strokeWidth="1.5"
          />
          <path
            d="M 30 90 C 90 145, 130 145, 160 90 C 190 35, 230 35, 290 90"
            fill="none"
            stroke="rgba(223,212,200,0.3)"
            strokeWidth="1"
            strokeDasharray="4 4"
          />
          {[30, 160, 290].map((x, idx) => (
            <rect
              key={idx}
              x={x - 6}
              y={84}
              width="12"
              height="12"
              fill="#030305"
              stroke="#f5f6f8"
              strokeWidth="1.5"
            />
          ))}
        </svg>
      )}

      {mode === "topology" && (
        <svg viewBox="0 0 320 180" className="h-full w-full p-6" aria-hidden="true">
          <g fill="none" stroke="rgba(212,217,226,0.28)" strokeWidth="1">
            <polygon points="160,26 240,68 240,122 160,158 80,122 80,68" />
            <polygon points="160,52 212,78 212,112 160,136 108,112 108,78" stroke="rgba(182,204,216,0.5)" />
            <line x1="160" y1="26" x2="160" y2="158" />
            <line x1="80" y1="68" x2="240" y2="122" />
            <line x1="240" y1="68" x2="80" y2="122" />
          </g>
          <circle cx="160" cy="92" r="5" fill="#f5f6f8" />
        </svg>
      )}

      {mode === "matrix" && (
        <svg viewBox="0 0 320 180" className="h-full w-full p-6" aria-hidden="true">
          {Array.from({ length: 5 }).map((_, row) =>
            Array.from({ length: 9 }).map((__, col) => {
              const active = (row + col) % 4 === 0;
              return (
                <rect
                  key={`${row}-${col}`}
                  x={44 + col * 28}
                  y={32 + row * 28}
                  width="12"
                  height="12"
                  fill={active ? "#b6ccd8" : "rgba(255,255,255,0.08)"}
                  opacity={active ? 0.85 : 0.45}
                />
              );
            })
          )}
        </svg>
      )}

      {mode === "mesh" && (
        <svg viewBox="0 0 320 180" className="h-full w-full p-6" aria-hidden="true">
          <circle cx="160" cy="90" r="56" fill="none" stroke="rgba(255,255,255,0.12)" />
          <circle cx="160" cy="90" r="32" fill="none" stroke="rgba(182,204,216,0.35)" />
          {[0, 60, 120, 180, 240, 300].map((deg) => {
            const rad = (deg * Math.PI) / 180;
            const x = 160 + Math.cos(rad) * 56;
            const y = 90 + Math.sin(rad) * 56;
            return (
              <g key={deg}>
                <line x1="160" y1="90" x2={x} y2={y} stroke="rgba(255,255,255,0.2)" />
                <circle cx={x} cy={y} r="3.5" fill="#f5f6f8" />
              </g>
            );
          })}
          <circle cx="160" cy="90" r="6" fill="#dfd4c8" />
        </svg>
      )}

      {mode === "waveform" && (
        <svg viewBox="0 0 320 180" className="h-full w-full p-6" aria-hidden="true">
          {[0, 1, 2].map((layer) => (
            <path
              key={layer}
              d={`M 24 ${90 + layer * 8} Q 90 ${30 + layer * 14}, 160 90 T 296 ${90 - layer * 8}`}
              fill="none"
              stroke={layer === 0 ? "#f5f6f8" : layer === 1 ? "#b6ccd8" : "rgba(223,212,200,0.45)"}
              strokeWidth={layer === 0 ? "1.6" : "1"}
            />
          ))}
        </svg>
      )}

      <span className="font-mono-tech absolute bottom-3 right-4 text-[10px] uppercase tracking-[0.2em] text-[#5a5f6b]">
        MODE // {mode}
      </span>
    </div>
  );
}

export function CapabilitiesSection() {
  const [activeId, setActiveId] = useState<string>(siteConfig.capabilities[0].id);
  const activeItem =
    siteConfig.capabilities.find((c) => c.id === activeId) ?? siteConfig.capabilities[0];

  return (
    <section
      id="capabilities"
      aria-labelledby="capabilities-heading"
      className="border-t border-white/[0.08] bg-[#030305] px-6 py-28 md:px-12 md:py-36"
    >
      <div className="mx-auto max-w-[1360px]">
        <SectionHeader
          eyebrow="03 / WHAT WE DO"
          title="Engineering capabilities built for operational leverage."
          subtitle="Six core disciplines spanning applied AI, resilient infrastructure, and experimental software."
        />

        <div className="mt-14 grid gap-10 lg:grid-cols-[1.05fr_1fr] lg:gap-14">
          {/* Interactive capability index */}
          <div className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
            {siteConfig.capabilities.map((cap) => {
              const isSelected = cap.id === activeItem.id;
              return (
                <button
                  key={cap.id}
                  type="button"
                  onClick={() => setActiveId(cap.id)}
                  onMouseEnter={() => setActiveId(cap.id)}
                  aria-pressed={isSelected}
                  className={`group flex w-full items-start justify-between gap-6 py-5 text-left transition-colors focus:outline-none focus-visible:ring-1 focus-visible:ring-white/40 ${
                    isSelected ? "text-white" : "text-[#9297a3] hover:text-white"
                  }`}
                >
                  <div className="flex items-baseline gap-5">
                    <span
                      className={`font-mono-tech text-xs transition-colors ${
                        isSelected ? "text-[#b6ccd8]" : "text-[#5a5f6b]"
                      }`}
                    >
                      {cap.index}
                    </span>
                    <div>
                      <h3 className="font-display text-lg font-semibold tracking-tight md:text-xl">
                        {cap.title}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#9297a3] md:text-sm">
                        {cap.summary}
                      </p>
                    </div>
                  </div>
                  <span
                    aria-hidden="true"
                    className={`mt-1 h-2 w-2 shrink-0 rounded-full transition-all duration-300 ${
                      isSelected ? "scale-100 bg-white" : "scale-75 bg-white/15"
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Active capability detail stage */}
          <div className="iridescent-border flex flex-col justify-between rounded-sm bg-[#09090d] p-6 md:p-8">
            <div>
              <CapabilityVisualizer mode={activeItem.visualMode} />

              <div className="mt-8">
                <span className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[#b6ccd8]">
                  Capability {activeItem.index}
                </span>
                <h3 className="font-display mt-2 text-2xl font-bold text-white">
                  {activeItem.title}
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-[#9297a3] md:text-base">
                  {activeItem.detail}
                </p>

                <ul className="mt-6 space-y-2.5 border-t border-white/[0.08] pt-5">
                  {activeItem.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-3 text-xs text-[#d4d9e2] md:text-sm"
                    >
                      <span className="h-1 w-1 rounded-full bg-[#b6ccd8]" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-8 flex items-center justify-between border-t border-white/[0.08] pt-5">
              <Link
                href="#projects"
                className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-white transition-opacity hover:opacity-75"
              >
                Explore Related Architecture
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                href="#contact"
                className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#9297a3] hover:text-white"
              >
                Discuss Scope
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
