# Reefill Website — Client Content & Asset Verification Checklist

This project implements **Design Concept 02: Local Stories** as an informational 5-page prototype (`/` Home, `/about`, `/services`, `/partners`, `/contact`). Unverified business claims, contact endpoints, app links, and permanent assets are intentionally omitted from the public pages and tracked in `src/lib/content.ts` and `src/lib/images.ts`.

## 1. Temporary Preview Assets Requiring Replacement Before Production

| Asset File | Used On | Status | Required Client Action |
| :--- | :--- | :--- | :--- |
| `ReefillLogo` (`src/components/ui/ReefillLogo.tsx`) | Global Header & Footer | Temporary editorial wordmark | Supply official vector SVG logo, dark/light variants, and favicon. |
| `/images/preview/hero-handoff.jpg` | Home Hero | Temporary preview image | Replace with real restaurant-to-rider handoff photography with written consent. |
| `/images/preview/customers-table.jpg` | Home Experience, About People | Temporary preview image | Replace with real customer dining photograph with usage rights. |
| `/images/preview/kitchen-plating.jpg` | Home Experience, Partners Restaurants | Temporary preview image | Replace with real kitchen preparation photograph with venue permission. |
| `/images/preview/rider-street.jpg` | Home Experience, About People, Partners Delivery | Temporary preview image | Replace with real delivery partner photograph with consent. |
| `/images/preview/delivery-doorstep.jpg` | Home Services, Services Delivery | Temporary preview image | Replace with real doorstep handoff photograph. |
| `/images/preview/collection-counter.jpg` | Home Services, Services Collection | Temporary preview image | Replace with real counter collection photograph. |
| `/images/preview/restaurant-team.jpg` | Home Partnerships, About People, Partners Hero | Temporary preview image | Replace with real restaurant staff/owner photograph with consent. |
| `/images/preview/restaurant-interior.jpg` | About Intro | Temporary preview image | Replace with real local restaurant interior photograph. |
| `/images/preview/kitchen-counter.jpg` | About Purpose, Services Intro | Temporary preview image | Replace with real kitchen counter / food parcel photograph. |
| `/images/preview/cafe-doorway.jpg` | About Origin, Contact Intro | Temporary preview image | Replace with real neighbourhood restaurant exterior / team photograph. |

## 2. Pending Client Copy & Verified Information (`src/lib/content.ts`, `src/lib/seo.ts`)

1. **Company Origin Story (`PENDING_CLIENT_COPY.originStory`)**: Confirm approved brand history, founding context, and approved copy for `/about`.
2. **Mission, Vision & Values (`PENDING_CLIENT_COPY.missionAndVision`)**: Confirm official statements for `/about`.
3. **Partnership Onboarding Process (`PENDING_CLIENT_COPY.partnershipOnboardingProcess`)**: Confirm verified onboarding steps, eligibility requirements, and commercial terms before publishing on `/partners`.
4. **Verified Contact Channels (`VERIFIED_CONTACT`)**: Supply verified email addresses for general enquiries, customer assistance, restaurant partnerships, delivery partnerships, business collaboration, plus phone/hours/region if applicable.
5. **Contact Enquiry Form (`VERIFIED_CONTACT.enquiryFormEndpoint`)**: Confirm whether an online form is wanted, along with its receiving owner, spam protection, and privacy policy link.
6. **App Store Links & Screenshots (`VERIFIED_APP_LINKS`)**: Supply verified Apple App Store URL, Google Play Store URL, and approved app screenshots.
7. **Legal & Social Links (`VERIFIED_SOCIAL_LINKS`, `VERIFIED_LEGAL_LINKS`)**: Supply verified social profile URLs, Privacy Policy, and Terms links.
8. **Production Domain & Search Indexing (`SITE_CONFIG` in `src/lib/seo.ts`)**: Set `canonicalOrigin` and toggle `allowSearchIndexing: true` only after full client sign-off.
