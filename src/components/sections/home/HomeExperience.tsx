import { Bike, Store, Users } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { ActionLink } from "@/components/ui/ActionLink";
import { EditorialImage } from "@/components/ui/EditorialImage";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PREVIEW_IMAGES } from "@/lib/images";

const ECOSYSTEM_PARTICIPANTS = [
  {
    title: "Customers",
    description:
      "Browse nearby restaurants in the Reefill mobile app and pay exact printed menu prices for delivery or Self-Collect pickup.",
    icon: Users,
  },
  {
    title: "Local Restaurants",
    description:
      "Partner kitchens keep fair margins through low-to-zero commission partnerships (including our 0% commission campaign) backed by integrated Point of Sale (POS) software.",
    icon: Store,
  },
  {
    title: "Delivery Partners",
    description:
      "Local riders collect sealed food orders from participating restaurant passes and complete doorstep handoffs across Visakhapatnam and Anakapalli.",
    icon: Bike,
  },
] as const;

export function HomeExperience() {
  return (
    <section className="bg-white py-16 md:py-20 lg:py-24">
      <Container>
        <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <SectionHeading
              eyebrow="What is Reefill?"
              heading="More than delivery. A local food network."
            />
          </div>

          <div className="lg:col-span-6">
            <p className="max-w-[54ch] text-base leading-[1.7] text-warm-brown sm:text-[17px]">
              Reefill is an informational and ordering brand built by M/s.
              Dhanush Techno Systems in Visakhapatnam and Anakapalli. Our
              platform connects customers with local restaurants for doorstep
              food delivery and in-person counter collection—while equipping
              kitchens with transparent Point of Sale tools.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-5">
              <ActionLink href="/about" variant="outline">
                About Reefill
              </ActionLink>
              <ActionLink href="/mission" variant="link">
                Read Our Mission
              </ActionLink>
            </div>
          </div>
        </div>

        {/* Panoramic architectural showcase photograph */}
        <div className="mt-10 lg:mt-12">
          <EditorialImage
            image={PREVIEW_IMAGES.whatIsReefillDining}
            aspectClass="aspect-[16/9] lg:aspect-[21/9]"
            sizes="(min-width: 1280px) 1140px, 100vw"
            caption="This website introduces Reefill's company identity, services, and partnerships alongside our existing mobile application."
          />
        </div>

        {/* Unified Warm Cream 3-column Ecosystem Role strip */}
        <div className="mt-10 rounded-[6px] border border-deep-brown/12 bg-cream p-5 min-[375px]:p-6 lg:mt-12 lg:p-8">
          <ul className="grid grid-cols-1 divide-y divide-hairline md:grid-cols-3 md:divide-x md:divide-y-0">
            {ECOSYSTEM_PARTICIPANTS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <li
                  key={item.title}
                  className={`py-6 first:pt-0 last:pb-0 md:py-0 ${
                    idx === 0
                      ? "md:pr-7"
                      : idx === ECOSYSTEM_PARTICIPANTS.length - 1
                        ? "md:pl-7"
                        : "md:px-7"
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-[12px] font-semibold uppercase tracking-[0.07em] text-warm-brown">
                      0{idx + 1} &middot; Ecosystem Role
                    </span>
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[4px] border border-deep-brown/12 bg-white text-warm-brown">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </div>
                  <h3 className="mt-3 font-editorial text-[22px] font-semibold leading-snug text-deep-brown">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-base leading-[1.66] text-warm-brown lg:text-[15px]">
                    {item.description}
                  </p>
                </li>
              );
            })}
          </ul>
        </div>
      </Container>
    </section>
  );
}
