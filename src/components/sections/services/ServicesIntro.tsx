import { Bike, Cpu, ShoppingBag } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { ActionLink } from "@/components/ui/ActionLink";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function ServicesIntro() {
  return (
    <section className="bg-cream py-14 min-[375px]:py-16 lg:py-20">
      <Container>
        <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <SectionHeading
              as="h1"
              eyebrow="Our services · Visakhapatnam & Anakapalli"
              heading="Food that fits your day."
              description="Reefill connects customers directly with local restaurants at exact menu prices — zero inflated online markups — through Food Delivery, Self-Collect Pickup, and Integrated Restaurant POS across Google Play Store (Android) and iOS."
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

          <div className="grid grid-cols-1 divide-y divide-hairline border-y border-hairline min-[600px]:grid-cols-3 min-[600px]:gap-4 min-[600px]:divide-y-0 min-[600px]:border-y-0 lg:col-span-6">
            <a
              href="#delivery"
              className="flex items-center justify-between gap-4 py-4 min-[600px]:block min-[600px]:rounded-[4px] min-[600px]:border min-[600px]:border-deep-brown/12 min-[600px]:bg-white min-[600px]:p-5 hover:border-gold"
            >
              <div className="flex items-center gap-3.5 min-[600px]:block">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[4px] border border-deep-brown/12 bg-white text-warm-brown min-[600px]:bg-cream">
                  <Bike className="h-4 w-4" aria-hidden="true" />
                </div>
                <div className="min-[600px]:mt-3">
                  <p className="text-[12px] font-semibold uppercase tracking-[0.06em] text-warm-brown">
                    01 &middot; Doorstep
                  </p>
                  <p className="mt-0.5 font-editorial text-lg font-semibold text-deep-brown">
                    Food Delivery
                  </p>
                </div>
              </div>
            </a>

            <a
              href="#collection"
              className="flex items-center justify-between gap-4 py-4 min-[600px]:block min-[600px]:rounded-[4px] min-[600px]:border min-[600px]:border-deep-brown/12 min-[600px]:bg-white min-[600px]:p-5 hover:border-gold"
            >
              <div className="flex items-center gap-3.5 min-[600px]:block">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[4px] border border-deep-brown/12 bg-white text-warm-brown min-[600px]:bg-cream">
                  <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                </div>
                <div className="min-[600px]:mt-3">
                  <p className="text-[12px] font-semibold uppercase tracking-[0.06em] text-warm-brown">
                    02 &middot; Counter
                  </p>
                  <p className="mt-0.5 font-editorial text-lg font-semibold text-deep-brown">
                    Self-Collect
                  </p>
                </div>
              </div>
            </a>

            <a
              href="#restaurant-pos"
              className="flex items-center justify-between gap-4 py-4 min-[600px]:block min-[600px]:rounded-[4px] min-[600px]:border min-[600px]:border-deep-brown/12 min-[600px]:bg-white min-[600px]:p-5 hover:border-gold"
            >
              <div className="flex items-center gap-3.5 min-[600px]:block">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[4px] border border-deep-brown/12 bg-white text-warm-brown min-[600px]:bg-cream">
                  <Cpu className="h-4 w-4" aria-hidden="true" />
                </div>
                <div className="min-[600px]:mt-3">
                  <p className="text-[12px] font-semibold uppercase tracking-[0.06em] text-warm-brown">
                    03 &middot; Kitchens
                  </p>
                  <p className="mt-0.5 font-editorial text-lg font-semibold text-deep-brown">
                    Restaurant POS
                  </p>
                </div>
              </div>
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
