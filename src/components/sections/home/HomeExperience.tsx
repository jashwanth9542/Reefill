import Link from "next/link";
import { ArrowRight, Bike, ShoppingBag, Store } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { EditorialImage } from "@/components/ui/EditorialImage";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PREVIEW_IMAGES } from "@/lib/images";

const EXPERIENCE_HIGHLIGHTS = [
  {
    title: "Food Delivery",
    description:
      "Meals prepared by participating local kitchens and delivered to your door by Reefill delivery partners.",
    href: "/services#delivery",
    cta: "Delivery details",
    icon: Bike,
  },
  {
    title: "Food Collection",
    description:
      "Arrange your meal in the Reefill app and pick it up directly from the restaurant counter on your way.",
    href: "/services#collection",
    cta: "Collection details",
    icon: ShoppingBag,
  },
  {
    title: "Business Partnerships",
    description:
      "A dedicated relationship for independent restaurants and delivery partners working alongside Reefill.",
    href: "/partners",
    cta: "Partner with us",
    icon: Store,
  },
] as const;

export function HomeExperience() {
  return (
    <section className="bg-cream py-12 md:py-20 lg:py-24">
      <Container>
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Documentary triptych: 6 columns */}
          <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:col-span-6">
            <div className="col-span-2">
              <EditorialImage
                image={PREVIEW_IMAGES.customersTable}
                aspectClass="aspect-[16/10]"
                sizes="(min-width: 1024px) 560px, 100vw"
              />
            </div>
            <div>
              <EditorialImage
                image={PREVIEW_IMAGES.kitchenPlating}
                aspectClass="aspect-[4/3]"
                sizes="(min-width: 1024px) 270px, 50vw"
              />
            </div>
            <div>
              <EditorialImage
                image={PREVIEW_IMAGES.riderStreet}
                aspectClass="aspect-[4/3]"
                sizes="(min-width: 1024px) 270px, 50vw"
              />
            </div>
          </div>

          {/* Editorial narrative & three highlights: 6 columns */}
          <div className="lg:col-span-6">
            <SectionHeading
              eyebrow="The Reefill experience"
              heading={
                <>
                  More than delivery.{" "}
                  <em className="font-normal italic">
                    A stronger local food community.
                  </em>
                </>
              }
              description="Reefill connects people who care about good local food with the kitchens preparing it and the delivery partners bringing it across the neighbourhood."
            />

            <ul className="mt-8 divide-y divide-hairline border-y border-hairline">
              {EXPERIENCE_HIGHLIGHTS.map((item) => {
                const Icon = item.icon;
                return (
                  <li key={item.title} className="py-5 first:pt-5 last:pb-5">
                    <div className="flex items-start gap-4">
                      <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-[2px] border border-deep-brown/15 bg-white text-warm-brown">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <h3 className="font-editorial text-[20px] font-semibold leading-snug text-deep-brown sm:text-[22px]">
                          {item.title}
                        </h3>
                        <p className="mt-1.5 text-[15px] leading-[1.6] text-warm-brown">
                          {item.description}
                        </p>
                        <Link
                          href={item.href}
                          className="group mt-2 inline-flex min-h-[44px] items-center gap-1.5 text-[14px] font-semibold text-deep-brown underline decoration-deep-brown/35 underline-offset-4 transition-colors duration-150 hover:text-warm-brown hover:decoration-warm-brown"
                        >
                          <span>{item.cta}</span>
                          <ArrowRight
                            className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5 motion-reduce:transform-none"
                            aria-hidden="true"
                          />
                        </Link>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}
