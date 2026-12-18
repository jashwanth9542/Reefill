import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/lib/seo";

export default function robots(): MetadataRoute.Robots {
  if (!SITE_CONFIG.allowSearchIndexing) {
    return {
      rules: {
        userAgent: "*",
        disallow: "/",
      },
    };
  }

  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    ...(SITE_CONFIG.canonicalOrigin
      ? { sitemap: `${SITE_CONFIG.canonicalOrigin}/sitemap.xml` }
      : {}),
  };
}
