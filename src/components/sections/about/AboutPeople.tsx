import { Bike, Store, Users } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

const COMMUNITY_GROUPS = [
  {
    index: "01",
    eyebrow: "Customers",
    heading: "People enjoying good local food.",
    icon: Users,
    paragraphs: [
      "Whether ordering late-night biryani at home or picking up lunch on the way back, customers across Visakhapatnam and Anakapalli pay exact dine-in menu prices with zero markups.",
      "Rewards like 50% OFF the first order, our 6th-order free average loyalty reward, and Refer & Earn wallet credits make every local order transparent and rewarding.",
    ],
  },
  {
    index: "02",
    eyebrow: "Restaurant partners",
    heading: "Independent kitchens and hospitality teams.",
    icon: Store,
    paragraphs: [
      "Behind each parcel are local hotels, restaurants, cafes, and cloud kitchens who deserve fair margins instead of steep commissions.",
      "Reefill equips kitchens with low-to-zero commission partnerships (including our 0% commission campaign), integrated online ordering, and Point of Sale (POS) management.",
    ],
  },
  {
    index: "03",
    eyebrow: "Delivery partners",
    heading: "The people making the doorstep handoff.",
    icon: Bike,
    paragraphs: [
      "Local delivery riders bridge the final distance between a busy kitchen pass and a customer’s doorstep across Visakhapatnam and Anakapalli.",
      "Working alongside merchant teams and District Level Partners, riders turn careful kitchen preparation into a reliable, community-first handoff.",
    ],
  },
] as const;

export function AboutPeople() {
  return (
    <section className="bg-white py-16 md:py-20 lg:py-24">
      <Container>
        <SectionHeading
          eyebrow="Community"
          heading="The people behind the experience."
          description="Reefill brings together three distinct groups who make every meal possible."
        />

        <div className="mt-10 divide-y divide-hairline border-y border-hairline md:mt-12">
          {COMMUNITY_GROUPS.map((group) => {
            const Icon = group.icon;
            return (
              <article
                key={group.index}
                className="grid grid-cols-1 gap-6 py-8 md:py-10 lg:grid-cols-12 lg:gap-12"
              >
                <div className="lg:col-span-5">
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[4px] border border-deep-brown/12 bg-cream text-warm-brown">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <span className="text-[12.5px] font-semibold uppercase tracking-[0.07em] text-warm-brown">
                      {group.index} &middot; {group.eyebrow}
                    </span>
                  </div>
                  <h3 className="mt-3 font-editorial text-2xl font-semibold leading-snug text-deep-brown sm:text-[28px]">
                    {group.heading}
                  </h3>
                </div>

                <div className="space-y-4 text-base leading-[1.7] text-warm-brown sm:text-[17px] lg:col-span-7">
                  {group.paragraphs.map((text, idx) => (
                    <p key={idx} className="max-w-[58ch]">
                      {text}
                    </p>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
