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
}

export const SURPRISES: Record<string, Surprise[]> = {
  "iron-man": [{ character: "nick-fury", actor: "Samuel L. Jackson" }],
  "the-incredible-hulk": [{ character: "iron-man", actor: "Robert Downey Jr." }],
  "the-avengers": [{ character: "thanos", actor: "Damion Poitier" }],
  "thor-the-dark-world": [{ character: "the-collector", actor: "Benicio del Toro" },
    { character: "captain-america", actor: "Chris Evans" }],
  "guardians-of-the-galaxy": [{ character: "howard-the-duck", actor: "Seth Green" }],
  "spider-man-far-from-home": [{ character: "j-jonah-jameson", actor: "J.K. Simmons" }],
  "wandavision-s1": [{ character: "quicksilver", actor: "Evan Peters" }],
  "loki-s1": [{ character: "he-who-remains", actor: "Jonathan Majors" }],
  "shang-chi-and-the-legend-of-the-ten-rings": [
    { character: "captain-marvel", actor: "Brie Larson" },
    { character: "hulk", actor: "Mark Ruffalo" },
  ],
  eternals: [
    { character: "eros", actor: "Harry Styles" },
    { character: "pip", actor: "Patton Oswalt" },
    { character: "blade", actor: "Mahershala Ali" },
  ],
  "hawkeye-s1": [{ character: "kingpin", actor: "Vincent D'Onofrio" }],
  venom: [{ character: "carnage", actor: "Woody Harrelson" }],
  "venom-let-there-be-carnage": [{ character: "spider-man-tom", actor: "Tom Holland" }],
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
  ],
  "deadpool-and-wolverine": [
    { character: "x-23", actor: "Dafne Keen" },
    { character: "elektra", actor: "Jennifer Garner" },
    { character: "blade", actor: "Wesley Snipes" },
    { character: "gambit", actor: "Channing Tatum" },
    { character: "human-torch", actor: "Chris Evans" },
    { character: "wolverine", actor: "Henry Cavill" },
  ],
  "agatha-all-along-s1": [{ character: "death", actor: "Aubrey Plaza" }],
  "ironheart-s1": [{ character: "mephisto", actor: "Sacha Baron Cohen" }],
  "avengers-doomsday": [
    // The opening scene, beside Wolverine.
    { character: "deadpool", actor: "Ryan Reynolds" },
    // A Tony Stark variant, at the end.
    { character: "iron-man", actor: "Robert Downey Jr.", extra: true },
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
  "spider-man-brand-new-day": [{ character: "jean-grey", actor: "Sadie Sink" }],
  "x-men-first-class": [
    { character: "wolverine", actor: "Hugh Jackman" },
    { character: "mystique", actor: "Rebecca Romijn" },
  ],
  "x-men-origins-wolverine": [{ character: "professor-x", actor: "Patrick Stewart" }],
  "the-wolverine": [
    { character: "professor-x", actor: "Patrick Stewart" },
    { character: "magneto", actor: "Ian McKellen" },
  ],
  "x-men-days-of-future-past": [{ character: "beast", actor: "Kelsey Grammer" }],
  "deadpool-2": [{ character: "vanisher", actor: "Brad Pitt" }],
};
