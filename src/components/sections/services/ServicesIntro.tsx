import { Container } from "@/components/layout/Container";
import { ActionLink } from "@/components/ui/ActionLink";
import { EditorialImage } from "@/components/ui/EditorialImage";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PREVIEW_IMAGES } from "@/lib/images";

export function ServicesIntro() {
  return (
    <section className="bg-cream py-8 min-[390px]:py-12 lg:py-16">
      <Container>
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <SectionHeading
              as="h1"
              eyebrow="Our Services · Visakhapatnam"
              heading="Food that fits your day."
              description="Serving Visakhapatnam & Anakapalli, Reefill connects customers directly with local restaurants at exact menu prices — zero inflated online markups — through Food Delivery, Self-Collect Pickup, and Integrated Restaurant POS."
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
            </div>
            <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-hairline pt-4">
              <ActionLink href="#restaurant-pos" variant="link">
                Integrated Restaurant POS
              </ActionLink>
              <ActionLink href="/explore" variant="link">
                Preview Food Discovery (Demo)
              </ActionLink>
            </div>
          </div>

          <div className="lg:col-span-6">
            <EditorialImage
              image={PREVIEW_IMAGES.servicesHero}
              aspectClass="aspect-[4/3]"
              sizes="(min-width: 1024px) 540px, calc(100vw - 32px)"
              priority
              showIllustrativeLabel
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
