import { Container } from "@/components/layout/Container";
import { ActionLink } from "@/components/ui/ActionLink";
import { EditorialImage } from "@/components/ui/EditorialImage";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PREVIEW_IMAGES } from "@/lib/images";

export function ServicesIntro() {
  return (
    <section className="bg-deep-brown py-12 text-cream min-[375px]:py-16 lg:py-20">
      <Container>
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <SectionHeading
              as="h1"
              eyebrow="Our services · Visakhapatnam & Anakapalli"
              heading="Food that fits your day."
              tone="light"
              description="Reefill connects customers directly with local restaurants at exact menu prices — zero inflated online markups — through Food Delivery, Self-Collect Pickup, and Integrated Restaurant POS."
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
                variant="outline-light"
                className="w-full min-[460px]:w-auto"
              >
                Self-Collect
              </ActionLink>
              <a
                href="#restaurant-pos"
                className="inline-flex min-h-[44px] items-center justify-center px-2 py-2 text-[15px] font-semibold text-gold underline decoration-gold/60 underline-offset-4 hover:text-cream min-[460px]:justify-start"
              >
                Restaurant POS
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <EditorialImage
              image={PREVIEW_IMAGES.servicesHero}
              aspectClass="aspect-[4/3]"
              sizes="(min-width: 1024px) 560px, 100vw"
              priority
              className="[&>div]:ring-gold/30"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
