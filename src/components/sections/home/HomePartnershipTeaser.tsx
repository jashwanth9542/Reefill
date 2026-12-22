import { Bike, Store } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { ActionLink } from "@/components/ui/ActionLink";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function HomePartnershipTeaser() {
  return (
    <section className="border-t border-hairline bg-white py-14 md:py-20 lg:py-24">
      <Container>
        <div className="rounded-[6px] border border-gold/30 bg-deep-brown p-6 text-cream shadow-sm sm:p-10 lg:p-12">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <SectionHeading
                eyebrow="Partnerships & Expansion"
                heading="Good food brings people together."
                tone="light"
                description="Built by M/s. Dhanush Techno Systems to protect local margins — uniting restaurants, local delivery riders, and District Level Partners around low-to-zero commission growth."
              />

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <ActionLink href="/partners" variant="gold">
                  Partner With Reefill
                </ActionLink>
                <ActionLink href="/contact" variant="outline-light">
                  Contact Our Team
                </ActionLink>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-7">
              <article className="flex flex-col justify-between rounded-[4px] border border-cream/15 bg-deep-brown-ink/45 p-6">
                <div>
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-[4px] border border-gold/35 bg-deep-brown text-gold">
                    <Store className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <p className="mt-4 text-[12px] font-semibold uppercase tracking-[0.08em] text-gold">
                    01 &middot; Kitchens &amp; POS
                  </p>
                  <h3 className="mt-1.5 font-editorial text-2xl font-semibold text-cream">
                    Restaurant partners
                  </h3>
                  <p className="mt-2.5 text-[15px] leading-[1.6] text-cream/85">
                    Low-to-zero commission partnerships (including our 0%
                    commission campaign) plus integrated Point of Sale (POS)
                    technology so hoteliers keep what they earn.
                  </p>
                </div>
              </article>

              <article className="flex flex-col justify-between rounded-[4px] border border-cream/15 bg-deep-brown-ink/45 p-6">
                <div>
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-[4px] border border-gold/35 bg-deep-brown text-gold">
                    <Bike className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <p className="mt-4 text-[12px] font-semibold uppercase tracking-[0.08em] text-gold">
                    02 &middot; Riders &amp; Districts
                  </p>
                  <h3 className="mt-1.5 font-editorial text-2xl font-semibold text-cream">
                    Delivery &amp; District Partners
                  </h3>
                  <p className="mt-2.5 text-[15px] leading-[1.6] text-cream/85">
                    Join our Visakhapatnam &amp; Anakapalli delivery rider
                    network or launch Reefill across your district as a District
                    Level Partner (DLP).
                  </p>
                </div>
              </article>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
