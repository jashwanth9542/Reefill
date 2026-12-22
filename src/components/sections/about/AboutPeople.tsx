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

        <div className="mt-10 grid grid-cols-1 divide-y divide-hairline border-y border-hairline min-[600px]:mt-12 min-[600px]:grid-cols-2 min-[600px]:gap-6 min-[600px]:divide-y-0 min-[600px]:border-y-0 md:grid-cols-3 lg:gap-8">
          {COMMUNITY_GROUPS.map((group) => {
            const Icon = group.icon;
            return (
              <article
                key={group.index}
                className="flex flex-col justify-between py-8 min-[600px]:rounded-[4px] min-[600px]:border min-[600px]:border-deep-brown/12 min-[600px]:border-t-2 min-[600px]:border-t-gold min-[600px]:bg-cream-soft min-[600px]:p-6 min-[600px]:last:col-span-2 sm:p-7 md:last:col-span-1"
              >
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-[13px] font-semibold uppercase tracking-[0.06em] text-warm-brown">
                      {group.index} &middot; {group.eyebrow}
                    </span>
                    <div className="flex h-10 w-10 items-center justify-center rounded-[4px] border border-deep-brown/12 bg-cream text-warm-brown min-[600px]:bg-white">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                  </div>
                  <h3 className="mt-4 font-editorial text-2xl font-semibold leading-snug text-deep-brown">
                    {group.heading}
                  </h3>
                  <div className="mt-4 space-y-3.5 text-base leading-[1.68] text-warm-brown sm:text-[15.5px]">
                    {group.paragraphs.map((text, idx) => (
                      <p key={idx}>{text}</p>
                    ))}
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
