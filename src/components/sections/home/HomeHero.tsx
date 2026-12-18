import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { ActionLink } from "@/components/ui/ActionLink";
import { PREVIEW_IMAGES } from "@/lib/images";

export function HomeHero() {
  const heroImage = PREVIEW_IMAGES.heroHandoff;

  return (
    <section className="relative bg-deep-brown text-cream">
      {/* Mobile-first art-directed layout: clean 4:3 crop on top, readable Deep Brown copy panel below */}
      <div className="md:hidden">
        <div className="relative aspect-[4/3] w-full overflow-hidden bg-deep-brown">
          <Image
            src={heroImage.src}
            alt={heroImage.alt}
            fill
            priority
            sizes="100vw"
            className="object-cover object-[70%_center]"
          />
        </div>
        <Container className="py-10">
          <p className="text-[13px] font-semibold uppercase tracking-[0.08em] text-gold">
            Food &middot; People &middot; Local Kitchens
          </p>
          <h1 className="mt-3 font-editorial text-[34px] font-semibold leading-[1.14] tracking-[-0.015em] text-cream sm:text-[42px]">
            Connecting local food to your{" "}
            <em className="font-normal italic text-gold">everyday</em> life.
          </h1>
          <p className="mt-4 max-w-[48ch] text-base leading-[1.6] text-cream/90">
            Reefill brings your favourite local kitchens closer — with
            convenient food delivery and collection services.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-4">
            <ActionLink href="/about" variant="gold">
              Discover Our Story
            </ActionLink>
            <Link
              href="/services"
              className="group inline-flex min-h-[44px] items-center gap-1.5 text-[15px] font-semibold text-cream/95 underline decoration-gold/60 underline-offset-4 transition-colors duration-150 hover:text-gold"
            >
              <span>Explore Services</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 motion-reduce:transform-none"
                aria-hidden="true"
              />
            </Link>
          </div>
        </Container>
      </div>

      {/* Tablet & Desktop full-bleed documentary hero (500-560px) */}
      <div className="relative hidden min-h-[500px] items-center md:flex lg:min-h-[560px]">
        <Image
          src={heroImage.src}
          alt={heroImage.alt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-[72%_center]"
        />
        {/* Restrained left-side scrim only so the handoff on the right stays in natural light */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#240E05]/92 via-[#240E05]/70 via-44% to-transparent"
        />

        <Container className="relative z-10 py-14 lg:py-18">
          <div className="max-w-[540px]">
            <p className="inline-block border-l-2 border-gold pl-3 text-[13px] font-semibold uppercase tracking-[0.09em] text-gold">
              Food &middot; People &middot; Local Kitchens
            </p>
            <h1 className="mt-4 font-editorial text-[46px] font-semibold leading-[1.07] tracking-[-0.015em] text-cream lg:text-[58px]">
              Connecting local food to your{" "}
              <em className="font-normal italic text-gold">everyday</em> life.
            </h1>
            <p className="mt-5 max-w-[44ch] text-[17px] leading-[1.6] text-cream/95 lg:text-[18px]">
              Reefill brings your favourite local kitchens closer — with
              convenient food delivery and collection services.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-6">
              <ActionLink href="/about" variant="gold">
                Discover Our Story
              </ActionLink>
              <Link
                href="/services"
                className="group inline-flex min-h-[44px] items-center gap-2 text-[15px] font-semibold text-cream underline decoration-gold/65 underline-offset-4 transition-colors duration-150 hover:text-gold"
              >
                <span>Explore Services</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 motion-reduce:transform-none"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>
        </Container>
      </div>
    </section>
  );
}
