import { describe, expect, it } from "vitest";
import { shownCastOf, titles } from "@/content/build";
import { mergeCast, rolesOf } from "@/lib/cast";

describe("the cast as shown", () => {
  it("K1 names a role once, and says (voice) once when it is true of all", () => {
    expect(rolesOf(["Spider-Man (voice) / Spider-Raptor (voice)", "Spider-Man (voice)"])).toBe(
      "Spider-Man / Spider-Raptor (voice)",
    );
    expect(rolesOf(["Peter Parker / Spider-Man (voice)"])).toBe("Peter Parker / Spider-Man (voice)");
    expect(rolesOf(["Hulk (voice) / John Blake", "Hulk (voice)", "Hulk (voice) / Bert"])).toBe(
      "Hulk (voice) / John Blake / Bert",
    );
    expect(rolesOf(["Psycho-man (voice)", "Psycho Man (voice)"])).toBe("Psycho-man (voice)");
    expect(rolesOf(["Beyonder (voice)", "The Beyonder (voice)"])).toBe("Beyonder (voice)");
    expect(rolesOf(["Mullet (voice) / Doctor (voice"])).toBe("Mullet / Doctor (voice)");
    expect(rolesOf(["Ted (Man-Thing)"])).toBe("Ted (Man-Thing)");
    expect(rolesOf(["(voice)"])).toBe("(voice)");
  });

  it("K2 every actor is in a cast once, and no credit is lost", () => {
    for (const t of titles) {
      const raw = shownCastOf(t.id);
      const cast = mergeCast(raw);
      expect(new Set(cast.map((c) => c.actor)).size, t.id).toBe(cast.length);
      expect(cast.flatMap((c) => c.credits).length, t.id).toBe(raw.length);
      for (const c of cast) {
        expect(c.character, `${t.id} ${c.actor}`).not.toBe("");
        if (c.credits.some((x) => x.actorPhoto)) expect(c.actorPhoto).not.toBeNull();
      }
    }
  });
});
