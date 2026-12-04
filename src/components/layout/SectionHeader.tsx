import { SmokyText } from "@/components/ui/SmokyText";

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
        <p className="font-mono-tech text-xs text-[#9297a3]">
          {eyebrow}
        </p>
        <h2 className="mt-3">
          <SmokyText
            text={title}
            appearTrigger="scroll"
            animationMode="multiLine"
            intensity={6}
            appearTransition={{ type: "tween", ease: "easeOut", duration: 1.3, delay: 0 }}
            className="font-display block text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl"
          />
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
