import type { Metadata } from "next";
import { PartnersCta } from "@/components/sections/partners/PartnersCta";
import { PartnersHero } from "@/components/sections/partners/PartnersHero";
import { PartnersSections } from "@/components/sections/partners/PartnersSections";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Partner With Us",
  description:
    "Partner with Reefill across local kitchens (low-to-zero commission & integrated POS) and local delivery partners across Visakhapatnam and Anakapalli.",
  path: "/partners",
});

export default function PartnersPage() {
  return (
    <>
      <PartnersHero />
      <PartnersSections />
      <PartnersCta />
    </>
  );
}
