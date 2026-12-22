# Reefill Website — Client Content & Asset Verification Checklist

This project implements **Design Concept 02: Local Stories** as an informational 5-page website (`/` Home, `/about`, `/services`, `/partners`, `/contact`).

## 1. Integrated Client Assets & Approved Copy

| Asset / Content | Where Used | Notes |
| :--- | :--- | :--- |
| Reefill Emblem & Wordmark (`/images/brand/reefill-*.png`, `src/app/icon.svg`) | Global Header, Global Footer, Browser Favicon | Extracted cleanly from client-supplied brand lockup. Supply original vector SVG master when available. |
| Headquarters, Service Region & Digital Channels (`src/lib/content.ts`) | `/about`, `/partners`, `/contact`, Global Footer | M/s. Dhanush Techno Systems, 54-12-55/11, Opp. Tea Tree Lane, Bhanu Nagar, Maddilapalem, Visakhapatnam - 530022 (Visakhapatnam & Anakapalli, Andhra Pradesh, India); Email: `info@reefill.in`; Website: `www.reefill.in`; Phones: `+91 9515080666`, `9701477447`, `9640171819`; Platforms: Google Play Store (Android) & iOS. |
| About Us & Our Mission Copy (`APPROVED_DIFFERENTIATORS`, `APPROVED_REWARDS`, `APPROVED_MISSION`) | `/`, `/about`, `/services` | Includes Who We Are, How We're Different, Exact Menu Prices, 0% Commission Campaign, Self-Collect Pickup, Integrated POS, Rewards (50% OFF first order, 6th-Order Loyalty Reward, Refer & Earn + Wallet Credits), Problem We're Solving, Core Mission, and The Three Pillars of Reefill. |
| District Level Partner (DLP) & Expansion Desk (`APPROVED_DLP_PROGRAM`) | `/partners#district-partner`, `/partners`, `/contact?type=district` | Includes Why Become a Reefill DLP, Your Role as a DLP, What Reefill Provides, Who We Are Looking For, Reefill Expansion Desk (`info@reefill.in`, `+91 9515080666`, `www.reefill.in`), plus the **Expand With Us** callout on `/about`. |

## 2. Temporary Preview Photography Requiring Replacement Before Production

| Asset File | Used On | Status | Required Client Action |
| :--- | :--- | :--- | :--- |
| `/images/preview/min-hero-handoff.jpg` | Home Hero | Temporary preview image | Replace with real restaurant-to-rider handoff photography with written consent. |
| `/images/preview/min-customers-table.jpg` | Home Experience | Temporary preview image | Replace with real customer dining photograph with usage rights. |
| `/images/preview/min-kitchen-plating.jpg` | Home Experience | Temporary preview image | Replace with real kitchen preparation photograph with venue permission. |
| `/images/preview/min-rider-street.jpg` | Home Experience | Temporary preview image | Replace with real delivery partner photograph with consent. |
| `/images/preview/min-delivery-doorstep.jpg` | Home Services | Temporary preview image | Replace with real doorstep handoff photograph. |
| `/images/preview/min-collection-counter.jpg` | Home Services | Temporary preview image | Replace with real counter collection photograph. |
| `/images/preview/min-restaurant-interior.jpg` | About Intro | Temporary preview image | Replace with real local restaurant interior photograph. |
| `/images/preview/min-kitchen-counter.jpg` | About Purpose | Temporary preview image | Replace with real kitchen counter / food parcel photograph. |
| `/images/preview/min-services-delivery.jpg` | Services Delivery (`#delivery`) | Temporary preview image | Replace with real delivered home dining photograph. |
| `/images/preview/min-services-collection-v2.jpg` | Services Collection (`#collection`) | Temporary preview image | Replace with real counter collection photograph. |
| `/images/preview/min-restaurant-team.jpg` | Partners Hero | Temporary preview image | Replace with real restaurant staff/owner photograph with consent. |
| `/images/preview/min-partners-restaurants.jpg` | Partners Restaurants (`#restaurants`) | Temporary preview image | Replace with real open kitchen pass / culinary team photograph. |
| `/images/preview/min-cafe-doorway.jpg` | Contact Intro | Temporary preview image | Replace with real neighbourhood restaurant exterior / team photograph. |

## 3. Remaining Optional / Pending Assets (`src/lib/content.ts`, `src/lib/seo.ts`)

1. **Direct Store App URLs & Screenshots (`VERIFIED_APP_LINKS`)**: Supply exact Google Play Store and Apple App Store deep links and approved app screenshots when ready to link directly to store listings alongside `www.reefill.in`.
2. **Contact Enquiry Form (`VERIFIED_CONTACT.enquiryFormEndpoint`)**: Confirm whether an online form is wanted alongside `info@reefill.in` and phone lines, along with receiving owner, spam protection, and privacy policy link.
3. **Legal & Social Links (`VERIFIED_SOCIAL_LINKS`, `VERIFIED_LEGAL_LINKS`)**: Supply verified social profile URLs, Privacy Policy, and Terms links.
4. **Production Domain & Search Indexing (`SITE_CONFIG` in `src/lib/seo.ts`)**: Set `canonicalOrigin` to `"https://www.reefill.in"` and toggle `allowSearchIndexing: true` when launching to production.
