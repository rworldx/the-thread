"use client";

import Link from "next/link";
import { useState, type ComponentProps } from "react";

/**
 * A <Link> that prefetches on INTENT, not on sight.
 *
 * Default links prefetch every route that scrolls into view. On a path page
 * that is up to 87 title links at about 50 KB each, several megabytes a
 * reader never asked for, queued ahead of the one they are about to tap.
 * Here the prefetch starts on hover, keyboard focus or the first touch, which
 * on a desktop is ~150ms before the click and on a phone is the touch itself:
 * enough for a pre-built page to be in hand by the time it is needed.
 *
 * Pattern from the Next.js prefetching guide ("Hover-triggered prefetch").
 * Use it for long lists only; short nav keeps the default.
 */
export function IntentLink(props: ComponentProps<typeof Link>) {
  const [intent, setIntent] = useState(false);
  const on = () => setIntent(true);
  return (
    <Link
      {...props}
      prefetch={intent ? null : false}
      onMouseEnter={(e) => {
        on();
        props.onMouseEnter?.(e);
      }}
      onFocus={(e) => {
        on();
        props.onFocus?.(e);
      }}
      onTouchStart={(e) => {
        on();
        props.onTouchStart?.(e);
      }}
    />
  );
}
