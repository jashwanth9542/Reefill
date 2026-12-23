import Link from "next/link";
import { ArrowRight, Cpu, Gift } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { ActionLink } from "@/components/ui/ActionLink";
import { EditorialImage } from "@/components/ui/EditorialImage";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { APPROVED_REWARDS } from "@/lib/content";
import { PREVIEW_IMAGES } from "@/lib/images";

const HOW_REEFILL_WORKS = [
  {
    eyebrow: "01 · Food Delivery",
    title: "Food Delivery",
    description:
      "Arrange dishes at exact restaurant menu prices in the Reefill app. Kitchens prepare your order fresh, pass it to a local delivery partner, and bring it to your door across Visakhapatnam and Anakapalli.",
    image: PREVIEW_IMAGES.deliveryDoorstep,
    ctaLabel: "Explore Food Delivery",
    href: "/services#delivery",
  },
  {
    eyebrow: "02 · Self-Collect Pickup",
    title: "Food Collection",
    description:
      "Browse nearby restaurants in the Reefill app, place your request in advance, and collect your freshly prepared food order directly at the restaurant counter without inflated pricing.",
    image: PREVIEW_IMAGES.collectionCounter,
    ctaLabel: "Explore Food Collection",
    href: "/services#collection",
  },
] as const;

export function HomeServicesOverview() {
  const delivery = HOW_REEFILL_WORKS[0];
  const collection = HOW_REEFILL_WORKS[1];

  return (
    <section className="border-t border-hairline bg-cream py-14 md:py-20 lg:py-24">
      <Container>
        <div className="flex flex-col justify-between gap-5 border-b border-hairline pb-7 md:flex-row md:items-end md:gap-6 md:pb-8">
          <SectionHeading
            eyebrow="How Reefill works"
            heading="Two ways to enjoy local food at printed menu prices."
            description="Delivery and Self-Collect work side-by-side in the existing Reefill application with zero hidden online menu markups."
          />
          <ActionLink href="/services" variant="link" className="shrink-0">
            Compare services
          </ActionLink>
        </div>

        {/* Contrast Diptych: Crisp White Food Delivery vs Deep Espresso Food Collection */}
        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2 lg:gap-10">
          {/* 01: Food Delivery — Crisp White Panel, Photo Top */}
          <article className="flex flex-col justify-between overflow-hidden rounded-[8px] border border-deep-brown/12 border-t-[3px] border-t-gold bg-white shadow-xs">
            <div>
              <div className="p-4 pb-0 sm:p-6 sm:pb-0">
                <EditorialImage
                  image={delivery.image}
                  aspectClass="aspect-[4/3]"
                  objectPosition="object-[center_20%]"
                  sizes="(min-width: 768px) 520px, 100vw"
                />
              </div>
              <div className="p-6 sm:p-8">
                <p className="text-[12.5px] font-semibold uppercase tracking-[0.07em] text-warm-brown">
                  {delivery.eyebrow}
                </p>
                <h3 className="mt-2 font-editorial text-[26px] font-semibold leading-[1.18] text-deep-brown sm:text-[32px]">
                  {delivery.title}
                </h3>
                <p className="mt-3 text-base leading-[1.68] text-warm-brown sm:text-[16.5px]">
                  {delivery.description}
                </p>
              </div>
            </div>
            <div className="border-t border-hairline px-6 py-5 sm:px-8">
              <ActionLink
                href={delivery.href}
                variant="outline"
                className="w-full min-[460px]:w-auto"
              >
                {delivery.ctaLabel}
              </ActionLink>
            </div>
          </article>

          {/* 02: Food Collection — Dark Espresso Panel, Copy Top & Photo Framed Below */}
          <article className="flex flex-col justify-between overflow-hidden rounded-[8px] border border-gold/30 border-t-[3px] border-t-gold bg-deep-brown text-cream shadow-xs">
            <div className="p-6 sm:p-8">
              <p className="text-[12.5px] font-semibold uppercase tracking-[0.07em] text-gold">
                {collection.eyebrow}
              </p>
              <h3 className="mt-2 font-editorial text-[26px] font-semibold leading-[1.18] text-cream sm:text-[32px]">
                {collection.title}
              </h3>
              <p className="mt-3 text-base leading-[1.68] text-cream/85 sm:text-[16.5px]">
                {collection.description}
              </p>
              <div className="mt-6">
                <ActionLink
                  href={collection.href}
                  variant="gold"
                  className="w-full min-[460px]:w-auto"
                >
                  {collection.ctaLabel}
                </ActionLink>
              </div>
            </div>
            <div className="p-4 pt-0 sm:p-6 sm:pt-0">
              <EditorialImage
                image={collection.image}
                aspectClass="aspect-[4/3]"
                objectPosition="object-[center_20%]"
                sizes="(min-width: 768px) 520px, 100vw"
              />
            </div>
          </article>
        </div>

        {/* Integrated Restaurant POS & Customer Rewards summary */}
        <div className="mt-12 grid grid-cols-1 gap-8 lg:mt-14 lg:grid-cols-12">
          <div className="rounded-[6px] border border-deep-brown/12 bg-white p-6 sm:p-8 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="inline-flex items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.06em] text-warm-brown">
                <Gift className="h-4 w-4 text-gold" aria-hidden="true" />
                <span>Customer Rewards (In-App)</span>
              </p>
              <Link
                href="/services#rewards"
                className="inline-flex min-h-[44px] items-center gap-1.5 text-[15px] font-semibold text-deep-brown underline decoration-gold underline-offset-4 hover:text-warm-brown"
              >
                <span>Reward details</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
            <ul className="mt-4 grid grid-cols-1 gap-6 min-[600px]:mt-3 min-[600px]:grid-cols-3 min-[600px]:gap-5">
              {APPROVED_REWARDS.map((reward) => (
                <li
                  key={reward.title}
                  className="border-t border-hairline pt-4 min-[600px]:border-l min-[600px]:border-t-0 min-[600px]:pl-5 min-[600px]:pt-0 first:border-0 first:pl-0 first:pt-0"
                >
                  <p className="font-editorial text-[20px] font-semibold leading-snug text-deep-brown sm:text-[18px]">
                    {reward.title}
                  </p>
                  <p className="mt-1.5 text-base leading-[1.6] text-warm-brown sm:text-[14px]">
                    {reward.description}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col justify-between rounded-[6px] border border-deep-brown/12 bg-white p-6 sm:p-8 lg:col-span-5">
            <div>
              <p className="inline-flex items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.06em] text-warm-brown">
                <Cpu className="h-4 w-4 text-gold" aria-hidden="true" />
                <span>Restaurant Technology</span>
              </p>
              <h3 className="mt-2.5 font-editorial text-[22px] font-semibold text-deep-brown sm:text-xl">
                Integrated Online Ordering &amp; POS
              </h3>
              <p className="mt-3 text-base leading-[1.65] text-warm-brown sm:text-[14.5px]">
                Reefill equips participating kitchens with seamless online
                ordering and integrated Point of Sale (POS) management so food
                businesses grow independently.
              </p>
            </div>
            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-hairline pt-4">
              <Link
                href="/services#restaurant-pos"
                className="inline-flex min-h-[44px] items-center gap-1.5 text-[15.5px] font-semibold text-deep-brown underline decoration-gold underline-offset-4 hover:text-warm-brown sm:text-[14px]"
              >
                <span>Explore Restaurant POS</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>

        <p className="mt-8 text-[15px] leading-[1.65] text-warm-brown sm:mt-6 sm:text-[14px]">
          Available in the Reefill mobile application. In-app offer terms and
          eligibility apply.
        </p>
      </Container>
    </section>
  );
}
