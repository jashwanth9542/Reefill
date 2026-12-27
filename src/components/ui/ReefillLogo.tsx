import Image from "next/image";
import Link from "next/link";

interface ReefillLogoProps {
  tone?: "dark" | "light";
  priority?: boolean;
  className?: string;
}

export function ReefillLogo({
  tone = "dark",
  priority = false,
  className = "",
}: ReefillLogoProps) {
  const emblemSrc =
    tone === "light"
      ? "/images/brand/reefill-emblem-cream.png"
      : "/images/brand/reefill-emblem-dark.png";
  const wordmarkSrc =
    tone === "light"
      ? "/images/brand/reefill-wordmark-cream.png"
      : "/images/brand/reefill-wordmark-dark.png";

  return (
    <Link
      href="/"
      aria-label="Reefill — Home"
      className={`inline-flex min-h-[44px] items-center gap-2.5 hover:opacity-85 ${className}`}
    >
      <Image
        src={emblemSrc}
        alt=""
        aria-hidden="true"
        width={34}
        height={35}
        priority={priority}
        loading={priority ? undefined : "lazy"}
        className="h-[34px] w-auto shrink-0 object-contain"
      />
      <Image
        src={wordmarkSrc}
        alt="Reefill"
        width={96}
        height={31}
        priority={priority}
        loading={priority ? undefined : "lazy"}
        className="h-[26px] w-auto shrink-0 object-contain sm:h-[28px]"
      />
    </Link>
  );
}
