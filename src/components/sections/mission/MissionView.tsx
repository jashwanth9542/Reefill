import { ShieldCheck, Sparkles, Store, Users } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { ActionLink } from "@/components/ui/ActionLink";
import { EditorialImage } from "@/components/ui/EditorialImage";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { APPROVED_MISSION, VERIFIED_CONTACT } from "@/lib/content";
import { PREVIEW_IMAGES } from "@/lib/images";

const PILLAR_ICONS = [Store, ShieldCheck, Users] as const;

export function MissionView() {
  return (
    <>
      {/* Editorial Mission Hero */}
      <section className="border-b border-hairline bg-cream py-10 min-[390px]:py-12 lg:py-16">
        <Container>
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6">
              <SectionHeading
                as="h1"
                eyebrow="Our Mission · Andhra Pradesh"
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
                <ActionLink href="/explore" variant="link">
                  Explore Demo Menus
                </ActionLink>
              </div>
            </div>

            <div className="lg:col-span-6">
              <EditorialImage
                image={PREVIEW_IMAGES.missionTable}
                aspectClass="aspect-[16/10]"
                sizes="(min-width: 1280px) 580px, (min-width: 1024px) 48vw, calc(100vw - 32px)"
                priority
                caption="Illustrative hospitality scene: honest dine-in menu pricing with local Self-Collect and delivery."
              />
            </div>
          </div>

          <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-4 border-t border-hairline pt-6 sm:grid-cols-4">
            <div>
              <dt className="text-[12px] font-semibold uppercase tracking-[0.07em] text-warm-brown">
                Region
              </dt>
              <dd className="mt-1 text-[14.5px] font-semibold text-deep-brown">
                Vizag &amp; Anakapalli
              </dd>
            </div>
            <div>
              <dt className="text-[12px] font-semibold uppercase tracking-[0.07em] text-warm-brown">
                Customer Pricing
              </dt>
              <dd className="mt-1 text-[14.5px] font-semibold text-deep-brown">
                Exact Dine-In Menu
              </dd>
            </div>
            <div>
              <dt className="text-[12px] font-semibold uppercase tracking-[0.07em] text-warm-brown">
                Merchant Model
              </dt>
              <dd className="mt-1 text-[14.5px] font-semibold text-deep-brown">
                0% Campaign Ready
              </dd>
            </div>
            <div>
              <dt className="text-[12px] font-semibold uppercase tracking-[0.07em] text-warm-brown">
                Operator
              </dt>
              <dd className="mt-1 text-[14.5px] font-semibold text-deep-brown">
                Dhanush Techno Systems
              </dd>
            </div>
          </dl>
        </Container>
      </section>

      {/* Problem Statement vs Core Mission Asymmetric Spread */}
      <section className="bg-white py-10 md:py-16">
        <Container>
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-5">
              <p className="text-[12.5px] font-semibold uppercase tracking-[0.07em] text-warm-brown">
                The Problem We’re Solving
              </p>
              <h2 className="mt-2 font-editorial text-[26px] font-semibold leading-[1.18] text-deep-brown sm:text-[30px]">
                Why Visakhapatnam needed a fairer food ecosystem.
              </h2>
              <div className="mt-5 space-y-4 border-t border-hairline pt-5 text-base leading-[1.68] text-warm-brown">
                {APPROVED_MISSION.problemParagraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
            </div>

            <div className="border-l-4 border-l-gold bg-cream-soft p-6 sm:p-8 lg:col-span-7">
              <p className="inline-flex items-center gap-2 text-[12.5px] font-semibold uppercase tracking-[0.07em] text-warm-brown">
                <Sparkles className="h-4 w-4 text-gold" aria-hidden="true" />
                <span>Our Core Mission</span>
              </p>
              <p className="mt-3 font-editorial text-2xl font-semibold leading-[1.35] text-deep-brown sm:text-[28px]">
                {APPROVED_MISSION.coreMission}
              </p>
              <p className="mt-5 border-t border-hairline pt-4 text-[15px] leading-[1.65] text-warm-brown">
                Operated by {VERIFIED_CONTACT.companyName} across{" "}
                {VERIFIED_CONTACT.serviceRegion}.
              </p>
            </div>
          </div>

          {/* Factual Model Contrast Ledger (Grounded strictly in approved copy) */}
          <div className="mt-10 grid grid-cols-1 gap-6 border-t border-hairline pt-9 md:grid-cols-2 lg:gap-10">
            <div className="rounded-[4px] border border-hairline bg-cream-soft p-5 sm:p-6">
              <p className="text-[12px] font-semibold uppercase tracking-[0.06em] text-warm-brown">
                National Aggregator Challenge
              </p>
              <h3 className="mt-1.5 font-editorial text-xl font-semibold text-deep-brown">
                Why existing models strain local kitchens
              </h3>
              <ul className="mt-3.5 space-y-2 text-[15px] leading-[1.6] text-warm-brown">
                <li>
                  &bull; Steep third-party commission structures compressing
                  merchant margins
                </li>
                <li>
                  &bull; Customers paying inflated online prices above the
                  physical menu card
                </li>
                <li>
                  &bull; Independent kitchens disconnected from direct local
                  customer relationships
                </li>
              </ul>
            </div>

            <div className="rounded-[4px] border border-deep-brown/15 border-l-4 border-l-gold bg-white p-5 sm:p-6">
              <p className="text-[12px] font-semibold uppercase tracking-[0.06em] text-deep-brown">
                The Reefill Approach
              </p>
              <h3 className="mt-1.5 font-editorial text-xl font-semibold text-deep-brown">
                Built around fair margins &amp; printed prices
              </h3>
              <ul className="mt-3.5 space-y-2 text-[15px] leading-[1.6] text-deep-brown">
                <li>
                  &bull; Low-to-zero commission partnerships (including our 0%
                  commission campaign)
                </li>
                <li>
                  &bull; Exact printed menu prices on both Delivery and
                  Self-Collect pickup
                </li>
                <li>
                  &bull; Integrated POS tools keeping value in Visakhapatnam
                  &amp; Anakapalli
                </li>
              </ul>
            </div>
          </div>
        </Container>
      </section>

      {/* Three Pillars — Ruled Editorial Grid */}
      <section className="border-t border-hairline bg-cream-soft py-14 md:py-20">
        <Container>
          <SectionHeading
            eyebrow="Three Pillars"
            heading="The Three Pillars of Reefill"
            description="Every customer order and kitchen partnership follows three clear commitments."
          />

          <div className="mt-10 grid grid-cols-1 divide-y divide-hairline border-y border-hairline md:grid-cols-3 md:gap-10 md:divide-y-0 md:border-y-0">
            {APPROVED_MISSION.pillars.map((pillar, idx) => {
              const Icon = PILLAR_ICONS[idx] ?? Store;
              return (
                <article
                  key={pillar.title}
                  className="py-7 md:border-t-2 md:border-t-gold md:py-0 md:pt-6"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-[12.5px] font-semibold uppercase tracking-[0.07em] text-warm-brown">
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
                </article>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Partnership Enquiry CTA */}
      <section className="border-t border-hairline bg-white py-14 md:py-20">
        <Container>
          <div className="rounded-[6px] border border-gold/35 bg-deep-brown p-6 text-cream sm:p-10 lg:flex lg:items-center lg:justify-between lg:gap-10">
            <div className="max-w-[60ch]">
              <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-gold-on-dark">
                Local Hospitality Network · Reefill
              </p>
              <h2 className="mt-2 font-editorial text-[26px] font-semibold leading-tight text-cream sm:text-[32px]">
                Partner with Reefill across Visakhapatnam &amp; Anakapalli.
              </h2>
              <p className="mt-3 text-[15.5px] leading-[1.6] text-cream/85">
                Speak with our team about merchant-first kitchen partnerships,
                integrated POS tools, or local delivery coordination.
              </p>
            </div>
            <div className="mt-6 grid grid-cols-1 gap-3 min-[460px]:flex min-[460px]:flex-wrap min-[460px]:gap-3.5 lg:mt-0 lg:shrink-0">
              <ActionLink
                href="/restaurant-partner"
                variant="gold"
                className="w-full min-[460px]:w-auto"
              >
                Restaurant Onboarding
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
