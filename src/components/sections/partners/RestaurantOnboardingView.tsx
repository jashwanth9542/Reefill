"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { Cpu, Info, Phone, ShieldCheck, Store } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { EditorialImage } from "@/components/ui/EditorialImage";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { VERIFIED_CONTACT } from "@/lib/content";
import { PREVIEW_IMAGES } from "@/lib/images";

interface OnboardingFormState {
  restaurantName: string;
  contactPerson: string;
  phone: string;
  email: string;
  location: string;
  message: string;
}

type OnboardingErrors = Partial<Record<keyof OnboardingFormState, string>>;

const INITIAL_FORM: OnboardingFormState = {
  restaurantName: "",
  contactPerson: "",
  phone: "",
  email: "",
  location: "",
  message: "",
};

const APPROVED_PARTNER_BENEFITS = [
  {
    number: "01",
    title: "Low-to-Zero Commission Model",
    detail:
      "Including Reefill’s 0% commission campaign so independent hotels, restaurants, cafes, and cloud kitchens keep what they earn.",
    icon: ShieldCheck,
  },
  {
    number: "02",
    title: "Exact Dine-In Menu Pricing",
    detail:
      "List dishes at printed menu-card prices with zero inflated customer-facing markups, building direct trust with neighbourhood guests.",
    icon: Store,
  },
  {
    number: "03",
    title: "Integrated POS & Dual Fulfillment",
    detail:
      "Manage Food Delivery, counter Self-Collect pickup, and integrated Point of Sale (POS) workflows inside one system from M/s. Dhanush Techno Systems.",
    icon: Cpu,
  },
] as const;

export function RestaurantOnboardingView() {
  const [form, setForm] = useState<OnboardingFormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<OnboardingErrors>({});
  const [submittedDemo, setSubmittedDemo] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors: OnboardingErrors = {};

    if (form.restaurantName.trim().length < 2) {
      nextErrors.restaurantName =
        "Please enter the restaurant or kitchen name.";
    }
    if (form.contactPerson.trim().length < 2) {
      nextErrors.contactPerson = "Please enter the contact person’s name.";
    }
    const phoneDigits = form.phone.replace(/\D/g, "");
    if (phoneDigits.length < 10) {
      nextErrors.phone = "Please enter a valid 10-digit phone number.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = "Please enter a valid email address format.";
    }
    if (form.location.trim().length < 2) {
      nextErrors.location =
        "Please specify your restaurant city or neighbourhood.";
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) {
      setSubmittedDemo(true);
      window.setTimeout(() => {
        document.getElementById("onboarding-demo-status")?.focus();
      }, 0);
      return;
    }

    const firstInvalidId = nextErrors.restaurantName
      ? "partner-restaurant-name"
      : nextErrors.contactPerson
        ? "partner-contact-person"
        : nextErrors.phone
          ? "partner-phone"
          : nextErrors.email
            ? "partner-email"
            : "partner-location";
    document.getElementById(firstInvalidId)?.focus();
  }

  return (
    <>
      {/* Hero */}
      <section className="border-b border-hairline bg-cream py-12 md:py-16 lg:py-20">
        <Container>
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6">
              <SectionHeading
                as="h1"
                eyebrow="Restaurant Onboarding · Reefill"
                heading="Built for local kitchens to protect every margin."
                description="M/s. Dhanush Techno Systems partners with independent hotels, restaurants, cafes, and cloud kitchens across Visakhapatnam and Anakapalli through low-to-zero commissions, exact menu pricing, and integrated POS management."
              />
              <div className="mt-7 grid grid-cols-1 gap-3 min-[460px]:flex min-[460px]:flex-wrap min-[460px]:items-center">
                <a
                  href="#onboarding-demo"
                  className="inline-flex min-h-[46px] w-full items-center justify-center rounded-[4px] border border-gold bg-gold px-6 py-3 text-[15px] font-semibold text-deep-brown-ink hover:bg-gold-hover min-[460px]:w-auto"
                >
                  Preview Onboarding Enquiry
                </a>
                <Link
                  href="/partners"
                  className="inline-flex min-h-[46px] w-full items-center justify-center rounded-[4px] border border-deep-brown/30 px-6 py-3 text-[15px] font-semibold text-deep-brown hover:border-deep-brown hover:bg-deep-brown/5 min-[460px]:w-auto"
                >
                  All Partnerships
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <EditorialImage
                image={PREVIEW_IMAGES.restaurantOnboarding}
                aspectClass="aspect-[4/3]"
                sizes="(min-width: 1024px) 540px, calc(100vw - 32px)"
                priority
                showIllustrativeLabel
              />
            </div>
          </div>
        </Container>
      </section>

      {/* Approved Benefits */}
      <section className="border-b border-hairline bg-white py-14 md:py-20">
        <Container>
          <SectionHeading
            eyebrow="Kitchen Benefits"
            heading="Honest partnership fundamentals."
            description="What local kitchens gain by collaborating with Reefill across Food Delivery, Self-Collect pickup, and integrated POS."
          />

          <div className="mt-10 grid grid-cols-1 divide-y divide-hairline border-y border-hairline md:grid-cols-3 md:gap-10 md:divide-y-0 md:border-y-0">
            {APPROVED_PARTNER_BENEFITS.map((benefit) => {
              const Icon = benefit.icon;
              return (
                <article
                  key={benefit.number}
                  className="py-6 md:border-t-2 md:border-t-gold md:py-0 md:pt-6"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-[12.5px] font-semibold uppercase tracking-[0.07em] text-warm-brown">
                      {benefit.number}
                    </span>
                    <Icon
                      className="h-4 w-4 text-warm-brown"
                      aria-hidden="true"
                    />
                  </div>
                  <h2 className="mt-3 font-editorial text-2xl font-semibold text-deep-brown">
                    {benefit.title}
                  </h2>
                  <p className="mt-2.5 text-base leading-[1.68] text-warm-brown sm:text-[15.5px]">
                    {benefit.detail}
                  </p>
                </article>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Frontend Enquiry Form Demo + Direct Verified Contact */}
      <section
        id="onboarding-demo"
        className="scroll-mt-8 bg-cream-soft py-14 md:py-20"
      >
        <Container>
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <SectionHeading
                eyebrow="Onboarding Pathway"
                heading="Start a restaurant conversation."
                description="Use the interactive form preview to test enquiry preparation, or connect straight with M/s. Dhanush Techno Systems by phone."
              />

              <div className="mt-6 flex items-start gap-3 border-l-2 border-gold pl-4 text-[14.5px] leading-[1.6] text-warm-brown">
                <Info
                  className="mt-0.5 h-4 w-4 shrink-0 text-deep-brown"
                  aria-hidden="true"
                />
                <p>
                  This onboarding form runs purely in your browser as a frontend
                  demonstration. For live restaurant onboarding, call our
                  verified lines below.
                </p>
              </div>

              <div className="mt-8 border-t border-hairline pt-6">
                <p className="text-[12.5px] font-semibold uppercase tracking-[0.07em] text-warm-brown">
                  Verified Onboarding Lines ({VERIFIED_CONTACT.companyName})
                </p>
                <ul className="mt-3 space-y-1.5">
                  {VERIFIED_CONTACT.contactNumbers.map((num) => (
                    <li key={num}>
                      <a
                        href={`tel:${num.replace(/\s+/g, "")}`}
                        className="inline-flex min-h-[44px] items-center gap-2.5 text-base font-semibold tabular-nums text-deep-brown underline decoration-gold underline-offset-4 hover:text-warm-brown"
                      >
                        <Phone
                          className="h-4 w-4 shrink-0 text-warm-brown"
                          aria-hidden="true"
                        />
                        <span>{num}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="rounded-[6px] border border-deep-brown/15 border-t-[3px] border-t-gold bg-white p-5 sm:p-8 lg:col-span-7">
              <form noValidate onSubmit={handleSubmit} className="space-y-5">
                {submittedDemo && (
                  <div
                    id="onboarding-demo-status"
                    tabIndex={-1}
                    role="status"
                    aria-live="polite"
                    className="rounded-[4px] border border-gold bg-deep-brown p-5 text-cream focus:outline-2 focus:outline-gold-on-dark"
                  >
                    <p className="text-[12px] font-semibold uppercase tracking-[0.07em] text-gold-on-dark">
                      Frontend Demonstration Notice
                    </p>
                    <p className="mt-1.5 font-editorial text-xl font-semibold text-cream">
                      This is a frontend demonstration. Please use the verified
                      Reefill contact details to make a real enquiry.
                    </p>
                    <p className="mt-2 text-[14.5px] text-cream/85">
                      Call{" "}
                      <a
                        href="tel:+919515080666"
                        className="font-semibold text-gold-on-dark underline underline-offset-4"
                      >
                        +91 9515080666
                      </a>{" "}
                      to reach M/s. Dhanush Techno Systems directly.
                    </p>
                    <div className="mt-4">
                      <button
                        type="button"
                        onClick={() => {
                          setForm(INITIAL_FORM);
                          setErrors({});
                          setSubmittedDemo(false);
                        }}
                        className="inline-flex min-h-[44px] items-center justify-center rounded-[4px] border border-cream/35 px-4 py-2 text-[14px] font-semibold text-cream hover:border-gold hover:text-gold-on-dark"
                      >
                        Reset Onboarding Demo
                      </button>
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="partner-restaurant-name"
                      className="block text-[14px] font-semibold text-deep-brown"
                    >
                      Restaurant name *
                    </label>
                    <input
                      id="partner-restaurant-name"
                      type="text"
                      value={form.restaurantName}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          restaurantName: e.target.value,
                        }))
                      }
                      placeholder="e.g., Coastal Spice Kitchen"
                      aria-invalid={Boolean(errors.restaurantName)}
                      aria-describedby={
                        errors.restaurantName
                          ? "partner-restaurant-name-error"
                          : undefined
                      }
                      className="mt-1.5 min-h-[46px] w-full rounded-[4px] border border-deep-brown/25 bg-cream-soft px-3.5 py-2.5 text-[15px] text-deep-brown placeholder:text-warm-brown/65 focus:border-deep-brown focus:bg-white"
                    />
                    {errors.restaurantName && (
                      <p
                        id="partner-restaurant-name-error"
                        role="alert"
                        className="mt-1.5 text-[13.5px] font-medium text-warm-brown"
                      >
                        {errors.restaurantName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="partner-contact-person"
                      className="block text-[14px] font-semibold text-deep-brown"
                    >
                      Contact person *
                    </label>
                    <input
                      id="partner-contact-person"
                      type="text"
                      value={form.contactPerson}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          contactPerson: e.target.value,
                        }))
                      }
                      placeholder="Owner or manager name"
                      aria-invalid={Boolean(errors.contactPerson)}
                      aria-describedby={
                        errors.contactPerson
                          ? "partner-contact-person-error"
                          : undefined
                      }
                      className="mt-1.5 min-h-[46px] w-full rounded-[4px] border border-deep-brown/25 bg-cream-soft px-3.5 py-2.5 text-[15px] text-deep-brown placeholder:text-warm-brown/65 focus:border-deep-brown focus:bg-white"
                    />
                    {errors.contactPerson && (
                      <p
                        id="partner-contact-person-error"
                        role="alert"
                        className="mt-1.5 text-[13.5px] font-medium text-warm-brown"
                      >
                        {errors.contactPerson}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="partner-phone"
                      className="block text-[14px] font-semibold text-deep-brown"
                    >
                      Phone number *
                    </label>
                    <input
                      id="partner-phone"
                      type="tel"
                      value={form.phone}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, phone: e.target.value }))
                      }
                      placeholder="10-digit mobile number"
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby={
                        errors.phone ? "partner-phone-error" : undefined
                      }
                      className="mt-1.5 min-h-[46px] w-full rounded-[4px] border border-deep-brown/25 bg-cream-soft px-3.5 py-2.5 text-[15px] text-deep-brown placeholder:text-warm-brown/65 focus:border-deep-brown focus:bg-white"
                    />
                    {errors.phone && (
                      <p
                        id="partner-phone-error"
                        role="alert"
                        className="mt-1.5 text-[13.5px] font-medium text-warm-brown"
                      >
                        {errors.phone}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="partner-email"
                      className="block text-[14px] font-semibold text-deep-brown"
                    >
                      Email *
                    </label>
                    <input
                      id="partner-email"
                      type="email"
                      value={form.email}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, email: e.target.value }))
                      }
                      placeholder="name@example.com"
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={
                        errors.email ? "partner-email-error" : undefined
                      }
                      className="mt-1.5 min-h-[46px] w-full rounded-[4px] border border-deep-brown/25 bg-cream-soft px-3.5 py-2.5 text-[15px] text-deep-brown placeholder:text-warm-brown/65 focus:border-deep-brown focus:bg-white"
                    />
                    {errors.email && (
                      <p
                        id="partner-email-error"
                        role="alert"
                        className="mt-1.5 text-[13.5px] font-medium text-warm-brown"
                      >
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="partner-location"
                    className="block text-[14px] font-semibold text-deep-brown"
                  >
                    Restaurant location *
                  </label>
                  <input
                    id="partner-location"
                    type="text"
                    value={form.location}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, location: e.target.value }))
                    }
                    placeholder="Area / city (e.g., Maddilapalem, Visakhapatnam or Anakapalli)"
                    aria-invalid={Boolean(errors.location)}
                    aria-describedby={
                      errors.location ? "partner-location-error" : undefined
                    }
                    className="mt-1.5 min-h-[46px] w-full rounded-[4px] border border-deep-brown/25 bg-cream-soft px-3.5 py-2.5 text-[15px] text-deep-brown placeholder:text-warm-brown/65 focus:border-deep-brown focus:bg-white"
                  />
                  {errors.location && (
                    <p
                      id="partner-location-error"
                      role="alert"
                      className="mt-1.5 text-[13.5px] font-medium text-warm-brown"
                    >
                      {errors.location}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="partner-message"
                    className="block text-[14px] font-semibold text-deep-brown"
                  >
                    Additional message
                  </label>
                  <textarea
                    id="partner-message"
                    rows={3}
                    value={form.message}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, message: e.target.value }))
                    }
                    placeholder="Share cuisine focus, delivery / Self-Collect interest, or POS questions (demo only)"
                    className="mt-1.5 w-full rounded-[4px] border border-deep-brown/25 bg-cream-soft px-3.5 py-2.5 text-[15px] text-deep-brown placeholder:text-warm-brown/65 focus:border-deep-brown focus:bg-white"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex min-h-[48px] w-full items-center justify-center rounded-[4px] border border-deep-brown bg-deep-brown px-6 py-3 text-[15.5px] font-semibold text-cream hover:bg-warm-brown sm:w-auto"
                >
                  Submit Onboarding Demo
                </button>
              </form>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
