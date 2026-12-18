import { Container } from "@/components/layout/Container";
import { ImageFeature } from "@/components/ui/ImageFeature";
import { PREVIEW_IMAGES } from "@/lib/images";

export function ServicesDelivery() {
  return (
    <section className="bg-white py-12 md:py-20">
      <Container>
        <ImageFeature
          id="delivery"
          eyebrow="Service 01 · Doorstep"
          heading="Food Delivery"
          image={PREVIEW_IMAGES.servicesDelivery}
          imagePosition="object-[72%_center]"
        >
          <p>
            When you would rather stay at home or at work, Reefill Food Delivery
            connects participating local restaurants with delivery partners who
            bring freshly prepared meals directly to your door.
          </p>
          <p>
            Customers browse participating kitchens and request delivery inside
            the Reefill mobile application, while restaurants focus on preparing
            and packing each meal for the rider handoff.
          </p>
          <ul className="space-y-2 border-t border-hairline pt-4 text-[15px] text-deep-brown">
            <li>&bull; Accessed directly through the existing Reefill app</li>
            <li>
              &bull; Prepared by local restaurant teams and delivered to you
            </li>
            <li>
              &bull; Coordinated handoff between kitchen and delivery partner
            </li>
          </ul>
        </ImageFeature>
      </Container>
    </section>
  );
}
