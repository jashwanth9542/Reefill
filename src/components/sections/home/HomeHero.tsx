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
      {/* Mobile & Tablet (<1024px): Unobstructed hero photograph above clear company story intro */}
      <div className="lg:hidden">
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-deep-brown min-[600px]:aspect-[16/9]">
          <Image
            src={heroImage.src}
            alt={heroImage.alt}
            fill
            priority
            sizes="100vw"
            className="object-cover object-[76%_20%]"
          />
        </div>
        <Container className="py-9 min-[600px]:py-12">
          <p className="inline-block border-l-2 border-gold pl-3 text-[13px] font-semibold uppercase tracking-[0.06em] text-gold">
            Reefill &middot; Local Food-Tech Network
          </p>
          <h1 className="mt-3.5 font-editorial text-[34px] font-semibold leading-[1.15] tracking-[-0.015em] text-cream min-[375px]:text-[36px] min-[600px]:text-[42px] md:text-[46px]">
            Connecting local food to your{" "}
            <em className="font-normal italic text-gold">everyday</em> life.
          </h1>
          <p className="mt-4 max-w-[48ch] text-base leading-[1.68] text-cream/90 min-[600px]:text-[17px]">
            Built by M/s. Dhanush Techno Systems for Visakhapatnam and
            Anakapalli — Reefill brings together local restaurants, delivery
            partners, and customers for honest food delivery and Self-Collect
            pickup at exact printed menu prices.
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

      {/* Laptop & Desktop (>=1024px): Wide split composition with unobstructed photography */}
      <div className="hidden lg:block">
        <Container className="py-10 xl:py-12">
          <div className="grid grid-cols-12 items-center gap-10 xl:gap-12">
            <div className="col-span-5 py-4">
              <p className="inline-block border-l-2 border-gold pl-3.5 text-[12.5px] font-semibold uppercase tracking-[0.08em] text-gold">
                Reefill &middot; Local Food-Tech Network
              </p>
              <h1 className="mt-4 font-editorial text-[46px] font-semibold leading-[1.06] tracking-[-0.015em] text-cream xl:text-[54px]">
                Connecting local food to your{" "}
                <em className="font-normal italic text-gold">everyday</em> life.
              </h1>
              <p className="mt-5 max-w-[44ch] text-[16.5px] leading-[1.62] text-cream/90 xl:text-[17.5px]">
                Built by M/s. Dhanush Techno Systems for Visakhapatnam and
                Anakapalli — Reefill brings together local restaurants, delivery
                partners, and customers for honest food delivery and
                Self-Collect pickup at exact printed menu prices.
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-4">
                <ActionLink href="/about" variant="gold">
                  Discover Our Story
                </ActionLink>
                <ActionLink href="/services" variant="outline-light">
                  Explore Services
                </ActionLink>
              </div>
            </div>

            <div className="col-span-7">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[4px] bg-deep-brown-ink ring-1 ring-gold/25">
                <Image
                  src={heroImage.src}
                  alt={heroImage.alt}
                  fill
                  priority
                  sizes="(min-width: 1280px) 740px, 58vw"
                  className="object-cover object-[72%_20%]"
                />
              </div>
            </div>
          </div>
        </Container>
      </div>

      {/* Anchored 3-pillar editorial strip grounding the opening section */}
      <div className="border-t border-gold/25 bg-deep-brown-ink">
        <Container>
          <ul className="grid grid-cols-1 divide-y divide-cream/10 min-[600px]:grid-cols-2 min-[600px]:divide-y-0 lg:grid-cols-3 lg:divide-x">
            {HERO_PILLARS.map((pillar, idx) => {
              const Icon = pillar.icon;
              const itemBorder =
                idx === 1
                  ? "min-[600px]:border-l min-[600px]:border-cream/10 lg:border-l-0"
                  : idx === 2
                    ? "min-[600px]:col-span-2 min-[600px]:border-t min-[600px]:border-cream/10 lg:col-span-1 lg:border-t-0"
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
                    className={`flex min-h-[44px] items-start justify-between gap-4 py-6 hover:bg-deep-brown/35 lg:py-5 ${linkPadding}`}
                  >
                    <div className="flex items-start gap-3.5">
                      <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-[4px] border border-gold/30 bg-deep-brown text-gold">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <div>
                        <p className="text-[12.5px] font-semibold uppercase tracking-[0.06em] text-gold sm:text-[12px]">
                          {pillar.index} &middot; {pillar.label}
                        </p>
                        <p className="mt-1.5 text-[15.5px] leading-[1.55] text-cream/90 lg:mt-1 lg:text-[14px] lg:leading-[1.45]">
                          {pillar.detail}
                        </p>
                      </div>
                    </div>
                    <ArrowRight
                      className="mt-1 h-4 w-4 shrink-0 text-gold/80"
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
