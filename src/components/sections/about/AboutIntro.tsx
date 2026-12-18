import { Container } from "@/components/layout/Container";
import { EditorialImage } from "@/components/ui/EditorialImage";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PREVIEW_IMAGES } from "@/lib/images";

export function AboutIntro() {
  return (
    <section className="bg-cream py-12 md:py-16 lg:py-20">
      <Container>
        <div className="max-w-[64ch]">
          <SectionHeading
            as="h1"
            eyebrow="About Reefill"
            heading="The story behind Reefill."
            description="Reefill exists to make everyday food from local kitchens easier to enjoy — whether brought to your door by a delivery partner or collected in person from the counter."
          />
        </div>

        <div className="mt-10">
          <EditorialImage
            image={PREVIEW_IMAGES.restaurantInterior}
            aspectClass="aspect-[16/9]"
            sizes="(min-width: 1200px) 1072px, 100vw"
            priority
          />
        </div>
      </Container>
    </section>
  );
}
