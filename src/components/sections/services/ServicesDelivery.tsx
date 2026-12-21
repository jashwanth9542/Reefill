import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Bike } from "lucide-react";
import { PREVIEW_IMAGES } from "@/lib/images";

export function ServicesDelivery() {
  const image = PREVIEW_IMAGES.servicesDelivery;

  return (
    <article
      id="delivery"
      className="group flex h-full scroll-mt-8 flex-col overflow-hidden rounded-[6px] border border-deep-brown/15 bg-white shadow-sm transition-colors duration-200 hover:border-gold"
    >
      {/* Subtle gold architectural accent rule */}
      <div className="h-[3px] w-full bg-gold" aria-hidden="true" />

      {/* Full-bleed top editorial photograph */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-deep-brown/10">
        <Image
          src={image.src}
          alt={image.alt}
          fill
          priority
          sizes="(min-width: 1024px) 540px, 100vw"
          className="object-cover object-[72%_center] transition-transform duration-300 ease-out group-hover:scale-[1.02] motion-reduce:transform-none"
        />
      </div>

      {/* Editorial content panel below photo */}
      <div className="flex flex-1 flex-col justify-between p-7 sm:p-9">
        <div>
          <div className="flex items-center justify-between gap-4">
            <p className="text-[12.5px] font-semibold uppercase tracking-[0.09em] text-warm-brown">
              01 &middot; Food Delivery
            </p>
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-[4px] border border-deep-brown/12 bg-cream text-warm-brown">
              <Bike className="h-4 w-4" aria-hidden="true" />
            </span>
          </div>

          <h2 className="mt-3 font-editorial text-[26px] font-semibold leading-[1.16] tracking-[-0.01em] text-deep-brown sm:text-[32px]">
            Your favourite local food,{" "}
            <em className="font-normal italic">delivered.</em>
          </h2>

          <p className="mt-4 max-w-[52ch] text-base leading-[1.65] text-warm-brown">
            When you would rather stay at home or at work, Reefill Food Delivery
            connects participating local restaurants with delivery partners who
            bring freshly prepared meals directly to your door.
          </p>

          <ul className="mt-6 space-y-2.5 border-t border-hairline pt-5 text-[15px] leading-[1.55] text-deep-brown">
            <li className="flex items-start gap-2.5">
              <span
                className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold"
                aria-hidden="true"
              />
              <span>
                Arranged directly through the existing Reefill mobile app
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <span
                className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold"
                aria-hidden="true"
              />
              <span>
                Prepared and packed by participating local kitchen teams
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <span
                className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold"
                aria-hidden="true"
              />
              <span>
                Coordinated doorway handoff from restaurant pass to rider
              </span>
            </li>
          </ul>
        </div>

        <div className="mt-7 pt-2">
          <Link
            href="#comparison"
            className="group/link inline-flex min-h-[44px] items-center gap-2 text-[15px] font-semibold text-deep-brown underline decoration-gold underline-offset-4 transition-colors duration-150 hover:text-warm-brown"
          >
            <span>Compare delivery &amp; collection</span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-150 group-hover/link:translate-x-0.5 motion-reduce:transform-none"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </article>
  );
}
