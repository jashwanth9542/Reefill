import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { ActionLink } from "@/components/ui/ActionLink";
import { EditorialImage } from "@/components/ui/EditorialImage";
import { VERIFIED_CONTACT } from "@/lib/content";
import { PREVIEW_IMAGES } from "@/lib/images";

const NETWORK_PILLARS = [
  {
    title: "Customers",
    detail: "Order delivery or counter pickup at exact restaurant menu prices.",
    href: "/services",
    label: "View Services",
  },
  {
    title: "Local Restaurants",
    detail:
      "Low-to-zero commission partnerships (0% campaign) with integrated POS management.",
    href: "/services#restaurant-pos",
    label: "Explore Restaurant POS",
  },
  {
    title: "Delivery Partners",
    detail:
      "Independent neighbourhood riders connecting local kitchens directly to homes.",
    href: "/partners#delivery-partners",
    label: "Delivery Partnerships",
  },
] as const;

/**
 * Desktop Editorial Brand Story Band ("Your local food connection.")
 */
export function HomeBrandConnection() {
  return (
    <section className="border-t border-hairline bg-cream-soft py-9 md:py-12 lg:py-14">
      <Container>
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <EditorialImage
              image={PREVIEW_IMAGES.whatIsReefillDining}
              aspectClass="aspect-[16/10]"
              sizes="(min-width: 1024px) 560px, calc(100vw - 32px)"
              showIllustrativeLabel
            />
          </div>

          <div className="lg:col-span-6">
            <p className="text-[12px] font-semibold uppercase tracking-[0.07em] text-warm-brown">
              {VERIFIED_CONTACT.companyName}
            </p>
            <h2 className="mt-2 font-editorial text-[36px] font-semibold leading-[1.14] text-deep-brown">
              Your local food connection.
            </h2>
            <p className="mt-3 max-w-[54ch] text-base leading-[1.65] text-warm-brown">
              Serving{" "}
              <strong className="font-semibold text-deep-brown">
                {VERIFIED_CONTACT.serviceRegion}
              </strong>
              —Reefill brings customers, neighbourhood kitchens, and delivery
              riders together with transparent menu rates and Point of Sale
              tools.
            </p>

            <ul className="mt-7 divide-y divide-hairline border-y border-hairline">
              {NETWORK_PILLARS.map((item) => (
                <li
                  key={item.title}
                  className="flex items-center justify-between gap-4 py-3.5"
                >
                  <div>
                    <p className="font-editorial text-lg font-semibold text-deep-brown">
                      {item.title}
                    </p>
                    <p className="text-[14px] leading-[1.5] text-warm-brown">
                      {item.detail}
                    </p>
                  </div>
                  <Link
                    href={item.href}
                    aria-label={item.label}
                    className="inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-[4px] text-deep-brown hover:bg-cream-soft hover:text-warm-brown"
                  >
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>

            <div className="mt-6 flex items-center gap-5">
              <ActionLink href="/about" variant="outline">
                About Reefill
              </ActionLink>
              <ActionLink href="/mission" variant="link">
                Read Our Mission
              </ActionLink>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
