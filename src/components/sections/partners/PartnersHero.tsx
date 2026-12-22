import { Container } from "@/components/layout/Container";
import { ActionLink } from "@/components/ui/ActionLink";
import { EditorialImage } from "@/components/ui/EditorialImage";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PREVIEW_IMAGES } from "@/lib/images";

export function PartnersHero() {
  return (
    <section className="bg-cream py-12 md:py-16 lg:py-20">
      <Container>
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <SectionHeading
              as="h1"
              eyebrow="Partner with us · M/s. Dhanush Techno Systems"
              heading="Good food brings people together."
              description="Reefill partners with independent kitchens through low-to-zero commissions and integrated POS tech, coordinates local delivery riders across Visakhapatnam and Anakapalli, and empowers District Level Partners to expand fair food tech into new districts."
            />
            <div className="mt-7 grid grid-cols-1 gap-3 min-[460px]:flex min-[460px]:flex-wrap min-[460px]:items-center min-[460px]:gap-3.5">
              <ActionLink
                href="#restaurants"
                variant="gold"
                className="w-full min-[460px]:w-auto"
              >
                For Restaurant Partners
              </ActionLink>
              <ActionLink
                href="#delivery-partners"
                variant="outline"
                className="w-full min-[460px]:w-auto"
              >
                For Delivery Partners
              </ActionLink>
              <ActionLink href="/district-level-partner" variant="link">
                District Level Partner
              </ActionLink>
            </div>
          </div>

          <div className="lg:col-span-6">
            <EditorialImage
              image={PREVIEW_IMAGES.restaurantTeam}
              aspectClass="aspect-[4/3]"
              sizes="(min-width: 1024px) 540px, 100vw"
              priority
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
