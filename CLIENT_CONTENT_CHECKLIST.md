# Reefill Website — Client Content & Asset Verification Checklist

This project implements **Design Concept 02: Local Stories** across a **7-page informational website** (`/` Home, `/about`, `/mission`, `/services`, `/partners`, `/district-level-partner`, `/contact`).

## 1. Integrated Client Assets & Approved Copy

| Asset / Content | Where Used | Notes |
| :--- | :--- | :--- |
| Reefill Emblem & Wordmark (`/images/brand/reefill-*.png`, `src/app/icon.svg`) | Global Header, Global Footer, Browser Favicon | Original approved Reefill emblem & wordmark preserved. Supply vector SVG master if updated. |
| Headquarters & Service Region (`src/lib/content.ts`) | `/about`, `/mission`, `/partners`, `/district-level-partner`, `/contact`, Footer | M/s. Dhanush Techno Systems, 54-12-55/11, Opp. Tea Tree Lane, Bhanu Nagar, Maddilapalem, Visakhapatnam - 530022 (Visakhapatnam & Anakapalli, Andhra Pradesh, India); Phones: `+91 9515080666`, `9701477447`, `9640171819`. |
| Homepage Compact Blocks & Why Reefill (`HomeExperience`, `HomeServicesOverview`, `HomePartnershipTeaser`) | `/` | Added compact Why Reefill (4 points), Services + Rewards + Restaurant POS blocks, and Expand With Us DLP callout. |
| About Us & Dedicated Mission Page (`/about`, `/mission`) | `/about`, `/mission` | Includes Who We Are, How We're Different, Exact Menu Prices, 0% Commission Campaign, Delivery & Self-Collect, Restaurant POS, Rewards, Protecting Local Margins headline, Problem We're Solving, Core Mission, and The Three Pillars of Reefill. |
| Dedicated District Level Partner Page (`/district-level-partner`) | `/district-level-partner`, `/partners` | Dedicated expansion page covering Why Become a DLP, Your Role as a DLP, What Reefill Provides, Who Should Apply, and Reefill Expansion Desk (`+91 9515080666`). |

## 2. Temporary Preview Photography Requiring Replacement Before Production

| Asset File | Used On | Status | Required Client Action |
| :--- | :--- | :--- | :--- |
| `/images/editorial/hero-handoff-v8.jpg` | Home Hero | Provisional concept image | Replace with authentic restaurant-to-rider handoff photo with written consent. |
| `/images/editorial/what-is-reefill-v8.jpg` | Home What Is Reefill | Provisional concept image | Replace with approved Visakhapatnam/Anakapalli restaurant interior photograph. |
| `/images/editorial/customers-table-v8.jpg` | Home Who We Connect | Provisional concept image | Replace with approved customer dining photograph. |
| `/images/editorial/kitchen-plating-v8.jpg` | Home Who We Connect | Provisional concept image | Replace with approved kitchen preparation photograph. |
| `/images/editorial/rider-street-v8.jpg` | Home Who We Connect | Provisional concept image | Replace with approved delivery partner photograph. |
| `/images/editorial/delivery-doorstep-v8.jpg` | Home Services | Provisional concept image | Replace with approved doorstep handoff photograph. |
| `/images/editorial/collection-counter-v8.jpg` | Home Services | Provisional concept image | Replace with approved counter collection photograph. |
| `/images/editorial/restaurant-interior-v8.jpg` | About Intro | Provisional concept image | Replace with approved Visakhapatnam/Anakapalli restaurant photograph. |
| `/images/editorial/kitchen-counter-v8.jpg` | About Purpose | Provisional concept image | Replace with approved kitchen counter photograph. |
| `/images/editorial/services-hero-v8.jpg` | Services Intro | Provisional concept image | Replace with approved kitchen prep counter photograph. |
| `/images/editorial/services-delivery-v8.jpg` | Services Delivery (`#delivery`) | Provisional concept image | Replace with approved delivered home dining photograph. |
| `/images/editorial/services-collection-v8.jpg` | Services Collection (`#collection`) | Provisional concept image | Replace with approved counter collection photograph. |
| `/images/editorial/restaurant-team-v8.jpg` | Partners Hero | Provisional concept image | Replace with approved restaurant staff/owner photograph. |
| `/images/editorial/partners-restaurants-v8.jpg` | Partners Restaurants (`#restaurants`) | Provisional concept image | Replace with approved restaurant team portrait photograph. |
| `/images/editorial/partners-delivery-v8.jpg` | Partners Delivery (`#delivery-partners`) | Provisional concept image | Replace with approved delivery partner handoff photograph. |
| `/images/editorial/cafe-doorway-v8.jpg` | Contact Intro | Provisional concept image | Replace with approved neighbourhood restaurant exterior photograph. |

## 3. Client Confirmations Required Before Public Launch (Expansion Brief §07)

1. **Ordering CTA Destination**: Confirm whether `"Order Now"` continues linking externally to `https://www.reefill.in` or directly to Android/iOS store links across desktop and mobile.
2. **Exact Menu Price & Charge Disclosures**: Confirm whether exact printed menu pricing applies across all participating outlets and clarify taxes, delivery charges, or packaging fees in-app.
3. **Commission Model**: Confirm exact low/zero commission eligibility, terms, and whether the `0% commission` campaign is promotional or ongoing.
4. **Offers & Rewards Terms**: Confirm active dates, minimum order thresholds, caps, and eligibility T&Cs for **50% OFF first order**, **6th-order loyalty reward** (free average benefit format/cap), **Refer & Earn + Wallet Credits**, and **Self-Collect savings**.
5. **POS Screenshots & Store Links (`VERIFIED_APP_LINKS`)**: Supply real approved Restaurant POS screenshots (if desired on `#restaurant-pos`) plus official Google Play Store and Apple App Store deep URLs.
6. **District Level Partner (DLP) Selection & Territory Terms**: Confirm active districts, onboarding/selection workflow, any applicable commercial/investment disclosures, and whether an online DLP application form is needed alongside `info@reefill.in`.
7. **Business Contact Confirmation**: Confirm final published telephone numbers (notice `+91 95150 80666` vs `+91 95150 81666` discrepancy in client draft alongside `9701477447` and `9640171819`).
8. **Legal Links & Indexing (`VERIFIED_LEGAL_LINKS`, `VERIFIED_SOCIAL_LINKS`, `SITE_CONFIG`)**: Supply Privacy Policy, Terms & Conditions, Offer Terms, official social URLs, set `canonicalOrigin` to `"https://www.reefill.in"`, and set `allowSearchIndexing: true` before launch.
