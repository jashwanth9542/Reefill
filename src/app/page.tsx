import type { Metadata } from "next";
import { HomeDiscoverMore } from "@/components/sections/home/HomeDiscoverMore";
import { HomeExperience } from "@/components/sections/home/HomeExperience";
import { HomeHero } from "@/components/sections/home/HomeHero";
import { HomePartnershipTeaser } from "@/components/sections/home/HomePartnershipTeaser";
import { HomeServicesOverview } from "@/components/sections/home/HomeServicesOverview";
import { HomeWhoWeConnect } from "@/components/sections/home/HomeWhoWeConnect";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Reefill — Connecting Local Food to Your Everyday Life",
  description:
    "Discover Reefill by M/s. Dhanush Techno Systems: connecting Visakhapatnam and Anakapalli customers, local kitchens, and delivery partners through food delivery, Self-Collect pickup, and Restaurant POS.",
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <HomeExperience />
      <HomeServicesOverview />
      <HomeWhoWeConnect />
      <HomePartnershipTeaser />
      <HomeDiscoverMore />
    </>
  );
}
