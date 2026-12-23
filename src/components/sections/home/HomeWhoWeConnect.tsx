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
  const leadCommunity = CONNECTION_GROUPS[0];
  const secondaryCommunities = CONNECTION_GROUPS.slice(1);
  const LeadIcon = leadCommunity.icon;

  return (
    <section className="border-t border-hairline bg-cream py-16 md:py-20 lg:py-24">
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

        {/* Lead asymmetrical 7:5 story (Customers) */}
        <article className="mt-10 grid grid-cols-1 items-center gap-8 lg:mt-12 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <EditorialImage
              image={leadCommunity.image}
              aspectClass="aspect-[4/3]"
              objectPosition={leadCommunity.objectPosition}
              sizes="(min-width: 1280px) 660px, (min-width: 1024px) 540px, 100vw"
            />
          </div>
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3">
              <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[4px] border border-deep-brown/15 bg-white text-warm-brown">
                <LeadIcon className="h-4 w-4" aria-hidden="true" />
              </span>
              <p className="text-[13px] font-semibold uppercase tracking-[0.06em] text-warm-brown">
                {leadCommunity.index} &middot; {leadCommunity.eyebrow}
              </p>
            </div>
            <h3 className="mt-4 font-editorial text-[26px] font-semibold leading-[1.18] text-deep-brown min-[375px]:text-[28px] sm:text-[32px] lg:text-[34px]">
              {leadCommunity.heading}
            </h3>
            <p className="mt-4 max-w-[50ch] text-base leading-[1.7] text-warm-brown sm:text-[17px]">
              {leadCommunity.description}
            </p>
            <div className="mt-6">
              <ActionLink
                href={leadCommunity.href}
                variant="outline"
                className="w-full min-[460px]:w-auto"
              >
                {leadCommunity.ctaLabel}
              </ActionLink>
            </div>
          </div>
        </article>

        {/* Paired 2-column gallery stories (Restaurant & Delivery partners) */}
        <div className="mt-14 grid grid-cols-1 gap-12 border-t border-hairline pt-12 md:grid-cols-2 lg:gap-14">
          {secondaryCommunities.map((group) => {
            const Icon = group.icon;
            return (
              <article
                key={group.eyebrow}
                className="flex flex-col justify-between"
              >
                <div>
                  <EditorialImage
                    image={group.image}
                    aspectClass="aspect-[4/3]"
                    objectPosition={group.objectPosition}
                    sizes="(min-width: 768px) 560px, 100vw"
                  />
                  <div className="mt-6 flex items-center gap-3">
                    <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[4px] border border-deep-brown/15 bg-white text-warm-brown">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <p className="text-[12.5px] font-semibold uppercase tracking-[0.06em] text-warm-brown">
                      {group.index} &middot; {group.eyebrow}
                    </p>
                  </div>
                  <h3 className="mt-3 font-editorial text-[24px] font-semibold leading-[1.2] text-deep-brown sm:text-[28px]">
                    {group.heading}
                  </h3>
                  <p className="mt-3 max-w-[52ch] text-base leading-[1.68] text-warm-brown sm:text-[16.5px]">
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
