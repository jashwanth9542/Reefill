import Link from "next/link";
import {
  ArrowRight,
  BadgePercent,
  Bike,
  Cpu,
  HeartHandshake,
  ShoppingBag,
  Store,
} from "lucide-react";
import { Container } from "@/components/layout/Container";
import { ActionLink } from "@/components/ui/ActionLink";
import { EditorialImage } from "@/components/ui/EditorialImage";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PREVIEW_IMAGES } from "@/lib/images";

const WHY_REEFILL_POINTS = [
  {
    title: "Exact Menu Prices",
    description:
      "You pay what is printed on the restaurant’s menu card — zero online markups or surprise inflation.",
    icon: BadgePercent,
  },
  {
    title: "Merchant-Friendly Commissions",
    description:
      "Low-to-zero commission partnerships (including our 0% campaign) so Visakhapatnam & Anakapalli hoteliers keep what they earn.",
    icon: HeartHandshake,
  },
  {
    title: "Delivery & Self-Collect Flexibility",
    description:
      "Order doorstep delivery via Android, iOS, or www.reefill.in, or skip the wait with Self-Collect counter pickup.",
    icon: ShoppingBag,
  },
  {
    title: "Local Community & Kitchen POS",
    description:
      "Empowering independent neighbourhood kitchens and delivery riders with integrated restaurant ordering and POS technology.",
    icon: Cpu,
  },
] as const;

const EXPERIENCE_LINKS = [
  {
    title: "Food Delivery",
    href: "/services#delivery",
    icon: Bike,
  },
  {
    title: "Self-Collect Pickup",
    href: "/services#collection",
    icon: ShoppingBag,
  },
  {
    title: "Merchant & DLP Network",
    href: "/partners",
    icon: Store,
  },
] as const;

export function HomeExperience() {
  return (
    <section className="bg-cream py-16 md:py-20 lg:py-24">
      <Container>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Documentary triptych: full-width stack on phones, 2-col sub-grid >=480px */}
          <div className="grid grid-cols-1 gap-4 min-[480px]:grid-cols-2 lg:col-span-6">
            <div className="min-[480px]:col-span-2">
              <EditorialImage
                image={PREVIEW_IMAGES.customersTable}
                aspectClass="aspect-[16/10]"
                sizes="(min-width: 1280px) 560px, (min-width: 1024px) 440px, 100vw"
              />
            </div>
            <div>
              <EditorialImage
                image={PREVIEW_IMAGES.kitchenPlating}
                aspectClass="aspect-[4/3]"
                objectPosition="object-[center_20%]"
                sizes="(min-width: 1280px) 270px, (min-width: 1024px) 210px, (min-width: 480px) 50vw, 100vw"
              />
            </div>
            <div>
              <EditorialImage
                image={PREVIEW_IMAGES.riderStreet}
                aspectClass="aspect-[4/3]"
                objectPosition="object-[center_20%]"
                sizes="(min-width: 1280px) 270px, (min-width: 1024px) 210px, (min-width: 480px) 50vw, 100vw"
              />
            </div>
          </div>

          {/* Editorial company introduction + Why Reefill */}
          <div className="lg:col-span-6">
            <SectionHeading
              eyebrow="Why Reefill · Visakhapatnam & Anakapalli"
              heading={
                <>
                  More than delivery.{" "}
                  <em className="font-normal italic">
                    A stronger local food community.
                  </em>
                </>
              }
              description="Built by M/s. Dhanush Techno Systems, Reefill is Vizag’s own merchant-first food ordering, delivery, self-collect, and restaurant POS platform."
            />

            <ul className="mt-8 divide-y divide-hairline border-y border-hairline">
              {WHY_REEFILL_POINTS.map((item) => {
                const Icon = item.icon;
                return (
                  <li
                    key={item.title}
                    className="flex items-start gap-4 py-6 lg:py-4.5"
                  >
                    <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-[4px] border border-deep-brown/12 bg-white text-warm-brown">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <h3 className="font-editorial text-[20px] font-semibold leading-snug text-deep-brown">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-base leading-[1.65] text-warm-brown lg:text-[15px]">
                        {item.description}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ul>

            <div className="mt-7 flex flex-col gap-3 min-[460px]:flex-row min-[460px]:flex-wrap min-[460px]:items-center min-[460px]:gap-x-6 min-[460px]:gap-y-2">
              <div className="grid grid-cols-1 gap-3 min-[460px]:flex min-[460px]:items-center min-[460px]:gap-5">
                <ActionLink href="/about" variant="outline">
                  About Us
                </ActionLink>
                <ActionLink href="/mission" variant="link">
                  Our Mission
                </ActionLink>
              </div>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
                {EXPERIENCE_LINKS.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="inline-flex min-h-[44px] items-center gap-1.5 text-[14.5px] font-semibold text-deep-brown underline decoration-gold underline-offset-4 hover:text-warm-brown"
                  >
                    <span>{item.title}</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
