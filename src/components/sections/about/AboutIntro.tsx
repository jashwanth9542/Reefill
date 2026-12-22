import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { ActionLink } from "@/components/ui/ActionLink";
import { EditorialImage } from "@/components/ui/EditorialImage";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { VERIFIED_APP_LINKS } from "@/lib/content";
import { PREVIEW_IMAGES } from "@/lib/images";

export function AboutIntro() {
  return (
    <section className="bg-cream py-12 md:py-16 lg:py-20">
      <Container>
        <div className="max-w-[66ch]">
          <SectionHeading
            as="h1"
            eyebrow="About Us · M/s. Dhanush Techno Systems"
            heading="Vizag’s Own Food Ordering Platform — Honest Prices, Happy Kitchens."
            description="Built by M/s. Dhanush Techno Systems, Reefill connects Visakhapatnam and Anakapalli directly to their favorite local restaurants at honest prices—with zero hidden markups and fair margins for restaurant partners."
          />

          <div className="mt-7 flex flex-wrap items-center gap-3.5">
            <a
              href={VERIFIED_APP_LINKS.websiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-[4px] border border-gold bg-gold px-6 py-3 text-[15px] font-semibold tracking-[0.01em] text-deep-brown-ink transition-colors duration-150 hover:border-gold-hover hover:bg-gold-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
            >
              <span>Order Now</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <ActionLink href="/partners" variant="outline">
              Partner With Us
            </ActionLink>
            <ActionLink href="#our-mission" variant="link">
              Our Mission
            </ActionLink>
          </div>
        </div>

        <div className="mt-10">
          <EditorialImage
            image={PREVIEW_IMAGES.restaurantInterior}
            aspectClass="aspect-[16/9]"
            sizes="(min-width: 1200px) 1072px, 100vw"
            priority
          />
        </div>
      </Container>
    </section>
  );
}
