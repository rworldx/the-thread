"use client";

import { useEffect, useRef, useState } from "react";

/**
 * THREADS BETWEEN THE UNIVERSES.
 *
 * Thin curved lines in the gaps of the universe grid, one from each card to
 * the next, so all of them are strung on a single thread: across the gap to
 * the next card in a row, and in a long sweep down to the first card of the
 * next row. No diagram, no hierarchy: a line, the way thethread.app draws
 * one.
 *
 * The cards sit on top, so the line passes behind them and shows in the gaps,
 * woven through the grid rather than drawn over it.
 *
 * MEASURED, because the grid is `auto-fill`: one column on a phone, two to
 * four wider, mirrored in Arabic. Without the script there are no lines and
 * the cards are complete on their own. `aria-hidden` decoration.
 */

interface Box {
  l: number;
  r: number;
  t: number;
  b: number;
}

const f = (n: number) => Math.round(n * 10) / 10;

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

function draw(
  wrap: HTMLElement,
): { w: number; h: number; paths: string[] } | null {
  const W = wrap.getBoundingClientRect();
  const boxes: Box[] = [
    ...wrap.querySelectorAll<HTMLElement>("li[data-universe]"),
  ].map((li) => {
    const r = li.getBoundingClientRect();
    return {
      l: r.left - W.left,
      r: r.right - W.left,
      t: r.top - W.top,
      b: r.bottom - W.top,
    };
  });
  if (boxes.length < 2) return null;
  const rtl = getComputedStyle(wrap).direction === "rtl";
  const fwd = rtl ? -1 : 1;

  const paths: string[] = [];
  for (let i = 0; i < boxes.length - 1; i++) {
    const a = boxes[i]!;
    const b = boxes[i + 1]!;
    const r = seeded(i * 97 + 5);
    const j = (n: number) => (r() * 2 - 1) * n;
    const ah = a.b - a.t;
    const aw = a.r - a.l;

    if (Math.abs(a.t - b.t) < 4) {
      /* Same row: an S across the gap, leaving one card high and meeting
         the next one low (or the other way round). */
      const up = i % 2 ? 1 : -1;
      const s = { x: rtl ? a.l : a.r, y: a.t + ah * (0.5 + up * 0.18) + j(6) };
      const e = { x: rtl ? b.r : b.l, y: b.t + ah * (0.5 - up * 0.18) + j(6) };
      const gap = Math.abs(e.x - s.x);
      paths.push(
        `M${f(s.x)} ${f(s.y)} C${f(s.x + fwd * gap * 1.4)} ${f(s.y + j(10))} ${f(e.x - fwd * gap * 1.4)} ${f(e.y + j(10))} ${f(e.x)} ${f(e.y)}`,
      );
    } else {
      /* Next row: a long sweep from under one card to over the next,
         through the gap between the rows. */
      const gap = b.t - a.b;
      const s = { x: a.l + aw * (0.5 + 0.25 * fwd) + j(12), y: a.b };
      const e = { x: b.l + (b.r - b.l) * (0.5 - 0.25 * fwd) + j(12), y: b.t };
      paths.push(
        `M${f(s.x)} ${f(s.y)} C${f(s.x + j(20))} ${f(s.y + gap * 1.6)} ${f(e.x + j(20))} ${f(e.y - gap * 1.6)} ${f(e.x)} ${f(e.y)}`,
      );
    }
  }
  return { w: W.width, h: W.height, paths };
}

export function UniverseThreads() {
  const ref = useRef<SVGSVGElement>(null);
  const [geo, setGeo] = useState<{
    w: number;
    h: number;
    paths: string[];
  } | null>(null);

  useEffect(() => {
    const wrap = ref.current?.parentElement;
    if (!wrap) return;
    let frame = 0;
    const measure = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => setGeo(draw(wrap)));
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(wrap);
    return () => {
      cancelAnimationFrame(frame);
      ro.disconnect();
    };
  }, []);

  return (
    <svg
      ref={ref}
      className="universe-threads"
      aria-hidden="true"
      focusable="false"
      viewBox={geo ? `0 0 ${geo.w} ${geo.h}` : undefined}
    >
      {geo?.paths.map((d, i) => (
        <path key={i} d={d} pathLength={1} />
      ))}
    </svg>
  );
}
