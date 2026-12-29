import { describe, expect, it } from "vitest";
import { titles } from "@/content/build";
import { categoriesOf, CATEGORY_ORDER } from "@/lib/categories";
import { membersOf, moreOf } from "@/lib/collections";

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

  it("lists Sony's own titles once", () => {
    expect(of("venom")).toEqual(["spider-verse"]);
  });

  it("leaves Spider-Woman out of Spider-Verse", () => {
    expect(of("spider-woman-1979")).toEqual(["animated"]);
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
    for (const c of ["spider-verse", "x-men", "fantastic-four", "defenders"] as const) {
      const page = [...membersOf(c), ...moreOf(c).flatMap((g) => g.list)].map((t) => t.id);
      const projects = titles.filter((t) => categoriesOf(t).includes(c)).map((t) => t.id);
      expect(page.sort(), c).toEqual(projects.sort());
    }
    expect(moreOf("mcu")).toEqual([]);
  });
});
