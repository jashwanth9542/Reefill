import { Bike, Compass } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { ActionLink } from "@/components/ui/ActionLink";
import { PartnerFeature } from "@/components/ui/PartnerFeature";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { APPROVED_DLP_PROGRAM, VERIFIED_CONTACT } from "@/lib/content";
import { PREVIEW_IMAGES } from "@/lib/images";

export function PartnersSections() {
  return (
    <>
      {/* 01: Restaurant Partnerships */}
      <section className="bg-white py-16 md:py-20">
        <Container>
          <PartnerFeature
            id="restaurants"
            eyebrow="Restaurant partnerships"
            heading="For restaurant partners"
            image={PREVIEW_IMAGES.partnersRestaurants}
            paragraphs={[
              "Unlike high-commission national aggregators, Reefill offers low-to-zero commission partnerships (including our 0% commission campaign) so hotels, restaurants, cafes, and cloud kitchens keep what they earn.",
              "Alongside direct online ordering and Self-Collect pickup on Google Play Store (Android) and iOS, we provide integrated Point of Sale (POS) management so hoteliers protect profit margins and own their customer relationships.",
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
      <section className="bg-cream py-16 md:py-20">
        <Container>
          <article
            id="delivery-partners"
            className="grid scroll-mt-8 grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:items-center lg:gap-14"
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
                <ActionLink
                  href="/contact?type=delivery"
                  variant="brown"
                  className="w-full min-[460px]:w-auto"
                >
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

      {/* 03: Distinct District Level Partner (DLP) Entry Band linking to dedicated /district-level-partner page */}
      <section
        id="district-partner"
        className="scroll-mt-8 border-t border-hairline bg-white py-14 md:py-20"
      >
        <Container>
          <div className="rounded-[6px] border border-deep-brown/15 border-t-2 border-t-gold bg-cream-soft p-6 sm:p-10">
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-7">
                <p className="inline-flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.08em] text-warm-brown">
                  <Compass className="h-4 w-4 text-gold" aria-hidden="true" />
                  <span>
                    Business Expansion · Separate from Kitchen &amp; Rider Roles
                  </span>
                </p>
                <h2 className="mt-2 font-editorial text-[26px] font-semibold leading-[1.16] text-deep-brown sm:text-[34px]">
                  {APPROVED_DLP_PROGRAM.heading}
                </h2>
                <p className="mt-3 max-w-[60ch] text-base leading-[1.65] text-warm-brown">
                  {APPROVED_DLP_PROGRAM.intro}
                </p>
                <div className="mt-6 grid grid-cols-1 gap-3 min-[460px]:flex min-[460px]:flex-wrap min-[460px]:gap-3.5">
                  <ActionLink
                    href="/district-level-partner"
                    variant="gold"
                    className="w-full min-[460px]:w-auto"
                  >
                    Explore District Level Partner
                  </ActionLink>
                  <ActionLink
                    href="/contact?type=district"
                    variant="outline"
                    className="w-full min-[460px]:w-auto"
                  >
                    Enquire with Expansion Desk
                  </ActionLink>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 min-[600px]:grid-cols-2 lg:col-span-5">
                {APPROVED_DLP_PROGRAM.highlights.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-[4px] border border-deep-brown/12 bg-white p-4"
                  >
                    <h3 className="font-editorial text-lg font-semibold text-deep-brown">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-[13.5px] leading-[1.55] text-warm-brown">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <p className="mt-6 border-t border-hairline pt-4 text-[13.5px] text-warm-brown">
              Reefill Expansion Desk ({VERIFIED_CONTACT.companyName}):{" "}
              <a
                href={`mailto:${VERIFIED_CONTACT.expansionEmail}`}
                className="font-semibold text-deep-brown underline decoration-gold underline-offset-4"
              >
                {VERIFIED_CONTACT.expansionEmail}
              </a>{" "}
              &middot; {VERIFIED_CONTACT.contactNumbers[0]}
            </p>
          </div>
        </Container>
      </section>
    </>
  );
}
