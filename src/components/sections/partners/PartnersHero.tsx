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
              eyebrow="Partner with us"
              heading="Good food brings people together."
              description="Reefill works alongside independent restaurants and local delivery partners. Explore how each partnership fits within the Reefill network and start a conversation with our team."
            />
            <div className="mt-7 flex flex-wrap gap-4">
              <ActionLink href="#restaurants" variant="gold">
                For Restaurant Partners
              </ActionLink>
              <ActionLink href="#delivery-partners" variant="outline">
                For Delivery Partners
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
