import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { ActionLink } from "@/components/ui/ActionLink";
import { EditorialImage } from "@/components/ui/EditorialImage";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { VERIFIED_APP_LINKS } from "@/lib/content";
import { PREVIEW_IMAGES } from "@/lib/images";

export function AboutIntro() {
  const introImage = PREVIEW_IMAGES.restaurantInterior;

  return (
    <section className="overflow-x-hidden bg-cream py-8 min-[375px]:py-10 lg:py-16">
      <Container>
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="order-2 pt-1 lg:order-1 lg:col-span-5 lg:pt-0">
            <SectionHeading
              as="h1"
              eyebrow="About Us · M/s. Dhanush Techno Systems"
              heading="Vizag’s Own Food Ordering Platform — Honest Prices, Happy Kitchens."
              description="Built by M/s. Dhanush Techno Systems, Reefill connects Visakhapatnam and Anakapalli directly to their favorite local restaurants at honest prices—with zero hidden markups and fair margins for restaurant partners."
            />

            <div className="mt-7 grid grid-cols-1 gap-3.5 min-[460px]:flex min-[460px]:flex-wrap min-[460px]:items-center min-[460px]:gap-4">
              <a
                href={VERIFIED_APP_LINKS.websiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-[4px] border border-gold bg-gold px-6 py-3 text-[15.5px] font-semibold tracking-[0.01em] text-deep-brown-ink hover:border-gold-hover hover:bg-gold-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold min-[460px]:min-h-[44px] min-[460px]:w-auto min-[460px]:text-[15px]"
              >
                <span>Order Now</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <ActionLink
                href="/partners"
                variant="outline"
                className="w-full min-[460px]:w-auto"
              >
                Partner With Us
              </ActionLink>
              <ActionLink href="/mission" variant="link">
                Our Mission
              </ActionLink>
            </div>
          </div>

          <div className="order-1 -mx-4 min-[375px]:-mx-6 md:mx-0 lg:order-2 lg:col-span-7">
            <EditorialImage
              image={introImage}
              aspectClass="aspect-[16/10]"
              sizes="(min-width: 1200px) 660px, (min-width: 1024px) 56vw, 100vw"
              priority
              className="[&>div]:rounded-none [&>div]:ring-0 md:[&>div]:rounded-[6px] md:[&>div]:ring-1"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
