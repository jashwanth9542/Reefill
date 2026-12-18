import { Container } from "@/components/layout/Container";
import { ActionLink } from "@/components/ui/ActionLink";
import { EditorialImage } from "@/components/ui/EditorialImage";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PREVIEW_IMAGES } from "@/lib/images";

const HOME_SERVICES = [
  {
    title: "Food Delivery",
    description:
      "Enjoy dishes from local restaurants brought directly to your doorstep. Reefill coordinates the handoff from kitchen to delivery partner so meals arrive with care.",
    image: PREVIEW_IMAGES.deliveryDoorstep,
    ctaLabel: "Explore Food Delivery",
    href: "/services#delivery",
  },
  {
    title: "Food Collection",
    description:
      "Prefer to pick up on your own schedule? Arrange your food through the Reefill app and collect it straight from the restaurant counter.",
    image: PREVIEW_IMAGES.collectionCounter,
    ctaLabel: "Explore Food Collection",
    href: "/services#collection",
  },
] as const;

export function HomeServicesOverview() {
  return (
    <section className="bg-white py-12 md:py-20 lg:py-24">
      <Container>
        <SectionHeading
          eyebrow="Our services"
          heading="Delivery and collection, built around everyday routines."
          description="Both options connect you directly with participating local kitchens through the Reefill mobile application."
        />

        <div className="mt-10 grid grid-cols-1 gap-10 md:grid-cols-2 md:gap-8 lg:gap-12">
          {HOME_SERVICES.map((service) => (
            <article
              key={service.title}
              className="flex flex-col justify-between border-b border-hairline pb-8 md:border-b-0 md:pb-0"
            >
              <div>
                <EditorialImage
                  image={service.image}
                  aspectClass="aspect-[4/3]"
                  sizes="(min-width: 768px) 540px, 100vw"
                />
                <h3 className="mt-6 font-editorial text-[22px] font-semibold leading-snug text-deep-brown sm:text-[25px]">
                  {service.title}
                </h3>
                <p className="mt-3 max-w-[52ch] text-base leading-[1.6] text-warm-brown">
                  {service.description}
                </p>
              </div>
              <div className="mt-6">
                <ActionLink href={service.href} variant="outline">
                  {service.ctaLabel}
                </ActionLink>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
