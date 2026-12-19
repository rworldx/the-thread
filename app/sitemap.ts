import type { MetadataRoute } from "next";
import { titles } from "@/content/build";
import { allCharacters } from "@/lib/characters";
import { versionParams } from "@/lib/versions";
import { COLLECTIONS } from "@/lib/collections";
import { absolute } from "@/lib/site-url";

/**
 * EVERY PAGE A SEARCH ENGINE SHOULD FIND, in both languages.
 *
 * One entry per page with its en/ar pair under `alternates`, the same pairing
 * the pages declare in their own hreflang tags. Universe pages list only the
 * bare `/universes/{id}`: the order and view variants are the same titles
 * rearranged, and each declares itself canonical, so listing them would only
 * spread one page's weight over six URLs.
 *
 * The path pages come first and weigh most: "what to watch before X" is the
 * question this site answers, and those pages answer it.
 */
function entry(rest: string, priority: number): MetadataRoute.Sitemap[number] {
  return {
    url: absolute(`/en${rest}`),
    priority,
    alternates: {
      languages: { en: absolute(`/en${rest}`), ar: absolute(`/ar${rest}`) },
    },
  };
}

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    entry("", 1),
    ...titles.map((t) => entry(`/path/${t.id}`, 0.9)),
    entry("/universes", 0.7),
    ...COLLECTIONS.map((c) => entry(`/universes/${c}`, 0.7)),
    entry("/projects", 0.6),
    entry("/characters", 0.6),
    ...allCharacters.map((c) => entry(`/characters/${c.id}`, 0.5)),
    ...versionParams().map((v) => entry(`/characters/${v.id}/${v.version}`, 0.4)),
    entry("/what-is-marvel", 0.5),
    entry("/rights", 0.3),
  ];
}
