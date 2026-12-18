import { Container } from "@/components/layout/Container";
import { ActionLink } from "@/components/ui/ActionLink";
import { EditorialImage } from "@/components/ui/EditorialImage";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PREVIEW_IMAGES } from "@/lib/images";

export function HomePartnershipTeaser() {
  return (
    <section className="bg-deep-brown py-14 text-cream md:py-20 lg:py-24">
      <Container>
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-6">
            <EditorialImage
              image={PREVIEW_IMAGES.restaurantTeam}
              aspectClass="aspect-[4/3]"
              sizes="(min-width: 1024px) 540px, 100vw"
            />
          </div>

          <div className="lg:col-span-6">
            <SectionHeading
              eyebrow="Partnerships"
              heading="Good food brings people together."
              tone="light"
              description="Behind every order are independent kitchen teams and local delivery partners. Reefill works alongside both restaurant partners and delivery partners to keep neighbourhood food accessible."
            />

            <div className="mt-8 grid grid-cols-1 gap-6 border-t border-cream/20 pt-6 sm:grid-cols-2">
              <div className="border-l-2 border-gold pl-4">
                <h3 className="font-editorial text-xl font-semibold text-cream">
                  Restaurant partners
                </h3>
                <p className="mt-2 text-[15px] leading-[1.6] text-cream/85">
                  Local kitchens offering delivery and collection to nearby
                  customers.
                </p>
              </div>
              <div className="border-l-2 border-gold pl-4">
                <h3 className="font-editorial text-xl font-semibold text-cream">
                  Delivery partners
                </h3>
                <p className="mt-2 text-[15px] leading-[1.6] text-cream/85">
                  People representing the final doorstep handoff across the
                  community.
                </p>
              </div>
            </div>

            <div className="mt-8">
              <ActionLink href="/partners" variant="gold">
                Partner With Reefill
              </ActionLink>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
