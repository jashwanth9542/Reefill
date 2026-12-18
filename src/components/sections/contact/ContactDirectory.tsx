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

  const hasAnyVerifiedEmail = ENQUIRY_CATEGORIES.some((category) =>
    Boolean(category.verifiedEmail),
  );

  return (
    <section className="bg-white py-12 md:py-20">
      <Container>
        <SectionHeading
          eyebrow="Enquiry channels"
          heading="How to reach the right team."
          description="Select the enquiry area that best fits your question. Verified contact addresses are listed directly below each channel as soon as confirmed."
        />

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {ENQUIRY_CATEGORIES.map((category) => {
            const isHighlighted = activeType === category.id;

            return (
              <article
                key={category.id}
                className={`flex flex-col justify-between border p-6 transition-colors duration-150 ${
                  isHighlighted
                    ? "border-gold bg-cream"
                    : "border-hairline bg-cream-soft"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[12px] font-semibold uppercase tracking-[0.08em] text-warm-brown">
                      {category.audienceLabel}
                    </span>
                    {isHighlighted && (
                      <span className="rounded-[2px] bg-gold px-2 py-0.5 text-[12px] font-semibold text-deep-brown-ink">
                        Selected
                      </span>
                    )}
                  </div>
                  <h2 className="mt-2 font-editorial text-[22px] font-semibold leading-snug text-deep-brown">
                    {category.title}
                  </h2>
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

        {(VERIFIED_CONTACT.phoneNumber ||
          VERIFIED_CONTACT.officeAddressOrRegion ||
          VERIFIED_SOCIAL_LINKS.length > 0 ||
          !hasAnyVerifiedEmail) && (
          <div className="mt-12 grid grid-cols-1 gap-8 border-t border-hairline pt-10 md:grid-cols-2">
            {(VERIFIED_CONTACT.phoneNumber ||
              VERIFIED_CONTACT.officeAddressOrRegion) && (
              <div className="space-y-4">
                <h3 className="font-editorial text-xl font-semibold text-deep-brown">
                  Verified business details
                </h3>
                {VERIFIED_CONTACT.phoneNumber && (
                  <p className="flex items-center gap-2.5 text-base text-warm-brown">
                    <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{VERIFIED_CONTACT.phoneNumber}</span>
                  </p>
                )}
                {VERIFIED_CONTACT.supportHours && (
                  <p className="text-[15px] text-warm-brown">
                    Hours: {VERIFIED_CONTACT.supportHours}
                  </p>
                )}
                {VERIFIED_CONTACT.officeAddressOrRegion && (
                  <p className="flex items-start gap-2.5 text-base text-warm-brown">
                    <MapPin
                      className="mt-1 h-4 w-4 shrink-0"
                      aria-hidden="true"
                    />
                    <span>{VERIFIED_CONTACT.officeAddressOrRegion}</span>
                  </p>
                )}
              </div>
            )}

            {VERIFIED_SOCIAL_LINKS.length > 0 && (
              <div>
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

            {!hasAnyVerifiedEmail && !VERIFIED_CONTACT.enquiryFormEndpoint && (
              <div className="md:col-span-2">
                <div className="border-l-2 border-gold bg-cream-soft p-6">
                  <h3 className="font-editorial text-xl font-semibold text-deep-brown">
                    Direct contact details
                  </h3>
                  <p className="mt-2 max-w-[65ch] text-[15px] leading-[1.6] text-warm-brown">
                    Verified Reefill email addresses, business hours, and
                    approved enquiry routes are added here once confirmed with
                    our operations team.
                  </p>
                </div>
              </div>
            )}
          </div>
        )}
      </Container>
    </section>
  );
}
