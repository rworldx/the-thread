"use client";

import { useEffect, useRef, useState } from "react";
import { storageGet, storageSet } from "@/lib/storage";
import { useTranslations } from "next-intl";
import {
  LINK_PARAM,
  exportCode,
  importCode,
  mergeImport,
  useHydrated,
  useWatched,
} from "@/lib/progress";

/** The code of the set last saved as a link. Compared with the live set, it is
 *  how the island knows whether the reader's ticks are backed up. */
const SAVED_KEY = "the-thread:saved-code";
/** Fired by `ProgressRestore` so the island can say what a link brought back. */
const RESTORED_EVENT = "the-thread:progress-restored";
/** The code the reader closed the island at. Kept, so a refresh does not undo
 *  the close; a new tick changes the code, and the island comes back. */
const CLOSED_KEY = "the-thread:island-closed";

/**
 * THE PROGRESS ISLAND: watched ticks that survive a cleared browser, said
 * where the reader can see it.
 *
 * Ticks live in localStorage, which a "clear site data", a private window, a
 * second device, or Safari's seven-day purge of script-written storage all
 * lose. There are no accounts here, by design, so the backup is a link: the
 * current page's URL with the watched ids in its fragment. Keep it anywhere
 * (a bookmark, a note, a message to yourself) and opening it restores them.
 *
 * IT USED TO BE A BUTTON IN THE PAGE, and on the timeline it sat in the
 * column beside the rail where nobody looked, after the reader had already
 * scrolled past it. Now it floats under the header, centred, the moment there
 * is anything to save, and it says one thing: how many you have watched and
 * whether that is backed up. Unsaved, it carries the button; saved, it shrinks
 * to a quiet confirmation. It stays out of the way the rest of the time: no
 * ticks, no island.
 *
 * The ids ride in the FRAGMENT (`#progress=…`), never the query string: a
 * fragment is not sent to the server, so the list never reaches a request log,
 * and every page stays the same static file.
 *
 * On phones the system share sheet opens, because "send it to myself" is the
 * natural move there; elsewhere the link is copied.
 */
export function ProgressIsland() {
  const t = useTranslations("progressLink");
  const watched = useWatched();
  const hydrated = useHydrated();
  const code = exportCode(watched);
  const [savedCode, setSavedCode] = useState<string | null>(null);
  const [flash, setFlash] = useState<string | null>(null);
  /** Set only when the clipboard refused, so the link can be copied by hand. */
  const [fallback, setFallback] = useState<string | null>(null);
  /** Closed by the reader; the next tick brings it back. */
  const [closedAt, setClosedAt] = useState<string | null>(null);
  /** A short pulse each time the count changes, so a tick is seen to land. */
  const [bump, setBump] = useState(0);
  const lastSize = useRef<number | null>(null);

  /* LOADING A PAGE IS NOT AN EVENT. The island used to drop in, and its dot
     pulse, on every refresh, because both animations ran on mount and the
     island mounts after hydration. Motion here answers a tick: it plays only
     once the count changes while the reader is on the page. */
  const live = bump > 0;

  useEffect(() => {
    setSavedCode(storageGet(SAVED_KEY));
    setClosedAt(storageGet(CLOSED_KEY));
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    if (lastSize.current !== null && lastSize.current !== watched.size) setBump((b) => b + 1);
    lastSize.current = watched.size;
  }, [hydrated, watched.size]);

  useEffect(() => {
    const onRestored = (e: Event) => {
      const { added, code: linkCode } = (e as CustomEvent<{ added: number; code: string }>).detail;
      storageSet(SAVED_KEY, linkCode);
      setSavedCode(linkCode);
      setFlash(t("restored", { n: added }));
    };
    window.addEventListener(RESTORED_EVENT, onRestored);
    return () => window.removeEventListener(RESTORED_EVENT, onRestored);
  }, [t]);

  useEffect(() => {
    if (!flash) return;
    const id = window.setTimeout(() => setFlash(null), 3200);
    return () => window.clearTimeout(id);
  }, [flash]);

  /* THE ISLAND SITS UNDER THE HEADER, whatever height the header has at this
     width; the header wraps differently in each language and size. */
  useEffect(() => {
    const head = document.querySelector<HTMLElement>(".site-head");
    if (!head) return;
    const set = () =>
      document.documentElement.style.setProperty("--head-h", `${head.offsetHeight}px`);
    set();
    const ro = new ResizeObserver(set);
    ro.observe(head);
    return () => ro.disconnect();
  }, []);

  if (!hydrated || watched.size === 0 || closedAt === code) return null;

  const saved = savedCode === code;

  const save = async () => {
    const url = new URL(window.location.href);
    url.hash = `${LINK_PARAM}=${encodeURIComponent(code)}`;
    const link = url.toString();
    const nav = navigator as Navigator & { share?: (d: ShareData) => Promise<void> };
    const touch = window.matchMedia("(pointer: coarse)").matches;
    try {
      if (touch && nav.share) {
        await nav.share({ title: t("shareTitle"), url: link });
        setFlash(t("shared"));
      } else {
        await navigator.clipboard.writeText(link);
        setFlash(t("copied"));
      }
      storageSet(SAVED_KEY, code);
      setSavedCode(code);
      setFallback(null);
    } catch (e) {
      /* A closed share sheet is the reader's choice and needs nothing. A
         refused clipboard (permissions, an older browser) must not leave the
         button doing nothing, so the link is shown to copy by hand. */
      if ((e as Error)?.name !== "AbortError") setFallback(link);
    }
  };

  const state = flash ? "flash" : fallback ? "fallback" : saved ? "saved" : "unsaved";

  return (
    <div className="island-dock">
      <div
        className="island"
        data-state={state}
        data-enter={live || undefined}
        role="region"
        aria-label={t("region")}
      >
        {/* THE COUNT, on a dot that is the thread's own station. Red while
            the ticks exist only here; it goes quiet once they are saved. */}
        <span className="island-dot" data-pulse={live || undefined} aria-hidden="true" key={bump} />
        <p className="island-text" role="status" aria-live="polite">
          {flash ?? (
            <>
              <span className="island-count">{t("count", { n: watched.size })}</span>
              <span className="island-state">{saved ? t("isSaved") : t("notSaved")}</span>
            </>
          )}
        </p>
        {!flash && (
          <button
            type="button"
            className="island-save"
            data-quiet={saved || undefined}
            onClick={save}
          >
            {saved ? t("saveAgain") : t("save")}
          </button>
        )}
        <button
          type="button"
          className="island-close"
          onClick={() => {
            setFallback(null);
            setClosedAt(code);
            storageSet(CLOSED_KEY, code);
          }}
          aria-label={t("close")}
        >
          <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true" focusable="false">
            <path d="M3 3l8 8M11 3l-8 8" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
          </svg>
        </button>
        {fallback && (
          <input
            className="progress-link-field"
            type="url"
            readOnly
            value={fallback}
            aria-label={t("copyByHand")}
            onFocus={(e) => e.currentTarget.select()}
            /* Copying it by hand is saving it: the island says so and folds. */
            onCopy={() => {
              storageSet(SAVED_KEY, code);
              setSavedCode(code);
              setFallback(null);
              setFlash(t("copied"));
            }}
            ref={(el) => el?.select()}
          />
        )}
      </div>
    </div>
  );
}

/**
 * Reads a progress link on arrival, on any page. Merges the ids into what this
 * browser already has, says how many were added, and takes the fragment back
 * off the address bar so a later copy of the URL does not carry it by accident.
 */
export function ProgressRestore() {
  /* ON ARRIVAL, AND ON A HASH CHANGE. Pasting the link into a tab already
     showing that page changes only the fragment: no load, so a check made
     once on mount never saw it and nothing was restored until a reload. */
  useEffect(() => {
    const check = () => {
      const params = new URLSearchParams(window.location.hash.slice(1));
      const code = params.get(LINK_PARAM);
      if (!code) return;
      const ids = importCode(code);
      const added = mergeImport(ids);
      const url = new URL(window.location.href);
      url.hash = "";
      window.history.replaceState(window.history.state, "", url.pathname + url.search);
      window.dispatchEvent(
        new CustomEvent(RESTORED_EVENT, {
          detail: { added, code: exportCode(new Set(ids)) },
        }),
      );
    };
    /* After the island has subscribed, so it hears the event. */
    const id = window.setTimeout(check, 0);
    window.addEventListener("hashchange", check);
    return () => {
      window.clearTimeout(id);
      window.removeEventListener("hashchange", check);
    };
  }, []);

  return null;
}
