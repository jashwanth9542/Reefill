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
      "Browse nearby restaurants via Google Play Store (Android), iOS, or www.reefill.in and pay exact printed menu prices for delivery or Self-Collect pickup.",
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
    <section className="bg-cream py-16 md:py-20 lg:py-24">
      <Container>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Editorial visual story photograph */}
          <div className="lg:col-span-6">
            <EditorialImage
              image={PREVIEW_IMAGES.whatIsReefillDining}
              aspectClass="aspect-[16/10]"
              sizes="(min-width: 1280px) 580px, (min-width: 1024px) 460px, 100vw"
              caption="This website introduces Reefill's company identity, services, and partnerships alongside our existing mobile application."
            />
          </div>

          {/* Section 2: What is Reefill? */}
          <div className="lg:col-span-6">
            <SectionHeading
              eyebrow="What is Reefill?"
              heading="More than delivery. A local food network."
              description="Reefill is an informational and ordering brand built by M/s. Dhanush Techno Systems in Visakhapatnam and Anakapalli. Our platform connects customers with local restaurants for doorstep food delivery and in-person counter collection—while equipping kitchens with transparent Point of Sale tools."
            />

            <ul className="mt-8 divide-y divide-hairline border-y border-hairline">
              {ECOSYSTEM_PARTICIPANTS.map((item) => {
                const Icon = item.icon;
                return (
                  <li
                    key={item.title}
                    className="flex items-start gap-4 py-6 lg:py-5"
                  >
                    <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-[4px] border border-deep-brown/12 bg-white text-warm-brown">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <h3 className="font-editorial text-[20px] font-semibold leading-snug text-deep-brown">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-base leading-[1.65] text-warm-brown lg:text-[15.5px]">
                        {item.description}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ul>

            <div className="mt-7 grid grid-cols-1 gap-3 min-[460px]:flex min-[460px]:flex-wrap min-[460px]:items-center min-[460px]:gap-5">
              <ActionLink
                href="/about"
                variant="outline"
                className="w-full min-[460px]:w-auto"
              >
                About Reefill
              </ActionLink>
              <ActionLink href="/mission" variant="link">
                Read Our Mission
              </ActionLink>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
