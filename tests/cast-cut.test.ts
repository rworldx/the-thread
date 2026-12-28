import { describe, expect, it } from "vitest";
import { castCut } from "@/lib/cast-cut";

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
