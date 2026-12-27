import { Bike, ShoppingBag } from "lucide-react";
import { Container } from "@/components/layout/Container";
import {
  DeliveryRouteIllustration,
  SelfCollectCounterIllustration,
} from "@/components/ui/ReefillIllustrations";
import { SectionHeading } from "@/components/ui/SectionHeading";

const COMPARISON_ROWS = [
  {
    feature: "Menu Pricing",
    delivery: "Exact menu prices (no inflated markups).",
    collection: "Exact menu prices + additional Self-Collect savings.",
  },
  {
    feature: "Access Path",
    delivery: "Order in the Reefill mobile app across Vizag & Anakapalli.",
    collection: "Order ahead in the Reefill app and collect at the counter.",
  },
  {
    feature: "Kitchen & Rewards",
    delivery: "Eligible for in-app offers and integrated POS dispatch.",
    collection:
      "Synced with kitchen POS to keep takeaway counter handoffs fast.",
  },
] as const;

export function ServicesComparison() {
  return (
    <section
      id="comparison"
      className="scroll-mt-8 border-t border-hairline bg-cream py-10 md:py-14"
    >
      <Container>
        <SectionHeading
          eyebrow="At a glance"
          heading="Delivery vs Collection"
          description="Both services connect you directly with local kitchens at printed menu prices depending on your schedule."
        />

        {/* Compact side-by-side schematics */}
        <div className="mt-7 grid grid-cols-1 gap-5 md:grid-cols-2 lg:gap-8">
          <div className="rounded-[6px] border border-deep-brown/12 bg-white p-4 sm:p-5">
            <div className="mb-3 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <Bike className="h-4 w-4 text-gold" aria-hidden="true" />
                <h3 className="font-editorial text-lg font-semibold text-deep-brown">
                  Food Delivery &mdash; At Home or Work
                </h3>
              </div>
            </div>
            <DeliveryRouteIllustration />
          </div>

          <div className="rounded-[6px] border border-deep-brown/12 bg-white p-4 sm:p-5">
            <div className="mb-3 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <ShoppingBag className="h-4 w-4 text-gold" aria-hidden="true" />
                <h3 className="font-editorial text-lg font-semibold text-deep-brown">
                  Self-Collect &mdash; Nearby Pickup
                </h3>
              </div>
            </div>
            <SelfCollectCounterIllustration />
          </div>
        </div>

        {/* Non-repetitive decision summary table */}
        <div className="mt-7 overflow-hidden rounded-[6px] border border-deep-brown/15 bg-white">
          <div className="grid grid-cols-1 divide-y divide-hairline">
            <div className="hidden grid-cols-12 bg-deep-brown px-5 py-3 text-[12px] font-semibold uppercase tracking-[0.07em] text-gold-on-dark md:grid">
              <div className="col-span-3">Comparison</div>
              <div className="col-span-4">Food Delivery</div>
              <div className="col-span-5">Food Collection (Self-Collect)</div>
            </div>
            {COMPARISON_ROWS.map((row) => (
              <div
                key={row.feature}
                className="grid grid-cols-1 gap-2 px-5 py-4 md:grid-cols-12 md:items-baseline md:gap-4"
              >
                <div className="font-editorial text-[16px] font-semibold text-deep-brown md:col-span-3">
                  {row.feature}
                </div>
                <div className="text-[14.5px] leading-[1.55] text-warm-brown md:col-span-4">
                  <span className="font-semibold text-deep-brown md:hidden">
                    Delivery:{" "}
                  </span>
                  {row.delivery}
                </div>
                <div className="text-[14.5px] leading-[1.55] text-warm-brown md:col-span-5">
                  <span className="font-semibold text-deep-brown md:hidden">
                    Self-Collect:{" "}
                  </span>
                  {row.collection}
                </div>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
