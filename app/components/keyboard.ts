import type { KeyboardEvent } from "react";

/**
 * THE SEARCH KEY PUTS THE KEYBOARD AWAY on a filter box.
 *
 * These boxes filter as you type, so there is nothing to submit — and on a
 * phone the keyboard covers the very list being filtered. Pressing Search (or
 * Return) is the reader saying "done typing": blur the field, the keyboard
 * goes down, the results are there.
 *
 * TOUCH ONLY. With a physical keyboard, blurring would drop a keyboard user's
 * focus on <body> and lose their place, for a keyboard that was never in the
 * way.
 */
export function dismissOnEnter(e: KeyboardEvent<HTMLInputElement>) {
  if (e.key !== "Enter" || e.nativeEvent.isComposing) return;
  if (!window.matchMedia("(pointer: coarse)").matches) return;
  e.preventDefault();
  e.currentTarget.blur();
}
