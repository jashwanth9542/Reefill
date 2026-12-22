import { ArrowDownRight, Bike, Cpu, ShoppingBag } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { ActionLink } from "@/components/ui/ActionLink";
import { SectionHeading } from "@/components/ui/SectionHeading";

const SERVICE_TRACKS = [
  {
    href: "#delivery",
    index: "01 · Doorstep",
    title: "Food Delivery",
    detail: "Exact restaurant menu prices brought from local kitchens.",
    icon: Bike,
  },
  {
    href: "#collection",
    index: "02 · Counter",
    title: "Self-Collect",
    detail: "Order ahead and collect fresh at the counter with extra savings.",
    icon: ShoppingBag,
  },
  {
    href: "#restaurant-pos",
    index: "03 · Kitchens",
    title: "Restaurant POS",
    detail:
      "Integrated order intake and billing software for hospitality teams.",
    icon: Cpu,
  },
] as const;

export function ServicesIntro() {
  return (
    <section className="bg-cream py-12 min-[375px]:py-16 lg:py-20">
      <Container>
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <SectionHeading
              as="h1"
              eyebrow="Our services · Visakhapatnam & Anakapalli"
              heading="Food that fits your day."
              description="Reefill connects customers directly with local restaurants at exact menu prices — zero inflated online markups — through Food Delivery, Self-Collect Pickup, and Integrated Restaurant POS."
            />
            <div className="mt-7 grid grid-cols-1 gap-3 min-[460px]:flex min-[460px]:flex-wrap min-[460px]:items-center min-[460px]:gap-3.5">
              <ActionLink
                href="#delivery"
                variant="gold"
                className="w-full min-[460px]:w-auto"
              >
                Food Delivery
              </ActionLink>
              <ActionLink
                href="#collection"
                variant="outline"
                className="w-full min-[460px]:w-auto"
              >
                Self-Collect
              </ActionLink>
              <ActionLink href="#restaurant-pos" variant="link">
                Restaurant POS
              </ActionLink>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-[6px] border border-deep-brown/12 border-t-[3px] border-t-gold bg-white shadow-sm">
              <div className="divide-y divide-hairline">
                {SERVICE_TRACKS.map((track) => {
                  const Icon = track.icon;
                  return (
                    <a
                      key={track.href}
                      href={track.href}
                      className="flex min-h-[68px] items-center justify-between gap-4 px-5 py-4 hover:bg-cream-soft sm:px-6"
                    >
                      <div className="flex items-start gap-3.5">
                        <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-[4px] border border-deep-brown/12 bg-cream text-warm-brown">
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </div>
                        <div className="min-w-0">
                          <p className="text-[11.5px] font-semibold uppercase tracking-[0.07em] text-warm-brown">
                            {track.index}
                          </p>
                          <p className="mt-0.5 font-editorial text-lg font-semibold leading-snug text-deep-brown">
                            {track.title}
                          </p>
                          <p className="mt-0.5 text-[14px] leading-[1.5] text-warm-brown">
                            {track.detail}
                          </p>
                        </div>
                      </div>
                      <ArrowDownRight
                        className="h-4 w-4 shrink-0 text-gold"
                        aria-hidden="true"
                      />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
