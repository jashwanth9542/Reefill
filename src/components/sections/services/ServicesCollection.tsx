import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ShoppingBag } from "lucide-react";
import { PREVIEW_IMAGES } from "@/lib/images";

export function ServicesCollection() {
  const image = PREVIEW_IMAGES.servicesCollection;

  return (
    <article
      id="collection"
      className="group flex h-full scroll-mt-8 flex-col justify-between overflow-hidden rounded-[6px] border border-deep-brown/15 bg-cream shadow-sm transition-colors duration-200 hover:border-gold"
    >
      {/* Contrasting deep-brown top accent rule */}
      <div>
        <div className="h-[3px] w-full bg-deep-brown" aria-hidden="true" />

        {/* Typography-first editorial header & overview */}
        <div className="p-7 pb-6 sm:p-9 sm:pb-6">
          <div className="flex items-center justify-between gap-4">
            <p className="text-[12.5px] font-semibold uppercase tracking-[0.09em] text-warm-brown">
              02 &middot; Food Collection
            </p>
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-[4px] border border-deep-brown/15 bg-white text-warm-brown">
              <ShoppingBag className="h-4 w-4" aria-hidden="true" />
            </span>
          </div>

          <h2 className="mt-3 font-editorial text-[26px] font-semibold leading-[1.16] tracking-[-0.01em] text-deep-brown sm:text-[32px]">
            Good food, ready{" "}
            <em className="font-normal italic">when you collect.</em>
          </h2>

          <p className="mt-4 max-w-[52ch] text-base leading-[1.65] text-warm-brown">
            When you are already out in the neighbourhood or passing a favourite
            kitchen on your way home, Reefill Food Collection lets you arrange
            your meal in the app and pick it up straight from the counter.
          </p>

          <ul className="mt-6 space-y-2.5 border-t border-hairline pt-5 text-[15px] leading-[1.55] text-deep-brown">
            <li className="flex items-start gap-2.5">
              <span
                className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-deep-brown"
                aria-hidden="true"
              />
              <span>Arranged ahead inside the Reefill mobile application</span>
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
              <span>Suited to everyday errands, commutes, and local walks</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Distinct inset framed photograph & bottom anchor link */}
      <div className="px-6 pb-7 sm:px-8 sm:pb-9">
        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[4px] bg-deep-brown/10 ring-1 ring-deep-brown/15">
          <Image
            src={image.src}
            alt={image.alt}
            fill
            priority
            sizes="(min-width: 1024px) 500px, 100vw"
            className="object-cover object-[center_20%] transition-transform duration-300 ease-out group-hover:scale-[1.02] motion-reduce:transform-none"
          />
        </div>

        <div className="mt-6">
          <Link
            href="#faq"
            className="group/link inline-flex min-h-[44px] items-center gap-2 text-[15px] font-semibold text-deep-brown underline decoration-gold underline-offset-4 transition-colors duration-150 hover:text-warm-brown"
          >
            <span>Read collection questions</span>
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
