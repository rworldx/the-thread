import { describe, expect, it } from "vitest";
import { titles } from "@/content/build";
import { categoriesOf, CATEGORY_ORDER } from "@/lib/categories";
import { collectionOf, membersOf, moreOf } from "@/lib/collections";

const of = (id: string) => {
  const t = titles.find((x) => x.id === id);
  if (!t) throw new Error(`no title ${id}`);
  return categoriesOf(t);
};

describe("categories", () => {
  it("files every title under a category a filter offers", () => {
    const offered = new Set<string>(CATEGORY_ORDER);
    const lost = titles.filter((t) => !categoriesOf(t).every((c) => offered.has(c)));
    expect(lost.map((t) => t.id)).toEqual([]);
  });

  it("keeps a Spider-Man title in its own category and adds Spider-Verse", () => {
    expect(of("spider-man-homecoming")).toEqual(["mcu", "spider-verse"]);
    expect(of("spider-man-into-the-spider-verse")).toEqual(["animated", "spider-verse"]);
    expect(of("the-spectacular-spider-man")).toEqual(["animated", "spider-verse"]);
    expect(of("the-amazing-spider-man-1977")).toEqual(["legacy", "spider-verse"]);
  });

  it("every title is under its universe's button, and animated ones under Animated too", () => {
    for (const t of titles) {
      const home = collectionOf(t) === "animation" ? "animated" : collectionOf(t);
      expect(categoriesOf(t), t.id).toContain(home);
      if (t.type === "animation") expect(categoriesOf(t), t.id).toContain("animated");
      expect(new Set(categoriesOf(t)).size, t.id).toBe(categoriesOf(t).length);
    }
    expect(of("what-if-s1")).toEqual(["animated", "mcu"]);
    expect(of("modok-s1")).toEqual(["animated", "marvel-tv"]);
    expect(of("legion")).toEqual(["x-men", "marvel-tv"]);
    for (const t of titles.filter((x) => x.universe === "defenders"))
      expect(categoriesOf(t), t.id).toEqual(["defenders", "marvel-tv"]);
    expect(of("daredevil-born-again-s1")).not.toContain("marvel-tv");
    expect(of("your-friendly-neighborhood-spider-man")).toEqual(["animated", "mcu", "spider-verse"]);
  });

  it("lists Sony's own titles once", () => {
    expect(of("venom")).toEqual(["spider-verse"]);
  });

  it("files under Spider-Verse what Disney+ does", () => {
    for (const id of ["spider-woman-1979", "marvel-super-hero-adventures-2017", "phineas-and-ferb-mission-marvel", "marvels-ultimate-comics"])
      expect(of(id), id).toEqual(["animated", "spider-verse"]);
    expect(of("marvel-super-hero-adventures-frost-fight")).toEqual(["animated"]);
  });

  it("offers a family's titles from every universe, and nobody else's", () => {
    expect(of("the-fantastic-four-first-steps")).toEqual(["mcu", "fantastic-four"]);
    expect(of("deadpool-and-wolverine")).toEqual(["mcu", "x-men"]);
    expect(of("x-men-97")).toEqual(["animated", "x-men"]);
    expect(of("daredevil-born-again-s1")).toEqual(["mcu", "defenders"]);
    expect(of("the-punisher-one-last-kill")).toEqual(["mcu", "defenders"]);
    expect(of("echo-s1")).toEqual(["mcu", "defenders"]);
    expect(of("avengers-doomsday")).toEqual(["mcu"]);
    expect(of("daredevil-2003")).toEqual(["legacy"]);
    expect(of("mutant-x")).toEqual(["legacy"]);
  });

  it("a universe page and its button hold what /projects offers under the name", () => {
    for (const c of ["spider-verse", "x-men", "fantastic-four", "defenders", "marvel-tv"] as const) {
      const page = [...membersOf(c), ...moreOf(c).flatMap((g) => g.list)].map((t) => t.id);
      const projects = titles.filter((t) => categoriesOf(t).includes(c)).map((t) => t.id);
      expect(page.sort(), c).toEqual(projects.sort());
    }
    for (const c of ["mcu", "legacy"] as const) expect(moreOf(c), c).toEqual([]);
  });

  it("Animation's page and button hold every animated title", () => {
    const page = [...membersOf("animation"), ...moreOf("animation").flatMap((g) => g.list)];
    const animated = titles.filter((t) => categoriesOf(t)[0] === "animated");
    expect(page.map((t) => t.id).sort()).toEqual(animated.map((t) => t.id).sort());
  });
});
