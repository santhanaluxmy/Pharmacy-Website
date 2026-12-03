# Redesign quality assurance

Verification date: 2 December 2026. Tested locally in Chrome using Playwright and axe. **Final results: all 33 browser scenarios passed in approximately 1.2 minutes. ESLint and the production build passed.** All 15 page/viewport axe scans returned zero violations for the selected rule sets; no broken images, browser errors or horizontal overflow were detected.

## Automated verification

- ESLint checks the React source, scripts, configuration and tests.
- Vite builds the production bundle successfully with local Plus Jakarta Sans and Inter fonts and local WebP photographs.
- The 33 browser scenarios cover Home, About, Products, Contact and the custom 404 at desktop, tablet and mobile sizes.
- All five routes are additionally checked at **1440, 1280, 1024, 768, 390 and 320px**. Assertions check horizontal overflow, logo presence, header height of at most 72px, absence of the removed top information bar, and desktop navigation centred within two pixels of the viewport centre.
- The hero's introductory line is checked to fit on one line at all six sizes, preserving the intentional two-line heading. Tablet column balance was refined after the first visual pass revealed an awkward wrap.
- Each main page is scanned with axe against WCAG 2 A/AA and 2.1 AA rules at the three primary widths. Automated scans supplement visual and keyboard review and do not prove complete WCAG conformance.
- All displayed images decode correctly, one H1 appears per page, page titles update, route refreshes work, and browser page/console errors are checked.
- Product search by name and category, category deep links, case-insensitive queries, empty results, reset and product enquiry context are verified.
- Keyboard skip links, focus after navigation, active states, mobile menu opening/closing, Escape behaviour and reduced motion are checked.
- Empty and invalid contact configuration produces no misleading phone, WhatsApp, email, map or directions actions. Valid link formats are checked with isolated fictional test fixtures that never enter business data.
- Production hides sample products and development notices. Only confirmed business fields appear in structured data.

## Visual review and artifacts

Desktop and mobile screenshots of Home, About, Products, Contact and 404 were inspected. Additional homepage screenshots cover all six widths. The review covered typography, photography, focal points, alignment, category/filter controls, page spacing, header/footer composition and contact information.

The hero, homepage introduction and About page use three distinct licensed stock pharmacy photographs. The production personal-care showcase uses a separate photo from the category tile. Each pharmacy lifestyle image is explicitly identified as illustrative, not actual Sunthary staff or premises.

Screenshots are saved under `docs/screenshots/`, including `production-home-desktop.png`, `production-home-mobile.png` and `redesign-home-{width}.png`. The HTML browser report is generated in `playwright-report/`.

## Remaining limits

Phone, WhatsApp, email, full street address, opening hours, exact Maps location, social accounts and actual products remain unconfirmed. These were not invented. Real calls, messages and a real store map cannot be exercised until the owner configures those details. The original supplied logo is preserved; its symbol-only favicon still requires verified crop coordinates.

All lifestyle photography is stock. Actual store and product photographs remain an improvement when supplied. External reference-preview access limits and image licenses are recorded in `DESIGN-RESEARCH.md` and `IMAGE-LICENSES.md`.

Testing uses local Chrome emulation, not physical devices, Safari, Firefox or a full assistive-technology audit. Vercel configuration is retained, but the site was not deployed and hosted routing was not tested. Client-side metadata remains subject to the normal SEO limits of a client-rendered SPA.
