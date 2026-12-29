import { existsSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { VERSIONS } from "@/content/character-versions";
import { allCharacters, characterOf, shownCharacters } from "@/lib/characters";
import { CHIPS, teamShowsVersion } from "@/lib/character-filters";
import { titles } from "@/content/build";
import {
  versionEntries,
  versionFaces,
  SHOWN_VERSIONS,
  asVersion,
  RANKED_COUNT,
  revealedInForm,
  rankOf,
  menuFor,
  seenFrom,
  switcherFor,
  variantsOf,
  versionOf,
  versionParams,
  versionGap,
  versionRank,
  versionSortRank,
  versionsAloneIn,
} from "@/lib/versions";
import { powerRankOf } from "@/lib/power";
import {
  VERSION_MUTANT_CLASS,
  VERSION_NAMES,
  VERSION_SYMBIOTE_CLASS,
} from "@/content/version-names";
import { singleRecords } from "@/lib/version-choice";
import { VERSION_FAME } from "@/content/version-fame";
import { VERSION_GROUPS } from "@/content/character-versions";
import { VERSION_ONLY } from "@/content/version-only";
import { SHARED_NAMES } from "@/content/shared-names";
import { VERSION_TIES } from "@/content/version-ties";

const titleIds = new Set(titles.map((t) => t.id));

describe("V. character versions", () => {
  it("V1 every base, link, anchor and title is a real id", () => {
    for (const [base, list] of Object.entries(VERSIONS)) {
      expect(characterOf(base), base).toBeDefined();
      const slugs = new Set<string>();
      for (const v of list) {
        expect(slugs.has(v.slug), `${base}/${v.slug} twice`).toBe(false);
        slugs.add(v.slug);
        if ("existing" in v) {
          expect(characterOf(v.existing), `${base} -> ${v.existing}`).toBeDefined();
          continue;
        }
        const anchor = "above" in v.placement ? v.placement.above : v.placement.below;
        expect(characterOf(anchor), `${base}/${v.slug} anchor ${anchor}`).toBeDefined();
        for (const t of v.titles) expect(titleIds.has(t), `${base}/${v.slug} ${t}`).toBe(true);
      }
    }
  });

  it("V2 art comes from the hosts the CSP allows", () => {
    for (const list of Object.values(VERSIONS))
      for (const v of list)
        if (!("existing" in v))
          /* Wikia, or the site's own /art/ (same origin, so the CSP allows it,
             and the file must exist). */
          if (v.image.startsWith("/art/"))
            expect(existsSync(join("public", v.image)), v.slug).toBe(true);
          else expect(v.image, v.slug).toMatch(/^https:\/\/static\.wikia\.nocookie\.net\//);
  });

  it("V3 God Emperor Doom sits directly below the One Below All", () => {
    const doom = versionOf("doctor-doom", "god-emperor")!;
    expect(versionRank(doom)).toBe(powerRankOf("the-one-below-all") + 1);
  });

  it("V3b forms that share a slot have a written order, and no two sort level", () => {
    const gaps = new Map<number, string[]>();
    const sorts = new Map<number, string>();
    for (const [base, list] of Object.entries(SHOWN_VERSIONS))
      for (const v of list) {
        if ("existing" in v) continue;
        const key = `${base}/${v.slug}`;
        gaps.set(versionGap(v), [...(gaps.get(versionGap(v)) ?? []), key]);
        const at = versionSortRank(v);
        expect(sorts.get(at), `${key} level with`).toBeUndefined();
        expect(Number.isInteger(at), `${key} level with a character`).toBe(false);
        sorts.set(at, key);
      }
    const shared = [...gaps.values()].filter((g) => g.length > 1);
    const flat = (list: string[][]) => list.map((g) => [...g].sort().join(" ")).sort();
    expect(flat(VERSION_TIES)).toEqual(flat(shared));
  });

  it("V3c Heart of the Universe Thanos, then God Emperor Doom, then Beyonder Reed", () => {
    const at = (b: string, s: string) => versionSortRank(versionOf(b, s)!);
    expect(at("thanos", "heart-of-the-universe")).toBeLessThan(at("doctor-doom", "god-emperor"));
    expect(at("doctor-doom", "god-emperor")).toBeLessThan(
      at("mister-fantastic", "beyonder-powered"),
    );
  });

  it("V3d the Versions list holds every new form once, and each linked record once", () => {
    const list = versionEntries(allCharacters.map((c) => c.id));
    const faces = versionFaces("en");
    const fresh = list.filter((e) => e.form).map((e) => `${e.base}/${e.key}`);
    expect(new Set(fresh)).toEqual(new Set(versionParams().map((v) => `${v.id}/${v.version}`)));
    expect(new Set(fresh).size).toBe(fresh.length);
    for (const e of list) expect(faces[e.base]?.[e.key], `${e.base}/${e.key}`).toBeDefined();
    const records = list.filter((e) => !e.form).map((e) => e.key);
    expect(new Set(records).size).toBe(records.length);
    expect(records).toContain("maestro");
    expect(records).toContain("captain-america-sam-wilson");
    /* Peers sharing a name, not forms of each other. */
    for (const id of ["ant-man", "hank-pym", "wasp", "janet-van-dyne", "falcon"])
      expect(records).not.toContain(id);
  });

  it("V3e a record that is only a version is in a menu, and the ranking skips it", () => {
    const linked = new Set(
      Object.values(SHOWN_VERSIONS).flatMap((l) =>
        l.flatMap((v) => ("existing" in v ? [v.existing] : [])),
      ),
    );
    for (const id of VERSION_ONLY) {
      expect(characterOf(id), id).toBeDefined();
      expect(linked.has(id), `${id} is in no menu`).toBe(true);
    }
    const ranks = allCharacters
      .filter((c) => !VERSION_ONLY.has(c.id))
      .map((c) => rankOf(c.id))
      .sort((a, b) => a - b);
    expect(ranks).toEqual(Array.from({ length: RANKED_COUNT }, (_, i) => i + 1));
    expect(RANKED_COUNT).toBe(allCharacters.length - VERSION_ONLY.size);
  });

  it("V3f Most known places each version by its own fame", () => {
    const ids = allCharacters.map((c) => c.id);
    const list = versionEntries(ids);
    const keys = new Set(list.map((e) => `${e.base}/${e.key}`));
    const written = VERSION_FAME.flatMap(([after, versions]) => {
      expect(characterOf(after), after).toBeDefined();
      return versions;
    });
    expect(new Set(written).size).toBe(written.length);
    for (const k of written) expect(keys.has(k), k).toBe(true);
    /* And the other way: no new form may be left without a place. */
    const forms = list.filter((e) => e.form).map((e) => `${e.base}/${e.key}`);
    expect(forms.filter((k) => !written.includes(k))).toEqual([]);
    for (const e of list) expect(Number.isFinite(e.fame), `${e.base}/${e.key}`).toBe(true);
  });

  it("V4 a version page is the base in another form, with only its own titles", () => {
    const hulk = characterOf("hulk")!;
    const wb = asVersion(hulk, versionOf("hulk", "world-breaker")!);
    expect(wb.id).toBe("hulk");
    expect(wb.nameEn).toBe("World Breaker Hulk");
    expect(wb.appearances.every((t) => titleIds.has(t))).toBe(true);
  });

  it("V5 the switcher starts with the base and marks exactly one page", () => {
    for (const { id, version } of versionParams()) {
      const s = switcherFor("en", id, version)!;
      expect(s[0]!.href).toBe(`/en/characters/${id}`);
      expect(s.filter((x) => x.current)).toHaveLength(1);
    }
  });

  it("V5b each group of the menu runs from the best known to the least", () => {
    const order = new Map(shownCharacters.map((c, i) => [c.id, i]));
    const written = new Map(
      VERSION_FAME.flatMap(([after, list]) =>
        list.map((k, i) => [k, order.get(after)! + (i + 1) / (list.length + 1)] as const),
      ),
    );
    for (const base of Object.keys(SHOWN_VERSIONS)) {
      for (const g of VERSION_GROUPS) {
        const places = switcherFor("en", base)!
          .filter((i) => i.group === g)
          .flatMap((i) => written.get(`${base}/${i.key}`) ?? []);
        expect(places, `${base} ${g}`).toEqual([...places].sort((a, b) => a - b));
      }
    }
    /* Named, so an order that is wrong in both places still fails. */
    const menu = (id: string) => switcherFor("en", id)!.map((i) => i.key);
    expect(menu("hulk").slice(0, 2)).toEqual(["", "bruce-banner"]);
    const jean = menu("jean-grey");
    expect(jean.indexOf("dark-phoenix")).toBeLessThan(jean.indexOf("white-phoenix"));
    const spidey = menu("spider-man");
    expect(spidey.indexOf("symbiote")).toBeLessThan(spidey.indexOf("cosmic"));
    const variants = switcherFor("en", "spider-man")!.filter((i) => i.group === "variant");
    expect(variants.slice(0, 2).map((i) => i.key)).toEqual(["spider-man-tobey", "spider-man-tom"]);
  });

  it("V5d every menu is the character, its forms, its variants, their forms, then other people", () => {
    for (const base of Object.keys(SHOWN_VERSIONS)) {
      const [first, ...rest] = switcherFor("en", base)!;
      expect([first!.key, first!.group], base).toEqual(["", undefined]);
      const places = rest.map((i) => VERSION_GROUPS.indexOf(i.group!));
      expect(places, base).not.toContain(-1);
      expect(places, base).toEqual([...places].sort((a, b) => a - b));
    }
    /* Named, one of each kind that is easy to get wrong. */
    const groupIn = (base: string, key: string) =>
      switcherFor("en", base)!.find((i) => i.key === key)!.group;
    expect(groupIn("iron-man", "mark-50")).toBe("form");
    expect(groupIn("thor", "king-thor")).toBe("form");
    expect(groupIn("iron-man", "ultimate")).toBe("variant");
    /* Tom Holland's own suits, on the comics character's menu. */
    expect(groupIn("spider-man", "night-monkey")).toBe("variant-form");
    expect(groupIn("hela", "queen-in-black")).toBe("variant-form");
    /* One record, two menus: a T'Challa of another world, and not Peter Quill. */
    expect(groupIn("black-panther", "star-lord-tchalla")).toBe("variant");
    expect(groupIn("star-lord", "star-lord-tchalla")).toBe("other");
    expect(groupIn("spider-man", "ben-reilly")).toBe("other");
  });

  it("V5f on a variant's page the menu is judged from that variant", () => {
    const seen = (base: string, key: string) =>
      seenFrom(switcherFor("en", base)!.map((i) => ({ ...i, current: i.key === key })));
    const groupsOf = (menu: ReturnType<typeof seen>) =>
      Object.fromEntries(menu.map((i) => [i.key, i.group]));
    for (const page of ["spider-man-tom", "night-monkey"]) {
      const tom = seen("spider-man", page);
      expect(tom[0]!.key).toBe("spider-man-tom");
      expect(groupsOf(tom)).toMatchObject({
        "night-monkey": "form",
        "homemade-suit": "form",
        "iron-spider": "form",
        "": "variant",
        "spider-man-tobey": "variant",
        symbiote: "variant-form",
        "ben-reilly": "other",
      });
    }
    /* Somebody else: Clint Barton is the other person on Kate Bishop's page,
       and his Ronin is no version of Kate. */
    const kate = seen("hawkeye", "kate-bishop");
    expect(kate.map((i) => [i.key, i.group])).toEqual([
      ["kate-bishop", undefined],
      ["", "other"],
      ["charli-ramsey", "other"],
    ]);
    /* With a menu of their own, that comes first: Sam Wilson was the Falcon. */
    const sam = seenFrom(
      switcherFor("en", "captain-america-sam-wilson", undefined, "captain-america")!,
      switcherFor("en", "captain-america-sam-wilson"),
    );
    expect(sam[0]!.key).toBe("captain-america-sam-wilson");
    expect(groupsOf(sam)).toMatchObject({ falcon: "form", "": "other", "john-walker": "other" });
    expect(groupsOf(seen("black-panther", "killmonger"))["killmonger-what-if"]).toBe("variant");
    /* Shared with a variant, and still the character's own on its page. */
    expect(seen("spider-man", "iron-spider")).toEqual(
      switcherFor("en", "spider-man")!.map((i) => ({ ...i, current: i.key === "iron-spider" })),
    );
    expect(groupsOf(seen("iron-man", "ultimate"))["mark-85"]).toBe("variant-form");
    for (const [base, list] of Object.entries(SHOWN_VERSIONS)) {
      for (const v of list) {
        if (v.group === "variant-form") expect(v.formOf, `${base}/${v.slug}`).toBeTruthy();
        for (const owner of [v.formOf, v.variantOf])
          if (owner)
            expect(list.find((x) => x.slug === owner)?.group, `${base}/${v.slug}`).toBe(
              v.group === "other" ? "other" : "variant",
            );
      }
      /* Nobody is doubled or lost, but for the character's forms and variants on
         somebody else's page, and the groups stay in order. */
      const keys = switcherFor("en", base)!.map((i) => i.key);
      for (const key of keys) {
        const menu = seen(base, key);
        const other = switcherFor("en", base)!.find((i) => i.key === key)!.group === "other";
        const shown = menu.map((i) => i.key).sort();
        if (other) expect(new Set(shown).size, `${base}/${key}`).toBe(shown.length);
        else expect(shown, `${base}/${key}`).toEqual([...keys].sort());
        const places = menu.map((i) => (i.group ? VERSION_GROUPS.indexOf(i.group) : -1));
        expect(places, `${base}/${key}`).toEqual([...places].sort((a, b) => a - b));
        expect(places.filter((x) => x === -1).length, `${base}/${key}`).toBe(1);
      }
    }
  });

  it("V5g everybody who shares a name is on the page of everybody else who does", () => {
    const at = (ref: string) => {
      const [base, slug] = ref.split("/") as [string, string?];
      return menuFor("en", base, slug);
    };
    const paths = (ref: string) => (at(ref) ?? []).map((i) => i.href.split("/").pop());
    for (const [name, holders] of SHARED_NAMES) {
      expect(new Set(holders).size, name).toBe(holders.length);
      for (const h of holders) {
        const [base, slug] = h.split("/") as [string, string?];
        expect(slug ? versionOf(base, slug) : characterOf(base), h).toBeTruthy();
        const menu = at(h);
        expect(menu, `${name}: ${h} has no menu`).not.toBeNull();
        expect(menu!.filter((i) => i.current).length, h).toBe(1);
        /* Each of the others is there, as this name or as themselves. */
        for (const o of holders) {
          const [person, form] = o.split("/") as [string, string?];
          const there = menu!.some(
            (i) => i.base === person || i.key === person || i.key === o || i.key.startsWith(`${person}/`) || (form && i.key === form),
          );
          expect(there, `${name}: ${o} is missing on ${h}`).toBe(true);
        }
      }
    }
    /* The three the readers looked for. */
    expect(paths("danny-ketch")).toEqual(expect.arrayContaining(["ghost-rider", "robbie-reyes", "cosmic-ghost-rider"]));
    expect(paths("captain-america-sam-wilson")).toContain("captain-america");
    expect(paths("frankie-raye")).toEqual(expect.arrayContaining(["richard-rider", "sam-alexander"]));
  });

  it("V5i nobody is linked one way only", () => {
    const refOf = (i: { key: string; base: string; record?: true }) =>
      !i.key ? i.base : i.record || i.key.includes("/") ? i.key : `${i.base}/${i.key}`;
    const personOf = (ref: string) => ref.split("/")[0]!;
    for (const c of allCharacters) {
      const menu = menuFor("en", c.id);
      /* A variant is in its character's company, and it is the character that
         the others list. */
      const place = switcherFor("en", c.id)?.find((i) => i.current)?.group;
      if (!menu || VERSION_ONLY.has(c.id) || place === "variant") continue;
      const me = new Set([
        c.id,
        ...menu.filter((i) => i.group === "form").map((i) => personOf(refOf(i))),
      ]);
      for (const i of menu.filter((x) => x.group === "other")) {
        const [base, slug] = refOf(i).split("/") as [string, string?];
        const back = menuFor("en", base, slug) ?? [];
        expect(
          back.some((x) => me.has(personOf(refOf(x)))),
          `${c.id} lists ${refOf(i)}, who does not list ${c.id}`,
        ).toBe(true);
      }
    }
  });

  it("V5h whoever has a card of their own comes first on their page, and no two rows read the same", () => {
    for (const c of allCharacters) {
      const menu = menuFor("en", c.id);
      if (!menu) continue;
      if (!VERSION_ONLY.has(c.id)) expect(menu[0]!.nameEn, c.id).toBe(c.nameEn);
      for (const key of ["nameEn", "nameAr"] as const) {
        const names = menu.map((i) => i[key]);
        expect(names.filter((n, i) => names.indexOf(n) !== i), c.id).toEqual([]);
      }
      const hrefs = menu.map((i) => i.href);
      expect(new Set(hrefs).size, c.id).toBe(hrefs.length);
    }
    for (const [base, list] of Object.entries(SHOWN_VERSIONS))
      for (const v of list) {
        if ("existing" in v) continue;
        for (const key of ["nameEn", "nameAr"] as const) {
          const names = menuFor("en", base, v.slug)!.map((i) => i[key]);
          expect(names.filter((n, i) => names.indexOf(n) !== i), `${base}/${v.slug}`).toEqual([]);
        }
      }
  });

  it("V5e every variant is a connection, both ways", () => {
    const keys = (list: { key: string; base: string }[]) => list.map((i) => i.key || i.base);
    for (const [base, list] of Object.entries(SHOWN_VERSIONS)) {
      const own = menuFor("en", base)!;
      expect(keys(variantsOf(own, switcherFor("en", base))), base).toEqual(
        keys(own.filter((i) => i.group === "variant")),
      );
      for (const v of list) {
        const page = ("existing" in v
          ? ["en", v.existing, undefined, base]
          : ["en", base, v.slug]) as Parameters<typeof menuFor>;
        const menu = menuFor(...page)!;
        const got = keys(variantsOf(menu, switcherFor(...page)));
        const want =
          v.group === "form"
            ? []
            : v.group === "other"
              ? keys(menu.filter((i) => i.group === "variant"))
              : [base];
        expect(got, `${base}/${v.slug}`).toEqual(want);
      }
    }
    /* Kept in two places, and still a variant on both pages. */
    expect(keys(variantsOf(menuFor("en", "peggy-carter"), null))).toContain("captain-carter");
  });

  it("V5c a form's page hides its surprises and offers them behind the switch", () => {
    const v = versionOf("hulk", "bruce-banner")!;
    expect(asVersion(characterOf("hulk")!, v).appearances).not.toContain("iron-man-3");
    expect(revealedInForm("hulk", v).map((r) => r.titleId)).toContain("iron-man-3");
  });

  it("V5d Starfox's film form is shown, and its title stays behind the switch", () => {
    const v = versionOf("starfox", "mcu")!;
    expect(asVersion(characterOf("starfox")!, v).appearances).toEqual([]);
    expect(revealedInForm("starfox", v).map((r) => r.titleId)).toEqual(["eternals"]);
  });

  it("V5e a form shows its own connections, and Death is who Thanos courts", () => {
    const knave = asVersion(characterOf("starfox")!, versionOf("starfox", "knave-of-hearts")!);
    expect(knave.related).toContainEqual({ id: "morgan-le-fay", kind: "enemy" });
    expect(knave.related.map((r) => r.id)).not.toContain("thanos");
    for (const [a, b] of [["thanos", "death"], ["death", "thanos"], ["gambit", "rogue"], ["rogue", "gambit"]] as const)
      expect(characterOf(a)!.related).toContainEqual({ id: b, kind: "love" });
  });

  it("V6 a form seen only as a hidden cameo is not shown", () => {
    const shown = new Set(versionParams().map((v) => `${v.id}/${v.version}`));
    for (const [base, list] of Object.entries(VERSIONS))
      for (const v of list)
        if (!("existing" in v) && !shown.has(`${base}/${v.slug}`))
          expect(SHOWN_VERSIONS[base]!.some((x) => x.slug === v.slug)).toBe(false);
  });

  it("V7 a saved pick names a face the switcher offers, under the same key", () => {
    const faces = versionFaces("en");
    for (const base of Object.keys(SHOWN_VERSIONS)) {
      const items = switcherFor("en", base)!;
      const keys = items.filter((i) => i.key !== "").map((i) => i.key).sort();
      expect(Object.keys(faces[base] ?? {}).sort()).toEqual(keys);
      for (const i of items.slice(1)) expect(faces[base]![i.key]!.href).toBe(i.href);
    }
    expect(faces.hulk!["immortal-hulk"]!.href).toBe("/en/characters/hulk/immortal-hulk");
  });

  it("V7b picking a different person never takes the base's card away", () => {
    const faces = versionFaces("en");
    const worn = (saved: Record<string, string>) =>
      singleRecords(saved, (b, k) => faces[b]?.[k]);
    expect(worn({ thor: "jane-foster", thanos: "heart-of-the-universe" })).toEqual({
      thanos: "heart-of-the-universe",
    });
    expect(worn({ hulk: "maestro", thor: "king-thor" })).toEqual({
      hulk: "maestro",
      thor: "king-thor",
    });
    /* Cosmic Ghost Rider is Frank Castle: the Punisher's form, not Johnny
       Blaze's, and an old pick saved on Ghost Rider wears nothing. */
    expect(faces.punisher!["cosmic-ghost-rider"]).toBeDefined();
    expect(faces["ghost-rider"]!["cosmic-ghost-rider"]).toBeUndefined();
    /* One record on two bases stays on the first. */
    const shared = (_: string, k: string) => ({ record: k });
    expect(singleRecords({ a: "x", b: "x", c: "y" }, shared)).toEqual({ a: "x", c: "y" });
    for (const [base, list] of Object.entries(faces))
      for (const [key, f] of Object.entries(list))
        if (f.record)
          expect(Boolean(f.person), `${base}/${key}`).toBe(!VERSION_ONLY.has(f.record));
  });

  it("V7c every version has its names, and the classes that are its own", () => {
    const keys = new Set(versionParams().map((v) => `${v.id}/${v.version}`));
    for (const [base, list] of Object.entries(VERSIONS))
      for (const v of list) if (!("existing" in v)) keys.add(`${base}/${v.slug}`);
    /* Every base with a form is listed, and nothing listed is a leftover. */
    for (const k of keys) expect(VERSION_NAMES[k.split("/")[0]!], k).toBeDefined();
    for (const [base, n] of Object.entries(VERSION_NAMES))
      for (const slug of [...Object.keys(n.also ?? {}), ...Object.keys(n.only ?? {})])
        expect(keys.has(`${base}/${slug}`), `${base}/${slug}`).toBe(true);
    for (const k of [...Object.keys(VERSION_MUTANT_CLASS), ...Object.keys(VERSION_SYMBIOTE_CLASS)])
      expect(keys.has(k), k).toBe(true);
    /* Whoever wears a symbiote says where it came from, and nobody else. */
    for (const [base, list] of Object.entries(VERSIONS))
      for (const v of list)
        if (!("existing" in v))
          expect(Boolean(VERSION_SYMBIOTE_CLASS[`${base}/${v.slug}`]), `${base}/${v.slug}`).toBe(
            v.species.startsWith("Symbiote"),
          );
    const as = (b: string, s: string) => asVersion(characterOf(b)!, versionOf(b, s)!);
    expect(as("legion", "dan-stevens")).toMatchObject({
      aliases: ["David Haller"],
      mutantClass: "omega",
    });
    expect(as("jean-grey", "white-phoenix").mutantClass).toBeNull();
    expect(as("storm", "mohawk").mutantClass).toBeNull();
    expect(as("deadpool", "dogpool").aliases).toEqual(["Mary Puppins"]);
    expect(as("spider-man", "symbiote").symbioteClass).toBe("lineage");
  });

  it("V8 a mantle's other bearer brings their own team and connections", () => {
    for (const list of Object.values(VERSIONS))
      for (const v of list)
        if (!("existing" in v))
          for (const r of v.related ?? []) expect(characterOf(r.id), `${v.slug}: ${r.id}`).toBeTruthy();
    /* Ken Connell was never an Avenger; Kevin Connor, the base, was. */
    const base = characterOf("starbrand")!;
    expect(base.affiliation).toContain("Avengers");
    const ken = asVersion(base, versionOf("starbrand", "ken-connell")!);
    expect([ken.affiliation, ken.related]).toEqual([[], []]);
  });

  it("V9 the MCU Avengers and every Avenger are two lists, on versions too", () => {
    const chip = (id: string) => CHIPS.find((x) => x.id === id)!.match;
    const has = (id: string, who: string) => chip(id)(characterOf(who)! as never);
    /* Comics Avengers never pass for the film team; the film team is in both. */
    for (const who of ["starbrand", "wolverine", "storm", "captain-universe", "venom", "doctor-strange", "black-panther"])
      expect([has("avengers", who), has("avengers-mcu", who)], who).toEqual([true, false]);
    for (const who of ["iron-man", "okoye", "falcon"])
      expect([has("avengers", who), has("avengers-mcu", who)], who).toEqual([true, true]);
    /* The Guardians and the New Avengers are their own teams. */
    for (const who of ["rocket", "nebula", "yelena-belova", "john-walker", "ghost", "red-guardian"])
      expect(has("avengers-mcu", who), who).toBe(false);
    /* Allies of the team, who never served on any roster. */
    for (const who of ["shuri", "wong", "pepper-potts", "wasp"])
      expect(has("avengers", who), who).toBe(false);
    /* One label per card, never both. */
    for (const c of allCharacters)
      expect(c.affiliation.filter((a) => a === "Avengers" || a === "Avengers (MCU)").length, c.id).toBeLessThan(2);
    const teams = (id: string, slug: string) =>
      asVersion(characterOf(id)!, versionOf(id, slug)!).affiliation;
    expect(teams("thor", "unworthy-thor")).toContain("Avengers");
    expect(teams("thor", "unworthy-thor")).not.toContain("Avengers (MCU)");
    expect(teams("captain-america", "worthy")).toContain("Avengers (MCU)");
    expect(teams("spider-man", "six-arms").join()).not.toContain("Avengers");
    /* Kang served; his other forms did not, on screen or off. */
    for (const slug of ["victor-timely", "immortus"])
      expect(teams("kang", slug).join(), slug).not.toContain("Avengers");
  });

  it("V11 the Netflix Defenders are the five of the saga, and nobody from the comics", () => {
    const team = allCharacters.filter((c) => c.affiliation.includes("Defenders (Netflix)"));
    expect(team.map((c) => c.id).sort()).toEqual([
      "daredevil",
      "iron-fist",
      "jessica-jones",
      "luke-cage",
      "punisher",
    ]);
  });

  it("V12 a team lists the version that was on it, and no other", () => {
    const ids = new Set(allCharacters.map((c) => c.id));
    const forms = versionEntries([...ids]).filter((e) => e.form);
    const faces = versionFaces("en");
    const on = (chip: string) => {
      const rule = CHIPS.find((x) => x.id === chip)!.match;
      const matches = (id: string) => {
        const c = characterOf(id)!;
        return rule({ ...c, spiderVerse: false } as never);
      };
      return [
        ...[...ids].filter(matches),
        ...forms
          .filter((e) =>
            rule({ ...e.form!, category: faces[e.base]![e.key]!.category }) &&
            teamShowsVersion(chip, matches(e.base)),
          )
          .map((e) => `${e.base}/${e.key}`),
      ].sort();
    };
    expect(on("guardians-multiverse")).toEqual([
      "black-panther/killmonger-what-if",
      "black-widow/what-if",
      "captain-carter",
      "doctor-strange/strange-supreme",
      "gamora/what-if",
      "infinity-ultron",
      "star-lord-tchalla",
      "storm/what-if",
      "thor/party-prince",
    ]);
    expect(on("original-six")).toEqual([
      "black-widow", "captain-america", "hawkeye", "hulk", "iron-man", "thor",
    ]);
    expect(on("x-force-film")).toEqual([
      "bedlam", "deadpool", "domino", "peter-wisdom", "shatterstar", "vanisher", "zeitgeist",
    ]);
    expect(on("illuminati-film")).toEqual([
      "black-bolt", "captain-carter", "captain-marvel-maria", "mister-fantastic", "mordo", "professor-x",
    ]);
    expect(on("fantastic-four-family")).toEqual([
      "franklin-richards", "herbie", "human-torch", "invisible-woman", "mister-fantastic", "the-thing", "valeria-richards",
    ]);
    expect(on("defenders")).toEqual(expect.arrayContaining(["daredevil", "hulk", "silver-surfer"]));
    /* Neither Frank Castle ever served, however often he is drawn with them. */
    expect(on("midnight-sons")).not.toContain("punisher");
    expect(on("midnight-sons")).not.toContain("cosmic-ghost-rider");
    /* The comics teams, not only the seven of Deadpool 2. */
    for (const id of ["cable", "wolverine", "psylocke", "warpath", "domino"])
      expect(on("x-force")).toContain(id);
    /* The serum, not everyone who was ever changed. */
    expect(on("super-soldier")).toContain("captain-america");
    expect(on("super-soldier")).not.toContain("scarlet-witch");
    expect(on("enhanced")).toContain("spider-man");
    expect(on("enhanced")).toContain("scarlet-witch");
    expect(on("young-avengers")).toContain("kang/iron-lad");
    expect(on("young-avengers")).not.toContain("kang");
    expect(on("avengers")).toContain("doctor-octopus/superior-spider-man");
    expect(on("avengers")).not.toContain("doctor-octopus");
    /* The character was on the team: its versions wait for the tick box. */
    expect(on("avengers").filter((k) => k.startsWith("thor/"))).toEqual([]);
    /* With every version listed, a version on a closed team is still only
       the one that was there. */
    const inTeam = (label: string) =>
      forms.filter((e) => e.form!.affiliation.includes(label)).map((e) => `${e.base}/${e.key}`);
    for (const label of ["Original Six", "Revengers", "Team Iron Man"])
      expect(inTeam(label), label).toEqual([]);
    expect(inTeam("Defenders (Netflix)")).toEqual(["luke-cage/netflix"]);
  });

  it("V13 a form has its own rank, unless it is truly equal to its original", () => {
    const equal: string[] = [];
    for (const [base, list] of Object.entries(VERSIONS))
      for (const v of list)
        if (!("existing" in v) && versionRank(v) === rankOf(base)) equal.push(`${base}/${v.slug}`);
    /* The same body, powers and gear: a new title, another era of the same
       man, or the screen character retold. */
    expect(equal.sort()).toEqual([
      "blade/ronin",
      "blue-marvel/mighty-avengers",
      "deadpool/king-deadpool",
      "echo/ronin",
      "super-skrull/earths-mightiest-heroes",
      "vision/what-if",
    ]);
  });

  it("V15 a version who is somebody else has their own actor", () => {
    const actors = (id: string, slug: string) => [
      ...new Set(asVersion(characterOf(id)!, versionOf(id, slug)!).portrayals.map((p) => p.actor)),
    ];
    expect(actors("super-skrull", "giah")).toEqual(["Emilia Clarke"]);
    expect(actors("super-skrull", "gravik")).toEqual(["Kingsley Ben-Adir"]);
    expect(actors("black-panther", "killmonger-what-if")).toEqual(["Michael B. Jordan"]);
    expect(actors("prowler", "earth-42")).toEqual(["Jharrel Jerome"]);
    /* A name in `playedBy` that no cast list has would show nobody. */
    for (const [id, list] of Object.entries(SHOWN_VERSIONS))
      for (const v of list)
        if (!("existing" in v))
          for (const a of v.playedBy ?? []) expect(actors(id, v.slug), `${id}/${v.slug}`).toContain(a);
    expect(characterOf("super-skrull")!.appearances).not.toContain("secret-invasion-s1");
    const alone = titles.flatMap((t) =>
      versionsAloneIn(t.id).map((v) => `${t.id} ${v.base}/${v.slug}`),
    );
    expect(alone).toEqual([
      "secret-invasion-s1 super-skrull/giah",
      "secret-invasion-s1 super-skrull/gravik",
    ]);
  });

  it("V14 no two forms on one character's menu show the same rank", () => {
    const shared: string[] = [];
    for (const [base, forms] of Object.entries(versionFaces("en"))) {
      const seen = new Map<number, string>();
      for (const [slug, f] of Object.entries(forms)) {
        const other = seen.get(f.rank);
        if (other) shared.push(`${base}: ${other} and ${slug} at ${f.rank}`);
        seen.set(f.rank, slug);
      }
    }
    expect(shared).toEqual([]);
  });

  it("V10 a form is a hero or a villain in its own right", () => {
    const cat = (id: string, slug: string) =>
      asVersion(characterOf(id)!, versionOf(id, slug)!).category;
    expect(cat("hyperion", "king-hyperion")).toBe("villain");
    expect(cat("captain-america", "hydra-supreme")).toBe("villain");
    expect(cat("kang", "iron-lad")).toBe("hero");
    /* Not stated: the base's. */
    expect(cat("hyperion", "mark-milton")).toBe("hero");
    /* The card the grid filters says the same as the page. */
    const faces = versionFaces("en");
    expect(faces.hyperion!["king-hyperion"]!.category).toBe("villain");
    expect(faces.hulk!.maestro!.category).toBe(characterOf("maestro")!.category);
  });
});
