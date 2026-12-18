import type { ReactNode } from "react";
import { ActionLink } from "@/components/ui/ActionLink";

interface ServiceFeatureProps {
  icon: ReactNode;
  title: string;
  description: string;
  href: string;
  ctaLabel: string;
}

export function ServiceFeature({
  icon,
  title,
  description,
  href,
  ctaLabel,
}: ServiceFeatureProps) {
  return (
    <article className="flex h-full flex-col justify-between border-t-2 border-gold pt-6">
      <div>
        <div className="inline-flex h-10 w-10 items-center justify-center text-warm-brown">
          {icon}
        </div>
        <h3 className="mt-4 font-editorial text-[22px] font-semibold leading-[1.25] text-deep-brown sm:text-[25px]">
          {title}
        </h3>
        <p className="mt-3 max-w-[50ch] text-base leading-[1.6] text-warm-brown">
          {description}
        </p>
      </div>
      <div className="mt-6">
        <ActionLink href={href} variant="link">
          {ctaLabel}
        </ActionLink>
      </div>
    </article>
  );
}
