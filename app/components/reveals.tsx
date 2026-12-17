"use client";

import Link from "next/link";
import { useState } from "react";
import { useShield } from "./shield";
import { Avatar, SplitAvatar } from "./avatar";
import { Portrait } from "./portrait";
import type { Reveal } from "@/scripts/gen-reveals";

let cache: Record<string, Reveal[]> | null = null;

/** One fetch for the whole file, the first time anybody asks. */
async function loadReveals() {
  if (cache) return cache;
  const res = await fetch("/reveals.json");
  cache = (await res.json()) as Record<string, Reveal[]>;
  return cache;
}

/**
 * SURPRISE APPEARANCES, BEHIND A SWITCH.
 *
 * The characters a film kept secret until it opened: Tobey Maguire's
 * Spider-Man in Doomsday was on no cast list before the premiere. Printing
 * him beside the leads would spoil the one moment the film was built around,
 * for anybody who opened this page to see what to watch first.
 *
 * So the page carries only the fact that there ARE surprises. The names come
 * from /reveals.json on a tap, and never sit in the HTML, where view-source,
 * select-all, a screen reader or a search snippet would hand them over. With
 * the site-wide spoiler shield off, they load without asking.
 */
export function Reveals({
  titleId,
  locale,
  labels,
}: {
  titleId: string;
  locale: string;
  labels: { show: string; hint: string; loading: string; heading: string; playedBy: string };
}) {
  const shielded = useShield();
  const [list, setList] = useState<Reveal[] | null>(null);
  const [loading, setLoading] = useState(false);

  const reveal = async () => {
    setLoading(true);
    const data = await loadReveals();
    setList(data[titleId] ?? []);
    setLoading(false);
  };

  if (!shielded && list === null && !loading) void reveal();

  if (list === null) {
    return (
      <div className="reveals is-hidden">
        <button type="button" className="reveals-toggle" onClick={reveal} aria-expanded={false}>
          <span className="reveals-toggle-label">{loading ? labels.loading : labels.show}</span>
          <span className="reveals-toggle-hint">{labels.hint}</span>
        </button>
      </div>
    );
  }

  const ar = locale === "ar";
  return (
    <div className="reveals" role="region" aria-label={labels.heading}>
      <h3 className="reveals-heading">{labels.heading}</h3>
      <ul className="face-stack reveals-list" role="list">
        {list.map((r) => {
          const name = ar ? r.ar : r.en;
          const face = r.id ? (
            r.baseImage ? (
              <SplitAvatar characterSrc={r.baseImage} actorSrc={r.image} name={name} />
            ) : (
              <Avatar src={r.image} name={name} />
            )
          ) : (
            <Portrait src={r.actorPhoto} alt="" />
          );
          const body = (
            <>
              {face}
              <span className="face-stack-name">{name}</span>
              {/* A performance already names its actor ("Spider-Man (Tobey
                  Maguire)"); saying it twice is noise. */}
              {!r.baseImage && (
                <span className="reveals-actor">
                  {/* The English name is bidi-isolated, or in Arabic "Jr."
                      loses its full stop to the far side of the line. */}
                  {labels.playedBy.split("{actor}")[0]}
                  <bdi lang="en">{r.actor}</bdi>
                  {labels.playedBy.split("{actor}")[1]}
                </span>
              )}
            </>
          );
          return (
            <li key={`${r.id ?? r.credit}-${r.actor}`}>
              {r.id ? (
                <Link className="face-stack-item" href={`/${locale}/characters/${r.id}`}>
                  {body}
                </Link>
              ) : (
                <span className="face-stack-item">{body}</span>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
