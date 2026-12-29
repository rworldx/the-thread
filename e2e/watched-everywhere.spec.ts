import { expect, test } from "@playwright/test";

/* The box was on the MCU's timeline alone. A tick is one list for the whole
   site, so every timeline has it and every poster shows it. */
for (const [locale, name] of [["en", "Mark X-Men as watched"], ["ar", null]] as const)
  test(`/${locale}: X-Men can be ticked on its own timeline, and every page knows`, async ({ page }) => {
    await page.goto(`/${locale}/universes/x-men/release/timeline`);
    const row = page.locator(".saga-row", { has: page.locator('a[href$="/path/x-men"]') });
    const box = row.getByRole("checkbox");
    if (name) await expect(box).toHaveAccessibleName(name);
    await expect(async () => {
      await box.check();
      await expect(box).toBeChecked({ timeout: 500 });
    }).toPass();
    await expect(page.getByRole("switch")).toBeVisible();

    await page.goto(`/${locale}/projects`);
    await expect(
      page.locator(".project-grid > li", { has: page.locator('a[href$="/path/x-men"]') }).locator(".watched-mark"),
    ).toBeVisible();
    await expect(page.locator(".watched-mark")).toHaveCount(1);

    await page.goto(`/${locale}/projects?view=timeline`);
    await expect(
      page.locator(".saga-row", { has: page.locator('a[href$="/path/x-men"]') }).getByRole("checkbox"),
    ).toBeChecked();
  });

test("a title that is not out has nothing to tick", async ({ page }) => {
  await page.goto("/en/projects?view=timeline");
  await expect(page.locator(".saga-row").first()).toBeVisible();
  await expect(page.locator('.saga-row[data-unreleased="true"] input')).toHaveCount(0);
  const out = await page.locator(".saga-row:not([data-unreleased])").count();
  await expect(page.locator(".saga-row input[type=checkbox]")).toHaveCount(out);
});
