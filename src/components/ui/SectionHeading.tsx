import { Reveal } from "@/components/ui/Reveal";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
}: SectionHeadingProps) {
  const alignClasses = align === "center" ? "text-center items-center" : "text-left items-start";

  return (
    <Reveal className={`flex flex-col gap-3 ${alignClasses}`}>
      {eyebrow ? (
        <span className="text-xs font-bold uppercase tracking-[0.2em] text-coral">
          {eyebrow}
        </span>
      ) : null}
      <h2 className="font-display max-w-2xl text-3xl font-bold text-ink sm:text-4xl">
        {title}
      </h2>
      {subtitle ? (
        <p className="max-w-xl text-base text-ink-soft">{subtitle}</p>
      ) : null}
    </Reveal>
  );
}
