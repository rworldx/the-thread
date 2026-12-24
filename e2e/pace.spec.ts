import { expect, test } from "@playwright/test";
import { openView } from "./thread";

/**
 * THE PACE LINE, which only exists once somebody has watched something.
 *
 * Asserted in a real browser rather than in a render test, because every claim
 * it makes depends on localStorage and on hydration having happened — the
 * server has no idea who you are, and the component deliberately renders
 * nothing until it does.
 */
test.describe("pace", () => {
  test("nothing before you have watched anything", async ({ page }) => {
    await page.goto("/en/path/avengers-doomsday");
    await expect(page.locator(".pace")).toHaveCount(0);
  });

  test("counts what is left, and the pace that clears it in time", async ({ page }) => {
    /* Secret Wars, not Doomsday: the deadline clause only exists for a target
       that is still ahead, and Doomsday opened on 2026-12-18. When Secret Wars
       opens too, point this at whatever is next. */
    await page.goto("/en/path/avengers-secret-wars");
    /* Two titles from the front of the Secret Wars spine. Written straight to the
       store the app reads, then reloaded, which is the same path a returning
       viewer takes. */
    await page.evaluate(() => {
      localStorage.setItem("the-thread:watched", JSON.stringify(["iron-man", "iron-man-2"]));
    });
    await page.reload();

    /* In the FULL order: neither Iron Man film is one of the essentials, so
       that view has nothing ticked and rightly shows no pace. */
    await openView(page, "#view-full");
    await expect(page.locator(".pace")).toHaveCount(1);
    const pace = page.locator("#view-full .pace");
    await expect(pace).toBeVisible();
    const text = (await pace.innerText()).replace(/\s+/g, " ");
    expect(text).toMatch(/\d+% done/);
    expect(text).toMatch(/\d+ titles left/);
    /* "320+": the plus is the page being honest that a film still ahead has no
       running time yet, so the hours are a floor. */
    expect(text).toMatch(/\d+\+? hours left/);
    /* Secret Wars is still ahead, so the deadline clause must be there. */
    expect(text).toMatch(/hrs\/week to finish in \d+/);

    /* The fill is a real width, not a placeholder. Measured, not read from the
       `style` attribute: the CSP allows none, so the width is a rule in the
       stylesheet keyed on `data-pct`, and a missing rule renders nothing. */
    const w = await pace.locator(".pace-fill").evaluate((el) => el.getBoundingClientRect().width);
    const bar = await pace.locator(".pace-bar").evaluate((el) => el.getBoundingClientRect().width);
    expect(w).toBeGreaterThan(0);
    expect(w).toBeLessThan(bar);
  });
});
