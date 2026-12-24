import { expect, type Page } from "@playwright/test";

/**
 * A PATH PAGE HOLDS TWO THREADS, ONE SHOWING.
 *
 * Where an editor picked the essentials, the page renders them and the full
 * order as two views and hides one with `hidden="until-found"`. Its panels stay
 * in the DOM without being laid out, so a bare `.thread-panel` query mixes a
 * list on screen with one that has no geometry. A test about the thread says
 * which view it means, and opens it first.
 */
export const VIEWS = ["#view-essentials", "#view-full"] as const;
export type View = (typeof VIEWS)[number];

/** Open a view the way a reader does, and wait until its line is drawn. */
export async function openView(page: Page, view: View): Promise<void> {
  const wrap = page.locator(view);
  /* Retried, because the switch does nothing until the page has hydrated.
     Choosing the view that is already open is a no-op, so a second press can
     never undo the first. */
  await expect(async () => {
    if ((await wrap.getAttribute("hidden")) !== null) {
      await page.locator(".page-jump .page-view").nth(VIEWS.indexOf(view)).click();
    }
    await expect(wrap).not.toHaveAttribute("hidden", /.*/, { timeout: 500 });
  }).toPass();
  await expect(page.locator(`${view} .thread-rail[data-hand]`)).toBeAttached();
}

export interface Station {
  id: string;
  /** The node's centre, in viewport pixels. */
  x: number;
  /** Where the drawn line is at the node's own height. */
  line: number;
}

/**
 * Every node in a view, and where the drawn line passes it.
 *
 * The rail used to be a 4px strip, so its box WAS the line. It is now a curve
 * inside an SVG as wide as the thread, and the box says nothing about where the
 * ink is. So the curve itself is asked, at each node's height.
 */
export async function stations(page: Page, view: string): Promise<Station[]> {
  return page.evaluate((sel) => {
    const root = document.querySelector(sel)!;
    const track = root.querySelector<SVGPathElement>(
      ".thread-rail[data-hand] path.thread-track",
    )!;
    const m = track.getScreenCTM()!;
    const total = track.getTotalLength();
    /* The line only ever runs downwards, so its height is searchable. */
    const lineAt = (y: number) => {
      let lo = 0;
      let hi = total;
      for (let i = 0; i < 24; i += 1) {
        const mid = (lo + hi) / 2;
        if (track.getPointAtLength(mid).y * m.d + m.f < y) lo = mid;
        else hi = mid;
      }
      return track.getPointAtLength(lo).x * m.a + m.e;
    };
    return [...root.querySelectorAll(".thread-panel")].map((el) => {
      // PHYSICAL left/marginLeft, not the logical pair. `insetInlineStart`
      // is measured from the RIGHT edge in RTL, so adding it to rect.left
      // reports the node ~318px adrift on a layout that is actually correct.
      // The resolved physical values are direction-agnostic.
      const s = getComputedStyle(el, "::before");
      const box = el.getBoundingClientRect();
      const x =
        box.left + parseFloat(s.left) + parseFloat(s.marginLeft || "0") + parseFloat(s.width) / 2;
      const y =
        box.top + parseFloat(s.top) + parseFloat(s.marginTop || "0") + parseFloat(s.height) / 2;
      return {
        id: el.getAttribute("data-target") ? "target" : (el.textContent ?? "").slice(0, 24),
        x,
        line: lineAt(y),
      };
    });
  }, view);
}

/** The nodes that are out of line with the rest, or that the line misses. */
export function offTheLine(all: Station[]): { id: string; node: number; line: number }[] {
  const xs = all.map((s) => s.x).sort((a, b) => a - b);
  const x = xs[Math.floor(xs.length / 2)]!;
  return all
    .map((s) => ({ id: s.id, node: +(s.x - x).toFixed(1), line: +(s.line - s.x).toFixed(1) }))
    .filter((s) => Math.abs(s.node) > 0.6 || Math.abs(s.line) > 1);
}
