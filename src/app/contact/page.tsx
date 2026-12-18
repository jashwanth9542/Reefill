import type { Metadata } from "next";
import { Suspense } from "react";
import { ContactDirectory } from "@/components/sections/contact/ContactDirectory";
import { ContactIntro } from "@/components/sections/contact/ContactIntro";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Contact Us",
  description:
    "Reach Reefill for general enquiries, customer app assistance, restaurant partnerships, and delivery partnerships.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <ContactIntro />
      <Suspense fallback={null}>
        <ContactDirectory />
      </Suspense>
    </>
  );
}
