"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { useLocale, useTranslations } from "next-intl";

/**
 * THE TRAILERS PLAY ON THE PAGE.
 *
 * The cards stay what they were: server-rendered links to YouTube, so with no
 * JavaScript, or with a modified click (new tab, new window), they still go
 * there. A plain click is caught here and opens a full-screen player instead,
 * the same shape as the poster viewer, so the reader never leaves the title.
 *
 * Nothing from YouTube loads until that click. The frame is YouTube's
 * no-cookie host, it exists only while the player is open, and closing the
 * player removes it, which is what stops the sound.
 */

export type PlayerItem = { key: string; name: string; kind: string };

const EMBED = (key: string) =>
  `https://www.youtube-nocookie.com/embed/${key}?autoplay=1&playsinline=1&rel=0&modestbranding=1`;
const WATCH = (key: string) => `https://www.youtube.com/watch?v=${key}`;

export function TrailerPlayer({ items, children }: { items: PlayerItem[]; children: ReactNode }) {
  const t = useTranslations("title");
  const rtl = useLocale() === "ar";
  const [open, setOpen] = useState<number | null>(null);
  const ref = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLElement | null>(null);
  const total = items.length;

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

  const onListClick = (e: React.MouseEvent) => {
    // A modified click keeps its meaning: new tab, new window, download.
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const card = (e.target as HTMLElement).closest<HTMLAnchorElement>("a[data-video]");
    if (!card) return;
    const i = items.findIndex((v) => v.key === card.dataset.video);
    if (i < 0) return;
    e.preventDefault();
    opener.current = card;
    setOpen(i);
  };

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    step((e.key === "ArrowRight") !== rtl ? 1 : -1);
  };

  const v = open === null ? null : items[open];

  return (
    <>
      <div onClick={onListClick}>{children}</div>

      <dialog
        ref={ref}
        className="lightbox player"
        aria-label={v?.name}
        onKeyDown={onKey}
        onClose={() => {
          setOpen(null);
          opener.current?.focus({ preventScroll: true });
        }}
        onClick={(e) => {
          const el = e.target as HTMLElement;
          if (el === ref.current || el.classList.contains("lightbox-stage")) setOpen(null);
        }}
      >
        {v && (
          <>
            <div className="lightbox-bar">
              <p className="player-title">
                <span className="player-kind">{v.kind}</span>
                <span className="player-name">{v.name}</span>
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

            <div className="lightbox-stage">
              <div className="player-frame">
                <iframe
                  key={v.key}
                  src={EMBED(v.key)}
                  title={v.name}
                  allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                  allowFullScreen
                  referrerPolicy="strict-origin-when-cross-origin"
                />
              </div>
            </div>

            <div className="lightbox-nav player-nav">
              {total > 1 && (
                <button
                  type="button"
                  className="lightbox-step"
                  data-dir="prev"
                  onClick={() => step(-1)}
                  aria-label={t("prevVideo")}
                >
                  <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
                    <path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
              )}
              <div className="player-meta">
                {total > 1 && (
                  <span className="lightbox-count" aria-live="polite">
                    {t("posterOf", { n: (open ?? 0) + 1, total })}
                  </span>
                )}
                <a className="player-out" href={WATCH(v.key)} target="_blank" rel="noopener noreferrer">
                  {t("onYouTube")}
                </a>
              </div>
              {total > 1 && (
                <button
                  type="button"
                  className="lightbox-step"
                  data-dir="next"
                  onClick={() => step(1)}
                  aria-label={t("nextVideo")}
                >
                  <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
                    <path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
              )}
            </div>
          </>
        )}
      </dialog>
    </>
  );
}
