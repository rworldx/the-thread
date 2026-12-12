import { describe, expect, it } from "vitest";
import { buildIcs, fold, splitIntoDays } from "@/lib/ics";

const film = (id: string, runtimeMin: number | null = 120) => ({
  id,
  name: id,
  runtimeMin,
  label: "2h",
});

describe("splitIntoDays", () => {
  it("keeps order and balances running time", () => {
    const items = [film("a"), film("b"), film("c"), film("d")];
    const days = splitIntoDays(items, 2);
    expect(days.map((d) => d.map((x) => x.id))).toEqual([["a", "b"], ["c", "d"]]);
  });

  it("leaves days empty rather than splitting a film", () => {
    const days = splitIntoDays([film("a"), film("b")], 5);
    expect(days.flat().map((x) => x.id)).toEqual(["a", "b"]);
    expect(days.filter((d) => d.length > 0)).toHaveLength(2);
  });

  it("plans an unknown runtime as an evening, not as nothing", () => {
    const days = splitIntoDays([film("a", null), film("b", null)], 2);
    expect(days.map((d) => d.length)).toEqual([1, 1]);
  });

  it("returns nothing for no days", () => {
    expect(splitIntoDays([film("a")], 0)).toEqual([]);
  });
});

describe("fold", () => {
  it("never splits a UTF-8 character", () => {
    const line = "SUMMARY:" + "المنتقمون ".repeat(20);
    const out = fold(line);
    for (const part of out.split("\r\n")) {
      expect(new TextEncoder().encode(part).length).toBeLessThanOrEqual(75);
    }
    expect(out.replace(/\r\n /g, "")).toBe(line);
  });
});

describe("buildIcs", () => {
  const ics = buildIcs({
    targetId: "avengers-doomsday",
    releaseDate: "2026-12-18",
    items: [film("thunderbolts"), film("the-fantastic-four-first-steps"), film("visionquest", 400)],
    today: new Date(2026, 11, 13),
    text: {
      day: (n) => `Watch: ${n}`,
      release: "Avengers: Doomsday is out",
      footer: "Your path:",
      name: "Watch plan",
    },
    url: (id) => `https://example.com/en/path/${id}`,
    now: new Date(Date.UTC(2026, 11, 13, 10)),
  });

  it("is a calendar with all-day events ending on release day", () => {
    expect(ics.startsWith("BEGIN:VCALENDAR\r\n")).toBe(true);
    expect(ics.trimEnd().endsWith("END:VCALENDAR")).toBe(true);
    expect(ics).toContain("DTSTART;VALUE=DATE:20261218");
    expect(ics).toContain("SUMMARY:Avengers: Doomsday is out");
  });

  it("plans every title before release day", () => {
    const starts = [...ics.matchAll(/DTSTART;VALUE=DATE:(\d+)/g)].map((m) => m[1]!);
    expect(starts.every((s) => s >= "20261213" && s <= "20261218")).toBe(true);
    for (const id of ["thunderbolts", "the-fantastic-four-first-steps", "visionquest"]) {
      expect(ics.replace(/\r\n /g, "")).toContain(id);
    }
  });

  it("escapes commas and semicolons", () => {
    const x = buildIcs({
      targetId: "t",
      releaseDate: "2026-12-18",
      items: [{ id: "a", name: "One, Two; Three", runtimeMin: 90, label: "1h 30m" }],
      today: new Date(2026, 11, 13),
      text: { day: (n) => n, release: "out", footer: "", name: "plan" },
      url: (id) => id,
    });
    expect(x).toContain("One\\, Two\; Three");
  });
});
