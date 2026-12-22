import type { Metadata } from "next";
import { PartnersCta } from "@/components/sections/partners/PartnersCta";
import { PartnersHero } from "@/components/sections/partners/PartnersHero";
import { PartnersSections } from "@/components/sections/partners/PartnersSections";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Partner With Us & District Level Partners",
  description:
    "Partner with Reefill across local kitchens (low-to-zero commission & integrated POS), delivery riders, or launch your district as a Reefill District Level Partner.",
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
