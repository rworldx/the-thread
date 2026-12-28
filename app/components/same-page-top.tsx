"use client";

import { useEffect } from "react";

/**
 * A LINK TO THE PAGE YOU ARE ON TAKES YOU TO ITS TOP.
 *
 * Next's `<Link>` keeps the scroll position when the page it leads to is
 * already on screen, so pressing Characters halfway down Characters did
 * nothing at all. Every link in the header and the footer is covered here.
 *
 * NOTHING ELSE CHANGES: the navigation is cancelled, not repeated, so the
 * filters a reader has picked stay picked and match the address bar. A click
 * that opens a new tab, and a link carrying a query or a fragment, are left
 * alone.
 *
 * On `window`, in the capture phase, to be ahead of the link's own handler,
 * which stands down once the default is prevented.
 */
export function SamePageTop() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0) return;
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      if (!(e.target instanceof Element)) return;
      const a = e.target.closest<HTMLAnchorElement>(
        ".site-head a[href], body > footer a[href]",
      );
      if (!a || a.target || a.search || a.hash) return;
      if (a.origin !== location.origin || a.pathname !== location.pathname) return;
      e.preventDefault();
      const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      window.scrollTo({ top: 0, behavior: still ? "instant" : "smooth" });
    };
    window.addEventListener("click", onClick, true);
    return () => window.removeEventListener("click", onClick, true);
  }, []);
  return null;
}
