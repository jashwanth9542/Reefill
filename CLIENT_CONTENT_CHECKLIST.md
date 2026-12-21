# Reefill Website — Client Content & Asset Verification Checklist

This project implements **Design Concept 02: Local Stories** as an informational 5-page website (`/` Home, `/about`, `/services`, `/partners`, `/contact`).

## 1. Integrated Client Assets

| Asset / Content | Where Used | Notes |
| :--- | :--- | :--- |
| Reefill Emblem & Wordmark (`/images/brand/reefill-*.png`, `src/app/icon.svg`) | Global Header, Global Footer, Browser Favicon | Extracted cleanly from client-supplied brand lockup. Supply original vector SVG master when available. |
| Office Address & Contact Numbers (`src/lib/content.ts`) | `/contact` & Global Footer | Dhanush Techno Systems, 54-12-55/11, Opp. Tea Tree Lane, Bhanu Nagar, Maddilapalem, Visakhapatnam - 530022; Phones: `9515080666`, `9701477447`, `9640171819`. |

## 2. Temporary Preview Photography Requiring Replacement Before Production

| Asset File | Used On | Status | Required Client Action |
| :--- | :--- | :--- | :--- |
| `/images/preview/real-hero-handoff.jpg` | Home Hero | Temporary preview image | Replace with real restaurant-to-rider handoff photography with written consent. |
| `/images/preview/real-customers-table.jpg` | Home Experience | Temporary preview image | Replace with real customer dining photograph with usage rights. |
| `/images/preview/real-kitchen-plating.jpg` | Home Experience | Temporary preview image | Replace with real kitchen preparation photograph with venue permission. |
| `/images/preview/real-rider-street.jpg` | Home Experience | Temporary preview image | Replace with real delivery partner photograph with consent. |
| `/images/preview/real-delivery-doorstep.jpg` | Home Services | Temporary preview image | Replace with real doorstep handoff photograph. |
| `/images/preview/real-collection-counter.jpg` | Home Services | Temporary preview image | Replace with real counter collection photograph. |
| `/images/preview/real-restaurant-interior.jpg` | About Intro | Temporary preview image | Replace with real local restaurant interior photograph. |
| `/images/preview/real-kitchen-counter.jpg` | About Purpose | Temporary preview image | Replace with real kitchen counter / food parcel photograph. |
| `/images/preview/real-services-delivery.jpg` | Services Delivery (`#delivery`) | Temporary preview image | Replace with real delivered home dining photograph. |
| `/images/preview/real-services-collection.jpg` | Services Collection (`#collection`) | Temporary preview image | Replace with real counter collection photograph. |
| `/images/preview/real-restaurant-team.jpg` | Partners Hero | Temporary preview image | Replace with real restaurant staff/owner photograph with consent. |
| `/images/preview/real-partners-restaurants.jpg` | Partners Restaurants (`#restaurants`) | Temporary preview image | Replace with real open kitchen pass / culinary team photograph. |
| `/images/preview/real-cafe-doorway.jpg` | Contact Intro | Temporary preview image | Replace with real neighbourhood restaurant exterior / team photograph. |

## 3. Remaining Pending Approvals (`src/lib/content.ts`, `src/lib/seo.ts`)

1. **Company Origin Story (`PENDING_CLIENT_COPY.originStory`)**: Confirm approved brand history, founding context, and approved copy for `/about`.
2. **Mission, Vision & Values (`PENDING_CLIENT_COPY.missionAndVision`)**: Confirm official statements for `/about`.
3. **Partnership Onboarding Process (`PENDING_CLIENT_COPY.partnershipOnboardingProcess`)**: Confirm verified onboarding steps, eligibility requirements, and commercial terms before publishing on `/partners`.
4. **Verified Contact Emails (`VERIFIED_CONTACT.*Email`)**: Supply dedicated email addresses per enquiry category if desired alongside phone numbers.
5. **Contact Enquiry Form (`VERIFIED_CONTACT.enquiryFormEndpoint`)**: Confirm whether an online form is wanted, along with its receiving owner, spam protection, and privacy policy link.
6. **App Store Links & Screenshots (`VERIFIED_APP_LINKS`)**: Supply verified Apple App Store URL, Google Play Store URL, and approved app screenshots.
7. **Legal & Social Links (`VERIFIED_SOCIAL_LINKS`, `VERIFIED_LEGAL_LINKS`)**: Supply verified social profile URLs, Privacy Policy, and Terms links.
8. **Production Domain & Search Indexing (`SITE_CONFIG` in `src/lib/seo.ts`)**: Set `canonicalOrigin` and toggle `allowSearchIndexing: true` only after full client sign-off.
