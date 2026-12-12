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
