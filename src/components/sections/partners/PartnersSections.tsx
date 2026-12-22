import { Bike, Compass, Globe, Mail, Phone } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { ActionLink } from "@/components/ui/ActionLink";
import { PartnerFeature } from "@/components/ui/PartnerFeature";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { APPROVED_DLP_PROGRAM, VERIFIED_CONTACT } from "@/lib/content";
import { PREVIEW_IMAGES } from "@/lib/images";

export function PartnersSections() {
  const expansionPhone = VERIFIED_CONTACT.contactNumbers[0] ?? "+91 9515080666";

  return (
    <>
      {/* 01: Restaurant Partnerships */}
      <section className="bg-white py-12 md:py-20">
        <Container>
          <PartnerFeature
            id="restaurants"
            eyebrow="Restaurant partnerships"
            heading="For restaurant partners"
            image={PREVIEW_IMAGES.partnersRestaurants}
            paragraphs={[
              "Unlike high-commission national aggregators, Reefill offers low-to-zero commission partnerships (including our 0% commission campaign) so hotels, restaurants, cafes, and cloud kitchens keep what they earn.",
              "Alongside direct online ordering and Self-Collect pickup on Android, iOS, and www.reefill.in, we provide integrated Point of Sale (POS) management so hoteliers protect profit margins and own their customer relationships.",
            ]}
            highlights={[
              {
                title: "Low-to-zero commission model",
                detail:
                  "Protect kitchen margins with our 0% commission campaign and exact dine-in menu pricing without customer-facing markups.",
              },
              {
                title: "All-in-one ordering & integrated POS",
                detail:
                  "Manage doorstep delivery, Self-Collect pickup, and day-to-day billing in one unified system built by M/s. Dhanush Techno Systems.",
              },
            ]}
            ctaLabel="Enquire about restaurant partnerships"
            ctaHref="/contact?type=restaurant"
          />
        </Container>
      </section>

      {/* 02: Delivery Partnerships */}
      <section className="bg-cream py-12 md:py-20">
        <Container>
          <article
            id="delivery-partners"
            className="grid scroll-mt-8 grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:items-center lg:gap-14"
          >
            <div className="lg:col-span-6">
              <SectionHeading
                eyebrow="Delivery partnerships"
                heading="For delivery partners"
                as="h2"
              />
              <div className="mt-4 max-w-[60ch] space-y-4 text-base leading-[1.65] text-warm-brown sm:text-[17px]">
                <p>
                  Local delivery riders are the human connection keeping
                  neighbourhood food moving reliably across Visakhapatnam,
                  Anakapalli, and partner districts.
                </p>
                <p>
                  Every handoff builds community trust — collecting fresh,
                  exact-menu-priced meals from independent kitchens and
                  delivering them safely to customers at home or work.
                </p>
              </div>
              <div className="mt-8">
                <ActionLink href="/contact?type=delivery" variant="brown">
                  Enquire about delivery partnerships
                </ActionLink>
              </div>
            </div>

            <div className="space-y-4 lg:col-span-6">
              <div className="rounded-[4px] border border-deep-brown/12 border-t-2 border-t-gold bg-white p-6 sm:p-8">
                <div className="flex h-10 w-10 items-center justify-center rounded-[4px] border border-deep-brown/12 bg-cream text-warm-brown">
                  <Bike className="h-5 w-5" aria-hidden="true" />
                </div>
                <dl className="mt-5 space-y-5">
                  <div className="border-l-2 border-gold pl-4">
                    <dt className="text-[15px] font-semibold text-deep-brown">
                      Connected to local kitchens
                    </dt>
                    <dd className="mt-1 text-[15px] leading-[1.6] text-warm-brown">
                      Pick up prepared dishes straight from local hospitality
                      partners and deliver within nearby neighbourhoods.
                    </dd>
                  </div>
                  <div className="border-l-2 border-gold pl-4">
                    <dt className="text-[15px] font-semibold text-deep-brown">
                      Direct onboarding conversations
                    </dt>
                    <dd className="mt-1 text-[15px] leading-[1.6] text-warm-brown">
                      Connect with our local team or District Level Partners to
                      discuss current rider opportunities and coordination.
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          </article>
        </Container>
      </section>

      {/* 03: District Level Partner (DLP) Expansion Section */}
      <section
        id="district-partner"
        className="scroll-mt-8 border-t border-hairline bg-white py-14 md:py-20 lg:py-24"
      >
        <Container>
          <div className="max-w-[68ch]">
            <SectionHeading
              eyebrow={APPROVED_DLP_PROGRAM.eyebrow}
              heading={APPROVED_DLP_PROGRAM.heading}
              description={APPROVED_DLP_PROGRAM.intro}
            />
          </div>

          {/* 4 DLP Advantage Cards */}
          <div className="mt-10 grid grid-cols-1 gap-6 min-[600px]:grid-cols-2 lg:gap-8">
            {APPROVED_DLP_PROGRAM.highlights.map((item, idx) => (
              <article
                key={item.title}
                className="rounded-[4px] border border-deep-brown/12 border-t-2 border-t-gold bg-cream-soft p-6 sm:p-7"
              >
                <span className="text-[12px] font-semibold uppercase tracking-[0.08em] text-warm-brown">
                  0{idx + 1}
                </span>
                <h3 className="mt-2 font-editorial text-xl font-semibold text-deep-brown sm:text-2xl">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-[15px] leading-[1.65] text-warm-brown">
                  {item.description}
                </p>
              </article>
            ))}
          </div>

          {/* Your Role as a DLP */}
          <div className="mt-14 border-t border-hairline pt-12 md:mt-16 md:pt-14">
            <div className="max-w-[64ch]">
              <p className="text-[12.5px] font-semibold uppercase tracking-[0.09em] text-warm-brown">
                Leadership &amp; Operations
              </p>
              <h3 className="mt-2 font-editorial text-[26px] font-semibold leading-tight text-deep-brown sm:text-[32px]">
                Your Role as a DLP
              </h3>
              <p className="mt-3 text-base leading-[1.6] text-warm-brown sm:text-[17px]">
                {APPROVED_DLP_PROGRAM.roleIntro}
              </p>
            </div>

            <ol className="mt-8 grid grid-cols-1 gap-6 min-[600px]:grid-cols-2 lg:grid-cols-4">
              {APPROVED_DLP_PROGRAM.roleSteps.map((step) => (
                <li
                  key={step.index}
                  className="rounded-[4px] border border-deep-brown/12 bg-cream p-6"
                >
                  <span className="text-[12.5px] font-semibold uppercase tracking-[0.08em] text-gold">
                    {step.index}
                  </span>
                  <h4 className="mt-2 font-editorial text-xl font-semibold leading-snug text-deep-brown">
                    {step.title}
                  </h4>
                  <p className="mt-2.5 text-[15px] leading-[1.6] text-warm-brown">
                    {step.description}
                  </p>
                </li>
              ))}
            </ol>
          </div>

          {/* What Reefill Provides + Who We Are Looking For */}
          <div className="mt-14 grid grid-cols-1 gap-8 border-t border-hairline pt-12 md:mt-16 md:pt-14 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-7">
              <h3 className="font-editorial text-[24px] font-semibold text-deep-brown sm:text-[28px]">
                What Reefill Provides
              </h3>
              <dl className="mt-6 space-y-4">
                {APPROVED_DLP_PROGRAM.reefillProvides.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-[4px] border border-deep-brown/12 bg-cream-soft p-5 sm:p-6"
                  >
                    <dt className="font-editorial text-xl font-semibold text-deep-brown">
                      {item.title}
                    </dt>
                    <dd className="mt-2 text-[15px] leading-[1.6] text-warm-brown">
                      {item.description}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="flex flex-col justify-between gap-6 lg:col-span-5">
              <div className="rounded-[4px] border border-deep-brown/12 border-t-2 border-t-deep-brown bg-cream p-6 sm:p-7">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-[4px] border border-deep-brown/15 bg-white text-warm-brown">
                  <Compass className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-4 font-editorial text-[24px] font-semibold text-deep-brown">
                  Who We Are Looking For
                </h3>
                <ul className="mt-4 space-y-3.5 text-[15px] leading-[1.65] text-warm-brown">
                  {APPROVED_DLP_PROGRAM.whoWeLookFor.map((criteria) => (
                    <li key={criteria} className="flex items-start gap-2.5">
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold"
                        aria-hidden="true"
                      />
                      <span>{criteria}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Apply to Become a District Level Partner — Expansion Desk */}
              <div className="rounded-[4px] border border-gold/40 bg-deep-brown p-6 text-cream sm:p-7">
                <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-gold">
                  Apply to Become a District Level Partner
                </p>
                <h3 className="mt-2 font-editorial text-2xl font-semibold text-cream">
                  Reefill Expansion Desk ({VERIFIED_CONTACT.companyName})
                </h3>
                <p className="mt-2.5 text-[15px] leading-[1.6] text-cream/85">
                  {APPROVED_DLP_PROGRAM.expansionDeskCta}
                </p>

                <ul className="mt-5 space-y-1.5 text-[15px]">
                  <li>
                    <a
                      href={`mailto:${VERIFIED_CONTACT.expansionEmail}`}
                      className="inline-flex min-h-[44px] items-center gap-2.5 font-semibold text-cream underline decoration-gold/70 underline-offset-4 hover:text-gold"
                    >
                      <Mail
                        className="h-4 w-4 shrink-0 text-gold"
                        aria-hidden="true"
                      />
                      <span>Email: {VERIFIED_CONTACT.expansionEmail}</span>
                    </a>
                  </li>
                  <li>
                    <a
                      href={`tel:${expansionPhone.replace(/\s+/g, "")}`}
                      className="inline-flex min-h-[44px] items-center gap-2.5 font-semibold tabular-nums text-cream underline decoration-gold/70 underline-offset-4 hover:text-gold"
                    >
                      <Phone
                        className="h-4 w-4 shrink-0 text-gold"
                        aria-hidden="true"
                      />
                      <span>Phone: {expansionPhone}</span>
                    </a>
                  </li>
                  <li>
                    <a
                      href={VERIFIED_CONTACT.websiteUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center gap-2.5 font-semibold text-cream underline decoration-gold/70 underline-offset-4 hover:text-gold"
                    >
                      <Globe
                        className="h-4 w-4 shrink-0 text-gold"
                        aria-hidden="true"
                      />
                      <span>Website: {VERIFIED_CONTACT.websiteLabel}</span>
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
