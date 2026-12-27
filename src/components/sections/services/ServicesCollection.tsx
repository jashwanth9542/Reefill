import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ShoppingBag } from "lucide-react";
import { PREVIEW_IMAGES } from "@/lib/images";

export function ServicesCollection() {
  const image = PREVIEW_IMAGES.servicesCollection;

  return (
    <article
      id="collection"
      className="flex h-full scroll-mt-8 flex-col justify-between border-t-[3px] border-t-deep-brown bg-cream p-5 min-[375px]:p-6 sm:p-8"
    >
      {/* Typography-first editorial header & overview */}
      <div>
        <div className="flex items-center justify-between gap-4">
          <p className="text-[12.5px] font-semibold uppercase tracking-[0.06em] text-warm-brown">
            02 &middot; Food Collection
          </p>
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-[4px] border border-deep-brown/15 bg-white text-warm-brown">
            <ShoppingBag className="h-4 w-4" aria-hidden="true" />
          </span>
        </div>

        <h2 className="mt-3 font-editorial text-[26px] font-semibold leading-[1.16] tracking-[-0.01em] text-deep-brown min-[375px]:text-[28px] sm:text-[32px]">
          Good food, ready{" "}
          <em className="font-normal italic">when you collect.</em>
        </h2>

        <p className="mt-4 max-w-[52ch] text-base leading-[1.65] text-warm-brown">
          Skip the wait and save even more with Reefill Self-Collect pickup.
          Order directly through Reefill while you are out in Visakhapatnam or
          Anakapalli and pick up your meal fresh at the counter.
        </p>

        <ul className="mt-6 space-y-2.5 border-t border-hairline pt-5 text-[15px] leading-[1.55] text-deep-brown">
          <li className="flex items-start gap-2.5">
            <span
              className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-deep-brown"
              aria-hidden="true"
            />
            <span>Exact menu prices with Self-Collect savings</span>
          </li>
          <li className="flex items-start gap-2.5">
            <span
              className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-deep-brown"
              aria-hidden="true"
            />
            <span>
              Collected in person at participating restaurant counters
            </span>
          </li>
          <li className="flex items-start gap-2.5">
            <span
              className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-deep-brown"
              aria-hidden="true"
            />
            <span>
              Earn Refer &amp; Earn wallet credits and 6th-order loyalty value
            </span>
          </li>
        </ul>
      </div>

      {/* Distinct inset framed photograph below copy */}
      <div className="mt-7">
        <figure>
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[4px] bg-cream-soft ring-1 ring-deep-brown/15">
            <Image
              src={image.src}
              alt={image.alt}
              fill
              quality={72}
              loading="lazy"
              sizes="(min-width: 1024px) 500px, calc(100vw - 48px)"
              className="object-cover object-top"
            />
          </div>
          <figcaption className="mt-2 text-[12px] leading-snug text-warm-brown">
            {image.caption}
          </figcaption>
        </figure>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-hairline pt-5">
          <Link
            href="#faq"
            className="inline-flex min-h-[44px] items-center gap-2 text-[15px] font-semibold text-deep-brown underline decoration-gold underline-offset-4 hover:text-warm-brown"
          >
            <span>Read collection questions</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link
            href="/explore"
            className="inline-flex min-h-[44px] items-center gap-1.5 text-[14.5px] font-semibold text-warm-brown hover:text-deep-brown"
          >
            <span>Preview Self-Collect Demo</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}
