import { expect, test } from "@playwright/test";
import { VIEWS, offTheLine, openView, stations } from "./thread";

/**
 * The 320px hard floor (WCAG 1.4.10 reflow) and the 400% zoom case, measured in
 * a real browser.
 *
 * This is only meaningful because `body` has no `overflow-x: hidden`. That
 * property conceals overflow instead of preventing it, so with it in place every
 * assertion below would pass on a visibly broken layout.
 *
 * 320px is also iPhone SE 1st gen, which is still in use in the GCC.
 */

/**
 * Locale-prefixed. Step 7 adds a second locale to this list rather than
 * rewriting it — which is why the segment went in before step 6 doubled the
 * number of page types.
 */
const LOCALE = "en";
const PAGES = [
  "",
  "/path/iron-man",
  "/path/deadpool-and-wolverine",
  "/path/doctor-strange-in-the-multiverse-of-madness",
  "/path/echo-s1",
];
const ROUTES = PAGES.map((p) => `/${LOCALE}${p}`);
/** Both directions. RTL is where logical-property mistakes actually surface. */
const ALL_ROUTES = ["en", "ar"].flatMap((l) => PAGES.map((p) => `/${l}${p}`));

/** Widths from the §13.2 device matrix. 320 is the floor, 1920 the ceiling case. */
const WIDTHS = [320, 360, 390, 430, 768, 1024, 1280, 1440];

test.describe("reflow", () => {
  for (const route of ROUTES) {
    test(`${route} never scrolls horizontally at 320px`, async ({ page }) => {
      await page.setViewportSize({ width: 320, height: 800 });
      await page.goto(route);

      const { scrollWidth, clientWidth } = await page.evaluate(() => ({
        scrollWidth: document.documentElement.scrollWidth,
        clientWidth: document.documentElement.clientWidth,
      }));
      expect(scrollWidth, `${route} overflows at 320px`).toBeLessThanOrEqual(clientWidth);
    });
  }

  test("no route overflows at any width in the device matrix, either direction", async ({
    page,
  }) => {
    for (const width of WIDTHS) {
      await page.setViewportSize({ width, height: 900 });
      for (const route of ALL_ROUTES) {
        await page.goto(route);
        const over = await page.evaluate(
          () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
        );
        expect(over, `${route} overflows by ${over}px at ${width}px`).toBeLessThanOrEqual(0);
      }
    }
  });

  test("names the specific element that overflows, not just the page", async ({ page }) => {
    // A failure that says "the page is 340px wide" costs an afternoon. One that
    // names the node costs a minute.
    await page.setViewportSize({ width: 320, height: 800 });
    await page.goto(`/${LOCALE}/path/doctor-strange-in-the-multiverse-of-madness`);

    const offenders = await page.evaluate(() => {
      const limit = document.documentElement.clientWidth;
      /**
       * Anything inside a DELIBERATE horizontal scroller is out of scope.
       *
       * The cast rail and the character rail scroll sideways on purpose, so
       * their later items sit beyond the viewport by design. Counting them made
       * this report twelve offenders on a page that does not overflow, and a
       * check that fires on correct layout is the one someone deletes. The
       * page-level assertions above still catch a real horizontal scroll.
       */
      const scrollers = [...document.querySelectorAll<HTMLElement>("*")].filter((el) => {
        const ox = getComputedStyle(el).overflowX;
        return ox === "auto" || ox === "scroll";
      });
      return [...document.querySelectorAll<HTMLElement>("body *")]
        .filter((el) => !scrollers.some((s) => s !== el && s.contains(el)))
        .filter((el) => {
          const r = el.getBoundingClientRect();
          return r.right > limit + 1 || r.left < -1;
        })
        .slice(0, 10)
        .map((el) => `${el.tagName.toLowerCase()}.${el.className} → ${Math.round(el.getBoundingClientRect().right)}px`);
    });
    expect(offenders).toEqual([]);
  });

  test("400% zoom at 1280×1024 reflows to one column (WCAG 1.4.10)", async ({ page }) => {
    /**
     * Browser zoom shrinks the CSS viewport, so media queries re-evaluate:
     * 1280×1024 at 400% is a 320×256 CSS px viewport. `style.zoom` does NOT do
     * this — it scales rendering while media queries still report 1280px, which
     * runs the desktop layout inside a phone-sized box, a state no real user can
     * reach. Setting the viewport is the honest simulation.
     *
     * The short height is the point: 256px surfaces anything that assumes
     * vertical room, which the plain 320px tests above do not.
     */
    await page.setViewportSize({ width: 320, height: 256 });
    await page.goto(`/${LOCALE}/path/deadpool-and-wolverine`);

    const over = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(over).toBeLessThanOrEqual(0);

    // Reflow to ONE column: no panel may sit beside another, in either view.
    for (const view of VIEWS) {
      await openView(page, view);
      const lefts = await page
        .locator(`${view} .thread-panel`)
        .evaluateAll((els) => els.map((el) => Math.round(el.getBoundingClientRect().left)));
      expect(lefts.length).toBeGreaterThan(1);
      expect(new Set(lefts).size, `${view} is not one column`).toBe(1);
    }
  });

  test("the alternating desktop layout does not reorder the DOM", async ({ page }) => {
    // Grid placement moves panels visually; tab order and screen-reader order
    // follow the DOM, and the DOM order IS the watch order.
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto(`/${LOCALE}/path/deadpool-and-wolverine`);
    await openView(page, "#view-full");

    /**
     * The panel's TITLE link, not every link inside the panel.
     *
     * An editor's note now renders the titles it mentions as links, so
     * `.thread-panel a` picks up five navigation chips as well as the titles —
     * and the first of them is not the first step in the order. `.panel-title
     * a` is the one link per panel that IS the panel's title, which is what
     * this test has always been about.
     */
    const domOrder = await page.evaluate(() =>
      [...document.querySelectorAll("#view-full .thread-panel .panel-title a")].map((a) =>
        a.textContent?.trim(),
      ),
    );
    expect(domOrder[0]).toBe("X-Men");
    expect(domOrder.at(-1)).toBe("Deadpool & Wolverine");

    // Alternation is measured on .panel-body, not .thread-panel: the panel
    // spans the full grid width so it can own its row without an inline style,
    // and the left/right split happens inside it.
    const lefts = await page.evaluate(() =>
      [...document.querySelectorAll("#view-full .panel-body")].map((el) =>
        Math.round(el.getBoundingClientRect().left),
      ),
    );
    expect(new Set(lefts).size).toBe(2);

    // Consecutive panels must land on opposite sides — that is what makes it a
    // sequence rather than two parallel columns.
    for (let i = 1; i < Math.min(lefts.length, 8); i += 1) {
      expect(lefts[i], `panel ${i} did not alternate`).not.toBe(lefts[i - 1]);
    }

    // Each panel occupies its own row: no two share a vertical position.
    const tops = await page.evaluate(() =>
      [...document.querySelectorAll("#view-full .panel-body")].map((el) =>
        Math.round(el.getBoundingClientRect().top),
      ),
    );
    expect(new Set(tops).size, "panels share a row — reads as simultaneous").toBe(tops.length);
  });

  test("the target ends the one continuous thread, on its own side", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto(`/${LOCALE}/path/deadpool-and-wolverine`);

    // One rail per view, not two. A second <Thread> for the target would break
    // the continuous line, split the list for screen readers, and reset
    // nth-child parity so the target always landed left.
    for (const view of VIEWS) {
      await openView(page, view);
      await expect(page.locator(`${view} .thread-wrap`)).toHaveCount(1);
      await expect(page.locator(`${view} ol.thread-list`)).toHaveCount(1);

      const sides = await page.locator(`${view} .thread-panel`).evaluateAll((els) =>
        els.map((p) => ({
          left: Math.round(p.querySelector(".panel-body")!.getBoundingClientRect().left),
          target: p.getAttribute("data-target") === "true",
        })),
      );

      const last = sides.at(-1)!;
      const prev = sides.at(-2)!;
      expect(last.target, view).toBe(true);
      expect(last.left, `${view}: target did not alternate off the previous panel`).not.toBe(
        prev.left,
      );
    }
  });

  test("every node centres on the rail, at every width, whatever its size", async ({ page }) => {
    /**
     * Three separate drifts lived here, all invisible to every other check:
     *
     *  - the target node is 1.6× and its offset had been recomputed for desktop
     *    only, so its centre sat ~3px off the rail on mobile and tablet;
     *  - `--thread-inset` is a PERCENTAGE at ≥768, and a percentage inset
     *    resolves against the element's own containing block — capping the panel
     *    at 60ch made 15% mean two different distances, 42px apart;
     *  - the rail SVG is 4px wide with its stroke in the middle, so its visible
     *    centre sat 2px past the inset every node measured from.
     *
     * Centring is now computed from a per-panel --node variable, so a node can
     * change size without anyone recomputing anything. This asserts that.
     *
     * Two claims, since the line became a curve fitted to the nodes: every node
     * stands on one vertical, and the line passes through each of them. The
     * second alone would follow a drifting node and call it centred.
     */
    for (const width of [320, 390, 768, 820, 1024, 1280, 1440]) {
      await page.setViewportSize({ width, height: 800 });
      await page.goto(`/${LOCALE}/path/deadpool-and-wolverine`);

      for (const view of VIEWS) {
        await openView(page, view);
        /* Polled: the curve is redrawn a frame after the layout it follows. */
        await expect
          .poll(async () => offTheLine(await stations(page, view)), {
            message: `${view}: nodes off the rail at ${width}px`,
          })
          .toEqual([]);
      }
    }
  });

  test("the thread mirrors in RTL, and the nodes mirror with it", async ({ page }) => {
    /**
     * The logical-property mirroring had NEVER executed: `ar` was absent from
     * LOCALES, so every `[dir="rtl"]` rule in globals.css was unreachable code.
     * If the rail does not move to the right edge here, there is a hardcoded
     * `left:` somewhere (§13.10).
     */
    for (const width of [390, 768, 1440]) {
      await page.setViewportSize({ width, height: 900 });

      await page.goto("/ar/path/deadpool-and-wolverine");
      expect(await page.getAttribute("html", "dir")).toBe("rtl");

      await openView(page, "#view-essentials");
      await expect
        .poll(async () => offTheLine(await stations(page, "#view-essentials")), {
          message: `nodes off the mirrored rail at ${width}px`,
        })
        .toEqual([]);

      // Below the desktop breakpoint the rail hugs the END edge, which is the
      // RIGHT in RTL. At ≥1024 it centres in both directions.
      const railX = (await stations(page, "#view-essentials"))[0]!.line;
      const vw = await page.evaluate(() => document.documentElement.clientWidth);
      if (width < 1024) {
        expect(railX, `rail did not mirror at ${width}px`).toBeGreaterThan(vw / 2);
      } else {
        expect(Math.abs(railX - vw / 2)).toBeLessThan(2);
      }
    }
  });

  test("RTL and LTR are mirror images, not different layouts", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 900 });
    /* The line, not the rail's box: the box is as wide as the thread once the
       curve is drawn, so it is the same distance from both edges anywhere. */
    const inset = async (route: string) => {
      await page.goto(route);
      await openView(page, "#view-full");
      const x = (await stations(page, "#view-full"))[0]!.line;
      const vw = await page.evaluate(() => document.documentElement.clientWidth);
      return { fromStart: Math.round(x), fromEnd: Math.round(vw - x) };
    };
    const en = await inset("/en/path/iron-man");
    const ar = await inset("/ar/path/iron-man");
    // The rail sits the same distance from its own start edge in both.
    expect(ar.fromEnd).toBe(en.fromStart);
  });

  test("the viewport meta does not block zoom", async ({ page }) => {
    await page.goto(`/${LOCALE}`);
    const content = await page.getAttribute('meta[name="viewport"]', "content");
    expect(content).not.toMatch(/maximum-scale|user-scalable\s*=\s*no/);
  });

  test("every interactive target clears 44×44 at 320px", async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 800 });
    await page.goto(`/${LOCALE}/path/deadpool-and-wolverine`);

    const small = await page.evaluate(() =>
      [...document.querySelectorAll<HTMLElement>("a, button, summary, [role=button]")]
        // Inline links inside prose are text, not tap targets — they are
        // exempted in globals.css and must stay exempt here.
        .filter((el) => !el.closest("p, li"))
        /**
         * VISIBLE TARGETS ONLY, and this is not a loosening of the rule.
         *
         * The nav now ships two copies of its five links and hides one with
         * `display: none`, so a hidden link measures 0×0 and was being counted
         * as a tap target 44px too small. Nobody can tap it — it is not in the
         * layout, not in the tab order and not in the accessibility tree.
         *
         * `checkVisibility` is the right question here and a rect is not: a
         * box has a size whether or not anybody can reach it. This project has
         * measured the wrong property before.
         */
        .filter((el) => el.checkVisibility())
        .map((el) => el.getBoundingClientRect())
        .filter((r) => r.height < 44 || r.width < 24)
        .map((r) => `${Math.round(r.width)}×${Math.round(r.height)}`),
    );
    expect(small).toEqual([]);
  });
});

test.describe("what is marvel", () => {
  test("the chapters never run horizontally, at any width", async ({ page }) => {
    /**
     * INVERTED, deliberately. This used to assert the opposite: that the
     * chapters ran sideways above 1024 on a fine pointer, and stacked below.
     * That version was carefully built — native scroll-snap, no jacking, a
     * coarse-pointer fallback — and it was still the wrong idea. A chronology
     * that runs sideways on one page and downward on every other page teaches a
     * reader two reading directions for the same kind of content, and a drag
     * rail hides most of its contents behind a gesture.
     *
     * Two columns at desktop shows all five at once. So the assertion is now
     * that nothing here ever flows in a column direction.
     */
    for (const width of [390, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      await page.goto("/en/what-is-marvel");
      const flow = await page
        .locator(".what-journey")
        .evaluate((el) => getComputedStyle(el).gridAutoFlow);
      expect(flow, `${width}px must not scroll sideways`).not.toContain("column");
      const over = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      );
      expect(over).toBeLessThanOrEqual(0);
    }
  });

  test("the chapters are an ordered list in both directions", async ({ page }) => {
    for (const locale of ["en", "ar"]) {
      await page.setViewportSize({ width: 390, height: 800 });
      await page.goto(`/${locale}/what-is-marvel`);
      // The order IS the information; it survives with no stylesheet.
      await expect(page.locator("ol.what-journey > li")).toHaveCount(5);
      const over = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      );
      expect(over, `${locale} overflows`).toBeLessThanOrEqual(0);
    }
  });
});

/**
 * THE NAV FOLDS INTO THE SETTINGS, AND EXACTLY ONE COPY IS EVER LIVE.
 *
 * Below 832px the five titles no longer share a line with the wordmark and the
 * controls, so they move into the settings disclosure. Both copies are in the
 * markup and CSS chooses — which is the right mechanism, and also the one that
 * fails silently: a rule edited above this breakpoint could leave both visible
 * (five links twice in the tab order) or neither (no navigation at all), and
 * the page would still build, still render, still pass every other test.
 */
test.describe("the nav fold", () => {
  const width = (w: number) => ({ width: w, height: 800 });

  for (const locale of ["en", "ar"]) {
    test(`${locale}: wide keeps the bar, narrow moves it into the settings`, async ({
      page,
    }) => {
      await page.setViewportSize(width(1200));
      await page.goto(`/${locale}/projects`);

      const bar = page.locator(".site-nav a");
      const panel = page.locator(".settings-nav a");

      /* Wide: the bar has them, and nothing was added to the disclosure. */
      await expect(bar.first()).toBeVisible();
      /**
       * `expect.poll`, NOT a one-shot `evaluateAll`.
       *
       * `setViewportSize` resolves before the renderer has necessarily
       * re-evaluated the media query and re-laid out, so reading visibility
       * once races the resize — this test failed on a different locale each
       * run until it retried. Playwright's own visibility assertions
       * auto-wait; a bare `evaluate` does not, and that difference is the
       * whole bug.
       */
      await expect
        .poll(() => panel.evaluateAll((els) => els.filter((e) => e.checkVisibility()).length))
        .toBe(0);

      /* Narrow: the bar's copy is gone from the accessibility tree entirely,
         not merely painted over — `display: none`, so `checkVisibility` is
         the right question and `getBoundingClientRect` would not be. */
      await page.setViewportSize(width(700));
      await expect
        .poll(() => bar.evaluateAll((els) => els.filter((e) => e.checkVisibility()).length))
        .toBe(0);

      await page.locator("details.settings > summary").click();
      await expect(panel.first()).toBeVisible();
      await expect(panel).toHaveCount(5);

      /* And it is no longer called Settings. Narrow, this control holds the
         five sections of the site, and nobody looks for Characters under
         Settings. The accessible name is the visible label. */
      /* `innerText`, not `toHaveText`. Both labels are in the markup and CSS
         shows one, so `textContent` reads "SettingsMenu" — the hidden word
         included. `innerText` is rendered text, which is the only kind a
         reader or a screen reader ever gets. */
      const shown = await page
        .locator("details.settings > summary")
        .innerText();
      expect(shown.toLowerCase()).not.toContain("settings");
      expect(shown.trim().length).toBeGreaterThan(0);

      /* Titles, then language, theme, spoilers, versions — in that order. */
      const order = await page
        .locator(".settings-panel > *")
        .evaluateAll((els) =>
          els
            .filter((e) => e.checkVisibility())
            /* The reset borrows the spoiler toggle's look, so its first class
               is the toggle's. Its own name is the one that tells them apart. */
            .map((e) =>
              e.classList.contains("version-reset") ? "version-reset" : e.className.split(" ")[0],
            ),
        );
      /* Sections, a heading that separates them from the switches, then
         language, theme, spoilers, and the versions reset. The heading is part
         of the contract: `nav-hierarchy` says primary navigation and settings must not read as
         one undifferentiated stack. */
      expect(order).toEqual([
        "settings-nav",
        "settings-group-label",
        "locale-switch",
        "theme-switch",
        "shield-toggle",
        "version-reset",
      ]);

      /* Still a 44px target, which a link in a dropdown loses by default. */
      const heights = await panel.evaluateAll((els) =>
        els.map((e) => e.getBoundingClientRect().height),
      );
      /* Rounded: `min-block-size: 2.75rem` resolves to 43.99998px on some
         zoom levels, and a twenty-thousandth of a pixel is float noise, not a
         tap target that is too small. */
      for (const h of heights) expect(Math.round(h)).toBeGreaterThanOrEqual(44);
    });
  }
});

/**
 * THE SPINE DRAWS IN PROPORTION TO THE SPINE.
 *
 * `.thread-progress` is shared by the path pages and the saga timeline, and it
 * used to take its timeline from `scroll(root block)` on both. That is right
 * for a path — thread and page are the same length — and wrong here, where the
 * rail spans every saga and the document completes long before the reader does.
 * It filled almost at once and then held, which reads as a static red bar.
 *
 * A regression would look exactly like that again, and nothing else would fail:
 * the line is present, the page builds, every other test passes. So this
 * measures the one thing that actually broke — that the red grows as you
 * scroll, roughly linearly, rather than being full at the top.
 *
 * The red is a clip sized by script now (hand-rail.tsx), in every browser, so
 * its height is what is read. The dash offset this used to read is switched off
 * once the curve is in, and sat at 0 however far the page had scrolled.
 */
test.describe("the saga spine", () => {
  test("draws against its own extent, not the document", async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.goto("/en/universes/mcu/release/timeline");

    const clip = page.locator(".saga-rail[data-hand] .thread-tip-clip");
    await expect(clip).toBeAttached();

    /** How much of the line is red, from 0 to 1. */
    const drawnAt = async (frac: number) => {
      /* `behavior: instant` because the document now scrolls smoothly, and a
         smooth scroll is still in flight when the measurement runs — the test
         was reading a position the page was on its way through. */
      await page.evaluate((f) => {
        window.scrollTo({
          top: (document.body.scrollHeight - innerHeight) * f,
          behavior: "instant",
        });
      }, frac);
      await page.waitForTimeout(220);
      return clip.evaluate((el) => new DOMMatrix(getComputedStyle(el).transform).d);
    };

    const top = await drawnAt(0);
    const mid = await drawnAt(0.5);
    const end = await drawnAt(1);

    /* Undrawn at the top, half drawn in the middle, complete at the bottom.
       The root-scroller bug put `top` near one — already full before the
       reader had moved. */
    expect(top).toBeLessThan(0.2);
    expect(mid).toBeGreaterThan(0.3);
    expect(mid).toBeLessThan(0.7);
    expect(end).toBeGreaterThan(0.95);
  });
});
