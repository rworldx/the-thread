import { describe, expect, it } from "vitest";
import { fitBudget, rankForBudget, type BudgetTitle } from "@/lib/budget";
import { byId } from "@/content/build";

const t = (id: string, runtimeMin: number | null, releaseDate: string, requires: string[] = []): BudgetTitle => ({
  id,
  runtimeMin,
  releaseDate,
  requires,
});

describe("rankForBudget", () => {
  const all = [
    t("old", 120, "2000-01-02"),
    t("new", 120, "2025-05-01"),
    t("deep", 120, "2010-01-01"),
    t("direct", 120, "2019-01-01", ["deep"]),
    t("soft", 120, "2024-01-01"),
  ];
  const map = new Map(all.map((x) => [x.id, x]));
  map.set("target", t("target", 150, "2026-12-18", ["direct"]));

  it("puts hard prerequisites, then soft ones, then by graph depth and recency", () => {
    const ranked = rankForBudget({ id: "target", requires: ["direct"], enriches: ["soft"] }, all, map);
    expect(ranked).toEqual(["direct", "soft", "deep", "new", "old"]);
  });

  it("ranks Endgame and First Steps first for Doomsday", () => {
    const d = byId.get("avengers-doomsday")!;
    const cands = d.essentials.map((id) => byId.get(id)!);
    const ranked = rankForBudget(d, cands, byId);
    expect(new Set(ranked.slice(0, 2))).toEqual(
      new Set(["avengers-endgame", "the-fantastic-four-first-steps"]),
    );
  });
});

describe("fitBudget", () => {
  const items = [
    { id: "a", runtimeMin: 120 },
    { id: "b", runtimeMin: 420 },
    { id: "c", runtimeMin: 100 },
  ];

  it("skips what does not fit and keeps path order", () => {
    const { picked, used } = fitBudget(items, ["b", "c", "a"], 240);
    expect(picked.map((x) => x.id)).toEqual(["a", "c"]);
    expect(used).toBe(220);
  });

  it("budgets an unknown runtime as two hours", () => {
    const { used } = fitBudget([{ id: "x", runtimeMin: null }], ["x"], 600);
    expect(used).toBe(120);
  });
});
