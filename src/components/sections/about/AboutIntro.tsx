import { Container } from "@/components/layout/Container";
import { ActionLink } from "@/components/ui/ActionLink";
import { EditorialImage } from "@/components/ui/EditorialImage";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PREVIEW_IMAGES } from "@/lib/images";

export function AboutIntro() {
  const introImage = PREVIEW_IMAGES.restaurantInterior;

  return (
    <section className="overflow-x-hidden bg-cream py-8 min-[390px]:py-10 lg:py-16">
      <Container>
        <div className="grid grid-cols-1 gap-7 lg:gap-10">
          <div className="lg:order-2">
            <EditorialImage
              image={introImage}
              aspectClass="aspect-[16/10] lg:aspect-[16/9]"
              sizes="(min-width: 1200px) 1072px, calc(100vw - 32px)"
              priority
              showIllustrativeLabel
            />
          </div>

          <div className="max-w-[66ch] lg:order-1">
            <SectionHeading
              as="h1"
              eyebrow="About Reefill · Vizag & Anakapalli"
              heading="Vizag’s Own Food Ordering Platform — Honest Prices, Happy Kitchens."
              description="Built by M/s. Dhanush Techno Systems, Reefill connects Visakhapatnam and Anakapalli directly to their favorite local restaurants at honest prices—with zero hidden markups and fair margins for restaurant partners."
            />

            <div className="mt-7 grid grid-cols-1 gap-3.5 min-[460px]:flex min-[460px]:flex-wrap min-[460px]:items-center min-[460px]:gap-4">
              <ActionLink
                href="/explore"
                variant="gold"
                className="w-full min-[460px]:w-auto"
              >
                Explore Demo Kitchens
              </ActionLink>
              <ActionLink
                href="/partners"
                variant="outline"
                className="w-full min-[460px]:w-auto"
              >
                Partner With Us
              </ActionLink>
              <ActionLink href="/mission" variant="link">
                Our Mission
              </ActionLink>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
