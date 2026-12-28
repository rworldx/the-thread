/**
 * THE MOST KNOWN ORDER, best known first.
 *
 * lib/characters.ts used to name 67 people and leave the rest to appearance
 * count, then the alphabet. Appearance count is a fact about this corpus: it
 * put Speed 103rd and Carnage 207th, and with nothing on screen Jeff the Land
 * Shark came 542nd, after Jamie Braddock, because J follows J.
 *
 * NAMED FROM MEMORY is the measure here. JetPunk's "500 Most Published Marvel
 * Characters" records what share of some 16,600 people could type each one:
 * Quicksilver 71%, Galactus 58%, Carnage 54%, Kitty Pryde 42%, Cannonball 23%.
 *   https://www.jetpunk.com/user-quizzes/1338797/500-most-published-marvel-characters/stats
 * It has three faults, corrected by hand. A typed name can fill several
 * answers at once ("M" scores 94%). It asks only about people with hundreds of
 * comics, so film-made names (Killmonger, Agatha, Knull) are missing or low.
 * And it says nothing of anyone newer. Those are placed beside the quiz names
 * they are about as known as.
 *
 * Anyone not listed follows, by appearances, then name.
 */
export const FAME_ORDER: string[] = [
  /* Top of every source, in the order they agree on. */
  "spider-man", "iron-man", "captain-america", "thor", "hulk", "wolverine",
  "deadpool", "black-panther", "doctor-strange", "loki", "black-widow",
  "thanos", "venom", "scarlet-witch",
  /* Carry a film or a famous comic of their own. */
  "groot", "star-lord", "hawkeye", "winter-soldier", "miles-morales",
  "captain-marvel", "magneto", "professor-x", "doctor-doom", "green-goblin",
  "daredevil", "nick-fury", "punisher", "ant-man", "rocket", "gamora",
  "vision", "falcon", "war-machine",
  /* The X-Men and Fantastic Four benches, and the villains everybody names. */
  "jean-grey", "cyclops", "storm", "mystique", "ultron", "silver-surfer",
  "mister-fantastic", "human-torch", "the-thing", "invisible-woman",
  "quicksilver", "wasp", "doctor-octopus", "she-hulk", "ghost-rider", "rogue",
  "nightcrawler", "beast", "gambit", "galactus", "carnage", "gwen-stacy",
  "mary-jane-watson", "kingpin", "nebula", "drax", "sentry", "blade",
  "moon-knight", "red-skull",
  /* Household names to anyone who has seen a few. */
  "colossus", "sandman", "electro", "iceman", "mysterio", "lizard", "vulture",
  "rhino", "stan-lee", "pepper-potts", "aunt-may", "odin", "hela",
  "killmonger", "shang-chi", "namor", "adam-warlock", "luke-cage",
  "jessica-jones", "iron-fist", "elektra", "thaddeus-ross", "kang",
  "ms-marvel", "yelena-belova", "shuri", "agatha-harkness", "wong", "hank-pym",
  "mantis", "jane-foster", "angel", "kitty-pryde", "emma-frost",
  /* Known, a step below. */
  "j-jonah-jameson", "harry-osborn", "sabretooth", "juggernaut", "apocalypse",
  "knull", "black-cat", "kraven", "cable", "jubilee", "ben-parker", "psylocke",
  "spider-man-tom", "spider-man-tobey", "spider-man-andrew", "x-23",
  "abomination", "morbius", "scorpion", "modok", "heimdall", "valkyrie",
  "spider-woman", "howard-the-duck", "phil-coulson", "peggy-carter",
  "maria-hill", "sharon-carter", "howard-stark", "flash-thompson", "happy-hogan", "jarvis",
  "bullseye", "mister-sinister", "hobgoblin", "kate-bishop", "the-mandarin",
  "zemo", "magik", "spider-man-2099", "lyla", "spider-ham", "spider-punk",
  "squirrel-girl", "black-bolt", "richard-rider", "hercules", "ronan",
  "dormammu", "the-watcher", "taskmaster", "gorr", "korg", "yondu", "okoye",
  "mbaku", "ulysses-klaue",
  /* Fans of one corner know them on sight. */
  "beta-ray-bill", "the-collector", "grandmaster", "mephisto", "dracula", "shiklah", "bloodline", "bob-agent-of-hydra", "sif", "volstagg", "fandral", "hogun",
  "betty-ross", "the-leader", "jim-hammond", "the-ancient-one", "ego", "red-guardian",
  "john-walker", "captain-carter", "captain-america-sam-wilson", "sylvie",
  "mobius", "ravonna-renslayer", "hunter-b-15", "cassandra-nova", "pyro", "toad", "blob", "bishop", "havok",
  "polaris", "domino", "banshee", "monica-rambeau", "ironheart",
  "america-chavez", "cassie-lang", "janet-van-dyne", "kilgrave", "jigsaw", "negasonic", "vanessa-carlysle",
  "madame-web", "shocker", "the-spot", "the-hood", "jeff-the-land-shark", "luna-snow", "man-thing", "robbie-reyes", "danny-ketch", "angela",
  "werewolf-by-night", "the-living-tribunal", "eternity", "death", "phoenix",
  "the-one-above-all", "the-beyonder", "arishem", "sersi", "ikaris", "surtur",
  "ned-leeds", "falcon-joaquin-torres", "michelle-jones", "darcy-lewis", "jimmy-woo",
  "erik-selvig", "luis", "tombstone", "prowler", "peni-parker", "silk",
  "ben-reilly", "galacta", "gwenpool", "lady-deadpool", "friday", "baymax", "hiro-hamada",
  "cosmo", "crossbones", "justin-hammer", "malekith", "skurge", "mordo", "enchantress", "karnilla",
  "ghost",
  /* Read or watched a fair amount. */
  "sam-alexander", "wonder-man", "mockingbird", "medusa", "crystal", "lockjaw", "cloak",
  "dagger", "wiccan", "hulkling", "speed", "franklin-richards", "valeria-richards", "legion",
  "lady-deathstrike", "daken", "sunspot", "northstar", "dazzler", "captain-britain", "forge", "omega-red", "mojo",
  "black-knight", "super-skrull", "a-bomb", "skaar", "amadeus-cho",
  "absorbing-man", "graviton", "echo", "stick", "frigga", "zeus", "ares", "nakia", "xialing", "ramonda",
  "everett-ross", "robbie-robertson", "alicia-masters", "herbie", "betty-brant", "karen-page", "foggy-nelson", "claire-temple", "misty-knight", "colleen-wing", "trish-walker", "ben-urich", "hydro-man", "mister-negative", "typhoid-mary",
  "molecule-man", "annihilus", "nightmare", "high-evolutionary", "ajax", "blind-al", "dopinder",
  "william-stryker", "yukio", "firestar", "cannonball", "wolfsbane",
  "multiple-man", "blink", "warpath", "sebastian-shaw", "onslaught", "stryfe",
  "rachel-summers", "hope-summers", "nate-grey", "morlun", "kaine", "toxin",
  "riot", "scream", "khonshu", "ebony-maw", "proxima-midnight",
  "cull-obsidian", "corvus-glaive", "thena", "makkari", "starfox", "phastos",
  "kingo", "ajak", "druig", "gilgamesh", "tiamut", "talos", "silver-sable",
  "chameleon", "hammerhead", "moon-girl", "devil-dinosaur", "trevor-slattery",
  "ayesha", "miek", "kraglin", "valentina", "mrs-chen", "george-stacy",
  "richard-parker", "obadiah-stane", "aldrich-killian", "ivan-vanko",
  "yellowjacket", "quake", "nico-minoru", "mole-man", "sasquatch", "sunfire",
  "shadow-king", "clea", "doctor-voodoo", "quasar", "hyperion", "blue-marvel",
  "shalla-bal", "frankie-raye", "spider-boy", "mayday-parker",
  "julia-carpenter", "anya-corazon", "pavitr-prabhakar", "spider-byte",
  /* Series regulars and deeper comics. */
  "alistair-smythe", "jackal", "beetle", "boomerang", "silvermane",
  "the-destroyer", "supreme-intelligence", "arnim-zola", "viper",
  "bolivar-trask", "sentinels", "doombots", "master-mold", "callisto", "thunderbird",
  "longshot", "morph", "madelyne-pryor", "quentin-quire", "exodus", "azazel",
  "proteus", "warlock-technarch", "lockheed", "pixie", "armor",
  "stepford-cuckoos", "cypher", "karma", "mirage", "magma", "boom-boom",
  "chamber", "husk", "siryn", "rictor", "shatterstar", "fantomex", "maverick",
  "bastion", "caliban", "feral", "marrow", "sauron", "mastermind", "mimic",
  "darwin", "kwannon", "elsa-bloodstone", "white-fox", "daimon-helstrom", "blackheart",
  "deacon-frost", "dylan-brock", "lasher", "phage", "agony", "mania", "hybrid",
  "sleeper", "scorn", "wendigo", "namora", "namorita", "attuma", "karnak",
  "gorgon", "maximus", "triton", "moondragon", "phyla-vell", "gladiator", "lilandra",
  "firelord", "terrax", "korvac", "ka-zar", "zabu", "songbird",
  "titania", "mar-vell", "nimrod", "moira-mactaggert", "baron-strucker", "fin-fang-foom",
  "deathlok", "batroc", "corsair", "destiny", "avalanche", "spiral",
  "strong-guy", "dum-dum-dugan", "korath",
  "silver-samurai", "tchaka", "davos", "nobu", "hit-monkey", "lady-bullseye", "muse", "madame-masque", "modam", "jasper-sitwell",
  "genis-vell", "blastaar", "the-serpent", "ymir", "zarathos", "tyrant",
  "black-swan", "super-adaptoid", "morgan-le-fay", "psycho-man", "ulik", "living-laser",
  "moonstone", "wrecker", "thunderball", "titanium-man", "tigra", "deathbird",
  "man-wolf", "grim-reaper", "speedball", "whirlwind", "wizard", "puppet-master",
  "nighthawk", "swordsman", "arcade", "count-nefaria",
  "the-owl", "mister-hyde", "speed-demon", "fred-big-hero-6", "honey-lemon",
  "gogo-tomago", "wasabi", "tadashi-hamada", "edith", "karen", "miss-minutes",
  "ouroboros", "christine-palmer", "sharon-davis", "ana-helstrom", "kaecilius",
  "lilia-calderu", "jennifer-kale", "alice-wu-gulliver", "rintrah",
  "egghead", "love", "torunn", "lylla", "teefs", "floor", "morgan-stark",
  "harley-keener", "martinex", "stakar-ogord", "eitri", "eson", "yon-rogg",
  "dar-benn", "captain-marvel-maria", "alioth", "chthon", "shuma-gorath",
  "cyttorak", "cosmic-cube", "the-watchers", "the-beyonders",
  "the-one-below-all", "infinity", "oblivion", "the-stranger", "agamotto",
  "the-vishanti", "umar", "mangog", "throg", "starbrand", "captain-universe",
  "the-champion",
  /* The cast around them, and names from the long runs of the comics. */
  "vanessa-fisk", "melina", "jefferson-davis", "jack-murdock", "laura-barton",
  "laufey", "balder", "shriek", "liz-allan", "meredith-quill",
  "rio-morales", "maria-stark",
  "alex-wilder", "chase-stein", "molly-hernandez", "karolina-dean",
  "gert-yorkes", "aneka", "ayo", "wkabi", "njobu", "zuri", "alexander-pierce",
  "bedlam", "peter-wisdom", "dum-e", "u", "randy-robertson", "glory-grant",
  "veronica", "brian-banner", "wolfe",
  "fat-cobra", "felix-blake", "shalimar-fox", "brennan-mulwray",
  "emma-delauro", "jesse-kilmartin", "adam-kane", "mason-eckhart",
  "lexa-pierce", "gabriel-ashlocke", "bryce", "akiko-yokohama",
  "haruka", "claire-wise", "bennie-pollack", "raza", "kevin", "angel-dust",
  "andy-strucker", "lauren-strucker", "rhomann-dey", "web-slinger",
  "ezekiel-sims", "mattie-franklin", "jocasta", "monet-st-croix", "synch",
  "sarah-wilson", "muneeba-khan", "yusuf-khan", "bor", "franklin-storm",
  "magda", "maria-castle", "black-tom", "eleanor-bishop", "gabe-reyes",
  "william-lopez", "heinrich-zemo", "mary-parker", "azari", "normie-osborn",
  "sin", "mentor", "sui-san", "mikhail-rasputin", "honey-badger",
  "magni", "genesis", "lyra", "danielle-cage", "lilith-drake",
  "j-son", "barney-barton", "natalya-maximoff", "kristoff-vernard", "teresa-parker",
  "phobos", "meggan", "ana-kravinoff", "sarah-rogers", "ellie-camacho",
  "valeria-von-doom", "haazareth-three", "boris",
  "arclight", "selene", "belasco", "margali-szardos", "talisman", "lilith",
  "doctor-druid", "satannish", "cynthia-von-doom", "hamir", "topaz", "black-talon", "molten-man", "eli-bradley", "white-tiger", "stardust",
  "swarm", "tarantula", "jack-o-lantern", "yuri-watanabe", "spider-uk",
  "vulcan", "xorn", "krakoa", "jamie-braddock", "omega-sentinel", "sage",
  "aurora", "dust", "hellion", "elixir", "prodigy", "surge", "rockslide",
  "skin", "glob-herman", "unus", "vanisher", "scalphunter", "air-walker",
  "morg", "chaos-king", "set", "kronos", "gaea", "hepzibah", "pip-the-troll",
  "thane", "supergiant", "living-monolith", "first-firmament", "master-order",
  "lord-chaos", "the-in-betweener",
];
