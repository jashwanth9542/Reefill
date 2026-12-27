import type { Metadata } from "next";
import { CartView } from "@/components/explore/CartView";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Demo Cart — Reefill Food Discovery",
  description:
    "Frontend-only interactive demonstration cart for browsing Reefill sample restaurant menus.",
  path: "/explore/cart",
});

export default function ExploreCartPage() {
  return <CartView />;
}
