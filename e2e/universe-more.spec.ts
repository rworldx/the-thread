import { expect, test } from "@playwright/test";

/** One title a reader would come for, and how many the button holds. */
const PAGES: [path: string, find: string, n: number][] = [
  ["fantastic-four", "the-fantastic-four-first-steps", 5],
  ["x-men", "deadpool-and-wolverine", 12],
  ["spider-verse", "spider-man-no-way-home", 19],
  ["spider-verse/release/timeline", "your-friendly-neighborhood-spider-man", 19],
  ["defenders", "the-punisher-one-last-kill", 5],
  ["animation", "spider-man-into-the-spider-verse", 14],
  ["marvel-tv", "legion", 15],
];

test.describe("a family's titles from other universes", () => {
  for (const locale of ["en", "ar"])
    for (const [path, find, n] of PAGES)
      test(`/${locale}/universes/${path}: a press shows ${find}`, async ({ page }) => {
        await page.goto(`/${locale}/universes/${path}`);
        const link = page.locator(`.collection-more a[href$="/path/${find}"]`);
        const button = page.locator(".collection-more > summary");
        await expect(button).toBeVisible();
        await expect(link).toBeHidden();
        await expect(button.locator(".more-peek img")).toHaveCount(3);
        await button.click();
        await expect(link).toBeVisible();
        await expect(page.locator(".collection-more a")).toHaveCount(n);
        await button.click();
        await expect(link).toBeHidden();
      });

  test("the panel fits a small phone", async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 700 });
    for (const locale of ["en", "ar"])
      for (const id of ["spider-verse", "x-men", "fantastic-four", "defenders", "animation", "marvel-tv"]) {
        await page.goto(`/${locale}/universes/${id}`);
        const button = page.locator(".collection-more > summary");
        await expect(button).toBeVisible();
        expect(await button.evaluate((e) => e.scrollWidth - e.clientWidth), id).toBeLessThanOrEqual(0);
        expect(
          await page.evaluate(() => document.documentElement.scrollWidth - innerWidth),
          id,
        ).toBeLessThanOrEqual(0);
      }
  });

  test("a universe with nothing missing has no button", async ({ page }) => {
    for (const id of ["mcu", "legacy"]) {
      await page.goto(`/en/universes/${id}`);
      await expect(page.locator(".collection-more")).toHaveCount(0);
    }
  });
});
