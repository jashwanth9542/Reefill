import { Bike, Store } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { ActionLink } from "@/components/ui/ActionLink";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function PartnersCta() {
  return (
    <section className="border-t border-hairline bg-white py-14 md:py-20 lg:py-24">
      <Container>
        <div className="rounded-[6px] border border-gold/30 bg-deep-brown p-6 text-cream shadow-sm sm:p-10 lg:p-12">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6">
              <SectionHeading
                eyebrow="Start a conversation"
                heading="Let’s build something together."
                tone="light"
                description="Choose the enquiry track that matches your role — whether you run an independent kitchen or deliver across your local neighbourhood."
              />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-6">
              <div className="flex flex-col justify-between rounded-[4px] border border-cream/15 bg-deep-brown-ink/45 p-5">
                <div>
                  <div className="inline-flex h-9 w-9 items-center justify-center rounded-[4px] border border-gold/35 bg-deep-brown text-gold">
                    <Store className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <h3 className="mt-3 font-editorial text-xl font-semibold text-cream">
                    For kitchens
                  </h3>
                  <p className="mt-1.5 text-[14px] leading-[1.55] text-cream/80">
                    Connect your restaurant with delivery and collection guests.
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

              <div className="flex flex-col justify-between rounded-[4px] border border-cream/15 bg-deep-brown-ink/45 p-5">
                <div>
                  <div className="inline-flex h-9 w-9 items-center justify-center rounded-[4px] border border-gold/35 bg-deep-brown text-gold">
                    <Bike className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <h3 className="mt-3 font-editorial text-xl font-semibold text-cream">
                    For riders
                  </h3>
                  <p className="mt-1.5 text-[14px] leading-[1.55] text-cream/80">
                    Enquire about delivering meals across local neighbourhoods.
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
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
