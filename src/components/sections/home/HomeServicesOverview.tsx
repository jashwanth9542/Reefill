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
  return (
    <section className="border-t border-hairline bg-cream-soft py-16 md:py-20 lg:py-24">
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

        {/* Distinct Asymmetric Service Modules: Light White Delivery vs Deep Espresso Collection */}
        <div className="mt-10 grid grid-cols-1 items-stretch gap-8 lg:mt-12 lg:grid-cols-2 lg:gap-10">
          {/* 01 · Food Delivery: Pure White Photo-First Architectural Module */}
          <article className="flex flex-col justify-between overflow-hidden rounded-[6px] border border-deep-brown/12 border-t-[3px] border-t-gold bg-white shadow-xs">
            <div>
              <EditorialImage
                image={HOW_REEFILL_WORKS[0].image}
                aspectClass="aspect-[16/10]"
                objectPosition="object-[center_20%]"
                sizes="(min-width: 1024px) 560px, 100vw"
                className="[&>div]:rounded-none [&>div]:ring-0"
              />
              <div className="p-6 pb-4 sm:p-8 sm:pb-5">
                <p className="inline-block border-l-2 border-gold pl-3 text-[12.5px] font-semibold uppercase tracking-[0.07em] text-warm-brown">
                  {HOW_REEFILL_WORKS[0].eyebrow}
                </p>
                <h3 className="mt-3 font-editorial text-[26px] font-semibold leading-[1.18] text-deep-brown sm:text-[32px]">
                  {HOW_REEFILL_WORKS[0].title}
                </h3>
                <p className="mt-3.5 max-w-[48ch] text-base leading-[1.7] text-warm-brown sm:text-[16.5px]">
                  {HOW_REEFILL_WORKS[0].description}
                </p>
              </div>
            </div>
            <div className="px-6 pb-6 pt-2 sm:px-8 sm:pb-8">
              <ActionLink
                href={HOW_REEFILL_WORKS[0].href}
                variant="brown"
                className="w-full min-[460px]:w-auto"
              >
                {HOW_REEFILL_WORKS[0].ctaLabel}
              </ActionLink>
            </div>
          </article>

          {/* 02 · Food Collection: Rich Deep Espresso Typography-First Module */}
          <article className="flex flex-col justify-between overflow-hidden rounded-[6px] border border-gold/25 border-t-[3px] border-t-gold bg-deep-brown p-6 text-cream shadow-xs sm:p-8">
            <div>
              <p className="inline-block border-l-2 border-gold pl-3 text-[12.5px] font-semibold uppercase tracking-[0.07em] text-gold">
                {HOW_REEFILL_WORKS[1].eyebrow}
              </p>
              <h3 className="mt-3 font-editorial text-[26px] font-semibold leading-[1.18] text-cream sm:text-[32px]">
                {HOW_REEFILL_WORKS[1].title}
              </h3>
              <p className="mt-3.5 max-w-[48ch] text-base leading-[1.7] text-cream/85 sm:text-[16.5px]">
                {HOW_REEFILL_WORKS[1].description}
              </p>
              <div className="mt-6">
                <ActionLink
                  href={HOW_REEFILL_WORKS[1].href}
                  variant="gold"
                  className="w-full min-[460px]:w-auto"
                >
                  {HOW_REEFILL_WORKS[1].ctaLabel}
                </ActionLink>
              </div>
            </div>

            <div className="mt-7">
              <EditorialImage
                image={HOW_REEFILL_WORKS[1].image}
                aspectClass="aspect-[16/10]"
                objectPosition="object-[center_20%]"
                sizes="(min-width: 1024px) 520px, 100vw"
                className="[&>div]:ring-gold/25"
              />
            </div>
          </article>
        </div>

        {/* Integrated Restaurant POS & Customer Rewards white utility strip */}
        <div className="mt-10 grid grid-cols-1 gap-8 rounded-[6px] border border-deep-brown/12 bg-white p-6 sm:p-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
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
            <ul className="mt-4 grid grid-cols-1 gap-6 min-[600px]:mt-3 min-[600px]:grid-cols-3 min-[600px]:gap-4">
              {APPROVED_REWARDS.map((reward) => (
                <li
                  key={reward.title}
                  className="border-t border-hairline pt-4 min-[600px]:border-l min-[600px]:border-t-0 min-[600px]:pl-4 min-[600px]:pt-0 first:border-0 first:pl-0 first:pt-0"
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

          <div className="flex flex-col justify-between border-t border-hairline pt-8 lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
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
