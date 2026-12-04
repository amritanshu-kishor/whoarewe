import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { projectsData, type ProjectRecord } from "@/data/projects";
import { SectionHeader } from "@/components/layout/SectionHeader";

function ProjectVisualPreview({ project }: { project: ProjectRecord }) {
  return (
    <div className="relative h-52 w-full overflow-hidden border-b border-white/[0.08] bg-[#06070a]">
      <div
        aria-hidden="true"
        className="absolute inset-0 transition-transform duration-700 group-hover:scale-105"
        style={{
          background: `radial-gradient(circle at 70% 35%, ${project.accentHex}18, transparent 62%)`,
        }}
      />

      {project.visualPattern === "orbital" && (
        <svg viewBox="0 0 400 200" className="h-full w-full opacity-75" aria-hidden="true">
          <circle cx="260" cy="100" r="64" fill="none" stroke={project.accentHex} strokeOpacity="0.25" />
          <circle cx="260" cy="100" r="40" fill="none" stroke={project.accentHex} strokeOpacity="0.4" />
          <circle cx="260" cy="100" r="6" fill={project.accentHex} />
          <line x1="40" y1="100" x2="260" y2="100" stroke="rgba(255,255,255,0.14)" strokeDasharray="3 4" />
        </svg>
      )}

      {project.visualPattern === "strata" && (
        <svg viewBox="0 0 400 200" className="h-full w-full opacity-75" aria-hidden="true">
          {[0, 1, 2, 3, 4].map((i) => (
            <path
              key={i}
              d={`M 20 ${135 - i * 16} Q 140 ${95 - i * 14}, 240 ${125 - i * 10} T 380 ${105 - i * 12}`}
              fill="none"
              stroke={project.accentHex}
              strokeOpacity={0.18 + i * 0.1}
              strokeWidth="1.2"
            />
          ))}
        </svg>
      )}

      {project.visualPattern === "lattice" && (
        <svg viewBox="0 0 400 200" className="h-full w-full opacity-75" aria-hidden="true">
          <g stroke={project.accentHex} strokeOpacity="0.22" strokeWidth="1">
            <line x1="70" y1="40" x2="330" y2="40" />
            <line x1="70" y1="100" x2="330" y2="100" />
            <line x1="70" y1="160" x2="330" y2="160" />
            <line x1="120" y1="30" x2="120" y2="170" />
            <line x1="200" y1="30" x2="200" y2="170" />
            <line x1="280" y1="30" x2="280" y2="170" />
          </g>
          <circle cx="200" cy="100" r="5" fill={project.accentHex} />
          <circle cx="120" cy="40" r="3" fill="#ffffff" fillOpacity="0.7" />
          <circle cx="280" cy="160" r="3" fill="#ffffff" fillOpacity="0.7" />
        </svg>
      )}

      <div className="absolute left-5 top-4 flex items-center gap-2">
        <span className="font-mono-tech rounded-sm border border-white/10 bg-[#030305]/80 px-2.5 py-1 text-[10px] uppercase tracking-[0.18em] text-[#9297a3]">
          {project.recordStatus}
        </span>
      </div>
    </div>
  );
}

export function ProjectsSection() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="border-t border-white/[0.08] bg-[#030305] px-6 py-28 md:px-12 md:py-36"
    >
      <div className="mx-auto max-w-[1360px]">
        <SectionHeader
          eyebrow="04 / SELECTED PROJECTS"
          title="System blueprints & architectural proof."
          subtitle="Select any system to open its full engineering narrative—from problem statement and architecture to implementation."
        />

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projectsData.map((project) => (
            <Link
              key={project.slug}
              href={`/projects/${project.slug}`}
              className="iridescent-border group flex flex-col justify-between overflow-hidden rounded-sm bg-[#09090d] transition-transform duration-300 hover:-translate-y-1 focus:outline-none focus-visible:ring-1 focus-visible:ring-white/50"
            >
              <div>
                <ProjectVisualPreview project={project} />

                <div className="p-6">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#9297a3]">
                      {project.category}
                    </span>
                    {project.year ? (
                      <span className="font-mono-tech text-[10px] text-[#5a5f6b]">
                        {project.year}
                      </span>
                    ) : null}
                  </div>

                  <h3 className="font-display mt-3 text-xl font-bold tracking-tight text-white transition-colors group-hover:text-[#d4d9e2]">
                    {project.name}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-[#9297a3]">
                    {project.shortDescription}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-white/[0.06] px-6 py-4">
                <div className="flex flex-wrap gap-1.5">
                  {project.tags.slice(0, 3).map((tag) => (
                    <span
                      key={tag}
                      className="font-mono-tech text-[10px] text-[#5a5f6b]"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
                <span className="inline-flex items-center gap-1 text-xs uppercase tracking-[0.16em] text-white/80 transition-transform group-hover:translate-x-0.5 group-hover:text-white">
                  Open
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
