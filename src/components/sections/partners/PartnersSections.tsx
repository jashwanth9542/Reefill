import { Bike, MapPin } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { ActionLink } from "@/components/ui/ActionLink";
import { EditorialImage } from "@/components/ui/EditorialImage";
import { PartnerFeature } from "@/components/ui/PartnerFeature";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PREVIEW_IMAGES } from "@/lib/images";

export function PartnersSections() {
  return (
    <>
      {/* 01: Restaurant Partnerships */}
      <section className="bg-white py-14 md:py-20">
        <Container>
          <PartnerFeature
            id="restaurants"
            eyebrow="Restaurant partnerships"
            heading="For restaurant partners"
            image={PREVIEW_IMAGES.partnersRestaurants}
            paragraphs={[
              "Unlike high-commission national aggregators, Reefill offers low-to-zero commission partnerships (including our 0% commission campaign) so hotels, restaurants, cafes, and cloud kitchens keep what they earn.",
              "Alongside direct online ordering and Self-Collect pickup, we provide integrated Point of Sale (POS) management so hoteliers protect profit margins and own their customer relationships.",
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
            secondaryCtaLabel="Open Restaurant Onboarding Experience"
            secondaryCtaHref="/restaurant-partner"
            frameImage
          />
        </Container>
      </section>

      {/* 02: Delivery Partnerships */}
      <section className="bg-cream py-14 md:py-20">
        <Container>
          <article
            id="delivery-partners"
            className="grid scroll-mt-8 grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14"
          >
            <div className="space-y-6 lg:col-span-5">
              <div>
                <SectionHeading
                  eyebrow="Delivery partnerships"
                  heading="For delivery partners"
                  as="h2"
                />
                <div className="mt-4 max-w-[54ch] space-y-4 text-base leading-[1.68] text-warm-brown sm:text-[17px]">
                  <p>
                    Local delivery riders are the human connection keeping
                    neighbourhood food moving reliably across Visakhapatnam and
                    Anakapalli.
                  </p>
                  <p>
                    Every handoff builds community trust — collecting fresh,
                    exact-menu-priced meals from independent kitchens and
                    delivering them safely to customers at home or work.
                  </p>
                </div>
              </div>

              <div className="border-t-2 border-t-gold pt-5">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-4">
                  <div className="flex items-center gap-2.5 text-deep-brown">
                    <Bike
                      className="h-4 w-4 text-warm-brown"
                      aria-hidden="true"
                    />
                    <span className="font-editorial text-xl font-semibold">
                      Rider Network Focus
                    </span>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-warm-brown">
                    <MapPin
                      className="h-3.5 w-3.5 text-gold"
                      aria-hidden="true"
                    />
                    <span>Visakhapatnam &amp; Anakapalli</span>
                  </span>
                </div>

                <dl className="divide-y divide-hairline border-y border-hairline">
                  <div className="py-4">
                    <dt className="border-l-2 border-gold pl-3 text-[15px] font-semibold text-deep-brown">
                      Connected to local kitchens
                    </dt>
                    <dd className="mt-1 pl-3.5 text-[15px] leading-[1.6] text-warm-brown">
                      Pick up prepared dishes straight from local hospitality
                      partners and deliver within nearby neighbourhoods.
                    </dd>
                  </div>
                  <div className="py-4">
                    <dt className="border-l-2 border-gold pl-3 text-[15px] font-semibold text-deep-brown">
                      Direct onboarding conversations
                    </dt>
                    <dd className="mt-1 pl-3.5 text-[15px] leading-[1.6] text-warm-brown">
                      Connect with our local team in Visakhapatnam to discuss
                      current rider opportunities and coordination.
                    </dd>
                  </div>
                </dl>
              </div>

              <div>
                <ActionLink
                  href="/contact?type=delivery"
                  variant="brown"
                  className="w-full min-[460px]:w-auto"
                >
                  Enquire about delivery partnerships
                </ActionLink>
              </div>
            </div>

            <div className="lg:col-span-7">
              <EditorialImage
                image={PREVIEW_IMAGES.partnersDelivery}
                aspectClass="aspect-[4/3]"
                objectPosition="object-[center_20%]"
                sizes="(min-width: 1024px) 620px, calc(100vw - 32px)"
                showIllustrativeLabel
              />
            </div>
          </article>
        </Container>
      </section>
    </>
  );
}
