import Image from "next/image";
import { ArrowRight, Bike, ShoppingBag, Store } from "lucide-react";
import Link from "next/link";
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
    <section className="relative bg-deep-brown text-cream">
      {/* Mobile & Tablet art-directed layout: clean crop on top, readable Deep Brown copy panel below */}
      <div className="lg:hidden">
        <div className="relative aspect-[4/3] w-full overflow-hidden bg-deep-brown min-[600px]:aspect-[16/9]">
          <Image
            src={heroImage.src}
            alt={heroImage.alt}
            fill
            priority
            sizes="100vw"
            className="object-cover object-[70%_center]"
          />
        </div>
        <Container className="py-10 min-[600px]:py-12">
          <p className="inline-block border-l-2 border-gold pl-3 text-[12.5px] font-semibold uppercase tracking-[0.1em] text-gold">
            Food &middot; People &middot; Local Kitchens
          </p>
          <h1 className="mt-3.5 font-editorial text-[34px] font-semibold leading-[1.13] tracking-[-0.015em] text-cream sm:text-[42px] md:text-[48px]">
            Connecting local food to your{" "}
            <em className="font-normal italic text-gold">everyday</em> life.
          </h1>
          <p className="mt-4 max-w-[48ch] text-base leading-[1.6] text-cream/90 min-[600px]:text-[17px]">
            Built by M/s. Dhanush Techno Systems for Visakhapatnam and
            Anakapalli — bringing you exact menu prices, honest food delivery,
            and Self-Collect pickup with zero hidden markups.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-3.5">
            <ActionLink href="/about" variant="gold">
              Discover Our Story
            </ActionLink>
            <ActionLink href="/services" variant="outline-light">
              Our Services
            </ActionLink>
          </div>
        </Container>
      </div>

      {/* Desktop full-bleed documentary hero */}
      <div className="relative hidden min-h-[540px] items-center lg:flex xl:min-h-[560px]">
        <Image
          src={heroImage.src}
          alt={heroImage.alt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-[72%_center]"
        />
        {/* Delicate left-edge readability scrim preserving warm wood and natural daylight */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#1E0B04]/82 via-[#1E0B04]/45 via-42% to-transparent"
        />

        <Container className="relative z-10 py-14 lg:py-16">
          <div className="max-w-[540px]">
            <p className="inline-block border-l-2 border-gold pl-3.5 text-[13px] font-semibold uppercase tracking-[0.1em] text-gold">
              Food &middot; People &middot; Local Kitchens
            </p>
            <h1 className="mt-4 font-editorial text-[52px] font-semibold leading-[1.06] tracking-[-0.015em] text-cream xl:text-[60px]">
              Connecting local food to your{" "}
              <em className="font-normal italic text-gold">everyday</em> life.
            </h1>
            <p className="mt-5 max-w-[46ch] text-[17px] leading-[1.6] text-cream/95 xl:text-[18px]">
              Built by M/s. Dhanush Techno Systems for Visakhapatnam and
              Anakapalli — bringing you exact menu prices, honest food delivery,
              and Self-Collect pickup with zero hidden markups.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <ActionLink href="/about" variant="gold">
                Discover Our Story
              </ActionLink>
              <ActionLink href="/services" variant="outline-light">
                Explore Services
              </ActionLink>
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
                    className={`flex min-h-[44px] items-start justify-between gap-4 py-5 hover:bg-deep-brown/35 ${linkPadding}`}
                  >
                    <div className="flex items-start gap-3.5">
                      <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-[4px] border border-gold/30 bg-deep-brown text-gold">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <div>
                        <p className="text-[11.5px] font-semibold uppercase tracking-[0.08em] text-gold">
                          {pillar.index} &middot; {pillar.label}
                        </p>
                        <p className="mt-1 text-[14px] leading-[1.45] text-cream/85">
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
