import { describe, expect, it } from "vitest";
import { titles } from "@/content/build";
import { categoriesOf, CATEGORY_ORDER } from "@/lib/categories";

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
});
