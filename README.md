# Sunthary Medical Store

A responsive, frontend-only website for **Sunthary Medical Store, Valvettithurai, Jaffna, Sri Lanka**. It introduces the pharmacy, provides category browsing and product search, and displays contact and visiting information when confirmed.

Built with React, Vite, JavaScript/JSX, Tailwind CSS v4, React Router, Lucide icons, and locally hosted Plus Jakarta Sans and Inter fonts. The visual system uses the supplied violet, lavender, turquoise and white palette. There is no backend, database, checkout, authentication or message-submission simulation.

## Start locally

Requires Node.js 20.19+ or 22.12+ and npm. Use the included lockfile for repeatable installation.

```bash
npm ci
npm run dev
```

Open the Local URL printed by Vite, normally **http://localhost:5173**.

```bash
npm run lint
npm run build
npm run preview
```

`npm run build` creates `dist/`. `npm run preview` serves that production build, normally at **http://localhost:4173**. Demo products appear only in the development server. A production preview deliberately shows the catalogue-pending message until real products are approved.

## Pages and behaviour

- `/`: homepage with hero, information strip, categories, product section, introduction, enquiry banner and location section.
- `/about`: pharmacy introduction and local approach.
- `/products`: search by product name/category, combined category filters, URL-based filter state, empty results and reset actions.
- `/contact`: confirmed store details, conditional phone/WhatsApp/email actions, product enquiry context and conditional Google Maps embed/directions.
- Every unknown path: custom 404 page with recovery links.

Shared components provide a single 72px header with genuinely centred desktop navigation, mobile navigation with Escape support, active navigation, keyboard skip link, route focus handling, semantic headings, per-page titles/descriptions, reduced motion support and a compact footer. Local business structured data contains confirmed information only. Images are local WebP assets with source details in [IMAGE-LICENSES.md](docs/IMAGE-LICENSES.md).

## Project structure

```text
src/
  assets/
    images/                 # Stock originals and optimised WebP photographs
    logo/                   # Place the official sunthary.png here
  components/
    common/                 # Branding, page intro, SEO, contact/map components
    home/                   # Categories, featured products, visit section
    layout/                 # Header and footer
    products/               # Product card and catalogue notice
  config/business.js        # Single source of business details
  data/categories.js        # Suggested categories
  data/products.js          # Product records and filtering
  pages/                    # Home, About, Products, Contact, NotFound
  styles/index.css          # Tailwind theme tokens and responsive styles
  App.jsx
  main.jsx
public/                     # Official favicon is generated here when possible
scripts/                    # Image optimisation and non-destructive logo preparation
tests/website.spec.js        # Browser and accessibility checks
docs/                       # References, image licensing, QA, screenshots
vercel.json                 # SPA route rewrites
```

## Confirmed and missing business details

Only the name and **Valvettithurai, Jaffna, Sri Lanka** are confirmed. No street address, phone, WhatsApp, email, hours, exact map location, social accounts, product inventory, staff information or certifications have been invented.

**The supplied `sunthary.png` is now included.** The original is preserved in `src/assets/logo/`; transparent, tightly cropped derivatives are used in the navbar and footer. Real store photography is still missing; stock photography is explicitly identified as illustrative and never identified as the store or its employees.

To update details, edit **`src/config/business.js`**. Keep unconfirmed fields empty.

- Use an international-format phone and WhatsApp number, including country code. Phone/WhatsApp/email links appear only after basic format validation.
- `openingHours` is an array of `{ days, hours }` objects; use the owner's exact confirmed schedule.
- `address` is the exact confirmed street address, separate from the known locality.
- `mapsUrl` is the confirmed Google Maps place/directions URL. `mapsEmbedUrl` is the iframe source from Google Maps → Share → Embed a map. Use HTTPS Google Maps URLs. No town-centre pin is substituted for a store location.
- `socialLinks` contains `{ label, url }` objects for confirmed HTTPS social accounts.

If these values are missing, contact/directions actions are hidden and honest informational copy is shown. There is no contact form or message delivery service.

## Add the original logo and favicon

1. Place the supplied, unmodified **`sunthary.png`** in `src/assets/logo/` (or the project root).
2. Run `npm run dev` or `npm run build`. The preparation script preserves the source and writes `src/assets/logo/sunthary-display.png`, a transparent, whitespace-trimmed, optimised derivative. White background pixels are removed from a copy of the source; the original RGB artwork is retained. The header and footer use that image on white, with `object-fit: contain` to prevent distortion. No colours, symbol or typography are changed.
3. Inspect the official image and record the medical symbol's exact pixel bounds in `src/assets/logo/symbol-crop.json`, as an object with integer `left`, `top`, `width` and `height` values. Do not use guessed coordinates.
4. Run `npm run build` again. A 64px symbol favicon is generated from that crop, preserving proportions, and included by the app. No favicon is generated without the official asset and verified crop.

Originals are never overwritten. If you replace the source, remove the previous generated display/favicon derivatives and re-check the symbol crop.

## Replace photography

Replace the relevant image in `src/assets/images/`, keep descriptive filenames, and update imports in `src/data/categories.js` or the relevant page. Update alt text, captions and the licensing record. When using verified business photographs, remove the corresponding stock disclaimer only for those images.

For JPEG inputs, run:

```bash
npm run images:optimize
```

This writes WebP derivatives beside the originals, limited to 1400px for pharmacy imagery and 720px for catalogue imagery. Originals remain unchanged. The app imports the optimised assets; unused originals are not bundled. For confirmed products, use consistent photography that accurately depicts the product, rather than illustrative category images.

## Update categories and products

The six categories are **provisional** and labelled as suggested. Confirm the range with the owner before changing that wording.

Product records live in `src/data/products.js`. Development samples are explicitly labelled and hidden from production with Vite's build-time `import.meta.env.DEV` flag. There is no query-string override that enables samples in production.

For a real product, add an object with a unique `id`, exact `name`, existing `categoryId`, imported `image`, appropriate `alt`, `featured`, **`demo: false`** and **`confirmed: true`**. Other records remain hidden in production. Do not add prices, stock levels, claims or medicine instructions without an explicitly approved scope. Enquiry links carry only the product name to the Contact page; configured WhatsApp links prefill a general availability question.

## Browser verification

```bash
npm run build
npm test
```

Playwright starts dev and production-preview servers, checks five routes at 1440px, 768px and 390px, with additional layout checks at 1280px, 1024px and 320px. It covers search/filter/reset, category links, menu/Escape, skip links, enquiry context, missing and valid configuration, production sample hiding, structured data, image loading, overflow, page refreshes and browser errors. Axe checks WCAG 2 A/AA and 2.1 AA rules on each page. This automated scan supplements manual visual review and does not prove complete accessibility.

The configuration uses `/usr/bin/google-chrome` when available. Otherwise install Playwright Chromium with `npx playwright install chromium`. Screenshots are saved in `docs/screenshots/`; the HTML report is in `playwright-report/`. See [QA.md](docs/QA.md) for the completed run and remaining limits.

## GitHub Pages deployment

Source repository: https://github.com/santhanaluxmy/Pharmacy-Website

Expected live URL: https://santhanaluxmy.github.io/Pharmacy-Website/

```bash
npm run build:pages
npm run preview:pages
```

Open `http://localhost:4173/Pharmacy-Website/`. The dedicated `github-pages` mode sets Vite's case-sensitive base to `/Pharmacy-Website/`; React Router uses that base automatically. The build creates static entry directories for `/about`, `/products` and `/contact`, so direct links and refreshes work without a server rewrite. GitHub may redirect these directory URLs to their trailing-slash form. Imported images, fonts, CSS and JavaScript receive the same base path. `404.html` retains the existing custom NotFound page for unknown routes (with HTTP 404).

To publish with authenticated Git access:

```bash
git push origin main
npm run deploy
```

`predeploy` builds the Pages version first. `deploy` publishes only `dist/` to `gh-pages` with `.nojekyll`; source code stays on `main`. In the repository's **Settings → Pages → Build and deployment**, choose **Deploy from a branch**, select **gh-pages** and **/(root)**, then **Save**. Leave the custom domain empty for the `.github.io` URL. Check the Pages deployment in the Actions tab, then verify the actual URL, all navigation links, direct page access, refreshes and images before using it on a resume.

Default `npm run build` and `npm run dev` still use `/`, preserving Vercel and local development. Each build replaces the ignored `dist/` output; use `build:pages` or `deploy` before publishing to Pages.

The image-preparation dependency is pinned to patched `sharp@0.35.6`. npm's `allowScripts` approval covers only the reviewed `esbuild@0.28.2` postinstall script. After dependency upgrades, review new script warnings individually; do not approve every package or run `npm audit fix --force` indiscriminately.

## Vercel deployment

The project is prepared for Vercel but **has not been deployed**, as requested.

1. Add the source to your own Git repository and import it into Vercel.
2. Select the Vite preset. Install with `npm ci`, build with `npm run build`, output `dist`.
3. Keep the supplied `vercel.json` so direct `/about`, `/products` and `/contact` requests refresh correctly.
4. Verify approved business details, original branding and production catalogue before publishing.

No secrets or paid services are needed. The confirmed map embed, if configured, loads from Google; all default photography, fonts and application assets are served locally. This is a client-rendered SPA: per-page titles/descriptions are updated in the browser, and a prerendering/SSR step would be a future improvement for crawlers that do not execute JavaScript.
