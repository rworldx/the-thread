"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { Avatar } from "@/app/components/avatar";
import { chooseVersion } from "@/lib/version-choice";

/**
 * VERSIONS, AS A MENU OF LINKS.
 *
 * Not a <select>. A select that navigates on change breaks WCAG 3.2.2 (On
 * Input): arrowing through it with a keyboard fires a change per option and
 * throws the reader onto each page in turn. Every form here is a page, so
 * they are links, behind the same native disclosure the header's Settings
 * menu uses: keyboard-operable and announced with nothing added.
 *
 * Each row carries the form's art and its place in the power ranking, so the
 * menu answers the question a reader opens it with, "which of these is the
 * strongest?", before they pick one. The ranks are the same numbers the page
 * shows. Whoever the menu is read from comes first (see `menuFor`), then its
 * groups, each with a heading that stays in view while its rows scroll:
 * forms, variants, the variants' own forms, other people. A group with nobody
 * in it is not drawn.
 *
 * A LONG MENU SHOWS ONE GROUP AT A TIME. Spider-Man has 32 rows, and the last
 * group began four screens down. Past eight rows the headings become a row of
 * buttons, and the menu opens on the group that holds the page being read.
 * Every link is still in the page; the other groups are only hidden.
 *
 * Closes when you leave it, and when the page changes under it: a native
 * <details> does neither on its own (see settings-dismiss.tsx).
 */
/** The most rows a menu has before its groups become buttons. */
const LONG = 8;

export function VersionPicker({
  label,
  count,
  rankLabel,
  groups,
  items,
  lang,
}: {
  label: string;
  /** "7 versions": the summary says how many forms there are to find. */
  count: string;
  /** "#{n}", already localised, with {n} to fill. */
  rankLabel: string;
  /** The headings, localised, in the order they are drawn. */
  groups: { id: string; name: string }[];
  items: {
    key: string;
    /** The character it is a version of: the key a pick is saved under. */
    base: string;
    group?: string;
    href: string;
    name: string;
    image: string | null;
    rank: number;
    current: boolean;
    record?: boolean;
    /** A different person: a visit to their page, not a pick. */
    person?: boolean;
  }[];
  lang: string;
}) {
  const ref = useRef<HTMLDetailsElement>(null);
  const headId = useId();
  const pathname = usePathname();
  const current = items.find((i) => i.current) ?? items[0]!;
  const shown = groups.filter((g) => items.some((i) => i.group === g.id));
  const filtered = items.length > LONG && shown.length > 1;
  /* The choice belongs to the page it was made on: the next page opens on
     its own group. */
  const [picked, setPicked] = useState({ on: pathname, group: "" });
  const open =
    picked.on === pathname && picked.group ? picked.group : (current.group ?? shown[0]?.id);
  const listRef = useRef<HTMLUListElement>(null);

  const pick = (group: string) => {
    setPicked({ on: pathname, group });
    /* The new group starts at its first row, and the buttons stay where the
       finger is: back up only as far as where they stick. */
    const list = listRef.current;
    const first = list?.firstElementChild;
    if (list && first instanceof HTMLElement)
      list.scrollTop = Math.min(list.scrollTop, first.offsetTop + first.offsetHeight);
  };

  /* Only when the page changes: on the first run it shut a menu the reader had
     opened while the script was still loading. */
  const seenOn = useRef(pathname);
  useEffect(() => {
    if (seenOn.current === pathname) return;
    seenOn.current = pathname;
    ref.current?.removeAttribute("open");
  }, [pathname]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const onDown = (e: Event) => {
      if (el.open && e.target instanceof Node && !el.contains(e.target))
        el.removeAttribute("open");
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape" || !el.open) return;
      el.removeAttribute("open");
      el.querySelector("summary")?.focus();
    };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  const row = (i: (typeof items)[number]) => (
    <li key={i.href}>
      <Link
        href={i.href}
        className="version-menu-item"
        aria-current={i.current ? "page" : undefined}
        onClick={() => {
          if (!i.person) chooseVersion(i.base, i.key, i.record);
        }}
        /* REPLACE, not push: switching form is changing this page,
           not going somewhere. Pushed, "All characters" (a history
           back) walked through every form picked before reaching the
           grid. */
        replace
      >
        <Avatar src={i.image} name={i.name} />
        <bdi lang={lang} className="version-menu-name">
          {i.name}
        </bdi>
        <span className="version-menu-rank tabular">
          {rankLabel.replace("{n}", String(i.rank))}
        </span>
      </Link>
    </li>
  );

  return (
    <details ref={ref} className="version-menu">
      {/* A small chip, the count of forms. Its accessible name says what it
          is and which form is showing; the visible text stays short so it
          fits on the name line. */}
      <summary>
        <span className="sr-only">
          {label}: <bdi lang={lang}>{current.name}</bdi>,{" "}
        </span>
        <span className="version-menu-count">{count}</span>
        <span className="settings-caret" aria-hidden="true" />
      </summary>
      <ul
        ref={listRef}
        className="version-menu-list"
        role="list"
        data-filtered={filtered || undefined}
      >
        {items.filter((i) => !i.group).map(row)}
        {filtered && (
          <li className="version-menu-filter">
            {shown.map((g) => (
              <button
                key={g.id}
                type="button"
                aria-pressed={g.id === open}
                aria-controls={`${headId}-${g.id}-rows`}
                onClick={() => pick(g.id)}
              >
                <span>{g.name}</span>
                <span className="version-menu-size tabular">
                  {items.filter((i) => i.group === g.id).length}
                </span>
              </button>
            ))}
          </li>
        )}
        {shown.map((g) => {
          const own = items.filter((i) => i.group === g.id);
          return (
            <li
              key={g.id}
              id={`${headId}-${g.id}-rows`}
              className="version-menu-group"
              hidden={filtered && g.id !== open}
            >
              {/* Not a heading: the page's outline is the character's, and a
                  menu does not add to it. The list is named by it instead,
                  also when the button above says it and it is not drawn. */}
              <div id={`${headId}-${g.id}`} className="version-menu-head" hidden={filtered}>
                <span>{g.name}</span>
                <span className="version-menu-size tabular">{own.length}</span>
              </div>
              <ul role="list" aria-labelledby={`${headId}-${g.id}`}>
                {own.map(row)}
              </ul>
            </li>
          );
        })}
      </ul>
    </details>
  );
}
