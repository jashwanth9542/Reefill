import type { Metadata } from "next";
import { DlpView } from "@/components/sections/dlp/DlpView";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "District Level Partner (DLP)",
  description:
    "Bring Reefill's exact-menu-price, merchant-first food ordering and POS platform to your district. Explore DLP responsibilities, platform support, and Expansion Desk contact details.",
  path: "/district-level-partner",
});

export default function DistrictLevelPartnerPage() {
  return <DlpView />;
}
