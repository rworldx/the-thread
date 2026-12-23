/**
 * HOW WELL KNOWN A VERSION IS, on its own, for the Most known order.
 *
 * Each line reads "about as known as this character": the versions come just
 * after them, in the order written. Judged the way FAME in lib/characters.ts
 * is: what a film, a series or a famous comic made people recognise by sight.
 * A version can stand above its own character when it is the better known of
 * the two: Dark Phoenix over Jean Grey, Agent Venom over Flash Thompson.
 * A version not written here is placed by a rule; see versionFame.
 *
 * Keys are "base/version". A version with a record of its own uses its id.
 */
export const VERSION_FAME: [after: string, versions: string[]][] = [
  /* More people know Baby Groot than the grown one. */
  ["scarlet-witch", ["groot/baby-groot"]],
  ["hawkeye", ["spider-man/symbiote"]],
  ["captain-marvel", ["jean-grey/dark-phoenix", "thanos/infinity-war", "thanos/infinity-gauntlet"]],
  [
    "doctor-doom",
    [
      "spider-man/iron-spider",
      "spider-man/spider-man-noir",
      "hulk/professor-hulk",
      "wolverine/old-man-logan",
    ],
  ],
  [
    "ant-man",
    [
      "captain-america/worthy",
      "hulk/world-breaker",
      "hulk/maestro",
      "doctor-doom/god-emperor",
      "scarlet-witch/house-of-m",
    ],
  ],
  [
    "war-machine",
    [
      "mary-jane-watson/kirsten-dunst",
      "punisher/cosmic-ghost-rider",
      "hulk/immortal-hulk",
      "jean-grey/phoenix",
    ],
  ],
  [
    "cyclops",
    [
      "venom/anti-venom",
      "flash-thompson/agent-venom",
      "scarlet-witch/darkhold",
      "loki/god-of-stories",
      "doctor-strange/strange-supreme",
    ],
  ],
  [
    "she-hulk",
    [
      "hawkeye/ronin",
      "vision/white-vision",
      "loki/alligator-loki",
      "groot/teen-groot",
      "wolverine/weapon-x",
    ],
  ],
  [
    "mister-fantastic",
    [
      "green-goblin/iron-patriot",
      "deadpool/dogpool",
      "deadpool/nicepool",
      "thor/king-thor",
      "thor/rune-king",
      "captain-america/hydra-supreme",
      "loki/classic-loki",
    ],
  ],
  [
    "wasp",
    [
      "black-panther/star-lord-tchalla",
      "mister-fantastic/the-maker",
      "iron-man/superior-iron-man",
      "venom/king-in-black",
      "loki/kid-loki",
      "loki/president-loki",
      "loki/lady-loki",
      "storm/mohawk",
      "angel/archangel",
    ],
  ],
  [
    "rogue",
    [
      "spider-man/zombie",
      "captain-america/zombie",
      "captain-marvel/ms-marvel",
      "deadpool/headpool",
      "deadpool/kills-the-marvel-universe",
      "deadpool/weapon-xi",
    ],
  ],
  [
    "adam-warlock",
    [
      "doctor-strange/sinister-strange",
      "sentry/the-void",
      "professor-x/logan",
      "jean-grey/white-phoenix",
      "gwen-stacy/gwenom",
      "hulk/grey-hulk",
      "green-goblin/red-goblin",
      "groot/grown-groot",
    ],
  ],
  [
    "mysterio",
    [
      "hawkeye/old-man-hawkeye",
      "iron-man/extremis",
      "green-goblin/ultimate",
      "ant-man/head-in-a-jar",
      "red-skull/red-onslaught",
      "red-skull/stonekeeper",
      "cyclops/phoenix-five",
      "captain-america/ultimate",
      "captain-america/nomad",
      "thor/unworthy-thor",
    ],
  ],
  ["gwen-stacy", ["gwen-stacy/emma-stone"]],
  ["ultron", ["ultron/infinity-ultron"]],
  ["moon-knight", ["moon-knight/mr-knight"]],
  ["doctor-octopus", ["doctor-octopus/superior-spider-man"]],
  ["pepper-potts", ["pepper-potts/rescue"]],
  ["jane-foster", ["jane-foster/valkyrie"]],
  ["kang", ["kang/he-who-remains"]],
  ["monica-rambeau", ["monica-rambeau/photon"]],
  ["gorr", ["gorr/god-butcher"]],
  /* The series is where most people met him. */
  ["cable", ["legion/dan-stevens"]],
];
