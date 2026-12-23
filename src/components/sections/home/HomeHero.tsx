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
      {/* Mobile & Tablet (<1024px): Unobstructed full-bleed doorway photograph framed above deep-brown copy */}
      <div className="lg:hidden">
        <div className="relative aspect-[4/3] w-full overflow-hidden bg-deep-brown-ink min-[600px]:aspect-[16/10]">
          <Image
            src={heroImage.src}
            alt={heroImage.alt}
            fill
            priority
            sizes="100vw"
            className="object-cover object-[78%_18%]"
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
          <p className="mt-4 max-w-[46ch] text-base leading-[1.66] text-cream/90 min-[600px]:text-[17px]">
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

      {/* Laptop & Desktop (>=1024px): Edge-to-edge architectural photographic hero with high-contrast espresso scrim */}
      <div className="relative hidden min-h-[540px] items-center overflow-hidden bg-deep-brown-ink lg:flex xl:min-h-[600px] 2xl:min-h-[640px]">
        <Image
          src={heroImage.src}
          alt={heroImage.alt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-[70%_18%]"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,#3D1708_0%,rgba(61,23,8,0.93)_34%,rgba(85,34,15,0.72)_47%,rgba(85,34,15,0.16)_63%,rgba(85,34,15,0)_80%)]"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-deep-brown-ink/45 to-transparent"
          aria-hidden="true"
        />

        <Container className="relative z-10 py-14 xl:py-16">
          <div className="max-w-[540px] xl:max-w-[580px]">
            <p className="inline-block border-l-2 border-gold pl-3.5 text-[12.5px] font-semibold uppercase tracking-[0.08em] text-gold">
              Reefill &middot; Visakhapatnam &amp; Anakapalli
            </p>
            <h1 className="mt-4 font-editorial text-[52px] font-semibold leading-[1.04] tracking-[-0.018em] text-cream xl:text-[60px] 2xl:text-[64px]">
              Connecting local food to your{" "}
              <em className="font-normal italic text-gold">everyday</em> life.
            </h1>
            <p className="mt-5 max-w-[44ch] text-[17px] leading-[1.64] text-cream/92 xl:text-[18px]">
              Built by M/s. Dhanush Techno Systems — Reefill connects local
              restaurants, delivery partners, and customers for honest food
              delivery and Self-Collect pickup at exact printed menu prices.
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
