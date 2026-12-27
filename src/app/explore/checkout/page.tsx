import type { Metadata } from "next";
import { CheckoutDemoView } from "@/components/explore/CheckoutDemoView";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Checkout Demonstration — Reefill",
  description:
    "Frontend-only checkout demonstration previewing Reefill Delivery and Self-Collect steps with no live transactions.",
  path: "/explore/checkout",
});

export default function ExploreCheckoutPage() {
  return <CheckoutDemoView />;
}
