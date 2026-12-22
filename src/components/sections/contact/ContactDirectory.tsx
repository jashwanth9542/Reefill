"use client";

import { useSearchParams } from "next/navigation";
import { Mail, MapPin, Phone } from "lucide-react";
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
    <section className="bg-white py-14 md:py-24">
      <Container>
        {/* Direct verified office & phone numbers */}
        <div className="grid grid-cols-1 gap-6 min-[600px]:grid-cols-2 lg:gap-8">
          {VERIFIED_CONTACT.officeAddress && (
            <article className="rounded-[4px] border border-deep-brown/12 border-t-2 border-t-gold bg-cream p-6 sm:p-8">
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[4px] border border-deep-brown/15 bg-white text-warm-brown">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-warm-brown">
                    Office location
                  </p>
                  <h2 className="mt-1 font-editorial text-2xl font-semibold text-deep-brown">
                    Address
                  </h2>
                  <address className="mt-4 space-y-1 text-base not-italic leading-[1.65] text-warm-brown sm:text-[17px]">
                    {VERIFIED_CONTACT.officeAddress.map((line) => (
                      <span key={line} className="block">
                        {line}
                      </span>
                    ))}
                  </address>
                </div>
              </div>
            </article>
          )}

          {VERIFIED_CONTACT.contactNumbers.length > 0 && (
            <article className="rounded-[4px] border border-deep-brown/12 border-t-2 border-t-gold bg-cream p-6 sm:p-8">
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[4px] border border-deep-brown/15 bg-white text-warm-brown">
                  <Phone className="h-5 w-5" aria-hidden="true" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-warm-brown">
                    Speak with our team
                  </p>
                  <h2 className="mt-1 font-editorial text-2xl font-semibold text-deep-brown">
                    Contact Numbers
                  </h2>
                  <ul className="mt-4 space-y-2">
                    {VERIFIED_CONTACT.contactNumbers.map((num) => (
                      <li key={num}>
                        <a
                          href={`tel:${num}`}
                          className="inline-flex min-h-[44px] items-center gap-2 text-lg font-semibold tabular-nums text-deep-brown underline decoration-gold underline-offset-4 transition-colors duration-150 hover:text-warm-brown"
                        >
                          <span>{num}</span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          )}
        </div>

        {/* Structured enquiry categories */}
        <div className="mt-14 border-t border-hairline pt-12 md:mt-16 md:pt-14">
          <SectionHeading
            eyebrow="Enquiry channels"
            heading="How we can help."
            description="Select the enquiry area that matches your conversation and reach our team using the verified contact numbers above."
          />

          <div className="mt-10 grid grid-cols-1 gap-6 min-[600px]:grid-cols-2 lg:grid-cols-6">
            {ENQUIRY_CATEGORIES.map((category, idx) => {
              const isHighlighted = activeType === category.id;
              const colSpanClass =
                idx < 3
                  ? "lg:col-span-2"
                  : idx === 4
                    ? "min-[600px]:col-span-2 lg:col-span-3"
                    : "lg:col-span-3";

              return (
                <article
                  key={category.id}
                  className={`flex flex-col justify-between rounded-[4px] border p-6 transition-colors duration-150 ${colSpanClass} ${
                    isHighlighted
                      ? "border-gold bg-cream"
                      : "border-deep-brown/12 bg-cream-soft hover:border-gold/70"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[12px] font-semibold uppercase tracking-[0.08em] text-warm-brown">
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
                    <p className="mt-2.5 text-[15px] leading-[1.6] text-warm-brown">
                      {category.description}
                    </p>
                  </div>

                  {category.verifiedEmail && (
                    <div className="mt-6 border-t border-hairline pt-4">
                      <a
                        href={`mailto:${category.verifiedEmail}`}
                        className="inline-flex min-h-[44px] items-center gap-2 text-[15px] font-semibold text-deep-brown underline decoration-gold underline-offset-4 hover:text-warm-brown"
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
          <div className="mt-12 rounded-[4px] border border-gold/30 bg-deep-brown p-6 text-cream sm:flex sm:items-center sm:justify-between sm:gap-8 sm:p-8">
            <div>
              <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-gold">
                Direct line
              </p>
              <h3 className="mt-1 font-editorial text-2xl font-semibold text-cream">
                Prefer to call our Visakhapatnam office directly?
              </h3>
            </div>
            <div className="mt-4 flex flex-wrap gap-3 sm:mt-0 sm:shrink-0">
              {VERIFIED_CONTACT.contactNumbers.map((num) => (
                <a
                  key={num}
                  href={`tel:${num}`}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-[4px] border border-gold/50 bg-deep-brown-ink/60 px-4 py-2 text-[15px] font-semibold tabular-nums text-cream transition-colors duration-150 hover:border-gold hover:bg-gold hover:text-deep-brown-ink"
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
