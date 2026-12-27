"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Info, Minus, Plus, Trash2 } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { useDemoCart } from "@/components/explore/CartProvider";
import { DemoJourneyBar } from "@/components/explore/DemoJourneyBar";
import { ActionLink } from "@/components/ui/ActionLink";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { formatInr } from "@/lib/demo-restaurants";

export function CartView() {
  const {
    items,
    totalCount,
    subtotalInr,
    updateQuantity,
    removeItem,
    clearCart,
  } = useDemoCart();

  return (
    <>
      <section className="border-b border-hairline bg-cream py-10 min-[390px]:py-12 lg:py-16">
        <Container>
          <Link
            href="/explore"
            className="inline-flex min-h-[44px] items-center gap-2 text-[14.5px] font-semibold text-warm-brown underline decoration-gold/70 underline-offset-4 hover:text-deep-brown"
          >
            <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Continue browsing demo kitchens</span>
          </Link>

          <div className="mt-5">
            <SectionHeading
              as="h1"
              eyebrow="Frontend Cart · Browser-Only State"
              heading="Your Demo Cart"
              description="Review selected illustrative dishes, adjust quantities, or clear your local cart before previewing the checkout demonstration."
            />
          </div>

          <DemoJourneyBar activeStep="cart" cartCount={totalCount} />
        </Container>
      </section>

      <section className="bg-white py-10 min-[390px]:py-14 lg:py-16">
        <Container>
          {items.length === 0 ? (
            <div className="rounded-[6px] border border-deep-brown/15 border-t-[3px] border-t-gold bg-cream-soft p-6 sm:p-10">
              <h2 className="font-editorial text-2xl font-semibold text-deep-brown sm:text-[28px]">
                Your demonstration cart is empty.
              </h2>
              <p className="mt-2.5 max-w-[54ch] text-base leading-[1.65] text-warm-brown">
                Explore sample kitchens and add illustrative dishes to see live
                subtotal calculation and the frontend checkout flow.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <ActionLink href="/explore" variant="gold">
                  Browse Demo Restaurants
                </ActionLink>
                <ActionLink
                  href="/explore/restaurants/waltair-spice-kitchen"
                  variant="outline"
                >
                  Open Waltair Spice Sample
                </ActionLink>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-8">
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-hairline pb-4">
                  <p className="text-[15px] font-semibold text-deep-brown">
                    {totalCount} {totalCount === 1 ? "dish" : "dishes"} saved
                    locally
                  </p>
                  <button
                    type="button"
                    onClick={clearCart}
                    className="inline-flex min-h-[44px] items-center gap-1.5 rounded-[4px] border border-deep-brown/20 px-3.5 py-2 text-[14px] font-semibold text-warm-brown hover:border-deep-brown hover:text-deep-brown"
                  >
                    <Trash2 className="h-4 w-4" aria-hidden="true" />
                    <span>Clear Cart</span>
                  </button>
                </div>

                <ul className="divide-y divide-hairline">
                  {items.map((item) => (
                    <li
                      key={item.id}
                      className="flex flex-col gap-4 py-6 sm:flex-row sm:items-center sm:justify-between"
                    >
                      <div className="flex items-start gap-4">
                        <div className="relative h-20 w-24 shrink-0 overflow-hidden rounded-[4px] bg-cream-soft ring-1 ring-deep-brown/12">
                          <Image
                            src={item.imageSrc}
                            alt={item.name}
                            fill
                            loading="lazy"
                            sizes="96px"
                            className="object-cover"
                          />
                        </div>
                        <div className="min-w-0">
                          <Link
                            href={`/explore/restaurants/${item.restaurantSlug}`}
                            className="inline-flex min-h-[44px] items-center text-[12.5px] font-semibold uppercase tracking-[0.06em] text-warm-brown underline decoration-gold/60 underline-offset-4 hover:text-deep-brown"
                          >
                            {item.restaurantName}
                          </Link>
                          <h2 className="font-editorial text-xl font-semibold text-deep-brown">
                            {item.name}
                          </h2>
                          <p className="mt-1 text-[14.5px] text-warm-brown tabular-nums">
                            {formatInr(item.priceInr)} each &middot;{" "}
                            {item.dietary}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center justify-between gap-4 sm:justify-end">
                        <div
                          role="group"
                          aria-label={`Quantity controls for ${item.name}`}
                          className="inline-flex items-center rounded-[4px] border border-deep-brown bg-cream"
                        >
                          <button
                            type="button"
                            aria-label={`Decrease quantity of ${item.name}`}
                            onClick={() => updateQuantity(item.id, -1)}
                            className="inline-flex h-[44px] w-[44px] items-center justify-center text-deep-brown hover:bg-cream-soft"
                          >
                            <Minus className="h-4 w-4" aria-hidden="true" />
                          </button>
                          <span className="min-w-[36px] text-center text-[15px] font-semibold tabular-nums text-deep-brown">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            aria-label={`Increase quantity of ${item.name}`}
                            onClick={() => updateQuantity(item.id, 1)}
                            className="inline-flex h-[44px] w-[44px] items-center justify-center text-deep-brown hover:bg-cream-soft"
                          >
                            <Plus className="h-4 w-4" aria-hidden="true" />
                          </button>
                        </div>

                        <div className="flex items-center gap-3">
                          <span className="min-w-[78px] text-right font-editorial text-xl font-semibold tabular-nums text-deep-brown">
                            {formatInr(item.priceInr * item.quantity)}
                          </span>
                          <button
                            type="button"
                            aria-label={`Remove ${item.name} from cart`}
                            onClick={() => removeItem(item.id)}
                            className="inline-flex h-[44px] w-[44px] items-center justify-center rounded-[4px] border border-hairline text-warm-brown hover:border-deep-brown hover:text-deep-brown"
                          >
                            <Trash2 className="h-4 w-4" aria-hidden="true" />
                          </button>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              <aside className="rounded-[6px] border border-deep-brown/15 border-t-[3px] border-t-gold bg-cream p-5 sm:p-7 lg:col-span-4">
                <h2 className="font-editorial text-2xl font-semibold text-deep-brown">
                  Estimated Demo Total
                </h2>
                <dl className="mt-5 space-y-3 border-b border-hairline pb-4 text-[15px]">
                  <div className="flex items-center justify-between text-warm-brown">
                    <dt>Sample Menu Subtotal</dt>
                    <dd className="font-semibold tabular-nums text-deep-brown">
                      {formatInr(subtotalInr)}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between text-warm-brown">
                    <dt>Pricing basis</dt>
                    <dd className="font-medium text-deep-brown">
                      Menu card rates (Demo)
                    </dd>
                  </div>
                </dl>

                <div className="mt-4 flex items-baseline justify-between">
                  <span className="text-base font-semibold text-deep-brown">
                    Estimated Demo Total
                  </span>
                  <span className="font-editorial text-2xl font-semibold tabular-nums text-deep-brown">
                    {formatInr(subtotalInr)}
                  </span>
                </div>

                <div className="mt-4 flex items-start gap-2.5 border-l-2 border-gold pl-3 text-[13.5px] leading-[1.55] text-warm-brown">
                  <Info
                    className="mt-0.5 h-4 w-4 shrink-0 text-deep-brown"
                    aria-hidden="true"
                  />
                  <span>
                    Calculated locally without fabricated taxes, delivery fees,
                    or external billing.
                  </span>
                </div>

                <div className="mt-6 space-y-2.5">
                  <Link
                    href="/explore/checkout"
                    className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-[4px] border border-gold bg-gold px-5 py-3 text-[15px] font-semibold text-deep-brown-ink hover:bg-gold-hover"
                  >
                    <span>Proceed to Checkout Demo</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <Link
                    href="/explore"
                    className="inline-flex min-h-[44px] w-full items-center justify-center rounded-[4px] border border-deep-brown/25 bg-white px-5 py-2.5 text-[14.5px] font-semibold text-deep-brown hover:border-deep-brown"
                  >
                    Add More Demo Dishes
                  </Link>
                </div>
              </aside>
            </div>
          )}
        </Container>
      </section>
    </>
  );
}
