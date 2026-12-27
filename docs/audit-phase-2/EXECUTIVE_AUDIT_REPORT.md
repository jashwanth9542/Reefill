# Reefill Website — Phase 2: Executive Audit Report

**Audit Date:** 2026-12-23  
**Audited Target:** Reefill Multi-Page Website (`http://localhost:3000`, Next.js 16.5.3 on branch `feature/reefill-local-stories-redesign`, `HEAD` `45d9738` + `11` pre-existing uncommitted component edits)  
**Audit Mode:** Strictly Read-Only (zero existing source files modified; zero dependencies changed; zero commits/pushes made).  
**Companion Deliverables:**
- [Visual Audit (Phase A)](./VISUAL_AUDIT.md)
- [Responsive Audit (Phase B)](./RESPONSIVE_AUDIT.md)
- [Functionality Report (Phase C)](./FUNCTIONALITY_REPORT.md)
- [Technical, Accessibility & SEO Audit (Phases D–F)](./TECHNICAL_AUDIT.md)
- [Business Credibility & Client Dependencies (Phase G)](./CLIENT_DEPENDENCIES.md)
- [Prioritised Improvement Roadmap (Phase I)](./PRIORITISED_ROADMAP.md)
- [Audit Screenshots Folder](./screenshots/)

---

## 1. Executive Assessment

The Reefill website already establishes a **credible, clean, warm-toned editorial foundation** that outperforms typical food-delivery templates on brand restraint and engineering stability:
- **What Works Well:** All `7` public routes (`/`, `/about`, `/mission`, `/services`, `/partners`, `/district-level-partner`, `/contact`) plus `/not-found` pass `eslint`, TypeScript, Prettier, `10/10` Vitest unit tests, and **70/70 responsive viewport checks (`320px` to `1920px`) with zero horizontal overflow and zero broken content photos**. Above-the-fold split heroes showcase cohesive Indian food and hospitality photography with zero distracting animations. All tested navigation, anchor scrolls, FAQ `<details>` accordions, and `?type=` contact pre-selections work reliably.
- **What Holds It Back:** Below the fold, visual originality drops into repetitive `border-t-gold` card grids; two full routes (`/mission`, `/district-level-partner`) have **zero photography**; raw editorial JPEGs average `750 KB` (`~11.9 MB` total, requesting `w=3840` and triggering Next.js `Image` sizing/LCP warnings plus brief placeholder flashes before network idle); mustard gold `#B08A3F` small labels fail WCAG AA text contrast (`2.87:1`–`4.04:1`); Home mounts **duplicate hidden `<h1>`/`<img>` nodes**; and commercial conversion / production SEO are currently blocked by missing client assets (Play/App Store URLs, app screenshots, email/enquiry form) and active staging `noindex` / `Disallow: /` configuration.

---

## 2. Production-Readiness Verdict

**VERDICT: NOT READY FOR PRODUCTION LAUNCH (Staging-Clean, Blocked by Critical SEO, Client Content & Image/A11y Remediations).**

While technically stable in staging (`lint`, `typecheck`, `test`, `format:check`, and network-enabled `build` all pass cleanly), deploying as-is would:
1. Block all search engine indexing (`/robots.txt` `Disallow: /`, empty `/sitemap.xml`, `noindex, nofollow`, missing canonicals).
2. Leave visitors with no Play/App Store download links, no app UI visuals, no email `mailto:` contact, and an unverified external `"Order Now"` target (`https://www.reefill.in`).
3. Ship `~11.9 MB` of unoptimized editorial images, WCAG AA small-text contrast failures on `#B08A3F`, dual-`<h1>` markup on `/`, and `11` uncommitted local modifications.

---

## 3. Phase H — Weighted Professional Scorecard

> **Transparency & Unverified Metric Policy:** Weights follow the brief's exact `100%` allocation. Because programmatic `page.evaluate()` Web Vitals (`LCP`, `INP`, `CLS`), Lighthouse scores, and automated `axe-core` / screen-reader runs could not be executed in the sandboxed browser tool, **Performance & Accessibility (10%) is marked `UNVERIFIED`** rather than fabricating a number. The weighted average below is calculated strictly across the **90% verified criteria**.

| Category | Weight | Score (/10) | Weighted Pts | Evidence Summary |
|---|---:|---:|---:|---|
| Brand identity | 10% | 8.5 | 0.85 | Warm `#55220F`/`#FDF1DE`/`#B08A3F` palette, *Local Stories* Indian photography, honest zero-fabrication posture; minor loss from photo-less `/mission` & `/district-level-partner`. |
| Visual design & originality | 15% | 7.0 | 1.05 | Strong editorial split heroes (`Home`, `Services`, `Partners`, `Contact`); weakened by repetitive `01`–`06` `border-t-gold` card boxes below fold & text-only `/mission`/`/district-level-partner`. |
| Typography | 5% | 8.0 | 0.40 | Refined `Playfair Display` + `Plus Jakarta Sans` pairing, selective italic accents, comfortable line measure; minor deductions for `text-gold` contrast on small labels & dual `/` `<h1>`. |
| Desktop experience | 10% | 7.5 | 0.75 | Clean `1280`–`1920px` framing (`0` overflow); deducted for `/services` 3rd CTA wrap at `1024px`, empty right-side hero space on `/district-level-partner`, and photo-less `/mission`. |
| Mobile experience | 10% | 7.0 | 0.70 | Zero horizontal overflow from `320px` to `430px` and readable single columns; deducted for `13.7k–14.5k px` scroll height on `/`, `1,953.8px` footer height, `320×568` CTA push below fold, and slow-decoding placeholder flashes. |
| Navigation & functionality | 10% | 8.5 | 0.85 | All desktop/mobile links, `Escape` focus return, `#` anchors, FAQ `<details>`, `?type=` pre-selection, back/forward, and 404 recovery pass; minor loss for `0` header active indicator on `/mission` & `/district-level-partner` and mobile trigger `43.9955px`. |
| Content & business credibility | 10% | 6.5 | 0.65 | Honest Visakhapatnam/M/s. Dhanush Techno Systems grounding and zero invented claims; reduced by missing app store links, app UI screenshots, email contact, legal pages, and unconfirmed origin details. |
| Customer conversion | 10% | 6.0 | 0.60 | Strong `tel:` tap buttons (`>= 44px`) and `/contact?type=` pre-selection; weakened by absence of verified app store buttons, enquiry submission form, `mailto:`, and competing `"Order Now"` external CTA on `/about`. |
| Performance & accessibility | 10% | **UNVERIFIED** | — | **Partial checks pass / major static defects found, telemetry missing:** Contrast fails on `#B08A3F` small labels (`2.87:1`–`4.04:1`), dual `<h1>` on `/`, Next Image `sizes`/`LCP` warnings + `~11.9 MB` JPEGs, `43.9955px` subpixel button. Marked `UNVERIFIED` overall because numeric `LCP`/`CLS`/`INP` and `axe-core`/screen-reader sweeps were not executed. |
| Code quality, security & maintainability | 10% | 8.0 | 0.80 | `lint`, `typecheck`, `format:check`, `10/10` Vitest, and online `build` pass cleanly; safe static links (`noopener noreferrer`). Deducted for offline `next/font/google` build failure, `11` uncommitted edits, auto-generated `AGENTS.md`, starter leftovers, and Vitest CJS warning (`npm audit` unverified). |

- **Verified Score Total (90% Verified Weight):** **`6.65 / 9.00` weighted points = `73.9 / 100` (`7.39 / 10`)**
- **Provisional Verdict Band:** *Clean Staging Engineering Foundation, Requires Pre-Launch Client Assets + Targeted Design/A11y/Image Remediations.*

---

## 4. Top Ten Issues to Fix (Prioritised)

1. **[P0 / Client + Dev]** Unblock production SEO only at launch (`robots.txt` `Disallow: /`, empty `/sitemap.xml`, `noindex, nofollow`, missing `canonical`).
2. **[P0 / Client]** Supply verified Google Play / Apple App Store links, real Reefill mobile & POS screenshots, official email (`mailto:`), legal links, and confirm phone numbers & origin copy.
3. **[P0 / Dev]** Eliminate `fonts.googleapis.com` network requirement in `npm run build` via self-hosted `next/font/local` font files.
4. **[P1 / Dev]** Fix WCAG 2.2 AA contrast failures on `text-gold` (`#B08A3F`) small labels across cream (`2.87:1`), white (`3.20:1`), and deep-brown (`4.04:1`) surfaces.
5. **[P1 / Dev]** Compress/resize all `16` editorial images (`~11.9 MB` -> WebP/optimized JPEGs), fix `HomeHero` `sizes="100vw"` and `partners-delivery-v8.jpg` LCP warnings, and remove initial sand placeholder flashes.
6. **[P1 / Dev]** Eliminate duplicate hidden `<h1>` and duplicate hidden `<img>` DOM nodes in `HomeHero.tsx` (`2` `<h1>` elements -> `1` responsive `<h1>`).
7. **[P1 / Dev]** Add `aria-hidden="true"` to decorative brand emblem `<Image>` components in `ReefillLogo.tsx`.
8. **[P2 / Dev+Client]** Introduce unique editorial photography on `/mission` and `/district-level-partner` (currently `0` `<main>` photos) and close `desktop-1440-dlp.png` hero gap.
9. **[P2 / Dev]** Reduce mobile scroll length (`13.7k–14.5k px` on `/`, `1,953.8px` mobile footer height), refine `320×568` hero CTA above-the-fold fit, and fix `/services` `1024px` 3rd CTA orphan wrap.
10. **[P2 / Dev]** Break up repetitive `border-t-gold` card boxes, bump mobile trigger box cleanly to `>= 44.0px` (`43.9955px` currently), review/commit the `11` dirty working-tree files, remove template leftovers (`public/*.svg`, unused UI components), and ignore Next.js `AGENTS.md`.
