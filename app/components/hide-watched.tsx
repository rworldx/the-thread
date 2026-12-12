"use client";

import { useEffect, useSyncExternalStore } from "react";
import { useTranslations } from "next-intl";
import { useHydrated, useWatched } from "@/lib/progress";
import { storageGet, storageSet } from "@/lib/storage";

/**
 * "HIDE WHAT I'VE WATCHED".
 *
 * A 92-row path with 60 ticks is mostly a record of the past. This switch
 * folds the ticked rows away so the list reads as what is LEFT, and the
 * destination always stays.
 *
 * The hiding itself is pure CSS: the switch sets `data-hide-watched` on
 * <html>, and a row whose own checkbox is checked goes (`:has()` in
 * globals.css). No row is re-rendered, a tick made while hiding takes its
 * row away at once, and unticking brings nothing back that was not there.
 *
 * The choice is remembered, and every switch on the page shares it: the
 * essentials and the complete path can't disagree about what is shown.
 */
const KEY = "the-thread:hide-watched";
const listeners = new Set<() => void>();

function read(): boolean {
  return storageGet(KEY) === "1";
}
function subscribe(fn: () => void) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}
function set(on: boolean) {
  storageSet(KEY, on ? "1" : "0");
  listeners.forEach((fn) => fn());
}

export function HideWatched({ ids }: { ids: string[] }) {
  const t = useTranslations("progress");
  const hydrated = useHydrated();
  const watched = useWatched();
  const on = useSyncExternalStore(subscribe, read, () => false);

  useEffect(() => {
    document.documentElement.toggleAttribute("data-hide-watched", on);
  }, [on]);

  const done = ids.filter((id) => watched.has(id)).length;
  if (!hydrated || done === 0) return null;

  return (
    <p className="hide-watched">
      <button
        type="button"
        role="switch"
        aria-checked={on}
        className="hide-watched-switch"
        onClick={() => set(!on)}
      >
        <span className="hide-watched-track" aria-hidden="true" />
        {t("hideWatched")}
      </button>
      {on && (
        <span className="hide-watched-note" role="status">
          {t("hiddenCount", { n: done })}
        </span>
      )}
    </p>
  );
}
