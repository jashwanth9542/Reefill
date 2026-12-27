"use client";

import { Suspense, useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowRight, Info, Search, ShoppingBag, X } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { useDemoCart } from "@/components/explore/CartProvider";
import { DemoJourneyBar } from "@/components/explore/DemoJourneyBar";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  CUISINE_FILTERS,
  DEMO_RESTAURANTS,
  formatInr,
  type CuisineFilter,
} from "@/lib/demo-restaurants";

function ExploreQuerySync({
  onQuery,
  onCuisine,
}: {
  onQuery: (q: string) => void;
  onCuisine: (c: CuisineFilter) => void;
}) {
  const searchParams = useSearchParams();
  const qParam = searchParams.get("q");
  const cuisineParam = searchParams.get("cuisine");

  useEffect(() => {
    if (qParam !== null) {
      onQuery(qParam);
    }
    if (
      cuisineParam !== null &&
      CUISINE_FILTERS.includes(cuisineParam as CuisineFilter)
    ) {
      onCuisine(cuisineParam as CuisineFilter);
    }
  }, [qParam, cuisineParam, onQuery, onCuisine]);

  return null;
}

export function ExploreCatalog() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCuisine, setSelectedCuisine] = useState<CuisineFilter>("All");
  const { totalCount, subtotalInr } = useDemoCart();

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredRestaurants = useMemo(() => {
    return DEMO_RESTAURANTS.filter((restaurant) => {
      const matchesCuisine =
        selectedCuisine === "All" || restaurant.cuisine === selectedCuisine;

      if (!matchesCuisine) return false;
      if (!normalizedQuery) return true;

      const haystack = [
        restaurant.name,
        restaurant.area,
        restaurant.cuisine,
        restaurant.description,
        ...restaurant.cuisineTags,
        ...restaurant.menu.map((item) => item.name),
      ]
        .join(" ")
        .toLowerCase();

      return haystack.includes(normalizedQuery);
    });
  }, [normalizedQuery, selectedCuisine]);

  return (
    <>
      <Suspense fallback={null}>
        <ExploreQuerySync
          onQuery={setSearchQuery}
          onCuisine={setSelectedCuisine}
        />
      </Suspense>
      {/* Editorial Top Header & Demo Banner */}
      <section className="border-b border-hairline bg-cream py-10 min-[390px]:py-12 lg:py-16">
        <Container>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHeading
              as="h1"
              eyebrow="Food Discovery · Frontend Demonstration"
              heading="Explore local flavours."
              description="Browse illustrative kitchens and sample menus styled after everyday neighbourhood dining across Visakhapatnam and Anakapalli—with transparent menu prices, Delivery, and Self-Collect options."
            />

            {totalCount > 0 && (
              <Link
                href="/explore/cart"
                className="inline-flex min-h-[48px] w-full items-center justify-between gap-4 rounded-[4px] border border-gold bg-deep-brown px-5 py-3 text-cream hover:bg-warm-brown lg:w-auto lg:shrink-0"
              >
                <span className="inline-flex items-center gap-2 text-[15px] font-semibold">
                  <ShoppingBag
                    className="h-4 w-4 text-gold-on-dark"
                    aria-hidden="true"
                  />
                  <span>
                    {totalCount} {totalCount === 1 ? "item" : "items"} &middot;{" "}
                    {formatInr(subtotalInr)}
                  </span>
                </span>
                <span className="inline-flex items-center gap-1 text-[14px] font-semibold text-gold-on-dark">
                  <span>View Cart</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </Link>
            )}
          </div>

          <div className="mt-6 flex items-start gap-3 rounded-[4px] border border-deep-brown/15 border-l-[3px] border-l-gold bg-white px-4 py-3.5 text-[14px] leading-[1.6] text-warm-brown sm:px-5">
            <Info
              className="mt-0.5 h-4 w-4 shrink-0 text-deep-brown"
              aria-hidden="true"
            />
            <p>
              <strong className="font-semibold text-deep-brown">
                Demonstration data notice:
              </strong>{" "}
              Restaurants, dish photographs, and sample prices on{" "}
              <span className="font-semibold text-deep-brown">/explore</span>{" "}
              are illustrative previews built locally in your browser—they do
              not represent live restaurant availability, active merchant
              listings, or real order placement.
            </p>
          </div>

          <DemoJourneyBar activeStep="explore" cartCount={totalCount} />
        </Container>
      </section>

      {/* Search & Cuisine Filter Bar + Demo Restaurant Grid */}
      <section className="bg-white py-10 min-[390px]:py-12 lg:py-16">
        <Container>
          {/* Search + Filters */}
          <div className="flex flex-col gap-5 border-b border-hairline pb-7">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="relative w-full sm:max-w-[460px]">
                <label htmlFor="explore-search" className="sr-only">
                  Search demo restaurants or dishes
                </label>
                <Search
                  className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-warm-brown"
                  aria-hidden="true"
                />
                <input
                  id="explore-search"
                  type="search"
                  value={searchQuery}
                  onChange={(event) => setSearchQuery(event.target.value)}
                  placeholder="Search kitchens or dishes (e.g., Biryani, Dosa, Momos)..."
                  className="min-h-[46px] w-full rounded-[4px] border border-deep-brown/25 bg-cream-soft py-2.5 pl-10 pr-12 text-[15px] text-deep-brown placeholder:text-warm-brown/75 focus:border-deep-brown focus:bg-white"
                />
                {searchQuery && (
                  <button
                    type="button"
                    aria-label="Clear search query"
                    onClick={() => setSearchQuery("")}
                    className="absolute right-0.5 top-1/2 flex h-[44px] w-[44px] -translate-y-1/2 items-center justify-center rounded-[3px] text-warm-brown hover:bg-cream hover:text-deep-brown"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                )}
              </div>

              <p className="text-[14px] font-medium text-warm-brown">
                Showing{" "}
                <span className="font-semibold text-deep-brown">
                  {filteredRestaurants.length}
                </span>{" "}
                of {DEMO_RESTAURANTS.length} illustrative demo kitchens
              </p>
            </div>

            <div
              role="group"
              aria-label="Filter by cuisine"
              className="flex flex-wrap gap-2"
            >
              {CUISINE_FILTERS.map((cuisine) => {
                const isSelected = selectedCuisine === cuisine;
                return (
                  <button
                    key={cuisine}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setSelectedCuisine(cuisine)}
                    className={`min-h-[44px] rounded-[4px] border px-3.5 py-2 text-[14px] font-semibold ${
                      isSelected
                        ? "border-deep-brown bg-deep-brown text-cream"
                        : "border-deep-brown/20 bg-cream-soft text-deep-brown hover:border-gold hover:bg-cream"
                    }`}
                  >
                    {cuisine}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Results Grid */}
          {filteredRestaurants.length === 0 ? (
            <div className="mt-10 rounded-[6px] border border-hairline bg-cream-soft p-8 text-center">
              <h2 className="font-editorial text-2xl font-semibold text-deep-brown">
                No demo kitchens matched &ldquo;{searchQuery}&rdquo;
              </h2>
              <p className="mt-2 text-base text-warm-brown">
                Try clearing your search filter or choosing another cuisine
                category.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  setSelectedCuisine("All");
                }}
                className="mt-5 inline-flex min-h-[44px] items-center justify-center rounded-[4px] border border-deep-brown bg-deep-brown px-5 py-2.5 text-[15px] font-semibold text-cream hover:bg-warm-brown"
              >
                Reset filters
              </button>
            </div>
          ) : (
            <div className="mt-8 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
              {filteredRestaurants.map((restaurant, index) => {
                const featuredDishes = restaurant.menu.slice(0, 2);
                return (
                  <article
                    key={restaurant.slug}
                    className="flex flex-col justify-between overflow-hidden rounded-[6px] border border-deep-brown/15 bg-cream-soft hover:border-gold"
                  >
                    <div>
                      <div className="relative aspect-[4/3] w-full overflow-hidden bg-cream">
                        <Image
                          src={restaurant.coverImage}
                          alt={restaurant.coverAlt}
                          fill
                          loading={index < 3 ? "eager" : "lazy"}
                          sizes="(min-width: 1024px) 380px, (min-width: 768px) 46vw, 100vw"
                          className="object-cover"
                        />
                      </div>

                      <div className="p-5 min-[390px]:p-6">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="inline-block rounded-[3px] border border-gold bg-cream px-2 py-0.5 text-[12px] font-semibold uppercase tracking-[0.06em] text-deep-brown">
                            Demo Partner
                          </span>
                          <span className="text-[12.5px] font-semibold text-warm-brown">
                            {restaurant.cuisine}
                          </span>
                        </div>

                        <h2 className="mt-2 font-editorial text-2xl font-semibold leading-snug text-deep-brown">
                          <Link
                            href={`/explore/restaurants/${restaurant.slug}`}
                            className="inline-flex min-h-[44px] w-full items-center py-1 hover:text-warm-brown hover:underline hover:decoration-gold hover:underline-offset-4"
                          >
                            {restaurant.name}
                          </Link>
                        </h2>

                        <div className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[13.5px] font-medium text-warm-brown">
                          <span>{restaurant.area}</span>
                          <span aria-hidden="true">&middot;</span>
                          <span className="whitespace-nowrap">
                            {restaurant.fulfillmentNote}
                          </span>
                        </div>

                        <p className="mt-3 text-[15px] leading-[1.6] text-warm-brown">
                          {restaurant.description}
                        </p>

                        <div className="mt-4 border-t border-hairline pt-3.5">
                          <p className="text-[12px] font-semibold uppercase tracking-[0.06em] text-warm-brown">
                            Featured Sample Dishes
                          </p>
                          <ul className="mt-2 space-y-2 text-[14px]">
                            {featuredDishes.map((dish) => (
                              <li
                                key={dish.id}
                                className="flex items-start justify-between gap-3 text-deep-brown"
                              >
                                <span className="min-w-0 font-medium leading-[1.45]">
                                  {dish.name}
                                </span>
                                <span className="shrink-0 whitespace-nowrap font-semibold tabular-nums leading-[1.45] text-warm-brown">
                                  {formatInr(dish.priceInr)}
                                </span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>

                    <div className="border-t border-hairline bg-white px-5 py-3 min-[390px]:px-6">
                      <Link
                        href={`/explore/restaurants/${restaurant.slug}`}
                        className="inline-flex min-h-[44px] w-full items-center justify-between gap-2 text-[15px] font-semibold text-deep-brown underline decoration-gold underline-offset-4 hover:text-warm-brown"
                      >
                        <span>View Sample Menu ({restaurant.menu.length})</span>
                        <ArrowRight
                          className="h-4 w-4 shrink-0"
                          aria-hidden="true"
                        />
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </Container>
      </section>
    </>
  );
}
