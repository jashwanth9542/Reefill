import Link from "next/link";

interface ReefillLogoProps {
  tone?: "dark" | "light";
  className?: string;
}

/**
 * Temporary editorial wordmark for the Local Stories design prototype.
 * Replace with client-supplied vector SVG logo once verified.
 */
export function ReefillLogo({
  tone = "dark",
  className = "",
}: ReefillLogoProps) {
  const colorClass = tone === "light" ? "text-cream" : "text-deep-brown";

  return (
    <Link
      href="/"
      aria-label="Reefill — Home"
      className={`inline-flex min-h-[44px] items-center gap-2.5 font-editorial text-2xl font-semibold italic tracking-tight transition-opacity duration-150 hover:opacity-80 ${colorClass} ${className}`}
    >
      <span>Reefill</span>
    </Link>
  );
}
