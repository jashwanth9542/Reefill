import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Bike } from "lucide-react";
import { PREVIEW_IMAGES } from "@/lib/images";

export function ServicesDelivery() {
  const image = PREVIEW_IMAGES.servicesDelivery;

  return (
    <article
      id="delivery"
      className="flex h-full scroll-mt-8 flex-col border-t-[3px] border-t-gold bg-white"
    >
      {/* Full-bleed top editorial photograph */}
      <figure>
        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[4px] bg-cream-soft ring-1 ring-deep-brown/12">
          <Image
            src={image.src}
            alt={image.alt}
            fill
            quality={72}
            loading="lazy"
            sizes="(min-width: 1024px) 540px, calc(100vw - 32px)"
            className="object-cover object-center"
          />
        </div>
        <figcaption className="mt-2 text-[12px] leading-snug text-warm-brown">
          {image.caption}
        </figcaption>
      </figure>

      {/* Open editorial content panel */}
      <div className="flex flex-1 flex-col justify-between pt-6 sm:pt-8">
        <div>
          <div className="flex items-center justify-between gap-4">
            <p className="text-[12.5px] font-semibold uppercase tracking-[0.06em] text-warm-brown">
              01 &middot; Food Delivery
            </p>
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-[4px] border border-deep-brown/12 bg-cream text-warm-brown">
              <Bike className="h-4 w-4" aria-hidden="true" />
            </span>
          </div>

          <h2 className="mt-3 font-editorial text-[26px] font-semibold leading-[1.16] tracking-[-0.01em] text-deep-brown min-[375px]:text-[28px] sm:text-[32px]">
            Your favourite local food,{" "}
            <em className="font-normal italic">delivered.</em>
          </h2>

          <p className="mt-4 max-w-[52ch] text-base leading-[1.65] text-warm-brown">
            Pay what is printed on the restaurant’s menu card — never inflated
            online pricing. Reefill connects Visakhapatnam and Anakapalli
            kitchens with local delivery partners who bring freshly prepared
            meals directly to your door.
          </p>

          <ul className="mt-6 space-y-2.5 border-t border-hairline pt-5 text-[15px] leading-[1.55] text-deep-brown">
            <li className="flex items-start gap-2.5">
              <span
                className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold"
                aria-hidden="true"
              />
              <span>Exact dine-in menu prices with zero surprise markups</span>
            </li>
            <li className="flex items-start gap-2.5">
              <span
                className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold"
                aria-hidden="true"
              />
              <span>Available in the Reefill mobile application</span>
            </li>
            <li className="flex items-start gap-2.5">
              <span
                className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold"
                aria-hidden="true"
              />
              <span>
                Eligible for 50% OFF your first order &amp; 6th-Order Loyalty
                Reward
              </span>
            </li>
          </ul>
        </div>

        <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-hairline pt-5">
          <Link
            href="#comparison"
            className="inline-flex min-h-[44px] items-center gap-2 text-[15px] font-semibold text-deep-brown underline decoration-gold underline-offset-4 hover:text-warm-brown"
          >
            <span>Compare delivery &amp; collection</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link
            href="/explore"
            className="inline-flex min-h-[44px] items-center gap-1.5 text-[14.5px] font-semibold text-warm-brown hover:text-deep-brown"
          >
            <span>Preview Demo</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}
