import type { Metadata } from "next";
import { AppDiscoverySection } from "@/components/sections/AppDiscoverySection";
import { HomeExperience } from "@/components/sections/home/HomeExperience";
import { HomeHero } from "@/components/sections/home/HomeHero";
import { HomeIndustryRatings } from "@/components/sections/home/HomeIndustryRatings";
import { HomePartnershipTeaser } from "@/components/sections/home/HomePartnershipTeaser";
import { HomeServicesOverview } from "@/components/sections/home/HomeServicesOverview";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Reefill — Connecting Local Food to Your Everyday Life",
  description:
    "Discover Reefill: connecting local kitchens, customers, and delivery partners through convenient food delivery and collection services.",
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <HomeExperience />
      <HomeServicesOverview />
      <HomeIndustryRatings />
      <HomePartnershipTeaser />
      <AppDiscoverySection surface="cream" />
    </>
  );
}
