/**
 * Builds `content/search-index.json` — the only content that ships to the
 * client.
 *
 * Every row carries its COST, because that is the thing that makes this search
 * ours: nobody else's Marvel search tells you what a title depends on. Computing
 * it here rather than in the browser keeps the client work to a string compare
 * over 130 rows.
 *
 *   npm run gen:search
 */

import { SHOWN_VERSIONS as VERSIONS, versionNames } from "../lib/versions";
import { VERSION_NAMES } from "../content/version-names";
import { readFile, writeFile } from "node:fs/promises";
import { titles, posterOf, isAbsolutePoster, ratingsOf } from "../content/build";
import { pathTo } from "../lib/graph";
import { screenCountOf, shownCharacters } from "../lib/characters";
import type { SearchItem } from "../lib/search";

/**
 * THE ARABIC NAMES PEOPLE ACTUALLY TYPE.
 *
 * The corpus stores one Arabic title per row, usually the transliteration
 * ("سبايدر مان"). Arabic readers also know these heroes by their translated
 * names ("الرجل العنكبوت") or other spellings ("آيرون مان"), and search
 * returned nothing for them. Matched against the id, so every film, season
 * and character of that name gets them.
 */
const ARABIC_NAMES: [RegExp, string[]][] = [
  [/spider-man|spider-verse/, ["الرجل العنكبوت", "سبايدر مان", "سبايدرمان"]],
  [/iron-man/, ["آيرون مان", "ايرون مان", "الرجل الحديدي"]],
  [/black-panther/, ["الفهد الأسود", "النمر الأسود", "بلاك بانثر"]],
  [/captain-america/, ["كابتن أمريكا", "كابتن امريكا"]],
  [/captain-marvel|the-marvels/, ["كابتن مارفل"]],
  [/^thor/, ["ثور"]],
  [/hulk/, ["هالك", "الرجل الأخضر"]],
  [/avengers/, ["أفنجرز", "افنجرز", "المنتقمون"]],
  [/x-men/, ["إكس مين", "اكس مين", "الرجال إكس"]],
  [/fantastic-four/, ["الرباعي المذهل", "فنتاستك فور"]],
  [/doctor-strange/, ["دكتور سترينج", "الدكتور سترينج"]],
  [/guardians-of-the-galaxy/, ["حراس المجرة", "غارديانز"]],
  [/ant-man/, ["الرجل النملة", "أنت مان", "انت مان"]],
  [/deadpool/, ["ديدبول", "ديد بول"]],
  [/venom/, ["فينوم"]],
  [/daredevil/, ["ديرديفل", "دير ديفل"]],
  [/wolverine|logan/, ["ولفرين", "وولفرين"]],
  [/black-widow/, ["الأرملة السوداء", "بلاك ويدو"]],
  [/punisher/, ["المعاقب", "بنيشر"]],
  [/ghost-rider/, ["الراكب الشبح", "غوست رايدر"]],
];
const arabicNames = (id: string) =>
  ARABIC_NAMES.flatMap(([re, names]) => (re.test(id) ? names : []));

const titleRows: SearchItem[] = titles
  .map((t) => {
    const path = pathTo(titles, t.id, "minimum");
    const known = path.filter((p) => p.runtimeMin !== null);
    return {
      id: t.id,
      image: (() => {
        const p = posterOf(t.id);
        if (!p) return null;
        /* Hand-supplied posters are already absolute; TMDB's are paths. w185
           is the smallest size that still reads at a 40px thumbnail on 2x. */
        return isAbsolutePoster(p) ? p : `https://image.tmdb.org/t/p/w185${p}`;
      })(),
      titleEn: t.titleEn,
      titleAr: t.titleAr,
      ...(arabicNames(t.id).length > 0 ? { aliases: arabicNames(t.id) } : {}),
      year: t.releaseDate.slice(0, 4),
      universe: t.universe,
      fame: ratingsOf(t.id)?.tmdb?.votes ?? 0,
      // Everything BEFORE it — the number the row quotes.
      pathLength: path.length - 1,
      /* The SHORT path, when the title has one, so the result quotes the same
         number the page leads with ("15 essentials first", not "92 titles"). */
      ...(t.essentials.length > 0 && t.essentials.length < path.length - 1
        ? { essentials: t.essentials.length }
        : {}),
      minutes: known.length === path.length ? known.reduce((n, p) => n + p.runtimeMin!, 0) : null,
    };
  })
  .sort((a, b) => (a.id < b.id ? -1 : 1));

/**
 * CHARACTERS, in the same index and marked as such.
 *
 * `pathLength` and `minutes` are the cost of a TITLE and mean nothing here, so
 * they carry the character's screen count instead — which the row renders as
 * "in 24 titles" rather than as a runtime. Two shapes in one array is a small
 * price for one query answering the whole site.
 */
const characterRows: SearchItem[] = shownCharacters.map((c) => ({
  id: c.id,
  titleEn: c.nameEn,
  titleAr: c.nameAr,
  year: "",
  universe: c.universe[0] ?? "mcu",
  kind: "character" as const,
  image: c.image,
  aliases: [...(c.aliases ?? []), ...arabicNames(c.id)],
  pathLength: screenCountOf(c),
  minutes: null,
}));

/**
 * VERSIONS, searchable like the people they are forms of. The id carries the
 * path ("hulk/world-breaker"), so a result opens that form's page.
 */
const versionRows: SearchItem[] = Object.entries(VERSIONS).flatMap(([baseId, list]) => {
  const base = shownCharacters.find((c) => c.id === baseId);
  if (!base) return [];
  return list.flatMap((v) =>
    "existing" in v
      ? []
      : [
          {
            id: `${baseId}/${v.slug}`,
            titleEn: v.nameEn,
            titleAr: v.nameAr,
            year: "",
            universe: base.universe[0] ?? "mcu",
            kind: "character" as const,
            image: v.image,
            /* Only the names that are this form's own ("Mary Puppins",
               "Colonel America"). "Peter Parker" on nine rows would bury
               Peter Parker. */
            aliases: versionNames(baseId, v).filter(
              (n) =>
                n !== base.nameEn &&
                !base.aliases.includes(n) &&
                !VERSION_NAMES[baseId]!.person.includes(n),
            ),
            pathLength: v.titles.length,
            minutes: null,
          },
        ],
  );
});

const index: SearchItem[] = [...titleRows, ...characterRows, ...versionRows];

/**
 * WHO CAME ON SCREEN, AND WHO LEFT IT, since the index was last written.
 *
 * A test counts the characters with no title, and a count cannot say who moved.
 * The sync of 28 December stopped on "expected 295, got 296", and the name was
 * in data that was thrown away with the run. `pathLength` is a character's
 * title count, so the old index and the new one already know. On GitHub it goes
 * on the run's own page.
 */
const OUT = new URL("../content/search-index.json", import.meta.url);
const before = new Map(
  (JSON.parse(await readFile(OUT, "utf8")) as SearchItem[])
    .filter((r) => r.kind === "character")
    .map((r) => [r.id, r.pathLength]),
);
for (const r of characterRows) {
  const had = before.get(r.id);
  if (had === undefined || (had === 0) === (r.pathLength === 0)) continue;
  const message = `${r.id} ${had === 0 ? "gained a first title" : "lost every title"} (${had} to ${r.pathLength})`;
  console.log(process.env.GITHUB_ACTIONS ? `::warning::${message}` : `  ${message}`);
}

await writeFile(
  OUT,
  JSON.stringify(index) + "\n",
);

const bytes = JSON.stringify(index).length;
console.log(`  wrote content/search-index.json — ${index.length} rows, ${(bytes / 1024).toFixed(1)}KB`);
