import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { ServicesCollection } from "@/components/sections/services/ServicesCollection";
import { ServicesComparison } from "@/components/sections/services/ServicesComparison";
import { ServicesDelivery } from "@/components/sections/services/ServicesDelivery";
import { ServicesFaq } from "@/components/sections/services/ServicesFaq";
import { ServicesIntro } from "@/components/sections/services/ServicesIntro";
import { ServicesPosAndRewards } from "@/components/sections/services/ServicesPosAndRewards";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Our Services",
  description:
    "Explore Reefill Food Delivery, Self-Collect pickup, Integrated Restaurant POS, and Customer Rewards at exact menu prices across Visakhapatnam and Anakapalli.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <ServicesIntro />
      <section className="bg-white py-12 min-[375px]:py-16 lg:py-20">
        <Container>
          <div className="grid grid-cols-1 items-stretch gap-8 md:gap-10 lg:grid-cols-2 lg:gap-10">
            <ServicesDelivery />
            <ServicesCollection />
          </div>
        </Container>
      </section>
      <ServicesPosAndRewards />
      <ServicesComparison />
      <ServicesFaq />
    </>
  );
}
