# Reefill Client Verification & Business Claims Register (Phase 6 Updated)

**Maintainer:** Reefill Website QA & Product Engineering  
**Updated:** 2026-12-26 (Phase 6 Final Validation)  
**Branch:** `feature/reefill-local-stories-redesign`

---

## Purpose
This register documents every business claim, partnership offer, app availability statement, and legal placeholder across Reefill's website, distinguishing **developer-implemented UI & honest placeholders** from **client-supplied evidence required for production launch**.

---

## Complete Verification Register

| Claim / Business Statement | Current Website Location | Verified Status | Required Client Evidence | Current UI Handling & Action |
| --- | --- | --- | --- | --- |
| **Operating Entity:** `M/s. Dhanush Techno Systems` | `src/lib/content.ts`, `Footer.tsx`, `/about`, `/mission`, `/services`, `/partners`, `/restaurant-partner`, `/contact` | Client-Supplied Baseline | GSTIN / entity registration check prior to commercial launch. | Retained verbatim without embellishment. |
| **Headquarters Address & Telephone Lines:** `54-12-55/11, Opp. Tea Tree Lane, Bhanu Nagar, Maddilapalem, Visakhapatnam - 530022`; `+91 9515080666`, `9701477447`, `9640171819` | `VERIFIED_CONTACT` (`src/lib/content.ts`), `Footer.tsx`, `/contact` | Client-Supplied Baseline | Verified support hours, line-by-line department routing, and official support email. | Telephone lines clickable cleanly (`tel:`); `supportHours` and `enquiryFormEndpoint` remain `null` until supplied. |
| **Service Region:** Visakhapatnam & Anakapalli, Andhra Pradesh, India | `HomeFoodDiscoveryHub.tsx`, `MissionView.tsx`, `/about`, `/services`, `/partners`, `/contact` | Client-Supplied Baseline | Written operational zone / pin-code coverage list. | Preserved verbatim. |
| **Exact Dine-In Menu Pricing Promise** ("Pay what is printed on the menu") | `APPROVED_DIFFERENTIATORS`, `/` Promo Banner, `/services`, `/mission` | Policy Statement Provided; Merchant Contracts Unverified | Signed menu-parity agreements & clear delivery/packaging fee policy for app checkout. | Disclosed cleanly as brand promise without invented fee tables. |
| **0% Commission Campaign / Low-to-Zero Commission** | `APPROVED_DIFFERENTIATORS`, `PartnersSections.tsx`, `HomeBrandConnection.tsx`, `HomePartnerInvite.tsx`, `RestaurantOnboardingView.tsx` | Pending Commercial T&Cs | Written campaign window, eligibility terms, and standard commission tiers after campaign end. | Campaign-scoped phrasing retained honestly; onboarding form shows client-side demonstration notice. |
| **Customer Rewards:** `50% OFF Your First Order`, `6th-Order Loyalty Reward`, `Refer & Earn + Wallet Credits` | `APPROVED_REWARDS`, `/about`, `/services#rewards`, `/#reefill-app` | Summary Approved; T&Cs Missing | Discount rupee cap, minimum order value, expiry rules, and exclusions. | Explicit note kept: *"In-app offer terms and eligibility apply inside the mobile app."* |
| **Integrated Restaurant POS Technology** | `ServicesPosAndRewards.tsx`, `PartnersSections.tsx`, `RestaurantOnboardingView.tsx` | Capability Summary Approved; Visual Screenshot Missing | Redacted authentic UI screenshots of partner kitchen billing / KOT POS screen. | Phase 6 added explicit caption under `RestaurantPosIllustration`: *"Conceptual POS workflow schematic — authentic partner POS interface captures pending client supply."* |
| **Official Reefill Mobile App (Android & iOS)** | `HomeAppShowcase.tsx` (`/#reefill-app`), `VERIFIED_APP_LINKS` (`src/lib/content.ts`) | **Pending Client URLs & Screenshots (`null`)** | Verified live Google Play URL, Apple App Store URL, and 3–5 PII-masked app screenshots. | Phase 6 added non-clickable readiness pills (`Google Play (Android) · Link Pending Approval`, `App Store (iOS) · Link Pending Approval`) + conceptual UI label; zero fake store links. |
| **Approved Restaurant Partner Roster & Testimonials** | `/explore` (`DEMO_RESTAURANTS`) | None Supplied | Written merchant permissions, genuine photos, real partner names/testimonials. | `/explore` strictly labeled *"Demonstration data notice"* — no fake testimonials or partner logos. |
| **Privacy Policy, Terms & Legal Disclosures** | `VERIFIED_LEGAL_LINKS` (`src/lib/content.ts`), `Footer.tsx` | **Missing (`[]`)** | Client-approved Privacy Policy, Terms & Conditions, Refund/Cancellation Policy. | Phase 6 added clear footer note: *"Legal notices (Privacy & Terms) pending client approval."* |
| **Authentic Field & Kitchen Photography** | `public/images/editorial/*-v10.jpg`, `public/images/demo/*` | Open-License Stock (`CC0 / CC BY / CC BY-SA`) | Custom photography shoot of Visakhapatnam/Anakapalli partner kitchens, riders, and packaging. | `isTemporaryPreview: true` + `15` unique factual scene captions (`IMAGE_SOURCES_AND_AUDIT.md`). |
| **Production Domain Canonical & Search Indexing** | `src/lib/seo.ts` (`canonicalOrigin: null`, `allowSearchIndexing: false`) | **Staging-Restricted** | Confirmation of production HTTPS domain & edge HSTS readiness. | `/robots.txt` (`Disallow: /`) and empty `/sitemap.xml` preserved intact. |
