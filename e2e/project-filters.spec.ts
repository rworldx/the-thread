import { expect, test } from "@playwright/test";

test.describe("the filters on Projects", () => {
  for (const [locale, name] of [["en", "Science fiction"], ["ar", "خيال علمي"]] as const)
    test(`/${locale}: no list says the same thing twice`, async ({ page }) => {
      await page.goto(`/${locale}/projects`);
      const selects = page.locator(".filter-selects select");
      await expect(selects).toHaveCount(3);
      const genre = selects.nth(1);
      const options = await genre.locator("option").allTextContents();
      expect(new Set(options).size).toBe(options.length);
      expect(options.filter((o) => o.includes("&"))).toEqual([]);
      const more = page.locator(".filter-toggle");
      const tiles = page.locator(".project-grid > li");
      const all = await tiles.count();
      await expect(async () => {
        if ((await more.getAttribute("aria-expanded")) !== "true") await more.click();
        await genre.selectOption({ label: name }, { timeout: 1000 });
        expect(await tiles.count()).toBeLessThan(all);
      }).toPass();
      /* A film and a series, which TMDB files under two names. */
      await expect(page.locator('.project-grid a[href$="/path/iron-man"]')).toHaveCount(1);
      await expect(page.locator('.project-grid a[href$="/path/x-men-97"]')).toHaveCount(1);
    });

  for (const width of [320, 1280])
    test(`one button turns the order round and a reload keeps it, at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 800 });
      await page.goto("/en/projects");
      const order = page.locator(".project-order");
      const first = page.locator(".project-grid > li a").first();
      const oldest = await first.getAttribute("href");
      await expect(order).toHaveText("Oldest first");
      await expect(async () => {
        await order.click();
        await expect(order).toHaveText("Newest first", { timeout: 500 });
      }).toPass();
      await expect(first).not.toHaveAttribute("href", oldest!);
      await expect(page).toHaveURL(/order=newest/);
      await page.reload();
      await expect(order).toHaveText("Newest first");
      await order.click();
      await expect(first).toHaveAttribute("href", oldest!);
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth - innerWidth),
      ).toBeLessThanOrEqual(0);
    });

  for (const [locale, word] of [["en", "projects"], ["ar", "عمل"]] as const)
    test(`/${locale}: the total is shown, and a filter changes it in place`, async ({ page }) => {
      await page.goto(`/${locale}/projects`);
      const count = page.locator(".filter-result .section-count");
      const tiles = page.locator(".project-grid > li");
      const total = await tiles.count();
      await expect(count).toBeInViewport();
      await expect(count).toContainText(String(total));
      await expect(count).toContainText(word);
      const top = () => page.locator(".project-grid").evaluate((e) => e.getBoundingClientRect().top + scrollY);
      const before = await top();
      await expect(async () => {
        await page.locator(".category-row > .chip").nth(1).click();
        await expect(page.locator(".filter-reset")).toBeVisible({ timeout: 500 });
      }).toPass();
      await expect(count).toContainText(String(await tiles.count()));
      expect(await top()).toBe(before);
    });
});
