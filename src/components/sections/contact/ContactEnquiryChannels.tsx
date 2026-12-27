"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowRight, Phone } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ENQUIRY_CATEGORIES } from "@/lib/content";

function SearchTypeSync({
  onSelect,
}: {
  onSelect: (type: string | null) => void;
}) {
  const searchParams = useSearchParams();
  const typeParam = searchParams.get("type");

  useEffect(() => {
    onSelect(typeParam);
  }, [typeParam, onSelect]);

  return null;
}

export function ContactEnquiryChannels() {
  const [activeType, setActiveType] = useState<string | null>(null);

  return (
    <div
      id="enquiries"
      className="mt-10 scroll-mt-8 border-t border-hairline pt-9 md:mt-12 md:pt-10"
    >
      <Suspense fallback={null}>
        <SearchTypeSync onSelect={setActiveType} />
      </Suspense>

      <SectionHeading
        eyebrow="Enquiry guide"
        heading="How we can help."
        description="Review the topic desk that best fits your enquiry and use our office contact lines above or the relevant pathway."
      />

      <div className="mt-7 divide-y divide-hairline border-y border-hairline">
        {ENQUIRY_CATEGORIES.map((category) => {
          const isHighlighted = activeType === category.id;

          return (
            <article
              key={category.id}
              className={`grid grid-cols-1 gap-3 py-4 sm:py-5 lg:grid-cols-12 lg:items-center lg:gap-8 ${
                isHighlighted
                  ? "rounded-[4px] border-l-[3px] border-l-gold bg-cream px-4 sm:px-5"
                  : ""
              }`}
            >
              <div className="lg:col-span-4">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[12px] font-semibold uppercase tracking-[0.06em] text-warm-brown">
                    {category.audienceLabel}
                  </span>
                  {isHighlighted && (
                    <span className="rounded-[2px] bg-gold px-2 py-0.5 text-[12px] font-semibold text-deep-brown-ink">
                      Selected
                    </span>
                  )}
                </div>
                <h3 className="mt-1 font-editorial text-xl font-semibold text-deep-brown">
                  {category.title}
                </h3>
              </div>

              <p className="text-[15px] leading-[1.6] text-warm-brown lg:col-span-5">
                {category.description}
              </p>

              <div className="flex flex-wrap items-center justify-start gap-3 lg:col-span-3 lg:justify-end">
                {category.id === "restaurant" ? (
                  <Link
                    href="/restaurant-partner"
                    className="inline-flex min-h-[44px] items-center gap-1.5 text-[14.5px] font-semibold text-deep-brown underline decoration-gold underline-offset-4 hover:text-warm-brown"
                  >
                    <span>Onboarding Preview</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                ) : category.id === "delivery" ? (
                  <Link
                    href="/partners#delivery-partners"
                    className="inline-flex min-h-[44px] items-center gap-1.5 text-[14.5px] font-semibold text-deep-brown underline decoration-gold underline-offset-4 hover:text-warm-brown"
                  >
                    <span>Rider Information</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                ) : (
                  <a
                    href="#phone-lines"
                    className="inline-flex min-h-[44px] items-center gap-1.5 text-[14.5px] font-semibold text-deep-brown underline decoration-gold underline-offset-4 hover:text-warm-brown"
                  >
                    <Phone
                      className="h-3.5 w-3.5 text-gold"
                      aria-hidden="true"
                    />
                    <span>Call office desk &uarr;</span>
                  </a>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
