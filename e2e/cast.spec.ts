import { expect, test } from "@playwright/test";

/**
 * THE CAST HAS ROOM, WITH OR WITHOUT A DIRECTOR. A title with nobody credited
 * as director or creator put its actors in the column meant for one, and the
 * names ran over each other.
 */
/* The third has the longest surname in any cast. */
for (const slug of ["hulk-and-the-agents-of-smash", "iron-man", "avengers-earths-mightiest-heroes"])
  for (const width of [320, 390, 768, 1280])
    test(`${slug}: no cast name leaves its column at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      for (const locale of ["en", "ar"]) {
        await page.goto(`/${locale}/path/${slug}#cast-heading`);
        const first = page.locator(".cast-rail > li").first();
        await expect(first).toBeVisible();
        const narrow = await page.locator(".cast-rail > li:visible").evaluateAll((items) =>
          items
            .filter((li) => li.clientWidth < 80 || li.scrollWidth > li.clientWidth + 1)
            .map((li) => (li as HTMLElement).innerText),
        );
        expect(narrow, locale).toEqual([]);
      }
    });
