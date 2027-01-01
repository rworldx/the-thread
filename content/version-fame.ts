/**
 * HOW WELL KNOWN A VERSION IS, on its own, for the Most known order and for
 * the order of every version menu.
 *
 * Each line reads "about as known as this character": the versions come just
 * after them, in the order written. They were scored on the same scale, by
 * the same reviewers, as the characters: see content/fame-order.ts.
 * A version is judged by its own fame and never by its character's, so the
 * Venom of the 2018 films stands near Venom and a form only comics readers
 * know stands far below a famous name. A version may pass its own character
 * when it is the better known of the two (the Tesseract).
 * Every version is written here; a new one without a place fails the tests.
 *
 * Keys are "base/version". A version with a record of its own uses its id.
 */
export const VERSION_FAME: [after: string, versions: string[]][] = [
  ["doctor-strange", ["hulk/bruce-banner"]],
  ["miles-morales", ["thanos/infinity-war"]],
  ["groot", ["venom/films"]],
  ["spider-man-andrew", ["groot/baby-groot", "spider-man/marvels-spider-man", "miles-morales/marvels-spider-man"]],
  [
    "mary-jane-watson",
    [
      "mary-jane-watson/kirsten-dunst", "spider-man/symbiote",
    ],
  ],
  ["gambit", ["doctor-octopus/spider-man-2"]],
  ["nightcrawler", ["spider-man/iron-spider"]],
  ["ben-parker", ["jane-foster/human"]],
  ["beast", ["gwen-stacy/emma-stone", "jean-grey/dark-phoenix"]],
  ["spider-man-2099", ["jean-grey/phoenix"]],
  ["mantis", ["mystique/films"]],
  ["ms-marvel", ["thanos/infinity-gauntlet"]],
  ["shuri", ["ghost-rider/films"]],
  ["yondu", ["j-jonah-jameson/raimi"]],
  ["harry-osborn", ["quicksilver/fox-films", "kingpin/daredevil-series"]],
  ["colossus", ["spider-man/spider-man-noir", "groot/teen-groot"]],
  ["shang-chi", ["carnage/let-there-be-carnage"]],
  ["lizard", ["scarlet-witch/darkhold", "gwen-stacy/original"]],
  ["emma-frost", ["quicksilver/age-of-ultron"]],
  ["juggernaut", ["venom/spider-man-3"]],
  ["sandman", ["mysterio/far-from-home"]],
  ["red-skull", ["storm/animated"]],
  ["kraven", ["professor-x/logan", "iron-man/hulkbuster", "iron-man/mark-85", "iron-man/mark-50", "iron-man/mark-1", "spider-man/homemade-suit", "spider-man/night-monkey"]],
  ["ned-leeds", ["captain-america/worthy", "captain-america/old-steve-mcu"]],
  ["morbius", ["cosmic-cube/tesseract", "hulk/professor-hulk"]],
  [
    "hiro-hamada",
    [
      "vulture/homecoming", "morbius/morbius-film", "sandman/spider-man-3",
    ],
  ],
  ["hela", ["electro/amazing-spider-man-2", "vision/westview-vision", "hulk/hulkbuster"]],
  ["rhino", ["ms-marvel/mcu", "x-23/logan"]],
  ["adam-warlock", ["moon-knight/marc-spector"]],
  ["okoye", ["lizard/the-amazing-spider-man"]],
  ["domino", ["luke-cage/netflix"]],
  ["spider-punk", ["groot/grown-groot"]],
  ["peni-parker", ["hawkeye/ronin"]],
  ["prowler", ["j-jonah-jameson/mcu"]],
  ["modok", ["thaddeus-ross/human"]],
  ["mephisto", ["kang/he-who-remains", "wolverine/old-man-logan"]],
  ["maria-hill", ["sentry/bob"]],
  ["ronan", ["the-spot/spider-verse"]],
  [
    "the-mandarin",
    [
      "doctor-octopus/marvels-spider-man", "deadpool/dogpool",
    ],
  ],
  ["everett-ross", ["kingpin/spider-verse"]],
  [
    "shalla-bal",
    [
      "jeff-the-land-shark/marvel-rivals", "harry-osborn/venom",
    ],
  ],
  ["monica-rambeau", ["wolverine/weapon-x"]],
  ["knull", ["vision/white-vision", "moon-knight/steven-grant"]],
  ["honey-lemon", ["captain-america/old-man"]],
  [
    "vanessa-carlysle",
    [
      "peni-parker/spider-verse", "kraven/kraven-the-hunter-film",
    ],
  ],
  [
    "america-chavez",
    [
      "harry-osborn/green-goblin", "kraven/marvels-spider-man-2",
    ],
  ],
  ["kilgrave", ["loki/alligator-loki"]],
  [
    "trevor-slattery",
    [
      "deadpool/nicepool", "storm/marvel-rivals", "rocket/marvel-rivals",
    ],
  ],
  ["toad", ["ultron/infinity-ultron"]],
  ["mister-sinister", ["black-panther/star-lord-tchalla"]],
  ["wiccan", ["venom/anti-venom"]],
  [
    "bishop",
    [
      "captain-marvel/ms-marvel", "doctor-octopus/olivia-octavius",
    ],
  ],
  ["blob", ["harry-osborn/dane-dehaan"]],
  ["erik-selvig", ["loki/god-of-stories"]],
  ["crossbones", ["sentry/the-void", "prowler/earth-42"]],
  [
    "falcon-joaquin-torres",
    [
      "moon-knight/mr-knight", "spider-man-2099/comics",
    ],
  ],
  ["shocker", ["luna-snow/marvel-rivals"]],
  ["mister-negative", ["rhino/amazing-spider-man-2"]],
  ["talos", ["doctor-strange/strange-supreme", "angel/archangel"]],
  ["thena", ["deadpool/weapon-xi"]],
  ["miss-minutes", ["taskmaster/comics", "scarlet-witch/house-of-m"]],
  ["tchaka", ["modok/quantumania", "red-skull/stonekeeper"]],
  [
    "peter-wisdom",
    [
      "mister-negative/marvels-spider-man",
      "doctor-octopus/superior-spider-man",
    ],
  ],
  ["jimmy-woo", ["peni-parker/marvel-rivals"]],
  ["black-bolt", ["loki/classic-loki"]],
  ["aldrich-killian", ["loki/kid-loki"]],
  ["silk", ["hulk/world-breaker", "captain-america/zombie"]],
  ["khonshu", ["pepper-potts/rescue"]],
  ["enchantress", ["captain-marvel-maria/pilot"]],
  ["ouroboros", ["the-mandarin/comics"]],
  ["volstagg", ["howard-the-duck/film-1986"]],
  ["robbie-reyes", ["kingpin/daredevil-2003"]],
  [
    "silver-sable",
    [
      "moon-knight/jake-lockley", "falcon/comics", "starfox/mcu",
    ],
  ],
  ["dazzler", ["loki/president-loki"]],
  ["vanessa-fisk", ["flash-thompson/agent-venom"]],
  ["moon-girl", ["hank-pym/giant-man"]],
  ["ravonna-renslayer", ["deadpool/kidpool"]],
  ["clea", ["doctor-doom/god-emperor"]],
  ["kraglin", ["x-23/wolverine"]],
  ["sam-alexander", ["sentry/void-sentry"]],
  ["blink", ["speed/wandavision"]],
  ["liz-allan", ["winter-soldier/captain-america"]],
  ["corvus-glaive", ["hulk/grey-hulk", "abomination/she-hulk-series"]],
  [
    "doombots",
    [
      "spider-man/zombie", "isaiah-bradley/mcu", "lady-deathstrike/x2",
    ],
  ],
  ["lilia-calderu", ["black-cat/animated-1994"]],
  [
    "misty-knight",
    [
      "punisher/cosmic-ghost-rider", "thor/party-prince", "hulk/maestro",
      "loki/lady-loki",
    ],
  ],
  ["makkari", ["kang/victor-timely"]],
  ["cosmic-cube", ["hulk/immortal-hulk"]],
  ["kingo", ["mister-fantastic/the-maker"]],
  [
    "ayesha",
    [
      "bishop/days-of-future-past", "prowler/mcu",
      "winter-soldier/white-wolf",
    ],
  ],
  ["arishem", ["black-knight/eternals"]],
  [
    "kaecilius",
    [
      "doctor-strange/sinister-strange", "shocker/homecoming",
      "spider-man/man-spider",
    ],
  ],
  ["multiple-man", ["kingpin/mayor-fisk", "mary-jane-watson/scream"]],
  ["titania", ["luke-cage/power-man"]],
  ["nimrod", ["skaar/she-hulk-series"]],
  [
    "shriek",
    [
      "havok/films", "spider-man/six-arms", "green-goblin/ultimate",
    ],
  ],
  ["mojo", ["hawkeye/loki-controlled", "super-skrull/giah"]],
  ["throg", ["gorr/god-butcher", "black-panther/killmonger-what-if"]],
  ["forge", ["legion/dan-stevens"]],
  ["fin-fang-foom", ["deadpool/kills-the-marvel-universe"]],
  ["spider-byte", ["betty-ross/red-she-hulk"]],
  ["korath", ["scorpion/venom"]],
  ["laufey", ["loki/frost-giant"]],
  ["wkabi", ["storm/mohawk"]],
  ["morgan-le-fay", ["spider-man/ultimate-universe", "spider-man/cosmic"]],
  ["rhomann-dey", ["iron-man/extremis", "iron-man/bleeding-edge"]],
  ["stick", ["elsa-bloodstone/marvel-rivals"]],
  ["hogun", ["man-thing/ted"]],
  ["meredith-quill", ["dracula/blade-trinity"]],
  ["yuri-watanabe", ["monica-rambeau/photon"]],
  ["jasper-sitwell", ["green-goblin/red-goblin"]],
  ["lyla", ["vision/what-if"]],
  [
    "batroc",
    [
      "apocalypse/age-of-apocalypse", "captain-america/hydra-supreme",
    ],
  ],
  ["zuri", ["deadpool/venompool", "thanos/king-thanos"]],
  ["deathlok", ["the-leader/comics"]],
  ["hyperion", ["captain-america/cap-wolf", "storm/what-if"]],
  ["muneeba-khan", ["captain-america/ultimate", "iron-man/ultimate", "groot/giant-groot"]],
  ["darwin", ["sersi/comics", "iron-man/superior-iron-man"]],
  ["njobu", ["galacta/marvel-rivals"]],
  ["cannonball", ["she-hulk/savage"]],
  [
    "galacta",
    [
      "green-goblin/iron-patriot", "dracula/marvel-rivals",
      "spider-man-2099/ultimate-spider-man", "venom/ultimate",
    ],
  ],
  ["dreykov", ["ikaris/comics"]],
  ["shatterstar", ["deadpool/headpool"]],
  ["hulkling", ["sam-alexander/ultimate-spider-man"]],
  ["shadow-king", ["monica-rambeau/spectrum", "super-skrull/gravik", "bullseye/daredevil"]],
  ["ares", ["venom/king-in-black", "ultron/age-of-ultron"]],
  ["namora", ["iron-fist/immortal-iron-fist"]],
  ["bastion", ["storm/queen-of-wakanda", "modok/animated-series"]],
  [
    "ka-zar",
    [
      "magik/darkchylde", "prowler/hobie-brown", "ikaris/marvel-zombies",
      "wolverine/age-of-apocalypse",
    ],
  ],
  ["richard-parker", ["punisher/kills-the-marvel-universe"]],
  ["the-watchers", ["jean-grey/white-phoenix"]],
  ["thunderbird", ["captain-marvel/binary-form"]],
  ["alioth", ["hank-pym/yellowjacket"]],
  ["eleanor-bishop", ["hela/queen-of-hel"]],
  ["tiamut", ["cyclops/dark-phoenix"]],
  ["bob-agent-of-hydra", ["kang/iron-lad"]],
  ["jackal", ["jane-foster/valkyrie"]],
  ["aneka", ["kang/immortus"]],
  ["man-wolf", ["magneto/horseman-of-apocalypse"]],
  ["northstar", ["monica-rambeau/captain-marvel"]],
  ["the-one-below-all", ["doctor-doom/sorcerer-supreme"]],
  [
    "jim-hammond",
    [
      "kingo/what-if", "captain-america/nomad", "red-skull/cosmic-cube",
    ],
  ],
  ["songbird", ["spider-man/spider-carnage", "ulysses-klaue/klaw"]],
  ["ezekiel-sims", ["wasp/zombie", "captain-america/hydra-stomper"]],
  ["madame-masque", ["doctor-doom/2099"]],
  [
    "nate-grey",
    [
      "thor/unworthy-thor", "valkyrie/brunnhilde", "hobgoblin/ned-leeds",
    ],
  ],
  ["destiny", ["punisher/war-machine", "adam-warlock/magus"]],
  ["black-tom", ["hawkeye/zombie"]],
  ["mary-parker", ["jeff-the-land-shark/venom"]],
  ["jack-murdock", ["loki/boastful-loki"]],
  ["karnak", ["captain-marvel-maria/binary"]],
  ["moondragon", ["gilgamesh/comics", "mary-jane-watson/ultimate"]],
  ["anya-corazon", ["thena/comics", "werewolf-by-night/comics"]],
  [
    "tigra",
    [
      "magneto/age-of-apocalypse", "drax/classic", "thor/king-thor",
    ],
  ],
  ["master-mold", ["sunspot/x-men-97"]],
  ["blue-marvel", ["vision/the-visions"]],
  [
    "screwball",
    [
      "thor/rune-king", "deadpool/evil-deadpool", "makkari/comics",
      "cyclops/phoenix-five", "ant-man/head-in-a-jar",
    ],
  ],
  ["heinrich-zemo", ["adam-warlock/infinity-gauntlet"]],
  ["mister-hyde", ["bullseye/dark-avengers"]],
  ["puppet-master", ["spider-man-2099/shattered-dimensions"]],
  ["grim-reaper", ["loki/agent-of-asgard"]],
  ["beetle", ["love/mortal"]],
  [
    "spider-uk",
    [
      "silver-surfer/black", "phil-coulson/sarge",
      "wolverine/horseman-death",
    ],
  ],
  [
    "longshot",
    [
      "sentry/merged", "doctor-doom/infamous-iron-man",
      "daredevil/shadowland", "gamora/what-if",
    ],
  ],
  ["wrecker", ["the-hood/marvel-rivals", "hulk/old-man-logan"]],
  ["selene", ["hawkeye/old-man-hawkeye", "thor/ultimate"]],
  ["chase-stein", ["absorbing-man/mcu"]],
  ["pixie", ["mordo/comics"]],
  ["monet-st-croix", ["hulk/ultimate", "captain-marvel/warbird"]],
  ["web-slinger", ["kang/rama-tut"]],
  ["alex-wilder", ["sunspot/the-new-mutants"]],
  ["jack-o-lantern", ["magneto/ultimate-magneto"]],
  ["marrow", ["wasp/nadia"]],
  ["rintrah", ["emma-frost/phoenix-five"]],
  [
    "jennifer-kale",
    [
      "black-panther/ultimate", "thor/thunderstrike", "nebula/nova-corps",
    ],
  ],
  ["moonstone", ["dylan-brock/venom"]],
  ["deathbird", ["skaar/son-of-sakaar"]],
  ["graviton", ["makkari/reborn", "storm/horseman-of-apocalypse"]],
  ["captain-universe", ["loki/king-loki", "gambit/death"]],
  ["arclight", ["gwen-stacy/gwenom", "hawkeye/ultimate"]],
  [
    "the-beyonders",
    [
      "white-fox/marvel-rivals", "gladiator/x-men-animated",
    ],
  ],
  ["terrax", ["human-torch/ultimate"]],
  ["wizard", ["ajak/comics", "doctor-doom/ultimate"]],
  ["agamotto", ["carnage/dark-carnage"]],
  [
    "zeitgeist",
    [
      "rachel-summers/phoenix", "quake/comics", "richard-rider/human-rocket",
    ],
  ],
  [
    "cyttorak",
    [
      "hulk/host-of-the-one-below-all", "storm/ultimate", "hank-pym/zombie",
      "harry-osborn/ultimate-universe", "wolverine/enemy-of-the-state",
      "druig/prime-eternal", "starfox/what-if", "jessica-jones/jewel",
    ],
  ],
  ["raza", ["invisible-woman/malice"]],
  [
    "strong-guy",
    [
      "hank-pym/what-if-yellowjacket", "doctor-octopus/ultimate",
      "hawkeye/what-if", "havok/evolution", "war-machine/raava",
      "rogue/brotherhood",
    ],
  ],
  [
    "normie-osborn",
    [
      "kingo/comics", "nebula/infinity-gauntlet", "spider-woman/veranke",
      "mysterio/old-man-logan",
    ],
  ],
  ["phage", ["thanos/heart-of-the-universe", "quicksilver/ultimate"]],
  ["big-wheel", ["ant-man/eric-ogrady"]],
  [
    "xorn",
    [
      "thor/ragnarok", "mary-jane-watson/jackpot",
      "captain-carter/captain-america",
    ],
  ],
  [
    "glory-grant",
    [
      "amadeus-cho/iron-spider", "doctor-octopus/superior-octopus",
      "sprite/comics", "hyperion/supreme-power",
    ],
  ],
  [
    "vermin",
    [
      "captain-carter/infinity", "ultron/sigma", "skaar/agents-of-smash",
      "beast/dark-beast",
    ],
  ],
  ["gabe-reyes", ["hyperion/mark-milton"]],
  [
    "proteus",
    [
      "hulk/infinity-hulk", "magik/phoenix-five", "kitty-pryde/captain-kate",
      "shang-chi/avenger",
    ],
  ],
  [
    "glob-herman",
    [
      "phastos/comics", "punisher/franken-castle", "green-goblin/noir",
      "thor/zombie", "kaine/clone-saga",
    ],
  ],
  ["agony", ["colossus/juggernaut"]],
  ["demogoblin", ["she-hulk/grey"]],
  [
    "lauren-strucker",
    [
      "kang/scarlet-centurion", "ghost-rider/king-of-hell", "ajak/celestia",
      "starfox/zombie", "black-panther/zombie",
    ],
  ],
  ["vanisher", ["ultron/next-avengers"]],
  [
    "black-swan",
    [
      "sunspot/days-of-future-past", "storm/age-of-apocalypse",
    ],
  ],
  ["prodigy", ["man-thing/film-2005"]],
  ["lady-bullseye", ["doctor-octopus/lady-octopus"]],
  [
    "blastaar",
    [
      "black-widow/what-if", "jubilee/vampire", "deadpool/back-in-black",
      "storm/goddess-of-thunder",
    ],
  ],
  ["scarecrow", ["amadeus-cho/brawn", "kingpin/ultimate"]],
  ["sage", ["mary-jane-watson/venom", "morph/exiles"]],
  ["supergiant", ["iron-man/godkiller", "iron-man/thorbuster", "psylocke/captain-britain"]],
  ["barney-barton", ["janet-van-dyne/ultimate"]],
  [
    "the-stranger",
    [
      "green-goblin/goblin-king", "franklin-richards/adult",
    ],
  ],
  ["the-rose", ["black-widow/ultimate"]],
  [
    "harold-meachum",
    [
      "black-panther/ultimate-universe", "silver-surfer/annihilation",
    ],
  ],
  [
    "spencer-smythe",
    [
      "nightcrawler/age-of-apocalypse", "hank-pym/ultimate",
      "namor/phoenix-five", "hela/queen-in-black",
    ],
  ],
  [
    "fabian-cortez",
    [
      "deadpool/king-deadpool", "madelyne-pryor/red-queen",
      "legion/evolution",
    ],
  ],
  [
    "mentor",
    [
      "storm/ultimate-universe", "super-skrull/earths-mightiest-heroes",
      "hyperion/king-hyperion",
    ],
  ],
  ["paladin", ["invisible-woman/ultimate", "hawkeye/goliath"]],
  ["shiklah", ["werewolf-by-night/ultimate-spider-man"]],
  ["lyra", ["green-goblin/gold-goblin"]],
  [
    "white-rabbit",
    [
      "punisher/fist-of-the-beast", "janet-van-dyne/zombie",
      "the-thing/ultimate",
    ],
  ],
  [
    "mad-jim-jaspers",
    [
      "the-leader/immortal-hulk", "deadpool/zenpool", "phyla-vell/quasar",
    ],
  ],
  ["synch", ["elsa-bloodstone/nextwave"]],
  [
    "scalphunter",
    [
      "spider-man/the-other", "gwen-stacy/carnage", "groot/planet-x",
      "star-lord/celestial",
    ],
  ],
  [
    "the-in-betweener",
    [
      "galactus/gah-lak-tus", "loki/ultimate", "vulcan/emperor",
    ],
  ],
  ["anole", ["ultron/ultron-pym"]],
  ["spider-man-2211", ["black-panther/king-of-the-dead"]],
  [
    "living-monolith",
    [
      "thor/war-thor", "mary-jane-watson/spinneret",
      "captain-america/skrull", "psylocke/lady-mandarin",
    ],
  ],
  ["starbrand", ["morph/age-of-apocalypse"]],
  [
    "meggan",
    [
      "mantis/celestial-madonna", "echo/phoenix",
      "sabretooth/age-of-apocalypse", "doctor-octopus/ultimate-universe",
    ],
  ],
  ["scorn", ["beetle/janice-lincoln"]],
  [
    "goldballs",
    [
      "bishop/age-of-apocalypse", "loki/sorcerer-supreme",
      "sunspot/evolution",
    ],
  ],
  [
    "frenzy",
    [
      "galactus/lifebringer", "harry-osborn/hobgoblin", "drax/annihilation",
      "hank-pym/skrull",
    ],
  ],
  ["yokai", ["moon-knight/age-of-khonshu"]],
  ["mayhem", ["ultron/mighty-avengers", "miles-morales/vampire"]],
  [
    "thunderball",
    [
      "storm/regent-of-arakko", "phyla-vell/captain-marvel",
    ],
  ],
  ["grizzly", ["colossus/phoenix-five"]],
  [
    "krugarr",
    [
      "mary-jane-watson/iron-spider", "hyperion/squadron-sinister",
    ],
  ],
  ["phil-urich", ["nick-fury/unseen"]],
  [
    "elixir",
    [
      "thor/herald-of-thunder", "blue-marvel/mighty-avengers",
      "black-knight/nathan-garrett",
    ],
  ],
  ["maggott", ["red-skull/red-onslaught"]],
  [
    "doctor-druid",
    [
      "captain-carter/strike", "wolverine/old-man-phoenix",
    ],
  ],
  ["shark-girl", ["vision/young-avengers"]],
  ["web-weaver", ["electro/francine-frye"]],
  [
    "will-o-the-wisp",
    [
      "black-widow/claire-voyant", "sunfire/age-of-apocalypse",
      "gwen-stacy/wolverine",
    ],
  ],
  [
    "mason-eckhart",
    [
      "scarlet-witch/red-queen", "harry-osborn/american-son",
      "nick-fury/1602", "monica-rambeau/nextwave",
    ],
  ],
  ["u-foes", ["angel/dark-angel"]],
  ["margali-szardos", ["rachel-summers/hound"]],
  ["mondo", ["cosmic-cube/kobik"]],
  ["genesis", ["mary-jane-watson/spider-woman"]],
  ["eye-boy", ["daredevil/god-without-fear", "phyla-vell/martyr"]],
  ["great-web", ["thor/destroyer", "lizard/earth-65"]],
  [
    "black-tarantula",
    [
      "starfox/knave-of-hearts", "gamora/infinity", "storm/bloodstorm",
    ],
  ],
  ["adam-x", ["falcon/ultimate", "blade/blade-knight", "echo/ronin", "iron-fist/daredevil"]],
  ["stacy-x", ["wiccan/demiurge"]],
  ["talisman", ["storm/hadari-yao"]],
  [
    "azari",
    [
      "kaine/the-other", "clea/disciple", "bishop/hope-hunter",
      "dylan-brock/codex", "angela/queen-of-hel",
    ],
  ],
  ["gateway", ["drax/infinity-watch"]],
  [
    "massacre",
    [
      "spider-man/old-man-spider", "prowler/iron-spider",
      "black-bolt/skrull", "miles-morales/ultimatum",
      "the-hood/infinity-gems",
    ],
  ],
  ["floor", ["hank-pym/wasp"]],
  ["unus", ["black-knight/sir-percy", "wonder-man/masters-of-evil", "blade/ronin", "red-guardian/ronin"]],
  [
    "shaper-of-worlds",
    [
      "super-skrull/annihilation", "quentin-quire/phoenix",
      "quicksilver/son-of-m",
    ],
  ],
  ["box", ["betty-ross/red-harpy", "juggernaut/kuurth"]],
  [
    "kangaroo",
    [
      "gorr/necroverse", "gwen-stacy/green-goblin",
      "green-goblin/spider-goblin",
    ],
  ],
  [
    "bloodline",
    [
      "vision/ultimate", "gwen-stacy/mysterio", "black-widow/worthy",
    ],
  ],
  ["many-angled-ones", ["black-panther/infinity-gauntlet"]],
  ["wraith", ["gwen-stacy/captain-america"]],
  ["crime-master", ["jubilee/age-of-apocalypse"]],
  [
    "valeria-von-doom",
    [
      "hela/merciful-hela", "mister-sinister/moira-engine",
    ],
  ],
  ["oya", ["quasar/avril-kincaid"]],
  [
    "stunner",
    [
      "iron-man/iron-god", "howard-the-duck/zombie", "starbrand/ken-connell",
    ],
  ],
  ["random", ["harry-osborn/earth-65"]],
  ["triage", ["elektra/skrull", "angela/queen-of-heven"]],
  ["exitar", ["green-goblin/spider-man", "angela/witch-hunter"]],
  ["griever", ["mary-jane-watson/carnage"]],
  [
    "the-gardener",
    [
      "the-hood/dormammu", "polaris/pestilence", "mister-sinister/celestial",
    ],
  ],
  [
    "the-runner",
    [
      "iceman/age-of-apocalypse", "the-thing/angrir", "talos/party-thor",
      "iron-man/iron-maniac",
    ],
  ],
  ["the-progenitor", ["cable/messiah"]],
  ["raze", ["werewolf-by-night/jake-gomez", "legion/god-mutant"]],
  [
    "black-talon",
    [
      "wasp/red-queen", "miles-morales/captain-universe",
      "janet-van-dyne/ultimate-universe",
    ],
  ],
  ["wind-dancer", ["molecule-man/first-villain"]],
  ["void-knight", ["franklin-richards/psi-lord"]],
  [
    "zom",
    [
      "nate-grey/age-of-x-man", "mystique/age-of-apocalypse",
      "modok/superior", "havok/ultimate",
      "hyperion/squadron-supreme-of-america",
    ],
  ],
  ["wallflower", ["blue-marvel/1962"]],
  [
    "whiz-kid",
    [
      "rogue/one-woman-army", "ultron/ultron-phalanx",
      "richard-rider/zombie",
    ],
  ],
  [
    "zora",
    [
      "odin/destroyer", "gambit/new-sun", "enchantress/ultimate",
      "loki/worthy", "harry-osborn/patrioteer", "the-beyonder/inhuman",
    ],
  ],
  [
    "cipher",
    [
      "modok/brodok", "hercules/chaos-war", "gwen-stacy/nightbird",
    ],
  ],
  [
    "tarot",
    [
      "thor/thor-2099", "gwen-stacy/thorgwen", "green-goblin/spider-norman",
      "quasar/marvel-man",
    ],
  ],
  [
    "matthew-malloy",
    [
      "sunspot/reignfire", "havok/age-of-apocalypse",
      "human-torch/light-brigade", "silver-surfer/fallen-one",
    ],
  ],
  [
    "the-demiurge",
    [
      "black-knight/proctor", "cloak/ultimate", "blade/varnae",
    ],
  ],
  ["william-lopez", ["shang-chi/phoenix", "devil-dinosaur/phoenix"]],
  ["sunder", ["super-skrull/illuminati-powers", "gladiator/majestor"]],
  [
    "sui-san",
    [
      "starbrand/brandy-selby", "skaar/dark-avengers", "iceman/unleashed",
    ],
  ],
  ["velocidad", ["spider-man-2099/timestorm", "blob/age-of-apocalypse"]],
  [
    "tenebrous",
    [
      "ant-man/ultimate", "mister-fantastic/beyonder-powered",
    ],
  ],
  [
    "mistress-love",
    [
      "howard-the-duck/iron-duck", "hawkeye/charli-ramsey",
      "she-hulk/winter-hulk", "starbrand/prehistoric", "jubilee/wondra",
      "black-widow/venom", "cloak/lightforce", "black-bolt/prisoner",
    ],
  ],
  ["the-possessor", ["legion/force-warrior"]],
  [
    "transonic",
    [
      "rogue/wonder-man-powers", "talos/untamed",
      "black-panther/star-panther", "the-hood/ghost-rider",
      "the-beyonder/child-unit",
    ],
  ],
  ["scathan", ["kitty-pryde/black-vortex"]],
  [
    "undying-ones",
    [
      "dagger/ultimate", "quasar/quantum-energy", "galacta/gail-arakawa",
    ],
  ],
  ["the-fulcrum", ["storm/eternal"]],
  [
    "hindsight",
    [
      "spider-man-2099/poison", "daredevil/hand-of-god",
      "black-widow/space-stone",
    ],
  ],
  ["u", ["loki/earth-x"]],
  ["the-obliterator", ["dagger/darkforce"]],
  ["gabriel-ashlocke", ["speed/quicksilver", "absorbing-man/greithoth"]],
  ["kosmos", ["sam-alexander/nova-prime"]],
  ["queen-of-nevers", ["sunspot/ultimate"]],
  ["solus", ["beta-ray-bill/twilight"]],
  ["praeter", ["gladiator/zombie", "the-beyonder/grown"]],
  [
    "the-trader",
    [
      "super-skrull/ultimate", "howard-the-duck/mouse",
      "sam-alexander/kid-spectrum",
    ],
  ],
  [
    "godhead",
    [
      "quasar/avatar-of-infinity", "sunspot/age-of-apocalypse",
      "black-knight/ultimate", "gladiator/old-man-quill",
    ],
  ],
  ["the-avatar", ["black-knight/jacks-chopra", "sentry/void-victorious"]],
  [
    "ziggy-karst",
    [
      "green-goblin/super-adaptoid", "iron-fist/ghost-fist",
      "gladiator/brood", "galacta/galactako",
    ],
  ],
  ["the-caregiver", ["dracula/mutant-x"]],
  ["ziran", ["multiple-man/emperor-prime"]],
  ["powers-that-be", ["skaar/green-spring"]],
  ["haazareth-three", ["legion/sentinel-one"]],
  ["natural-order", ["talos/abundant-glove"]],
  /* The PlayStation games of 2018 to 2023, and the Tinkerers. */
  ["jefferson-davis", ["prowler/marvels-spider-man", "tinkerer/marvels-spider-man", "rhino/marvels-spider-man"]],
  ["rio-morales", ["j-jonah-jameson/marvels-spider-man", "rio-morales/marvels-spider-man", "jefferson-davis/marvels-spider-man"]],
  ["ganke-lee", ["tinkerer/homecoming", "ganke-lee/spider-verse", "ganke-lee/marvels-spider-man"]],
  ["tinkerer", ["tinkerer/spectacular-spider-man", "tinkerer/ultimate-alliance-2", "tinkerer/marvels-spider-man-2017"]],
  ["simon-krieger", ["danika-hart/marvels-spider-man", "tinkerer/ultimate"]],
  ["danika-hart", ["ganke-lee/tinkerer", "simon-krieger/comics"]],
  /* Fusions, and the strongest a few of them ever were. */
  ["lyra", ["spider-man/arachknight", "spider-man/spider-hulk", "venom/t-rex", "captain-america/soldier-supreme"]],
  ["weapon-h", ["iron-man/iron-hammer", "doctor-doom/living-planet", "magneto/phoenix", "galactus/butcher-of-worlds"]],
  ["simon-krieger", ["ultron/all-father", "thanos/astral-regulator", "spider-man/arachnix", "galactus/abyssus", "kang/time-eater"]],
  /* People made for the games, and the forms only a game has shown. */
  ["doctor-voodoo", ["spider-man/anti-venom"]],
  ["guillotine", ["doctor-strange/symbiote-supreme", "captain-america/civil-warrior"]],
  ["spider-weaver", ["hobgoblin/2099", "doctor-octopus/2099"]],
  ["phyla-vell", ["phyla-vell/mcu"]],
];
