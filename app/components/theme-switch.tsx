"use client";

import { storageGet, storageSet } from "@/lib/storage";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { flushSync } from "react-dom";
import { useTranslations } from "next-intl";

/**
 * LIGHT / DARK / AUTO, as three explicit buttons rather than a toggle.
 *
 * A two-state toggle cannot express "follow my system", which is what most
 * people actually want and what this defaults to. Three radios can, and the
 * selected one is always visible, so nobody has to click to find out what state
 * they are in.
 *
 * HYDRATION. The server has no idea what the reader chose, so it renders `auto`
 * and the client adopts the stored value in one commit. That is the same
 * discipline the watched checkboxes use, and for the same reason: reading
 * localStorage during render mismatches, and React responds by discarding and
 * rebuilding the DOM.
 *
 * There is deliberately NO blocking inline script to prevent a first-paint
 * flash. Such a script is the standard fix and it would need `unsafe-inline` in
 * `script-src` at a stronger grade than this project already accepts, for a
 * flash that only affects readers whose choice differs from their system
 * setting. The default IS the system setting, so for almost everyone there is
 * nothing to flash.
 */

const KEY = "thread.theme";
type Theme = "light" | "dark" | "auto";
const THEMES: Theme[] = ["light", "dark", "auto"];

function apply(theme: Theme) {
  const root = document.documentElement;
  if (theme === "auto") root.removeAttribute("data-theme");
  else root.setAttribute("data-theme", theme);
}

/** Which theme a choice actually shows, so the reveal knows if anything changes. */
function resolved(theme: Theme): "light" | "dark" {
  if (theme !== "auto") return theme;
  return window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
}

/**
 * THE NEW THEME GROWS OUT OF THE BUTTON YOU PRESSED.
 *
 * A circle of the new theme opens from the centre of the chosen option until
 * it covers the farthest corner of the screen: View Transitions snapshot the
 * old page, and a clip-path on the new snapshot reveals it. The idea is
 * StudyNest's icon reveal, reduced to a circle because these options are words.
 *
 * Applied at once, with no animation, when the browser has no View
 * Transitions, when the reader asked for reduced motion, or when the choice
 * does not change what is on screen (Auto that resolves to the current theme).
 * `.theme-switching` turns off the page's own colour transitions for the
 * duration, or they would lag behind the sweep. `root.animate()` is the Web
 * Animations API, not a style attribute, so the CSP is unaffected.
 */
function reveal(change: () => void, from: HTMLElement | null, changes: boolean) {
  const doc = document as Document & {
    startViewTransition?: (cb: () => void) => { ready: Promise<void>; finished: Promise<void> };
  };
  const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!doc.startViewTransition || still || !changes || !from) {
    change();
    return;
  }
  const box = from.getBoundingClientRect();
  const x = box.left + box.width / 2;
  const y = box.top + box.height / 2;
  const r = Math.hypot(
    Math.max(x, window.innerWidth - x),
    Math.max(y, window.innerHeight - y),
  );
  const root = document.documentElement;
  root.classList.add("theme-switching");
  const vt = doc.startViewTransition(() => flushSync(change));
  vt.ready
    .then(() =>
      root.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`] },
        {
          duration: 400,
          easing: "cubic-bezier(0.23, 1, 0.32, 1)",
          pseudoElement: "::view-transition-new(root)",
        },
      ),
    )
    .catch(() => {});
  vt.finished.finally(() => root.classList.remove("theme-switching"));
}

export function ThemeSwitch() {
  const t = useTranslations("theme");
  const [theme, setTheme] = useState<Theme>("auto");
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const stored = storageGet(KEY) as Theme | null;
    if (stored && THEMES.includes(stored)) {
      setTheme(stored);
      apply(stored);
    }
    setReady(true);
  }, []);

  const group = useRef<HTMLDivElement>(null);

  const choose = (next: Theme, from: HTMLElement | null = null) => {
    const changes = resolved(next) !== resolved(theme);
    reveal(
      () => {
        setTheme(next);
        apply(next);
      },
      from,
      changes,
    );
    try {
      storageSet(KEY, next);
    } catch {
      // Private mode, or storage disabled. The choice still applies for this
      // page; it simply will not survive a reload. Nothing to report.
    }
  };

  /**
   * A RADIO GROUP BEHAVES LIKE ONE. Tab reaches only the selected option, and
   * the arrow keys move the choice, mirrored in Arabic so "next" is the way
   * the reader reads. Home and End jump to the ends.
   */
  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const rtl = getComputedStyle(e.currentTarget).direction === "rtl";
    const i = THEMES.indexOf(theme);
    let j = i;
    if (e.key === "ArrowDown" || e.key === (rtl ? "ArrowLeft" : "ArrowRight")) j = i + 1;
    else if (e.key === "ArrowUp" || e.key === (rtl ? "ArrowRight" : "ArrowLeft")) j = i - 1;
    else if (e.key === "Home") j = 0;
    else if (e.key === "End") j = THEMES.length - 1;
    else return;
    e.preventDefault();
    const next = THEMES[(j + THEMES.length) % THEMES.length] as Theme;
    const el = group.current?.querySelector<HTMLButtonElement>(`[data-theme-option="${next}"]`) ?? null;
    /* No reveal on arrow keys: a 400ms full-screen sweep on every keypress
       turns browsing the options into waiting. */
    choose(next, null);
    el?.focus();
  };

  return (
    <div
      className="theme-switch"
      role="radiogroup"
      aria-label={t("label")}
      ref={group}
      onKeyDown={onKey}
    >
      {THEMES.map((x) => (
        <button
          key={x}
          type="button"
          role="radio"
          /* Until the stored value is read, nothing is claimed to be selected.
             Announcing "auto" and then silently changing it is worse than a
             moment of nothing. */
          aria-checked={ready ? theme === x : false}
          className="theme-option"
          data-active={ready && theme === x ? "true" : undefined}
          data-theme-option={x}
          tabIndex={(ready ? theme === x : x === "auto") ? 0 : -1}
          onClick={(e) => choose(x, e.currentTarget)}
        >
          {t(x)}
        </button>
      ))}
    </div>
  );
}
