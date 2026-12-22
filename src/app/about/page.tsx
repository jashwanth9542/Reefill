import type { Metadata } from "next";
import { AboutEcosystem } from "@/components/sections/about/AboutEcosystem";
import { AboutIntro } from "@/components/sections/about/AboutIntro";
import { AboutNextSteps } from "@/components/sections/about/AboutNextSteps";
import { AboutOriginStory } from "@/components/sections/about/AboutOriginStory";
import { AboutPeople } from "@/components/sections/about/AboutPeople";
import { AboutPurpose } from "@/components/sections/about/AboutPurpose";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "About Us & Our Mission",
  description:
    "Vizag’s own food ordering platform by M/s. Dhanush Techno Systems. Explore our story, mission, exact menu pricing, loyalty rewards, and Visakhapatnam & Anakapalli food ecosystem.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <AboutIntro />
      <AboutOriginStory />
      <AboutPurpose />
      <AboutPeople />
      <AboutEcosystem />
      <AboutNextSteps />
    </>
  );
}
