import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

const NEXT_PATHWAYS = [
  {
    index: "01",
    title: "Our Services",
    description:
      "See how Reefill Food Delivery and Food Collection fit smoothly into everyday routines.",
    href: "/services",
    cta: "Explore services",
  },
  {
    index: "02",
    title: "Partner With Us",
    description:
      "Learn how independent kitchens and local delivery partners collaborate with Reefill.",
    href: "/partners",
    cta: "Meet our partners",
  },
  {
    index: "03",
    title: "Contact Us",
    description:
      "Reach our Visakhapatnam office by phone or review our structured enquiry channels.",
    href: "/contact",
    cta: "Get in touch",
  },
] as const;

export function AboutNextSteps() {
  return (
    <section className="bg-cream py-16 md:py-24">
      <Container>
        <div className="border-t border-hairline pt-12">
          <SectionHeading
            eyebrow="Next steps"
            heading="Explore how Reefill works for you."
            description="Continue through the Reefill network — from our daily services to restaurant partnerships and direct enquiries."
          />

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {NEXT_PATHWAYS.map((pathway) => (
              <Link
                key={pathway.href}
                href={pathway.href}
                className="group flex flex-col justify-between rounded-[4px] border border-deep-brown/12 bg-white p-6 transition-colors duration-150 hover:border-gold sm:p-7"
              >
                <div>
                  <span className="text-[12px] font-semibold uppercase tracking-[0.08em] text-gold">
                    {pathway.index}
                  </span>
                  <h3 className="mt-2 font-editorial text-2xl font-semibold text-deep-brown">
                    {pathway.title}
                  </h3>
                  <p className="mt-3 text-[15px] leading-[1.6] text-warm-brown">
                    {pathway.description}
                  </p>
                </div>

                <div className="mt-6 flex items-center gap-2 border-t border-hairline pt-4 text-[14.5px] font-semibold text-deep-brown transition-colors duration-150 group-hover:text-warm-brown">
                  <span>{pathway.cta}</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 motion-reduce:transform-none"
                    aria-hidden="true"
                  />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
