import { Container } from "@/components/layout/Container";
import { ActionLink } from "@/components/ui/ActionLink";
import { EditorialImage } from "@/components/ui/EditorialImage";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PREVIEW_IMAGES } from "@/lib/images";

export function HomePartnershipTeaser() {
  return (
    <section className="border-t border-hairline bg-white py-14 md:py-20 lg:py-24">
      <Container>
        <div className="overflow-hidden rounded-[6px] border border-gold/30 bg-deep-brown p-6 text-cream shadow-sm sm:p-10 lg:p-12">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6">
              <div className="rounded-[4px] border border-cream/15 bg-deep-brown-ink/40 p-2">
                <EditorialImage
                  image={PREVIEW_IMAGES.restaurantTeam}
                  aspectClass="aspect-[4/3]"
                  sizes="(min-width: 1024px) 520px, 100vw"
                />
              </div>
            </div>

            <div className="lg:col-span-6">
              <SectionHeading
                eyebrow="Partnerships"
                heading="Good food brings people together."
                tone="light"
                description="Behind every order are independent kitchen teams and local delivery partners. Reefill works alongside both restaurant partners and delivery partners to keep neighbourhood food accessible."
              />

              <div className="mt-8 grid grid-cols-1 gap-5 border-t border-cream/15 pt-7 sm:grid-cols-2">
                <div className="rounded-[4px] border border-cream/12 bg-deep-brown-ink/35 p-4">
                  <span className="text-[12px] font-semibold uppercase tracking-[0.08em] text-gold">
                    01 &middot; Kitchens
                  </span>
                  <h3 className="mt-1.5 font-editorial text-xl font-semibold text-cream">
                    Restaurant partners
                  </h3>
                  <p className="mt-2 text-[14.5px] leading-[1.6] text-cream/85">
                    Local kitchens offering delivery and collection to nearby
                    customers.
                  </p>
                </div>

                <div className="rounded-[4px] border border-cream/12 bg-deep-brown-ink/35 p-4">
                  <span className="text-[12px] font-semibold uppercase tracking-[0.08em] text-gold">
                    02 &middot; Riders
                  </span>
                  <h3 className="mt-1.5 font-editorial text-xl font-semibold text-cream">
                    Delivery partners
                  </h3>
                  <p className="mt-2 text-[14.5px] leading-[1.6] text-cream/85">
                    People representing the final doorstep handoff across the
                    community.
                  </p>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-5">
                <ActionLink href="/partners" variant="gold">
                  Partner With Reefill
                </ActionLink>
                <ActionLink href="/contact" variant="outline-light">
                  Contact Our Team
                </ActionLink>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
