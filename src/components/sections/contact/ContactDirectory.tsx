"use client";

import { useSearchParams } from "next/navigation";
import { MapPin, Phone } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  ENQUIRY_CATEGORIES,
  VERIFIED_CONTACT,
  VERIFIED_SOCIAL_LINKS,
} from "@/lib/content";

export function ContactDirectory() {
  const searchParams = useSearchParams();
  const activeType = searchParams.get("type");

  return (
    <section className="bg-white py-16 md:py-24">
      <Container>
        {/* Verified headquarters and phone numbers */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
          <article className="flex h-full flex-col justify-between rounded-[6px] border border-deep-brown/12 border-t-[3px] border-t-gold bg-cream p-5 min-[375px]:p-6 sm:p-8">
            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[4px] border border-deep-brown/15 bg-white text-warm-brown">
                <MapPin className="h-5 w-5" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <p className="text-[12.5px] font-semibold uppercase tracking-[0.06em] text-warm-brown">
                  Headquarters
                </p>
                <h2 className="mt-1 font-editorial text-2xl font-semibold text-deep-brown">
                  Address
                </h2>
                <address className="mt-3.5 space-y-1 text-base not-italic leading-[1.68] text-warm-brown">
                  {VERIFIED_CONTACT.officeAddress.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </address>
              </div>
            </div>
            <div className="mt-6 border-t border-hairline pt-4">
              <p className="text-[12px] font-semibold uppercase tracking-[0.06em] text-warm-brown">
                Service Region
              </p>
              <p className="mt-1 text-[15px] font-semibold text-deep-brown">
                {VERIFIED_CONTACT.serviceRegion}
              </p>
            </div>
          </article>

          <article className="flex h-full flex-col justify-between rounded-[6px] border border-deep-brown/12 border-t-[3px] border-t-gold bg-cream p-5 min-[375px]:p-6 sm:p-8">
            <div>
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[4px] border border-deep-brown/15 bg-white text-warm-brown">
                  <Phone className="h-5 w-5" aria-hidden="true" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-[12.5px] font-semibold uppercase tracking-[0.06em] text-warm-brown">
                    Speak with our team
                  </p>
                  <h2 className="mt-1 font-editorial text-2xl font-semibold text-deep-brown">
                    Contact Numbers
                  </h2>
                </div>
              </div>
              <ul className="mt-4 divide-y divide-hairline sm:pl-15">
                {VERIFIED_CONTACT.contactNumbers.map((num, idx) => (
                  <li key={num}>
                    <a
                      href={`tel:${num.replace(/\s+/g, "")}`}
                      className="flex min-h-[48px] items-center justify-between gap-3 py-2 text-[16.5px] font-semibold tabular-nums text-deep-brown underline decoration-gold underline-offset-4 hover:text-warm-brown min-[375px]:text-lg"
                    >
                      <span className="whitespace-nowrap">{num}</span>
                      <span className="shrink-0 whitespace-nowrap text-[12px] font-medium uppercase tracking-[0.05em] text-warm-brown no-underline">
                        Line 0{idx + 1}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <p className="mt-5 border-t border-hairline pt-4 text-[14.5px] leading-[1.55] text-warm-brown">
              Direct lines for customer assistance, local kitchens, delivery
              partners, and District Level Partner enquiries.
            </p>
          </article>
        </div>

        {/* Structured enquiry categories */}
        <div
          id="enquiries"
          className="mt-14 scroll-mt-8 border-t border-hairline pt-12 md:mt-16 md:pt-14"
        >
          <SectionHeading
            eyebrow="Enquiry channels"
            heading="How we can help."
            description="Select the enquiry track that matches your conversation and reach our team directly by phone."
          />

          <div className="mt-9 grid grid-cols-1 gap-5 min-[600px]:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            {ENQUIRY_CATEGORIES.map((category) => {
              const isHighlighted = activeType === category.id;

              return (
                <article
                  key={category.id}
                  className={`flex flex-col justify-between rounded-[6px] border p-5 min-[375px]:p-6 ${
                    isHighlighted
                      ? "border-gold border-t-[3px] bg-cream shadow-xs"
                      : "border-deep-brown/12 bg-cream-soft hover:border-gold/70"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[12px] font-semibold uppercase tracking-[0.06em] text-warm-brown">
                        {category.audienceLabel}
                      </span>
                      {isHighlighted && (
                        <span className="rounded-[2px] bg-gold px-2.5 py-0.5 text-[12px] font-semibold text-deep-brown-ink">
                          Selected
                        </span>
                      )}
                    </div>
                    <h3 className="mt-2 font-editorial text-[22px] font-semibold leading-snug text-deep-brown">
                      {category.title}
                    </h3>
                    <p className="mt-2.5 text-base leading-[1.65] text-warm-brown sm:text-[15px]">
                      {category.description}
                    </p>
                  </div>

                  {category.verifiedPhone && (
                    <div className="mt-6 border-t border-hairline pt-4">
                      <a
                        href={`tel:${category.verifiedPhone.replace(/\s+/g, "")}`}
                        className="inline-flex min-h-[44px] items-center gap-2 text-base font-semibold tabular-nums text-deep-brown underline decoration-gold underline-offset-4 hover:text-warm-brown sm:text-[15px]"
                      >
                        <Phone
                          className="h-4 w-4 shrink-0 text-gold"
                          aria-hidden="true"
                        />
                        <span>{category.verifiedPhone}</span>
                      </a>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </div>

        {/* Calm closing reassurance band */}
        {VERIFIED_CONTACT.contactNumbers.length > 0 && (
          <div className="mt-12 rounded-[6px] border border-gold/30 bg-deep-brown p-6 text-cream sm:p-8 lg:flex lg:items-center lg:justify-between lg:gap-8 lg:p-10">
            <div>
              <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-gold">
                Direct line · Expansion Desk &amp; Support
              </p>
              <h3 className="mt-1.5 font-editorial text-2xl font-semibold text-cream sm:text-[28px]">
                Prefer to call our Visakhapatnam office directly?
              </h3>
            </div>
            <div className="mt-6 grid grid-cols-1 gap-3 min-[560px]:grid-cols-3 lg:mt-0 lg:flex lg:flex-wrap lg:shrink-0">
              {VERIFIED_CONTACT.contactNumbers.map((num) => (
                <a
                  key={num}
                  href={`tel:${num.replace(/\s+/g, "")}`}
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-[4px] border border-gold/50 bg-deep-brown-ink/60 px-4 py-2 text-[15px] font-semibold tabular-nums text-cream hover:border-gold hover:bg-gold hover:text-deep-brown-ink"
                >
                  <Phone className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{num}</span>
                </a>
              ))}
            </div>
          </div>
        )}

        {VERIFIED_SOCIAL_LINKS.length > 0 && (
          <div className="mt-12 border-t border-hairline pt-10">
            <h3 className="font-editorial text-xl font-semibold text-deep-brown">
              Official channels
            </h3>
            <ul className="mt-3 flex flex-wrap gap-4">
              {VERIFIED_SOCIAL_LINKS.map((social) => (
                <li key={social.platform}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center text-[15px] font-semibold text-deep-brown underline decoration-gold underline-offset-4 hover:text-warm-brown"
                  >
                    {social.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </Container>
    </section>
  );
}
