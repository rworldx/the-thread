"use client";

import { useEffect } from "react";

/**
 * ON A PHONE, THE HEADER STEPS ASIDE WHILE YOU READ.
 *
 * A title page stacks two sticky bars: the site header and the page's own
 * tabs, which are two rows while About is open. Together they held a fifth
 * of a 390 × 844 screen for the whole scroll. Scrolling down is reading, so
 * the header slides up out of the way and the tabs take the top; scrolling
 * up is looking for something, so it comes straight back. The browser apps
 * and every reading app on a phone do the same.
 *
 * Only on narrow screens and only on pages with the tab bar, so nothing
 * else changes. It never hides while a header menu is open, and it is back
 * whenever the reader is near the top.
 */
export function HeadAutoHide() {
  useEffect(() => {
    const narrow = window.matchMedia("(max-width: 47.99rem)");
    const root = document.documentElement;
    let last = window.scrollY;
    let frame = 0;

    const set = (away: boolean) => {
      if (root.hasAttribute("data-head-away") !== away) {
        root.toggleAttribute("data-head-away", away);
      }
    };

    const tick = () => {
      frame = 0;
      const y = window.scrollY;
      const delta = y - last;
      const menuOpen = document.querySelector(
        ".site-head [open], .site-head [aria-expanded='true']",
      );
      /* Only once the page's name is ready to take the header's place: it
         shows when the hero's h1 has gone up under the tab bar. Hiding the
         header any earlier left the reader with no name at the top at all. */
      const named = document.querySelector(".page-here[data-shown]");
      if (!narrow.matches || !named || menuOpen || y < 120) {
        set(false);
      } else if (delta > 8) {
        set(true);
      } else if (delta < -8) {
        set(false);
      }
      if (Math.abs(delta) > 8 || y < 120) last = y;
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(tick);
    };
    // Keyboard focus landing in the header brings it back, so a Tab never
    // reaches a link the reader cannot see.
    const onFocus = (e: FocusEvent) => {
      if ((e.target as Element | null)?.closest?.(".site-head")) set(false);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("focusin", onFocus);
    narrow.addEventListener("change", tick);
    return () => {
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("focusin", onFocus);
      narrow.removeEventListener("change", tick);
      if (frame) cancelAnimationFrame(frame);
      root.removeAttribute("data-head-away");
    };
  }, []);
  return null;
}
