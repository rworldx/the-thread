"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { SafeImage } from "@/app/components/safe-image";

export interface JumpItem {
  /** The id of the section's h2. Every section here is labelled by its h2. */
  id: string;
  label: string;
  /** A count worth knowing before the tap: 38 cast, 12 characters. */
  /** Unused: tabs carry no counts (they read as noise beside every label). */
  n?: number;
}

/** What this page is about, for the "you are here" strip under the bar. */
export interface Here {
  name: string;
  lang: string;
  /** Image candidates, smallest useful size first. */
  image?: string[];
}

export interface ViewOption {
  /** The id of the server-rendered wrapper this option shows. */
  id: string;
  label: string;
  /** Several wrappers at once, for an "All" option: these ids, not `id`. */
  shows?: string[];
  /** Unused: tabs carry no counts (they read as noise beside every label). */
  n?: number;
}

/**
 * TWO TABS AND A SWITCH, ON ONE PAGE.
 *
 * A project page was one long scroll: ninety titles of order before the cast
 * and the characters. It is now two tabs, the ORDER and the DETAILS, and the
 * order itself is one view at a time: the essentials first, the full order a
 * tap away, and the one step back for a reader who only wants that.
 *
 * Every panel is in the HTML. The ones not showing carry
 * `hidden="until-found"`, so find-in-page and search engines still see the
 * whole page, and a find that lands in a hidden panel opens it (the
 * `beforematch` event below). Without JavaScript the first tab and the
 * default view are what the reader gets, and every in-page link still works.
 *
 * WHICH TAB AND VIEW IS OPEN LIVES IN THE HISTORY ENTRY (`history.state`),
 * merged beside Next's own keys. Back to this page reopens what the reader
 * had open, at the same scroll position; a fresh visit opens the defaults.
 */

type State = { tab: string; view: string };
const KEY = "__threadViews";

let state: State = { tab: "", view: "" };
let defaults: State = { tab: "", view: "" };
const listeners = new Set<() => void>();
const subscribe = (fn: () => void) => {
  listeners.add(fn);
  return () => listeners.delete(fn);
};

function show(id: string, on: boolean) {
  const el = document.getElementById(id);
  if (!el) return;
  if (on) el.removeAttribute("hidden");
  else el.setAttribute("hidden", "until-found");
}

/* An option that shows several wrappers ("All"), by option id. */
let SHOWS: Record<string, string[]> = {};

function apply(
  next: State,
  tabs: readonly string[],
  views: readonly string[],
  remember = true,
) {
  state = next;
  const shown = SHOWS[next.view] ?? [next.view];
  for (const id of tabs) show(id, id === next.tab);
  for (const id of views) show(id, shown.includes(id));
  if (remember) {
    window.history.replaceState({ ...window.history.state, [KEY]: next }, "");
  }
  listeners.forEach((fn) => fn());
}

/* Ids registered by the components on this page, for `apply`. */
let TABS: string[] = [];
let VIEWS: string[] = [];

const set = (patch: Partial<State>) =>
  apply({ ...state, ...patch }, TABS, VIEWS);

/** Open whichever tab and view contain this element, then report if it moved. */
function reveal(el: Element): boolean {
  const tab = TABS.find((id) => document.getElementById(id)?.contains(el));
  const view = VIEWS.find((id) => document.getElementById(id)?.contains(el));
  const next = { tab: tab ?? state.tab, view: view ?? state.view };
  if (next.tab === state.tab && next.view === state.view) return false;
  apply(next, TABS, VIEWS);
  return true;
}

const reduce = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Bring the top of the open panels to just under the bar, if the reader is
 *  below it: a switch made at the foot of a long list should not leave them
 *  staring at the foot of a short one. */
function toPanels(bar: HTMLElement | null) {
  const first = document.getElementById(TABS[0] ?? "");
  const host = first?.parentElement;
  if (!bar || !host) return;
  const top = (
    document.getElementById(state.tab) ?? first
  ).getBoundingClientRect().top;
  const line = bar.getBoundingClientRect().bottom;
  if (top < line) {
    window.scrollTo({
      top: window.scrollY + top - line,
      behavior: "instant" as ScrollBehavior,
    });
  }
}

export function PageJump({
  tabs,
  items,
  label,
  views,
  defaultView,
  viewOptions,
  viewLabel,
  viewsFor,
  here,
  topLabel,
}: {
  /** [order, details]: the panel ids and their labels. */
  tabs: ViewOption[];
  /** Section links, shown while the DETAILS tab is open. */
  items: JumpItem[];
  label: string;
  /** Every order view's id, so the bar can restore and reveal them. */
  views: string[];
  defaultView: string;
  /** The order's views, shown as the bar's second row while ORDER is open. */
  viewOptions?: ViewOption[];
  viewLabel?: string;
  /** The tab whose second row holds `viewOptions`. The first tab by default. */
  viewsFor?: string;
  /** Shown under the bar once the page's own heading has scrolled away. */
  here?: Here;
  /** The name row's action, read out: it takes the reader back to the top. */
  topLabel?: string;
}) {
  const viewTab = viewsFor ?? tabs[0]!.id;
  const bar = useRef<HTMLElement>(null);
  const view = useSyncExternalStore(
    subscribe,
    () => state.view || defaults.view || defaultView,
    () => defaultView,
  );
  const [active, setActive] = useState<string | null>(null);
  const current = useSyncExternalStore(
    subscribe,
    () => state.tab || tabs[0]!.id,
    () => tabs[0]!.id,
  );

  /* Register, restore this history entry's choice, and follow every in-page
     link and every find-in-page into whatever panel holds its target. */
  useEffect(() => {
    TABS = tabs.map((x) => x.id);
    VIEWS = views;
    SHOWS = Object.fromEntries(
      (viewOptions ?? []).filter((x) => x.shows).map((x) => [x.id, x.shows!]),
    );
    defaults = { tab: tabs[0]!.id, view: defaultView };
    const saved = window.history.state?.[KEY] as State | undefined;
    const valid =
      saved &&
      TABS.includes(saved.tab) &&
      VIEWS.concat("", Object.keys(SHOWS)).includes(saved.view)
        ? saved
        : null;
    apply(valid ?? defaults, TABS, VIEWS, false);
    const hashed = location.hash
      ? document.getElementById(decodeURIComponent(location.hash.slice(1)))
      : null;
    if (hashed && reveal(hashed)) hashed.scrollIntoView({ block: "start" });

    const onClick = (e: MouseEvent) => {
      if (
        e.defaultPrevented ||
        e.button !== 0 ||
        e.metaKey ||
        e.ctrlKey ||
        e.shiftKey ||
        e.altKey
      )
        return;
      const a = (e.target as Element).closest?.('a[href^="#"]');
      if (!a) return;
      const target = document.getElementById(
        decodeURIComponent(a.getAttribute("href")!.slice(1)),
      );
      if (!target || !reveal(target)) return;
      /* The target was hidden a moment ago; the browser's own jump measured
         it at zero. Do the jump ourselves, now that it has a place. */
      e.preventDefault();
      target.scrollIntoView({
        behavior: reduce() ? "auto" : "smooth",
        block: "start",
      });
      window.history.replaceState(
        window.history.state,
        "",
        a.getAttribute("href")!,
      );
    };
    const onMatch = (e: Event) => reveal(e.target as Element);
    document.addEventListener("click", onClick);
    document.addEventListener("beforematch", onMatch, true);
    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("beforematch", onMatch, true);
    };
  }, [tabs, views, defaultView, viewOptions]);

  /* YOU ARE HERE. Once the page's h1 has gone up under the bar, the bar says
     whose page this is: ninety titles into an order, or three screens into a
     character's appearances, the hero is long gone and nothing else on
     screen names the page. One rect on a frame where the page scrolled. */
  const [away, setAway] = useState(false);
  useEffect(() => {
    if (!here) return;
    const h1 = document.querySelector("main h1");
    if (!h1) return;
    let frame = 0;
    const measure = () => {
      frame = 0;
      const el = bar.current;
      if (!el) return;
      const box = el.getBoundingClientRect();
      /* Only while the bar is stuck: before that it sits under the hero,
         below the h1, and the h1 is on screen anyway. */
      const stuck = box.top <= parseFloat(getComputedStyle(el).top) + 1;
      const gone = stuck && h1.getBoundingClientRect().bottom < box.bottom;
      setAway((prev) => (prev === gone ? prev : gone));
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
  }, [here]);

  /* The section in view, for the details tab's links. One rect per section on
     a frame where the page scrolled; nothing written unless it changed. */
  useEffect(() => {
    if (current !== tabs[1]?.id) {
      setActive(null);
      return;
    }
    const heads = items
      .map((x) => document.getElementById(x.id))
      .filter((h): h is HTMLElement => h !== null);
    if (heads.length === 0) return;
    let frame = 0;
    const measure = () => {
      frame = 0;
      const box = bar.current?.getBoundingClientRect();
      const under = box?.bottom ?? 0;
      const line = under + Math.max(32, (window.innerHeight - under) * 0.3);
      const stuck =
        box !== undefined &&
        box.top <= parseFloat(getComputedStyle(bar.current!).top) + 1;
      let now: string | null = null;
      for (const h of heads) {
        if ((h.closest("section") ?? h).getBoundingClientRect().top <= line)
          now = h.id;
      }
      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 2
      ) {
        now = heads.at(-1)!.id;
      }
      if (!stuck) now = null;
      setActive((prev) => (prev === now ? prev : now));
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
  }, [items, current, tabs]);

  /* SAY WHICH WAY THERE IS MORE. The strip fades only at an edge that has
     links past it, so a pill cut by the edge reads as "more this way" and the
     first pill is never dimmed when there is nothing before it. Works in both
     directions: in RTL scrollLeft runs negative, so only its size counts. */
  const showLinks = current === tabs[1]?.id && items.length > 0;
  useEffect(() => {
    const strip = bar.current?.querySelector<HTMLElement>(".page-links-strip");
    if (!strip) return;
    const edges = () => {
      const max = strip.scrollWidth - strip.clientWidth;
      const at = Math.abs(strip.scrollLeft);
      strip.toggleAttribute("data-more-start", at > 1);
      strip.toggleAttribute("data-more-end", max - at > 1);
    };
    edges();
    strip.addEventListener("scroll", edges, { passive: true });
    window.addEventListener("resize", edges, { passive: true });
    return () => {
      strip.removeEventListener("scroll", edges);
      window.removeEventListener("resize", edges);
    };
  }, [showLinks]);

  /* Keep the current link inside the bar's visible strip on a phone. */
  useEffect(() => {
    const nav = bar.current;
    if (!nav || !active) return;
    const strip = nav.querySelector<HTMLElement>(".page-links-strip");
    const link = nav.querySelector<HTMLElement>(
      `a[href="#${CSS.escape(active)}"]`,
    );
    if (!strip || !link) return;
    const s = strip.getBoundingClientRect();
    const l = link.getBoundingClientRect();
    if (l.left >= s.left && l.right <= s.right) return;
    strip.scrollBy({
      left: l.left - s.left - (s.width - l.width) / 2,
      behavior: reduce() ? "auto" : "smooth",
    });
  }, [active]);

  const choose = (id: string) => {
    if (id === state.tab) return;
    set({ tab: id });
    toPanels(bar.current);
  };

  return (
    <nav
      className="page-jump"
      aria-label={label}
      ref={bar}
      data-links={
        (current === tabs[1]?.id && items.length > 0) ||
        (current === viewTab && (viewOptions?.length ?? 0) > 1) ||
        undefined
      }
    >
      {/* THE PAGE'S NAME, over the tabs on a phone and beside them on a wide
          screen. A press goes back to the top, as a phone's navigation-bar
          title does. Only in the tree while it shows, so it is never a
          focus stop the reader cannot see. */}
      {here && (
        <button
          type="button"
          className="page-here"
          data-shown={away || undefined}
          aria-label={topLabel ? `${topLabel}: ${here.name}` : here.name}
          tabIndex={away ? 0 : -1}
          onClick={() =>
            window.scrollTo({
              top: 0,
              behavior: reduce() ? "auto" : "smooth",
            })
          }
        >
          {here.image && here.image.length > 0 && (
            <SafeImage
              plain
              className="page-here-art"
              sources={here.image}
              alt=""
              width={24}
              height={36}
              loading="lazy"
              decoding="async"
            />
          )}
          <bdi lang={here.lang} className="page-here-name">
            {here.name}
          </bdi>
        </button>
      )}
      {/* TWO ROWS, NOT ONE LINE. The tabs and the details' section links
          used to share one sideways-scrolling line, so on a phone scrolling
          to "Where to watch" pushed "Order" off the screen and cut labels in
          half. The tabs now hold their row and never move; the links get a
          row of their own, under them, only while Details is open. */}
      <div className="page-tabs" role="tablist">
        {tabs.map((x, i) => (
          <button
            key={x.id}
            type="button"
            role="tab"
            id={`${x.id}-tab`}
            aria-controls={x.id}
            aria-selected={current === x.id}
            tabIndex={current === x.id ? 0 : -1}
            className="page-tab"
            onClick={() => choose(x.id)}
            onKeyDown={(e) => {
              /* Arrow keys move between tabs, the WAI-ARIA tabs pattern.
                   Left and right follow the reading direction. */
              const rtl = getComputedStyle(e.currentTarget).direction === "rtl";
              const step =
                e.key === "ArrowRight"
                  ? rtl
                    ? -1
                    : 1
                  : e.key === "ArrowLeft"
                    ? rtl
                      ? 1
                      : -1
                    : 0;
              if (!step) return;
              e.preventDefault();
              const next = tabs[(i + step + tabs.length) % tabs.length];
              choose(next!.id);
              document.getElementById(`${next!.id}-tab`)?.focus();
            }}
          >
            <span className="page-jump-label">{x.label}</span>
          </button>
        ))}
      </div>
      {/* THE ORDER'S OWN ROW. Essentials / Full order used to sit in the page
          and scroll away with it, while About's section links rode in this
          bar. Both tabs now keep their second level here, under the tabs,
          stuck to them. A radio group: exactly one view is always open. */}
      {current === viewTab && viewOptions && viewOptions.length > 1 && (
        <div className="page-links-strip">
          <div className="page-links" role="radiogroup" aria-label={viewLabel}>
            {viewOptions.map((x, i) => (
              <button
                key={x.id}
                type="button"
                role="radio"
                className="page-view"
                aria-checked={view === x.id}
                tabIndex={view === x.id ? 0 : -1}
                onClick={() => {
                  if (view === x.id) return;
                  set({ view: x.id });
                  toPanels(bar.current);
                }}
                onKeyDown={(e) => {
                  const rtl =
                    getComputedStyle(e.currentTarget).direction === "rtl";
                  const fwd = e.key === (rtl ? "ArrowLeft" : "ArrowRight");
                  const back = e.key === (rtl ? "ArrowRight" : "ArrowLeft");
                  if (!fwd && !back) return;
                  e.preventDefault();
                  const n = viewOptions.length;
                  const next = viewOptions[(i + (fwd ? 1 : -1) + n) % n]!;
                  set({ view: next.id });
                  toPanels(bar.current);
                  (
                    e.currentTarget.parentElement?.children[
                      viewOptions.indexOf(next)
                    ] as HTMLElement | undefined
                  )?.focus();
                }}
              >
                <span className="page-jump-label">{x.label}</span>
              </button>
            ))}
          </div>
        </div>
      )}
      {current === tabs[1]?.id && items.length > 0 && (
        <div className="page-links-strip">
          <ol className="page-links" role="list">
            {items.map((x) => (
              <li key={x.id}>
                <a
                  href={`#${x.id}`}
                  aria-current={active === x.id ? "location" : undefined}
                  onClick={(e) => {
                    if (
                      e.metaKey ||
                      e.ctrlKey ||
                      e.shiftKey ||
                      e.altKey ||
                      e.button !== 0
                    )
                      return;
                    const head = document.getElementById(x.id);
                    if (!head) return;
                    e.preventDefault();
                    head.scrollIntoView({
                      behavior: reduce() ? "auto" : "smooth",
                      block: "start",
                    });
                    if (!head.hasAttribute("tabindex"))
                      head.setAttribute("tabindex", "-1");
                    head.focus({ preventScroll: true });
                    /* Replace, never push: Back leaves the page, as it should. */
                    window.history.replaceState(
                      window.history.state,
                      "",
                      `#${x.id}`,
                    );
                    setActive(x.id);
                  }}
                >
                  <span className="page-jump-label">{x.label}</span>
                </a>
              </li>
            ))}
          </ol>
        </div>
      )}
    </nav>
  );
}

/**
 * The order's own switch: essentials, full order, one step back. A radio
 * group in look and in semantics, since exactly one is always chosen.
 */
export function OrderSwitch({
  options,
  label,
}: {
  options: ViewOption[];
  label: string;
}) {
  const view = useSyncExternalStore(
    subscribe,
    () => state.view || defaults.view || options[0]!.id,
    () => options[0]!.id,
  );
  return (
    <div className="order-switch" role="radiogroup" aria-label={label}>
      {options.map((x) => (
        <label key={x.id} className="order-option">
          <input
            type="radio"
            name="order-view"
            value={x.id}
            checked={view === x.id}
            onChange={() => {
              set({ view: x.id });
              toPanels(document.querySelector<HTMLElement>(".page-jump"));
            }}
          />
          <span className="page-jump-label">{x.label}</span>
        </label>
      ))}
    </div>
  );
}
