import type { ReactNode } from "react";

interface SectionHeadingProps {
  eyebrow?: string;
  heading: ReactNode;
  as?: "h1" | "h2" | "h3";
  description?: string;
  tone?: "dark" | "light";
  align?: "left" | "center";
  className?: string;
}

export function SectionHeading({
  eyebrow,
  heading,
  as: Tag = "h2",
  description,
  tone = "dark",
  align = "left",
  className = "",
}: SectionHeadingProps) {
  const isLight = tone === "light";
  const headingSizeClass =
    Tag === "h1"
      ? "text-[32px] leading-[1.15] min-[600px]:text-[38px] md:text-[42px] lg:text-[48px] xl:text-[56px] xl:leading-[1.08]"
      : Tag === "h2"
        ? "text-[26px] leading-[1.18] min-[600px]:text-[30px] md:text-[34px] lg:text-[38px] xl:text-[40px] xl:leading-[1.14]"
        : "text-[20px] leading-[1.25] md:text-[22px] xl:text-[24px]";

  const alignClass = align === "center" ? "text-center mx-auto" : "text-left";

  return (
    <div className={`max-w-[65ch] ${alignClass} ${className}`}>
      {eyebrow && (
        <p
          className={`mb-3 text-[13px] font-semibold uppercase tracking-[0.08em] ${
            isLight ? "text-gold" : "text-warm-brown"
          }`}
        >
          {eyebrow}
        </p>
      )}
      <Tag
        className={`font-editorial font-semibold tracking-[-0.01em] ${headingSizeClass} ${
          isLight ? "text-cream" : "text-deep-brown"
        }`}
      >
        {heading}
      </Tag>
      {description && (
        <p
          className={`mt-4 text-base leading-[1.6] sm:text-[17px] ${
            isLight ? "text-cream/90" : "text-warm-brown"
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
