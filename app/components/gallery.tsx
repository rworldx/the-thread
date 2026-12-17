"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { imageSources } from "@/image-loader";
import { SafeImage } from "./safe-image";
import { useLocale, useTranslations } from "next-intl";

/**
 * THE POSTER GALLERY, and its viewer.
 *
 * Thumbnails are `w185`. The large image is `w780` and it is requested ON OPEN,
 * never on page load — eight full-size posters per title across 147 titles
 * would be the single largest thing on the site and almost nobody opens them.
 * Once the viewer is open, the posters either side are fetched in the
 * background, so the next one is already there when the reader moves.
 *
 * A native `<dialog>` rather than a div with a high z-index. The browser gives
 * the focus trap, the Escape handler, the inert background and the top-layer
 * stacking for free, and every hand-rolled version of those is worse.
 *
 * Moving between posters: the arrow buttons, the arrow keys, or a swipe.
 * Directions follow the reading direction, so in Arabic "next" is to the left
 * and a swipe to the right goes forward, as a book does.
 */

const THUMB = "https://image.tmdb.org/t/p/w185";
const FULL = "https://image.tmdb.org/t/p/w780";

export function Gallery({ posters, title }: { posters: string[]; title: string }) {
  const t = useTranslations("title");
  const rtl = useLocale() === "ar";
  const [open, setOpen] = useState<number | null>(null);
  const ref = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLButtonElement | null>(null);
  const swipe = useRef<{ x: number; y: number } | null>(null);
  const total = posters.length;

  const step = useCallback(
    (by: number) => setOpen((i) => (i === null ? i : (i + by + total) % total)),
    [total],
  );

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (open !== null && !el.open) el.showModal();
    if (open === null && el.open) el.close();
  }, [open]);

  // The neighbours, fetched quietly so moving never waits on the network.
  useEffect(() => {
    if (open === null) return;
    for (const d of [1, -1]) {
      const p = posters[(open + d + total) % total];
      const src = imageSources(`${FULL}${p}`, 780)[0];
      if (src) new Image().src = src;
    }
  }, [open, posters, total]);

  if (total < 2) return null;

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const forward = (e.key === "ArrowRight") !== rtl;
    step(forward ? 1 : -1);
  };

  return (
    <>
      <ul className="gallery" role="list">
        {posters.map((p, i) => (
          <li key={p}>
            <button
              type="button"
              className="gallery-thumb"
              onClick={(e) => {
                opener.current = e.currentTarget;
                setOpen(i);
              }}
              aria-label={t("openPoster", { n: i + 1, total })}
            >
              <SafeImage
                sources={imageSources(`${THUMB}${p}`, 342)}
                alt=""
                width={185}
                height={278}
                sizes="(max-width: 48rem) 30vw, 150px"
                loading="lazy"
                fetchPriority="low"
              />
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={ref}
        className="lightbox"
        aria-label={title}
        onKeyDown={onKey}
        onClose={() => {
          setOpen(null);
          // Back to the thumbnail that opened it, not to the top of the page.
          opener.current?.focus({ preventScroll: true });
        }}
        /* A click on the dark area around the poster closes it. The stage
           fills the dialog, so "outside" is the stage itself, not the image
           or a control. */
        onClick={(e) => {
          const el = e.target as HTMLElement;
          if (el === ref.current || el.classList.contains("lightbox-stage")) setOpen(null);
        }}
      >
        {open !== null && (
          <>
            <div className="lightbox-bar">
              <p className="lightbox-count" aria-live="polite">
                {t("posterOf", { n: open + 1, total })}
              </p>
              <button
                type="button"
                className="lightbox-close"
                onClick={() => setOpen(null)}
                aria-label={t("closeGallery")}
              >
                <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
                  <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </button>
            </div>

            <div
              className="lightbox-stage"
              onPointerDown={(e) => {
                if (e.pointerType !== "mouse") swipe.current = { x: e.clientX, y: e.clientY };
              }}
              onPointerUp={(e) => {
                const s = swipe.current;
                swipe.current = null;
                if (!s) return;
                const dx = e.clientX - s.x;
                const dy = e.clientY - s.y;
                if (Math.abs(dx) < 48 || Math.abs(dx) < Math.abs(dy) * 1.5) return;
                // A swipe toward the start edge brings the next poster in.
                const forward = (dx < 0) !== rtl;
                step(forward ? 1 : -1);
              }}
              onPointerCancel={() => (swipe.current = null)}
            >
              <SafeImage
                key={posters[open]}
                className="lightbox-img"
                sources={imageSources(`${FULL}${posters[open]}`, 780)}
                alt={`${title} — ${t("posterOf", { n: open + 1, total })}`}
                width={780}
                height={1170}
                sizes="(max-width: 48rem) 92vw, 640px"
                draggable={false}
              />
            </div>

            <div className="lightbox-nav">
              <button
                type="button"
                className="lightbox-step"
                data-dir="prev"
                onClick={() => step(-1)}
                aria-label={t("prevPoster")}
              >
                <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
                  <path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
              <button
                type="button"
                className="lightbox-step"
                data-dir="next"
                onClick={() => step(1)}
                aria-label={t("nextPoster")}
              >
                <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
                  <path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            </div>
          </>
        )}
      </dialog>
    </>
  );
}
