import type { Metadata } from "next";
import { HomeAppShowcase } from "@/components/sections/home/HomeAppShowcase";
import { HomeBrandConnection } from "@/components/sections/home/HomeBrandConnection";
import { HomeFoodDiscoveryHub } from "@/components/sections/home/HomeFoodDiscoveryHub";
import { HomePartnerInvite } from "@/components/sections/home/HomePartnerInvite";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Reefill — Connecting Local Food to Your Everyday Life",
  description:
    "Discover Reefill by M/s. Dhanush Techno Systems: browse local food menus, Food Delivery, Self-Collect pickup, and merchant-first partnerships across Visakhapatnam and Anakapalli.",
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <HomeFoodDiscoveryHub />
      <HomeAppShowcase />
      <HomeBrandConnection />
      <HomePartnerInvite />
    </>
  );
}
