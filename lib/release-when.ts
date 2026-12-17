/**
 * WHEN AN UNRELEASED TITLE COMES OUT, SAID AS PRECISELY AS WE KNOW IT.
 *
 * A stored date is as exact as the announcement behind it: a day
 * ("2027-01-13"), a month ("2027-10", Halloween with no day yet) or only a
 * year ("2027"). Printing a bare year as if it were a date overstates what is
 * known, so a year alone carries "date to come" beside it, as its own string.
 *
 * Latin digits in both locales, matching every other year on the site.
 */
export function releaseWhen(
  date: string,
  locale: string,
  dateToCome: string,
): { text: string; dateTime: string; note: string | null } {
  const tag = locale === "ar" ? "ar-u-nu-latn" : "en-GB";
  /* The note is a separate string, never glued on with a dot: in Arabic a
     year followed by Arabic words reorders under the bidi algorithm. */
  if (/^\d{4}$/.test(date)) return { text: date, dateTime: date, note: dateToCome };
  const [y, mo, d] = date.split("-").map(Number) as [number, number, number?];
  /* Noon UTC, formatted in UTC: the printed day never slips across a zone. */
  const at = new Date(Date.UTC(y, mo - 1, d ?? 1, 12));
  const text = new Intl.DateTimeFormat(
    tag,
    d === undefined
      ? { month: "long", year: "numeric", timeZone: "UTC" }
      : { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" },
  ).format(at);
  return { text, dateTime: date, note: null };
}
