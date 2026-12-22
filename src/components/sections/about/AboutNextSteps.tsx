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
      "Reach M/s. Dhanush Techno Systems in Visakhapatnam at info@reefill.in or +91 9515080666.",
    href: "/contact",
    cta: "Get in touch",
  },
] as const;

export function AboutNextSteps() {
  return (
    <section className="bg-cream py-16 md:py-24">
      <Container>
        {/* Expand With Us callout */}
        <div className="mb-14 rounded-[6px] border border-gold/35 bg-white p-6 sm:p-8 lg:flex lg:items-center lg:justify-between lg:gap-8">
          <div className="max-w-[62ch]">
            <p className="inline-flex items-center gap-2 text-[12.5px] font-semibold uppercase tracking-[0.06em] text-warm-brown">
              <MapPin className="h-4 w-4 text-gold" aria-hidden="true" />
              <span>District expansion</span>
            </p>
            <h2 className="mt-2 font-editorial text-[26px] font-semibold text-deep-brown sm:text-[28px]">
              Bring Reefill to your district.
            </h2>
            <p className="mt-2.5 text-base leading-[1.68] text-warm-brown sm:text-[15.5px]">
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

          <div className="mt-8 grid grid-cols-1 divide-y divide-hairline border-y border-hairline min-[600px]:mt-10 min-[600px]:grid-cols-2 min-[600px]:gap-6 min-[600px]:divide-y-0 min-[600px]:border-y-0 md:grid-cols-3">
            {NEXT_PATHWAYS.map((pathway) => (
              <Link
                key={pathway.href}
                href={pathway.href}
                className="flex flex-col justify-between py-6 min-[600px]:rounded-[4px] min-[600px]:border min-[600px]:border-deep-brown/12 min-[600px]:bg-white min-[600px]:p-6 hover:border-gold min-[600px]:last:col-span-2 sm:p-7 md:last:col-span-1"
              >
                <div>
                  <span className="text-[12.5px] font-semibold uppercase tracking-[0.06em] text-gold">
                    {pathway.index}
                  </span>
                  <h3 className="mt-2 font-editorial text-2xl font-semibold text-deep-brown">
                    {pathway.title}
                  </h3>
                  <p className="mt-2.5 text-base leading-[1.65] text-warm-brown sm:text-[15px]">
                    {pathway.description}
                  </p>
                </div>

                <div className="mt-5 flex min-h-[44px] items-center gap-2 border-hairline pt-3 text-[15px] font-semibold text-deep-brown min-[600px]:mt-6 min-[600px]:border-t min-[600px]:pt-4 hover:text-warm-brown">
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
