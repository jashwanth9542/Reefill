import type { MetadataRoute } from "next";
import { PRIMARY_NAV_ITEMS } from "@/lib/navigation";
import { SITE_CONFIG } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!SITE_CONFIG.canonicalOrigin) {
    return [];
  }

  const baseUrl = SITE_CONFIG.canonicalOrigin;
  return PRIMARY_NAV_ITEMS.map((item) => ({
    url: `${baseUrl}${item.href === "/" ? "" : item.href}`,
    changeFrequency: "monthly",
    priority: item.href === "/" ? 1.0 : 0.8,
  }));
}
