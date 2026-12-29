"use client";

import { useTranslations } from "next-intl";
import { toggleWatched, useHydrated, useWatched } from "@/lib/progress";
import { bucket, measure, type Measured } from "@/lib/measure";

/**
 * A watched checkbox per row, and the counter that tracks them.
 *
 * Both read through `useSyncExternalStore` with a server snapshot, so the server
 * renders "nothing watched" and the client adopts the stored set in one commit.
 * Reading localStorage during render would mismatch and make React discard and
 * rebuild the DOM — 130 panels flashing on the order page, announced only by a
 * console warning nobody reads.
 */

/**
 * `showLabel` is for the title hero, where this is the only checkbox on the
 * screen. In a 130-row list the row IS the label and a repeated word beside
 * every tick would be noise; standing alone under a poster, an unlabelled 20px
 * box is a control with nothing to say what it does. The accessible name is
 * the full "Mark X as watched" either way.
 */
export function WatchedCheck({
  id,
  title,
  showLabel = false,
}: {
  id: string;
  title: string;
  showLabel?: boolean;
}) {
  const t = useTranslations("progress");
  const watched = useWatched();
  const on = watched.has(id);

  return (
    <label className={showLabel ? "watched watched-labelled" : "watched"}>
      <input
        type="checkbox"
        checked={on}
        onChange={() => toggleWatched(id)}
        aria-label={t("markWatched", { title })}
      />
      <span aria-hidden="true">{on ? "✓" : ""}</span>
      {showLabel && <span className="watched-label">{t("watchedShort")}</span>}
    </label>
  );
}

/**
 * On a poster: a tick once the title is watched, and nothing before that. The
 * tile is one link to the title's own page, where the box to tick is, so this
 * says what has been seen and is not another control on every poster.
 */
export function WatchedMark({ id }: { id: string }) {
  const t = useTranslations("progress");
  if (!useWatched().has(id)) return null;
  return (
    <span className="watched-mark">
      <svg viewBox="0 0 16 16" aria-hidden="true" focusable="false">
        <path d="M3.5 8.5l3 3 6-7" fill="none" stroke="currentColor" strokeWidth="2" />
      </svg>
      <span className="sr-only">{t("watchedShort")}</span>
    </span>
  );
}

/**
 * The progress counter, as three columns rather than one dotted string.
 *
 * It read "0 of 130 watched · ~0h done · ~747h left": three middle dots on one
 * line, with the dot doing the work a column should do. The separator is now a
 * hairline between fields, the same one the panel meta row uses, so the two
 * places numbers appear on this page are separated the same way.
 *
 * Renders the neutral state until hydrated, so the number never jumps from a
 * server-rendered guess to a different client one.
 */
export function WatchedCounter({
  ids,
  minutes,
}: {
  ids: string[];
  minutes: Record<string, number | null>;
}) {
  const t = useTranslations("progress");
  const watched = useWatched();
  const hydrated = useHydrated();

  if (!hydrated) return <span className="watched-counter" aria-hidden="true" />;

  const done = ids.filter((id) => watched.has(id));
  const mins = (list: string[]) =>
    list.reduce((n, id) => n + (minutes[id] ?? 0), 0);
  const hours = (n: number) => Math.round(n / 60);

  return (
    <span className="watched-counter" role="status" aria-live="polite">
      <bdi>{t("countWatched", { done: done.length, total: ids.length })}</bdi>
      <bdi>{t("countDone", { watchedHours: hours(mins(done)) })}</bdi>
      <bdi>
        {t("countLeft", {
          leftHours: hours(mins(ids.filter((id) => !watched.has(id)))),
        })}
      </bdi>
    </span>
  );
}

/**
 * The thread's red progress fill tracks watched state rather than a separate
 * bar — progress ties to the signature element instead of bolting onto it.
 *
 * Same measure as the bar above it (lib/measure): share of the running time
 * watched. It used to run to the furthest ticked row, so ticking only the last
 * title filled the thread to 90% while the bar beside it said 10%.
 */
export function ThreadProgress({ items }: { items: Measured[] }) {
  const watched = useWatched();
  const hydrated = useHydrated();
  if (!hydrated || items.length === 0) return null;
  const { doneCount, pct } = measure(items, watched);
  if (doneCount === 0) return null;
  return <div className="thread-fill" data-pct={bucket(pct)} aria-hidden="true" />;
}
