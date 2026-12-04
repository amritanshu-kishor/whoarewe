interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: "left" | "split";
}

export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = "split",
}: SectionHeaderProps) {
  return (
    <div
      className={
        align === "split"
          ? "grid gap-6 border-b border-white/[0.08] pb-10 lg:grid-cols-[1.2fr_1fr] lg:items-end"
          : "border-b border-white/[0.08] pb-10"
      }
    >
      <div>
        <p className="font-mono-tech text-[11px] uppercase tracking-[0.24em] text-[#9297a3]">
          {eyebrow}
        </p>
        <h2 className="font-display mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
          {title}
        </h2>
      </div>
      {subtitle ? (
        <p className="max-w-xl text-sm leading-relaxed text-[#9297a3] md:text-base lg:justify-self-end">
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}
