import Link from "next/link";
import { ArrowRight, Cpu, Gift, Smartphone } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { ActionLink } from "@/components/ui/ActionLink";
import { EditorialImage } from "@/components/ui/EditorialImage";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  APPROVED_REWARDS,
  VERIFIED_APP_LINKS,
  VERIFIED_CONTACT,
} from "@/lib/content";
import { PREVIEW_IMAGES } from "@/lib/images";

const HOME_SERVICES = [
  {
    eyebrow: "Doorstep delivery · Honest menu prices",
    title: "Food Delivery",
    description:
      "Pay the restaurant’s printed dine-in menu price with zero hidden markups. Reefill coordinates direct doorstep delivery from participating Visakhapatnam & Anakapalli kitchens.",
    image: PREVIEW_IMAGES.deliveryDoorstep,
    ctaLabel: "Explore Food Delivery",
    href: "/services#delivery",
  },
  {
    eyebrow: "Self-Collect pickup · Counter ready",
    title: "Food Collection",
    description:
      "Skip the wait and save even more on your way home. Place your order via Android, iOS, or www.reefill.in and pick it up fresh straight from the counter.",
    image: PREVIEW_IMAGES.collectionCounter,
    ctaLabel: "Explore Food Collection",
    href: "/services#collection",
  },
] as const;

export function HomeServicesOverview() {
  return (
    <section className="bg-white py-12 min-[375px]:py-14 md:py-20 lg:py-24">
      <Container>
        <div className="flex flex-col justify-between gap-5 border-b border-hairline pb-7 md:flex-row md:items-end md:gap-6 md:pb-8">
          <SectionHeading
            eyebrow="Our services"
            heading="Delivery and Self-Collect, built around honest pricing."
            description="Access local kitchens at exact menu prices on Google Play Store (Android), iOS, and www.reefill.in."
          />
          <ActionLink href="/services" variant="link" className="shrink-0">
            Compare services
          </ActionLink>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-8 min-[600px]:grid-cols-2 sm:mt-10 lg:gap-10">
          {HOME_SERVICES.map((service) => (
            <article
              key={service.title}
              className="flex flex-col justify-between rounded-[4px] border border-deep-brown/12 bg-cream-soft p-5 min-[375px]:p-6 sm:p-7"
            >
              <div>
                <EditorialImage
                  image={service.image}
                  aspectClass="aspect-[4/3]"
                  objectPosition="object-[center_20%]"
                  sizes="(min-width: 768px) 520px, 100vw"
                />
                <p className="mt-6 text-[12.5px] font-semibold uppercase tracking-[0.06em] text-warm-brown">
                  {service.eyebrow}
                </p>
                <h3 className="mt-2 font-editorial text-[23px] font-semibold leading-snug text-deep-brown sm:text-[26px]">
                  {service.title}
                </h3>
                <p className="mt-3 max-w-[50ch] text-base leading-[1.65] text-warm-brown">
                  {service.description}
                </p>
              </div>
              <div className="mt-6 pt-1">
                <ActionLink
                  href={service.href}
                  variant="outline"
                  className="w-full min-[460px]:w-auto"
                >
                  {service.ctaLabel}
                </ActionLink>
              </div>
            </article>
          ))}
        </div>

        {/* Compact Rewards & Integrated Kitchen POS blocks */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
          <div className="rounded-[4px] border border-deep-brown/12 bg-cream p-5 min-[375px]:p-6 sm:p-7 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="inline-flex items-center gap-2 text-[12.5px] font-semibold uppercase tracking-[0.06em] text-warm-brown">
                <Gift className="h-4 w-4 text-gold" aria-hidden="true" />
                <span>Customer Rewards</span>
              </p>
              <Link
                href="/services#rewards"
                className="inline-flex min-h-[44px] items-center gap-1.5 text-[14.5px] font-semibold text-deep-brown underline decoration-gold underline-offset-4 hover:text-warm-brown"
              >
                <span>Reward details</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
            <ul className="mt-3 grid grid-cols-1 gap-4 min-[600px]:grid-cols-3">
              {APPROVED_REWARDS.map((reward) => (
                <li
                  key={reward.title}
                  className="border-t border-hairline pt-3.5 min-[600px]:border-l min-[600px]:border-t-0 min-[600px]:pl-4 min-[600px]:pt-0 first:border-0 first:pl-0 first:pt-0"
                >
                  <p className="font-editorial text-[19px] font-semibold leading-snug text-deep-brown sm:text-[18px]">
                    {reward.title}
                  </p>
                  <p className="mt-1.5 text-[15px] leading-[1.55] text-warm-brown sm:text-[14px]">
                    {reward.description}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col justify-between rounded-[4px] border border-deep-brown/12 bg-cream-soft p-5 min-[375px]:p-6 sm:p-7 lg:col-span-5">
            <div>
              <p className="inline-flex items-center gap-2 text-[12.5px] font-semibold uppercase tracking-[0.06em] text-warm-brown">
                <Cpu className="h-4 w-4 text-gold" aria-hidden="true" />
                <span>All-in-One Restaurant Tech</span>
              </p>
              <h3 className="mt-2 font-editorial text-[21px] font-semibold text-deep-brown sm:text-xl">
                Integrated Online Ordering &amp; POS
              </h3>
              <p className="mt-2.5 text-[15.5px] leading-[1.6] text-warm-brown sm:text-[14.5px]">
                We equip local food businesses with seamless online ordering and
                integrated Point of Sale (POS) management so kitchens grow
                independently.
              </p>
            </div>
            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-hairline pt-4">
              <Link
                href="/services#restaurant-pos"
                className="inline-flex min-h-[44px] items-center gap-1.5 text-[15px] font-semibold text-deep-brown underline decoration-gold underline-offset-4 hover:text-warm-brown sm:text-[14px]"
              >
                <span>Explore Restaurant POS</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
              <span className="inline-flex items-center gap-1.5 text-[13.5px] text-warm-brown">
                <Smartphone
                  className="h-3.5 w-3.5 shrink-0 text-gold"
                  aria-hidden="true"
                />
                <span>{VERIFIED_APP_LINKS.platformsLabel}</span>
              </span>
            </div>
          </div>
        </div>

        {/* Calm verified platform strip */}
        <p className="mt-6 text-[14.5px] leading-[1.6] text-warm-brown sm:text-[14px]">
          Order via{" "}
          <a
            href={VERIFIED_CONTACT.websiteUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-deep-brown underline decoration-gold underline-offset-4 hover:text-warm-brown"
          >
            {VERIFIED_CONTACT.websiteLabel}
          </a>{" "}
          on {VERIFIED_APP_LINKS.platformsLabel}. In-app offer eligibility and
          terms apply.
        </p>
      </Container>
    </section>
  );
}
