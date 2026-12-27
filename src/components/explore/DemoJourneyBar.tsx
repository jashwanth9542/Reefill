import Link from "next/link";
import { ChevronRight } from "lucide-react";

type DemoStepId = "explore" | "restaurant" | "cart" | "checkout";

interface DemoJourneyBarProps {
  activeStep: DemoStepId;
  cartCount?: number;
}

const STEPS: { id: DemoStepId; num: string; label: string; href: string }[] = [
  { num: "01", label: "Explore Kitchens", href: "/explore", id: "explore" },
  {
    num: "02",
    label: "Sample Menu",
    href: "/explore/restaurants/waltair-spice-kitchen",
    id: "restaurant",
  },
  { num: "03", label: "Demo Cart", href: "/explore/cart", id: "cart" },
  {
    num: "04",
    label: "Checkout Demo",
    href: "/explore/checkout",
    id: "checkout",
  },
];

export function DemoJourneyBar({
  activeStep,
  cartCount = 0,
}: DemoJourneyBarProps) {
  return (
    <nav aria-label="Customer ordering demonstration steps" className="mt-6">
      <ol className="flex flex-wrap items-center gap-2 rounded-[4px] border border-deep-brown/15 bg-white px-3.5 py-2.5 sm:px-5">
        {STEPS.map((step, index) => {
          const isCurrent = step.id === activeStep;
          const displayLabel =
            step.id === "cart" && cartCount > 0
              ? `${step.label} (${cartCount})`
              : step.label;

          return (
            <li key={step.id} className="flex items-center gap-2">
              {isCurrent ? (
                <span
                  aria-current="step"
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-[3px] bg-deep-brown px-3 py-1 text-[13px] font-semibold text-cream"
                >
                  <span className="text-gold-on-dark">{step.num}</span>
                  <span>{displayLabel}</span>
                </span>
              ) : (
                <Link
                  href={step.href}
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-[3px] px-2 text-[13px] font-semibold text-warm-brown underline-offset-4 hover:text-deep-brown hover:underline"
                >
                  <span>{step.num}</span>
                  <span>{displayLabel}</span>
                </Link>
              )}
              {index < STEPS.length - 1 && (
                <ChevronRight
                  className="h-3.5 w-3.5 shrink-0 text-warm-brown/60"
                  aria-hidden="true"
                />
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
