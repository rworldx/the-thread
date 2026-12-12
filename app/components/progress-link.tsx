"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import {
  LINK_PARAM,
  exportCode,
  importCode,
  mergeImport,
  useHydrated,
  useWatched,
} from "@/lib/progress";

/**
 * THE PROGRESS LINK: watched ticks that survive a cleared browser.
 *
 * Ticks live in localStorage, which a "clear site data", a private window, a
 * second device, or Safari's seven-day purge of script-written storage all
 * lose. There are no accounts here, by design, so the backup is a link: the
 * current page's URL with the watched ids in its fragment. Keep it anywhere
 * (a bookmark, a note, a message to yourself) and opening it restores them.
 *
 * The ids ride in the FRAGMENT (`#progress=…`), never the query string: a
 * fragment is not sent to the server, so the list never reaches a request log,
 * and every page stays the same static file.
 *
 * On phones the system share sheet opens, because "send it to myself" is the
 * natural move there; elsewhere the link is copied.
 */
export function ProgressLink() {
  const t = useTranslations("progressLink");
  const watched = useWatched();
  const hydrated = useHydrated();
  const [done, setDone] = useState(false);
  /** Set only when the clipboard refused, so the link can be copied by hand. */
  const [fallback, setFallback] = useState<string | null>(null);

  if (!hydrated || watched.size === 0) return null;

  const save = async () => {
    const url = new URL(window.location.href);
    url.hash = `${LINK_PARAM}=${encodeURIComponent(exportCode(watched))}`;
    const link = url.toString();
    const nav = navigator as Navigator & { share?: (d: ShareData) => Promise<void> };
    const touch = window.matchMedia("(pointer: coarse)").matches;
    try {
      if (touch && nav.share) {
        await nav.share({ title: t("shareTitle"), url: link });
      } else {
        await navigator.clipboard.writeText(link);
        setDone(true);
      }
    } catch (e) {
      /* A closed share sheet is the reader's choice and needs nothing. A
         refused clipboard (permissions, an older browser) must not leave the
         button doing nothing, so the link is shown to copy by hand. */
      if ((e as Error)?.name !== "AbortError") setFallback(link);
    }
  };

  return (
    <div className="progress-link">
      <button type="button" className="progress-link-button" onClick={save}>
        {t("save")}
      </button>
      <p className="progress-link-note" role="status" aria-live="polite">
        {done ? t("saved") : fallback ? t("copyByHand") : t("explain")}
      </p>
      {fallback && (
        <input
          className="progress-link-field"
          type="url"
          readOnly
          value={fallback}
          aria-label={t("copyByHand")}
          onFocus={(e) => e.currentTarget.select()}
          ref={(el) => el?.select()}
        />
      )}
    </div>
  );
}

/**
 * Reads a progress link on arrival, on any page. Merges the ids into what this
 * browser already has, says how many were added, and takes the fragment back
 * off the address bar so a later copy of the URL does not carry it by accident.
 */
export function ProgressRestore() {
  const t = useTranslations("progressLink");
  const [added, setAdded] = useState<number | null>(null);

  useEffect(() => {
    const hash = window.location.hash.slice(1);
    const params = new URLSearchParams(hash);
    const code = params.get(LINK_PARAM);
    if (!code) return;
    setAdded(mergeImport(importCode(code)));
    const url = new URL(window.location.href);
    url.hash = "";
    window.history.replaceState(window.history.state, "", url.pathname + url.search);
  }, []);

  if (added === null) return null;
  return (
    <p className="progress-restored" role="status">
      {t("restored", { n: added })}
    </p>
  );
}
