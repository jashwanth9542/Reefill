# Reefill — Keyboard & Screen-Reader Accessibility Checklist

## 1. Automated Verification Summary (`axe-core` + CDP DOM)
- `axe-core` WCAG 2.2 Level AA (`wcag2a`, `wcag2aa`, `wcag21a`, `wcag21aa`, `wcag22aa`) run across all 11 live routes on `http://localhost:3000`.
- Structural DOM verification checks heading hierarchy (`1` `<h1>` per route, zero skipped levels), `alt` attributes, `<label>` associations, landmark roles (`banner`, `navigation`, `main`, `contentinfo`), `aria-hidden="true"` on decorative emblems, and live focusable `44×44 CSS px` interactive target geometry.

## 2. Keyboard-Only Verification Checks (Browser Verified)
Run in Chromium desktop (`1440×900`) and mobile (`390×844`) with `Tab`, `Shift+Tab`, `Enter`, `Space`, and `Escape`:

- [x] **Skip-to-main-content link**: First `Tab` from top of `/` exposes `"Skip to main content"` (`#main-content`) and moves focus directly past header navigation.
- [x] **Desktop primary navigation**: `Tab` advances cleanly across `Home`, `About`, `Services`, `Explore`, `Partners`, `Contact`, and `Explore Food` / `Cart` action button with high-contrast `:focus-visible` ring.
- [x] **Mobile drawer open / focus management / Escape**: Activating `"Open navigation menu"` sets `aria-expanded="true"`, moves focus into the first link (`Home`), and pressing `Escape` closes the menu and restores focus to the menu toggle button.
- [x] **Restaurant onboarding validation**: Submitting empty form on `/restaurant-partner` sets `aria-invalid="true"` on required fields and exposes `<p role="alert">` error text linked via `aria-describedby`.
- [x] **Explore filter & menu controls**: Cuisine filter buttons update `aria-pressed="true"`; quantity controls (`+` / `−`) update cart badge and inline mobile bar immediately without motion.

## 3. Manual NVDA (Windows) & VoiceOver (macOS / iOS) Verification Checklist — **PENDING HUMAN EXECUTION**
> [!NOTE]
> Manual screen-reader narration testing requires an interactive desktop/iOS screen-reader session and is explicitly marked as pending (not claimed as passed).

### Windows (NVDA + Chrome / Edge)
- [ ] Verify skip link announcement and `<main id="main-content">` landmark jump (`D` / `Tab`).
- [ ] Navigate header landmarks; confirm decorative brand emblem `img[alt=""][aria-hidden="true"]` is skipped while `"Reefill"` wordmark is announced once per landmark.
- [ ] Open mobile navigation at `390×844`, confirm expanded state announcement (`"Open navigation menu, collapsed/expanded"`), arrow/Tab through links, and confirm `Escape` announcement returning focus to trigger.
- [ ] On `/services#faq`, expand/collapse FAQ `<details>`/`<summary>` items with `Enter`/`Space` and confirm state announcement.
- [ ] On `/explore`, type query in `"Search demo restaurants or dishes"`, toggle `"All"` / `"Biryani & Coastal"` filter button, and verify `aria-pressed` feedback.
- [ ] On `/explore/restaurants/waltair-spice-kitchen`, add a dish to cart and confirm live count/total readability and `"Review Cart"` / `"Cart"` link announcement.
- [ ] On `/restaurant-partner`, trigger empty submit and verify NVDA immediately reads the `role="alert"` validation messages and field `invalid entry` states.

### macOS / iOS (VoiceOver + Safari)
- [ ] Swipe through all headings (`Rotor -> Headings`) on `/`, `/about`, `/mission`, `/services`, `/partners`, `/contact`, and `/explore` to verify natural reading order.
- [ ] Verify iOS Safari touch-target activation on `Footer` links (`Explore`, `Services`, `Partnerships`, `tel:` phone links) and inline mobile cart bar without double-tap hover traps.
- [ ] Confirm dark-brown Footer & dark-brown Mission/Rewards contrast legibility with VoiceOver caption panel / Increase Contrast enabled.
