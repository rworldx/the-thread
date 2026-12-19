"use client";

import Link from "next/link";
import { useState } from "react";
import { useShield } from "./shield";
import { Avatar, SplitAvatar } from "./avatar";
import { Portrait } from "./portrait";
import { SafeImage } from "./safe-image";
import { imageSources } from "@/image-loader";
import type { RevealsFile } from "@/scripts/gen-reveals";

let cache: RevealsFile | null = null;

/** One fetch for the whole file, the first time anybody asks. */
async function loadReveals() {
  if (cache) return cache;
  const res = await fetch("/reveals.json");
  cache = (await res.json()) as RevealsFile;
  return cache;
}

export interface RevealLabels {
  show: string;
  hint: string;
  loading: string;
  heading: string;
  /** "Played by {actor}" or "as {character}", with the placeholder kept. */
  line: string;
}

/**
 * SURPRISE APPEARANCES, BEHIND A SWITCH.
 *
 * The characters a title kept secret until it opened: Tobey Maguire's
 * Spider-Man in No Way Home was on no poster and in no trailer. Printing him
 * beside the leads would spoil the one moment the film was built around, for
 * anybody who opened this page to see what to watch first.
 *
 * So the page carries only the fact that there ARE surprises. The names come
 * from /reveals.json on a tap, and never sit in the HTML, where view-source,
 * select-all, a screen reader or a search snippet would hand them over. With
 * the site-wide spoiler shield off, they load without asking.
 *
 * Three readings of one file:
 * - `characters`: a title's surprise characters, as faces (Characters section)
 * - `cast`: the same credits actor-first (Cast section)
 * - `titles`: a character's surprise titles, as posters (character page)
 */
export function Reveals({
  id,
  locale,
  variant,
  labels,
}: {
  /** The title id, or the character id for `titles`. */
  id: string;
  locale: string;
  variant: "characters" | "cast" | "titles";
  labels: RevealLabels;
}) {
  const shielded = useShield();
  const [data, setData] = useState<RevealsFile | null>(null);
  const [loading, setLoading] = useState(false);

  const reveal = async () => {
    setLoading(true);
    setData(await loadReveals());
    setLoading(false);
  };

  if (!shielded && data === null && !loading) void reveal();

  if (data === null) {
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
  /* The English name is bidi-isolated, or in Arabic "Jr." loses its full
     stop to the far side of the line. */
  const line = (value: string, lang?: string) => {
    const [before, after] = labels.line.split(/\{[^}]+\}/);
    return (
      <>
        {before}
        <bdi lang={lang}>{value}</bdi>
        {after}
      </>
    );
  };

  if (variant === "titles") {
    const list = data.characters[id] ?? [];
    return (
      <div className="reveals" role="region" aria-label={labels.heading}>
        <h3 className="reveals-heading">{labels.heading}</h3>
        <ol className="appearance-grid reveals-list" role="list">
          {list.map((r) => (
            <li key={r.titleId}>
              <Link href={`/${locale}/path/${r.titleId}`} className="appearance">
                <div className="poster" data-tint={r.titleId} data-size="grid">
                  {r.poster ? (
                    <SafeImage
                      sources={imageSources(r.poster, 342)}
                      fallback={null}
                      alt=""
                      width={342}
                      height={513}
                      sizes="(max-width: 48rem) 28vw, 160px"
                      loading="lazy"
                    />
                  ) : null}
                </div>
                <span className="appearance-title">
                  <bdi lang={ar ? undefined : "en"}>{ar ? r.ar : r.en}</bdi>
                </span>
                <span className="appearance-year tabular">{r.year}</span>
                {r.actor && <span className="appearance-actor">{line(r.actor, "en")}</span>}
              </Link>
            </li>
          ))}
        </ol>
      </div>
    );
  }

  const list = data.titles[id] ?? [];

  if (variant === "cast") {
    return (
      <div className="reveals" role="region" aria-label={labels.heading}>
        <h3 className="reveals-heading">{labels.heading}</h3>
        <ul className="cast-rail reveals-list" role="list">
          {/* A silent cameo has a character and no actor, so it is not cast. */}
          {list.filter((r) => r.actor).map((r) => (
            <li key={`${r.id ?? r.credit}-${r.actor}`} className="cast-credit">
              <Portrait src={r.actorPhoto} alt="" />
              <span className="cast-actor">{r.actor}</span>
              <span className="cast-character">{r.credit}</span>
            </li>
          ))}
        </ul>
      </div>
    );
  }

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
              {!r.baseImage && r.actor && <span className="reveals-actor">{line(r.actor, "en")}</span>}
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

/**
 * A SPOILER NAME beside the others, only with the shield off: Steve is
 * "Nomad" at the end of Doomsday. The name is not in the page's HTML; it
 * comes from /reveals.json, the same file and the same rule as the surprise
 * appearances above. Renders the separator too, so the static list reads on
 * as one line.
 */
export function RevealedNames({ id, separator }: { id: string; separator: string }) {
  const shielded = useShield();
  const [names, setNames] = useState<string[] | null>(null);
  if (!shielded && names === null) void loadReveals().then((f) => setNames(f.names?.[id] ?? []));
  if (shielded || !names?.length) return null;
  return (
    <>
      {separator}
      {names.join(separator)}
    </>
  );
}
