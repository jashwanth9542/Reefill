import type { Metadata } from "next";
import { AboutEcosystem } from "@/components/sections/about/AboutEcosystem";
import { AboutIntro } from "@/components/sections/about/AboutIntro";
import { AboutNextSteps } from "@/components/sections/about/AboutNextSteps";
import { AboutOriginStory } from "@/components/sections/about/AboutOriginStory";
import { AboutPeople } from "@/components/sections/about/AboutPeople";
import { AboutPurpose } from "@/components/sections/about/AboutPurpose";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "About Us",
  description:
    "Learn about Reefill, our purpose, and the customers, restaurant partners, and delivery partners connected through local food.",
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
