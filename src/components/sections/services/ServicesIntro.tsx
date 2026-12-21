import { ArrowDownRight, Bike, ShoppingBag } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function ServicesIntro() {
  return (
    <section className="border-b border-hairline bg-cream py-10 md:py-14 lg:py-16">
      <Container>
        <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <div className="border-l-2 border-gold pl-4">
              <p className="text-[13px] font-semibold uppercase tracking-[0.1em] text-warm-brown">
                Our services
              </p>
            </div>
            <SectionHeading
              as="h1"
              heading={
                <>
                  Food that fits your{" "}
                  <em className="font-normal italic">everyday</em> life.
                </>
              }
              description="Reefill connects you with participating local kitchens through our mobile application — giving you a clear choice between food delivery to your door and counter collection on your way."
              className="mt-3"
            />
          </div>

          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:col-span-5">
            <a
              href="#delivery"
              className="group flex min-h-[44px] flex-col justify-between rounded-[6px] border border-deep-brown/12 bg-white p-5 transition-colors duration-150 hover:border-gold"
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-[4px] border border-deep-brown/12 bg-cream text-warm-brown">
                  <Bike className="h-4 w-4" aria-hidden="true" />
                </div>
                <ArrowDownRight
                  className="h-4 w-4 text-warm-brown transition-transform duration-150 group-hover:translate-x-0.5 group-hover:translate-y-0.5 motion-reduce:transform-none"
                  aria-hidden="true"
                />
              </div>
              <div className="mt-4">
                <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-warm-brown">
                  01 &middot; Doorstep
                </p>
                <p className="mt-1 font-editorial text-xl font-semibold text-deep-brown">
                  Food Delivery
                </p>
              </div>
            </a>

            <a
              href="#collection"
              className="group flex min-h-[44px] flex-col justify-between rounded-[6px] border border-deep-brown/12 bg-white p-5 transition-colors duration-150 hover:border-gold"
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-[4px] border border-deep-brown/12 bg-cream text-warm-brown">
                  <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                </div>
                <ArrowDownRight
                  className="h-4 w-4 text-warm-brown transition-transform duration-150 group-hover:translate-x-0.5 group-hover:translate-y-0.5 motion-reduce:transform-none"
                  aria-hidden="true"
                />
              </div>
              <div className="mt-4">
                <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-warm-brown">
                  02 &middot; Counter
                </p>
                <p className="mt-1 font-editorial text-xl font-semibold text-deep-brown">
                  Food Collection
                </p>
              </div>
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
