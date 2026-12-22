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
      "Whether ordering dinner at home after a long day or picking up a meal on the way back from work, customers use Reefill to stay connected to independent kitchens nearby.",
      "Every interaction starts with real food made to be shared, enjoyed at home, or collected fresh from the pass.",
    ],
  },
  {
    index: "02",
    eyebrow: "Restaurant partners",
    heading: "Independent kitchens and hospitality teams.",
    icon: Store,
    paragraphs: [
      "Behind each parcel are chefs, cooks, and front-of-house staff who care deeply about their ingredients, preparation, and service.",
      "Reefill works alongside restaurant partners so they can offer both delivery and collection options through the Reefill app.",
    ],
  },
  {
    index: "03",
    eyebrow: "Delivery partners",
    heading: "The people making the doorstep handoff.",
    icon: Bike,
    paragraphs: [
      "Delivery partners bridge the final distance between a busy restaurant pass and a customer’s front door.",
      "Their work turns careful kitchen preparation into a reliable, personal handoff across local streets.",
    ],
  },
] as const;

export function AboutPeople() {
  return (
    <section className="bg-white py-14 md:py-20 lg:py-24">
      <Container>
        <SectionHeading
          eyebrow="Community"
          heading="The people behind the experience."
          description="Reefill brings together three distinct groups who make every meal possible."
        />

        <div className="mt-12 grid grid-cols-1 gap-6 min-[600px]:grid-cols-2 md:grid-cols-3 lg:gap-8">
          {COMMUNITY_GROUPS.map((group) => {
            const Icon = group.icon;
            return (
              <article
                key={group.index}
                className="flex flex-col justify-between rounded-[4px] border border-deep-brown/12 border-t-2 border-t-gold bg-cream-soft p-6 min-[600px]:last:col-span-2 sm:p-7 md:last:col-span-1"
              >
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-[12px] font-semibold uppercase tracking-[0.08em] text-warm-brown">
                      {group.index} &middot; {group.eyebrow}
                    </span>
                    <div className="flex h-10 w-10 items-center justify-center rounded-[4px] border border-deep-brown/12 bg-white text-warm-brown">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                  </div>
                  <h3 className="mt-4 font-editorial text-2xl font-semibold leading-snug text-deep-brown">
                    {group.heading}
                  </h3>
                  <div className="mt-4 space-y-3 text-[15px] leading-[1.65] text-warm-brown">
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
