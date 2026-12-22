import { Bike, Compass, Store } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { ActionLink } from "@/components/ui/ActionLink";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function PartnersCta() {
  return (
    <section className="border-t border-hairline bg-cream-soft py-14 md:py-20 lg:py-24">
      <Container>
        <div className="rounded-[6px] border border-gold/30 bg-deep-brown p-6 text-cream shadow-sm sm:p-10 lg:p-12">
          <div className="max-w-[62ch]">
            <SectionHeading
              eyebrow="Start a conversation"
              heading="Let’s build something together."
              tone="light"
              description="Choose the partnership track that matches your role — restaurant, delivery partner, or District Level Partner."
            />
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 min-[600px]:grid-cols-2 lg:grid-cols-3 lg:gap-5">
            <div className="flex flex-col justify-between rounded-[4px] border border-cream/15 bg-deep-brown-ink/45 p-5 sm:p-6">
              <div>
                <div className="inline-flex h-9 w-9 items-center justify-center rounded-[4px] border border-gold/35 bg-deep-brown text-gold">
                  <Store className="h-4 w-4" aria-hidden="true" />
                </div>
                <h3 className="mt-3 font-editorial text-xl font-semibold text-cream">
                  For kitchens
                </h3>
                <p className="mt-1.5 text-[14.5px] leading-[1.55] text-cream/80">
                  Low-to-zero commission partnerships (0% campaign) and
                  integrated POS management.
                </p>
              </div>
              <div className="mt-5">
                <ActionLink
                  href="/contact?type=restaurant"
                  variant="gold"
                  className="w-full"
                >
                  Restaurant partnerships
                </ActionLink>
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-[4px] border border-cream/15 bg-deep-brown-ink/45 p-5 sm:p-6">
              <div>
                <div className="inline-flex h-9 w-9 items-center justify-center rounded-[4px] border border-gold/35 bg-deep-brown text-gold">
                  <Bike className="h-4 w-4" aria-hidden="true" />
                </div>
                <h3 className="mt-3 font-editorial text-xl font-semibold text-cream">
                  For riders
                </h3>
                <p className="mt-1.5 text-[14.5px] leading-[1.55] text-cream/80">
                  Enquire about delivering meals across Visakhapatnam,
                  Anakapalli, and partner towns.
                </p>
              </div>
              <div className="mt-5">
                <ActionLink
                  href="/contact?type=delivery"
                  variant="outline-light"
                  className="w-full"
                >
                  Delivery partnerships
                </ActionLink>
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-[4px] border border-cream/15 bg-deep-brown-ink/45 p-5 min-[600px]:col-span-2 sm:p-6 lg:col-span-1">
              <div>
                <div className="inline-flex h-9 w-9 items-center justify-center rounded-[4px] border border-gold/35 bg-deep-brown text-gold">
                  <Compass className="h-4 w-4" aria-hidden="true" />
                </div>
                <h3 className="mt-3 font-editorial text-xl font-semibold text-cream">
                  For districts (DLP)
                </h3>
                <p className="mt-1.5 text-[14.5px] leading-[1.55] text-cream/80">
                  Launch and lead Reefill in your district with the M/s. Dhanush
                  Techno Systems Expansion Desk.
                </p>
              </div>
              <div className="mt-5">
                <ActionLink
                  href="/district-level-partner"
                  variant="outline-light"
                  className="w-full"
                >
                  District Level Partner
                </ActionLink>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
