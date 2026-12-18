import { Bike, ShoppingBag } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { ActionLink } from "@/components/ui/ActionLink";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function ServicesIntro() {
  return (
    <section className="bg-cream py-12 md:py-16 lg:py-20">
      <Container>
        <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <SectionHeading
              as="h1"
              eyebrow="Our services"
              heading="Food that fits your day."
              description="Reefill offers two straightforward ways to enjoy meals from participating local kitchens through our mobile application — delivered to your doorstep or ready for collection at the restaurant counter."
            />
            <div className="mt-7 flex flex-wrap gap-4">
              <ActionLink href="#delivery" variant="gold">
                Food Delivery
              </ActionLink>
              <ActionLink href="#collection" variant="outline">
                Food Collection
              </ActionLink>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-5">
            <a
              href="#delivery"
              className="rounded-[4px] border border-deep-brown/12 bg-white p-5 transition-colors duration-150 hover:border-gold"
            >
              <div className="flex h-9 w-9 items-center justify-center rounded-[4px] border border-deep-brown/12 bg-cream text-warm-brown">
                <Bike className="h-4 w-4" aria-hidden="true" />
              </div>
              <p className="mt-3 text-[12px] font-semibold uppercase tracking-[0.08em] text-warm-brown">
                01 &middot; Doorstep
              </p>
              <p className="mt-1 font-editorial text-lg font-semibold text-deep-brown">
                Food Delivery
              </p>
            </a>

            <a
              href="#collection"
              className="rounded-[4px] border border-deep-brown/12 bg-white p-5 transition-colors duration-150 hover:border-gold"
            >
              <div className="flex h-9 w-9 items-center justify-center rounded-[4px] border border-deep-brown/12 bg-cream text-warm-brown">
                <ShoppingBag className="h-4 w-4" aria-hidden="true" />
              </div>
              <p className="mt-3 text-[12px] font-semibold uppercase tracking-[0.08em] text-warm-brown">
                02 &middot; Counter
              </p>
              <p className="mt-1 font-editorial text-lg font-semibold text-deep-brown">
                Food Collection
              </p>
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
