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
    <section className="border-t border-hairline bg-cream-soft py-16 md:py-20 lg:py-24">
      <Container>
        <div className="max-w-[64ch]">
          <SectionHeading
            eyebrow="Who we connect"
            heading="Three distinct communities around one local table."
            description="Every order on Reefill relies on real collaboration between customers, local hospitality teams, and delivery riders."
          />
        </div>

        <div className="mt-12 space-y-16 lg:space-y-20">
          {CONNECTION_GROUPS.map((group, idx) => {
            const Icon = group.icon;
            const reverseOnDesktop = idx % 2 === 1;

            return (
              <article
                key={group.eyebrow}
                className="grid grid-cols-1 items-center gap-8 border-t border-hairline pt-10 first:border-t-0 first:pt-0 lg:grid-cols-12 lg:gap-14"
              >
                <div
                  className={`lg:col-span-6 ${
                    reverseOnDesktop ? "lg:order-2" : "lg:order-1"
                  }`}
                >
                  <EditorialImage
                    image={group.image}
                    aspectClass="aspect-[4/3]"
                    objectPosition={group.objectPosition}
                    sizes="(min-width: 1280px) 560px, (min-width: 1024px) 460px, 100vw"
                  />
                </div>

                <div
                  className={`lg:col-span-6 ${
                    reverseOnDesktop ? "lg:order-1" : "lg:order-2"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[4px] border border-deep-brown/15 bg-white text-warm-brown">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <p className="text-[13px] font-semibold uppercase tracking-[0.06em] text-warm-brown">
                      {group.index} &middot; {group.eyebrow}
                    </p>
                  </div>

                  <h3 className="mt-4 font-editorial text-[26px] font-semibold leading-[1.2] text-deep-brown min-[375px]:text-[28px] sm:text-[32px]">
                    {group.heading}
                  </h3>

                  <p className="mt-4 max-w-[54ch] text-base leading-[1.7] text-warm-brown sm:text-[17px]">
                    {group.description}
                  </p>

                  <div className="mt-6">
                    <ActionLink
                      href={group.href}
                      variant="outline"
                      className="w-full min-[460px]:w-auto"
                    >
                      {group.ctaLabel}
                    </ActionLink>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
