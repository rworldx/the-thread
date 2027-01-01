/**
 * ONE NAME, SEVERAL PEOPLE.
 *
 * Johnny Blaze, Danny Ketch and Robbie Reyes are all Ghost Rider, and none is a
 * version of another. Each of them is under "Other people" in the menus of the
 * rest. Written once here, so nobody can be linked one way only.
 *
 * An entry is a record's id, or "<base>/<slug>" for a version. A name held as a
 * form counts for the person: Bucky Barnes was Captain America, so the others
 * are on his own page too. The first entry a person has in a list is the one
 * shown for them.
 *
 * Somebody who wore the name for a while (Blade as Ronin, Danny Rand as
 * Daredevil) is listed by that version, never by their own card: "Blade" alone
 * under Ronin says nothing about why he is there.
 *
 * The people already under "Other people" in a character's menu
 * (content/character-versions.ts) are such a list by themselves, and are only
 * repeated here when the list has more people than the menu.
 */
export const SHARED_NAMES: [name: string, holders: string[]][] = [
  ["Ghost Rider", ["ghost-rider", "robbie-reyes", "danny-ketch", "cosmic-ghost-rider", "the-hood/ghost-rider"]],
  ["Captain America", [
    "captain-america", "captain-america-sam-wilson", "winter-soldier/captain-america", "captain-carter",
    "captain-carter/captain-america", "john-walker", "isaiah-bradley", "danielle-cage",
    "captain-america/skrull", "gwen-stacy/captain-america",
  ]],
  ["Iron Man", ["iron-man", "war-machine", "ironheart", "doctor-doom/infamous-iron-man"]],
  ["Iron Patriot", ["war-machine", "green-goblin/iron-patriot"]],
  ["War Machine", ["war-machine", "punisher/war-machine"]],
  ["Hulk", ["hulk", "thaddeus-ross", "amadeus-cho"]],
  ["She-Hulk", ["she-hulk", "betty-ross/red-she-hulk", "lyra"]],
  ["Hawkeye", ["hawkeye", "kate-bishop", "hawkeye/charli-ramsey", "bullseye/dark-avengers"]],
  ["Thor", ["thor", "jane-foster", "throg", "gwen-stacy/thorgwen"]],
  ["Spider-Man", [
    "spider-man", "miles-morales", "spider-man-2099", "pavitr-prabhakar", "spider-man-2211", "ben-reilly",
    "doctor-octopus/superior-spider-man", "green-goblin/spider-man",
  ]],
  ["Madame Web", ["madame-web", "julia-carpenter"]],
  ["Scarlet Spider", ["ben-reilly", "kaine"]],
  ["Spider-Woman", [
    "spider-woman", "gwen-stacy", "julia-carpenter", "mattie-franklin", "charlotte-witter",
    "spider-woman/veranke", "mary-jane-watson/spider-woman",
  ]],
  ["Spider-Girl", ["mayday-parker", "anya-corazon"]],
  ["Iron Spider", [
    "spider-man/iron-spider", "amadeus-cho/iron-spider", "mary-jane-watson/iron-spider", "prowler/iron-spider",
  ]],
  ["Venom", [
    "venom", "flash-thompson/agent-venom", "flash-thompson", "scorpion/venom", "dylan-brock/venom",
    "mary-jane-watson/venom", "harry-osborn/venom", "jeff-the-land-shark/venom",
  ]],
  ["Carnage", ["carnage", "mary-jane-watson/carnage", "gwen-stacy/carnage"]],
  ["Scream", ["scream", "mary-jane-watson/scream"]],
  ["Green Goblin", [
    "green-goblin", "harry-osborn/green-goblin", "harry-osborn", "harry-osborn/dane-dehaan",
    "harry-osborn/ultimate-universe", "harry-osborn/earth-65", "gwen-stacy/green-goblin", "phil-urich",
  ]],
  ["Red Goblin", ["green-goblin/red-goblin", "normie-osborn"]],
  ["Super-Adaptoid", ["super-adaptoid", "green-goblin/super-adaptoid"]],
  ["Hobgoblin", ["hobgoblin", "hobgoblin/ned-leeds", "hobgoblin/2099", "jack-o-lantern", "phil-urich", "harry-osborn/hobgoblin"]],
  ["Mysterio", ["mysterio", "gwen-stacy/mysterio"]],
  ["Captain Marvel", [
    "captain-marvel", "mar-vell", "monica-rambeau/captain-marvel", "genis-vell",
    "phyla-vell/captain-marvel", "captain-marvel-maria",
  ]],
  ["Ms. Marvel", ["ms-marvel", "captain-marvel/ms-marvel", "moonstone"]],
  ["Photon", ["monica-rambeau/photon", "genis-vell"]],
  ["Binary", ["captain-marvel/binary-form", "binary"]],
  ["Quasar", ["quasar", "quasar/avril-kincaid", "phyla-vell/quasar"]],
  ["Nova", ["richard-rider", "sam-alexander", "frankie-raye"]],
  ["Black Panther", ["black-panther", "shuri", "tchaka", "black-panther/killmonger-what-if"]],
  ["Wasp", ["wasp", "janet-van-dyne", "wasp/nadia", "hank-pym/wasp"]],
  ["Yellowjacket", ["yellowjacket", "hank-pym/yellowjacket", "hank-pym/what-if-yellowjacket"]],
  ["Valkyrie", ["valkyrie", "jane-foster/valkyrie"]],
  ["Captain Britain", ["captain-britain", "psylocke/captain-britain"]],
  ["Psylocke", ["psylocke", "kwannon"]],
  ["Wolverine", ["wolverine", "x-23/wolverine", "x-23", "daken", "gwen-stacy/wolverine"]],
  ["Daredevil", ["daredevil", "elektra", "bullseye/daredevil", "iron-fist/daredevil"]],
  ["Ronin", ["hawkeye/ronin", "echo/ronin", "red-guardian/ronin", "blade/ronin"]],
  ["Bullseye", ["bullseye", "lady-bullseye"]],
  ["Silver Surfer", ["silver-surfer", "shalla-bal"]],
  ["The Fallen One", ["the-fallen-one", "silver-surfer/fallen-one"]],
  ["Warlock", ["adam-warlock", "warlock-technarch"]],
  ["Human Torch", ["human-torch", "jim-hammond"]],
  ["Phoenix", [
    "jean-grey/phoenix", "jean-grey", "rachel-summers/phoenix", "rachel-summers", "phoenix",
    "echo/phoenix", "quentin-quire/phoenix", "shang-chi/phoenix", "devil-dinosaur/phoenix",
  ]],
  ["Dark Phoenix", ["jean-grey/dark-phoenix", "cyclops/dark-phoenix"]],
  ["Red Queen", ["madelyne-pryor/red-queen", "scarlet-witch/red-queen", "wasp/red-queen"]],
  ["Zombie Wasp", ["janet-van-dyne/zombie", "wasp/zombie"]],
  ["Banshee", ["banshee", "siryn"]],
  ["Thunderbird", ["thunderbird", "warpath"]],
  ["Juggernaut", ["juggernaut", "colossus/juggernaut"]],
  ["Quicksilver", ["quicksilver", "speed/quicksilver"]],
  ["Baron Zemo", ["zemo", "heinrich-zemo"]],
  ["Onslaught", ["onslaught", "red-skull/red-onslaught"]],
  ["Deadpool", ["deadpool", "ellie-camacho"]],
  ["Kraven the Hunter", ["kraven", "ana-kravinoff"]],
  ["Scarlet Witch", ["scarlet-witch", "natalya-maximoff"]],
  ["Iron Fist", ["iron-fist", "davos", "sword-master"]],
  ["The Mandarin", ["the-mandarin", "trevor-slattery"]],
  ["Wraith", ["wraith", "yuri-watanabe"]],
  ["The Demiurge", ["the-demiurge", "wiccan/demiurge"]],
  ["The Destroyer", ["the-destroyer", "thor/destroyer", "odin/destroyer"]],
  ["Red Skull", ["red-skull", "sin"]],
  ["Doctor Doom", ["doctor-doom", "kristoff-vernard", "doombots"]],
  ["Captain Universe", ["captain-universe", "spider-man/cosmic", "miles-morales/captain-universe"]],
  ["Tinkerer", ["tinkerer", "ganke-lee/tinkerer"]],
  ["Lilith", ["lilith", "lilith-drake"]],
];

/**
 * THE SAME PERSON, KEPT IN TWO PLACES: a version written under somebody else's
 * name, or a record of its own. Miles G. Morales of Earth-42 is a Prowler, so
 * he is in the Prowler's menu, and he is a variant of Miles Morales as well.
 * `group` is what `is` is to `of`; it shows on both pages.
 */
export const SAME_PERSON: { of: string; is: string; group: "form" | "variant" }[] = [
  { of: "spider-man", is: "spider-rex", group: "variant" },
  { of: "cable", is: "nate-grey", group: "variant" },
  { of: "karn", is: "master-weaver", group: "form" },
  { of: "hank-pym", is: "ultron/ultron-pym", group: "form" },
  { of: "captain-america-sam-wilson", is: "falcon/comics", group: "variant" },
  { of: "captain-america-sam-wilson", is: "falcon/ultimate", group: "variant" },
  { of: "peggy-carter", is: "captain-carter/captain-america", group: "variant" },
  { of: "peggy-carter", is: "captain-carter/strike", group: "variant" },
  { of: "peggy-carter", is: "captain-carter", group: "variant" },
  { of: "miles-morales", is: "prowler/earth-42", group: "variant" },
  { of: "spider-man", is: "lizard/earth-65", group: "variant" },
  { of: "ned-leeds", is: "hobgoblin/ned-leeds", group: "variant" },
  { of: "spider-punk", is: "prowler/hobie-brown", group: "variant" },
  { of: "the-beyonder", is: "kosmos", group: "form" },
  { of: "volstagg", is: "thor/war-thor", group: "form" },
];

/**
 * MADE FROM SOMEBODY, AND SOMEBODY ELSE: a clone, or a being that came out of
 * one or two others. Each is under "Other people" on the other's page.
 */
export const BORN_FROM: [source: string, born: string][] = [
  ["jean-grey", "madelyne-pryor"],
  ["spider-man", "kaine"],
  ["cable", "stryfe"],
  ["emma-frost", "stepford-cuckoos"],
  ["namora", "namorita"],
  ["x-23", "honey-badger"],
  ["magneto", "onslaught"],
  ["jack-o-lantern", "demogoblin"],
  ["master-order", "logos"],
  ["lord-chaos", "logos"],
  ["nimrod", "bastion"],
  ["master-mold", "bastion"],
];

/** Variants who never held the name their character is known by: the first
    Gwen Stacy was never Spider-Woman. */
export const NEVER_HELD: ReadonlySet<string> = new Set(["gwen-stacy/original", "gwen-stacy/emma-stone"]);

/** In a menu for looking like its character, not for holding the name: linked
    with that character and with nobody else in the menu. */
export const LOOKALIKES: ReadonlySet<string> = new Set(["hank-pym/skrull", "gwenpool"]);
