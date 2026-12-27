# Reefill Client Verification & Handoff Register (Phase 7 Updated)

**Maintainer:** Reefill Product & Engineering Team  
**Updated:** 2026-12-26 (Phase 7 Final Validation)  
**Branch:** `feature/reefill-local-stories-redesign`

---

## Complete Claim & Dependency Audit

| Business Claim / Dependency | Current Website Location | Verification Status | Evidence Required from Client | Current Safe Implementation |
| --- | --- | --- | --- | --- |
| **Operating Entity (`M/s. Dhanush Techno Systems`) & Vizag/Anakapalli Service Scope** | Home Hero eyebrow, `VERIFIED_CONTACT`, Footer, About, Mission, Services, Partners, Contact | Client-Supplied Baseline | GSTIN / entity registration check + pin-code list for public launch FAQ. | Retained verbatim cleanly across Hero, Contact & Footer. |
| **Verified Office Address & 3 Telephone Numbers** | `/contact#phone-lines`, Footer (`+91 9515080666`, `9701477447`, `9640171819`) | Client-Supplied Baseline | Written `supportHours` and official domain email address. | Phase 7 added explicit notice on `/contact`: *"Support email & desk hours: Pending client confirmation — please call our Visakhapatnam office lines above."* |
| **Brand Website vs. Mobile App vs. Web Menu Demo Role** | Home Hero, `/#reefill-app` (`HomeAppShowcase`), `/explore`, Footer | Clarified by Design | Confirm live app release schedule & onboarding flow wording. | Phase 7 added an explicit 3-column definition matrix inside `#reefill-app`. |
| **Official Android (Google Play) & iOS (App Store) Links + Real App Screenshots** | `/#reefill-app`, `VERIFIED_APP_LINKS` (`null`) | **Missing (`null`)** | Verified live store URLs + 3–5 PII-masked app screen captures. | Shows `"Conceptual UI mockup"` + non-clickable `"Google Play (Android) · Link Pending Approval"` & `"App Store (iOS) · Link Pending Approval"` pills. |
| **Exact Menu Pricing & Dual Fulfillment (Delivery / Self-Collect)** | Hero, Promo, `/services#comparison`, `/mission` | Policy Statement Approved; Contracts Pending | Partner price-parity agreement & delivery/packing fee policy. | Explained accurately without invented delivery/service fees. |
| **0% Commission Campaign & Low-to-Zero Commission Claims** | `APPROVED_DIFFERENTIATORS`, `/partners`, `/restaurant-partner`, `HomePartnerInvite` | Campaign Terms Pending | Written campaign duration, eligibility criteria, and post-campaign rate card. | Campaign-scoped wording preserved cleanly without earnings guarantees. |
| **Customer Rewards (`50% OFF`, `6th-Order Loyalty`, `Refer & Earn + Wallet`)** | `APPROVED_REWARDS`, `/about`, `/services#rewards`, `/#reefill-app` | Offer Headlines Approved; T&Cs Missing | Discount caps, minimum order values, validity rules, exclusions. | Accompanied by *"Offer terms, eligibility, and active windows apply inside the mobile app."* |
| **Integrated Restaurant POS Software** | `/services#restaurant-pos`, `/partners`, `/restaurant-partner` | Summary Approved; UI Screen Missing | Verified partner POS billing/KOT screenshot (merchant PII redacted). | Uses `RestaurantPosIllustration` labeled: *"Conceptual POS workflow schematic — authentic partner POS interface captures pending client supply."* |
| **Partner Restaurant Proof & Testimonials** | `/explore` (`DEMO_RESTAURANTS` illustrative kitchens) | None Supplied | Written merchant permissions, genuine kitchen photos, verified testimonials. | Strictly labeled *"Demonstration data notice"*; zero fake partners or reviews. |
| **Privacy Policy, Terms & Cancellation Policies** | `VERIFIED_LEGAL_LINKS` (`[]`), Footer | **Missing (`[]`)** | Client-approved `/privacy`, `/terms`, and refund/cancellation copy. | Footer renders honest `"Legal notices (Privacy & Terms) pending client approval"` placeholder. |
| **Authentic Field & Kitchen Photography** | `public/images/editorial/*-v10.jpg`, `public/images/demo/*` | Open-License Stock (`CC0 / CC BY / CC BY-SA`) | Commissioned photoshoot of real Visakhapatnam/Anakapalli partner kitchens, counters & riders. | `33` non-AI stock assets with unique factual captions in `IMAGE_SOURCES_AND_AUDIT.md`. |
| **Production SEO Canonical & Search Indexing** | `src/lib/seo.ts` (`canonicalOrigin: null`, `allowSearchIndexing: false`) | **Staging-Gated** | Written confirmation of live HTTPS domain, `canonicalOrigin`, and go-live approval. | `/robots.txt` (`Disallow: /`) and empty `/sitemap.xml` preserved intact. |
