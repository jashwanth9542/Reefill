import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/layout/Container";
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
      "Learn how local restaurants and delivery riders grow alongside Reefill across Visakhapatnam and Anakapalli.",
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
    <section className="bg-cream py-10 md:py-16">
      <Container>
        <div>
          <SectionHeading
            eyebrow="Next steps"
            heading="Explore how Reefill works for you."
            description="Continue through the Reefill network — from our daily services to restaurant partnerships and direct enquiries."
          />

          <div className="mt-8 grid grid-cols-1 divide-y divide-hairline border-y border-hairline min-[600px]:mt-10 min-[600px]:grid-cols-2 min-[600px]:gap-8 min-[600px]:divide-y-0 min-[600px]:border-y-0 md:grid-cols-3 lg:gap-10">
            {NEXT_PATHWAYS.map((pathway) => (
              <Link
                key={pathway.href}
                href={pathway.href}
                className="flex flex-col justify-between py-6 min-[600px]:border-t-2 min-[600px]:border-t-gold min-[600px]:py-0 min-[600px]:pt-5 hover:text-warm-brown min-[600px]:last:col-span-2 md:last:col-span-1"
              >
                <div>
                  <span className="text-[12.5px] font-semibold uppercase tracking-[0.06em] text-warm-brown">
                    {pathway.index}
                  </span>
                  <h3 className="mt-2 font-editorial text-2xl font-semibold text-deep-brown">
                    {pathway.title}
                  </h3>
                  <p className="mt-2.5 text-base leading-[1.65] text-warm-brown sm:text-[15px]">
                    {pathway.description}
                  </p>
                </div>

                <div className="mt-4 flex min-h-[44px] items-center gap-2 pt-2 text-[15px] font-semibold text-deep-brown hover:text-warm-brown">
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
