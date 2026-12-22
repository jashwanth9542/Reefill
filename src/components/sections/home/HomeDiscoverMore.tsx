import Link from "next/link";
import { ArrowRight, Globe, Smartphone } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { VERIFIED_APP_LINKS, VERIFIED_CONTACT } from "@/lib/content";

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
      "Reach M/s. Dhanush Techno Systems at info@reefill.in, call +91 9515080666, or view our Visakhapatnam address.",
    href: "/contact",
    cta: "Contact Us",
  },
] as const;

export function HomeDiscoverMore() {
  return (
    <section className="border-t border-hairline bg-cream py-16 md:py-20 lg:py-24">
      <Container>
        <div className="flex flex-col justify-between gap-6 border-b border-hairline pb-8 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Discover more"
            heading="Continue exploring Reefill."
            description="Find detailed company information across our pages, or use the existing Reefill platform directly when ordering."
          />

          <div className="rounded-[4px] border border-deep-brown/15 bg-white px-5 py-4 lg:shrink-0">
            <p className="inline-flex items-center gap-2 text-[12.5px] font-semibold uppercase tracking-[0.06em] text-warm-brown">
              <Smartphone className="h-4 w-4 text-gold" aria-hidden="true" />
              <span>Verified App &amp; Web Access</span>
            </p>
            <p className="mt-1.5 text-[15px] leading-[1.55] text-deep-brown">
              {VERIFIED_APP_LINKS.platformsLabel} &middot;{" "}
              <a
                href={VERIFIED_CONTACT.websiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-semibold underline decoration-gold underline-offset-4 hover:text-warm-brown"
              >
                <Globe className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{VERIFIED_CONTACT.websiteLabel}</span>
              </a>
            </p>
          </div>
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
