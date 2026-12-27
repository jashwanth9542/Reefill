"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { ArrowLeft, Bike, Info, ShoppingBag } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { useDemoCart } from "@/components/explore/CartProvider";
import { DemoJourneyBar } from "@/components/explore/DemoJourneyBar";
import { ActionLink } from "@/components/ui/ActionLink";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { formatInr } from "@/lib/demo-restaurants";

type FulfillmentChoice = "delivery" | "self-collect";

interface CheckoutErrors {
  customerName?: string;
  customerPhone?: string;
  deliveryAddress?: string;
}

export function CheckoutDemoView() {
  const { items, subtotalInr, totalCount } = useDemoCart();
  const [fulfillment, setFulfillment] = useState<FulfillmentChoice>("delivery");
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [deliveryAddress, setDeliveryAddress] = useState("");
  const [notes, setNotes] = useState("");
  const [errors, setErrors] = useState<CheckoutErrors>({});
  const [submittedDemo, setSubmittedDemo] = useState(false);

  function handleConfirm(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors: CheckoutErrors = {};

    if (customerName.trim().length < 2) {
      nextErrors.customerName =
        "Please enter an illustrative name (at least 2 characters).";
    }
    const digitsOnly = customerPhone.replace(/\D/g, "");
    if (digitsOnly.length < 10) {
      nextErrors.customerPhone =
        "Please enter a 10-digit demonstration phone number.";
    }
    if (fulfillment === "delivery" && deliveryAddress.trim().length < 6) {
      nextErrors.deliveryAddress =
        "Please enter a sample delivery address for the delivery demonstration.";
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) {
      setSubmittedDemo(true);
      window.setTimeout(() => {
        document.getElementById("checkout-demo-status")?.focus();
      }, 0);
      return;
    }

    const firstInvalidId = nextErrors.customerName
      ? "demo-customer-name"
      : nextErrors.customerPhone
        ? "demo-customer-phone"
        : "demo-delivery-address";
    document.getElementById(firstInvalidId)?.focus();
  }

  return (
    <>
      <section className="border-b border-hairline bg-cream py-10 min-[390px]:py-12 lg:py-16">
        <Container>
          <Link
            href="/explore/cart"
            className="inline-flex min-h-[44px] items-center gap-2 text-[14.5px] font-semibold text-warm-brown underline decoration-gold/70 underline-offset-4 hover:text-deep-brown"
          >
            <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Back to Demo Cart</span>
          </Link>

          <div className="mt-5">
            <SectionHeading
              as="h1"
              eyebrow="Checkout Preview · Frontend-Only Demonstration"
              heading="Checkout Demonstration"
              description="Preview how customers switch between Food Delivery and Self-Collect pickup. No payment gateway or backend submission exists on this informational site."
            />
          </div>

          <div className="mt-6 flex items-start gap-3 rounded-[4px] border border-deep-brown/15 border-l-[3px] border-l-gold bg-white px-4 py-3.5 text-[14px] leading-[1.6] text-warm-brown sm:px-5">
            <Info
              className="mt-0.5 h-4 w-4 shrink-0 text-deep-brown"
              aria-hidden="true"
            />
            <p>
              <strong className="font-semibold text-deep-brown">
                No real orders are processed here:
              </strong>{" "}
              To place an actual food order, please use the existing Reefill
              mobile application or call our team using verified contact
              numbers.
            </p>
          </div>

          <DemoJourneyBar activeStep="checkout" cartCount={totalCount} />
        </Container>
      </section>

      <section className="bg-white py-10 min-[390px]:py-14 lg:py-16">
        <Container>
          {items.length === 0 ? (
            <div className="rounded-[6px] border border-deep-brown/15 bg-cream-soft p-6 sm:p-10">
              <h2 className="font-editorial text-2xl font-semibold text-deep-brown">
                Add sample dishes before previewing checkout.
              </h2>
              <p className="mt-2.5 max-w-[54ch] text-base leading-[1.65] text-warm-brown">
                Your demo cart currently has no items. Select any sample
                restaurant on Explore to preview the cart and checkout steps.
              </p>
              <div className="mt-6">
                <ActionLink href="/explore" variant="gold">
                  Browse Demo Restaurants
                </ActionLink>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
              <form
                noValidate
                onSubmit={handleConfirm}
                className="space-y-8 lg:col-span-7"
              >
                {submittedDemo && (
                  <div
                    id="checkout-demo-status"
                    tabIndex={-1}
                    role="status"
                    aria-live="polite"
                    className="rounded-[6px] border-2 border-gold bg-deep-brown p-6 text-cream focus:outline-2 focus:outline-gold-on-dark"
                  >
                    <p className="text-[12.5px] font-semibold uppercase tracking-[0.07em] text-gold-on-dark">
                      Frontend Demonstration Notice
                    </p>
                    <p className="mt-2 font-editorial text-2xl font-semibold text-cream">
                      This is a demonstration only. Your order has not been
                      placed.
                    </p>
                    <p className="mt-2.5 text-[15px] leading-[1.6] text-cream/85">
                      No transaction occurred, no kitchen received this request,
                      and no delivery partner was scheduled.
                    </p>
                    <div className="mt-5 flex flex-wrap gap-3">
                      <Link
                        href="/explore"
                        className="inline-flex min-h-[44px] items-center justify-center rounded-[4px] border border-gold bg-gold px-4 py-2 text-[14.5px] font-semibold text-deep-brown-ink hover:bg-gold-hover"
                      >
                        Return to Explore
                      </Link>
                      <button
                        type="button"
                        onClick={() => setSubmittedDemo(false)}
                        className="inline-flex min-h-[44px] items-center justify-center rounded-[4px] border border-cream/35 px-4 py-2 text-[14.5px] font-semibold text-cream hover:border-cream"
                      >
                        Edit Demo Form
                      </button>
                    </div>
                  </div>
                )}

                {/* Step 1: Delivery vs Self-Collect */}
                <fieldset className="space-y-3 border-b border-hairline pb-7">
                  <legend className="font-editorial text-2xl font-semibold text-deep-brown">
                    1. Choose Fulfillment Mode (Demo)
                  </legend>
                  <div className="grid grid-cols-1 gap-3 pt-2 sm:grid-cols-2">
                    <button
                      type="button"
                      aria-pressed={fulfillment === "delivery"}
                      onClick={() => setFulfillment("delivery")}
                      className={`flex min-h-[68px] items-start gap-3 rounded-[4px] border p-4 text-left ${
                        fulfillment === "delivery"
                          ? "border-deep-brown bg-cream"
                          : "border-deep-brown/20 bg-cream-soft hover:border-gold"
                      }`}
                    >
                      <Bike
                        className="mt-0.5 h-5 w-5 shrink-0 text-deep-brown"
                        aria-hidden="true"
                      />
                      <div>
                        <span className="block text-[15px] font-semibold text-deep-brown">
                          Food Delivery (Demo)
                        </span>
                        <span className="mt-0.5 block text-[13.5px] text-warm-brown">
                          Enter an illustrative delivery address below.
                        </span>
                      </div>
                    </button>

                    <button
                      type="button"
                      aria-pressed={fulfillment === "self-collect"}
                      onClick={() => setFulfillment("self-collect")}
                      className={`flex min-h-[68px] items-start gap-3 rounded-[4px] border p-4 text-left ${
                        fulfillment === "self-collect"
                          ? "border-deep-brown bg-cream"
                          : "border-deep-brown/20 bg-cream-soft hover:border-gold"
                      }`}
                    >
                      <ShoppingBag
                        className="mt-0.5 h-5 w-5 shrink-0 text-deep-brown"
                        aria-hidden="true"
                      />
                      <div>
                        <span className="block text-[15px] font-semibold text-deep-brown">
                          Self-Collect Pickup (Demo)
                        </span>
                        <span className="mt-0.5 block text-[13.5px] text-warm-brown">
                          Counter pickup flow without delivery address.
                        </span>
                      </div>
                    </button>
                  </div>
                </fieldset>

                {/* Step 2: Demo Customer Information */}
                <div className="space-y-5 border-b border-hairline pb-7">
                  <h2 className="font-editorial text-2xl font-semibold text-deep-brown">
                    2. Customer Details (Illustrative Only)
                  </h2>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="demo-customer-name"
                        className="block text-[14px] font-semibold text-deep-brown"
                      >
                        Full Name *
                      </label>
                      <input
                        id="demo-customer-name"
                        type="text"
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        aria-invalid={Boolean(errors.customerName)}
                        aria-describedby={
                          errors.customerName
                            ? "demo-customer-name-error"
                            : undefined
                        }
                        placeholder="e.g., Sample Customer"
                        className="mt-1.5 min-h-[46px] w-full rounded-[4px] border border-deep-brown/25 bg-cream-soft px-3.5 py-2.5 text-[15px] text-deep-brown placeholder:text-warm-brown/65 focus:border-deep-brown focus:bg-white"
                      />
                      {errors.customerName && (
                        <p
                          id="demo-customer-name-error"
                          role="alert"
                          className="mt-1.5 text-[13.5px] font-medium text-warm-brown"
                        >
                          {errors.customerName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="demo-customer-phone"
                        className="block text-[14px] font-semibold text-deep-brown"
                      >
                        Phone Number *
                      </label>
                      <input
                        id="demo-customer-phone"
                        type="tel"
                        value={customerPhone}
                        onChange={(e) => setCustomerPhone(e.target.value)}
                        aria-invalid={Boolean(errors.customerPhone)}
                        aria-describedby={
                          errors.customerPhone
                            ? "demo-customer-phone-error"
                            : undefined
                        }
                        placeholder="e.g., 9876543210"
                        className="mt-1.5 min-h-[46px] w-full rounded-[4px] border border-deep-brown/25 bg-cream-soft px-3.5 py-2.5 text-[15px] text-deep-brown placeholder:text-warm-brown/65 focus:border-deep-brown focus:bg-white"
                      />
                      {errors.customerPhone && (
                        <p
                          id="demo-customer-phone-error"
                          role="alert"
                          className="mt-1.5 text-[13.5px] font-medium text-warm-brown"
                        >
                          {errors.customerPhone}
                        </p>
                      )}
                    </div>
                  </div>

                  {fulfillment === "delivery" ? (
                    <div>
                      <label
                        htmlFor="demo-delivery-address"
                        className="block text-[14px] font-semibold text-deep-brown"
                      >
                        Illustrative Delivery Address *
                      </label>
                      <textarea
                        id="demo-delivery-address"
                        rows={3}
                        value={deliveryAddress}
                        onChange={(e) => setDeliveryAddress(e.target.value)}
                        aria-invalid={Boolean(errors.deliveryAddress)}
                        aria-describedby={
                          errors.deliveryAddress
                            ? "demo-delivery-address-error"
                            : undefined
                        }
                        placeholder="Flat / Street / Area in Visakhapatnam or Anakapalli (demonstration input only)"
                        className="mt-1.5 w-full rounded-[4px] border border-deep-brown/25 bg-cream-soft px-3.5 py-2.5 text-[15px] text-deep-brown placeholder:text-warm-brown/65 focus:border-deep-brown focus:bg-white"
                      />
                      {errors.deliveryAddress && (
                        <p
                          id="demo-delivery-address-error"
                          role="alert"
                          className="mt-1.5 text-[13.5px] font-medium text-warm-brown"
                        >
                          {errors.deliveryAddress}
                        </p>
                      )}
                    </div>
                  ) : (
                    <div className="rounded-[4px] border border-deep-brown/15 bg-cream-soft p-4 text-[14.5px] leading-[1.6] text-warm-brown">
                      <strong className="font-semibold text-deep-brown">
                        Self-Collect Pickup Preview:
                      </strong>{" "}
                      In the Reefill mobile application, customers order ahead
                      at printed menu prices and pick up straight from the
                      participating restaurant counter.
                    </div>
                  )}

                  <div>
                    <label
                      htmlFor="demo-notes"
                      className="block text-[14px] font-semibold text-deep-brown"
                    >
                      Optional Preference Note
                    </label>
                    <input
                      id="demo-notes"
                      type="text"
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Optional note (not transmitted anywhere)"
                      className="mt-1.5 min-h-[46px] w-full rounded-[4px] border border-deep-brown/25 bg-cream-soft px-3.5 py-2.5 text-[15px] text-deep-brown placeholder:text-warm-brown/65 focus:border-deep-brown focus:bg-white"
                    />
                  </div>
                </div>

                <div>
                  <button
                    type="submit"
                    className="inline-flex min-h-[48px] w-full items-center justify-center rounded-[4px] border border-gold bg-gold px-6 py-3 text-[15.5px] font-semibold text-deep-brown-ink hover:bg-gold-hover sm:w-auto"
                  >
                    Confirm Demonstration Preview
                  </button>
                  <p className="mt-2.5 text-[13.5px] text-warm-brown">
                    Client-side demonstration only — no payment gateway or real
                    order processing is connected.
                  </p>
                </div>
              </form>

              {/* Right Column: Order Item Summary */}
              <aside className="rounded-[6px] border border-deep-brown/15 border-t-[3px] border-t-gold bg-cream p-5 sm:p-7 lg:col-span-5">
                <div className="flex items-center justify-between border-b border-hairline pb-4">
                  <h2 className="font-editorial text-2xl font-semibold text-deep-brown">
                    Item Summary
                  </h2>
                  <span className="text-[13.5px] font-semibold text-warm-brown">
                    {totalCount} {totalCount === 1 ? "item" : "items"}
                  </span>
                </div>

                <ul className="mt-4 divide-y divide-hairline">
                  {items.map((item) => (
                    <li
                      key={item.id}
                      className="flex items-baseline justify-between gap-3 py-3 text-[14.5px]"
                    >
                      <div>
                        <p className="font-semibold text-deep-brown">
                          {item.quantity} &times; {item.name}
                        </p>
                        <p className="text-[12.5px] text-warm-brown">
                          {item.restaurantName}
                        </p>
                      </div>
                      <span className="shrink-0 font-semibold tabular-nums text-deep-brown">
                        {formatInr(item.priceInr * item.quantity)}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="mt-4 flex items-baseline justify-between border-t border-hairline pt-4">
                  <span className="text-base font-semibold text-deep-brown">
                    Estimated Demo Total
                  </span>
                  <span className="font-editorial text-2xl font-semibold tabular-nums text-deep-brown">
                    {formatInr(subtotalInr)}
                  </span>
                </div>
              </aside>
            </div>
          )}
        </Container>
      </section>
    </>
  );
}
