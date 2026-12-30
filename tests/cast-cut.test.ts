import { describe, expect, it } from "vitest";
import { castCut, keepOnlyTitle, leftWithNothing } from "@/lib/cast-cut";

/** `n` extras, then the one the test is about. */
const billed = (n: number, last: { name: string; character: string }) => [
  ...Array.from({ length: n }, (_, i) => ({ name: `Extra ${i}`, character: `Guard ${i}` })),
  last,
];
const jackal = { name: "Jonathan Harris", character: "Miles Warren / The Professor (voice)" };
const rules = {
  always: new Set(["Stan Lee"]),
  knows: (c: string) => c.includes("Miles"),
  stored: [] as { actor: string; character: string }[],
};

describe("CC. the cast cut", () => {
  it("CC1 a series keeps a known character it already had, past the cut", () => {
    const stored = [{ actor: jackal.name, character: jackal.character }];
    expect(castCut(billed(100, jackal), { ...rules, kind: "tv", stored })).toContain(jackal);
  });

  it("CC2 a series does not reach past the cut for a name it never had", () => {
    expect(castCut(billed(100, jackal), { ...rules, kind: "tv" })).toHaveLength(100);
  });

  it("CC3 a stored extra is still cut, and a credit TMDB drops is gone", () => {
    const extra = { name: "Somebody", character: "Bystander" };
    const stored = [
      { actor: extra.name, character: extra.character },
      { actor: jackal.name, character: jackal.character },
    ];
    expect(castCut(billed(100, extra), { ...rules, kind: "tv", stored })).toHaveLength(100);
  });

  it("CC4 a film keeps every known character, and everyone keeps Stan Lee", () => {
    expect(castCut(billed(40, jackal), { ...rules, kind: "movie" })).toContain(jackal);
    const stan = { name: "Stan Lee", character: "Security Guard" };
    for (const kind of ["movie", "tv"] as const)
      expect(castCut(billed(100, stan), { ...rules, kind })).toContain(stan);
  });
});

describe("CC. a character's only title", () => {
  const was = { actor: "Jonathan Harris", character: "Miles Warren / The Professor (voice)" };
  const other = { actor: "Ed Asner", character: "J. Jonah Jameson (voice)" };
  const only = (c: { character: string }) => (c.character.includes("Miles Warren") ? ["jackal"] : []);

  it("CC5 stays when TMDB drops the credit, and is reported", () => {
    const r = keepOnlyTitle([other], [other, was], only);
    expect(r.cast).toEqual([other, was]);
    expect(r.kept).toEqual([{ ids: ["jackal"], credit: was, now: null }]);
  });

  it("CC6 replaces the same actor's reworded credit, and says what it says now", () => {
    const now = { actor: was.actor, character: "The Professor (voice)" };
    const r = keepOnlyTitle([now, other], [was, other], only);
    expect(r.cast).toEqual([was, other]);
    expect(r.kept[0]?.now).toBe("The Professor (voice)");
  });

  it("CC7 leaves another role by the same actor alone", () => {
    const role = { actor: was.actor, character: "Narrator (voice)" };
    expect(keepOnlyTitle([role], [role, was], only).cast).toEqual([role, was]);
  });

  it("CC8 does nothing while the character is still credited, or has other titles", () => {
    const recast = { actor: "Somebody New", character: "Miles Warren" };
    expect(keepOnlyTitle([recast], [was], only)).toEqual({ cast: [recast], kept: [] });
    expect(keepOnlyTitle([other], [other, was], () => [])).toEqual({ cast: [other], kept: [] });
  });

  it("CC9 only somebody who loses every credited title is left with nothing", () => {
    const people = [
      { id: "one", appearances: ["a"] },
      { id: "both-seasons", appearances: ["a", "b"] },
      { id: "still-in-b", appearances: ["a", "b"] },
      { id: "listed-by-hand", appearances: ["a", "c"] },
      { id: "never", appearances: [] },
    ];
    const before: Record<string, string[]> = {
      a: ["one", "both-seasons", "still-in-b", "listed-by-hand"],
      b: ["both-seasons", "still-in-b"],
      c: [],
    };
    const after: Record<string, string[]> = { a: [], b: ["still-in-b"], c: [] };
    const at = (m: Record<string, string[]>) => (t: string) => new Set(m[t]);
    expect([...leftWithNothing(people, at(before), at(after))]).toEqual(["one", "both-seasons"]);
  });
});
