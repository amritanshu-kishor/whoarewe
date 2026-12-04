export type ProjectPersonality = "monolith" | "circuit" | "prism";

export interface ArchitectureLayer {
  layer: string;
  component: string;
  responsibility: string;
}

export interface ProjectRecord {
  slug: string;
  name: string;
  shortDescription: string;
  category: string;
  tags: string[];
  /** Optional: only displayed when supplied */
  year?: string;
  /** Distinguishes reference architectures from completed client deployments */
  recordStatus: "Reference Blueprint" | "Client Case Study";
  personality: ProjectPersonality;
  accentHex: string;
  visualPattern: "orbital" | "lattice" | "strata";

  /** 10-part Storytelling Structure */
  story: {
    introduction: string;
    problemStatement: string;
    whyItMatters: string;
    ourApproach: string;
    proposedSolution: string;
    systemArchitecture: {
      overview: string;
      layers: ArchitectureLayer[];
    };
    technicalImplementation: string[];
    technologyStack: {
      group: string;
      items: string[];
    }[];
    demonstrations: {
      title: string;
      caption: string;
      mode: "pipeline" | "telemetry" | "spatial";
    }[];
    /** Optional: only displayed when supplied */
    resultsAndLearnings?: string[];
  };
}

export const projectsData: ProjectRecord[] = [
  {
    slug: "autonomous-ops-orchestrator",
    name: "Autonomous Operations Orchestrator",
    shortDescription:
      "Event-driven AI orchestration blueprint for triaging unstructured operational intake and routing verified actions across enterprise systems.",
    category: "AI Engineering & Automation",
    tags: ["LLM Orchestration", "Event Streams", "Schema Guardrails", "TypeScript"],
    recordStatus: "Reference Blueprint",
    personality: "monolith",
    accentHex: "#c8d0dc",
    visualPattern: "orbital",
    story: {
      introduction:
        "A reference architecture demonstrating how unstructured operational requests—emails, documents, and webhook alerts—can be ingested, reasoned over, and executed against downstream APIs with deterministic safety.",
      problemStatement:
        "Operations teams spend significant engineering and analyst hours manually reading, classifying, and re-entering data across disconnected ticketing, ERP, and billing systems.",
      whyItMatters:
        "Manual triage introduces latency, inconsistent categorization, and silent data drift. Naive AI automation without schema validation or human-in-the-loop checkpoints creates unacceptable operational risk.",
      ourApproach:
        "We separate probabilistic reasoning from deterministic execution. Language models extract intent and structured payloads, while strict type-validated state machines govern every side effect.",
      proposedSolution:
        "An asynchronous, queue-backed orchestration engine that classifies incoming events, retrieves relevant policy context via hybrid search, proposes a validated action plan, and routes high-confidence actions automatically while escalating edge cases.",
      systemArchitecture: {
        overview:
          "Four-stage decoupled pipeline ensuring idempotency, full auditability, and zero silent failures.",
        layers: [
          {
            layer: "01 / Ingestion",
            component: "Webhook & Document Gateway",
            responsibility: "Normalizes incoming payloads, deduplicates events, and assigns trace IDs.",
          },
          {
            layer: "02 / Reasoning",
            component: "Context Retrieval & Planner",
            responsibility: "Combines vector + lexical policy lookup with structured JSON output generation.",
          },
          {
            layer: "03 / Verification",
            component: "Deterministic Policy Gate",
            responsibility: "Validates schemas, checks confidence thresholds, and enforces permission scopes.",
          },
          {
            layer: "04 / Execution",
            component: "Idempotent Action Workers",
            responsibility: "Executes downstream API mutations with retry backoff and immutable audit logs.",
          },
        ],
      },
      technicalImplementation: [
        "Strict schema enforcement at every LLM boundary using runtime type validators before any downstream state mutation.",
        "Idempotency keys derived from source event hashes to prevent duplicate execution during network retries.",
        "Confidence-tiered routing: automated execution above threshold, instant review queue below threshold.",
        "Full OpenTelemetry-compatible trace spans linking raw input, retrieved context, model output, and API response.",
      ],
      technologyStack: [
        { group: "Core Runtime", items: ["TypeScript", "Node.js Workers", "PostgreSQL"] },
        { group: "Intelligence", items: ["Structured LLM Outputs", "Hybrid Vector Search", "Eval Harness"] },
        { group: "Reliability", items: ["Redis Streams", "Idempotent Queues", "Structured Audit Log"] },
      ],
      demonstrations: [
        {
          title: "State-Machine Execution Trace",
          caption: "Interactive inspection of how an unstructured request transitions from raw payload to verified API action.",
          mode: "pipeline",
        },
        {
          title: "Confidence Gate & Escalation Matrix",
          caption: "Visualizing deterministic fallback paths when model certainty drops below policy thresholds.",
          mode: "telemetry",
        },
      ],
    },
  },
  {
    slug: "realtime-spatial-compute-engine",
    name: "Real-Time Spatial & Particle Engine",
    shortDescription:
      "GPU-native WebGL simulation architecture for deterministic 3D point-cloud morphing, curl-noise turbulence, and 60fps interactive storytelling.",
    category: "Experimental Engineering & WebGL",
    tags: ["Three.js", "GLSL Shaders", "GSAP ScrollTrigger", "BufferGeometry"],
    recordStatus: "Reference Blueprint",
    personality: "prism",
    accentHex: "#a5c4d4",
    visualPattern: "strata",
    story: {
      introduction:
        "The foundational rendering architecture powering high-density interactive WebGL experiences—capable of morphing thousands of particles between organic volumetric forms and crisp typographic structures.",
      problemStatement:
        "Animating tens of thousands of 3D particles on the CPU causes frame drops, thermal throttling on laptops, and janky scroll synchronization.",
      whyItMatters:
        "For flagship brand and product storytelling, visual fluidity is non-negotiable. Dropped frames break immersion and undermine perceived engineering quality.",
      ourApproach:
        "Offload 100% of per-particle kinematics, curl-noise turbulence, pointer repulsion, and morph interpolation to custom GLSL vertex and fragment shaders.",
      proposedSolution:
        "A dual-buffer attribute architecture storing deterministic source and target coordinates per vertex, driven by lightweight shader uniforms synced to GSAP ScrollTrigger.",
      systemArchitecture: {
        overview:
          "Zero-CPU-loop rendering pipeline with adaptive device profiling and graceful reduced-motion fallbacks.",
        layers: [
          {
            layer: "01 / Geometry",
            component: "Deterministic Point Sampler",
            responsibility: "Generates Fibonacci-sphere organic volumes and offscreen-canvas typographic point clouds.",
          },
          {
            layer: "02 / Vertex Shader",
            component: "GLSL Kinematics & Morph",
            responsibility: "Computes 3D simplex curl noise, scroll-driven cubic-bezier morphing, and pointer fields.",
          },
          {
            layer: "03 / Fragment Shader",
            component: "Iridescent Fresnel Shading",
            responsibility: "Renders soft circular falloff, silver/white core luminance, and restrained spectral rim highlights.",
          },
          {
            layer: "04 / Orchestration",
            component: "Adaptive Quality Controller",
            responsibility: "Scales particle density by DPR/hardware tier and respects prefers-reduced-motion.",
          },
        ],
      },
      technicalImplementation: [
        "Staggered per-particle morph offsets (`aRandom`) so particles peel away organically during scroll rather than moving in a flat rigid block.",
        "Smooth raycast-free pointer projection onto the view plane for zero-overhead cursor attraction and displacement.",
        "Automatic disposal of BufferGeometry, ShaderMaterial, and WebGL contexts on route unmount.",
      ],
      technologyStack: [
        { group: "Graphics", items: ["Three.js", "React Three Fiber", "Custom GLSL"] },
        { group: "Motion", items: ["GSAP ScrollTrigger", "Cubic-Bezier Easing"] },
        { group: "Platform", items: ["Next.js", "TypeScript", "Adaptive DPR"] },
      ],
      demonstrations: [
        {
          title: "Vertex Shader Morph Interpolation",
          caption: "Live on the homepage hero—scroll and pointer movement directly drive the GPU uniforms.",
          mode: "spatial",
        },
        {
          title: "Adaptive Density Profiler",
          caption: "Automatic particle count scaling across desktop, tablet, and mobile viewports.",
          mode: "telemetry",
        },
      ],
    },
  },
  {
    slug: "unified-enterprise-data-fabric",
    name: "Unified Enterprise Data Fabric",
    shortDescription:
      "Fault-tolerant integration architecture synchronizing legacy ERPs, modern SaaS APIs, and analytical warehouses into a single canonical model.",
    category: "System Architecture & Integrations",
    tags: ["Distributed Systems", "Schema Contracts", "PostgreSQL", "Event Sync"],
    recordStatus: "Reference Blueprint",
    personality: "circuit",
    accentHex: "#b8c7b8",
    visualPattern: "lattice",
    story: {
      introduction:
        "An architectural blueprint for organizations outgrowing brittle point-to-point scripts and seeking a resilient, observable integration backbone.",
      problemStatement:
        "Growing companies accumulate dozens of point-to-point webhooks and cron scripts. When one API changes or rate-limits, data silently diverges across finance, operations, and customer systems.",
      whyItMatters:
        "Conflicting records across systems erode trust in reporting, stall automation initiatives, and force teams into manual spreadsheet reconciliation.",
      ourApproach:
        "Replace ad-hoc point-to-point scripts with a hub-and-spoke canonical data model backed by versioned schema contracts and dead-letter recovery.",
      proposedSolution:
        "A central synchronization fabric that translates external system payloads into a single canonical domain schema, tracks lineage per field, and guarantees eventual consistency.",
      systemArchitecture: {
        overview:
          "Contract-first integration hub with rate-limit-aware connectors and deterministic conflict resolution.",
        layers: [
          {
            layer: "01 / Connectors",
            component: "Rate-Limited Adapters",
            responsibility: "Handles OAuth refresh, pagination, and exponential backoff per external vendor.",
          },
          {
            layer: "02 / Normalization",
            component: "Canonical Schema Translator",
            responsibility: "Maps heterogeneous vendor payloads into strictly typed internal domain entities.",
          },
          {
            layer: "03 / State Store",
            component: "Versioned Ledger & Outbox",
            responsibility: "Persists entity state transitions with transactional outbox guarantees.",
          },
          {
            layer: "04 / Observability",
            component: "Drift & Dead-Letter Console",
            responsibility: "Surfaces schema mismatches and allows one-click replay of failed sync events.",
          },
        ],
      },
      technicalImplementation: [
        "Transactional outbox pattern ensuring database writes and downstream sync events never fall out of sync.",
        "Per-field source-of-truth precedence rules to resolve bidirectional update collisions cleanly.",
        "Zero-downtime schema evolution using versioned adapter transforms.",
      ],
      technologyStack: [
        { group: "Data & Storage", items: ["PostgreSQL", "Transactional Outbox", "JSON Schema"] },
        { group: "Backend", items: ["TypeScript", "Python", "Async Task Queues"] },
        { group: "Observability", items: ["Structured Logging", "Dead-Letter Replay", "Lineage Tracking"] },
      ],
      demonstrations: [
        {
          title: "Canonical Schema Normalization",
          caption: "Mapping disparate vendor payloads into a unified, contract-verified domain graph.",
          mode: "pipeline",
        },
        {
          title: "Conflict Resolution & Replay Flow",
          caption: "Deterministic handling of out-of-order webhooks and API rate-limit bursts.",
          mode: "telemetry",
        },
      ],
    },
  },
];

export function getProjectBySlug(slug: string): ProjectRecord | undefined {
  return projectsData.find((p) => p.slug === slug);
}
