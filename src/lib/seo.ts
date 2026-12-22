import type { Metadata } from "next";

/**
 * Site-wide SEO configuration.
 * Canonical domain and social handles remain null until client-verified.
 * Private preview deployments set robots to noindex/nofollow until client sign-off.
 */
export const SITE_CONFIG = {
  brandName: "Reefill",
  defaultTitle: "Reefill — Vizag’s Own Food Delivery & Self-Collect Platform",
  defaultDescription:
    "Built by M/s. Dhanush Techno Systems, Reefill connects Visakhapatnam and Anakapalli directly to local restaurants at exact menu prices with zero hidden markups, Self-Collect pickup, and merchant-first partnerships.",
  /** Set to the verified production origin (e.g. "https://reefill.com") once confirmed by the client. */
  canonicalOrigin: null as string | null,
  /** Keep false on staging/previews until client approval and asset verification are complete. */
  allowSearchIndexing: false,
} as const;

interface BuildMetadataOptions {
  title: string;
  description: string;
  path: string;
}

export function buildPageMetadata({
  title,
  description,
  path,
}: BuildMetadataOptions): Metadata {
  const fullTitle =
    path === "/" ? title : `${title} | ${SITE_CONFIG.brandName}`;
  const canonicalUrl = SITE_CONFIG.canonicalOrigin
    ? `${SITE_CONFIG.canonicalOrigin}${path === "/" ? "" : path}`
    : undefined;

  return {
    title: fullTitle,
    description,
    openGraph: {
      title: fullTitle,
      description,
      type: "website",
      siteName: SITE_CONFIG.brandName,
      ...(canonicalUrl ? { url: canonicalUrl } : {}),
    },
    ...(canonicalUrl
      ? {
          alternates: {
            canonical: canonicalUrl,
          },
        }
      : {}),
    robots: SITE_CONFIG.allowSearchIndexing
      ? { index: true, follow: true }
      : { index: false, follow: false },
  };
}
