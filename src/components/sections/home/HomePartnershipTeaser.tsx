import { Compass, ShieldCheck } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { ActionLink } from "@/components/ui/ActionLink";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { APPROVED_MISSION, VERIFIED_CONTACT } from "@/lib/content";

export function HomePartnershipTeaser() {
  return (
    <section className="border-t border-hairline bg-cream-soft py-14 md:py-20 lg:py-24">
      <Container>
        <div className="rounded-[6px] border border-gold/30 bg-deep-brown p-6 text-cream shadow-sm sm:p-10 lg:p-12">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Section 5: Why Reefill exists (approved mission & purpose) */}
            <div className="lg:col-span-6">
              <SectionHeading
                eyebrow="Why Reefill exists · Our Purpose"
                heading={APPROVED_MISSION.headline}
                tone="light"
                description={APPROVED_MISSION.coreMission}
              />

              <p className="mt-4 max-w-[56ch] text-base leading-[1.68] text-cream/85">
                {APPROVED_MISSION.problemParagraphs[0]}{" "}
                {APPROVED_MISSION.problemParagraphs[1]}
              </p>

              <p className="mt-3 text-[14.5px] leading-[1.6] text-cream/75">
                Operated by {VERIFIED_CONTACT.companyName} across{" "}
                {VERIFIED_CONTACT.serviceRegion}.
              </p>

              <div className="mt-7 grid grid-cols-1 gap-3.5 min-[460px]:flex min-[460px]:flex-wrap min-[460px]:items-center min-[460px]:gap-4">
                <ActionLink href="/partners" variant="gold">
                  Partner With Reefill
                </ActionLink>
                <ActionLink href="/mission" variant="outline-light">
                  Explore Our Mission
                </ActionLink>
              </div>
            </div>

            {/* Approved Three Pillars */}
            <div className="border-t border-cream/15 pt-8 lg:col-span-6 lg:border-t-0 lg:pt-0">
              <p className="inline-flex items-center gap-2 text-[12.5px] font-semibold uppercase tracking-[0.06em] text-gold">
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                <span>The Three Pillars of Reefill</span>
              </p>
              <dl className="mt-5 space-y-6">
                {APPROVED_MISSION.pillars.map((pillar) => (
                  <div
                    key={pillar.title}
                    className="border-t border-cream/15 pt-5 first:border-t-0 first:pt-0 sm:rounded-[4px] sm:border sm:border-cream/15 sm:bg-deep-brown-ink/45 sm:p-5"
                  >
                    <dt className="flex items-baseline gap-2.5 font-editorial text-xl font-semibold text-cream">
                      <span className="font-sans text-[12.5px] font-semibold uppercase tracking-[0.06em] text-gold">
                        {pillar.number}
                      </span>
                      <span>{pillar.title}</span>
                    </dt>
                    <dd className="mt-2 text-base leading-[1.65] text-cream/85 sm:text-[15px]">
                      {pillar.description}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          {/* Short "Expand With Us" callout introducing the dedicated DLP page */}
          <div className="mt-9 flex flex-col justify-between gap-5 border-t border-cream/15 pt-7 sm:flex-row sm:items-center">
            <div className="flex items-start gap-3.5">
              <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-[4px] border border-gold/35 bg-deep-brown-ink text-gold">
                <Compass className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <p className="text-[12.5px] font-semibold uppercase tracking-[0.06em] text-gold">
                  District expansion &middot; DLP
                </p>
                <p className="mt-1 text-base leading-[1.6] text-cream/90 sm:text-[15.5px]">
                  Interested in introducing Reefill’s honest-price restaurant
                  ecosystem to your district? Explore the District Level Partner
                  opportunity.
                </p>
              </div>
            </div>
            <ActionLink
              href="/district-level-partner"
              variant="outline-light"
              className="w-full shrink-0 sm:w-auto"
            >
              Expand With Us
            </ActionLink>
          </div>
        </div>
      </Container>
    </section>
  );
}
