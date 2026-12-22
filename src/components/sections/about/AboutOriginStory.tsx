import { Gift, Globe, Mail, MapPin, Phone, Smartphone } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  APPROVED_DIFFERENTIATORS,
  APPROVED_REWARDS,
  PENDING_CLIENT_COPY,
  VERIFIED_APP_LINKS,
  VERIFIED_CONTACT,
} from "@/lib/content";

export function AboutOriginStory() {
  const approved = PENDING_CLIENT_COPY.originStory.approvedContent;
  const primaryPhone = VERIFIED_CONTACT.contactNumbers[0] ?? "+91 9515080666";

  return (
    <section className="bg-white py-16 md:py-20">
      <Container>
        {/* Who We Are */}
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="Who We Are"
              heading="Born in Visakhapatnam."
            />
          </div>

          <div className="lg:col-span-7">
            <div className="max-w-[62ch] space-y-5 border-t-2 border-gold pt-5 text-base leading-[1.72] text-warm-brown lg:border-l-2 lg:border-t-0 lg:pl-6 lg:pt-0 lg:text-[17px]">
              {approved?.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </div>
        </div>

        {/* How We're Different */}
        <div className="mt-16 border-t border-hairline pt-14 md:mt-16 md:pt-14">
          <SectionHeading
            eyebrow="How We’re Different"
            heading="Honest pricing for diners. Fair technology for kitchens."
          />

          <div className="mt-8 grid grid-cols-1 divide-y divide-hairline border-y border-hairline min-[600px]:mt-9 min-[600px]:grid-cols-2 min-[600px]:gap-6 min-[600px]:divide-y-0 min-[600px]:border-y-0 lg:gap-8">
            {APPROVED_DIFFERENTIATORS.map((item, idx) => (
              <article
                key={item.title}
                className="py-6 min-[600px]:rounded-[4px] min-[600px]:border min-[600px]:border-deep-brown/12 min-[600px]:border-t-2 min-[600px]:border-t-gold min-[600px]:bg-cream-soft min-[600px]:p-6 sm:p-7"
              >
                <span className="text-[12.5px] font-semibold uppercase tracking-[0.06em] text-warm-brown">
                  0{idx + 1}
                </span>
                <h3 className="mt-2 font-editorial text-xl font-semibold text-deep-brown sm:text-2xl">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-base leading-[1.68] text-warm-brown sm:text-[15.5px]">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>

        {/* Rewards That Come Back to You */}
        <div className="mt-16 border-t border-hairline pt-14 md:mt-16 md:pt-14">
          <div className="flex items-center gap-2.5 text-warm-brown">
            <Gift className="h-4 w-4 text-gold" aria-hidden="true" />
            <span className="text-[13px] font-semibold uppercase tracking-[0.06em]">
              Rewards That Come Back to You
            </span>
          </div>
          <h2 className="mt-2.5 font-editorial text-[26px] font-semibold leading-[1.2] text-deep-brown min-[375px]:text-[28px] sm:text-[32px]">
            Everyday rewards that actually add up.
          </h2>

          <div className="mt-8 grid grid-cols-1 divide-y divide-hairline border-y border-hairline min-[600px]:mt-9 min-[600px]:grid-cols-2 min-[600px]:gap-6 min-[600px]:divide-y-0 min-[600px]:border-y-0 md:grid-cols-3">
            {APPROVED_REWARDS.map((reward) => (
              <article
                key={reward.title}
                className="py-6 min-[600px]:rounded-[4px] min-[600px]:border min-[600px]:border-deep-brown/12 min-[600px]:border-t-2 min-[600px]:border-t-gold min-[600px]:bg-cream min-[600px]:p-6 min-[600px]:last:col-span-2 md:last:col-span-1"
              >
                <h3 className="font-editorial text-xl font-semibold text-deep-brown">
                  {reward.title}
                </h3>
                <p className="mt-2 text-base leading-[1.65] text-warm-brown sm:text-[15px]">
                  {reward.description}
                </p>
              </article>
            ))}
          </div>
        </div>

        {/* Contact & Headquarters concise editorial summary */}
        <div className="mt-16 border-t border-hairline pt-12 min-[600px]:rounded-[6px] min-[600px]:border min-[600px]:border-deep-brown/15 min-[600px]:bg-cream-soft min-[600px]:p-8">
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-[12.5px] font-semibold uppercase tracking-[0.06em] text-warm-brown">
                Contact &amp; Headquarters
              </p>
              <h3 className="mt-2 font-editorial text-2xl font-semibold text-deep-brown">
                Reefill ({VERIFIED_CONTACT.companyName})
              </h3>
              <p className="mt-2.5 flex items-start gap-2.5 text-base leading-[1.6] text-warm-brown sm:text-[15px]">
                <MapPin
                  className="mt-1 h-4 w-4 shrink-0 text-gold"
                  aria-hidden="true"
                />
                <span>{VERIFIED_CONTACT.serviceRegion}</span>
              </p>
            </div>

            <div className="grid grid-cols-1 divide-y divide-hairline min-[600px]:grid-cols-2 min-[600px]:gap-4 min-[600px]:divide-y-0 lg:col-span-7">
              <a
                href={VERIFIED_CONTACT.websiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[48px] items-center gap-3 py-2 text-base font-semibold text-deep-brown underline decoration-gold/60 underline-offset-4 hover:text-warm-brown min-[600px]:rounded-[4px] min-[600px]:border min-[600px]:border-deep-brown/12 min-[600px]:bg-white min-[600px]:px-4 min-[600px]:py-3 min-[600px]:text-[15px] min-[600px]:no-underline hover:border-gold"
              >
                <Globe
                  className="h-4 w-4 shrink-0 text-gold"
                  aria-hidden="true"
                />
                <span>{VERIFIED_CONTACT.websiteLabel}</span>
              </a>
              <a
                href={`mailto:${VERIFIED_CONTACT.generalEmail}`}
                className="flex min-h-[48px] items-center gap-3 py-2 text-base font-semibold text-deep-brown underline decoration-gold/60 underline-offset-4 hover:text-warm-brown min-[600px]:rounded-[4px] min-[600px]:border min-[600px]:border-deep-brown/12 min-[600px]:bg-white min-[600px]:px-4 min-[600px]:py-3 min-[600px]:text-[15px] min-[600px]:no-underline hover:border-gold"
              >
                <Mail
                  className="h-4 w-4 shrink-0 text-gold"
                  aria-hidden="true"
                />
                <span className="break-all">
                  {VERIFIED_CONTACT.generalEmail}
                </span>
              </a>
              <a
                href={`tel:${primaryPhone.replace(/\s+/g, "")}`}
                className="flex min-h-[48px] items-center gap-3 py-2 text-base font-semibold tabular-nums text-deep-brown underline decoration-gold/60 underline-offset-4 hover:text-warm-brown min-[600px]:rounded-[4px] min-[600px]:border min-[600px]:border-deep-brown/12 min-[600px]:bg-white min-[600px]:px-4 min-[600px]:py-3 min-[600px]:text-[15px] min-[600px]:no-underline hover:border-gold"
              >
                <Phone
                  className="h-4 w-4 shrink-0 text-gold"
                  aria-hidden="true"
                />
                <span>{primaryPhone}</span>
              </a>
              <div className="flex min-h-[48px] items-center gap-3 py-2 text-base font-medium text-warm-brown min-[600px]:rounded-[4px] min-[600px]:border min-[600px]:border-deep-brown/12 min-[600px]:bg-white min-[600px]:px-4 min-[600px]:py-3 min-[600px]:text-[14.5px]">
                <Smartphone
                  className="h-4 w-4 shrink-0 text-gold"
                  aria-hidden="true"
                />
                <span>Available on: {VERIFIED_APP_LINKS.platformsLabel}</span>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
