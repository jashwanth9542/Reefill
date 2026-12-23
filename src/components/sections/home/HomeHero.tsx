import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Bike, ShoppingBag, Store } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { ActionLink } from "@/components/ui/ActionLink";
import { PREVIEW_IMAGES } from "@/lib/images";

const HERO_PILLARS = [
  {
    index: "01",
    label: "Exact Menu Prices",
    detail: "Pay printed dine-in menu prices with zero online markups",
    href: "/services#delivery",
    icon: Bike,
  },
  {
    index: "02",
    label: "Self-Collect Pickup",
    detail: "Skip the wait at the restaurant counter and save more",
    href: "/services#collection",
    icon: ShoppingBag,
  },
  {
    index: "03",
    label: "Merchant-First Network",
    detail: "Low-to-zero commission partnerships & integrated kitchen POS",
    href: "/partners",
    icon: Store,
  },
] as const;

export function HomeHero() {
  const heroImage = PREVIEW_IMAGES.heroHandoff;

  return (
    <section className="bg-deep-brown text-cream">
      {/* Mobile & Tablet (<1024px): Unobstructed sunlit doorway handoff stacked above crisp espresso panel */}
      <div className="lg:hidden">
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-deep-brown-ink min-[600px]:aspect-[16/9]">
          <Image
            src={heroImage.src}
            alt={heroImage.alt}
            fill
            priority
            sizes="100vw"
            className="object-cover object-[64%_20%]"
          />
        </div>
        <div className="h-[3px] w-full bg-gold" aria-hidden="true" />
        <Container className="py-8 min-[375px]:py-9 min-[600px]:py-12">
          <p className="inline-block border-l-2 border-gold pl-3 text-[12.5px] font-semibold uppercase tracking-[0.07em] text-gold">
            Reefill &middot; Visakhapatnam &amp; Anakapalli
          </p>
          <h1 className="mt-3.5 font-editorial text-[34px] font-semibold leading-[1.12] tracking-[-0.015em] text-cream min-[375px]:text-[38px] min-[600px]:text-[44px] md:text-[48px]">
            Connecting local food to your{" "}
            <em className="font-normal italic text-gold">everyday</em> life.
          </h1>
          <p className="mt-4 max-w-[46ch] text-base leading-[1.68] text-cream/90 min-[600px]:text-[17px]">
            Built by M/s. Dhanush Techno Systems — Reefill connects local
            restaurants, delivery partners, and customers for honest food
            delivery and Self-Collect pickup at exact printed menu prices.
          </p>
          <div className="mt-7 grid grid-cols-1 gap-3.5 min-[460px]:flex min-[460px]:flex-wrap min-[460px]:items-center">
            <ActionLink
              href="/about"
              variant="gold"
              className="w-full min-[460px]:w-auto"
            >
              Discover Our Story
            </ActionLink>
            <ActionLink
              href="/services"
              variant="outline-light"
              className="w-full min-[460px]:w-auto"
            >
              Explore Services
            </ActionLink>
          </div>
        </Container>
      </div>

      {/* Laptop & Desktop (>=1024px): Architectural Full-Height Espresso & Edge-to-Edge Photography Split */}
      <div className="hidden lg:block">
        <div className="mx-auto grid max-w-[1920px] grid-cols-12">
          <div className="col-span-5 flex flex-col justify-center bg-deep-brown py-14 pl-10 pr-8 xl:py-16 xl:pl-[max(2.5rem,calc((100vw-1220px)/2+2.5rem))] xl:pr-12">
            <div className="max-w-[460px]">
              <p className="inline-block border-l-2 border-gold pl-3.5 text-[12.5px] font-semibold uppercase tracking-[0.08em] text-gold">
                Reefill &middot; Local Food-Tech Network
              </p>
              <h1 className="mt-4 font-editorial text-[50px] font-semibold leading-[1.04] tracking-[-0.02em] text-cream xl:text-[58px]">
                Connecting local food to your{" "}
                <em className="font-normal italic text-gold">everyday</em> life.
              </h1>
              <p className="mt-5 max-w-[42ch] text-[16.5px] leading-[1.66] text-cream/90 xl:text-[17.5px]">
                Built by M/s. Dhanush Techno Systems — Reefill connects local
                restaurants, delivery partners, and customers for honest food
                delivery and Self-Collect pickup at exact printed menu prices.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <ActionLink href="/about" variant="gold">
                  Discover Our Story
                </ActionLink>
                <ActionLink href="/services" variant="outline-light">
                  Explore Services
                </ActionLink>
              </div>
              <p className="mt-8 border-t border-cream/15 pt-5 text-[13px] font-medium tracking-[0.02em] text-cream/75">
                Exact dine-in menu prices &middot; Zero hidden online markups
              </p>
            </div>
          </div>

          <div className="relative col-span-7 min-h-[540px] bg-deep-brown-ink xl:min-h-[600px]">
            <Image
              src={heroImage.src}
              alt={heroImage.alt}
              fill
              priority
              sizes="58vw"
              className="object-cover object-[64%_18%]"
            />
          </div>
        </div>
      </div>

      {/* Crisp warm-cream 3-pillar strip grounding the hero cleanly */}
      <div className="border-y border-hairline bg-cream text-deep-brown">
        <Container>
          <ul className="grid grid-cols-1 divide-y divide-hairline min-[600px]:grid-cols-2 min-[600px]:divide-y-0 lg:grid-cols-3 lg:divide-x">
            {HERO_PILLARS.map((pillar, idx) => {
              const Icon = pillar.icon;
              const itemBorder =
                idx === 1
                  ? "min-[600px]:border-l min-[600px]:border-hairline lg:border-l-0"
                  : idx === 2
                    ? "min-[600px]:col-span-2 min-[600px]:border-t min-[600px]:border-hairline lg:col-span-1 lg:border-t-0"
                    : "";
              const linkPadding =
                idx === 0
                  ? "min-[600px]:pr-5 lg:pl-0 lg:pr-6"
                  : idx === 1
                    ? "min-[600px]:pl-5 lg:px-6"
                    : "min-[600px]:px-0 lg:pl-6 lg:pr-0";

              return (
                <li key={pillar.index} className={itemBorder}>
                  <Link
                    href={pillar.href}
                    className={`flex min-h-[44px] items-start justify-between gap-4 py-6 hover:bg-cream-soft lg:py-5 ${linkPadding}`}
                  >
                    <div className="flex items-start gap-3.5">
                      <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-[4px] border border-deep-brown/15 bg-white text-warm-brown">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <div>
                        <p className="text-[12.5px] font-semibold uppercase tracking-[0.06em] text-warm-brown sm:text-[12px]">
                          {pillar.index} &middot; {pillar.label}
                        </p>
                        <p className="mt-1.5 text-[15.5px] leading-[1.55] text-deep-brown lg:mt-1 lg:text-[14px] lg:leading-[1.45]">
                          {pillar.detail}
                        </p>
                      </div>
                    </div>
                    <ArrowRight
                      className="mt-1 h-4 w-4 shrink-0 text-gold"
                      aria-hidden="true"
                    />
                  </Link>
                </li>
              );
            })}
          </ul>
        </Container>
      </div>
    </section>
  );
}
