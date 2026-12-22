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
        label: "Menu pricing",
        value:
          "Exact menu prices — you pay what is printed on the restaurant’s menu card with zero hidden markups.",
      },
      {
        label: "How you access it",
        value:
          "Order directly on Google Play Store (Android), iOS, or www.reefill.in across Visakhapatnam & Anakapalli.",
      },
      {
        label: "Everyday rewards",
        value:
          "Includes 50% OFF your first order, the 6th-order free average loyalty reward, and Refer & Earn wallet credits.",
      },
    ],
  },
  {
    title: "Food Collection (Self-Collect)",
    context: "Skip the wait · Counter pickup",
    icon: ShoppingBag,
    points: [
      {
        label: "Menu pricing",
        value:
          "Exact printed restaurant menu prices with additional Self-Collect savings when picking up in person.",
      },
      {
        label: "How you access it",
        value:
          "Place your order ahead via Android, iOS, or www.reefill.in and collect straight from the counter.",
      },
      {
        label: "All-in-one restaurant tech",
        value:
          "Backed by Reefill’s integrated Point of Sale (POS) management so kitchens prepare and hand off smoothly.",
      },
    ],
  },
] as const;

const EVERYDAY_SITUATIONS = [
  {
    moment: "50% OFF Your First Order",
    detail:
      "Welcome to a smarter way to eat across Visakhapatnam and Anakapalli with honest menu pricing from day one.",
  },
  {
    moment: "6th-Order Loyalty Reward",
    detail:
      "Order 5 times on Reefill and receive the average amount of those 5 orders free on your 6th order.",
  },
  {
    moment: "Refer & Earn + Wallet Credits",
    detail:
      "Share Vizag’s own food app with friends and family to unlock extra wallet credits on every meal.",
  },
] as const;

export function ServicesComparison() {
  return (
    <section
      id="comparison"
      className="scroll-mt-8 border-t border-hairline bg-cream py-14 md:py-20"
    >
      <Container>
        <SectionHeading
          eyebrow="Everyday routines"
          heading="Delivery vs Collection"
          description="Both options connect you to the same local kitchens through the Reefill app, giving you flexibility depending on your day."
        />

        <div className="mt-10 grid grid-cols-1 gap-8 min-[600px]:grid-cols-2 lg:gap-10">
          {COMPARISON_OPTIONS.map((option) => {
            const Icon = option.icon;
            return (
              <div
                key={option.title}
                className="rounded-[6px] border border-deep-brown/12 bg-white p-6 hover:border-gold sm:p-8"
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
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[4px] border border-deep-brown/15 bg-cream text-warm-brown">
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

        {/* Everyday situations informational row */}
        <div className="mt-8 grid grid-cols-1 gap-4 min-[600px]:grid-cols-2 md:grid-cols-3 lg:gap-6">
          {EVERYDAY_SITUATIONS.map((item) => (
            <div
              key={item.moment}
              className="rounded-[4px] border border-deep-brown/10 bg-cream-soft p-5 min-[600px]:last:col-span-2 sm:p-6 md:last:col-span-1"
            >
              <div className="mb-3 h-[2px] w-7 bg-gold" aria-hidden="true" />
              <h3 className="font-editorial text-lg font-semibold text-deep-brown">
                {item.moment}
              </h3>
              <p className="mt-2 text-[14.5px] leading-[1.6] text-warm-brown">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
