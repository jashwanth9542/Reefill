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
    <section className="bg-cream text-deep-brown">
      {/* Mobile & Tablet (<1024px): Unobstructed sunlit doorway handoff stacked cleanly above cream copy */}
      <div className="lg:hidden">
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-deep-brown/10 min-[600px]:aspect-[16/9]">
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
          <p className="inline-block border-l-2 border-gold pl-3 text-[12.5px] font-semibold uppercase tracking-[0.07em] text-warm-brown">
            Reefill &middot; Visakhapatnam &amp; Anakapalli
          </p>
          <h1 className="mt-3.5 font-editorial text-[34px] font-semibold leading-[1.12] tracking-[-0.015em] text-deep-brown min-[375px]:text-[38px] min-[600px]:text-[44px] md:text-[48px]">
            Connecting local food to your{" "}
            <em className="font-normal italic text-warm-brown">everyday</em>{" "}
            life.
          </h1>
          <p className="mt-4 max-w-[46ch] text-base leading-[1.68] text-warm-brown min-[600px]:text-[17px]">
            Built by M/s. Dhanush Techno Systems — Reefill connects local
            restaurants, delivery partners, and customers for honest food
            delivery and Self-Collect pickup at exact printed menu prices.
          </p>
          <div className="mt-7 grid grid-cols-1 gap-3.5 min-[460px]:flex min-[460px]:flex-wrap min-[460px]:items-center">
            <ActionLink
              href="/about"
              variant="brown"
              className="w-full min-[460px]:w-auto"
            >
              Discover Our Story
            </ActionLink>
            <ActionLink
              href="/services"
              variant="outline"
              className="w-full min-[460px]:w-auto"
            >
              Explore Services
            </ActionLink>
          </div>
        </Container>
      </div>

      {/* Laptop & Desktop (>=1024px): Signature Asymmetric Split Hero (Left Editorial Typography / Right Prominence Photo) */}
      <div className="hidden lg:block">
        <Container className="py-12 xl:py-16">
          <div className="grid grid-cols-12 items-center gap-10 xl:gap-14">
            <div className="col-span-5">
              <p className="inline-block border-l-2 border-gold pl-3.5 text-[12.5px] font-semibold uppercase tracking-[0.08em] text-warm-brown">
                Reefill &middot; Visakhapatnam &amp; Anakapalli
              </p>
              <h1 className="mt-4 font-editorial text-[52px] font-semibold leading-[1.04] tracking-[-0.02em] text-deep-brown xl:text-[58px]">
                Connecting local food to your{" "}
                <em className="font-normal italic text-warm-brown">everyday</em>{" "}
                life.
              </h1>
              <p className="mt-5 max-w-[44ch] text-[16.5px] leading-[1.66] text-warm-brown xl:text-[17.5px]">
                Built by M/s. Dhanush Techno Systems — Reefill connects local
                restaurants, delivery partners, and customers for honest food
                delivery and Self-Collect pickup at exact printed menu prices.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <ActionLink href="/about" variant="brown">
                  Discover Our Story
                </ActionLink>
                <ActionLink href="/services" variant="outline">
                  Explore Services
                </ActionLink>
              </div>
              <p className="mt-7 border-t border-hairline pt-5 text-[13.5px] font-medium tracking-[0.01em] text-warm-brown">
                Exact dine-in menu prices &middot; Doorstep delivery &amp;
                Self-Collect pickup
              </p>
            </div>

            <div className="col-span-7">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[6px] bg-deep-brown/10 ring-1 ring-deep-brown/15 shadow-sm">
                <Image
                  src={heroImage.src}
                  alt={heroImage.alt}
                  fill
                  priority
                  sizes="(min-width: 1280px) 690px, 58vw"
                  className="object-cover object-[64%_18%]"
                />
              </div>
            </div>
          </div>
        </Container>
      </div>

      {/* Crisp white architectural 3-pillar strip grounding the hero cleanly */}
      <div className="border-y border-hairline bg-white">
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
                      <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-[4px] border border-deep-brown/15 bg-cream text-warm-brown">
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
