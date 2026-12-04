import { siteConfig } from "@/config/site";
import { SectionHeader } from "@/components/layout/SectionHeader";

export function TechnologySection() {
  return (
    <section
      id="technology"
      aria-labelledby="technology-heading"
      className="border-t border-white/[0.08] bg-[#030305] px-6 py-28 md:px-12 md:py-36"
    >
      <div className="mx-auto max-w-[1360px]">
        <SectionHeader
          eyebrow="06 / TECHNOLOGY & ENGINEERING"
          title="Chosen for what it enables, not for trends."
          subtitle="We select architectures and tools based on latency budgets, type safety, observability, and long-term maintainability."
        />

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {siteConfig.technologies.map((tech) => (
            <div
              key={tech.id}
              className="rounded-sm border border-white/[0.08] bg-[#09090d] p-7 md:p-8"
            >
              <div className="flex items-baseline justify-between border-b border-white/[0.08] pb-5">
                <div>
                  <span className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[#5a5f6b]">
                    {tech.index} // DOMAIN
                  </span>
                  <h3 className="font-display mt-2 text-2xl font-bold text-white">
                    {tech.domain}
                  </h3>
                </div>
              </div>

              <p className="mt-5 text-sm leading-relaxed text-[#9297a3]">
                {tech.enables}
              </p>

              <dl className="mt-6 space-y-3 border-t border-white/[0.06] pt-5">
                {tech.stack.map((item) => (
                  <div
                    key={item.name}
                    className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline"
                  >
                    <dt className="font-mono-tech text-xs text-white">
                      {item.name}
                    </dt>
                    <dd className="text-xs text-[#5a5f6b] sm:text-right">
                      {item.role}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
