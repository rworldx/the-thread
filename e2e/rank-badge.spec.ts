import { expect, test } from "@playwright/test";

/**
 * THE RANK BADGE ANSWERS THE QUESTION THAT WAS ASKED.
 *
 * A chip filter is a category, so counting down it is meaningful: "1st of the
 * X-Men". A search is a lookup, and "1 of 1" is not a fact about anybody — so
 * a query switches the badge to the corpus-wide rank.
 *
 * NO PINNED RANK HERE. Importing lib/power to read Storm's number would be
 * exact, and Playwright's loader cannot follow this project's JSON imports;
 * hardcoding it instead makes an unrelated tuning pass fail a test about
 * behaviour. So the claim is the SHAPE: one row on screen, and a number on it
 * that is plainly not the row count.
 */
test.describe("the Strongest badge", () => {
  test("counts down a filtered category", async ({ page }) => {
    await page.goto("/en/characters?sort=power&chip=x-men");
    await expect(page.locator(".char-grid .tile-index").first()).toHaveText("1");
  });

  test("shows the corpus rank when searching a name", async ({ page }) => {
    await page.goto("/en/characters?sort=power&q=Storm");
    const badges = page.locator(".char-grid .tile-index");
    /* "Storm" matches three — Ororo, and the Storm siblings by alias. Their
       badges must be corpus ranks, so they are not the sequence 1, 2, 3 that
       counting the rows would produce. */
    /* The grid is client-rendered, and `allTextContents` does not auto-wait —
       reading it straight after `goto` returns an empty array. */
    await expect(badges.first()).toBeVisible();
    /* Text content, not inner text: a card off screen is not rendered, and its
       empty text read as 0. */
    const shown = await badges.allTextContents();
    const nums = shown.map(Number);
    expect(nums.every(Number.isInteger)).toBe(true);
    expect(nums).not.toEqual(nums.map((_, i) => i + 1));
    expect(Math.min(...nums)).toBeGreaterThan(1);
  });

  test("a searched card and its page give the same rank, versions on", async ({ page }) => {
    await page.goto("/en/characters?show=all&sort=power&q=thanos");
    const cards = page.locator(".char-grid .char-tile");
    /* The cards are in the page before the address's sort is read; the badges
       only come with it. */
    await expect(page.locator(".char-grid .tile-index").first()).toBeVisible();
    const seen = await cards.evaluateAll((els) =>
      els.map((a) => [a.getAttribute("href")!, a.querySelector(".tile-index")!.textContent!.trim()]),
    );
    expect(seen.length).toBeGreaterThan(3);
    for (const [href, n] of seen) {
      await page.goto(href!);
      /* Not the loading skeleton, which is a `main` too and is still in the
         page for a moment beside the real one. */
      await expect(page.locator('main:not([aria-busy="true"])')).toContainText(`#${n} of `);
    }
  });

  test("pressing the chosen order again turns it round", async ({ page }) => {
    await page.goto("/en/characters?chip=x-men", { waitUntil: "networkidle" });
    const badges = page.locator(".char-grid .tile-index");
    const names = page.locator(".char-grid .char-tile-name");
    await page.getByRole("radio", { name: "Strongest" }).click();
    await expect(badges.first()).toHaveText("1");
    /* Text content, not inner text: cards off screen are not rendered. */
    const strong = await names.allTextContents();

    await page.getByRole("radio", { name: "Strongest" }).click();
    await expect(page.getByRole("radio", { name: "Weakest" })).toBeChecked();
    expect(page.url()).toContain("sort=weak");
    expect(await names.allTextContents()).toEqual([...strong].reverse());
    /* Still each one's place from the top. */
    await expect(badges.first()).toHaveText(String(strong.length));
    await expect(badges.last()).toHaveText("1");

    /* Another order starts at its usual end, and turns round too. */
    await page.getByRole("radio", { name: "Most known" }).click();
    await expect(badges).toHaveCount(0);
    const known = await names.allTextContents();
    await page.getByRole("radio", { name: "Most known" }).click();
    await expect(page.getByRole("radio", { name: "Least known" })).toBeChecked();
    expect(await names.allTextContents()).toEqual([...known].reverse());
  });
});
