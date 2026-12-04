# INNOVATION — Immersive Technology Company Website

Production-grade web experience built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **Three.js / React Three Fiber**, **custom GLSL shaders**, and **GSAP ScrollTrigger**.

---

## 1. Architecture Overview

```text
src/
├── app/
│   ├── globals.css                 # Design tokens, dark editorial palette, reduced-motion rules
│   ├── layout.tsx                  # Root layout & metadata
│   ├── page.tsx                    # 8-section homepage composition
│   └── projects/[slug]/page.tsx    # Dynamic project storytelling routes (SSG)
├── components/
│   ├── hero/
│   │   ├── HeroSection.tsx         # Scroll-pinned hero stage, GSAP ScrollTrigger, WebGL fallback
│   │   ├── ParticleCanvas.tsx      # R3F Canvas, adaptive DPR/particle density, resource cleanup
│   │   ├── particleSampler.ts      # Deterministic Fibonacci sphere + canvas text point sampler
│   │   └── particleShaders.ts      # GPU vertex/fragment GLSL shaders (curl noise, morph, pointer)
│   ├── layout/
│   │   ├── Navbar.tsx              # Minimal header + fullscreen editorial navigation overlay
│   │   ├── SectionHeader.tsx       # Reusable split editorial section header
│   │   └── Footer.tsx              # Minimal footer
│   ├── projects/
│   │   └── ProjectStoryView.tsx    # 10-part interactive project storytelling template
│   └── sections/
│       ├── AboutSection.tsx        # 02 / Editorial company narrative
│       ├── CapabilitiesSection.tsx # 03 / Interactive 6-capability showcase + SVG visualizer
│       ├── ProjectsSection.tsx     # 04 / Minimalist project cards
│       ├── ApproachSection.tsx     # 05 / Interactive 5-phase engineering rail
│       ├── TechnologySection.tsx   # 06 / Domain-grouped technology capabilities
│       ├── LabSection.tsx          # 07 / Experimental R&D & prototypes
│       └── ContactSection.tsx      # 08 / Validated enquiry form & contact placeholder
├── config/
│   └── site.ts                     # Single source of truth for brand name, copy, capabilities, lab
└── data/
    └── projects.ts                 # Strongly-typed, data-driven project records
```

---

## 2. Rebranding from `INNOVATION`

To replace the temporary operating identity **INNOVATION** with the final company name:

1. Open [`src/config/site.ts`](src/config/site.ts).
2. Update `siteConfig.companyName`.
3. The GPU particle morph target (`particleSampler.ts`), navigation wordmark, footer, and page metadata update automatically.

---

## 3. Environment Setup

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Type-check
npx tsc --noEmit

# Production build
npm run build
npm run start
```

Node.js `>= 20` is recommended (tested on Node `v22.21.0`).
