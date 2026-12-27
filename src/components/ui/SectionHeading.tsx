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
      ? "text-[32px] leading-[1.13] min-[375px]:text-[36px] min-[600px]:text-[40px] md:text-[44px] lg:text-[52px] xl:text-[56px] xl:leading-[1.08]"
      : Tag === "h2"
        ? "text-[26px] leading-[1.2] min-[375px]:text-[28px] min-[600px]:text-[32px] md:text-[34px] lg:text-[38px] xl:text-[42px] xl:leading-[1.14]"
        : "text-[20px] leading-[1.28] min-[375px]:text-[22px] xl:text-[24px]";

  const alignClass = align === "center" ? "text-center mx-auto" : "text-left";

  return (
    <div className={`max-w-[65ch] ${alignClass} ${className}`}>
      {eyebrow && (
        <p
          className={`mb-2 text-[12px] font-semibold uppercase leading-[1.45] tracking-[0.055em] sm:mb-2.5 sm:text-[12.5px] sm:tracking-[0.06em] ${
            isLight ? "text-gold-on-dark" : "text-warm-brown"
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
          className={`mt-4 text-base leading-[1.68] sm:text-[17px] ${
            isLight ? "text-cream/90" : "text-warm-brown"
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
