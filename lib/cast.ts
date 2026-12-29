import type { CastCredit } from "@/content/build";

/**
 * A CAST AS A READER SEES IT: everybody once, with all their roles.
 *
 * TMDB lists an actor again for every wording of a part, so a long cartoon
 * showed Drake Bell twice, as "Spider-Man (voice) / Spider-Raptor (voice)" and
 * as "Spider-Man (voice)". Here one person is one entry, a role is named once,
 * and "(voice)" is said once when it is true of all of them.
 *
 * FOR SHOWING ONLY. Who appears in what is still read from the raw credits
 * (lib/characters.ts), which is why each entry keeps the ones it was made of.
 */
export interface CastEntry extends CastCredit {
  credits: CastCredit[];
}

/* The closing bracket is missing in some credits: "Weasely Doctor (voice". */
const NOTE = /\((voice|uncredited|archive[^)]*)(?:\)|\s*$)/gi;

/** The same role under two spellings: "Psycho-man" and "Psycho Man". */
const roleKey = (name: string) =>
  name
    .toLowerCase()
    .replace(/^the\s+/, "")
    .replace(/[^\p{L}\p{N}#]/gu, "");

/** Every role in these credits, once each, with the notes that hold for it. */
export function rolesOf(characters: readonly string[]): string {
  const roles = new Map<string, { name: string; notes: Set<string> }>();
  for (const character of characters) {
    /* Right to left: in "Peter Parker / Spider-Man (voice)" the note at the
       end is about both names. */
    let notes: string[] = [];
    const parts = character
      .split("/")
      .reverse()
      .map((raw) => {
        const own = [...raw.matchAll(NOTE)].map((m) => m[1]!.toLowerCase());
        if (own.length > 0) notes = own;
        return { name: raw.replace(NOTE, "").replace(/\s+/g, " ").trim(), notes };
      })
      .reverse();
    for (const p of parts) {
      if (!p.name) continue;
      const had = roles.get(roleKey(p.name));
      if (!had) roles.set(roleKey(p.name), { name: p.name, notes: new Set(p.notes) });
      else for (const n of had.notes) if (!p.notes.includes(n)) had.notes.delete(n);
    }
  }
  const list = [...roles.values()];
  const say = (notes: Set<string>) => [...notes].map((n) => ` (${n})`).join("");
  const shared = new Set(list.map((r) => say(r.notes)));
  /* A credit that names nobody ("(voice)") has nothing better to show. */
  if (list.length === 0) return characters[0] ?? "";
  return shared.size === 1
    ? list.map((r) => r.name).join(" / ") + say(list[0]!.notes)
    : list.map((r) => r.name + say(r.notes)).join(" / ");
}

/** One entry an actor, where their first credit stood. */
export function mergeCast(cast: readonly CastCredit[]): CastEntry[] {
  const byActor = new Map<string, CastCredit[]>();
  for (const c of cast) byActor.set(c.actor, [...(byActor.get(c.actor) ?? []), c]);
  return [...byActor.values()].map((credits) => ({
    ...credits[0]!,
    actorPhoto: credits.find((c) => c.actorPhoto)?.actorPhoto ?? null,
    character: rolesOf(credits.map((c) => c.character)),
    credits,
  }));
}
