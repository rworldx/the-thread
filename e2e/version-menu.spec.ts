import { expect, test } from "@playwright/test";

/**
 * A long versions menu shows one group at a time, picked with buttons; a
 * short one stays a plain list with headings.
 */
const open = ".version-menu > summary";
const rows = ".version-menu-group .version-menu-item:visible";

test.describe("the versions menu", () => {
  test("Spider-Man's groups are buttons, one open at a time", async ({ page }) => {
    await page.goto("/en/characters/spider-man");
    await page.locator(open).click();
    const buttons = page.locator(".version-menu-filter button");
    await expect(buttons).toHaveCount(4);
    for (let i = 0; i < 4; i++) {
      await expect(async () => {
        await buttons.nth(i).click();
        await expect(buttons.nth(i)).toHaveAttribute("aria-pressed", "true", { timeout: 500 });
      }).toPass();
      await expect(page.locator('.version-menu-filter [aria-pressed="true"]')).toHaveCount(1);
      const size = Number(await buttons.nth(i).locator(".version-menu-size").innerText());
      await expect(page.locator(rows)).toHaveCount(size);
    }
  });

  test("it opens on the group of the page being read", async ({ page }) => {
    await page.goto("/en/characters/spider-man/spider-man-noir");
    await page.locator(open).click();
    await expect(page.locator('.version-menu-item[aria-current="page"]')).toBeVisible();
  });

  test("a new page forgets the group picked on the last one", async ({ page }) => {
    await page.goto("/en/characters/spider-man");
    await page.locator(open).click();
    const last = page.locator(".version-menu-filter button").last();
    await expect(async () => {
      await last.click();
      await expect(last).toHaveAttribute("aria-pressed", "true", { timeout: 500 });
    }).toPass();
    await page.locator(rows).filter({ hasText: "Miles Morales" }).first().click();
    await page.waitForURL(/miles-morales/);
    await page.locator(open).click();
    await expect(page.locator('.version-menu-filter [aria-pressed="true"]')).toHaveText(/Forms/);
  });

  test("works by keyboard", async ({ page }) => {
    await page.goto("/ar/characters/storm");
    /* `press` does not wait to be seen, as `click` does, and the page is
       hidden until its content has streamed in: the key went nowhere. */
    await expect(page.locator(open)).toBeVisible();
    await page.locator(open).press("Enter");
    const second = page.locator(".version-menu-filter button").nth(1);
    /* The menu opens before the page's script has loaded; the buttons need it. */
    await expect(async () => {
      await second.press("Enter");
      await expect(second).toHaveAttribute("aria-pressed", "true", { timeout: 500 });
    }).toPass();
    await page.keyboard.press("Tab");
    await expect(page.locator(rows).first()).toBeFocused();
  });

  test("opened before the script loads, it stays open", async ({ page }) => {
    await page.route(/\/_next\/static\/.*\.js/, async (route) => {
      await new Promise((r) => setTimeout(r, 1200));
      await route.continue();
    });
    await page.goto("/en/characters/storm", { waitUntil: "commit" });
    await page.locator(open).click();
    const second = page.locator(".version-menu-filter button").nth(1);
    await expect(async () => {
      await second.click({ timeout: 500 });
      await expect(second).toHaveAttribute("aria-pressed", "true", { timeout: 300 });
    }).toPass({ timeout: 15000 });
    await expect(page.locator(".version-menu")).toHaveAttribute("open", "");
  });

  test("a short menu keeps its headings and has no buttons", async ({ page }) => {
    await page.goto("/en/characters/blade");
    await page.locator(open).click();
    await expect(page.locator(".version-menu-filter")).toHaveCount(0);
    await expect(page.locator(".version-menu-head").first()).toBeVisible();
  });

  for (const width of [320, 390, 768, 820, 1100, 1280])
    test(`stays on the page at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 800 });
      for (const locale of ["en", "ar"]) {
        await page.goto(`/${locale}/characters/spider-man`);
        await page.locator(open).click();
        const fits = await page.evaluate(() => {
          const r = document.querySelector(".version-menu-list")!.getBoundingClientRect();
          return r.left >= 0 && r.right <= innerWidth && document.documentElement.scrollWidth <= innerWidth;
        });
        expect(fits, locale).toBe(true);
      }
    });
});
