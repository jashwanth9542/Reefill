import { Container } from "@/components/layout/Container";
import { ActionLink } from "@/components/ui/ActionLink";
import { EditorialImage } from "@/components/ui/EditorialImage";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PREVIEW_IMAGES } from "@/lib/images";

export function ServicesIntro() {
  return (
    <section className="bg-cream py-12 md:py-16 lg:py-20">
      <Container>
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <SectionHeading
              as="h1"
              eyebrow="Our services"
              heading="Food that fits your day."
              description="Reefill offers two straightforward ways to enjoy meals from participating local kitchens through our mobile application — delivered to your doorstep or ready for collection at the restaurant counter."
            />
            <div className="mt-7 flex flex-wrap gap-4">
              <ActionLink href="#delivery" variant="gold">
                Food Delivery
              </ActionLink>
              <ActionLink href="#collection" variant="outline">
                Food Collection
              </ActionLink>
            </div>
          </div>

          <div className="lg:col-span-6">
            <EditorialImage
              image={PREVIEW_IMAGES.kitchenCounter}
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
