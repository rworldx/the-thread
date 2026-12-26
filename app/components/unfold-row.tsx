"use client";

import { useLayoutEffect, useRef, useState, type ReactNode } from "react";

/**
 * A WRAPPING ROW OF CHIPS WHOSE CHILDREN OPEN WHERE YOU PRESSED.
 *
 * The children used to open under the whole band. With thirty-six teams that
 * put the Avengers' lineups fifteen rows below "Avengers" on a phone, off the
 * screen, so the press looked like it did nothing. They now go in straight
 * after the line of chips the open one sits on. A full-width panel placed at
 * the end of a line cannot change how the lines wrap, so nothing above it
 * moves and the measurement cannot chase itself.
 *
 * It is placed in the DOM there, not with CSS `order`, so Tab and a screen
 * reader meet it where the eye does.
 */
export function UnfoldRow({
  chips,
  open,
  label,
  className,
  children,
}: {
  chips: ReactNode[];
  /** Index of the chip whose children show, or -1. */
  open: number;
  label: string;
  className: string;
  children: ReactNode;
}) {
  const row = useRef<HTMLDivElement>(null);
  const [end, setEnd] = useState(chips.length - 1);

  useLayoutEffect(() => {
    const el = row.current;
    if (!el || open < 0) return;
    let live = true;
    const measure = () => {
      /* A folded band on a phone has no lines to measure yet. */
      if (!live || el.offsetParent === null) return;
      const tops = [...el.children].flatMap((c) =>
        c instanceof HTMLElement && c.getAttribute("role") === "radio"
          ? [c.offsetTop]
          : [],
      );
      setEnd(tops.lastIndexOf(tops[open]!));
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    void document.fonts?.ready.then(measure);
    return () => {
      live = false;
      ro.disconnect();
    };
  }, [open, chips.length]);

  const at = open < 0 ? chips.length : Math.max(end, open) + 1;
  return (
    <div
      ref={row}
      className={className}
      role="group"
      aria-label={label}
      data-radio-scope
    >
      {chips.slice(0, at)}
      {children}
      {chips.slice(at)}
    </div>
  );
}
