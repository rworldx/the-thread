/**
 * SURPRISE APPEARANCES, BY HAND.
 *
 * The characters a title kept off every poster, trailer and cast list until
 * people saw it: the post-credit Nick Fury, the two other Spider-Men, Death
 * in Agatha. TMDB credits most of them now, with nothing to say they were a
 * secret, so the site would print them beside the leads. Each one listed
 * here is held behind the "Show surprise appearances" switch on its title's
 * page instead, and kept off cast lists, character pages and search.
 *
 * `character` is the corpus character the reveal links to. `actor` must match
 * the TMDB credit's spelling when there is one; when TMDB has no credit, the
 * entry still shows, with the actor's photo from any other title they are in.
 * An empty `actor` is a silent cameo: the character is on screen and nobody
 * voices them (X-Men '97's finale), so no "Played by" line is shown.
 *
 * Only a title that is out can have a surprise. A new credit on an unreleased
 * title is news, and the nightly sync catches surprises on new releases on its
 * own (content/announced-cast.json): this list is for what that can't see.
 */
export interface Surprise {
  character: string;
  actor: string;
  /** A second role for an actor whose own credit here is an announced part
      (Robert Downey Jr. is Doom in Doomsday, and also a Tony Stark). The
      credit stays in the cast; only this role is a surprise. */
  extra?: true;
  /** Words to cut from that announced credit where it names the surprise
      ("King T'Chaka" in "Bishop / King T'Chaka (voice)"). */
  hide?: string;
}

export const SURPRISES: Record<string, Surprise[]> = {
  "iron-man": [{ character: "nick-fury", actor: "Samuel L. Jackson" }],
  "the-incredible-hulk": [{ character: "iron-man", actor: "Robert Downey Jr." }],
  "the-avengers": [{ character: "thanos", actor: "Damion Poitier" }],
  "thor-the-dark-world": [{ character: "the-collector", actor: "Benicio del Toro" },
    { character: "captain-america", actor: "Chris Evans" }],
  "guardians-of-the-galaxy": [
    { character: "howard-the-duck", actor: "Seth Green" },
    // Uncredited.
    { character: "thanos", actor: "Josh Brolin" },
  ],
  "spider-man-far-from-home": [
    { character: "j-jonah-jameson", actor: "J.K. Simmons" },
    { character: "talos", actor: "Ben Mendelsohn" },
  ],
  "wandavision-s1": [{ character: "quicksilver", actor: "Evan Peters" }],
  "loki-s1": [{ character: "he-who-remains", actor: "Jonathan Majors" }],
  "shang-chi-and-the-legend-of-the-ten-rings": [
    { character: "captain-marvel", actor: "Brie Larson" },
    { character: "hulk", actor: "Mark Ruffalo" },
  ],
  eternals: [
    { character: "starfox", actor: "Harry Styles" },
    { character: "pip-the-troll", actor: "Patton Oswalt" },
    { character: "blade", actor: "Mahershala Ali" },
  ],
  "hawkeye-s1": [{ character: "kingpin", actor: "Vincent D'Onofrio" }],
  venom: [
    { character: "carnage", actor: "Woody Harrelson" },
    // The Spider-Verse scene after the credits.
    { character: "spider-man", actor: "Jake Johnson" },
    { character: "miles-morales", actor: "Shameik Moore" },
  ],
  "venom-let-there-be-carnage": [
    { character: "spider-man-tom", actor: "Tom Holland" },
    { character: "j-jonah-jameson", actor: "J.K. Simmons" },
  ],
  "spider-man-no-way-home": [
    { character: "spider-man-tobey", actor: "Tobey Maguire" },
    { character: "spider-man-andrew", actor: "Andrew Garfield" },
    { character: "daredevil", actor: "Charlie Cox" },
    { character: "venom", actor: "Tom Hardy" },
  ],
  "doctor-strange-in-the-multiverse-of-madness": [
    { character: "professor-x", actor: "Patrick Stewart" },
    { character: "captain-carter", actor: "Hayley Atwell" },
    { character: "black-bolt", actor: "Anson Mount" },
    { character: "captain-marvel-maria", actor: "Lashana Lynch" },
    { character: "mister-fantastic", actor: "John Krasinski" },
    { character: "clea", actor: "Charlize Theron" },
  ],
  "ms-marvel-s1": [{ character: "captain-marvel", actor: "Brie Larson" }],
  "thor-love-and-thunder": [{ character: "hercules", actor: "Brett Goldstein" }],
  "the-marvels": [
    { character: "kate-bishop", actor: "Hailee Steinfeld" },
    { character: "beast", actor: "Kelsey Grammer" },
    { character: "binary", actor: "Lashana Lynch" },
  ],
  "deadpool-and-wolverine": [
    { character: "x-23", actor: "Dafne Keen" },
    { character: "elektra", actor: "Jennifer Garner" },
    { character: "lady-deadpool", actor: "Blake Lively" },
    { character: "blade", actor: "Wesley Snipes" },
    { character: "gambit", actor: "Channing Tatum" },
    { character: "human-torch", actor: "Chris Evans" },
    { character: "wolverine", actor: "Henry Cavill" },
    // Thor in tears, and Cassandra's Void army.
    // Uncredited; the sync used to cut them at 40 credits, so nothing hid them.
    { character: "thor", actor: "Chris Hemsworth" },
    { character: "arclight", actor: "Jessica Walker" },
    { character: "azazel", actor: "Eduardo Gago Muñoz" },
    { character: "toad", actor: "Daniel Medina Ramos" },
    { character: "psylocke", actor: "Ayesha Hussain" },
    { character: "callisto", actor: "Chloe Kibble" },
    { character: "lady-deathstrike", actor: "Jade Lye" },
    { character: "bullseye", actor: "Curtis Rowland Small" },
  ],
  "agatha-all-along-s1": [
    { character: "death", actor: "Aubrey Plaza" },
    { character: "wiccan", actor: "Joe Locke" },
  ],
  "ironheart-s1": [{ character: "mephisto", actor: "Sacha Baron Cohen" }],
  "avengers-doomsday": [
    // The opening scene, beside Wolverine.
    { character: "deadpool", actor: "Ryan Reynolds" },
    // A Tony Stark variant, at the end.
    { character: "iron-man", actor: "Robert Downey Jr.", extra: true },
    { character: "hulk", actor: "Mark Ruffalo" },
    { character: "doctor-strange", actor: "Benedict Cumberbatch" },
    { character: "wong", actor: "Benedict Wong" },
    { character: "captain-marvel", actor: "Brie Larson" },
    { character: "monica-rambeau", actor: "Teyonah Parris" },
    { character: "spider-man-tom", actor: "Tom Holland" },
    { character: "odin", actor: "Anthony Hopkins" },
    // Steve, called Nomad at the end. His Steve Rogers credit stays in the cast.
    { character: "nomad", actor: "Chris Evans", extra: true },
    /* The post-credits scene: a Red Hulk riding a red tyrannosaur across
       Battleworld. Nobody is credited for either, and the film does not say
       whether this Hulk is Ross. Nerdist and MovieWeb, 18 December 2026. */
    { character: "thaddeus-ross", actor: "" },
    { character: "devil-dinosaur", actor: "" },
  ],
  /* Secret Wars is not out, so this waits: TMDB already credits Chris Evans
     as "Nomad", and the Nomad record matches no credit, so nothing shows it
     until release turns this into a surprise. */
  "avengers-secret-wars": [
    { character: "nomad", actor: "Chris Evans", extra: true },
  ],
  /* From the deep-research pass (Dec 2026): uncredited mid- and
     post-credits scenes and secret returns, each checked against a source.
     Brad Pitt and Sadie Sink are credited, but were kept out of every
     trailer and announcement. */
  "iron-man-3": [{ character: "hulk", actor: "Mark Ruffalo" }],
  "black-panther-wakanda-forever": [{ character: "toussaint", actor: "Divine Love Konadu-Sun" }],
  "captain-america-the-winter-soldier": [
    { character: "scarlet-witch", actor: "Elizabeth Olsen" },
    { character: "quicksilver", actor: "Aaron Taylor-Johnson" },
  ],
  "ant-man": [
    { character: "captain-america", actor: "Chris Evans" },
    { character: "winter-soldier", actor: "Sebastian Stan" },
  ],
  "doctor-strange": [{ character: "thor", actor: "Chris Hemsworth" }],
  "black-panther": [{ character: "winter-soldier", actor: "Sebastian Stan" }],
  "avengers-infinity-war": [
    { character: "red-skull", actor: "Ross Marquand" },
    { character: "nick-fury", actor: "Samuel L. Jackson" },
    { character: "maria-hill", actor: "Cobie Smulders" },
  ],
  "ant-man-and-the-wasp-quantumania": [
    { character: "loki", actor: "Tom Hiddleston" },
    { character: "mobius", actor: "Owen Wilson" },
  ],
  "spider-man-brand-new-day": [
    { character: "jean-grey", actor: "Sadie Sink" },
    { character: "yelena-belova", actor: "Florence Pugh" },
    { character: "aunt-may", actor: "Marisa Tomei" },
  ],
  "x-men-first-class": [
    { character: "wolverine", actor: "Hugh Jackman" },
    { character: "mystique", actor: "Rebecca Romijn" },
  ],
  "x-men-origins-wolverine": [{ character: "professor-x", actor: "Patrick Stewart" }],
  "the-wolverine": [
    { character: "professor-x", actor: "Patrick Stewart" },
    { character: "magneto", actor: "Ian McKellen" },
  ],
  "x-men-days-of-future-past": [
    { character: "beast", actor: "Kelsey Grammer" },
    // After the credits.
    { character: "apocalypse", actor: "Brendan Pedder" },
  ],
  "deadpool-2": [
    { character: "vanisher", actor: "Brad Pitt" },
    // The X-Men behind the mansion door, and Peters in X-Force.
    // Uncredited; the sync used to cut them at 40 credits, so nothing hid them.
    { character: "quicksilver", actor: "Evan Peters" },
    { character: "wolverine", actor: "Hugh Jackman" },
    { character: "professor-x", actor: "James McAvoy" },
    { character: "storm", actor: "Alexandra Shipp" },
    { character: "cyclops", actor: "Tye Sheridan" },
    { character: "beast", actor: "Nicholas Hoult" },
    { character: "nightcrawler", actor: "Kodi Smit-McPhee" },
  ],
  /* From the second research pass: animation, Sony and the TV shows. */
  "spider-man-across-the-spider-verse": [
    { character: "prowler", actor: "Donald Glover" },
    { character: "spider-man-andrew", actor: "Andrew Garfield" },
    { character: "spider-man-tobey", actor: "Tobey Maguire" },
    { character: "j-jonah-jameson", actor: "J.K. Simmons" },
  ],
  "x-men-97": [
    { character: "bastion", actor: "Theo James" },
    { character: "captain-america", actor: "Josh Keaton" },
    /* Bishop is his announced part; T'Chaka is the finale's surprise. */
    { character: "tchaka", actor: "Isaac Robinson-Smith", extra: true, hide: "T'Chaka" },
    { character: "spider-man", actor: "" },
    { character: "iron-man", actor: "" },
    { character: "daredevil", actor: "" },
    { character: "doctor-strange", actor: "" },
  ],
  "jessica-jones-s3": [{ character: "luke-cage", actor: "Mike Colter" }],
  "agent-carter": [{ character: "arnim-zola", actor: "Toby Jones" }],
  "agents-of-shield": [
    { character: "nick-fury", actor: "Samuel L. Jackson" },
    { character: "mister-hyde", actor: "Kyle MacLachlan" },
  ],
  /* From the MCU research pass: secret returns, credits scenes and
     hidden identities (Joe Locke was credited only as "Teen"). */
  "thor": [
    { character: "nick-fury", actor: "Samuel L. Jackson" },
    // On the crater, with a bow.
    { character: "hawkeye", actor: "Jeremy Renner" },
  ],
  "guardians-of-the-galaxy-vol-2": [
    { character: "mainframe", actor: "Miley Cyrus" },
    // In the credits.
    { character: "grandmaster", actor: "Jeff Goldblum" },
  ],
  "avengers-endgame": [
    { character: "alexander-pierce", actor: "Robert Redford" },
    { character: "the-ancient-one", actor: "Tilda Swinton" },
    { character: "frigga", actor: "Rene Russo" },
    { character: "jane-foster", actor: "Natalie Portman" },
    { character: "howard-stark", actor: "John Slattery" },
    { character: "peggy-carter", actor: "Hayley Atwell" },
    { character: "harley-keener", actor: "Ty Simpkins" },
    // Howard's butler in 1970.
    { character: "jarvis", actor: "James D'Arcy" },
  ],
  "the-falcon-and-the-winter-soldier-s1": [
    { character: "valentina", actor: "Julia Louis-Dreyfus" },
  ],
  "captain-america-brave-new-world": [
    { character: "winter-soldier", actor: "Sebastian Stan" },
  ],
  "daredevil-born-again-s2": [
    { character: "luke-cage", actor: "Mike Colter" },
  ],
  // The mid-credits scene.
    // Uncredited; the sync used to cut them at 40 credits, so nothing hid them.
  "captain-marvel": [
    { character: "captain-america", actor: "Chris Evans" },
    { character: "hulk", actor: "Mark Ruffalo" },
    { character: "black-widow", actor: "Scarlett Johansson" },
    { character: "war-machine", actor: "Don Cheadle" },
  ],
  // The fitness videos at school.
  "spider-man-homecoming": [
    { character: "captain-america", actor: "Chris Evans" },
  ],
  // Clint's voice on the phone, and the post-credits scene.
  "black-widow": [
    { character: "hawkeye", actor: "Jeremy Renner" },
    { character: "valentina", actor: "Julia Louis-Dreyfus" },
  ],
  // Weapon X, uncredited.
  "x-men-apocalypse": [
    { character: "wolverine", actor: "Hugh Jackman" },
  ],
  // The Expo kid, named Peter Parker years later.
  "iron-man-2": [
    { character: "spider-man", actor: "Max Favreau" },
  ],
  // The mid-credits scene.
  "avengers-age-of-ultron": [
    { character: "thanos", actor: "Josh Brolin" },
  ],
  // Stacy's ghost, uncredited.
  "the-amazing-spider-man-2": [
    { character: "george-stacy", actor: "Denis Leary" },
  ],
  // The man in the shadows, after the credits.
  "the-amazing-spider-man": [
    { character: "gustav-fiers", actor: "Michael Massee" },
  ],
};
