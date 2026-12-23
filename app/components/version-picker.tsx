"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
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
 * shows, and the rows stay in the base's order: base first, then the forms.
 *
 * Closes when you leave it, and when the page changes under it: a native
 * <details> does neither on its own (see settings-dismiss.tsx).
 */
export function VersionPicker({
  baseId,
  label,
  count,
  rankLabel,
  items,
  lang,
}: {
  /** The character the forms belong to: the key a pick is saved under. */
  baseId: string;
  label: string;
  /** "7 versions": the summary says how many forms there are to find. */
  count: string;
  /** "#{n}", already localised, with {n} to fill. */
  rankLabel: string;
  items: {
    key: string;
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
  const pathname = usePathname();
  const current = items.find((i) => i.current) ?? items[0]!;

  useEffect(() => {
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
      <ul className="version-menu-list" role="list">
        {items.map((i) => (
          <li key={i.href}>
            <Link
              href={i.href}
              className="version-menu-item"
              aria-current={i.current ? "page" : undefined}
              onClick={() => {
                if (!i.person) chooseVersion(baseId, i.key, i.record);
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
        ))}
      </ul>
    </details>
  );
}
