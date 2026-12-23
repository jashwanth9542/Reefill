import { ShieldCheck, Sparkles, Store, Users } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { ActionLink } from "@/components/ui/ActionLink";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { APPROVED_MISSION, VERIFIED_CONTACT } from "@/lib/content";

const PILLAR_ICONS = [Store, ShieldCheck, Users] as const;

export function MissionView() {
  return (
    <>
      {/* Split Architectural Hero */}
      <section className="bg-cream py-12 md:py-16 lg:py-20">
        <Container>
          <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">
              <SectionHeading
                as="h1"
                eyebrow={`Our Mission · ${VERIFIED_CONTACT.companyName}`}
                heading={APPROVED_MISSION.headline}
              />
            </div>
            <div className="lg:col-span-5">
              <p className="border-l-2 border-gold pl-4 text-base leading-[1.68] text-warm-brown sm:text-[17px]">
                {APPROVED_MISSION.subheadline}
              </p>
              <div className="mt-6 grid grid-cols-1 gap-3 min-[460px]:flex min-[460px]:flex-wrap min-[460px]:items-center min-[460px]:gap-3.5">
                <ActionLink
                  href="/partners"
                  variant="gold"
                  className="w-full min-[460px]:w-auto"
                >
                  Partner With Us
                </ActionLink>
                <ActionLink
                  href="/about"
                  variant="outline"
                  className="w-full min-[460px]:w-auto"
                >
                  Read About Us
                </ActionLink>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* The Problem & Core Mission — Contrast Light vs Deep Espresso Diptych */}
      <section className="bg-white py-14 md:py-20">
        <Container>
          <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="flex flex-col justify-between rounded-[6px] border border-deep-brown/12 border-t-[3px] border-t-deep-brown bg-cream-soft p-6 sm:p-8 lg:col-span-5">
              <div>
                <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-warm-brown">
                  The Problem We’re Solving
                </p>
                <h2 className="mt-2 font-editorial text-2xl font-semibold text-deep-brown sm:text-[28px]">
                  Why Visakhapatnam needed a fairer food ecosystem.
                </h2>
                <div className="mt-4 space-y-4 text-[15.5px] leading-[1.68] text-warm-brown">
                  {APPROVED_MISSION.problemParagraphs.map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-[6px] border border-gold/30 border-t-[3px] border-t-gold bg-deep-brown p-6 text-cream sm:p-10 lg:col-span-7">
              <div>
                <p className="inline-flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.08em] text-gold">
                  <Sparkles className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Our Core Mission</span>
                </p>
                <p className="mt-4 font-editorial text-2xl font-semibold leading-[1.32] text-cream sm:text-[32px]">
                  {APPROVED_MISSION.coreMission}
                </p>
              </div>
              <p className="mt-6 border-t border-cream/15 pt-4 text-[15px] leading-[1.6] text-cream/80">
                Operated by {VERIFIED_CONTACT.companyName} across{" "}
                {VERIFIED_CONTACT.serviceRegion}.
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* Three Pillars — Open Hairline Editorial Columns */}
      <section className="border-t border-hairline bg-cream-soft py-14 md:py-20">
        <Container>
          <SectionHeading
            eyebrow="Three Pillars"
            heading="The Three Pillars of Reefill"
            description="Every customer order and kitchen partnership follows three clear commitments."
          />

          <div className="mt-10 grid grid-cols-1 divide-y divide-hairline border-y border-hairline md:grid-cols-3 md:divide-x md:divide-y-0">
            {APPROVED_MISSION.pillars.map((pillar, idx) => {
              const Icon = PILLAR_ICONS[idx] ?? Store;
              return (
                <article
                  key={pillar.title}
                  className={`flex flex-col justify-between py-7 md:py-9 ${
                    idx === 0 ? "md:pr-8" : idx === 1 ? "md:px-8" : "md:pl-8"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="border-b-2 border-gold pb-0.5 text-[12.5px] font-semibold uppercase tracking-[0.08em] text-warm-brown">
                        {pillar.number}
                      </span>
                      <div className="flex h-9 w-9 items-center justify-center rounded-[4px] border border-deep-brown/12 bg-white text-warm-brown">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </div>
                    </div>
                    <h3 className="mt-4 font-editorial text-2xl font-semibold text-deep-brown">
                      {pillar.title}
                    </h3>
                    <p className="mt-3 text-base leading-[1.68] text-warm-brown sm:text-[15.5px]">
                      {pillar.description}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Expand With Us + Partnership Enquiry CTA */}
      <section className="border-t border-hairline bg-white py-14 md:py-20">
        <Container>
          <div className="rounded-[6px] border border-gold/35 bg-deep-brown p-6 text-cream sm:p-10 lg:flex lg:items-center lg:justify-between lg:gap-10">
            <div className="max-w-[60ch]">
              <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-gold">
                Expand With Us · District Level Partner
              </p>
              <h2 className="mt-2 font-editorial text-[26px] font-semibold leading-tight text-cream sm:text-[32px]">
                Bring honest food ordering to your district.
              </h2>
              <p className="mt-3 text-[15.5px] leading-[1.6] text-cream/85">
                Explore how Reefill partners with local entrepreneurs to expand
                our merchant-first model, or speak with our team about kitchen
                and delivery partnerships.
              </p>
            </div>
            <div className="mt-6 grid grid-cols-1 gap-3 min-[460px]:flex min-[460px]:flex-wrap min-[460px]:gap-3.5 lg:mt-0 lg:shrink-0">
              <ActionLink
                href="/district-level-partner"
                variant="gold"
                className="w-full min-[460px]:w-auto"
              >
                Expand With Us
              </ActionLink>
              <ActionLink
                href="/partners"
                variant="outline-light"
                className="w-full min-[460px]:w-auto"
              >
                Partner With Us
              </ActionLink>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
