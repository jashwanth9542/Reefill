# Reefill Website — Phase G: Business Credibility & Client Dependencies

**Evaluation Basis:** Live inspection of all 7 routes on `http://localhost:3000`, compared against verified Reefill copy structures and `CLIENT_CONTENT_CHECKLIST.md`.  
**Strict Honesty Rule:** Missing company facts, URLs, app assets, and business terms have NOT been fabricated by developers. This report cleanly separates **Client-Dependent Decisions/Assets** from **Developer-Controlled Improvements**.

---

## 1. Business Communication Coverage Matrix

| Approved Business Domain | Communicating Clearly Live? | Where Covered | Observed Gaps / Pending Items |
|---|---|---|---|
| **What Reefill Does** | **Yes** | `/`, `/about` | Connects customers, independent kitchens, and riders across Visakhapatnam & Anakapalli (M/s. Dhanush Techno Systems) at printed dine-in menu prices. |
| **Food Delivery** | **Yes** | `/`, `/services#delivery` | Doorstep delivery from local kitchens at exact menu prices; visual handoff hero reinforces story immediately. |
| **Self-Collect Pickup** | **Yes** | `/`, `/services#collection`, `/services#comparison` | Skip-the-wait counter collection clearly contrasted side-by-side against Delivery. |
| **Restaurant Partnerships** | **Yes** | `/`, `/partners#restaurants` | Highlights low-to-zero commission partnerships (0% launch campaign mentioned) & kitchen margin protection. Formal onboarding terms/SLA not yet published. |
| **Delivery Partnerships** | **Yes** | `/`, `/partners#delivery-partners` | Explains local rider role and coordination without inventing unverified earnings claims. Signup workflow/requirements not supplied. |
| **POS & Restaurant Tech** | **Partial / High-Level** | `/`, `/services#restaurant-pos`, `/about` | Integrated Online Ordering & POS is well articulated conceptually, but zero verified product UI screenshots or demo workflows are supplied. |
| **Customer Rewards** | **Yes** | `/about`, `/services#rewards` | States 50% OFF First Order, 6th-Order Loyalty Reward, and Refer & Earn + Wallet Credits with cautious qualifier (*Offer terms, eligibility, and active windows apply inside the Reefill app*). |
| **App Discovery & Downloads** | **Weak / Blocked on Client** | `/about`, `/contact` | `/contact` displays `"Available on: Google Play Store (Android) & iOS"` as plain text without store links (`appleAppStoreUrl: null`, `googlePlayStoreUrl: null`); `appScreenshotPath: null`; `/about` `"Order Now"` links out to `https://www.reefill.in` whose live destination was not verified in this local audit. |
| **Contact & Enquiries** | **Phone-Only** | `/contact`, Global Footer | Three phone numbers (`+91 9515080666`, `9701477447`, `9640171819`) + physical Visakhapatnam office address are clear and interactive (`?type=` query filtering works). No `mailto:` email links appear in live UI (`enquiryFormEndpoint: null`, zero web enquiry form). |

---

## 2. Client-Dependent Requirements (Blocked on Client Approval / Supply)

Developers **cannot** resolve the items below without explicit client sign-off or asset delivery:

1. **Verified App Store URLs & Mobile App Screenshots:**
   - Need live official **Google Play Store** URL, **Apple App Store** URL, and `Order Now` (`https://www.reefill.in`) destination confirmation.
   - Need authentic **Reefill mobile app screenshots** (`appScreenshotPath` currently `null`) for app discovery and POS preview credibility.
2. **Official Company Email (`mailto:`) & Enquiry Form Backend:**
   - Confirm active public email address (and whether to enable an interactive contact/partnership enquiry form endpoint vs staying strictly phone/email directory).
3. **Origin Narrative & Company Timeline (`/about`):**
   - Exact founding story, verified dates/milestones, and founder-approved Mission/Vision wording to populate or validate the Visakhapatnam origin copy without invention.
4. **Contact Phone & Office Details Confirmation:**
   - Reconcile client-checklist ambiguity around primary contact lines (confirming `+91 9515080666` vs historical draft `81666`, plus official `supportHours` — currently `null`).
5. **Production Domain, Legal Links & Indexing Approval:**
   - Confirm exact live `canonicalOrigin` hostname (e.g. `https://www.reefill.in` or subdomain) and approve flipping `allowSearchIndexing: true` before launch.
   - Supply Privacy Policy, Terms & Conditions, and Refund/Cancellation URLs (`VERIFIED_LEGAL_LINKS` is currently `[]`) and official Social Media profiles (`VERIFIED_SOCIAL_LINKS` is currently `[]`).
6. **DLP & Partner Onboarding Terms:**
   - Confirm exact commercial process, eligibility checklist, or territory application intake URL for Restaurant, Rider, and District Level Partners.

---

## 3. Developer-Controlled Improvements (No Client Input Needed)

Engineering & design teams can execute all of the following immediately upon approval using existing assets:

1. **Accessibility & Contrast Fixes:** Darken gold eyebrow text / upgrade contrast on cream (`2.87:1`), white (`3.2:1`), and deep-brown (`4.04:1`) panels; remove duplicate hidden `<h1>`/`<img>` on `/`; add `aria-hidden="true"` to decorative brand emblems; ensure hamburger button outer box reaches true `>= 44.0px`.
2. **Image Optimisation & Responsive Loading:** Resize/compress the `16` editorial JPEGs (`584–975 KB`, `~11.9 MB` raw) and fix `<Image sizes="...">` props (`HomeHero` `hero-handoff-v8.jpg`, `PartnersSections` `partners-delivery-v8.jpg`) plus eager loading on secondary page heroes to eliminate sand placeholder flashes and Next.js LCP warnings.
3. **Offline-Safe Font Configuration:** Provide self-hosted `.woff2` font files or fallback configuration so `npm run build` succeeds in offline/airgapped CI sandboxes.
4. **Layout & Mobile Length Refinement:** Reduce vertical bloat on `/` (`13,769px` @ `390px`), `/about` (`12,384px`), and mobile Footer (`1,953.8px`); adjust `/services` `1024px` hero CTA row so `Restaurant POS →` does not wrap alone; break repetitive `border-t-gold` card patterns; improve `320×568` first-fold hero CTA visibility.
5. **Repo & SEO Readiness Infrastructure:** Clean unused Next.js starter SVGs (`next.svg`, `globe.svg`, `file.svg`, `window.svg`, `vercel.svg`), unused lockups, unused UI components (`ImageFeature.tsx`, `ServiceFeature.tsx`), `vitest.config.ts` ESM warning, stale `README.md`, and set Next.js `agentRules: false` / `.gitignore` `AGENTS.md` once approved. Pre-wire `<link rel="canonical">` and `og:image` support cleanly once client supplies `canonicalOrigin`.
