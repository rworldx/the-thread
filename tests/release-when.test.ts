import { describe, expect, it } from "vitest";
import { releaseWhen } from "@/lib/release-when";
import { releaseSortKey } from "@/lib/graph";

describe("release slip date", () => {
  it("prints a day, a month or a year as precisely as announced", () => {
    expect(releaseWhen("2027-12-15", "en", "date to come")).toEqual({
      text: "15 Dec 2027",
      dateTime: "2027-12-15",
      note: null,
    });
    expect(releaseWhen("2027-10", "en", "date to come").text).toBe("October 2027");
    expect(releaseWhen("2027", "en", "date to come")).toEqual({
      text: "2027",
      dateTime: "2027",
      note: "date to come",
    });
  });

  it("keeps Latin digits in Arabic", () => {
    expect(releaseWhen("2028-05-04", "ar", "x").text).toMatch(/4 .+ 2028/);
  });
});

describe("partial dates sort at the end of their span", () => {
  it("puts a month after its days and a year after its months", () => {
    const dates = ["2027", "2027-10", "2027-12-15", "2027-10-31", "2028-01-01"];
    expect([...dates].sort((a, b) => (releaseSortKey(a) < releaseSortKey(b) ? -1 : 1))).toEqual([
      "2027-10-31",
      "2027-10",
      "2027-12-15",
      "2027",
      "2028-01-01",
    ]);
  });
});
