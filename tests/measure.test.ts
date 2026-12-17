import { describe, expect, it } from "vitest";
import { bucket, measure } from "@/lib/measure";

const path = [
  { id: "a", runtimeMin: 120 },
  { id: "b", runtimeMin: 600 },
  { id: "c", runtimeMin: 80 },
];

describe("measure — one progress measure for the bar and the thread", () => {
  it("M1 weighs by running time, not by count", () => {
    expect(measure(path, new Set(["a"])).pct).toBe(15);
    expect(measure(path, new Set(["b"])).pct).toBe(75);
  });
  it("M2 counts only what is passed in (the titles before the target)", () => {
    const m = measure(path, new Set(["a"]));
    expect(m.leftCount).toBe(2);
    expect(m.leftMin).toBe(680);
  });
  it("M3 ticking the last title does not read as nearly finished", () => {
    expect(measure(path, new Set(["c"])).pct).toBe(10);
  });
  it("M4 complete only when nothing is left, and never 100% before", () => {
    expect(measure(path, new Set(["a", "b", "c"])).complete).toBe(true);
    const almost = [
      { id: "x", runtimeMin: 1000 },
      { id: "y", runtimeMin: 1 },
    ];
    const m = measure(almost, new Set(["x"]));
    expect(m.complete).toBe(false);
    expect(m.pct).toBe(99);
  });
  it("M5 any tick moves the line, even with unknown runtimes", () => {
    const unknown = [
      { id: "p", runtimeMin: null },
      { id: "q", runtimeMin: null },
    ];
    expect(measure(unknown, new Set(["p"])).pct).toBe(50);
    expect(measure([...path, { id: "long", runtimeMin: 100000 }], new Set(["c"])).pct).toBe(1);
    expect(measure(unknown, new Set(["p"])).leftUnknown).toBe(true);
  });
  it("M6 bucket never rounds a tick down to an empty bar", () => {
    expect(bucket(1)).toBe(5);
    expect(bucket(0)).toBe(0);
    expect(bucket(99)).toBe(100);
    expect(bucket(62)).toBe(60);
  });
});
