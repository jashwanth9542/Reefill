import Image from "next/image";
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
          <h1 className="mt-3 font-editorial text-[34px] font-semibold leading-[1.15] tracking-[-0.01em] text-cream sm:text-[42px]">
            Connecting local food to your{" "}
            <em className="font-normal italic text-gold">everyday</em> life.
          </h1>
          <p className="mt-4 max-w-[48ch] text-base leading-[1.6] text-cream/90">
            Reefill brings your favourite local kitchens closer — with
            convenient food delivery and collection services.
          </p>
          <div className="mt-7">
            <ActionLink href="/about" variant="gold">
              Discover Our Story
            </ActionLink>
          </div>
        </Container>
      </div>

      {/* Tablet & Desktop full-bleed documentary hero (480-560px) */}
      <div className="relative hidden min-h-[480px] items-center md:flex lg:min-h-[540px]">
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
          className="absolute inset-0 bg-gradient-to-r from-[#260F06]/90 via-[#260F06]/65 via-45% to-transparent"
        />

        <Container className="relative z-10 py-14 lg:py-16">
          <div className="max-w-[520px]">
            <p className="text-[13px] font-semibold uppercase tracking-[0.08em] text-gold">
              Food &middot; People &middot; Local Kitchens
            </p>
            <h1 className="mt-3 font-editorial text-[44px] font-semibold leading-[1.08] tracking-[-0.01em] text-cream lg:text-[56px]">
              Connecting local food to your{" "}
              <em className="font-normal italic">everyday</em> life.
            </h1>
            <p className="mt-5 max-w-[44ch] text-[17px] leading-[1.55] text-cream/95">
              Reefill brings your favourite local kitchens closer — with
              convenient food delivery and collection services.
            </p>
            <div className="mt-8">
              <ActionLink href="/about" variant="gold">
                Discover Our Story
              </ActionLink>
            </div>
          </div>
        </Container>
      </div>
    </section>
  );
}
