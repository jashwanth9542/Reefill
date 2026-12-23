import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { ActionLink } from "@/components/ui/ActionLink";
import { SectionHeading } from "@/components/ui/SectionHeading";

const NEXT_PATHWAYS = [
  {
    index: "01",
    title: "Our Services",
    description:
      "See how Reefill Food Delivery and Self-Collect pickup fit smoothly into everyday routines at exact menu prices.",
    href: "/services",
    cta: "Explore services",
  },
  {
    index: "02",
    title: "Partner With Us",
    description:
      "Learn how local restaurants, delivery riders, and District Level Partners grow alongside Reefill.",
    href: "/partners",
    cta: "Meet our partners",
  },
  {
    index: "03",
    title: "Contact Us",
    description:
      "Reach M/s. Dhanush Techno Systems in Visakhapatnam at +91 9515080666.",
    href: "/contact",
    cta: "Get in touch",
  },
] as const;

export function AboutNextSteps() {
  return (
    <section className="bg-cream py-16 md:py-24">
      <Container>
        {/* Expand With Us dark architectural callout */}
        <div className="mb-14 rounded-[6px] border border-gold/30 bg-deep-brown p-6 text-cream sm:p-9 lg:flex lg:items-center lg:justify-between lg:gap-8">
          <div className="max-w-[62ch]">
            <p className="inline-flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.07em] text-gold">
              <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>District expansion</span>
            </p>
            <h2 className="mt-2 font-editorial text-[26px] font-semibold text-cream sm:text-[32px]">
              Bring Reefill to your district.
            </h2>
            <p className="mt-2.5 text-base leading-[1.68] text-cream/85 sm:text-[16px]">
              Interested in leading merchant onboarding, hyperlocal promotion,
              and local rider coordination with our ready-made platform and POS
              ecosystem?
            </p>
          </div>
          <div className="mt-6 shrink-0 lg:mt-0">
            <ActionLink
              href="/district-level-partner"
              variant="gold"
              className="w-full min-[460px]:w-auto"
            >
              Expand With Us
            </ActionLink>
          </div>
        </div>

        <div className="border-t border-hairline pt-12">
          <SectionHeading
            eyebrow="Next steps"
            heading="Explore how Reefill works for you."
            description="Continue through the Reefill network — from our daily services to restaurant partnerships and direct enquiries."
          />

          <div className="mt-10 grid grid-cols-1 divide-y divide-hairline border-y border-hairline md:grid-cols-3 md:divide-x md:divide-y-0">
            {NEXT_PATHWAYS.map((pathway, idx) => (
              <Link
                key={pathway.href}
                href={pathway.href}
                className={`flex flex-col justify-between py-7 hover:text-warm-brown md:py-8 ${
                  idx === 0 ? "md:pr-8" : idx === 1 ? "md:px-8" : "md:pl-8"
                }`}
              >
                <div>
                  <span className="inline-block border-b-2 border-gold pb-0.5 text-[12px] font-semibold uppercase tracking-[0.07em] text-warm-brown">
                    {pathway.index}
                  </span>
                  <h3 className="mt-3 font-editorial text-2xl font-semibold text-deep-brown">
                    {pathway.title}
                  </h3>
                  <p className="mt-2.5 text-base leading-[1.65] text-warm-brown sm:text-[15px]">
                    {pathway.description}
                  </p>
                </div>

                <div className="mt-5 flex min-h-[44px] items-center gap-2 text-[15px] font-semibold text-deep-brown underline decoration-gold underline-offset-4 hover:text-warm-brown">
                  <span>{pathway.cta}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
