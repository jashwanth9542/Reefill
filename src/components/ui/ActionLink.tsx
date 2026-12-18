import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";

type ActionVariant = "gold" | "brown" | "outline" | "outline-light" | "link";

interface ActionLinkProps {
  href: string;
  children: ReactNode;
  variant?: ActionVariant;
  showArrow?: boolean;
  className?: string;
  external?: boolean;
}

const VARIANT_CLASSES: Record<ActionVariant, string> = {
  gold: "bg-gold text-deep-brown-ink border border-gold hover:bg-gold-hover hover:border-gold-hover font-semibold px-6 py-3 rounded-[4px] shadow-sm",
  brown:
    "bg-deep-brown text-cream border border-deep-brown hover:bg-warm-brown hover:border-warm-brown font-semibold px-6 py-3 rounded-[4px] shadow-sm",
  outline:
    "bg-transparent text-deep-brown border border-deep-brown/30 hover:border-deep-brown hover:bg-deep-brown/5 font-semibold px-6 py-3 rounded-[4px]",
  "outline-light":
    "bg-transparent text-cream border border-cream/45 hover:border-cream hover:bg-cream/10 font-semibold px-6 py-3 rounded-[4px]",
  link: "text-deep-brown hover:text-warm-brown underline underline-offset-4 decoration-deep-brown/40 hover:decoration-warm-brown font-semibold px-1 py-2",
};

export function ActionLink({
  href,
  children,
  variant = "gold",
  showArrow = true,
  className = "",
  external = false,
}: ActionLinkProps) {
  const baseClasses =
    "group inline-flex min-h-[44px] items-center justify-center gap-2 text-[15px] leading-snug transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-gold focus-visible:outline-offset-3";

  const combined = `${baseClasses} ${VARIANT_CLASSES[variant]} ${className}`;

  const content = (
    <>
      <span>{children}</span>
      {showArrow && (
        <ArrowRight
          className="h-4 w-4 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5 motion-reduce:transform-none"
          aria-hidden="true"
        />
      )}
    </>
  );

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={combined}
      >
        {content}
      </a>
    );
  }

  return (
    <Link href={href} className={combined}>
      {content}
    </Link>
  );
}
