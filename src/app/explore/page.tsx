import type { Metadata } from "next";
import { ExploreCatalog } from "@/components/explore/ExploreCatalog";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Explore Food & Demo Restaurants",
  description:
    "Interactive frontend food discovery demonstration on Reefill: search illustrative local menus, filter cuisines, and test adding items to a local demo cart.",
  path: "/explore",
});

export default function ExplorePage() {
  return <ExploreCatalog />;
}
