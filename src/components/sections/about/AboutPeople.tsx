import { Container } from "@/components/layout/Container";
import { ImageFeature } from "@/components/ui/ImageFeature";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PREVIEW_IMAGES } from "@/lib/images";

export function AboutPeople() {
  return (
    <section className="bg-white py-12 md:py-20 lg:py-24">
      <Container>
        <SectionHeading
          eyebrow="Community"
          heading="The people behind the experience."
          description="Reefill brings together three distinct groups who make every meal possible."
        />

        <div className="mt-12 space-y-16 md:space-y-20">
          <ImageFeature
            eyebrow="01 · Customers"
            heading="People enjoying good local food."
            image={PREVIEW_IMAGES.customersTable}
          >
            <p>
              Whether ordering dinner at home after a long day or picking up a
              meal on the walk back from work, customers use Reefill to stay
              connected to independent kitchens nearby.
            </p>
            <p>
              Every interaction starts with real food made to be shared, enjoyed
              at home, or collected fresh from the pass.
            </p>
          </ImageFeature>

          <ImageFeature
            eyebrow="02 · Restaurant partners"
            heading="Independent kitchens and hospitality teams."
            image={PREVIEW_IMAGES.restaurantTeam}
            reverse
          >
            <p>
              Behind each parcel are chefs, cooks, and front-of-house staff who
              care deeply about their ingredients, preparation, and service.
            </p>
            <p>
              Reefill works alongside restaurant partners so they can offer both
              delivery and collection options through the Reefill app.
            </p>
          </ImageFeature>

          <ImageFeature
            eyebrow="03 · Delivery partners"
            heading="The people making the doorstep handoff."
            image={PREVIEW_IMAGES.riderStreet}
          >
            <p>
              Delivery partners bridge the final distance between a busy
              restaurant pass and a customer&rsquo;s front door.
            </p>
            <p>
              Their work turns careful kitchen preparation into a reliable,
              personal handoff across local streets.
            </p>
          </ImageFeature>
        </div>
      </Container>
    </section>
  );
}
