import { Bike, ShoppingBag } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

const COMPARISON_OPTIONS = [
  {
    title: "Food Delivery",
    context: "At home or at work",
    icon: Bike,
    points: [
      {
        label: "How it reaches you",
        value:
          "A Reefill delivery partner collects the prepared meal from the restaurant and brings it to your door.",
      },
      {
        label: "Where you arrange it",
        value: "Selected inside the Reefill mobile application.",
      },
      {
        label: "Best suited for",
        value:
          "Evenings in, shared meals at home, or busy days when stepping out is inconvenient.",
      },
    ],
  },
  {
    title: "Food Collection",
    context: "On your way",
    icon: ShoppingBag,
    points: [
      {
        label: "How it reaches you",
        value:
          "You collect your prepared food parcel directly from the participating restaurant counter.",
      },
      {
        label: "Where you arrange it",
        value: "Selected inside the Reefill mobile application.",
      },
      {
        label: "Best suited for",
        value:
          "Neighbourhood walks, commutes, and moments when you are already nearby.",
      },
    ],
  },
] as const;

export function ServicesComparison() {
  return (
    <section className="bg-white py-14 md:py-20">
      <Container>
        <SectionHeading
          eyebrow="At a glance"
          heading="Delivery vs Collection"
          description="Both options connect you to the same local kitchens through the Reefill app, giving you flexibility depending on your day."
        />

        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2 lg:gap-10">
          {COMPARISON_OPTIONS.map((option) => {
            const Icon = option.icon;
            return (
              <div
                key={option.title}
                className="rounded-[4px] border border-deep-brown/12 bg-cream-soft p-6 transition-colors duration-150 hover:border-gold sm:p-8"
              >
                <div className="flex items-center justify-between gap-4 border-b border-hairline pb-5">
                  <div>
                    <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-warm-brown">
                      {option.context}
                    </p>
                    <h3 className="mt-1 font-editorial text-2xl font-semibold text-deep-brown">
                      {option.title}
                    </h3>
                  </div>
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[4px] border border-deep-brown/15 bg-white text-warm-brown">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                </div>

                <dl className="mt-6 space-y-5">
                  {option.points.map((point) => (
                    <div key={point.label}>
                      <dt className="text-[14px] font-semibold text-deep-brown">
                        {point.label}
                      </dt>
                      <dd className="mt-1 text-[15px] leading-[1.6] text-warm-brown">
                        {point.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
