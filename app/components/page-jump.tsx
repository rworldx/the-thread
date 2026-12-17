"use client";

import { useEffect, useRef, useState } from "react";

export interface JumpItem {
  /** The id of the section's h2. Every section here is labelled by its h2. */
  id: string;
  label: string;
  /** A count worth knowing before the tap: 90 titles, 12 characters. */
  n?: number;
}

/**
 * ON THIS PAGE — one bar of links to the sections a project page has.
 *
 * A path to Doomsday lists ninety titles before the cast and the characters,
 * and those were only reachable by scrolling past every one of them. Tabs
 * would have hidden the sections from find-in-page and from search, and lost
 * the reader's place on Back. A bar keeps one page and makes every section
 * one tap away.
 *
 * WITHOUT JAVASCRIPT these are plain fragment links and work as they are.
 * With it, three things change, each for a reason:
 *
 *   - The jump REPLACES the history entry instead of pushing one. A fragment
 *     link pushes, so after three taps Back walked up and down this page
 *     instead of leaving it, which is not what Back means to anyone.
 *   - Focus moves to the section heading (without a second scroll), so a
 *     keyboard or screen-reader user carries on from where they landed.
 *   - The link for the section in view is marked `aria-current`, and the bar
 *     scrolls itself so that link stays visible on a phone.
 *
 * Reading positions is one rect per section on a frame where the page
 * scrolled, and nothing is written unless the section changed, so the scroll
 * itself never waits on this.
 */
export function PageJump({ items, label }: { items: JumpItem[]; label: string }) {
  const [active, setActive] = useState<string | null>(null);
  const bar = useRef<HTMLElement>(null);

  useEffect(() => {
    const heads = items
      .map((x) => document.getElementById(x.id))
      .filter((h): h is HTMLElement => h !== null);
    if (heads.length === 0) return;

    let frame = 0;
    const measure = () => {
      frame = 0;
      const box = bar.current?.getBoundingClientRect();
      /* A section is current once its top passes a line 30% down the space
         under the bar: a jump parks the heading just below the bar, well
         past it, and a section the reader is merely approaching does not
         light early. */
      const under = box?.bottom ?? 0;
      const line = under + Math.max(32, (window.innerHeight - under) * 0.3);
      let current: string | null = null;
      /* Above the fold the bar is still in the flow, under the header block,
         and the reader is in none of its sections yet. */
      const stuck = box !== undefined && box.top <= parseFloat(getComputedStyle(bar.current!).top) + 1;
      for (const h of heads) {
        const section = h.closest("section") ?? h;
        if (section.getBoundingClientRect().top <= line) current = h.id;
      }
      /* At the very foot of the page the last short sections can never reach
         the line; the last one wins there, or its link could never light. */
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
        current = heads.at(-1)!.id;
      }
      if (!stuck) current = null;
      setActive((prev) => (prev === current ? prev : current));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [items]);

  /* Keep the current link inside the bar's own visible strip on a phone.
     Scrolls the BAR, never the page. */
  useEffect(() => {
    const nav = bar.current;
    if (!nav || !active) return;
    const strip = nav.querySelector<HTMLElement>(".page-jump-list");
    const link = nav.querySelector<HTMLElement>(`a[href="#${CSS.escape(active)}"]`);
    if (!strip || !link) return;
    const s = strip.getBoundingClientRect();
    const l = link.getBoundingClientRect();
    if (l.left >= s.left && l.right <= s.right) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    strip.scrollBy({
      left: l.left - s.left - (s.width - l.width) / 2,
      behavior: reduce ? "auto" : "smooth",
    });
  }, [active]);

  return (
    <nav className="page-jump" aria-label={label} ref={bar}>
      <ol className="page-jump-list" role="list">
        {items.map((x) => (
          <li key={x.id}>
            <a
              href={`#${x.id}`}
              aria-current={active === x.id ? "location" : undefined}
              onClick={(e) => {
                if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                const head = document.getElementById(x.id);
                if (!head) return;
                e.preventDefault();
                const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
                /* scroll-margin on the heading already allows for the header
                   and this bar, so the browser computes the stop. */
                head.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
                if (!head.hasAttribute("tabindex")) head.setAttribute("tabindex", "-1");
                head.focus({ preventScroll: true });
                /* Next keeps its router state in history.state: carried over,
                   or Back to this entry would reload the page. */
                window.history.replaceState(window.history.state, "", `#${x.id}`);
                setActive(x.id);
              }}
            >
              <span className="page-jump-label">{x.label}</span>
              {x.n !== undefined && (
                <span className="page-jump-n tabular">
                  {x.n}
                </span>
              )}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
