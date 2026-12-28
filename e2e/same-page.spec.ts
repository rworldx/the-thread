import { expect, test } from "@playwright/test";

/** A header or footer link to the page already open scrolls to its top. */

const down = async (page: import("@playwright/test").Page) => {
  await page.evaluate(() => window.scrollTo({ top: 3000, behavior: "instant" }));
  await expect.poll(() => page.evaluate(() => scrollY)).toBeGreaterThan(1000);
};
const atTop = (page: import("@playwright/test").Page) =>
  expect.poll(() => page.evaluate(() => scrollY)).toBe(0);

test.describe("a link to the page you are on", () => {
  test("goes to the top from the header, and keeps the filters", async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    for (const path of ["/en/characters?sort=power", "/ar/projects"]) {
      await page.goto(path, { waitUntil: "networkidle" });
      await down(page);
      await page.locator('.site-nav a[aria-current="page"]').click();
      await atTop(page);
      expect(page.url().endsWith(path)).toBe(true);
    }
  });

  test("goes to the top from the phone menu, and closes it", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 800 });
    await page.goto("/en/characters", { waitUntil: "networkidle" });
    await down(page);
    await page.locator("details.settings summary").click();
    await page.locator('.settings-nav a[aria-current="page"]').click();
    await atTop(page);
    await expect(page.locator("details.settings")).not.toHaveAttribute("open");
  });

  test("still navigates when the section's page is a different one", async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto("/en/characters/thor", { waitUntil: "networkidle" });
    await page.locator('.site-nav a[aria-current="page"]').click();
    await page.waitForURL("**/en/characters");
  });
});
