import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/layout/Container";
import {
  HomeCategoryStrip,
  HomeDiscoveryFilterProvider,
  HomeFeaturedRestaurantsGrid,
  type RestaurantSummary,
} from "@/components/sections/home/HomeCategoryFilter";
import { ActionLink } from "@/components/ui/ActionLink";
import { DEMO_RESTAURANTS } from "@/lib/demo-restaurants";
import { PREVIEW_IMAGES } from "@/lib/images";

export function HomeFoodDiscoveryHub() {
  const promoImage = PREVIEW_IMAGES.heroHandoff;
  const deliveryImage = PREVIEW_IMAGES.deliveryDoorstep;
  const collectionImage = PREVIEW_IMAGES.collectionCounter;

  const restaurantSummaries: RestaurantSummary[] = DEMO_RESTAURANTS.map(
    (restaurant) => ({
      slug: restaurant.slug,
      name: restaurant.name,
      cuisine: restaurant.cuisine,
      cuisineTags: restaurant.cuisineTags,
      coverImage: restaurant.coverImage,
    }),
  );

  return (
    <HomeDiscoveryFilterProvider>
      {/* Hero, Category Strip & Editorial Banner */}
      <section className="bg-cream pb-7 pt-6 min-[390px]:pt-7 lg:pb-12 lg:pt-12">
        <Container>
          <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-12">
            {/* Short Hero Introduction */}
            <div className="lg:col-span-6">
              <p className="mb-2 text-[12px] font-semibold uppercase tracking-[0.07em] text-warm-brown">
                M/s. Dhanush Techno Systems &middot; Visakhapatnam &amp;
                Anakapalli
              </p>
              <h1 className="font-editorial text-[34px] font-semibold leading-[1.08] tracking-[-0.015em] text-deep-brown min-[375px]:text-[38px] sm:text-[42px] lg:text-[54px]">
                Good food. Closer to you.
              </h1>

              <p className="mt-3 max-w-[46ch] text-[15px] leading-[1.6] text-warm-brown sm:text-base lg:mt-4 lg:text-[17px]">
                Reefill’s informational platform introduces our existing mobile
                app for Food Delivery and counter Self-Collect across
                Visakhapatnam and Anakapalli at printed restaurant menu prices.
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-3.5 lg:gap-4">
                <ActionLink href="/#reefill-app" variant="brown">
                  Get the Reefill App
                </ActionLink>
                <ActionLink href="/explore" variant="outline">
                  Preview Demo Kitchens
                </ActionLink>
                <ActionLink href="/about" variant="link">
                  Discover Our Story
                </ActionLink>
              </div>
            </div>

            {/* Highlighted Promotional Banner */}
            <div className="order-3 lg:order-2 lg:col-span-6">
              <div className="overflow-hidden rounded-[10px] bg-deep-brown text-cream">
                <div className="grid grid-cols-1 items-stretch min-[360px]:grid-cols-12">
                  <div className="flex flex-col justify-between p-4 min-[360px]:col-span-7 min-[390px]:p-5 sm:p-6">
                    <div>
                      <p className="text-[12px] font-semibold uppercase tracking-[0.07em] text-gold-on-dark">
                        Direct Menu Pricing
                      </p>
                      <h2 className="mt-1.5 font-editorial text-xl font-semibold leading-[1.16] text-cream min-[390px]:text-[22px] sm:text-[26px]">
                        Pay what is printed on the menu.
                      </h2>
                      <p className="mt-1.5 text-[13.5px] leading-[1.5] text-cream/85 sm:text-[14.5px]">
                        Zero online markups across delivery and pickup.
                      </p>
                    </div>

                    <div className="mt-4">
                      <Link
                        href="/explore"
                        className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-[4px] bg-gold px-4 py-2 text-[13.5px] font-semibold text-deep-brown-ink hover:bg-gold-hover sm:px-5 sm:text-[14px]"
                      >
                        <span>Explore Menus</span>
                        <ArrowRight
                          className="h-3.5 w-3.5 shrink-0"
                          aria-hidden="true"
                        />
                      </Link>
                    </div>
                  </div>

                  <div className="min-[360px]:col-span-5">
                    <div className="relative aspect-[16/9] w-full overflow-hidden bg-deep-brown-ink min-[360px]:aspect-auto min-[360px]:h-full min-[360px]:min-h-[176px] sm:min-h-[224px]">
                      <Image
                        src={promoImage.src}
                        alt={promoImage.alt}
                        fill
                        priority
                        fetchPriority="high"
                        quality={85}
                        sizes="(min-width: 1280px) 480px, (min-width: 640px) 45vw, 60vw"
                        className="object-cover object-center"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Borderless Food Categories Strip */}
            <div className="order-2 lg:order-3 lg:col-span-12 lg:pt-4">
              <HomeCategoryStrip />
            </div>
          </div>
        </Container>
      </section>

      {/* Delivery and Self-Collect */}
      <section className="border-t border-hairline bg-white py-7 md:py-11">
        <Container>
          <div className="grid grid-cols-1 gap-6 min-[360px]:grid-cols-2 lg:gap-10">
            <article className="flex flex-col justify-between">
              <div>
                <div className="relative aspect-[3/2] w-full overflow-hidden rounded-[8px] bg-cream-soft">
                  <Image
                    src={deliveryImage.src}
                    alt={deliveryImage.alt}
                    fill
                    loading="lazy"
                    quality={85}
                    sizes="(min-width: 1024px) 640px, (min-width: 360px) 50vw, 100vw"
                    className="object-cover object-[center_20%]"
                  />
                </div>
                <h2 className="mt-3.5 font-editorial text-xl font-semibold text-deep-brown sm:text-2xl">
                  Delivery
                </h2>
                <p className="mt-1 text-[13.5px] leading-[1.52] text-warm-brown sm:text-base">
                  Local food brought warmly to your door.
                </p>
              </div>
              <div className="mt-2">
                <Link
                  href="/services#delivery"
                  className="inline-flex min-h-[44px] items-center gap-1.5 text-[13.5px] font-semibold text-deep-brown underline decoration-gold underline-offset-4 hover:text-warm-brown sm:text-[15px]"
                >
                  <span>Explore Food Delivery</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 shrink-0"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </article>

            <article className="flex flex-col justify-between">
              <div>
                <div className="relative aspect-[3/2] w-full overflow-hidden rounded-[8px] bg-cream-soft">
                  <Image
                    src={collectionImage.src}
                    alt={collectionImage.alt}
                    fill
                    loading="lazy"
                    quality={85}
                    sizes="(min-width: 1024px) 640px, (min-width: 360px) 50vw, 100vw"
                    className="object-cover object-[center_22%]"
                  />
                </div>
                <h2 className="mt-3.5 font-editorial text-xl font-semibold text-deep-brown sm:text-2xl">
                  Self-Collect
                </h2>
                <p className="mt-1 text-[13.5px] leading-[1.52] text-warm-brown sm:text-base">
                  Order ahead and pick up fresh at the counter.
                </p>
              </div>
              <div className="mt-2">
                <Link
                  href="/services#collection"
                  className="inline-flex min-h-[44px] items-center gap-1.5 text-[13.5px] font-semibold text-deep-brown underline decoration-gold underline-offset-4 hover:text-warm-brown sm:text-[15px]"
                >
                  <span>Explore Food Collection</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 shrink-0"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </article>
          </div>
        </Container>
      </section>

      {/* Featured Local Restaurants */}
      <section
        id="discover-restaurants"
        className="border-t border-hairline bg-cream-soft py-8 md:py-12"
      >
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-3 pb-5">
            <div>
              <h2 className="font-editorial text-[24px] font-semibold leading-tight text-deep-brown sm:text-[32px]">
                Featured Local Restaurants
              </h2>
              <p className="mt-1 text-[13.5px] text-warm-brown sm:text-[15px]">
                Illustrative sample kitchens demonstrating menu discovery and
                pricing.
              </p>
            </div>
            <Link
              href="/explore"
              className="inline-flex min-h-[44px] items-center gap-1.5 text-[14px] font-semibold text-deep-brown underline decoration-gold underline-offset-4 hover:text-warm-brown"
            >
              <span>Browse all sample menus</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          <HomeFeaturedRestaurantsGrid restaurants={restaurantSummaries} />
        </Container>
      </section>
    </HomeDiscoveryFilterProvider>
  );
}
