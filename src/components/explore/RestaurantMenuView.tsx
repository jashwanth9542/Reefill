"use client";

import { useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Info,
  Minus,
  Plus,
  ShoppingBag,
} from "lucide-react";
import { Container } from "@/components/layout/Container";
import { useDemoCart } from "@/components/explore/CartProvider";
import { DemoJourneyBar } from "@/components/explore/DemoJourneyBar";
import {
  formatInr,
  type DemoMenuItem,
  type DemoRestaurant,
} from "@/lib/demo-restaurants";

interface RestaurantMenuViewProps {
  restaurant: DemoRestaurant;
}

export function RestaurantMenuView({ restaurant }: RestaurantMenuViewProps) {
  const {
    items,
    totalCount,
    subtotalInr,
    addItem,
    updateQuantity,
    getItemQuantity,
  } = useDemoCart();

  const groupedCategories = useMemo(() => {
    const groups = new Map<string, DemoMenuItem[]>();
    for (const item of restaurant.menu) {
      const existing = groups.get(item.category) ?? [];
      existing.push(item);
      groups.set(item.category, existing);
    }
    return Array.from(groups.entries());
  }, [restaurant.menu]);

  const restaurantCartItems = useMemo(
    () => items.filter((item) => item.restaurantSlug === restaurant.slug),
    [items, restaurant.slug],
  );

  return (
    <>
      {/* Top Restaurant Editorial Header */}
      <section className="border-b border-hairline bg-cream py-8 min-[390px]:py-12 lg:py-16">
        <Container>
          <Link
            href="/explore"
            className="inline-flex min-h-[44px] items-center gap-2 text-[14.5px] font-semibold text-warm-brown underline decoration-gold/70 underline-offset-4 hover:text-deep-brown"
          >
            <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Back to Explore Demo Kitchens</span>
          </Link>

          <div className="mt-6 grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[4px] bg-cream-soft ring-1 ring-deep-brown/15">
                <Image
                  src={restaurant.coverImage}
                  alt={restaurant.coverAlt}
                  fill
                  priority
                  sizes="(min-width: 1024px) 460px, 100vw"
                  className="object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="rounded-[3px] border border-gold bg-white px-2.5 py-1 text-[12px] font-semibold uppercase tracking-[0.06em] text-deep-brown">
                  Demonstration Partner Menu
                </span>
                <span className="text-[13px] font-semibold uppercase tracking-[0.05em] text-warm-brown">
                  {restaurant.cuisine}
                </span>
              </div>

              <h1 className="mt-3 font-editorial text-[32px] font-semibold leading-[1.12] text-deep-brown min-[375px]:text-[36px] lg:text-[46px]">
                {restaurant.name}
              </h1>
              <p className="mt-2 text-[15px] font-medium text-warm-brown">
                {restaurant.area} &middot; {restaurant.fulfillmentNote}
              </p>
              <p className="mt-4 max-w-[58ch] text-base leading-[1.68] text-warm-brown sm:text-[17px]">
                {restaurant.description}
              </p>

              <div className="mt-5 flex items-start gap-2.5 border-l-2 border-gold pl-3.5 text-[14px] leading-[1.55] text-warm-brown">
                <Info
                  className="mt-0.5 h-4 w-4 shrink-0 text-deep-brown"
                  aria-hidden="true"
                />
                <span>
                  Illustrative demo menu with indicative pricing. Adding items
                  updates only your browser&apos;s local demonstration cart.
                </span>
              </div>
            </div>
          </div>

          <DemoJourneyBar activeStep="restaurant" cartCount={totalCount} />
        </Container>
      </section>

      {/* Menu List + Persistent Summary Panel */}
      <section className="bg-white py-10 min-[390px]:py-12 lg:py-16">
        <Container>
          {totalCount > 0 && (
            <div className="mb-8 flex flex-wrap items-center justify-between gap-4 rounded-[4px] border border-gold bg-deep-brown px-5 py-3.5 text-cream lg:hidden">
              <div className="flex items-center gap-2.5">
                <ShoppingBag
                  className="h-4 w-4 shrink-0 text-gold-on-dark"
                  aria-hidden="true"
                />
                <span className="text-[15px] font-semibold">
                  {totalCount} {totalCount === 1 ? "item" : "items"} &middot;{" "}
                  {formatInr(subtotalInr)}
                </span>
              </div>
              <Link
                href="/explore/cart"
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-[4px] border border-gold bg-gold px-4 py-2 text-[14px] font-semibold text-deep-brown-ink hover:bg-gold-hover"
              >
                <span>Review Cart</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          )}

          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Menu Categories */}
            <div className="space-y-10 lg:col-span-8">
              {groupedCategories.map(([categoryName, dishes]) => (
                <div key={categoryName}>
                  <div className="border-b border-hairline pb-3">
                    <h2 className="font-editorial text-2xl font-semibold text-deep-brown">
                      {categoryName} ({dishes.length})
                    </h2>
                  </div>

                  <ul className="divide-y divide-hairline">
                    {dishes.map((dish) => {
                      const qty = getItemQuantity(dish.id);
                      return (
                        <li
                          key={dish.id}
                          className="flex flex-col gap-5 py-6 sm:flex-row sm:items-start sm:justify-between"
                        >
                          <div className="flex items-start gap-4">
                            <div className="relative h-20 w-24 shrink-0 overflow-hidden rounded-[4px] bg-cream-soft ring-1 ring-deep-brown/12 sm:h-24 sm:w-28">
                              <Image
                                src={dish.imageSrc}
                                alt={dish.imageAlt}
                                fill
                                loading="lazy"
                                sizes="112px"
                                className="object-cover"
                              />
                            </div>

                            <div className="min-w-0">
                              <div className="flex flex-wrap items-center gap-2">
                                <span
                                  className={`rounded-[3px] border px-2 py-0.5 text-[12px] font-semibold uppercase tracking-[0.05em] ${
                                    dish.dietary === "Veg"
                                      ? "border-warm-brown/40 bg-cream-soft text-warm-brown"
                                      : "border-deep-brown bg-deep-brown text-cream"
                                  }`}
                                >
                                  {dish.dietary}
                                </span>
                                {dish.isPopular && (
                                  <span className="text-[12px] font-semibold uppercase tracking-[0.05em] text-warm-brown">
                                    &middot; Popular Sample
                                  </span>
                                )}
                              </div>

                              <h3 className="mt-1.5 font-editorial text-xl font-semibold leading-snug text-deep-brown">
                                {dish.name}
                              </h3>
                              <p className="mt-1 text-[16px] font-semibold tabular-nums text-deep-brown">
                                {formatInr(dish.priceInr)}
                              </p>
                              <p className="mt-1.5 max-w-[48ch] text-[14.5px] leading-[1.6] text-warm-brown">
                                {dish.description}
                              </p>
                            </div>
                          </div>

                          {/* Quantity Controls */}
                          <div className="shrink-0 sm:pt-2">
                            {qty === 0 ? (
                              <button
                                type="button"
                                onClick={() =>
                                  addItem({
                                    id: dish.id,
                                    restaurantSlug: restaurant.slug,
                                    restaurantName: restaurant.name,
                                    name: dish.name,
                                    priceInr: dish.priceInr,
                                    dietary: dish.dietary,
                                    imageSrc: dish.imageSrc,
                                  })
                                }
                                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-[4px] border border-gold bg-gold px-5 py-2 text-[14.5px] font-semibold text-deep-brown-ink hover:border-gold-hover hover:bg-gold-hover sm:w-auto"
                              >
                                <Plus className="h-4 w-4" aria-hidden="true" />
                                <span>Add</span>
                              </button>
                            ) : (
                              <div
                                role="group"
                                aria-label={`Quantity controls for ${dish.name}`}
                                className="inline-flex w-full items-center justify-between rounded-[4px] border border-deep-brown bg-cream sm:w-auto"
                              >
                                <button
                                  type="button"
                                  aria-label={`Decrease quantity of ${dish.name}`}
                                  onClick={() => updateQuantity(dish.id, -1)}
                                  className="inline-flex h-[44px] w-[44px] items-center justify-center text-deep-brown hover:bg-cream-soft"
                                >
                                  <Minus
                                    className="h-4 w-4"
                                    aria-hidden="true"
                                  />
                                </button>
                                <span className="min-w-[36px] text-center text-[15px] font-semibold tabular-nums text-deep-brown">
                                  {qty}
                                </span>
                                <button
                                  type="button"
                                  aria-label={`Increase quantity of ${dish.name}`}
                                  onClick={() => updateQuantity(dish.id, 1)}
                                  className="inline-flex h-[44px] w-[44px] items-center justify-center text-deep-brown hover:bg-cream-soft"
                                >
                                  <Plus
                                    className="h-4 w-4"
                                    aria-hidden="true"
                                  />
                                </button>
                              </div>
                            )}
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}
            </div>

            {/* Sidebar Cart Summary */}
            <aside className="rounded-[6px] border border-deep-brown/15 border-t-[3px] border-t-gold bg-cream p-5 sm:p-6 lg:sticky lg:top-8 lg:col-span-4">
              <div className="flex items-center justify-between gap-2 border-b border-hairline pb-4">
                <div className="flex items-center gap-2 text-deep-brown">
                  <ShoppingBag
                    className="h-4 w-4 text-warm-brown"
                    aria-hidden="true"
                  />
                  <h2 className="font-editorial text-xl font-semibold">
                    Demo Cart Summary
                  </h2>
                </div>
                <span className="text-[13px] font-semibold tabular-nums text-warm-brown">
                  {totalCount} {totalCount === 1 ? "item" : "items"}
                </span>
              </div>

              {totalCount === 0 ? (
                <div className="mt-4 space-y-4">
                  <p className="text-[15px] leading-[1.6] text-warm-brown">
                    Select dishes from this sample menu to test Reefill&apos;s
                    frontend cart and checkout flow.
                  </p>
                  <Link
                    href="/explore"
                    className="inline-flex min-h-[44px] w-full items-center justify-center rounded-[4px] border border-deep-brown/30 bg-white px-4 py-2 text-[14px] font-semibold text-deep-brown hover:border-deep-brown"
                  >
                    Browse All Demo Kitchens
                  </Link>
                </div>
              ) : (
                <>
                  {restaurantCartItems.length > 0 && (
                    <ul className="mt-4 divide-y divide-hairline">
                      {restaurantCartItems.map((item) => (
                        <li
                          key={item.id}
                          className="flex items-baseline justify-between gap-3 py-2.5 text-[14.5px]"
                        >
                          <span className="text-deep-brown">
                            {item.quantity} &times; {item.name}
                          </span>
                          <span className="shrink-0 font-semibold tabular-nums text-warm-brown">
                            {formatInr(item.priceInr * item.quantity)}
                          </span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {totalCount >
                    restaurantCartItems.reduce((s, i) => s + i.quantity, 0) && (
                    <p className="mt-3 text-[13.5px] text-warm-brown">
                      Includes items from other demo kitchens in your cart.
                    </p>
                  )}

                  <div className="mt-4 flex items-baseline justify-between border-t border-hairline pt-4">
                    <span className="text-[14.5px] font-semibold text-warm-brown">
                      Estimated Demo Subtotal
                    </span>
                    <span className="font-editorial text-2xl font-semibold tabular-nums text-deep-brown">
                      {formatInr(subtotalInr)}
                    </span>
                  </div>

                  <div className="mt-5 space-y-2.5">
                    <Link
                      href="/explore/cart"
                      className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-[4px] border border-gold bg-gold px-5 py-2.5 text-[15px] font-semibold text-deep-brown-ink hover:bg-gold-hover"
                    >
                      <span>Review Cart</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                    <Link
                      href="/explore/checkout"
                      className="inline-flex min-h-[44px] w-full items-center justify-center rounded-[4px] border border-deep-brown/30 bg-white px-5 py-2 text-[14.5px] font-semibold text-deep-brown hover:border-deep-brown"
                    >
                      Proceed to Demo Checkout
                    </Link>
                  </div>
                </>
              )}
            </aside>
          </div>
        </Container>
      </section>
    </>
  );
}
