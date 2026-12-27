# Reefill Website — Phase I: Prioritised Improvement Roadmap

Every issue identified in Phases A–G is prioritised (`P0`–`P3`) and clearly labelled as **[Client-Dependent]** or **[Developer-Controlled]**. Zero code edits have been applied.

---

## Priority Legend

- **P0 — Critical:** Blocks public launch, legal/SEO indexability, or automated build stability.
- **P1 — Major:** Material accessibility failures, visual credibility gaps, or Core Web Vitals/image bottlenecks.
- **P2 — Important:** Multi-viewport UX polish, scroll budget reduction, design originality, and repo cleanup.
- **P3 — Optional:** Enhancements beyond immediate launch readiness.

---

## P0 — Critical

### P0-1 · Staging Indexing Lock Active Across All Routes
- **Owner:** `[Client-Dependent]` (domain/launch sign-off) + `[Developer-Controlled]` (config flip)
- **Affected Pages:** Global (`/robots.txt`, `/sitemap.xml`, all 7 routes `<head>`)
- **Exact Problem:** Every page emits `<meta name="robots" content="noindex, nofollow">` and omits `<link rel="canonical">`; `/robots.txt` serves `Disallow: /`; `/sitemap.xml` serves an empty `<urlset>`.
- **Evidence:** Live browser inspection of `http://localhost:3000/robots.txt`, `/sitemap.xml`, and `<head>` metadata across all 7 routes (`TECHNICAL_AUDIT.md`).
- **Why It Matters:** Deploying to production with these values guarantees zero search engine discovery or indexing on Google/Bing.
- **Recommended Improvement:** Retain during staging; prior to launch, obtain verified production `canonicalOrigin`, set `allowSearchIndexing: true`, verify `canonical` links and populated `sitemap.xml` URLs + `og:image`.
- **Expected Outcome:** Clean production indexing and shareable link previews.
- **Implementation Complexity:** Low
- **Dependencies:** Client confirmation of final production URL (`https://www.reefill.in` or approved host).
- **Acceptance Criteria:** `/robots.txt` allows crawling, `/sitemap.xml` lists all 7 public URLs, `noindex` removed, valid `<link rel="canonical">` present per route.

### P0-2 · Missing Official App Store Links, App Screenshots, Email & Legal Links
- **Owner:** `[Client-Dependent]`
- **Affected Pages:** `/about`, `/services`, `/contact`, Global Footer
- **Exact Problem:** Google Play and Apple App Store URLs are `null`, verified app/POS screenshots are `null`, `0` `mailto:` email links appear in live DOM, privacy/legal links are empty `[]`, and `+91 9515080666` vs historical draft `81666` + `"Order Now"` external destination (`https://www.reefill.in`) await formal verification.
- **Evidence:** `CLIENT_CONTENT_CHECKLIST.md`, live DOM checks on `/contact` (`mailtoLinks: 0`), `/about` `"Order Now"` link check (`FUNCTIONALITY_REPORT.md`).
- **Why It Matters:** Visitors discovering Reefill cannot download the mobile app directly, send an email, verify legal policies, or inspect the actual mobile/POS interface.
- **Recommended Improvement:** Client to supply verified store links, email address, legal pages, and authentic app/POS screenshots; developer wires them cleanly into `content.ts`, `Footer.tsx`, and `/about`/`/services`/`/contact`.
- **Expected Outcome:** Complete commercial conversion path and regulatory trust signals.
- **Implementation Complexity:** Low–Medium
- **Dependencies:** Client content & asset delivery (`CLIENT_DEPENDENCIES.md`).
- **Acceptance Criteria:** Working Play/App Store links (`200 OK`), real app UI visuals, verified email/legal footer links live, zero unverified URLs.

### P0-3 · Offline Build Failure via Remote Google Fonts Fetch
- **Owner:** `[Developer-Controlled]`
- **Affected Pages:** Global (`src/app/layout.tsx`, build pipeline)
- **Exact Problem:** `npm run build` fails cleanly in airgapped/offline environments (`exit 1`) because `next/font/google` fetches `Playfair Display` and `Plus Jakarta Sans` over HTTPS from `fonts.googleapis.com`.
- **Evidence:** Offline `npm.cmd run build` failure vs `BypassSandbox: true` build pass (`TECHNICAL_AUDIT.md`).
- **Why It Matters:** Breaks reproducible builds in restricted CI runners or firewall-isolated environments.
- **Recommended Improvement:** Download approved WOFF2 font files locally under `src/app/fonts/` and load them via `next/font/local` (retaining identical `Playfair Display` and `Plus Jakarta Sans` font variables).
- **Expected Outcome:** `100%` deterministic offline & online builds with zero external build-time font dependency.
- **Implementation Complexity:** Low
- **Dependencies:** None
- **Acceptance Criteria:** `npm run build` passes `exit 0` cleanly both inside offline sandbox and in standard online environments with identical computed CSS font families.

---

## P1 — Major

### P1-1 · WCAG AA Text Contrast Failures on Mustard Gold Labels (`#B08A3F`)
- **Owner:** `[Developer-Controlled]`
- **Affected Pages:** `/mission`, `/district-level-partner`, `/services` (`#rewards`), `/about` (`Next Steps`), any white/cream/deep-brown sections using `text-gold`
- **Exact Problem:** Small text (`12px–13px`) styled with `text-gold` (`#B08A3F`) fails WCAG 2.2 AA (`4.5:1`) on Deep Brown (`#55220F` -> `4.04:1`), White (`#FFFFFF` -> `3.20:1`), and fails both normal & large thresholds on Cream (`#FDF1DE` -> `2.87:1`).
- **Evidence:** Mathematical luminance check + visual inspection of `tablet-768-services-mid.png` (`CUSTOMER REWARDS · APP BENEFITS` / `01..03 MEMBER BENEFIT`), `DlpView.tsx:93`, `AboutNextSteps.tsx:80`, `MissionView.tsx:122`.
- **Why It Matters:** Fails accessibility legibility standards on key navigation indices and benefits labels.
- **Recommended Improvement:** Restrict `#B08A3F` (`gold`) on light/medium surfaces strictly to decorative borders, icons with labels, and solid button fills (`#3D1708` text on `#B08A3F` passes at `4.95:1`). Use `warm-brown` (`#71320F`: `8.69:1` on cream, `9.7:1` on white) on light surfaces and `#E3BE73` / `#FDF1DE` (`cream`) or `#B08A3F` over `#3D1708` (`4.95:1`) on dark surfaces.
- **Expected Outcome:** >= `4.5:1` contrast across all text & small labels site-wide.
- **Implementation Complexity:** Low
- **Dependencies:** None
- **Acceptance Criteria:** Every non-decorative text node passes WCAG 2.2 AA contrast ratios (`>= 4.5:1` small, `>= 3.0:1` large) on automated/computed audit.

### P1-2 · Oversized Editorial Images (`~11.9 MB`), Incorrect `sizes`, & Placeholder Flash
- **Owner:** `[Developer-Controlled]`
- **Affected Pages:** `/`, `/about`, `/services`, `/partners`, `/contact`
- **Exact Problem:** Raw editorial JPEGs weigh `584–974.5 KB` each (`~11.9 MB` across 16 photos); `HomeHero` desktop sets `sizes="100vw"` on a half-width container; above-the-fold secondary images decode slowly (`w=3840` requested), producing solid beige placeholder boxes before `networkidle` and Next.js dev LCP warnings (`hero-handoff-v8.jpg`, `partners-delivery-v8.jpg`).
- **Evidence:** `public/images/editorial/` file audit (`cafe-doorway-v8.jpg` `974.5 KB`), `task-2439.log` dev warnings, `step_4_shot_4.png`, `step_14_shot_7.png`, `mobile-390-services-top.png`.
- **Why It Matters:** Degrades mobile perceived speed, burns mobile data on local networks, and hurts Core Web Vitals (`LCP`).
- **Recommended Improvement:** Re-export source images to responsive dimensions (`~1600px` wide WebP/optimized JPEG at `~120–220 KB`), match `<Image sizes="(min-width: 1024px) 50vw, 100vw" />` accurately per layout slot, add `priority` / `loading="eager"` cleanly to above-the-fold heroes on secondary pages, and supply subtle `blurDataURL` placeholders.
- **Expected Outcome:** Faster hero paint, elimination of Next.js runtime `Image` warnings, and elimination of sand placeholder flash.
- **Implementation Complexity:** Medium
- **Dependencies:** None
- **Acceptance Criteria:** Zero Next.js Image runtime warnings in `next dev`, average editorial image weight reduced >= `60%`, zero blank placeholder frames on initial route paint.

### P1-3 · Duplicate Hidden `<h1>` & Hidden `<img>` Node in Homepage DOM
- **Owner:** `[Developer-Controlled]`
- **Affected Pages:** `/` (`HomeHero.tsx`)
- **Exact Problem:** `HomeHero` mounts separate mobile (`lg:hidden`) and desktop (`hidden lg:block`) subtrees simultaneously, producing `2` `<h1>` elements and a hidden `<img>` in the live DOM on `/`.
- **Evidence:** Live DOM query on `/` (`hiddenH1Count: 2`, first `<h1>` hidden empty string; `imgCount: 12` with `11` visible + `1` hidden; `HomeHero.tsx:38–80`).
- **Why It Matters:** Confuses strict heading-structure linters, DOM tree parsers, and dual-renders hero assets in markup.
- **Recommended Improvement:** Refactor `HomeHero` into a single responsive CSS Grid (`grid-cols-1 lg:grid-cols-12`) with one semantic `<h1>` and responsive image container ordering (`order-*`) across breakpoints.
- **Expected Outcome:** Clean semantic DOM (`1` `<h1>` per route) and reduced HTML/asset duplication.
- **Implementation Complexity:** Low–Medium
- **Dependencies:** None
- **Acceptance Criteria:** `document.querySelectorAll('h1').length === 1` on `/`, visual mobile and desktop hero layouts preserved identically.

### P1-4 · Decorative Brand Emblem `<img>` Elements Lack `aria-hidden="true"`
- **Owner:** `[Developer-Controlled]`
- **Affected Pages:** All 7 routes (`ReefillLogo.tsx` in `Header` & `Footer`)
- **Exact Problem:** Header and Footer render emblem `<img>` files (`reefill-emblem-dark.png`, `reefill-emblem-cream.png`, `33×34px`) with `alt=""` without `aria-hidden="true"` adjacent to the `alt="Reefill"` wordmark `<img>`.
- **Evidence:** Live DOM image inspection (`TECHNICAL_AUDIT.md`).
- **Why It Matters:** Explicit `aria-hidden="true"` ensures assistive tech treats the emblem icon strictly as decorative alongside the accessible wordmark link.
- **Recommended Improvement:** Add `aria-hidden="true"` to emblem `<Image>` inside `ReefillLogo.tsx`.
- **Expected Outcome:** Clean accessibility image audit across all routes.
- **Implementation Complexity:** Low
- **Dependencies:** None
- **Acceptance Criteria:** Automated A11y scan reports zero ambiguous decorative emblem images.

---

## P2 — Important

### P2-1 · Zero Editorial Photography on `/mission` & `/district-level-partner`
- **Owner:** `[Developer-Controlled]` (or `[Client-Dependent]` if new dedicated photos requested)
- **Affected Pages:** `/mission`, `/district-level-partner`
- **Exact Problem:** Both routes contain `0` `<main> <img>` elements, breaking the photography-led *Local Stories* identity and leaving large blank cream/white vertical zones on `1440×900` (`desktop-1440-dlp.png`, `desktop-1440-mission.png`).
- **Evidence:** Live DOM `imgCount: 0` inside `<main>` on both routes (`RESPONSIVE_AUDIT.md` / `VISUAL_AUDIT.md` / `desktop-1440-dlp.png`).
- **Why It Matters:** Both B2B/mission pages feel sparse and text-heavy compared to `/`, `/about`, `/services`, `/partners`, and `/contact`.
- **Recommended Improvement:** Introduce unique Indian hospitality/entrepreneur photography inside split heroes or contextual bands on both pages (ensuring zero photo duplication across pages).
- **Expected Outcome:** Cohesive visual polish across all 7 routes.
- **Implementation Complexity:** Medium
- **Dependencies:** Unique photo assets (either bespoke shoot from client or newly commissioned/unique editorial stills).
- **Acceptance Criteria:** `/mission` and `/district-level-partner` each display unique editorial photography seamlessly aligned to *Local Stories*.

### P2-2 · Excessive Mobile Scroll Length (`13.7k–14.5k px`) & `1,953.8px` Mobile Footer
- **Owner:** `[Developer-Controlled]`
- **Affected Pages:** `/`, `/about`, `/services`, Global `Footer` (`320–430px` & `768px`)
- **Exact Problem:** `/` spans `14,501px` at `320px` and `13,769px` at `390px`; global footer alone measures `1,953.8px` vertically on mobile (`1,270.1px` on tablet) because every section and footer column stacks uncompacted.
- **Evidence:** Bounding-box height sweeps (`RESPONSIVE_AUDIT.md`), `mobile-390-home-footer.png`, `tablet-768-services-footer.png`.
- **Why It Matters:** Causes scroll fatigue on phones and dilutes urgency of end-of-page conversion pathways.
- **Recommended Improvement:** Tighten vertical padding rhythm on mobile sections (`py-10`–`py-12` instead of desktop-sized padding), place `Company` & `Services` footer columns in a 2-column grid on mobile (`grid-cols-2`), and tighten repetitive homepage summaries overlapping with `/about`.
- **Expected Outcome:** `25–35%` reduction in mobile total page height and compact mobile footer under `~1,000px`.
- **Implementation Complexity:** Medium
- **Dependencies:** Approval of layout refinement phase.
- **Acceptance Criteria:** Mobile `/` under `~10,000px` and mobile footer height reduced significantly with `>= 44px` tap targets intact.

### P2-3 · `/services` Hero CTA Wrapping at `1024×768` & First-Fold CTA Push on `320×568`
- **Owner:** `[Developer-Controlled]`
- **Affected Pages:** `/services` (`1024px`), `/` (`320×568`)
- **Exact Problem:** On `/services` at `1024×768` (`laptop-1024-services.png`), the 3rd CTA (`Restaurant POS →`) wraps onto its own row beneath the 2 primary buttons. On `/` at `320×568` (`mobile-320-home-top.png`), hero CTAs are pushed just below the `568px` fold.
- **Evidence:** Screenshots `laptop-1024-services.png` and `mobile-320-home-top.png`.
- **Why It Matters:** Clean single-viewport CTA access improves laptop balance and tiny-phone conversion.
- **Recommended Improvement:** On `/services`, keep primary pills (`Food Delivery`, `Self-Collect`) paired cleanly or give the tertiary anchor its own intentional sub-row (`block` at all widths or compact gap). On `/`, adjust `min-[320px]` hero image aspect (`aspect-[16/9]` or compact padding) so primary CTA (`Discover Our Story`) peaks above `568px`.
- **Expected Outcome:** Balanced CTA rows at `1024px` and visible primary action at `320px`.
- **Implementation Complexity:** Low
- **Dependencies:** None
- **Acceptance Criteria:** Clean CTA visual rhythm verified at `1024×768` and `320×568`.

### P2-4 · Mobile Menu Button Subpixel Target (`43.9955px` vs `44.0px`) & Header Active State for `/mission` and `/district-level-partner`
- **Owner:** `[Developer-Controlled]`
- **Affected Pages:** Global `Header` / `MobileNavigation`
- **Exact Problem:** Hamburger button measures `43.9955 × 43.9955px` at `390×844` (border box vs fractional scaling); `/mission` and `/district-level-partner` display `0` `aria-current="page"` links in desktop header nav.
- **Evidence:** `step_8.json` (`btnGe44: false`), `FUNCTIONALITY_REPORT.md`.
- **Why It Matters:** Ensures strict `>= 44.0px` tap compliance and clear orientation when visiting sub-pages.
- **Recommended Improvement:** Increase mobile trigger to `min-h-[46px] min-w-[46px]` (or `h-11 w-11` + `box-content`), and optionally highlight parent/dropdown or expose concise header breadcrumb cue for `/mission` & `/district-level-partner`.
- **Expected Outcome:** Exact `>= 44.0px` touch target compliance and zero orphaned header states.
- **Implementation Complexity:** Low
- **Dependencies:** None
- **Acceptance Criteria:** Measured button `width >= 44 && height >= 44`.

### P2-5 · Repetitive `border-t-gold` Card Grids & `/about` `"Order Now"` Competing Hierarchy
- **Owner:** `[Developer-Controlled]`
- **Affected Pages:** `/mission`, `/services`, `/contact`, `/about`, `/`
- **Exact Problem:** Multiple sections reuse nearly identical white/cream `rounded-[4px]` `border-t-gold` cards (`01`–`06`), and `/about` features a loud solid gold external `"Order Now"` button beside secondary internal links.
- **Evidence:** `VISUAL_AUDIT.md`, `desktop-1440-about.png`, `tablet-768-contact-mid.png`.
- **Why It Matters:** Alternating typographic lists, hairline tables, and editorial callouts instead of uniform boxed cards creates genuine art-directed hospitality sophistication.
- **Recommended Improvement:** Replace several boxed-card grids (e.g., `/contact` enquiry directory / `/about` takeaways / `/services` Delivery vs Collection cards) with distinct editorial splits, clean ruled lists, and restrained CTA hierarchy aligned to informational positioning.
- **Expected Outcome:** Higher visual originality score and sharper Local Stories brand maturity.
- **Implementation Complexity:** Medium
- **Dependencies:** Design approval.
- **Acceptance Criteria:** Noticeable composition variety across adjacent bands; no back-to-back repeated numbered-box grids.

### P2-6 · Repository Hygiene (Uncommitted Edits, Template Leftovers, `AGENTS.md`, `vitest.config.ts`)
- **Owner:** `[Developer-Controlled]`
- **Affected Files:** Repo root (`11` modified working-tree files, `AGENTS.md`, `README.md`, `vitest.config.ts`), `public/*.svg`, unused `ImageFeature.tsx` / `ServiceFeature.tsx` / `reefill-lockup-*.png`
- **Exact Problem:** `11` component edits remain uncommitted in working tree; `next dev` auto-generates untracked `AGENTS.md`; 5 unused Create Next App SVGs & 2 dead UI components remain in repo; `vitest.config.ts` emits ESM-in-CJS console warning; `README.md` still references `Geist`.
- **Evidence:** `git status`, `npm run test` stderr, `public/` listing (`TECHNICAL_AUDIT.md`).
- **Why It Matters:** Clean version control prevents accidental reverts and removes maintenance clutter.
- **Recommended Improvement:** Review & commit the valid `11` working-tree changes intentionally after verification; delete unused SVGs and dead components; configure `agentRules: false` / `.gitignore` `AGENTS.md`; resolve Vitest ESM warning (`vitest.config.mts`); update `README.md`.
- **Expected Outcome:** Clean Git status and warning-free test output.
- **Implementation Complexity:** Low
- **Dependencies:** Explicit approval to modify repo files after audit.
- **Acceptance Criteria:** Clean `git status`, `0` stderr warnings on `npm run test`.

---

## P3 — Optional

### P3-1 · Full Automated Performance (Lighthouse) & Assistive Tech (`axe-core`) Gate in CI
- **Owner:** `[Developer-Controlled]`
- **Affected Pages:** All 7 routes
- **Exact Problem:** Live numeric Core Web Vitals (`LCP`, `CLS`, `INP`) and automated WCAG rule sweeps (`axe-core`) are not currently part of repository CI scripts.
- **Evidence:** Missing telemetry noted in `TECHNICAL_AUDIT.md`.
- **Why It Matters:** Prevents regression of load performance or accessibility attributes during future updates.
- **Recommended Improvement:** Add `@axe-core/playwright` / Playwright responsive tests + Lighthouse budget checks in CI against production `next build` + `next start`.
- **Expected Outcome:** Measurable verification of Core Web Vitals and WCAG 2.2 AA compliance.
- **Implementation Complexity:** Medium
- **Dependencies:** Post-cleanup Playwright / Lighthouse integration.
- **Acceptance Criteria:** Automated CI verifies `>= 90` Lighthouse Performance/Accessibility and `0` critical/serious axe violations across all 7 routes.
