import type { Metadata } from "next";
import { AppDiscoverySection } from "@/components/sections/AppDiscoverySection";
import { ServicesCollection } from "@/components/sections/services/ServicesCollection";
import { ServicesComparison } from "@/components/sections/services/ServicesComparison";
import { ServicesDelivery } from "@/components/sections/services/ServicesDelivery";
import { ServicesFaq } from "@/components/sections/services/ServicesFaq";
import { ServicesIntro } from "@/components/sections/services/ServicesIntro";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Our Services",
  description:
    "Explore Reefill's food delivery and food collection services, built to connect you with participating local kitchens through the Reefill app.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <ServicesIntro />
      <ServicesDelivery />
      <ServicesCollection />
      <ServicesComparison />
      <AppDiscoverySection surface="cream" />
      <ServicesFaq />
    </>
  );
}
