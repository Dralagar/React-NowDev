import Reveal from "../Reveal/Reveal";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center" | "split";
  className?: string;
}

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className = "",
}: SectionHeadingProps) {
  if (align === "split") {
    return (
      <Reveal
        className={`mb-14 flex flex-col gap-6 md:flex-row md:items-end md:justify-between md:gap-10 ${className}`}
      >
        <div className="max-w-[650px]">
          {eyebrow && <div className="eyebrow">{eyebrow}</div>}
          <h2 className="font-heading text-[clamp(38px,5vw,62px)] font-medium leading-[1.08] tracking-[-0.045em] text-ink">
            {title}
          </h2>
        </div>

        {description && (
          <p className="max-w-[360px] text-[17px] leading-[1.7] text-muted md:pb-1">
            {description}
          </p>
        )}
      </Reveal>
    );
  }

  const alignment =
    align === "center" ? "text-center mx-auto items-center" : "text-left items-start";

  return (
    <Reveal className={`mb-14 flex max-w-3xl flex-col ${alignment} ${className}`}>
      {eyebrow && <div className="eyebrow">{eyebrow}</div>}

      <h2 className="font-heading text-[clamp(36px,4.8vw,58px)] font-medium leading-[1.08] tracking-[-0.045em] text-ink">
        {title}
      </h2>

      {description && (
        <p className="mt-5 max-w-[600px] text-[17px] leading-[1.7] text-muted">
          {description}
        </p>
      )}
    </Reveal>
  );
}