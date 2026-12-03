import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import fs from "node:fs/promises";

const routes = [
  { path: "/", title: "Care You Can Trust,", screenshot: "home" },
  { path: "/about", title: "A Neighbourhood Pharmacy.", screenshot: "about" },
  {
    path: "/products",
    title: "Everyday Healthcare Essentials",
    screenshot: "products",
  },
  {
    path: "/contact",
    title: "Let’s Make Your Next Visit Easier",
    screenshot: "contact",
  },
  { path: "/not-a-page", title: "Let’s Get You Back", screenshot: "404" },
];

for (const route of routes) {
  test(`${route.path}: layout, imagery, accessibility and route refresh`, async ({
    page,
  }, testInfo) => {
    const errors = [];
    page.on("pageerror", (error) => errors.push(error.message));
    page.on("console", (message) => {
      if (message.type() === "error") errors.push(message.text());
    });
    const response = await page.goto(route.path);
    expect(response.status()).toBe(200);
    await expect(page.getByRole("heading", { level: 1 })).toContainText(
      route.title,
    );
    await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1);
    await expect(page).toHaveTitle(/Sunthary Medical Store/);
    await page.evaluate(() => document.fonts.ready);
    // Scroll through the page to exercise lazy-loaded photographs.
    await page.evaluate(async () => {
      for (const image of document.images) {
        image.loading = "eager";
        await image.decode();
      }
    });
    expect(
      await page
        .locator("img")
        .evaluateAll((images) =>
          images.every((image) => image.naturalWidth > 0),
        ),
    ).toBe(true);
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= window.innerWidth,
      ),
    ).toBe(true);
    const accessibility = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
      .analyze();
    expect(accessibility.violations).toEqual([]);
    await fs.mkdir("docs/screenshots", { recursive: true });
    await page.screenshot({
      path: `docs/screenshots/${route.screenshot}-${testInfo.project.name}.png`,
      fullPage: true,
    });
    await page.reload();
    await expect(page.getByRole("heading", { level: 1 })).toContainText(
      route.title,
    );
    expect(errors).toEqual([]);
  });
}

test("homepage category selection, product search, empty state and reset", async ({
  page,
}) => {
  await page.goto("/");
  await page
    .locator(".category-item")
    .filter({ hasText: "Personal Care" })
    .click();
  await expect(page).toHaveURL(/category=personal-care/);
  await expect(
    page.getByRole("button", { name: "Personal Care", exact: true }),
  ).toHaveAttribute("aria-pressed", "true");
  await expect(page.locator(".product-card")).toHaveCount(1);
  await page.getByRole("button", { name: "All Products", exact: true }).click();
  await page.getByRole("searchbox").fill("thermometer");
  await expect(page.locator(".product-card")).toHaveCount(1);
  await expect(page.locator(".product-card h3")).toHaveText(
    "Infrared thermometer",
  );
  await page.getByRole("searchbox").fill("VITAMINS");
  await expect(page.locator(".product-card")).toHaveCount(1);
  await page.getByRole("searchbox").fill("a product that does not exist");
  await expect(
    page.getByRole("heading", { name: "No products found" }),
  ).toBeVisible();
  await page
    .locator(".empty-state")
    .getByRole("button", { name: "Reset filters" })
    .click();
  await expect(page.locator(".product-card")).toHaveCount(6);
  await expect(page.getByRole("searchbox")).toHaveValue("");
});

test("enquiry keeps product context without simulating a submission", async ({
  page,
}) => {
  await page.goto("/products?category=medical-equipment");
  await page
    .locator(".product-card")
    .getByRole("link", { name: /Enquire for Availability/ })
    .click();
  await expect(page).toHaveURL(/contact\?product=Infrared/);
  await expect(page.locator(".enquiry-context")).toContainText(
    "Infrared thermometer",
  );
  await expect(page.locator("form")).toHaveCount(0);
  await expect(
    page.locator('a[href^="tel:"], a[href*="wa.me"], a[href^="mailto:"]'),
  ).toHaveCount(0);
});

test("navigation and keyboard access", async ({ page }, testInfo) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await page.keyboard.press("Tab");
  await expect(
    page.getByRole("link", { name: "Skip to content" }),
  ).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.locator("main")).toBeFocused();
  if (testInfo.project.name === "mobile") {
    // Its accessible label changes from Open to Close while the same button stays mounted.
    const toggle = page.locator(".menu-toggle");
    await toggle.click();
    await expect(toggle).toHaveAttribute("aria-expanded", "true");
    await page.keyboard.press("Escape");
    await expect(toggle).toBeFocused();
    await expect(toggle).toHaveAttribute("aria-expanded", "false");
    await toggle.click();
    await page
      .getByRole("navigation", { name: "Mobile navigation" })
      .getByRole("link", { name: "About Us" })
      .click();
    await expect(
      page.getByRole("button", { name: "Open navigation" }),
    ).toHaveAttribute("aria-expanded", "false");
  } else {
    await page
      .getByRole("navigation", { name: "Main navigation" })
      .getByRole("link", { name: "About Us" })
      .click();
  }
  await expect(page).toHaveURL("/about");
  await expect(page.locator("main")).toBeFocused();
  if (testInfo.project.name === "mobile") {
    await page.getByRole("button", { name: "Open navigation" }).click();
    await expect(
      page
        .getByRole("navigation", { name: "Mobile navigation" })
        .getByRole("link", { name: "About Us", exact: true }),
    ).toHaveAttribute("aria-current", "page");
    await expect(
      page
        .getByRole("navigation", { name: "Mobile navigation" })
        .getByRole("link", { name: "Contact Pharmacy", exact: true }),
    ).toBeInViewport({ ratio: 1 });
    await page.screenshot({ path: "docs/screenshots/navigation-mobile.png" });
  } else {
    await expect(
      page
        .getByRole("navigation", { name: "Main navigation" })
        .getByRole("link", { name: "About Us", exact: true }),
    ).toHaveAttribute("aria-current", "page");
  }
});

test("production hides samples and missing contact/map details", async ({
  page,
}, testInfo) => {
  await page.goto("http://127.0.0.1:4173/products?category=medicines");
  await expect(page.locator(".product-card")).toHaveCount(0);
  await expect(page.locator(".demo-notice")).toHaveCount(0);
  await expect(
    page.getByRole("heading", {
      name: "Our product information is being updated",
    }),
  ).toBeVisible();
  await page.getByRole("searchbox").fill("anything");
  await expect(
    page.getByRole("heading", { name: "No products found" }),
  ).toBeVisible();
  await page.goto("http://127.0.0.1:4173/contact");
  await expect(
    page.locator(
      'a[href^="tel:"], a[href*="wa.me"], a[href^="mailto:"], iframe, form',
    ),
  ).toHaveCount(0);
  await expect(page.getByRole("link", { name: "Get Directions" })).toHaveCount(
    0,
  );
  await expect(
    page.getByText("Online enquiries are not available yet.", { exact: false }),
  ).toBeVisible();
  const schema = JSON.parse(
    await page.locator('script[type="application/ld+json"]').textContent(),
  );
  expect(schema.name).toBe("Sunthary Medical Store");
  expect(schema.address.addressLocality).toBe("Valvettithurai");
  expect(schema.telephone).toBeUndefined();
  expect(schema.address.streetAddress).toBeUndefined();
  await page.goto("http://127.0.0.1:4173/");
  await page.evaluate(async () => {
    await document.fonts.ready;
    for (const image of document.images) {
      image.loading = "eager";
      await image.decode();
    }
  });
  await page.screenshot({
    path: `docs/screenshots/production-home-${testInfo.project.name}.png`,
    fullPage: true,
  });
});

test("responsive layouts, centred navigation and reduced motion", async ({
  page,
}, testInfo) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  const widths =
    testInfo.project.name === "desktop"
      ? [1440, 1280, 1024, 768, 390, 320]
      : [320];
  for (const width of widths) {
    await page.setViewportSize({ width, height: 1000 });
    for (const route of routes) {
      await page.goto(route.path);
      await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
      await page.evaluate(() => document.fonts.ready);
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= window.innerWidth,
        ),
      ).toBe(true);
      await expect(page.locator(".info-bar")).toHaveCount(0);
      await expect(page.locator(".site-header .official-logo")).toBeVisible();
      const header = await page.locator(".header-inner").boundingBox();
      expect(header.height).toBeLessThanOrEqual(72);
      if (width >= 768) {
        const nav = await page.locator(".desktop-nav").boundingBox();
        expect(Math.abs(nav.x + nav.width / 2 - width / 2)).toBeLessThan(2);
      }
      if (route.path === "/") {
        const headingLines = await page
          .locator(".hero h1")
          .evaluate((heading) => {
            const range = document.createRange();
            range.selectNodeContents(heading.firstChild);
            return range.getClientRects().length;
          });
        expect(headingLines).toBe(1);
      }
      if (route.path === "/" && testInfo.project.name === "desktop") {
        await page.evaluate(async () => {
          for (const image of document.images) {
            image.loading = "eager";
            await image.decode();
          }
        });
        await page.screenshot({
          path: `docs/screenshots/redesign-home-${width}.png`,
          fullPage: true,
        });
      }
    }
  }
});

test("configured contact links and invalid configuration", async ({ page }) => {
  await page.goto("/contact");
  const result = await page.evaluate(async () => {
    const { business, getContactLinks } =
      await import("/src/config/business.js");
    // Reserved fictional number, isolated to this test; never saved as business data.
    const valid = getContactLinks(
      {
        ...business,
        phone: "+1 (202) 555-0123",
        whatsapp: "+1 202 555 0123",
        email: "enquiry@example.com",
        mapsUrl: "https://www.google.com/maps/place/Valvettithurai",
        mapsEmbedUrl: "https://www.google.com/maps/embed?pb=test",
      },
      "A & B",
    );
    const invalid = getContactLinks({
      ...business,
      phone: "pending",
      whatsapp: "123",
      email: "pending",
      mapsUrl: "javascript:alert(1)",
      mapsEmbedUrl: "https://example.com/embed",
    });
    return { valid, invalid };
  });
  expect(result.valid.phone).toBe("tel:+12025550123");
  expect(result.valid.whatsapp).toContain("https://wa.me/12025550123?text=");
  expect(result.valid.whatsapp).toContain("A%20%26%20B");
  expect(result.valid.email).toBe("mailto:enquiry@example.com");
  expect(Object.values(result.invalid).every((value) => value === "")).toBe(
    true,
  );
});
