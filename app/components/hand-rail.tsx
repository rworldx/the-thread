"use client";

import { useEffect, useId, useRef, useState } from "react";

/**
 * THE THREAD, DRAWN BY HAND.
 *
 * The rail was a ruled line, which said "list". A thread is not ruled: it
 * hangs, it drifts a little to one side and comes back. So once the page is
 * measured, the straight line is swapped for one curve that wanders between
 * the stations and passes exactly through the centre of every one of them.
 * The stations stay where they were; only the line between them changes.
 *
 * WHY IT HAS TO BE MEASURED. The stations are each row's `::before`, placed
 * by CSS at a height that depends on the row's content, the font and the
 * width. A curve drawn in a fixed viewBox would miss them the first time a
 * title wrapped. Reading the stations' used positions is the only way to
 * thread through them at every width, in both directions of text.
 *
 * WHY IT STAYS STILL BETWEEN RESIZES. The wobble comes from a seeded random
 * per station, not `Math.random`, so a resize, a ticked title or a hidden row
 * moves the curve with the layout instead of redrawing a different line.
 *
 * NO JAVASCRIPT, NO CURVE. The server renders the old straight rail, so
 * without the script (or before it runs) the thread is complete and correct,
 * only ruled. Decoration, `aria-hidden`, never the information.
 */

const ROWS = ":scope > ol .thread-panel, :scope > ol .saga-row";

interface Pt {
  x: number;
  y: number;
}

/** mulberry32: a small seeded generator, so each station's lean is fixed. */
function seeded(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Where each visible station's centre is, in the wrap's own pixels.
 *
 *  `stop` is where the watched line ends, and it follows THE ORDER, not the
 *  ticks: the line runs through every title watched in an unbroken run from
 *  the top and stops before the first one still to watch. Loki S1 ticked,
 *  Logan not, Loki S2 ticked: the line ends at Loki S1, because Logan still
 *  has to be seen before S2 makes sense. Optional titles never break the run.
 *
 *  `null` means nothing is ticked at all, and the line follows the reader. */
function stations(wrap: HTMLElement): { pts: Pt[]; stop: number | null } {
  const out: Pt[] = [];
  const rows = [...wrap.querySelectorAll<HTMLElement>(ROWS)];
  const seen = rows.map(
    (row) => row.querySelector('input[type="checkbox"]:checked') !== null,
  );
  /* The first title the reader still has to watch. */
  let next = rows.findIndex(
    (row, i) => !seen[i] && row.dataset.optional !== "true",
  );
  if (next === -1) next = rows.length;
  const any = seen.some(Boolean);
  let stop: number | null = any ? 0 : null;
  let before = 0; // the last station drawn before `next`
  for (const [i, row] of rows.entries()) {
    if (row.offsetParent === null) continue; // hidden by "Hide watched"
    const cs = getComputedStyle(row, "::before");
    const left = parseFloat(cs.left);
    const top = parseFloat(cs.top);
    if (Number.isNaN(left) || Number.isNaN(top)) continue;
    let x = left + parseFloat(cs.marginLeft) + parseFloat(cs.width) / 2;
    let y = top + parseFloat(cs.marginTop) + parseFloat(cs.height) / 2;
    /* offsetLeft/Top are relative to the nearest positioned ancestor; walk
       up to the wrap, since rows sit inside nested lists on the timeline. */
    for (
      let el: HTMLElement | null = row;
      el && el !== wrap;
      el = el.offsetParent as HTMLElement | null
    ) {
      x += el.offsetLeft;
      y += el.offsetTop;
    }
    out.push({ x, y });
    if (!any) continue;
    if (i < next) {
      before = y;
      stop = y;
    } else if (i === next && rows[next - 1]?.offsetParent === null) {
      /* "Hide watched" folded the run away: end halfway to the title the
         reader picks up at, so the line still points at it. */
      stop = before + (y - before) / 2;
    }
  }
  return { pts: out, stop };
}

/**
 * One cubic per gap. Each station gets a small lean (its tangent), and each
 * gap bows by however far the two leans pull it, capped so the line never
 * wanders into the cards. Leaning the same way makes an S, opposite ways a
 * C: the mix is what reads as a hand rather than a formula.
 */
function curve(points: Pt[], reach: number): string {
  const lean = points.map((_, i) =>
    i === 0 || i === points.length - 1
      ? 0
      : (seeded(i * 7919 + 13)() * 2 - 1) * 0.45,
  );
  const clamp = (v: number) => Math.max(-reach, Math.min(reach, v));
  const f = (n: number) => Math.round(n * 10) / 10;
  const first = points[0]!;
  let d = `M${f(first.x)} ${f(first.y)}`;
  for (let i = 1; i < points.length; i++) {
    const a = points[i - 1]!;
    const b = points[i]!;
    const third = (b.y - a.y) / 3;
    const c1 = { x: a.x + clamp(lean[i - 1]! * third), y: a.y + third };
    const c2 = { x: b.x - clamp(lean[i]! * third), y: b.y - third };
    d += ` C${f(c1.x)} ${f(c1.y)} ${f(c2.x)} ${f(c2.y)} ${f(b.x)} ${f(b.y)}`;
  }
  return d;
}

interface Geo {
  w: number;
  h: number;
  d: string;
}

export function HandRail({
  className = "thread-rail",
}: {
  className?: string;
}) {
  const ref = useRef<SVGSVGElement>(null);
  const clip = useId();
  const reading = useId();
  /* The reading clip's rect, moved straight from the scroll handler: a
     transform per frame, never a React render. */
  const tip = useRef<SVGRectElement | null>(null);
  const [geo, setGeo] = useState<Geo | null>(null);
  const [done, setDone] = useState<number | null>(null);

  useEffect(() => {
    const wrap = ref.current?.parentElement;
    if (!wrap) return;
    let frame = 0;

    const measure = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const { pts, stop } = stations(wrap);
        if (pts.length === 0) return setGeo(null);
        /* The rail's x is where the stations are. Rows pushed off it (an
           off-universe branch on a wide screen) are left to their own spur. */
        const xs = pts.map((p) => p.x).sort((p, q) => p - q);
        const x = xs[Math.floor(xs.length / 2)]!;
        const on = pts.filter((p) => Math.abs(p.x - x) < 3);
        const w = wrap.clientWidth;
        const h = wrap.clientHeight;
        const reach = w >= 1024 ? 14 : 9;
        setGeo({ w, h, d: curve([{ x, y: 0 }, ...on, { x, y: h }], reach) });
        setDone(stop === null ? null : (stop / h) * 100);
      });
    };

    /* The watched line ends at the last ticked title's station, measured,
       not at the bucketed percentage the ruled fill uses: 5% of a 17,000px
       timeline overshot Iron Man by two films. */
    /* A tick changes the watched list, which rewrites `data-pct` on the
       wrap's fill. That is the signal; where the line stops is measured. */
    const readFill = () => measure();
    wrap.addEventListener("change", measure);

    /* THE LINE FOLLOWS THE READER. Until anything is ticked, the red runs
       from the top of the thread down to the middle of the screen, wherever
       that is: scroll down and it comes with you, scroll back and it goes
       back. This was a CSS scroll timeline, which iOS Safari before 26 and
       Firefox do not run, so on most phones the line simply sat there fully
       drawn. Measured here, it works everywhere the curve does. */
    let tipFrame = 0;
    const follow = () => {
      tipFrame = 0;
      const r = tip.current;
      if (!r) return;
      const box = wrap.getBoundingClientRect();
      const at = window.innerHeight * 0.55 - box.top;
      const f = Math.max(0, Math.min(1, at / Math.max(1, box.height)));
      r.style.transform = `scaleY(${f})`;
    };
    const onScroll = () => {
      if (!tipFrame) tipFrame = requestAnimationFrame(follow);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    measure();
    readFill();
    const ro = new ResizeObserver(() => {
      measure();
      onScroll();
    });
    ro.observe(wrap);
    const mo = new MutationObserver(() => {
      readFill();
      measure();
    });
    mo.observe(wrap, {
      subtree: true,
      childList: true,
      attributes: true,
      attributeFilter: ["data-pct"],
    });
    document.fonts?.ready.then(measure);
    return () => {
      cancelAnimationFrame(frame);
      cancelAnimationFrame(tipFrame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      wrap.removeEventListener("change", measure);
      ro.disconnect();
      mo.disconnect();
    };
  }, []);

  if (!geo) {
    return (
      <svg
        ref={ref}
        className={className}
        aria-hidden="true"
        focusable="false"
        preserveAspectRatio="none"
        viewBox="0 0 4 100"
      >
        {/* The track is always present and always complete — the thread exists
            even before you have scrolled past any of it. */}
        <line className="thread-track" x1="2" y1="0" x2="2" y2="100" />
        {/* `pathLength="1"` normalises the dash maths for the scroll draw;
            hiding it is the enhancement's job, in CSS. */}
        <line
          className="thread-progress"
          x1="2"
          y1="0"
          x2="2"
          y2="100"
          pathLength="1"
        />
      </svg>
    );
  }

  return (
    <svg
      ref={ref}
      className={className}
      data-hand=""
      aria-hidden="true"
      focusable="false"
      viewBox={`0 0 ${geo.w} ${geo.h}`}
    >
      <path className="thread-track" d={geo.d} />
      <clipPath id={reading}>
        <rect
          className="thread-done-clip thread-tip-clip"
          width={geo.w}
          height={geo.h}
          ref={(r) => {
            tip.current = r;
            if (!r) return;
            /* Placed at once on mount, so the line never flashes full. */
            const wrap = r.ownerSVGElement?.parentElement;
            if (!wrap) return;
            const box = wrap.getBoundingClientRect();
            const f = Math.max(
              0,
              Math.min(1, (window.innerHeight * 0.55 - box.top) / box.height),
            );
            r.style.transform = `scaleY(${f})`;
          }}
        />
      </clipPath>
      <path
        className="thread-progress"
        d={geo.d}
        clipPath={`url(#${CSS.escape(reading)})`}
      />
      {done !== null && (
        <>
          <clipPath id={clip}>
            <rect
              className="thread-done-clip"
              width={geo.w}
              height={geo.h}
              ref={(r) => {
                if (r) r.style.transform = `scaleY(${done / 100})`;
              }}
            />
          </clipPath>
          <path
            className="thread-done"
            d={geo.d}
            clipPath={`url(#${CSS.escape(clip)})`}
          />
        </>
      )}
    </svg>
  );
}
