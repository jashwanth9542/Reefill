import { ShieldCheck, Sparkles, Store, Users } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { ActionLink } from "@/components/ui/ActionLink";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { APPROVED_MISSION, VERIFIED_CONTACT } from "@/lib/content";

const PILLAR_ICONS = [Store, ShieldCheck, Users] as const;

export function MissionView() {
  return (
    <>
      {/* Hero */}
      <section className="bg-cream py-12 md:py-16 lg:py-20">
        <Container>
          <div className="max-w-[66ch]">
            <SectionHeading
              as="h1"
              eyebrow={`Our Mission · ${VERIFIED_CONTACT.companyName}`}
              heading={APPROVED_MISSION.headline}
              description={APPROVED_MISSION.subheadline}
            />
            <div className="mt-7 grid grid-cols-1 gap-3 min-[460px]:flex min-[460px]:flex-wrap min-[460px]:items-center min-[460px]:gap-3.5">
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
        </Container>
      </section>

      {/* The Problem & Core Mission */}
      <section className="bg-white py-14 md:py-20">
        <Container>
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="rounded-[4px] border border-deep-brown/12 bg-cream-soft p-6 sm:p-8 lg:col-span-5">
              <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-warm-brown">
                The Problem We’re Solving
              </p>
              <h2 className="mt-2 font-editorial text-2xl font-semibold text-deep-brown">
                Why Visakhapatnam needed a fairer food ecosystem.
              </h2>
              <div className="mt-4 space-y-4 text-[15.5px] leading-[1.65] text-warm-brown">
                {APPROVED_MISSION.problemParagraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
            </div>

            <div className="rounded-[6px] border border-gold/40 border-l-4 border-l-gold bg-cream p-6 sm:p-9 lg:col-span-7">
              <p className="inline-flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.08em] text-warm-brown">
                <Sparkles className="h-4 w-4 text-gold" aria-hidden="true" />
                <span>Our Core Mission</span>
              </p>
              <p className="mt-3 font-editorial text-2xl font-semibold leading-[1.35] text-deep-brown sm:text-[28px]">
                {APPROVED_MISSION.coreMission}
              </p>
              <p className="mt-4 text-[15.5px] leading-[1.65] text-warm-brown">
                Operated by {VERIFIED_CONTACT.companyName} across{" "}
                {VERIFIED_CONTACT.serviceRegion}.
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* Three Pillars */}
      <section className="border-t border-hairline bg-cream-soft py-14 md:py-20">
        <Container>
          <SectionHeading
            eyebrow="Three Pillars"
            heading="The Three Pillars of Reefill"
            description="Every customer order and kitchen partnership follows three clear commitments."
          />

          <div className="mt-10 grid grid-cols-1 gap-6 min-[600px]:grid-cols-2 md:grid-cols-3 lg:gap-8">
            {APPROVED_MISSION.pillars.map((pillar, idx) => {
              const Icon = PILLAR_ICONS[idx] ?? Store;
              return (
                <article
                  key={pillar.title}
                  className="flex flex-col justify-between rounded-[4px] border border-deep-brown/12 border-t-2 border-t-gold bg-white p-6 min-[600px]:last:col-span-2 sm:p-7 md:last:col-span-1"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-[12.5px] font-semibold uppercase tracking-[0.08em] text-warm-brown">
                        {pillar.number}
                      </span>
                      <div className="flex h-10 w-10 items-center justify-center rounded-[4px] border border-deep-brown/12 bg-cream text-warm-brown">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                    </div>
                    <h3 className="mt-4 font-editorial text-2xl font-semibold text-deep-brown">
                      {pillar.title}
                    </h3>
                    <p className="mt-3 text-[15px] leading-[1.65] text-warm-brown">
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
