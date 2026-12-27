# Reefill Client Verification & Business Claims Register (Phase 5)

**Maintainer:** Reefill Website QA & Product Engineering  
**Audit Date:** 2026-12-26  
**Branch:** `feature/reefill-local-stories-redesign` (zero unverified claims fabricated; staging SEO restrictions preserved)

---

## Purpose
This register audits every customer-facing, merchant-facing, and corporate business claim rendered on the Reefill website (`src/lib/content.ts`, page copy, metadata, and visual assets) and separates **developer-controlled presentation** from **client-verified evidence required before commercial launch**.

---

## Verification Register

| Claim / Business Statement | Current Website Location | Verified? | Required Client Evidence | Recommended Action |
| --- | --- | --- | --- | --- |
| **Operating Entity:** `M/s. Dhanush Techno Systems` | `src/lib/content.ts`, `Footer.tsx`, `/about`, `/mission`, `/services`, `/partners`, `/restaurant-partner`, `/contact` | **Client-Supplied Baseline** (retained verbatim from approved Phase 2 documents) | Official GSTIN / registration check prior to public legal launch. | Keep attribution exact; add legal registration footer line only if approved. |
| **Headquarters Address & Contact Lines:** `54-12-55/11, Opp. Tea Tree Lane, Bhanu Nagar, Maddilapalem, Visakhapatnam - 530022`; `+91 9515080666`, `9701477447`, `9640171819` | `VERIFIED_CONTACT` (`src/lib/content.ts`), `Footer.tsx`, `/contact` | **Client-Supplied Baseline** | Confirm call-handling hours, department routing per number, and an official domain support email. | Supply `supportHours` and a verified official email address; avoid inventing WhatsApp/hours. |
| **Service Region:** Visakhapatnam & Anakapalli, Andhra Pradesh, India | `HomeFoodDiscoveryHub.tsx`, `MissionView.tsx`, `/about`, `/services`, `/partners`, `/contact` | **Client-Supplied Baseline** | Written pin-code / active service zone map for public launch FAQ clarity. | Keep exact regional wording; add neighbourhood pin-code list only once confirmed. |
| **Exact Dine-In Menu Pricing Promise** ("Zero online markups across delivery and pickup") | `APPROVED_DIFFERENTIATORS` (`src/lib/content.ts`), `/` Promo Banner, `/services`, `/mission` | **Policy Statement Provided; Partner Contracts Unverified** | Signed restaurant partner price-parity terms & any delivery/packaging/platform fee disclosures required by law. | Add factual footnote clarifying whether delivery/packing fees apply separately inside checkout in the real app. |
| **0% Commission Campaign / Low-to-Zero Commission Model** | `APPROVED_DIFFERENTIATORS`, `PartnersSections.tsx`, `HomeBrandConnection.tsx`, `HomePartnerInvite.tsx`, `RestaurantOnboardingView.tsx` | **Pending Commercial Terms** | Written campaign dates, eligibility rules, duration of `0%` rate, and standard post-campaign tier structure. | Retain campaign phrasing transparently (`low-to-zero commission partnerships (including 0% campaign)`); update with written eligibility T&Cs upon launch. |
| **50% OFF First Order / 6th-Order Average Free / Refer & Earn + Wallet Credits** | `APPROVED_REWARDS` (`src/lib/content.ts`), `/about` Strip, `/services#rewards`, `/#reefill-app` | **Offer Summary Approved; T&Cs Missing** | Maximum rupee discount cap, minimum cart value, validity dates, wallet expiry, and coupon exclusions. | Keep honest *"Offer terms, eligibility, and active windows apply inside the Reefill app"* disclaimer; link verified Terms page once provided. |
| **All-in-One Restaurant Ordering & Integrated POS Technology** | `ServicesPosAndRewards.tsx`, `PartnersSections.tsx`, `RestaurantOnboardingView.tsx` | **Capability Description Approved; Placeholder Labeled (`Phase 6`)** | Actual POS billing / KOT / kitchen management interface screenshots (with sensitive merchant data redacted). | Retain `"Conceptual POS workflow schematic — authentic partner POS interface captures pending client supply"` caption until real POS screens arrive. |
| **Official Reefill Mobile App (Android & iOS)** | `HomeAppShowcase.tsx` (`/#reefill-app`), `VERIFIED_APP_LINKS` (`src/lib/content.ts`) | **Pending Client URLs & Screenshots (`null`); Placeholder Pills Added (`Phase 6`)** | Verified live Google Play Store URL, Apple App Store URL, and 3–5 real app screen captures (PII-masked). | Keep conceptual mockup and `Google Play (Android) · Link Pending Approval` / `App Store (iOS) · Link Pending Approval` pills until verified URLs are supplied in `VERIFIED_APP_LINKS`. |
| **Website & Partner/Customer Legal Compliance** | `VERIFIED_LEGAL_LINKS` (`src/lib/content.ts`), `Footer.tsx` | **Missing (`[]`); Footer Placeholder Added (`Phase 6`)** | Approved **Privacy Policy**, **Terms of Service**, **Refund & Cancellation Policy**, and FSSAI aggregator details if applicable. | Keep `"Legal notices (Privacy & Terms) pending client approval"` notice visible until dedicated `/privacy` and `/terms` routes are approved and added. |
| **Demo Restaurants & Menus (`/explore`)** | `DEMO_RESTAURANTS` (`src/lib/demo-restaurants.ts`), `/`, `/explore*` | **Explicitly Labeled Frontend Demo** | Consent & real menus/photos from live partner kitchens if real listings are desired later. | Never remove `"Demonstration data notice"` or represent sample kitchens as active merchants. |
| **Customer, Rider & Kitchen Imagery** | `public/images/editorial/*-v10.jpg`, `public/images/demo/*` | **Open-License Stock (`CC0 / CC BY / CC BY-SA`)** | Authentic photographed scenes of real Visakhapatnam/Anakapalli partner kitchens, counters, and courier riders. | Retain `isTemporaryPreview: true` and factual scene captions (`IMAGE_SOURCES_AND_AUDIT.md`) until client shoots replace stock assets. |
| **Production SEO & Canonical Domain** | `src/lib/seo.ts` (`canonicalOrigin: null`, `allowSearchIndexing: false`) | **Intentionally Staging-Gated** | Written confirmation of live production domain (`https://www.reefill.in` vs `.com`) & SSL proxy HSTS readiness. | Keep `robots.ts` `Disallow: /` and empty `sitemap.xml` until final client launch sign-off. |

---

## Clear Responsibility Split

- **Completed by Development & Design Team (Phases 2–5):** Semantic Next.js architecture, local typography (`>=12px` floor verified), zero animations, `33` non-AI verified open-license photos, conceptual mobile app showcase without fake URLs, mobile B2B homepage parity, `/about`/`/services`/`/contact` deduplication, strict frontend demo notices, security headers (`next.config.ts`), `axe-core` WCAG 2.2 AA (`0` violations), and responsive layouts across `320px–1920px`.
- **Blocked Strictly on Client Deliverables:** Verified Play/App Store URLs, real app/POS screenshots, customer/merchant testimonials & real kitchen photos, Privacy/Terms legal pages, official support email/hours, written `0%` commission & offer T&Cs, `enquiryFormEndpoint`, and production domain indexing authorization.
