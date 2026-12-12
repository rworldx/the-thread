import { describe, expect, it } from "vitest";
import { daysUntil } from "@/lib/release-day";

describe("daysUntil", () => {
  const at = (y: number, m: number, d: number, h = 12) => new Date(y, m - 1, d, h);
  it("counts to local midnight of a full date", () => {
    expect(daysUntil("2026-12-18", at(2026, 12, 13))).toBe(5);
    expect(daysUntil("2026-12-18", at(2026, 12, 17, 23))).toBe(1);
    expect(daysUntil("2026-12-18", at(2026, 12, 18, 0))).toBe(0);
    expect(daysUntil("2026-12-18", at(2026, 12, 19))).toBe(-1);
  });
  it("refuses dates that are not days", () => {
    expect(daysUntil("2027")).toBeNull();
    expect(daysUntil("2028-01-01")).toBeNull();
  });
});

import { search } from "@/lib/search";
import index from "@/content/search-index.json";
import type { SearchItem } from "@/lib/search";

describe("Arabic search", () => {
  const top = (q: string) => search(q, index as SearchItem[], 3).map((r) => r.item.titleEn);
  it("reads Arabic-Indic digits", () => {
    expect(top("سبايدر مان ٣")).toContain("Spider-Man 3");
  });
  it("knows the translated names", () => {
    expect(top("الرجل العنكبوت").some((t) => t.includes("Spider-Man"))).toBe(true);
    expect(top("آيرون مان")).toContain("Iron Man");
  });
});
