import { releaseWhen } from "@/lib/release-when";


/**
 * THE RELEASE SLIP — what an unreleased title wears instead of a rating.
 *
 * A catalogue lists a forthcoming work in the same order as the rest, with a
 * slip that says so. Here the slip names the state ("Not released") and the
 * date as precisely as it was announced. It is a plain component with no hooks
 * and no server imports, so the server pages and the client projects grid
 * render the same markup.
 *
 * `overlay` pins it across the foot of a grid poster; without it, it sits in a
 * card's meta line, where a 72px poster has no room for it.
 */
export function SoonSlip({
  label,
  when,
  dateTime,
  note,
  overlay,
}: {
  label: string;
  when: string;
  dateTime: string;
  /** "date to come", when only the year is known. */
  note?: string | null;
  overlay?: boolean;
}) {
  return (
    <span className="soon-slip" data-overlay={overlay ? "true" : undefined}>
      <span className="soon-label">{label}</span>
      <span className="soon-when">
        <time dateTime={dateTime}>
          <bdi>{when}</bdi>
        </time>
        {note && <span className="soon-note">{note}</span>}
      </span>
    </span>
  );
}

/** The slip's date props, from a stored release date. */
export function soonOf(
  releaseDate: string,
  locale: string,
  m: { dateToCome: string },
): { when: string; dateTime: string; note: string | null } {
  const r = releaseWhen(releaseDate, locale, m.dateToCome);
  return { when: r.text, dateTime: r.dateTime, note: r.note };
}
