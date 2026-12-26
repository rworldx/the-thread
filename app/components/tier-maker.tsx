"use client";

import {
  memo,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
  type MouseEvent as ReactMouseEvent,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
  type RefObject,
} from "react";
import { useTranslations } from "next-intl";
import { imageSources } from "@/image-loader";
import { normalise, squash } from "@/lib/search";
import { storageGet, storageSet } from "@/lib/storage";
import { SafeImage } from "./safe-image";
import { teamShowsVersion } from "@/lib/character-filters";
import { singleRecords, useVersionChoices } from "@/lib/version-choice";
import { onRadioKeys, tabStop } from "./radio-keys";
import {
  CheckIcon,
  DownloadIcon,
  LinkIcon,
  RemoveIcon,
  ResetIcon,
} from "./icons";

/**
 * A TIER LIST: rows you name and colour, pictures you drop into them.
 *
 * THREE WAYS TO MOVE A PICTURE, and every one of them reaches every row:
 *
 *   DRAG      a mouse drags after 5px of travel; a finger has to rest for a
 *             quarter of a second first, so a flick still scrolls the page.
 *   TAP       tap a picture to select it, then tap a row (or a picture in a
 *             row, to go in front of it). This is the phone path, and the
 *             one voice control can drive.
 *   KEYBOARD  Space picks a picture up, the arrows move it between and
 *             along the rows, Space puts it down and Escape puts it back.
 *
 * ANY PICTURE CAN BE REMOVED, from a row or from the tray: select it and the
 * tray's head offers Remove, or press Delete on it. While the tray is narrowed
 * to a pick, every picture in it carries its own cross as well. "Show all" brings removed
 * pictures back, and so does ticking them in the picker.
 *
 * Dragging is never the only way (WCAG 2.5.7). Every move is announced in a
 * live region, because a picture changing rows is otherwise silent.
 *
 * THE BOARD IS KEPT PER KIND in localStorage, so the projects list and the
 * characters list never overwrite each other. Destructive actions — start
 * over, delete a row, opening a shared link — are not confirmed;
 * they are undoable for eight seconds instead.
 */

export type TierItem = {
  id: string;
  name: string;
  nameEn: string;
  src: string | null;
  /** Every filter chip this item answers to. */
  tags: string[];
  /**
   * A version, kept out of the tray until "Show versions" is ticked. "form"
   * is listed as "base/key"; a "record" has a page of its own, and a search
   * that no character answers finds it, as on the characters page.
   */
  version?: "form" | "record";
  /** Whose version it is: the character's id, and the name to search by. */
  base?: string;
  of?: string;
  /** Its other names, to search by. */
  also?: string[];
  /** What its versions are called. With versions off they have no tile, so
      "Cosmic Ghost Rider" finds the Punisher, as on the characters page. */
  formNames?: string[];
  /** The version this tile wears just now, as "base/key". */
  wears?: string;
  /** A year, for titles. Shown to screen readers, not on the tile. */
  note: string | null;
  /** A character's forms, by the key a pick is saved under. */
  versions?: Record<
    string,
    { name: string; nameEn: string; image: string | null; record?: string }
  >;
};

type Kind = "projects" | "characters";

/**
 * A ROW OF FILTER CHIPS. One chip per group can be on, and the groups AND
 * together: "Villains" and "Mutants" is villains who are mutants. A chip with
 * a `parent` is hidden until its parent is on — the mutant levels unfold
 * under Mutants, exactly as on the characters page.
 */
export type FilterGroup = {
  id: string;
  label: string;
  chips: { id: string; label: string; parent?: string; parentLabel?: string }[];
};

/**
 * The palette, in the order a new row walks through it. TierMaker's own
 * pastels, on purpose: this is the colour language every tier list uses, and the label sits on it
 * in near-black, which passes 4.5:1 on all eleven.
 */
const COLORS = [
  "red",
  "orange",
  "amber",
  "yellow",
  "lime",
  "green",
  "cyan",
  "blue",
  "violet",
  "pink",
  "gray",
] as const;
type Color = (typeof COLORS)[number];

/**
 * THE SAME VALUES AS `.tier-label[data-color]` in globals.css. The saved image
 * is drawn on a canvas, which cannot read a stylesheet, so they live in both
 * places. Change one, change the other.
 */
const COLOR_HEX: Record<Color, string> = {
  red: "#ff7f7f",
  orange: "#ffbf7f",
  amber: "#ffdf7f",
  yellow: "#ffff7f",
  lime: "#bfff7f",
  green: "#7fff7f",
  cyan: "#7fffff",
  blue: "#7fbfff",
  violet: "#7f7fff",
  pink: "#ff7fff",
  gray: "#cfcfcf",
};

/** The default rows, S to F, in TierMaker's first six colours. */
const DEFAULT_COLORS: readonly Color[] = [
  "red",
  "orange",
  "amber",
  "yellow",
  "lime",
  "green",
];

const POOL = "pool";
const MAX_ROWS = 12;
const MAX_LABEL = 24;

type Row = { id: string; label: string; color: Color };
/**
 * `pick` is the random subset the tray is narrowed to, when the reader asked
 * for one. Null means the whole catalogue. It travels with the board, so a
 * shared link carries the same twenty pictures.
 */
type Board = {
  rows: Row[];
  placed: Record<string, string[]>;
  pick?: string[] | null;
  /** Pictures the reader removed: in no row and not in the tray. */
  out?: string[];
};

/** The wire shape, for storage and the share link: short keys, no ids. */
type Wire = {
  v: 1;
  r: { l: string; c: string; i: string[] }[];
  p?: string[];
  x?: string[];
};

let rowSeq = 0;
const newRowId = () => `r${Date.now().toString(36)}${(rowSeq++).toString(36)}`;

function defaultBoard(labelsCsv: string): Board {
  const labels = labelsCsv.split(",");
  const colors = DEFAULT_COLORS;
  /* Fixed ids for the first paint, so the server and the client agree. */
  const rows = labels.map((label, i) => ({
    id: `d${i}`,
    label,
    color: colors[i] ?? "gray",
  }));
  return { rows, placed: {} };
}

/**
 * A ROW STILL CARRYING A STARTING NAME speaks the reader's language. A board
 * saved on the Arabic page and opened on the English one (or the reverse)
 * would otherwise keep the first language's names. Only a name that is some
 * language's default for that same position is swapped; a renamed row, or a
 * default name moved to another position, is the reader's own and stays.
 */
function localiseDefaults(b: Board, current: string, all: string[]): Board {
  const here = current.split(",");
  const sets = all.map((csv) => csv.split(","));
  let changed = false;
  const rows = b.rows.map((r, i) => {
    const mine = here[i];
    if (!mine || r.label === mine) return r;
    if (!sets.some((set) => set[i] === r.label)) return r;
    changed = true;
    return { ...r, label: mine };
  });
  return changed ? { ...b, rows } : b;
}

function toWire(b: Board): Wire {
  const w: Wire = {
    v: 1,
    r: b.rows.map((r) => ({ l: r.label, c: r.color, i: b.placed[r.id] ?? [] })),
  };
  if (b.pick) w.p = b.pick;
  if (b.out?.length) w.x = b.out;
  return w;
}

function fromWire(w: unknown, known: ReadonlySet<string>): Board | null {
  if (
    !w ||
    typeof w !== "object" ||
    (w as Wire).v !== 1 ||
    !Array.isArray((w as Wire).r)
  )
    return null;
  const seen = new Set<string>();
  const rows: Row[] = [];
  const placed: Record<string, string[]> = {};
  for (const r of (w as Wire).r.slice(0, MAX_ROWS)) {
    if (!r || typeof r.l !== "string") continue;
    const id = newRowId();
    rows.push({
      id,
      label: r.l.slice(0, MAX_LABEL),
      color: (COLORS as readonly string[]).includes(r.c)
        ? (r.c as Color)
        : "gray",
    });
    /* An id that no longer exists — a title renamed, a character merged — is
       dropped rather than kept as an invisible ghost in the row. */
    placed[id] = (Array.isArray(r.i) ? r.i : []).filter(
      (x): x is string =>
        typeof x === "string" && known.has(x) && !seen.has(x) && !!seen.add(x),
    );
  }
  const ids = (list: unknown) =>
    Array.isArray(list)
      ? [
          ...new Set(
            list.filter(
              (x): x is string => typeof x === "string" && known.has(x),
            ),
          ),
        ]
      : [];
  const p = (w as Wire).p;
  const pick = ids(p);
  return rows.length
    ? {
        rows,
        placed,
        /* A pick emptied by hand stays empty; one whose every id has gone
           from the site is no pick at all. */
        pick: pick.length || (Array.isArray(p) && !p.length) ? pick : null,
        out: ids((w as Wire).x).filter((x) => !seen.has(x)),
      }
    : null;
}

/** base64url of UTF-8 JSON. Arabic row names survive the round trip. */
function encode(w: Wire): string {
  const bytes = new TextEncoder().encode(JSON.stringify(w));
  let s = "";
  bytes.forEach((b) => (s += String.fromCharCode(b)));
  return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}
function decode(s: string): unknown {
  try {
    const bin = atob(s.replace(/-/g, "+").replace(/_/g, "/"));
    return JSON.parse(
      new TextDecoder().decode(Uint8Array.from(bin, (c) => c.charCodeAt(0))),
    );
  } catch {
    return null;
  }
}

function zoneOf(b: Board, id: string): string {
  for (const r of b.rows) if (b.placed[r.id]?.includes(id)) return r.id;
  return POOL;
}

/** Pictures coming back to a narrowed tray join the pick, or they would be in
    no row and hidden from the tray as well. */
function intoTray(b: Board, ids: string[]): Board {
  return b.pick ? { ...b, pick: [...new Set([...b.pick, ...ids])] } : b;
}

/** `index` counts the destination list WITHOUT the item being moved. */
function moveItem(b: Board, id: string, to: string, index: number): Board {
  const placed: Record<string, string[]> = {};
  for (const r of b.rows)
    placed[r.id] = (b.placed[r.id] ?? []).filter((x) => x !== id);
  if (to !== POOL) {
    const list = placed[to] ?? [];
    list.splice(Math.max(0, Math.min(index, list.length)), 0, id);
    placed[to] = list;
  }
  return to === POOL ? intoTray({ ...b, placed }, [id]) : { ...b, placed };
}

/** S above S is SS; F below F is G. Anything else is just "New". */
function labelAbove(top: string | undefined): string | null {
  return top && /^S{1,5}$/.test(top) ? `${top}S` : null;
}
function labelBelow(bottom: string | undefined): string | null {
  return bottom && /^[A-Y]$/.test(bottom)
    ? String.fromCharCode(bottom.charCodeAt(0) + 1)
    : null;
}
function colorStep(c: Color | undefined, step: number): Color {
  const ring = COLORS.filter((x) => x !== "gray");
  const i =
    c && c !== "gray" ? ring.indexOf(c) : step > 0 ? ring.length - 1 : 0;
  return ring[(i + step + ring.length) % ring.length]!;
}

const stillMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const itemSel = (id: string) => `[data-item="${CSS.escape(id)}"]`;

/** One rhythm for every glide on the board: the moved card and its neighbours. */
const GLIDE_MS = 220;
const GLIDE_EASE = "cubic-bezier(0.23, 1, 0.32, 1)";

/**
 * SLIDE A CARD FROM WHERE IT WAS DRAWN TO WHERE IT IS.
 *
 * Measured from CENTRES, with the size folded in: the ghost under the finger
 * is lifted to 1.05, and a card from the picker is bigger than a card in a
 * row. Translating corner to corner made it land off-centre and then pop to
 * its new size on the last frame.
 */
function glideFrom(el: HTMLElement, from: DOMRect | null) {
  if (!from || stillMotion()) return;
  const to = el.getBoundingClientRect();
  if (!to.width) return;
  const dx = from.left + from.width / 2 - (to.left + to.width / 2);
  const dy = from.top + from.height / 2 - (to.top + to.height / 2);
  const s = from.width / to.width;
  if (Math.abs(dx) < 1 && Math.abs(dy) < 1 && Math.abs(s - 1) < 0.01) return;
  el.animate(
    [
      { transform: `translate(${dx}px, ${dy}px) scale(${s})` },
      { transform: "none" },
    ],
    { duration: GLIDE_MS, easing: GLIDE_EASE },
  );
}

type Held = { id: string; mode: "held" | "tap"; zone: string; index: number };

type Handlers = {
  pointerDown: (e: ReactPointerEvent<HTMLButtonElement>, id: string) => void;
  click: (id: string, zone: string) => void;
  key: (
    e: ReactKeyboardEvent<HTMLButtonElement>,
    id: string,
    zone: string,
  ) => void;
  focus: (id: string, zone: string) => void;
  remove: (id: string) => void;
};

export function TierMaker({
  kind,
  items: baseItems,
  filters,
  locale,
  kindNav,
  defaultRowSets = [],
}: {
  kind: Kind;
  /** Every language's `defaultRows`, to translate untouched row names. */
  defaultRowSets?: string[];
  items: TierItem[];
  filters: FilterGroup[];
  /** The Films / Characters switch, rendered by the page and placed here so
      it shares one line with the actions. */
  kindNav?: ReactNode;
  locale: string;
}) {
  const t = useTranslations("tiers");
  const storeKey = `tier:v1:${kind}`;
  /**
   * EACH CHARACTER IN THE FORM THE READER PICKED on its page: the art and
   * the name change, the id does not, so a board already sorted keeps every
   * tile where it was. Picking another form updates the board in place.
   */
  const saved = useVersionChoices();
  /** Every version as a tile of its own, as on the characters page. */
  const [showVersions, setShowVersions] = useState(false);
  const hasVersions = baseItems.some((i) => i.version);
  const [board, setBoard] = useState<Board>(() =>
    defaultBoard(t("defaultRows")),
  );
  const placedSet = useMemo(
    () => new Set(Object.values(board.placed).flat()),
    [board.placed],
  );
  const pickSet = useMemo(
    () => (board.pick ? new Set(board.pick) : null),
    [board.pick],
  );
  const items = useMemo(() => {
    const byId = new Map(baseItems.map((i) => [i.id, i]));
    /* With the versions listed no tile wears a pick: each has its own. And a
       version already on the board as itself is not worn by its base too. */
    const onBoard = (id: string) => placedSet.has(id) || !!pickSet?.has(id);
    const choices = showVersions
      ? {}
      : Object.fromEntries(
          Object.entries(
            singleRecords(saved, (b, k) => byId.get(b)?.versions?.[k]),
          ).filter(([b, k]) => !onBoard(`${b}/${k}`) && !onBoard(k)),
        );
    /* A form that is its own character (Infinity Ultron) is already on the
       board as the tile it was picked on, so its own tile stands down. */
    const taken = new Set(
      baseItems.flatMap((i) => {
        const r = i.versions?.[choices[i.id] ?? ""]?.record;
        return r ? [r] : [];
      }),
    );
    return baseItems
      .filter((i) => !taken.has(i.id))
      .map((i) => {
        const v = i.versions?.[choices[i.id] ?? ""];
        /* The filters judge the form it wears, not the character under it. */
        const form = v && (byId.get(`${i.id}/${choices[i.id]}`) ?? byId.get(v.record ?? ""));
        return v
          ? {
              ...i,
              name: v.name,
              nameEn: v.nameEn,
              src: v.image,
              tags: form?.tags ?? i.tags,
              wears: `${i.id}/${choices[i.id]}`,
            }
          : i;
      });
  }, [baseItems, saved, showVersions, placedSet, pickSet]);

  const itemMap = useMemo(() => new Map(items.map((i) => [i.id, i])), [items]);
  const known = useMemo(() => new Set(baseItems.map((i) => i.id)), [baseItems]);
  /** Each character's own chips, whatever form its tile wears. */
  const ownTags = useMemo(
    () => new Map(baseItems.map((i) => [i.id, i.tags])),
    [baseItems],
  );

  const [ready, setReady] = useState(false);
  const [held, setHeld] = useState<Held | null>(null);
  const [q, setQ] = useState("");
  /** Group id to the chip that is on in it. Absent means "any". */
  const [active, setActive] = useState<Record<string, string>>({});
  /** Per filter group: the parent whose children were put away. */
  const [folded, setFolded] = useState<Record<string, string | undefined>>({});
  const [filtersOpen, setFiltersOpen] = useState(false);
  /**
   * PHONE ONLY: the tray is a one-line strip of pictures until "More" opens
   * its search, filters and pick tools. A strip leaves the table nearly the
   * whole screen; on a desktop the tray is a side panel and this does nothing.
   */
  const [expanded, setExpanded] = useState(false);
  const expandedRef = useRef(expanded);
  expandedRef.current = expanded;
  /* The opened tray is a BOTTOM SHEET on a phone: it leaves the page flow
     and rises over the table. The spacer holds the strip's place meanwhile,
     so the page under the sheet does not jump up by the strip's height. */
  const poolRef = useRef<HTMLElement>(null);
  const spacerRef = useRef<HTMLDivElement>(null);
  const peekHeight = useRef(0);
  const activeChips = Object.values(active);
  const matches = (i: TierItem) => activeChips.every((c) => i.tags.includes(c));
  /* A team that had this version on it and not its character shows the
     version, as the characters page does, unless the character wears it. */
  const standsIn = (i: TierItem) =>
    itemMap.get(i.base ?? "")?.wears !== i.id &&
    activeChips.some((c) =>
      teamShowsVersion(c, !!ownTags.get(i.base ?? "")?.includes(c)),
    );
  const [editing, setEditing] = useState<string | null>(null);
  const [focusIn, setFocusIn] = useState<Record<string, string>>({});
  const [live, setLive] = useState("");
  const [undo, setUndo] = useState<{ board: Board; message: string } | null>(
    null,
  );
  const [saving, setSaving] = useState(false);
  /* "Copied" on the button itself for a moment: the live region tells a
     screen reader, this tells everyone else, right where they clicked. */
  const [copied, setCopied] = useState(false);
  const [howMany, setHowMany] = useState("20");
  /* The tray folds down to its header line, for a reader who wants the whole
     board on screen — to read it back, or to screenshot it. Remembered. */
  const [trayOpen, setTrayOpen] = useState(true);
  /**
   * CHOOSING: the reader's own pick, as opposed to the random one. While it
   * is on, a tap in the tray ticks a picture instead of selecting it to place,
   * and nothing can be dragged — two meanings for one tap would be a trap.
   */
  const [choosing, setChoosing] = useState<Set<string> | null>(null);
  const choosingRef = useRef(choosing);
  choosingRef.current = choosing;

  const boardRef = useRef(board);
  boardRef.current = board;
  const heldRef = useRef(held);
  heldRef.current = held;
  const closeSheetRef = useRef(() => {});
  const flip = useRef<{
    id: string;
    rect: DOMRect | null;
    focus: boolean;
    /** Where every OTHER picture in the two rows touched sat before. */
    others: Map<string, DOMRect>;
  } | null>(null);
  /** The picture to focus once a removed one is gone. */
  const focusNext = useRef<{ zone: string; id: string } | null>(null);
  const undoTimer = useRef(0);
  const sheetRef = useRef<HTMLDivElement>(null);
  /* THE ASK BEFORE A BIG LOSS. Undo still follows, but wiping a finished
     board or a full row deserves a question first: the toast is easy to
     miss. A small loss (an empty row) is still one click. */
  const confirmRef = useRef<HTMLDialogElement>(null);
  const [confirm, setConfirm] = useState<
    { kind: "reset" } | { kind: "delete"; id: string } | null
  >(null);

  /* LOAD once, after hydration: a shared link wins over the saved board, and
     the saved board is offered back through Undo rather than lost. */
  useEffect(() => {
    let saved: Board | null = null;
    try {
      const raw = storageGet(storeKey);
      if (raw) saved = fromWire(JSON.parse(raw), known);
    } catch {
      /* A corrupt save is the same as no save. */
    }
    const shared = /^#b=([A-Za-z0-9_-]+)$/.exec(window.location.hash);
    const fromLinkRaw = shared ? fromWire(decode(shared[1]!), known) : null;
    const fromLink =
      fromLinkRaw &&
      localiseDefaults(fromLinkRaw, t("defaultRows"), defaultRowSets);
    if (saved)
      saved = localiseDefaults(saved, t("defaultRows"), defaultRowSets);
    if (fromLink) {
      setBoard(fromLink);
      offerUndo(saved ?? boardRef.current, t("sharedOpened"));
      history.replaceState(
        null,
        "",
        window.location.pathname + window.location.search,
      );
    } else if (saved) {
      setBoard(saved);
    }
    if (storageGet("tier:tray") === "closed") setTrayOpen(false);
    if (storageGet("tier:versions") === "on") setShowVersions(true);
    setReady(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (ready) storageSet(storeKey, JSON.stringify(toWire(board)));
  }, [board, ready, storeKey]);

  useEffect(() => () => window.clearTimeout(undoTimer.current), []);

  /* Cmd/Ctrl+Z while the undo offer is up, unless the reader is typing. */
  const restoreRef = useRef<() => void>(() => {});
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (
        !(e.metaKey || e.ctrlKey) ||
        e.key.toLowerCase() !== "z" ||
        e.shiftKey
      )
        return;
      const el = document.activeElement;
      if (el instanceof HTMLInputElement || el instanceof HTMLTextAreaElement)
        return;
      e.preventDefault();
      restoreRef.current();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  /* WHILE THE SHEET IS UP (phone only): the page behind it holds still,
     its spacer keeps the strip's place, and Escape closes it — except
     mid-choosing, which ends only with Use these or Cancel. */
  const sheetUp = expanded || choosing !== null;
  useLayoutEffect(() => {
    if (!sheetUp || !window.matchMedia("(max-width: 63.999rem)").matches)
      return;
    if (spacerRef.current)
      spacerRef.current.style.blockSize = `${peekHeight.current}px`;
    const root = document.documentElement;
    root.dataset.tierSheet = "open";
    /* THE PAGE BEHIND IS OUT OF REACH while the sheet is up: everything
       outside it goes inert, so Tab cannot wander onto a poster hidden
       under the backdrop. The backdrop itself, the toasts, and any dialog
       or row editor opened from the sheet stay live. */
    const keepLive =
      ".tier-sheet-scrim, .tier-pool-spacer, .tier-status, dialog, [popover]";
    const madeInert: Element[] = [];
    for (
      let el: Element | null = poolRef.current;
      el && el !== document.body;
      el = el.parentElement
    ) {
      for (const sib of el.parentElement?.children ?? []) {
        if (sib === el || sib.matches(keepLive) || sib.hasAttribute("inert"))
          continue;
        sib.setAttribute("inert", "");
        madeInert.push(sib);
      }
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape" || e.defaultPrevented || choosingRef.current)
        return;
      if (document.querySelector(":popover-open, dialog[open]")) return;
      closeSheetRef.current();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      delete root.dataset.tierSheet;
      for (const el of madeInert) el.removeAttribute("inert");
      window.removeEventListener("keydown", onKey);
    };
  }, [sheetUp]);

  useLayoutEffect(() => {
    const f = focusNext.current;
    if (!f) return;
    focusNext.current = null;
    document
      .querySelector<HTMLElement>(`[data-zone="${f.zone}"] ${itemSel(f.id)}`)
      ?.focus();
  }, [board]);

  /* SPATIAL CONTINUITY. A picture that changes rows slides from where it was
     to where it lands, so the eye follows it instead of hunting for it. */
  useLayoutEffect(() => {
    const f = flip.current;
    if (!f) return;
    flip.current = null;
    const el = document.querySelector<HTMLElement>(itemSel(f.id));
    if (!el) return;
    if (f.focus) el.focus({ preventScroll: false });
    if (!f.rect || stillMotion()) return;
    /* THE NEIGHBOURS GLIDE TOO. Without this the moved picture slid while
       every picture after it jumped a slot, which read as a glitch. */
    f.others.forEach((was, other) => {
      const o = document.querySelector<HTMLElement>(itemSel(other));
      if (!o) return;
      const now = o.getBoundingClientRect();
      const ox = was.left - now.left;
      const oy = was.top - now.top;
      if (Math.abs(ox) < 1 && Math.abs(oy) < 1) return;
      /* A card pushed onto the NEXT LINE of the row appears there at once.
         Gliding it would drag it diagonally back across the whole line,
         which reads as the card flying away rather than wrapping. */
      if (Math.abs(oy) > 4) return;
      o.animate(
        [{ transform: `translate(${ox}px, ${oy}px)` }, { transform: "none" }],
        {
          duration: GLIDE_MS,
          easing: GLIDE_EASE,
        },
      );
    });
    glideFrom(el, f.rect);
  }, [board]);

  function announce(message: string) {
    /* Clearing first makes a repeated sentence ("X in S, 1 of 1") speak again. */
    setLive("");
    requestAnimationFrame(() => setLive(message));
  }

  function offerUndo(previous: Board, message: string) {
    window.clearTimeout(undoTimer.current);
    setUndo({ board: previous, message });
    announce(message);
    undoTimer.current = window.setTimeout(() => setUndo(null), 8000);
  }

  function placedMessage(b: Board, id: string): string {
    const name = itemMap.get(id)?.name ?? id;
    const zone = zoneOf(b, id);
    if (zone === POOL) return t("unranked", { name });
    const row = b.rows.find((r) => r.id === zone)!;
    const list = b.placed[zone] ?? [];
    return t("placed", {
      name,
      row: row.label,
      pos: list.indexOf(id) + 1,
      total: list.length,
    });
  }

  function commit(
    id: string,
    to: string,
    index: number,
    opts: { rect?: DOMRect | null; focus?: boolean; silent?: boolean } = {},
  ) {
    const before =
      document.querySelector(itemSel(id))?.getBoundingClientRect() ?? null;
    const next = moveItem(boardRef.current, id, to, index);
    /* The rows the picture leaves and enters — never the pool, whose
       hundreds of pictures are not worth measuring for a glide. */
    const others = new Map<string, DOMRect>();
    if (!opts.focus) {
      const from = zoneOf(boardRef.current, id);
      for (const z of new Set([from, to])) {
        if (z === POOL) continue;
        document
          .querySelectorAll<HTMLElement>(`[data-zone="${z}"] [data-item]`)
          .forEach((x) => {
            if (x.dataset.item !== id)
              others.set(x.dataset.item!, x.getBoundingClientRect());
          });
      }
    }
    /* Keyboard moves (`focus`) do not slide: they repeat dozens of times in a
       row, and an animation on every arrow press would only feel like lag. */
    flip.current = {
      id,
      rect: opts.focus ? null : (opts.rect ?? before),
      focus: !!opts.focus,
      others,
    };
    boardRef.current = next;
    setBoard(next);
    if (!opts.silent) announce(placedMessage(next, id));
  }

  /** Out of its row, the tray and the pick. Undo or Show all brings it back. */
  function removeItem(id: string) {
    const b = boardRef.current;
    const zone = zoneOf(b, id);
    const shown = [
      ...document.querySelectorAll<HTMLElement>(
        `[data-zone="${zone}"] [data-item]`,
      ),
    ].map((x) => x.dataset.item!);
    const i = shown.indexOf(id);
    const next = shown[i + 1] ?? shown[i - 1];
    if (next) focusNext.current = { zone, id: next };
    const placed = Object.fromEntries(
      Object.entries(b.placed).map(([z, l]) => [z, l.filter((x) => x !== id)]),
    );
    setBoard({
      ...b,
      placed,
      pick: b.pick?.filter((x) => x !== id) ?? null,
      out: [...(b.out ?? []), id],
    });
    setHeld(null);
    offerUndo(b, t("removed", { name: itemMap.get(id)?.name ?? id }));
  }

  /* ───────────────────────── DRAG ───────────────────────── */

  type Drag = {
    id: string;
    pointerId: number;
    x0: number;
    y0: number;
    x: number;
    y: number;
    offX: number;
    offY: number;
    touch: boolean;
    started: boolean;
    timer: number;
    raf: number;
    ghost: HTMLElement | null;
    src: HTMLElement;
    target: { zone: string; index: number } | null;
  };
  const drag = useRef<Drag | null>(null);
  const suppressClick = useRef(false);

  function clearMarks() {
    document
      .querySelectorAll<HTMLElement>("[data-over]")
      .forEach((el) => el.removeAttribute("data-over"));
    document
      .querySelectorAll<HTMLElement>("[data-shift]")
      .forEach((el) => el.removeAttribute("data-shift"));
  }

  function hitTest(d: Drag) {
    const el = document.elementFromPoint(d.x, d.y);
    const zoneEl = el?.closest<HTMLElement>("[data-zone]");
    if (!el || !zoneEl) {
      if (d.target) clearMarks();
      d.target = null;
      return;
    }
    const zone = zoneEl.dataset.zone!;
    const tiles = [
      ...zoneEl.querySelectorAll<HTMLElement>("[data-item]"),
    ].filter((x) => x !== d.src);
    const tile = el.closest<HTMLElement>("[data-item]");
    let index = tiles.length;
    if (zone !== POOL && tile && tile !== d.src && zoneEl.contains(tile)) {
      const r = tile.getBoundingClientRect();
      const rtl = getComputedStyle(zoneEl).direction === "rtl";
      const mid = r.left + r.width / 2;
      const after = rtl ? d.x < mid : d.x > mid;
      index = tiles.indexOf(tile) + (after ? 1 : 0);
    } else if (zone !== POOL && d.target?.zone === zone && !tile) {
      /* In the gap the parted pictures just opened: keep the slot. Recomputing
         from "nothing under the pointer" would jump to the end of the row and
         the gap would snap shut and open again every frame. */
      index = d.target.index;
    }
    const same = d.target?.zone === zone && d.target.index === index;
    if (!same) {
      clearMarks();
      zoneEl.dataset.over = "true";
      /* PART THE TWO NEIGHBOURS, so the slot opens where the picture will
         land instead of being drawn as a line. */
      if (zone !== POOL) {
        tiles[index - 1]?.setAttribute("data-shift", "before");
        tiles[index]?.setAttribute("data-shift", "after");
      }
    }
    d.target = { zone, index };
  }

  function place(d: Drag) {
    if (!d.ghost) return;
    d.ghost.style.transform = `translate3d(${d.x - d.offX}px, ${d.y - d.offY}px, 0)`;
  }

  /* THE FINGER KEEPS THE PICTURE. Once a held picture lifts, the page must
     not scroll under it, or the browser takes the touch back and cancels
     the drag. The listener is registered for the life of the board, not
     when the drag begins: a touch listener added mid-gesture is ignored on
     iOS, and Chrome only honours preventDefault from listeners that were
     blocking when the touch started. */
  useEffect(() => {
    const blockTouch = (e: TouchEvent) => {
      if (drag.current?.started && e.cancelable) e.preventDefault();
    };
    document.addEventListener("touchmove", blockTouch, { passive: false });
    return () => document.removeEventListener("touchmove", blockTouch);
  }, []);

  function tick() {
    const d = drag.current;
    if (!d?.started) return;
    /* Edge scroll: the board sits above the pool, so on a phone the row you
       want is often off-screen when you pick a picture up. */
    const edge = 64;
    if (d.y < edge) window.scrollBy(0, -Math.ceil((edge - d.y) / 4));
    else if (d.y > window.innerHeight - edge)
      window.scrollBy(0, Math.ceil((d.y - window.innerHeight + edge) / 4));
    hitTest(d);
    d.raf = requestAnimationFrame(tick);
  }

  function begin() {
    const d = drag.current;
    if (!d || d.started) return;
    d.started = true;
    window.clearTimeout(d.timer);
    const r = d.src.getBoundingClientRect();
    const ghost = d.src.cloneNode(true) as HTMLElement;
    ghost.removeAttribute("data-item");
    ghost.classList.add("tier-ghost");
    ghost.setAttribute("aria-hidden", "true");
    ghost.style.width = `${r.width}px`;
    ghost.style.height = `${r.height}px`;
    document.body.append(ghost);
    d.ghost = ghost;
    d.src.dataset.dragging = "true";
    document.documentElement.dataset.tierDragging = "true";
    place(d);
    closeSheetRef.current();
    if (d.touch) navigator.vibrate?.(8);
    window.addEventListener("keydown", onDragKey);
    setHeld(null);
    d.raf = requestAnimationFrame(tick);
  }

  function end(commitDrop: boolean) {
    const d = drag.current;
    if (!d) return;
    drag.current = null;
    window.clearTimeout(d.timer);
    cancelAnimationFrame(d.raf);
    window.removeEventListener("pointermove", onMove);
    window.removeEventListener("pointerup", onUp);
    window.removeEventListener("pointercancel", onCancel);
    window.removeEventListener("keydown", onDragKey);
    clearMarks();
    delete d.src.dataset.dragging;
    delete document.documentElement.dataset.tierDragging;
    const rect = d.ghost?.getBoundingClientRect() ?? null;
    d.ghost?.remove();
    if (!d.started) return;
    /* The click that follows a pointerup must not also select the picture. */
    suppressClick.current = true;
    window.setTimeout(() => (suppressClick.current = false), 0);
    if (commitDrop && d.target)
      commit(d.id, d.target.zone, d.target.index, { rect });
    /* DROPPED NOWHERE, or Escape: the picture flies back to the slot it came
       from instead of vanishing in mid-air. */ else if (rect && !stillMotion())
      glideFrom(d.src, rect);
  }

  function onMove(e: PointerEvent) {
    const d = drag.current;
    if (!d || e.pointerId !== d.pointerId) return;
    d.x = e.clientX;
    d.y = e.clientY;
    if (!d.started) {
      const dist = Math.hypot(d.x - d.x0, d.y - d.y0);
      /* A finger that moves before the hold is up is scrolling, not dragging. */
      if (d.touch) {
        if (dist > 10) end(false);
      } else if (dist > 5) begin();
      return;
    }
    e.preventDefault();
    place(d);
  }
  function onUp(e: PointerEvent) {
    if (drag.current && e.pointerId === drag.current.pointerId) end(true);
  }
  function onCancel() {
    end(false);
  }
  function onDragKey(e: KeyboardEvent) {
    if (e.key === "Escape") end(false);
  }

  /* ───────────────────────── TAP AND KEYBOARD ───────────────────────── */

  const rtl = () => document.documentElement.dir === "rtl";

  const handlers = useRef<Handlers>(null as unknown as Handlers);
  handlers.current = {
    pointerDown(e, id) {
      if (e.button !== 0 || drag.current || choosingRef.current) return;
      const el = e.currentTarget;
      const r = el.getBoundingClientRect();
      const touch = e.pointerType !== "mouse";
      drag.current = {
        id,
        pointerId: e.pointerId,
        x0: e.clientX,
        y0: e.clientY,
        x: e.clientX,
        y: e.clientY,
        offX: e.clientX - r.left,
        offY: e.clientY - r.top,
        touch,
        started: false,
        timer: touch ? window.setTimeout(begin, 260) : 0,
        raf: 0,
        ghost: null,
        src: el,
        target: null,
      };
      window.addEventListener("pointermove", onMove);
      window.addEventListener("pointerup", onUp);
      window.addEventListener("pointercancel", onCancel);
    },

    click(id, zone) {
      if (suppressClick.current) return;
      if (choosingRef.current) {
        if (zone !== POOL) return;
        const next = new Set(choosingRef.current);
        if (next.has(id)) next.delete(id);
        else next.add(id);
        setChoosing(next);
        return;
      }
      const h = heldRef.current;
      const b = boardRef.current;
      const name = itemMap.get(id)?.name ?? id;
      if (h?.id === id) {
        setHeld(null);
        return;
      }
      if (h && zone !== POOL) {
        /* Tapping a picture in a row puts the selected one in front of it. */
        const list = (b.placed[zone] ?? []).filter((x) => x !== h.id);
        commit(h.id, zone, list.indexOf(id));
        setHeld(null);
        return;
      }
      if (h && zone === POOL && zoneOf(b, h.id) !== POOL) {
        commit(h.id, POOL, 0);
        setHeld(null);
        return;
      }
      const index = zone === POOL ? 0 : (b.placed[zone] ?? []).indexOf(id);
      setHeld({ id, mode: "tap", zone, index });
      announce(t("selected", { name }));
      /* Picked from the sheet: it gets out of the way so the rows can be
         tapped. */
      if (zone === POOL && isNarrow()) closeSheet();
    },

    key(e, id, zone) {
      /* Choosing: Space and Enter fall through to the button's own click. */
      if (choosingRef.current && (e.key === " " || e.key === "Enter")) return;
      const h = heldRef.current;
      const b = boardRef.current;
      const name = itemMap.get(id)?.name ?? id;
      const isHeld = h?.id === id && h.mode === "held";

      if (e.key === " " || e.key === "Enter") {
        e.preventDefault();
        if (isHeld) {
          setHeld(null);
          announce(placedMessage(b, id));
        } else {
          const index = zone === POOL ? 0 : (b.placed[zone] ?? []).indexOf(id);
          setHeld({ id, mode: "held", zone, index });
          announce(t("picked", { name }));
        }
        return;
      }

      if (e.key === "Escape" && h?.id === id) {
        e.preventDefault();
        if (isHeld) {
          commit(id, h.zone, h.index, { focus: true, silent: true });
          announce(t("cancelled", { name }));
        }
        setHeld(null);
        return;
      }

      if (
        (e.key === "Delete" || e.key === "Backspace") &&
        !choosingRef.current
      ) {
        e.preventDefault();
        removeItem(id);
        return;
      }

      const order = [...b.rows.map((r) => r.id), POOL];
      const here = zoneOf(b, id);
      const forward = rtl() ? "ArrowLeft" : "ArrowRight";
      const back = rtl() ? "ArrowRight" : "ArrowLeft";

      if (isHeld) {
        if (e.key === "ArrowUp" || e.key === "ArrowDown") {
          e.preventDefault();
          const n = order.indexOf(here) + (e.key === "ArrowDown" ? 1 : -1);
          const to = order[n];
          if (!to) return;
          commit(id, to, to === POOL ? 0 : (b.placed[to] ?? []).length, {
            focus: true,
          });
          setHeld((x) => (x ? { ...x } : x));
          return;
        }
        if ((e.key === forward || e.key === back) && here !== POOL) {
          e.preventDefault();
          const list = b.placed[here] ?? [];
          const i = list.indexOf(id) + (e.key === forward ? 1 : -1);
          if (i < 0 || i >= list.length) return;
          commit(id, here, i, { focus: true });
          return;
        }
        return;
      }

      /* Not held: the arrows move FOCUS, one tab stop per row. */
      const tiles = (z: string) => [
        ...document.querySelectorAll<HTMLElement>(
          `[data-zone="${z}"] [data-item]`,
        ),
      ];
      if (e.key === forward || e.key === back) {
        const list = tiles(zone);
        const i = list.findIndex((x) => x.dataset.item === id);
        const next = list[i + (e.key === forward ? 1 : -1)];
        if (next) {
          e.preventDefault();
          next.focus();
        }
        return;
      }
      if (e.key === "ArrowUp" || e.key === "ArrowDown") {
        const step = e.key === "ArrowDown" ? 1 : -1;
        const mine = tiles(zone);
        const i = Math.max(
          0,
          mine.findIndex((x) => x.dataset.item === id),
        );
        for (
          let n = order.indexOf(zone) + step;
          n >= 0 && n < order.length;
          n += step
        ) {
          const list = tiles(order[n]!);
          if (list.length) {
            e.preventDefault();
            list[Math.min(i, list.length - 1)]!.focus();
            return;
          }
        }
      }
    },

    remove(id) {
      removeItem(id);
    },

    focus(id, zone) {
      setFocusIn((f) => (f[zone] === id ? f : { ...f, [zone]: id }));
    },
  };

  function zoneClick(e: ReactMouseEvent<HTMLElement>, zone: string) {
    const h = heldRef.current;
    if (!h || (e.target as HTMLElement).closest("[data-item], .tier-cross"))
      return;
    commit(
      h.id,
      zone,
      zone === POOL ? 0 : (boardRef.current.placed[zone] ?? []).length,
    );
    setHeld(null);
  }

  /* ───────────────────────── ROWS ───────────────────────── */

  function updateRow(id: string, patch: Partial<Row>) {
    setBoard((b) => ({
      ...b,
      rows: b.rows.map((r) => (r.id === id ? { ...r, ...patch } : r)),
    }));
  }

  /** A new row at the top, the bottom, or either side of an existing one. */
  function addRow(where: "top" | "bottom", anchor?: string) {
    const b = boardRef.current;
    if (b.rows.length >= MAX_ROWS) return;
    const at = anchor ? b.rows.findIndex((r) => r.id === anchor) : -1;
    const edge =
      at >= 0
        ? b.rows[at]
        : where === "top"
          ? b.rows[0]
          : b.rows[b.rows.length - 1];
    /* The S-to-SS and F-to-G guesses only make sense at the ends. */
    const end =
      at < 0 || (where === "top" ? at === 0 : at === b.rows.length - 1);
    const guess = end
      ? where === "top"
        ? labelAbove(edge?.label)
        : labelBelow(edge?.label)
      : null;
    const row: Row = {
      id: newRowId(),
      label: guess ?? t("newRow"),
      color: colorStep(edge?.color, where === "top" ? -1 : 1),
    };
    const rows = [...b.rows];
    const i =
      at >= 0
        ? where === "top"
          ? at
          : at + 1
        : where === "top"
          ? 0
          : rows.length;
    rows.splice(i, 0, row);
    setBoard({ ...b, rows });
    if (anchor) setEditing(row.id);
  }

  function moveRow(id: string, step: number) {
    setBoard((b) => {
      const i = b.rows.findIndex((r) => r.id === id);
      const j = i + step;
      if (i < 0 || j < 0 || j >= b.rows.length) return b;
      const rows = [...b.rows];
      [rows[i], rows[j]] = [rows[j]!, rows[i]!];
      return { ...b, rows };
    });
  }

  function emptyRow(id: string) {
    const b = boardRef.current;
    const row = b.rows.find((r) => r.id === id);
    if (!row || !(b.placed[id] ?? []).length) return;
    setBoard(
      intoTray({ ...b, placed: { ...b.placed, [id]: [] } }, b.placed[id]!),
    );
    offerUndo(b, t("rowEmptied", { label: row.label }));
  }

  function askDeleteRow(id: string) {
    const b = boardRef.current;
    if ((b.placed[id] ?? []).length === 0) return deleteRow(id);
    sheetRef.current?.hidePopover();
    setConfirm({ kind: "delete", id });
  }

  function askReset() {
    const b = boardRef.current;
    if (!Object.values(b.placed).some((l) => l.length)) return reset();
    setConfirm({ kind: "reset" });
  }

  /* Open the dialog once its words are rendered; showModal traps focus and
     Escape closes it. */
  useEffect(() => {
    const d = confirmRef.current;
    if (confirm && d && !d.open) d.showModal();
  }, [confirm]);

  function closeConfirm() {
    confirmRef.current?.close();
  }

  function confirmGo() {
    const c = confirm;
    closeConfirm();
    if (!c) return;
    if (c.kind === "reset") reset();
    else deleteRow(c.id);
  }

  function deleteRow(id: string) {
    const b = boardRef.current;
    const row = b.rows.find((r) => r.id === id);
    if (!row || b.rows.length <= 1) return;
    const placed = { ...b.placed };
    delete placed[id];
    sheetRef.current?.hidePopover();
    setEditing(null);
    setBoard(
      intoTray(
        { ...b, rows: b.rows.filter((r) => r.id !== id), placed },
        b.placed[id] ?? [],
      ),
    );
    offerUndo(b, t("rowDeleted", { label: row.label }));
  }

  function reset() {
    const b = boardRef.current;
    setBoard(defaultBoard(t("defaultRows")));
    setHeld(null);
    offerUndo(b, t("resetDone"));
  }

  restoreRef.current = () => restore();
  function restore() {
    if (!undo) return;
    window.clearTimeout(undoTimer.current);
    setBoard(undo.board);
    setUndo(null);
    announce(t("undo"));
  }

  /**
   * RANDOM PICK: rank twenty of seven hundred instead of all of them.
   *
   * Drawn from what is still unranked under the category chip that is on, so
   * "20 X-Men" is a chip and a number. Pictures already in rows stay where
   * they are; the tray just narrows to the draw until Show all.
   */
  function pickRandom() {
    const n = Math.max(1, Math.min(500, Math.floor(Number(howMany)) || 20));
    const b = boardRef.current;
    const gone = new Set([...Object.values(b.placed).flat(), ...(b.out ?? [])]);
    const from = items
      .filter(
        (i) =>
          !gone.has(i.id) &&
          (showVersions || !i.version || standsIn(i)) &&
          matches(i),
      )
      .map((i) => i.id);
    for (let i = from.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [from[i], from[j]] = [from[j]!, from[i]!];
    }
    const pick = from.slice(0, n);
    if (!pick.length) return;
    setBoard({ ...b, pick });
    setActive({});
    setQ("");
    setHeld(null);
    announce(t("pickedNow", { n: pick.length }));
  }

  function toggleTray() {
    /* Hide from inside the sheet folds the sheet away with it. */
    if (trayOpen) setExpanded(false);
    setTrayOpen((open) => {
      storageSet("tier:tray", open ? "closed" : "open");
      return !open;
    });
    setHeld(null);
  }

  const isNarrow = () => window.matchMedia("(max-width: 63.999rem)").matches;

  function openSheet() {
    if (poolRef.current && !expandedRef.current)
      peekHeight.current = poolRef.current.offsetHeight;
    setExpanded(true);
  }

  /** Slides the sheet back down, then folds it to the strip. Instant on a
      desktop, where there is no sheet, and under reduced motion. */
  function closeSheet() {
    if (!expandedRef.current) return;
    const p = poolRef.current;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!p || !isNarrow() || still) {
      setExpanded(false);
      return;
    }
    p.style.transition = "translate 200ms var(--ease-drawer)";
    p.style.translate = "0 100%";
    window.setTimeout(() => {
      p.style.transition = "";
      p.style.translate = "";
      setExpanded(false);
    }, 200);
  }

  /* THE HANDLE. Drag the sheet down to close it, or the strip up to open
     it; a plain tap toggles. The sheet follows the finger 1:1 while it is
     held, and a quick flick counts even when it is short. */
  closeSheetRef.current = closeSheet;

  function onHandleDown(e: React.PointerEvent<HTMLDivElement>) {
    const p = poolRef.current;
    if (!p || !isNarrow()) return;
    const el = e.currentTarget;
    el.setPointerCapture(e.pointerId);
    const y0 = e.clientY;
    const t0 = performance.now();
    const open = expandedRef.current;
    /* The FOLDED strip has the handle too: pulling it up unfolds it. */
    const folded = p.hasAttribute("data-closed");
    const move = (ev: PointerEvent) => {
      const dy = ev.clientY - y0;
      if (open) {
        p.style.transition = "none";
        p.style.translate = `0 ${Math.max(0, dy)}px`;
      }
    };
    const up = (ev: PointerEvent) => {
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerup", up);
      el.removeEventListener("pointercancel", up);
      const dy = ev.clientY - y0;
      const speed = dy / Math.max(1, performance.now() - t0);
      if (open) {
        if (dy > 80 || speed > 0.5) {
          p.style.transition = "";
          closeSheet();
        } else if (Math.abs(dy) < 6) {
          p.style.translate = "";
          p.style.transition = "";
          closeSheet();
        } else {
          /* Not far enough: back up into place. */
          p.style.transition = "translate 200ms var(--ease-drawer)";
          p.style.translate = "";
        }
      } else if (dy < -24 || speed < -0.5 || Math.abs(dy) < 6) {
        if (folded) toggleTray();
        else openSheet();
      }
    };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerup", up);
    el.addEventListener("pointercancel", up);
  }

  function startChoosing() {
    /* Ranked pictures start ticked, so unticking one takes it off the board. */
    const b = boardRef.current;
    setChoosing(
      new Set([...(b.pick ?? []), ...Object.values(b.placed).flat()]),
    );
    setHeld(null);
    if (!trayOpen) toggleTray();
    openSheet();
    announce(t("chooseHint"));
  }

  function useChosen() {
    const chosen = choosingRef.current;
    if (!chosen?.size) return;
    /* Catalogue order, not tap order: the tray reads the same either way. */
    const pick = items.filter((i) => chosen.has(i.id)).map((i) => i.id);
    const b = boardRef.current;
    const placed = Object.fromEntries(
      Object.entries(b.placed).map(([z, l]) => [
        z,
        l.filter((x) => chosen.has(x)),
      ]),
    );
    const lost =
      Object.values(b.placed).flat().length -
      Object.values(placed).flat().length;
    const out = (b.out ?? []).filter((x) => !chosen.has(x));
    setBoard({ ...b, placed, pick, out });
    setChoosing(null);
    if (lost) offerUndo(b, t("unticked", { n: lost }));
    else announce(t("chosenNow", { n: pick.length }));
  }

  function showAll() {
    setBoard((b) => ({ ...b, pick: null, out: [] }));
  }

  async function share() {
    const url = `${window.location.origin}${window.location.pathname}#b=${encode(toWire(board))}`;
    try {
      await navigator.clipboard.writeText(url);
      announce(t("copied"));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      history.replaceState(null, "", url);
      announce(t("copyFailed"));
    }
  }

  async function save() {
    if (saving) return;
    setSaving(true);
    try {
      const blob = await renderBoard(board, itemMap, {
        title: t(
          kind === "projects" ? "imageTitleProjects" : "imageTitleCharacters",
        ),
        rtl: rtl(),
      });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = `tier-list-${kind}.png`;
      a.click();
      window.setTimeout(() => URL.revokeObjectURL(a.href), 4000);
    } catch {
      announce(t("saveFailed"));
    } finally {
      setSaving(false);
    }
  }

  /* ───────────────────────── VIEW ───────────────────────── */

  const outSet = useMemo(() => new Set(board.out), [board.out]);
  const nq = normalise(q.trim());
  const sq = squash(q);
  /* What is still to rank: everything unplaced and not removed, or only that
     part of the pick. The picker shows every picture there is. Versions wait
     for their tick box, unless they are ranked or picked already. */
  const inTray = (i: TierItem, looking: boolean) => {
    const listed =
      showVersions ||
      !i.version ||
      (looking &&
        ((nq !== "" && i.version === "record") ||
          (standsIn(i) && matches(i))));
    if (choosing)
      return (
        listed ||
        choosing.has(i.id) ||
        placedSet.has(i.id) ||
        !!pickSet?.has(i.id)
      );
    if (placedSet.has(i.id) || outSet.has(i.id)) return false;
    return pickSet ? pickSet.has(i.id) : listed;
  };
  const left = items.filter((i) => inTray(i, false));
  const found = items.filter(
    (i) =>
      inTray(i, true) &&
      matches(i) &&
      (!nq ||
        [
          i.name,
          i.nameEn,
          i.of ?? "",
          ...(i.also ?? []),
          ...(showVersions ? [] : (i.formNames ?? [])),
        ].some((n) => normalise(n).includes(nq) || squash(n).includes(sq))),
  );
  /* With versions off a search keeps them off and shows whose version it is:
     "maestro" is the Hulk. The version itself only when nobody else answers,
     as when its character is ranked already. */
  const asked = (i: TierItem) => inTray(i, false) || standsIn(i);
  const pool = found.some(asked) ? found.filter(asked) : found;
  const poolIds = pool.map((i) => i.id);

  const selected = held && !choosing ? itemMap.get(held.id) : undefined;

  const editRow = board.rows.find((r) => r.id === editing) ?? null;
  const editIndex = editRow ? board.rows.indexOf(editRow) : -1;

  const tile = (item: TierItem, zone: string, i: number, list: string[]) => {
    const anchor = focusIn[zone];
    const tabbable =
      anchor && list.includes(anchor) ? anchor === item.id : i === 0;
    return (
      <TierTile
        key={item.id}
        item={item}
        zone={zone}
        tabbable={tabbable}
        held={held?.id === item.id ? held.mode : null}
        removeLabel={
          pickSet && !choosing && zone === POOL
            ? t("removeNamed", { name: item.name })
            : undefined
        }
        chosen={choosing && zone === POOL ? choosing.has(item.id) : undefined}
        handlers={handlers}
      />
    );
  };

  return (
    <div
      className="tier-maker"
      data-holding={held ? "true" : undefined}
      data-choosing={choosing ? "true" : undefined}
    >
      <div className="tier-toolbar">
        {kindNav}
        <div className="tier-actions">
          <button
            type="button"
            className="tier-action tier-quiet"
            onClick={askReset}
          >
            <ResetIcon />
            {t("reset")}
          </button>
          <button
            type="button"
            className="tier-action"
            onClick={share}
            data-done={copied ? "true" : undefined}
          >
            {copied ? <CheckIcon /> : <LinkIcon />}
            {copied ? t("copiedShort") : t("share")}
          </button>
          <button
            type="button"
            className="tier-action tier-primary"
            onClick={save}
            aria-busy={saving || undefined}
            aria-disabled={saving || undefined}
          >
            <DownloadIcon />
            {saving ? t("saving") : t("save")}
          </button>
        </div>
      </div>

      <section className="tier-board" aria-label={t("board")}>
        {/* ONE way to grow the table from outside it, at the end where a
            list grows. A row above any other lives in that row's editor. */}
        <ol className="tier-rows" role="list">
          {board.rows.map((row) => {
            const list = board.placed[row.id] ?? [];
            return (
              <li key={row.id} className="tier-row">
                <button
                  type="button"
                  className="tier-label"
                  data-color={row.color}
                  data-long={
                    /^[A-Za-z0-9+-]{1,4}$/.test(row.label) ? undefined : "true"
                  }
                  popoverTarget="tier-row-sheet"
                  aria-label={t("editRow", { label: row.label })}
                  onClick={() => setEditing(row.id)}
                >
                  <span className="tier-label-text">{row.label}</span>
                </button>
                <ul
                  className="tier-items"
                  role="list"
                  data-zone={row.id}
                  aria-label={row.label}
                  onClick={(e) => zoneClick(e, row.id)}
                >
                  {list.map((id, i) => {
                    const item = itemMap.get(id);
                    return item ? tile(item, row.id, i, list) : null;
                  })}
                </ul>
              </li>
            );
          })}
        </ol>
        <button
          type="button"
          className="tier-add"
          onClick={() => addRow("bottom")}
          disabled={board.rows.length >= MAX_ROWS}
        >
          <span aria-hidden="true">+</span> {t("addRowBottom")}
        </button>
      </section>

      <p className="tier-hint">{t("hint")}</p>

      {sheetUp && (
        <>
          <div
            ref={spacerRef}
            className="tier-pool-spacer"
            aria-hidden="true"
          />
          <div
            className="tier-sheet-scrim"
            aria-hidden="true"
            onClick={() => {
              if (!choosingRef.current) closeSheet();
            }}
          />
        </>
      )}
      <section
        ref={poolRef}
        className="tier-pool"
        aria-labelledby="tier-pool-heading"
        data-closed={trayOpen ? undefined : "true"}
        data-expanded={expanded || choosing ? "true" : undefined}
      >
        <div
          className="tier-sheet-handle"
          aria-hidden="true"
          onPointerDown={onHandleDown}
        />
        <div className="tier-pool-head">
          <div className="tier-pool-title">
            <h2 id="tier-pool-heading">
              {t(choosing ? "poolChoosing" : "pool")}
            </h2>
            <span className="tier-pool-count">
              {choosing
                ? t("chosenCount", { n: choosing.size })
                : board.pick
                  ? t("pickedLeft", { left: left.length, n: board.pick.length })
                  : t("poolCount", { n: left.length })}
            </span>
          </div>
          <div className="tier-pool-tools">
            {choosing && (
              <>
                <button
                  type="button"
                  className="tier-action"
                  onClick={() =>
                    setChoosing(
                      new Set([...choosing, ...pool.map((i) => i.id)]),
                    )
                  }
                >
                  {t("selectShown")}
                </button>
                <button
                  type="button"
                  className="tier-action"
                  disabled={choosing.size === 0}
                  onClick={() => setChoosing(new Set())}
                >
                  {t("clearChosen")}
                </button>
                <button
                  type="button"
                  className="tier-action"
                  onClick={() => setChoosing(null)}
                >
                  {t("cancelChoose")}
                </button>
                <button
                  type="button"
                  className="cta tier-use"
                  disabled={choosing.size === 0}
                  onClick={useChosen}
                >
                  {t("useChosen")}
                </button>
              </>
            )}
            {!choosing && trayOpen && (board.pick || outSet.size > 0) && (
              <button type="button" className="tier-action" onClick={showAll}>
                {t("showAll")}
              </button>
            )}
            {trayOpen && !choosing && (
              <button
                type="button"
                className="tier-action tier-more"
                aria-expanded={expanded}
                onClick={() => (expanded ? closeSheet() : openSheet())}
              >
                {expanded ? t("less") : t("more")}
              </button>
            )}
            {!choosing && (
              <button
                type="button"
                className="tier-action tier-tray-toggle"
                aria-expanded={trayOpen}
                aria-controls="tier-pool-body"
                onClick={toggleTray}
              >
                <span className="tier-tray-toggle-text">
                  {trayOpen ? t("hideTray") : t("showTray")}
                </span>
              </button>
            )}
          </div>
        </div>
        {/* WHAT TO DO WITH THE SELECTED PICTURE, laid over the head so that
            selecting one never pushes the pictures down. */}
        {selected && (
          <div
            className="tier-selected"
            role="group"
            aria-label={selected.name}
          >
            <bdi className="tier-selected-name">{selected.name}</bdi>
            {placedSet.has(selected.id) && (
              <button
                type="button"
                className="tier-action"
                onClick={() => {
                  commit(selected.id, POOL, 0);
                  setHeld(null);
                }}
              >
                {t("unrank")}
              </button>
            )}
            <button
              type="button"
              className="tier-action tier-danger"
              onClick={() => removeItem(selected.id)}
            >
              {t("remove")}
            </button>
          </div>
        )}
        <div id="tier-pool-body" hidden={!trayOpen}>
          <div className="tier-pool-filters">
            <input
              type="search"
              className="search-input tier-search"
              name="tier-search"
              autoComplete="off"
              spellCheck={false}
              aria-label={t("search")}
              placeholder={t(
                kind === "projects" ? "searchProjects" : "searchCharacters",
              )}
              value={q}
              onChange={(e) => setQ(e.target.value)}
            />
            <button
              type="button"
              className="tier-action tier-filter-toggle"
              aria-expanded={filtersOpen}
              aria-controls="tier-filter-panel"
              onClick={() => setFiltersOpen((o) => !o)}
            >
              {activeChips.length
                ? t("filtersCount", { n: activeChips.length })
                : t("filters")}
            </button>
            {activeChips.length > 0 && (
              <button
                type="button"
                className="tier-action"
                onClick={() => setActive({})}
              >
                {t("clearFilters")}
              </button>
            )}
            {/* A pick already says which pictures are in the tray. */}
            {hasVersions && (choosing || !board.pick) && (
              <label className="char-forms">
                <input
                  type="checkbox"
                  checked={showVersions}
                  onChange={(e) => {
                    setShowVersions(e.target.checked);
                    storageSet(
                      "tier:versions",
                      e.target.checked ? "on" : "off",
                    );
                  }}
                />
                {t("showVersions")}
              </label>
            )}
          </div>
          <div
            id="tier-filter-panel"
            className="tier-filter-panel"
            hidden={!filtersOpen}
          >
            {filters.map((g) => {
              const on = active[g.id];
              const set = (id: string | null) => {
                setFolded((f) => ({ ...f, [g.id]: undefined }));
                setActive((a) => {
                  const next = { ...a };
                  if (id) next[g.id] = id;
                  else delete next[g.id];
                  return next;
                });
              };
              const top = g.chips.filter((c) => !c.parent);
              /* The open family: the chip that is on, or its parent when a
                 child is on, so the child band stays put while you use it. */
              const openParent = g.chips.find((c) => c.id === on)?.parent ?? on;
              const family = g.chips.filter((c) => c.parent === openParent);
              /* Pressed again, the parent puts its band away and keeps the
                 filter, naming a chosen child itself. */
              const away = family.length > 0 && folded[g.id] === openParent;
              const kids = away ? [] : family;
              const child = away ? family.find((c) => c.id === on) : undefined;
              const band = (
                label: string,
                options: { id: string | null; label: string }[],
                current: string | null,
                key: string,
              ) => (
                <div className="tier-band" key={key}>
                  <span className="tier-band-label" aria-hidden="true">
                    {label}
                  </span>
                  <div
                    className="tier-groups"
                    role="radiogroup"
                    aria-label={label}
                    onKeyDown={onRadioKeys}
                  >
                    {options.map((o, i) => (
                      <button
                        key={o.id ?? "any"}
                        type="button"
                        role="radio"
                        className="chip"
                        aria-checked={current === o.id}
                        data-kids={
                          (o.id !== null && key === g.id &&
                            g.chips.some((c) => c.parent === o.id)) ||
                          undefined
                        }
                        data-open={
                          (key === g.id &&
                            kids.length > 0 &&
                            o.id === openParent) ||
                          undefined
                        }
                        tabIndex={tabStop(current === o.id, i === 0, true)}
                        onClick={() =>
                          key === g.id && o.id === openParent && family.length > 0
                            ? setFolded((f) => ({
                                ...f,
                                [g.id]: away ? undefined : openParent,
                              }))
                            : set(o.id)
                        }
                      >
                        {o.label}
                        {key === g.id &&
                          child &&
                          o.id === openParent &&
                          `: ${child.label}`}
                      </button>
                    ))}
                  </div>
                </div>
              );
              return [
                band(
                  g.label,
                  [{ id: null, label: t("all") }, ...top],
                  openParent ?? null,
                  g.id,
                ),
                kids.length > 0 && openParent
                  ? band(
                      kids[0]!.parentLabel ?? g.label,
                      [{ id: openParent, label: t("all") }, ...kids],
                      on ?? null,
                      `${g.id}-kids`,
                    )
                  : null,
              ];
            })}
          </div>
          <ul
            className="tier-items tier-pool-items"
            role="list"
            data-zone={POOL}
            aria-label={t("pool")}
            onClick={(e) => zoneClick(e, POOL)}
          >
            {pool.map((item, i) => tile(item, POOL, i, poolIds))}
            {/* In the box, not under it: the box stays a place to drop on. */}
            {pool.length === 0 && (
              <li className="tier-pool-empty">
                {left.length === 0
                  ? t("poolDone")
                  : t("noMatch", { q: q.trim() })}
              </li>
            )}
          </ul>
          {/* THE PICK TOOLS GO UNDER THE PICTURES: a reader opens the panel to
              find a picture, so search and the pictures come first and the
              ways to narrow the whole tray wait at the foot. */}
          {!choosing && (
            /* TWO WAYS TO NARROW THE TRAY, side by side: let the site draw N
               at random, or tick them yourself. */
            <div
              className="tier-pick"
              role="group"
              aria-labelledby="tier-pick-label"
            >
              <span id="tier-pick-label" className="tier-pick-label">
                {t("pickHow")}
              </span>
              <form
                className="tier-random"
                onSubmit={(e) => {
                  e.preventDefault();
                  pickRandom();
                }}
              >
                <input
                  type="number"
                  inputMode="numeric"
                  name="tier-random-count"
                  min={1}
                  max={500}
                  autoComplete="off"
                  className="tier-random-count tabular"
                  aria-label={t("randomCount")}
                  value={howMany}
                  onChange={(e) => setHowMany(e.target.value)}
                />
                <button type="submit" className="tier-action">
                  {t("pickRandom")}
                </button>
              </form>
              <button
                type="button"
                className="tier-action"
                onClick={startChoosing}
              >
                {t("choose")}
              </button>
            </div>
          )}
        </div>
      </section>

      <div
        id="tier-row-sheet"
        ref={sheetRef}
        popover="auto"
        className="tier-sheet"
        onToggle={(e) => {
          if ((e as unknown as ToggleEvent).newState === "closed")
            setEditing(null);
        }}
      >
        {editRow && (
          <form
            className="tier-sheet-form"
            onSubmit={(e) => {
              e.preventDefault();
              sheetRef.current?.hidePopover();
            }}
          >
            <h2 className="tier-sheet-title">
              {t("editRow", { label: editRow.label })}
            </h2>
            <label className="tier-field">
              <span>{t("rowName")}</span>
              <input
                type="text"
                name="row-name"
                autoComplete="off"
                spellCheck={false}
                maxLength={MAX_LABEL}
                value={editRow.label}
                onChange={(e) =>
                  updateRow(editRow.id, { label: e.target.value })
                }
              />
            </label>
            <fieldset className="tier-swatches">
              <legend>{t("rowColor")}</legend>
              {COLORS.map((c) => (
                <label key={c} className="tier-swatch" data-color={c}>
                  <input
                    type="radio"
                    name="row-color"
                    value={c}
                    checked={editRow.color === c}
                    onChange={() => updateRow(editRow.id, { color: c })}
                  />
                  <span className="sr-only">{t(`color.${c}`)}</span>
                </label>
              ))}
            </fieldset>
            <div className="tier-sheet-actions">
              <button
                type="button"
                className="tier-action"
                disabled={board.rows.length >= MAX_ROWS}
                onClick={() => addRow("top", editRow.id)}
              >
                {t("addRowTop")}
              </button>
              <button
                type="button"
                className="tier-action"
                disabled={board.rows.length >= MAX_ROWS}
                onClick={() => addRow("bottom", editRow.id)}
              >
                {t("addRowBottom")}
              </button>
              <button
                type="button"
                className="tier-action"
                disabled={editIndex <= 0}
                onClick={() => moveRow(editRow.id, -1)}
              >
                {t("moveUp")}
              </button>
              <button
                type="button"
                className="tier-action"
                disabled={editIndex >= board.rows.length - 1}
                onClick={() => moveRow(editRow.id, 1)}
              >
                {t("moveDown")}
              </button>
              <button
                type="button"
                className="tier-action"
                disabled={!(board.placed[editRow.id] ?? []).length}
                onClick={() => emptyRow(editRow.id)}
              >
                {t("emptyRow")}
              </button>
              <button
                type="button"
                className="tier-action tier-danger"
                disabled={board.rows.length <= 1}
                onClick={() => askDeleteRow(editRow.id)}
              >
                {t("deleteRow")}
              </button>
              <button type="submit" className="cta tier-done">
                {t("done")}
              </button>
            </div>
          </form>
        )}
      </div>

      <dialog
        ref={confirmRef}
        className="tier-confirm"
        aria-labelledby="tier-confirm-title"
        aria-describedby="tier-confirm-body"
        onClose={() => setConfirm(null)}
      >
        {confirm && (
          <>
            <h2 id="tier-confirm-title" className="tier-confirm-title">
              {confirm.kind === "reset"
                ? t("confirmResetTitle")
                : t("confirmDeleteTitle", {
                    label:
                      board.rows.find((r) => r.id === confirm.id)?.label ?? "",
                  })}
            </h2>
            <p id="tier-confirm-body" className="tier-confirm-body">
              {confirm.kind === "reset"
                ? t("confirmResetBody")
                : t("confirmDeleteBody", {
                    n: (board.placed[confirm.id] ?? []).length,
                  })}
            </p>
            <div className="tier-confirm-actions">
              {/* Cancel first and focused: Enter on a stray keypress keeps
                  the board. */}
              <button
                type="button"
                className="tier-action"
                autoFocus
                onClick={closeConfirm}
              >
                {t("cancel")}
              </button>
              <button
                type="button"
                className="tier-action tier-confirm-go"
                onClick={confirmGo}
              >
                {confirm.kind === "reset" ? t("reset") : t("deleteRow")}
              </button>
            </div>
          </>
        )}
      </dialog>

      <div className="tier-status" data-open={undo ? "true" : undefined}>
        <p role="status" aria-live="polite" className="tier-live">
          {live}
        </p>
        {undo && (
          <button type="button" className="tier-undo" onClick={restore}>
            {t("undo")}
          </button>
        )}
      </div>
    </div>
  );
}

/**
 * ONE PICTURE. Memoised, because the pool can hold three hundred of them and
 * a focus change or a move should repaint the two it touches, not all of
 * them. Handlers arrive through a ref that never changes identity.
 */
const TierTile = memo(function TierTile({
  item,
  zone,
  tabbable,
  held,
  chosen,
  removeLabel,
  handlers,
}: {
  item: TierItem;
  zone: string;
  tabbable: boolean;
  held: "held" | "tap" | null;
  /** Undefined outside choosing; a tick state inside it. */
  chosen?: boolean;
  /** Set when the picture carries a cross that removes it in one tap. */
  removeLabel?: string;
  handlers: RefObject<Handlers>;
}) {
  const label = item.note ? `${item.name} (${item.note})` : item.name;
  const initial = [...item.name][0] ?? "";
  const gap = (
    <span className="tier-item-gap" aria-hidden="true">
      <span>{initial}</span>
      <bdi>{item.name}</bdi>
    </span>
  );
  return (
    <li className="tier-cell">
      <button
        type="button"
        className="tier-item"
        data-item={item.id}
        data-held={held ?? undefined}
        data-chosen={chosen ? "true" : undefined}
        aria-label={label}
        aria-pressed={chosen !== undefined ? chosen : held ? true : undefined}
        tabIndex={tabbable ? 0 : -1}
        onPointerDown={(e) => handlers.current.pointerDown(e, item.id)}
        onClick={() => handlers.current.click(item.id, zone)}
        onKeyDown={(e) => handlers.current.key(e, item.id, zone)}
        onFocus={() => handlers.current.focus(item.id, zone)}
        onDragStart={(e) => e.preventDefault()}
        onContextMenu={(e) => {
          /* A long press is the drag on a phone, not a "save image" menu. */
          if ((e.nativeEvent as PointerEvent).pointerType !== "mouse")
            e.preventDefault();
        }}
      >
        {item.src ? (
          <SafeImage
            plain
            sources={imageSources(item.src, 185)}
            fallback={gap}
            alt=""
            width={120}
            height={180}
            loading="lazy"
            decoding="async"
            draggable={false}
          />
        ) : (
          gap
        )}
        {/* Shown on hover, focus and selection. The button's own label
            already names it to a screen reader. */}
        {item.src && (
          <span className="tier-item-name" aria-hidden="true">
            <bdi>{item.name}</bdi>
          </span>
        )}
      </button>
      {/* Not a tab stop: Delete on the picture does the same. */}
      {removeLabel && (
        <button
          type="button"
          className="tier-cross"
          tabIndex={-1}
          aria-label={removeLabel}
          onClick={() => handlers.current.remove(item.id)}
        >
          <RemoveIcon />
        </button>
      )}
    </li>
  );
});

/* ───────────────────────── SAVE AS IMAGE ───────────────────────── */

async function loadImage(sources: string[]): Promise<HTMLImageElement | null> {
  /* `crossOrigin` makes a host that refuses CORS fail to LOAD rather than
     load and taint the canvas, so the ladder simply moves to the next rung —
     the proxies both answer with Access-Control-Allow-Origin. */
  /* TMDB itself sends no CORS header, so the proxy rung goes FIRST here —
     the reverse of the page, where the direct URL is fastest. */
  const ordered = [
    ...sources.filter((s) => s.includes("weserv.nl")),
    ...sources.filter((s) => !s.includes("weserv.nl")),
  ];
  for (const src of ordered) {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.referrerPolicy = "no-referrer";
    img.src = src;
    try {
      /* A host that never answers must not hold the whole image hostage. */
      await Promise.race([
        img.decode(),
        new Promise((_, reject) =>
          setTimeout(() => reject(new Error("timeout")), 6000),
        ),
      ]);
      if (img.naturalWidth) return img;
    } catch {
      img.src = "";
    }
  }
  return null;
}

async function renderBoard(
  board: Board,
  itemMap: Map<string, TierItem>,
  { title, rtl }: { title: string; rtl: boolean },
): Promise<Blob> {
  await document.fonts.ready;
  const css = getComputedStyle(document.body);
  const font = css.fontFamily;
  const W = 1200;
  const pad = 32;
  const labelW = 132;
  const tw = 72;
  const th = 108;
  const gap = 4;
  const headH = 72;
  const inner = W - pad * 2 - labelW;
  const perLine = Math.max(1, Math.floor((inner - gap) / (tw + gap)));
  const heights = board.rows.map((r) => {
    const n = (board.placed[r.id] ?? []).length;
    return Math.max(1, Math.ceil(n / perLine)) * (th + gap) + gap;
  });
  const H = pad + headH + heights.reduce((a, h) => a + h + 2, 0) + pad;

  const ids = board.rows.flatMap((r) => board.placed[r.id] ?? []);
  const images = new Map(
    await Promise.all(
      ids.map(async (id) => {
        const src = itemMap.get(id)?.src;
        return [
          id,
          src ? await loadImage(imageSources(src, 185)) : null,
        ] as const;
      }),
    ),
  );

  const scale = 2;
  const canvas = document.createElement("canvas");
  canvas.width = W * scale;
  canvas.height = H * scale;
  const ctx = canvas.getContext("2d")!;
  ctx.scale(scale, scale);
  ctx.direction = rtl ? "rtl" : "ltr";

  ctx.fillStyle = "#0f0e0d";
  ctx.fillRect(0, 0, W, H);

  ctx.fillStyle = "#f3efe8";
  ctx.font = `700 30px ${font}`;
  ctx.textBaseline = "middle";
  ctx.textAlign = rtl ? "right" : "left";
  ctx.fillText(title, rtl ? W - pad : pad, pad + 24);
  ctx.fillStyle = "#a59f96";
  ctx.font = `500 16px ${font}`;
  ctx.textAlign = rtl ? "left" : "right";
  ctx.fillText(window.location.host, rtl ? pad : W - pad, pad + 26);

  let y = pad + headH;
  board.rows.forEach((row, ri) => {
    const h = heights[ri]!;
    const labelX = rtl ? W - pad - labelW : pad;
    const areaX = rtl ? pad : pad + labelW;

    ctx.fillStyle = COLOR_HEX[row.color];
    ctx.fillRect(labelX, y, labelW, h);
    ctx.fillStyle = "#1a1612";
    ctx.textAlign = "center";
    let size = 34;
    do {
      ctx.font = `800 ${size}px ${font}`;
      size -= 2;
    } while (ctx.measureText(row.label).width > labelW - 16 && size > 12);
    ctx.fillText(row.label, labelX + labelW / 2, y + h / 2);

    ctx.fillStyle = "#211e1b";
    ctx.fillRect(areaX, y, inner, h);

    (board.placed[row.id] ?? []).forEach((id, k) => {
      const line = Math.floor(k / perLine);
      const col = k % perLine;
      const x = rtl
        ? areaX + inner - gap - (col + 1) * (tw + gap) + gap
        : areaX + gap + col * (tw + gap);
      const ty = y + gap + line * (th + gap);
      const img = images.get(id);
      if (img) {
        /* object-fit: cover, by hand. */
        const r = Math.max(tw / img.naturalWidth, th / img.naturalHeight);
        const sw = tw / r;
        const sh = th / r;
        ctx.drawImage(
          img,
          (img.naturalWidth - sw) / 2,
          (img.naturalHeight - sh) / 2,
          sw,
          sh,
          x,
          ty,
          tw,
          th,
        );
      } else {
        ctx.fillStyle = "#2c2825";
        ctx.fillRect(x, ty, tw, th);
        ctx.fillStyle = "#f3efe8";
        ctx.font = `700 28px ${font}`;
        ctx.fillText(
          [...(itemMap.get(id)?.name ?? "")][0] ?? "",
          x + tw / 2,
          ty + th / 2,
        );
      }
    });
    y += h + 2;
  });

  return new Promise((resolve, reject) =>
    canvas.toBlob(
      (b) => (b ? resolve(b) : reject(new Error("toBlob"))),
      "image/png",
    ),
  );
}
