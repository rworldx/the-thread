/**
 * A WATCH PLAN AS A CALENDAR FILE.
 *
 * Pace says "8 hrs/day to finish in 5 days". This turns that rate into the
 * actual evenings: which titles on which day, in path order, ending with the
 * release itself. Built in the browser from what is still unticked, so the
 * plan is the reader's own and nothing about them leaves the page.
 *
 * Plain RFC 5545: all-day events (VALUE=DATE), so a plan made in Riyadh
 * doesn't shift by a day when the phone travels.
 */

export type PlanItem = { id: string; name: string; runtimeMin: number | null; label: string };

/** Unknown runtimes are planned as a film-length evening, not as nothing. */
const UNKNOWN_MIN = 120;

/**
 * Split the list into `days` contiguous runs of roughly equal running time.
 *
 * Each title goes to the day its MIDPOINT falls in, measured along the whole
 * list's running time. Order is kept, runs stay balanced, and a long film
 * never gets split across evenings. With fewer titles than days, some days
 * are left empty rather than spreading one film thin.
 */
export function splitIntoDays<T extends { runtimeMin: number | null }>(
  items: readonly T[],
  days: number,
): T[][] {
  const out: T[][] = Array.from({ length: Math.max(0, days) }, () => []);
  if (days <= 0 || items.length === 0) return out;
  const len = (x: T) => x.runtimeMin ?? UNKNOWN_MIN;
  const total = items.reduce((n, x) => n + len(x), 0);
  let before = 0;
  for (const x of items) {
    const mid = before + len(x) / 2;
    const day = Math.min(days - 1, Math.floor((mid / total) * days));
    out[day]!.push(x);
    before += len(x);
  }
  return out;
}

/** "2026-12-18" → "20261218", from a LOCAL date. */
function ymd(d: Date): string {
  const p = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}${p(d.getMonth() + 1)}${p(d.getDate())}`;
}

function escape(text: string): string {
  return text
    .replace(/\\/g, "\\\\")
    .replace(/;/g, "\;")
    .replace(/,/g, "\\,")
    .replace(/\r?\n/g, "\\n");
}

/**
 * Fold at 75 OCTETS, not characters (RFC 5545 §3.1). An Arabic letter is two
 * bytes in UTF-8, so folding by length broke lines mid-character and Apple
 * Calendar showed the rest of the title as boxes.
 */
export function fold(line: string): string {
  const enc = new TextEncoder();
  const parts: string[] = [];
  let cur = "";
  let bytes = 0;
  for (const ch of line) {
    const n = enc.encode(ch).length;
    const limit = parts.length === 0 ? 75 : 74; // continuation lines start with a space
    if (bytes + n > limit) {
      parts.push(cur);
      cur = "";
      bytes = 0;
    }
    cur += ch;
    bytes += n;
  }
  parts.push(cur);
  return parts.join("\r\n ");
}

export function buildIcs({
  targetId,
  releaseDate,
  items,
  today,
  text,
  url,
  now = new Date(),
}: {
  targetId: string;
  /** "YYYY-MM-DD", already known to be in the future. */
  releaseDate: string;
  /** Unwatched titles before the target, in path order. */
  items: readonly PlanItem[];
  /** Local midnight of the first day of the plan. */
  today: Date;
  text: { day: (names: string) => string; release: string; footer: string; name: string };
  url: (id: string) => string;
  now?: Date;
}): string {
  const [y, m, d] = releaseDate.split("-").map(Number) as [number, number, number];
  const release = new Date(y, m - 1, d);
  const days = Math.round((release.getTime() - today.getTime()) / 86_400_000);
  const stamp = now.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");

  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//The Thread//Watch plan//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    `X-WR-CALNAME:${escape(text.name)}`,
  ];
  const event = (date: Date, summary: string, description: string, link: string) => {
    const next = new Date(date.getFullYear(), date.getMonth(), date.getDate() + 1);
    lines.push(
      "BEGIN:VEVENT",
      `UID:${targetId}-${ymd(date)}@the-thread`,
      `DTSTAMP:${stamp}`,
      `DTSTART;VALUE=DATE:${ymd(date)}`,
      `DTEND;VALUE=DATE:${ymd(next)}`,
      `SUMMARY:${escape(summary)}`,
      `DESCRIPTION:${escape(description)}`,
      `URL:${link}`,
      "TRANSP:TRANSPARENT",
      "END:VEVENT",
    );
  };

  splitIntoDays(items, days).forEach((group, i) => {
    if (group.length === 0) return;
    const date = new Date(today.getFullYear(), today.getMonth(), today.getDate() + i);
    const description = [
      ...group.map((x) => `${x.name} (${x.label})`),
      "",
      `${text.footer} ${url(targetId)}`,
    ].join("\n");
    event(date, text.day(group.map((x) => x.name).join(" + ")), description, url(group[0]!.id));
  });
  event(release, text.release, `${text.footer} ${url(targetId)}`, url(targetId));
  lines.push("END:VCALENDAR");
  return lines.map(fold).join("\r\n") + "\r\n";
}
