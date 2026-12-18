import { Container } from "@/components/layout/Container";
import { ImageFeature } from "@/components/ui/ImageFeature";
import { PREVIEW_IMAGES } from "@/lib/images";

export function ServicesCollection() {
  return (
    <section className="bg-cream py-12 md:py-20">
      <Container>
        <ImageFeature
          id="collection"
          eyebrow="Service 02 · Counter pickup"
          heading="Food Collection"
          image={PREVIEW_IMAGES.servicesCollection}
          reverse
        >
          <p>
            When you are already out in the neighbourhood or passing a favourite
            kitchen on your way home, Reefill Food Collection lets you arrange
            your meal in the app and pick it up straight from the counter.
          </p>
          <p>
            The restaurant prepares and seals your parcel at the pass so you can
            step inside, greet the team, and take your food directly with you.
          </p>
          <ul className="space-y-2 border-t border-hairline pt-4 text-[15px] text-deep-brown">
            <li>&bull; Arranged in advance through the Reefill mobile app</li>
            <li>
              &bull; Collected in person at participating restaurant counters
            </li>
            <li>
              &bull; Suited to everyday errands, commutes, and local walks
            </li>
          </ul>
        </ImageFeature>
      </Container>
    </section>
  );
}
