# Reefill Website — Phase B: Responsive Browser Testing Audit

**Live Target Verified:** `http://localhost:3000`  
**Viewports Tested (10 total):** Mobile (`320×568`, `375×812`, `390×844`, `430×932`), Tablet (`768×1024`, `820×1180`), Laptop/Desktop (`1024×768`, `1280×800`, `1440×900`, `1920×1080`).  
**Total Viewport × Route Matrix:** `10 viewports × 7 routes = 70 live checks` (+ 404 route check at `1440×900`).  
**Horizontal Scrollbar Note:** Windows desktop scrollbar consumes `15px` (`14.4px` at `768px`), so rendered `body` width equals `viewportWidth - 15px` (e.g., `305px` at `320px`, `375px` at `390px`, `1425px` at `1440px`). Element bounding-box checks verified zero nodes with `x < -1` or `x + width > viewportWidth + 1`.

---

## 1. Full 70-Cell Responsive Measurement Matrix

Every single one of the **70 route × viewport combinations** returned **HTTP `200`**, **`0` failed network requests (`>= 400`)**, and **`0` horizontally overflowing elements**.

### A. Mobile & Tablet Viewports (`320` – `820px`)

| Route | `320×568` (W×H / OF) | `375×812` (W×H / OF) | `390×844` (W×H / OF) | `430×932` (W×H / OF) | `768×1024` (W×H / OF) | `820×1180` (W×H / OF) |
|---|---|---|---|---|---|---|
| `/` | `305 × 14501.2` / `0` | `360 × 13898.2` / `0` | `375 × 13769.3` / `0` | `415 × 13392.7` / `0` | `753.6 × 10979.6` / `0` | `805 × 11099.7` / `0` |
| `/about` | `305 × 13031.0` / `0` | `360 × 12497.8` / `0` | `375 × 12384.0` / `0` | `415 × 11895.7` / `0` | `753.6 × 9117.8` / `0` | `805 × 8912.1` / `0` |
| `/mission` | `305 × 5914.0` / `0` | `360 × 5591.9` / `0` | `375 × 5566.3` / `0` | `415 × 5156.4` / `0` | `753.6 × 3868.2` / `0` | `805 × 3754.0` / `0` |
| `/services` | `305 × 11039.1` / `0` | `360 × 10743.4` / `0` | `375 × 10532.5` / `0` | `415 × 10042.2` / `0` | `753.6 × 8259.2` / `0` | `805 × 8228.6` / `0` |
| `/partners` | `305 × 9134.1` / `0` | `360 × 8809.7` / `0` | `375 × 8552.1` / `0` | `415 × 8268.7` / `0` | `753.6 × 7084.5` / `0` | `805 × 7115.6` / `0` |
| `/district-level-partner` | `305 × 7307.2` / `0` | `360 × 6932.2` / `0` | `375 × 6911.6` / `0` | `415 × 6421.7` / `0` | `753.6 × 4858.7` / `0` | `805 × 4777.9` / `0` |
| `/contact` | `305 × 6659.1` / `0` | `360 × 6554.8` / `0` | `375 × 6429.7` / `0` | `415 × 6230.8` / `0` | `753.6 × 4419.3` / `0` | `805 × 4404.1` / `0` |

### B. Laptop & Desktop Viewports (`1024` – `1920px`)

| Route | `1024×768` (W×H / OF) | `1280×800` (W×H / OF) | `1440×900` (W×H / OF) | `1920×1080` (W×H / OF) |
|---|---|---|---|---|
| `/` | `1009.3 × 8167.0` / `0` | `1265 × 8055.7` / `0` | `1425 × 8055.7` / `0` | `1905 × 8055.7` / `0` |
| `/about` | `1009.3 × 7909.8` / `0` | `1265 × 7643.1` / `0` | `1425 × 7643.1` / `0` | `1905 × 7643.1` / `0` |
| `/mission` | `1009.3 × 3197.5` / `0` | `1265 × 2980.0` / `0` | `1425 × 2980.0` / `0` | `1905 × 2980.0` / `0` |
| `/services` | `1009.3 × 5695.9` / `0` | `1265 × 5395.1` / `0` | `1425 × 5395.1` / `0` | `1905 × 5395.1` / `0` |
| `/partners` | `1009.3 × 5612.4` / `0` | `1265 × 5068.2` / `0` | `1425 × 5068.2` / `0` | `1905 × 5068.2` / `0` |
| `/district-level-partner` | `1009.3 × 3953.4` / `0` | `1265 × 3811.4` / `0` | `1425 × 3811.4` / `0` | `1905 × 3811.4` / `0` |
| `/contact` | `1009.3 × 3363.2` / `0` | `1265 × 3219.9` / `0` | `1425 × 3219.9` / `0` | `1905 × 3219.9` / `0` |

*(404 check `/nonexistent-audit-page` at `1440×900`: HTTP `404`, `1425 × 1454.91px`, `0` overflow.)*

---

## 2. Detailed Responsive Findings by Breakpoint Band

### Mobile (`320px`, `375px`, `390px`, `430px`)
- **Strict Overflow Control (`PASS`):** Zero overflowing elements (`overflowCount: 0`) across all 28 mobile viewport checks. Address text (`54-12-55/11, Opp. Tea Tree Lane...`) wraps gracefully at `320px` (`mobile-320-home-footer.png`).
- **Issue M1 — First-Fold CTA Cutoff on `320×568` (`mobile-320-home-top.png`):** On small 320px screens, the `16:10` edge-to-edge hero image + gold rule + 4-line headline + paragraph push `Discover Our Story` and `Explore Services` below the `568px` viewport bottom. At `390×844` (`mobile-390-home-top.png`), both CTAs fit cleanly above the fold.
- **Issue M2 — Mobile Page Scroll Fatigue:** Document height reaches **`14,501px` (`320px`)** and **`13,769px` (`390px`)** on `/` (`~16.3` screen heights at `844px`), and **`12,384px`** on `/about` (`390px`), largely due to stacking every narrative block, image, and card vertically without collapsible summaries or tighter vertical section padding.
- **Issue M3 — Massive Mobile Footer (`1,953.8px` tall at `390px`):** Observed via `footerBox` across all 7 routes (`11815.5px`–`13769.3px` on `/`; screenshots `mobile-320-home-footer.png`, `mobile-390-home-footer.png`). Stacking Brand + 2 CTAs + Company list + Services list + Address + 3 Phone numbers vertically occupies more than 2.3 screens.
- **Issue M4 — Image Placeholder Decode Flash on Initial Paint:** In non-`networkidle` captures (`mobile-390-services-top.png`, initial `/about` step 4, `/partners` step 6), image frames appeared as solid sand rectangles before lazy images finished decoding, even when container heights (`204–245px`) were reserved properly (`0` layout shift, visible flash). Waiting for `networkidle` (`mobile-390-about-top.png`, `mobile-390-partners-top.png`) rendered every image cleanly.
- **Issue M5 — Hamburger Trigger Dimension (`43.9955 × 43.9955px`):** Measured at `x: 307.01, y: 12.00` on `390×844`; `0.0045px` short of `44.0px` under browser fractional pixel rounding. All 5 mobile menu links measure `335 × 47.99px` (`>= 44px`).

### Tablet (`768px`, `820px`)
- **Breakpoint Observation (`tablet-768-home-top.png`, `tablet-768-services-top.png`, `tablet-768-contact-top.png`):** Because Tailwind's `md:` breakpoint activates at `768px` and `lg:` at `1024px`:
  - Top bar switches to the **Desktop 5-link horizontal nav** cleanly without wrapping (`tablet-768-home-top.png`).
  - `HomeHero` (`lg:hidden`) still stacks image on top of copy at `768px` and `820px`, while `ServicesIntro` (`Services` hero) and `ContactIntro` (`Contact` hero) also stack text over wide photo cleanly.
  - Below-the-fold grids on `/services` Rewards (`tablet-768-services-mid.png`: 3 columns side by side!) and `/contact` Enquiry cards (`tablet-768-contact-mid.png`: 2-column grid) adapt cleanly with zero overlap or horizontal scroll.
- **Issue T1 — Tablet `lg:hidden` Hero Stacking (`768px` / `820px`):** At `820×1180`, `/services` (`8,228px`) and `/` (`11,100px`) remain quite tall because split hero grids wait until `lg` (`1024px`), and the tablet footer still spans `1,270.1px` vertically (`tablet-768-services-footer.png`).
- **Issue T2 — Orphan Card Widths in 2-Column Tablet Grids:** Multi-item grids with 3 items across `min-[600px]:grid-cols-2 md:grid-cols-3` (`AboutNextSteps.tsx`, `MissionView.tsx`) span the 3rd card `col-span-2` at `600–767px` and wrap cleanly to 3 columns at `768px+` (`tablet-768-services-mid.png`), though text columns at `768px` get slightly narrower (`~210px` inner width inside 3-up cards).

### Laptop & Desktop (`1024px`, `1280px`, `1440px`, `1920px`)
- **Breakpoint Activation (`laptop-1024-services.png` vs `desktop-1440-home.png`):** Notice that `bodyH` stays identical across `1280px`, `1440px`, and `1920px` (`8055.69px` on `/`, `5395.11px` on `/services`) because `Container` caps max-width cleanly and avoids stretching line lengths at `1920×1080` (`desktop-1920-home.png`).
- **Issue D1 — `/services` Hero CTA Wrap at `1024×768` (`laptop-1024-services.png`):** The 3 hero action controls (`Food Delivery`, `Self-Collect`, and `Restaurant POS →`) cannot fit horizontally inside the left split column at `1024px`, leaving the underlined link `Restaurant POS →` orphaned on a second line. At `1280px` and `1440px` (`desktop-1440-services.png`), all three sit cleanly on one row.
- **Issue D2 — Empty Right-Half Space in Text-Only Heroes (`desktop-1440-dlp.png`, `desktop-1440-mission.png`):** At `1440×900` and `1920×1080`, single-column text heroes on `/mission` and `/district-level-partner` leave nearly half the hero container horizontally unused, followed by an abrupt band transition.
- **Issue D3 — `1920×1080` Outer Gutter Scale (`desktop-1920-home.png`):** Content container stays centred (~`1200px`), leaving generous ~`360px` horizontal margins on each side—clean for reading width (`55–75ch`), though wider editorial photo bleeds could utilise `1440–1920px` viewports more dynamically if desired.

---

## 3. Verified Curated Screenshots

All representative captures have been saved inside `docs/audit-phase-2/screenshots/`:
- Desktop & Laptop: `desktop-1440-home.png`, `desktop-1920-home.png`, `desktop-1440-about.png`, `desktop-1440-mission.png`, `laptop-1024-services.png`, `desktop-1440-services.png`, `desktop-1440-partners.png`, `desktop-1440-dlp.png`, `desktop-1440-contact.png`, `desktop-1440-404.png`.
- Tablet (`768×1024`): `tablet-768-home-top.png`, `tablet-768-services-top.png`, `tablet-768-services-mid.png`, `tablet-768-services-footer.png`, `tablet-768-contact-top.png`, `tablet-768-contact-mid.png`.
- Mobile (`320×568` & `390×844`): `mobile-320-home-top.png`, `mobile-320-home-footer.png`, `mobile-390-home-top.png`, `mobile-390-home-footer.png`, `mobile-390-about-top.png`, `mobile-390-mission-top.png`, `mobile-390-services-top.png`, `mobile-390-partners-top.png`, `mobile-390-dlp-top.png`, `mobile-390-contact-top.png`.
