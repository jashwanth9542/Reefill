import type { Metadata } from "next";
import { RestaurantOnboardingView } from "@/components/sections/partners/RestaurantOnboardingView";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Restaurant Partner Onboarding — Reefill",
  description:
    "Explore Reefill's merchant-first restaurant partnership benefits and test our frontend onboarding enquiry demonstration.",
  path: "/restaurant-partner",
});

export default function RestaurantPartnerPage() {
  return <RestaurantOnboardingView />;
}
