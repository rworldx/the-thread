import type {
  MagicSchool,
  MutantClass,
  SymbioteClass,
} from "@/content/character-schema";

/**
 * WHAT EACH VERSION IS ALSO CALLED, for the "Also known as" row.
 *
 * `person` is what every form of this character answers to: the real name,
 * then the usual hero name. A name already in a version's title is not
 * repeated, so Legion (Dan Stevens) reads "David Haller" and World Breaker
 * Hulk reads "Bruce Banner".
 *
 * NOT the base's own aliases. Those are the film's too ("Vers", "Natalie
 * Rushman") or belong to one form only ("Red Goblin").
 *
 * `only` replaces that list: for a version who is somebody else (Dogpool is
 * not Wade), or who never carried the usual name (this Steve Rogers never
 * became Captain America). An empty list means there is no other name to give.
 * `also` adds to it, first.
 */
export const VERSION_NAMES: Record<
  string,
  {
    person: string[];
    also?: Record<string, string[]>;
    only?: Record<string, string[]>;
  }
> = {
  "isaiah-bradley": { person: ["Isaiah Bradley"] },
  starfox: { person: ["Eros", "Starfox"] },
  ikaris: { person: ["Ikaris"], also: { comics: ["Ike Harris"] } },
  sersi: { person: ["Sersi"], also: { comics: ["Circe", "Sylvia Sersi"] } },
  thena: { person: ["Thena"], also: { comics: ["Doctor Thena Eliot"] } },
  gilgamesh: {
    person: ["Gilgamesh"],
    also: { comics: ["The Forgotten One", "Hero"] },
  },
  makkari: {
    person: ["Makkari"],
    also: { comics: ["Mercury", "Hurricane", "Mark Curry"] },
  },
  ajak: { person: ["Ajak"], also: { comics: ["Tecumotzin"] } },
  druig: { person: ["Druig"], also: { "prime-eternal": ["Ivan Druig"] } },
  phastos: {
    person: ["Phastos"],
    also: { comics: ["Hephaestus", "Phillip Stoss"] },
  },
  kingo: { person: ["Kingo"] },
  sprite: { person: ["Sprite"], also: { comics: ["Puck", "Colin"] } },
  "rachel-summers": { person: ["Rachel Summers", "Rachel Grey"] },
  "molecule-man": { person: ["Owen Reece"] },
  "cosmic-cube": { person: [], also: { tesseract: ["Cosmic Cube"] } },
  "phil-coulson": { person: [] },
  "wonder-man": { person: ["Simon Williams"] },
  "the-beyonder": {
    person: ["The Beyonder"],
    also: { "child-unit": ["Child Unit", "The Broken One"] },
    only: { grown: ["The Broken One"] },
  },
  "amadeus-cho": { person: ["Amadeus Cho"] },
  "luke-cage": { person: ["Carl Lucas", "Luke Cage"] },
  "jessica-jones": { person: ["Jessica Jones"] },
  "ms-marvel": { person: ["Kamala Khan"] },
  mystique: { person: ["Raven Darkhölme"] },
  bishop: { person: ["Lucas Bishop"] },
  bullseye: { person: ["Lester", "Bullseye"], only: { daredevil: ["Bullseye", "Dex"] } },
  clea: { person: [] },
  vulcan: { person: ["Gabriel Summers"] },
  "absorbing-man": { person: ["Carl Creel", "Absorbing Man"] },
  abomination: { person: ["Emil Blonsky", "Abomination"] },
  "quentin-quire": { person: ["Kid Omega"] },
  sunfire: { person: ["Shiro Yoshida"] },
  blob: { person: ["Fred Dukes"] },
  morph: { person: ["Kevin Sydney"] },
  "madelyne-pryor": { person: ["Madelyne Pryor"] },
  "multiple-man": { person: ["Jamie Madrox"] },
  kaine: { person: ["Kaine Parker"] },
  "dylan-brock": { person: ["Dylan Brock"] },
  "j-jonah-jameson": { person: [] },
  "black-knight": {
    person: ["Dane Whitman", "Black Knight"],
    only: {
      "sir-percy": ["Percival of Scandia", "Black Knight"],
      "jacks-chopra": ["Jackie Chopra"],
      "nathan-garrett": [],
      eternals: [],
    },
  },
  sunspot: { person: ["Roberto da Costa", "Sunspot"], only: { reignfire: [] } },
  "spider-man-2099": { person: ["Miguel O'Hara", "Spider-Man 2099"] },
  "x-23": { person: ["Laura Kinney", "X-23"] },
  "the-mandarin": { person: [] },
  "taskmaster": { person: ["Taskmaster"] },
  "ulysses-klaue": { person: ["Ulysses Klaw"] },
  "mordo": { person: ["Karl Mordo", "Baron Mordo"] },
  "valkyrie": { person: ["Valkyrie"] },
  "nate-grey": { person: ["X-Man"] },
  /* Billed by whose child she is, never by name. */
  love: { person: ["Gorr's Daughter"] },
  havok: { person: ["Alex Summers", "Havok"], only: { evolution: ["Alex Masters"] } },
  "man-thing": { person: ["Ted Sallis", "Man-Thing"] },
  "werewolf-by-night": {
    person: ["Jack Russell", "Werewolf by Night"],
    also: { comics: ["Jacob Russoff"] },
    only: { "jake-gomez": [] },
  },
  "sam-alexander": { person: ["Sam Alexander", "Nova"] },
  speed: { person: ["Tommy Shepherd", "Speed"], only: { wandavision: ["Speed"] } },
  modok: {
    person: ["George Tarleton", "MODOK"],
    /* Someone else wears the name in Quantumania, and who is the film's to
       tell. The other two are the clone, who never was Tarleton. */
    only: { quantumania: [], superior: ["BRODOK"], brodok: ["MODOK Superior"] },
  },
  "the-leader": { person: ["Samuel Sterns"] },
  quake: { person: ["Daisy Johnson"] },
  enchantress: { person: ["Amora"] },
  "lady-deathstrike": { person: ["Yuriko Oyama"] },
  "betty-ross": { person: ["Betty Ross"] },
  angela: { person: ["Aldrif Odinsdottir"], only: { "witch-hunter": [] } },
  dracula: { person: ["Vlad Dracula"], only: { "blade-trinity": ["Dagon"] } },
  "the-hood": { person: ["Parker Robbins"] },
  "luna-snow": { person: ["Seol Hee"] },
  "white-fox": { person: ["Ami Han"] },
  rocket: { person: ["Rocket Raccoon"] },
  mantis: { person: ["Mantis Brandt"] },
  jubilee: { person: ["Jubilation Lee", "Jubilee"] },
  cloak: { person: ["Tyrone Johnson"] },
  dagger: { person: ["Tandy Bowen"] },
  "elsa-bloodstone": { person: [] },
  "jeff-the-land-shark": { person: ["Jeff the Land Shark"] },
  "peni-parker": { person: [] },
  "devil-dinosaur": { person: ["Devil Dinosaur"] },
  falcon: { person: ["Sam Wilson", "Falcon"] },
  "black-widow": {
    person: ["Natasha Romanoff", "Natalia Romanova", "Black Widow"],
    only: { "claire-voyant": [] },
  },
  "janet-van-dyne": {
    person: ["Janet van Dyne", "Wasp"],
    also: { ultimate: ["Janet Pym"] },
  },
  wasp: {
    person: ["Hope van Dyne", "Wasp"],
    only: { nadia: ["Nadia van Dyne", "Nadia Pym"], "red-queen": [] },
  },
  "ant-man": {
    person: ["Scott Lang", "Ant-Man"],
    only: { "eric-ogrady": [], ultimate: [] },
  },
  "mary-jane-watson": {
    person: ["Mary Jane Watson", "MJ"],
    also: { "spider-woman": ["Carnage Queen", "Ultimate Spider-Woman"] },
  },
  "harry-osborn": {
    person: ["Harry Osborn"],
    also: { "green-goblin": ["Harold Osborn"], patrioteer: ["Venom", "Anti-Venom"] },
  },
  "gwen-stacy": {
    person: ["Gwen Stacy"],
    also: {
      gwenom: ["Gwen Stacy", "Spider-Gwen"],
      original: ["Gwendolyne Stacy"],
      "emma-stone": ["Gwendolyne Stacy"],
      wolverine: ["Gwenverine"],
    },
  },
  hawkeye: { person: ["Clint Barton", "Hawkeye"], only: { "charli-ramsey": [] } },
  "green-goblin": {
    person: ["Norman Osborn", "Green Goblin"],
    only: { "spider-norman": ["Norman Osborn", "Spider-Man"] },
  },
  "doctor-octopus": {
    person: ["Otto Octavius", "Doctor Octopus"],
    also: { "ultimate-universe": ["Superior Spider-Man"], "superior-octopus": ["Elliot Tolliver"] },
    only: {
      "olivia-octavius": ["Liv Octavius", "Doctor Octopus"],
      "lady-octopus": ["Carolyn Trainer", "Doctor Octopus"],
      "2099": ["Doctor Octopus"],
    },
  },
  electro: { person: ["Max Dillon"], only: { "francine-frye": ["Francine Frye"] } },
  sandman: { person: ["Flint Marko"] },
  lizard: { person: ["Curt Connors"], only: { "earth-65": ["Peter Parker"] } },
  kraven: { person: ["Sergei Kravinoff"] },
  morbius: { person: ["Michael Morbius"] },
  kingpin: { person: ["Wilson Fisk"] },
  mysterio: { person: ["Quentin Beck"] },
  vulture: { person: ["Adrian Toomes"] },
  /* The game keeps who its Tinkerer is for the story, so the page does too. */
  tinkerer: { person: ["Phineas Mason", "Tinkerer"], only: { "marvels-spider-man": [], ultimate: ["Elijah Stern"] } },
  "ganke-lee": { person: ["Ganke Lee"], also: { "marvels-spider-man": ["The Gankster"] } },
  "danika-hart": { person: ["Danika Hart"] },
  "simon-krieger": { person: ["Simon Krieger"] },
  "rio-morales": { person: ["Rio Morales"] },
  "jefferson-davis": { person: ["Jefferson Davis"] },
  scorpion: { person: ["Mac Gargan", "Scorpion"] },
  shocker: { person: ["Herman Schultz"] },
  rhino: { person: ["Aleksei Sytsevich"] },
  "black-cat": { person: ["Felicia Hardy"] },
  hobgoblin: { person: ["Ned Leeds"], only: { "2099": ["Hobgoblin"] } },
  "mister-negative": { person: ["Martin Li"] },
  "the-spot": { person: ["Johnathon Ohnn"] },
  beetle: { person: ["Janice Lincoln"] },
  prowler: {
    person: ["Aaron Davis", "Prowler"],
    only: {
      "earth-42": ["Miles G. Morales", "Prowler"],
      "hobie-brown": ["Hobart Brown", "Prowler"],
    },
  },
  "invisible-woman": { person: ["Sue Storm", "Susan Storm", "Invisible Woman"] },
  "human-torch": { person: ["Johnny Storm"] },
  "the-thing": { person: ["Ben Grimm", "The Thing"] },
  "hank-pym": {
    person: ["Hank Pym", "Ant-Man"],
    also: { ultimate: ["Giant-Man"] },
    only: { skrull: ["Criti Noll", "Yellowjacket"] },
  },
  beast: { person: ["Hank McCoy", "Henry McCoy"] },
  nightcrawler: { person: [], only: { "age-of-apocalypse": ["Kurt Darkhölme"] } },
  angel: { person: ["Warren Worthington III", "Angel"] },
  gambit: { person: ["Remy LeBeau", "Gambit"], also: { "new-sun": ["New Son"] } },
  nebula: { person: [] },
  blade: { person: ["Eric Brooks"], also: { ronin: ["Blade", "Spider Hero"] } },
  "nick-fury": {
    person: ["Nick Fury", "Nicholas J. Fury"],
    only: { "1602": ["Nick Fury"] },
  },
  juggernaut: { person: ["Cain Marko", "Juggernaut"] },
  apocalypse: { person: ["En Sabah Nur"] },
  cable: { person: ["Nathan Summers"] },
  carnage: { person: ["Cletus Kasady"] },
  psylocke: { person: ["Betsy Braddock", "Elizabeth Braddock", "Psylocke"] },
  "kitty-pryde": { person: ["Kitty Pryde", "Shadowcat", "Katherine Pryde"] },
  "jane-foster": { person: ["Mighty Thor"], only: { human: ["Jane Foster"] } },
  hercules: { person: ["Heracles"] },
  sabretooth: { person: ["Victor Creed"] },
  echo: { person: ["Maya Lopez"], also: { ronin: ["Echo"] } },
  "red-guardian": { person: ["Alexei Shostakov", "Red Guardian"] },
  gladiator: { person: ["Kallark"] },
  hyperion: {
    person: [],
    also: {
      "king-hyperion": ["Zhib Ran"],
      "supreme-power": ["Mark Milton"],
      "squadron-supreme-of-america": ["Mark Milton"],
    },
  },
  quasar: { person: ["Wendell Vaughn", "Quasar"], only: { "avril-kincaid": [] } },
  "blue-marvel": { person: ["Adam Brashear"] },
  "captain-marvel-maria": { person: ["Photon"] },
  "monica-rambeau": { person: ["Captain Marvel", "Photon", "Spectrum"] },
  "howard-the-duck": { person: ["Howard the Duck", "Howard T. Duck"] },
  "adam-warlock": { person: ["Adam Warlock", "Him"] },
  "beta-ray-bill": { person: [] },
  "black-bolt": { person: ["Blackagar Boltagon"], only: { skrull: ["Black Bolt"] } },
  "black-panther": {
    person: ["T'Challa", "Black Panther"],
    only: { "killmonger-what-if": ["Erik Killmonger", "N'Jadaka", "Erik Stevens"] },
  },
  "captain-america": {
    person: ["Steve Rogers", "Captain America"],
    only: { "soldier-supreme": ["Stephen Rogers"], "civil-warrior": ["Steve Rogers"], zombie: ["Steve Rogers", "Colonel America"], "hydra-stomper": ["Steve Rogers"], skrull: ["Pitt'o Nili"] },
  },
  "captain-carter": {
    person: ["Peggy Carter", "Captain Carter"],
    only: { "captain-america": ["Peggy Carter", "Margaret Carter"] },
  },
  "captain-marvel": { person: ["Carol Danvers", "Ms. Marvel", "Captain Marvel"] },
  colossus: { person: ["Piotr Rasputin", "Peter Rasputin"] },
  cyclops: { person: ["Scott Summers"] },
  daredevil: { person: ["Matt Murdock", "Daredevil"] },
  deadpool: {
    person: ["Wade Wilson", "Deadpool"],
    only: { dogpool: ["Mary Puppins"], nicepool: ["Wade Wilson"], kidpool: ["Wade Wilson"] },
  },
  "doctor-doom": { person: ["Victor Von Doom", "Doctor Doom"] },
  "doctor-strange": { person: ["Stephen Strange", "Doctor Strange"] },
  drax: { person: ["Arthur Douglas", "Drax the Destroyer"] },
  "emma-frost": { person: ["White Queen"] },
  "flash-thompson": { person: ["Flash Thompson", "Eugene Thompson"] },
  "franklin-richards": { person: ["Franklin Richards"] },
  galacta: {
    person: ["Gali"],
    only: { "gail-arakawa": ["Galacta"], galactako: [] },
  },
  galactus: { person: ["Galan"] },
  gamora: { person: [], also: { infinity: ["Requiem"] } },
  "ghost-rider": { person: ["Johnny Blaze", "Ghost Rider"] },
  gorr: { person: ["Gorr the God Butcher"] },
  groot: { person: [] },
  hela: { person: [] },
  hulk: {
    person: ["Bruce Banner"],
    only: { "bruce-banner": ["Robert Bruce Banner"] },
    also: { "host-of-the-one-below-all": ["Breaker of Worlds"] },
  },
  iceman: { person: ["Bobby Drake"] },
  "iron-fist": { person: ["Danny Rand", "Iron Fist"] },
  "iron-man": { person: ["Tony Stark", "Iron Man"], only: { "iron-hammer": ["Stark Odinson", "Sigurd Stark"] } },
  "jean-grey": { person: ["Jean Grey", "Phoenix"], also: { phoenix: ["Marvel Girl"] } },
  kang: {
    person: ["Nathaniel Richards", "Kang the Conqueror"],
    /* The boy ran from ever being called Kang; Timely is a man of his own. */
    only: { "victor-timely": [], "iron-lad": ["Nathaniel Richards"] },
  },
  legion: { person: ["David Haller"] },
  loki: {
    person: ["Loki Laufeyson", "God of Mischief"],
    only: { "king-loki": ["Loki Laufeyson", "God of Evil"] },
  },
  magik: { person: ["Illyana Rasputina", "Magik"] },
  magneto: { person: ["Erik Lehnsherr"] },
  "miles-morales": { person: ["Miles Morales", "Spider-Man"] },
  "mister-fantastic": { person: ["Reed Richards", "Mister Fantastic"] },
  "mister-sinister": { person: ["Nathaniel Essex"] },
  "moon-knight": {
    person: ["Marc Spector", "Steven Grant", "Jake Lockley", "Moon Knight"],
    /* Three selves, not three names for one: none answers to another's. */
    only: {
      "marc-spector": ["Moon Knight"],
      "steven-grant": ["Mr. Knight"],
      "jake-lockley": ["Moon Knight"],
    },
  },
  "thaddeus-ross": {
    person: ["Thaddeus Ross"],
    also: { human: ["Thunderbolt Ross", "General Ross"] },
  },
  namor: { person: ["Namor McKenzie", "Prince Namor"] },
  odin: { person: ["Odin Borson"] },
  "pepper-potts": { person: ["Pepper Potts", "Virginia Potts"] },
  "phyla-vell": { person: ["Quasar", "Captain Marvel", "Martyr"], only: { mcu: ["Phyla"] } },
  polaris: { person: ["Lorna Dane"] },
  "professor-x": { person: ["Charles Xavier", "Professor X"] },
  punisher: { person: ["Frank Castle", "The Punisher"] },
  quicksilver: { person: ["Pietro Maximoff"] },
  "red-skull": { person: ["Johann Schmidt", "Red Skull"] },
  "richard-rider": { person: ["Richard Rider"] },
  rogue: { person: ["Anna Marie"] },
  "scarlet-witch": { person: ["Wanda Maximoff", "Scarlet Witch"] },
  sentry: { person: ["Robert Reynolds", "Sentry"], also: { "the-void": ["Dark Sentry"], "void-victorious": ["Dark Sentry"] } },
  "shang-chi": { person: ["Master of Kung Fu"] },
  "she-hulk": { person: ["Jennifer Walters"] },
  "silver-surfer": { person: ["Norrin Radd"] },
  skaar: { person: [] },
  "spider-man": { person: ["Peter Parker", "Spider-Man"], only: { arachnix: ["Peter Logan"] } },
  "star-lord": { person: ["Peter Quill"] },
  talos: { person: [], only: { untamed: ["Talos the Tamed"], "abundant-glove": ["Jonathan Richards"] } },
  "spider-woman": { person: [], only: { veranke: ["Spider-Woman", "Jessica Drew"] } },
  elektra: { person: [], only: { skrull: ["Elektra"] } },
  "war-machine": { person: [], only: { raava: ["James Rhodes", "Colonel Rhodes"] } },
  "super-skrull": {
    person: ["Kl'rt"],
    only: {
      giah: ["Super-Skrull"],
      gravik: ["Super-Skrull"],
      ultimate: [],
      "illuminati-powers": [],
    },
  },
  starbrand: { person: [], also: { prehistoric: ["Vnn"] } },
  storm: { person: ["Ororo Munroe", "Storm"] },
  thanos: { person: [] },
  thor: {
    person: ["Thor Odinson"],
    only: {
      ultimate: ["Thorlief Golmen"],
      ragnarok: ["Clor"],
      thunderstrike: ["Thor"],
      "thor-2099": [],
      "war-thor": [],
    },
  },
  ultron: { person: [], also: { "ultron-pym": ["Hank Pym"], sigma: ["Ultron Omega"] } },
  /* The dinosaur is nobody's other name. */
  venom: { person: ["Eddie Brock"], only: { "t-rex": [] } },
  vision: { person: [], also: { "young-avengers": ["Jonas"] } },
  wiccan: { person: ["Billy Maximoff", "Billy Kaplan"] },
  "winter-soldier": { person: ["Bucky Barnes", "James Buchanan Barnes", "Winter Soldier"] },
  wolverine: { person: ["Logan", "James Howlett", "Wolverine"] },
};

/**
 * MUTANT CLASS, where it is not simply the character's own. A version that is
 * still a mutant keeps the class: Marvel almost never ranks an alternate
 * version by itself, so this is the character's rank carried over. These are
 * the ones whose own story breaks the link.
 */
export const VERSION_MUTANT_CLASS: Record<string, MutantClass | null> = {
  /* Forge's gun has taken her powers. */
  "storm/mohawk": null,
  /* M-Day took hers; what she has as Pestilence is Celestial technology. */
  "polaris/pestilence": null,
  /* Gambit with no limit on his power, so not Gambit's rank, and nobody has
     published his. */
  "gambit/new-sun": null,
  /* M-Day took her fireworks, and they stayed gone until she was cured. */
  "jubilee/vampire": null,
  "jubilee/wondra": null,
};

/**
 * THE MAGIC A VERSION USES, where it is not the character's own. Every other
 * version keeps its base's schools.
 */
export const VERSION_MAGIC_SCHOOLS: Record<string, MagicSchool[]> = {
  "angela/queen-of-hel": ["necromancy"],
  /* A serum that was a spell, then decades in the Dark Dimension. */
  "captain-america/soldier-supreme": ["eldritch"],
  /* A mind in a planet: no spell is cast. */
  "doctor-doom/living-planet": [],
  /* The runes on his coffin, and Odin's own power. */
  "ultron/all-father": ["asgardian"],
  "black-panther/king-of-the-dead": ["necromancy"],
  "black-widow/claire-voyant": ["infernal"],
  /* The first vampire, a sorcerer before and after. */
  "blade/varnae": ["blood", "darkhold"],
  "doctor-strange/sinister-strange": ["eldritch", "darkhold"],
  "iron-fist/ghost-fist": ["necromancy"],
  /* Took Strange's magic for Khonshu. */
  "moon-knight/age-of-khonshu": ["eldritch"],
  /* Dormammu's servant, and a dabbler in raising the dead. */
  "mordo/comics": ["eldritch", "dark-dimension", "necromancy"],
  "scarlet-witch/darkhold": ["chaos", "witchcraft", "darkhold"],
  "super-skrull/illuminati-powers": ["eldritch"],
  "the-hood/ghost-rider": ["dark-dimension", "infernal"],
  "thor/rune-king": ["asgardian"],
};

/**
 * WHERE EACH VERSION'S SYMBIOTE COMES FROM, in the schema's own terms. It is
 * the symbiote this form wears, so most bases have none: Spider-Man is not a
 * symbiote, Symbiote Spider-Man wears Venom.
 */
export const VERSION_SYMBIOTE_CLASS: Record<string, SymbioteClass> = {
  "venom/t-rex": "lineage",
  /* What was left of Venom in Peter, turned white by a cure. */
  "spider-man/anti-venom": "anomaly",
  "spider-man/spider-carnage": "lineage",
  /* The films' own Venom, and the one that fell to Earth beside Peter Parker. */
  "venom/films": "lineage",
  "venom/spider-man-3": "lineage",
  "carnage/let-there-be-carnage": "lineage",
  /* Grown in a laboratory by two fathers, not born. */
  "venom/ultimate": "anomaly",
  /* Venom itself, on another host. */
  "spider-man/symbiote": "lineage",
  "flash-thompson/agent-venom": "lineage",
  "scorpion/venom": "lineage",
  "dylan-brock/venom": "lineage",
  /* Grown from a piece of his mother's Venom. */
  "dylan-brock/codex": "lineage",
  "jeff-the-land-shark/venom": "lineage",
  "mary-jane-watson/venom": "lineage",
  "harry-osborn/venom": "lineage",
  "deadpool/venompool": "lineage",
  "deadpool/back-in-black": "lineage",
  "venom/king-in-black": "lineage",
  /* Born from Venom: Sliver, and the game's Scream. */
  "black-widow/venom": "lineage",
  "mary-jane-watson/scream": "lineage",
  /* Carnage, born from Venom, on another host or with more added. */
  "green-goblin/red-goblin": "lineage",
  "carnage/dark-carnage": "lineage",
  "mary-jane-watson/spider-woman": "lineage",
  /* Not born at all: grown from the Lizard formula on Earth-65, or mixed from
     Spider-Man's and the Lizard's DNA in the Ultimate comics. */
  "gwen-stacy/gwenom": "anomaly",
  "mary-jane-watson/carnage": "anomaly",
  "gwen-stacy/carnage": "anomaly",
  /* All-Black, the first one Knull forged. */
  "gorr/god-butcher": "ancient",
  "gorr/necroverse": "ancient",
  "galactus/butcher-of-worlds": "ancient",
  /* Knull himself, in a planet of his own matter. */
  "galactus/abyssus": "ancient",
};
