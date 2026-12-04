"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { siteConfig } from "@/config/site";

gsap.registerPlugin(ScrollTrigger);

export function AboutSection() {
  const containerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from(".about-reveal", {
        y: 28,
        opacity: 0,
        duration: 0.85,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: el,
          start: "top 75%",
          once: true,
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      id="about"
      aria-labelledby="about-heading"
      className="relative border-t border-white/[0.08] bg-[#030305] px-6 py-28 md:px-12 md:py-40"
    >
      <div className="mx-auto max-w-[1360px]">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.45fr] lg:gap-20">
          {/* Left sticky editorial anchor */}
          <div className="lg:sticky lg:top-32 lg:self-start">
            <p className="about-reveal font-mono-tech text-[11px] uppercase tracking-[0.24em] text-[#9297a3]">
              {siteConfig.about.eyebrow}
            </p>
            <h2
              id="about-heading"
              className="about-reveal font-display mt-5 text-3xl font-bold leading-[1.06] tracking-tight text-white sm:text-4xl lg:text-5xl"
            >
              {siteConfig.about.lead}
            </h2>
            <div className="about-reveal mt-8 h-px w-20 bg-gradient-to-r from-white/50 to-transparent" />
          </div>

          {/* Right editorial narrative blocks */}
          <div className="space-y-16 md:space-y-20">
            {siteConfig.about.statements.map((item, idx) => (
              <article
                key={item.label}
                className="about-reveal group border-t border-white/[0.08] pt-8 transition-colors hover:border-white/25"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[#b6ccd8]">
                    0{idx + 1} // {item.label}
                  </span>
                </div>
                <h3 className="font-display mt-4 text-xl font-semibold leading-snug text-white md:text-2xl">
                  {item.heading}
                </h3>
                <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#9297a3] md:text-base">
                  {item.body}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
