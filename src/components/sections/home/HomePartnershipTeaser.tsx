import { Bike, Compass, Store } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { ActionLink } from "@/components/ui/ActionLink";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function HomePartnershipTeaser() {
  return (
    <section className="border-t border-hairline bg-white py-16 md:py-20 lg:py-24">
      <Container>
        <div className="rounded-[6px] border border-gold/30 bg-deep-brown p-6 text-cream shadow-sm sm:p-10 lg:p-12">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <SectionHeading
                eyebrow="Partnerships"
                heading="Good food brings people together."
                tone="light"
                description="Built by M/s. Dhanush Techno Systems to protect local margins — uniting restaurants, local delivery riders, and District Level Partners around low-to-zero commission growth."
              />

              <div className="mt-7 grid grid-cols-1 gap-3.5 min-[460px]:flex min-[460px]:flex-wrap min-[460px]:items-center min-[460px]:gap-4">
                <ActionLink href="/partners" variant="gold">
                  Partner With Reefill
                </ActionLink>
                <ActionLink href="/contact" variant="outline-light">
                  Contact Our Team
                </ActionLink>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-8 border-t border-cream/15 pt-8 sm:grid-cols-2 sm:gap-5 sm:border-t-0 sm:pt-0 lg:col-span-7">
              <article className="flex flex-col justify-between sm:rounded-[4px] sm:border sm:border-cream/15 sm:bg-deep-brown-ink/45 sm:p-6">
                <div>
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-[4px] border border-gold/35 bg-deep-brown text-gold">
                    <Store className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <p className="mt-4 text-[12.5px] font-semibold uppercase tracking-[0.06em] text-gold">
                    01 &middot; Kitchens &amp; POS
                  </p>
                  <h3 className="mt-1.5 font-editorial text-2xl font-semibold text-cream">
                    Restaurant partners
                  </h3>
                  <p className="mt-2.5 text-base leading-[1.65] text-cream/90">
                    Low-to-zero commission partnerships (including our 0%
                    commission campaign) plus integrated Point of Sale (POS)
                    technology so hoteliers keep what they earn.
                  </p>
                </div>
              </article>

              <article className="flex flex-col justify-between border-t border-cream/15 pt-8 sm:rounded-[4px] sm:border sm:border-cream/15 sm:bg-deep-brown-ink/45 sm:p-6 sm:pt-6">
                <div>
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-[4px] border border-gold/35 bg-deep-brown text-gold">
                    <Bike className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <p className="mt-4 text-[12.5px] font-semibold uppercase tracking-[0.06em] text-gold">
                    02 &middot; Riders
                  </p>
                  <h3 className="mt-1.5 font-editorial text-2xl font-semibold text-cream">
                    Delivery partners
                  </h3>
                  <p className="mt-2.5 text-base leading-[1.65] text-cream/90">
                    Join our Visakhapatnam &amp; Anakapalli delivery rider
                    network coordinating reliable doorstep handoffs across local
                    neighbourhoods.
                  </p>
                </div>
              </article>
            </div>
          </div>

          {/* Short "Expand With Us" callout introducing the dedicated DLP page */}
          <div className="mt-8 flex flex-col justify-between gap-5 border-t border-cream/15 pt-7 sm:flex-row sm:items-center">
            <div className="flex items-start gap-3.5">
              <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-[4px] border border-gold/35 bg-deep-brown-ink text-gold">
                <Compass className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <p className="text-[12px] font-semibold uppercase tracking-[0.06em] text-gold">
                  District expansion &middot; DLP
                </p>
                <p className="mt-1 text-[15.5px] leading-[1.6] text-cream/90">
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
