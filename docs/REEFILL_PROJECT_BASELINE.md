# Reefill Website — Read-Only Project Baseline Report

- **Inspected Repository**: `C:\Users\Hp\.gemini\antigravity\scratch\reefill-website`
- **Git Branch at Inspection**: `feature/reefill-local-stories-redesign` (`HEAD`: `45d9738`)
- **Audit Mode**: Strictly read-only inspection of source, configuration, asset, and test files on disk. No existing project files were modified, renamed, or deleted.

---

## 1. Technology Stack & Framework

Verified directly from [package.json](../package.json), [next.config.ts](../next.config.ts), [tsconfig.json](../tsconfig.json), [eslint.config.mjs](../eslint.config.mjs), and [vitest.config.ts](../vitest.config.ts):

| Layer | Package / Tool | Configured Version | Evidence File |
| :--- | :--- | :--- | :--- |
| Framework | Next.js (App Router + Turbopack) | `16.5.3` | `package.json`, `next.config.ts` |
| UI Runtime | React & React DOM | `19.3.1` | `package.json` |
| Language | TypeScript (`strict: true`, `@/* -> ./src/*`) | `^5` | `package.json`, `tsconfig.json` |
| Styling | Tailwind CSS v4 + `@tailwindcss/turbopack` | `4.3.3` | `package.json`, `next.config.ts`, `src/app/globals.css` |
| Icons | `lucide-react` | `^1.94.0` | `package.json` |
| Fonts | `next/font/google` (`Playfair_Display`, `Plus_Jakarta_Sans`) | Built-in Next.js | `src/app/layout.tsx` |
| Linting | ESLint + `eslint-config-next` (`core-web-vitals` + `typescript`) | `^10` / `16.5.3` | `package.json`, `eslint.config.mjs` |
| Formatting | Prettier (`semi: true`, `singleQuote: false`, `printWidth: 80`) | `^3.10.3` | `package.json`, `.prettierrc` |
| Unit / Component Testing | Vitest + React Testing Library + `@testing-library/jest-dom` + `jsdom` | `^5.1.2` / `^16.3.3` / `^8.0.0` / `^31.3.0` | `package.json`, `vitest.config.ts`, `vitest.setup.ts` |
| Image Optimization | Next.js `<Image>` configured for `["image/avif", "image/webp"]` | Built-in Next.js | `next.config.ts` |

---

## 2. Complete Project Folder Structure

All tracked and working-tree directories/files (excluding `.git`, `node_modules`, and `.next`):

```text
reefill-website/
├── .gitignore
├── .prettierrc
├── CLIENT_CONTENT_CHECKLIST.md
├── eslint.config.mjs
├── next-env.d.ts
├── next.config.ts
├── package-lock.json
├── package.json
├── README.md
├── tsconfig.json
├── tsconfig.tsbuildinfo
├── vitest.config.ts
├── vitest.setup.ts
├── docs/
│   └── REEFILL_PROJECT_BASELINE.md          (this report)
├── public/
│   ├── file.svg                             (starter template SVG)
│   ├── globe.svg                            (starter template SVG)
│   ├── next.svg                             (starter template SVG)
│   ├── vercel.svg                           (starter template SVG)
│   ├── window.svg                           (starter template SVG)
│   └── images/
│       ├── brand/                           (6 brand logo PNGs)
│       └── editorial/                       (16 editorial JPGs: *-v8.jpg)
└── src/
    ├── app/
    │   ├── favicon.ico
    │   ├── globals.css
    │   ├── icon.svg
    │   ├── layout.tsx
    │   ├── not-found.tsx
    │   ├── page.tsx
    │   ├── robots.ts
    │   ├── sitemap.ts
    │   ├── about/page.tsx
    │   ├── contact/page.tsx
    │   ├── district-level-partner/page.tsx
    │   ├── mission/page.tsx
    │   ├── partners/page.tsx
    │   └── services/page.tsx
    ├── components/
    │   ├── layout/
    │   │   ├── __tests__/Header.test.tsx
    │   │   ├── Container.tsx
    │   │   ├── DesktopNav.tsx
    │   │   ├── Footer.tsx
    │   │   ├── Header.tsx
    │   │   └── MobileNavigation.tsx
    │   ├── sections/
    │   │   ├── __tests__/Pages.test.tsx
    │   │   ├── about/
    │   │   │   ├── AboutEcosystem.tsx
    │   │   │   ├── AboutIntro.tsx
    │   │   │   ├── AboutNextSteps.tsx
    │   │   │   ├── AboutOriginStory.tsx
    │   │   │   ├── AboutPeople.tsx
    │   │   │   └── AboutPurpose.tsx
    │   │   ├── contact/
    │   │   │   ├── ContactDirectory.tsx
    │   │   │   └── ContactIntro.tsx
    │   │   ├── dlp/
    │   │   │   └── DlpView.tsx
    │   │   ├── home/
    │   │   │   ├── HomeDiscoverMore.tsx
    │   │   │   ├── HomeExperience.tsx
    │   │   │   ├── HomeHero.tsx
    │   │   │   ├── HomePartnershipTeaser.tsx
    │   │   │   ├── HomeServicesOverview.tsx
    │   │   │   └── HomeWhoWeConnect.tsx
    │   │   ├── mission/
    │   │   │   └── MissionView.tsx
    │   │   ├── partners/
    │   │   │   ├── PartnersCta.tsx
    │   │   │   ├── PartnersHero.tsx
    │   │   │   └── PartnersSections.tsx
    │   │   └── services/
    │   │       ├── ServicesCollection.tsx
    │   │       ├── ServicesComparison.tsx
    │   │       ├── ServicesDelivery.tsx
    │   │       ├── ServicesFaq.tsx
    │   │       ├── ServicesIntro.tsx
    │   │       └── ServicesPosAndRewards.tsx
    │   └── ui/
    │       ├── ActionLink.tsx
    │       ├── EditorialImage.tsx
    │       ├── ImageFeature.tsx
    │       ├── PartnerFeature.tsx
    │       ├── ReefillLogo.tsx
    │       ├── SectionHeading.tsx
    │       └── ServiceFeature.tsx
    └── lib/
        ├── content.ts
        ├── images.ts
        ├── navigation.ts
        └── seo.ts
```

---

## 3. Existing Website Routes & Pages

Navigation constants live in [src/lib/navigation.ts](../src/lib/navigation.ts). Five routes appear in the primary header (`PRIMARY_NAV_ITEMS`), and two additional public informational routes exist (`PUBLIC_PAGE_ROUTES` totals 7 public pages), plus metadata/error routes:

| Route | Source File | Header Nav (`PRIMARY_NAV_ITEMS`) | Footer (`FOOTER_*_LINKS`) | Purpose / Key Page Sections |
| :--- | :--- | :--- | :--- | :--- |
| `/` | `src/app/page.tsx` | Yes (`Home`) | Yes | Brand overview: `HomeHero`, `HomeExperience`, `HomeServicesOverview`, `HomeWhoWeConnect`, `HomePartnershipTeaser`, `HomeDiscoverMore` |
| `/about` | `src/app/about/page.tsx` | Yes (`About Us`) | Yes | Company story & ecosystem: `AboutIntro`, `AboutOriginStory`, `AboutPurpose`, `AboutPeople`, `AboutEcosystem`, `AboutNextSteps` |
| `/mission` | `src/app/mission/page.tsx` | No | Yes (`Our Mission`) | Dedicated mission statement & three pillars via `MissionView` |
| `/services` | `src/app/services/page.tsx` | Yes (`Our Services`) | Yes | Services showcase: `ServicesIntro`, side-by-side `ServicesDelivery` (`#delivery`) & `ServicesCollection` (`#collection`), `ServicesPosAndRewards` (`#restaurant-pos`, `#rewards`), `ServicesComparison`, `ServicesFaq` |
| `/partners` | `src/app/partners/page.tsx` | Yes (`Partner With Us`) | Yes | Partnership tracks: `PartnersHero`, `PartnersSections` (`#restaurants`, `#delivery-partners`, `#district-partner`), `PartnersCta` |
| `/district-level-partner` | `src/app/district-level-partner/page.tsx` | No | Yes (`District Level Partner`) | Dedicated DLP expansion overview & Expansion Desk CTA via `DlpView` |
| `/contact` | `src/app/contact/page.tsx` | Yes (`Contact Us`) | Yes | Contact info & enquiry directory (`ContactIntro` + `<Suspense>`-wrapped `ContactDirectory`) |
| `404` / Not Found | `src/app/not-found.tsx` | — | — | Custom 404 fallback linking back to `/` and `/services` |
| `/robots.txt` | `src/app/robots.ts` | — | — | Dynamic robots rules driven by `SITE_CONFIG.allowSearchIndexing` |
| `/sitemap.xml` | `src/app/sitemap.ts` | — | — | Dynamic XML sitemap iterating `PUBLIC_PAGE_ROUTES` when `SITE_CONFIG.canonicalOrigin` is set |
| `/icon.svg`, `/favicon.ico` | `src/app/icon.svg`, `src/app/favicon.ico` | — | — | Browser icon assets |

---

## 4. Main Components & Layout Files

### App Shell & Layout (`src/app/` & `src/components/layout/`)
- **[src/app/layout.tsx](../src/app/layout.tsx)**: Root HTML shell binding `--font-playfair` and `--font-jakarta`, skip-to-content link (`#main-content`), global `<Header />`, `<main id="main-content">`, and global `<Footer />`.
- **[src/components/layout/Header.tsx](../src/components/layout/Header.tsx)**: Renders `ReefillLogo` (`tone="dark"`), `DesktopNav` (`hidden md:block`), and `MobileNavigation` (`md:hidden`) inside `Container`.
- **[src/components/layout/DesktopNav.tsx](../src/components/layout/DesktopNav.tsx)** (`"use client"`): Reads `usePathname()`, highlights the active top-level link via `aria-current="page"` and bottom gold rule (`border-gold`).
- **[src/components/layout/MobileNavigation.tsx](../src/components/layout/MobileNavigation.tsx)** (`"use client"`): Accessible dropdown mobile navigation bar.
- **[src/components/layout/Footer.tsx](../src/components/layout/Footer.tsx)**: 3-band dark-espresso footer containing logo, tagline, quick CTAs (`/services`, `/partners`), `Company` and `Services` link columns, `Contact & Office` (address + 3 clickable `tel:` numbers), dynamic copyright year, and optional `VERIFIED_LEGAL_LINKS` / `VERIFIED_SOCIAL_LINKS`.
- **[src/components/layout/Container.tsx](../src/components/layout/Container.tsx)**: Centered wrapper enforcing `max-w-[1220px]` with responsive horizontal gutters (`px-4 min-[375px]:px-6 md:px-8 lg:px-10`).

### Reusable UI Components (`src/components/ui/`)
- **[ActionLink.tsx](../src/components/ui/ActionLink.tsx)**: Unified link/CTA button (`variants`: `gold`, `brown`, `outline`, `outline-light`, `link`; `min-h-[44px]`; optional arrow icon and external tab attributes).
- **[EditorialImage.tsx](../src/components/ui/EditorialImage.tsx)**: Standard `<figure>` wrapper around `next/image` with `fill`, aspect ratio prop, configurable `objectPosition`, ring border (`rounded-[4px]`), and optional `<figcaption>`.
- **[PartnerFeature.tsx](../src/components/ui/PartnerFeature.tsx)**: Asymmetric `7:5` grid section used by `#restaurants` in `PartnersSections.tsx`.
- **[ReefillLogo.tsx](../src/components/ui/ReefillLogo.tsx)**: Renders separate emblem (`34x35`) and wordmark (`96x31`) PNGs linking to `/` (`tone="dark" | "light"`).
- **[SectionHeading.tsx](../src/components/ui/SectionHeading.tsx)**: Typographic hierarchy component supporting `as="h1" | "h2" | "h3"`, `tone="dark" | "light"`, `align`, eyebrow, and `max-w-[65ch]` reading measure.
- **[ImageFeature.tsx](../src/components/ui/ImageFeature.tsx)** & **[ServiceFeature.tsx](../src/components/ui/ServiceFeature.tsx)**: Defined in `src/components/ui/`, not imported in current route sections.

### Data & Configuration Modules (`src/lib/`)
- **[src/lib/content.ts](../src/lib/content.ts)**: Approved business copy (`APPROVED_DIFFERENTIATORS`, `APPROVED_REWARDS`, `APPROVED_MISSION`, `APPROVED_DLP_PROGRAM`, `ENQUIRY_CATEGORIES`, `CONFIRMED_SERVICE_FAQS`), verified contact numbers & address (`VERIFIED_CONTACT`), `VERIFIED_APP_LINKS`, `PENDING_CLIENT_COPY`, and empty legal/social arrays (`VERIFIED_LEGAL_LINKS = []`, `VERIFIED_SOCIAL_LINKS = []`).
- **[src/lib/images.ts](../src/lib/images.ts)**: Central `PREVIEW_IMAGES` catalog mapping 16 image keys to `/images/editorial/*-v8.jpg`, widths/heights, categories, `alt` copy, and `isTemporaryPreview: true`.
- **[src/lib/navigation.ts](../src/lib/navigation.ts)**: Navigation arrays (`PRIMARY_NAV_ITEMS`, `PUBLIC_PAGE_ROUTES`, `FOOTER_COMPANY_LINKS`, `FOOTER_SERVICE_LINKS`).
- **[src/lib/seo.ts](../src/lib/seo.ts)**: `SITE_CONFIG` and `buildPageMetadata()` helper.

---

## 5. Styling System, Fonts & Brand Colours

Verified from [src/app/globals.css](../src/app/globals.css), [src/app/layout.tsx](../src/app/layout.tsx), and [SectionHeading.tsx](../src/components/ui/SectionHeading.tsx):

### Brand Colour Palette (`src/app/globals.css`)
- **CSS Custom Properties (`:root`) & Tailwind v4 `@theme inline` tokens**:
  - `Deep Brown`: `--brand-deep-brown: #55220f` (`text-deep-brown` / `bg-deep-brown`)
  - `Deep Brown Ink`: `--brand-deep-brown-ink: #3d1708` (`text-deep-brown-ink` / `bg-deep-brown-ink`)
  - `Warm Brown`: `--brand-warm-brown: #71320f` (`text-warm-brown` / `bg-warm-brown`)
  - `Gold`: `--brand-gold: #b08a3f` (`text-gold` / `bg-gold` / `border-gold`)
  - `Gold Hover`: `--brand-gold-hover: #c0994b` (`hover:bg-gold-hover`)
  - `Warm Cream`: `--brand-cream: #fdf1de` (`bg-cream` / `text-cream` — default `<body>` background)
  - `Soft Cream`: `--brand-cream-soft: #faf3e8` (`bg-cream-soft`)
  - `White`: `--brand-white: #ffffff` (`bg-white`)
  - `Hairline Border`: `--brand-hairline: rgba(85, 34, 15, 0.14)` (`border-hairline`)

### Typography & Motion Rules
- **Headlines (`Playfair Display`)**: Loaded via `next/font/google` (`400`, `500`, `600`, `700`; `normal` & `italic`), exposed as `--font-playfair` (`--font-serif` / `.font-editorial`).
- **Body & UI (`Plus Jakarta Sans`)**: Loaded via `next/font/google` (`400`, `500`, `600`, `700`), exposed as `--font-jakarta` (`--font-sans`).
- **Heading Scale (`SectionHeading.tsx` & `HomeHero.tsx`)**:
  - `H1`: `34px` (`<375px`) scaling through `36px`, `40px`, `44px`, `52px` (`lg`), up to `56px`–`58px` on `xl:` (`HomeHero` desktop headline renders at `52px` `lg` / `58px` `xl`).
  - `H2`: `26px` scaling to `38px` (`lg`) and `42px` (`xl`).
  - `H3`: `20px`–`24px`.
  - Body text: `16px` (`text-base`) up to `17.5px` on desktop; nav items: `15px`–`15.5px`.
- **Zero-Animation Policy**: No `animate-*` or `transition-*` utility classes exist in `src/components/`. `globals.css` enforces `scroll-behavior: auto`, `@media (prefers-reduced-motion: reduce)` (`0.01ms` caps), and custom `:focus-visible` (`2px solid var(--brand-gold)`) + `.skip-link` styles.

---

## 6. Image & Asset Locations

### Brand Logos (`public/images/brand/`)
Used by [ReefillLogo.tsx](../src/components/ui/ReefillLogo.tsx):
- `public/images/brand/reefill-emblem-dark.png`, `reefill-wordmark-dark.png` (cream/light backgrounds)
- `public/images/brand/reefill-emblem-cream.png`, `reefill-wordmark-cream.png` (dark espresso footer)
- Additional unreferenced lockup assets on disk: `reefill-lockup-dark.png`, `reefill-lockup-cream.png`

### Editorial Photography (`public/images/editorial/` via `src/lib/images.ts`)
All `16` editorial assets are flagged `isTemporaryPreview: true` and documented in [CLIENT_CONTENT_CHECKLIST.md](../CLIENT_CONTENT_CHECKLIST.md):
- **Home (`/`)**: `hero-handoff-v8.jpg`, `what-is-reefill-v8.jpg`, `delivery-doorstep-v8.jpg`, `collection-counter-v8.jpg`, `customers-table-v8.jpg`, `kitchen-plating-v8.jpg`, `rider-street-v8.jpg`
- **About Us (`/about`)**: `restaurant-interior-v8.jpg`, `kitchen-counter-v8.jpg`
- **Our Services (`/services`)**: `services-hero-v8.jpg`, `services-delivery-v8.jpg`, `services-collection-v8.jpg`
- **Partner With Us (`/partners`)**: `restaurant-team-v8.jpg`, `partners-restaurants-v8.jpg`, `partners-delivery-v8.jpg`
- **Contact Us (`/contact`)**: `cafe-doorway-v8.jpg`

### App Icons & Template SVGs
- Icons: `src/app/favicon.ico`, `src/app/icon.svg`
- Unused Next.js starter SVGs in `public/`: `file.svg`, `globe.svg`, `next.svg`, `vercel.svg`, `window.svg`

---

## 7. Existing Interactive Functionality

The site is intentionally **informational (non-transactional)** — there is no authentication, login, user registration, dashboard, cart, ordering, checkout, payment gateway, live order tracking, or enquiry submission form (`VERIFIED_CONTACT.enquiryFormEndpoint = null`):

1. **Client-Side Active Navigation (`DesktopNav.tsx`, `MobileNavigation.tsx`)**: Highlights current route via `usePathname()` and `aria-current="page"`.
2. **Accessible Mobile Navigation Drawer (`MobileNavigation.tsx`)**:
   - Toggles open/closed state with `aria-expanded` and `aria-controls`.
   - Moves focus to the first link on open, closes cleanly on `Escape` keypress (restoring focus to the menu button), and closes on navigation link selection.
3. **URL Query Pre-Highlight (`ContactDirectory.tsx` via `useSearchParams()` inside `<Suspense>`)**:
   - Reads `?type=<general|customer|restaurant|delivery|district|business>` (e.g., linked from `/partners` and `/district-level-partner`) to visually highlight the matching enquiry track card and render a `"Selected"` badge.
4. **Native FAQ Disclosure Accordions (`ServicesFaq.tsx`)**:
   - Uses semantic HTML `<details>` / `<summary>` disclosures for all 5 confirmed FAQs (zero client JavaScript required).
5. **In-Page Section Anchors & Direct Actions**:
   - Hash anchors: `/services#delivery`, `/services#collection`, `/services#restaurant-pos`, `/services#rewards`, `/services#comparison`, `/services#faq`, `/partners#restaurants`, `/partners#delivery-partners`, `/partners#district-partner`, `/about#our-mission`, `/contact#enquiries`.
   - Direct `tel:` phone links across `Footer`, `AboutOriginStory`, `ServicesFaq`, `PartnersSections`, `DlpView`, `ContactIntro`, and `ContactDirectory` (`+91 9515080666`, `9701477447`, `9640171819`).
   - One external CTA: `"Order Now"` in [AboutIntro.tsx](../src/components/sections/about/AboutIntro.tsx) links to `VERIFIED_APP_LINKS.websiteUrl` (`https://www.reefill.in`) in a new tab (`target="_blank" rel="noopener noreferrer"`).

---

## 8. Available Scripts (`package.json`)

| Script | Command | Notes |
| :--- | :--- | :--- |
| Development Server | `npm run dev` (`next dev`) | Turbopack dev server on Windows requires `npm.cmd` if PowerShell execution policy blocks `.ps1` shims |
| Production Build | `npm run build` (`next build`) | Requires outbound network during build to fetch `Playfair Display` & `Plus Jakarta Sans` from Google Fonts (`next/font/google`) |
| Production Start | `npm run start` (`next start`) | Serves `.next` production build |
| Linting | `npm run lint` (`eslint`) | Uses `eslint-config-next/core-web-vitals` + `eslint-config-next/typescript` |
| Type Checking | `npm run typecheck` (`tsc --noEmit`) | Strict TypeScript verification |
| Unit / DOM Tests | `npm run test` (`vitest run`) | Executes tests in `src/components/layout/__tests__/Header.test.tsx` and `src/components/sections/__tests__/Pages.test.tsx` |
| Code Formatting Check | `npm run format:check` (`prettier --check "src/**/*.{ts,tsx,css}"`) | Checks style compliance against `.prettierrc` |

---

## 9. Observed Code-Quality, Content & Configuration Concerns

1. **Uncommitted Working-Tree Modifications**:
   - `git status --short` shows 11 modified component files on branch `feature/reefill-local-stories-redesign` (`Footer.tsx`, `Header.tsx`, `AboutIntro.tsx`, `AboutPeople.tsx`, `ContactIntro.tsx`, `HomeExperience.tsx`, `HomeHero.tsx`, `HomeServicesOverview.tsx`, `HomeWhoWeConnect.tsx`, `PartnersHero.tsx`, `ServicesIntro.tsx`) relative to commit `45d9738`. Baseline work should commit or stash cleanly before further refactoring.
2. **Staging SEO Indexing Lock (`src/lib/seo.ts`)**:
   - `SITE_CONFIG.allowSearchIndexing` is `false` and `canonicalOrigin` is `null`. Consequently, `/robots.txt` disallows `/` and `/sitemap.xml` returns an empty list (`[]`) until client approval before launch.
3. **Unverified External Link vs Removed Website Copy**:
   - While visible `"www.reefill.in"` typography was removed across the site (`Pages.test.tsx` asserts its absence), `VERIFIED_APP_LINKS.websiteUrl` (`"https://www.reefill.in"`) remains wired behind the `"Order Now"` button in [AboutIntro.tsx](../src/components/sections/about/AboutIntro.tsx) (`CLIENT_CONTENT_CHECKLIST.md` §3 #1 flags this for client confirmation).
4. **Pending Client Content & Empty Channel Arrays (`src/lib/content.ts`)**:
   - `VERIFIED_APP_LINKS.appleAppStoreUrl`, `googlePlayStoreUrl`, and `appScreenshotPath` are `null`.
   - `VERIFIED_CONTACT.supportHours` and `enquiryFormEndpoint` are `null`.
   - `VERIFIED_SOCIAL_LINKS` and `VERIFIED_LEGAL_LINKS` are empty (`[]`), meaning no Privacy Policy or Terms links currently render in the footer.
   - `PENDING_CLIENT_COPY.partnershipOnboardingProcess.status` is `"pending-client-approval"` with `approvedContent: null`.
   - Client telephone discrepancy (`+91 95150 80666` vs `81666`) remains flagged in `CLIENT_CONTENT_CHECKLIST.md` §3 #7.
5. **Unused Boilerplate & Dead Components**:
   - `public/` retains starter Next.js assets (`file.svg`, `globe.svg`, `next.svg`, `vercel.svg`, `window.svg`) and `public/images/brand/` contains unreferenced lockups (`reefill-lockup-cream.png`, `reefill-lockup-dark.png`).
   - [README.md](../README.md) still contains generic `create-next-app` text referencing `Geist` font instead of Reefill's architecture.
   - `src/components/ui/ServiceFeature.tsx` and `src/components/ui/ImageFeature.tsx` are unreferenced by any route or section component.
6. **Build / Test Environment Nuances**:
   - `vitest.config.ts` uses ESM syntax inside a CommonJS-typed `package.json`, producing a native Vite config-loader warning on test startup; additionally, `vitest.setup.ts` mocks `next/image` to plain `<img>`, and `Pages.test.tsx` mocks `next/navigation` (`usePathname` / `useSearchParams`), so real browser behavior requires Playwright or live browser QA separately.
   - `next.config.ts` defines a custom `turbopack.rules` loader entry for `*.css` (`@tailwindcss/turbopack`) tailored to Next.js 16 + Tailwind v4.
