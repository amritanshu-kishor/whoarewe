export interface NavItem {
  label: string;
  href: string;
  index: string;
}

export interface CapabilityItem {
  id: string;
  index: string;
  title: string;
  summary: string;
  detail: string;
  deliverables: string[];
  visualMode: "neural" | "flow" | "topology" | "matrix" | "mesh" | "waveform";
}

export interface ApproachStep {
  number: string;
  title: string;
  summary: string;
  detail: string;
  outputs: string[];
}

export interface TechCategory {
  id: string;
  index: string;
  domain: string;
  enables: string;
  stack: { name: string; role: string }[];
}

export interface LabExperiment {
  id: string;
  code: string;
  title: string;
  hypothesis: string;
  focus: string;
  status: "Active Research" | "Proof of Concept" | "Prototype";
}

export const siteConfig = {
  /**
   * Temporary operating identity. Updating this single value updates
   * the GPU particle morph target, navigation wordmark, and metadata.
   */
  companyName: "INNOVATION",
  descriptor: "Engineering-Led Technology Studio",
  tagline: "Intelligent Systems & Software Architecture",

  hero: {
    headline: "IDEAS ARE EVERYWHERE. EXECUTION CHANGES EVERYTHING.",
    supporting:
      "We architect intelligent systems, autonomous workflows, and resilient software infrastructure built to perform under real-world complexity.",
    scrollLabel: "(SCROLL)",
  },

  navItems: [
    { index: "01", label: "About", href: "#about" },
    { index: "02", label: "Capabilities", href: "#capabilities" },
    { index: "03", label: "Projects", href: "#projects" },
    { index: "04", label: "Approach", href: "#approach" },
    { index: "05", label: "Technology", href: "#technology" },
    { index: "06", label: "The Lab", href: "#lab" },
    { index: "07", label: "Contact", href: "#contact" },
  ] satisfies NavItem[],

  about: {
    eyebrow: "02 / WHO WE ARE",
    lead: "We are engineers, architects, and researchers building systems where intelligence meets deterministic reliability.",
    statements: [
      {
        label: "What We Believe",
        heading: "Software should reduce operational friction, not add another layer of noise.",
        body: "Most digital products are assembled from disconnected tools and fragile glue code. We believe intelligence belongs inside the architecture itself—verifiable, observable, and engineered for longevity.",
      },
      {
        label: "Why We Build Intelligent Systems",
        heading: "Complexity scales faster than human coordination.",
        body: "Modern organizations sit on fragmented data, manual handoffs, and latency-bound decisions. We build intelligent systems that reason over context, automate structured work, and amplify engineering leverage.",
      },
      {
        label: "How We Approach Problems",
        heading: "First principles before frameworks.",
        body: "We interrogate the underlying operational constraint before writing a line of code. Instead of forcing generic templates onto unique problems, we design systems around throughput, failure modes, and human clarity.",
      },
      {
        label: "What We Aim To Achieve",
        heading: "Production systems that feel effortless on the surface and uncompromising underneath.",
        body: "Our goal is enduring technical capability—software and AI infrastructure that teams can trust, inspect, and evolve as their ambitions grow.",
      },
    ],
  },

  capabilities: [
    {
      id: "ai-engineering",
      index: "01",
      title: "AI Engineering & Intelligent Solutions",
      summary: "Production LLM pipelines, retrieval architectures, and domain-specific reasoning systems.",
      detail:
        "We design and deploy applied AI systems engineered for accuracy, latency budgets, and deterministic fallbacks—moving beyond fragile prompt wrappers into evaluated, observable intelligence.",
      deliverables: [
        "Evaluation-driven RAG & semantic retrieval",
        "Multi-step agentic orchestration with guardrails",
        "Structured extraction & classification pipelines",
      ],
      visualMode: "neural",
    },
    {
      id: "process-automation",
      index: "02",
      title: "Business Process Automation",
      summary: "Eliminating manual bottlenecks across operations, data pipelines, and internal tooling.",
      detail:
        "We map high-friction operational workflows and replace brittle manual steps with event-driven automation, human-in-the-loop checkpoints, and auditable execution logs.",
      deliverables: [
        "Event-driven workflow engines",
        "Document & intake processing automation",
        "Exception handling & audit trails",
      ],
      visualMode: "flow",
    },
    {
      id: "system-architecture",
      index: "03",
      title: "System Architecture & Infrastructure",
      summary: "Resilient distributed backends, cloud foundations, and high-throughput data topologies.",
      detail:
        "We architect fault-tolerant infrastructure designed for predictable scaling, clean service boundaries, and zero-drama deployments.",
      deliverables: [
        "Distributed service & API architecture",
        "Cloud-native infrastructure & observability",
        "Data modeling & streaming pipelines",
      ],
      visualMode: "topology",
    },
    {
      id: "custom-software",
      index: "04",
      title: "Custom Software & Product Development",
      summary: "End-to-end web platforms, interactive interfaces, and mission-critical applications.",
      detail:
        "From precision frontend engineering to hardened backend APIs, we build bespoke software products tailored to exact domain requirements.",
      deliverables: [
        "Full-stack TypeScript & Python applications",
        "Real-time WebGL & interactive interfaces",
        "Design systems & component architectures",
      ],
      visualMode: "matrix",
    },
    {
      id: "intelligent-integrations",
      index: "05",
      title: "Intelligent Integrations & Workflows",
      summary: "Unifying disparate ERPs, CRMs, data warehouses, and AI models into one coherent fabric.",
      detail:
        "We bridge legacy systems and modern APIs with idempotent sync layers, schema translation, and intelligent routing.",
      deliverables: [
        "Bidirectional API & webhook bridges",
        "Schema normalization & state reconciliation",
        "Unified operational command layers",
      ],
      visualMode: "mesh",
    },
    {
      id: "research-experimental",
      index: "06",
      title: "Research & Experimental Engineering",
      summary: "Rapid feasibility sprints, novel interaction models, and frontier technology prototyping.",
      detail:
        "When off-the-shelf solutions fall short, we run focused R&D cycles to validate emerging architectures, GPU compute techniques, and new human-computer interfaces.",
      deliverables: [
        "Technical feasibility proofs of concept",
        "Custom shader & spatial computing prototypes",
        "Applied model benchmarking & synthesis",
      ],
      visualMode: "waveform",
    },
  ] satisfies CapabilityItem[],

  approach: [
    {
      number: "01",
      title: "Discover",
      summary: "Understand the problem and identify opportunities.",
      detail:
        "We audit existing workflows, data topology, and failure points to isolate the highest-leverage engineering opportunity before committing to an implementation.",
      outputs: ["Constraint mapping", "Technical audit", "Success criteria"],
    },
    {
      number: "02",
      title: "Architect",
      summary: "Design the system and technical approach.",
      detail:
        "We define clear service boundaries, data contracts, model evaluation strategies, and failure-recovery paths so the system is sound on paper before it is built.",
      outputs: ["System blueprint", "Data & API contracts", "Risk & latency model"],
    },
    {
      number: "03",
      title: "Engineer",
      summary: "Build and integrate the solution.",
      detail:
        "We write clean, modular, type-safe code across frontend, backend, and AI layers—shipping in verifiable increments with automated checks.",
      outputs: ["Production codebase", "Integration pipelines", "Instrumentation"],
    },
    {
      number: "04",
      title: "Validate",
      summary: "Test, optimize and verify.",
      detail:
        "We stress-test edge cases, benchmark inference and query latency, and validate outputs against real operational scenarios.",
      outputs: ["Load & edge-case testing", "AI evaluation suites", "Performance tuning"],
    },
    {
      number: "05",
      title: "Evolve",
      summary: "Improve and scale.",
      detail:
        "Production is the starting line. We monitor live telemetry, refine system behavior, and expand capabilities as requirements evolve.",
      outputs: ["Telemetry & observability", "Iterative refinement", "Scale readiness"],
    },
  ] satisfies ApproachStep[],

  technologies: [
    {
      id: "intelligence",
      index: "01",
      domain: "Applied Intelligence",
      enables: "Deterministic reasoning, grounded retrieval, and measurable AI behavior in production.",
      stack: [
        { name: "LLM Orchestration", role: "Structured tool-calling & state graphs" },
        { name: "Vector & Hybrid Search", role: "Low-latency semantic + lexical recall" },
        { name: "Evaluation Harnesses", role: "Regression & accuracy benchmarking" },
      ],
    },
    {
      id: "systems",
      index: "02",
      domain: "Systems & Infrastructure",
      enables: "High-availability APIs, asynchronous workers, and predictable cloud operations.",
      stack: [
        { name: "TypeScript & Python", role: "Type-safe services & compute pipelines" },
        { name: "Event Queues & Streams", role: "Decoupled, retry-safe execution" },
        { name: "Containerized Cloud", role: "Reproducible environments & scaling" },
      ],
    },
    {
      id: "interfaces",
      index: "03",
      domain: "Spatial & Interactive Web",
      enables: "60fps GPU-accelerated interfaces, real-time shaders, and editorial web experiences.",
      stack: [
        { name: "Next.js & React", role: "Hybrid rendering & modular UI" },
        { name: "Three.js & GLSL", role: "Custom GPU compute & particle shaders" },
        { name: "GSAP ScrollTrigger", role: "Precision scroll-coupled choreography" },
      ],
    },
    {
      id: "data",
      index: "04",
      domain: "Data & Integration",
      enables: "Clean state synchronization across disparate enterprise systems and warehouses.",
      stack: [
        { name: "PostgreSQL & pgvector", role: "Transactional & embedding storage" },
        { name: "Schema Contracts", role: "End-to-end validation & type safety" },
        { name: "Webhook & Sync Engines", role: "Idempotent cross-system bridges" },
      ],
    },
  ] satisfies TechCategory[],

  labExperiments: [
    {
      id: "exp-01",
      code: "LAB // 01",
      title: "GPU Curl-Noise Particle Morphing Engine",
      hypothesis:
        "Deterministic 3D shape-to-typography transitions can run at 60fps entirely in vertex shaders without CPU particle loops.",
      focus: "WebGL / GLSL / Spatial Typography",
      status: "Prototype",
    },
    {
      id: "exp-02",
      code: "LAB // 02",
      title: "Deterministic Guardrails for Agentic Tool Execution",
      hypothesis:
        "Separating planning from schema-verified execution eliminates silent state corruption in autonomous workflows.",
      focus: "Applied AI / Formal Validation",
      status: "Active Research",
    },
    {
      id: "exp-03",
      code: "LAB // 03",
      title: "Zero-Latency Local-First Operational Graphs",
      hypothesis:
        "Combining client-side state graphs with incremental server sync enables instantaneous enterprise interfaces.",
      focus: "Distributed State / Sync Engines",
      status: "Proof of Concept",
    },
  ] satisfies LabExperiment[],

  contact: {
    headline: "Have something in mind? Let's engineer it.",
    subtext:
      "Whether you are architecting a new intelligent product or untangling complex operational infrastructure, we are ready to collaborate.",
    emailPlaceholder: "hello@innovation-studio.example",
    emailNotice: "Direct contact address to be confirmed upon brand finalization.",
    enquiryTypes: [
      { id: "project", label: "Project Enquiry" },
      { id: "collaboration", label: "Collaboration" },
      { id: "research", label: "R&D / Advisory" },
    ],
    socials: [] as { label: string; href: string }[],
  },
} as const;
