import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

const DISCOVER_LINKS = [
  {
    index: "01",
    title: "About Reefill",
    description:
      "Read our origin in Visakhapatnam, how we keep printed menu prices honest, and the people behind every meal.",
    href: "/about",
    cta: "Read About Us",
  },
  {
    index: "02",
    title: "Our Services",
    description:
      "Compare doorstep Food Delivery, counter Self-Collect pickup, and our Integrated Restaurant POS technology.",
    href: "/services",
    cta: "View Services",
  },
  {
    index: "03",
    title: "Partnerships",
    description:
      "Learn how restaurant partners, delivery riders, and District Level Partners collaborate with Reefill.",
    href: "/partners",
    cta: "Explore Partnerships",
  },
  {
    index: "04",
    title: "Contact Information",
    description:
      "Reach M/s. Dhanush Techno Systems at +91 9515080666 or view our Visakhapatnam headquarters address.",
    href: "/contact",
    cta: "Contact Us",
  },
] as const;

export function HomeDiscoverMore() {
  return (
    <section className="border-t border-hairline bg-cream py-16 md:py-20 lg:py-24">
      <Container>
        <div className="border-b border-hairline pb-8">
          <SectionHeading
            eyebrow="Discover more"
            heading="Continue exploring Reefill."
            description="Find detailed company information across our pages, or use the existing Reefill platform directly when ordering."
          />
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 min-[600px]:grid-cols-2 min-[600px]:gap-6 lg:grid-cols-4">
          {DISCOVER_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="flex flex-col justify-between border-t-2 border-t-gold pt-5 min-[600px]:rounded-[4px] min-[600px]:border min-[600px]:border-deep-brown/12 min-[600px]:bg-white min-[600px]:p-6 hover:border-gold"
            >
              <div>
                <span className="text-[12.5px] font-semibold uppercase tracking-[0.06em] text-gold">
                  {item.index}
                </span>
                <h3 className="mt-2 font-editorial text-[22px] font-semibold text-deep-brown">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-base leading-[1.65] text-warm-brown sm:text-[15px]">
                  {item.description}
                </p>
              </div>
              <div className="mt-5 flex min-h-[44px] items-center gap-2 border-t border-hairline pt-3 text-[15px] font-semibold text-deep-brown hover:text-warm-brown">
                <span>{item.cta}</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
