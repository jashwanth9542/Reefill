import type { Metadata } from "next";
import { MissionView } from "@/components/sections/mission/MissionView";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Our Mission",
  description:
    "Protecting local margins and serving honest meals. Discover Reefill's core mission and three pillars: Fairness for Merchants, Transparency for Customers, and Strength in Community.",
  path: "/mission",
});

export default function MissionPage() {
  return <MissionView />;
}
