import { Bike, Store, Users } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { ActionLink } from "@/components/ui/ActionLink";
import { EditorialImage } from "@/components/ui/EditorialImage";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PREVIEW_IMAGES } from "@/lib/images";

const CONNECTION_GROUPS = [
  {
    index: "01",
    eyebrow: "Customers",
    heading: "Honest pricing on every meal from nearby kitchens.",
    description:
      "Customers in Visakhapatnam and Anakapalli use Reefill to discover favourite local kitchens without inflated online menu prices—choosing delivery or Self-Collect pickup with first-order and 6th-order rewards.",
    image: PREVIEW_IMAGES.customersTable,
    objectPosition: "object-center",
    ctaLabel: "How our services work",
    href: "/services",
    icon: Users,
  },
  {
    index: "02",
    eyebrow: "Restaurant partners",
    heading: "Built with local kitchens to protect their margins.",
    description:
      "Independent hotels, restaurants, cafes, and cloud kitchens work alongside Reefill through low-to-zero commission partnerships (including our 0% commission campaign) and integrated Point of Sale (POS) management.",
    image: PREVIEW_IMAGES.kitchenPlating,
    objectPosition: "object-[center_20%]",
    ctaLabel: "Restaurant partnerships",
    href: "/partners#restaurants",
    icon: Store,
  },
  {
    index: "03",
    eyebrow: "Delivery partners",
    heading: "Dedicated local riders carrying food with care.",
    description:
      "Delivery partners bridge the final distance between participating restaurant counters and customers' homes—turning fresh kitchen preparation into a reliable neighbourhood handover.",
    image: PREVIEW_IMAGES.riderStreet,
    objectPosition: "object-[center_20%]",
    ctaLabel: "Delivery partnerships",
    href: "/partners#delivery-partners",
    icon: Bike,
  },
] as const;

export function HomeWhoWeConnect() {
  return (
    <section className="border-t border-hairline bg-white py-16 md:py-20 lg:py-24">
      <Container>
        <div className="flex flex-col justify-between gap-4 border-b border-hairline pb-8 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Who we connect"
            heading="Three distinct communities around one local table."
            description="Every order on Reefill relies on real collaboration between customers, local hospitality teams, and delivery riders."
          />
          <ActionLink href="/partners" variant="link" className="shrink-0">
            Explore partnerships
          </ActionLink>
        </div>

        {/* Asymmetric 3-column Editorial Triptych (1.35fr / 1fr / 1fr) */}
        <div className="mt-10 grid grid-cols-1 gap-12 md:grid-cols-2 lg:mt-12 lg:grid-cols-[1.35fr_1fr_1fr] lg:gap-10">
          {CONNECTION_GROUPS.map((group, idx) => {
            const Icon = group.icon;
            const spanTabletLast =
              idx === 2 ? "md:col-span-2 lg:col-span-1" : "";
            return (
              <article
                key={group.eyebrow}
                className={`flex flex-col justify-between ${spanTabletLast}`}
              >
                <div>
                  <EditorialImage
                    image={group.image}
                    aspectClass={idx === 0 ? "aspect-[4/3]" : "aspect-[4/3]"}
                    objectPosition={group.objectPosition}
                    sizes={
                      idx === 0
                        ? "(min-width: 1024px) 440px, 100vw"
                        : "(min-width: 1024px) 340px, 100vw"
                    }
                  />
                  <div className="mt-5 flex items-center gap-3">
                    <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[4px] border border-deep-brown/15 bg-cream text-warm-brown">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <p className="text-[12.5px] font-semibold uppercase tracking-[0.06em] text-warm-brown">
                      {group.index} &middot; {group.eyebrow}
                    </p>
                  </div>
                  <h3 className="mt-3 font-editorial text-[24px] font-semibold leading-[1.2] text-deep-brown sm:text-[26px]">
                    {group.heading}
                  </h3>
                  <p className="mt-3 max-w-[48ch] text-base leading-[1.68] text-warm-brown sm:text-[15.5px]">
                    {group.description}
                  </p>
                </div>
                <div className="mt-6">
                  <ActionLink
                    href={group.href}
                    variant="outline"
                    className="w-full min-[460px]:w-auto"
                  >
                    {group.ctaLabel}
                  </ActionLink>
                </div>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
