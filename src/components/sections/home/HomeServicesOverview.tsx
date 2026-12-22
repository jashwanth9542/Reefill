import { Container } from "@/components/layout/Container";
import { ActionLink } from "@/components/ui/ActionLink";
import { EditorialImage } from "@/components/ui/EditorialImage";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PREVIEW_IMAGES } from "@/lib/images";

const HOME_SERVICES = [
  {
    eyebrow: "Doorstep delivery · Honest menu prices",
    title: "Food Delivery",
    description:
      "Pay the restaurant’s printed dine-in menu price with zero hidden markups. Reefill coordinates direct doorstep delivery from participating Visakhapatnam & Anakapalli kitchens.",
    image: PREVIEW_IMAGES.deliveryDoorstep,
    ctaLabel: "Explore Food Delivery",
    href: "/services#delivery",
  },
  {
    eyebrow: "Self-Collect pickup · Counter ready",
    title: "Food Collection",
    description:
      "Skip the wait and save even more on your way home. Place your order via Android, iOS, or www.reefill.in and pick it up fresh straight from the counter.",
    image: PREVIEW_IMAGES.collectionCounter,
    ctaLabel: "Explore Food Collection",
    href: "/services#collection",
  },
] as const;

export function HomeServicesOverview() {
  return (
    <section className="bg-white py-14 md:py-20 lg:py-24">
      <Container>
        <div className="flex flex-col justify-between gap-6 border-b border-hairline pb-8 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Our services"
            heading="Delivery and Self-Collect, built around honest pricing."
            description="Access local kitchens at exact menu prices on Google Play Store (Android), iOS, and www.reefill.in."
          />
          <ActionLink href="/services" variant="link" className="shrink-0">
            Compare services
          </ActionLink>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 min-[600px]:grid-cols-2 lg:gap-10">
          {HOME_SERVICES.map((service) => (
            <article
              key={service.title}
              className="flex flex-col justify-between rounded-[4px] border border-deep-brown/12 bg-cream-soft p-5 sm:p-7"
            >
              <div>
                <EditorialImage
                  image={service.image}
                  aspectClass="aspect-[4/3]"
                  sizes="(min-width: 768px) 520px, 100vw"
                />
                <p className="mt-6 text-[12px] font-semibold uppercase tracking-[0.08em] text-warm-brown">
                  {service.eyebrow}
                </p>
                <h3 className="mt-1.5 font-editorial text-[24px] font-semibold leading-snug text-deep-brown sm:text-[26px]">
                  {service.title}
                </h3>
                <p className="mt-3 max-w-[50ch] text-base leading-[1.6] text-warm-brown">
                  {service.description}
                </p>
              </div>
              <div className="mt-6 pt-2">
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
