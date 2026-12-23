import { ArrowDownRight } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { ActionLink } from "@/components/ui/ActionLink";
import { EditorialImage } from "@/components/ui/EditorialImage";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PREVIEW_IMAGES } from "@/lib/images";

const PARTNER_OVERVIEW_TRACKS = [
  {
    href: "#restaurants",
    index: "01 · Kitchens",
    title: "Restaurant Partners",
    detail: "0% commission campaign & integrated POS",
  },
  {
    href: "#delivery-partners",
    index: "02 · Riders",
    title: "Delivery Partners",
    detail: "Local neighbourhood rider coordination",
  },
  {
    href: "#district-partner",
    index: "03 · Districts",
    title: "District Level Partner",
    detail: "Lead city & town expansion with Reefill",
  },
] as const;

export function PartnersHero() {
  return (
    <section className="bg-cream-soft py-12 md:py-16 lg:py-20">
      <Container>
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:order-2 lg:col-span-6">
            <SectionHeading
              as="h1"
              eyebrow="Partner with us · M/s. Dhanush Techno Systems"
              heading="Good food brings people together."
              description="Reefill partners with independent kitchens through low-to-zero commissions and integrated POS tech, coordinates local delivery riders across Visakhapatnam and Anakapalli, and empowers District Level Partners to expand fair food tech into new districts."
            />
            <div className="mt-7 grid grid-cols-1 gap-3 min-[460px]:flex min-[460px]:flex-wrap min-[460px]:items-center min-[460px]:gap-3.5">
              <ActionLink
                href="#restaurants"
                variant="brown"
                className="w-full min-[460px]:w-auto"
              >
                For Restaurant Partners
              </ActionLink>
              <ActionLink
                href="#delivery-partners"
                variant="outline"
                className="w-full min-[460px]:w-auto"
              >
                For Delivery Partners
              </ActionLink>
              <ActionLink href="/district-level-partner" variant="link">
                District Level Partner
              </ActionLink>
            </div>
          </div>

          <div className="lg:order-1 lg:col-span-6">
            <EditorialImage
              image={PREVIEW_IMAGES.restaurantTeam}
              aspectClass="aspect-[4/3]"
              sizes="(min-width: 1024px) 540px, 100vw"
              priority
            />
          </div>
        </div>

        {/* 3-track partnership index strip */}
        <div className="mt-10 overflow-hidden rounded-[6px] border border-deep-brown/12 bg-white shadow-xs lg:mt-12">
          <div className="grid grid-cols-1 divide-y divide-hairline md:grid-cols-3 md:divide-x md:divide-y-0">
            {PARTNER_OVERVIEW_TRACKS.map((track) => (
              <a
                key={track.href}
                href={track.href}
                className="flex min-h-[64px] items-center justify-between gap-4 px-5 py-4 hover:bg-cream-soft sm:px-6"
              >
                <div>
                  <p className="text-[11.5px] font-semibold uppercase tracking-[0.07em] text-warm-brown">
                    {track.index}
                  </p>
                  <p className="mt-0.5 font-editorial text-lg font-semibold text-deep-brown">
                    {track.title}
                  </p>
                  <p className="mt-0.5 text-[14px] text-warm-brown">
                    {track.detail}
                  </p>
                </div>
                <ArrowDownRight
                  className="h-4 w-4 shrink-0 text-gold"
                  aria-hidden="true"
                />
              </a>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
