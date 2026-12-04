"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { siteConfig } from "@/config/site";

gsap.registerPlugin(ScrollTrigger);

const ParticleCanvas = dynamic(
  () => import("./ParticleCanvas").then((mod) => mod.ParticleCanvas),
  { ssr: false }
);

function detectWebGLSupport(): boolean {
  if (typeof window === "undefined") return true;
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext("webgl2") || canvas.getContext("webgl"))
    );
  } catch {
    return false;
  }
}

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineLayerRef = useRef<HTMLDivElement>(null);
  const morphLabelRef = useRef<HTMLDivElement>(null);
  const scrollHintRef = useRef<HTMLDivElement>(null);

  const morphProgressRef = useRef(0);
  const pointerRef = useRef({ x: 0, y: 0, active: 0 });

  const [webglSupported, setWebglSupported] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [particleCount, setParticleCount] = useState(12000);
  const [isCompactViewport, setIsCompactViewport] = useState(false);
  const [morphPercent, setMorphPercent] = useState(0);

  useEffect(() => {
    setWebglSupported(detectWebGLSupport());

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(motionQuery.matches);
    const onMotionChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    motionQuery.addEventListener("change", onMotionChange);

    const updateViewportMetrics = () => {
      const w = window.innerWidth;
      const compact = w < 768;
      setIsCompactViewport(compact);
      if (w < 640) {
        setParticleCount(4500);
      } else if (w < 1024) {
        setParticleCount(8500);
      } else {
        setParticleCount(14000);
      }
    };

    updateViewportMetrics();
    window.addEventListener("resize", updateViewportMetrics);

    return () => {
      motionQuery.removeEventListener("change", onMotionChange);
      window.removeEventListener("resize", updateViewportMetrics);
    };
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: section,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.4,
        onUpdate: (self) => {
          const p = self.progress;
          // Morph reaches 1.0 around 78% of the hero scroll track so the formed
          // word INNOVATION settles before transitioning into Section 02
          const normalizedMorph = Math.min(1, Math.max(0, p / 0.78));
          morphProgressRef.current = normalizedMorph;
          setMorphPercent(Math.round(normalizedMorph * 100));

          if (headlineLayerRef.current) {
            const fadeOut = Math.max(0, 1 - p * 3.2);
            headlineLayerRef.current.style.opacity = String(fadeOut);
            headlineLayerRef.current.style.transform = `translate3d(0, ${-p * 90}px, 0)`;
          }

          if (morphLabelRef.current) {
            const reveal = Math.max(0, Math.min(1, (p - 0.55) / 0.25));
            morphLabelRef.current.style.opacity = String(reveal);
          }

          if (scrollHintRef.current) {
            scrollHintRef.current.style.opacity = String(Math.max(0, 1 - p * 5));
          }
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
    pointerRef.current = { x: nx, y: ny, active: 1 };
  };

  const handlePointerLeave = () => {
    pointerRef.current.active = 0;
  };

  return (
    <section
      ref={sectionRef}
      id="hero"
      aria-label="Hero showcase"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative h-[260vh] bg-[#030305]"
    >
      {/* Sticky full-viewport stage */}
      <div className="sticky top-0 flex h-screen w-full items-center overflow-hidden">
        {/* Subtle radial atmospheric depth */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_68%_48%,rgba(182,204,216,0.08),transparent_48%),radial-gradient(circle_at_30%_60%,rgba(223,212,200,0.04),transparent_52%)]"
        />

        {/* Real-time GPU Particle Engine or WebGL Fallback */}
        <div className="absolute inset-0 z-10">
          {webglSupported ? (
            <ParticleCanvas
              word={siteConfig.companyName}
              morphProgressRef={morphProgressRef}
              pointerRef={pointerRef}
              particleCount={particleCount}
              isCompactViewport={isCompactViewport}
              reducedMotion={reducedMotion}
              onContextError={() => setWebglSupported(false)}
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center px-6">
              <div className="relative flex flex-col items-center text-center">
                <div className="h-64 w-64 rounded-full border border-white/15 bg-[radial-gradient(circle_at_30%_30%,rgba(212,217,226,0.22),rgba(10,11,15,0.96)_65%)] shadow-[0_0_80px_rgba(182,204,216,0.12)] md:h-80 md:w-80" />
                <p className="font-display mt-8 text-4xl font-extrabold tracking-[0.22em] text-white/90 md:text-6xl">
                  {siteConfig.companyName}
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Overlapping Editorial Typography (State 1 & 2) */}
        <div
          ref={headlineLayerRef}
          className="pointer-events-none relative z-20 mx-auto w-full max-w-[1440px] px-6 md:px-12"
        >
          <div className="max-w-3xl">
            <p className="font-mono-tech mb-5 text-[11px] uppercase tracking-[0.24em] text-[#9297a3]">
              {siteConfig.tagline}
            </p>
            <h1 className="font-display text-4xl font-extrabold uppercase leading-[0.94] tracking-[-0.03em] text-white mix-blend-difference sm:text-6xl lg:text-[5.25rem]">
              {siteConfig.hero.headline}
            </h1>
            <p className="mt-6 max-w-lg text-sm leading-relaxed text-[#9297a3] md:text-base">
              {siteConfig.hero.supporting}
            </p>
          </div>
        </div>

        {/* Settled Word Formation Caption (State 5) */}
        <div
          ref={morphLabelRef}
          style={{ opacity: 0 }}
          className="pointer-events-none absolute inset-x-0 bottom-20 z-20 flex flex-col items-center px-6 text-center transition-opacity duration-300"
        >
          <span className="font-mono-tech text-[11px] uppercase tracking-[0.26em] text-[#b6ccd8]">
            System Identity // Formed
          </span>
          <p className="mt-2 max-w-md text-xs text-[#9297a3]">
            Intelligence, architecture, and execution unified into a single engineering practice.
          </p>
        </div>

        {/* Bottom Scroll Indicator & Live Morph Telemetry */}
        <div
          ref={scrollHintRef}
          className="pointer-events-none absolute inset-x-0 bottom-7 z-20 flex items-center justify-between px-6 md:px-12"
        >
          <span className="font-mono-tech hidden text-[10px] tracking-[0.22em] text-[#5a5f6b] sm:inline">
            GPU PARTICLE ENGINE // {particleCount.toLocaleString()} PTS
          </span>
          <span className="font-mono-tech mx-auto text-[11px] tracking-[0.26em] text-[#9297a3] sm:mx-0">
            {siteConfig.hero.scrollLabel}
          </span>
          <span className="font-mono-tech hidden text-[10px] tracking-[0.22em] text-[#5a5f6b] sm:inline">
            MORPH {String(morphPercent).padStart(3, "0")}%
          </span>
        </div>
      </div>
    </section>
  );
}
