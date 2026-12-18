import type { Metadata } from "next";
import { PartnersCta } from "@/components/sections/partners/PartnersCta";
import { PartnersHero } from "@/components/sections/partners/PartnersHero";
import { PartnersSections } from "@/components/sections/partners/PartnersSections";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Partner With Us",
  description:
    "Explore restaurant and delivery partnerships with Reefill and connect with our team to discuss working together.",
  path: "/partners",
});

export default function PartnersPage() {
  return (
    <>
      <PartnersHero />
      <PartnersSections />
      <PartnersCta />
      <div className="h-12 bg-white md:h-16" aria-hidden="true" />
    </>
  );
}
