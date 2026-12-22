"use client";

import { useSearchParams } from "next/navigation";
import { Globe, Mail, MapPin, Phone } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  ENQUIRY_CATEGORIES,
  VERIFIED_APP_LINKS,
  VERIFIED_CONTACT,
  VERIFIED_SOCIAL_LINKS,
} from "@/lib/content";

export function ContactDirectory() {
  const searchParams = useSearchParams();
  const activeType = searchParams.get("type");

  return (
    <section className="bg-white py-16 md:py-24">
      <Container>
        {/* Verified headquarters, phones, and digital channels */}
        <div className="grid grid-cols-1 gap-8 min-[600px]:grid-cols-2 min-[600px]:gap-6 lg:grid-cols-3 lg:gap-8">
          <article className="border-t-2 border-t-gold pt-6 min-[600px]:rounded-[4px] min-[600px]:border min-[600px]:border-deep-brown/12 min-[600px]:bg-cream min-[600px]:p-6 sm:p-8">
            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[4px] border border-deep-brown/15 bg-cream text-warm-brown min-[600px]:bg-white">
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
                  <span className="mt-2.5 block text-[15px] font-semibold text-deep-brown">
                    {VERIFIED_CONTACT.serviceRegion}
                  </span>
                </address>
              </div>
            </div>
          </article>

          <article className="border-t-2 border-t-gold pt-6 min-[600px]:rounded-[4px] min-[600px]:border min-[600px]:border-deep-brown/12 min-[600px]:bg-cream min-[600px]:p-6 sm:p-8">
            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[4px] border border-deep-brown/15 bg-cream text-warm-brown min-[600px]:bg-white">
                <Phone className="h-5 w-5" aria-hidden="true" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-[12.5px] font-semibold uppercase tracking-[0.06em] text-warm-brown">
                  Speak with our team
                </p>
                <h2 className="mt-1 font-editorial text-2xl font-semibold text-deep-brown">
                  Contact Numbers
                </h2>
                <ul className="mt-3.5 space-y-1">
                  {VERIFIED_CONTACT.contactNumbers.map((num) => (
                    <li key={num}>
                      <a
                        href={`tel:${num.replace(/\s+/g, "")}`}
                        className="inline-flex min-h-[44px] items-center gap-2 text-lg font-semibold tabular-nums text-deep-brown underline decoration-gold underline-offset-4 hover:text-warm-brown"
                      >
                        <span>{num}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </article>

          <article className="border-t-2 border-t-gold pt-6 min-[600px]:col-span-2 min-[600px]:rounded-[4px] min-[600px]:border min-[600px]:border-deep-brown/12 min-[600px]:bg-cream min-[600px]:p-6 sm:p-8 lg:col-span-1">
            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[4px] border border-deep-brown/15 bg-cream text-warm-brown min-[600px]:bg-white">
                <Globe className="h-5 w-5" aria-hidden="true" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-[12.5px] font-semibold uppercase tracking-[0.06em] text-warm-brown">
                  Digital &amp; Expansion Desk
                </p>
                <h2 className="mt-1 font-editorial text-2xl font-semibold text-deep-brown">
                  Email &amp; Platforms
                </h2>
                <ul className="mt-3.5 space-y-1">
                  <li>
                    <a
                      href={`mailto:${VERIFIED_CONTACT.generalEmail}`}
                      className="inline-flex min-h-[44px] items-center gap-2 text-base font-semibold text-deep-brown underline decoration-gold underline-offset-4 hover:text-warm-brown"
                    >
                      <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span className="break-all">
                        {VERIFIED_CONTACT.generalEmail}
                      </span>
                    </a>
                  </li>
                  <li>
                    <a
                      href={VERIFIED_CONTACT.websiteUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center gap-2 text-base font-semibold text-deep-brown underline decoration-gold underline-offset-4 hover:text-warm-brown"
                    >
                      <Globe className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{VERIFIED_CONTACT.websiteLabel}</span>
                    </a>
                  </li>
                </ul>
                <p className="mt-2.5 text-[15px] leading-[1.6] text-warm-brown">
                  Available on: {VERIFIED_APP_LINKS.platformsLabel}
                </p>
              </div>
            </div>
          </article>
        </div>

        {/* Structured enquiry categories */}
        <div className="mt-16 border-t border-hairline pt-14 md:mt-16 md:pt-14">
          <SectionHeading
            eyebrow="Enquiry channels"
            heading="How we can help."
            description="Select the enquiry track that matches your conversation and reach our team directly by email at info@reefill.in or by phone."
          />

          <div className="mt-10 grid grid-cols-1 gap-8 min-[600px]:grid-cols-2 min-[600px]:gap-6 lg:grid-cols-3">
            {ENQUIRY_CATEGORIES.map((category) => {
              const isHighlighted = activeType === category.id;

              return (
                <article
                  key={category.id}
                  className={`flex flex-col justify-between border-t pt-6 min-[600px]:rounded-[4px] min-[600px]:border min-[600px]:p-6 first:border-t-0 first:pt-0 min-[600px]:first:border-t min-[600px]:first:pt-6 ${
                    isHighlighted
                      ? "border-gold bg-cream p-5 min-[600px]:bg-cream"
                      : "border-hairline min-[600px]:border-deep-brown/12 min-[600px]:bg-cream-soft min-[600px]:hover:border-gold/70"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[12.5px] font-semibold uppercase tracking-[0.06em] text-warm-brown">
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

                  {category.verifiedEmail && (
                    <div className="mt-5 pt-2 min-[600px]:mt-6 min-[600px]:border-t min-[600px]:border-hairline min-[600px]:pt-4">
                      <a
                        href={`mailto:${category.verifiedEmail}`}
                        className="inline-flex min-h-[44px] items-center gap-2 text-base font-semibold text-deep-brown underline decoration-gold underline-offset-4 hover:text-warm-brown sm:text-[15px]"
                      >
                        <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                        <span>{category.verifiedEmail}</span>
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
          <div className="mt-12 rounded-[4px] border border-gold/30 bg-deep-brown p-6 text-cream sm:p-8 lg:flex lg:items-center lg:justify-between lg:gap-8">
            <div>
              <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-gold">
                Direct line · Expansion Desk &amp; Support
              </p>
              <h3 className="mt-1 font-editorial text-2xl font-semibold text-cream">
                Prefer to call our Visakhapatnam office directly?
              </h3>
            </div>
            <div className="mt-5 grid grid-cols-1 gap-3 min-[460px]:flex min-[460px]:flex-wrap lg:mt-0 lg:shrink-0">
              {VERIFIED_CONTACT.contactNumbers.map((num) => (
                <a
                  key={num}
                  href={`tel:${num.replace(/\s+/g, "")}`}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-[4px] border border-gold/50 bg-deep-brown-ink/60 px-4 py-2 text-[15px] font-semibold tabular-nums text-cream hover:border-gold hover:bg-gold hover:text-deep-brown-ink min-[460px]:justify-start"
                >
                  <Phone className="h-3.5 w-3.5" aria-hidden="true" />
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
