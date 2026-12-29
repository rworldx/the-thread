import { z } from "zod";
import { Bilingual } from "./schema";
import { CharacterCategory, Power, RelationKind } from "./character-schema";

/**
 * VERSIONS OF ONE PERSON.
 *
 * World Breaker Hulk is not another character: he is Bruce Banner in another
 * form, with another power. A record each would put five Hulks in the
 * Strongest list and the tier list; a version is reached from the Hulk's own
 * page instead, where a switcher turns the whole page into that form: the
 * art, the name, the abilities, the origin line and the power rank.
 *
 * The base record is always the default version and is not listed here.
 * MOST POPULAR FIRST: the switcher shows each list in the order written here,
 * so a new form goes where its fame puts it, linked records included.
 *
 * Two kinds of entry:
 * - A NEW form, written out below. It has its own page at
 *   /characters/<base>/<slug> and no record of its own.
 * - An EXISTING record (`existing`), for a form the corpus already carried as
 *   a character before versions existed: Maestro, Binary, Anti-Venom. The
 *   switcher links to that record's page, and that page shows the same
 *   switcher. Its credits, rank and surprises stay exactly as they were.
 *
 * Other people who share a name are NOT versions: Kate Bishop is a second
 * Hawkeye, not a form of Clint. Those stay separate records.
 */

const Placement = z.union([
  z.object({ above: z.string().min(1) }).strict(),
  z.object({ below: z.string().min(1) }).strict(),
]);

const NewVersion = z
  .object({
    slug: z.string().regex(/^[a-z0-9-]+$/), // ascii-ok: a URL segment
    nameEn: z.string().trim().min(1),
    nameAr: z.string().trim().min(1),
    /* A remote URL, or art the site hosts itself under /art/ when no host
       has a clean copy (Rune King Thor). */
    image: z.union([z.string().url(), z.string().regex(/^\/art\/[a-z0-9-]+\.jpg$/)]), // ascii-ok: a file name
    /** Hero, villain and so on, when this form is not what the base is:
        Hydra Supreme is no hero, Iron Lad no villain. Left out, the base's. */
    category: CharacterCategory.optional(),
    species: z.string().trim().min(1),
    powers: z.array(Power).min(1).max(6),
    origin: Bilingual,
    /** Title ids where this form is on screen. Empty: never on screen. */
    titles: z.array(z.string()).default([]),
    /** Shown even though its only title is one of its person's surprises. The
        title itself still waits behind the spoiler switch on its page. */
    showDespiteSurprise: z.literal(true).optional(),
    /** Where it sits in the power ranking: directly above or below someone. */
    placement: Placement,
    /** THE TEAMS THIS FORM WAS ON, itself. Always written, empty for none: a
        form used to take its character's teams, which put every Thor in the
        Guardians of the Multiverse when only Party Thor was. */
    affiliation: z.array(z.string().trim().min(1)),
    /** THIS FORM'S OWN CONNECTIONS. Always written, empty for none known: a
        form that borrowed its character's listed people it never met. */
    related: z.array(z.object({ id: z.string(), kind: RelationKind }).strict()),
  })
  .strict();

const ExistingVersion = z
  .object({
    slug: z.string().regex(/^[a-z0-9-]+$/), // ascii-ok: a URL segment
    existing: z.string().min(1),
  })
  .strict();

export const Version = z.union([NewVersion, ExistingVersion]);
export type VersionDraft = z.input<typeof Version>;
export type NewVersion = z.infer<typeof NewVersion>;
export type ExistingVersion = z.infer<typeof ExistingVersion>;
export type AnyVersion = z.infer<typeof Version>;

const drafts: Record<string, VersionDraft[]> = {
  "starfox": [
    {
      "slug": "mcu",
      "affiliation": [
        "Eternals"
      ],
      "nameEn": "Starfox (MCU)",
      "nameAr": "ستارفوكس (عالم مارفل السينمائي)",
      "image": "/art/starfox-mcu.jpg",
      "species": "Eternal",
      "powers": [
        {
          "en": "An Eternal, and does not age",
          "ar": "أزلي لا يشيخ"
        },
        {
          "en": "Crosses space in a blink",
          "ar": "يعبر الفضاء في لمح البصر"
        },
        {
          "en": "Charm that opens most doors",
          "ar": "سحر شخصي يفتح له معظم الأبواب"
        },
        {
          "en": "A prince of Titan, and Thanos's brother",
          "ar": "أمير من تيتان وأخو ثانوس"
        }
      ],
      "origin": {
        "en": "The Starfox of the films, played by Harry Styles. He was sent to Titan as an Eternal and raised in its royal house, which made Thanos his brother. He turned his back on the Celestial who made him, left home and took to the stars.",
        "ar": "ستارفوكس الأفلام، ويؤدّيه هاري ستايلز. أُرسل إلى تيتان بوصفه أزليًّا ونشأ في بيتها الملكي، فصار ثانوس أخاه. ثم أدار ظهره للسماوي الذي صنعه، وترك موطنه وانطلق بين النجوم."
      },
      "related": [{"id": "thanos", "kind": "family"},{"id": "arishem", "kind": "enemy"},{"id": "mentor", "kind": "family"}],
      "titles": [
        "eternals"
      ],
      "showDespiteSurprise": true,
      "placement": {
        "below": "supergiant"
      }
    },
    {
      "slug": "what-if",
      "affiliation": [],
      "nameEn": "Eros (What If...? – An Immersive Story)",
      "nameAr": "إيروس (ماذا لو...؟: قصة تفاعلية)",
      "image": "/art/starfox-what-if.jpg",
      "species": "Eternal",
      "powers": [
        {
          "en": "Talks before he fights",
          "ar": "يتكلم قبل أن يقاتل"
        },
        {
          "en": "Can calm almost anyone, not his brother",
          "ar": "يهدّئ الجميع تقريبًا إلا أخاه"
        },
        {
          "en": "An Eternal's strength and long life",
          "ar": "قوة الأزليين وعمرهم الطويل"
        },
        {
          "en": "Flight",
          "ar": "الطيران"
        }
      ],
      "origin": {
        "en": "In this world Thanos is put on trial for trying to steal the Reality Stone, and Eros stands up to speak for him. He tells the court his brother is sorry. Then Thanos breaks his chains and takes the Stone, and Eros runs.",
        "ar": "في هذا العالم يُحاكم ثانوس لمحاولته سرقة حجر الواقع، فيقف إيروس مدافعًا عنه. يقول للمحكمة إن أخاه نادم. ثم يحطّم ثانوس قيوده ويستولي على الحجر، فيهرب إيروس."
      },
      "related": [
        {"id": "thanos", "kind": "family"},
        {"id": "mentor", "kind": "family"}
      ],
      "titles": [],
      "placement": {
        "below": "frigga"
      }
    },
    {
      "slug": "zombie",
      "affiliation": [],
      "category": "villain",
      "nameEn": "Zombie Starfox",
      "nameAr": "ستارفوكس الزومبي",
      "image": "/art/starfox-zombie.jpg",
      "species": "Eternal",
      "powers": [
        {
          "en": "An Eternal's strength, and endless hunger",
          "ar": "قوة الأزليين وجوع لا ينتهي"
        },
        {
          "en": "Does not tire or feel pain",
          "ar": "لا يتعب ولا يشعر بالألم"
        },
        {
          "en": "Hunts from the air",
          "ar": "يصطاد من الجو"
        },
        {
          "en": "His bite spreads the plague",
          "ar": "عضته تنشر الوباء"
        }
      ],
      "origin": {
        "en": "The Avengers sent out their call and Starfox answered it. The team waiting at the mansion was already dead and hungry. They turned him at the door, and he went out into New York with them to eat.",
        "ar": "أطلق المنتقمون نداءهم فلبّاه ستارفوكس. لكن الفريق الذي انتظره في القصر كان قد مات وصار جائعًا. حوّلوه عند الباب، فخرج معهم إلى نيويورك ليأكل."
      },
      "related": [
        {"id": "thanos", "kind": "family"},
        {"id": "mentor", "kind": "family"}
      ],
      "titles": [],
      "placement": {
        "below": "cyclops"
      }
    },
    {
      "slug": "knave-of-hearts",
      "affiliation": [],
      "category": "antihero",
      "nameEn": "The Knave of Hearts",
      "nameAr": "فارس القلوب",
      "image": "/art/starfox-knave-of-hearts.jpg",
      "species": "Eternal",
      "powers": [
        {
          "en": "Strength and flight behind plate armour",
          "ar": "قوة وطيران خلف درع حديدي"
        },
        {
          "en": "Wins hearts with a glance",
          "ar": "يكسب القلوب بنظرة"
        },
        {
          "en": "Sworn to Morgan le Fay by a spell",
          "ar": "مسحور ليقسم الولاء لمورغان لو فاي"
        },
        {
          "en": "Does not know he was ever an Avenger",
          "ar": "لا يعلم أنه كان من المنتقمين"
        }
      ],
      "origin": {
        "en": "Morgan le Fay rewrote the world as a kingdom of her own and made the Avengers her royal guard. Starfox became a knight of the Queen's Vengeance and remembered no other life, until the Scarlet Witch broke the spell.",
        "ar": "أعادت مورغان لو فاي كتابة العالم ليصير مملكة لها، وجعلت المنتقمين حرسها الملكي. صار ستارفوكس فارسًا في انتقام الملكة ولم يتذكر حياة غيرها، إلى أن كسرت الساحرة القرمزية التعويذة."
      },
      "related": [
        {"id": "morgan-le-fay", "kind": "enemy"},
        {"id": "scarlet-witch", "kind": "ally"},
        {"id": "wonder-man", "kind": "ally"},
        {"id": "captain-america", "kind": "ally"}
      ],
      "titles": [],
      "placement": {
        "below": "havok"
      }
    }
  ],
  "isaiah-bradley": [
    {
      "slug": "mcu",
      "affiliation": [
        "Super-soldiers"
      ],
      "nameEn": "Isaiah Bradley (MCU)",
      "nameAr": "إيزايا برادلي (عالم مارفل السينمائي)",
      "image": "/art/isaiah-bradley-mcu.jpg",
      "species": "Enhanced human",
      "powers": [
        {
          "en": "Tore off half the Winter Soldier's metal arm",
          "ar": "انتزع نصف ذراع جندي الشتاء المعدنية"
        },
        {
          "en": "Can still throw a tin into a wall",
          "ar": "ما زال يغرس علبة معدنية في الجدار برمية"
        },
        {
          "en": "Sends a punching bag flying",
          "ar": "يطيّر كيس الملاكمة بلكمة"
        },
        {
          "en": "Looks decades younger than he is",
          "ar": "يبدو أصغر من عمره بعقود"
        },
        {
          "en": "Old now, and out of the fight",
          "ar": "تقدّم في السن واعتزل القتال"
        }
      ],
      "origin": {
        "en": "The Isaiah of the films fought in Korea, where he was sent after the Winter Soldier. Later he broke his friends out of a prison camp against orders and was jailed for thirty years while the Army studied his blood. A nurse helped him fake his death, and he lives quietly in Baltimore with his grandson.",
        "ar": "قاتل إيزايا في الأفلام في كوريا، وأُرسل هناك خلف جندي الشتاء. ثم خالف الأوامر وحرّر رفاقه من معسكر أسر، فسُجن ثلاثين عامًا والجيش يدرس دمه. ساعدته ممرضة على تزييف موته، ويعيش اليوم بهدوء في بالتيمور مع حفيده."
      },
      "related": [{"id": "eli-bradley", "kind": "family"},{"id": "captain-america-sam-wilson", "kind": "ally"},{"id": "winter-soldier", "kind": "ally"}],
      "titles": [
        "the-falcon-and-the-winter-soldier-s1",
        "captain-america-brave-new-world"
      ],
      "placement": {
        "below": "yon-rogg"
      }
    }
  ],
  "ikaris": [
    {
      "slug": "comics",
      "affiliation": [
        "Eternals"
      ],
      "category": "hero",
      "nameEn": "Ikaris of the comics",
      "nameAr": "إيكاريس في القصص المصوّرة",
      "image": "/art/ikaris-comics.jpg",
      "species": "Eternal",
      "powers": [
        {
          "en": "Second only to Zuras among Earth's Eternals",
          "ar": "لا يفوقه من أزليي الأرض سوى زوراس"
        },
        {
          "en": "Lifts forty tons",
          "ar": "يرفع أربعين طنًا"
        },
        {
          "en": "Cosmic beams from his eyes",
          "ar": "أشعة كونية من عينيه"
        },
        {
          "en": "His blows have hurt Thanos and Apocalypse",
          "ar": "آلمت ضرباته ثانوس وأبوكاليبس"
        },
        {
          "en": "Flies faster than sound",
          "ar": "يطير أسرع من الصوت"
        },
        {
          "en": "Dies, and is brought back",
          "ar": "يموت ثم يُعاد إلى الحياة"
        }
      ],
      "origin": {
        "en": "Virako's son, raised by his uncle Valkin. He took the name of a mortal son he lost, a boy who flew too high on wings his father had made him. In modern times he came back among people as Ike Harris, and later led the Eternals as their Prime.",
        "ar": "ابن فيراكو، ربّاه عمه فالكين. حمل اسم ابنه الفاني الذي فقده، صبي حلّق أعلى مما ينبغي بجناحين صنعهما له أبوه. عاد في العصر الحديث ليعيش بين البشر باسم آيك هاريس، ثم قاد الأزليين بصفته الأزلي الأول."
      },
      "related": [
        {"id": "sersi", "kind": "love"},
        {"id": "ajak", "kind": "ally"},
        {"id": "thena", "kind": "ally"},
        {"id": "makkari", "kind": "ally"},
        {"id": "druig", "kind": "enemy"}
      ],
      "titles": [],
      "placement": {
        "below": "fin-fang-foom"
      }
    },
    {
      "slug": "marvel-zombies",
      "affiliation": [
        "Eternals"
      ],
      "category": "hero",
      "nameEn": "Ikaris (Marvel Zombies)",
      "nameAr": "إيكاريس (الزومبي)",
      "image": "/art/ikaris-marvel-zombies.jpg",
      "species": "Eternal",
      "powers": [
        {
          "en": "Held a zombie Captain Marvel to a draw",
          "ar": "قاتل كابتن مارفل الزومبي فلم يغلبه أحدهما"
        },
        {
          "en": "Fought on for years without rest",
          "ar": "ظل يقاتل سنوات بلا راحة"
        },
        {
          "en": "Half his body torn open, still standing",
          "ar": "نصف جسده ممزّق وما زال واقفًا"
        },
        {
          "en": "Cosmic beams from his eyes",
          "ar": "أشعة كونية من عينيه"
        },
        {
          "en": "Flight, and an Eternal's strength",
          "ar": "الطيران وقوة الأزليين"
        }
      ],
      "origin": {
        "en": "When the dead rose, Ikaris met an infected Captain Marvel in the sky and neither could finish the other. They were still fighting years later. The ground beneath them burned to nothing, and survivors call it the Valley of the Broken Gods.",
        "ar": "حين نهض الموتى واجه إيكاريس كابتن مارفل المصابة في السماء، فلم يستطع أحدهما القضاء على الآخر. وبعد سنوات كانا لا يزالان يتقاتلان. احترقت الأرض تحتهما حتى لم يبق منها شيء، وصار الناجون يسمّونها وادي الآلهة المحطّمة."
      },
      "related": [
        {"id": "captain-marvel", "kind": "enemy"}
      ],
      "titles": [
        "marvel-zombies-s1"
      ],
      "placement": {
        "below": "captain-marvel"
      }
    }
  ],
  "sersi": [
    {
      "slug": "comics",
      "affiliation": [
        "Eternals",
        "Avengers"
      ],
      "nameEn": "Sersi of the comics",
      "nameAr": "سيرسي في القصص المصوّرة",
      "image": "/art/sersi-comics.jpg",
      "species": "Eternal",
      "powers": [
        {
          "en": "Turns almost anything into something else",
          "ar": "تحوّل أي شيء أو أي شخص تقريبًا إلى شيء آخر"
        },
        {
          "en": "The Dreaming Celestial made her stronger",
          "ar": "زادها السماوي الحالم قوة"
        },
        {
          "en": "Rebuilt her own arm from nothing",
          "ar": "أعادت بناء ذراعها من العدم"
        },
        {
          "en": "Illusions that fool all five senses",
          "ar": "أوهام تخدع الحواس الخمس"
        },
        {
          "en": "Reads minds and moves things with hers",
          "ar": "تقرأ العقول وتحرّك الأشياء بعقلها"
        },
        {
          "en": "Lifts twenty-five tons",
          "ar": "ترفع خمسة وعشرين طنًا"
        }
      ],
      "origin": {
        "en": "The Circe of the old Greek stories, and the Eternal who loves a party more than a mission. She joined the Avengers after Gilgamesh was hurt. An enemy worked on her mind from another world until her own team feared her, and she left Earth with the Black Knight.",
        "ar": "هي سيرسي الأساطير الإغريقية، والأزلية التي تفضّل الحفلات على المهمات. انضمت إلى المنتقمين بعد إصابة جلجامش. ثم عبث عدو من عالم آخر بعقلها حتى خافها رفاقها، فغادرت الأرض مع الفارس الأسود."
      },
      "related": [
        {"id": "black-knight", "kind": "love"},
        {"id": "ikaris", "kind": "love"},
        {"id": "makkari", "kind": "ally"},
        {"id": "thena", "kind": "ally"},
        {"id": "captain-america", "kind": "ally"}
      ],
      "titles": [],
      "placement": {
        "below": "mikhail-rasputin"
      }
    }
  ],
  "thena": [
    {
      "slug": "comics",
      "affiliation": [
        "Eternals"
      ],
      "nameEn": "Thena of the comics",
      "nameAr": "ثينا في القصص المصوّرة",
      "image": "/art/thena-comics.jpg",
      "species": "Eternal",
      "powers": [
        {
          "en": "Makes weapons out of cosmic energy",
          "ar": "تصنع الأسلحة من الطاقة الكونية"
        },
        {
          "en": "Her blades can pierce Gilgamesh",
          "ar": "نصالها تخترق جلد جلجامش"
        },
        {
          "en": "Set Ikaris on fire",
          "ar": "أضرمت النار في إيكاريس"
        },
        {
          "en": "Fought for thirty-six hours without tiring",
          "ar": "قاتلت ستًا وثلاثين ساعة بلا تعب"
        },
        {
          "en": "Lifts twenty-five tons",
          "ar": "ترفع خمسة وعشرين طنًا"
        },
        {
          "en": "Has led the Eternals as their Prime",
          "ar": "قادت الأزليين بصفتها الأزلية الأولى"
        }
      ],
      "origin": {
        "en": "The daughter of Zuras, mistaken by the Greeks for Athena. She loved Kro, the warlord of the Deviants her people were made to fight, and had twins with him. When Zuras died she took his place as leader.",
        "ar": "ابنة زوراس، وقد ظنّها الإغريق أثينا. أحبّت كرو، قائد المنحرفين الذين خُلق قومها لمحاربتهم، وأنجبت منه توأمين. وحين مات زوراس تولّت القيادة مكانه."
      },
      "related": [
        {"id": "ikaris", "kind": "ally"},
        {"id": "makkari", "kind": "ally"},
        {"id": "sersi", "kind": "ally"},
        {"id": "druig", "kind": "enemy"}
      ],
      "titles": [],
      "placement": {
        "below": "balder"
      }
    }
  ],
  "gilgamesh": [
    {
      "slug": "comics",
      "affiliation": [
        "Eternals",
        "Avengers"
      ],
      "nameEn": "Gilgamesh of the comics",
      "nameAr": "جلجامش في القصص المصوّرة",
      "image": "/art/gilgamesh-comics.jpg",
      "species": "Eternal",
      "powers": [
        {
          "en": "Lifts about a hundred tons",
          "ar": "يرفع نحو مئة طن"
        },
        {
          "en": "Hurt even Zuras with his fists",
          "ar": "آلم حتى زوراس بقبضتيه"
        },
        {
          "en": "Ikaris cannot damage him",
          "ar": "لا يستطيع إيكاريس إيذاءه"
        },
        {
          "en": "Broke Druig's spine",
          "ar": "كسر العمود الفقري لدرويغ"
        },
        {
          "en": "Fights for days before he tires",
          "ar": "يقاتل أيامًا قبل أن يتعب"
        },
        {
          "en": "Cosmic energy, and flight",
          "ar": "طاقة كونية، وطيران"
        }
      ],
      "origin": {
        "en": "People took him for Hercules and Samson, and he liked helping them too much. Zuras shut him away for it, and for centuries he was only the Forgotten One. Set free at last, he took back the name Gilgamesh and joined the Avengers.",
        "ar": "ظنّه الناس هرقل وشمشون، وكان يحب مساعدتهم أكثر مما ينبغي. فحبسه زوراس لذلك، وظل قرونًا لا يُعرف إلا بالمنسيّ. وحين أُطلق سراحه أخيرًا استعاد اسم جلجامش وانضم إلى المنتقمين."
      },
      "related": [
        {"id": "ikaris", "kind": "ally"},
        {"id": "sersi", "kind": "ally"},
        {"id": "captain-america", "kind": "ally"},
        {"id": "thor", "kind": "ally"}
      ],
      "titles": [],
      "placement": {
        "below": "lilith"
      }
    }
  ],
  "makkari": [
    {
      "slug": "comics",
      "affiliation": [
        "Eternals"
      ],
      "nameEn": "Makkari of the comics",
      "nameAr": "مكّاري في القصص المصوّرة",
      "image": "/art/makkari-comics.jpg",
      "species": "Eternal",
      "powers": [
        {
          "en": "The fastest of the Eternals",
          "ar": "أسرع الأزليين"
        },
        {
          "en": "Lifts fifty tons",
          "ar": "يرفع خمسين طنًا"
        },
        {
          "en": "Runs across water and up walls",
          "ar": "يركض فوق الماء وصعودًا على الجدران"
        },
        {
          "en": "Makes a cyclone by running in circles",
          "ar": "يصنع إعصارًا بالركض في دوائر"
        },
        {
          "en": "Spoke for the Dreaming Celestial",
          "ar": "تحدّث باسم السماوي الحالم"
        },
        {
          "en": "Flies as well, when he bothers",
          "ar": "يطير أيضًا حين يكلّف نفسه ذلك"
        }
      ],
      "origin": {
        "en": "For most of his history Makkari was a man. The ancients called him Mercury, and in the 1940s he fought as the masked Hurricane. When the Dreaming Celestial woke, it chose him as its prophet, and its voice nearly wore him away.",
        "ar": "كان مكّاري رجلًا في معظم تاريخه. سمّاه القدماء ميركوري، وفي أربعينيات القرن العشرين قاتل متنكّرًا باسم هوريكين. وحين استيقظ السماوي الحالم اختاره نبيًا له، وكاد صوته أن يفنيه."
      },
      "related": [
        {"id": "sersi", "kind": "love"},
        {"id": "ikaris", "kind": "ally"},
        {"id": "thena", "kind": "ally"},
        {"id": "tiamut", "kind": "ally"}
      ],
      "titles": [],
      "placement": {
        "below": "throg"
      }
    },
    {
      "slug": "reborn",
      "affiliation": [
        "Eternals"
      ],
      "nameEn": "Makkari Reborn",
      "nameAr": "مكّاري بعد البعث",
      "image": "/art/makkari-reborn.jpg",
      "species": "Eternal",
      "powers": [
        {
          "en": "The fastest of the Eternals",
          "ar": "أسرع الأزليين"
        },
        {
          "en": "Lifts fifty tons",
          "ar": "ترفع خمسين طنًا"
        },
        {
          "en": "Runs across water and up walls",
          "ar": "تركض فوق الماء وصعودًا على الجدران"
        },
        {
          "en": "Helped raise a new Celestial",
          "ar": "ساعدت على إحياء سماوي جديد"
        },
        {
          "en": "Gave up speech, hearing and telepathy",
          "ar": "فقدت النطق والسمع والتخاطر"
        },
        {
          "en": "Dies, and is brought back",
          "ar": "تموت ثم تُعاد إلى الحياة"
        }
      ],
      "origin": {
        "en": "After every Eternal died and was remade, Makkari came back as a woman. The Celestial she had spoken for was dead, and she spent everything she had trying to reach it. It cost her speech, her hearing and her telepathy, and nothing answered.",
        "ar": "بعد أن مات الأزليون جميعًا وأُعيد خلقهم عادت مكّاري امرأة. كان السماوي الذي تحدّثت باسمه قد مات، فبذلت كل ما لديها لتصل إليه. كلّفها ذلك نطقها وسمعها وقدرتها على التخاطر، ولم يجبها شيء."
      },
      "related": [
        {"id": "sersi", "kind": "ally"},
        {"id": "ikaris", "kind": "ally"},
        {"id": "tiamut", "kind": "ally"},
        {"id": "ajak", "kind": "ally"},
        {"id": "phastos", "kind": "ally"}
      ],
      "titles": [],
      "placement": {
        "below": "makkari"
      }
    }
  ],
  "ajak": [
    {
      "slug": "comics",
      "affiliation": [
        "Eternals"
      ],
      "nameEn": "Ajak of the comics",
      "nameAr": "آجاك في القصص المصوّرة",
      "image": "/art/ajak-comics.jpg",
      "species": "Eternal",
      "powers": [
        {
          "en": "Speaks to the Celestials",
          "ar": "يكلّم السماويين"
        },
        {
          "en": "An eye blast that stunned Thor",
          "ar": "شعاع من عينيه دوّخ ثور"
        },
        {
          "en": "Took a blow from Mjolnir and lived",
          "ar": "تلقّى ضربة من ميولنير ونجا"
        },
        {
          "en": "Reads minds, and can take one over",
          "ar": "يقرأ العقول ويستطيع السيطرة عليها"
        },
        {
          "en": "Rearranges matter, a little at a time",
          "ar": "يعيد ترتيب المادة بمقادير صغيرة"
        },
        {
          "en": "Lifts twenty-five tons",
          "ar": "يرفع خمسة وعشرين طنًا"
        }
      ],
      "origin": {
        "en": "The Incas and the Aztecs took him for a god because he stood between them and the giants from the sky. Ajak was a man then, asleep for a thousand years in a ruined city, waiting for the Celestials to come back so he could greet them.",
        "ar": "ظنّه الإنكا والأزتك إلهًا لأنه وقف بينهم وبين العمالقة القادمين من السماء. كان آجاك رجلًا آنذاك، نام ألف عام في مدينة خربة ينتظر عودة السماويين ليستقبلهم."
      },
      "related": [
        {"id": "ikaris", "kind": "ally"},
        {"id": "arishem", "kind": "ally"},
        {"id": "makkari", "kind": "ally"},
        {"id": "sersi", "kind": "ally"}
      ],
      "titles": [],
      "placement": {
        "below": "moonstone"
      }
    },
    {
      "slug": "celestia",
      "affiliation": [
        "Eternals"
      ],
      "nameEn": "Ajak Celestia",
      "nameAr": "آجاك سيليستيا",
      "image": "/art/ajak-celestia.jpg",
      "species": "Eternal",
      "powers": [
        {
          "en": "The full power of a Celestial",
          "ar": "قوة سماوي كاملة"
        },
        {
          "en": "The Progenitor gave it to her as it died",
          "ar": "منحها إياها السلف وهو يموت"
        },
        {
          "en": "Stands in judgment over the Earth",
          "ar": "تقف قاضية على الأرض"
        },
        {
          "en": "Commands matter and cosmic energy",
          "ar": "تتحكم في المادة والطاقة الكونية"
        },
        {
          "en": "Cannot die by any ordinary means",
          "ar": "لا تموت بأي وسيلة عادية"
        }
      ],
      "origin": {
        "en": "Ajak wanted a god again, so she helped build one, and it sentenced the whole Earth to die. She turned against it and made it see that it was wrong. It undid the damage, ended itself and left its power to her.",
        "ar": "أرادت آجاك إلهًا من جديد، فساعدت على صنع واحد، فحكم على الأرض كلها بالموت. انقلبت عليه وجعلته يدرك خطأه. فأصلح ما أفسده، ثم أنهى نفسه وترك لها قوته."
      },
      "related": [
        {"id": "makkari", "kind": "ally"},
        {"id": "iron-man", "kind": "ally"},
        {"id": "mister-sinister", "kind": "ally"},
        {"id": "the-progenitor", "kind": "enemy"}
      ],
      "titles": [],
      "placement": {
        "below": "devron"
      }
    }
  ],
  "druig": [
    {
      "slug": "prime-eternal",
      "affiliation": [
        "Eternals"
      ],
      "category": "villain",
      "nameEn": "Druig, Prime Eternal",
      "nameAr": "درويغ، الأزلي الأول",
      "image": "/art/druig-prime-eternal.jpg",
      "species": "Eternal",
      "powers": [
        {
          "en": "Rules every Eternal",
          "ar": "يحكم الأزليين جميعًا"
        },
        {
          "en": "Finds a fear and makes it real to you",
          "ar": "يعثر على خوفك ويجعلك تراه حقيقة"
        },
        {
          "en": "Takes over a body by thought",
          "ar": "يسيطر على الأجساد بفكرة"
        },
        {
          "en": "Fire that burns other Eternals",
          "ar": "نار تحرق حتى الأزليين"
        },
        {
          "en": "Moves people and things with his mind",
          "ar": "يحرّك الناس والأشياء بعقله"
        },
        {
          "en": "Lifts twenty-five tons",
          "ar": "يرفع خمسة وعشرين طنًا"
        }
      ],
      "origin": {
        "en": "The Lord of Flames and Nightmares, once a KGB torturer and then the ruler of Vorozheika. He made a deal with Thanos, betrayed him, and was voted leader as his reward. Then he took the Eternals to war with the mutants of Krakoa.",
        "ar": "سيد النيران والكوابيس، كان جلادًا في الاستخبارات السوفيتية ثم حاكمًا لفوروجيكا. عقد صفقة مع ثانوس ثم خانه، فاختير قائدًا مكافأةً له. بعدها قاد الأزليين إلى حرب مع متحولي كراكوا."
      },
      "related": [
        {"id": "ikaris", "kind": "enemy"},
        {"id": "sersi", "kind": "enemy"},
        {"id": "thanos", "kind": "enemy"}
      ],
      "titles": [],
      "placement": {
        "below": "moondragon"
      }
    }
  ],
  "phastos": [
    {
      "slug": "comics",
      "affiliation": [
        "Eternals"
      ],
      "nameEn": "Phastos of the comics",
      "nameAr": "فاستوس في القصص المصوّرة",
      "image": "/art/phastos-comics.jpg",
      "species": "Eternal",
      "powers": [
        {
          "en": "Builds anything the Eternals need",
          "ar": "يصنع كل ما يحتاجه الأزليون"
        },
        {
          "en": "A hammer that fires cosmic energy",
          "ar": "مطرقة تطلق طاقة كونية"
        },
        {
          "en": "Beams that turn solid things to vapour",
          "ar": "أشعة تحوّل الأجسام الصلبة إلى بخار"
        },
        {
          "en": "Found a way to hold Thanos to his orders",
          "ar": "وجد طريقة تُخضع ثانوس لأوامره"
        },
        {
          "en": "Lifts twenty-five tons, and flies",
          "ar": "يرفع خمسة وعشرين طنًا ويطير"
        }
      ],
      "origin": {
        "en": "The Greeks knew him as Hephaestus. He hates violence and forges weapons anyway. When he learned that each Eternal brought back to life costs a human one, he broke the machine that does it, and used Thanos to keep it broken.",
        "ar": "عرفه الإغريق باسم هيفايستوس. يكره العنف ومع ذلك يصنع الأسلحة. وحين علم أن كل أزلي يعود إلى الحياة يكلّف إنسانًا حياته، عطّل الآلة التي تفعل ذلك، واستعان بثانوس كي تبقى معطّلة."
      },
      "related": [
        {"id": "ikaris", "kind": "ally"},
        {"id": "makkari", "kind": "ally"},
        {"id": "ajak", "kind": "ally"}
      ],
      "titles": [],
      "placement": {
        "below": "gwenpool"
      }
    }
  ],
  "kingo": [
    {
      "slug": "what-if",
      "affiliation": [
        "Eternals"
      ],
      "nameEn": "Kingo (What If...?)",
      "nameAr": "كينغو (ماذا لو...؟)",
      "image": "/art/kingo-what-if.jpg",
      "species": "Eternal",
      "powers": [
        {
          "en": "Leads the Eternals as their Prime",
          "ar": "يقود الأزليين بصفته الأزلي الأول"
        },
        {
          "en": "Cosmic energy fired from his hands",
          "ar": "طاقة كونية يطلقها من يديه"
        },
        {
          "en": "Duelled a power-hungry Agatha",
          "ar": "نازل أغاثا المتعطشة للقوة"
        },
        {
          "en": "Dances as well as he fights",
          "ar": "يرقص ببراعة كما يقاتل"
        },
        {
          "en": "Near-immortal",
          "ar": "شبه خالد"
        }
      ],
      "origin": {
        "en": "In a Hollywood where Agatha Harkness is a star, Kingo is made leader of the Eternals and sent to stop her. So he takes a part in her film. They fight through a musical number, and he tries to win her over with what he loves about movies.",
        "ar": "في هوليوود أغاثا هاركنس فيها نجمة، يُعيَّن كينغو قائدًا للأزليين ويُرسل لإيقافها. فيقبل دورًا في فيلمها. يتقاتلان وسط استعراض غنائي، ويحاول أن يكسبها بما يحبه في السينما."
      },
      "related": [
        {"id": "agatha-harkness", "kind": "enemy"},
        {"id": "howard-stark", "kind": "ally"}
      ],
      "titles": [
        "what-if-s3"
      ],
      "placement": {
        "below": "xorn"
      }
    },
    {
      "slug": "comics",
      "affiliation": [
        "Eternals"
      ],
      "nameEn": "Kingo Sunen",
      "nameAr": "كينغو سونين",
      "image": "/art/kingo-comics.jpg",
      "species": "Eternal",
      "powers": [
        {
          "en": "A master samurai swordsman",
          "ar": "ساموراي بارع في السيف"
        },
        {
          "en": "Catches arrows in flight",
          "ar": "يلتقط السهام في الهواء"
        },
        {
          "en": "Leaves his Eternal powers unused in a fight",
          "ar": "لا يستخدم قدراته الأزلية في القتال"
        },
        {
          "en": "Shapes matter into fine machines",
          "ar": "يصوغ المادة آلات دقيقة"
        },
        {
          "en": "Teleports, and does not age",
          "ar": "ينتقل آنيًا ولا يشيخ"
        }
      ],
      "origin": {
        "en": "The Kingo of the comics learned the sword in old Japan and never gave it up. He could throw cosmic fire and will not, because a samurai wins with a blade. Today he is one of Japan's great film stars, and does his own fights.",
        "ar": "تعلّم كينغو القصص المصوّرة فن السيف في اليابان القديمة ولم يتركه قط. يستطيع إطلاق النار الكونية لكنه يأبى، فالساموراي ينتصر بنصله. وهو اليوم من كبار نجوم السينما في اليابان، ويؤدي معاركه بنفسه."
      },
      "related": [
        {"id": "ikaris", "kind": "ally"},
        {"id": "sersi", "kind": "ally"},
        {"id": "thena", "kind": "ally"}
      ],
      "titles": [],
      "placement": {
        "below": "sui-san"
      }
    }
  ],
  "sprite": [
    {
      "slug": "comics",
      "affiliation": [
        "Eternals"
      ],
      "nameEn": "Sprite of the comics",
      "nameAr": "سبرايت في القصص المصوّرة",
      "image": "/art/sprite-comics.jpg",
      "species": "Eternal",
      "powers": [
        {
          "en": "Illusions no sense can tell from real",
          "ar": "أوهام لا تميّزها أي حاسة عن الحقيقة"
        },
        {
          "en": "Erased the memory of every Eternal",
          "ar": "محا ذاكرة الأزليين جميعًا"
        },
        {
          "en": "Transmutes matter almost as well as Sersi",
          "ar": "يحوّل المادة بمهارة تقارب مهارة سيرسي"
        },
        {
          "en": "Flies at the speed of sound",
          "ar": "يطير بسرعة الصوت"
        },
        {
          "en": "Lifts five tons",
          "ar": "يرفع خمسة أطنان"
        },
        {
          "en": "Forever eleven years old",
          "ar": "عمره أحد عشر عامًا إلى الأبد"
        }
      ],
      "origin": {
        "en": "The boy behind Puck and Peter Pan, stuck at eleven for a million years. He stole a sleeping Celestial's power and made all the Eternals forget themselves, so that he could finally grow up. For a while he was even a child star on television.",
        "ar": "الصبي الذي استُوحي منه باك وبيتر بان، ظل في الحادية عشرة مليون عام. سرق قوة سماوي نائم وأنسى الأزليين جميعًا أنفسهم كي يكبر أخيرًا. وصار مدة من الزمن نجمًا صغيرًا على التلفاز."
      },
      "related": [
        {"id": "ikaris", "kind": "enemy"},
        {"id": "tiamut", "kind": "enemy"}
      ],
      "titles": [],
      "placement": {
        "below": "mentor"
      }
    }
  ],
  "rachel-summers": [
    {
      "slug": "phoenix",
      "affiliation": [],
      "category": "hero",
      "nameEn": "Phoenix (Excalibur)",
      "nameAr": "العنقاء (إكسكاليبر)",
      "image": "/art/rachel-phoenix.jpg",
      "species": "Mutant",
      "powers": [
        {
          "en": "The full Phoenix, on tap for years",
          "ar": "العنقاء كاملة بين يديها لسنوات"
        },
        {
          "en": "Burned out Necrom, who tried to drink it",
          "ar": "أحرقت نيكروم حين حاول أن يشرب قوتها"
        },
        {
          "en": "Rearranges matter with a thought",
          "ar": "تعيد ترتيب المادة بفكرة"
        },
        {
          "en": "Flies between the stars unaided",
          "ar": "تطير بين النجوم وحدها"
        },
        {
          "en": "Fought Galactus, who chose to spare her",
          "ar": "قاتلت جالاكتوس، فاختار أن يبقي عليها"
        }
      ],
      "origin": {
        "en": "After she fled the Mojoverse, Rachel helped found Excalibur in Britain with the whole Phoenix Force inside her. She feared it and rarely let it loose. When Necrom tried to take it for himself, she gave him all of it, and he burned.",
        "ar": "بعد فرارها من عالم موجو ساهمت رايتشل في تأسيس إكسكاليبر في بريطانيا وفي داخلها قوة العنقاء كاملة. كانت تخافها ونادرًا ما أطلقتها. وحين أراد نيكروم أن ينتزعها أعطته إياها كلها، فاحترق."
      },
      "related": [
        {"id": "phoenix", "kind": "host"},
        {"id": "captain-britain", "kind": "ally"},
        {"id": "meggan", "kind": "ally"},
        {"id": "nightcrawler", "kind": "ally"},
        {"id": "kitty-pryde", "kind": "ally"}
      ],
      "titles": [],
      "placement": {
        "below": "korvac"
      }
    },
    {
      "slug": "hound",
      "affiliation": [],
      "category": "antivillain",
      "nameEn": "Hound",
      "nameAr": "هاوند",
      "image": "/art/rachel-hound.jpg",
      "species": "Mutant",
      "powers": [
        {
          "en": "Tracks any mutant by the mind",
          "ar": "تتعقّب أي متحول من خلال عقله"
        },
        {
          "en": "Telepathy, on a master's leash",
          "ar": "تخاطر ذهني مقيّد بأمر سيدها"
        },
        {
          "en": "Telekinesis she may not use freely",
          "ar": "تحريك ذهني لا يُسمح لها به إلا بأمر"
        },
        {
          "en": "Turned on the man who trained her",
          "ar": "انقلبت على الرجل الذي درّبها"
        }
      ],
      "origin": {
        "en": "In her own future Rachel was caught as a child, drugged and beaten until she obeyed. Ahab marked her face and used her to find mutants in hiding. She felt every one of them die. The marks are still there, though she usually hides them.",
        "ar": "في مستقبلها هي أُسرت رايتشل طفلة، وخُدّرت وضُربت حتى أطاعت. وسم أهاب وجهها واستخدمها للعثور على المتحولين المختبئين، وشعرت بموت كل واحد منهم. ما زالت العلامات على وجهها، وإن كانت تخفيها عادة."
      },
      "related": [
        {"id": "franklin-richards", "kind": "love"},
        {"id": "kitty-pryde", "kind": "ally"},
        {"id": "wolverine", "kind": "ally"},
        {"id": "sentinels", "kind": "enemy"},
        {"id": "nimrod", "kind": "enemy"}
      ],
      "titles": [],
      "placement": {
        "below": "psylocke"
      }
    },
  ],
  "amadeus-cho": [
    {
      "slug": "brawn",
      "affiliation": [],
      "category": "hero",
      "nameEn": "Brawn",
      "nameAr": "براون",
      "image": "/art/amadeus-brawn.jpg",
      "species": "Gamma mutate",
      "powers": [
        {
          "en": "Hulk strength, turned down to stay in control",
          "ar": "قوة هالك مخفّفة كي يبقى مسيطرًا"
        },
        {
          "en": "Stays Brawn as long as he likes",
          "ar": "يبقى براون ما شاء من الوقت"
        },
        {
          "en": "Leads the Agents of Atlas in the field",
          "ar": "يقود عملاء أطلس في الميدان"
        },
        {
          "en": "Thinks at full speed while he hits",
          "ar": "يفكر بكامل سرعته وهو يضرب"
        },
        {
          "en": "Built his own armour for the worst days",
          "ar": "صنع درعًا لأسوأ الأيام"
        }
      ],
      "origin": {
        "en": "His Hulk had started to win the arguments, so Amadeus gave up part of the strength to be rid of the voice. What was left was smaller, calmer and still green. He took the name Brawn, joined the Champions, then the Agents of Atlas.",
        "ar": "بدأ الهالك في داخله يفوز بالنقاش، فتخلى أماديوس عن جزء من القوة ليتخلص من الصوت. بقي منه ما هو أصغر وأهدأ، وما زال أخضر. اتخذ اسم براون وانضم إلى الأبطال ثم إلى عملاء أطلس."
      },
      "related": [
        {"id": "hulk", "kind": "ally"},
        {"id": "she-hulk", "kind": "ally"},
        {"id": "silk", "kind": "ally"},
        {"id": "shang-chi", "kind": "ally"},
        {"id": "luna-snow", "kind": "ally"}
      ],
      "titles": [],
      "placement": {
        "below": "the-thing"
      }
    },
    {
      "slug": "iron-spider",
      "affiliation": [
        "S.H.I.E.L.D.",
        "New Warriors"
      ],
      "category": "hero",
      "nameEn": "Iron Spider (Ultimate Spider-Man series)",
      "nameAr": "آيرون سبايدر (مسلسل ألتيميت سبايدر مان)",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/0/0b/Iron_Spider_%28Earth-12041%29_002.png/revision/latest?cb=20141124013200",
      "species": "Human",
      "powers": [
        {
          "en": "Stark's Iron Spider armour, flown by a boy",
          "ar": "درع العنكبوت الحديدي من ستارك، ويقوده صبي"
        },
        {
          "en": "Robotic spider legs on his back",
          "ar": "أرجل عنكبوت آلية على ظهره"
        },
        {
          "en": "A genius at thirteen",
          "ar": "عبقري في الثالثة عشرة"
        },
        {
          "en": "The suit answers him better than it did Peter",
          "ar": "تستجيب له البدلة أفضل مما استجابت لبيتر"
        },
        {
          "en": "No powers without the armour",
          "ar": "بلا قوى إن خلع الدرع"
        }
      ],
      "origin": {
        "en": "In the animated series Amadeus is the new boy at school who does everything better than Peter Parker. The Iron Spider armour responds to him at once, and it annoys Peter that he has earned it. He joins S.H.I.E.L.D.'s young heroes.",
        "ar": "في المسلسل الكرتوني أماديوس هو التلميذ الجديد الذي يتفوق على بيتر باركر في كل شيء. يستجيب له درع العنكبوت الحديدي فورًا، ويغيظ بيتر أنه يستحقه. ثم ينضم إلى أبطال شيلد الصغار."
      },
      "related": [
        {"id": "spider-man", "kind": "ally"},
        {"id": "nick-fury", "kind": "ally"},
        {"id": "iron-fist", "kind": "ally"},
        {"id": "luke-cage", "kind": "ally"},
        {"id": "sam-alexander", "kind": "ally"}
      ],
      "titles": [
        "ultimate-spider-man"
      ],
      "placement": {
        "below": "karolina-dean"
      }
    },
  ],
  "luke-cage": [
    {
      "slug": "netflix",
      "affiliation": [
        "Defenders (Netflix)"
      ],
      "category": "hero",
      "nameEn": "Luke Cage (Netflix series)",
      "nameAr": "لوك كيج (مسلسل نتفليكس)",
      "image": "https://static.wikia.nocookie.net/marvelcinematicuniverse/images/1/10/Luke_Cage.PNG/revision/latest?cb=20231026013234",
      "species": "Enhanced human",
      "powers": [
        {
          "en": "Bullets flatten on his skin",
          "ar": "تتفلطح الرصاصات على جلده"
        },
        {
          "en": "Held an explosion inside his two hands",
          "ar": "احتوى انفجارًا بين كفيه"
        },
        {
          "en": "Walks through walls, the hard way",
          "ar": "يعبر الجدران بتحطيمها"
        },
        {
          "en": "A Judas bullet can still hurt him",
          "ar": "رصاصة يهوذا وحدها ما زالت تؤذيه"
        },
        {
          "en": "Harlem's bulletproof man in a hoodie",
          "ar": "رجل هارلم المضاد للرصاص بقلنسوته"
        }
      ],
      "origin": {
        "en": "Carl Lucas was a policeman framed and sent to Seagate, where a doctor's experiment saved him from a beating and left his skin unbreakable. He took a new name and wanted a quiet life in Harlem. Harlem needed something else.",
        "ar": "كان كارل لوكاس شرطيًا لُفّقت له تهمة وسُجن في سيغيت، وهناك أنقذته تجربة طبيب بعد ضرب مبرح وجعلت جلده لا يُخترق. اتخذ اسمًا جديدًا وأراد حياة هادئة في هارلم، لكن هارلم كانت بحاجة إلى شيء آخر."
      },
      "related": [{"id": "claire-temple", "kind": "love"},{"id": "jessica-jones", "kind": "love"},{"id": "misty-knight", "kind": "friend"},{"id": "iron-fist", "kind": "friend"},{"id": "daredevil", "kind": "ally"}],
      "titles": [
        "jessica-jones-s1",
        "luke-cage-s1",
        "the-defenders-s1",
        "luke-cage-s2"
      ],
      "placement": {
        "below": "luke-cage"
      }
    },
    {
      "slug": "power-man",
      "affiliation": [
        "Defenders",
        "Fantastic Four"
      ],
      "category": "hero",
      "nameEn": "Power Man",
      "nameAr": "باور مان",
      "image": "/art/luke-power-man.jpg",
      "species": "Enhanced human",
      "powers": [
        {
          "en": "Skin like steel, straight from Seagate",
          "ar": "جلد كالفولاذ خرج به من سيغيت"
        },
        {
          "en": "Punches through a brick wall",
          "ar": "يخترق جدارًا من الطوب بقبضته"
        },
        {
          "en": "Fights with Iron Fist at his side",
          "ar": "يقاتل وإلى جانبه آيرون فيست"
        },
        {
          "en": "Went to Latveria over 200 dollars",
          "ar": "ذهب إلى لاتفيريا من أجل 200 دولار"
        },
        {
          "en": "Early days: weaker than he became",
          "ar": "في بداياته، وأضعف مما صار إليه"
        }
      ],
      "origin": {
        "en": "The first Luke Cage, from 1972. He walked out of prison with steel-hard skin, a yellow shirt and a chain for a belt, and put up a sign: hero for hire. When Doctor Doom would not pay his bill, he crossed an ocean to collect it.",
        "ar": "لوك كيج الأول من عام 1972. خرج من السجن بجلد كالفولاذ وقميص أصفر وسلسلة بدل الحزام، وعلّق لافتة: بطل للإيجار. وحين رفض الدكتور دووم أن يدفع فاتورته عبر المحيط ليحصّلها."
      },
      "related": [{"id": "claire-temple", "kind": "love"},{"id": "iron-fist", "kind": "friend"},{"id": "misty-knight", "kind": "friend"},{"id": "colleen-wing", "kind": "ally"}],
      "titles": [],
      "placement": {
        "below": "jessica-jones"
      }
    },
  ],
  "jessica-jones": [
    {
      "slug": "jewel",
      "affiliation": [],
      "category": "hero",
      "nameEn": "Jewel",
      "nameAr": "جول",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/c/c9/Jessica_Jones_%28Earth-616%29_from_Alias_Vol_1_25.jpg/revision/latest?cb=20170209070153",
      "species": "Enhanced human",
      "powers": [
        {
          "en": "Flies, though landing is another matter",
          "ar": "تطير، أما الهبوط فأمر آخر"
        },
        {
          "en": "Lifts more than ten tons",
          "ar": "ترفع أكثر من عشرة أطنان"
        },
        {
          "en": "Shrugs off blows that stop others",
          "ar": "تتحمل ضربات توقف غيرها"
        },
        {
          "en": "Jean Grey sealed her mind against the Purple Man",
          "ar": "حصّنت جين غراي عقلها ضد الرجل البنفسجي"
        }
      ],
      "origin": {
        "en": "Before the office and the bottle there was a costume. Jessica dyed her hair pink, called herself Jewel and saved people with a smile. Then the Purple Man took her mind for months. She woke up fighting the Avengers, and she never wore it again.",
        "ar": "قبل المكتب والزجاجة كان هناك زي. صبغت جيسيكا شعرها بالوردي وسمّت نفسها جول وأنقذت الناس بابتسامة. ثم سلبها الرجل البنفسجي إرادتها شهورًا، فأفاقت وهي تقاتل المنتقمين، ولم تلبسه بعدها قط."
      },
      "related": [
        {"id": "kilgrave", "kind": "enemy"},
        {"id": "captain-marvel", "kind": "ally"}
      ],
      "titles": [],
      "placement": {
        "below": "thunderbird"
      }
    },
  ],
  "ms-marvel": [
    {
      "slug": "mcu",
      "affiliation": [],
      "category": "hero",
      "nameEn": "Ms. Marvel (MCU)",
      "nameAr": "مِس مارفل (عالم مارفل السينمائي)",
      "image": "https://static.wikia.nocookie.net/marvelcinematicuniverse/images/2/22/Ms._Marvel_Infobox.png/revision/latest?cb=20261218050557",
      "species": "Mutant",
      "powers": [
        {
          "en": "Makes solid light, and runs across it",
          "ar": "تصنع ضوءًا صلبًا وتركض عليه"
        },
        {
          "en": "Giant fists of light, not of flesh",
          "ar": "قبضات عملاقة من الضوء لا من اللحم"
        },
        {
          "en": "Shields a crowd with one gesture",
          "ar": "تحمي حشدًا بحركة واحدة"
        },
        {
          "en": "Her great-grandmother's bangle woke it",
          "ar": "أيقظه سوار جدتها الكبرى"
        },
        {
          "en": "Swaps places when others use their light",
          "ar": "تتبادل الأماكن مع من يستخدم قوة الضوء معها"
        }
      ],
      "origin": {
        "en": "A Captain Marvel fan from Jersey City who puts on a family bangle for a costume contest and starts making solid light. Her body does not stretch here. Her friend Bruno finds a different answer in her genes: a mutation.",
        "ar": "معجبة بكابتن مارفل من جيرسي سيتي، تضع سوارًا عائليًا في مسابقة أزياء فتبدأ بصنع ضوء صلب. جسدها لا يتمدد هنا. ويجد صديقها برونو في جيناتها تفسيرًا آخر: طفرة."
      },
      "related": [{"id": "muneeba-khan", "kind": "family"},{"id": "yusuf-khan", "kind": "family"},{"id": "captain-marvel", "kind": "mentor"},{"id": "monica-rambeau", "kind": "ally"},{"id": "nick-fury", "kind": "ally"},{"id": "kate-bishop", "kind": "ally"},{"id": "dar-benn", "kind": "enemy"}],
      "titles": [
        "ms-marvel-s1",
        "the-marvels"
      ],
      "placement": {
        "below": "nebula"
      }
    },
  ],
  "mystique": [
    {
      "slug": "films",
      "affiliation": [
        "X-Men",
        "Brotherhood",
        "X-Men: Fox films",
        "Brotherhood: Fox films"
      ],
      "category": "antihero",
      "nameEn": "Mystique (First Class films)",
      "nameAr": "ميستيك (أفلام الدرجة الأولى)",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/8/8c/Raven_Darkh%C3%B6lme_%28Earth-10005%29_from_Dark_Phoenix_%28film%29_001.jpg/revision/latest?cb=20190607040131",
      "species": "Mutant",
      "powers": [
        {
          "en": "Becomes anyone she has seen",
          "ar": "تصير أي شخص رأته"
        },
        {
          "en": "Her blood taught the Sentinels to adapt",
          "ar": "من دمها تعلّم الحُرّاس التكيّف"
        },
        {
          "en": "Knocks out trained guards in seconds",
          "ar": "تُسقط حراسًا مدربين في ثوانٍ"
        },
        {
          "en": "Led the young X-Men in the field",
          "ar": "قادت الإكس مِن الشبان في الميدان"
        }
      ],
      "origin": {
        "en": "Raven broke into the Xavier house as a hungry child, and Charles made her his sister. She spent the films deciding what she owed him, what she owed Erik, and what she owed her own blue face. One shot she did not fire changed the future.",
        "ar": "تسللت ريفن طفلة جائعة إلى بيت آل زافيير، فجعلها تشارلز أختًا له. أمضت الأفلام تقرر ما تدين به له، وما تدين به لإريك، وما تدين به لوجهها الأزرق. ورصاصة لم تطلقها غيّرت المستقبل."
      },
      "related": [
        {"id": "professor-x", "kind": "family"},
        {"id": "beast", "kind": "love"},
        {"id": "magneto", "kind": "ally"},
        {"id": "jean-grey", "kind": "ally"},
        {"id": "bolivar-trask", "kind": "enemy"},
        {"id": "apocalypse", "kind": "enemy"}
      ],
      "titles": [
        "x-men-first-class",
        "x-men-days-of-future-past",
        "x-men-apocalypse",
        "x-men-dark-phoenix"
      ],
      "placement": {
        "below": "kitty-pryde"
      }
    },
    {
      "slug": "age-of-apocalypse",
      "affiliation": [],
      "category": "antihero",
      "nameEn": "Mystique (Age of Apocalypse)",
      "nameAr": "ميستيك (عصر أبوكاليبس)",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/f/f4/Raven_Darkh%C3%B6lme_%28Earth-295%29_from_X-Calibre_Vol_1_2_0001.jpg/revision/latest?cb=20180623044205",
      "species": "Mutant",
      "powers": [
        {
          "en": "Copies a face down to the retina",
          "ar": "تنسخ الوجه حتى شبكية العين"
        },
        {
          "en": "Smuggles refugees past Apocalypse",
          "ar": "تهرّب اللاجئين من تحت عين أبوكاليبس"
        },
        {
          "en": "Holds a base in the ice of Antarctica",
          "ar": "لها قاعدة في جليد القطب الجنوبي"
        },
        {
          "en": "Fights beside her son Nightcrawler",
          "ar": "تقاتل إلى جانب ابنها نايت كرولر"
        }
      ],
      "origin": {
        "en": "In Apocalypse's world the last safe place is Avalon, and the last stop before it is Mystique's. She takes people across for whatever they can pay. The story goes that she drowns the poor ones. It is not true, and she never bothers to say so.",
        "ar": "في عالم أبوكاليبس آخر مكان آمن هو أفالون، وآخر محطة قبله عند ميستيك. تنقل الناس بما يقدرون على دفعه. يُشاع أنها تُغرق الفقراء منهم. ليس ذلك صحيحًا، ولا تكلّف نفسها أن تنفيه."
      },
      "related": [
        {"id": "nightcrawler", "kind": "family"},
        {"id": "destiny", "kind": "ally"},
        {"id": "magneto", "kind": "ally"},
        {"id": "apocalypse", "kind": "enemy"}
      ],
      "titles": [],
      "placement": {
        "below": "mystique"
      }
    },
  ],
  "bishop": [
    {
      "slug": "age-of-apocalypse",
      "affiliation": [
        "X-Men"
      ],
      "category": "hero",
      "nameEn": "Bishop (Age of Apocalypse)",
      "nameAr": "بيشوب (عصر أبوكاليبس)",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/4/4e/Lucas_Bishop_%28Earth-295%29_from_Amazing_X-Men_Vol_1_1_001.jpg/revision/latest?cb=20191221091305",
      "species": "Mutant",
      "powers": [
        {
          "en": "Turns any energy into his own blast",
          "ar": "يحوّل أي طاقة إلى انفجار من صنعه"
        },
        {
          "en": "The only one who remembers the true world",
          "ar": "الوحيد الذي يتذكر العالم الحقيقي"
        },
        {
          "en": "Twenty years at war without a rest",
          "ar": "عشرون عامًا من الحرب بلا راحة"
        },
        {
          "en": "Carried the fix back through time",
          "ar": "حمل الحل عائدًا عبر الزمن"
        }
      ],
      "origin": {
        "en": "When Legion killed Xavier and broke history, Bishop was already out of his own time, so the change missed him. He wandered for twenty years, half mad, telling people that the world was wrong. Magneto was the one who believed him.",
        "ar": "حين قتل ليجن زافيير وكسر التاريخ كان بيشوب خارج زمنه أصلًا، فلم يطله التغيير. تاه عشرين عامًا نصف مجنون، يخبر الناس أن العالم خاطئ. وكان ماغنيتو هو من صدّقه."
      },
      "related": [
        {"id": "magneto", "kind": "ally"},
        {"id": "legion", "kind": "enemy"},
        {"id": "apocalypse", "kind": "enemy"}
      ],
      "titles": [],
      "placement": {
        "above": "mister-negative"
      }
    },
    {
      "slug": "days-of-future-past",
      "affiliation": [],
      "category": "hero",
      "nameEn": "Bishop (Days of Future Past)",
      "nameAr": "بيشوب (أيام المستقبل الماضي)",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/6/61/Lucas_Bishop_%28Earth-41578%29_from_X-Men_Days_of_Future_Past_promotional_0001.jpg/revision/latest?cb=20180719043453",
      "species": "Mutant",
      "powers": [
        {
          "en": "Charges himself from his friends' powers",
          "ar": "يشحن نفسه من قوى رفاقه"
        },
        {
          "en": "Pours it out through his rifle",
          "ar": "ويفرغها من بندقيته"
        },
        {
          "en": "Has died in this war many times",
          "ar": "مات في هذه الحرب مرات كثيرة"
        },
        {
          "en": "Too much energy tears him apart",
          "ar": "الطاقة الزائدة تمزقه"
        }
      ],
      "origin": {
        "en": "One of the last mutants in a future the Sentinels have won. Each time they find his group, Kitty Pryde sends his mind back a few days to warn everyone, and that fight never happens. The last fight is the one they cannot undo.",
        "ar": "من آخر المتحولين في مستقبل انتصر فيه الحُرّاس. كلما عثروا على جماعته أرسلت كيتي برايد وعيه أيامًا إلى الوراء ليحذّر الجميع، فلا تقع تلك المعركة. أما المعركة الأخيرة فلا يمكن محوها."
      },
      "related": [
        {"id": "kitty-pryde", "kind": "ally"},
        {"id": "wolverine", "kind": "ally"},
        {"id": "professor-x", "kind": "ally"},
        {"id": "magneto", "kind": "ally"},
        {"id": "blink", "kind": "ally"},
        {"id": "warpath", "kind": "ally"},
        {"id": "sunspot", "kind": "ally"},
        {"id": "iceman", "kind": "ally"},
        {"id": "colossus", "kind": "ally"},
        {"id": "sentinels", "kind": "enemy"}
      ],
      "titles": [
        "x-men-days-of-future-past"
      ],
      "placement": {
        "below": "azazel"
      }
    },
    {
      "slug": "hope-hunter",
      "affiliation": [],
      "category": "villain",
      "nameEn": "Bishop (Hunter of Hope)",
      "nameAr": "بيشوب (مطارد هوب)",
      "image": "/art/bishop-hope-hunter.jpg",
      "species": "Mutant",
      "powers": [
        {
          "en": "Absorbs energy and fires it back",
          "ar": "يمتص الطاقة ثم يطلقها"
        },
        {
          "en": "A robotic arm that travels through time",
          "ar": "ذراع آلية تسافر عبر الزمن"
        },
        {
          "en": "Hunts one child across the centuries",
          "ar": "يطارد طفلة واحدة عبر القرون"
        },
        {
          "en": "Never stops, whatever it costs",
          "ar": "لا يتوقف مهما كان الثمن"
        }
      ],
      "origin": {
        "en": "Bishop grew up in camps, and believed the first mutant born after M-Day was the one who caused them. So he turned on the X-Men, tried to kill the baby Hope, and chased her and Cable through the future for years.",
        "ar": "نشأ بيشوب في المعسكرات، واعتقد أن أول متحوّلة تولد بعد يوم إم هي السبب فيها. فانقلب على الإكس مِن، وحاول قتل الرضيعة هوب، وطاردها هي وكايبل في المستقبل سنوات."
      },
      "related": [
        {"id": "hope-summers", "kind": "enemy"},
        {"id": "cable", "kind": "enemy"},
        {"id": "professor-x", "kind": "enemy"},
        {"id": "cyclops", "kind": "enemy"}
      ],
      "titles": [],
      "placement": {
        "below": "kaine"
      }
    },
  ],
  "bullseye": [
    {
      "slug": "dark-avengers",
      "affiliation": [],
      "category": "villain",
      "nameEn": "Hawkeye of the Dark Avengers",
      "nameAr": "هوك آي المنتقمين المظلمين",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/0/0c/Dark_Reign_Hawkeye_Vol_1_1_Textless.jpg/revision/latest?cb=20091030195953",
      "species": "Human",
      "powers": [
        {
          "en": "Hawkeye's bow, in a killer's hands",
          "ar": "قوس هوك آي في يد قاتل"
        },
        {
          "en": "Trick arrows on top of perfect aim",
          "ar": "أسهم خادعة فوق تصويب لا يخطئ"
        },
        {
          "en": "Killed the Sentry's wife on orders",
          "ar": "قتل زوجة الحارس (سينتري) بأمر من رئيسه"
        },
        {
          "en": "Smiles for the cameras between murders",
          "ar": "يبتسم للكاميرات بين جريمة وأخرى"
        }
      ],
      "origin": {
        "en": "Norman Osborn needed Avengers the public would trust, so he put Bullseye in Hawkeye's costume. He smiled for the cameras and killed whoever he liked once they were off. During the siege of Asgard, Osborn gave him one more secret job.",
        "ar": "احتاج نورمان أوزبورن إلى منتقمين يثق بهم الناس، فألبس بولزآي زي هوك آي. ابتسم للكاميرات، وقتل من شاء بعد إطفائها. وأثناء حصار أسغارد كلّفه أوزبورن بمهمة سرية أخرى."
      },
      "related": [
        {"id": "green-goblin", "kind": "ally"},
        {"id": "ares", "kind": "ally"},
        {"id": "daken", "kind": "ally"},
        {"id": "sentry", "kind": "ally"},
        {"id": "moonstone", "kind": "ally"},
        {"id": "daredevil", "kind": "enemy"}
      ],
      "titles": [],
      "placement": {
        "above": "echo"
      }
    },
  ],
  "clea": [
    {
      "slug": "disciple",
      "affiliation": [
        "Defenders",
        "Magic"
      ],
      "category": "hero",
      "nameEn": "Clea, Disciple of Doctor Strange",
      "nameAr": "كليا، تلميذة الدكتور سترينج",
      "image": "/art/clea-disciple.jpg",
      "species": "Faltine",
      "powers": [
        {
          "en": "Mystic bolts and shields, still learning",
          "ar": "صواعق ودروع سحرية، وما زالت تتعلم"
        },
        {
          "en": "Defied Dormammu to save a stranger",
          "ar": "تحدّت دورمامو لتنقذ غريبًا"
        },
        {
          "en": "Lost her magic on Earth, and earned it back",
          "ar": "فقدت سحرها على الأرض ثم استعادته"
        },
        {
          "en": "Half Faltine, and does not know its worth",
          "ar": "نصف فالتينية ولا تعرف قيمة ذلك"
        }
      ],
      "origin": {
        "en": "She helped Doctor Strange against her uncle Dormammu before she even knew his name, and was banished for it. On Earth her magic faded, so she began again as his student. Years later she would rule the Dark Dimension. Here she is still practising.",
        "ar": "ساعدت الدكتور سترينج ضد خالها دورمامو قبل أن تعرف اسمه، فنُفيت لأجل ذلك. خبا سحرها على الأرض، فبدأت من جديد تلميذة له. بعد سنوات ستحكم البعد المظلم، أما هنا فما زالت تتمرن."
      },
      "related": [
        {"id": "doctor-strange", "kind": "love"},
        {"id": "dormammu", "kind": "family"},
        {"id": "umar", "kind": "family"},
        {"id": "wong", "kind": "ally"},
        {"id": "mordo", "kind": "enemy"}
      ],
      "titles": [],
      "placement": {
        "below": "wong"
      }
    },
  ],
  "vulcan": [
    {
      "slug": "emperor",
      "affiliation": [
        "Shi'ar"
      ],
      "category": "villain",
      "nameEn": "Emperor Vulcan",
      "nameAr": "الإمبراطور فولكان",
      "image": "/art/vulcan-emperor.jpg",
      "species": "Mutant",
      "powers": [
        {
          "en": "Rules the whole Shi'ar Empire",
          "ar": "يحكم إمبراطورية الشيعار كلها"
        },
        {
          "en": "Beat Gladiator in single combat",
          "ar": "هزم غلاديتور في نزال فردي"
        },
        {
          "en": "Fought Black Bolt to the end of a bomb",
          "ar": "قاتل بلاك بولت حتى انفجار القنبلة"
        },
        {
          "en": "Eats energy and gives it back larger",
          "ar": "يلتهم الطاقة ويعيدها أكبر"
        },
        {
          "en": "Sends fleets as well as fire",
          "ar": "يرسل الأساطيل كما يرسل النار"
        }
      ],
      "origin": {
        "en": "He killed the emperor who had ruined his family, married Deathbird and kept the throne for himself. Then he declared war on the Kree. It ended with him and Black Bolt trading blows beside a bomb that tore a hole in space.",
        "ar": "قتل الإمبراطور الذي دمّر عائلته، وتزوج ديثبيرد واحتفظ بالعرش لنفسه، ثم أعلن الحرب على الكري. وانتهت الحرب به وببلاك بولت يتبادلان الضربات قرب قنبلة شقّت الفضاء."
      },
      "related": [
        {"id": "deathbird", "kind": "love"},
        {"id": "cyclops", "kind": "family"},
        {"id": "corsair", "kind": "family"},
        {"id": "gladiator", "kind": "ally"},
        {"id": "lilandra", "kind": "enemy"},
        {"id": "havok", "kind": "enemy"},
        {"id": "black-bolt", "kind": "enemy"}
      ],
      "titles": [],
      "placement": {
        "below": "black-bolt"
      }
    },
  ],
  "absorbing-man": [
    {
      "slug": "greithoth",
      "affiliation": [],
      "category": "villain",
      "nameEn": "Greithoth, Breaker of Wills",
      "nameAr": "غرايثوث كاسر الإرادات",
      "image": "/art/greithoth.jpg",
      "species": "Mutate",
      "powers": [
        {
          "en": "A hammer from Asgard's god of fear",
          "ar": "مطرقة من إله الخوف الأسغاردي"
        },
        {
          "en": "Lifts around a hundred tons",
          "ar": "يرفع نحو مئة طن"
        },
        {
          "en": "Turns into the enchanted metal itself",
          "ar": "يتحول إلى المعدن المسحور نفسه"
        },
        {
          "en": "Tore through Dubai on his way",
          "ar": "شق طريقه عبر دبي"
        },
        {
          "en": "Led by the hammer, not by himself",
          "ar": "المطرقة تقوده لا هو"
        }
      ],
      "origin": {
        "en": "When the Serpent woke, his hammers fell to Earth and chose their carriers. One chose Carl Creel, who had always wanted to be worth choosing. The rune on it had a name, Greithoth, and for as long as the war lasted, so did he.",
        "ar": "حين استيقظ الثعبان سقطت مطارقه على الأرض واختارت حامليها. اختارت إحداها كارل كريل، الذي تمنى دائمًا أن يُختار. كان للرمز المنقوش عليها اسم، غرايثوث، وظل الاسم اسمه ما دامت الحرب."
      },
      "related": [
        {"id": "titania", "kind": "love"},
        {"id": "the-serpent", "kind": "ally"},
        {"id": "thor", "kind": "enemy"}
      ],
      "titles": [],
      "placement": {
        "above": "the-ancient-one"
      }
    },
    {
      "slug": "mcu",
      "affiliation": [],
      "category": "antivillain",
      "nameEn": "Absorbing Man (Agents of S.H.I.E.L.D.)",
      "nameAr": "أبزوربنغ مان (عملاء شيلد)",
      "image": "https://static.wikia.nocookie.net/marvelcinematicuniverse/images/4/46/Absorbing_Man_Infobox.png/revision/latest?cb=20200417110655",
      "species": "Mutate",
      "powers": [
        {
          "en": "Becomes steel, glass or rubber by touch",
          "ar": "يصير فولاذًا أو زجاجًا أو مطاطًا باللمس"
        },
        {
          "en": "Swings a ball and chain through a car",
          "ar": "يحطم سيارة بكرة وسلسلة"
        },
        {
          "en": "Hard to hurt once he has changed",
          "ar": "يصعب إيذاؤه بعد أن يتحول"
        },
        {
          "en": "Changed sides, and joined the army",
          "ar": "بدّل صفه وانضم إلى الجيش"
        }
      ],
      "origin": {
        "en": "A boxer with a secret he used in the ring. Hydra found him, broke him and pointed him at S.H.I.E.L.D. The army later gave him a cleaner job beside General Talbot, and he turned out to like being on the right side.",
        "ar": "ملاكم له سر استخدمه في الحلبة. عثرت عليه هايدرا وحطمته ووجهته نحو شيلد. ثم منحه الجيش عملًا أنظف إلى جانب الجنرال تالبوت، واكتشف أنه يحب الوقوف في الصف الصحيح."
      },
      "related": [
        {"id": "phil-coulson", "kind": "enemy"},
        {"id": "quake", "kind": "enemy"}
      ],
      "titles": [],
      "placement": {
        "below": "gamora"
      }
    },
  ],
  "quentin-quire": [
    {
      "slug": "phoenix",
      "affiliation": [],
      "category": "antihero",
      "nameEn": "Quentin Quire, the Phoenix",
      "nameAr": "كوينتن كواير، العنقاء",
      "image": "/art/quire-phoenix.jpg",
      "species": "Mutant",
      "powers": [
        {
          "en": "A piece of the Phoenix, and all his nerve",
          "ar": "قبس من العنقاء، ومعه كل جرأته"
        },
        {
          "en": "Stood with Thor against the Shi'ar gods",
          "ar": "وقف مع ثور ضد آلهة الشيعار"
        },
        {
          "en": "Fire that mind and matter both obey",
          "ar": "نار يطيعها العقل والمادة معًا"
        },
        {
          "en": "Spent the last of it to cure Jubilee",
          "ar": "أنفق آخرها ليشفي جوبيلي"
        }
      ],
      "origin": {
        "en": "He had seen himself as the Phoenix in a possible future and always assumed it was owed to him. When Shi'ar gods put Jane Foster's Thor on trial, the Phoenix came and he took it. Later he had one spark left, and he used it to give Jubilee her life back.",
        "ar": "رأى نفسه عنقاء في مستقبل محتمل، وظن دائمًا أنها حق له. وحين حاكمت آلهة الشيعار جين فوستر، ثور، جاءت العنقاء فأخذها. ثم لم تبقَ معه إلا شرارة، فأعاد بها إلى جوبيلي حياتها."
      },
      "related": [
        {"id": "phoenix", "kind": "host"},
        {"id": "jane-foster", "kind": "ally"},
        {"id": "gladiator", "kind": "enemy"}
      ],
      "titles": [],
      "placement": {
        "below": "jean-grey"
      }
    },
  ],
  "sunfire": [
    {
      "slug": "age-of-apocalypse",
      "affiliation": [
        "X-Men"
      ],
      "category": "hero",
      "nameEn": "Sunfire (Age of Apocalypse)",
      "nameAr": "سَنفاير (عصر أبوكاليبس)",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/2/2f/Shiro_Yoshida_%28Earth-295%29_from_Uncanny_X-Force_Vol_1_17_0001.jpg/revision/latest?cb=20111109180408",
      "species": "Mutant",
      "powers": [
        {
          "en": "Always burning; he cannot put it out",
          "ar": "يحترق دائمًا ولا يستطيع أن يطفئ نفسه"
        },
        {
          "en": "Once went off like a nuclear bomb",
          "ar": "انفجر مرة كقنبلة نووية"
        },
        {
          "en": "Wiped out most of an army of Infinites",
          "ar": "أباد معظم جيش من الإنفينيت"
        },
        {
          "en": "Flies as a living flame",
          "ar": "يطير لهبًا حيًا"
        }
      ],
      "origin": {
        "en": "Apocalypse burned Japan while Sunfire was away, and he came home to the fires. He attacked alone and exploded, and it saved a few people. What was left could never stop burning. The X-Men took it in and gave it back its name.",
        "ar": "أحرق أبوكاليبس اليابان وسَنفاير غائب، فعاد إلى وطن مشتعل. هاجم وحده وانفجر، فأنقذ ذلك قلة من الناس. وما بقي منه لم يعد يكف عن الاحتراق. آواه الإكس مِن وأعادوا إليه اسمه."
      },
      "related": [{"id": "magneto", "kind": "ally"},{"id": "blink", "kind": "ally"},{"id": "sabretooth", "kind": "ally"},{"id": "morph", "kind": "ally"},{"id": "apocalypse", "kind": "enemy"},{"id": "silver-samurai", "kind": "family"}],
      "titles": [],
      "placement": {
        "above": "cyclops"
      }
    },
  ],
  "blob": [
    {
      "slug": "age-of-apocalypse",
      "affiliation": [
        "Brotherhood"
      ],
      "category": "villain",
      "nameEn": "Blob (Age of Apocalypse)",
      "nameAr": "بلوب (عصر أبوكاليبس)",
      "image": "/art/blob-age-of-apocalypse.jpg",
      "species": "Mutant",
      "powers": [
        {
          "en": "Immovable, and now fast as well",
          "ar": "لا يُزحزح، وصار سريعًا أيضًا"
        },
        {
          "en": "Knocks a whole team flat with gravity",
          "ar": "يطرح فريقًا كاملًا بالجاذبية"
        },
        {
          "en": "Only a full blast from Cyclops stopped him",
          "ar": "لم توقفه إلا ضربة كاملة من سايكلوبس"
        },
        {
          "en": "Eats the people he beats",
          "ar": "يأكل من يهزمهم"
        }
      ],
      "origin": {
        "en": "The Dark Beast's experiments made this Blob faster and much crueller. X-Force met him in the ruins of his world, and he followed them home to theirs. It is the version of Fred Dukes that Nightcrawler could not forgive.",
        "ar": "جعلته تجارب الوحش المظلم أسرع وأقسى بكثير. التقته إكس فورس في أنقاض عالمه، فتبعها إلى عالمها. وهو نسخة فريد ديوكس التي لم يستطع نايت كرولر أن يغفر لها."
      },
      "related": [
        {"id": "wolverine", "kind": "enemy"},
        {"id": "psylocke", "kind": "enemy"},
        {"id": "deadpool", "kind": "enemy"},
        {"id": "fantomex", "kind": "enemy"}
      ],
      "titles": [],
      "placement": {
        "below": "rhino"
      }
    },
  ],
  "morph": [
    {
      "slug": "age-of-apocalypse",
      "affiliation": [
        "X-Men"
      ],
      "category": "hero",
      "nameEn": "Morph (Age of Apocalypse)",
      "nameAr": "مورف (عصر أبوكاليبس)",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/8/81/Kevin_Sidney_%28Earth-295%29_from_X-Men_of_Apocalypse_Alpha_Vol_1_1_001.jpg/revision/latest?cb=20251101221244",
      "species": "Mutant",
      "powers": [
        {
          "en": "Grows as large as a whale",
          "ar": "يكبر حتى حجم الحوت"
        },
        {
          "en": "The bigger the shape, the stronger he is",
          "ar": "كلما كبر شكله زادت قوته"
        },
        {
          "en": "Fooled a frightened Blink as Sabretooth",
          "ar": "تنكّر بهيئة سيبرتوث ليدفع بلينك إلى المساعدة"
        },
        {
          "en": "Jokes in the worst place on Earth",
          "ar": "يمزح في أسوأ مكان على الأرض"
        }
      ],
      "origin": {
        "en": "In the regular comics he was the Changeling, who died early. In this ruined world he lived, joined Magneto's X-Men and became the one who could still make them laugh. The 1992 animated series had already brought him back as Morph, and the name stayed.",
        "ar": "في القصص الأصلية كان اسمه تشينجلينغ ومات مبكرًا. أما في هذا العالم المدمّر فعاش وانضم إلى إكس مِن ماغنيتو، وصار الوحيد القادر على إضحاكهم. وكان مسلسل 1992 الكرتوني قد أعاده باسم مورف، فبقي الاسم."
      },
      "related": [
        {"id": "magneto", "kind": "ally"},
        {"id": "sabretooth", "kind": "ally"},
        {"id": "blink", "kind": "ally"},
        {"id": "sunfire", "kind": "ally"},
        {"id": "rogue", "kind": "ally"},
        {"id": "apocalypse", "kind": "enemy"}
      ],
      "titles": [],
      "placement": {
        "below": "prodigy"
      }
    },
    {
      "slug": "exiles",
      "affiliation": [
        "X-Men",
        "Avengers",
        "New Mutants"
      ],
      "category": "hero",
      "nameEn": "Morph (Exiles)",
      "nameAr": "مورف (المنفيون)",
      "image": "/art/morph-exiles.jpg",
      "species": "Mutant",
      "powers": [
        {
          "en": "Made of unstable molecules, all of him",
          "ar": "جسده كله من جزيئات غير مستقرة"
        },
        {
          "en": "Punches, blades and wings from one arm",
          "ar": "قبضات وشفرات وأجنحة من ذراع واحدة"
        },
        {
          "en": "Glides at forty miles an hour",
          "ar": "ينزلق في الهواء بسرعة 64 كيلومترًا في الساعة"
        },
        {
          "en": "Served with both the X-Men and the Avengers",
          "ar": "خدم مع الإكس مِن ومع المنتقمين"
        },
        {
          "en": "Hopped worlds to mend broken ones",
          "ar": "تنقّل بين العوالم ليصلح المكسور منها"
        }
      ],
      "origin": {
        "en": "Pulled out of his own timeline and told that he could go home once enough other worlds were fixed. Morph went along with the Exiles for longer than anyone. He hid how much he missed his mother behind a very long supply of jokes.",
        "ar": "اقتُلع من خطه الزمني وقيل له إنه سيعود حين يُصلح ما يكفي من العوالم الأخرى. بقي مورف مع المنفيين أطول من غيره، وأخفى شوقه إلى أمه خلف مخزون لا ينفد من النكات."
      },
      "related": [
        {"id": "blink", "kind": "ally"},
        {"id": "sabretooth", "kind": "ally"},
        {"id": "nocturne", "kind": "ally"},
        {"id": "mimic", "kind": "ally"},
        {"id": "thunderbird", "kind": "ally"},
        {"id": "beak", "kind": "ally"},
        {"id": "longshot", "kind": "ally"},
        {"id": "hyperion", "kind": "enemy"}
      ],
      "titles": [],
      "placement": {
        "above": "mystique"
      }
    },
  ],
  "madelyne-pryor": [
    {
      "slug": "red-queen",
      "affiliation": [],
      "category": "villain",
      "nameEn": "The Red Queen",
      "nameAr": "الملكة الحمراء",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/4/45/Uncanny_X-Men_Vol_1_511_Textless.jpg/revision/latest?cb=20090610021153",
      "species": "Psychic entity",
      "powers": [
        {
          "en": "A mind with no body to hurt",
          "ar": "عقل بلا جسد يمكن إيذاؤه"
        },
        {
          "en": "Telepathy on Jean Grey's level",
          "ar": "تخاطر ذهني بمستوى جين غراي"
        },
        {
          "en": "Leads the Sisterhood of Mutants",
          "ar": "تقود أخوية المتحولات"
        },
        {
          "en": "Swapped Psylocke's body for the old one",
          "ar": "بدّلت جسد سايلوك بجسدها القديم"
        },
        {
          "en": "Fades without a body to live in",
          "ar": "تتلاشى إن لم تجد جسدًا تسكنه"
        }
      ],
      "origin": {
        "en": "Madelyne came back as a ghost who wanted a body, and only one would hold her: Jean Grey's. She gathered a Sisterhood and robbed the grave. The body she took was not Jean's, because the X-Men had switched the two, and she came apart inside it.",
        "ar": "عادت مادلين شبحًا يريد جسدًا، ولا جسد يحتملها إلا جسد جين غراي. جمعت أخوية ونبشت القبر. لكن الجسد الذي أخذته لم يكن جسد جين، فقد بدّله الإكس مِن بغيره، فتفككت بداخله."
      },
      "related": [
        {"id": "jean-grey", "kind": "variant"},
        {"id": "cyclops", "kind": "love"},
        {"id": "lady-deathstrike", "kind": "ally"},
        {"id": "spiral", "kind": "ally"},
        {"id": "emma-frost", "kind": "enemy"}
      ],
      "titles": [],
      "placement": {
        "below": "the-trader"
      }
    },
  ],
  "multiple-man": [
    {
      "slug": "emperor-prime",
      "affiliation": [],
      "category": "villain",
      "nameEn": "Emperor Prime",
      "nameAr": "الإمبراطور برايم",
      "image": "/art/emperor-prime.jpg",
      "species": "Mutant",
      "powers": [
        {
          "en": "Polices a whole country with himself",
          "ar": "يحرس دولة كاملة بنفسه المكررة"
        },
        {
          "en": "Killed most of its superheroes",
          "ar": "قتل معظم أبطالها الخارقين"
        },
        {
          "en": "A dupe who makes dupes of his own",
          "ar": "نسخة تصنع نسخًا منها"
        },
        {
          "en": "Gave his copies other heroes' powers",
          "ar": "منح نسخه قوى أبطال آخرين"
        }
      ],
      "origin": {
        "en": "One of Madrox's duplicates carried only the worst of him, and locked itself in a bunker on Muir Island. It outlived the original, found a serum to become the real one, stole a time device, and took a future for itself.",
        "ar": "حملت إحدى نسخ مادروكس أسوأ ما فيه وحده، فأغلقت على نفسها ملجأ في جزيرة موير. عاشت بعد موت الأصل، ووجدت مصلًا يجعلها هي الأصل، وسرقت جهازًا زمنيًا واستولت على مستقبل كامل."
      },
      "related": [],
      "titles": [],
      "placement": {
        "above": "fantomex"
      }
    },
  ],
  "kaine": [
    {
      "slug": "the-other",
      "affiliation": [],
      "category": "antihero",
      "nameEn": "Kaine, the Other",
      "nameAr": "كين، الآخر",
      "image": "/art/kaine-the-other.jpg",
      "species": "Clone",
      "powers": [
        {
          "en": "Died, and hatched again",
          "ar": "مات ثم خرج من شرنقة"
        },
        {
          "en": "Stronger and faster than before",
          "ar": "أقوى وأسرع من ذي قبل"
        },
        {
          "en": "Six red eyes and stingers in his arms",
          "ar": "ست عيون حمراء وإبر في ذراعيه"
        },
        {
          "en": "Speaks to spiders",
          "ar": "يخاطب العناكب"
        },
        {
          "en": "The monster in him wants to drive",
          "ar": "الوحش في داخله يريد القيادة"
        }
      ],
      "origin": {
        "en": "Beaten to death in Houston, Kaine was offered the same bargain that Peter Parker once took. He did not refuse the beast. He came back whole, with the Other awake inside him and very little patience.",
        "ar": "ضُرب كين حتى الموت في هيوستن، وعُرضت عليه الصفقة نفسها التي عُرضت يومًا على بيتر باركر. لم يرفض الوحش. عاد سليمًا، والآخر مستيقظ في داخله بقليل من الصبر."
      },
      "related": [
        {"id": "spider-man", "kind": "variant"},
        {"id": "ben-reilly", "kind": "variant"},
        {"id": "kraven", "kind": "enemy"}
      ],
      "titles": [],
      "placement": {
        "below": "daken"
      }
    },
    {
      "slug": "clone-saga",
      "affiliation": [],
      "category": "villain",
      "nameEn": "Kaine (The Clone Saga)",
      "nameAr": "كين (ملحمة النسخ)",
      "image": "/art/kaine-assassin.jpg",
      "species": "Clone",
      "powers": [
        {
          "en": "Burns his handprint into faces",
          "ar": "يحرق بصمة كفه في الوجوه"
        },
        {
          "en": "Stronger than Peter, and falling apart",
          "ar": "أقوى من بيتر، وجسده يتفكك"
        },
        {
          "en": "Broke Doctor Octopus's neck",
          "ar": "كسر عنق دكتور أوكتوبوس"
        },
        {
          "en": "Sees flashes of what is coming",
          "ar": "يرى ومضات مما سيأتي"
        }
      ],
      "origin": {
        "en": "The Jackal's first clone of Peter Parker that lived, and it did not live well. Scarred and dying slowly, he hunted Ben Reilly for having the face he had lost. He protected Peter from a distance, and framed him for murder too.",
        "ar": "أول نسخة عاشت من نسخ جاكال لبيتر باركر، ولم تعش بخير. مشوّهًا يموت ببطء، طارد بن رايلي لأنه يملك الوجه الذي فقده. حمى بيتر من بعيد، ووُجّهت إلى بيتر تهمة جرائمه أيضًا."
      },
      "related": [{"id": "spider-man", "kind": "variant"},{"id": "jackal", "kind": "creator"},{"id": "ben-reilly", "kind": "enemy"},{"id": "doctor-octopus", "kind": "enemy"}],
      "titles": [],
      "placement": {
        "below": "spider-uk"
      }
    },
  ],
  "dylan-brock": [
    {
      "slug": "codex",
      "affiliation": [
        "Symbiotes"
      ],
      "category": "villain",
      "nameEn": "Codex",
      "nameAr": "كوديكس",
      "image": "/art/dylan-codex.jpg",
      "species": "Symbiote",
      "powers": [
        {
          "en": "One mind for a whole nation of symbiotes",
          "ar": "عقل واحد لأمة من السيمبيوت"
        },
        {
          "en": "Overran the United States",
          "ar": "اجتاح الولايات المتحدة"
        },
        {
          "en": "Killed a president and an army of heroes",
          "ar": "قتل رئيسًا وجيشًا من الأبطال"
        },
        {
          "en": "Fire and sound mean nothing to him",
          "ar": "لا تعنيه النار ولا الصوت"
        },
        {
          "en": "Knull's servant, with Knull's gifts",
          "ar": "خادم كنول، وله هباته"
        }
      ],
      "origin": {
        "en": "On another Earth Dylan was a kind boy until Knull spoke to him. He tore off a piece of his own mother's symbiote and grew it into an army. When the Dylan of our world came through a door by accident, he met what he could have been.",
        "ar": "على أرض أخرى كان ديلان طفلًا طيبًا حتى كلّمه كنول. مزّق قطعة من سيمبيوت أمه وربّاها حتى صارت جيشًا. وحين عبر ديلان عالمنا بابًا بالخطأ قابل ما كان يمكن أن يصير إليه."
      },
      "related": [
        {"id": "venom", "kind": "family"},
        {"id": "knull", "kind": "ally"}
      ],
      "titles": [],
      "placement": {
        "above": "black-bolt"
      }
    },
    {
      "slug": "venom",
      "affiliation": [
        "Symbiotes"
      ],
      "category": "hero",
      "nameEn": "Venom (Dylan Brock)",
      "nameAr": "فينوم (ديلان بروك)",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/9/99/Dylan_Brock_%28Earth-616%29_and_Venom_%28Symbiote%29_%28Earth-616%29_from_Venom_Vol_5_1_001.jpg/revision/latest?cb=20241103003925",
      "species": "Symbiote host",
      "powers": [
        {
          "en": "The Venom suit, bonded to a boy it raised",
          "ar": "بدلة فينوم ملتحمة بصبي ربّته"
        },
        {
          "en": "Commands other symbiotes while wearing it",
          "ar": "يأمر غيرها من السيمبيوت وهو يرتديها"
        },
        {
          "en": "Strength past Spider-Man's",
          "ar": "قوة تفوق قوة سبايدر مان"
        },
        {
          "en": "No spider-sense ever sees it coming",
          "ar": "لا تستشعره حاسة العنكبوت أبدًا"
        }
      ],
      "origin": {
        "en": "His father became the King in Black and left for the stars, and Dylan was a teenager alone with Venom. Then his father was gone altogether, and men came for the boy. The suit went where it was needed. They are still learning who is in charge.",
        "ar": "صار أبوه الملك في السواد ورحل إلى النجوم، وبقي ديلان مراهقًا وحيدًا مع فينوم. ثم غاب أبوه تمامًا وجاء رجال في طلب الصبي، فذهبت البدلة حيث يحتاجها. وما زالا يتعلمان من القائد."
      },
      "related": [{"id": "venom", "kind": "family"},{"id": "venom", "kind": "host"},{"id": "normie-osborn", "kind": "ally"},{"id": "spider-man", "kind": "ally"},{"id": "carnage", "kind": "enemy"}],
      "titles": [],
      "placement": {
        "above": "carnage"
      }
    },
  ],
  "j-jonah-jameson": [
    {
      "slug": "raimi",
      "affiliation": [
        "Daily Bugle"
      ],
      "category": "supporting",
      "nameEn": "J. Jonah Jameson (Raimi films)",
      "nameAr": "ج. جونا جيمسون (أفلام رايمي)",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/e/e8/John_Jonah_Jameson_%28Earth-96283%29_from_Spider-Man_3_%28film%29_001.png/revision/latest?cb=20190701113104",
      "species": "Human",
      "powers": [
        {
          "en": "Would not give Peter up to the Goblin",
          "ar": "رفض أن يسلّم بيتر للغوبلن"
        },
        {
          "en": "Fires and rehires a man in one breath",
          "ar": "يطرد الرجل ويعيده في نفس واحد"
        },
        {
          "en": "Names the villains before anyone else",
          "ar": "يسمّي الأشرار قبل غيره"
        },
        {
          "en": "Laughs once, and everyone remembers it",
          "ar": "ضحك مرة، ولم ينسها أحد"
        }
      ],
      "origin": {
        "en": "J.K. Simmons with a cigar and a flat-top, running the Bugle at twice normal speed. He underpays Peter Parker and calls his hero a menace. With the Green Goblin's hand around his throat he lies to protect the photographer, and never mentions it.",
        "ar": "جيه كيه سيمونز بسيجار وشعر مسطّح، يدير البيوغل بضعف السرعة الطبيعية. يبخس بيتر باركر أجره ويصف بطله بالخطر. لكنه كذب ليحمي المصوّر ويد الغرين غوبلن حول عنقه، ولم يذكر ذلك قط."
      },
      "related": [
        {"id": "man-wolf", "kind": "family"},
        {"id": "robbie-robertson", "kind": "ally"},
        {"id": "betty-brant", "kind": "ally"},
        {"id": "spider-man-tobey", "kind": "enemy"},
        {"id": "green-goblin", "kind": "enemy"}
      ],
      "titles": [
        "spider-man",
        "spider-man-2",
        "spider-man-3"
      ],
      "placement": {
        "below": "j-jonah-jameson"
      }
    },
    {
      "slug": "mcu",
      "affiliation": [
        "Daily Bugle"
      ],
      "category": "supporting",
      "nameEn": "J. Jonah Jameson (TheDailyBugle.net)",
      "nameAr": "ج. جونا جيمسون (TheDailyBugle.net)",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/3/35/John_Jonah_Jameson_%28Earth-199999%29_from_Spider-Man_Far_From_Home_003.png/revision/latest?cb=20191021052521",
      "species": "Human",
      "powers": [
        {
          "en": "Told the world who Spider-Man is",
          "ar": "أخبر العالم من يكون سبايدر مان"
        },
        {
          "en": "Shouts at millions from a small studio",
          "ar": "يصرخ في الملايين من استوديو صغير"
        },
        {
          "en": "Sells supplements between accusations",
          "ar": "يبيع المكملات بين اتهام وآخر"
        },
        {
          "en": "Turns a city against a boy",
          "ar": "يقلب مدينة على صبي"
        }
      ],
      "origin": {
        "en": "The same face and the same grudge, but no newspaper. This Jameson runs a website and a very loud broadcast. He is the one who plays Mysterio's last video, and one minute later Peter Parker has no secret left.",
        "ar": "الوجه نفسه والحقد نفسه، لكن بلا جريدة. يدير جيمسون هذا موقعًا وبثًا صاخبًا جدًا. وهو من عرض مقطع ميستيريو الأخير، وبعد دقيقة لم يبقَ لبيتر باركر سر."
      },
      "related": [
        {"id": "mysterio", "kind": "ally"},
        {"id": "spider-man-tom", "kind": "enemy"}
      ],
      "titles": [
        "spider-man-far-from-home",
        "spider-man-no-way-home"
      ],
      "placement": {
        "below": "michelle-jones"
      }
    },
  ],
  "havok": [
    {
      "slug": "films",
      "affiliation": [
        "X-Men",
        "X-Men: Fox films"
      ],
      "nameEn": "Havok (X-Men films)",
      "nameAr": "هافوك (أفلام إكس مِن)",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/b/b9/Alexander_Summers_%28Earth-10005%29_from_Xmen_Apocalypse_001.png/revision/latest?cb=20160520032047",
      "species": "Mutant",
      "powers": [
        {
          "en": "Throws rings of burning energy",
          "ar": "يطلق حلقات من طاقة حارقة"
        },
        {
          "en": "They cut a metal statue in half",
          "ar": "شطرت تمثالًا معدنيًا"
        },
        {
          "en": "Has to spin his body to let them go",
          "ar": "يدور بجسده كي يطلقها"
        },
        {
          "en": "A suit by Hank turns them into one beam",
          "ar": "بذلة صنعها هانك تجمعها في شعاع واحد"
        },
        {
          "en": "Hard to aim without it",
          "ar": "يصعب عليه التصويب من دونها"
        }
      ],
      "origin": {
        "en": "Charles and Erik found him in a prison cell in 1962, the only inmate who liked solitary: nobody gets hurt there. He joins their first team, serves as a soldier after it, and here he is Scott's older brother.",
        "ar": "عثر عليه تشارلز وإيريك في زنزانة عام 1962، وكان السجين الوحيد الذي يحب الحبس الانفرادي، فهناك لا يؤذي أحدًا. انضم إلى فريقهما الأول، ثم خدم جنديًا، وهو هنا الأخ الأكبر لسكوت."
      },
      "titles": [
        "x-men-first-class",
        "x-men-days-of-future-past",
        "x-men-apocalypse"
      ],
      "placement": {
        "below": "chamber"
      },
      "related": [{"id": "cyclops", "kind": "family"},{"id": "professor-x", "kind": "ally"},{"id": "beast", "kind": "ally"},{"id": "corsair", "kind": "family"}]
    },
    {
      "slug": "age-of-apocalypse",
      "affiliation": [],
      "category": "villain",
      "nameEn": "Havok (Age of Apocalypse)",
      "nameAr": "هافوك (عصر أبوكاليبس)",
      "image": "/art/havok-age-of-apocalypse.jpg",
      "species": "Mutant",
      "powers": [
        {
          "en": "Plasma blasts from his hands",
          "ar": "قذائف بلازما من يديه"
        },
        {
          "en": "A Prelate of the Elite Mutant Force",
          "ar": "قائد في قوة النخبة من المتحوّلين"
        },
        {
          "en": "Runs Sinister's breeding pens",
          "ar": "يحرس حظائر سينيستر"
        },
        {
          "en": "Immune to his brother's blasts",
          "ar": "محصّن من أشعة أخيه"
        },
        {
          "en": "Jealousy makes him careless",
          "ar": "تجعله الغيرة متهوّرًا"
        }
      ],
      "origin": {
        "en": "Mister Sinister raised both Summers boys and only ever praised Scott. In Apocalypse's America Alex hunts his own people for a living, and wants one thing more than rank: to see his brother fall (Factor-X, 1995).",
        "ar": "ربّى مستر سينيستر الأخوين سامرز، ولم يمدح يومًا إلا سكوت. في أمريكا أبوكاليبس يطارد أليكس أبناء جنسه، ويريد شيئًا واحدًا أكثر من الرتبة: أن يرى أخاه يسقط (Factor-X، 1995)."
      },
      "titles": [],
      "placement": {
        "below": "sunfire"
      },
      "related": [{"id": "mister-sinister", "kind": "family"},{"id": "apocalypse", "kind": "ally"},{"id": "cyclops", "kind": "enemy"},{"id": "cyclops", "kind": "family"},{"id": "beast", "kind": "ally"},{"id": "corsair", "kind": "family"}]
    },
    {
      "slug": "ultimate",
      "affiliation": [],
      "nameEn": "Ultimate Havok",
      "nameAr": "ألتيميت هافوك",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/9/93/Ultimate_Comics_X-Men_Vol_1_12_Textless.jpg/revision/latest?cb=20120221194323",
      "species": "Mutant",
      "powers": [
        {
          "en": "Drinks in starlight, X-rays and gamma",
          "ar": "يمتص ضوء النجوم والأشعة السينية وغاما"
        },
        {
          "en": "Plasma waves that melt what they touch",
          "ar": "موجات بلازما تذيب ما تلمسه"
        },
        {
          "en": "Bursts that shatter by moving the air",
          "ar": "دفعات تحطّم الأشياء بضغط الهواء"
        },
        {
          "en": "Rides a blast into the sky",
          "ar": "يندفع في السماء بقوة انفجاره"
        },
        {
          "en": "Immune to Cyclops, and he to him",
          "ar": "لا تؤذيه أشعة سايكلوبس ولا تؤذيها طاقته"
        }
      ],
      "origin": {
        "en": "Field leader of Emma Frost's Academy of Tomorrow, Polaris's boyfriend, and at odds with his brother about nearly everything. After Ultimatum he is locked in an institution, where Scott is the only one who visits, and Scott is dead.",
        "ar": "القائد الميداني لأكاديمية الغد التي أسستها إيما فروست، وحبيب بولاريس، وعلى خلاف مع أخيه في كل شيء تقريبًا. بعد ألتيميتم حُبس في مصحّة لا يزوره فيها إلا سكوت، وسكوت ميت."
      },
      "titles": [],
      "placement": {
        "below": "the-mandarin"
      },
      "related": [
        {
          "id": "cyclops",
          "kind": "family"
        },
        {
          "id": "polaris",
          "kind": "love"
        },
        {
          "id": "emma-frost",
          "kind": "ally"
        }
      ]
    },
    {
      "slug": "evolution",
      "affiliation": [
        "X-Men"
      ],
      "nameEn": "Havok (X-Men: Evolution)",
      "nameAr": "هافوك (إكس مِن: التطوّر)",
      "image": "/art/havok-evolution.jpg",
      "species": "Mutant",
      "powers": [
        {
          "en": "Red force blasts from his hands",
          "ar": "قذائف حمراء من يديه"
        },
        {
          "en": "They hurt him every time",
          "ar": "تؤلمه في كل مرة"
        },
        {
          "en": "Goes off when he only means to point",
          "ar": "تنطلق أحيانًا وهو يشير بإصبعه"
        },
        {
          "en": "A gem once gave him full control",
          "ar": "منحته جوهرة يومًا سيطرة كاملة"
        },
        {
          "en": "A very good surfer",
          "ar": "راكب أمواج بارع"
        }
      ],
      "origin": {
        "en": "Alex Masters grew up in Hawaii thinking his brother had died in the plane crash. The X-Men bring Scott to him, and then ask him to join. He would rather surf, but he comes when it counts.",
        "ar": "نشأ أليكس ماسترز في هاواي وهو يظن أن أخاه مات في سقوط الطائرة. يعيد إليه فريق إكس مِن سكوت، ثم يدعونه إلى الانضمام. يفضّل ركوب الأمواج، لكنه يأتي حين يحتاجون إليه."
      },
      "titles": [
        "x-men-evolution"
      ],
      "placement": {
        "below": "siryn"
      },
      "related": [{"id": "cyclops", "kind": "family"},{"id": "magneto", "kind": "enemy"},{"id": "corsair", "kind": "family"}]
    }
  ],
  "man-thing": [
    {
      "slug": "ted",
      "affiliation": [],
      "nameEn": "Man-Thing (Werewolf by Night special)",
      "nameAr": "الكائن المستنقعي (المستذئب)",
      "image": "https://static.wikia.nocookie.net/marvelcinematicuniverse/images/b/bc/Man-Thing.png/revision/latest?cb=20261129201942",
      "species": "Plant elemental",
      "powers": [
        {
          "en": "Whoever fears him burns at his touch",
          "ar": "يحترق بلمسته من يخافه"
        },
        {
          "en": "Throws a grown hunter aside",
          "ar": "يقذف صيادًا بالغًا جانبًا"
        },
        {
          "en": "Knows who his friends are",
          "ar": "يعرف أصدقاءه"
        },
        {
          "en": "Speaks, though few understand him",
          "ar": "يتكلم، وقليل من يفهمه"
        },
        {
          "en": "Answers to Ted, not to monster",
          "ar": "يستجيب لاسم تيد لا لكلمة وحش"
        }
      ],
      "origin": {
        "en": "His friends call him Ted. Bloodstone Manor turns him loose in its garden as the prey of a hunt, and one of the hunters has come to get him out. He understands every word, and he remembers a kindness.",
        "ar": "يناديه أصدقاؤه تيد. أطلقه قصر بلودستون في حديقته فريسةً لصيد، وكان بين الصيادين من جاء ليخرجه. يفهم كل كلمة، ولا ينسى المعروف."
      },
      "titles": [
        "werewolf-by-night"
      ],
      "placement": {
        "below": "flux"
      },
      "related": [{"id": "werewolf-by-night", "kind": "friend"},{"id": "elsa-bloodstone", "kind": "ally"}]
    },
    {
      "slug": "film-2005",
      "affiliation": [],
      "nameEn": "Man-Thing (2005 film)",
      "nameAr": "مان ثينغ (فيلم 2005)",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/2/2e/Theodore_Sallis_%28Earth-58460%29_from_Man-Thing_%28film%29_0013.jpg/revision/latest?cb=20211228080818",
      "species": "Plant elemental",
      "powers": [
        {
          "en": "Grows from man-sized to enormous",
          "ar": "يكبر من حجم إنسان إلى حجم هائل"
        },
        {
          "en": "Kills with roots and vines",
          "ar": "يقتل بالجذور والأغصان"
        },
        {
          "en": "Bullet holes close with fresh growth",
          "ar": "يسدّ النبات ثقوب الرصاص في جسده"
        },
        {
          "en": "Fire does not stop him",
          "ar": "لا توقفه النار"
        },
        {
          "en": "Only wakes when the swamp is threatened",
          "ar": "لا يستيقظ إلا إذا هُدّد المستنقع"
        }
      ],
      "origin": {
        "en": "Here Ted Sallis is no chemist but a Seminole elder, killed for refusing to sell sacred land to an oil man. The swamp takes him in, and sends something back to deal with everyone who drills.",
        "ar": "ليس تيد ساليس هنا كيميائيًا، بل شيخ من شعب السيمينول قُتل لأنه رفض بيع أرض مقدسة لرجل نفط. احتضنه المستنقع، ثم أعاد شيئًا يحاسب كل من يحفر فيه."
      },
      "titles": [
        "man-thing"
      ],
      "placement": {
        "below": "attuma"
      },
      "related": []
    }
  ],
  "werewolf-by-night": [
    {
      "slug": "comics",
      "affiliation": [
        "Midnight Sons"
      ],
      "nameEn": "Jack Russell of the comics",
      "nameAr": "جاك راسل في القصص المصوّرة",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/a/ac/Legion_of_Monsters_Werewolf_by_Night_Vol_1_1_Textless.jpg/revision/latest?cb=20131223232443",
      "species": "Werewolf",
      "powers": [
        {
          "en": "Changes at will, and keeps his mind",
          "ar": "يتحوّل متى شاء ويبقى عقله حاضرًا"
        },
        {
          "en": "A full moon still takes over",
          "ar": "لكن اكتمال القمر يغلبه"
        },
        {
          "en": "Lifts a ton at his strongest",
          "ar": "يرفع طنًا في ذروة قوته"
        },
        {
          "en": "Sees body heat in the dark",
          "ar": "يرى حرارة الأجساد في الظلام"
        },
        {
          "en": "Hears a heartbeat thirty feet away",
          "ar": "يسمع نبضة قلب على بعد تسعة أمتار"
        },
        {
          "en": "Silver is what kills him",
          "ar": "لا تقتله إلا الفضة"
        }
      ],
      "origin": {
        "en": "The Russoffs were cursed in 1795, and Jacob Russoff's turn came on his eighteenth birthday. He spent years running from it, met Moon Knight while he ran, and has since learned to change on his own terms (Marvel Spotlight #2, 1972).",
        "ar": "حلّت اللعنة بآل روسوف عام 1795، وجاء دور جاكوب روسوف يوم بلغ الثامنة عشرة. أمضى سنوات هاربًا منها، والتقى مون نايت وهو يهرب، ثم تعلّم أن يتحوّل بشروطه (Marvel Spotlight، العدد 2، 1972)."
      },
      "titles": [],
      "placement": {
        "above": "moon-knight"
      },
      "related": [{"id": "moon-knight", "kind": "ally"},{"id": "man-thing", "kind": "friend"},{"id": "morbius", "kind": "ally"},{"id": "dracula", "kind": "enemy"}]
    },
    {
      "slug": "jake-gomez",
      "affiliation": [],
      "category": "hero",
      "nameEn": "Werewolf by Night (Jake Gomez)",
      "nameAr": "ذئب الليل (جيك غوميز)",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/3/39/Jake_Gomez_%28Earth-616%29_from_Werewolf_By_Night_Vol_3_1_001.jpg/revision/latest?cb=20201127151912",
      "species": "Werewolf",
      "powers": [
        {
          "en": "Strong, fast and hard to hurt",
          "ar": "قوي وسريع ويصعب إيذاؤه"
        },
        {
          "en": "Claws, fangs and quick healing",
          "ar": "مخالب وأنياب وشفاء سريع"
        },
        {
          "en": "Turns by emotion, not by the moon",
          "ar": "تحوّله المشاعر لا القمر"
        },
        {
          "en": "A playlist keeps the wolf calm",
          "ar": "قائمة أغانٍ تهدّئ الذئب"
        },
        {
          "en": "Still learning to steer it",
          "ar": "ما زال يتعلم السيطرة عليه"
        }
      ],
      "origin": {
        "en": "Another person with the same name. A Hopi teenager in Arizona, Jake inherited the change from his father at thirteen, and goes out at night to find the people a drug company has been taking from the reservation (Werewolf by Night, 2020).",
        "ar": "شخص آخر يحمل الاسم نفسه. جيك فتى من شعب الهوبي في أريزونا، ورث التحوّل عن أبيه في الثالثة عشرة، ويخرج ليلًا بحثًا عمّن تخطفهم شركة أدوية من المحمية (Werewolf by Night، 2020)."
      },
      "titles": [],
      "placement": {
        "below": "black-knight"
      },
      "related": []
    },
    {
      "slug": "ultimate-spider-man",
      "affiliation": [
        "S.H.I.E.L.D."
      ],
      "category": "hero",
      "nameEn": "Werewolf by Night (Howling Commandos)",
      "nameAr": "ذئب الليل (الكوماندوز العاوون)",
      "image": "/art/werewolf-ultimate.jpg",
      "species": "Werewolf",
      "powers": [
        {
          "en": "Leads S.H.I.E.L.D.'s team of monsters",
          "ar": "يقود فريق الوحوش في شيلد"
        },
        {
          "en": "Stays a wolf, and stays himself",
          "ar": "يبقى ذئبًا ويبقى عقله معه"
        },
        {
          "en": "Superhuman strength and claws",
          "ar": "قوة خارقة ومخالب"
        },
        {
          "en": "Tracks by scent",
          "ar": "يتعقّب بالرائحة"
        },
        {
          "en": "Has not forgiven Blade for leaving",
          "ar": "لم يغفر لبليد رحيله عن الفريق"
        }
      ],
      "origin": {
        "en": "In the cartoons he is Nick Fury's field leader for the jobs that need monsters: Frankenstein's Monster, a living mummy, Man-Thing and him, called in when Dracula is too much for Spider-Man's team.",
        "ar": "في مسلسلات الكرتون هو القائد الميداني لدى نيك فيوري في المهام التي تحتاج إلى وحوش: وحش فرانكنشتاين ومومياء حية والكائن المستنقعي وهو. ويُستدعون حين يعجز فريق سبايدر مان أمام دراكولا."
      },
      "titles": [
        "ultimate-spider-man",
        "hulk-and-the-agents-of-smash"
      ],
      "placement": {
        "below": "silver-samurai"
      },
      "related": [{"id": "nick-fury", "kind": "ally"},{"id": "blade", "kind": "ally"},{"id": "man-thing", "kind": "friend"},{"id": "dracula", "kind": "enemy"}]
    }
  ],
  "sam-alexander": [
    {
      "slug": "ultimate-spider-man",
      "affiliation": [
        "Nova Corps",
        "Spider-Man's Team",
        "S.H.I.E.L.D."
      ],
      "nameEn": "Nova (Ultimate Spider-Man series)",
      "nameAr": "نوفا (مسلسل ألتيميت سبايدر مان)",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/7/74/Samuel_Alexander_%28Earth-12041%29_from_Ultimate_Spider-Man_%28animated_series%29_Season_3_13.png/revision/latest?cb=20251120045800",
      "species": "Enhanced human",
      "powers": [
        {
          "en": "Flies, and rarely stops talking",
          "ar": "يطير، ونادرًا ما يصمت"
        },
        {
          "en": "Fires pulses of Nova energy",
          "ar": "يطلق نبضات من طاقة نوفا"
        },
        {
          "en": "The helmet makes him hard to hurt",
          "ar": "تجعله الخوذة صعب الإيذاء"
        },
        {
          "en": "Lifts things with his energy",
          "ar": "يرفع الأشياء بطاقته"
        },
        {
          "en": "Does not know his own limits",
          "ar": "لا يعرف حدود قوته"
        }
      ],
      "origin": {
        "en": "One of the teenagers S.H.I.E.L.D. trains beside Spider-Man, and the one who starts the arguments. He calls him Web-Head, gets called Bucket-Head back, and is his friend long before he will admit it.",
        "ar": "واحد من المراهقين الذين تدرّبهم شيلد مع سبايدر مان، وهو من يبدأ الجدال. يسخر منه فيردّ عليه بلقب «رأس الدلو»، وهو صديقه قبل أن يعترف بذلك بزمن طويل."
      },
      "titles": [
        "ultimate-spider-man"
      ],
      "placement": {
        "below": "sasquatch"
      },
      "related": [
        {
          "id": "spider-man",
          "kind": "ally"
        },
        {
          "id": "nick-fury",
          "kind": "ally"
        },
        {
          "id": "iron-fist",
          "kind": "ally"
        },
        {
          "id": "luke-cage",
          "kind": "ally"
        },
        {
          "id": "white-tiger",
          "kind": "ally"
        }
      ]
    },
    {
      "slug": "nova-prime",
      "affiliation": [
        "Nova Corps"
      ],
      "nameEn": "Nova Prime (Old Man Quill)",
      "nameAr": "نوفا برايم (العجوز كويل)",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/f/f3/Samuel_Alexander_%28Earth-21923%29_from_Old_Man_Quill_Vol_1_5_001.png/revision/latest?cb=20190519040402",
      "species": "Enhanced human",
      "powers": [
        {
          "en": "Leads the whole Nova Corps",
          "ar": "يقود فيلق نوفا بأكمله"
        },
        {
          "en": "Stores up force, then lets it all go",
          "ar": "يختزن الطاقة ثم يطلقها دفعة واحدة"
        },
        {
          "en": "Super strength and durability",
          "ar": "قوة وصلابة خارقتان"
        },
        {
          "en": "Flies through open space",
          "ar": "يطير في الفضاء المفتوح"
        },
        {
          "en": "Decades of war behind him",
          "ar": "خلفه عقود من الحروب"
        }
      ],
      "origin": {
        "en": "The schoolboy grown old in the job. Sam commands the Corps from New Xandar in a future where they are the last wall the galaxy has, and the Universal Church of Truth has come to knock it down (Old Man Quill, 2019).",
        "ar": "التلميذ وقد شاب في الخدمة. يقود سام الفيلق من زاندار الجديدة في مستقبل صار فيه الفيلق آخر سور للمجرة، وقد جاءت كنيسة الحقيقة الكونية لتهدمه (Old Man Quill، 2019)."
      },
      "titles": [],
      "placement": {
        "below": "graviton"
      },
      "related": [
        {
          "id": "star-lord",
          "kind": "ally"
        }
      ]
    },
    {
      "slug": "kid-spectrum",
      "affiliation": [],
      "nameEn": "Kid Spectrum (Heroes Reborn)",
      "nameAr": "كيد سبيكترم (ولادة الأبطال)",
      "image": "/art/kid-spectrum.jpg",
      "species": "Enhanced human",
      "powers": [
        {
          "en": "A small share of the Power Prism",
          "ar": "نصيب صغير من موشور القوة"
        },
        {
          "en": "Flies",
          "ar": "يطير"
        },
        {
          "en": "Blasts of coloured light",
          "ar": "قذائف من ضوء ملوّن"
        },
        {
          "en": "Needs no air or food in space",
          "ar": "لا يحتاج إلى هواء ولا طعام في الفضاء"
        },
        {
          "en": "Sidekick to Doctor Spectrum",
          "ar": "مساعد دكتور سبيكترم"
        }
      ],
      "origin": {
        "en": "In a world where the Avengers never formed, Sam never found the helmet. He grabbed his hero's fallen Power Prism in a museum fight instead, and it answered him. He flies with Miles Morales and Kamala Khan (Heroes Reborn, 2021).",
        "ar": "في عالم لم يجتمع فيه المنتقمون، لم يجد سام الخوذة قط. أمسك بدلًا منها بموشور قوة سقط من بطله أثناء قتال في متحف، فاستجاب له. ويطير مع مايلز موراليس وكامالا خان (Heroes Reborn، 2021)."
      },
      "titles": [],
      "placement": {
        "below": "wendigo"
      },
      "related": [
        {
          "id": "miles-morales",
          "kind": "ally"
        },
        {
          "id": "ms-marvel",
          "kind": "ally"
        }
      ]
    }
  ],
  "speed": [
    {
      "slug": "wandavision",
      "affiliation": [],
      "category": "hero",
      "nameEn": "Tommy Maximoff (WandaVision)",
      "nameAr": "تومي ماكسيموف (واندافيجن)",
      "image": "/art/tommy-wandavision.jpg",
      "species": "Human",
      "powers": [
        {
          "en": "Runs around the block in under a second",
          "ar": "يدور حول الحي في أقل من ثانية"
        },
        {
          "en": "Took the guns from a line of soldiers",
          "ar": "نزع أسلحة صف من الجنود"
        },
        {
          "en": "Skips years of growing up",
          "ar": "يقفز فوق سنوات من عمره"
        },
        {
          "en": "Ten years old, a few days after birth",
          "ar": "في العاشرة بعد أيام من مولده"
        },
        {
          "en": "Cannot leave Westview",
          "ar": "لا يستطيع مغادرة ويستفيو"
        }
      ],
      "origin": {
        "en": "Wanda and Vision's son, born in the town she made and never quite apart from it. He ages when he feels like it, turns out fast on Halloween, and shares a room with Billy.",
        "ar": "ابن واندا وفيجن، وُلد في البلدة التي صنعتها ولا ينفصل عنها. يكبر حين يحلو له، وتظهر سرعته ليلة الهالوين، ويتقاسم غرفته مع بيلي."
      },
      "titles": [
        "wandavision-s1"
      ],
      "placement": {
        "below": "velocidad"
      },
      "related": [
        {
          "id": "wiccan",
          "kind": "family"
        },
        {
          "id": "scarlet-witch",
          "kind": "family"
        },
        {
          "id": "vision",
          "kind": "ally"
        }
      ]
    },
    {
      "slug": "quicksilver",
      "affiliation": [
        "Avengers"
      ],
      "category": "antihero",
      "nameEn": "Quicksilver (future Avengers)",
      "nameAr": "كويك سيلفر (منتقمو المستقبل)",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/6/6d/Thomas_Shepherd_%28Earth-11051%29_from_Avengers_The_Children%27s_Crusade_-_Young_Avengers_Vol_1_1_0001.jpg/revision/latest?cb=20110504003407",
      "species": "Mutant",
      "powers": [
        {
          "en": "Superhuman speed, fully grown into",
          "ar": "سرعة خارقة بلغت تمامها"
        },
        {
          "en": "Reflexes to match",
          "ar": "ردود فعل بالسرعة نفسها"
        },
        {
          "en": "Carries his uncle's name",
          "ar": "يحمل اسم خاله"
        },
        {
          "en": "An Avenger, no longer a Young one",
          "ar": "منتقم، ولم يعد من الصغار"
        },
        {
          "en": "Fights on Kang's side",
          "ar": "يقاتل في صف كانغ"
        }
      ],
      "origin": {
        "en": "One way the Young Avengers grow up. After trying to save the Scarlet Witch they went to war with the Avengers and fled into time. Tommy took his uncle's name, and stops Iron Lad from killing Kang (The Children's Crusade: Young Avengers, 2011).",
        "ar": "هكذا قد يكبر المنتقمون الصغار. حاولوا إنقاذ الساحرة القرمزية فدخلوا حربًا مع المنتقمين وفرّوا عبر الزمن. أخذ تومي اسم خاله، ويمنع آيرون لاد من قتل كانغ (The Children's Crusade: Young Avengers، 2011)."
      },
      "titles": [],
      "placement": {
        "below": "northstar"
      },
      "related": [
        {
          "id": "kang",
          "kind": "ally"
        },
        {
          "id": "hulkling",
          "kind": "ally"
        },
        {
          "id": "cassie-lang",
          "kind": "ally"
        }
      ]
    }
  ],
  "black-knight": [
    {
      "slug": "proctor",
      "affiliation": [],
      "category": "villain",
      "nameEn": "Proctor",
      "nameAr": "بروكتور",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/e/ec/Dane_Whitman_%28Earth-374%29_from_Avengers_Assemble_Vol_1_1_0001.jpg/revision/latest?cb=20161029190957",
      "species": "Human mutate",
      "powers": [
        {
          "en": "An Eternal's bond remade his body",
          "ar": "غيّرت رابطة مع أبدية جسده"
        },
        {
          "en": "Lifts about ten tons",
          "ar": "يرفع نحو عشرة أطنان"
        },
        {
          "en": "Reads minds and unbalances them",
          "ar": "يقرأ العقول ويفقدها اتزانها"
        },
        {
          "en": "Beams from his eyes",
          "ar": "أشعة من عينيه"
        },
        {
          "en": "Teleports, and reshapes matter",
          "ar": "ينتقل آنيًا ويحوّل المادة"
        },
        {
          "en": "Gave in to the Ebony Blade's curse",
          "ar": "استسلم للعنة نصل الأبنوس"
        }
      ],
      "origin": {
        "en": "A Dane Whitman whose Sersi grew tired of him. The bond between them and the curse of his sword made him something close to an Eternal, and he now crosses from world to world killing every Sersi he finds (Avengers #344, 1992).",
        "ar": "دين ويتمان آخر ملّت منه سيرسي في عالمه. جعلته الرابطة بينهما ولعنة سيفه قريبًا من الأبديين، وهو يعبر من عالم إلى عالم ليقتل كل سيرسي يجدها (Avengers، العدد 344، 1992)."
      },
      "titles": [],
      "placement": {
        "below": "sersi"
      },
      "related": [
        {
          "id": "sersi",
          "kind": "enemy"
        }
      ]
    },
    {
      "slug": "ultimate",
      "affiliation": [],
      "category": "villain",
      "nameEn": "Ultimate Black Knight",
      "nameAr": "ألتيميت الفارس الأسود",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/d/d7/Dane_Whitman_%28Earth-1610%29_from_Ultimate_Comics_Ultimates_Vol_1_24_001.jpg/revision/latest?cb=20130307201659",
      "species": "Cyborg",
      "powers": [
        {
          "en": "A machine body with a man inside",
          "ar": "جسد آلي بداخله إنسان"
        },
        {
          "en": "Energy blade that cut Iron Man's armour",
          "ar": "نصل طاقة شقّ درع آيرون مان"
        },
        {
          "en": "Beams from his hands",
          "ar": "أشعة من يديه"
        },
        {
          "en": "Needs no air: fought on the Moon",
          "ar": "لا يحتاج إلى هواء: قاتل على القمر"
        },
        {
          "en": "Too unstable to be sent out",
          "ar": "أخطر من أن يُرسل في مهمة"
        }
      ],
      "origin": {
        "en": "A Marine who saved his squad in Baghdad and lost the use of his body. Nick Fury rebuilt him for a secret West Coast team, thought better of it, and left him in a tube until California let him out.",
        "ar": "جندي من مشاة البحرية أنقذ فرقته في بغداد وفقد القدرة على تحريك جسده. أعاد نيك فيوري بناءه لفريق سري في الساحل الغربي، ثم تراجع وتركه في أنبوب إلى أن أخرجته كاليفورنيا."
      },
      "titles": [],
      "placement": {
        "below": "mainframe"
      },
      "related": [
        {
          "id": "nick-fury",
          "kind": "enemy"
        },
        {
          "id": "iron-man",
          "kind": "enemy"
        },
        {
          "id": "thor",
          "kind": "enemy"
        }
      ]
    },
    {
      "slug": "sir-percy",
      "affiliation": [],
      "category": "hero",
      "nameEn": "Sir Percy of Scandia",
      "nameAr": "السير بيرسي من سكانديا",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/1/14/Percival_of_Scandia_%28Earth-616%29_from_Mystic_Arcana_Black_Knight_Vol_1_1_001.jpg/revision/latest?cb=20260107151222",
      "species": "Human",
      "powers": [
        {
          "en": "The first to carry the Ebony Blade",
          "ar": "أول من حمل نصل الأبنوس"
        },
        {
          "en": "The finest sword in Camelot",
          "ar": "أبرع سيّاف في كاميلوت"
        },
        {
          "en": "Armour that no common weapon can pierce",
          "ar": "درع لا يخترقه سلاح عادي"
        },
        {
          "en": "While he holds the blade, he comes back",
          "ar": "ما دام النصل في يده يعود من الموت"
        },
        {
          "en": "Plays the coward so nobody suspects",
          "ar": "يتظاهر بالجبن كي لا يشك فيه أحد"
        }
      ],
      "origin": {
        "en": "King Arthur's court knew Percy as a fop with a lute. Merlin knew him as the Black Knight, and gave him a sword cut from a fallen star to keep Mordred off the throne. Every Black Knight since is of his blood (Black Knight #1, 1955).",
        "ar": "عرفه بلاط الملك آرثر متأنقًا يعزف العود. أما ميرلين فعرفه فارسًا أسود، وأعطاه سيفًا من نجم ساقط ليحمي العرش من موردريد. وكل فارس أسود بعده من دمه (Black Knight، العدد 1، 1955)."
      },
      "titles": [],
      "placement": {
        "below": "white-tiger"
      },
      "related": []
    },
    {
      "slug": "jacks-chopra",
      "affiliation": [],
      "category": "hero",
      "nameEn": "Black Knight (Jacks Chopra)",
      "nameAr": "الفارس الأسود (جاكس تشوبرا)",
      "image": "/art/black-knight-jacks.jpg",
      "species": "Mutant",
      "powers": [
        {
          "en": "Shares the Ebony Blade with Dane",
          "ar": "تتقاسم نصل الأبنوس مع دين"
        },
        {
          "en": "The blade brought her back once",
          "ar": "أعادها النصل من الموت مرة"
        },
        {
          "en": "Magic breaks on its edge",
          "ar": "ينكسر السحر على حدّه"
        },
        {
          "en": "Can wake a power in others for an hour",
          "ar": "توقظ في غيرها قوة تدوم ساعة"
        },
        {
          "en": "Knows the legends better than he does",
          "ar": "تعرف الأساطير أكثر منه"
        }
      ],
      "origin": {
        "en": "A scholar who came to Dane's castle to argue that Camelot never existed, and cut her hand on the proof. The sword is too much for one person, so the two of them take turns (Curse of the Ebony Blade, 2021).",
        "ar": "باحثة جاءت إلى قلعة دين لتثبت أن كاميلوت لم توجد قط، فجرحت يدها بالدليل. السيف أثقل من أن يحمله شخص واحد، لذلك يتناوبان عليه (Curse of the Ebony Blade، 2021)."
      },
      "titles": [],
      "placement": {
        "below": "davos"
      },
      "related": [
        {
          "id": "elsa-bloodstone",
          "kind": "ally"
        }
      ]
    },
    {
      "slug": "nathan-garrett",
      "affiliation": [],
      "category": "villain",
      "nameEn": "Black Knight (Nathan Garrett)",
      "nameAr": "الفارس الأسود (نيثان غاريت)",
      "image": "/art/black-knight-garrett.jpg",
      "species": "Human",
      "powers": [
        {
          "en": "A lance that melts steel at fifty feet",
          "ar": "رمح يذيب الفولاذ من خمسة عشر مترًا"
        },
        {
          "en": "It fires force blasts, bolts and cables",
          "ar": "يطلق قذائف وصواعق وأسلاكًا"
        },
        {
          "en": "Rides a winged horse he bred himself",
          "ar": "يمتطي حصانًا مجنحًا هندسه بنفسه"
        },
        {
          "en": "Chainmail that stops a .45",
          "ar": "زرد يوقف الرصاص"
        },
        {
          "en": "The Ebony Blade refused him",
          "ar": "رفضه نصل الأبنوس"
        }
      ],
      "origin": {
        "en": "Dane's uncle, and the reason Dane wears the name. Unable to draw the family sword, the professor built his own weapons and joined Baron Zemo's Masters of Evil. Dying, he asked his nephew to do better (Tales to Astonish #52, 1964).",
        "ar": "خال دين، وهو سبب حمله هذا الاسم. عجز الأستاذ عن سلّ سيف العائلة، فصنع أسلحته بنفسه وانضم إلى أسياد الشر بقيادة البارون زيمو. وعند موته طلب من ابن أخته أن يكون أفضل منه (Tales to Astonish، العدد 52، 1964)."
      },
      "titles": [],
      "placement": {
        "below": "phil-urich"
      },
      "related": [
        {
          "id": "iron-man",
          "kind": "enemy"
        }
      ]
    },
    {
      "slug": "eternals",
      "affiliation": [],
      "category": "supporting",
      "nameEn": "Dane Whitman (Eternals)",
      "nameAr": "دين ويتمان (الأبديون)",
      "image": "https://static.wikia.nocookie.net/marvelcinematicuniverse/images/2/2e/Black_Knight_Character_Poster.jpg/revision/latest?cb=20231021144043",
      "species": "Human",
      "powers": [
        {
          "en": "No powers, and no sword in his hand yet",
          "ar": "لا قوى له، ولا سيف في يده بعد"
        },
        {
          "en": "Teaches at the Natural History Museum",
          "ar": "يدرّس في متحف التاريخ الطبيعي"
        },
        {
          "en": "Comes from a family with a long history",
          "ar": "من عائلة لها تاريخ طويل"
        },
        {
          "en": "Asks why nobody stopped Thanos",
          "ar": "يسأل لماذا لم يوقف أحد ثانوس"
        }
      ],
      "origin": {
        "en": "A London museum teacher who thinks his girlfriend might be a wizard. She is seven thousand years old, and he takes it well. His own family has been hiding something too.",
        "ar": "معلم في متحف بلندن يظن أن حبيبته قد تكون ساحرة. عمرها سبعة آلاف عام، ويتقبل الأمر بهدوء. وعائلته هي الأخرى تخفي شيئًا."
      },
      "titles": [
        "eternals"
      ],
      "placement": {
        "below": "erik-selvig"
      },
      "related": [
        {
          "id": "sersi",
          "kind": "love"
        }
      ]
    }
  ],
  "sunspot": [
    {
      "slug": "reignfire",
      "affiliation": [],
      "category": "villain",
      "nameEn": "Reignfire",
      "nameAr": "رينفاير",
      "image": "/art/reignfire.jpg",
      "species": "Mutant",
      "powers": [
        {
          "en": "All of Sunspot's strength and fire",
          "ar": "كل قوة صنسبوت وناره"
        },
        {
          "en": "Lifts fifty tons",
          "ar": "يرفع خمسين طنًا"
        },
        {
          "en": "Can take over Roberto from far away",
          "ar": "يسيطر على روبرتو من بعيد"
        },
        {
          "en": "Drains the heat out of a body",
          "ar": "يسحب الحرارة من الأجساد"
        },
        {
          "en": "Melts bullets before they land",
          "ar": "يذيب الرصاص قبل أن يصيبه"
        }
      ],
      "origin": {
        "en": "A laboratory culture that was given Roberto's cells and grew into a copy of him, with his memories and none of his doubts. He took over the Mutant Liberation Front, and for a while X-Force believed he was Roberto (X-Force #26, 1993).",
        "ar": "عيّنة مختبر حُقنت بخلايا روبرتو فنمت نسخة منه، بذكرياته ومن دون شكوكه. تولى قيادة جبهة تحرير المتحوّلين، وظن فريق إكس فورس زمنًا أنه روبرتو نفسه (X-Force، العدد 26، 1993)."
      },
      "titles": [],
      "placement": {
        "below": "ebony-maw"
      },
      "related": [
        {
          "id": "cable",
          "kind": "enemy"
        },
        {
          "id": "cannonball",
          "kind": "enemy"
        }
      ]
    },
    {
      "slug": "age-of-apocalypse",
      "affiliation": [],
      "category": "hero",
      "nameEn": "Sunspot (Age of Apocalypse)",
      "nameAr": "صنسبوت (عصر أبوكاليبس)",
      "image": "/art/sunspot-age-of-apocalypse.jpg",
      "species": "Mutant",
      "powers": [
        {
          "en": "Absorbs energy and turns it to strength",
          "ar": "يمتص الطاقة ويحوّلها إلى قوة"
        },
        {
          "en": "Drank from the M'Kraan Crystal itself",
          "ar": "امتص من بلورة مكران نفسها"
        },
        {
          "en": "Held off the Shi'ar's warriors",
          "ar": "صدّ محاربي الشيعار"
        },
        {
          "en": "No limit to what he takes in",
          "ar": "لا حدّ لما يمتصه"
        },
        {
          "en": "His body has one",
          "ar": "أما جسده فله حدّ"
        }
      ],
      "origin": {
        "en": "One of Gambit's thieves, sent across the galaxy to steal a piece of the crystal that holds reality together. Somebody had to keep an army back while the others worked (Gambit and the X-Ternals, 1995).",
        "ar": "أحد لصوص غامبيت، أُرسل عبر المجرة ليسرق قطعة من البلورة التي تمسك الواقع. وكان لا بد من شخص يصدّ جيشًا بينما يعمل الآخرون (Gambit and the X-Ternals، 1995)."
      },
      "titles": [],
      "placement": {
        "below": "stepford-cuckoos"
      },
      "related": [
        {
          "id": "gambit",
          "kind": "ally"
        },
        {
          "id": "jubilee",
          "kind": "ally"
        },
        {
          "id": "apocalypse",
          "kind": "enemy"
        }
      ]
    },
    {
      "slug": "x-men-97",
      "affiliation": [
        "X-Men"
      ],
      "category": "hero",
      "nameEn": "Sunspot (X-Men '97)",
      "nameAr": "صنسبوت (إكس مِن '97)",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/a/af/Roberto_Da_Costa_from_X-Men_%2797_001.jpg/revision/latest?cb=20260911153620",
      "species": "Mutant",
      "powers": [
        {
          "en": "Stores sunlight and burns it as strength",
          "ar": "يخزّن ضوء الشمس ويحرقه قوة"
        },
        {
          "en": "Throws orbs of white-hot plasma",
          "ar": "يقذف كرات من بلازما بيضاء متوهجة"
        },
        {
          "en": "Flies, but steers badly",
          "ar": "يطير، لكنه لا يحسن التوجيه"
        },
        {
          "en": "Can light one hand or his whole body",
          "ar": "يشعل يده وحدها أو جسده كله"
        },
        {
          "en": "Heir to a fortune",
          "ar": "وريث ثروة"
        }
      ],
      "origin": {
        "en": "The first person the X-Men rescue in the new series, and the least grateful. Rich, funny and terrified that his mother will find out what he is, he slowly becomes Jubilee's reason to stay.",
        "ar": "أول من ينقذه فريق إكس مِن في المسلسل الجديد، وأقلهم امتنانًا. ثري وظريف ويخشى أن تعرف أمه حقيقته، ويصير شيئًا فشيئًا سبب بقاء جوبيلي."
      },
      "titles": [
        "x-men-97",
        "x-men-97-s2",
        "x-men-97-s3"
      ],
      "placement": {
        "below": "magma"
      },
      "related": [
        {
          "id": "jubilee",
          "kind": "ally"
        }
      ]
    },
    {
      "slug": "ultimate",
      "affiliation": [],
      "category": "hero",
      "nameEn": "Ultimate Sunspot",
      "nameAr": "ألتيميت صنسبوت",
      "image": "/art/sunspot-ultimate.jpg",
      "species": "Mutant",
      "powers": [
        {
          "en": "Plasma blasts from both hands",
          "ar": "قذائف بلازما من كلتا يديه"
        },
        {
          "en": "Flies on the heat he gives off",
          "ar": "يطير على الحرارة التي يطلقها"
        },
        {
          "en": "Blasts that hit like a fist",
          "ar": "دفعات تضرب كقبضة"
        },
        {
          "en": "Runs on sunlight",
          "ar": "يستمد طاقته من ضوء الشمس"
        },
        {
          "en": "Not known for super strength here",
          "ar": "لم تُعرف له هنا قوة خارقة"
        }
      ],
      "origin": {
        "en": "A vigilante from Harlem who looked at the X-Men's mansion and saw people hiding from the mutants who could not afford one. He later joins Emma Frost's Academy of Tomorrow.",
        "ar": "مقاتل شوارع من هارلم نظر إلى قصر إكس مِن فرأى أناسًا يختبئون عن متحوّلين لا يملكون مثله. ثم ينضم إلى أكاديمية الغد التي أسستها إيما فروست."
      },
      "titles": [],
      "placement": {
        "below": "rictor"
      },
      "related": [
        {
          "id": "emma-frost",
          "kind": "ally"
        },
        {
          "id": "magneto",
          "kind": "enemy"
        }
      ]
    },
    {
      "slug": "days-of-future-past",
      "affiliation": [
        "X-Men",
        "X-Men: Fox films"
      ],
      "category": "hero",
      "nameEn": "Sunspot (Days of Future Past)",
      "nameAr": "صنسبوت (أيام المستقبل الماضي)",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/7/76/Roberto_DaCosta_%28Earth-41578%29_from_X-Men_Days_of_Future_Past_%28film%29_0001.jpg/revision/latest?cb=20180719165653",
      "species": "Mutant",
      "powers": [
        {
          "en": "Covers his whole body in fire",
          "ar": "يكسو جسده كله بالنار"
        },
        {
          "en": "Throws it in long blasts",
          "ar": "يطلقها دفعات طويلة"
        },
        {
          "en": "Flies while burning",
          "ar": "يطير وهو مشتعل"
        },
        {
          "en": "Charges Bishop's gun with his heat",
          "ar": "يشحن سلاح بيشوب بحرارته"
        },
        {
          "en": "Fights Sentinels that learn his power",
          "ar": "يقاتل سنتينلز تتعلم قوته"
        }
      ],
      "origin": {
        "en": "One of the last free mutants in a ruined 2023. His job is to buy time: every minute he keeps the Sentinels busy, Kitty can send somebody's mind further back.",
        "ar": "أحد آخر المتحوّلين الأحرار في عام 2023 مدمّر. مهمته كسب الوقت: ففي كل دقيقة يشغل فيها السنتينلز تستطيع كيتي أن ترسل عقلًا إلى الماضي."
      },
      "titles": [
        "x-men-days-of-future-past"
      ],
      "placement": {
        "below": "karma"
      },
      "related": [
        {
          "id": "bishop",
          "kind": "ally"
        },
        {
          "id": "blink",
          "kind": "ally"
        },
        {
          "id": "kitty-pryde",
          "kind": "ally"
        }
      ]
    },
    {
      "slug": "the-new-mutants",
      "affiliation": [
        "New Mutants",
        "New Mutants: 2020 film"
      ],
      "category": "hero",
      "nameEn": "Roberto da Costa (The New Mutants)",
      "nameAr": "روبرتو دا كوستا (المتحولون الجدد)",
      "image": "/art/sunspot-new-mutants.jpg",
      "species": "Mutant",
      "powers": [
        {
          "en": "Burns with the heat of the sun",
          "ar": "يحترق بحرارة الشمس"
        },
        {
          "en": "Stronger and tougher while he burns",
          "ar": "يزداد قوة وصلابة وهو مشتعل"
        },
        {
          "en": "Projects the fire outward",
          "ar": "يطلق النار إلى الخارج"
        },
        {
          "en": "It comes when he lets somebody close",
          "ar": "تظهر حين يقترب منه أحد"
        },
        {
          "en": "Tells the others he has no control",
          "ar": "يقول للآخرين إنه لا يسيطر عليها"
        }
      ],
      "origin": {
        "en": "A rich boy from Brazil who burned the girl he loved, and jokes so that nobody asks. He is locked in a hospital with four others who have each done something they will not talk about.",
        "ar": "فتى ثري من البرازيل أحرق الفتاة التي أحبها، ويمزح كي لا يسأله أحد. وهو محبوس في مستشفى مع أربعة آخرين فعل كل منهم شيئًا لا يتحدث عنه."
      },
      "titles": [
        "the-new-mutants"
      ],
      "placement": {
        "below": "cannonball"
      },
      "related": [
        {
          "id": "magik",
          "kind": "ally"
        },
        {
          "id": "cannonball",
          "kind": "ally"
        }
      ]
    },
    {
      "slug": "evolution",
      "affiliation": [
        "New Mutants",
        "X-Men"
      ],
      "category": "hero",
      "nameEn": "Sunspot (X-Men: Evolution)",
      "nameAr": "صنسبوت (إكس مِن: التطوّر)",
      "image": "/art/sunspot-evolution.jpg",
      "species": "Mutant",
      "powers": [
        {
          "en": "Turns sunlight into strength",
          "ar": "يحوّل ضوء الشمس إلى قوة"
        },
        {
          "en": "Flies",
          "ar": "يطير"
        },
        {
          "en": "Goes black with fire around the edges",
          "ar": "يسودّ وتحيط به النار"
        },
        {
          "en": "No good without the sun",
          "ar": "لا نفع له من دون الشمس"
        },
        {
          "en": "Overdoes every assignment",
          "ar": "يبالغ في كل مهمة"
        }
      ],
      "origin": {
        "en": "One of the younger class at Xavier's mansion, and the only one who signs up for extra credit. He goes on field trips with Beast and tries harder than anyone asked him to.",
        "ar": "من الصف الأصغر في قصر إكزافيير، والوحيد الذي يسجّل لنيل درجات إضافية. يخرج في رحلات مع بيست ويجتهد أكثر مما طُلب منه."
      },
      "titles": [
        "x-men-evolution"
      ],
      "placement": {
        "below": "rockslide"
      },
      "related": [
        {
          "id": "beast",
          "kind": "ally"
        },
        {
          "id": "wolfsbane",
          "kind": "ally"
        }
      ]
    }
  ],
  "spider-man-2099": [
    {
      "slug": "comics",
      "affiliation": [],
      "category": "hero",
      "nameEn": "Miguel O'Hara of the comics",
      "nameAr": "ميغيل أوهارا في القصص المصوّرة",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/8/86/Spider-Man_2099_Vol_2_3_Textless.jpg/revision/latest?cb=20140617165308",
      "species": "Human mutate",
      "powers": [
        {
          "en": "Lifts about ten tons",
          "ar": "يرفع نحو عشرة أطنان"
        },
        {
          "en": "Eyes so quick that a blur stands still",
          "ar": "عينان سريعتان يثبت أمامهما كل خاطف"
        },
        {
          "en": "Talons that open cinder block",
          "ar": "مخالب تشقّ الطوب"
        },
        {
          "en": "Fangs with a paralysing venom",
          "ar": "أنياب بسمّ يشلّ"
        },
        {
          "en": "Webbing from his own forearms",
          "ar": "شباك من ساعديه نفسيهما"
        },
        {
          "en": "No spider-sense: he has to look",
          "ar": "بلا حاسة عنكبوت: عليه أن ينظر"
        }
      ],
      "origin": {
        "en": "Alchemax drugged its best geneticist so that he could not quit. He tried to write the addiction out of his body, and a jealous colleague changed the settings. He has been bringing the company down ever since (Spider-Man 2099 #1, 1992).",
        "ar": "خدّرت شركة ألكيماكس أبرع علماء الوراثة لديها كي لا يستقيل. حاول أن يمحو الإدمان من جسده، فغيّر زميل حاسد الإعدادات. ومنذ ذلك الحين وهو يسعى إلى إسقاط الشركة (Spider-Man 2099، العدد 1، 1992)."
      },
      "titles": [],
      "placement": {
        "below": "fat-cobra"
      },
      "related": [
        {
          "id": "spider-man",
          "kind": "ally"
        }
      ]
    },
    {
      "slug": "shattered-dimensions",
      "affiliation": [],
      "category": "hero",
      "nameEn": "Spider-Man 2099 (Shattered Dimensions)",
      "nameAr": "سبايدر مان 2099 (شاترد دايمنشنز)",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/c/cc/Miguel_O%27Hara_%28Earth-68926%29_from_Spider-Man_Shattered_Dimensions_006.jpg/revision/latest?cb=20190615132804",
      "species": "Human mutate",
      "powers": [
        {
          "en": "Lifts about thirty tons in the games",
          "ar": "يرفع نحو ثلاثين طنًا في الألعاب"
        },
        {
          "en": "Slows the world to a crawl and moves",
          "ar": "يبطئ العالم من حوله ويتحرك"
        },
        {
          "en": "Leaves a decoy where he was standing",
          "ar": "يترك خلفه طيفًا يخدع خصمه"
        },
        {
          "en": "A spider-sense lent by Madame Web",
          "ar": "حاسة عنكبوت منحته إياها مدام ويب"
        },
        {
          "en": "Free-falls between towers for fun",
          "ar": "يهوي بين الأبراج مستمتعًا"
        }
      ],
      "origin": {
        "en": "One of four Spider-Men Madame Web calls on when a tablet breaks and its pieces scatter across worlds. In Edge of Time he sees Peter Parker's death coming, a century too late, and tries to stop it anyway (2010 and 2011).",
        "ar": "واحد من أربعة سبايدر مان تستدعيهم مدام ويب حين ينكسر لوح وتتناثر قطعه بين العوالم. وفي Edge of Time يرى موت بيتر باركر قادمًا، متأخرًا قرنًا كاملًا، ويحاول منعه رغم ذلك (2010 و2011)."
      },
      "titles": [],
      "placement": {
        "below": "spider-man-2099"
      },
      "related": [
        {
          "id": "madame-web",
          "kind": "ally"
        },
        {
          "id": "spider-man",
          "kind": "ally"
        }
      ]
    },
    {
      "slug": "poison",
      "affiliation": [],
      "category": "villain",
      "nameEn": "Poison",
      "nameAr": "بويزن",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/1/17/Miguel_O%27Hara_%28Earth-32214%29_and_Poison_%28Symbiote%29_%28Earth-32214%29_from_Spider-Man_Unlimited_%28video_game%29_001.jpg/revision/latest?cb=20250911092444",
      "species": "Human mutate",
      "powers": [
        {
          "en": "All of Miguel's strength and speed",
          "ar": "كل قوة ميغيل وسرعته"
        },
        {
          "en": "A symbiote over it, changing its shape",
          "ar": "فوقها سيمبيوت يبدّل شكله"
        },
        {
          "en": "Senses danger before it lands",
          "ar": "يستشعر الخطر قبل وقوعه"
        },
        {
          "en": "Wants revenge for his brother Venom",
          "ar": "يريد الثأر لأخيه فينوم"
        },
        {
          "en": "Loud sound tears him apart",
          "ar": "يمزّقه الصوت العالي"
        }
      ],
      "origin": {
        "en": "The youngest son of a symbiote shogun, and Miguel is what he wears. With Carnage he breaks into the Parkers' house and takes their daughter. Peter wins, and lets him live (Spider-Man Unlimited, the 2014 game).",
        "ar": "الابن الأصغر لشوغن من السيمبيوت، وميغيل هو الجسد الذي يرتديه. يقتحم مع كارنيج منزل آل باركر ويخطف ابنتهم. ينتصر بيتر ويتركه حيًا (لعبة Spider-Man Unlimited، 2014)."
      },
      "titles": [],
      "placement": {
        "below": "riot"
      },
      "related": [
        {
          "id": "carnage",
          "kind": "ally"
        },
        {
          "id": "spider-man",
          "kind": "enemy"
        }
      ]
    },
    {
      "slug": "ultimate-spider-man",
      "affiliation": [],
      "category": "hero",
      "nameEn": "Spider-Man 2099 (Ultimate Spider-Man series)",
      "nameAr": "سبايدر مان 2099 (مسلسل ألتيميت سبايدر مان)",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/3/32/Miguel_O%27Hara_%28Earth-15321%29_from_Ultimate_Spider-Man_%28animated_series%29_Season_3_9_001.png/revision/latest?cb=20170109020029",
      "species": "Human mutate",
      "powers": [
        {
          "en": "Strength, speed and reflexes of a spider",
          "ar": "قوة العنكبوت وسرعته وردود فعله"
        },
        {
          "en": "Has a spider-sense here",
          "ar": "له هنا حاسة عنكبوت"
        },
        {
          "en": "Organic webbing",
          "ar": "شباك عضوية"
        },
        {
          "en": "Glides between the towers of 2099",
          "ar": "ينزلق بين أبراج 2099"
        },
        {
          "en": "About to give the whole thing up",
          "ar": "على وشك أن يترك كل هذا"
        }
      ],
      "origin": {
        "en": "He made himself a Spider-Man to copy a legend, and found there is always another crook. Then the legend, a teenager who will not stop talking, falls into his century chasing the Green Goblin.",
        "ar": "جعل نفسه سبايدر مان ليقلّد أسطورة، فاكتشف أن المجرمين لا ينتهون. ثم تسقط الأسطورة نفسها في قرنه، مراهقًا لا يكفّ عن الكلام ويطارد غرين غوبلن."
      },
      "titles": [
        "ultimate-spider-man"
      ],
      "placement": {
        "below": "spider-rex"
      },
      "related": [
        {
          "id": "spider-man",
          "kind": "ally"
        },
        {
          "id": "green-goblin",
          "kind": "enemy"
        }
      ]
    },
    {
      "slug": "timestorm",
      "affiliation": [],
      "category": "hero",
      "nameEn": "Spider-Man 2099 (Timestorm)",
      "nameAr": "سبايدر مان 2099 (عاصفة الزمن)",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/0/0f/Miguel_O%27Hara_%28Earth-96099%29_from_Timestorm_2009_2099_Vol_1_3_001.jpg/revision/latest?cb=20110304060425",
      "species": "Human mutate",
      "powers": [
        {
          "en": "A teenager on his first night out",
          "ar": "مراهق في ليلته الأولى"
        },
        {
          "en": "Spider strength, talons and webbing",
          "ar": "قوة عنكبوت ومخالب وشباك"
        },
        {
          "en": "A spider-sense, unlike the original",
          "ar": "له حاسة عنكبوت بخلاف الأصل"
        },
        {
          "en": "Does not heal the way the original does",
          "ar": "لا يشفى كما يشفى الأصل"
        },
        {
          "en": "Still finding out what he can do",
          "ar": "ما زال يكتشف قدراته"
        }
      ],
      "origin": {
        "en": "A storm in time rewrites 2099, and Miguel gets his powers at school instead of in a laboratory. His first job as Spider-Man is to pull the first one out of the Scorpion's claws (Timestorm 2009–2099, 2009).",
        "ar": "تعيد عاصفة زمنية كتابة عام 2099، فينال ميغيل قدراته وهو في المدرسة لا في المختبر. وأول مهمة له أن ينتزع سبايدر مان الأول من مخالب سكوربيون (Timestorm 2009–2099، 2009)."
      },
      "titles": [],
      "placement": {
        "below": "spider-punk"
      },
      "related": [
        {
          "id": "spider-man",
          "kind": "ally"
        },
        {
          "id": "scorpion",
          "kind": "enemy"
        }
      ]
    }
  ],
  "x-23": [
    {
      "slug": "wolverine",
      "affiliation": [],
      "category": "hero",
      "nameEn": "Laura Kinney, the Wolverine",
      "nameAr": "لورا كيني، وولفرين",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/f/f1/Laura_Kinney_%28Earth-616%29_from_X-Men_Vol_6_19_Sliney_Variant.jpg/revision/latest?cb=20230216163651",
      "species": "Mutant",
      "powers": [
        {
          "en": "Heals from almost anything, in moments",
          "ar": "تشفى من كل شيء تقريبًا في لحظات"
        },
        {
          "en": "Two claws in each hand, one in each foot",
          "ar": "مخلبان في كل يد ومخلب في كل قدم"
        },
        {
          "en": "The claws are coated in adamantium",
          "ar": "المخالب مغلفة بالأدمانتيوم"
        },
        {
          "en": "Trained from birth to kill, and stopped",
          "ar": "دُرّبت منذ ولادتها على القتل ثم توقفت"
        },
        {
          "en": "Lighter and faster than Logan",
          "ar": "أخف وأسرع من لوغان"
        }
      ],
      "origin": {
        "en": "With Logan gone she puts on his colours and takes the name. She finds her own clones, treats them as sisters, and sets out to be the Wolverine who does not kill (All-New Wolverine #1, 2015).",
        "ar": "بعد غياب لوغان ترتدي ألوانه وتحمل اسمه. تعثر على مستنسخاتها فتعاملهن كأخوات، وتقرر أن تكون وولفرين التي لا تقتل (All-New Wolverine، العدد 1، 2015)."
      },
      "titles": [],
      "placement": {
        "below": "sabretooth"
      },
      "related": [{"id": "wolverine", "kind": "mentor"},{"id": "wolverine", "kind": "family"},{"id": "angel", "kind": "ally"},{"id": "jean-grey", "kind": "ally"}]
    },
    {
      "slug": "logan",
      "affiliation": [],
      "category": "antihero",
      "nameEn": "Laura (Logan)",
      "nameAr": "لورا (لوغان)",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/a/ac/Laura_%28Earth-17315%29_from_Deadpool_%26_Wolverine_002.jpg/revision/latest?cb=20240825101307",
      "species": "Mutant",
      "powers": [
        {
          "en": "Heals from bullets in seconds",
          "ar": "تشفى من الرصاص في ثوانٍ"
        },
        {
          "en": "Two claws in each hand, one in each foot",
          "ar": "مخلبان في كل يد ومخلب في كل قدم"
        },
        {
          "en": "Eleven years old, and beats soldiers",
          "ar": "في الحادية عشرة وتهزم الجنود"
        },
        {
          "en": "Rage, and very few words",
          "ar": "غضب عارم وكلمات قليلة"
        },
        {
          "en": "Only the claws are metal, not her bones",
          "ar": "المخالب وحدها معدنية لا عظامها"
        }
      ],
      "origin": {
        "en": "A girl grown in a laboratory in Mexico City from Logan's blood. A nurse gets her out, and an old man who wants nothing to do with her drives her north.",
        "ar": "فتاة نُمّيت في مختبر بمدينة مكسيكو من دم لوغان. تهرّبها ممرضة، ويقودها شمالًا رجل مسنّ لا يريد أي صلة بها."
      },
      "titles": [
        "logan"
      ],
      "placement": {
        "below": "feral"
      },
      "related": [{"id": "wolverine", "kind": "mentor"},{"id": "wolverine", "kind": "family"},{"id": "professor-x", "kind": "ally"},{"id": "caliban", "kind": "ally"}]
    }
  ],
  "the-mandarin": [
    {
      "slug": "comics",
      "affiliation": [],
      "category": "villain",
      "nameEn": "The Mandarin of the comics",
      "nameAr": "الماندرين في القصص المصوّرة",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/b/bb/Mandarin_%28Earth-616%29_from_Iron_Man_Vol_7_18_Helmet_Variant_cover_001.jpg/revision/latest?cb=20261205224156",
      "species": "Human",
      "powers": [
        {
          "en": "Ten rings, each with a power of its own",
          "ar": "عشرة خواتم لكل منها قوة مختلفة"
        },
        {
          "en": "Ice, fire, lightning and black light",
          "ar": "جليد ونار وبرق وضوء أسود"
        },
        {
          "en": "One ring takes matter apart",
          "ar": "خاتم منها يفكك المادة"
        },
        {
          "en": "One bends minds, one moves the air",
          "ar": "خاتم يطوّع العقول وآخر يحرك الهواء"
        },
        {
          "en": "Splits steel with his bare hand",
          "ar": "يشقّ الفولاذ بيده العارية"
        },
        {
          "en": "A scientist as good as his enemy",
          "ar": "عالم لا يقل عن عدوه"
        }
      ],
      "origin": {
        "en": "He spent his fortune learning to fight and rule, then found a dead starship in a valley and ten rings in its engine. He has been Iron Man's great enemy since 1964.",
        "ar": "أنفق ثروته ليتعلم القتال والحكم، ثم عثر في وادٍ على سفينة فضائية ميتة وفي محركها عشرة خواتم. وهو العدو الأكبر لآيرون مان منذ عام 1964."
      },
      "titles": [
        "iron-man-1994"
      ],
      "placement": {
        "below": "sprite"
      },
      "related": [
        {
          "id": "iron-man",
          "kind": "enemy"
        },
        {
          "id": "fin-fang-foom",
          "kind": "ally"
        }
      ]
    }
  ],
  "taskmaster": [
    {
      "slug": "comics",
      "affiliation": [],
      "category": "antivillain",
      "nameEn": "Tony Masters, Taskmaster",
      "nameAr": "توني ماسترز، تاسك ماستر",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/c/c5/Anthony_Masters_%28Earth-616%29_from_Daredevil_Vol_8_23_001.jpg/revision/latest?cb=20260805185041",
      "species": "Enhanced human",
      "powers": [
        {
          "en": "Copies any move he sees, once",
          "ar": "ينسخ أي حركة يراها من مرة واحدة"
        },
        {
          "en": "Cap's shield, Hawkeye's aim, Panther's feet",
          "ar": "درع كاب ورماية هوك آي وخفة بلاك بانثر"
        },
        {
          "en": "Fast-forward film makes him faster",
          "ar": "مشاهدة فيلم مسرّع تزيده سرعة"
        },
        {
          "en": "Runs schools for henchmen",
          "ar": "يدير مدارس لتدريب الأتباع"
        },
        {
          "en": "Every new skill pushes out a memory",
          "ar": "كل مهارة جديدة تطرد ذكرى"
        }
      ],
      "origin": {
        "en": "He could have been a hero and looked at what it paid. He trains other people's henchmen instead, and has forgotten that he had a wife (Avengers #195, 1980).",
        "ar": "كان يمكنه أن يكون بطلًا، ثم نظر إلى الأجر. فصار يدرّب أتباع الآخرين، ونسي أن له زوجة (Avengers، العدد 195، 1980)."
      },
      "titles": [
        "ultimate-spider-man"
      ],
      "placement": {
        "below": "captain-america-sam-wilson"
      },
      "related": [
        {
          "id": "captain-america",
          "kind": "enemy"
        },
        {
          "id": "deadpool",
          "kind": "ally"
        },
        {
          "id": "ant-man",
          "kind": "enemy"
        }
      ]
    }
  ],
  "ulysses-klaue": [
    {
      "slug": "klaw",
      "affiliation": [],
      "category": "villain",
      "nameEn": "Klaw, Master of Sound",
      "nameAr": "كلاو، سيد الصوت",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/1/10/Ulysses_Klaw_%28Earth-616%29_from_Superior_Carnage_Vol_1_1_001.jpg/revision/latest?cb=20130718233151",
      "species": "Energy being",
      "powers": [
        {
          "en": "His body is made of solid sound",
          "ar": "جسده مصنوع من صوت صلب"
        },
        {
          "en": "Cut him apart, and he joins up again",
          "ar": "إن قُطّع عاد والتحم"
        },
        {
          "en": "Blasts that shatter stone and bone",
          "ar": "موجات تحطم الحجر والعظم"
        },
        {
          "en": "Makes creatures out of noise",
          "ar": "يصنع مخلوقات من الضجيج"
        },
        {
          "en": "Lifts tons, and cannot be bled",
          "ar": "يرفع أطنانًا ولا ينزف"
        },
        {
          "en": "Vibranium drinks him up",
          "ar": "الفايبرانيوم يمتصّه"
        }
      ],
      "origin": {
        "en": "He killed T'Chaka for vibranium and lost a hand to a boy with his own weapon. Then he stepped into his sound converter, and came out as the sound (Fantastic Four #56, 1966).",
        "ar": "قتل تشاكا طمعًا في الفايبرانيوم، وفقد يده على يد صبي بسلاحه هو. ثم دخل محوّل الصوت الذي صنعه، وخرج وقد صار صوتًا (Fantastic Four، العدد 56، 1966)."
      },
      "titles": [
        "fantastic-four-1994",
        "fantastic-four-worlds-greatest-heroes",
        "avengers-earths-mightiest-heroes"
      ],
      "placement": {
        "below": "living-laser"
      },
      "related": [
        {
          "id": "black-panther",
          "kind": "enemy"
        },
        {
          "id": "tchaka",
          "kind": "enemy"
        },
        {
          "id": "mister-fantastic",
          "kind": "enemy"
        }
      ]
    }
  ],
  "mordo": [
    {
      "slug": "comics",
      "affiliation": [],
      "category": "villain",
      "nameEn": "Baron Mordo of the comics",
      "nameAr": "البارون موردو في القصص المصوّرة",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/4/44/Secret_Empire_Vol_1_7_Villain_Variant_Textless.jpg/revision/latest?cb=20170418160718",
      "species": "Human",
      "powers": [
        {
          "en": "Black magic, and few do it better",
          "ar": "سحر أسود لا يجيده مثله إلا قلة"
        },
        {
          "en": "Borrows power from Dormammu",
          "ar": "يستعير القوة من دورمامو"
        },
        {
          "en": "Leaves his body and fights as a spirit",
          "ar": "يغادر جسده ويقاتل روحًا"
        },
        {
          "en": "Hypnotises across an ocean",
          "ar": "ينوّم ضحيته عبر المحيط"
        },
        {
          "en": "Calls demons he cannot always send back",
          "ar": "يستدعي شياطين لا يقدر دائمًا على صرفها"
        }
      ],
      "origin": {
        "en": "The Ancient One's first pupil, a Transylvanian nobleman who planned to murder him. The Ancient One knew, and kept him close. Stephen Strange found out and stayed to stop it.",
        "ar": "أول تلاميذ القديم، نبيل من ترانسلفانيا خطط لقتله. كان القديم يعلم وأبقاه قريبًا منه. واكتشف ستيفن سترينج الأمر فبقي ليمنعه."
      },
      "titles": [],
      "placement": {
        "below": "daimon-helstrom"
      },
      "related": [
        {
          "id": "doctor-strange",
          "kind": "enemy"
        },
        {
          "id": "the-ancient-one",
          "kind": "enemy"
        },
        {
          "id": "dormammu",
          "kind": "ally"
        }
      ]
    }
  ],
  "valkyrie": [
    {
      "slug": "brunnhilde",
      "affiliation": [],
      "category": "hero",
      "nameEn": "Brunnhilde of the comics",
      "nameAr": "برونهيلده في القصص المصوّرة",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/b/bc/Brunnhilde_%28Earth-616%29_from_Asgardians_of_the_Galaxy_Vol_1_8_cover_001.jpg/revision/latest?cb=20200201034107",
      "species": "Asgardian",
      "powers": [
        {
          "en": "Lifts about forty-five tons",
          "ar": "ترفع نحو خمسة وأربعين طنًا"
        },
        {
          "en": "Dragonfang, carved from a dragon's tooth",
          "ar": "سيف «ناب التنين» المنحوت من نابه"
        },
        {
          "en": "Knows when someone is about to die",
          "ar": "تعرف متى يقترب موت أحدهم"
        },
        {
          "en": "Carries the dead to Valhalla",
          "ar": "تحمل الموتى إلى فالهالا"
        },
        {
          "en": "Rides Aragorn, a winged horse",
          "ar": "تمتطي الحصان المجنح أراغورن"
        },
        {
          "en": "Three thousand years of war",
          "ar": "ثلاثة آلاف عام من الحرب"
        }
      ],
      "origin": {
        "en": "Odin's first choice to lead the Valkyrior. The Enchantress stole her body for centuries, and she came back in someone else's to join the Defenders.",
        "ar": "أول من اختارها أودين لقيادة الفالكيري. سرقت الساحرة جسدها قرونًا، ثم عادت في جسد امرأة أخرى لتنضم إلى المدافعين."
      },
      "titles": [],
      "placement": {
        "below": "thena"
      },
      "related": [{"id": "enchantress", "kind": "enemy"},{"id": "thor", "kind": "friend"},{"id": "nighthawk", "kind": "ally"}]
    }
  ],
  "nate-grey": [
    {
      "slug": "age-of-x-man",
      "affiliation": [],
      "category": "antivillain",
      "nameEn": "Nate Grey (Age of X-Man)",
      "nameAr": "نيت غراي (عصر إكس مان)",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/5/57/Age_of_X-Man_Alpha_Vol_1_1_Portacio_Variant_Textless.jpg/revision/latest?cb=20191112010223",
      "species": "Mutant",
      "powers": [
        {
          "en": "Rebuilt the world the way he wanted it",
          "ar": "أعاد بناء العالم كما أراده"
        },
        {
          "en": "Rewrote every mutant's memories",
          "ar": "أعاد كتابة ذكريات كل المتحولين"
        },
        {
          "en": "Beat the assembled X-Men by thinking",
          "ar": "هزم الإكس مِن مجتمعين بفكره"
        },
        {
          "en": "Holds a Life Seed inside him",
          "ar": "يحمل في داخله بذرة حياة"
        },
        {
          "en": "It is killing him as he uses it",
          "ar": "وهي تقتله كلما استخدمها"
        }
      ],
      "origin": {
        "en": "He comes back certain that love and family are what mutants die of. So he makes a world without either, where everyone is safe and nobody can remember what is missing (2019).",
        "ar": "يعود واثقًا بأن الحب والعائلة هما ما يموت المتحولون بسببه. فيصنع عالمًا بلا هذا ولا ذاك، الجميع فيه آمنون ولا يتذكر أحد ما ينقصه (2019)."
      },
      "titles": [],
      "placement": {
        "below": "onslaught"
      },
      "related": [
        {
          "id": "jean-grey",
          "kind": "enemy"
        },
        {
          "id": "legion",
          "kind": "enemy"
        },
        {
          "id": "magneto",
          "kind": "ally"
        }
      ]
    }
  ],
  "love": [
    {
      "slug": "mortal",
      "affiliation": [],
      "category": "supporting",
      "nameEn": "Love, before Eternity",
      "nameAr": "لَف قبل الأزَل",
      "image": "/art/love-mortal.jpg",
      "species": "Alien",
      "powers": [
        {
          "en": "No powers: she is a child, and hungry",
          "ar": "بلا قوى: طفلة جائعة"
        },
        {
          "en": "Faith in a god who is not listening",
          "ar": "إيمان بإله لا يصغي"
        },
        {
          "en": "The one thing her father has left",
          "ar": "كل ما بقي لأبيها"
        }
      ],
      "origin": {
        "en": "A girl crossing a desert in her father's arms, praying to a god with a garden full of fruit. What happens to her there is the reason for everything Gorr does next.",
        "ar": "فتاة تعبر صحراء بين ذراعي أبيها، ويصليان لإله يملك بستانًا مليئًا بالثمار. وما يحدث لها هناك هو سبب كل ما يفعله غور بعد ذلك."
      },
      "titles": [
        "thor-love-and-thunder"
      ],
      "placement": {
        "below": "morgan-stark"
      },
      "related": [
        {
          "id": "gorr",
          "kind": "ally"
        }
      ]
    }
  ],
  "modok": [
    {
      "slug": "quantumania",
      "affiliation": [],
      "category": "villain",
      "nameEn": "MODOK (Quantumania)",
      "nameAr": "مودوك (كوانتومانيا)",
      "image": "https://static.wikia.nocookie.net/marvelcinematicuniverse/images/c/c6/MODOK_%28Darren_Cross%29_Infobox.jpg/revision/latest?cb=20231026032837",
      "species": "Cyborg",
      "powers": [
        {
          "en": "Flies in an armoured hover chair",
          "ar": "يطير على كرسي مدرّع"
        },
        {
          "en": "Lasers and rockets fold out of it",
          "ar": "تخرج منه أشعة ليزر وصواريخ"
        },
        {
          "en": "Buzzsaw arms made of energy",
          "ar": "أذرع بمناشير من الطاقة"
        },
        {
          "en": "Fires a beam from his forehead",
          "ar": "يطلق شعاعًا من جبينه"
        },
        {
          "en": "No telepathy: the chair is the weapon",
          "ar": "لا يقرأ العقول، فسلاحه هو الكرسي"
        }
      ],
      "origin": {
        "en": "Not George Tarleton. Kang found a man broken by the Quantum Realm, his head swollen and his body shrunk, and built a flying weapon around him. Now he hunts for Kang, and he has an old score to settle with Scott Lang.",
        "ar": "ليس جورج تارلتون. وجد كانغ رجلًا شوّهه عالم الكم، تضخّم رأسه وانكمش جسده، فبنى حوله سلاحًا طائرًا. صار يصطاد لحساب كانغ، وله مع سكوت لانغ ثأر قديم."
      },
      "titles": [
        "ant-man-and-the-wasp-quantumania"
      ],
      "placement": {
        "below": "cassie-lang"
      },
      "related": [
        {
          "id": "kang",
          "kind": "ally"
        },
        {
          "id": "ant-man",
          "kind": "enemy"
        },
        {
          "id": "cassie-lang",
          "kind": "enemy"
        }
      ]
    },
    {
      "slug": "animated-series",
      "affiliation": [],
      "category": "villain",
      "nameEn": "MODOK (2021 series)",
      "nameAr": "مودوك (مسلسل 2021)",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/9/90/George_Tarleton_%28Earth-1226%29_from_Marvel%27s_M.O.D.O.K._Season_1_1_001.png/revision/latest?cb=20210525135220",
      "species": "Human mutate",
      "powers": [
        {
          "en": "Blasts people with his mind",
          "ar": "يقذف خصومه بطاقة عقله"
        },
        {
          "en": "A computer for a brain",
          "ar": "دماغه حاسوب"
        },
        {
          "en": "Builds robots, portals and mind-swappers",
          "ar": "يصنع روبوتات وبوابات وأجهزة تبديل العقول"
        },
        {
          "en": "Flies in a hover chair",
          "ar": "يطير على كرسي معلّق"
        },
        {
          "en": "Helpless once he is out of it",
          "ar": "عاجز متى فارق كرسيه"
        }
      ],
      "origin": {
        "en": "He runs A.I.M., and he has run it into bankruptcy. A tech company buys him out, his wife wants a divorce, and he still means to rule the world by the weekend. This one was born with the head.",
        "ar": "يدير منظمة A.I.M. وقد أوصلها إلى الإفلاس. تشتريها منه شركة تقنية، وتطلب زوجته الطلاق، وهو ما زال ينوي حكم العالم قبل نهاية الأسبوع. وقد وُلد هذا برأسه الضخم."
      },
      "titles": [
        "modok-s1"
      ],
      "placement": {
        "below": "ivan-vanko"
      },
      "related": [
        {
          "id": "iron-man",
          "kind": "enemy"
        }
      ]
    },
    {
      "slug": "superior",
      "affiliation": [
        "Avengers",
        "Secret Avengers",
        "S.H.I.E.L.D."
      ],
      "category": "villain",
      "nameEn": "MODOK Superior",
      "nameAr": "مودوك المتفوّق",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/2/29/X-Men_Vol_6_22_Trading_Card_Variant_Textless.jpg/revision/latest?cb=20241207205418",
      "species": "Clone",
      "powers": [
        {
          "en": "Every mental power the first one had",
          "ar": "كل قدرات الأول الذهنية"
        },
        {
          "en": "Moves things with his mind",
          "ar": "يحرّك الأشياء بعقله"
        },
        {
          "en": "Works out the odds until he all but sees ahead",
          "ar": "يحسب الاحتمالات حتى يكاد يرى ما سيقع"
        },
        {
          "en": "Built with few nerves, so pain barely lands",
          "ar": "جسد قليل الأعصاب لا يكاد يشعر بالألم"
        },
        {
          "en": "Builds robots and a giant battle suit",
          "ar": "يصنع الروبوتات وبدلة قتال عملاقة"
        }
      ],
      "origin": {
        "en": "A copy of MODOK's brain, hidden away and grown a new body after the first one fell (Hulk #29, 2008 series). He has none of George Tarleton's regrets. He once joined S.H.I.E.L.D. to destroy it, and fell for Maria Hill instead.",
        "ar": "نسخة من دماغ مودوك أُخفيت ثم مُنحت جسدًا جديدًا بعد سقوط الأول (Hulk، العدد 29، سلسلة 2008). لا يحمل شيئًا من ندم جورج تارلتون. انضم مرة إلى شيلد ليدمّرها، فوقع في حب ماريا هيل."
      },
      "titles": [],
      "placement": {
        "above": "bastion"
      },
      "related": [
        {
          "id": "maria-hill",
          "kind": "ally"
        },
        {
          "id": "phil-coulson",
          "kind": "ally"
        },
        {
          "id": "gwenpool",
          "kind": "enemy"
        },
        {
          "id": "hulk",
          "kind": "enemy"
        }
      ]
    },
    {
      "slug": "brodok",
      "affiliation": [],
      "category": "villain",
      "nameEn": "BRODOK",
      "nameAr": "برودوك",
      "image": "/art/modok-brodok.jpg",
      "species": "Cyborg",
      "powers": [
        {
          "en": "Designed Overwhelmingly for Kissing",
          "ar": "صُمم للتقبيل قبل كل شيء"
        },
        {
          "en": "A muscular body he built for himself",
          "ar": "جسد مفتول العضلات صنعه لنفسه"
        },
        {
          "en": "Turns people into giant monsters",
          "ar": "يحوّل الناس إلى وحوش عملاقة"
        },
        {
          "en": "Brainwashes those he changes",
          "ar": "يغسل أدمغة من يحوّلهم"
        },
        {
          "en": "MODOK Superior's genius underneath",
          "ar": "وراءه عبقرية مودوك المتفوّق"
        }
      ],
      "origin": {
        "en": "MODOK Superior wanted to be loved, so he built a handsome body and moved to Los Angeles. The city turned him down. He turned the women who said no into giants and set them on it, until Kate Bishop's West Coast Avengers saw through the hair (West Coast Avengers, 2018).",
        "ar": "أراد مودوك المتفوّق أن يُحَب، فصنع جسدًا وسيمًا وانتقل إلى لوس أنجلوس، فصدّته المدينة. حوّل النساء اللواتي رفضنه إلى عملاقات وأطلقهن عليها، إلى أن كشفه منتقمو الساحل الغربي بقيادة كيت بيشوب (West Coast Avengers، 2018)."
      },
      "titles": [],
      "placement": {
        "below": "ghost"
      },
      "related": [
        {
          "id": "kate-bishop",
          "kind": "enemy"
        },
        {
          "id": "gwenpool",
          "kind": "enemy"
        },
        {
          "id": "america-chavez",
          "kind": "enemy"
        },
        {
          "id": "quentin-quire",
          "kind": "enemy"
        }
      ]
    }
  ],
  "the-leader": [
    {
      "slug": "comics",
      "affiliation": [],
      "category": "villain",
      "nameEn": "The Leader of the comics",
      "nameAr": "الزعيم في القصص المصوّرة",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/d/df/Samuel_Sterns_%28Earth-616%29_from_Incredible_Hulk_Vol_1_342_001.jpg/revision/latest?cb=20200624064328",
      "species": "Gamma mutate",
      "powers": [
        {
          "en": "Remembers everything he has ever seen",
          "ar": "يتذكر كل ما رآه في حياته"
        },
        {
          "en": "Armies of plastic Humanoids",
          "ar": "جيوش من البشر البلاستيكيين"
        },
        {
          "en": "Levelled a town with a gamma bomb",
          "ar": "سوّى بلدة بالأرض بقنبلة غاما"
        },
        {
          "en": "Reads and bends weaker minds",
          "ar": "يقرأ العقول الأضعف ويطوّعها"
        },
        {
          "en": "Has out-planned the Hulk for sixty years",
          "ar": "يخطط ضد هالك منذ ستين عامًا"
        }
      ],
      "origin": {
        "en": "A janitor moving gamma waste when it exploded. Banner's accident made a body, and his made a mind. He has wanted the world and he has wanted the Hulk, and in Middletown he killed five thousand people just to learn what gamma would make of them.",
        "ar": "كان عاملًا ينقل نفايات غاما حين انفجرت. صنع حادث بانر جسدًا، وصنع حادثه عقلًا. أراد العالم وأراد هالك، وفي ميدلتاون قتل خمسة آلاف إنسان ليعرف فقط ما تصنعه غاما بهم."
      },
      "related": [
        {"id": "modok", "kind": "ally"},
        {"id": "hulk", "kind": "enemy"},
        {"id": "thaddeus-ross", "kind": "enemy"}
      ],
      "titles": [],
      "placement": {
        "below": "jubilee"
      }
    },
    {
      "slug": "immortal-hulk",
      "affiliation": [],
      "category": "villain",
      "nameEn": "The Leader (Immortal Hulk)",
      "nameAr": "الزعيم (هالك الخالد)",
      "image": "/art/leader-immortal.jpg",
      "species": "Gamma mutate",
      "powers": [
        {
          "en": "Comes and goes through the Green Door",
          "ar": "يعبر الباب الأخضر ذهابًا وإيابًا"
        },
        {
          "en": "Wore Rick Jones's body as a disguise",
          "ar": "تخفّى في جسد ريك جونز"
        },
        {
          "en": "Dragged the Hulk's soul down to hell",
          "ar": "جرّ روح هالك إلى الجحيم"
        },
        {
          "en": "Carries the One Below All inside him",
          "ar": "يحمل في داخله الواحد تحت الجميع"
        },
        {
          "en": "Death has stopped applying to him",
          "ar": "لم يعد الموت يسري عليه"
        }
      ],
      "origin": {
        "en": "He understood before anyone else what gamma really was: a door, with something waiting under it. He learned to walk through it and used it to take the Hulk apart from the inside. Then the thing below used him in turn.",
        "ar": "فهم قبل غيره ما هي غاما حقًا: باب، وتحته شيء ينتظر. تعلّم أن يعبره واستخدمه ليفكك هالك من الداخل. ثم جاء دور الشيء الذي في الأسفل، فاستخدمه هو."
      },
      "related": [
        {"id": "the-one-below-all", "kind": "host"},
        {"id": "brian-banner", "kind": "ally"},
        {"id": "hulk", "kind": "enemy"},
        {"id": "betty-ross", "kind": "enemy"},
        {"id": "sasquatch", "kind": "enemy"}
      ],
      "titles": [],
      "placement": {
        "above": "hulk"
      }
    },
  ],
  "quake": [
    {
      "slug": "comics",
      "affiliation": [
        "S.H.I.E.L.D.",
        "Secret Warriors",
        "Avengers"
      ],
      "category": "hero",
      "nameEn": "Quake of the comics",
      "nameAr": "كويك في القصص المصوّرة",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/2/24/Thanos_Vol_2_6_ResurrXion_Variant_Textless.jpg/revision/latest?cb=20171229160400",
      "species": "Enhanced human",
      "powers": [
        {
          "en": "Burst Wolverine's heart from a distance",
          "ar": "فجّرت قلب وولفرين عن بعد"
        },
        {
          "en": "Aims an earthquake at a single bone",
          "ar": "توجّه زلزالًا إلى عظمة واحدة"
        },
        {
          "en": "Her mind is shielded against telepaths",
          "ar": "عقلها محصّن ضد قارئي الأفكار"
        },
        {
          "en": "Nick Fury's best student",
          "ar": "أفضل تلامذة نيك فيوري"
        },
        {
          "en": "Ran S.H.I.E.L.D. as its director",
          "ar": "أدارت شيلد مديرةً لها"
        }
      ],
      "origin": {
        "en": "The daughter of Mister Hyde, raised by strangers and arrested for shoplifting on the day the ground started to shake for her. Fury trained her for wars no one would admit to. She led his Secret Warriors, and later the whole agency.",
        "ar": "ابنة مستر هايد، ربّاها غرباء، وقُبض عليها بتهمة سرقة متجر يوم بدأت الأرض تهتز لها. درّبها فيوري على حروب لا يعترف بها أحد. قادت محاربيه السريين، ثم الوكالة كلها."
      },
      "related": [{"id": "mister-hyde", "kind": "family"},{"id": "nick-fury", "kind": "ally"},{"id": "phobos", "kind": "ally"},{"id": "captain-america", "kind": "ally"},{"id": "phil-coulson", "kind": "friend"},{"id": "baron-strucker", "kind": "enemy"}],
      "titles": [],
      "placement": {
        "below": "shang-chi"
      }
    },
  ],
  "enchantress": [
    {
      "slug": "ultimate",
      "affiliation": [
        "Asgard",
        "Magic"
      ],
      "category": "villain",
      "nameEn": "Enchantress (Ultimate)",
      "nameAr": "ألتيميت الساحرة",
      "image": "/art/enchantress-ultimate.jpg",
      "species": "Asgardian",
      "powers": [
        {
          "en": "Enchants women as easily as men",
          "ar": "تسحر النساء بسهولة سحرها للرجال"
        },
        {
          "en": "Turned Valkyrie and Zarda on their team",
          "ar": "قلبت فالكيري وزاردا على فريقهما"
        },
        {
          "en": "One arrow broke the spell",
          "ar": "سهم واحد كسر التعويذة"
        },
        {
          "en": "Asgardian, and long-lived",
          "ar": "أسغاردية مديدة العمر"
        }
      ],
      "origin": {
        "en": "She thought she and Loki were playing the same game against the New Ultimates. When he told her that Valkyrie was dead, she saw that nobody else had been playing. She warned him that he had gone too far, and left.",
        "ar": "ظنت أنها ولوكي يلعبان اللعبة نفسها ضد الألتيميتس الجدد. وحين أخبرها أن فالكيري ماتت أدركت أن أحدًا سواه لم يكن يلعب. حذّرته من أنه تمادى، ثم رحلت."
      },
      "related": [
        {"id": "loki", "kind": "enemy"},
        {"id": "valkyrie", "kind": "enemy"},
        {"id": "thor", "kind": "enemy"}
      ],
      "titles": [],
      "placement": {
        "below": "mordo"
      }
    },
  ],
  "lady-deathstrike": [
    {
      "slug": "x2",
      "affiliation": [
        "Weapon X"
      ],
      "category": "villain",
      "nameEn": "Lady Deathstrike (X2)",
      "nameAr": "الليدي ديثسترايك (إكس 2)",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/4/4b/Yuriko_Oyama_%28Earth-41578%29_from_X2_%28film%29_005.jpg/revision/latest?cb=20070531175818",
      "species": "Mutant",
      "powers": [
        {
          "en": "Adamantium nails that slide from her fingers",
          "ar": "أظافر أدامانتيوم تنزلق من أصابعها"
        },
        {
          "en": "Heals as fast as Wolverine",
          "ar": "تُشفى بسرعة وولفرين"
        },
        {
          "en": "Faster than he is, and as strong",
          "ar": "أسرع منه وبمثل قوته"
        },
        {
          "en": "Drugged into obeying Stryker",
          "ar": "مخدّرة لتطيع سترايكر"
        }
      ],
      "origin": {
        "en": "William Stryker's silent assistant at Alkali Lake. He did to Yuriko what he had done to Logan, then kept her mind for himself. She and Logan are the only two of their kind, and they meet in the room where both of them were made.",
        "ar": "مساعدة ويليام سترايكر الصامتة في ألكالي ليك. فعل بيوريكو ما فعله بلوغان، ثم احتفظ بعقلها لنفسه. هي ولوغان الوحيدان من نوعهما، ويلتقيان في الغرفة التي صُنع فيها كلاهما."
      },
      "related": [
        {"id": "william-stryker", "kind": "ally"},
        {"id": "wolverine", "kind": "enemy"}
      ],
      "titles": [
        "x2"
      ],
      "placement": {
        "below": "lady-deathstrike"
      }
    },
  ],
  "betty-ross": [
    {
      "slug": "red-she-hulk",
      "affiliation": [
        "Hulks",
        "Defenders"
      ],
      "category": "antihero",
      "nameEn": "Red She-Hulk",
      "nameAr": "شي هالك الحمراء",
      "image": "/art/red-she-hulk.jpg",
      "species": "Gamma mutate",
      "powers": [
        {
          "en": "Strength in the Hulk's own class",
          "ar": "قوة من طبقة هالك نفسه"
        },
        {
          "en": "Drains gamma from others by touch",
          "ar": "تسحب غاما من غيرها باللمس"
        },
        {
          "en": "Beat She-Hulk in their first fight",
          "ar": "هزمت شي هالك في أول قتال بينهما"
        },
        {
          "en": "Carries a sword that cuts magic",
          "ar": "تحمل سيفًا يقطع السحر"
        },
        {
          "en": "Red skin, black hair, and no patience",
          "ar": "جلد أحمر وشعر أسود وصبر معدوم"
        }
      ],
      "origin": {
        "en": "M.O.D.O.K. and the Leader brought Betty back from death and gave her what they had given her father. She had spent years as the woman waiting for the Hulk to calm down. As the red one, she did not wait for anybody.",
        "ar": "أعاد مودوك والزعيم بيتي من الموت ومنحاها ما منحاه لأبيها. أمضت سنوات وهي المرأة التي تنتظر أن يهدأ هالك. أما وهي حمراء فلم تنتظر أحدًا."
      },
      "related": [
        {"id": "hulk", "kind": "love"},
        {"id": "thaddeus-ross", "kind": "family"},
        {"id": "she-hulk", "kind": "ally"},
        {"id": "modok", "kind": "enemy"},
        {"id": "the-leader", "kind": "enemy"}
      ],
      "titles": [],
      "placement": {
        "above": "she-hulk"
      }
    },
    {
      "slug": "red-harpy",
      "affiliation": [
        "Hulks"
      ],
      "category": "antihero",
      "nameEn": "Red Harpy",
      "nameAr": "الهاربي الحمراء",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/2/21/Immortal_Hulk_Vol_1_20_Textless.jpg/revision/latest?cb=20190418181418",
      "species": "Gamma mutate",
      "powers": [
        {
          "en": "Wings that carry her at great speed",
          "ar": "جناحان يحملانها بسرعة هائلة"
        },
        {
          "en": "Talons that open a gamma hide",
          "ar": "مخالب تشق جلود الغاما"
        },
        {
          "en": "Ate the Hulk's heart out of his chest",
          "ar": "انتزعت قلب هالك من صدره وأكلته"
        },
        {
          "en": "Comes back when she is killed",
          "ar": "تعود كلما قُتلت"
        },
        {
          "en": "Few words, and all of them angry",
          "ar": "كلامها قليل، وكله غضب"
        }
      ],
      "origin": {
        "en": "A bullet meant for Bruce killed her at the door of her own house. She came back through the Green Door with wings and a face like a mask, and followed the Hulk to settle something with him. It was a long time before Betty spoke again.",
        "ar": "قتلتها رصاصة كانت لبروس على باب بيتها. عادت عبر الباب الأخضر بجناحين ووجه كالقناع، ولحقت بهالك لتصفي معه حسابًا. ومضى وقت طويل قبل أن تتكلم بيتي من جديد."
      },
      "related": [
        {"id": "hulk", "kind": "love"},
        {"id": "thaddeus-ross", "kind": "family"},
        {"id": "the-leader", "kind": "enemy"},
        {"id": "abomination", "kind": "enemy"}
      ],
      "titles": [],
      "placement": {
        "below": "a-bomb"
      }
    },
  ],
  "abomination": [
    {
      "slug": "she-hulk-series",
      "affiliation": [],
      "category": "antihero",
      "nameEn": "Emil Blonsky (She-Hulk series)",
      "nameAr": "إميل بلونسكي (مسلسل شي هالك)",
      "image": "/art/abomination-retreat.jpg",
      "species": "Enhanced human",
      "powers": [
        {
          "en": "Changes into the Abomination, and back, at will",
          "ar": "يتحول إلى أبومينيشن ويعود متى شاء"
        },
        {
          "en": "Kept his own mind in either shape",
          "ar": "يحتفظ بعقله في الحالتين"
        },
        {
          "en": "Traded punches with Wong in a cage",
          "ar": "تبادل اللكمات مع وونغ في قفص"
        },
        {
          "en": "Prefers haiku to fighting",
          "ar": "يفضّل شعر الهايكو على القتال"
        }
      ],
      "origin": {
        "en": "Ten years in a cell taught Blonsky to meditate, write haiku and control the change. She-Hulk argued for his parole, and he opened a retreat for people who are tired of being super. He is still as strong as the Abomination. He is only less interested in proving it.",
        "ar": "علّمت عشر سنوات في الزنزانة بلونسكي التأمل وكتابة الهايكو والتحكم بالتحول. دافعت شي هالك عن إطلاق سراحه، ففتح منتجعًا لمن تعبوا من كونهم خارقين. ما زال بقوة أبومينيشن، لكنه لم يعد مهتمًا بإثباتها."
      },
      "related": [
        {"id": "she-hulk", "kind": "ally"},
        {"id": "wong", "kind": "ally"},
        {"id": "wrecker", "kind": "ally"}
      ],
      "titles": [
        "shang-chi-and-the-legend-of-the-ten-rings",
        "she-hulk-attorney-at-law-s1"
      ],
      "placement": {
        "below": "agatha-harkness"
      }
    },
  ],
  "angela": [
    {
      "slug": "queen-of-hel",
      "affiliation": [
        "Asgard"
      ],
      "category": "antihero",
      "nameEn": "Angela, Queen of Hel",
      "nameAr": "أنجيلا ملكة هيل",
      "image": "/art/angela-queen-of-hel.jpg",
      "species": "Asgardian",
      "powers": [
        {
          "en": "Beat Hela inside Hela's own realm",
          "ar": "هزمت هيلا داخل مملكتها"
        },
        {
          "en": "Commands the power of fear itself",
          "ar": "تتحكم بقوة الخوف نفسه"
        },
        {
          "en": "Rules the armies of the dead",
          "ar": "تحكم جيوش الموتى"
        },
        {
          "en": "Won three trials no living warrior had",
          "ar": "اجتازت ثلاثة اختبارات لم يجتزها محارب حي"
        },
        {
          "en": "Every Asgardian gift she already had",
          "ar": "كل ما كانت تملكه من قوى أسغاردية"
        }
      ],
      "origin": {
        "en": "Her love, Sera, was dead, so Angela walked into Hel to bring her back. The only way to change its laws was to own them. She passed three trials, overthrew Hela and took the crown, then gave it up as soon as Sera was free.",
        "ar": "ماتت حبيبتها سيرا، فدخلت أنجيلا هيل لتعيدها. لم يكن تغيير قوانينها ممكنًا إلا بامتلاكها. اجتازت ثلاثة اختبارات وأطاحت بهيلا وأخذت التاج، ثم تخلّت عنه ما إن تحررت سيرا."
      },
      "related": [
        {"id": "odin", "kind": "family"},
        {"id": "thor", "kind": "family"},
        {"id": "hela", "kind": "enemy"}
      ],
      "titles": [],
      "placement": {
        "above": "hela"
      }
    },
    {
      "slug": "queen-of-heven",
      "affiliation": [],
      "category": "villain",
      "nameEn": "Angela, Queen of Heven",
      "nameAr": "أنجيلا ملكة هيفين",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/3/30/Aldrif_Odinsdottir_%28Earth-61449%29_from_Angela_Queen_of_Hel_Vol_1_4_001.jpg/revision/latest?cb=20170105010216",
      "species": "Asgardian",
      "powers": [
        {
          "en": "Killed the temple monster on her own",
          "ar": "قتلت وحش المعبد وحدها"
        },
        {
          "en": "Rules all the angels of Heven",
          "ar": "تحكم كل ملائكة هيفين"
        },
        {
          "en": "Fights as well with one arm",
          "ar": "تقاتل بذراع واحدة بالبراعة نفسها"
        },
        {
          "en": "Asgardian strength and long life",
          "ar": "قوة أسغاردية وعمر مديد"
        }
      ],
      "origin": {
        "en": "In this world Angela never met Sera, and no one helped her against the monster in the temple. It cost her an arm. She grew bitter, took the throne of Heven, and died fighting the Sera who came to end her rule.",
        "ar": "في هذا العالم لم تلتقِ أنجيلا بسيرا قط، ولم يساعدها أحد أمام وحش المعبد، فخسرت ذراعها. ملأتها المرارة واستولت على عرش هيفين، وماتت وهي تقاتل سيرا التي جاءت لتنهي حكمها."
      },
      "related": [
        {"id": "odin", "kind": "family"}
      ],
      "titles": [],
      "placement": {
        "below": "angela"
      }
    },
    {
      "slug": "witch-hunter",
      "affiliation": [],
      "category": "antihero",
      "nameEn": "Witch Hunter Angela",
      "nameAr": "أنجيلا صائدة الساحرات",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/e/e5/Angela_%28Earth-311%29_from_Angela_Queen_of_Hel_Vol_1_6_001.jpg/revision/latest?cb=20200129020529",
      "species": "Human",
      "powers": [
        {
          "en": "Hunts anyone who bargains with demons",
          "ar": "تطارد كل من يعقد صفقة مع الشياطين"
        },
        {
          "en": "Cuts a man in half with one swing",
          "ar": "تشق رجلًا نصفين بضربة واحدة"
        },
        {
          "en": "Recognises enchantment when she sees it",
          "ar": "تعرف السحر حين تراه"
        },
        {
          "en": "Fights side by side with Lady Serah",
          "ar": "تقاتل جنبًا إلى جنب مع الليدي سيرا"
        }
      ],
      "origin": {
        "en": "In the England of 1602, Sister Angela kills monsters for the Church with Lady Serah beside her. When they run out of witches, they turn to people who sold themselves to the Enchantress, and the Enchantress notices.",
        "ar": "في إنجلترا عام 1602 تقتل الأخت أنجيلا الوحوش باسم الكنيسة ومعها الليدي سيرا. وحين لم تبقَ ساحرات، تحولتا إلى من باعوا أنفسهم للساحرة إنشانترس، فانتبهت لهما."
      },
      "related": [
        {"id": "enchantress", "kind": "enemy"}
      ],
      "titles": [],
      "placement": {
        "below": "elektra"
      }
    },
  ],
  "dracula": [
    {
      "slug": "blade-trinity",
      "affiliation": [],
      "category": "villain",
      "nameEn": "Drake (Blade: Trinity)",
      "nameAr": "دريك (بليد: ترينيتي)",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/b/b3/Dracula_%28Earth-26320%29_from_Blade_Trinity_0001.png/revision/latest?cb=20201004194129",
      "species": "Vampire",
      "powers": [
        {
          "en": "The first vampire, and the strongest",
          "ar": "أول مصّاص دماء وأقواهم"
        },
        {
          "en": "Walks in daylight unharmed",
          "ar": "يمشي في ضوء النهار دون أذى"
        },
        {
          "en": "Takes the shape of anyone he meets",
          "ar": "يتخذ هيئة أي شخص يقابله"
        },
        {
          "en": "Matches Blade sword for sword",
          "ar": "يجاري بليد سيفًا بسيف"
        },
        {
          "en": "A demon's body under the human one",
          "ar": "جسد شيطان تحت جسده البشري"
        }
      ],
      "origin": {
        "en": "The vampires of Blade: Trinity dig up the one who started them all. He slept for centuries because the world bored him, and he finds his descendants weak. Only Blade seems to him a worthy opponent.",
        "ar": "ينبش مصّاصو الدماء في «بليد: ترينيتي» قبر أولهم جميعًا. نام قرونًا لأن العالم أضجره، ويرى أحفاده ضعفاء. وحده بليد يبدو له خصمًا يستحق."
      },
      "related": [
        {"id": "blade", "kind": "enemy"}
      ],
      "titles": [
        "blade-trinity"
      ],
      "placement": {
        "below": "killmonger"
      }
    },
    {
      "slug": "marvel-rivals",
      "affiliation": [
        "Magic"
      ],
      "category": "villain",
      "nameEn": "Dracula of Marvel Rivals",
      "nameAr": "دراكولا في مارفل رايفلز",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/5/5c/Vlad_Dracula_%28Earth-TRN1444%29_from_Marvel_Rivals_001.jpg/revision/latest?cb=20250823085719",
      "species": "Vampire",
      "powers": [
        {
          "en": "Bends time with a shard of Chronovium",
          "ar": "يلوي الزمن بشظية من الكرونوفيوم"
        },
        {
          "en": "Held New York in endless night",
          "ar": "أبقى نيويورك في ليل لا ينتهي"
        },
        {
          "en": "Turned much of a city into vampires",
          "ar": "حوّل جزءًا كبيرًا من مدينة إلى مصّاصي دماء"
        },
        {
          "en": "Captured Ratatoskr of Asgard",
          "ar": "أسر راتاتوسكر الأسغاردي"
        },
        {
          "en": "Fights with crystals of blood",
          "ar": "يقاتل ببلورات من الدم"
        }
      ],
      "origin": {
        "en": "Doctor Doom gave him a piece of broken time and a deal: keep New York's heroes busy, and his people would walk in daylight. Dracula stopped the sun over the city and let his vampires loose in the streets.",
        "ar": "أعطاه دكتور دوم قطعة من الزمن المحطّم وعرض عليه صفقة: أشغل أبطال نيويورك، فيمشي شعبك في ضوء النهار. حجب دراكولا الشمس عن المدينة وأطلق مصّاصي دمائه في شوارعها."
      },
      "related": [
        {"id": "doctor-doom", "kind": "ally"},
        {"id": "blade", "kind": "enemy"},
        {"id": "moon-knight", "kind": "enemy"},
        {"id": "cloak", "kind": "enemy"},
        {"id": "dagger", "kind": "enemy"}
      ],
      "titles": [],
      "placement": {
        "above": "wong"
      }
    },
    {
      "slug": "mutant-x",
      "affiliation": [],
      "category": "villain",
      "nameEn": "Dracula (Mutant X)",
      "nameAr": "دراكولا (Mutant X)",
      "image": "/art/dracula-mutant-x.jpg",
      "species": "Vampire",
      "powers": [
        {
          "en": "Killed most of the X-Men in one fight",
          "ar": "قتل معظم الإكس مين في قتال واحد"
        },
        {
          "en": "Beat the Six and the X-Men together",
          "ar": "هزم فريق الستة والإكس مين معًا"
        },
        {
          "en": "Turned Storm into a vampire",
          "ar": "حوّل ستورم إلى مصّاصة دماء"
        },
        {
          "en": "Changes shape and commands animals",
          "ar": "يغيّر هيئته ويأمر الحيوانات"
        }
      ],
      "origin": {
        "en": "In the Mutant X world, Dracula made Storm a vampire long before the story starts. When thieves lose his coffin in the sewers he gets out, and two teams of mutants go after him. Few come back.",
        "ar": "في عالم Mutant X حوّل دراكولا ستورم إلى مصّاصة دماء قبل بداية القصة بزمن. وحين أضاع لصوص تابوته في المجاري خرج منه، فطارده فريقان من المتحوّلين، ولم يعد منهم إلا القليل."
      },
      "related": [
        {"id": "storm", "kind": "enemy"},
        {"id": "havok", "kind": "enemy"}
      ],
      "titles": [],
      "placement": {
        "below": "krakoa"
      }
    },
  ],
  "the-hood": [
    {
      "slug": "dormammu",
      "affiliation": [
        "Magic"
      ],
      "category": "villain",
      "nameEn": "The Hood, Host of Dormammu",
      "nameAr": "ذا هود مضيف دورمامو",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/1/18/Parker_Robbins_%28Earth-616%29_from_New_Avengers_Vol_1_51_001.jpg/revision/latest?cb=20091005230738",
      "species": "Human host",
      "powers": [
        {
          "en": "Dormammu's own magic, through a human",
          "ar": "سحر دورمامو نفسه عبر جسد بشري"
        },
        {
          "en": "Raises dead supervillains to serve him",
          "ar": "يحيي الأشرار الموتى ليخدموه"
        },
        {
          "en": "Sees through Doctor Strange's illusions",
          "ar": "يرى ما وراء أوهام دكتور سترينج"
        },
        {
          "en": "Fires demonic energy as bullets",
          "ar": "يطلق طاقة شيطانية كالرصاص"
        },
        {
          "en": "Fought the New Avengers as one man",
          "ar": "قاتل المنتقمين الجدد وحده"
        }
      ],
      "origin": {
        "en": "The voice in the cloak was Dormammu, and in time it stopped asking. With that power the Hood united New York's supervillains and hunted for the next Sorcerer Supreme. Doctor Voodoo, who got the job, drove Dormammu out of him.",
        "ar": "كان الصوت في العباءة صوت دورمامو، ومع الوقت لم يعد يستأذن. بهذه القوة وحّد ذا هود أشرار نيويورك وطارد الساحر الأعظم القادم. ثم جاء دكتور فودو الذي نال المنصب وطرد دورمامو منه."
      },
      "related": [
        {"id": "dormammu", "kind": "host"},
        {"id": "madame-masque", "kind": "love"},
        {"id": "green-goblin", "kind": "ally"},
        {"id": "doctor-voodoo", "kind": "enemy"},
        {"id": "doctor-strange", "kind": "enemy"}
      ],
      "titles": [],
      "placement": {
        "below": "doctor-voodoo"
      }
    },
    {
      "slug": "infinity-gems",
      "affiliation": [],
      "category": "villain",
      "nameEn": "The Hood with the Infinity Gems",
      "nameAr": "ذا هود بأحجار اللانهاية",
      "image": "/art/the-hood-infinity-gems.jpg",
      "species": "Human",
      "powers": [
        {
          "en": "Three Gems at once: Power, Reality, Space",
          "ar": "ثلاثة أحجار معًا: القوة والواقع والفضاء"
        },
        {
          "en": "Knocked out the Red Hulk",
          "ar": "أفقد الهلك الأحمر وعيه"
        },
        {
          "en": "Held off Thor, Namor and Red Hulk together",
          "ar": "صدّ ثور ونيمور والهلك الأحمر معًا"
        },
        {
          "en": "Rewrites what is real",
          "ar": "يعيد كتابة الواقع"
        },
        {
          "en": "Teleports a team of Avengers away",
          "ar": "ينقل فريقًا من المنتقمين بعيدًا"
        }
      ],
      "origin": {
        "en": "Locked up without powers, he heard where the Infinity Gems were hidden and went to collect them. He had three when the Avengers finally tricked him. Then the Gems left him for the one hand holding the others: Iron Man's.",
        "ar": "سمع وهو سجين بلا قوى أين أُخفيت أحجار اللانهاية، فمضى يجمعها. كان معه ثلاثة حين خدعه المنتقمون أخيرًا. ثم تركته الأحجار إلى اليد التي تحمل بقيتها: يد آيرون مان."
      },
      "related": [
        {"id": "iron-man", "kind": "enemy"},
        {"id": "captain-america", "kind": "enemy"},
        {"id": "thor", "kind": "enemy"},
        {"id": "thaddeus-ross", "kind": "enemy"}
      ],
      "titles": [],
      "placement": {
        "below": "rachel-summers"
      }
    },
    {
      "slug": "ghost-rider",
      "affiliation": [
        "Magic"
      ],
      "category": "villain",
      "nameEn": "The Hood, Spirit of Vengeance",
      "nameAr": "ذا هود روح الانتقام",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/5/53/Parker_Robbins_%28Earth-616%29_from_Ghost_Rider_Final_Vengeance_Vol_1_1_001.jpg/revision/latest?cb=20240418171645",
      "species": "Human host",
      "powers": [
        {
          "en": "Carries Zarathos, Johnny Blaze's own spirit",
          "ar": "يحمل زاراثوس، روح جوني بليز نفسها"
        },
        {
          "en": "Hellfire in his hands and his guns",
          "ar": "نار الجحيم في يديه ومسدسيه"
        },
        {
          "en": "Ran his chain through Johnny Blaze",
          "ar": "اخترق جوني بليز بسلسلته"
        },
        {
          "en": "Heals as man and as skeleton",
          "ar": "يُشفى إنسانًا وهيكلًا عظميًا"
        }
      ],
      "origin": {
        "en": "Tired of being powerless, he made a deal with Mephisto and took the Ghost Rider from Johnny Blaze. Then came the price: kill his own wife and daughter. He offered his soul instead, and it cost him the fire.",
        "ar": "سئم العجز فعقد صفقة مع مفيستو وأخذ الغوست رايدر من جوني بليز. ثم جاء الثمن: أن يقتل زوجته وابنته. عرض روحه بدلًا منهما، فخسر النار."
      },
      "related": [
        {"id": "mephisto", "kind": "enemy"},
        {"id": "ghost-rider", "kind": "enemy"}
      ],
      "titles": [],
      "placement": {
        "below": "ghost-rider"
      }
    },
    {
      "slug": "marvel-rivals",
      "affiliation": [
        "Magic"
      ],
      "category": "villain",
      "nameEn": "The Hood of Marvel Rivals",
      "nameAr": "ذا هود في مارفل رايفلز",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/b/b6/Parker_Robbins_%28Earth-TRN1444%29_from_Marvel_Rivals_002.png/revision/latest?cb=20260820211657",
      "species": "Human",
      "powers": [
        {
          "en": "A cloak that carries the will of Oblivion",
          "ar": "عباءة تحمل إرادة أوبليفيون"
        },
        {
          "en": "Turns half demon as his power builds",
          "ar": "يصير نصف شيطان كلما تراكمت قوته"
        },
        {
          "en": "Demon-charged pistols that rarely miss",
          "ar": "مسدسان مشحونان بقوة شيطانية نادرًا ما يخطئان"
        },
        {
          "en": "Shields himself behind the cloak",
          "ar": "يحتمي بعباءته"
        },
        {
          "en": "Cut down Gambit in Thebes",
          "ar": "أسقط غامبيت في طيبة"
        }
      ],
      "origin": {
        "en": "A boy who idolised Captain America until his world's Cap died and the Kingpin ruined his family. He stole an enchanted cloak from the prison that held him. Now he cannot tell which orders are his and which are Oblivion's.",
        "ar": "فتى كان كابتن أمريكا مثله الأعلى، حتى مات كابتن عالمه ودمّر الكينغبن عائلته. سرق عباءة مسحورة من السجن الذي كان فيه. ولم يعد يعرف أي الأوامر أوامره وأيها أوامر أوبليفيون."
      },
      "related": [
        {"id": "captain-america", "kind": "ally"},
        {"id": "kingpin", "kind": "enemy"}
      ],
      "titles": [],
      "placement": {
        "above": "kaecilius"
      }
    },
  ],
  "luna-snow": [
    {
      "slug": "marvel-rivals",
      "affiliation": [],
      "category": "hero",
      "nameEn": "Luna Snow of Marvel Rivals",
      "nameAr": "لونا سنو في مارفل رايفلز",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/4/46/Seol_Hee_%28Earth-TRN1444%29_from_Marvel_Rivals_002.png/revision/latest?cb=20260217100533",
      "species": "Human mutate",
      "powers": [
        {
          "en": "Held back a tsunami with her ice",
          "ar": "صدّت موجة تسونامي بجليدها"
        },
        {
          "en": "Healed the sea beast that caused it",
          "ar": "شفت وحش البحر الذي تسبب بها"
        },
        {
          "en": "Ice that heals friends and hurts enemies",
          "ar": "جليد يشفي الأصدقاء ويؤذي الأعداء"
        },
        {
          "en": "Keeps the peace between nations",
          "ar": "تحفظ السلام بين الدول"
        },
        {
          "en": "Sings through the fight",
          "ar": "تغني وسط القتال"
        }
      ],
      "origin": {
        "en": "In the game she is a star and a peacemaker. A wounded creature from Atlantis sent a tsunami at her summer concert. She froze the wave, healed the creature, and stopped a war between Korea and the sea.",
        "ar": "في اللعبة هي نجمة وصانعة سلام. أطلق مخلوق جريح من أتلانتس موجة تسونامي نحو حفلها الصيفي. جمّدت الموجة وشفت المخلوق، فأوقفت حربًا بين كوريا والبحر."
      },
      "related": [
        {"id": "white-fox", "kind": "ally"},
        {"id": "namor", "kind": "ally"},
        {"id": "kingpin", "kind": "enemy"}
      ],
      "titles": [],
      "placement": {
        "above": "magma"
      }
    },
  ],
  "white-fox": [
    {
      "slug": "marvel-rivals",
      "affiliation": [],
      "category": "hero",
      "nameEn": "White Fox of Marvel Rivals",
      "nameAr": "وايت فوكس في مارفل رايفلز",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/d/d7/Ami_Han_%28Earth-TRN1444%29_from_Marvel_Rivals_001.png/revision/latest?cb=20260317180136",
      "species": "Kumiho",
      "powers": [
        {
          "en": "Fox marbles that seek out friend or foe",
          "ar": "كرات ثعلب تلاحق الصديق والعدو"
        },
        {
          "en": "Spirit tails that charm her enemies",
          "ar": "ذيول روحية تسحر أعداءها"
        },
        {
          "en": "Teleports to an ally through walls",
          "ar": "تنتقل إلى حليفها عبر الجدران"
        },
        {
          "en": "Makes her team untouchable for a moment",
          "ar": "تجعل فريقها محصّنًا للحظات"
        },
        {
          "en": "Runs Korea's superhuman agency",
          "ar": "تدير وكالة الخارقين في كوريا"
        }
      ],
      "origin": {
        "en": "The director of Tiger Division worked with Mayor Fisk until he started arresting heroes, Luna Snow among them. So she slipped into locked-down New York to stop him. She carries a shard of the sword a friend gave up to save her.",
        "ar": "عملت مديرة «تايغر ديفيجن» مع العمدة فيسك حتى بدأ يعتقل الأبطال، ومنهم لونا سنو. فتسللت إلى نيويورك المغلقة لتوقفه. وتحمل معها شظية من السيف الذي ضحّى به صديق لينقذها."
      },
      "related": [
        {"id": "luna-snow", "kind": "ally"},
        {"id": "kingpin", "kind": "enemy"}
      ],
      "titles": [],
      "placement": {
        "below": "werewolf-by-night"
      }
    },
  ],
  "rocket": [
    {
      "slug": "marvel-rivals",
      "affiliation": [
        "Guardians of the Galaxy"
      ],
      "category": "hero",
      "nameEn": "Rocket of Marvel Rivals",
      "nameAr": "روكيت في مارفل رايفلز",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/0/08/Rocket_Raccoon_%28Earth-TRN1444%29_from_Marvel_Rivals_001.png/revision/latest?cb=20241207212042",
      "species": "Uplifted raccoon",
      "powers": [
        {
          "en": "A machine that brings the fallen back",
          "ar": "آلة تعيد من سقط إلى القتال"
        },
        {
          "en": "Healing orbs from a gun he built",
          "ar": "كرات شفاء من مسدس صنعه بنفسه"
        },
        {
          "en": "An amplifier that boosts the whole team",
          "ar": "مضخّم يقوّي الفريق كله"
        },
        {
          "en": "Runs up walls, and jets away",
          "ar": "يركض على الجدران وينفث مبتعدًا"
        }
      ],
      "origin": {
        "en": "Star-Lord took a job exploring Klyntar, and Rocket came along for easy money. Then time broke. In the game he keeps everyone else alive, and complains about it.",
        "ar": "قبل ستار لورد مهمة لاستكشاف كلينتار، ورافقه روكيت طمعًا في مال سهل. ثم تحطّم الزمن. في اللعبة هو من يبقي الجميع أحياء، ولا يكفّ عن التذمر."
      },
      "related": [{"id": "groot", "kind": "friend"},{"id": "groot", "kind": "family"},{"id": "star-lord", "kind": "friend"},{"id": "mantis", "kind": "ally"},{"id": "adam-warlock", "kind": "ally"},{"id": "knull", "kind": "enemy"}],
      "titles": [],
      "placement": {
        "below": "jack-o-lantern"
      }
    },
  ],
  "mantis": [
    {
      "slug": "celestial-madonna",
      "affiliation": [
        "Avengers"
      ],
      "category": "hero",
      "nameEn": "Mantis, the Celestial Madonna",
      "nameAr": "مانتيس الأم السماوية",
      "image": "/art/mantis-celestial-madonna.jpg",
      "species": "Human",
      "powers": [
        {
          "en": "Her spirit crosses space without her body",
          "ar": "تعبر روحها الفضاء بلا جسدها"
        },
        {
          "en": "Grows a new body from a planet's plants",
          "ar": "تصنع جسدًا جديدًا من نباتات الكوكب"
        },
        {
          "en": "Trained by the Priests of Pama",
          "ar": "درّبها كهنة باما"
        },
        {
          "en": "Finds the weak point in anyone",
          "ar": "تجد نقطة الضعف في أي خصم"
        },
        {
          "en": "Speaks with the Cotati, thinking trees",
          "ar": "تخاطب الكوتاتي، الأشجار العاقلة"
        },
        {
          "en": "Kang crossed time to take her",
          "ar": "عبر كانغ الزمن ليأخذها"
        }
      ],
      "origin": {
        "en": "The Mantis of the 1970s Avengers: a human raised by alien priests in Vietnam, who thought she was nobody special. Kang knew better. She was meant to bear the most important child in the cosmos, and she left Earth to do it.",
        "ar": "هي مانتيس المنتقمين في السبعينيات: بشرية ربّاها كهنة فضائيون في فيتنام وظنّت أنها امرأة عادية. كان كانغ يعرف الحقيقة. كُتب لها أن تنجب أهم طفل في الكون، فغادرت الأرض لأجل ذلك."
      },
      "related": [
        {"id": "swordsman", "kind": "love"},
        {"id": "vision", "kind": "ally"},
        {"id": "moondragon", "kind": "ally"},
        {"id": "scarlet-witch", "kind": "ally"},
        {"id": "kang", "kind": "enemy"}
      ],
      "titles": [],
      "placement": {
        "below": "hellion"
      }
    },
  ],
  "jubilee": [
    {
      "slug": "vampire",
      "affiliation": [
        "X-Men"
      ],
      "category": "hero",
      "nameEn": "Vampire Jubilee",
      "nameAr": "جوبيلي مصّاصة الدماء",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/6/65/Jubilation_Lee_%28Earth-616%29_from_Wolverine_and_Jubilee_Vol_1_1_cover.jpg/revision/latest?cb=20240912074330",
      "species": "Vampire",
      "powers": [
        {
          "en": "Lifts a motorcycle over her head",
          "ar": "ترفع دراجة نارية فوق رأسها"
        },
        {
          "en": "Too fast for people to follow",
          "ar": "أسرع من أن تلاحقها العين"
        },
        {
          "en": "Heals, and does not age",
          "ar": "تُشفى ولا تشيخ"
        },
        {
          "en": "Turns into mist",
          "ar": "تتحوّل إلى ضباب"
        },
        {
          "en": "Wolverine's blood keeps her steady",
          "ar": "دم وولفرين يبقيها متماسكة"
        }
      ],
      "origin": {
        "en": "She had already lost her fireworks when Dracula's son Xarus turned her to bait a trap for Wolverine. The X-Men were told to kill her. Logan refused. She lived as a vampire for years, raised a son, and was cured by a spark of the Phoenix.",
        "ar": "كانت قد فقدت ألعابها النارية حين حوّلها زاروس، ابن دراكولا، طُعمًا لوولفرين. قيل للإكس مين أن يقتلوها فرفض لوغان. عاشت سنوات مصّاصة دماء وربّت ابنًا، ثم شفتها شرارة من العنقاء."
      },
      "related": [
        {"id": "wolverine", "kind": "ally"},
        {"id": "cyclops", "kind": "ally"},
        {"id": "rockslide", "kind": "ally"},
        {"id": "dracula", "kind": "enemy"}
      ],
      "titles": [],
      "placement": {
        "below": "werewolf-by-night"
      }
    },
    {
      "slug": "wondra",
      "affiliation": [],
      "category": "hero",
      "nameEn": "Wondra",
      "nameAr": "ووندرا",
      "image": "/art/wondra.jpg",
      "species": "Human",
      "powers": [
        {
          "en": "A suit that lifts a freight train",
          "ar": "بدلة ترفع قطار شحن"
        },
        {
          "en": "Leads the New Warriors in the field",
          "ar": "تقود المحاربين الجدد في الميدان"
        },
        {
          "en": "Trains the whole team",
          "ar": "تدرّب الفريق كله"
        },
        {
          "en": "No powers left without the suit",
          "ar": "لا قوى لها من دون البدلة"
        }
      ],
      "origin": {
        "en": "M-Day took her powers along with almost every other mutant's. Jubilee answered with borrowed technology, a mask and a new name, and led a team of the depowered against the law that told heroes to register.",
        "ar": "سلبها يوم إم قواها كما سلب معظم المتحوّلين. ردّت جوبيلي بتقنية مستعارة وقناع واسم جديد، وقادت فريقًا ممن فقدوا قواهم ضد القانون الذي فرض على الأبطال التسجيل."
      },
      "related": [
        {"id": "chamber", "kind": "ally"},
        {"id": "beak", "kind": "ally"},
        {"id": "stacy-x", "kind": "ally"}
      ],
      "titles": [],
      "placement": {
        "below": "luke-cage"
      }
    },
    {
      "slug": "age-of-apocalypse",
      "affiliation": [
        "X-Men"
      ],
      "category": "hero",
      "nameEn": "Jubilee (Age of Apocalypse)",
      "nameAr": "جوبيلي (عصر أبوكاليبس)",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/a/aa/Jubilation_Lee_%28Earth-295%29_from_Gambit_and_the_X-Ternals_Vol_1_1_001.jpg/revision/latest?cb=20120406013211",
      "species": "Mutant",
      "powers": [
        {
          "en": "Charges matter until it explodes",
          "ar": "تشحن المادة حتى تنفجر"
        },
        {
          "en": "Blew the clothes off Apocalypse's priests",
          "ar": "فجّرت ثياب كهنة أبوكاليبس وهم يرتدونها"
        },
        {
          "en": "Fireworks with nothing held back",
          "ar": "ألعاب نارية بلا أي كبح"
        },
        {
          "en": "Held off the Shi'ar Imperial Guard",
          "ar": "صمدت أمام الحرس الإمبراطوري الشيعار"
        }
      ],
      "origin": {
        "en": "Where Apocalypse rules America, Jubilee steals from him with Gambit's X-Ternals and gives it to the hungry. Magneto sends them across the galaxy for a piece of the M'Kraan Crystal. She complains the whole way, and holds the line.",
        "ar": "حيث يحكم أبوكاليبس أمريكا، تسرق جوبيلي منه مع فريق غامبيت، الإكسترنلز، وتعطي الجياع. يرسلهم ماغنيتو عبر المجرة لجلب قطعة من بلورة مكران. تتذمر طوال الطريق، وتصمد."
      },
      "related": [
        {"id": "gambit", "kind": "ally"},
        {"id": "sunspot", "kind": "ally"},
        {"id": "lila-cheney", "kind": "ally"},
        {"id": "magneto", "kind": "ally"},
        {"id": "apocalypse", "kind": "enemy"},
        {"id": "rictor", "kind": "enemy"}
      ],
      "titles": [],
      "placement": {
        "above": "negasonic"
      }
    },
  ],
  "cloak": [
    {
      "slug": "lightforce",
      "affiliation": [],
      "category": "hero",
      "nameEn": "Cloak of Light",
      "nameAr": "كلوك النور",
      "image": "/art/cloak-lightforce.jpg",
      "species": "Enhanced human",
      "powers": [
        {
          "en": "Light fills him where darkness was",
          "ar": "يملؤه النور حيث كان الظلام"
        },
        {
          "en": "A white cloak that shines",
          "ar": "عباءة بيضاء تشع"
        },
        {
          "en": "Took the light to calm Dagger's storm",
          "ar": "حمل النور ليهدّئ عاصفة داغر"
        },
        {
          "en": "No longer hungry for anyone's life",
          "ar": "لم يعد جائعًا لحياة أحد"
        }
      ],
      "origin": {
        "en": "During Spider-Island, Mister Negative tried to escape a prophecy that Dagger would kill him, and flipped her power into darkness. It nearly swallowed everything. Cloak let him flip his too, so they could still balance each other.",
        "ar": "خلال «جزيرة العنكبوت» حاول مستر نيغاتيف الهرب من نبوءة تقول إن داغر ستقتله، فقلب قوتها إلى ظلام كاد يبتلع كل شيء. تركه كلوك يقلب قوته أيضًا ليبقى كل منهما توازن الآخر."
      },
      "related": [
        {"id": "dagger", "kind": "love"},
        {"id": "spider-man", "kind": "ally"},
        {"id": "mister-negative", "kind": "enemy"}
      ],
      "titles": [],
      "placement": {
        "above": "dagger"
      }
    },
    {
      "slug": "ultimate",
      "affiliation": [],
      "category": "hero",
      "nameEn": "Cloak (Ultimate)",
      "nameAr": "كلوك (ألتيمت)",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/8/83/Tyrone_Johnson_%28Earth-1610%29_from_Ultimate_Comics_Spider-Man_Vol_1_24_002.jpg/revision/latest?cb=20130619205156",
      "species": "Enhanced human",
      "powers": [
        {
          "en": "A living black hole",
          "ar": "ثقب أسود حي"
        },
        {
          "en": "Swallows whatever touches him",
          "ar": "يبتلع كل ما يلمسه"
        },
        {
          "en": "Dark matter where his body was",
          "ar": "مادة مظلمة مكان جسده"
        },
        {
          "en": "Carries Dagger through the dark",
          "ar": "يعبر بداغر خلال الظلام"
        }
      ],
      "origin": {
        "en": "Tyrone and Tandy were student council presidents on their way to prom when a truck hit their limo. Roxxon stole them from the hospital, told their families they were dead, and tested dark matter on them. They woke up, and went looking for Roxxon.",
        "ar": "كان تايرون وتاندي رئيسي مجلسي طلاب في طريقهما إلى حفل التخرج حين صدمت شاحنة سيارتهما. سرقتهما روكسون من المستشفى وأخبرت عائلتيهما أنهما ماتا، وجرّبت عليهما المادة المظلمة. ثم استيقظا وذهبا يبحثان عن روكسون."
      },
      "related": [
        {"id": "dagger", "kind": "love"},
        {"id": "miles-morales", "kind": "ally"},
        {"id": "spider-woman", "kind": "ally"}
      ],
      "titles": [],
      "placement": {
        "below": "madame-web"
      }
    },
  ],
  "dagger": [
    {
      "slug": "darkforce",
      "affiliation": [],
      "category": "antihero",
      "nameEn": "Dagger of Darkness",
      "nameAr": "داغر الظلام",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/2/2d/Spider-Island_Cloak_%26_Dagger_Vol_1_2_Textless.jpg/revision/latest?cb=20110912184754",
      "species": "Enhanced human",
      "powers": [
        {
          "en": "A storm of darkness that eats everything",
          "ar": "عاصفة ظلام تلتهم كل شيء"
        },
        {
          "en": "Pulls people into the Darkforce",
          "ar": "تسحب الناس إلى بُعد الظلام"
        },
        {
          "en": "Too strong for her to hold alone",
          "ar": "أقوى من أن تكبحها وحدها"
        },
        {
          "en": "The end of Mister Negative, by prophecy",
          "ar": "نهاية مستر نيغاتيف كما في النبوءة"
        }
      ],
      "origin": {
        "en": "A prophecy said Dagger would kill Mister Negative, so during Spider-Island he turned her light inside out. What came out was worse: a darkness that started to swallow the city. Only Cloak, given her light, could reach her.",
        "ar": "قالت نبوءة إن داغر ستقتل مستر نيغاتيف، فقلب نورها رأسًا على عقب خلال «جزيرة العنكبوت». وكان ما خرج أسوأ: ظلام بدأ يبتلع المدينة. وحده كلوك، بعد أن أخذ نورها، استطاع الوصول إليها."
      },
      "related": [
        {"id": "cloak", "kind": "love"},
        {"id": "spider-man", "kind": "ally"},
        {"id": "mister-negative", "kind": "enemy"}
      ],
      "titles": [],
      "placement": {
        "below": "tempus"
      }
    },
    {
      "slug": "ultimate",
      "affiliation": [],
      "category": "hero",
      "nameEn": "Dagger (Ultimate)",
      "nameAr": "داغر (ألتيمت)",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/c/cd/Tandy_Bowen_%28Earth-1610%29_from_All-New_Ultimates_Vol_1_1_001.jpg/revision/latest?cb=20190810222902",
      "species": "Enhanced human",
      "powers": [
        {
          "en": "Shapes solid daggers out of light",
          "ar": "تصنع خناجر صلبة من النور"
        },
        {
          "en": "A trained gymnast",
          "ar": "لاعبة جمباز متمرسة"
        },
        {
          "en": "The light that keeps Cloak whole",
          "ar": "النور الذي يبقي كلوك متماسكًا"
        },
        {
          "en": "Fought beside the All-New Ultimates",
          "ar": "قاتلت مع فريق الألتيمتس الجديد"
        }
      ],
      "origin": {
        "en": "Tandy was the rich, sure-of-herself student president at Peter Parker's school. Roxxon's dark matter experiment gave her the light and gave Tyrone the void. She ended up on a street team with Miles Morales's friends.",
        "ar": "كانت تاندي رئيسة الطلاب الثرية الواثقة في مدرسة بيتر باركر. منحتها تجربة روكسون بالمادة المظلمة النور، ومنحت تايرون الفراغ. وانتهى بها الأمر في فريق شوارع مع أصدقاء مايلز موراليس."
      },
      "related": [
        {"id": "cloak", "kind": "love"},
        {"id": "miles-morales", "kind": "ally"},
        {"id": "spider-woman", "kind": "ally"}
      ],
      "titles": [],
      "placement": {
        "below": "dagger"
      }
    },
  ],
  "elsa-bloodstone": [
    {
      "slug": "nextwave",
      "affiliation": [],
      "category": "antihero",
      "nameEn": "Elsa Bloodstone (Nextwave)",
      "nameAr": "إلسا بلودستون (نيكست ويف)",
      "image": "/art/elsa-nextwave.jpg",
      "species": "Enhanced human",
      "powers": [
        {
          "en": "Kills monsters with whatever is nearby",
          "ar": "تقتل الوحوش بأي شيء قريب"
        },
        {
          "en": "Two guns, a guitar, and no patience",
          "ar": "مسدسان وغيتار وبلا صبر"
        },
        {
          "en": "Strength from her father's Bloodstone",
          "ar": "قوة من حجر الدم الذي ورثته عن أبيها"
        },
        {
          "en": "Vampire bites do nothing to her",
          "ar": "عضّات مصّاصي الدماء لا تؤثر فيها"
        }
      ],
      "origin": {
        "en": "The Elsa most comic readers know: orange hair, long coat, terrible childhood. Her team learned that the agency paying them was owned by the terrorists they were fighting. So they stole its plans and its ship, and started blowing things up.",
        "ar": "إلسا التي يعرفها معظم قرّاء القصص: شعر برتقالي ومعطف طويل وطفولة فظيعة. اكتشف فريقها أن الوكالة التي تدفع لهم يملكها الإرهابيون الذين يقاتلونهم. فسرقوا خططها ومركبتها وبدؤوا التفجير."
      },
      "related": [
        {"id": "monica-rambeau", "kind": "ally"},
        {"id": "boom-boom", "kind": "ally"}
      ],
      "titles": [],
      "placement": {
        "below": "elsa-bloodstone"
      }
    },
    {
      "slug": "marvel-rivals",
      "affiliation": [],
      "category": "antihero",
      "nameEn": "Elsa Bloodstone of Marvel Rivals",
      "nameAr": "إلسا بلودستون في مارفل رايفلز",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/6/6a/Elsa_Bloodstone_%28Earth-TRN1446%29_from_Marvel_Rivals_002.png/revision/latest?cb=20260211055949",
      "species": "Enhanced human",
      "powers": [
        {
          "en": "A double-barrel gun for hunting monsters",
          "ar": "بندقية مزدوجة لصيد الوحوش"
        },
        {
          "en": "Rounds that go straight through",
          "ar": "طلقات تخترق كل شيء"
        },
        {
          "en": "Traps no one sees until they close",
          "ar": "فخاخ لا يراها أحد حتى تُطبق"
        },
        {
          "en": "The Bloodgem makes her strong and long-lived",
          "ar": "يمنحها حجر الدم القوة وطول العمر"
        },
        {
          "en": "Hunts across other realities",
          "ar": "تصطاد عبر عوالم أخرى"
        }
      ],
      "origin": {
        "en": "Her own timeline was collapsing under its monsters when the Collector hired her to catch rare ones elsewhere. Then her partner, Deadpool, went rogue, and she was sent to clean up. Her contract says monsters only, and she reads it closely.",
        "ar": "كان خطها الزمني ينهار تحت وحوشه حين وظّفها الجامع لتصطاد النادر منها في عوالم أخرى. ثم تمرّد شريكها ديدبول، فأُرسلت لإصلاح الفوضى. ينص عقدها على الوحوش فقط، وهي تقرؤه بدقة."
      },
      "related": [
        {"id": "the-collector", "kind": "ally"},
        {"id": "deadpool", "kind": "ally"}
      ],
      "titles": [],
      "placement": {
        "above": "black-knight"
      }
    },
  ],
  "jeff-the-land-shark": [
    {
      "slug": "venom",
      "affiliation": [
        "Kind: Animal"
      ],
      "category": "antihero",
      "nameEn": "Venom Jeff",
      "nameAr": "فينوم جيف",
      "image": "/art/jeff-venom.jpg",
      "species": "Symbiote host",
      "powers": [
        {
          "en": "A Venom symbiote on four legs",
          "ar": "سيمبيوت فينوم على أربع أرجل"
        },
        {
          "en": "Took down a pack of zombie symbiotes",
          "ar": "أسقط قطيعًا من السيمبيوت الزومبي"
        },
        {
          "en": "Struck a deal with it: food for both",
          "ar": "عقد معه صفقة: طعام للاثنين"
        },
        {
          "en": "Tendrils, and even more teeth",
          "ar": "أذرع سوداء وأسنان أكثر"
        }
      ],
      "origin": {
        "en": "A symbiote got onto Jeff when Knull attacked, and hid in his closet afterwards. During Venom War it came back. They fought over the body, then agreed on what mattered, went to Coney Island, and ate everything there.",
        "ar": "علق سيمبيوت بجيف حين هاجم نال الأرض، ثم اختبأ في خزانته. وعاد خلال «حرب فينوم». تنازعا على الجسد، ثم اتفقا على الأهم، فذهبا إلى كوني آيلاند وأكلا كل ما فيها."
      },
      "related": [
        {"id": "gwenpool", "kind": "ally"},
        {"id": "kate-bishop", "kind": "ally"},
        {"id": "knull", "kind": "enemy"}
      ],
      "titles": [],
      "placement": {
        "below": "mania"
      }
    },
    {
      "slug": "marvel-rivals",
      "affiliation": [],
      "category": "hero",
      "nameEn": "Jeff of Marvel Rivals",
      "nameAr": "جيف في مارفل رايفلز",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/2/2c/Jeffrey_%28Land_Shark%29_%28Earth-TRN1444%29_from_Marvel_Rivals_003.png/revision/latest?cb=20260217100433",
      "species": "Land shark",
      "powers": [
        {
          "en": "Swallows a whole team, then spits it out",
          "ar": "يبتلع فريقًا كاملًا ثم يلفظه"
        },
        {
          "en": "Dives into the ground like water",
          "ar": "يغوص في الأرض كأنها ماء"
        },
        {
          "en": "Bubbles that heal his friends",
          "ar": "فقاعات تشفي أصدقاءه"
        },
        {
          "en": "Drank Pym Particles, and it worked",
          "ar": "شرب جسيمات بيم فنجح الأمر"
        }
      ],
      "origin": {
        "en": "The form most people met him in. The Collector put Jeff on show in his park until time broke and he got out with Mantis. On the way he drank a vial of Pym Particles, which explains how so many people fit inside him.",
        "ar": "الهيئة التي عرفه بها معظم الناس. عرضه الجامع في متنزهه حتى تحطّم الزمن فهرب مع مانتيس. وفي الطريق شرب قارورة من جسيمات بيم، وهذا يفسّر كيف يتسع لكل هؤلاء."
      },
      "related": [
        {"id": "mantis", "kind": "ally"},
        {"id": "luna-snow", "kind": "ally"},
        {"id": "the-collector", "kind": "enemy"}
      ],
      "titles": [],
      "placement": {
        "below": "graymalkin"
      }
    },
  ],
  "peni-parker": [
    {
      "slug": "spider-verse",
      "affiliation": [
        "Spider-Society",
        "Spider-Society: Across the Spider-Verse"
      ],
      "category": "hero",
      "nameEn": "Peni Parker (Spider-Verse)",
      "nameAr": "بيني باركر (سبايدر فيرس)",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/d/d3/Peni_Parker_%28Earth-14512B%29_from_Spider-Man_Into_The_Spider-Verse_001.jpg/revision/latest?cb=20190717143402",
      "species": "Human",
      "powers": [
        {
          "en": "A round robot with a spider for a friend",
          "ar": "روبوت مستدير وصديقها عنكبوت"
        },
        {
          "en": "Rebuilt the key to the collider overnight",
          "ar": "أعادت صنع مفتاح المصادم في ليلة"
        },
        {
          "en": "The spider lives on without the suit",
          "ar": "ينجو العنكبوت حتى من دون البدلة"
        },
        {
          "en": "Smiles through all of it",
          "ar": "تبتسم رغم كل شيء"
        }
      ],
      "origin": {
        "en": "The Peni of the films comes from New York in the year 3145. She drops into Miles's world with Noir and Spider-Ham, builds what they need to get home, and loses her father's robot in the last fight. The spider crawls out of it.",
        "ar": "بيني الأفلام من نيويورك عام 3145. تسقط في عالم مايلز مع نوار وسبايدر هام، وتبني ما يحتاجونه للعودة، ثم تخسر روبوت أبيها في القتال الأخير. ويخرج العنكبوت منه حيًّا."
      },
      "related": [
        {"id": "miles-morales", "kind": "ally"},
        {"id": "spider-man-noir", "kind": "ally"},
        {"id": "spider-ham", "kind": "ally"},
        {"id": "gwen-stacy", "kind": "ally"},
        {"id": "kingpin", "kind": "enemy"},
        {"id": "doctor-octopus", "kind": "enemy"}
      ],
      "titles": [
        "spider-man-into-the-spider-verse",
        "spider-man-across-the-spider-verse"
      ],
      "placement": {
        "below": "peni-parker"
      }
    },
    {
      "slug": "marvel-rivals",
      "affiliation": [],
      "category": "hero",
      "nameEn": "Peni Parker of Marvel Rivals",
      "nameAr": "بيني باركر في مارفل رايفلز",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/6/66/Peni_Parker_%28Earth-TRN1445%29_from_Marvel_Rivals_001.png/revision/latest?cb=20241207204000",
      "species": "Human",
      "powers": [
        {
          "en": "Lays a nest of robot spiders and mines",
          "ar": "تنشر عشًا من العناكب الآلية والألغام"
        },
        {
          "en": "Heals while she stands on her web",
          "ar": "تُشفى وهي واقفة على شبكتها"
        },
        {
          "en": "Has the VEN#m suit as well as SP//dr",
          "ar": "تملك بدلة VEN#m إلى جانب SP//dr"
        },
        {
          "en": "Danger sense, shared with the mech",
          "ar": "حاسة خطر تتشاركها مع الآلة"
        },
        {
          "en": "Guards the Web of Life and Destiny",
          "ar": "تحرس شبكة الحياة والقدر"
        }
      ],
      "origin": {
        "en": "When time tangled, Peni landed in a Tokyo woven into the Web of Life with the other lost Spiders. She patrols it in her father's machine and breaks any Doombot that gets near the centre.",
        "ar": "حين تشابك الزمن هبطت بيني في طوكيو منسوجة داخل شبكة الحياة مع بقية العناكب التائهين. تحرسها بآلة أبيها، وتحطّم كل روبوت لدوم يقترب من المركز."
      },
      "related": [
        {"id": "spider-man", "kind": "ally"},
        {"id": "master-weaver", "kind": "ally"}
      ],
      "titles": [],
      "placement": {
        "below": "spider-ham"
      }
    },
  ],
  "devil-dinosaur": [
    {
      "slug": "phoenix",
      "affiliation": [],
      "category": "hero",
      "nameEn": "Phoenix Devil Dinosaur",
      "nameAr": "ديفل ديناصور العنقاء",
      "image": "/art/devil-dinosaur-phoenix.jpg",
      "species": "Tyrannosaurus",
      "powers": [
        {
          "en": "A piece of the Phoenix Force",
          "ar": "قطعة من قوة العنقاء"
        },
        {
          "en": "Breathes cosmic fire",
          "ar": "ينفث نارًا كونية"
        },
        {
          "en": "Lifts twenty-five tons in his jaws",
          "ar": "يرفع خمسة وعشرين طنًا بفكيه"
        },
        {
          "en": "Bulletproof hide",
          "ar": "جلد لا يخترقه الرصاص"
        }
      ],
      "origin": {
        "en": "The Phoenix wanted a new host and made Earth's fighters compete for it, each with a share of its fire. One of them was a dinosaur. He lost to Shanna the She-Devil and her sabretooth, and the fire left him.",
        "ar": "أرادت العنقاء مضيفًا جديدًا فجعلت مقاتلي الأرض يتنافسون عليها، ولكل منهم قبس من نارها. كان أحدهم ديناصورًا. خسر أمام شانا ونمرها ذي الأنياب السيفية، فغادرته النار."
      },
      "related": [
        {"id": "phoenix", "kind": "host"},
        {"id": "moon-girl", "kind": "ally"}
      ],
      "titles": [],
      "placement": {
        "below": "abomination"
      }
    },
  ],
  "captain-america-sam-wilson": [
    {
      "slug": "falcon",
      "existing": "falcon"
    },
  ],
  "falcon": [
    {
      "slug": "captain-america-sam-wilson",
      "existing": "captain-america-sam-wilson"
    },
    {
      "slug": "comics",
      "nameEn": "The Falcon of the comics",
      "nameAr": "فالكون القصص المصوّرة",
      "image": "/art/falcon-classic.jpg",
      "category": "hero",
      "species": "Human mutate",
      "powers": [
        {
          "en": "Talks to birds, and sees through their eyes",
          "ar": "يخاطب الطيور ويرى بأعينها"
        },
        {
          "en": "Calls a whole flock into a fight",
          "ar": "يستدعي سربًا كاملًا إلى القتال"
        },
        {
          "en": "A real falcon for a partner: Redwing",
          "ar": "شريكه صقر حقيقي: ريدوينغ"
        },
        {
          "en": "Wings built for him in Wakanda",
          "ar": "أجنحة صُنعت له في واكاندا"
        },
        {
          "en": "Trained by Captain America",
          "ar": "درّبه كابتن أمريكا"
        }
      ],
      "origin": {
        "en": "From 1969, the first African-American superhero in mainstream comics. The Red Skull used the Cosmic Cube to link Sam's mind to a falcon, meaning to use him against Captain America. The link stayed, and Sam became Steve's partner instead.",
        "ar": "ظهر عام 1969، وهو أول بطل خارق أمريكي أفريقي في القصص المصوّرة السائدة. استخدم الجمجمة الحمراء المكعب الكوني ليربط عقل سام بصقر، وأراد أن يوظّفه ضد كابتن أمريكا. بقي الرابط، وصار سام شريك ستيف."
      },
      "titles": [],
      "placement": {
        "below": "eli-bradley"
      },
      "affiliation": [
        "Avengers"
      ],
      "related": [{"id": "captain-america", "kind": "friend"},{"id": "red-skull", "kind": "enemy"},{"id": "black-panther", "kind": "ally"}]
    },
    {
      "slug": "falcon-joaquin-torres",
      "existing": "falcon-joaquin-torres"
    },
    {
      "slug": "ultimate",
      "nameEn": "Ultimate Falcon",
      "nameAr": "ألتيميت فالكون",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/c/c3/Ultimate_Comics_Ultimates_Vol_1_7_Textless.jpg/revision/latest?cb=20111116175555",
      "category": "hero",
      "species": "Human",
      "powers": [
        {
          "en": "Flies on folding metal wings",
          "ar": "يطير بأجنحة معدنية قابلة للطي"
        },
        {
          "en": "The wings cut like blades",
          "ar": "أجنحته تقطع كالنصال"
        },
        {
          "en": "A scientist as well as a soldier",
          "ar": "عالِم وجندي معًا"
        },
        {
          "en": "Beat Colossus by going for his eyes",
          "ar": "غلب كولوسوس بضربه في عينيه"
        }
      ],
      "origin": {
        "en": "In the Ultimate world Sam is a scientist who works for Nick Fury. He went to Siberia with Fury's team to find what was sending a signal of despair, and it was a broken Vision. He was given the job of learning from it what was coming to eat the Earth.",
        "ar": "في عالم ألتيميت سام عالِم يعمل مع نيك فيوري. ذهب إلى سيبيريا مع فريقه بحثًا عن مصدر إشارة تبث اليأس، فكان فيجن محطّمًا. وكُلّف سام بأن يعرف منه ما القادم لالتهام الأرض."
      },
      "titles": [],
      "placement": {
        "below": "falcon-joaquin-torres"
      },
      "affiliation": [],
      "related": [
        {
          "id": "nick-fury",
          "kind": "ally"
        },
        {
          "id": "vision",
          "kind": "ally"
        },
        {
          "id": "colossus",
          "kind": "enemy"
        }
      ]
    },
  ],
  "black-widow": [
    {
      "slug": "yelena-belova",
      "existing": "yelena-belova"
    },
    {
      "slug": "what-if",
      "nameEn": "Black Widow, the Last Survivor",
      "nameAr": "الأرملة السوداء، آخر الناجين",
      "image": "https://static.wikia.nocookie.net/marvelcinematicuniverse/images/5/5d/Black_Widow_-_Age_of_Ultron_Infobox.png/revision/latest?cb=20210801231312",
      "category": "hero",
      "species": "Human",
      "powers": [
        {
          "en": "Put the arrow that beat Ultron through his eye",
          "ar": "أطلقت في عين ألترون السهم الذي هزمه"
        },
        {
          "en": "Fights with Red Guardian's shield",
          "ar": "تقاتل بدرع الحارس الأحمر"
        },
        {
          "en": "Shoots Hawkeye's bow as well as he did",
          "ar": "ترمي بقوس هوك آي ببراعته"
        },
        {
          "en": "Beat Ultron's sentries hand to hand",
          "ar": "هزمت حرّاس ألترون بيديها"
        }
      ],
      "origin": {
        "en": "Ultron won and burned her Earth, and Clint gave his life so that she could get away. She was the last person left on it when the Guardians of the Multiverse arrived. She fired the arrow that ended Ultron, and the Watcher gave her a new home on an Earth that had lost its own Black Widow.",
        "ar": "انتصر ألترون وأحرق أرضها، وضحّى كلينت بحياته كي تنجو. كانت آخر من بقي عليها حين وصل حرّاس الأكوان المتعددة. أطلقت السهم الذي قضى على ألترون، ثم منحها المراقب بيتًا جديدًا على أرض فقدت الأرملة السوداء."
      },
      "titles": [
        "what-if-s1"
      ],
      "placement": {
        "below": "longshot"
      },
      "affiliation": [
        "Guardians of the Multiverse",
        "Avengers"
      ],
      "related": [{"id": "hawkeye", "kind": "friend"},{"id": "captain-carter", "kind": "ally"},{"id": "ultron", "kind": "enemy"}]
    },
    {
      "slug": "ultimate",
      "nameEn": "Ultimate Black Widow",
      "nameAr": "ألتيميت الأرملة السوداء",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/f/f1/Ultimates_Vol_1_7_Textless.jpg/revision/latest?cb=20061218141358",
      "category": "villain",
      "species": "Enhanced human",
      "powers": [
        {
          "en": "Body and mind pushed past human limits",
          "ar": "جسد وعقل تجاوزا حدود البشر"
        },
        {
          "en": "Black Iron Man armour, a gift from Tony",
          "ar": "درع رجل حديدي سوداء، هدية من توني"
        },
        {
          "en": "Supersonic flight and blasts in the armour",
          "ar": "طيران فوق صوتي وقذائف بالدرع"
        },
        {
          "en": "Fooled a whole team of heroes",
          "ar": "خدعت فريقًا كاملًا من الأبطال"
        }
      ],
      "origin": {
        "en": "In the Ultimate world Natasha was the traitor. She was engaged to Tony Stark while she exposed the Hulk, framed Thor and Captain America, and opened America's door to invaders. Stark froze her with the nanites in his own gift, and Hawkeye finished it.",
        "ar": "في عالم ألتيميت كانت ناتاشا هي الخائنة. خُطبت لتوني ستارك وهي تكشف هوية هالك وتلفّق التهم لثور وكابتن أمريكا وتفتح أبواب أمريكا للغزاة. جمّدها ستارك بالروبوتات النانوية في هديته نفسها، ثم أنهى هوك آي الأمر."
      },
      "titles": [],
      "placement": {
        "below": "karolina-dean"
      },
      "affiliation": [],
      "related": [{"id": "iron-man", "kind": "love"},{"id": "iron-man", "kind": "enemy"},{"id": "hawkeye", "kind": "enemy"},{"id": "thor", "kind": "enemy"},{"id": "captain-america", "kind": "enemy"},{"id": "red-guardian", "kind": "love"}]
    },
    {
      "slug": "venom",
      "nameEn": "Black Widow and Sliver",
      "nameAr": "الأرملة السوداء وسليفر",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/e/e4/Black_Widow_Venomous_Vol_1_1_Black_Widow_Virgin_Variant.jpg/revision/latest?cb=20240801175645",
      "category": "antihero",
      "species": "Symbiote host",
      "powers": [
        {
          "en": "A symbiote she trained like a recruit",
          "ar": "سيمبيوت درّبته كأنه مجنّد"
        },
        {
          "en": "Breaks into a swarm of black widow spiders",
          "ar": "يتفكك إلى سرب من عناكب الأرملة السوداء"
        },
        {
          "en": "Takes a victim's memories, and copies them",
          "ar": "يأخذ ذكريات ضحيته ويقلّدها"
        },
        {
          "en": "Symbiote strength, behind her own skill",
          "ar": "قوة السيمبيوت فوق مهارتها"
        },
        {
          "en": "Fire and sound tear it apart",
          "ar": "النار والصوت يمزّقانه"
        }
      ],
      "origin": {
        "en": "Natasha found a newborn symbiote in a burned-out warehouse while looking into Alchemax. At first the two could not fight as one, so she trained it inside her own mind, the way the Red Room and then her friends had trained her. It named itself Sliver.",
        "ar": "عثرت ناتاشا على سيمبيوت حديث الولادة في مستودع محترق وهي تحقق في أمر ألكيماكس. لم يستطيعا في البداية القتال كجسد واحد، فدرّبته داخل عقلها كما درّبتها الغرفة الحمراء ثم أصدقاؤها. وسمّى نفسه سليفر."
      },
      "titles": [],
      "placement": {
        "below": "sleeper"
      },
      "affiliation": [],
      "related": [{"id": "venom", "kind": "ally"},{"id": "hawkeye", "kind": "friend"},{"id": "winter-soldier", "kind": "ally"}]
    },
    {
      "slug": "worthy",
      "nameEn": "Black Widow, Goddess of Thunder",
      "nameAr": "الأرملة السوداء، إلهة الرعد",
      "image": "/art/widow-thunder.jpg",
      "category": "hero",
      "species": "Human",
      "powers": [
        {
          "en": "Worthy: Mjolnir lifted for her",
          "ar": "جديرة: ارتفع ميولنير بين يديها"
        },
        {
          "en": "Thor's lightning, all at once",
          "ar": "برق ثور كله دفعة واحدة"
        },
        {
          "en": "Turned it on the Midgard Serpent",
          "ar": "وجّهته إلى أفعى ميدغارد"
        },
        {
          "en": "Wiped out an army from Asgard",
          "ar": "أبادت جيشًا قادمًا من أسغارد"
        },
        {
          "en": "Still a sniper and a spy",
          "ar": "ما زالت قنّاصة وجاسوسة"
        }
      ],
      "origin": {
        "en": "In a world that Asgard's monsters had overrun, she was one of Nick Fury's last Defenders. While her friends held off the Midgard Serpent, she went looking for Thor's lost hammer. She proved worthy of it, and used it to end the war.",
        "ar": "في عالم اجتاحته وحوش أسغارد، كانت من آخر المدافعين مع نيك فيوري. وبينما شغل رفاقها أفعى ميدغارد، ذهبت تبحث عن مطرقة ثور الضائعة. فأثبتت أنها جديرة بها، وأنهت بها الحرب."
      },
      "titles": [],
      "placement": {
        "below": "richard-rider"
      },
      "affiliation": [],
      "related": [
        {
          "id": "nick-fury",
          "kind": "ally"
        },
        {
          "id": "shang-chi",
          "kind": "ally"
        },
        {
          "id": "falcon",
          "kind": "ally"
        },
        {
          "id": "ultron",
          "kind": "enemy"
        }
      ]
    },
    {
      "slug": "space-stone",
      "nameEn": "Black Widow with the Space Stone",
      "nameAr": "الأرملة السوداء وحجر الفضاء",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/1/19/Infinity_Countdown_Black_Widow_Vol_1_1_Textless.jpg/revision/latest?cb=20180320200715",
      "category": "hero",
      "species": "Human",
      "powers": [
        {
          "en": "Teleports to anywhere she can see",
          "ar": "تنتقل آنيًا إلى أي مكان تراه"
        },
        {
          "en": "A master spy that no door can stop",
          "ar": "جاسوسة بارعة لا يوقفها باب"
        },
        {
          "en": "Took down Jamie Braddock with it",
          "ar": "أطاحت بجيمي برادوك بفضله"
        },
        {
          "en": "Has not learned what else it can do",
          "ar": "لم تتعلم بعد ما يقدر عليه غير ذلك"
        }
      ],
      "origin": {
        "en": "Back from the dead with nobody told, Natasha found that Wolverine had left her the Space Stone in Madripoor. She crossed the world in short jumps, and stopped in London to free some children Jamie Braddock had put under a spell.",
        "ar": "عادت ناتاشا من الموت دون أن تخبر أحدًا، فوجدت أن وولفرين ترك لها حجر الفضاء في مادريبور. عبرت العالم بقفزات قصيرة، وتوقفت في لندن لتحرّر أطفالًا سحرهم جيمي برادوك."
      },
      "titles": [],
      "placement": {
        "below": "eli-bradley"
      },
      "affiliation": [],
      "related": [
        {
          "id": "wolverine",
          "kind": "ally"
        },
        {
          "id": "jamie-braddock",
          "kind": "enemy"
        }
      ]
    },
    {
      "slug": "claire-voyant",
      "nameEn": "The First Black Widow (Claire Voyant)",
      "nameAr": "الأرملة السوداء الأولى (كلير فويانت)",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/a/a3/Twelve_Vol_1_8_Textless.jpg/revision/latest?cb=20171012185500",
      "category": "antihero",
      "species": "Demon",
      "powers": [
        {
          "en": "Kills with a touch, and marks the body",
          "ar": "تقتل بلمسة وتترك علامتها على الجسد"
        },
        {
          "en": "A demon's body: strong, and never tired",
          "ar": "جسد شيطاني: قوي ولا يتعب"
        },
        {
          "en": "Flies, and makes fire",
          "ar": "تطير وتولّد النار"
        },
        {
          "en": "Sees good and evil in a person",
          "ar": "ترى الخير والشر في الإنسان"
        },
        {
          "en": "Comes and goes from Hell",
          "ar": "تدخل الجحيم وتخرج منه"
        }
      ],
      "origin": {
        "en": "Not Natasha, but the first to use the name, in 1940, and one of the first costumed women in comics. Claire was a medium who was murdered. The devil sent her back to earth to kill wicked people, so that he could have their souls sooner.",
        "ar": "ليست ناتاشا، بل أول من حمل الاسم عام 1940، ومن أوائل البطلات المقنّعات في القصص المصوّرة. كانت كلير وسيطة روحية وقُتلت. فأعادها الشيطان إلى الأرض لتقتل الأشرار، كي ينال أرواحهم أسرع."
      },
      "titles": [],
      "placement": {
        "below": "mister-negative"
      },
      "affiliation": [],
      "related": []
    },
  ],
  "janet-van-dyne": [
    {
      "slug": "wasp",
      "existing": "wasp"
    },
    {
      "slug": "ultimate",
      "nameEn": "Ultimate Wasp",
      "nameAr": "ألتيميت واسب",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/0/06/Janet_Van_Dyne_%28Earth-1610%29_from_Ultimate_Power_Vol_1_6_Textless_Cover.png/revision/latest?cb=20230902192225",
      "category": "hero",
      "species": "Mutant",
      "powers": [
        {
          "en": "A mutant: she was born able to shrink",
          "ar": "متحوّلة: وُلدت قادرة على التقلص"
        },
        {
          "en": "Grows her own wings",
          "ar": "تنبت لها أجنحة"
        },
        {
          "en": "Stung the Hulk from inside his head",
          "ar": "لسعت هالك من داخل رأسه"
        },
        {
          "en": "Grew into a giant once",
          "ar": "كبرت مرة حتى صارت عملاقة"
        },
        {
          "en": "Hid her powers behind her husband's fame",
          "ar": "أخفت قدراتها خلف شهرة زوجها"
        }
      ],
      "origin": {
        "en": "In the Ultimate world Janet is a scientist and a mutant, and she kept the second part secret. She fought beside the Ultimates from the first day, and left Hank after he attacked her. The wave that drowned New York in Ultimatum killed her.",
        "ar": "في عالم ألتيميت جانيت عالِمة ومتحوّلة، وأخفت الأمر الثاني. قاتلت مع الألتيميتس منذ اليوم الأول، وتركت هانك بعد أن اعتدى عليها. وقتلتها الموجة التي أغرقت نيويورك في ألتيميتم."
      },
      "titles": [],
      "placement": {
        "below": "cassie-lang"
      },
      "affiliation": [],
      "related": [
        {
          "id": "hulk",
          "kind": "enemy"
        },
        {
          "id": "captain-america",
          "kind": "love"
        },
        {
          "id": "blob",
          "kind": "enemy"
        }
      ]
    },
    {
      "slug": "zombie",
      "nameEn": "Zombie Wasp",
      "nameAr": "واسب الزومبي",
      "image": "/art/janet-zombie.jpg",
      "category": "antihero",
      "species": "Human mutate",
      "powers": [
        {
          "en": "Lives as a head, on a robot body",
          "ar": "تعيش رأسًا على جسد آلي"
        },
        {
          "en": "Beat the zombie hunger with her will",
          "ar": "غلبت جوع الزومبي بإرادتها"
        },
        {
          "en": "Fights to protect the living",
          "ar": "تقاتل لحماية الأحياء"
        },
        {
          "en": "Feels no pain",
          "ar": "لا تشعر بالألم"
        },
        {
          "en": "The hunger can still come back",
          "ar": "قد يعود إليها الجوع"
        }
      ],
      "origin": {
        "en": "Hank bit her head off when she found the Black Panther in his lab. T'Challa carried the head away with him, and in time Janet learned that the hunger fades if it is not fed. With a new body, she guarded the last people on Earth for forty years.",
        "ar": "قضم هانك رأسها حين وجدت بلاك بانثر في مختبره. حمل تشالا الرأس معه، ومع الوقت اكتشفت جانيت أن الجوع يخفت إن لم يُطعَم. وبجسد جديد حرست آخر البشر على الأرض طوال أربعين عامًا."
      },
      "titles": [],
      "placement": {
        "below": "prodigy"
      },
      "affiliation": [
        "Kind: Zombie"
      ],
      "related": [{"id": "black-panther", "kind": "ally"},{"id": "forge", "kind": "ally"},{"id": "hank-pym", "kind": "enemy"},{"id": "hank-pym", "kind": "love"}]
    },
    {
      "slug": "ultimate-universe",
      "nameEn": "Wasp of the Ultimate Universe",
      "nameAr": "واسب الكون الألتيميت",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/b/bd/Ultimate_Endgame_Vol_1_1_Lozano_Variant_Textless.jpg/revision/latest?cb=20251230055937",
      "category": "hero",
      "species": "Human",
      "powers": [
        {
          "en": "Shrinks, flies and stings",
          "ar": "تتقلص وتطير وتلسع"
        },
        {
          "en": "Grows as well, even inside an enemy",
          "ar": "وتكبر أيضًا، ولو داخل خصمها"
        },
        {
          "en": "A spy, trained in secret by the Vision",
          "ar": "جاسوسة درّبها فيجن سرًّا"
        },
        {
          "en": "Kept her secret from her own team",
          "ar": "أخفت سرّها حتى عن فريقها"
        }
      ],
      "origin": {
        "en": "The Maker rewrote this world so that it would have no heroes. Janet and Hank Pym lived quietly, she a waitress and he a cleaner. Then the Vision told her who she should have been, and trained her in secret before Iron Lad came to recruit them both.",
        "ar": "أعاد الصانع كتابة هذا العالم كي يخلو من الأبطال. عاشت جانيت مع هانك بيم حياة هادئة، هي نادلة وهو عامل نظافة. ثم أخبرها فيجن بمن كان ينبغي أن تكون، ودرّبها سرًّا قبل أن يأتي آيرون لاد لتجنيدهما معًا."
      },
      "titles": [],
      "placement": {
        "below": "wasp"
      },
      "affiliation": [],
      "related": [
        {
          "id": "vision",
          "kind": "ally"
        },
        {
          "id": "the-maker",
          "kind": "enemy"
        },
        {
          "id": "hank-pym",
          "kind": "love"
        }
      ]
    },
  ],
  "wasp": [
    {
      "slug": "janet-van-dyne",
      "existing": "janet-van-dyne"
    },
    {
      "slug": "nadia",
      "nameEn": "Nadia, the Unstoppable Wasp",
      "nameAr": "ناديا، واسب التي لا تُوقف",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/4/4a/Unstoppable_Wasp_Vol_1_1_Torque_Variant_Textless.jpg/revision/latest?cb=20161019052601",
      "category": "hero",
      "species": "Human",
      "powers": [
        {
          "en": "Pym particles in her own blood",
          "ar": "جسيمات بيم في دمها"
        },
        {
          "en": "Shrinks far enough to leave this universe",
          "ar": "تتقلص حتى تغادر هذا الكون"
        },
        {
          "en": "Throws her helmet, and makes it huge",
          "ar": "ترمي خوذتها ثم تضخّمها"
        },
        {
          "en": "Trained by the Red Room",
          "ar": "درّبتها الغرفة الحمراء"
        },
        {
          "en": "One of the smartest girls alive",
          "ar": "من أذكى فتيات العالم"
        }
      ],
      "origin": {
        "en": "Hank Pym's daughter from his first marriage, raised in the Red Room in Moscow. She worked out Pym particles on her own, escaped with them, and reached his door just after he was gone. Janet took her in.",
        "ar": "ابنة هانك بيم من زواجه الأول، نشأت في الغرفة الحمراء في موسكو. فهمت جسيمات بيم وحدها وهربت بها، ووصلت إلى باب أبيها بعد رحيله بوقت قصير. فاحتضنتها جانيت."
      },
      "titles": [],
      "placement": {
        "below": "cassie-lang"
      },
      "affiliation": [
        "Avengers"
      ],
      "related": [{"id": "janet-van-dyne", "kind": "family"},{"id": "ms-marvel", "kind": "ally"},{"id": "hank-pym", "kind": "family"}]
    },
    {
      "slug": "zombie",
      "nameEn": "Zombie Wasp (What If...?)",
      "nameAr": "واسب الزومبي (ماذا لو...؟)",
      "image": "/art/wasp-zombies.jpg",
      "category": "hero",
      "species": "Human",
      "powers": [
        {
          "en": "Grows tall enough to step over a horde",
          "ar": "تكبر حتى تخطو فوق حشد كامل"
        },
        {
          "en": "Kills from inside, by growing back",
          "ar": "تقتل من الداخل حين تعود إلى حجمها"
        },
        {
          "en": "Calls ants in swarms",
          "ar": "تستدعي أسراب النمل"
        },
        {
          "en": "Once turned, a zombie the size of a tower",
          "ar": "بعد تحوّلها صارت زومبي بحجم برج"
        }
      ],
      "origin": {
        "en": "In What If...? Hope led the last survivors and saved Bruce Banner with a swarm of ants. A scratch infected her on the way to the cure. She used the time she had left to grow huge and carry her friends over the dead, and turned once they were safe.",
        "ar": "في «ماذا لو...؟» قادت هوب آخر الناجين وأنقذت بروس بانر بسرب من النمل. ثم أصابها خدش بالعدوى في الطريق إلى العلاج. فاستغلت ما بقي لها من وقت لتكبر وتحمل أصدقاءها فوق الموتى، وتحوّلت بعد أن وصلوا سالمين."
      },
      "titles": [
        "what-if-s1"
      ],
      "placement": {
        "below": "ant-man"
      },
      "affiliation": [
        "Kind: Zombie"
      ],
      "related": [
        {
          "id": "spider-man",
          "kind": "ally"
        },
        {
          "id": "hulk",
          "kind": "ally"
        },
        {
          "id": "winter-soldier",
          "kind": "ally"
        }
      ]
    },
    {
      "slug": "red-queen",
      "nameEn": "Red Queen (Hope Pym)",
      "nameAr": "الملكة الحمراء (هوب بيم)",
      "image": "/art/wasp-red-queen.jpg",
      "category": "villain",
      "species": "Human",
      "powers": [
        {
          "en": "Wings grafted into her back",
          "ar": "أجنحة مزروعة في ظهرها"
        },
        {
          "en": "Bio-electric blasters",
          "ar": "قاذفات كهرباء حيوية"
        },
        {
          "en": "Clawed gloves",
          "ar": "قفازات بمخالب"
        },
        {
          "en": "Money enough to buy a team of villains",
          "ar": "مال يكفي لشراء فريق من الأشرار"
        },
        {
          "en": "Knows every code to Avengers Mansion",
          "ar": "تعرف كل رموز قصر المنتقمين"
        }
      ],
      "origin": {
        "en": "The Hope of the first comics, from a future where Hank and Janet both died. She thought the new Avengers were an insult to them, and that Cassie Lang had stolen her place. She built the Revengers to destroy them, and her own twin brother stopped her.",
        "ar": "هوب الأولى في القصص المصوّرة، من مستقبل مات فيه هانك وجانيت. رأت في المنتقمين الجدد إهانة لهما، وفي كاسي لانغ سارقة لمكانها. فأنشأت فريق المنتقِمين المضادّ لتدميرهم، وأوقفها أخوها التوأم."
      },
      "titles": [],
      "placement": {
        "below": "wasp"
      },
      "affiliation": [],
      "related": [{"id": "cassie-lang", "kind": "enemy"},{"id": "ant-man", "kind": "enemy"},{"id": "hawkeye", "kind": "enemy"},{"id": "hank-pym", "kind": "family"},{"id": "janet-van-dyne", "kind": "family"}]
    },
  ],
  "ant-man": [
    {
      "slug": "hank-pym",
      "existing": "hank-pym"
    },
    {
      "slug": "head-in-a-jar",
      "nameEn": "Scott Lang, Head in a Jar",
      "nameAr": "سكوت لانغ، الرأس في الجرّة",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/3/35/Scott_Lang_%28Earth-89521%29_from_What_If...%3F_%28animated_series%29_Season_1_5_001.jpg/revision/latest?cb=20210909161139",
      "category": "hero",
      "species": "Human",
      "powers": [
        {
          "en": "A living head in a glass jar",
          "ar": "رأس حيّ في جرّة زجاجية"
        },
        {
          "en": "Cured of the zombie plague by Vision",
          "ar": "شفاه فيجن من وباء الزومبي"
        },
        {
          "en": "Flies when the Cloak of Levitation carries him",
          "ar": "يطير حين تحمله عباءة التحليق"
        },
        {
          "en": "Faced a zombie Thanos in Wakanda",
          "ar": "واجه ثانوس الزومبي في واكاندا"
        },
        {
          "en": "Still tells jokes",
          "ar": "ما زال يلقي النكات"
        }
      ],
      "origin": {
        "en": "In What If...? the zombie plague came out of the Quantum Realm and Scott was one of the first it reached. Vision found a cure and used it on him, but by then only his head was left. The Cloak of Levitation carried him to Wakanda with Spider-Man and T'Challa.",
        "ar": "في «ماذا لو...؟» خرج وباء الزومبي من عالم الكم، وكان سكوت من أوائل من أصابهم. وجد فيجن العلاج وجرّبه عليه، لكن لم يكن قد بقي منه سوى رأسه. ثم حملته عباءة التحليق إلى واكاندا مع سبايدر مان وتشالا."
      },
      "titles": [
        "what-if-s1"
      ],
      "placement": {
        "below": "peter-wisdom"
      },
      "affiliation": [],
      "related": [
        {
          "id": "vision",
          "kind": "ally"
        },
        {
          "id": "spider-man",
          "kind": "ally"
        },
        {
          "id": "black-panther",
          "kind": "ally"
        },
        {
          "id": "thanos",
          "kind": "enemy"
        }
      ]
    },
    {
      "slug": "eric-ogrady",
      "nameEn": "Eric O'Grady, the Irredeemable Ant-Man",
      "nameAr": "إريك أوغريدي، أنت مان الذي لا أمل فيه",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/2/21/Irredeemable_Ant-Man_Vol_1_2_Textless.jpg/revision/latest?cb=20070727042113",
      "category": "antihero",
      "species": "Human",
      "powers": [
        {
          "en": "Shrinks to the size of an ant",
          "ar": "يتقلص إلى حجم نملة"
        },
        {
          "en": "Learned to grow with the same suit",
          "ar": "تعلّم أن يكبر بالبذلة نفسها"
        },
        {
          "en": "Robotic legs on the back of the suit",
          "ar": "أرجل آلية في ظهر البذلة"
        },
        {
          "en": "S.H.I.E.L.D. weapons and spying training",
          "ar": "تدريب شيلد على السلاح والتجسس"
        },
        {
          "en": "Lies, cheats and runs, until the end",
          "ar": "يكذب ويغشّ ويهرب، حتى النهاية"
        }
      ],
      "origin": {
        "en": "A low-level S.H.I.E.L.D. agent who took a suit Hank Pym had built for the agency, and used it mostly for himself. Steve Rogers saw good in him and put him in the Secret Avengers. He died shielding a child, and a robot copy called Black Ant took his place.",
        "ar": "عميل صغير في شيلد استولى على بذلة صنعها هانك بيم للوكالة، واستخدمها لمصلحته في الغالب. رأى فيه ستيف روجرز خيرًا فضمّه إلى المنتقمين السريين. مات وهو يحمي طفلًا، وحلّت محلّه نسخة آلية اسمها بلاك أنت."
      },
      "titles": [],
      "placement": {
        "below": "yellowjacket"
      },
      "affiliation": [
        "Avengers",
        "S.H.I.E.L.D.",
        "Secret Avengers"
      ],
      "related": [
        {
          "id": "captain-america",
          "kind": "ally"
        },
        {
          "id": "hank-pym",
          "kind": "enemy"
        }
      ]
    },
    {
      "slug": "ultimate",
      "nameEn": "Ultimate Giant-Man (Scott Lang)",
      "nameAr": "جاينت مان ألتيميت (سكوت لانغ)",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/0/09/Scott_Lang_%28Earth-1610%29_from_Ultimate_Avengers_vs._New_Ultimates_Vol_1_3.jpg/revision/latest?cb=20110617193026",
      "category": "hero",
      "species": "Human",
      "powers": [
        {
          "en": "Grows to the height of a building",
          "ar": "يكبر حتى يبلغ ارتفاع مبنى"
        },
        {
          "en": "Holds a car in one hand",
          "ar": "يمسك سيارة بيد واحدة"
        },
        {
          "en": "A suit that grows with him",
          "ar": "بذلة تكبر معه"
        },
        {
          "en": "Beat Hawkeye by trapping him in a car",
          "ar": "غلب هوك آي بحبسه داخل سيارة"
        },
        {
          "en": "Not known to shrink",
          "ar": "لم يُعرف عنه أنه يتقلص"
        }
      ],
      "origin": {
        "en": "In the Ultimate world Scott is one of several Giant-Men in the S.H.I.E.L.D. Reserves, using Hank Pym's formula. He was moved up to the New Ultimates, fought the Avengers when the two teams were set against each other, and then helped both in North Korea.",
        "ar": "في عالم ألتيميت سكوت واحد من عدة رجال عمالقة في احتياط شيلد يستخدمون تركيبة هانك بيم. رُقّي إلى الألتيميتس الجدد، وقاتل المنتقمين حين أُوقع بين الفريقين، ثم ساعدهما معًا في كوريا الشمالية."
      },
      "titles": [],
      "placement": {
        "below": "hank-pym"
      },
      "affiliation": [],
      "related": [
        {
          "id": "hawkeye",
          "kind": "enemy"
        },
        {
          "id": "cassie-lang",
          "kind": "family"
        }
      ]
    },
  ],
  "mary-jane-watson": [
    {
      "slug": "kirsten-dunst",
      "nameEn": "Mary Jane (Kirsten Dunst)",
      "nameAr": "ماري جين (كيرستن دانست)",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/d/de/Mary_Jane_Watson_%28Earth-96283%29_from_Spider-Man_%282002_film%29_0001.jpg/revision/latest?cb=20080522041449",
      "category": "supporting",
      "species": "Human",
      "powers": [
        {
          "en": "No powers whatsoever",
          "ar": "بلا قدرات خارقة على الإطلاق"
        },
        {
          "en": "An actress and singer who made it to Broadway",
          "ar": "ممثلة ومغنية وصلت إلى برودواي"
        },
        {
          "en": "Held hostage by a villain in all three films",
          "ar": "يحتجزها شرير في الأفلام الثلاثة كلها"
        },
        {
          "en": "Left her own wedding for Peter",
          "ar": "تركت حفل زفافها من أجل بيتر"
        }
      ],
      "origin": {
        "en": "The Mary Jane of the Sam Raimi films, and the girl next door in the plainest sense: she grew up beside the Parkers, in a much unhappier house. She falls for Spider-Man in an upside-down kiss in the rain, then works out who he is.",
        "ar": "ماري جين أفلام سام ريمي، وهي فتاة الجيران بالمعنى الحرفي: نشأت بجوار آل باركر في بيت أشد تعاسة بكثير. تقع في حب سبايدر مان بقبلة مقلوبة تحت المطر، ثم تكتشف من يكون."
      },
      "titles": [
        "spider-man",
        "spider-man-2",
        "spider-man-3"
      ],
      "placement": {
        "below": "mary-jane-watson"
      },
      "affiliation": [],
      "related": [
        {
          "id": "spider-man-tobey",
          "kind": "love"
        },
        {
          "id": "harry-osborn",
          "kind": "love"
        },
        {
          "id": "green-goblin",
          "kind": "enemy"
        },
        {
          "id": "doctor-octopus",
          "kind": "enemy"
        }
      ]
    },
    {
      "slug": "venom",
      "nameEn": "Venom (Mary Jane)",
      "nameAr": "فينوم (ماري جين)",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/f/f7/All-New_Venom_Vol_1_1_Platt_Virgin_Variant.jpg/revision/latest?cb=20241202041026",
      "category": "antihero",
      "species": "Symbiote host",
      "powers": [
        {
          "en": "The Venom symbiote, in black and gold",
          "ar": "سيمبيوت فينوم بالأسود والذهبي"
        },
        {
          "en": "Superhuman strength and healing",
          "ar": "قوة خارقة وقدرة على الشفاء"
        },
        {
          "en": "Invisible to Spider-Man's spider-sense",
          "ar": "لا ترصدها حاسة سبايدر مان العنكبوتية"
        },
        {
          "en": "Tendrils, webbing and disguises",
          "ar": "مجسّات وشباك وتنكّر"
        },
        {
          "en": "Broke captured symbiotes out of a prison",
          "ar": "حرّرت سيمبيوتات أسيرة من سجنها"
        }
      ],
      "origin": {
        "en": "Her Jackpot bracelet was pulling her body apart, and the Venom symbiote was dying in a sewer. Each saved the other by joining. She kept it secret from everyone, Dylan Brock included, while the city tried to guess who the new gold-marked Venom was.",
        "ar": "كان سوار جاكبوت يمزّق جسدها، وكان سيمبيوت فينوم يحتضر في المجاري، فأنقذ كل منهما الآخر بالالتحام. أخفت الأمر عن الجميع، حتى عن ديلان بروك، بينما كانت المدينة تحاول تخمين هوية فينوم الجديد ذي العلامات الذهبية."
      },
      "titles": [],
      "placement": {
        "below": "venom"
      },
      "affiliation": [],
      "related": [
        {
          "id": "dylan-brock",
          "kind": "ally"
        },
        {
          "id": "flash-thompson",
          "kind": "ally"
        },
        {
          "id": "spider-man",
          "kind": "love"
        },
        {
          "id": "modok",
          "kind": "enemy"
        }
      ]
    },
    {
      "slug": "jackpot",
      "nameEn": "Jackpot",
      "nameAr": "جاكبوت",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/9/9b/Jackpot_and_Black_Cat_Vol_1_1_Jackpot_Virgin_Variant.jpg/revision/latest?cb=20240328071732",
      "category": "hero",
      "species": "Enhanced human",
      "powers": [
        {
          "en": "A bracelet that deals random powers",
          "ar": "سوار يمنحها قدرات عشوائية"
        },
        {
          "en": "Strength, energy blasts, even warped reality",
          "ar": "قوة وطاقة، بل وحتى تحريف الواقع"
        },
        {
          "en": "Three skulls on it nearly tore her apart",
          "ar": "ثلاث جماجم فيه كادت تمزّقها"
        },
        {
          "en": "A nearly indestructible suit, from Black Cat",
          "ar": "بذلة شبه منيعة من القطة السوداء"
        },
        {
          "en": "Helped destroy the Arachniote symbiote",
          "ar": "ساعدت على تدمير سيمبيوت الأراكنيوت"
        }
      ],
      "origin": {
        "en": "Mary Jane came back from another world with a bracelet that works like a slot machine: pull it, and take the power it gives you. She used it to protect people as Jackpot, a name taken from the first thing she ever said to Peter Parker.",
        "ar": "عادت ماري جين من عالم آخر بسوار يعمل مثل آلة الحظ: تسحبه وتأخذ القدرة التي يمنحها. استخدمته لحماية الناس باسم «جاكبوت»، المأخوذ من أول ما قالته لبيتر باركر."
      },
      "titles": [],
      "placement": {
        "above": "ezekiel-sims"
      },
      "affiliation": [],
      "related": [
        {
          "id": "black-cat",
          "kind": "ally"
        },
        {
          "id": "spider-man",
          "kind": "love"
        }
      ]
    },
    {
      "slug": "spinneret",
      "nameEn": "Spinneret",
      "nameAr": "سبينيريت",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/d/d5/Amazing_Spider-Man_Renew_Your_Vows_Vol_2_2_Textless.jpg/revision/latest?cb=20160921031522",
      "category": "hero",
      "species": "Enhanced human",
      "powers": [
        {
          "en": "A suit that copies her husband's powers",
          "ar": "بذلة تنسخ قدرات زوجها"
        },
        {
          "en": "Spider-strength, speed and wall-crawling",
          "ar": "قوة العنكبوت وسرعته وتسلّق الجدران"
        },
        {
          "en": "Web-shooters that Peter built",
          "ar": "قاذفات شباك صنعها بيتر"
        },
        {
          "en": "Tamed a Venom symbiote with her will",
          "ar": "روّضت سيمبيوت فينوم بإرادتها"
        },
        {
          "en": "The more she uses, the weaker he gets",
          "ar": "كلما استخدمت قدراته ضعف هو"
        }
      ],
      "origin": {
        "en": "In a world where she and Peter stayed married, their daughter Annie inherited his powers and wanted to use them. Somebody had to keep an eye on her. Peter rebuilt a villain's suit so that Mary Jane could join in, and the Parkers became a family of heroes.",
        "ar": "في عالم بقيت فيه زوجة لبيتر، ورثت ابنتهما آني قدراته وأرادت استخدامها، وكان لا بد من أن يراقبها أحد. فأعاد بيتر صنع بذلة أحد الأشرار كي تنضم إليهما ماري جين، وصار آل باركر عائلة أبطال."
      },
      "titles": [],
      "placement": {
        "below": "kaine"
      },
      "affiliation": [
        "Spider-Society",
        "Spider-Society: Across the Spider-Verse"
      ],
      "related": [
        {
          "id": "spider-man",
          "kind": "love"
        },
        {
          "id": "venom",
          "kind": "enemy"
        }
      ]
    },
    {
      "slug": "carnage",
      "nameEn": "Carnage (Mary Jane of Earth-65)",
      "nameAr": "كارنيج (ماري جين الأرض-65)",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/e/ec/King_in_Black_Gwenom_vs_Carnage_Vol_1_1_KRS_Comics_Exclusive_Virgin_Variant.jpg/revision/latest?cb=20210225234351",
      "category": "antivillain",
      "species": "Symbiote host",
      "powers": [
        {
          "en": "A symbiote of Gwen's, mixed with Knull's",
          "ar": "سيمبيوت غوين ممزوجًا بظلام نال"
        },
        {
          "en": "Claws, fangs and tendrils",
          "ar": "مخالب وأنياب ومجسّات"
        },
        {
          "en": "A battle-axe grown out of her guitar",
          "ar": "فأس قتال نبتت من غيتارها"
        },
        {
          "en": "Overpowered Spider-Gwen in their rematch",
          "ar": "تغلّبت على سبايدر غوين في لقائهما الثاني"
        },
        {
          "en": "Sound breaks its hold on her",
          "ar": "الصوت يفكّ قبضته عنها"
        }
      ],
      "origin": {
        "en": "She sings in the band that Spider-Gwen plays drums for, and she was tired of being let down by her. When Knull invaded, his darkness took the resentment and gave it a body. Gwen beat her in a battle of the bands, and the symbiote never fully left.",
        "ar": "هي مغنية الفرقة التي تعزف سبايدر غوين على طبولها، وقد ملّت خذلانها لها. ولمّا غزا نال الأرض أخذ ظلامه ذلك الاستياء ومنحه جسدًا. هزمتها غوين في منازلة موسيقية، لكن السيمبيوت لم يفارقها تمامًا."
      },
      "titles": [],
      "placement": {
        "above": "venom"
      },
      "affiliation": [],
      "related": [
        {
          "id": "gwen-stacy",
          "kind": "enemy"
        },
        {
          "id": "knull",
          "kind": "ally"
        }
      ]
    },
    {
      "slug": "iron-spider",
      "nameEn": "Iron Spider (Mary Jane)",
      "nameAr": "آيرون سبايدر (ماري جين)",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/b/be/Amazing_Spider-Man_Vol_4_15_Textless.jpg/revision/latest?cb=20160330173439",
      "category": "hero",
      "species": "Human",
      "powers": [
        {
          "en": "Peter's old Stark-built armour",
          "ar": "درع بيتر القديمة من صنع ستارك"
        },
        {
          "en": "Three mechanical spider-arms",
          "ar": "ثلاث أذرع عنكبوتية آلية"
        },
        {
          "en": "The armour's strength, not her own",
          "ar": "القوة قوة الدرع لا قوتها"
        },
        {
          "en": "Fought Regent beside Spider-Man and Iron Man",
          "ar": "قاتلت ريجنت مع سبايدر مان وآيرون مان"
        }
      ],
      "origin": {
        "en": "Regent was locking up heroes and stealing their powers, and few were left to stop him. Mary Jane, who was working for Tony Stark, put on the armour he had once made for Peter. She kept Regent busy long enough for his prisoners to be freed.",
        "ar": "كان ريجنت يسجن الأبطال ويسرق قدراتهم، ولم يبقَ من يوقفه إلا القليل. فارتدت ماري جين، وكانت تعمل لدى توني ستارك، الدرع التي صنعها لبيتر يومًا، وشغلت ريجنت حتى تحرّر سجناؤه."
      },
      "titles": [],
      "placement": {
        "below": "ezekiel-sims"
      },
      "affiliation": [],
      "related": [
        {
          "id": "spider-man",
          "kind": "love"
        },
        {
          "id": "iron-man",
          "kind": "ally"
        },
        {
          "id": "miles-morales",
          "kind": "ally"
        }
      ]
    },
    {
      "slug": "scream",
      "nameEn": "Scream (Marvel's Spider-Man 2)",
      "nameAr": "سكريم (مارفل سبايدر مان 2)",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/f/fc/Mary_Jane_Watson_%28Earth-1048%29_and_Scream_%28Symbiote%29_%28Earth-1048%29_from_Marvel%27s_Spider-Man_2_004.jpg/revision/latest?cb=20231224182911",
      "category": "antivillain",
      "species": "Symbiote host",
      "powers": [
        {
          "en": "Hair that lashes, grabs and cuts",
          "ar": "شعر يجلد ويمسك ويقطع"
        },
        {
          "en": "Superhuman strength and healing",
          "ar": "قوة خارقة وقدرة على الشفاء"
        },
        {
          "en": "Grows claws, and grows in size",
          "ar": "تنمو مخالبها ويكبر حجمها"
        },
        {
          "en": "Fire does not hurt her",
          "ar": "النار لا تؤذيها"
        }
      ],
      "origin": {
        "en": "In the video game she is a reporter who fights beside Peter with no powers at all. Venom forces a symbiote on her, and it says out loud everything she had been holding back about their life together. Peter has to fight her to free her.",
        "ar": "في لعبة الفيديو هي صحفية تقاتل إلى جانب بيتر بلا أي قدرات. يفرض عليها فينوم سيمبيوتًا يقول بصوت عالٍ كل ما كانت تكتمه عن حياتهما معًا، فيضطر بيتر إلى قتالها كي يحرّرها."
      },
      "titles": [],
      "placement": {
        "below": "scream"
      },
      "affiliation": [],
      "related": [
        {
          "id": "spider-man",
          "kind": "love"
        },
        {
          "id": "miles-morales",
          "kind": "ally"
        },
        {
          "id": "venom",
          "kind": "enemy"
        }
      ]
    },
    {
      "slug": "spider-woman",
      "nameEn": "Spider-Woman (animated)",
      "nameAr": "المرأة العنكبوت (الرسوم المتحركة)",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/8/84/Mary_Jane_Watson_%28Earth-12041%29_and_Carnage_%28Symbiote%29_%28Earth-12041%29_from_Ultimate_Spider-Man_%28animated_series%29_Season_4_22_002.jpg/revision/latest?cb=20231028145108",
      "category": "hero",
      "species": "Symbiote host",
      "powers": [
        {
          "en": "Symbiote powers that never left her",
          "ar": "قدرات سيمبيوت لم تفارقها قط"
        },
        {
          "en": "Superhuman strength and agility",
          "ar": "قوة ورشاقة خارقتان"
        },
        {
          "en": "Swings on her own webs",
          "ar": "تتأرجح بشباكها"
        },
        {
          "en": "Was once the Carnage Queen",
          "ar": "كانت يومًا ملكة كارنيج"
        },
        {
          "en": "Turned a whole school into a hive",
          "ar": "حوّلت مدرسة كاملة إلى خلية"
        }
      ],
      "origin": {
        "en": "In the Ultimate Spider-Man cartoon she is Peter's oldest friend. The Carnage symbiote made her its queen, until she forced it off herself. She kept its powers a secret, then put on a mask and introduced herself to him as the Ultimate Spider-Woman.",
        "ar": "في مسلسل «ألتيميت سبايدر مان» الكرتوني هي أقدم أصدقاء بيتر. جعلها سيمبيوت كارنيج ملكته حتى انتزعته عن نفسها. أخفت أنها احتفظت بقدراته، ثم ارتدت قناعًا وقدّمت نفسها إليه باسم «ألتيميت المرأة العنكبوت»."
      },
      "titles": [
        "ultimate-spider-man"
      ],
      "placement": {
        "below": "web-weaver"
      },
      "affiliation": [],
      "related": [
        {
          "id": "spider-man",
          "kind": "love"
        },
        {
          "id": "carnage",
          "kind": "enemy"
        }
      ]
    },
    {
      "slug": "ultimate",
      "nameEn": "Ultimate Mary Jane",
      "nameAr": "ألتيميت ماري جين",
      "image": "/art/mary-jane-ultimate.jpg",
      "category": "supporting",
      "species": "Human mutate",
      "powers": [
        {
          "en": "The first person Peter ever told",
          "ar": "أول شخص أخبره بيتر بسرّه"
        },
        {
          "en": "Turned into a horned goblin by the Oz drug",
          "ar": "حوّلها عقار أوز إلى غوبلن ذات قرون"
        },
        {
          "en": "Goblin strength, set off by anger",
          "ar": "قوة غوبلن يوقظها الغضب"
        },
        {
          "en": "Cured, but perhaps not completely",
          "ar": "شُفيت، وربما لم تُشفَ تمامًا"
        }
      ],
      "origin": {
        "en": "In the Ultimate comics Peter tells her his secret almost at once. A broken clone of him later kidnaps her and injects her with Oz, the drug behind the Goblins, so that she will never be helpless again. The Fantastic Four cure her, though her nails still turn to claws.",
        "ar": "في قصص ألتيميت يخبرها بيتر بسرّه منذ البداية تقريبًا. ثم تخطفها نسخة مشوّهة منه وتحقنها بعقار أوز الذي صنع الغوبلن، كي لا تبقى عاجزة أبدًا. يعالجها الأربعة الخارقون، لكن أظافرها ما زالت تتحول إلى مخالب."
      },
      "titles": [],
      "placement": {
        "below": "black-tarantula"
      },
      "affiliation": [],
      "related": [
        {
          "id": "spider-man",
          "kind": "love"
        },
        {
          "id": "mister-fantastic",
          "kind": "ally"
        }
      ]
    }
  ],
  "harry-osborn": [
    {
      "slug": "green-goblin",
      "nameEn": "Green Goblin (Harry Osborn)",
      "nameAr": "الغرين غوبلن (هاري أوزبورن)",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/4/48/Amazing_Spider-Man_Vol_5_76_Marvel_Masterpieces_Variant_Textless.jpg/revision/latest?cb=20220405011735",
      "category": "antivillain",
      "species": "Human mutate",
      "powers": [
        {
          "en": "A stronger formula than his father's",
          "ar": "تركيبة أقوى من تركيبة أبيه"
        },
        {
          "en": "Lifts ten tons, as Spider-Man does",
          "ar": "يرفع عشرة أطنان مثل سبايدر مان"
        },
        {
          "en": "Goblin glider and pumpkin bombs",
          "ar": "زلاجة الغوبلن وقنابل اليقطين"
        },
        {
          "en": "Plots that went on hurting people after he died",
          "ar": "مؤامرات ظلّت تؤذي الناس بعد موته"
        },
        {
          "en": "The formula poisoned him in the end",
          "ar": "سمّمته التركيبة في النهاية"
        }
      ],
      "origin": {
        "en": "The Harry of the comics found out that his best friend was the man he blamed for his father's death, and put on the mask. He went back and forth between friend and enemy for years. In the end he saved Peter's life, and died of the formula in front of him.",
        "ar": "اكتشف هاري القصص المصوّرة أن أعز أصدقائه هو الرجل الذي يحمّله موت أبيه، فارتدى القناع. ظل سنوات يتأرجح بين الصداقة والعداوة. وفي النهاية أنقذ حياة بيتر، ومات أمامه بسبب التركيبة."
      },
      "titles": [],
      "placement": {
        "below": "hobgoblin"
      },
      "affiliation": [],
      "related": [{"id": "spider-man", "kind": "enemy"},{"id": "green-goblin", "kind": "enemy"},{"id": "mary-jane-watson", "kind": "love"},{"id": "normie-osborn", "kind": "family"},{"id": "liz-allan", "kind": "love"}]
    },
    {
      "slug": "venom",
      "nameEn": "Venom (Marvel's Spider-Man 2)",
      "nameAr": "فينوم (مارفل سبايدر مان 2)",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/5/5b/Harold_Osborn_%28Earth-1048%29_and_Venom_%28Symbiote%29_%28Earth-1048%29_from_Marvel%27s_Spider-Man_2_%28video_game%29_006.jpg/revision/latest?cb=20231030103426",
      "category": "villain",
      "species": "Symbiote host",
      "powers": [
        {
          "en": "A towering body made of symbiote",
          "ar": "جسد هائل من السيمبيوت"
        },
        {
          "en": "Bit off Kraven's head",
          "ar": "قضم رأس كرايفن"
        },
        {
          "en": "Grows wings, and flies",
          "ar": "تنبت له أجنحة فيطير"
        },
        {
          "en": "Makes new symbiotes and spreads them",
          "ar": "يصنع سيمبيوتات جديدة وينشرها"
        },
        {
          "en": "Beat Peter, then fought both Spider-Men",
          "ar": "هزم بيتر ثم قاتل السبايدر مانين معًا"
        }
      ],
      "origin": {
        "en": "In the video game Harry is dying of the illness that killed his mother, and the symbiote is his cure. For a while he is a hero at Peter's side. When it returns to him after leaving, it takes over completely, and sets out to heal the world by covering it.",
        "ar": "في لعبة الفيديو يحتضر هاري بالمرض الذي قتل أمه، والسيمبيوت هو علاجه. يصير لفترة بطلًا إلى جانب بيتر. ولمّا يعود إليه السيمبيوت بعد فراق يستولي عليه تمامًا، ويمضي ليشفي العالم بأن يغطّيه كله."
      },
      "titles": [],
      "placement": {
        "above": "venom"
      },
      "affiliation": [],
      "related": [{"id": "spider-man", "kind": "enemy"},{"id": "miles-morales", "kind": "enemy"},{"id": "kraven", "kind": "enemy"},{"id": "green-goblin", "kind": "family"}]
    },
    {
      "slug": "dane-dehaan",
      "nameEn": "Green Goblin (Dane DeHaan)",
      "nameAr": "الغرين غوبلن (دين ديهان)",
      "image": "/art/harry-green-goblin-film.jpg",
      "category": "villain",
      "species": "Human mutate",
      "powers": [
        {
          "en": "Spider venom that mutated him",
          "ar": "سمّ عناكب غيّر جسده"
        },
        {
          "en": "An Oscorp exo-suit keeps him alive",
          "ar": "بذلة من أوسكورب تبقيه حيًّا"
        },
        {
          "en": "Strong enough to trade blows with Spider-Man",
          "ar": "قوة تكفي لمبارزة سبايدر مان"
        },
        {
          "en": "A glider, and bombs to go with it",
          "ar": "زلاجة طائرة ومعها قنابل"
        },
        {
          "en": "Gwen Stacy died in his fight with Peter",
          "ar": "ماتت غوين ستايسي في قتاله مع بيتر"
        }
      ],
      "origin": {
        "en": "The Harry of The Amazing Spider-Man 2 inherits Oscorp and his father's fatal disease in the same week. He begs Spider-Man for his blood and is refused. So he injects himself with spider venom, climbs into a suit of armour, and goes looking for revenge.",
        "ar": "يرث هاري فيلم «سبايدر مان المذهل 2» شركة أوسكورب ومرض أبيه القاتل في أسبوع واحد. يتوسل إلى سبايدر مان أن يعطيه دمه فيرفض. فيحقن نفسه بسم العناكب، ويرتدي درعًا، ويمضي باحثًا عن الانتقام."
      },
      "titles": [
        "the-amazing-spider-man-2"
      ],
      "placement": {
        "below": "negasonic"
      },
      "affiliation": [
        "Oscorp"
      ],
      "related": [{"id": "spider-man-andrew", "kind": "enemy"},{"id": "gwen-stacy", "kind": "enemy"},{"id": "electro", "kind": "ally"},{"id": "gustav-fiers", "kind": "ally"},{"id": "green-goblin", "kind": "family"}]
    },
    {
      "slug": "ultimate-universe",
      "nameEn": "Green Goblin (Ultimate Universe)",
      "nameAr": "الغرين غوبلن (عالم ألتيميت)",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/6/61/Amazing_Spider-Man_Spider-Versity_Vol_1_1_Ultimate_Farewell_Variant_Textless.jpg/revision/latest?cb=20260321225603",
      "category": "hero",
      "species": "Human",
      "powers": [
        {
          "en": "Armour based on Iron Man's",
          "ar": "درع مبنية على تقنية آيرون مان"
        },
        {
          "en": "Matches Spider-Man's strength while he wears it",
          "ar": "يضاهي قوة سبايدر مان وهو يرتديها"
        },
        {
          "en": "Energy beams from the wrists and chest",
          "ar": "أشعة من المعصمين والصدر"
        },
        {
          "en": "Goblin glider and pumpkin bombs",
          "ar": "زلاجة الغوبلن وقنابل اليقطين"
        },
        {
          "en": "No powers without the suit",
          "ar": "بلا قدرات من دون البذلة"
        }
      ],
      "origin": {
        "en": "In the newer Ultimate comics he is a hero, and Spider-Man's first ally. After his father is killed he uses the Osborn fortune to fight the Kingpin, who runs New York for the world's secret rulers. His wife is that world's Gwen Stacy.",
        "ar": "في قصص ألتيميت الأحدث هو بطل، وأول حليف لسبايدر مان. بعد مقتل أبيه يسخّر ثروة آل أوزبورن لمحاربة كينغ بن الذي يحكم نيويورك باسم حكام العالم السريين. وزوجته هي غوين ستايسي ذلك العالم."
      },
      "titles": [],
      "placement": {
        "below": "karolina-dean"
      },
      "affiliation": [
        "Oscorp"
      ],
      "related": [{"id": "spider-man", "kind": "friend"},{"id": "kingpin", "kind": "enemy"},{"id": "kraven", "kind": "enemy"},{"id": "the-maker", "kind": "enemy"},{"id": "green-goblin", "kind": "family"},{"id": "gwen-stacy", "kind": "love"}]
    },
    {
      "slug": "hobgoblin",
      "nameEn": "Ultimate Hobgoblin",
      "nameAr": "ألتيميت هوبغوبلن",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/2/2d/Ultimate_Spider-Man_Vol_1_77_Textless.jpg/revision/latest?cb=20060215033550",
      "category": "antivillain",
      "species": "Human mutate",
      "powers": [
        {
          "en": "Turns into a huge goblin, wreathed in fire",
          "ar": "يتحول إلى غوبلن هائل تكسوه النيران"
        },
        {
          "en": "Bends metal and shrugs off blows",
          "ar": "يلوي المعدن ولا يبالي بالضربات"
        },
        {
          "en": "Outruns cars",
          "ar": "أسرع من السيارات"
        },
        {
          "en": "A second voice in his head gives the orders",
          "ar": "صوت آخر في رأسه يصدر الأوامر"
        },
        {
          "en": "Beaten by his own father",
          "ar": "هزمه أبوه بنفسه"
        }
      ],
      "origin": {
        "en": "The Harry of the Ultimate comics was hypnotised by his father for years, and dosed with the same drug. It made him a burning monster who begged Spider-Man to kill him. He changed one last time to stop his father, who beat him to death without noticing.",
        "ar": "خضع هاري قصص ألتيميت سنوات لتنويم أبيه، وحُقن بالعقار نفسه، فصار وحشًا مشتعلًا يتوسل إلى سبايدر مان أن يقتله. ثم تحوّل مرة أخيرة ليوقف أباه، فظل أبوه يضربه حتى الموت دون أن ينتبه."
      },
      "titles": [],
      "placement": {
        "below": "mister-hyde"
      },
      "affiliation": [],
      "related": [{"id": "spider-man", "kind": "enemy"},{"id": "green-goblin", "kind": "enemy"},{"id": "green-goblin", "kind": "family"},{"id": "nick-fury", "kind": "enemy"}]
    },
    {
      "slug": "american-son",
      "nameEn": "American Son",
      "nameAr": "الابن الأمريكي",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/b/b7/Amazing_Spider-Man_Vol_2_599_Textless.jpg/revision/latest?cb=20091022171930",
      "category": "hero",
      "species": "Human",
      "powers": [
        {
          "en": "Armour taken from Stark's own stock",
          "ar": "درع من مخزون ستارك نفسه"
        },
        {
          "en": "Beat his father in the Iron Patriot suit",
          "ar": "هزم أباه وهو في بذلة آيرون باتريوت"
        },
        {
          "en": "Saved Spider-Man from the Dark Avengers' boss",
          "ar": "أنقذ سبايدر مان من زعيم المنتقمين المظلمين"
        },
        {
          "en": "Only an Osborn can wear it",
          "ar": "لا يرتديها إلا فرد من آل أوزبورن"
        }
      ],
      "origin": {
        "en": "Norman Osborn ran his own Avengers and wanted his son in them, dressed in Captain America's colours. Harry learned that he was meant to die a hero for the cameras. He put on the armour anyway, and used it to beat his father. Later stories say this Harry was a clone.",
        "ar": "كان نورمان أوزبورن يقود منتقمين من صنعه، وأراد ابنه بينهم بألوان كابتن أمريكا. اكتشف هاري أن المطلوب أن يموت بطلًا أمام الكاميرات، فارتدى الدرع رغم ذلك وهزم بها أباه. وتقول قصص لاحقة إن هاري هذا كان مستنسخًا."
      },
      "titles": [],
      "placement": {
        "below": "ironheart"
      },
      "affiliation": [],
      "related": [{"id": "green-goblin", "kind": "enemy"},{"id": "spider-man", "kind": "friend"}]
    },
    {
      "slug": "patrioteer",
      "nameEn": "Patrioteer (animated)",
      "nameAr": "باتريوتير (الرسوم المتحركة)",
      "image": "/art/harry-patrioteer.jpg",
      "category": "hero",
      "species": "Human",
      "powers": [
        {
          "en": "Armour from the Iron Patriot project",
          "ar": "درع من مشروع آيرون باتريوت"
        },
        {
          "en": "Has been both Venom and Anti-Venom",
          "ar": "كان فينوم وكان أنتي-فينوم أيضًا"
        },
        {
          "en": "As Venom, it took a whole team to stop him",
          "ar": "حين كان فينوم احتاج إيقافه إلى فريق كامل"
        },
        {
          "en": "Joined the heroes to stop being rescued",
          "ar": "انضم إلى الأبطال كي لا ينقذه أحد"
        }
      ],
      "origin": {
        "en": "In the Ultimate Spider-Man cartoon Harry keeps a scrap of the first symbiote, and becomes Venom without meaning to. He is cured, and loses his father to the Goblin. He finds a spare suit of armour, and decides that this time he will be the one doing the saving.",
        "ar": "في مسلسل «ألتيميت سبايدر مان» الكرتوني يحتفظ هاري بقطعة من أول سيمبيوت، فيصير فينوم دون قصد. ثم يُشفى ويفقد أباه حين يصير الغوبلن. يجد درعًا احتياطية، ويقرر أن يكون هو المنقذ هذه المرة."
      },
      "titles": [
        "ultimate-spider-man"
      ],
      "placement": {
        "below": "gamora"
      },
      "affiliation": [
        "New Warriors",
        "S.H.I.E.L.D."
      ],
      "related": [{"id": "spider-man", "kind": "friend"},{"id": "green-goblin", "kind": "enemy"},{"id": "green-goblin", "kind": "family"}]
    },
    {
      "slug": "earth-65",
      "nameEn": "Green Goblin (Earth-65)",
      "nameAr": "الغرين غوبلن (الأرض-65)",
      "image": "/art/harry-lizard-goblin.jpg",
      "category": "antivillain",
      "species": "Human mutate",
      "powers": [
        {
          "en": "Stolen S.H.I.E.L.D. glider and bombs",
          "ar": "زلاجة وقنابل مسروقة من شيلد"
        },
        {
          "en": "Trained as a soldier",
          "ar": "تدرّب جنديًّا"
        },
        {
          "en": "A serum that turns him into the Lizard",
          "ar": "مصل يحوّله إلى السحلية"
        },
        {
          "en": "Robot Hobgoblins that fight beside him",
          "ar": "روبوتات هوبغوبلن تقاتل معه"
        }
      ],
      "origin": {
        "en": "In Spider-Gwen's world the boy who became the Lizard and died was Peter Parker. Harry saw it, blamed Spider-Woman, and trained for two years to kill her. He took the same serum to win, and only then learned that she was his friend Gwen.",
        "ar": "في عالم سبايدر غوين كان بيتر باركر هو الفتى الذي صار السحلية ومات. رأى هاري ذلك، وحمّل المرأة العنكبوت الذنب، وتدرّب عامين ليقتلها. تناول المصل نفسه كي ينتصر، ولم يعرف إلا بعدها أنها صديقته غوين."
      },
      "titles": [],
      "placement": {
        "below": "harry-osborn"
      },
      "affiliation": [],
      "related": [{"id": "gwen-stacy", "kind": "enemy"},{"id": "green-goblin", "kind": "family"}]
    }
  ],
  "gwen-stacy": [
    {
      "slug": "gwenom",
      "nameEn": "Gwenom",
      "nameAr": "غوينوم",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/8/87/Spider-Gwen_Vol_2_29_Textless.jpg/revision/latest?cb=20171121231523",
      "category": "antihero",
      "species": "Symbiote host",
      "powers": [
        {
          "en": "All of her spider-powers, back and stronger",
          "ar": "قدراتها العنكبوتية كلها، عادت أقوى"
        },
        {
          "en": "A symbiote grown from the Lizard serum",
          "ar": "سيمبيوت نشأ من مصل السحلية"
        },
        {
          "en": "Heals, and spins its own webbing",
          "ar": "تشفى وتنسج شباكها من جسدها"
        },
        {
          "en": "Beat her world's Captain America",
          "ar": "هزمت كابتن أمريكا في عالمها"
        },
        {
          "en": "Feeds on anger, and gives it back tenfold",
          "ar": "يتغذى على الغضب ويردّه عشرة أضعاف"
        },
        {
          "en": "Sound tears it apart",
          "ar": "الصوت يمزّقه"
        }
      ],
      "origin": {
        "en": "Gwen had lost her powers and her father was in a coma, beaten by the Rhino on Matt Murdock's orders. She bonded with a symbiote drawn out of Harry Osborn and went after both of them. She came close to killing Murdock, let him live, and made peace with what she wore.",
        "ar": "فقدت غوين قدراتها، ودخل أبوها في غيبوبة بعد أن ضربه الكركدن بتدبير من مات مردوك. فالتحمت بسيمبيوت استُخرج من هاري أوزبورن وطاردت الاثنين. وكادت تقتل مردوك، ثم تركته حيًّا وتصالحت مع ما ترتديه."
      },
      "titles": [],
      "placement": {
        "below": "venom"
      },
      "affiliation": [],
      "related": [
        {
          "id": "rhino",
          "kind": "enemy"
        },
        {
          "id": "kingpin",
          "kind": "enemy"
        },
        {
          "id": "carnage",
          "kind": "enemy"
        },
        {
          "id": "george-stacy",
          "kind": "family"
        }
      ]
    },
    {
      "slug": "original",
      "nameEn": "Gwen Stacy (the original)",
      "nameAr": "غوين ستايسي (الأصلية)",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/e/e7/Symbiote_Spider-Man_Vol_1_1_Artgerm_Virgin_Variant.jpg/revision/latest?cb=20190125221031",
      "category": "supporting",
      "species": "Human",
      "powers": [
        {
          "en": "No powers whatsoever",
          "ar": "بلا قدرات خارقة على الإطلاق"
        },
        {
          "en": "A gifted science student",
          "ar": "طالبة علوم موهوبة"
        },
        {
          "en": "Threw a lamp at the Green Goblin",
          "ar": "رمت الغرين غوبلن بمصباح"
        },
        {
          "en": "Her death changed comics for good",
          "ar": "غيّر موتها القصص المصوّرة إلى الأبد"
        }
      ],
      "origin": {
        "en": "The Gwen of the main comics, from 1965. A police captain's daughter and Peter Parker's great love at university. The Green Goblin threw her off a bridge. Spider-Man's web caught her, and the sudden stop broke her neck. Every other Gwen begins with the question of what if she had lived.",
        "ar": "غوين القصص الرئيسية منذ عام 1965، ابنة نقيب شرطة وحب بيتر باركر الكبير في الجامعة. ألقاها الغرين غوبلن من فوق جسر، فأمسكتها شبكة سبايدر مان، لكن التوقف المفاجئ كسر عنقها. وكل غوين أخرى تبدأ من سؤال واحد: ماذا لو عاشت؟"
      },
      "titles": [],
      "placement": {
        "below": "mary-jane-watson"
      },
      "affiliation": [],
      "related": [
        {
          "id": "spider-man",
          "kind": "love"
        },
        {
          "id": "mary-jane-watson",
          "kind": "ally"
        },
        {
          "id": "george-stacy",
          "kind": "family"
        },
        {
          "id": "green-goblin",
          "kind": "enemy"
        },
        {
          "id": "jackal",
          "kind": "enemy"
        }
      ]
    },
    {
      "slug": "emma-stone",
      "nameEn": "Gwen Stacy (Emma Stone)",
      "nameAr": "غوين ستايسي (إيما ستون)",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/d/d5/Gwendolyne_Stacy_%28Earth-120703%29_from_The_Amazing_Spider-Man_%282012_film%29_003.jpg/revision/latest?cb=20120525002037",
      "category": "supporting",
      "species": "Human",
      "powers": [
        {
          "en": "No powers whatsoever",
          "ar": "بلا قدرات خارقة على الإطلاق"
        },
        {
          "en": "Oscorp's head intern, and top of her class",
          "ar": "كبيرة متدربي أوسكورب والأولى على صفها"
        },
        {
          "en": "Made the cure for the Lizard",
          "ar": "حضّرت علاج السحلية"
        },
        {
          "en": "Switched the power back on against Electro",
          "ar": "أعادت الكهرباء في المواجهة مع إلكترو"
        }
      ],
      "origin": {
        "en": "The Gwen of the two Andrew Garfield films. She learns early who Peter is, and refuses to be kept out of danger for her own good. She helps him stop the Lizard and then Electro. She dies in the clock tower, in the fight with Harry Osborn's Goblin.",
        "ar": "غوين فيلمي أندرو غارفيلد. تعرف مبكرًا من يكون بيتر، وترفض أن يُبعدها عن الخطر بحجة حمايتها. تساعده على إيقاف السحلية ثم إلكترو، وتموت في برج الساعة أثناء القتال مع غوبلن هاري أوزبورن."
      },
      "titles": [
        "the-amazing-spider-man",
        "the-amazing-spider-man-2"
      ],
      "placement": {
        "above": "michelle-jones"
      },
      "affiliation": [],
      "related": [
        {
          "id": "spider-man-andrew",
          "kind": "love"
        },
        {
          "id": "george-stacy",
          "kind": "family"
        },
        {
          "id": "lizard",
          "kind": "enemy"
        },
        {
          "id": "electro",
          "kind": "enemy"
        }
      ]
    },
    {
      "slug": "gwenpool",
      "existing": "gwenpool"
    },
    {
      "slug": "carnage",
      "nameEn": "Carnage Gwen (Ultimate)",
      "nameAr": "غوين كارنيج (ألتيميت)",
      "image": "/art/gwen-carnage.jpg",
      "category": "antihero",
      "species": "Symbiote host",
      "powers": [
        {
          "en": "The body of Carnage under her own face",
          "ar": "جسد كارنيج تحت وجهها"
        },
        {
          "en": "Superhuman strength",
          "ar": "قوة خارقة"
        },
        {
          "en": "Grows back what it loses",
          "ar": "تنمو أعضاؤها من جديد"
        },
        {
          "en": "Fought Venom on even terms, for a while",
          "ar": "قاتلت فينوم ندًّا لند لبعض الوقت"
        },
        {
          "en": "Remembers a whole life, and her own death",
          "ar": "تتذكر حياة كاملة، وتتذكر موتها"
        }
      ],
      "origin": {
        "en": "Carnage killed the Gwen of the Ultimate comics outside Peter's house. Later it took her shape, with all of her memories, and believed that it was her. Venom tore the symbiote out and swallowed it. What was left was a normal girl, who went home to Peter and Aunt May.",
        "ar": "قتل كارنيج غوين عالم ألتيميت أمام بيت بيتر. ثم اتخذ هيئتها بكل ذكرياتها، وصدّق أنه هي. انتزع فينوم السيمبيوت منها وابتلعه، فلم يبقَ سوى فتاة عادية عادت إلى بيت بيتر والعمة ماي."
      },
      "titles": [],
      "placement": {
        "below": "sleeper"
      },
      "affiliation": [],
      "related": [{"id": "venom", "kind": "enemy"},{"id": "carnage", "kind": "enemy"},{"id": "spider-man", "kind": "ally"},{"id": "aunt-may", "kind": "family"}]
    },
    {
      "slug": "thorgwen",
      "nameEn": "Thorgwen",
      "nameAr": "ثورغوين",
      "image": "/art/gwen-thorgwen.jpg",
      "category": "hero",
      "species": "Enhanced human",
      "powers": [
        {
          "en": "Lifted Mjolnir, and was worthy",
          "ar": "رفعت ميولنير وكانت جديرة به"
        },
        {
          "en": "Lightning at her call",
          "ar": "البرق طوع أمرها"
        },
        {
          "en": "Rules the weather over her village",
          "ar": "تتحكم في طقس قريتها"
        },
        {
          "en": "Adopted by Odin himself",
          "ar": "تبنّاها أودين بنفسه"
        },
        {
          "en": "Expects to be worshipped for all of it",
          "ar": "وتنتظر أن يعبدها الناس على ذلك كله"
        }
      ],
      "origin": {
        "en": "Time broke Gwen into several heroes, and this one is her love of attention. A farm girl in Norway around the year 800, she found a hammer and picked it up. Odin adopted her, Loki hated her for it, and her neighbours paid for good weather in praise.",
        "ar": "شطر الزمن غوين إلى عدة أبطال، وهذه حبُّها للأضواء. كانت فتاة مزرعة في النرويج نحو عام 800، فوجدت مطرقة ورفعتها. تبنّاها أودين فكرهها لوكي، وصار أهل قريتها يدفعون ثمن الطقس الجميل مديحًا."
      },
      "titles": [],
      "placement": {
        "below": "richard-rider"
      },
      "affiliation": [
        "Asgard"
      ],
      "related": [
        {
          "id": "loki",
          "kind": "enemy"
        }
      ]
    },
    {
      "slug": "green-goblin",
      "nameEn": "Green Goblin Gwen",
      "nameAr": "غوين الغرين غوبلن",
      "image": "/art/gwen-green-goblin.jpg",
      "category": "antihero",
      "species": "Human",
      "powers": [
        {
          "en": "Goblin armour of her own design",
          "ar": "درع غوبلن من تصميمها"
        },
        {
          "en": "A glider and pumpkin bombs",
          "ar": "زلاجة طائرة وقنابل اليقطين"
        },
        {
          "en": "An inventor who opened a door between worlds",
          "ar": "مخترعة فتحت بابًا بين العوالم"
        },
        {
          "en": "Fought beside a Spider-Man, as a hero",
          "ar": "قاتلت بطلةً إلى جانب سبايدر مان"
        },
        {
          "en": "Trapped for years in the Goblin's mind",
          "ar": "ظلّت سنوات حبيسة عقل الغوبلن"
        }
      ],
      "origin": {
        "en": "In her world Harry Osborn was Spider-Man, and she built herself a Goblin suit to fight at his side. Sandman's attack on a police station killed Harry and her father on the same day. The shock locked her into the Goblin persona until Mary Jane and Spider-Gwen talked her out.",
        "ar": "في عالمها كان هاري أوزبورن هو سبايدر مان، فصنعت لنفسها بذلة غوبلن لتقاتل إلى جانبه. ثم قتل هجوم ساندمان على مركز للشرطة هاري وأباها في يوم واحد. حبستها الصدمة في شخصية الغوبلن، حتى أعادتها ماري جين وسبايدر غوين إلى رشدها."
      },
      "titles": [],
      "placement": {
        "below": "vulture"
      },
      "affiliation": [],
      "related": [
        {
          "id": "sandman",
          "kind": "enemy"
        },
        {
          "id": "mary-jane-watson",
          "kind": "ally"
        }
      ]
    },
    {
      "slug": "nightbird",
      "nameEn": "Nightbird",
      "nameAr": "نايتبيرد",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/c/c3/Heroes_Reborn_Night-Gwen_Vol_1_1_Black_Flag_Comics_and_KRS_Comics_Exclusive_Virgin_Variant.jpg/revision/latest?cb=20210609195319",
      "category": "hero",
      "species": "Human",
      "powers": [
        {
          "en": "Martial arts, taught by Nighthawk",
          "ar": "فنون قتالية علّمها إياها نايتهوك"
        },
        {
          "en": "A detective who works the case herself",
          "ar": "محققة تتولى القضية بنفسها"
        },
        {
          "en": "A grappling line and a motorcycle",
          "ar": "حبل تسلّق ودراجة نارية"
        },
        {
          "en": "A psychiatrist at Ravencroft",
          "ar": "طبيبة نفسية في رايفنكروفت"
        },
        {
          "en": "Broken by Goblin gas, then healed",
          "ar": "أفقدها غاز الغوبلن عقلها ثم شُفيت"
        }
      ],
      "origin": {
        "en": "In a world without Avengers, her father's death sent her to train under Nighthawk. By day she treated the inmates of Ravencroft Asylum, and by night she caught new ones. The Goblin drove her mad with his gas. Another Gwen's symbiote cleared her mind.",
        "ar": "في عالم بلا منتقمين، دفعها موت أبيها إلى التدرّب على يد نايتهوك. كانت تعالج نزلاء مصحّة رايفنكروفت نهارًا، وتقبض على نزلاء جدد ليلًا. أفقدها الغوبلن عقلها بغازه، ثم أعاد إليها سيمبيوتُ غوين أخرى صفاء ذهنها."
      },
      "titles": [],
      "placement": {
        "below": "phyla-vell"
      },
      "affiliation": [],
      "related": [
        {
          "id": "green-goblin",
          "kind": "enemy"
        },
        {
          "id": "jackal",
          "kind": "enemy"
        }
      ]
    },
    {
      "slug": "captain-america",
      "nameEn": "Captain America Gwen",
      "nameAr": "غوين كابتن أمريكا",
      "image": "/art/gwen-captain-america.jpg",
      "category": "hero",
      "species": "Enhanced human",
      "powers": [
        {
          "en": "Remade the Super-Soldier Serum herself",
          "ar": "أعادت صنع مصل الجندي الخارق بنفسها"
        },
        {
          "en": "Superhuman strength",
          "ar": "قوة خارقة"
        },
        {
          "en": "Fights with the shield",
          "ar": "تقاتل بالدرع"
        },
        {
          "en": "Seven years of work to earn it",
          "ar": "سبع سنوات من العمل لتستحقه"
        }
      ],
      "origin": {
        "en": "Another piece of the broken Gwen: her wish to do good. She grew up in an orphanage reading Captain America comics, and spent seven years recreating the serum so that she could become one. In 1951 the other Gwens found her signing autographs at a fair.",
        "ar": "قطعة أخرى من غوين المشطورة: رغبتها في فعل الخير. نشأت في دار أيتام تقرأ قصص كابتن أمريكا، وأمضت سبع سنوات تعيد صنع المصل حتى تصبح مثله. وفي عام 1951 وجدتها بقية الغوينات توقّع للمعجبين في مهرجان."
      },
      "titles": [],
      "placement": {
        "below": "ezekiel-sims"
      },
      "affiliation": ["Super-soldiers"],
      "related": []
    },
    {
      "slug": "wolverine",
      "nameEn": "Wolverine Gwen",
      "nameAr": "غوين وولفرين",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/e/e3/Spider-Gwen_Gwenverse_Vol_1_1_616_Comics_Comics_Elite_and_Comic_Kingdom_Creative_Exclusive_Virgin_Variant.jpg/revision/latest?cb=20220211202605",
      "category": "antihero",
      "species": "Human mutate",
      "powers": [
        {
          "en": "Heals from her wounds",
          "ar": "تلتئم جراحها"
        },
        {
          "en": "Claws",
          "ar": "مخالب"
        },
        {
          "en": "A temper that starts the fight",
          "ar": "طبع ناري يبدأ الشجار"
        },
        {
          "en": "Took on three other Gwens at once",
          "ar": "واجهت ثلاث غوينات أخريات دفعة واحدة"
        }
      ],
      "origin": {
        "en": "This piece of Gwen is her anger, with nothing holding it back. Fans call her Gwenverine. She posed for a pin-up magazine mostly to annoy Captain America Gwen, picked a fight with all the others, and then stayed to help them save their world.",
        "ar": "هذه القطعة من غوين هي غضبها بلا أي كابح، ويلقّبها المعجبون بـ«غوينفرين». ظهرت على غلاف مجلة لتغيظ غوين كابتن أمريكا قبل أي شيء، وافتعلت شجارًا مع البقية، ثم بقيت لتساعدهن على إنقاذ عالمهن."
      },
      "titles": [],
      "placement": {
        "below": "mayday-parker"
      },
      "affiliation": [],
      "related": []
    },
    {
      "slug": "mysterio",
      "nameEn": "Mysterio (Ultimate Universe)",
      "nameAr": "ميستيريو (عالم ألتيميت)",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/5/58/Ultimate_Spider-Man_Vol_3_16_Ultimate_Special_Variant_Textless.jpg/revision/latest?cb=20250504155743",
      "category": "antihero",
      "species": "Human",
      "powers": [
        {
          "en": "One of several people called Mysterio",
          "ar": "واحدة من عدة أشخاص يحملون اسم ميستيريو"
        },
        {
          "en": "Illusions made with real magic",
          "ar": "أوهام يصنعها سحر حقيقي"
        },
        {
          "en": "Killed Kraven the Hunter",
          "ar": "قتلت كرايفن الصياد"
        },
        {
          "en": "Runs Oscorp in the open",
          "ar": "تدير أوسكورب في العلن"
        },
        {
          "en": "Sat among the Sinister Six as a spy",
          "ar": "جلست بين الستة الأشرار جاسوسة"
        }
      ],
      "origin": {
        "en": "In the newer Ultimate comics she is married to Harry Osborn, that world's Green Goblin, and runs his family's company. In secret she wears the Mysterio suit, like her father before her. The group works to expose the Maker, who stole that world's history.",
        "ar": "في قصص ألتيميت الأحدث هي زوجة هاري أوزبورن، غرين غوبلن ذلك العالم، وتدير شركة عائلته. وفي السر ترتدي بذلة ميستيريو كما فعل أبوها من قبلها. تعمل الجماعة على فضح «الصانع» الذي سرق تاريخ ذلك العالم."
      },
      "titles": [],
      "placement": {
        "above": "mysterio"
      },
      "affiliation": [
        "Oscorp",
        "Sinister Six",
        "Magic"
      ],
      "related": [{"id": "kraven", "kind": "enemy"},{"id": "kingpin", "kind": "enemy"},{"id": "the-maker", "kind": "enemy"},{"id": "harry-osborn", "kind": "love"},{"id": "george-stacy", "kind": "family"}]
    },
  ],
  "hawkeye": [
    {
      "slug": "kate-bishop",
      "existing": "kate-bishop"
    },
    {
      "slug": "ronin",
      "affiliation": [
        "Avengers",
        "New Avengers"
      ],
      "category": "antihero",
      "nameEn": "Ronin",
      "nameAr": "رونين",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/1/1e/Clinton_Barton_%28Ronin%29_%28Earth-78149%29_from_Marvel_Strike_Force_001.jpg/revision/latest?cb=20240228103248",
      "species": "Human",
      "powers": [
        {
          "en": "Master swordsman",
          "ar": "سيّد في القتال بالسيف"
        },
        {
          "en": "Took on whole gangs alone",
          "ar": "واجه عصابات كاملة وحده"
        },
        {
          "en": "Hand-to-hand and stealth expert",
          "ar": "خبير في الاشتباك والتخفّي"
        },
        {
          "en": "An archer who never misses",
          "ar": "رامٍ لا يخطئ هدفه"
        }
      ],
      "origin": {
        "en": "After Thanos's snap took his family, Clint put down the bow, picked up a sword and hunted the criminals who had survived when his children had not. Black Widow found him in Tokyo and brought him back. In the comics he took the same name after returning from the dead.",
        "ar": "بعدما أخذت طرقعة ثانوس عائلته، ترك كلينت القوس وحمل السيف، وراح يطارد المجرمين الذين نجوا بينما لم ينجُ أولاده. وجدته الأرملة السوداء في طوكيو وأعادته. وفي القصص المصورة حمل الاسم نفسه بعد عودته من الموت."
      },
      "related": [{"id": "laura-barton", "kind": "love"},{"id": "black-widow", "kind": "friend"},{"id": "thanos", "kind": "enemy"}],
      "titles": [
        "avengers-endgame",
        "hawkeye-s1"
      ],
      "placement": {
        "above": "longshot"
      }
    },
    {
      "slug": "old-man-hawkeye",
      "category": "antihero",
      "nameEn": "Old Man Hawkeye",
      "nameAr": "العجوز هوك آي",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/d/db/Old_Man_Hawkeye_Vol_1_1_Textless.jpg/revision/latest?cb=20171017215631",
      "species": "Human",
      "powers": [
        {
          "en": "Still deadly with a bow while going blind",
          "ar": "ما زال قاتلًا بالقوس وبصره ينطفئ"
        },
        {
          "en": "A radar-like sense once his sight is gone",
          "ar": "حاسة كالرادار بعد أن فقد بصره"
        },
        {
          "en": "Skilled with a katana",
          "ar": "بارع بسيف الكاتانا"
        },
        {
          "en": "Drives across the Wastelands blind",
          "ar": "يقود عبر الأراضي القاحلة وهو أعمى"
        }
      ],
      "origin": {
        "en": "In the future where the villains won, the Thunderbolts betrayed the Avengers and Zemo left Clint alive to suffer. Decades later, with his sight failing, he hunted the traitors one by one while he could still see them. He got his revenge, and found it was not worth much.",
        "ar": "في المستقبل الذي انتصر فيه الأشرار، خان الثندربولتس المنتقمين، وترك زيمو كلينت حيًّا ليتعذّب. وبعد عقود، وبصره يضعف، طارد الخونة واحدًا واحدًا قبل أن يعجز عن رؤيتهم. نال ثأره، ثم وجد أنه لا يساوي الكثير."
      },
      "titles": [],
      "placement": {
        "below": "black-widow"
      },
      "affiliation": [],
      "related": [
        {
          "id": "zemo",
          "kind": "enemy"
        },
        {
          "id": "bullseye",
          "kind": "enemy"
        },
        {
          "id": "songbird",
          "kind": "enemy"
        }
      ]
    },
    {
      "slug": "ultimate",
      "nameEn": "Ultimate Hawkeye",
      "nameAr": "ألتيميت هوك آي",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/2/28/Ultimate_Hawkeye_Vol_1_1_Textless.jpg/revision/latest?cb=20110615021522",
      "category": "antihero",
      "species": "Enhanced human",
      "powers": [
        {
          "en": "Eyes rebuilt to hit a target a mile away",
          "ar": "عينان عُدّلتا لإصابة هدف على بعد ميل"
        },
        {
          "en": "Fires six arrows faster than six bullets",
          "ar": "يطلق ستة أسهم أسرع من ست رصاصات"
        },
        {
          "en": "Turns anything at hand into a weapon",
          "ar": "يحوّل أي شيء في يده إلى سلاح"
        },
        {
          "en": "S.H.I.E.L.D.'s own assassin",
          "ar": "قاتل شيلد المحترف"
        },
        {
          "en": "Nothing left to lose",
          "ar": "لم يبقَ له ما يخسره"
        }
      ],
      "origin": {
        "en": "In the Ultimate world Clint is one of S.H.I.E.L.D.'s super-soldiers, with engineered sight. He used to phone his family before each mission. The Black Widow sold the team out and his family was murdered, and he put an arrow in her for it.",
        "ar": "في عالم ألتيميت كلينت أحد جنود شيلد الخارقين، وبصره معدّل. كان يتصل بعائلته قبل كل مهمة. ثم خانت الأرملة السوداء الفريق وقُتلت عائلته، فرماها بسهم انتقامًا لها."
      },
      "titles": [],
      "placement": {
        "below": "bullseye"
      },
      "affiliation": [],
      "related": [{"id": "black-widow", "kind": "enemy"},{"id": "captain-america", "kind": "ally"},{"id": "nick-fury", "kind": "ally"},{"id": "laura-barton", "kind": "love"}]
    },
    {
      "slug": "what-if",
      "nameEn": "Hawkeye, Last of the Avengers",
      "nameAr": "هوك آي، آخر المنتقمين",
      "image": "/art/hawkeye-what-if.jpg",
      "category": "hero",
      "species": "Human",
      "powers": [
        {
          "en": "Still never misses",
          "ar": "ما زال لا يخطئ هدفًا"
        },
        {
          "en": "Put Zola's mind into a robot with an arrow",
          "ar": "زرع عقل زولا في روبوت بسهم"
        },
        {
          "en": "Survived the end of the world",
          "ar": "نجا من نهاية العالم"
        },
        {
          "en": "Held off a whole army so Natasha could go",
          "ar": "أوقف جيشًا كاملًا كي تنجو ناتاشا"
        }
      ],
      "origin": {
        "en": "In What If...? Ultron won and burned the Earth. Clint and Natasha were the last two left, searching old files for something that could stop him. With his family gone he had no fight left for himself, and he gave his life so that she could escape.",
        "ar": "في «ماذا لو...؟» انتصر ألترون وأحرق الأرض. كان كلينت وناتاشا آخر من بقي، يبحثان في الملفات القديمة عن شيء يوقفه. ولم يعد لديه بعد رحيل عائلته ما يقاتل من أجله، فضحّى بحياته كي تنجو هي."
      },
      "titles": [
        "what-if-s1"
      ],
      "placement": {
        "below": "hawkeye"
      },
      "affiliation": [
        "Avengers"
      ],
      "related": [{"id": "black-widow", "kind": "friend"},{"id": "ultron", "kind": "enemy"},{"id": "arnim-zola", "kind": "ally"}]
    },
    {
      "slug": "goliath",
      "affiliation": ["Avengers"],
      "nameEn": "Goliath",
      "nameAr": "غولاياث",
      "image": "/art/hawkeye-goliath.jpg",
      "species": "Human",
      "powers": [
        {
          "en": "Grows to giant size with Pym's serum",
          "ar": "يكبر إلى حجم عملاق بمصل بيم"
        },
        {
          "en": "Strength that grows with his height",
          "ar": "قوة تزداد كلما زاد طوله"
        },
        {
          "en": "Shrinks or grows with gas capsules",
          "ar": "يصغر أو يكبر بكبسولات غاز"
        },
        {
          "en": "Keeps his marksman's eye",
          "ar": "يحتفظ بعين الرامي"
        }
      ],
      "origin": {
        "en": "When Black Widow was in danger and his bow was broken, Clint drank Hank Pym's growth serum and walked in as a giant. He put the arrows away and served the Avengers as Goliath, through the start of the Kree-Skrull War, before he went back to the bow.",
        "ar": "حين كانت الأرملة السوداء في خطر وقوسه مكسور، شرب كلينت مصل النمو الذي صنعه هانك بيم ودخل المعركة عملاقًا. ترك السهام وخدم المنتقمين باسم غولاياث حتى بداية حرب الكري والسكرول، ثم عاد إلى القوس."
      },
      "related": [
        {"id": "black-widow", "kind": "love"},
        {"id": "barney-barton", "kind": "family"},
        {"id": "hank-pym", "kind": "ally"},
        {"id": "captain-america", "kind": "ally"},
        {"id": "vision", "kind": "ally"}
      ],
      "titles": [],
      "placement": {
        "below": "maximus"
      }
    },
    {
      "slug": "charli-ramsey",
      "nameEn": "Hawkeye (Charli Ramsey)",
      "nameAr": "هوك آي (تشارلي رامزي)",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/2/26/Ultimates_Vol_3_5_Ultimate_Special_Variant_Textless.jpg/revision/latest?cb=20241106210107",
      "category": "hero",
      "species": "Human",
      "powers": [
        {
          "en": "A quiver that prints its own arrows",
          "ar": "جعبة تطبع أسهمها بنفسها"
        },
        {
          "en": "A bow built for a world with no Hawkeye",
          "ar": "قوس صُنع لعالم بلا هوك آي"
        },
        {
          "en": "Shut down oil sites for five months",
          "ar": "خمسة أشهر من تعطيل مواقع النفط"
        },
        {
          "en": "Held out against Captain America",
          "ar": "صمود في وجه كابتن أمريكا"
        }
      ],
      "origin": {
        "en": "In the new Ultimate Universe Clint Barton was offered the bow and threw it away. Charli Ramsey, an Oglala Lakota activist, found it in a dumpster with Tony Stark's message, and used it against Roxxon. Captain America came to take it back, and asked them to join the Ultimates instead.",
        "ar": "في الكون الألتيميت الجديد عُرض القوس على كلينت بارتون فرماه. وعثر عليه في حاوية قمامة تشارلي رامزي، من شعب أوغلالا لاكوتا، ومعه رسالة توني ستارك، فصار سلاحًا ضد شركة روكسون. وجاء كابتن أمريكا لاستعادة القوس، فانتهى الأمر بدعوة إلى الألتيميتس."
      },
      "titles": [],
      "placement": {
        "below": "yelena-belova"
      },
      "affiliation": [],
      "related": [
        {
          "id": "captain-america",
          "kind": "ally"
        },
        {
          "id": "the-maker",
          "kind": "enemy"
        }
      ]
    },
    {
      "slug": "zombie",
      "nameEn": "Zombie Hawkeye",
      "nameAr": "هوك آي الزومبي",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/b/b5/Clinton_Barton_%28Earth-2149%29_from_Marvel_Zombies_2_Vol_1_2_0001.jpg/revision/latest?cb=20200101225509",
      "category": "antihero",
      "species": "Human mutate",
      "powers": [
        {
          "en": "Still a good shot after death",
          "ar": "ما زال راميًا جيدًا بعد موته"
        },
        {
          "en": "Lived forty years as a head under rubble",
          "ar": "عاش أربعين عامًا رأسًا تحت الركام"
        },
        {
          "en": "The hunger wore off, and so did his mind",
          "ar": "زال عنه الجوع وزال معه عقله"
        },
        {
          "en": "A borrowed robot body",
          "ar": "جسد آلي مستعار"
        }
      ],
      "origin": {
        "en": "He turned with the first Avengers in Marvel Zombies. Magneto took his head off with Captain America's shield, and it lay in the ruins of New York for forty years. T'Challa's grandson dug it up, and he was given a body to help fight the others.",
        "ar": "تحوّل مع أوائل المنتقمين في عالم زومبي مارفل. قطع ماغنيتو رأسه بدرع كابتن أمريكا، فبقي في أنقاض نيويورك أربعين عامًا. ثم أخرجه حفيد تشالا، وأُعطي جسدًا ليساعد في قتال البقية."
      },
      "titles": [],
      "placement": {
        "below": "kate-bishop"
      },
      "affiliation": [
        "Kind: Zombie"
      ],
      "related": [
        {
          "id": "magneto",
          "kind": "enemy"
        },
        {
          "id": "black-panther",
          "kind": "ally"
        },
        {
          "id": "janet-van-dyne",
          "kind": "ally"
        },
        {
          "id": "hulk",
          "kind": "enemy"
        }
      ]
    },
    {
      "slug": "loki-controlled",
      "affiliation": [],
      "category": "villain",
      "nameEn": "Hawkeye (Under Loki's Control)",
      "nameAr": "هوك آي (تحت سيطرة لوكي)",
      "image": "/art/hawkeye-loki.jpg",
      "species": "Human",
      "powers": [
        {
          "en": "Never misses, even with his mind taken",
          "ar": "لا يخطئ هدفه حتى وعقله مسلوب"
        },
        {
          "en": "Knows every weak point S.H.I.E.L.D. has",
          "ar": "يعرف كل نقاط ضعف شيلد"
        },
        {
          "en": "Brought down a flying carrier with an arrow",
          "ar": "عطّل حاملة طائرة في الجو بسهم"
        },
        {
          "en": "Does whatever the scepter asks",
          "ar": "ينفّذ كل ما يأمر به الصولجان"
        }
      ],
      "origin": {
        "en": "Loki's first act on Earth in The Avengers is to touch his scepter to Clint Barton's chest. For half the film the archer works for him: he recruits the crew, finds what the portal needs, and leads the attack on his own friends.",
        "ar": "أول ما يفعله لوكي على الأرض في فيلم المنتقمون أن يلمس بصولجانه صدر كلينت بارتون. ويعمل الرامي لحسابه نصف الفيلم: يجنّد الرجال، ويجد ما تحتاجه البوابة، ويقود الهجوم على أصدقائه."
      },
      "related": [
        {"id": "loki", "kind": "ally"},
        {"id": "erik-selvig", "kind": "ally"},
        {"id": "nick-fury", "kind": "enemy"},
        {"id": "black-widow", "kind": "enemy"}
      ],
      "titles": [
        "the-avengers"
      ],
      "placement": {
        "below": "mockingbird"
      }
    },
  ],
  "green-goblin": [
    {
      "slug": "iron-patriot",
      "nameEn": "Iron Patriot",
      "nameAr": "آيرون باتريوت",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/9/94/Norman_Osborn_%28Iron_Patriot%29_%28Earth-78149%29_from_Marvel_Strike_Force_003.jpg/revision/latest?cb=20260531235256",
      "species": "Human mutate",
      "powers": [
        {
          "en": "Armour built from Iron Man technology",
          "ar": "درع مبني على تقنية الرجل الحديدي"
        },
        {
          "en": "Flight, and repulsor beams",
          "ar": "الطيران وأشعة الدفع"
        },
        {
          "en": "A power blast from the star on his chest",
          "ar": "دفقة طاقة من النجمة على صدره"
        },
        {
          "en": "Goblin-serum strength under the metal",
          "ar": "قوة مصل الغوبلن تحت المعدن"
        },
        {
          "en": "Commanded H.A.M.M.E.R. and the Dark Avengers",
          "ar": "قاد هامر والمنتقمين المظلمين"
        }
      ],
      "origin": {
        "en": "Norman fired the shot that ended the Skrull invasion, on live television, and was handed S.H.I.E.L.D. as a prize. He painted stolen armour in Captain America's colours and led villains dressed as Avengers. Attacking Asgard broke him: under the helmet he had painted a goblin's face.",
        "ar": "أطلق نورمان الرصاصة التي أنهت غزو السكرول أمام الكاميرات، فكوفئ بقيادة شيلد. طلى درعًا مسروقًا بألوان كابتن أمريكا، وقاد أشرارًا في ثياب المنتقمين. ثم انهار حين هاجم أسغارد: تحت الخوذة كان قد رسم وجه الغوبلن على وجهه."
      },
      "titles": [],
      "placement": {
        "below": "war-machine"
      },
      "affiliation": [],
      "related": [
        {
          "id": "iron-man",
          "kind": "enemy"
        },
        {
          "id": "captain-america",
          "kind": "enemy"
        },
        {
          "id": "spider-man",
          "kind": "enemy"
        }
      ]
    },
    {
      "slug": "red-goblin",
      "nameEn": "Red Goblin",
      "nameAr": "الريد غوبلن",
      "image": "/art/red-goblin.jpg",
      "species": "Symbiote host",
      "powers": [
        {
          "en": "Goblin serum joined to the Carnage symbiote",
          "ar": "مصل الغوبلن متّحدًا بسيمبيوت كارنيج"
        },
        {
          "en": "Immune to fire and sound",
          "ar": "لا تؤثر فيه النار ولا الصوت"
        },
        {
          "en": "Beat four heroes in moments",
          "ar": "هزم أربعة أبطال في لحظات"
        },
        {
          "en": "Pumpkin bombs made of living symbiote",
          "ar": "قنابل يقطين من السيمبيوت الحي"
        },
        {
          "en": "Claws, tail and healing",
          "ar": "مخالب وذيل وقدرة على الشفاء"
        }
      ],
      "origin": {
        "en": "Robbed of his goblin powers, Norman stole the Carnage symbiote and took both kinds of madness at once. He beat the Human Torch, Silk, Clash and Spider-Man together, and killed Flash Thompson. Peter won by telling him that Carnage would get all the credit.",
        "ar": "بعدما سُلبت قواه، سرق نورمان سيمبيوت كارنيج وجمع الجنونين في جسد واحد. هزم الشعلة البشرية وسيلك وكلاش وسبايدر مان معًا، وقتل فلاش تومسون. وانتصر عليه بيتر حين أقنعه أن الفضل كله سيُنسب إلى كارنيج."
      },
      "titles": [],
      "placement": {
        "below": "toxin"
      },
      "affiliation": [
        "Symbiotes"
      ],
      "related": [{"id": "spider-man", "kind": "enemy"},{"id": "human-torch", "kind": "enemy"},{"id": "silk", "kind": "enemy"},{"id": "flash-thompson", "kind": "enemy"},{"id": "carnage", "kind": "host"}]
    },
    {
      "slug": "ultimate",
      "nameEn": "Ultimate Green Goblin",
      "nameAr": "ألتيميت الغرين غوبلن",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/1/14/Ultimate_Spider-Man_Vol_1_113_Textless.jpg/revision/latest?cb=20260711154629",
      "category": "villain",
      "species": "Human mutate",
      "powers": [
        {
          "en": "Turns into a horned giant that breathes rage",
          "ar": "يتحول إلى عملاق ذي قرون يغلي غضبًا"
        },
        {
          "en": "Fire he can throw from his hands",
          "ar": "نار يقذفها من يديه"
        },
        {
          "en": "Tears helicopters out of the sky",
          "ar": "يمزّق المروحيات في السماء"
        },
        {
          "en": "Soaked up the Human Torch's flames",
          "ar": "امتص نيران الشعلة البشرية"
        },
        {
          "en": "The fight that killed Peter Parker",
          "ar": "المعركة التي قتلت بيتر باركر"
        }
      ],
      "origin": {
        "en": "In the Ultimate comics there is no mask and no glider. Norman injects himself with Oz, the drug that made Spider-Man, and becomes a monster. He thinks of Peter as the son he deserved. Their last fight, in front of Peter's own house, costs Peter his life.",
        "ar": "في قصص ألتيميت لا قناع ولا زلاجة. يحقن نورمان نفسه بعقار أوز الذي صنع سبايدر مان فيصير وحشًا، ويرى في بيتر الابن الذي يستحقه. ومعركتهما الأخيرة أمام بيت بيتر تكلّف بيتر حياته."
      },
      "titles": [],
      "placement": {
        "below": "rhino"
      },
      "affiliation": [
        "Sinister Six"
      ],
      "related": [{"id": "spider-man", "kind": "enemy"},{"id": "miles-morales", "kind": "enemy"},{"id": "nick-fury", "kind": "enemy"},{"id": "human-torch", "kind": "enemy"},{"id": "harry-osborn", "kind": "family"}]
    },
    {
      "slug": "gold-goblin",
      "category": "hero",
      "nameEn": "Gold Goblin",
      "nameAr": "الغولد غوبلن",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/5/59/Gold_Goblin_Vol_1_4_Textless.jpg/revision/latest?cb=20240731142501",
      "species": "Human mutate",
      "powers": [
        {
          "en": "Goblin-serum strength and healing",
          "ar": "قوة مصل الغوبلن وقدرته على الشفاء"
        },
        {
          "en": "Golden armour and glider of his own design",
          "ar": "درع ومنزلقة ذهبيان من تصميمه"
        },
        {
          "en": "Gadgets built to stop, not to kill",
          "ar": "أدوات صُنعت لتوقف لا لتقتل"
        },
        {
          "en": "Genius inventor",
          "ar": "مخترع عبقري"
        }
      ],
      "origin": {
        "en": "The Sin-Eater shot Norman and took his sins away. What was left was a man who remembered every murder and felt all of it. He built Peter a new suit, then put one on himself and tried to save people, sure that the Goblin would come back one day.",
        "ar": "أطلق آكل الخطايا النار على نورمان وسلبه خطاياه، فبقي رجل يتذكّر كل جريمة ويتألم لها. صنع لبيتر بدلة جديدة، ثم ارتدى واحدة وحاول إنقاذ الناس، وهو واثق أن الغوبلن سيعود يومًا."
      },
      "titles": [],
      "placement": {
        "below": "green-goblin"
      },
      "affiliation": [],
      "related": [
        {
          "id": "spider-man",
          "kind": "ally"
        },
        {
          "id": "jack-o-lantern",
          "kind": "enemy"
        }
      ]
    },
    {
      "slug": "goblin-king",
      "nameEn": "Goblin King",
      "nameAr": "ملك الغوبلن",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/1/10/Superior_Spider-Man_Vol_1_28_Textless.jpg/revision/latest?cb=20131115012847",
      "category": "villain",
      "species": "Human mutate",
      "powers": [
        {
          "en": "An army of goblins under New York",
          "ar": "جيش من الغوبلن تحت نيويورك"
        },
        {
          "en": "Took over half the city's organised crime",
          "ar": "استولى على نصف الجريمة المنظمة في المدينة"
        },
        {
          "en": "The goblin formula, still in his blood",
          "ar": "تركيبة الغوبلن ما زالت في دمه"
        },
        {
          "en": "Worked out that Spider-Man was Octavius",
          "ar": "اكتشف أن سبايدر مان هو أوكتافيوس"
        },
        {
          "en": "An antidote took his powers, and his madness",
          "ar": "ترياق سلبه قدراته وجنونه معًا"
        }
      ],
      "origin": {
        "en": "While Doctor Octopus was living in Spider-Man's body, he ignored a warning about goblins in the sewers. Norman was down there building a kingdom. He struck at everyone Octavius loved, until Octavius gave the body back, because only Peter could win.",
        "ar": "حين كان دكتور أوكتوبوس يعيش في جسد سبايدر مان تجاهل تحذيرًا من غوبلن في المجاري. كان نورمان هناك يبني مملكة. ضرب كل من يحبهم أوكتافيوس، حتى أعاد أوكتافيوس الجسد إلى بيتر، لأن بيتر وحده يقدر على الفوز."
      },
      "titles": [],
      "placement": {
        "below": "karolina-dean"
      },
      "affiliation": [],
      "related": [
        {
          "id": "spider-man",
          "kind": "enemy"
        },
        {
          "id": "doctor-octopus",
          "kind": "enemy"
        },
        {
          "id": "menace",
          "kind": "ally"
        },
        {
          "id": "hobgoblin",
          "kind": "enemy"
        }
      ]
    },
    {
      "slug": "noir",
      "nameEn": "The Goblin (Noir)",
      "nameAr": "الغوبلن (نوار)",
      "image": "/art/norman-noir.jpg",
      "category": "villain",
      "species": "Human",
      "powers": [
        {
          "en": "The crime boss of 1930s New York",
          "ar": "زعيم الجريمة في نيويورك الثلاثينيات"
        },
        {
          "en": "Vulture, Kraven and the Chameleon work for him",
          "ar": "يعمل لديه فَلتشر وكرايفن وكاميليون"
        },
        {
          "en": "Politicians hire him for their dirty work",
          "ar": "يستأجره الساسة لأعمالهم القذرة"
        },
        {
          "en": "Green scales, and no powers with them",
          "ar": "حراشف خضراء بلا أي قدرات"
        }
      ],
      "origin": {
        "en": "In the world of Spider-Man Noir he was born with scaly green skin and shown off in a circus. He hid his face behind a mask, hired the other performers as his gang, and took over the city. His order killed Uncle Ben. Peter unmasked him and let him live.",
        "ar": "في عالم «سبايدر مان نوار» وُلد بجلد أخضر حرشفي وعُرض في سيرك. أخفى وجهه خلف قناع، وجعل من بقية المؤدين عصابته، واستولى على المدينة. بأمره قُتل العم بن. كشف بيتر وجهه وأبقى على حياته."
      },
      "titles": [],
      "placement": {
        "above": "crime-master"
      },
      "affiliation": [],
      "related": [
        {
          "id": "spider-man-noir",
          "kind": "enemy"
        },
        {
          "id": "vulture",
          "kind": "ally"
        },
        {
          "id": "kraven",
          "kind": "ally"
        },
        {
          "id": "black-cat",
          "kind": "enemy"
        }
      ]
    },
    {
      "slug": "spider-man",
      "nameEn": "Spider-Man (Norman Osborn)",
      "nameAr": "سبايدر مان (نورمان أوزبورن)",
      "image": "/art/norman-spider-man.jpg",
      "category": "antihero",
      "species": "Human mutate",
      "powers": [
        {
          "en": "A Spider-Man suit he made for himself",
          "ar": "بذلة سبايدر مان صنعها لنفسه"
        },
        {
          "en": "Hits harder than Peter ever would",
          "ar": "يضرب بعنف لا يعرفه بيتر"
        },
        {
          "en": "Held his own against a group of Spiders",
          "ar": "صمد أمام مجموعة من العناكب"
        },
        {
          "en": "Gave up at the sight of Gwen Stacy's face",
          "ar": "استسلم حين رأى وجه غوين ستايسي"
        }
      ],
      "origin": {
        "en": "Peter had vanished after a terrible defeat, and Norman realised that the man living his life was an impostor. So he put on the mask himself, to keep the name alive. The Spiders came to stop him, and one of them was Gwen. He broke down and surrendered.",
        "ar": "اختفى بيتر بعد هزيمة قاسية، وأدرك نورمان أن من يعيش حياته منتحل. فارتدى القناع بنفسه كي يبقى الاسم حيًّا. جاءت العناكب لتوقفه، وكانت غوين إحداهم، فانهار واستسلم."
      },
      "titles": [],
      "placement": {
        "below": "gamora"
      },
      "affiliation": [],
      "related": [
        {
          "id": "spider-man",
          "kind": "ally"
        },
        {
          "id": "ben-reilly",
          "kind": "enemy"
        },
        {
          "id": "gwen-stacy",
          "kind": "enemy"
        }
      ]
    },
    {
      "slug": "spider-goblin",
      "nameEn": "Spider-Goblin (animated)",
      "nameAr": "سبايدر غوبلن (الرسوم المتحركة)",
      "image": "/art/norman-spider-goblin.jpg",
      "category": "villain",
      "species": "Human mutate",
      "powers": [
        {
          "en": "Blood from six Spider-Men of other worlds",
          "ar": "دماء ستة من سبايدر مان من عوالم أخرى"
        },
        {
          "en": "Four spider limbs growing out of his back",
          "ar": "أربعة أطراف عنكبوتية تنبت من ظهره"
        },
        {
          "en": "Venom blasts and camouflage, as Miles has",
          "ar": "صعقات وتخفٍّ مثل مايلز"
        },
        {
          "en": "Spits acid and spins his own webs",
          "ar": "يبصق الحمض وينسج شباكه بنفسه"
        },
        {
          "en": "Faster than Spider-Man himself",
          "ar": "أسرع من سبايدر مان نفسه"
        }
      ],
      "origin": {
        "en": "In the Ultimate Spider-Man cartoon the Goblin travels from world to world, taking blood from every Spider-Man he meets. With all of it inside him he becomes something closer to a spider than a man. Peter calls the others together to bring him down.",
        "ar": "في مسلسل «ألتيميت سبايدر مان» الكرتوني يتنقل الغوبلن من عالم إلى عالم ويأخذ دمًا من كل سبايدر مان يلقاه. ولمّا يجتمع فيه كله يصير أقرب إلى عنكبوت منه إلى إنسان. فيجمع بيتر الآخرين ليسقطوه."
      },
      "titles": [
        "ultimate-spider-man"
      ],
      "placement": {
        "below": "hybrid"
      },
      "affiliation": [],
      "related": [{"id": "spider-man", "kind": "enemy"},{"id": "miles-morales", "kind": "enemy"},{"id": "spider-man-noir", "kind": "enemy"},{"id": "spider-ham", "kind": "enemy"},{"id": "harry-osborn", "kind": "family"}]
    },
    {
      "slug": "super-adaptoid",
      "nameEn": "Super-Adaptoid Norman",
      "nameAr": "نورمان السوبر أدابتويد",
      "image": "/art/norman-super-adaptoid.jpg",
      "category": "villain",
      "species": "Human mutate",
      "powers": [
        {
          "en": "Copies the powers of anyone he touches",
          "ar": "ينسخ قدرات كل من يلمسه"
        },
        {
          "en": "Fought several Avengers at the same time",
          "ar": "قاتل عددًا من المنتقمين في وقت واحد"
        },
        {
          "en": "Turned their own powers against them",
          "ar": "قلب قدراتهم عليهم"
        },
        {
          "en": "Too many powers at once overload him",
          "ar": "كثرة القدرات دفعة واحدة تُسقطه"
        }
      ],
      "origin": {
        "en": "After his first fall from power, Norman broke out of prison and asked the public to choose him over the Avengers. He seemed to be an ordinary man in a suit. A.I.M. had secretly given him the Super-Adaptoid's gift, and the Avengers only won by letting him take too much.",
        "ar": "بعد سقوطه الأول من السلطة فرّ نورمان من السجن وطلب من الناس أن يختاروه بدلًا من المنتقمين. بدا رجلًا عاديًا ببدلة رسمية. لكن منظمة إيه آي إم منحته سرًّا قدرة السوبر أدابتويد، ولم يفز المنتقمون إلا حين تركوه يأخذ أكثر مما يحتمل."
      },
      "titles": [],
      "placement": {
        "below": "invisible-woman"
      },
      "affiliation": [],
      "related": [
        {
          "id": "captain-america",
          "kind": "enemy"
        },
        {
          "id": "luke-cage",
          "kind": "enemy"
        },
        {
          "id": "gorgon",
          "kind": "ally"
        }
      ]
    },
    {
      "slug": "spider-norman",
      "nameEn": "Spider-Norman",
      "nameAr": "سبايدر نورمان",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/6/6d/Edge_of_Spider-Geddon_Vol_1_4_Hamner_Variant_Textless.jpg/revision/latest?cb=20180922210549",
      "category": "villain",
      "species": "Human mutate",
      "powers": [
        {
          "en": "The spider's powers, in Norman's hands",
          "ar": "قدرات العنكبوت في يد نورمان"
        },
        {
          "en": "More than two arms",
          "ar": "أكثر من ذراعين"
        },
        {
          "en": "Climbs walls and swings on webs",
          "ar": "يتسلق الجدران ويتأرجح بالشباك"
        },
        {
          "en": "Travels between worlds on a stolen web",
          "ar": "يتنقل بين العوالم بخيط مسروق"
        },
        {
          "en": "Blew up his own tower to stop two invaders",
          "ar": "فجّر برجه ليوقف غازيين"
        }
      ],
      "origin": {
        "en": "In his world the spider's powers went to Norman, and Peter only worked for him. He killed Peter to protect a secret, and it was Harry who put on a mask to stop him. The Spiders later recruited him against the Inheritors, and regretted it.",
        "ar": "في عالمه ذهبت قدرات العنكبوت إلى نورمان، ولم يكن بيتر إلا موظفًا لديه. قتل بيتر ليحمي سرًّا، وكان هاري من ارتدى القناع ليوقفه. جنّدته العناكب لاحقًا ضد الورثة، ثم ندمت على ذلك."
      },
      "titles": [],
      "placement": {
        "below": "kaine"
      },
      "affiliation": [],
      "related": [{"id": "harry-osborn", "kind": "enemy"},{"id": "harry-osborn", "kind": "family"},{"id": "spider-punk", "kind": "ally"},{"id": "doctor-octopus", "kind": "enemy"}]
    },
  ],
  "doctor-octopus": [
    {
      "slug": "superior-spider-man",
      "category": "antihero",
      "nameEn": "The Superior Spider-Man",
      "nameAr": "سبايدر مان المتفوّق",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/9/92/Superior_Spider-Man_Vol_1_1_Textless.png/revision/latest?cb=20130115105740",
      "species": "Human mutate",
      "powers": [
        {
          "en": "Otto's mind in Peter Parker's body",
          "ar": "عقل أوتو في جسد بيتر باركر"
        },
        {
          "en": "Every spider power, and the spider-sense",
          "ar": "كل قدرات العنكبوت وحاسّته"
        },
        {
          "en": "Thousands of Spider-Bots watch the city",
          "ar": "آلاف الروبوتات العنكبوتية تراقب المدينة"
        },
        {
          "en": "Talons, tracers and mechanical arms",
          "ar": "مخالب وأجهزة تعقّب وأذرع آلية"
        },
        {
          "en": "Willing to kill",
          "ar": "لا يتردد في القتل"
        }
      ],
      "origin": {
        "en": "Dying, Otto switched minds with Peter and left him to die in the old body. Peter's memories taught him about responsibility, so he swore to be a better Spider-Man. He was faster and harsher, and he killed. When the Goblin outplayed him, he gave the body back to save the woman he loved.",
        "ar": "وهو يحتضر بدّل أوتو عقله بعقل بيتر، وتركه يموت في الجسد القديم. علّمته ذكريات بيتر معنى المسؤولية، فأقسم أن يكون سبايدر مان أفضل. كان أسرع وأقسى، وقتل. وحين غلبه الغوبلن أعاد الجسد لينقذ المرأة التي أحبها."
      },
      "titles": [],
      "placement": {
        "above": "spider-man"
      },
      "affiliation": [
        "Avengers"
      ],
      "related": [
        {
          "id": "green-goblin",
          "kind": "enemy"
        },
        {
          "id": "massacre",
          "kind": "enemy"
        },
        {
          "id": "vulture",
          "kind": "enemy"
        },
        {
          "id": "scorpion",
          "kind": "enemy"
        }
      ]
    },
    {
      "slug": "spider-man-2",
      "affiliation": [],
      "nameEn": "Doctor Octopus (Spider-Man 2)",
      "nameAr": "دكتور أوكتوبوس (سبايدر مان 2)",
      "image": "/art/doctor-octopus-molina.jpg",
      "species": "Human",
      "powers": [
        {
          "en": "Four arms fused to his spine, each with a mind",
          "ar": "أربع أذرع ملتحمة بعموده الفقري، تفكّر بنفسها"
        },
        {
          "en": "Climbs buildings and tears open vaults",
          "ar": "يتسلق المباني ويمزّق أبواب الخزائن"
        },
        {
          "en": "Fights Spider-Man evenly on a moving train",
          "ar": "يقاتل سبايدر مان ندًّا لند على قطار مسرع"
        },
        {
          "en": "A genius of nuclear fusion",
          "ar": "عبقري في الاندماج النووي"
        },
        {
          "en": "Still a good man once the arms are quiet",
          "ar": "يبقى رجلًا طيبًا حين تصمت الأذرع"
        }
      ],
      "origin": {
        "en": "Peter's hero, a warm and funny scientist until his fusion demonstration killed his wife and welded the arms to his back. With the chip that kept them in check burned out, they began to talk him into finishing the machine.",
        "ar": "قدوة بيتر، عالم ودود ومرح إلى أن قتلت تجربة الاندماج زوجته ولحمت الأذرع بظهره. احترقت الشريحة التي كانت تكبحها، فأخذت الأذرع تقنعه بأن يكمل الآلة."
      },
      "titles": [
        "spider-man-2",
        "spider-man-no-way-home"
      ],
      "placement": {
        "below": "doctor-octopus"
      },
      "related": [
        {
          "id": "spider-man-tobey",
          "kind": "enemy"
        }
      ]
    },
    {
      "slug": "olivia-octavius",
      "affiliation": [],
      "nameEn": "Olivia Octavius",
      "nameAr": "أوليفيا أوكتافيوس",
      "image": "/art/doctor-octopus-olivia.jpg",
      "species": "Human",
      "powers": [
        {
          "en": "Four soft, inflatable arms",
          "ar": "أربع أذرع لينة قابلة للنفخ"
        },
        {
          "en": "Hides the whole rig under a lab coat",
          "ar": "تخفي العتاد كله تحت معطف المختبر"
        },
        {
          "en": "Runs Alchemax and its science",
          "ar": "تدير ألكيماكس وعلومها"
        },
        {
          "en": "Built a collider that opens other universes",
          "ar": "بنت مصادمًا يفتح أكوانًا أخرى"
        }
      ],
      "origin": {
        "en": "Miles takes her for a cheerful scientist until the glasses go down and the arms come out. She runs the Kingpin's collider and has fought her world's Spider-Man for years. Her friends call her Liv; her enemies call her Doc Ock.",
        "ar": "يظنها مايلز عالِمة مرحة إلى أن تُنزل نظارتها وتخرج الأذرع. تدير مصادم كينغ بن وقاتلت سبايدر مان عالمها سنوات. أصدقاؤها ينادونها ليف، وأعداؤها دوك أوك."
      },
      "titles": [
        "spider-man-into-the-spider-verse"
      ],
      "placement": {
        "below": "hobgoblin"
      },
      "related": [
        {
          "id": "miles-morales",
          "kind": "enemy"
        }
      ]
    },
    {
      "slug": "marvels-spider-man",
      "affiliation": [
        "Sinister Six"
      ],
      "nameEn": "Doctor Octopus (Marvel's Spider-Man game)",
      "nameAr": "دكتور أوكتوبوس (لعبة سبايدر مان)",
      "image": "/art/doctor-octopus-game.jpg",
      "species": "Human",
      "powers": [
        {
          "en": "Four arms steered straight from his mind",
          "ar": "أربع أذرع يحرّكها عقله مباشرة"
        },
        {
          "en": "Beat Spider-Man with the Sinister Six",
          "ar": "هزم سبايدر مان مع الستة الأشرار"
        },
        {
          "en": "Knows that Peter is Spider-Man",
          "ar": "يعرف أن بيتر هو سبايدر مان"
        },
        {
          "en": "A genius of neural prosthetics",
          "ar": "عبقري في الأطراف الصناعية العصبية"
        }
      ],
      "origin": {
        "en": "Peter's boss and closest thing to a father in the game. A disease is taking his hands, so he builds arms wired to his brain, skips the safety work, and turns on the city to ruin Norman Osborn.",
        "ar": "رئيس بيتر في العمل وأقرب الناس إلى أبٍ له في اللعبة. يسلبه المرض يديه، فيبني أذرعًا موصولة بدماغه ويتجاهل إجراءات السلامة، ثم ينقلب على المدينة ليدمّر نورمان أوزبورن."
      },
      "titles": [],
      "placement": {
        "below": "gamora"
      },
      "related": [
        {
          "id": "spider-man",
          "kind": "enemy"
        },
        {
          "id": "green-goblin",
          "kind": "enemy"
        }
      ]
    },
    {
      "slug": "superior-octopus",
      "affiliation": [
        "HYDRA"
      ],
      "category": "antihero",
      "nameEn": "The Superior Octopus",
      "nameAr": "الأخطبوط المتفوّق",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/5/50/Superior_Octopus_Vol_1_1_Textless.jpg/revision/latest?cb=20181003050953",
      "species": "Human mutate",
      "powers": [
        {
          "en": "A young body cloned from Otto and Peter",
          "ar": "جسد شاب مستنسخ من أوتو وبيتر"
        },
        {
          "en": "New arms that emit sonic blasts",
          "ar": "أذرع جديدة تطلق موجات صوتية"
        },
        {
          "en": "Ink shooters that blind his enemies",
          "ar": "قاذفات حبر تعمي خصومه"
        },
        {
          "en": "Hydra's soldiers and money behind him",
          "ar": "جنود هايدرا وأموالها من ورائه"
        },
        {
          "en": "All of Otto's genius",
          "ar": "عبقرية أوتو كاملة"
        }
      ],
      "origin": {
        "en": "Otto moves his mind into a clone made from his genes and Spider-Man's, then joins Hydra to bring down Parker Industries. After Hydra falls he takes his new body to San Francisco and tries being a hero again.",
        "ar": "ينقل أوتو عقله إلى نسخة صُنعت من جيناته وجينات سبايدر مان، ثم ينضم إلى هايدرا ليسقط شركة باركر. وبعد سقوط هايدرا يمضي بجسده الجديد إلى سان فرانسيسكو ويجرّب البطولة ثانيةً."
      },
      "titles": [],
      "placement": {
        "below": "spider-man"
      },
      "related": [
        {
          "id": "spider-man",
          "kind": "enemy"
        }
      ]
    },
    {
      "slug": "ultimate",
      "affiliation": [
        "Sinister Six"
      ],
      "nameEn": "Ultimate Doctor Octopus",
      "nameAr": "دكتور أوكتوبوس ألتيميت",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/8/80/Ultimate_Spider-Man_Vol_1_55_Textless.jpg/revision/latest?cb=20160516133520",
      "species": "Human mutate",
      "powers": [
        {
          "en": "Controls metal with his mind",
          "ar": "يتحكم في المعدن بعقله"
        },
        {
          "en": "Moves his arms from miles away",
          "ar": "يحرّك أذرعه من على بعد أميال"
        },
        {
          "en": "The arms change shape on command",
          "ar": "تغيّر الأذرع شكلها بأمره"
        },
        {
          "en": "Cloned Spider-Man several times over",
          "ar": "استنسخ سبايدر مان مرات عدة"
        }
      ],
      "origin": {
        "en": "Norman Osborn's lab assistant and a spy for his rival, caught in the explosion that made the Green Goblin. The arms were grafted onto his body, and in time it turned out that the metal itself was obeying him.",
        "ar": "مساعد نورمان أوزبورن في المختبر وجاسوس لمنافسه، أصابه الانفجار نفسه الذي صنع الغوبلن الأخضر. التحمت الأذرع بجسده، ثم تبيّن مع الوقت أن المعدن نفسه يطيعه."
      },
      "titles": [],
      "placement": {
        "below": "beast"
      },
      "related": [
        {
          "id": "spider-man",
          "kind": "enemy"
        },
        {
          "id": "green-goblin",
          "kind": "enemy"
        }
      ]
    },
    {
      "slug": "lady-octopus",
      "affiliation": [
        "Sinister Syndicate"
      ],
      "nameEn": "Lady Octopus (Carolyn Trainer)",
      "nameAr": "ليدي أوكتوبوس (كارولين ترينر)",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/3/36/Carolyn_Trainer_%28Earth-616%29_from_Sinister_War_Vol_1_4_Handbook_Variant_cover_001.jpg/revision/latest?cb=20210903213419",
      "species": "Human",
      "powers": [
        {
          "en": "Four arms identical to Otto's",
          "ar": "أربع أذرع مطابقة لأذرع أوتو"
        },
        {
          "en": "A personal force field",
          "ar": "حقل قوة شخصي"
        },
        {
          "en": "Strikes out from inside the shield",
          "ar": "تضرب من داخل الدرع"
        },
        {
          "en": "Helped bring Otto back from the dead",
          "ar": "ساعدت في إعادة أوتو من الموت"
        }
      ],
      "origin": {
        "en": "Otto's adoring student, who took the arms and the name Doctor Octopus when Kaine killed him. She helped to raise him from the dead, gave everything back, and later went into business with the all-female Syndicate.",
        "ar": "تلميذة أوتو المعجبة به، أخذت الأذرع ولقب دكتور أوكتوبوس حين قتله كين. ساعدت في إحيائه وأعادت إليه كل شيء، ثم انضمت لاحقًا إلى «السنديكيت»، وهي عصابة كل أعضائها نساء."
      },
      "titles": [],
      "placement": {
        "below": "green-goblin"
      },
      "related": [
        {
          "id": "kaine",
          "kind": "enemy"
        },
        {
          "id": "spider-man",
          "kind": "enemy"
        }
      ]
    },
    {
      "slug": "ultimate-universe",
      "affiliation": [],
      "category": "hero",
      "nameEn": "Otto Octavius (new Ultimate Universe)",
      "nameAr": "أوتو أوكتافيوس (كون ألتيميت الجديد)",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/b/b3/Otto_Octavius_%28Earth-6160%29_from_Ultimate_Spider-Man_Vol_3_9_001.jpg/revision/latest?cb=20240925031017",
      "species": "Human mutate",
      "powers": [
        {
          "en": "Gave himself spider powers in the lab",
          "ar": "منح نفسه قدرات العنكبوت في المختبر"
        },
        {
          "en": "Mechanical arms and web-shooters together",
          "ar": "أذرع آلية وقاذفات شباك معًا"
        },
        {
          "en": "Drops off buildings and lands unhurt",
          "ar": "يقفز من المباني ويهبط سالمًا"
        },
        {
          "en": "Turns Stark technology into armour",
          "ar": "يحوّل تقنية ستارك إلى دروع"
        }
      ],
      "origin": {
        "en": "An Oscorp scientist who is on the right side for once. He opens Howard Stark's hidden files, builds Harry Osborn's armour from what he finds, and ends up swinging through New York as a second Spider-Man.",
        "ar": "عالم في أوسكورب يقف هذه المرة في الصف الصحيح. يفتح ملفات هوارد ستارك المخفية ويبني منها درع هاري أوزبورن، ثم ينتهي به الأمر متأرجحًا في نيويورك سبايدر مان ثانيًا."
      },
      "titles": [],
      "placement": {
        "below": "spider-man-andrew"
      },
      "related": [
        {
          "id": "harry-osborn",
          "kind": "ally"
        },
        {
          "id": "spider-man",
          "kind": "ally"
        }
      ]
    },
  ],
  "invisible-woman": [
    {
      "slug": "malice",
      "category": "villain",
      "nameEn": "Malice",
      "nameAr": "ماليس",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/d/d3/Susan_Storm_%28Malice%29_%28Earth-616%29_from_Fantastic_Four_Vol_1_280_001.jpg/revision/latest?cb=20250112132907",
      "species": "Human mutate",
      "powers": [
        {
          "en": "All of Sue's power, and no restraint",
          "ar": "كل قوة سو بلا أي رادع"
        },
        {
          "en": "Force fields shaped into blades and spikes",
          "ar": "حقول قوة على هيئة شفرات وأشواك"
        },
        {
          "en": "Makes herself or anything else invisible",
          "ar": "تُخفي نفسها وأي شيء آخر"
        },
        {
          "en": "Fought the whole Fantastic Four alone",
          "ar": "قاتلت الأربعة الرائعين كلهم وحدها"
        }
      ],
      "origin": {
        "en": "The Hate-Monger and Psycho-Man took Sue's grief over the baby she had lost and turned it into rage. As Malice she attacked her own family and nearly won. Reed broke the spell, and Sue stopped calling herself the Invisible Girl: she was the Invisible Woman now.",
        "ar": "أخذ زارع الكراهية والرجل النفسي حزن سو على جنينها الذي فقدته وحوّلاه إلى غضب. وباسم ماليس هاجمت عائلتها وكادت تنتصر. كسر ريد السحر، فتركت سو اسم الفتاة الخفية: لقد صارت المرأة الخفية."
      },
      "titles": [
        "fantastic-four-1994"
      ],
      "placement": {
        "above": "living-monolith"
      },
      "affiliation": [],
      "related": [
        {
          "id": "mister-fantastic",
          "kind": "enemy"
        },
        {
          "id": "human-torch",
          "kind": "enemy"
        },
        {
          "id": "the-thing",
          "kind": "enemy"
        }
      ]
    },
    {
      "slug": "ultimate",
      "affiliation": [],
      "category": "hero",
      "nameEn": "Ultimate Invisible Woman",
      "nameAr": "ألتيميت المرأة الخفية",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/1/1d/Ultimate_Fantastic_Four_Vol_1_9_Textless.jpg/revision/latest?cb=20070407174743",
      "species": "Human mutate",
      "powers": [
        {
          "en": "A field that held at ground zero",
          "ar": "حقل صمد في مركز انفجار نووي"
        },
        {
          "en": "Bends every kind of light around her",
          "ar": "تثني كل أنواع الضوء من حولها"
        },
        {
          "en": "Flies on platforms nobody can see",
          "ar": "تطير على منصات لا يراها أحد"
        },
        {
          "en": "Crushes things inside a closing sphere",
          "ar": "تسحق الأشياء داخل كرة تنغلق"
        },
        {
          "en": "Four doctorates before she was twenty",
          "ar": "أربع شهادات دكتوراه قبل العشرين"
        }
      ],
      "origin": {
        "en": "The scientist of the family. While Reed worked on the machine she was working out what it had done to them, and she is the one who had to end it with him.",
        "ar": "عالمة العائلة. بينما انشغل ريد بالآلة كانت هي تكتشف ما فعلته بهم، وهي من اضطرت إلى إنهاء ما بينهما."
      },
      "titles": [],
      "placement": {
        "below": "selene"
      },
      "related": [{"id": "mister-fantastic", "kind": "love"},{"id": "the-maker", "kind": "enemy"},{"id": "franklin-storm", "kind": "family"},{"id": "human-torch", "kind": "family"},{"id": "the-thing", "kind": "love"}]
    }
  ],
  "human-torch": [
    {
      "slug": "light-brigade",
      "affiliation": [
        "Fantastic Four",
        "Fantastic Four: Family",
        "Fantastic Four: Founders"
      ],
      "nameEn": "Human Torch, Lord of the Annihilation Wave",
      "nameAr": "الشعلة البشرية، سيّد موجة الإبادة",
      "image": "/art/human-torch-light-brigade.jpg",
      "species": "Human mutate",
      "powers": [
        {
          "en": "Holds Annihilus's Cosmic Control Rod",
          "ar": "يحمل صولجان التحكم الكوني من أنيهيلَس"
        },
        {
          "en": "Commands the Annihilation Wave",
          "ar": "يقود موجة الإبادة"
        },
        {
          "en": "Led its ships against a Kree fleet",
          "ar": "قاد سفنها ضد أسطول للكري"
        },
        {
          "en": "Nova flame as hot as a star",
          "ar": "لهب بحرارة نجم"
        },
        {
          "en": "Flight",
          "ar": "الطيران"
        }
      ],
      "origin": {
        "en": "Johnny held a door in the Negative Zone alone so that the children could escape, and everyone thought he was dead. Annihilus kept killing him and bringing him back. He broke out with the Light Brigade, took the Control Rod, and came home at the head of the army that had killed him.",
        "ar": "صمد جوني وحده عند بوابة المنطقة السالبة كي ينجو الأطفال، وظنّه الجميع ميتًا. ظل أنيهيلَس يقتله ثم يعيده إلى الحياة. هرب مع لواء الضوء، وانتزع صولجان التحكم، وعاد إلى بيته على رأس الجيش الذي قتله."
      },
      "titles": [],
      "placement": {
        "below": "morg"
      },
      "related": [
        {
          "id": "annihilus",
          "kind": "enemy"
        },
        {
          "id": "spider-man",
          "kind": "ally"
        },
        {
          "id": "mister-fantastic",
          "kind": "ally"
        },
        {
          "id": "invisible-woman",
          "kind": "family"
        },
        {
          "id": "the-thing",
          "kind": "ally"
        }
      ]
    },
    {
      "slug": "ultimate",
      "affiliation": [],
      "category": "hero",
      "nameEn": "Ultimate Human Torch",
      "nameAr": "ألتيميت الشعلة البشرية",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/8/87/Ultimate_Comics_X-Men_Vol_1_2_Textless.jpg/revision/latest?cb=20110725231241",
      "species": "Human mutate",
      "powers": [
        {
          "en": "Runs on nuclear fusion inside his cells",
          "ar": "يعمل باندماج نووي داخل خلاياه"
        },
        {
          "en": "Flies, burns and throws fire",
          "ar": "يطير ويشتعل ويقذف النار"
        },
        {
          "en": "Clear plates on his skin stop him burning",
          "ar": "صفائح شفافة على جلده تمنع احتراقه"
        },
        {
          "en": "Sleeps for days to grow new ones",
          "ar": "ينام أيامًا لينمو غيرها"
        },
        {
          "en": "Burns himself up if he does not eat",
          "ar": "يحرق نفسه إن لم يأكل"
        }
      ],
      "origin": {
        "en": "The version with a biology lesson attached. He wakes up on fire in a Paris hotel, a teenager, and works out what he can do before anyone can explain it.",
        "ar": "النسخة التي تأتي معها حصة أحياء. مراهق يستيقظ مشتعلًا في فندق بباريس، ويكتشف ما يستطيعه قبل أن يشرحه له أحد."
      },
      "titles": [],
      "placement": {
        "below": "amadeus-cho"
      },
      "related": [{"id": "spider-man", "kind": "ally"},{"id": "iceman", "kind": "ally"},{"id": "franklin-storm", "kind": "family"},{"id": "invisible-woman", "kind": "family"}]
    }
  ],
  "the-thing": [
    {
      "slug": "angrir",
      "category": "villain",
      "nameEn": "Angrir, Breaker of Souls",
      "nameAr": "أنغرير، محطّم الأرواح",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/9/9b/Fear_Itself_FF_Vol_1_1_Solicit.jpg/revision/latest?cb=20110629024516",
      "species": "Human mutate",
      "powers": [
        {
          "en": "Wields a hammer of the Worthy",
          "ar": "يحمل مطرقة من مطارق المختارين"
        },
        {
          "en": "Asgardian strength on top of his own",
          "ar": "قوة أسغاردية فوق قوته"
        },
        {
          "en": "Beat Red Hulk",
          "ar": "هزم هالك الأحمر"
        },
        {
          "en": "Brought down Avengers Tower",
          "ar": "أسقط برج المنتقمين"
        },
        {
          "en": "Rock hide that shrugs off weapons",
          "ar": "جلد صخري لا تؤثر فيه الأسلحة"
        }
      ],
      "origin": {
        "en": "In Fear Itself a hammer fell on Yancy Street and Ben picked it up. The Serpent's magic drowned the man and left the monster he had always feared he was. He beat Red Hulk through Avengers Tower, until Thor struck him down and Franklin Richards made him Ben again.",
        "ar": "في قصة Fear Itself سقطت مطرقة في شارع يانسي فرفعها بن. أغرق سحر الأفعى الرجلَ، وأبقى الوحش الذي طالما خاف أن يكونه. حطّم هالك الأحمر وبرج المنتقمين، حتى أسقطه ثور وأعاده فرانكلين ريتشاردز إلى بن."
      },
      "titles": [],
      "placement": {
        "above": "thaddeus-ross"
      },
      "affiliation": [],
      "related": [
        {
          "id": "thaddeus-ross",
          "kind": "enemy"
        },
        {
          "id": "thor",
          "kind": "enemy"
        },
        {
          "id": "spider-man",
          "kind": "enemy"
        }
      ]
    },
    {
      "slug": "ultimate",
      "affiliation": [],
      "category": "hero",
      "nameEn": "Ultimate Thing",
      "nameAr": "ألتيميت ثينغ",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/f/f8/Benjamin_Grimm_%28Earth-1610%29_from_Ultimate_Doom_Vol_1_4_001.jpg/revision/latest?cb=20110325025340",
      "species": "Human mutate",
      "powers": [
        {
          "en": "Lifts most of a hundred tons",
          "ar": "يرفع ما يقارب مئة طن"
        },
        {
          "en": "Rock that shells do not chip",
          "ar": "صخر لا تخدشه القذائف"
        },
        {
          "en": "Later sheds it for a body of violet light",
          "ar": "ثم يتخلى عنه لجسد من ضوء بنفسجي"
        },
        {
          "en": "Walks through force fields in that form",
          "ar": "يعبر حقول القوة بتلك الهيئة"
        },
        {
          "en": "Changes between the two at will",
          "ar": "يتنقل بين الهيئتين كما يشاء"
        }
      ],
      "origin": {
        "en": "Reed's friend from school, who used to keep the bullies away. He came to watch the experiment and stood in the wrong place. Years later the rock cracked, and something else was under it.",
        "ar": "صديق ريد من أيام المدرسة، وكان يبعد عنه المتنمرين. جاء ليشاهد التجربة ووقف في المكان الخطأ. وبعد سنوات تشقق الصخر وظهر تحته شيء آخر."
      },
      "titles": [],
      "placement": {
        "below": "bi-beast"
      },
      "related": [{"id": "mister-fantastic", "kind": "friend"},{"id": "hulk", "kind": "enemy"},{"id": "invisible-woman", "kind": "love"}]
    }
  ],
  "hank-pym": [
    {
      "slug": "ant-man",
      "existing": "ant-man"
    },
    {
      "slug": "giant-man",
      "nameEn": "Giant-Man",
      "nameAr": "جاينت مان",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/2/25/Avengers_Academy_Vol_1_7_Textless.jpg/revision/latest?cb=20191109193842",
      "category": "hero",
      "species": "Human",
      "powers": [
        {
          "en": "Grows as tall as a building",
          "ar": "يكبر حتى يبلغ ارتفاع مبنى"
        },
        {
          "en": "Strength that grows with his size",
          "ar": "قوة تزداد مع حجمه"
        },
        {
          "en": "Discovered the Pym particles himself",
          "ar": "هو من اكتشف جسيمات بيم"
        },
        {
          "en": "Built Ultron, and regrets it",
          "ar": "صنع ألترون وندم على ذلك"
        },
        {
          "en": "Trained the students of Avengers Academy",
          "ar": "درّب طلاب أكاديمية المنتقمين"
        }
      ],
      "origin": {
        "en": "The Hank Pym of the comics helped found the Avengers in 1963, first as Ant-Man. Beside Thor and Iron Man he felt too small, so within months he was growing instead of shrinking. He went back to the name later, after a fight with the Absorbing Man.",
        "ar": "شارك هانك بيم في القصص المصوّرة في تأسيس المنتقمين عام 1963 باسم أنت مان أولًا. شعر بأنه أصغر مما ينبغي إلى جانب ثور والرجل الحديدي، فصار بعد أشهر يكبر بدل أن يتقلص. وعاد إلى الاسم لاحقًا بعد قتاله أبزوربنغ مان."
      },
      "titles": [],
      "placement": {
        "below": "medusa"
      },
      "affiliation": [
        "Avengers"
      ],
      "related": [
        {
          "id": "janet-van-dyne",
          "kind": "love"
        },
        {
          "id": "ultron",
          "kind": "enemy"
        },
        {
          "id": "absorbing-man",
          "kind": "enemy"
        }
      ]
    },
    {
      "slug": "yellowjacket",
      "nameEn": "Yellowjacket (Hank Pym)",
      "nameAr": "يلوجاكيت (هانك بيم)",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/a/ac/Superior_Avengers_Vol_1_2_Timeless_Variant.jpg/revision/latest?cb=20250521154518",
      "category": "antihero",
      "species": "Human",
      "powers": [
        {
          "en": "Shrinks, and flies on built-in wings",
          "ar": "يتقلص ويطير بأجنحة في بذلته"
        },
        {
          "en": "Disruptor stings that knock a man down",
          "ar": "لسعات كهربائية تطرح الرجل أرضًا"
        },
        {
          "en": "Commands insects",
          "ar": "يأمر الحشرات"
        },
        {
          "en": "A genius in several sciences",
          "ar": "عبقري في أكثر من علم"
        },
        {
          "en": "Bold, and not quite himself",
          "ar": "جريء، وليس على طبيعته تمامًا"
        }
      ],
      "origin": {
        "en": "Fumes in his lab split Hank's mind. A brash stranger called Yellowjacket walked into Avengers Mansion, said he had killed Hank Pym, and married the Wasp. She knew all along who he was. He kept the costume once he was well again.",
        "ar": "تسببت أبخرة في مختبره في انقسام عقل هانك. فدخل غريب متبجّح يُدعى يلوجاكيت قصر المنتقمين، وقال إنه قتل هانك بيم، ثم تزوّج واسب. وكانت تعرف حقيقته طوال الوقت. واحتفظ بالزيّ بعد أن تعافى."
      },
      "titles": [],
      "placement": {
        "below": "janet-van-dyne"
      },
      "affiliation": [
        "Avengers",
        "Defenders",
        "Illuminati"
      ],
      "related": [
        {
          "id": "janet-van-dyne",
          "kind": "love"
        },
        {
          "id": "ultron",
          "kind": "enemy"
        }
      ]
    },
    {
      "slug": "what-if-yellowjacket",
      "category": "villain",
      "nameEn": "Yellowjacket (What If...?)",
      "nameAr": "يلوجاكيت (ماذا لو...؟)",
      "image": "https://static.wikia.nocookie.net/marvelcinematicuniverse/images/e/e6/Yellowjacket_-_Avengers_Assassinated_Infobox.png/revision/latest?cb=20251216225607",
      "species": "Human",
      "powers": [
        {
          "en": "Shrinks to the size of an ant",
          "ar": "يصغر إلى حجم النملة"
        },
        {
          "en": "Full human force in an ant-sized blow",
          "ar": "قوة إنسان كاملة في ضربة بحجم نملة"
        },
        {
          "en": "Flying suit with stinger blasters",
          "ar": "بدلة طائرة بأذرع تطلق الطاقة"
        },
        {
          "en": "Killed five would-be Avengers in a week",
          "ar": "قتل خمسة مرشحين للمنتقمين في أسبوع"
        },
        {
          "en": "Genius inventor",
          "ar": "مخترع عبقري"
        }
      ],
      "origin": {
        "en": "In this world Hope joined S.H.I.E.L.D. and died on a mission. Hank blamed Fury. Too small to be seen, he killed Iron Man, Thor, Hawkeye, Hulk and Black Widow before the Avengers could form. Fury and Loki caught him at his daughter's grave.",
        "ar": "في هذا العالم انضمّت هوب إلى شيلد وماتت في مهمة، فحمّل هانك فيوري الذنب. قتل الرجل الحديدي وثور وهوك آي وهالك والأرملة السوداء قبل أن يجتمع المنتقمون، وهو أصغر من أن يُرى. وأمسك به فيوري ولوكي عند قبر ابنته."
      },
      "titles": [
        "what-if-s1"
      ],
      "placement": {
        "below": "karnak"
      },
      "affiliation": [],
      "related": [{"id": "nick-fury", "kind": "enemy"},{"id": "loki", "kind": "enemy"},{"id": "iron-man", "kind": "enemy"},{"id": "thor", "kind": "enemy"},{"id": "hulk", "kind": "enemy"},{"id": "janet-van-dyne", "kind": "love"},{"id": "wasp", "kind": "family"}]
    },
    {
      "slug": "zombie",
      "nameEn": "Zombie Giant-Man",
      "nameAr": "جاينت مان الزومبي",
      "image": "/art/hank-zombie.jpg",
      "category": "villain",
      "species": "Human",
      "powers": [
        {
          "en": "The Power Cosmic, from eating Galactus",
          "ar": "القوة الكونية بعد التهام جالاكتوس"
        },
        {
          "en": "Grows to a giant, and still hungry",
          "ar": "يكبر حتى يصير عملاقًا وما زال جائعًا"
        },
        {
          "en": "A genius that the plague did not touch",
          "ar": "عبقرية لم يمسّها الوباء"
        },
        {
          "en": "Ate his way across whole planets",
          "ar": "التهم كواكب بأكملها"
        },
        {
          "en": "One bite spreads the plague",
          "ar": "عضّة واحدة تنقل الوباء"
        }
      ],
      "origin": {
        "en": "In Marvel Zombies he hid the Black Panther in his lab and ate him a piece at a time, so that he could think clearly. When Janet found out, he bit her head off. He was one of the six who ate Galactus and took his power out into space.",
        "ar": "في عالم زومبي مارفل أخفى بلاك بانثر في مختبره وأكله قطعة بعد قطعة كي يبقى ذهنه صافيًا. ولما اكتشفت جانيت الأمر قضم رأسها. وكان أحد الستة الذين التهموا جالاكتوس وخرجوا بقوته إلى الفضاء."
      },
      "titles": [],
      "placement": {
        "below": "firelord"
      },
      "affiliation": [
        "Kind: Zombie"
      ],
      "related": [{"id": "black-panther", "kind": "enemy"},{"id": "janet-van-dyne", "kind": "enemy"},{"id": "janet-van-dyne", "kind": "love"},{"id": "galactus", "kind": "enemy"},{"id": "iron-man", "kind": "ally"}]
    },
    {
      "slug": "ultimate",
      "nameEn": "Ultimate Hank Pym",
      "nameAr": "ألتيميت هانك بيم",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/c/c6/Henry_Pym_%28Earth-1610%29_from_Ultimates_Vol_1_3_001.jpg/revision/latest?cb=20260102230635",
      "category": "antivillain",
      "species": "Human",
      "powers": [
        {
          "en": "Grows to about sixty feet",
          "ar": "يكبر حتى نحو ثمانية عشر مترًا"
        },
        {
          "en": "Commands ants in their thousands",
          "ar": "يأمر آلاف النمل"
        },
        {
          "en": "Built Ultron and Vision robots",
          "ar": "صنع روبوتات ألترون وفيجن"
        },
        {
          "en": "Tore an Ultron's head off",
          "ar": "اقتلع رأس أحد روبوتات ألترون"
        },
        {
          "en": "Jealous, violent, and hated for it",
          "ar": "غيور وعنيف ومكروه لذلك"
        }
      ],
      "origin": {
        "en": "In the Ultimate world he put his wife in hospital, and Captain America beat him for it. Thrown off the team, he helped its enemies. When the Ultimatum wave killed Janet he avenged her, then carried a crowd of suicide bombers away and died with them.",
        "ar": "في عالم ألتيميت أدخل زوجته المستشفى، فضربه كابتن أمريكا عقابًا له. ولمّا طُرد من الفريق ساعد أعداءه. وحين ماتت جانيت في كارثة ألتيميتم انتقم لها، ثم أبعد حشدًا من الانتحاريين ومات معهم."
      },
      "titles": [],
      "placement": {
        "below": "hank-pym"
      },
      "affiliation": [],
      "related": [{"id": "captain-america", "kind": "enemy"},{"id": "blob", "kind": "enemy"},{"id": "ultron", "kind": "enemy"},{"id": "janet-van-dyne", "kind": "love"}]
    },
    {
      "slug": "wasp",
      "nameEn": "The Wasp (Hank Pym)",
      "nameAr": "واسب (هانك بيم)",
      "image": "/art/hank-wasp.jpg",
      "category": "hero",
      "species": "Human",
      "powers": [
        {
          "en": "Every size, from a germ to a giant",
          "ar": "كل الأحجام، من جرثومة إلى عملاق"
        },
        {
          "en": "Flies on wings, and stings",
          "ar": "يطير بأجنحة ويلسع"
        },
        {
          "en": "Told he was Earth's Scientist Supreme",
          "ar": "قيل له إنه عالِم الأرض الأعلى"
        },
        {
          "en": "Led his own team of Avengers",
          "ar": "قاد فريقه الخاص من المنتقمين"
        }
      ],
      "origin": {
        "en": "Hank came home from the Skrulls to find Janet dead. He took the name Wasp in her memory and led the Mighty Avengers. Eternity told him he was the Scientist Supreme, science's answer to Doctor Strange. Loki later claimed that had been him in disguise.",
        "ar": "عاد هانك من أسر السكرول ليجد جانيت قد ماتت. فحمل اسم واسب تخليدًا لذكراها وقاد المنتقمين الأقوياء. وأخبره إيتيرنيتي بأنه العالِم الأعلى، نظير دكتور سترينج في العلم. ثم زعم لوكي أنه هو من كان متنكرًا."
      },
      "titles": [],
      "placement": {
        "above": "maximus"
      },
      "affiliation": [
        "Avengers"
      ],
      "related": [
        {
          "id": "janet-van-dyne",
          "kind": "love"
        },
        {
          "id": "jocasta",
          "kind": "ally"
        },
        {
          "id": "loki",
          "kind": "enemy"
        }
      ]
    },
    {
      "slug": "skrull",
      "affiliation": [
        "Skrull"
      ],
      "category": "villain",
      "nameEn": "Skrull Hank Pym (Criti Noll)",
      "nameAr": "هانك بيم السكرَل (كريتي نول)",
      "image": "/art/hank-pym-skrull.jpg",
      "species": "Skrull",
      "powers": [
        {
          "en": "The Hulk's strength on top of Pym's powers",
          "ar": "قوة هالك فوق قدرات بيم"
        },
        {
          "en": "Shrinks, grows, and fires stingers",
          "ar": "يصغر ويكبر ويطلق اللسعات"
        },
        {
          "en": "Quicksilver's speed",
          "ar": "سرعة كويك سيلفر"
        },
        {
          "en": "The Vision's control over his own density",
          "ar": "تحكّم فيجن في كثافة جسمه"
        },
        {
          "en": "Pym's mind, copied down to the guilt",
          "ar": "عقل بيم، منسوخًا حتى الشعور بالذنب"
        }
      ],
      "origin": {
        "en": "Criti Noll won Pym over as an admiring student, knocked him out with the Hulk's strength and took his life over. The impostor helped build the Thor clone of the Civil War, and turned the Wasp into a weapon for the invasion.",
        "ar": "كسب كريتي نول ثقة بيم في هيئة طالبة معجبة، ثم أفقده الوعي بقوة هالك وأخذ حياته. ساعد هذا المنتحل في صنع نسخة ثور في الحرب الأهلية، وحوّل واسب إلى سلاح للغزو."
      },
      "titles": [],
      "placement": {
        "below": "she-hulk"
      },
      "related": [
        {
          "id": "janet-van-dyne",
          "kind": "enemy"
        },
        {
          "id": "iron-man",
          "kind": "enemy"
        }
      ]
    },
  ],
  "beast": [
    {
      "slug": "dark-beast",
      "category": "villain",
      "nameEn": "Dark Beast",
      "nameAr": "دارك بيست",
      "image": "/art/dark-beast.jpg",
      "species": "Mutant",
      "powers": [
        {
          "en": "Genius geneticist with no conscience",
          "ar": "عالم وراثة عبقري بلا ضمير"
        },
        {
          "en": "Superhuman strength and agility",
          "ar": "قوة ورشاقة خارقتان"
        },
        {
          "en": "Experiments on his own body",
          "ar": "يجري التجارب على جسده"
        },
        {
          "en": "Claws and fangs",
          "ar": "مخالب وأنياب"
        }
      ],
      "origin": {
        "en": "In the Age of Apocalypse nobody taught Hank McCoy kindness. He cut mutants apart in Apocalypse's pens and enjoyed it. When his world ended he slipped through the M'Kraan Crystal into ours, walled up the real Beast, and took his place in the X-Men.",
        "ar": "في عصر أبوكاليبس لم يعلّم أحد هانك ماكوي الرحمة. شرّح المتحوّلين في معسكرات أبوكاليبس واستمتع بذلك. وحين انتهى عالمه تسلّل عبر بلورة مكران إلى عالمنا، وحبس بيست الحقيقي خلف جدار، وأخذ مكانه بين الإكس مِن."
      },
      "titles": [],
      "placement": {
        "below": "beast"
      },
      "affiliation": [
        "Morlocks"
      ],
      "related": [
        {
          "id": "apocalypse",
          "kind": "ally"
        },
        {
          "id": "mister-sinister",
          "kind": "ally"
        },
        {
          "id": "blink",
          "kind": "enemy"
        },
        {
          "id": "cyclops",
          "kind": "enemy"
        }
      ]
    },
  ],
  "nightcrawler": [
    {
      "slug": "age-of-apocalypse",
      "category": "antihero",
      "nameEn": "Nightcrawler (Age of Apocalypse)",
      "nameAr": "نايت كرولر (عصر أبوكاليبس)",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/7/71/Kurt_Darkh%C3%B6lme_%28Earth-295%29_from_Uncanny_X-Force_Vol_1_19_Textless_Variant_Bradshaw_Cover.png/revision/latest?cb=20120119103205",
      "species": "Mutant",
      "powers": [
        {
          "en": "Teleports nearly two miles at a time",
          "ar": "ينتقل آنيًا قرابة ميلين في المرة"
        },
        {
          "en": "Teleports pieces of an enemy away",
          "ar": "ينقل أجزاء من جسد عدوه بعيدًا عنه"
        },
        {
          "en": "Swordsman and assassin",
          "ar": "مبارز وقاتل محترف"
        },
        {
          "en": "Clings to walls, hides in shadow",
          "ar": "يتشبّث بالجدران ويختفي في الظلال"
        }
      ],
      "origin": {
        "en": "Kurt Darkholme was raised by Mystique in a world Apocalypse ruled. He has no faith, no jokes, and no mercy. He later crossed to our world and joined X-Force to hunt the killers who had followed him from his own.",
        "ar": "نشأ كيرت داركهولم مع أمه ميستيك في عالم يحكمه أبوكاليبس. لا إيمان لديه ولا مزاح ولا رحمة. عبر لاحقًا إلى عالمنا وانضمّ إلى إكس فورس ليطارد القتلة الذين تبعوه من عالمه."
      },
      "titles": [],
      "placement": {
        "above": "prodigy"
      },
      "affiliation": [
        "X-Men",
        "X-Force"
      ],
      "related": [
        {
          "id": "apocalypse",
          "kind": "enemy"
        },
        {
          "id": "mystique",
          "kind": "family"
        },
        {
          "id": "blink",
          "kind": "ally"
        }
      ]
    },
  ],
  "angel": [
    {
      "slug": "archangel",
      "category": "antihero",
      "nameEn": "Archangel",
      "nameAr": "أركانجل",
      "image": "/art/archangel-metal-wings.jpg",
      "species": "Mutant",
      "powers": [
        {
          "en": "Metal wings that cut through steel",
          "ar": "جناحان معدنيان يقطعان الفولاذ"
        },
        {
          "en": "Fires wing blades tipped with neurotoxin",
          "ar": "يطلق شفرات من جناحيه مغموسة بسمّ"
        },
        {
          "en": "Supersonic flight",
          "ar": "طيران أسرع من الصوت"
        },
        {
          "en": "Heals fast",
          "ar": "يتعافى بسرعة"
        },
        {
          "en": "Carries Apocalypse's Death Seed",
          "ar": "يحمل بذرة الموت من أبوكاليبس"
        }
      ],
      "origin": {
        "en": "Warren lost his wings, and Apocalypse offered him new ones. They were blades, and the price was serving as Death. He broke free but the metal stayed. Years later the seed inside him woke and tried to make him the next Apocalypse, and Psylocke had to stop him.",
        "ar": "فقد وارن جناحيه، فعرض عليه أبوكاليبس جناحين جديدين. كانا من الشفرات، وثمنهما أن يخدمه باسم الموت. تحرّر لكن المعدن بقي. وبعد سنوات استيقظت البذرة في داخله وكادت تجعله أبوكاليبس التالي، فاضطرت سايلوك إلى إيقافه."
      },
      "titles": [
        "x-men-the-animated-series",
        "x-men-apocalypse"
      ],
      "placement": {
        "below": "daken"
      },
      "affiliation": [
        "X-Men",
        "X-Factor",
        "X-Force",
        "X-Factor: Original team"
      ],
      "related": [
        {
          "id": "apocalypse",
          "kind": "enemy"
        },
        {
          "id": "psylocke",
          "kind": "love"
        },
        {
          "id": "cyclops",
          "kind": "ally"
        },
        {
          "id": "iceman",
          "kind": "ally"
        }
      ]
    },
    {
      "slug": "dark-angel",
      "affiliation": [],
      "category": "villain",
      "nameEn": "Dark Angel",
      "nameAr": "الملاك المظلم",
      "image": "/art/angel-dark.jpg",
      "species": "Mutant",
      "powers": [
        {
          "en": "Heir to Apocalypse, chosen by a Death Seed",
          "ar": "وريث أبوكاليبس، اختارته بذرة الموت"
        },
        {
          "en": "Metal wings that cut through anything near",
          "ar": "جناحان معدنيان يقطعان كل ما حولهما"
        },
        {
          "en": "Turns others into Horsemen",
          "ar": "يحوّل غيره إلى فرسان"
        },
        {
          "en": "Wiped out a town and regrew it as new life",
          "ar": "محا بلدة وأنبت مكانها حياة جديدة"
        },
        {
          "en": "Commands Clan Akkaba",
          "ar": "يقود عشيرة أكابا"
        }
      ],
      "origin": {
        "en": "X-Force killed Apocalypse while he was still a child, and the seed he had planted in Warren woke up to replace him. In the Dark Angel Saga he becomes the next Apocalypse, plans to scrub the Earth clean, and wants Psylocke beside him.",
        "ar": "قتلت إكس فورس أبوكاليبس وهو ما زال طفلًا، فاستيقظت البذرة التي زرعها في وارن لتحلّ محله. وفي ملحمة الملاك المظلم يصبح أبوكاليبس التالي، ويخطط لمحو الحياة عن الأرض، ويريد سايلوك إلى جانبه."
      },
      "related": [
        {"id": "psylocke", "kind": "love"},
        {"id": "wolverine", "kind": "enemy"},
        {"id": "fantomex", "kind": "enemy"},
        {"id": "deadpool", "kind": "enemy"}
      ],
      "titles": [],
      "placement": {
        "below": "apocalypse"
      }
    },
  ],
  "gambit": [
    {
      "slug": "death",
      "category": "villain",
      "nameEn": "Gambit, Horseman of Death",
      "nameAr": "غامبيت، فارس الموت",
      "image": "/art/gambit-death.jpg",
      "species": "Mutant",
      "powers": [
        {
          "en": "Charges objects until they explode",
          "ar": "يشحن الأشياء حتى تنفجر"
        },
        {
          "en": "Steers his charged cards with his mind",
          "ar": "يوجّه أوراقه المشحونة بعقله"
        },
        {
          "en": "Trapped a telepath inside a playing card",
          "ar": "حبس قارئة أفكار داخل ورقة لعب"
        },
        {
          "en": "Harder for telepaths to fool",
          "ar": "يصعب على قارئي الأفكار خداعه"
        }
      ],
      "origin": {
        "en": "Gambit let Apocalypse change him, sure that he was playing a trick and could protect the X-Men from the inside. The trick was on him. He came out with black skin and white hair and turned on his friends, and that face still comes back when he loses his grip.",
        "ar": "سمح غامبيت لأبوكاليبس أن يغيّره، واثقًا أنه يخدعه وأنه سيحمي الإكس مِن من الداخل. لكنه كان هو المخدوع. خرج ببشرة سوداء وشعر أبيض وانقلب على أصدقائه، وما زال ذلك الوجه يعود كلما فقد السيطرة."
      },
      "titles": [],
      "placement": {
        "above": "adam-x"
      },
      "affiliation": [],
      "related": [
        {
          "id": "apocalypse",
          "kind": "ally"
        },
        {
          "id": "rogue",
          "kind": "enemy"
        },
        {
          "id": "cyclops",
          "kind": "enemy"
        }
      ]
    },
    {
      "slug": "new-sun",
      "category": "villain",
      "nameEn": "New Sun",
      "nameAr": "نيو صن",
      "image": "/art/gambit-new-sun.jpg",
      "species": "Mutant",
      "powers": [
        {
          "en": "Controls kinetic energy down to the molecule",
          "ar": "يتحكم بالطاقة الحركية حتى الجزيء"
        },
        {
          "en": "Charges anything without touching it",
          "ar": "يشحن أي شيء دون أن يلمسه"
        },
        {
          "en": "Can charge living bodies",
          "ar": "يستطيع شحن الأجساد الحية"
        },
        {
          "en": "Freezes or burns by slowing or speeding atoms",
          "ar": "يجمّد ويحرق بإبطاء الذرات أو تسريعها"
        },
        {
          "en": "Turns into energy and crosses universes",
          "ar": "يتحوّل إلى طاقة ويعبر الأكوان"
        }
      ],
      "origin": {
        "en": "This is what Gambit becomes with no limit on his power. He killed his world's Phoenix, then burned away all life on his Earth by accident. Alone, he crossed the multiverse to stop our Gambit from doing the same, and lost when Gambit poured more power into him than he could hold.",
        "ar": "هذا ما يصير إليه غامبيت حين لا يحدّ قوته شيء. قتل العنقاء في عالمه، ثم أحرق كل حياة على أرضه بغير قصد. وحيدًا عبر الأكوان ليمنع غامبيت عالمنا من أن يفعل مثله، فخسر حين صبّ فيه غامبيت طاقة أكبر مما يحتمل."
      },
      "titles": [],
      "placement": {
        "below": "hope-summers"
      },
      "affiliation": [],
      "related": []
    },
  ],
  "nebula": [
    {
      "slug": "infinity-gauntlet",
      "category": "villain",
      "nameEn": "Nebula with the Infinity Gauntlet",
      "nameAr": "نيبيولا بقفاز اللانهاية",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/3/35/Nebula_%28Earth-616%29_from_Infinity_Gauntlet_Vol_1_5_001.jpg/revision/latest?cb=20230121001950",
      "species": "Luphomoid",
      "powers": [
        {
          "en": "All six Infinity Gems at once",
          "ar": "أحجار اللانهاية الستة معًا"
        },
        {
          "en": "Time, space, mind, soul, power and reality",
          "ar": "الزمن والفضاء والعقل والروح والقوة والواقع"
        },
        {
          "en": "Healed her own dying body with a thought",
          "ar": "شفت جسدها المحتضر بفكرة"
        },
        {
          "en": "Threw Thanos into space",
          "ar": "قذفت ثانوس في الفضاء"
        },
        {
          "en": "Too new to it to use it well",
          "ar": "لم تتقن استعمال قوتها بعد"
        }
      ],
      "origin": {
        "en": "Thanos had burned Nebula and kept her half dead beside his throne as a trophy. When he left his body to become the universe itself, she reached out and took the Gauntlet off its hand. For a while she was the most powerful being alive, until Adam Warlock took it from her.",
        "ar": "أحرق ثانوس نيبيولا وأبقاها بين الحياة والموت إلى جانب عرشه. وحين ترك جسده ليصير الكون نفسه، مدّت يدها ونزعت القفاز منه. صارت لوقت قصير أقوى كائن حي، إلى أن أخذه منها آدم وارلوك."
      },
      "titles": [],
      "placement": {
        "below": "nemesis"
      },
      "affiliation": [],
      "related": [
        {
          "id": "thanos",
          "kind": "enemy"
        },
        {
          "id": "adam-warlock",
          "kind": "enemy"
        },
        {
          "id": "silver-surfer",
          "kind": "enemy"
        }
      ]
    },
    {
      "slug": "nova-corps",
      "category": "hero",
      "nameEn": "Nebula of the Nova Corps",
      "nameAr": "نيبيولا من فيلق نوفا",
      "image": "https://static.wikia.nocookie.net/marvelcinematicuniverse/images/7/72/Nebula_-_Earth-625_Infobox.png/revision/latest?cb=20250408154038",
      "species": "Luphomoid",
      "powers": [
        {
          "en": "Cybernetic body that takes huge damage",
          "ar": "جسد آلي يتحمّل ضررًا هائلًا"
        },
        {
          "en": "Plugs straight into computers",
          "ar": "تتصل مباشرة بالحواسيب"
        },
        {
          "en": "Whistled Yondu's arrow into battle",
          "ar": "قادت سهم يوندو في المعركة بالصفير"
        },
        {
          "en": "Trained by Thanos to fight",
          "ar": "درّبها ثانوس على القتال"
        },
        {
          "en": "Became Nova Prime",
          "ar": "صارت نوفا برايم"
        }
      ],
      "origin": {
        "en": "Here Ronan killed Thanos and Gamora, and the Nova Corps found Nebula drifting among the wreckage. She became a policewoman on a locked-down Xandar, solved Yondu's murder, and learned that Nova Prime herself had sold the planet. She saved it and took the job.",
        "ar": "هنا قتل رونان ثانوس وجامورا، ووجد فيلق نوفا نيبيولا تائهة بين الحطام. صارت شرطية في زاندار المعزولة، وحلّت لغز مقتل يوندو، واكتشفت أن نوفا برايم نفسها باعت الكوكب. أنقذته وتولّت المنصب."
      },
      "titles": [
        "what-if-s2",
        "what-if-s3"
      ],
      "placement": {
        "below": "star-lord"
      },
      "affiliation": [
        "Nova Corps"
      ],
      "related": [
        {
          "id": "ronan",
          "kind": "enemy"
        },
        {
          "id": "howard-the-duck",
          "kind": "ally"
        },
        {
          "id": "korg",
          "kind": "ally"
        },
        {
          "id": "groot",
          "kind": "ally"
        }
      ]
    },
  ],
  "blade": [
    {
      "slug": "blade-knight",
      "category": "hero",
      "nameEn": "Blade Knight",
      "nameAr": "بليد نايت",
      "image": "https://static.wikia.nocookie.net/marvelcinematicuniverse/images/4/40/Blade_Knight_Infobox.png/revision/latest?cb=20250411003456",
      "species": "Dhampir",
      "powers": [
        {
          "en": "Avatar of Khonshu",
          "ar": "أفاتار خونشو"
        },
        {
          "en": "Armour that the moon god calls up",
          "ar": "درع يستدعيه إله القمر"
        },
        {
          "en": "Vampire strength without most weaknesses",
          "ar": "قوة مصّاصي الدماء بلا معظم نقاط ضعفهم"
        },
        {
          "en": "Master swordsman",
          "ar": "سيّد في القتال بالسيف"
        }
      ],
      "origin": {
        "en": "In the zombie world Khonshu's old avatar, a friend of Blade's, was lost to the plague, so the god chose Blade. All he wanted was to drive to Mexico and have a drink. Instead he found Kamala Khan in the desert and took her across a dead country to end it.",
        "ar": "في عالم الزومبي ضاع أفاتار خونشو، وهو صديق لبليد، في الوباء، فاختار الإله بليد مكانه. لم يكن يريد إلا الذهاب إلى المكسيك ليشرب شيئًا. لكنه وجد كامالا خان في الصحراء، فعبر معها بلدًا ميتًا لإنهاء الوباء."
      },
      "titles": [
        "marvel-zombies-s1"
      ],
      "placement": {
        "below": "mister-negative"
      },
      "affiliation": [],
      "related": [
        {
          "id": "khonshu",
          "kind": "ally"
        },
        {
          "id": "ms-marvel",
          "kind": "ally"
        },
        {
          "id": "scarlet-witch",
          "kind": "enemy"
        }
      ]
    },
    {
      "slug": "varnae",
      "category": "villain",
      "nameEn": "Blade, possessed by Varnae",
      "nameAr": "بليد الذي سكنه فارنيه",
      "image": "/art/blade-varnae.jpg",
      "species": "Vampire",
      "powers": [
        {
          "en": "Body of Blade, mind of the first vampire",
          "ar": "جسد بليد وعقل أول مصّاصي الدماء"
        },
        {
          "en": "Took the Darkforce and rose to godhood",
          "ar": "امتصّ قوة الظلام وارتقى إلى مرتبة الآلهة"
        },
        {
          "en": "Darkened the sun over the whole Earth",
          "ar": "حجب الشمس عن الأرض كلها"
        },
        {
          "en": "Took down Doctor Strange and the Avengers",
          "ar": "أطاح بدكتور سترينج والمنتقمين"
        },
        {
          "en": "Commands every vampire",
          "ar": "يأمر مصّاصي الدماء جميعًا"
        }
      ],
      "origin": {
        "en": "In Blood Hunt the greatest vampire hunter led the vampires. Varnae, the first of them, had taken Blade's body and locked him inside it. He cut down the heroes one by one until Blade's daughter and Miles Morales wounded him and the Scarlet Witch drove him out.",
        "ar": "في قصة Blood Hunt قاد أعظمُ صيّاد لمصّاصي الدماء جيشَهم. كان فارنيه، أولهم، قد استولى على جسد بليد وحبسه داخله. أسقط الأبطال واحدًا بعد آخر حتى جرحته ابنة بليد ومايلز موراليس، وأخرجته الساحرة القرمزية."
      },
      "titles": [],
      "placement": {
        "above": "doctor-strange"
      },
      "affiliation": [],
      "related": [
        {
          "id": "scarlet-witch",
          "kind": "enemy"
        },
        {
          "id": "doctor-strange",
          "kind": "enemy"
        },
        {
          "id": "miles-morales",
          "kind": "enemy"
        },
        {
          "id": "moon-knight",
          "kind": "enemy"
        }
      ]
    },
  ],
  "nick-fury": [
    {
      "slug": "unseen",
      "category": "antihero",
      "nameEn": "The Unseen",
      "nameAr": "غير المرئي",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/1/11/Nicholas_Fury_%28Earth-616%29_from_Original_Sin_Vol_1_8_001.jpg/revision/latest?cb=20140903201459",
      "species": "Human",
      "powers": [
        {
          "en": "Sees everything that happens on Earth",
          "ar": "يرى كل ما يحدث على الأرض"
        },
        {
          "en": "Watches other timelines too",
          "ar": "يراقب الخطوط الزمنية الأخرى أيضًا"
        },
        {
          "en": "Needs no air on the Moon",
          "ar": "لا يحتاج إلى هواء على القمر"
        },
        {
          "en": "Chained: he may watch but not act",
          "ar": "مقيّد: يشاهد ولا يتدخل"
        }
      ],
      "origin": {
        "en": "For decades the first Nick Fury secretly killed anything that threatened Earth. The last of them was the Watcher. The other Watchers gave him a fitting sentence: chained on the Moon in the dead one's place, seeing every crime and unable to stop one.",
        "ar": "ظل نيك فيوري الأول عقودًا يقتل سرًّا كل ما يهدد الأرض. وكان آخرهم المراقِب. فحكم عليه بقية المراقبين بما يليق به: مقيّدًا على القمر مكان من قتله، يرى كل جريمة ولا يستطيع منع واحدة."
      },
      "titles": [],
      "placement": {
        "below": "rocket-racer"
      },
      "affiliation": [],
      "related": [
        {
          "id": "the-watcher",
          "kind": "enemy"
        },
        {
          "id": "winter-soldier",
          "kind": "ally"
        },
        {
          "id": "blink",
          "kind": "ally"
        }
      ]
    },
    {
      "slug": "1602",
      "nameEn": "Sir Nicholas Fury (1602)",
      "nameAr": "السير نيكولاس فيوري (1602)",
      "image": "/art/nick-fury-1602.jpg",
      "species": "Human",
      "powers": [
        {
          "en": "Spymaster to Queen Elizabeth I",
          "ar": "رئيس جواسيس الملكة إليزابيث الأولى"
        },
        {
          "en": "Expert swordsman",
          "ar": "مبارز خبير"
        },
        {
          "en": "Reads a plot before it is made",
          "ar": "يقرأ المؤامرة قبل أن تُحاك"
        },
        {
          "en": "Commands England's agents",
          "ar": "يقود عملاء إنجلترا"
        }
      ],
      "origin": {
        "en": "In Neil Gaiman's Marvel 1602 the heroes appear four hundred years early, and Fury serves the queen of England. He hides Xavier's pupils from the Inquisition, and at the end walks into the rift with a stranded Captain America so that the universe can live.",
        "ar": "في قصة Marvel 1602 لنيل غيمان يظهر الأبطال قبل أوانهم بأربعمئة عام، ويخدم فيوري ملكة إنجلترا. يخبّئ تلاميذ زافيير من محاكم التفتيش، وفي النهاية يدخل الصدع مع كابتن أمريكا التائه في الزمن كي ينجو الكون."
      },
      "titles": [],
      "placement": {
        "below": "nick-fury"
      },
      "affiliation": [],
      "related": [
        {
          "id": "doctor-strange",
          "kind": "ally"
        },
        {
          "id": "captain-america",
          "kind": "ally"
        },
        {
          "id": "professor-x",
          "kind": "ally"
        },
        {
          "id": "doctor-doom",
          "kind": "enemy"
        }
      ]
    },
  ],
  "juggernaut": [
    {
      "slug": "kuurth",
      "nameEn": "Kuurth, Breaker of Stone",
      "nameAr": "كورث، محطّم الحجر",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/3/33/Cain_Marko_%28Earth-616%29_and_Kuurth_%28Earth-616%29_from_Thunderbolts_Vol_2_158_001.png/revision/latest?cb=20200904211454",
      "species": "Human mutate",
      "powers": [
        {
          "en": "Cyttorak's gem and a Worthy hammer together",
          "ar": "جوهرة سايتوراك ومطرقة المختارين معًا"
        },
        {
          "en": "Nothing the X-Men tried could slow him",
          "ar": "لم يبطئه شيء جرّبه الإكس مِن"
        },
        {
          "en": "Magneto could not move his hammer",
          "ar": "عجز ماغنيتو عن تحريك مطرقته"
        },
        {
          "en": "Threw Emma Frost out of his mind",
          "ar": "طرد إيما فروست من عقله"
        },
        {
          "en": "Bends weak minds to his side",
          "ar": "يُخضع العقول الضعيفة لصفّه"
        }
      ],
      "origin": {
        "en": "In Fear Itself one of the Serpent's hammers fell near the Raft and Cain Marko lifted it. Now there were two gods in one body, and he walked in a straight line to San Francisco. Colossus had to become the new Juggernaut to push him back.",
        "ar": "في قصة Fear Itself سقطت إحدى مطارق الأفعى قرب سجن الرافت، فرفعها كين ماركو. صار في جسده إلهان، ومشى في خط مستقيم إلى سان فرانسيسكو. واضطر كولوسس أن يصير هو جاغرنوت الجديد ليدفعه إلى الوراء."
      },
      "titles": [],
      "placement": {
        "below": "hulk"
      },
      "affiliation": [],
      "related": [
        {
          "id": "colossus",
          "kind": "enemy"
        },
        {
          "id": "magneto",
          "kind": "enemy"
        },
        {
          "id": "emma-frost",
          "kind": "enemy"
        },
        {
          "id": "cyclops",
          "kind": "enemy"
        },
        {
          "id": "wolverine",
          "kind": "enemy"
        }
      ]
    },
  ],
  "apocalypse": [
    {
      "slug": "age-of-apocalypse",
      "affiliation": [],
      "nameEn": "Apocalypse (Age of Apocalypse)",
      "nameAr": "أبوكاليبس (عصر أبوكاليبس)",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/3/3e/En_Sabah_Nur_%28Earth-295%29_from_Age_of_Apocalypse_The_Chosen_Vol_1_1_0001.jpg/revision/latest?cb=20050907062703",
      "species": "Mutant",
      "powers": [
        {
          "en": "Conquered all of North America",
          "ar": "احتل أمريكا الشمالية كلها"
        },
        {
          "en": "Changes his body's size and shape at will",
          "ar": "يغيّر حجم جسده وشكله كما يشاء"
        },
        {
          "en": "Makes Horsemen and whole armies",
          "ar": "يصنع الفرسان وجيوشًا كاملة"
        },
        {
          "en": "Telekinesis, and energy blasts",
          "ar": "التحريك الذهني ودفقات الطاقة"
        },
        {
          "en": "Heals from almost anything",
          "ar": "يتعافى من كل شيء تقريبًا"
        }
      ],
      "origin": {
        "en": "Xavier died twenty years too soon, and Apocalypse woke to a world with nobody ready for him. He took America, bred an army and culled the humans. Magneto led the X-Men against him, and in the end tore him in half with his bare power.",
        "ar": "مات زافيير قبل أوانه بعشرين عامًا، فاستيقظ أبوكاليبس في عالم لم يستعد له أحد. أخذ أمريكا وصنع جيشًا وأباد البشر. قاد ماغنيتو الإكس مِن ضده، وفي النهاية شقّه نصفين بقوته."
      },
      "titles": [],
      "placement": {
        "below": "vulcan"
      },
      "related": [
        {
          "id": "magneto",
          "kind": "enemy"
        },
        {
          "id": "rogue",
          "kind": "enemy"
        },
        {
          "id": "blink",
          "kind": "enemy"
        },
        {
          "id": "wolverine",
          "kind": "enemy"
        },
        {
          "id": "mister-sinister",
          "kind": "ally"
        }
      ]
    },
  ],
  "cable": [
    {
      "slug": "messiah",
      "nameEn": "Cable, Saviour of Providence",
      "nameAr": "كايبل، مخلّص بروفيدنس",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/3/3c/Cable_%26_Deadpool_Vol_1_10_Textless.jpg/revision/latest?cb=20071023022908",
      "species": "Mutant",
      "powers": [
        {
          "en": "Telekinesis with nothing holding it back",
          "ar": "تحريك ذهني لا يكبحه شيء"
        },
        {
          "en": "Held a whole island city in the air",
          "ar": "أبقى مدينة جزيرة كاملة في الهواء"
        },
        {
          "en": "Fought the Silver Surfer",
          "ar": "قاتل السيلفر سيرفر"
        },
        {
          "en": "Rebuilt things as fast as they broke",
          "ar": "أعاد بناء ما تحطّم لحظة تحطّمه"
        },
        {
          "en": "Telepathy across the world",
          "ar": "تخاطر يبلغ العالم كله"
        }
      ],
      "origin": {
        "en": "All his life Cable's power went into holding back the virus in his body. Once he was free of it, he could move cities. He raised the island of Providence, told the world to disarm, and planned to burn himself out as a martyr. The Silver Surfer came to stop him.",
        "ar": "طوال حياته ذهبت قوة كايبل إلى كبح الفيروس في جسده. وحين تحرّر منه صار يحرّك المدن. رفع جزيرة بروفيدنس وطلب من العالم أن يلقي سلاحه، ونوى أن يحترق شهيدًا. فجاء السيلفر سيرفر ليوقفه."
      },
      "titles": [],
      "placement": {
        "below": "rachel-summers"
      },
      "affiliation": [],
      "related": [
        {
          "id": "deadpool",
          "kind": "ally"
        },
        {
          "id": "silver-surfer",
          "kind": "enemy"
        }
      ]
    },
  ],
  "carnage": [
    {
      "slug": "dark-carnage",
      "affiliation": ["Symbiotes"],
      "nameEn": "Dark Carnage",
      "nameAr": "دارك كارنيج",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/9/97/Absolute_Carnage_Vol_1_3_Textless.jpg/revision/latest?cb=20190828215244",
      "species": "Symbiote",
      "powers": [
        {
          "en": "Bonded to a piece of the first dragon symbiote",
          "ar": "متّحد بقطعة من أول تنين سيمبيوت"
        },
        {
          "en": "Prophet of Knull, god of the symbiotes",
          "ar": "نبيّ نال، إله السيمبيوت"
        },
        {
          "en": "Grows with every symbiote trace he eats",
          "ar": "يكبر مع كل أثر سيمبيوت يلتهمه"
        },
        {
          "en": "Turns crowds into an army of Carnages",
          "ar": "يحوّل الحشود إلى جيش من كارنيج"
        },
        {
          "en": "Bigger than Carnage has ever been",
          "ar": "أضخم مما كان عليه كارنيج يومًا"
        }
      ],
      "origin": {
        "en": "A cult dug up Cletus Kasady's body and fed it a scrap of Knull's own dragon. He came back taller, stronger and with a mission: tear the symbiote traces out of everyone who had ever worn one, and wake his god. He died succeeding.",
        "ar": "نبشت طائفة جثة كليتوس كاسادي وغذّتها بقطعة من تنين نال نفسه. عاد أطول وأقوى وصاحب رسالة: أن ينتزع آثار السيمبيوت من كل من ارتداه يومًا، ويوقظ إلهه. ومات وقد نجح."
      },
      "titles": [],
      "placement": {
        "below": "living-monolith"
      },
      "related": [
        {
          "id": "knull",
          "kind": "family"
        },
        {
          "id": "venom",
          "kind": "enemy"
        },
        {
          "id": "spider-man",
          "kind": "enemy"
        }
      ]
    },
    {
      "slug": "let-there-be-carnage",
      "affiliation": [],
      "category": "villain",
      "nameEn": "Carnage (Let There Be Carnage)",
      "nameAr": "كارنيج (ليكن هناك كارنيج)",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/b/b0/Cletus_Kasady_%28Earth-688B%29_and_Carnage_%28Symbiote%29_%28Earth-688B%29_from_Venom_Let_There_Be_Carnage_003.jpg/revision/latest?cb=20240918171059",
      "species": "Symbiote",
      "powers": [
        {
          "en": "Larger and stronger than Venom",
          "ar": "أضخم وأقوى من فينوم"
        },
        {
          "en": "Spins into a storm of blades",
          "ar": "يدور كإعصار من الشفرات"
        },
        {
          "en": "Fires spears from his own body",
          "ar": "يطلق رماحًا من جسده"
        },
        {
          "en": "Gets into computers through a tendril",
          "ar": "يخترق الحواسيب بمجسّ"
        },
        {
          "en": "Sound hurts him, and his bride screams",
          "ar": "الصوت يؤذيه، وعروسه تصرخ"
        }
      ],
      "origin": {
        "en": "Cletus Kasady bites the reporter who is interviewing him on death row. A drop of blood is enough, and he walks out of his own execution to find the woman he loved.",
        "ar": "يعضّ كليتوس كاسادي الصحفي الذي يقابله في جناح الإعدام. تكفي قطرة دم، فيخرج من إعدامه ليبحث عن المرأة التي أحبها."
      },
      "titles": [
        "venom-let-there-be-carnage"
      ],
      "placement": {
        "below": "carnage"
      },
      "related": [
        {
          "id": "venom",
          "kind": "enemy"
        }
      ]
    }
  ],
  "psylocke": [
    {
      "slug": "captain-britain",
      "affiliation": ["X-Force"],
      "nameEn": "Captain Britain",
      "nameAr": "كابتن بريطانيا",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/3/3d/Elizabeth_Braddock_%28Earth-616%29_from_Excalibur_Vol_4_4_001.jpg/revision/latest?cb=20191222223949",
      "species": "Mutant",
      "powers": [
        {
          "en": "Otherworld magic: strength and flight",
          "ar": "سحر العالم الآخر: قوة وطيران"
        },
        {
          "en": "Telepathy and telekinesis",
          "ar": "التخاطر والتحريك الذهني"
        },
        {
          "en": "Psychic sword and shield",
          "ar": "سيف ودرع من طاقة ذهنية"
        },
        {
          "en": "Leads the Captain Britain Corps",
          "ar": "تقود فيلق كابتن بريطانيا"
        }
      ],
      "origin": {
        "en": "Her twin brother Brian was Captain Britain first. When Morgan le Fay took him, he threw Betsy the amulet and it chose her. She left the name Psylocke to Kwannon, whose body she had worn for years, and led a new Excalibur to defend Otherworld.",
        "ar": "كان أخوها التوأم برايان كابتن بريطانيا أولًا. وحين استولت عليه مورغان لو فاي رمى إلى بيتسي بالتميمة فاختارتها. تركت اسم سايلوك لكوانون التي عاشت في جسدها سنوات، وقادت فريق إكسكاليبر جديدًا يحمي العالم الآخر."
      },
      "titles": [],
      "placement": {
        "below": "captain-britain"
      },
      "related": [
        {
          "id": "rachel-summers",
          "kind": "love"
        },
        {
          "id": "rogue",
          "kind": "ally"
        },
        {
          "id": "gambit",
          "kind": "ally"
        },
        {
          "id": "jubilee",
          "kind": "ally"
        },
        {
          "id": "kwannon",
          "kind": "ally"
        }
      ]
    },
    {
      "slug": "lady-mandarin",
      "affiliation": [
        "The Hand"
      ],
      "category": "villain",
      "nameEn": "Lady Mandarin",
      "nameAr": "ليدي ماندرين",
      "image": "/art/psylocke-lady-mandarin.jpg",
      "species": "Mutant",
      "powers": [
        {
          "en": "Wears the Mandarin's ten rings",
          "ar": "ترتدي خواتم الماندرين العشرة"
        },
        {
          "en": "Telepathy focused into a psychic blade",
          "ar": "تخاطر تركّزه في نصل ذهني"
        },
        {
          "en": "Trained as the Hand's assassin",
          "ar": "درّبتها منظمة اليد على الاغتيال"
        },
        {
          "en": "Holds the underworld of Hong Kong",
          "ar": "تسيطر على عالم الجريمة في هونغ كونغ"
        }
      ],
      "origin": {
        "en": "The Hand took a lost Psylocke, erased who she was, and handed her to the Mandarin as his general in Hong Kong. She is sent against Wolverine and Jubilee, and reaching into Wolverine's mind is what gives her own back.",
        "ar": "أخذت منظمة اليد سايلوك وهي ضائعة، ومحت هويتها، وسلّمتها إلى الماندرين قائدةً له في هونغ كونغ. أُرسلت لمواجهة وولفرين وجوبيلي، ودخولها إلى عقل وولفرين هو ما أعاد إليها عقلها."
      },
      "related": [
        {"id": "kwannon", "kind": "variant"},
        {"id": "the-mandarin", "kind": "ally"},
        {"id": "wolverine", "kind": "enemy"},
        {"id": "jubilee", "kind": "enemy"}
      ],
      "titles": [],
      "placement": {
        "below": "kingo"
      }
    },
  ],
  "kitty-pryde": [
    {
      "slug": "captain-kate",
      "nameEn": "Captain Kate Pryde",
      "nameAr": "الكابتن كيت برايد",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/0/0c/Katherine_Pryde_%28Earth-616%29_from_Marauders_Vol_1_12_002.jpg/revision/latest?cb=20200910214234",
      "species": "Mutant",
      "powers": [
        {
          "en": "Walks through anything solid",
          "ar": "تعبر أي شيء صلب"
        },
        {
          "en": "Leaves enemies stuck inside walls",
          "ar": "تترك أعداءها عالقين داخل الجدران"
        },
        {
          "en": "Captain of the pirate ship Marauder",
          "ar": "قبطان سفينة القراصنة ماروادر"
        },
        {
          "en": "Swordfighter, with the dragon Lockheed",
          "ar": "تقاتل بالسيف ومعها التنين لوكهيد"
        }
      ],
      "origin": {
        "en": "Krakoa's gates opened for every mutant except her. So she stole a ship, became a pirate and sailed to bring home the mutants whose countries would not let them go. Sebastian Shaw drowned her for it. She came back, and he paid.",
        "ar": "فتحت بوابات كراكوا لكل متحوّل إلا هي. فسرقت سفينة وصارت قرصانة، وأبحرت لتعيد المتحوّلين الذين منعتهم بلدانهم من الرحيل. أغرقها سباستيان شو عقابًا لها. ثم عادت، ودفع هو الثمن."
      },
      "titles": [],
      "placement": {
        "above": "mystique"
      },
      "affiliation": [
        "X-Men",
        "Marauders",
        "Hellfire Club",
        "Marauders: Kate Pryde's"
      ],
      "related": [
        {
          "id": "sebastian-shaw",
          "kind": "enemy"
        },
        {
          "id": "emma-frost",
          "kind": "ally"
        },
        {
          "id": "storm",
          "kind": "ally"
        },
        {
          "id": "iceman",
          "kind": "ally"
        },
        {
          "id": "bishop",
          "kind": "ally"
        }
      ]
    },
    {
      "slug": "black-vortex",
      "nameEn": "Cosmic Kitty Pryde",
      "nameAr": "كيتي برايد الكونية",
      "image": "/art/kitty-pryde-black-vortex.jpg",
      "species": "Mutant",
      "powers": [
        {
          "en": "Phased a whole planet out of its prison",
          "ar": "عبرت بكوكب كامل خارج سجنه"
        },
        {
          "en": "Body made of living starlight",
          "ar": "جسد من ضوء النجوم"
        },
        {
          "en": "Grows larger than a world",
          "ar": "تكبر حتى تفوق حجم عالم"
        },
        {
          "en": "Lives in open space",
          "ar": "تعيش في الفضاء المفتوح"
        }
      ],
      "origin": {
        "en": "Star-Lord's father sealed the planet Spartax in amber as food for the Brood. Kitty hated space and wanted no more power, but she looked into the Black Vortex, became something vast, and carried the whole world out through the walls. Then Peter asked her to marry him.",
        "ar": "حبس والد ستار لورد كوكب سبارتاكس في الكهرمان طعامًا للبرود. كانت كيتي تكره الفضاء ولا تريد قوة إضافية، لكنها نظرت في الدوامة السوداء وصارت شيئًا هائلًا، وعبرت بالعالم كله من بين الجدران. ثم طلب بيتر الزواج منها."
      },
      "titles": [],
      "placement": {
        "below": "red-shift"
      },
      "affiliation": [],
      "related": [
        {
          "id": "star-lord",
          "kind": "love"
        }
      ]
    },
  ],
  "jane-foster": [
    {
      "slug": "human",
      "affiliation": [],
      "category": "supporting",
      "nameEn": "Dr. Jane Foster",
      "nameAr": "الدكتورة جين فوستر",
      "image": "/art/jane-foster-human.jpg",
      "species": "Human",
      "powers": [
        {
          "en": "No powers: a scientist, and only that",
          "ar": "بلا قوى: عالمة لا أكثر"
        },
        {
          "en": "One of the best astrophysicists alive",
          "ar": "من أبرع علماء الفيزياء الفلكية"
        },
        {
          "en": "Worked out the Bifrost from the ground",
          "ar": "فهمت البيفروست وهي على الأرض"
        },
        {
          "en": "Builds her own instruments",
          "ar": "تصنع أجهزتها بنفسها"
        },
        {
          "en": "Carried the Aether, and survived it",
          "ar": "حملت الأثير في جسدها ونجت"
        },
        {
          "en": "Drives straight into the storm",
          "ar": "تقود سيارتها إلى قلب العاصفة"
        }
      ],
      "origin": {
        "en": "The astrophysicist before the hammer. Jane was chasing strange storms in the New Mexico desert when Thor fell out of one and she hit him with her van. She was the first to prove that the bridge between worlds was real, and she did it with equipment she had built herself.",
        "ar": "عالمة الفيزياء الفلكية قبل أن تحمل المطرقة. كانت جين تطارد عواصف غريبة في صحراء نيو مكسيكو حين سقط ثور من إحداها فصدمته بشاحنتها. وهي أول من أثبت أن الجسر بين العوالم حقيقي، وفعلت ذلك بأجهزة صنعتها بيديها."
      },
      "related": [{"id": "thor", "kind": "love"},{"id": "erik-selvig", "kind": "mentor"},{"id": "erik-selvig", "kind": "friend"},{"id": "darcy-lewis", "kind": "friend"},{"id": "heimdall", "kind": "ally"},{"id": "loki", "kind": "enemy"},{"id": "malekith", "kind": "enemy"}],
      "titles": [
        "thor",
        "thor-the-dark-world",
        "thor-love-and-thunder",
        "avengers-endgame"
      ],
      "placement": {
        "below": "christine-palmer"
      }
    },
    {
      "slug": "valkyrie",
      "nameEn": "Valkyrie (Jane Foster)",
      "nameAr": "فالكيري (جين فوستر)",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/d/dc/Valkyrie_Jane_Foster_Vol_1_1_Textless.jpg/revision/latest?cb=20190418233232",
      "species": "Enhanced human",
      "powers": [
        {
          "en": "Undrjarn, a weapon that takes any shape",
          "ar": "أوندريارن: سلاح يتخذ أي شكل"
        },
        {
          "en": "Flies on wings of golden metal",
          "ar": "تطير بأجنحة من معدن ذهبي"
        },
        {
          "en": "Sees when death is near",
          "ar": "ترى الموت حين يقترب"
        },
        {
          "en": "Carries souls to Valhalla",
          "ar": "تحمل الأرواح إلى فالهالا"
        },
        {
          "en": "Lifts forty tons",
          "ar": "ترفع أربعين طنًا"
        }
      ],
      "origin": {
        "en": "After the War of the Realms every Valkyrie was dead and nobody was left to lead the fallen home. Jane had beaten cancer and given up Thor's hammer. The spirit of Brunnhilde asked her to take the job, and now the doctor from the morgue is the one who comes for the dead.",
        "ar": "بعد حرب العوالم ماتت كل الفالكيري، ولم يبقَ من يقود الشهداء إلى مثواهم. كانت جين قد هزمت السرطان وتخلّت عن مطرقة ثور. طلبت منها روح برونهيلد أن تتولّى المهمة، فصارت طبيبة المشرحة هي التي تأتي لأجل الموتى."
      },
      "titles": [],
      "placement": {
        "below": "valkyrie"
      },
      "affiliation": [
        "Asgard",
        "Avengers"
      ],
      "related": [
        {
          "id": "thor",
          "kind": "love"
        },
        {
          "id": "valkyrie",
          "kind": "ally"
        },
        {
          "id": "heimdall",
          "kind": "ally"
        },
        {
          "id": "bullseye",
          "kind": "enemy"
        }
      ]
    },
  ],
  "hercules": [
    {
      "slug": "chaos-war",
      "affiliation": ["Gods"],
      "nameEn": "Hercules the Skyfather",
      "nameAr": "هرقل، سيّد الآلهة",
      "image": "/art/hercules-chaos-war.jpg",
      "species": "Olympian",
      "powers": [
        {
          "en": "The power of a whole pantheon in one god",
          "ar": "قوة مجمع آلهة كامل في إله واحد"
        },
        {
          "en": "Grew larger than the Earth",
          "ar": "كبر حتى فاق حجم الأرض"
        },
        {
          "en": "Fought the Chaos King for all existence",
          "ar": "قاتل ملك الفوضى على الوجود كله"
        },
        {
          "en": "Put the destroyed multiverse back",
          "ar": "أعاد الكون المتعدد بعد دماره"
        },
        {
          "en": "Faster than light",
          "ar": "أسرع من الضوء"
        }
      ],
      "origin": {
        "en": "Hercules came back from death with all the power of the skyfathers and only one thing to spend it on. The Chaos King had eaten nearly everything that exists. Hercules held him, threw him into an empty universe, and then used up every drop to rebuild ours. He woke up mortal.",
        "ar": "عاد هرقل من الموت بقوة آباء السماء كلها، ولم يكن أمامه إلا أمر واحد ينفقها فيه. كان ملك الفوضى قد التهم كل شيء تقريبًا. أمسك به هرقل ورماه في كون فارغ، ثم أنفق آخر قطرة ليعيد بناء كوننا. واستيقظ بشرًا فانيًا."
      },
      "titles": [],
      "placement": {
        "below": "chaos-king"
      },
      "related": [
        {
          "id": "chaos-king",
          "kind": "enemy"
        },
        {
          "id": "amadeus-cho",
          "kind": "ally"
        },
        {
          "id": "thor",
          "kind": "ally"
        },
        {
          "id": "silver-surfer",
          "kind": "ally"
        }
      ]
    },
  ],
  "sabretooth": [
    {
      "slug": "age-of-apocalypse",
      "category": "hero",
      "nameEn": "Sabretooth (Age of Apocalypse)",
      "nameAr": "سيبرتوث (عصر أبوكاليبس)",
      "image": "/art/sabretooth-age-of-apocalypse.jpg",
      "species": "Mutant",
      "powers": [
        {
          "en": "Heals from almost any wound",
          "ar": "يتعافى من أي جرح تقريبًا"
        },
        {
          "en": "Claws, fangs and huge strength",
          "ar": "مخالب وأنياب وقوة هائلة"
        },
        {
          "en": "Tracks by scent",
          "ar": "يتعقّب بالرائحة"
        },
        {
          "en": "Hunts beside Wild Child",
          "ar": "يصطاد برفقة وايلد تشايلد"
        }
      ],
      "origin": {
        "en": "Here the monster chose to stop. Sabretooth was one of Apocalypse's first Horsemen, then refused to kill the innocent and was jailed for it. He escaped to the X-Men, raised a little girl called Blink as his daughter, and stood up to Holocaust knowing he would lose.",
        "ar": "هنا اختار الوحش أن يتوقف. كان سيبرتوث من أوائل فرسان أبوكاليبس، ثم رفض قتل الأبرياء فسُجن. هرب إلى الإكس مِن، وربّى طفلة اسمها بلينك كابنته، ووقف في وجه هولوكوست وهو يعلم أنه سيخسر."
      },
      "titles": [],
      "placement": {
        "below": "wolverine"
      },
      "affiliation": [
        "X-Men"
      ],
      "related": [{"id": "blink", "kind": "family"},{"id": "apocalypse", "kind": "enemy"},{"id": "magneto", "kind": "ally"},{"id": "rogue", "kind": "ally"}]
    },
  ],
  "echo": [
    {
      "slug": "phoenix",
      "category": "hero",
      "nameEn": "Echo, the Phoenix",
      "nameAr": "إيكو، العنقاء",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/3/3e/Phoenix_Song_Echo_Vol_1_1_Yu_Variant_Textless.jpg/revision/latest?cb=20221123112336",
      "species": "Enhanced human",
      "powers": [
        {
          "en": "Host of the Phoenix Force",
          "ar": "تحمل قوة العنقاء"
        },
        {
          "en": "Cosmic fire",
          "ar": "نار كونية"
        },
        {
          "en": "Flies between the stars",
          "ar": "تطير بين النجوم"
        },
        {
          "en": "Needs no food or air",
          "ar": "لا تحتاج إلى طعام ولا هواء"
        },
        {
          "en": "Copies any move she sees",
          "ar": "تقلّد أي حركة تراها"
        }
      ],
      "origin": {
        "en": "The Phoenix came back to Earth and made heroes fight for it. Echo lost early and sank into the sea, and it was there that the fire chose her. She rose, took back every piece of the fire, and joined the Avengers.",
        "ar": "عادت العنقاء إلى الأرض وجعلت الأبطال يتقاتلون عليها. خسرت إيكو مبكرًا وغرقت في البحر، وهناك اختارتها النار. صعدت واستعادت كل قبس من النار، وانضمّت إلى المنتقمين."
      },
      "titles": [],
      "placement": {
        "below": "jean-grey"
      },
      "affiliation": [
        "Avengers"
      ],
      "related": [
        {
          "id": "phoenix",
          "kind": "ally"
        },
        {
          "id": "daredevil",
          "kind": "ally"
        },
        {
          "id": "kingpin",
          "kind": "enemy"
        }
      ]
    },
  ],
  /* Kallark himself is the base, as Praetor. Kid Gladiator is his son and
     the 2099 king is another man, so neither is here. */
  "gladiator": [
    {
      "slug": "majestor",
      "nameEn": "Majestor Gladiator",
      "nameAr": "الماجستور غلاديتور",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/8/81/Kallark_%28Earth-616%29_from_War_of_Kings_Who_Will_Rule%3F_Vol_1_1_001.jpg/revision/latest?cb=20150105160205",
      "species": "Strontian",
      "powers": [
        {
          "en": "Ruler of the whole Shi'ar Empire",
          "ar": "حاكم إمبراطورية الشيعار كلها"
        },
        {
          "en": "Knocked out Thanos",
          "ar": "أفقد ثانوس وعيه"
        },
        {
          "en": "Fought Colossus with the power of the Phoenix",
          "ar": "قاتل كولوسوس وهو يحمل قوة العنقاء"
        },
        {
          "en": "Strength with no limit but his own belief",
          "ar": "قوة لا يحدّها إلا إيمانه بنفسه"
        },
        {
          "en": "Heat vision, and faster-than-light flight",
          "ar": "نظرة حارقة وطيران أسرع من الضوء"
        }
      ],
      "origin": {
        "en": "When the War of Kings left the Shi'ar with no ruler, the soldier who had obeyed every throne had to take it. He led the empire for years, and once chose to destroy Earth to save the universe. In the end he handed the crown to young Xandra, a true heir.",
        "ar": "تركت حرب الملوك الشيعار بلا حاكم، فاضطر الجندي الذي أطاع كل من جلس على العرش إلى أن يجلس عليه بنفسه. قاد الإمبراطورية سنوات، وقرر يومًا تدمير الأرض لينقذ الكون. وفي النهاية سلّم التاج إلى الصغيرة زاندرا، وريثته الشرعية."
      },
      "titles": [],
      "placement": {
        "above": "hyperion"
      },
      "affiliation": [
        "Shi'ar"
      ],
      "related": [
        {
          "id": "colossus",
          "kind": "enemy"
        },
        {
          "id": "thanos",
          "kind": "enemy"
        }
      ]
    },
    {
      "slug": "x-men-animated",
      "nameEn": "Gladiator (X-Men '97)",
      "nameAr": "غلاديتور (إكس مِن '97)",
      "image": "/art/gladiator-x-men-97.jpg",
      "species": "Strontian",
      "powers": [
        {
          "en": "Threw Juggernaut into the sea with one hand",
          "ar": "رمى جاغرنوت في البحر بيد واحدة"
        },
        {
          "en": "Unmoved by Juggernaut's blows",
          "ar": "لم تهزّه ضربات جاغرنوت"
        },
        {
          "en": "Heat vision",
          "ar": "نظرة حارقة"
        },
        {
          "en": "Breath like a gale",
          "ar": "أنفاس كالعاصفة"
        },
        {
          "en": "Flies through open space",
          "ar": "يطير في الفضاء المفتوح"
        }
      ],
      "origin": {
        "en": "The Gladiator of the animated series. Emperor D'Ken sent him to Earth to bring back Lilandra and the M'Kraan Crystal. He tossed Juggernaut aside, then met Jean Grey as the Phoenix, who threw him off the planet. He returns in X-Men '97.",
        "ar": "غلاديتور كما ظهر في مسلسل الرسوم المتحركة. أرسله الإمبراطور دكين إلى الأرض ليعيد ليلاندرا وبلورة مكران. أزاح جاغرنوت من طريقه، ثم واجه جين غراي وهي العنقاء، فقذفته خارج الكوكب. ويعود في إكس مِن '97."
      },
      "titles": [
        "x-men-the-animated-series",
        "x-men-97"
      ],
      "placement": {
        "below": "blue-marvel"
      },
      "affiliation": [
        "Shi'ar"
      ],
      "related": [
        {
          "id": "jean-grey",
          "kind": "enemy"
        },
        {
          "id": "juggernaut",
          "kind": "enemy"
        }
      ]
    },
    {
      "slug": "zombie",
      "category": "villain",
      "nameEn": "Zombie Gladiator",
      "nameAr": "غلاديتور الزومبي",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/7/7a/Kallark_%28Earth-2149%29_from_Marvel_Zombies_2_Vol_1_1_001.png/revision/latest?cb=20191207143538",
      "species": "Strontian",
      "powers": [
        {
          "en": "Undead, with a hunger for living flesh",
          "ar": "ميت حيّ يشتهي لحم الأحياء"
        },
        {
          "en": "Keeps his strength after death",
          "ar": "احتفظ بقوته بعد موته"
        },
        {
          "en": "Crossed the universe with the Zombie Galacti",
          "ar": "عبر الكون مع عصبة الزومبي آكلة العوالم"
        },
        {
          "en": "Flight",
          "ar": "الطيران"
        }
      ],
      "origin": {
        "en": "In the Marvel Zombies world the plague reached him forty years after it began. He joined the pack that had eaten most of the universe and came to Earth for its last survivors. Forge held him off long enough for Spider-Man and Luke Cage to blow his head apart.",
        "ar": "في عالم زومبي مارفل وصله الوباء بعد أربعين عامًا من بدايته. انضم إلى العصبة التي التهمت معظم الكون، وجاء معها إلى الأرض طلبًا لآخر الناجين. شغله فورج حتى فجّر سبايدر مان ولوك كيج رأسه."
      },
      "titles": [],
      "placement": {
        "below": "richard-rider"
      },
      "affiliation": [
        "Kind: Zombie"
      ],
      "related": [
        {
          "id": "forge",
          "kind": "enemy"
        },
        {
          "id": "luke-cage",
          "kind": "enemy"
        },
        {
          "id": "spider-man",
          "kind": "enemy"
        }
      ]
    },
    {
      "slug": "old-man-quill",
      "category": "villain",
      "nameEn": "Gladiator of the Universal Church",
      "nameAr": "غلاديتور، قائد الكنيسة الكونية",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/c/c3/Kallark_%28Earth-21923%29_from_Old_Man_Quill_Vol_1_4_001.png/revision/latest?cb=20190417183154",
      "species": "Strontian",
      "powers": [
        {
          "en": "Beat Star-Lord in Hulkbuster armour",
          "ar": "تفوّق على ستار لورد وهو في درع قاهر هالك"
        },
        {
          "en": "Led the hunt that killed Fin Fang Foom",
          "ar": "قاد المطاردة التي قُتل فيها فين فانغ فوم"
        },
        {
          "en": "Superhuman strength, even in old age",
          "ar": "قوة خارقة حتى في شيخوخته"
        },
        {
          "en": "Near-invulnerable body",
          "ar": "جسد شبه منيع"
        },
        {
          "en": "Flight",
          "ar": "الطيران"
        }
      ],
      "origin": {
        "en": "In the future of Old Man Quill, he and his Guard serve the Universal Church of Truth. He hunted an aged Star-Lord across a ruined Earth, was pulled into the timestream with him, and was wiped out there by the Ultimate Nullifier.",
        "ar": "في مستقبل قصة «العجوز كويل» يخدم هو وحرسه كنيسة الحقيقة الكونية. طارد ستار لورد العجوز عبر أرض مدمّرة، ثم سُحب معه إلى مجرى الزمن، وهناك محاه ستار لورد بسلاح المُبطل الأقصى."
      },
      "titles": [],
      "placement": {
        "below": "count-nefaria"
      },
      "affiliation": [],
      "related": [
        {
          "id": "star-lord",
          "kind": "enemy"
        }
      ]
    },
    {
      "slug": "brood",
      "category": "villain",
      "nameEn": "Brood Gladiator",
      "nameAr": "غلاديتور البرود",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/c/ca/Kallark_%28Earth-21798%29_from_Heroes_Reborn_Vol_2_2_001.jpg/revision/latest?cb=20210516001149",
      "species": "Strontian",
      "powers": [
        {
          "en": "Claws, fangs and spines of the Brood",
          "ar": "مخالب البرود وأنيابهم وأشواكهم"
        },
        {
          "en": "Shares one mind with the whole hive",
          "ar": "يشارك الخلية كلها عقلًا واحدًا"
        },
        {
          "en": "Keeps his superhuman strength",
          "ar": "احتفظ بقوته الخارقة"
        },
        {
          "en": "Turned the Shi'ar throneworld into a hive",
          "ar": "حوّل عاصمة الشيعار إلى خلية للبرود"
        },
        {
          "en": "Flight",
          "ar": "الطيران"
        }
      ],
      "origin": {
        "en": "In the Heroes Reborn world he trained a young Hyperion in the Imperial Guard. When Brood parasites overran the Guard, he told Hyperion to seal him in with them. They turned him into one of their own, and Hyperion had to banish his old teacher.",
        "ar": "في عالم Heroes Reborn درّب هايبريون الشاب في الحرس الإمبراطوري. وحين اجتاحت طفيليات البرود الحرس، طلب من هايبريون أن يغلق عليه المكان معها. فحوّلته إلى واحد منها، واضطر هايبريون إلى نفي معلّمه القديم."
      },
      "titles": [],
      "placement": {
        "below": "quasar"
      },
      "affiliation": [],
      "related": [
        {
          "id": "hyperion",
          "kind": "enemy"
        }
      ]
    },
  ],
  /* HYPERION: the base is Marcus Milton, the Avenger. Each of these is a
     different man, so each states his own team. */
  "hyperion": [
    {
      "slug": "king-hyperion",
      "category": "villain",
      "nameEn": "King Hyperion",
      "nameAr": "الملك هايبريون",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/e/e1/Exiles_Vol_1_40_Textless.jpg/revision/latest?cb=20061202183010",
      "species": "Eternal",
      "powers": [
        {
          "en": "Killed every hero of his own Earth",
          "ar": "قتل كل أبطال أرضه"
        },
        {
          "en": "Survived the nuclear war meant to kill him",
          "ar": "نجا من الحرب النووية التي أُشعلت لقتله"
        },
        {
          "en": "Fought two other Hyperions at once",
          "ar": "قاتل نسختين أخريين منه في وقت واحد"
        },
        {
          "en": "Pushed Blue Marvel to his very limits",
          "ar": "دفع بلو مارفل إلى أقصى حدوده"
        },
        {
          "en": "Broke one of Juggernaut's legs",
          "ar": "كسر إحدى ساقي جاغرنوت"
        },
        {
          "en": "Heat vision that makes heads implode",
          "ar": "رؤية حرارية تسحق الرؤوس"
        }
      ],
      "origin": {
        "en": "He set out to rule his Earth, and its people chose nuclear war over serving him. He was the only one left alive, king of a dead planet, until he was let loose on other realities to conquer them instead. Blue Marvel finally brought him down.",
        "ar": "أراد أن يحكم أرضه، فاختار أهلها حربًا نووية على خدمته. بقي الناجي الوحيد، ملكًا على كوكب ميت، إلى أن أُطلق على عوالم أخرى فراح يغزوها. وفي النهاية أسقطه بلو مارفل."
      },
      "titles": [],
      "placement": {
        "below": "beta-ray-bill"
      },
      "affiliation": [],
      "related": [
        {
          "id": "blue-marvel",
          "kind": "enemy"
        },
        {
          "id": "juggernaut",
          "kind": "enemy"
        }
      ]
    },
    {
      "slug": "mark-milton",
      "nameEn": "Hyperion (Mark Milton)",
      "nameAr": "هايبريون (مارك ميلتون)",
      "image": "/art/hyperion-mark-milton.jpg",
      "species": "Eternal",
      "powers": [
        {
          "en": "Nearly a match for Thor and Gladiator",
          "ar": "يكاد يضاهي ثور وغلاديتور"
        },
        {
          "en": "Flies at 17,000 miles an hour",
          "ar": "يطير بسرعة 27 ألف كيلومتر في الساعة"
        },
        {
          "en": "Shrugs off blows from Thor's hammer",
          "ar": "يتحمل ضربات مطرقة ثور"
        },
        {
          "en": "Atomic vision, fed by cosmic radiation",
          "ar": "رؤية ذرية يغذّيها الإشعاع الكوني"
        },
        {
          "en": "Healed his own blindness with that energy",
          "ar": "شفى نفسه من العمى بتلك الطاقة"
        },
        {
          "en": "Leads the Squadron Supreme",
          "ar": "يقود السرب الأعلى"
        }
      ],
      "origin": {
        "en": "The original, from Earth-712: an Eternal raised by an ordinary family, and leader of the Squadron Supreme. He tried to end war, crime and hunger by taking over the world, and stopped only when it cost the life of his best friend, Nighthawk.",
        "ar": "الأصلي، من الأرض-712: أزليّ ربّته عائلة عادية، وقائد السرب الأعلى. حاول إنهاء الحروب والجريمة والجوع بالسيطرة على العالم، ولم يتوقف إلا حين كلّفه ذلك حياة أعز أصدقائه، نايتهوك."
      },
      "titles": [],
      "placement": {
        "below": "the-champion"
      },
      "affiliation": [
        "Squadron Supreme"
      ],
      "related": [
        {
          "id": "quasar",
          "kind": "ally"
        },
        {
          "id": "thor",
          "kind": "ally"
        }
      ]
    },
    {
      "slug": "supreme-power",
      "category": "antihero",
      "nameEn": "Hyperion (Supreme Power)",
      "nameAr": "هايبريون (القوة العليا)",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/2/2b/Supreme_Power_Hyperion_Vol_1_1_Textless.jpg/revision/latest?cb=20070425071431",
      "species": "Alien",
      "powers": [
        {
          "en": "Survived a nuclear blast at ground zero",
          "ar": "نجا من انفجار نووي في مركزه"
        },
        {
          "en": "Took Thor's hammer from him mid-fight",
          "ar": "انتزع مطرقة ثور منه في أثناء القتال"
        },
        {
          "en": "Flash vision that turns matter to vapour",
          "ar": "رؤية وامضة تحوّل المادة إلى بخار"
        },
        {
          "en": "Broke through the Invisible Woman's shields",
          "ar": "اخترق دروع المرأة الخفية"
        },
        {
          "en": "Hears sounds from other countries",
          "ar": "يسمع أصواتًا من بلدان أخرى"
        }
      ],
      "origin": {
        "en": "A baby from a crashed ship, taken by the American government and raised by actors in a sealed house to be its weapon. When he learned that his whole childhood was staged, he told his makers that mankind would now live by his rules.",
        "ar": "رضيع من سفينة محطّمة، أخذته الحكومة الأمريكية وربّاه ممثلون في بيت مغلق ليكون سلاحها. وحين عرف أن طفولته كلها كانت تمثيلًا، أبلغ صانعيه أن البشر سيعيشون من الآن وفق قواعده."
      },
      "titles": [],
      "placement": {
        "below": "hyperion"
      },
      "affiliation": [
        "Squadron Supreme"
      ],
      "related": []
    },
    {
      "slug": "squadron-sinister",
      "category": "villain",
      "nameEn": "Hyperion of the Squadron Sinister",
      "nameAr": "هايبريون من السرب الشرير",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/7/70/Hyperion_%28Grandmaster%27s_Creation%29_%28Earth-616%29_from_Official_Handbook_of_the_Marvel_Universe_Vol_1_5_0001.jpg/revision/latest?cb=20260302110944",
      "species": "Artificial being",
      "powers": [
        {
          "en": "Nearly as strong as the Hyperion he copies",
          "ar": "يكاد يعادل قوة هايبريون الذي نُسخ عنه"
        },
        {
          "en": "Fought Thor and the Defenders",
          "ar": "قاتل ثور والمدافعين"
        },
        {
          "en": "Atomic vision and flight",
          "ar": "رؤية ذرية وقدرة على الطيران"
        },
        {
          "en": "Took the real Hyperion's place unnoticed",
          "ar": "حلّ محل هايبريون الحقيقي دون أن يلاحظه أحد"
        },
        {
          "en": "A body of matter from outside reality",
          "ar": "جسد من مادة آتية من خارج الواقع"
        }
      ],
      "origin": {
        "en": "The Grandmaster liked the Squadron Supreme so much that he built his own evil set. This Hyperion was made with false memories of a lost homeworld that never existed. He died in a fist fight with the original.",
        "ar": "أُعجب الغراند ماستر بالسرب الأعلى فصنع نسخته الشريرة منه. صُنع هذا الهايبريون بذكريات زائفة عن كوكب ضائع لم يوجد قط، ومات في عراك بالأيدي مع الأصلي."
      },
      "titles": [],
      "placement": {
        "below": "richard-rider"
      },
      "affiliation": [],
      "related": [
        {
          "id": "grandmaster",
          "kind": "ally"
        },
        {
          "id": "thor",
          "kind": "enemy"
        }
      ]
    },
    {
      "slug": "squadron-supreme-of-america",
      "nameEn": "Hyperion of the Squadron Supreme of America",
      "nameAr": "هايبريون من السرب الأعلى الأمريكي",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/8/8a/Mark_Milton_%28Mephisto%27s_Simulacrum%29_%28Earth-616%29_from_Avengers_Vol_8_18_002.jpg/revision/latest?cb=20200316040903",
      "species": "Artificial being",
      "powers": [
        {
          "en": "Flies at almost the speed of light",
          "ar": "يطير بسرعة تقارب سرعة الضوء"
        },
        {
          "en": "A body that is nearly indestructible",
          "ar": "جسد يكاد لا يُدمَّر"
        },
        {
          "en": "Beat Frost Giants and fought Namor",
          "ar": "هزم عمالقة الصقيع وقاتل نيمور"
        },
        {
          "en": "Freezing breath and optic blasts",
          "ar": "نَفَس مجمّد وأشعة من عينيه"
        },
        {
          "en": "Briefly carried a share of the Phoenix",
          "ar": "حمل لفترة وجيزة نصيبًا من قوة العنقاء"
        }
      ],
      "origin": {
        "en": "Mephisto created him and Agent Coulson programmed him to be America's answer to the Avengers. By day he taught history at a high school. When he found out what he was, he broke free and became the hero of a ruined Earth.",
        "ar": "صنعه مفيستو وبرمجه العميل كولسون ليكون ردّ أمريكا على المنتقمين. كان في النهار يدرّس التاريخ في مدرسة ثانوية. وحين اكتشف حقيقته تحرّر منهما، وصار بطلًا لأرض مدمَّرة."
      },
      "titles": [],
      "placement": {
        "below": "quasar"
      },
      "affiliation": [
        "Squadron Supreme"
      ],
      "related": [
        {
          "id": "mephisto",
          "kind": "enemy"
        },
        {
          "id": "namor",
          "kind": "enemy"
        }
      ]
    },
  ],
  /* QUASAR: the base is Wendell in the modern suit. Phyla-Vell's turn as
     Quasar is on her own page, so it is not repeated here. */
  "quasar": [
    {
      "slug": "avril-kincaid",
      "nameEn": "Quasar (Avril Kincaid)",
      "nameAr": "كوازار (أفريل كينكيد)",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/f/fe/Avril_Kincaid_%28Earth-616%29_from_Guardians_of_the_Galaxy_Vol_7_13_002.jpg/revision/latest?cb=20210829164744",
      "species": "Enhanced human",
      "powers": [
        {
          "en": "The Quantum Bands, handed on by Wendell",
          "ar": "أساور الكم، سلّمها إليها ويندل"
        },
        {
          "en": "One blast outdid five heroes, Thor included",
          "ar": "دفقة منها فاقت خمسة أبطال، بينهم ثور"
        },
        {
          "en": "Broke the shield that sealed off the Earth",
          "ar": "حطّمت الدرع الذي عزل الأرض"
        },
        {
          "en": "Sees events across the globe, and in space",
          "ar": "ترى ما يحدث عبر العالم وفي الفضاء"
        },
        {
          "en": "Trades places with Wendell by striking bands",
          "ar": "تتبادل المكان مع ويندل بضرب الأساور"
        }
      ],
      "origin": {
        "en": "A S.H.I.E.L.D. agent at Pleasant Hill who went looking for a weapon during a prison break and was given the Quantum Bands by Wendell Vaughn himself. He trained her as the new Quasar, and she nearly died freeing the Earth from Hydra's shield.",
        "ar": "عميلة في شيلد ببلدة بليزنت هيل، بحثت عن سلاح وسط تمرّد السجناء فسلّمها ويندل فون بنفسه أساور الكم. درّبها لتكون كوازار الجديدة، وكادت تموت وهي تحرّر الأرض من درع هايدرا."
      },
      "titles": [],
      "placement": {
        "above": "richard-rider"
      },
      "affiliation": [
        "S.H.I.E.L.D.",
        "Protectors of the Universe",
        "Guardians of the Galaxy"
      ],
      "related": [
        {
          "id": "captain-marvel",
          "kind": "ally"
        },
        {
          "id": "richard-rider",
          "kind": "ally"
        }
      ]
    },
    {
      "slug": "avatar-of-infinity",
      "nameEn": "Quasar, Avatar of Infinity",
      "nameAr": "كوازار، أفاتار اللانهاية",
      "image": "/art/quasar-infinity.jpg",
      "species": "Cosmic entity",
      "powers": [
        {
          "en": "Infinity itself fights through him",
          "ar": "اللانهاية نفسها تقاتل من خلاله"
        },
        {
          "en": "Matched Oblivion's avatar blow for blow",
          "ar": "عادل أفاتار العدم ضربة بضربة"
        },
        {
          "en": "Stopped the whole universe from collapsing",
          "ar": "أوقف انهيار الكون بأكمله"
        },
        {
          "en": "Cosmic awareness, taken from Eon",
          "ar": "وعي كوني انتقل إليه من إيون"
        },
        {
          "en": "Pure energy, after his body was killed",
          "ar": "طاقة خالصة، بعد أن قُتل جسده"
        }
      ],
      "origin": {
        "en": "Maelstrom cut off his arms, killed him and took the Quantum Bands. Wendell came back as pure energy, chosen by Infinity to stop Maelstrom from crushing the universe into a single point. He won, and was given his life back.",
        "ar": "قطع مايلستروم ذراعيه وقتله واستولى على أساور الكم. فعاد ويندل طاقةً خالصة، واختارته اللانهاية ليمنع مايلستروم من سحق الكون في نقطة واحدة. انتصر، فأُعيدت إليه حياته."
      },
      "titles": [],
      "placement": {
        "below": "mad-jim-jaspers"
      },
      "affiliation": [
        "Protectors of the Universe"
      ],
      "related": [
        {
          "id": "infinity",
          "kind": "ally"
        },
        {
          "id": "eon",
          "kind": "ally"
        },
        {
          "id": "oblivion",
          "kind": "enemy"
        }
      ]
    },
    {
      "slug": "marvel-man",
      "nameEn": "Marvel Man (Wendell Vaughn)",
      "nameAr": "مارفل مان (ويندل فون)",
      "image": "/art/quasar-marvel-man.jpg",
      "species": "Enhanced human",
      "powers": [
        {
          "en": "The Quantum Bands, barely understood yet",
          "ar": "أساور الكم، ولم يفهمها جيدًا بعد"
        },
        {
          "en": "Beat back an A.I.M. raid on his first try",
          "ar": "صدّ غارة لمنظمة إيم من المحاولة الأولى"
        },
        {
          "en": "Fought the raging Hulk, twice",
          "ar": "واجه هالك الهائج مرتين"
        },
        {
          "en": "Flies, and shapes light into weapons",
          "ar": "يطير ويشكّل الضوء أسلحة"
        },
        {
          "en": "No killer instinct, and that kept him alive",
          "ar": "بلا غريزة قتل، وهذا ما أبقاه حيًا"
        }
      ],
      "origin": {
        "en": "The guard who put on the Quantum Bands to keep A.I.M. from stealing them. S.H.I.E.L.D. made him one of its super-agents beside Captain America, first as Marvel Boy and then as Marvel Man, before he settled on Quasar.",
        "ar": "الحارس الذي ارتدى أساور الكم كي لا تسرقها منظمة إيم. ضمّته شيلد إلى عملائها الخارقين إلى جانب كابتن أمريكا، باسم مارفل بوي أولًا ثم مارفل مان، قبل أن يستقر على اسم كوازار."
      },
      "titles": [],
      "placement": {
        "below": "sam-alexander"
      },
      "affiliation": [
        "S.H.I.E.L.D."
      ],
      "related": [
        {
          "id": "captain-america",
          "kind": "ally"
        },
        {
          "id": "hulk",
          "kind": "enemy"
        }
      ]
    },
    {
      "slug": "quantum-energy",
      "nameEn": "Quasar, Living Quantum Energy",
      "nameAr": "كوازار، طاقة كمّية حيّة",
      "image": "/art/quasar-quantum.jpg",
      "species": "Enhanced human",
      "powers": [
        {
          "en": "No body left: a mind made of quantum energy",
          "ar": "بلا جسد: عقل من طاقة كمّية"
        },
        {
          "en": "Drove a Skrull task force off with Nova",
          "ar": "صدّ قوة من السكرول برفقة نوفا"
        },
        {
          "en": "Felt the bands' call from across existence",
          "ar": "شعر بنداء الأساور من أقصى الوجود"
        },
        {
          "en": "Sealed Annihilus' taint out of the bands",
          "ar": "عزل فساد أنيهيلَس عن الأساور"
        },
        {
          "en": "At first, had to recharge inside a flask",
          "ar": "احتاج في البداية إلى الشحن داخل قارورة"
        }
      ],
      "origin": {
        "en": "Annihilus burned his body away and took the Quantum Bands, but his mind escaped as it happened. Scientists caught it as strange radiation, and he returned as living energy until crossing the Fault gave him a body again.",
        "ar": "أحرق أنيهيلَس جسده وأخذ أساور الكم، لكن عقله أفلت في اللحظة نفسها. التقطه العلماء على هيئة إشعاع غريب، فعاد طاقةً حيّة، إلى أن منحه عبور الصدع جسدًا من جديد."
      },
      "titles": [],
      "placement": {
        "below": "richard-rider"
      },
      "affiliation": [
        "Protectors of the Universe"
      ],
      "related": [
        {
          "id": "richard-rider",
          "kind": "ally"
        },
        {
          "id": "phyla-vell",
          "kind": "ally"
        },
        {
          "id": "annihilus",
          "kind": "enemy"
        }
      ]
    },
  ],
  /* BLUE MARVEL: the base is the Ultimates-era Adam. His other Earths are
     one-panel appearances, so they are left out. */
  "blue-marvel": [
    {
      "slug": "mighty-avengers",
      "affiliation": ["Avengers"],
      "nameEn": "Blue Marvel of the Mighty Avengers",
      "nameAr": "بلو مارفل مع المنتقمين الأشدّاء",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/9/93/Adam_Brashear_%28Earth-616%29_from_Captain_America_and_the_Mighty_Avengers_Vol_1_2.jpg/revision/latest?cb=20141128172037",
      "species": "Enhanced human",
      "powers": [
        {
          "en": "Flew straight through Shuma-Gorath's head",
          "ar": "اخترق رأس شوما غوراث طائرًا"
        },
        {
          "en": "Rebuilt Spectrum's body particle by particle",
          "ar": "أعاد بناء جسد سبكتروم جسيمًا بعد جسيم"
        },
        {
          "en": "Fires antimatter from his hands and eyes",
          "ar": "يطلق المادة المضادة من يديه وعينيه"
        },
        {
          "en": "Runs a science base on the ocean floor",
          "ar": "يدير قاعدة علمية في قاع المحيط"
        },
        {
          "en": "Breathes and fights in open space",
          "ar": "يتنفس ويقاتل في الفضاء المفتوح"
        }
      ],
      "origin": {
        "en": "After decades as a quiet physics professor, he put a costume back on, this time with his face showing. He joined Luke Cage's Mighty Avengers in 2013, saved Spectrum's life, and brought back the son he had lost to the Neutral Zone.",
        "ar": "بعد عقود قضاها أستاذًا هادئًا للفيزياء، عاد إلى الزي، ووجهه مكشوف هذه المرة. انضم عام 2013 إلى فريق لوك كيج، المنتقمين الأشدّاء، وأنقذ حياة سبكتروم، وأعاد ابنه الذي فقده في المنطقة المحايدة."
      },
      "titles": [],
      "placement": {
        "above": "blue-marvel"
      },
      "related": [
        {
          "id": "monica-rambeau",
          "kind": "ally"
        },
        {
          "id": "luke-cage",
          "kind": "ally"
        },
        {
          "id": "she-hulk",
          "kind": "ally"
        }
      ]
    },
    {
      "slug": "1962",
      "nameEn": "Blue Marvel (1962)",
      "nameAr": "بلو مارفل (1962)",
      "image": "/art/blue-marvel-1962.jpg",
      "species": "Enhanced human",
      "powers": [
        {
          "en": "Took a hydrogen bomb in his hands, unhurt",
          "ar": "انفجرت قنبلة هيدروجينية بين يديه ولم يتأذَّ"
        },
        {
          "en": "Lifted the aircraft carrier Enterprise",
          "ar": "رفع حاملة الطائرات إنتربرايز"
        },
        {
          "en": "Moved a meteor the size of Arkansas",
          "ar": "أزاح نيزكًا بحجم ولاية أركنساس"
        },
        {
          "en": "Beat an alien armada by himself",
          "ar": "هزم أسطولًا فضائيًا وحده"
        },
        {
          "en": "A full mask, because of what it hid",
          "ar": "قناع كامل، بسبب ما كان يخفيه"
        }
      ],
      "origin": {
        "en": "America's greatest hero of the early sixties wore a mask that hid his whole face. When it broke in battle, the country saw that he was black. President Kennedy gave him the Medal of Freedom and asked him to stop. He agreed, and left the medal on the Moon.",
        "ar": "كان أعظم أبطال أمريكا في مطلع الستينيات يرتدي قناعًا يخفي وجهه كله. وحين تحطّم في إحدى المعارك، رأت البلاد أنه أسود. منحه الرئيس كينيدي وسام الحرية وطلب منه أن يتوقف. وافق، وترك الوسام على القمر."
      },
      "titles": [],
      "placement": {
        "above": "quasar"
      },
      "affiliation": [],
      "related": []
    },
  ],
  /* MARIA: the base is Earth-838's Captain Marvel. The pilot is the main
     Earth's Maria, and Binary keeps her own page. */
  "captain-marvel-maria": [
    {
      "slug": "binary",
      "existing": "binary"
    },
    {
      "slug": "pilot",
      "nameEn": "Maria Rambeau",
      "nameAr": "ماريا رامبو",
      "image": "https://static.wikia.nocookie.net/marvelcinematicuniverse/images/2/27/Maria_Rambeau_Infobox.jpg/revision/latest?cb=20231025002315",
      "species": "Human",
      "powers": [
        {
          "en": "Air Force pilot, call sign Photon",
          "ar": "طيّارة في سلاح الجو، نداؤها فوتون"
        },
        {
          "en": "Outflew and shot down the Kree Minn-Erva",
          "ar": "تفوّقت على مين-إيرفا الكري وأسقطتها"
        },
        {
          "en": "Flew a jet into orbit to reach a hidden lab",
          "ar": "قادت طائرة إلى المدار نحو مختبر مخفي"
        },
        {
          "en": "Founded S.W.O.R.D. and ran it",
          "ar": "أسّست منظمة سورد وأدارتها"
        },
        {
          "en": "No powers at all",
          "ar": "بلا أي قوى خارقة"
        }
      ],
      "origin": {
        "en": "Carol Danvers' best friend and Monica's mother. She spent six years believing Carol was dead, then flew beside her against the Kree. She went on to found S.W.O.R.D., and died of cancer while Monica was gone in the Blip.",
        "ar": "أعز صديقات كارول دانفرز ووالدة مونيكا. ظنّت ست سنوات أن كارول ماتت، ثم حلّقت إلى جانبها ضد الكري. أسّست بعدها منظمة سورد، وماتت بالسرطان خلال السنوات الخمس التي اختفت فيها مونيكا."
      },
      "titles": [
        "captain-marvel",
        "secret-invasion-s1"
      ],
      "placement": {
        "below": "maria-hill"
      },
      "affiliation": [],
      "related": [{"id": "captain-marvel", "kind": "ally"},{"id": "monica-rambeau", "kind": "family"},{"id": "nick-fury", "kind": "ally"},{"id": "talos", "kind": "ally"}]
    },
  ],
  /* MONICA: the base is the films' Monica, who has no codename there. Pulsar
     is not a form of its own: a name she picked and hardly used. */
  "monica-rambeau": [
    {
      "slug": "photon",
      "affiliation": ["Avengers"],
      "nameEn": "Photon (Monica Rambeau)",
      "nameAr": "فوتون (مونيكا رامبو)",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/3/35/Monica_Rambeau_Photon_Vol_1_1_Textless.jpg/revision/latest?cb=20220928214953",
      "species": "Enhanced human",
      "powers": [
        {
          "en": "Commands the whole electromagnetic spectrum",
          "ar": "تتحكم بالطيف الكهرومغناطيسي كله"
        },
        {
          "en": "Her emotions alone shook the universe",
          "ar": "مشاعرها وحدها زعزعت استقرار الكون"
        },
        {
          "en": "Flies through space at light speed",
          "ar": "تطير في الفضاء بسرعة الضوء"
        },
        {
          "en": "Phases through walls, or turns invisible",
          "ar": "تعبر الجدران أو تختفي عن الأنظار"
        },
        {
          "en": "Boosts allies' powers like a living battery",
          "ar": "تضاعف قوى حلفائها كبطارية حيّة"
        },
        {
          "en": "Heals the sick with her radiation",
          "ar": "تعالج المرضى بإشعاعها"
        }
      ],
      "origin": {
        "en": "She first took the name in 1996, when Genis-Vell claimed Captain Marvel as his father's, and lost it when he took Photon too. She reclaimed it in 2022, in her own series, where reality was breaking and she turned out to be the cause.",
        "ar": "حملت الاسم أول مرة عام 1996 حين طالب جينيس-فيل بلقب كابتن مارفل إرثًا من والده، ثم خسرته حين أخذ اسم فوتون أيضًا. واستعادته عام 2022 في سلسلتها الخاصة، حيث كان الواقع يتصدّع واتضح أنها هي السبب."
      },
      "titles": [],
      "placement": {
        "below": "stryfe"
      },
      "related": [
        {
          "id": "captain-marvel",
          "kind": "family"
        },
        {
          "id": "blue-marvel",
          "kind": "ally"
        },
        {
          "id": "doctor-strange",
          "kind": "ally"
        }
      ]
    },
    {
      "slug": "spectrum",
      "affiliation": ["Avengers"],
      "nameEn": "Spectrum (Monica Rambeau)",
      "nameAr": "سبكتروم (مونيكا رامبو)",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/3/36/Monica_Rambeau_%28Earth-616%29_from_Mighty_Avengers_Vol_2_1_cover_001.jpg/revision/latest?cb=20200324082735",
      "species": "Enhanced human",
      "powers": [
        {
          "en": "Immortal: a being made of living light",
          "ar": "خالدة: كائن من ضوء حيّ"
        },
        {
          "en": "Drove Shuma-Gorath out of our world",
          "ar": "طردت شوما غوراث من عالمنا"
        },
        {
          "en": "Strong enough to destroy an entire Earth",
          "ar": "قوية بما يكفي لتدمير أرض بأكملها"
        },
        {
          "en": "Helped turn Galactus into a bringer of life",
          "ar": "ساعدت في تحويل جالاكتوس إلى واهب للحياة"
        },
        {
          "en": "Shrinks to a dust mote or towers over streets",
          "ar": "تصغر حتى ذرة غبار، أو تعلو فوق الشوارع"
        },
        {
          "en": "Splits into many copies made of light",
          "ar": "تنقسم إلى نسخ كثيرة من الضوء"
        }
      ],
      "origin": {
        "en": "Proxima Midnight's spear infected her with anti-photons. Blue Marvel flooded her body with light to save her, and it left her far stronger, and no longer quite human. As Spectrum she served with the Mighty Avengers and the Ultimates, until she burned that power out against the goddess Nyx.",
        "ar": "أصابها رمح بروكسيما ميدنايت بعدوى من الفوتونات المضادة. أنقذها بلو مارفل بغمر جسدها بالضوء، فخرجت أقوى بكثير، ولم تعد بشرية تمامًا. خدمت باسم سبكتروم مع المنتقمين الأشدّاء والألتيميتس، حتى استنفدت تلك القوة أمام الإلهة نيكس."
      },
      "titles": [],
      "placement": {
        "below": "the-champion"
      },
      "related": [
        {
          "id": "blue-marvel",
          "kind": "ally"
        },
        {
          "id": "luke-cage",
          "kind": "ally"
        },
        {
          "id": "blade",
          "kind": "ally"
        },
        {
          "id": "proxima-midnight",
          "kind": "enemy"
        },
        {
          "id": "shuma-gorath",
          "kind": "enemy"
        }
      ]
    },
    {
      "slug": "captain-marvel",
      "affiliation": ["Avengers"],
      "nameEn": "Captain Marvel (Monica Rambeau)",
      "nameAr": "كابتن مارفل (مونيكا رامبو)",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/3/36/Captain_Marvel_Vol_2_1_Textless.jpg/revision/latest?cb=20210413180700",
      "species": "Enhanced human",
      "powers": [
        {
          "en": "Turns into any energy: light, X-rays, lightning",
          "ar": "تتحوّل إلى أي طاقة: ضوء وأشعة سينية وبرق"
        },
        {
          "en": "Flies at light speed, even through space",
          "ar": "تطير بسرعة الضوء، حتى عبر الفضاء"
        },
        {
          "en": "Leads the Avengers",
          "ar": "تقود المنتقمين"
        },
        {
          "en": "Took down Blackout and Moonstone",
          "ar": "هزمت بلاك آوت ومونستون"
        },
        {
          "en": "Fools enemies with a hologram of herself",
          "ar": "تخدع أعداءها بصورة مجسّمة لنفسها"
        },
        {
          "en": "Darkforce can trap her",
          "ar": "يمكن لقوة الظلام أن تحبسها"
        }
      ],
      "origin": {
        "en": "A New Orleans harbour patrol lieutenant who was passed over for captain. She smashed an energy weapon with her bare hands, took in what it released, and the press named her Captain Marvel in 1982. The Avengers trained her, and later chose her to lead them.",
        "ar": "ملازم في دورية ميناء نيو أورلينز حُرمت من رتبة كابتن. حطّمت سلاح طاقة بيديها فامتصت ما انطلق منه، وأطلقت عليها الصحافة اسم كابتن مارفل عام 1982. درّبها المنتقمون، ثم اختاروها لقيادتهم."
      },
      "titles": [],
      "placement": {
        "below": "captain-marvel-maria"
      },
      "related": [
        {
          "id": "janet-van-dyne",
          "kind": "ally"
        },
        {
          "id": "starfox",
          "kind": "ally"
        },
        {
          "id": "thor",
          "kind": "ally"
        }
      ]
    },
    {
      "slug": "nextwave",
      "affiliation": [],
      "nameEn": "Monica Rambeau of Nextwave",
      "nameAr": "مونيكا رامبو من نكستويف",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/7/78/Monica_Rambeau_%28Earth-616%29_from_Nextwave_Vol_1_12_001.jpg/revision/latest?cb=20211022202057",
      "species": "Enhanced human",
      "powers": [
        {
          "en": "Becomes any energy, and has lost her patience",
          "ar": "تتحوّل إلى أي طاقة، وقد نفد صبرها"
        },
        {
          "en": "An ultraviolet burst that drops a whole squad",
          "ar": "دفقة فوق بنفسجية تُسقط فرقة كاملة"
        },
        {
          "en": "Leads a team of misfits against a corporation",
          "ar": "تقود فريقًا من غريبي الأطوار ضد شركة"
        },
        {
          "en": "Helped kill the giant dragon Fin Fang Foom",
          "ar": "شاركت في قتل التنين العملاق فين فانغ فوم"
        },
        {
          "en": "Brings up leading the Avengers, constantly",
          "ar": "تذكّر الجميع دائمًا بأنها قادت المنتقمين"
        }
      ],
      "origin": {
        "en": "Hired to lead an anti-terror squad, she found that the terrorists were paying for it. She stole the team and went after the Beyond Corporation instead, in a long coat and with no codename at all.",
        "ar": "استُؤجرت لقيادة فرقة لمكافحة الإرهاب، ثم اكتشفت أن الإرهابيين هم من يموّلونها. فأخذت الفريق وانقلبت على شركة بيوند، بمعطف طويل وبلا أي اسم مستعار."
      },
      "titles": [],
      "placement": {
        "below": "monica-rambeau"
      },
      "related": [
        {
          "id": "elsa-bloodstone",
          "kind": "ally"
        }
      ]
    },
  ],
  /* HOWARD: his comics forms carry no team. His Avengers label is the films'
     alone, and comics Howard never served. Venom the Duck is not here: a game
     creation made from Howard and Venom, not a form of him. */
  "howard-the-duck": [
    {
      "slug": "film-1986",
      "nameEn": "Howard the Duck (1986 film)",
      "nameAr": "هوارد البطة (فيلم 1986)",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/7/74/Howard_Duck_%28Earth-58470%29_from_Howard_the_Duck_%28film%29_002.jpg/revision/latest?cb=20201028034014",
      "species": "Uplifted animal",
      "powers": [
        {
          "en": "Quack-Fu, enough to beat a gang of thugs",
          "ar": "كواك-فو يكفي لهزيمة عصابة من البلطجية"
        },
        {
          "en": "Destroyed a Dark Overlord with a disintegrator",
          "ar": "أباد أحد سادة الظلام بسلاح تفكيك"
        },
        {
          "en": "Flew an ultralight aircraft to the rescue",
          "ar": "قاد طائرة شراعية خفيفة لإنقاذ صديقته"
        },
        {
          "en": "Manages a rock band, and plays guitar on stage",
          "ar": "يدير فرقة روك ويعزف الغيتار على المسرح"
        },
        {
          "en": "No powers at all, only nerve and a sharp tongue",
          "ar": "بلا قوى خارقة، سوى الجرأة ولسان لاذع"
        }
      ],
      "origin": {
        "en": "A laser experiment pulled him off Duckworld and dropped him in Cleveland, where he met the singer Beverly Switzler. When the same laser brought a Dark Overlord to Earth, he destroyed the machine to stop more of them, and with it his only way home.",
        "ar": "انتزعته تجربة ليزر من عالم البط وألقته في كليفلاند، حيث التقى المغنية بيفرلي سويتزلر. وحين جلب الليزر نفسه أحد سادة الظلام إلى الأرض، دمّر الآلة ليمنع قدوم غيره، ودمّر معها طريقه الوحيد إلى موطنه."
      },
      "titles": [
        "howard-the-duck"
      ],
      "placement": {
        "below": "howard-the-duck"
      },
      "affiliation": [],
      "related": []
    },
    {
      "slug": "zombie",
      "category": "villain",
      "nameEn": "Zombie Howard",
      "nameAr": "هوارد الزومبي",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/e/e3/Howard_the_Duck_from_Marvel_Snap_015.jpg/revision/latest?cb=20261105233810",
      "species": "Uplifted animal",
      "powers": [
        {
          "en": "Undead, with a hunger for brains",
          "ar": "ميت حيّ يشتهي الأدمغة"
        },
        {
          "en": "Bit the top off a man's head in one go",
          "ar": "قضم أعلى رأس رجل بعضّة واحدة"
        },
        {
          "en": "Cut in half, and still kept coming",
          "ar": "شُطر نصفين وظلّ يهاجم"
        },
        {
          "en": "Sneaks up on his prey unheard",
          "ar": "يتسلل إلى فريسته دون أن تسمعه"
        }
      ],
      "origin": {
        "en": "In the Marvel Zombies world the plague reached Howard too. He ate that world's Ash Williams, went for Dazzler, and was cut in two for it. The Scarlet Witch froze what was left, and it shattered.",
        "ar": "في عالم زومبي مارفل وصل الوباء إلى هوارد أيضًا. التهم آش ويليامز ذلك العالم، ثم هاجم دازلر فشُطر نصفين. وجمّدت سكارليت ويتش ما بقي منه فتحطّم."
      },
      "titles": [],
      "placement": {
        "above": "peggy-carter"
      },
      "affiliation": [
        "Kind: Zombie"
      ],
      "related": [
        {
          "id": "scarlet-witch",
          "kind": "enemy"
        },
        {
          "id": "dazzler",
          "kind": "enemy"
        }
      ]
    },
    {
      "slug": "iron-duck",
      "nameEn": "Iron Duck",
      "nameAr": "البطة الحديدية",
      "image": "/art/iron-duck.jpg",
      "species": "Uplifted animal",
      "powers": [
        {
          "en": "Armour that makes him stronger and tougher",
          "ar": "درع تزيده قوة وصلابة"
        },
        {
          "en": "Flamethrowers in both arms",
          "ar": "قاذف لهب في كل ذراع"
        },
        {
          "en": "Springs in his boots clear a one-storey building",
          "ar": "نوابض في حذائه تقفز به فوق مبنى من طابق"
        },
        {
          "en": "Resisted Doctor Bong's paralysing bell",
          "ar": "صمد أمام جرس الدكتور بونغ الذي يشلّ الجميع"
        },
        {
          "en": "A searchlight on his chest",
          "ar": "كشّاف ضوئي على صدره"
        }
      ],
      "origin": {
        "en": "To face Doctor Bong, Howard needed help, and got it from Claude Starkowski, a veteran convinced that he had built Iron Man's armour. The suit he made for Howard was scrap-yard work, and it held.",
        "ar": "احتاج هوارد إلى عون في مواجهة الدكتور بونغ، فوجده لدى كلود ستاركوفسكي، وهو محارب قديم مقتنع بأنه صانع درع آيرون مان. صنع له درعًا من الخردة، وصمدت."
      },
      "titles": [],
      "placement": {
        "below": "kate-bishop"
      },
      "affiliation": [],
      "related": [
        {
          "id": "man-thing",
          "kind": "ally"
        },
        {
          "id": "she-hulk",
          "kind": "ally"
        }
      ]
    },
    {
      "slug": "mouse",
      "nameEn": "Howard the Mouse",
      "nameAr": "هوارد الفأر",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/3/36/Howard_the_Duck_Vol_3_1_Textless.jpg/revision/latest?cb=20251112141639",
      "species": "Uplifted animal",
      "powers": [
        {
          "en": "A mouse's body, and the same foul temper",
          "ar": "جسد فأر، والطبع الحاد نفسه"
        },
        {
          "en": "His shape kept slipping from animal to animal",
          "ar": "ظلّ شكله يتبدّل من حيوان إلى آخر"
        },
        {
          "en": "Banished a false god with Freud's cigar",
          "ar": "طرد إلهًا زائفًا بسيجار فرويد"
        },
        {
          "en": "Went to Hell, and talked his way out",
          "ar": "ذهب إلى الجحيم وخرج منه بالكلام"
        }
      ],
      "origin": {
        "en": "Doctor Bong's machine turned Howard into a mouse, in a 2002 series that was mocking Disney, who had once objected to how he looked. The change never held steady, and he ran through other bodies before settling back into the mouse.",
        "ar": "حوّلته آلة الدكتور بونغ إلى فأر في سلسلة صدرت عام 2002 تسخر من ديزني التي اعترضت يومًا على شكله. لم يستقر التحوّل، فمرّ بأجساد أخرى قبل أن يعود إلى هيئة الفأر."
      },
      "titles": [],
      "placement": {
        "below": "zemo"
      },
      "affiliation": [],
      "related": []
    },
  ],
  "adam-warlock": [
    {
      "slug": "magus",
      "affiliation": [
        "Magic"
      ],
      "category": "villain",
      "nameEn": "Magus",
      "nameAr": "الماغوس",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/9/95/Magus_%28Earth-7528%29_from_Guardians_of_the_Galaxy_Vol_2_19_001.jpg/revision/latest?cb=20100402202059",
      "species": "Artificial being",
      "powers": [
        {
          "en": "Ruled a church that crushed billions",
          "ar": "حكم كنيسة سحقت المليارات"
        },
        {
          "en": "Strength enough to beat Thanos by hand",
          "ar": "قوة تكفي لهزيمة ثانوس بيديه"
        },
        {
          "en": "Quantum magic: time, portals, lightning",
          "ar": "سحر كمّي: زمن وبوابات وبرق"
        },
        {
          "en": "Mind-controlled 30% of Earth at once",
          "ar": "سيطر على عقول 30% من سكان الأرض"
        },
        {
          "en": "An army of dark twins of Earth's heroes",
          "ar": "جيش من توائم مظلمة لأبطال الأرض"
        },
        {
          "en": "Wore the Infinity Gauntlet, and lost it",
          "ar": "ارتدى قفاز اللانهاية ثم خسره"
        }
      ],
      "origin": {
        "en": "Adam's own future: a version of him driven mad, who travelled back in time to found the Universal Church of Truth and worship himself. Adam arranged his own death to stop him, and the Magus has kept finding ways back.",
        "ar": "مستقبل آدم نفسه: نسخة منه أصابها الجنون، عادت عبر الزمن لتؤسّس الكنيسة العالمية للحقيقة وتعبد ذاتها. دبّر آدم موته بنفسه ليوقفها، لكن الماغوس ظلّ يجد طريق العودة."
      },
      "related": [
        {"id": "adam-warlock", "kind": "variant"},
        {"id": "thanos", "kind": "enemy"},
        {"id": "gamora", "kind": "enemy"}
      ],
      "titles": [],
      "placement": {
        "above": "thanos"
      }
    },
    {
      "slug": "infinity-gauntlet",
      "affiliation": [],
      "nameEn": "Adam Warlock with the Infinity Gauntlet",
      "nameAr": "آدم وارلوك بقفاز اللانهاية",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/d/de/Adam_Warlock_from_Marvel_Snap_007.jpg/revision/latest?cb=20241111101310",
      "species": "Artificial being",
      "powers": [
        {
          "en": "Wore all six Infinity Gems at once",
          "ar": "ارتدى جواهر اللانهاية الست معًا"
        },
        {
          "en": "Pulled the Gauntlet off Nebula's hand",
          "ar": "انتزع القفاز من يد نيبيولا"
        },
        {
          "en": "Ended the cosmic beings' war at a word",
          "ar": "أنهى حرب الكائنات الكونية بكلمة"
        },
        {
          "en": "Cast out his own good and evil to rule",
          "ar": "طرد خيره وشرّه من نفسه ليحكم بحياد"
        },
        {
          "en": "Ruled the universe until the Tribunal ruled",
          "ar": "حكم الكون حتى أصدرت المحكمة الحيّة حكمها"
        },
        {
          "en": "Split the Gems up into the Infinity Watch",
          "ar": "وزّع الجواهر على حرّاس اللانهاية"
        }
      ],
      "origin": {
        "en": "When Thanos lost the Gauntlet, Adam claimed it to keep it from anyone worse. To wield it fairly he cast out his own good and evil, and the Living Tribunal ruled that no one being could hold all six.",
        "ar": "حين خسر ثانوس القفاز، استولى عليه آدم ليمنعه عمّن هو أسوأ. وكي يحمله بإنصاف طرد من نفسه خيره وشرّه، فقضت المحكمة الحيّة بألا يجمع الأحجار الستة كائن واحد."
      },
      "related": [
        {"id": "gamora", "kind": "ally"},
        {"id": "drax", "kind": "ally"},
        {"id": "pip-the-troll", "kind": "ally"},
        {"id": "moondragon", "kind": "ally"},
        {"id": "thanos", "kind": "enemy"}
      ],
      "titles": [],
      "placement": {
        "below": "nemesis"
      }
    },
  ],
  "beta-ray-bill": [
    {
      "slug": "twilight",
      "affiliation": ["Asgard"],
      "nameEn": "Beta Ray Bill, wielder of Twilight",
      "nameAr": "بيتا راي بيل حامل سيف الغسق",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/b/b3/Beta_Ray_Bill_%28Earth-616%29_from_Immortal_Thor_Vol_1_19_002.jpg/revision/latest?cb=20250119121939",
      "species": "Korbinite",
      "powers": [
        {
          "en": "Twilight, Surtur's sword that ends worlds",
          "ar": "الغسق، سيف سورتر الذي يُنهي العوالم"
        },
        {
          "en": "Claimed it by slaying Surtur in Muspelheim",
          "ar": "ناله بقتل سورتر في موسبلهايم"
        },
        {
          "en": "Fire blasts, and lightning down the blade",
          "ar": "طلقات نار، وبرق يسري في النصل"
        },
        {
          "en": "Wields Twilight and Stormbreaker together",
          "ar": "يحمل الغسق وستورمبريكر معًا"
        },
        {
          "en": "Killed Tyr with both, then helped beat Hela",
          "ar": "قتل تير بالسلاحين ثم ساعد في هزيمة هيلا"
        },
        {
          "en": "Thor-level strength, restored by the sword",
          "ar": "قوة بمستوى ثور، أعادها إليه السيف"
        }
      ],
      "origin": {
        "en": "With Stormbreaker shattered and his power gone, Bill went to the depths of Muspelheim, fought the resurrected Surtur for his sword Twilight and killed him with it.",
        "ar": "بعد أن تحطّمت ستورمبريكر وزالت قوته، نزل بيل إلى أعماق موسبلهايم، وقاتل سورتر العائد إلى الحياة على سيفه الغسق، وقتله به."
      },
      "related": [{"id": "thor", "kind": "friend"},{"id": "skurge", "kind": "ally"},{"id": "pip-the-troll", "kind": "ally"},{"id": "surtur", "kind": "enemy"}],
      "titles": [],
      "placement": {
        "below": "hela"
      }
    },
  ],
  "black-bolt": [
    {
      "slug": "earth-838",
      "affiliation": ["Illuminati (Earth-838)"],
      "nameEn": "Black Bolt of the Illuminati (Earth-838)",
      "nameAr": "بلاك بولت من الإلوميناتي (الأرض-838)",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/2/2b/Blackagar_Boltagon_%28Earth-838%29_from_Doctor_Strange_in_the_Multiverse_of_Madness_002.jpg/revision/latest?cb=20220908223821",
      "species": "Inhuman",
      "powers": [
        {
          "en": "One whisper can destroy a foe, Reed warns",
          "ar": "همسة واحدة تكفي لإفناء خصمه، كما حذّر ريد"
        },
        {
          "en": "Said sorry, then obliterated a Doctor Strange",
          "ar": "اعتذر، ثم محا دكتور سترينج من الوجود"
        },
        {
          "en": "Harnesses ambient particles and electrons",
          "ar": "يسخّر الجسيمات والإلكترونات من حوله"
        },
        {
          "en": "Helped the Illuminati defeat their Thanos",
          "ar": "ساعد الإلوميناتي على هزيمة ثانوس عالمهم"
        },
        {
          "en": "King of the Inhumans, keeper of the Mists",
          "ar": "ملك اللابشر وحارس ضباب التيريجين"
        },
        {
          "en": "Mouth sealed, his own scream killed him",
          "ar": "حين خُتم فمه، قتلته صرخته هو"
        }
      ],
      "origin": {
        "en": "In a universe where their own Strange read the Darkhold, the Inhuman king joined the Illuminati, helped them beat Thanos, and then carried out their sentence on Strange himself.",
        "ar": "في كون قرأ فيه سترينج الخاص به كتاب الدارك هولد، انضم ملك اللابشر إلى الإلوميناتي، وساعدهم على هزيمة ثانوس، ثم نفّذ بنفسه حكمهم على سترينج."
      },
      "related": [
        {"id": "mordo", "kind": "ally"},
        {"id": "thanos", "kind": "enemy"},
        {"id": "doctor-strange", "kind": "enemy"},
        {"id": "scarlet-witch", "kind": "enemy"}
      ],
      "titles": [
        "doctor-strange-in-the-multiverse-of-madness"
      ],
      "placement": {
        "below": "black-bolt"
      }
    },
    {
      "slug": "prisoner",
      "affiliation": ["Inhumans"],
      "nameEn": "Black Bolt, Prisoner of the Jailer",
      "nameAr": "بلاك بولت، سجين السجّان",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/d/dc/Black_Bolt_Vol_1_1_Textless.jpg/revision/latest?cb=20170221204657",
      "species": "Inhuman",
      "powers": [
        {
          "en": "No power works in the Jailer's prison",
          "ar": "لا تعمل أي قوة داخل سجن السجّان"
        },
        {
          "en": "So he speaks freely, and nothing breaks",
          "ar": "فيتكلم بحرية، ولا يتحطم شيء"
        },
        {
          "en": "Inhuman strength: snapped his chains by hand",
          "ar": "قوة لابشرية: كسر سلاسله بيديه"
        },
        {
          "en": "Beat the Absorbing Man hand to hand",
          "ar": "هزم الرجل الماصّ في قتال بالأيدي"
        },
        {
          "en": "Killed and revived by the Jailer, over again",
          "ar": "يقتله السجّان ثم يعيده إلى الحياة مرارًا"
        },
        {
          "en": "Lost his voice when the Jailer fell",
          "ar": "فقد صوته حين سقط السجّان"
        }
      ],
      "origin": {
        "en": "Maximus swapped places with him using an image inducer, so it was Black Bolt who was shipped to the deep-space prison built for his brother, where the Jailer strips every inmate's power.",
        "ar": "بدّل ماكسيموس مكانه معه بجهاز يغيّر الهيئة، فكان بلاك بولت من نُقل إلى سجن الفضاء السحيق المعدّ لأخيه، حيث يجرّد السجّان كل نزيل من قوته."
      },
      "related": [{"id": "maximus", "kind": "family"},{"id": "lockjaw", "kind": "ally"},{"id": "absorbing-man", "kind": "ally"}],
      "titles": [],
      "placement": {
        "below": "karnak"
      }
    },
    {
      "slug": "skrull",
      "affiliation": [
        "Skrull"
      ],
      "category": "villain",
      "nameEn": "Skrull Black Bolt",
      "nameAr": "بلاك بولت السكرَل",
      "image": "/art/black-bolt-skrull.jpg",
      "species": "Skrull",
      "powers": [
        {
          "en": "The powers of several Illuminati members at once",
          "ar": "قدرات عدد من المستنيرين معًا"
        },
        {
          "en": "Fought the whole Illuminati by himself",
          "ar": "قاتل المستنيرين كلهم وحده"
        },
        {
          "en": "Knocked the Hulk back, for a moment",
          "ar": "دفع هالك إلى الوراء، للحظة"
        },
        {
          "en": "Skrull shapeshifting, down to a voice",
          "ar": "تغيير الهيئة على طريقة السكرَل، حتى الصوت"
        },
        {
          "en": "Black Bolt's copied memories",
          "ar": "ذكريات بلاك بولت المنسوخة"
        }
      ],
      "origin": {
        "en": "A Super-Skrull who replaced the king of the Inhumans and sat with the Illuminati as their friend. He gave himself away at the table and attacked them all, until Namor ran him through with a slab of rock.",
        "ar": "سوبر سكرَل أخذ مكان ملك اللابشر وجلس بين المستنيرين صديقًا لهم. كشف نفسه على الطاولة وهاجمهم جميعًا، حتى طعنه نيمور بكتلة من الصخر."
      },
      "titles": [],
      "placement": {
        "above": "wonder-man"
      },
      "related": [
        {
          "id": "iron-man",
          "kind": "enemy"
        },
        {
          "id": "namor",
          "kind": "enemy"
        },
        {
          "id": "hulk",
          "kind": "enemy"
        }
      ]
    },
  ],
  "black-panther": [
    {
      "slug": "shuri",
      "existing": "shuri"
    },
    {
      "slug": "star-lord-tchalla",
      "existing": "star-lord-tchalla"
    },
    {
      "slug": "killmonger",
      "existing": "killmonger"
    },
    {
      "slug": "killmonger-what-if",
      "nameEn": "Black Panther (Killmonger)",
      "nameAr": "بلاك بانثر (كيلمونجر)",
      "image": "https://static.wikia.nocookie.net/marvelcinematicuniverse/images/b/ba/Erik_Killmonger_-_Killmonger%27s_War_Infobox.png/revision/latest?cb=20231021045057",
      "category": "villain",
      "species": "Enhanced human",
      "powers": [
        {
          "en": "Enhanced by the heart-shaped herb",
          "ar": "تعززه عشبة القلب"
        },
        {
          "en": "The Panther suit absorbs what hits it",
          "ar": "بدلة النمر تمتص ما يصيبها"
        },
        {
          "en": "Special forces training, and MIT",
          "ar": "تدريب قوات خاصة، وتخرّج في إم آي تي"
        },
        {
          "en": "Built an army of combat drones with Stark",
          "ar": "بنى مع ستارك جيشًا من مسيّرات القتال"
        },
        {
          "en": "Briefly wore Ultron's armour, Stones and all",
          "ar": "لبس درع ألترون بأحجارها لوقت قصير"
        }
      ],
      "origin": {
        "en": "In What If...? he saved Tony Stark in Afghanistan, then killed him and T'Challa, set America and Wakanda against each other, and was made Black Panther for saving the country. The Watcher took him to fight Ultron, and he tried to keep the Infinity Stones for himself.",
        "ar": "في «ماذا لو...؟» أنقذ توني ستارك في أفغانستان، ثم قتله وقتل تشالا، وأوقع بين أمريكا وواكاندا، ونُصّب بلاك بانثر مكافأةً على إنقاذ البلاد. أخذه المراقب ليقاتل ألترون، فحاول أن يحتفظ بأحجار الإنفينيتي لنفسه."
      },
      "titles": [
        "what-if-s1",
        "what-if-s2"
      ],
      "placement": {
        "below": "winter-soldier"
      },
      "affiliation": [
        "Wakandans",
        "Guardians of the Multiverse"
      ],
      "related": [{"id": "iron-man", "kind": "enemy"},{"id": "shuri", "kind": "enemy"},{"id": "shuri", "kind": "family"},{"id": "ultron", "kind": "enemy"},{"id": "njobu", "kind": "family"}]
    },
    {
      "slug": "king-of-the-dead",
      "affiliation": ["Avengers", "Wakandans", "Illuminati"],
      "nameEn": "T'Challa, King of the Dead",
      "nameAr": "تشالا، ملك الموتى",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/b/bf/T%27Challa_%28Earth-616%29_from_Fantastic_Four_Vol_3_608_0001.jpg/revision/latest?cb=20130926032022",
      "species": "Enhanced human",
      "powers": [
        {
          "en": "Commands the dead of the Necropolis",
          "ar": "يأمر موتى النيكروبوليس"
        },
        {
          "en": "Took command of a whole zombie army",
          "ar": "تولّى قيادة جيش كامل من الزومبي"
        },
        {
          "en": "A spirit spear that cuts flesh and ghost",
          "ar": "رمح من الروح يقطع الجسد والشبح"
        },
        {
          "en": "Every past Panther's knowledge and skill",
          "ar": "فيه معرفة كل بلاك بانثر قبله ومهارته"
        },
        {
          "en": "Bast gave back a Panther's full strength",
          "ar": "أعادت إليه باست قوة البلاك بانثر كاملة"
        },
        {
          "en": "One of the smartest men alive",
          "ar": "من أذكى الرجال على قيد الحياة"
        }
      ],
      "origin": {
        "en": "With Shuri ruling Wakanda as Black Panther, the goddess Bast made T'Challa king of the Necropolis, the city of the dead beneath it (Fantastic Four #608, 2012).",
        "ar": "حين كانت شوري تحكم واكاندا بوصفها بلاك بانثر، جعلت الإلهة باست تشالا ملكًا على النيكروبوليس، مدينة الموتى تحت واكاندا (فانتاستك فور، العدد 608، 2012)."
      },
      "related": [
        {"id": "storm", "kind": "love"},
        {"id": "shuri", "kind": "family"},
        {"id": "ramonda", "kind": "family"},
        {"id": "mister-fantastic", "kind": "ally"},
        {"id": "doctor-strange", "kind": "ally"},
        {"id": "namor", "kind": "enemy"}
      ],
      "titles": [],
      "placement": {
        "below": "spider-man-andrew"
      }
    },
    {
      "slug": "infinity-gauntlet",
      "nameEn": "Black Panther with the Infinity Gauntlet",
      "nameAr": "بلاك بانثر وقفاز اللانهاية",
      "image": "/art/panther-infinity-gauntlet.jpg",
      "category": "hero",
      "species": "Enhanced human",
      "powers": [
        {
          "en": "All the Infinity Stones, on one hand",
          "ar": "أحجار اللانهاية كلها في يد واحدة"
        },
        {
          "en": "Knocked down a Doom who was God",
          "ar": "أسقط دووم وهو إله"
        },
        {
          "en": "King of the Dead: led an army of zombies",
          "ar": "ملك الموتى: قاد جيشًا من الزومبي"
        },
        {
          "en": "The gauntlet worked in Doom's city only",
          "ar": "القفاز يعمل في مدينة دووم وحدها"
        }
      ],
      "origin": {
        "en": "At the end of Secret Wars, Doctor Strange had left a gauntlet behind for whoever would stand up to God Emperor Doom. T'Challa put it on and fought him one against one. He lost, but he had bought Reed Richards the time to win.",
        "ar": "في ختام الحروب السرية كان دكتور سترينج قد ترك قفازًا لمن يقف في وجه دووم الإمبراطور الإله. ارتداه تشالا وقاتله رجلًا لرجل. خسر، لكنه كسب لريد ريتشاردز الوقت الذي احتاجه لينتصر."
      },
      "titles": [],
      "placement": {
        "below": "korvac"
      },
      "affiliation": [
        "Wakandans"
      ],
      "related": [
        {
          "id": "doctor-doom",
          "kind": "enemy"
        },
        {
          "id": "namor",
          "kind": "ally"
        },
        {
          "id": "doctor-strange",
          "kind": "ally"
        },
        {
          "id": "mister-fantastic",
          "kind": "ally"
        }
      ]
    },
    {
      "slug": "ultimate-universe",
      "nameEn": "Black Panther of the Ultimate Universe",
      "nameAr": "بلاك بانثر الكون الألتيميت",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/c/c4/Ultimate_Black_Panther_Vol_1_15_Textless.jpg/revision/latest?cb=20250423173010",
      "category": "hero",
      "species": "Enhanced human",
      "powers": [
        {
          "en": "Speaks to vibranium, and it obeys",
          "ar": "يخاطب الفيبرانيوم فيطيعه"
        },
        {
          "en": "A bulletproof suit with vibranium claws",
          "ar": "بذلة مضادة للرصاص بمخالب فيبرانيوم"
        },
        {
          "en": "Stores a blow and gives it back",
          "ar": "يخزّن الضربة ثم يردّها"
        },
        {
          "en": "Leads Wakanda through open war",
          "ar": "يقود واكاندا في حرب مفتوحة"
        }
      ],
      "origin": {
        "en": "In the new Ultimate Universe, Khonshu and Ra rule the rest of Africa. A suicide bomber killed T'Challa's father, who died saving him, and Wakanda went to war. Storm and Killmonger fight at his side, and he learned to command vibranium itself.",
        "ar": "في الكون الألتيميت الجديد يحكم خونشو والإله رع بقية أفريقيا. قتل انتحاري والد تشالا الذي مات وهو ينقذه، فدخلت واكاندا الحرب. يقاتل ستورم وكيلمونجر إلى جانبه، وتعلّم أن يأمر الفيبرانيوم نفسه."
      },
      "titles": [],
      "placement": {
        "below": "mister-negative"
      },
      "affiliation": [
        "Wakandans"
      ],
      "related": [{"id": "storm", "kind": "love"},{"id": "killmonger", "kind": "ally"},{"id": "shuri", "kind": "family"},{"id": "khonshu", "kind": "enemy"},{"id": "okoye", "kind": "love"},{"id": "tchaka", "kind": "family"}]
    },
    {
      "slug": "ultimate",
      "nameEn": "Ultimate Black Panther",
      "nameAr": "ألتيميت بلاك بانثر",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/5/53/T%27Challa_Udaku_%28Earth-1610%29_from_Ultimate_Captain_America_Annual_Vol_1_1_0005.jpg/revision/20220729214334",
      "category": "hero",
      "species": "Enhanced human",
      "powers": [
        {
          "en": "Metal claws, given to him by Weapon X",
          "ar": "مخالب معدنية زرعها فيه سلاح إكس"
        },
        {
          "en": "A silent, highly trained hunter",
          "ar": "صيّاد صامت عالي التدريب"
        },
        {
          "en": "Cannot speak: his throat was torn out",
          "ar": "لا يستطيع الكلام: مُزّق حلقه"
        },
        {
          "en": "Captain America once wore his mask for him",
          "ar": "ارتدى كابتن أمريكا قناعه نيابةً عنه"
        }
      ],
      "origin": {
        "en": "In the Ultimate world a panther mauled T'Challa in his trial for the throne. Weapon X saved him and turned him into a weapon, and Nick Fury would not let him go home. Captain America took his place in the Ultimates so that he could.",
        "ar": "في عالم ألتيميت مزّق نمر تشالا في اختبار العرش. أنقذه مشروع سلاح إكس وحوّله إلى سلاح، ثم رفض نيك فيوري أن يعود إلى وطنه. فأخذ كابتن أمريكا مكانه في الألتيميتس كي يستطيع العودة."
      },
      "titles": [],
      "placement": {
        "below": "tchaka"
      },
      "affiliation": [
        "Wakandans"
      ],
      "related": [{"id": "captain-america", "kind": "ally"},{"id": "nick-fury", "kind": "enemy"},{"id": "tchaka", "kind": "family"}]
    },
    {
      "slug": "star-panther",
      "nameEn": "Star Panther",
      "nameAr": "ستار بانثر",
      "image": "/art/panther-star.jpg",
      "category": "hero",
      "species": "Enhanced human",
      "powers": [
        {
          "en": "Reborn after three days inside a sun",
          "ar": "وُلد من جديد بعد ثلاثة أيام داخل شمس"
        },
        {
          "en": "Cosmic power, thrown as energy",
          "ar": "قوة كونية يطلقها طاقةً"
        },
        {
          "en": "Flies through open space",
          "ar": "يطير في الفضاء المفتوح"
        },
        {
          "en": "One of the Avengers of the multiverse",
          "ar": "أحد منتقمي الكون المتعدد"
        }
      ],
      "origin": {
        "en": "His parents sent him off in a vibranium rocket as Killmonger destroyed the Earth. He grew up on another planet, lost that one too, and was thrown into a sun. A cocoon of vibranium kept him alive, and he came out of it as something far greater.",
        "ar": "أرسله والداه رضيعًا في صاروخ من الفيبرانيوم بينما كان كيلمونجر يدمّر الأرض. كبر على كوكب آخر ففقده أيضًا، ثم أُلقي به في شمس. أبقته شرنقة من الفيبرانيوم حيًّا، وخرج منها أعظم بكثير مما كان."
      },
      "titles": [],
      "placement": {
        "below": "firelord"
      },
      "affiliation": ["Wakandans"],
      "related": [
        {
          "id": "killmonger",
          "kind": "enemy"
        },
        {
          "id": "ant-man",
          "kind": "ally"
        },
        {
          "id": "doctor-doom",
          "kind": "enemy"
        }
      ]
    },
    {
      "slug": "zombie",
      "nameEn": "Zombie Black Panther",
      "nameAr": "بلاك بانثر الزومبي",
      "image": "/art/panther-zombie.jpg",
      "category": "antihero",
      "species": "Human mutate",
      "powers": [
        {
          "en": "Lost an arm and a leg, and built a kingdom",
          "ar": "فقد ذراعًا وساقًا وأسّس مملكة"
        },
        {
          "en": "Robotic limbs made by Forge",
          "ar": "أطراف آلية صنعها فورج"
        },
        {
          "en": "Holds back the zombie hunger",
          "ar": "يكبح جوع الزومبي"
        },
        {
          "en": "Ruled the last people alive for forty years",
          "ar": "حكم آخر الأحياء أربعين عامًا"
        }
      ],
      "origin": {
        "en": "Hank Pym kept him in a lab as food. T'Challa escaped with the Wasp's head under his arm and became king of New Wakanda, in the ruins of New York. As an old man he was stabbed by an assassin, and the Wasp bit him because nothing else would save him.",
        "ar": "احتجزه هانك بيم في مختبر ليأكله. هرب تشالا ورأس واسب تحت ذراعه، وصار ملك واكاندا الجديدة في أنقاض نيويورك. وفي شيخوخته طعنه قاتل، فعضّته واسب لأن لا شيء سواها كان سينقذه."
      },
      "titles": [],
      "placement": {
        "below": "killmonger"
      },
      "affiliation": [
        "Wakandans",
        "Kind: Zombie"
      ],
      "related": [
        {
          "id": "hank-pym",
          "kind": "enemy"
        },
        {
          "id": "janet-van-dyne",
          "kind": "ally"
        },
        {
          "id": "forge",
          "kind": "ally"
        }
      ]
    },
  ],
  "captain-america": [
    {
      "slug": "captain-america-sam-wilson",
      "existing": "captain-america-sam-wilson"
    },
    {
      "slug": "captain-carter",
      "existing": "captain-carter"
    },
    {
      "slug": "worthy",
      "affiliation": ["Avengers (MCU)", "Super-soldiers"],
      "nameEn": "Captain America, Worthy of Mjolnir",
      "nameAr": "كابتن أمريكا حامل ميولنير",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/7/7b/Steven_Rogers_%28Earth-616%29_from_Fear_Itself_Vol_1_7_001.jpg/revision/latest?cb=20181004202337",
      "species": "Enhanced human",
      "powers": [
        {
          "en": "Worthy: Mjolnir lifts for him",
          "ar": "جدير: ميولنير ترتفع بين يديه"
        },
        {
          "en": "Calls lightning down through the hammer",
          "ar": "يستدعي البرق عبر المطرقة"
        },
        {
          "en": "Throws the hammer, and it comes back",
          "ar": "يرمي المطرقة فتعود إليه"
        },
        {
          "en": "Fought Thanos alone, hammer in hand",
          "ar": "قاتل ثانوس وحده والمطرقة في يده"
        },
        {
          "en": "Led the charge at the Serpent's army with it",
          "ar": "قاد الهجوم على جيش الأفعى بها"
        },
        {
          "en": "The super-soldier serum underneath",
          "ar": "وتحت ذلك كله مصل الجندي الخارق"
        }
      ],
      "origin": {
        "en": "Steve first lifted Mjolnir in 1988, carried it into battle against the Serpent in Fear Itself, and on screen caught it in the fight with Thanos.",
        "ar": "رفع ستيف ميولنير أول مرة عام 1988، وحملها إلى المعركة ضد الأفعى في «الخوف ذاته»، وعلى الشاشة التقطها في القتال مع ثانوس."
      },
      "related": [
        {"id": "thor", "kind": "ally"},
        {"id": "iron-man", "kind": "ally"},
        {"id": "the-serpent", "kind": "enemy"},
        {"id": "thanos", "kind": "enemy"},
        {"id": "sin", "kind": "enemy"}
      ],
      "titles": [
        "avengers-endgame"
      ],
      "placement": {
        "below": "richard-rider"
      }
    },
    {
      "slug": "hydra-supreme",
      "affiliation": [
        "HYDRA",
        "Super-soldiers",
        "S.H.I.E.L.D."
      ],
      "category": "villain",
      "nameEn": "Hydra Supreme",
      "nameAr": "قائد هايدرا الأعلى",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/0/0a/Secret_Empire_Vol_1_10_Textless.jpg/revision/latest?cb=20170523162152",
      "species": "Enhanced human",
      "powers": [
        {
          "en": "The super-soldier serum, and the shield",
          "ar": "مصل الجندي الخارق، والدرع"
        },
        {
          "en": "Armour powered by Cosmic Cube shards",
          "ar": "درع تستمد قوتها من شظايا المكعب الكوني"
        },
        {
          "en": "Felled a whole army of heroes with the Cube",
          "ar": "أسقط جيشًا كاملًا من الأبطال بقوة المكعب"
        },
        {
          "en": "Began remaking the world in Hydra's image",
          "ar": "بدأ يعيد صنع العالم على صورة هايدرا"
        },
        {
          "en": "Lifted Mjolnir once the Cube bent its spell",
          "ar": "رفع ميولنير بعدما حرّف المكعب سحرها"
        },
        {
          "en": "Sealed Earth behind a planetary shield",
          "ar": "عزل الأرض خلف درع كوكبي"
        }
      ],
      "origin": {
        "en": "Kobik, a Cosmic Cube in a child's form, rewrote Steve's past so he had always served Hydra. He waited, then took the country.",
        "ar": "كوبيك، مكعب كوني في هيئة طفلة، أعادت كتابة ماضي ستيف فصار في نظره خادمًا لهايدرا منذ البداية. انتظر، ثم استولى على البلاد."
      },
      "related": [
        {"id": "arnim-zola", "kind": "ally"},
        {"id": "zemo", "kind": "ally"},
        {"id": "punisher", "kind": "ally"},
        {"id": "red-skull", "kind": "enemy"},
        {"id": "captain-america-sam-wilson", "kind": "enemy"},
        {"id": "winter-soldier", "kind": "enemy"},
        {"id": "black-widow", "kind": "enemy"},
        {"id": "iron-man", "kind": "enemy"}
      ],
      "titles": [],
      "placement": {
        "below": "rachel-summers"
      }
    },
    {
      "slug": "isaiah-bradley",
      "existing": "isaiah-bradley"
    },
    {
      "slug": "john-walker",
      "existing": "john-walker"
    },
    {
      "slug": "nomad",
      "existing": "nomad"
    },
    {
      "slug": "ultimate",
      "nameEn": "Ultimate Captain America",
      "nameAr": "ألتيميت كابتن أمريكا",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/d/dd/Ultimate_Captain_America_Vol_1_1_Textless.jpg/revision/latest?cb=20190806212158",
      "category": "hero",
      "species": "Enhanced human",
      "powers": [
        {
          "en": "Lifts several tons",
          "ar": "يرفع عدة أطنان"
        },
        {
          "en": "Held up a five-ton tree as it fell",
          "ar": "أوقف شجرة تزن خمسة أطنان وهي تسقط"
        },
        {
          "en": "Jumps without a parachute",
          "ar": "يقفز بلا مظلة"
        },
        {
          "en": "Fights to kill if he has to",
          "ar": "يقتل إن اضطر"
        },
        {
          "en": "A soldier of the 1940s, manners and all",
          "ar": "جندي من الأربعينيات بكل طباعه"
        }
      ],
      "origin": {
        "en": "A harder Captain America, and the model for the one on film. He woke after more than fifty years in the ice to find his fiancée married to Bucky. He led the Ultimates against the Hulk and the Chitauri, and later served as President.",
        "ar": "كابتن أمريكا أشدّ قسوة، ومنه أُخذ الكثير لنسخة الأفلام. استيقظ بعد أكثر من خمسين عامًا في الجليد ليجد خطيبته زوجة لباكي. قاد الألتيميتس ضد هالك والتشيتاوري، ثم صار لاحقًا رئيسًا."
      },
      "titles": [],
      "placement": {
        "above": "jessica-jones"
      },
      "affiliation": ["Super-soldiers"],
      "related": [{"id": "hulk", "kind": "enemy"},{"id": "thor", "kind": "ally"},{"id": "iron-man", "kind": "ally"},{"id": "red-skull", "kind": "enemy"},{"id": "red-skull", "kind": "family"},{"id": "sarah-rogers", "kind": "family"}]
    },
    {
      "slug": "zombie",
      "category": "villain",
      "nameEn": "Zombie Captain America",
      "nameAr": "كابتن أمريكا الزومبي",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/7/7b/Steven_Rogers_%28Earth-2149%29_from_Marvel_Zombies_Dead_Days_Vol_1_1_001.png/revision/latest?cb=20191207101330",
      "species": "Enhanced human",
      "powers": [
        {
          "en": "Super-soldier strength after death",
          "ar": "قوة الجندي الخارق بعد الموت"
        },
        {
          "en": "Feels no pain",
          "ar": "لا يشعر بالألم"
        },
        {
          "en": "Still a master of the shield",
          "ar": "ما زال سيّد الدرع"
        },
        {
          "en": "One bite spreads the plague",
          "ar": "عضّة واحدة تنقل الوباء"
        },
        {
          "en": "Hungry for living flesh",
          "ar": "يشتهي لحم الأحياء"
        }
      ],
      "origin": {
        "en": "In Marvel Zombies he was called Colonel America, and he was one of the first Avengers to turn. The Red Skull, a zombie too, tore the top of his head open with his fingers. What was left of his brain was later put into another body.",
        "ar": "في عالم زومبي مارفل كان لقبه كولونيل أمريكا، وكان من أوائل المنتقمين الذين تحوّلوا. فتح الجمجمة الحمراء، وهو زومبي أيضًا، أعلى رأسه بأصابعه. ثم نُقل ما بقي من دماغه إلى جسد آخر."
      },
      "titles": [],
      "placement": {
        "below": "jessica-jones"
      },
      "affiliation": [
        "Super-soldiers",
        "Kind: Zombie"
      ],
      "related": [
        {
          "id": "red-skull",
          "kind": "enemy"
        },
        {
          "id": "spider-man",
          "kind": "enemy"
        }
      ]
    },
    {
      "slug": "old-steve-mcu",
      "affiliation": [
        "Avengers (MCU)",
        "Super-soldiers"
      ],
      "nameEn": "Old Steve Rogers (MCU)",
      "nameAr": "ستيف روجرز العجوز (عالم مارفل السينمائي)",
      "image": "/art/captain-america-old-mcu.jpg",
      "category": "hero",
      "species": "Enhanced human",
      "powers": [
        {
          "en": "The super-soldier serum, slowed by age",
          "ar": "مصل الجندي الخارق وقد أبطأه العمر"
        },
        {
          "en": "A lifetime of war and command behind him",
          "ar": "خبرة عمر كامل من الحرب والقيادة"
        },
        {
          "en": "Still knows whom to trust with the shield",
          "ar": "ما زال يعرف من يستحق الدرع"
        },
        {
          "en": "Retired: his fighting days are over",
          "ar": "متقاعد، انتهت أيام قتاله"
        }
      ],
      "origin": {
        "en": "Steve went back in time to return the Infinity Stones, and stayed to live the life he had missed. He came back an old man and handed his shield to Sam Wilson.",
        "ar": "عاد ستيف بالزمن ليعيد أحجار اللانهاية إلى أماكنها، ثم بقي هناك ليعيش الحياة التي فاتته. ورجع رجلًا عجوزًا وسلّم درعه إلى سام ويلسون."
      },
      "related": [{"id": "peggy-carter", "kind": "love"},{"id": "captain-america-sam-wilson", "kind": "friend"},{"id": "falcon", "kind": "friend"},{"id": "winter-soldier", "kind": "friend"},{"id": "hulk", "kind": "ally"}],
      "titles": [
        "avengers-endgame"
      ],
      "placement": {
        "below": "pepper-potts"
      }
    },
    {
      "slug": "old-man",
      "nameEn": "Old Man Steve",
      "nameAr": "ستيف العجوز",
      "image": "/art/captain-america-old.jpg",
      "category": "hero",
      "species": "Human",
      "powers": [
        {
          "en": "One of the best tactical minds alive",
          "ar": "من أفضل العقول العسكرية"
        },
        {
          "en": "His serum is gone, and his strength with it",
          "ar": "ذهب المصل وذهبت معه قوته"
        },
        {
          "en": "Commands from the control room",
          "ar": "يقود من غرفة العمليات"
        },
        {
          "en": "Still will not step back from a bully",
          "ar": "ما زال لا يتراجع أمام متنمّر"
        }
      ],
      "origin": {
        "en": "The Iron Nail drained the serum from Steve's blood, and his real age caught up with him in minutes. He handed the shield to Sam Wilson and led from behind a desk. Kobik, a Cosmic Cube in the shape of a little girl, later made him young again.",
        "ar": "سحب آيرون نيل المصل من دم ستيف، فأدركه عمره الحقيقي في دقائق. سلّم الدرع إلى سام ويلسون وصار يقود من خلف مكتب. ثم أعادت إليه شبابه كوبيك، وهي مكعب كوني على هيئة طفلة صغيرة."
      },
      "titles": [],
      "placement": {
        "below": "peggy-carter"
      },
      "affiliation": [
        "Avengers",
        "Avengers Unity Division"
      ],
      "related": [{"id": "captain-america-sam-wilson", "kind": "ally"},{"id": "falcon", "kind": "friend"}]
    },
    {
      "slug": "cap-wolf",
      "nameEn": "Cap-Wolf",
      "nameAr": "كاب وولف",
      "image": "/art/cap-wolf.jpg",
      "species": "Werewolf",
      "powers": [
        {
          "en": "Super-soldier strength, made stronger",
          "ar": "قوة الجندي الخارق وقد ازدادت"
        },
        {
          "en": "Claws, fangs and a wolf's senses",
          "ar": "مخالب وأنياب وحواس ذئب"
        },
        {
          "en": "Keeps his own mind as a wolf",
          "ar": "يحتفظ بعقله وهو ذئب"
        },
        {
          "en": "Still throws the shield",
          "ar": "ما زال يرمي الدرع"
        }
      ],
      "origin": {
        "en": "Looking for a missing friend in a small town, Cap was turned into a werewolf. The serum kept his mind clear when the others lost theirs. He fought Wolverine, led a pack, and beat the druid who ruled the wolves, all in full uniform.",
        "ar": "كان كابتن أمريكا يبحث عن صديق مفقود في بلدة صغيرة حين حُوّل إلى مستذئب. أبقى المصل عقله صافيًا حين فقد الآخرون عقولهم. قاتل وولفرين، وقاد قطيعًا، وهزم الكاهن الذي يأمر الذئاب، وهو بزيّه الكامل."
      },
      "titles": [],
      "placement": {
        "below": "mayday-parker"
      },
      "affiliation": ["Avengers", "Super-soldiers"],
      "related": [
        {
          "id": "wolverine",
          "kind": "enemy"
        },
        {
          "id": "cable",
          "kind": "ally"
        }
      ]
    },
    {
      "slug": "hydra-stomper",
      "nameEn": "The Hydra Stomper",
      "nameAr": "ساحق هايدرا",
      "image": "https://static.wikia.nocookie.net/marvelcinematicuniverse/images/5/50/Hydra_Stomper_Infobox.jpg/revision/latest?cb=20231226155737",
      "species": "Human",
      "powers": [
        {
          "en": "Howard Stark armour run by the Tesseract",
          "ar": "درع من صنع هوارد ستارك يعمل بالمكعب"
        },
        {
          "en": "Flips tanks and tears down walls",
          "ar": "يقلب الدبابات ويهدم الجدران"
        },
        {
          "en": "Flight",
          "ar": "الطيران"
        },
        {
          "en": "Energy beams from the hands",
          "ar": "أشعة طاقة من اليدين"
        },
        {
          "en": "Shrugs off tank shells",
          "ar": "لا تؤثر فيه قذائف الدبابات"
        }
      ],
      "origin": {
        "en": "Peggy Carter took the serum in this world, so skinny Steve Rogers went to war in Howard Stark's armour. He fought beside Captain Carter until she vanished through a portal. Decades later the Red Room sent him after her, awake inside a suit that no longer obeyed him.",
        "ar": "في هذا العالم أخذت بيغي كارتر المصل، فذهب ستيف روجرز النحيل إلى الحرب داخل درع هوارد ستارك. قاتل إلى جانب كابتن كارتر حتى اختفت في بوابة. وبعد عقود أرسلته الغرفة الحمراء خلفها، وهو حبيس بدلة لم تعد تطيعه."
      },
      "titles": [
        "what-if-s1",
        "what-if-s2"
      ],
      "placement": {
        "below": "ironheart"
      },
      "affiliation": [],
      "related": [{"id": "captain-carter", "kind": "love"},{"id": "winter-soldier", "kind": "friend"},{"id": "howard-stark", "kind": "ally"},{"id": "red-skull", "kind": "enemy"},{"id": "peggy-carter", "kind": "love"}]
    },
    {
      "slug": "skrull",
      "affiliation": [
        "Skrull"
      ],
      "category": "villain",
      "nameEn": "Skrull Captain America (Earth's Mightiest Heroes)",
      "nameAr": "كابتن أمريكا السكرَل (أعظم أبطال الأرض)",
      "image": "/art/captain-america-skrull.jpg",
      "species": "Skrull",
      "powers": [
        {
          "en": "Captain America's strength and skill, copied",
          "ar": "قوة كابتن أمريكا ومهارته، منسوختان"
        },
        {
          "en": "An energy shield in place of the real one",
          "ar": "درع من الطاقة بدل الدرع الحقيقي"
        },
        {
          "en": "Skrull shapeshifting, down to a voice",
          "ar": "تغيير الهيئة على طريقة السكرَل، حتى الصوت"
        },
        {
          "en": "Cap's own memories, taken in a ritual",
          "ar": "ذكريات كاب نفسها، أُخذت بطقس خاص"
        },
        {
          "en": "Lived with the Avengers without being caught",
          "ar": "عاش بين المنتقمين ولم يُكشف"
        }
      ],
      "origin": {
        "en": "In the animated series this Skrull knocks Steve Rogers out in his own room and lives with the Avengers in his place. The team trusts him for much of the second season while the real Cap sits in a Skrull cell.",
        "ar": "في المسلسل الكرتوني، يُفقد هذا السكرَل ستيف روجرز وعيه في غرفته ويعيش بين المنتقمين مكانه. يثق به الفريق معظم الموسم الثاني، بينما كاب الحقيقي في زنزانة عند السكرَل."
      },
      "titles": [
        "avengers-earths-mightiest-heroes"
      ],
      "placement": {
        "below": "sun-spider"
      },
      "related": [
        {
          "id": "iron-man",
          "kind": "enemy"
        }
      ]
    },
  ],
  "captain-carter": [
    {
      "slug": "illuminati",
      "affiliation": [
        "Illuminati (Earth-838)",
        "Super-soldiers"
      ],
      "nameEn": "Captain Carter of the Illuminati (Earth-838)",
      "nameAr": "كابتن كارتر من المستنيرين (الأرض 838)",
      "image": "https://static.wikia.nocookie.net/marvelcinematicuniverse/images/7/7d/Captain_Carter_-_Earth-838_Infobox.jpg/revision/latest?cb=20231117012458",
      "species": "Enhanced human",
      "powers": [
        {
          "en": "The super-soldier serum",
          "ar": "مصل الجندي الخارق"
        },
        {
          "en": "A Union Jack shield, thrown and caught",
          "ar": "درع بعلم بريطانيا، ترميه ويعود إليها"
        },
        {
          "en": "A jet pack that puts her in the air",
          "ar": "حقيبة نفاثة ترفعها في الهواء"
        },
        {
          "en": "Helped the Illuminati defeat their Thanos",
          "ar": "ساعدت المستنيرين على هزيمة ثانوس عالمهم"
        },
        {
          "en": "Says she can do this all day, and means it",
          "ar": "تقول إنها تستطيع فعل هذا طوال اليوم، وتعنيها"
        }
      ],
      "origin": {
        "en": "On Earth-838 it was Peggy who became the First Avenger. She sits on the Illuminati, the council that judges Doctor Strange when he falls into her world, and she stands in the way when the Scarlet Witch comes for him.",
        "ar": "على الأرض 838 كانت بيغي هي المنتقم الأول. تجلس في مجلس المستنيرين الذي يحاكم دكتور سترينج حين يسقط في عالمها، وتقف في وجه سكارليت ويتش حين تأتي في طلبه."
      },
      "related": [
        {"id": "mordo", "kind": "ally"},
        {"id": "doctor-strange", "kind": "enemy"},
        {"id": "scarlet-witch", "kind": "enemy"}
      ],
      "titles": [
        "doctor-strange-in-the-multiverse-of-madness"
      ],
      "placement": {
        "below": "captain-carter"
      }
    },
    {
      "slug": "infinity",
      "affiliation": [
        "Super-soldiers"
      ],
      "nameEn": "Captain Carter, Infinity Armor",
      "nameAr": "كابتن كارتر بدرع اللانهاية",
      "image": "/art/captain-carter-infinity.jpg",
      "species": "Enhanced human",
      "powers": [
        {
          "en": "All six Infinity Stones, set in her armour",
          "ar": "أحجار اللانهاية الستة كلها في درعها"
        },
        {
          "en": "Beams of the Power Stone from her hand",
          "ar": "أشعة حجر القوة من يدها"
        },
        {
          "en": "Opens portals with the Space Stone",
          "ar": "تفتح البوابات بحجر الفضاء"
        },
        {
          "en": "Bends what is real with the Reality Stone",
          "ar": "تغيّر الواقع بحجر الواقع"
        },
        {
          "en": "Stood up to Doctor Strange Supreme",
          "ar": "وقفت في وجه دكتور سترينج الأعلى"
        },
        {
          "en": "The super-soldier serum underneath",
          "ar": "وتحت ذلك كله مصل الجندي الخارق"
        }
      ],
      "origin": {
        "en": "Doctor Strange Supreme was feeding whole worlds' heroes and villains to a machine to bring his own dead universe back. In his Sanctum Peggy found an armour made to carry the six Infinity Stones, put it on, and fought him for them.",
        "ar": "كان دكتور سترينج الأعلى يُطعم آلةً أبطالَ العوالم وأشرارَها ليعيد كونه الميت. وفي معقله وجدت بيغي درعًا صُنع ليحمل أحجار اللانهاية الستة، فارتدته وقاتلته من أجلهم."
      },
      "related": [
        {"id": "the-watcher", "kind": "ally"},
        {"id": "doctor-strange", "kind": "enemy"}
      ],
      "titles": [
        "what-if-s2"
      ],
      "placement": {
        "below": "korvac"
      }
    },
    {
      "slug": "captain-america",
      "affiliation": [
        "Super-soldiers"
      ],
      "nameEn": "Captain America (Peggy Carter)",
      "nameAr": "كابتن أمريكا (بيغي كارتر)",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/1/1e/Margaret_Carter_%28Earth-86315%29_from_Exiles_Vol_3_3_Variant_Cover.jpg/revision/latest?cb=20190725082426",
      "species": "Enhanced human",
      "powers": [
        {
          "en": "The super-soldier serum",
          "ar": "مصل الجندي الخارق"
        },
        {
          "en": "Captain America's own shield",
          "ar": "درع كابتن أمريكا نفسه"
        },
        {
          "en": "A field agent before she was a soldier",
          "ar": "عميلة ميدانية قبل أن تصير جندية"
        },
        {
          "en": "Trained in close combat and shield fighting",
          "ar": "متمرسة في القتال القريب والقتال بالدرع"
        },
        {
          "en": "Fights across realities with the Exiles",
          "ar": "تقاتل عبر العوالم مع فريق المنفيين"
        }
      ],
      "origin": {
        "en": "A Nazi spy killed Steve Rogers and Doctor Erskine before the experiment, so Howard Stark talked Peggy into taking Steve's place. She began in a 2016 mobile game, and players liked her enough that the comics put her on the Exiles.",
        "ar": "قتل جاسوس نازي ستيف روجرز والدكتور إرسكين قبل التجربة، فأقنع هوارد ستارك بيغي بأن تأخذ مكان ستيف. بدأت في لعبة هاتف عام 2016، وأحبها اللاعبون حتى ضمّتها القصص المصورة إلى فريق المنفيين."
      },
      "related": [
        {"id": "captain-america", "kind": "love"},
        {"id": "howard-stark", "kind": "ally"},
        {"id": "winter-soldier", "kind": "ally"},
        {"id": "blink", "kind": "ally"},
        {"id": "red-skull", "kind": "enemy"}
      ],
      "titles": [],
      "placement": {
        "below": "captain-carter"
      }
    },
    {
      "slug": "strike",
      "affiliation": [
        "Super-soldiers"
      ],
      "nameEn": "Captain Carter, Woman Out of Time",
      "nameAr": "كابتن كارتر، امرأة من زمن آخر",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/5/53/Captain_Carter_Vol_1_1_Textless.jpg/revision/latest?cb=20220317112146",
      "species": "Enhanced human",
      "powers": [
        {
          "en": "The super-soldier serum",
          "ar": "مصل الجندي الخارق"
        },
        {
          "en": "Superhuman strength and speed",
          "ar": "قوة وسرعة خارقتان"
        },
        {
          "en": "Survived decades frozen in Arctic ice",
          "ar": "نجت من عقود متجمدة في جليد القطب"
        },
        {
          "en": "Led the Carter Commandos against Hydra",
          "ar": "قادت مغاوير كارتر ضد هايدرا"
        },
        {
          "en": "A shield with the Union Jack on it",
          "ar": "درع يحمل علم بريطانيا"
        }
      ],
      "origin": {
        "en": "In her own 2022 comic Peggy crashes a plane into the Arctic in the war and is found alive in today's Britain. She goes home to London, joins S.T.R.I.K.E. beside Lizzie Braddock, and has to decide whether the government using her face deserves it.",
        "ar": "في قصتها المصورة عام 2022 تهوي بيغي بطائرة في القطب الشمالي أثناء الحرب، ثم يُعثر عليها حية في بريطانيا اليوم. تعود إلى لندن وتنضم إلى وكالة سترايك مع ليزي برادوك، وعليها أن تقرر هل تستحق الحكومة التي تستغل صورتها ذلك."
      },
      "related": [
        {"id": "psylocke", "kind": "ally"}
      ],
      "titles": [],
      "placement": {
        "below": "captain-america"
      }
    }
  ],
  "captain-marvel": [
    {
      "slug": "ms-marvel",
      "affiliation": ["Avengers", "Kree"],
      "nameEn": "Ms. Marvel (Carol Danvers)",
      "nameAr": "مِس مارفل (كارول دانفرز)",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/8/82/Ms._Marvel_Vol_1_9_Textless.jpg/revision/latest?cb=20230302132712",
      "species": "Human-Kree hybrid",
      "powers": [
        {
          "en": "The strength of ten Kree soldiers",
          "ar": "قوة عشرة جنود من الكري"
        },
        {
          "en": "Flies on Earth's electromagnetic field",
          "ar": "تطير على المجال الكهرومغناطيسي للأرض"
        },
        {
          "en": "A seventh sense that warns of danger",
          "ar": "حاسة سابعة تنذرها بالخطر"
        },
        {
          "en": "Bullets and long falls barely mark her",
          "ar": "الرصاص والسقوط من علوّ لا يكادان يؤذيانها"
        },
        {
          "en": "Shook off M.O.D.O.K.'s mind control",
          "ar": "تحرّرت من سيطرة مودوك على عقلها"
        },
        {
          "en": "Blacked out each time she changed, at first",
          "ar": "كانت تفقد وعيها عند كل تحوّل في البداية"
        }
      ],
      "origin": {
        "en": "The blast of a Kree Psyche-Magnitron rewrote Carol Danvers' genes into a human-Kree hybrid, and years later she began turning into Ms. Marvel without knowing it (Ms. Marvel #1, 1977).",
        "ar": "أعاد انفجار جهاز «سايكي-ماغنيترون» الكريّ كتابة جينات كارول دانفرز فصارت هجينًا من البشر والكري، وبعد سنوات بدأت تتحوّل إلى مِس مارفل دون أن تدري (Ms. Marvel، العدد 1، 1977)."
      },
      "related": [
        {"id": "spider-man", "kind": "ally"},
        {"id": "mar-vell", "kind": "ally"},
        {"id": "wolverine", "kind": "ally"},
        {"id": "iron-man", "kind": "ally"},
        {"id": "rogue", "kind": "enemy"},
        {"id": "mystique", "kind": "enemy"},
        {"id": "deathbird", "kind": "enemy"}
      ],
      "titles": [],
      "placement": {
        "below": "molten-man"
      }
    },
    {
      "slug": "binary-form",
      "affiliation": [
        "Kree"
      ],
      "nameEn": "Binary (Carol Danvers)",
      "nameAr": "باينري (كارول دانفرز)",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/6/6f/Uncanny_X-Men_Vol_1_164_Textless.jpg/revision/latest?cb=20260726223737",
      "species": "Human-Kree hybrid",
      "powers": [
        {
          "en": "A living star, fed by a white hole",
          "ar": "نجمة حيّة تستمد طاقتها من ثقب أبيض"
        },
        {
          "en": "Light, heat and radiation on a stellar scale",
          "ar": "ضوء وحرارة وإشعاع بحجم نجم"
        },
        {
          "en": "Gravity control, light-speed flight in space",
          "ar": "تتحكم بالجاذبية وتطير بسرعة الضوء في الفضاء"
        },
        {
          "en": "Wrecked the Brood's base world, Madrizar",
          "ar": "دمّرت مادريزار، عالم قاعدة البرود"
        },
        {
          "en": "Powered a Shi'ar Stargate to Earth alone",
          "ar": "شغّلت وحدها بوابة نجمية للشيعار إلى الأرض"
        },
        {
          "en": "Knocked out by Gladiator in one fight",
          "ar": "أسقطها غلادياتور فاقدة الوعي في إحدى المعارك"
        }
      ],
      "origin": {
        "en": "Brood experiments on her Kree-altered genes linked Carol to a white hole and turned her into a living star she named Binary (Uncanny X-Men #164, 1983). Jean Grey later cut that link, but a big enough energy source still brings Binary back for a while.",
        "ar": "أجرى البرود تجارب على جيناتها المعدّلة بفعل الكري، فربطتها بثقب أبيض وحوّلتها إلى نجمة حيّة سمّت نفسها باينري (Uncanny X-Men، العدد 164، 1983). قطعت جين غراي ذلك الرابط لاحقًا، لكن مصدر طاقة هائلًا يكفي لإعادتها باينري إلى حين."
      },
      "related": [
        {"id": "corsair", "kind": "ally"},
        {"id": "hepzibah", "kind": "ally"},
        {"id": "professor-x", "kind": "ally"},
        {"id": "storm", "kind": "ally"},
        {"id": "rogue", "kind": "enemy"}
      ],
      "titles": [
        "captain-marvel",
        "the-marvels"
      ],
      "placement": {
        "above": "air-walker"
      }
    },
    {
      "slug": "warbird",
      "affiliation": ["Avengers", "Kree"],
      "nameEn": "Warbird",
      "nameAr": "واربيرد",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/2/25/Carol_Danvers_%28Earth-616%29_from_Avengers_Vol_3_70_001.jpg/revision/latest?cb=20210410092745",
      "species": "Human-Kree hybrid",
      "powers": [
        {
          "en": "Cut off from Binary's white-hole power",
          "ar": "انقطعت عن قوة الثقب الأبيض التي كانت لباينري"
        },
        {
          "en": "Still absorbs energy and fires it back",
          "ar": "ما زالت تمتص الطاقة وتعيد إطلاقها"
        },
        {
          "en": "Photon blasts, channelled through her fists",
          "ar": "انفجارات فوتونية تطلقها من قبضتيها"
        },
        {
          "en": "Strength, flight and durability past human",
          "ar": "قوة وطيران وصلابة تفوق البشر"
        },
        {
          "en": "Forced a Deviant army to surrender",
          "ar": "أجبرت جيشًا من الديفيانتس على الاستسلام"
        },
        {
          "en": "Too weak at first to reach orbit alone",
          "ar": "عجزت في البداية عن بلوغ المدار وحدها"
        }
      ],
      "origin": {
        "en": "Beast found that Binary could no longer reach the limitless energies she once channelled, so Carol renamed herself after an Air Force jet and hid the loss from the Avengers (Avengers #4, 1998).",
        "ar": "اكتشف بيست أن باينري لم تعد قادرة على بلوغ الطاقات اللامحدودة التي كانت تستمدّها، فاتخذت كارول اسمًا مستعارًا من طائرة مقاتلة في سلاح الجو وأخفت ضعفها عن الأفنجرز (Avengers، العدد 4، 1998)."
      },
      "related": [
        {"id": "iron-man", "kind": "ally"},
        {"id": "captain-america", "kind": "ally"},
        {"id": "beast", "kind": "ally"},
        {"id": "kang", "kind": "enemy"}
      ],
      "titles": [],
      "placement": {
        "below": "binary"
      }
    },
  ],
  "colossus": [
    {
      "slug": "phoenix-five",
      "affiliation": ["X-Men"],
      "category": "antivillain",
      "nameEn": "Phoenix Five Colossus",
      "nameAr": "كولوسس من خماسي الفينيكس",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/9/9c/Piotr_Rasputin_%28Earth-616%29_from_Avengers_vs._X-Men_Vol_1_6_0001.png/revision/latest?cb=20120706031536",
      "species": "Mutant",
      "powers": [
        {
          "en": "One fifth of the Phoenix Force",
          "ar": "خُمس قوة الفينيكس"
        },
        {
          "en": "Phoenix fire and Cyttorak's power at once",
          "ar": "نار الفينيكس وقوة سيتوراك معًا"
        },
        {
          "en": "With Magik, beat Thor and threw him in a volcano",
          "ar": "هزم ثور مع ماجيك ورمياه في بركان"
        },
        {
          "en": "Raised a farm in Siberia with Phoenix power",
          "ar": "أنشأ مزرعة في سيبيريا بقوة الفينيكس"
        },
        {
          "en": "Beat Spider-Man to a bloody pulp",
          "ar": "أشبع سبايدرمان ضربًا حتى أدماه"
        }
      ],
      "origin": {
        "en": "Already the Juggernaut, Colossus took a fifth of the split Phoenix Force on the Moon and hoped it would free him from Cyttorak's pull.",
        "ar": "كان كولوسس جاغرنوت بالفعل حين حلّ فيه خُمس قوة الفينيكس المنشطرة على القمر، وأمل أن تحرره من سطوة سيتوراك."
      },
      "related": [
        {"id": "phoenix", "kind": "host"},
        {"id": "kitty-pryde", "kind": "love"},
        {"id": "magik", "kind": "family"},
        {"id": "cyclops", "kind": "ally"},
        {"id": "emma-frost", "kind": "ally"},
        {"id": "namor", "kind": "ally"},
        {"id": "spider-man", "kind": "enemy"}
      ],
      "titles": [],
      "placement": {
        "below": "rachel-summers"
      }
    },
    {
      "slug": "juggernaut",
      "affiliation": ["X-Men"],
      "nameEn": "Colossus as the Juggernaut",
      "nameAr": "كولوسس الجاغرنوت",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/c/c5/Uncanny_X-Men_Vol_1_543_Textless.jpg/revision/latest?cb=20110821003820",
      "species": "Mutant",
      "powers": [
        {
          "en": "The power of Cyttorak, on top of steel",
          "ar": "قوة سيتوراك فوق جسد من فولاذ"
        },
        {
          "en": "Turned the fight against Kuurth at once",
          "ar": "قلب المعركة ضد كورث في الحال"
        },
        {
          "en": "Overpowered the Red Hulk under the sea",
          "ar": "تغلّب على هالك الأحمر تحت البحر"
        },
        {
          "en": "Unstoppable once he starts moving",
          "ar": "لا يوقفه شيء متى انطلق"
        },
        {
          "en": "Grows spikes and claws when he loses control",
          "ar": "تنبت له أشواك ومخالب حين يفقد السيطرة"
        }
      ],
      "origin": {
        "en": "When Cain Marko turned to the Serpent as Kuurth, Cyttorak took his power back, and Colossus offered himself in place of his sister Magik as the new Juggernaut.",
        "ar": "حين انضم كين ماركو إلى الأفعى باسم كورث، استرد سيتوراك قوته، فقدّم كولوسس نفسه بدلًا من أخته ماجيك ليصبح الجاغرنوت الجديد."
      },
      "related": [
        {"id": "cyttorak", "kind": "host"},
        {"id": "kitty-pryde", "kind": "love"},
        {"id": "magik", "kind": "family"},
        {"id": "cyclops", "kind": "ally"},
        {"id": "juggernaut", "kind": "enemy"}
      ],
      "titles": [],
      "placement": {
        "above": "thaddeus-ross"
      }
    },
  ],
  "cyclops": [
    {
      "slug": "phoenix-five",
      "affiliation": ["X-Men"],
      "category": "antivillain",
      "nameEn": "Phoenix Five Cyclops",
      "nameAr": "سايكلوبس من خماسي الفينيكس",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/7/70/Avengers_vs._X-Men_Vol_1_6_Textless.jpg/revision/latest?cb=20120607064204",
      "species": "Mutant",
      "powers": [
        {
          "en": "A fifth of the Phoenix, growing as hosts fell",
          "ar": "خُمس قوة الفينيكس، ويزداد كلما سقط مضيف"
        },
        {
          "en": "Cosmic fire, flight, and power over matter",
          "ar": "نار كونية وطيران وتحكّم في المادة"
        },
        {
          "en": "Caught Mjolnir and blasted Thor away",
          "ar": "أمسك ميولنير وأطاح بثور بضربة"
        },
        {
          "en": "Peeled Iron Man's armour off with a gesture",
          "ar": "نزع درع آيرون مان بإشارة من يده"
        },
        {
          "en": "Beat the Avengers with Emma alone",
          "ar": "هزم المنتقمين مع إيما وحدهما"
        },
        {
          "en": "Fed the world and declared no more war",
          "ar": "أطعم العالم وأعلن نهاية الحروب"
        }
      ],
      "origin": {
        "en": "When Iron Man's weapon split the Phoenix Force on the Moon, one fifth of it took Cyclops as its host, and he led the Phoenix Five in remaking the world.",
        "ar": "حين شطر سلاح آيرون مان قوة الفينيكس على القمر، حلّ خُمسها في سايكلوبس، فقاد خماسي الفينيكس لإعادة تشكيل العالم."
      },
      "related": [
        {"id": "phoenix", "kind": "host"},
        {"id": "emma-frost", "kind": "love"},
        {"id": "namor", "kind": "ally"},
        {"id": "colossus", "kind": "ally"},
        {"id": "magik", "kind": "ally"},
        {"id": "hope-summers", "kind": "ally"},
        {"id": "captain-america", "kind": "enemy"},
        {"id": "iron-man", "kind": "enemy"},
        {"id": "wolverine", "kind": "enemy"}
      ],
      "titles": [],
      "placement": {
        "below": "grandmaster"
      }
    },
    {
      "slug": "dark-phoenix",
      "affiliation": [],
      "category": "villain",
      "nameEn": "Dark Phoenix Cyclops",
      "nameAr": "سايكلوبس الفينيكس المظلم",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/2/23/Scott_Summers_%28Earth-616%29_from_Avengers_vs._X-Men_Vol_1_11_0001.jpg/revision/latest?cb=20120912154419",
      "species": "Mutant",
      "powers": [
        {
          "en": "The whole Phoenix Force, in one host",
          "ar": "قوة الفينيكس كاملة في جسد واحد"
        },
        {
          "en": "Quakes, eruptions and fire rained worldwide",
          "ar": "زلازل وبراكين ونار تمطر على العالم كله"
        },
        {
          "en": "Killed Charles Xavier with one blast",
          "ar": "قتل تشارلز إكزافيير بضربة واحدة"
        },
        {
          "en": "Tore Emma's share out of her by force",
          "ar": "انتزع حصة إيما منها بالقوة"
        },
        {
          "en": "Swept Thor and the Avengers aside",
          "ar": "أطاح بثور والمنتقمين جانبًا"
        },
        {
          "en": "Brought down only by Hope and Wanda",
          "ar": "لم تُسقطه إلا هوب وواندا معًا"
        }
      ],
      "origin": {
        "en": "With only Emma left beside him, Cyclops tore her share of the Phoenix Force away and held all of it alone; when Xavier tried to stop him, he killed him and became the Dark Phoenix.",
        "ar": "حين لم يبقَ معه سوى إيما، انتزع سايكلوبس حصتها من قوة الفينيكس وحمل القوة كلها وحده، وحين حاول إكزافيير إيقافه قتله فصار الفينيكس المظلم."
      },
      "related": [
        {"id": "phoenix", "kind": "host"},
        {"id": "emma-frost", "kind": "enemy"},
        {"id": "professor-x", "kind": "enemy"},
        {"id": "captain-america", "kind": "enemy"},
        {"id": "hope-summers", "kind": "enemy"},
        {"id": "scarlet-witch", "kind": "enemy"}
      ],
      "titles": [],
      "placement": {
        "below": "korvac"
      }
    },
  ],
  "daredevil": [
    {
      "slug": "shadowland",
      "affiliation": ["The Hand"],
      "category": "villain",
      "nameEn": "Shadowland Daredevil",
      "nameAr": "ديرديفل أرض الظلال",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/1/16/Daredevil_Vol_2_511_Textless.jpg/revision/latest?cb=20250118232541",
      "species": "Human host",
      "powers": [
        {
          "en": "Overpowered Iron Fist and Shang-Chi",
          "ar": "تغلّب على آيرون فيست وشانغ تشي"
        },
        {
          "en": "Survived Wolverine's claws, threw him aside",
          "ar": "نجا من مخالب ولفرين ورماه جانبًا"
        },
        {
          "en": "Immune to Ghost Rider, and drained his fire",
          "ar": "محصّن من غوست رايدر وامتصّ ناره"
        },
        {
          "en": "Fought eight street heroes at once",
          "ar": "قاتل ثمانية من أبطال الشوارع دفعة واحدة"
        },
        {
          "en": "Commands the Hand's ninja army",
          "ar": "يقود جيش نينجا جماعة اليد"
        },
        {
          "en": "His evil drove Hell's Kitchen to riot",
          "ar": "شرّه دفع هيلز كيتشن إلى الفوضى"
        }
      ],
      "origin": {
        "en": "The Snakeroot cult made Matt the vessel of the Beast of the Hand while he ruled the ninja clan from his fortress, Shadowland. His first act in the new black suit was to kill Bullseye with a sai.",
        "ar": "جعلت طائفة سنيكروت مات وعاءً لوحش جماعة اليد بينما كان يحكم عشيرة النينجا من قلعته أرض الظلال. وكان أول ما فعله ببدلته السوداء الجديدة أن قتل بولزآي بخنجر الساي."
      },
      "related": [
        {"id": "typhoid-mary", "kind": "ally"},
        {"id": "white-tiger", "kind": "ally"},
        {"id": "black-tarantula", "kind": "ally"},
        {"id": "bullseye", "kind": "enemy"},
        {"id": "kingpin", "kind": "enemy"},
        {"id": "iron-fist", "kind": "enemy"},
        {"id": "luke-cage", "kind": "enemy"},
        {"id": "spider-man", "kind": "enemy"},
        {"id": "punisher", "kind": "enemy"}
      ],
      "titles": [],
      "placement": {
        "below": "krakoa"
      }
    },
    {
      "slug": "god-without-fear",
      "affiliation": [],
      "nameEn": "God Without Fear",
      "nameAr": "الإله الذي لا يعرف الخوف",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/2/22/War_of_the_Realms_Vol_1_3_Young_Guns_Variant_Textless.jpg/revision/latest?cb=20190220202027",
      "species": "God",
      "powers": [
        {
          "en": "Hofund, Heimdall's sword, made him a god",
          "ar": "هوفوند، سيف هايمدال، جعله إلهًا"
        },
        {
          "en": "All-sight: sees again, hears stars die",
          "ar": "بصيرة شاملة: عاد يرى ويسمع موت النجوم"
        },
        {
          "en": "Rebuilt the Bifrost and guarded it",
          "ar": "أعاد بناء جسر بيفروست وتولّى حراسته"
        },
        {
          "en": "Stood through a breath that froze every hero",
          "ar": "صمد لنَفَس جمّد كل الأبطال من حوله"
        },
        {
          "en": "Divine strength against frost giants, trolls",
          "ar": "قوة إلهية أمام عمالقة الجليد والترولات"
        },
        {
          "en": "The sword tells him how to beat any foe",
          "ar": "السيف يكشف له كيف يهزم أي خصم"
        }
      ],
      "origin": {
        "en": "With Malekith's war on Midgard and Heimdall blinded, Heimdall gave Matt his sword Hofund, turning him into the new guardian of the Bifrost. The power left him when the war ended.",
        "ar": "حين اجتاحت حرب ماليكيث الأرض وفقد هايمدال بصره، سلّم هايمدال سيفه هوفوند إلى مات فصار الحارس الجديد لجسر بيفروست. وفارقته القوة حين انتهت الحرب."
      },
      "related": [
        {"id": "heimdall", "kind": "ally"},
        {"id": "thor", "kind": "ally"},
        {"id": "malekith", "kind": "enemy"}
      ],
      "titles": [],
      "placement": {
        "below": "heimdall"
      }
    },
    {
      "slug": "hand-of-god",
      "affiliation": [],
      "nameEn": "Daredevil, Hand of God",
      "nameAr": "ديرديفل، يد الله",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/d/d8/Matthew_Murdock_%28Earth-616%29_from_Daredevil_Vol_7_12_001.jpg/revision/latest?cb=20230707041933",
      "species": "Mutate",
      "powers": [
        {
          "en": "Slew the Beast of the Hand in Hell",
          "ar": "قتل وحش جماعة اليد في الجحيم"
        },
        {
          "en": "Weapons of holy light that kill great demons",
          "ar": "أسلحة من نور إلهي تقتل كبار الشياطين"
        },
        {
          "en": "Radar grown to sense everything around him",
          "ar": "رادار اتّسع حتى صار يحسّ بكل ما حوله"
        },
        {
          "en": "Fought through Hell's demons to the Beast",
          "ar": "شقّ طريقه بين شياطين الجحيم حتى الوحش"
        },
        {
          "en": "Freed the stolen souls of Stick and Foggy",
          "ar": "حرّر روحَي ستيك وفوغي المسروقتين"
        }
      ],
      "origin": {
        "en": "To end the Hand for good, Matt took his own life in a Japanese cave and went down into Hell as a soul. His faith lit him with holy power there, and he named himself the Hand of God.",
        "ar": "لكي ينهي جماعة اليد إلى الأبد، أنهى مات حياته في كهف ياباني ونزل إلى الجحيم روحًا. هناك أشعل إيمانه فيه قوة مقدّسة، فسمّى نفسه يد الله."
      },
      "related": [
        {"id": "elektra", "kind": "love"},
        {"id": "punisher", "kind": "enemy"}
      ],
      "titles": [],
      "placement": {
        "below": "wong"
      }
    },
  ],
  "deadpool": [
    {
      "slug": "lady-deadpool",
      "existing": "lady-deadpool"
    },
    {
      "slug": "gwenpool",
      "existing": "gwenpool"
    },
    {
      "slug": "dogpool",
      "nameEn": "Dogpool",
      "nameAr": "دوغبول",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/8/8b/Mary_Puppins_%28Earth-TRN872%29_from_Deadpool_%26_Wolverine_004.png/revision/latest?cb=20250326145331",
      "category": "supporting",
      "species": "Mutate",
      "powers": [
        {
          "en": "A dog in a Deadpool suit",
          "ar": "كلبة ببذلة ديدبول"
        },
        {
          "en": "The comics' Dogpool heals from any wound",
          "ar": "دوغبول القصص المصوّرة يشفى من أي جرح"
        },
        {
          "en": "Runs straight at danger, tongue out",
          "ar": "تركض نحو الخطر ولسانها يتدلى"
        },
        {
          "en": "Won Deadpool over at first sight",
          "ar": "أسرت قلب ديدبول من أول نظرة"
        }
      ],
      "origin": {
        "en": "In Deadpool & Wolverine she is Mary Puppins, a very ugly dog who lives in the Void with Nicepool, and Deadpool wants her the moment he sees her. The Dogpool of the comics is another dog: a make-up test animal left with a healing factor, who became a circus act.",
        "ar": "في فيلم «ديدبول وولفرين» هي ماري بابنز، كلبة شديدة القبح تعيش في الفراغ مع نايسبول، ويريدها ديدبول لحظة يراها. أما دوغبول القصص المصوّرة فكلب آخر: حيوان تجارب لمستحضرات التجميل اكتسب قدرة الشفاء، ثم صار نجم سيرك."
      },
      "titles": [
        "deadpool-and-wolverine"
      ],
      "placement": {
        "above": "jeff-the-land-shark"
      },
      "affiliation": [
        "Kind: Animal"
      ],
      "related": [{"id": "wolverine", "kind": "friend"}]
    },
    {
      "slug": "kills-the-marvel-universe",
      "affiliation": [],
      "category": "villain",
      "nameEn": "Deadpool Kills the Marvel Universe",
      "nameAr": "ديدبول يقتل عالم مارفل",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/9/9a/Deadpool_Kills_the_Marvel_Universe_Vol_1_1_Textless.jpg/revision/latest?cb=20120517034104",
      "species": "Mutate",
      "powers": [
        {
          "en": "Wade's healing factor, blades and guns",
          "ar": "عامل شفاء وايد، وسيوفه ومسدساته"
        },
        {
          "en": "Killed every hero and villain on his Earth",
          "ar": "قتل كل أبطال أرضه وأشرارها"
        },
        {
          "en": "Crushed Thor under his own hammer",
          "ar": "سحق ثور بمطرقته نفسها"
        },
        {
          "en": "Killed the Hulk asleep, as Banner",
          "ar": "قتل الهالك نائمًا وهو بانر"
        },
        {
          "en": "Killed Uatu, Thanos, the Surfer, Galactus",
          "ar": "قتل أواتو وثانوس والراكب الفضي وجالاكتوس"
        },
        {
          "en": "Uses stolen Pym and Richards tech",
          "ar": "يستعمل تقنيات مسروقة من بيم وريتشاردز"
        }
      ],
      "origin": {
        "en": "A doctor meant to cure Wade's voices left him with one: it told him the world was a story, and that he should kill everyone in it.",
        "ar": "طبيب أراد أن يشفيه من أصواته فأبقى له صوتًا واحدًا، أخبره أن العالم مجرد حكاية، وأن عليه قتل كل من فيها."
      },
      "related": [
        {"id": "psycho-man", "kind": "enemy"},
        {"id": "taskmaster", "kind": "enemy"},
        {"id": "spider-man", "kind": "enemy"},
        {"id": "wolverine", "kind": "enemy"},
        {"id": "mister-fantastic", "kind": "enemy"},
        {"id": "professor-x", "kind": "enemy"}
      ],
      "titles": [],
      "placement": {
        "below": "living-monolith"
      }
    },
    {
      "slug": "headpool",
      "nameEn": "Headpool",
      "nameAr": "هيدبول",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/4/4e/Deadpool_Merc_with_a_Mouth_Vol_1_2_Textless.jpg/revision/latest?cb=20090709132634",
      "category": "antihero",
      "species": "Mutate",
      "powers": [
        {
          "en": "A zombie head that will not die",
          "ar": "رأس زومبي لا يموت"
        },
        {
          "en": "One bite passes on the zombie plague",
          "ar": "عضّة واحدة تنقل وباء الزومبي"
        },
        {
          "en": "Infected a whole tribe under the sea",
          "ar": "أصاب قبيلة كاملة تحت البحر"
        },
        {
          "en": "Talks, plots and never stops",
          "ar": "يتكلم ويخطط ولا يسكت"
        },
        {
          "en": "Helpless until somebody carries him",
          "ar": "عاجز ما لم يحمله أحد"
        }
      ],
      "origin": {
        "en": "He is the Deadpool of the Marvel Zombies world. He crossed into the main one, was cut to pieces by a boat's propeller, and only the head was left. Deadpool found it worshipped as a god in the Savage Land, and took it along. It later joined the Deadpool Corps.",
        "ar": "هو ديدبول عالم «مارفل زومبيز». عبر إلى العالم الأساسي فقطّعته مروحة قارب ولم يبقَ منه سوى الرأس. وجده ديدبول يُعبد إلهًا في الأرض المتوحشة فأخذه معه، ثم انضم الرأس لاحقًا إلى فيلق ديدبول."
      },
      "titles": [
        "deadpool-and-wolverine"
      ],
      "placement": {
        "above": "peggy-carter"
      },
      "affiliation": [
        "Deadpool Corps",
        "Kind: Zombie"
      ],
      "related": [
        {
          "id": "man-thing",
          "kind": "ally"
        }
      ]
    },
    {
      "slug": "weapon-xi",
      "affiliation": ["Weapon X"],
      "category": "villain",
      "nameEn": "Weapon XI",
      "nameAr": "السلاح الحادي عشر",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/e/e8/Wade_Wilson_%28Earth-41578%29_from_X-Men_Origins_Wolverine_%28film%29_0010.jpg/revision/latest?cb=20101124014143",
      "species": "Mutant",
      "powers": [
        {
          "en": "Teleports, with John Wraith's power",
          "ar": "ينتقل آنيًا بقدرة جون ريث"
        },
        {
          "en": "Optic blasts, with Cyclops's power",
          "ar": "أشعة بصرية بقدرة سايكلوبس"
        },
        {
          "en": "Wolverine's healing factor",
          "ar": "عامل شفاء وولفرين"
        },
        {
          "en": "Adamantium blades out of his forearms",
          "ar": "نصلا أدامانتيوم يخرجان من ساعديه"
        },
        {
          "en": "Survived being beheaded",
          "ar": "نجا من قطع رأسه"
        },
        {
          "en": "Fought Logan and Creed at once",
          "ar": "قاتل لوغان وكريد معًا"
        }
      ],
      "origin": {
        "en": "Stryker took the mercenary Wade Wilson, sealed his mouth shut and grafted other mutants' powers onto him, to make a killer of mutants.",
        "ar": "أخذ سترايكر المرتزق وايد ويلسون، فخاط فمه وزرع فيه قدرات متحولين آخرين، ليصنع منه قاتلًا للمتحولين."
      },
      "related": [
        {"id": "william-stryker", "kind": "enemy"},
        {"id": "wolverine", "kind": "enemy"},
        {"id": "sabretooth", "kind": "enemy"}
      ],
      "titles": [
        "x-men-origins-wolverine",
        "deadpool-2"
      ],
      "placement": {
        "below": "hybrid"
      }
    },
    {
      "slug": "nicepool",
      "nameEn": "Nicepool",
      "nameAr": "نايسبول",
      "image": "/art/deadpool-nicepool.jpg",
      "category": "supporting",
      "species": "Human",
      "powers": [
        {
          "en": "No healing factor at all",
          "ar": "بلا أي قدرة على الشفاء"
        },
        {
          "en": "Two swords, and perfect hair",
          "ar": "سيفان وشعر مثالي"
        },
        {
          "en": "Knows that he is in a film",
          "ar": "يعرف أنه في فيلم"
        },
        {
          "en": "Used as a human shield, and died of it",
          "ar": "استُخدم درعًا بشريًا فمات"
        }
      ],
      "origin": {
        "en": "This Deadpool of Deadpool & Wolverine was never experimented on, so his face is perfect and so are his manners. He lives in the Void with Dogpool and lends the heroes his car. Deadpool hides behind him in the last fight, sure that he will heal. He does not.",
        "ar": "لم تُجرَ أي تجارب على ديدبول هذا في فيلم «ديدبول وولفرين»، فوجهه مثالي وأخلاقه كذلك. يعيش في الفراغ مع دوغبول ويعير البطلين سيارته. يحتمي به ديدبول في المعركة الأخيرة واثقًا من أنه سيشفى، لكنه لا يشفى."
      },
      "titles": [
        "deadpool-and-wolverine"
      ],
      "placement": {
        "below": "peter-wisdom"
      },
      "affiliation": [],
      "related": [{"id": "wolverine", "kind": "friend"},{"id": "cassandra-nova", "kind": "enemy"}]
    },
    {
      "slug": "venompool",
      "nameEn": "Venompool",
      "nameAr": "فينومبول",
      "image": "/art/deadpool-venompool.jpg",
      "category": "antihero",
      "species": "Symbiote host",
      "powers": [
        {
          "en": "Deadpool's healing, with a symbiote on top",
          "ar": "شفاء ديدبول ومعه سيمبيوت"
        },
        {
          "en": "Erased Galactus and the Beyonder with one gun",
          "ar": "محا جالاكتوس والبيوندر بسلاح واحد"
        },
        {
          "en": "Killed every hero and villain on his Earth",
          "ar": "قتل كل بطل وشرير في أرضه"
        },
        {
          "en": "Fangs, claws and a very long tongue",
          "ar": "أنياب ومخالب ولسان طويل جدًا"
        },
        {
          "en": "His symbiote once settled in his hair",
          "ar": "استقر السيمبيوت يومًا في شعره"
        }
      ],
      "origin": {
        "en": "What if Spider-Man's black suit had left him for Deadpool? Galactus had hired this one to kill the Beyonder, and he went partying with him instead. He became the hero he wanted to be, then killed everyone else who was admired so that he would be the only one.",
        "ar": "ماذا لو تركت البذلة السوداء سبايدر مان واختارت ديدبول؟ كان جالاكتوس قد استأجره لقتل البيوندر، فذهب يحتفل معه بدلًا من ذلك. صار البطل الذي أراد أن يكونه، ثم قتل كل من يُعجب به الناس كي يبقى الوحيد."
      },
      "titles": [],
      "placement": {
        "below": "venom"
      },
      "affiliation": [],
      "related": [
        {
          "id": "galactus",
          "kind": "enemy"
        },
        {
          "id": "spider-man",
          "kind": "enemy"
        }
      ]
    },
    {
      "slug": "zenpool",
      "nameEn": "Zenpool",
      "nameAr": "زينبول",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/1/19/Deadpool_Vol_4_37_Textless.jpg/revision/latest?cb=20140818225922",
      "category": "hero",
      "species": "Mutate",
      "powers": [
        {
          "en": "Heals from anything, as ever",
          "ar": "يشفى من أي شيء كعادته"
        },
        {
          "en": "Will not kill anybody any more",
          "ar": "لم يعد يقتل أحدًا"
        },
        {
          "en": "Talked Apocalypse out of killing",
          "ar": "أقنع أبوكاليبس بالعدول عن القتل"
        },
        {
          "en": "Calm, for the first time in his life",
          "ar": "هادئ لأول مرة في حياته"
        }
      ],
      "origin": {
        "en": "During AXIS a spell turned heroes cruel and villains kind. It gave Deadpool peace. He swapped the red suit for white wrappings and preached kindness to people who were trying to kill him. When the spell was reversed he went back to normal, but kept a conscience.",
        "ar": "في قصة «أكسيس» قلبت تعويذة الأبطال قساة والأشرار طيبين، أما ديدبول فمنحته السلام. استبدل بالبذلة الحمراء لفائف بيضاء، وراح يدعو إلى اللطف من يحاولون قتله. ولمّا زالت التعويذة عاد كما كان، لكن بقي له ضمير."
      },
      "titles": [],
      "placement": {
        "below": "lady-deadpool"
      },
      "affiliation": [],
      "related": [
        {
          "id": "apocalypse",
          "kind": "ally"
        },
        {
          "id": "red-skull",
          "kind": "enemy"
        }
      ]
    },
    {
      "slug": "kidpool",
      "nameEn": "Kidpool",
      "nameAr": "كيدبول",
      "image": "/art/deadpool-kidpool.jpg",
      "category": "antihero",
      "species": "Human",
      "powers": [
        {
          "en": "A trained swordsman, and still at school",
          "ar": "مبارز بارع وما زال في المدرسة"
        },
        {
          "en": "Two laser swords he stole",
          "ar": "سيفان ليزريان سرقهما"
        },
        {
          "en": "Fought a whole school of mutants at the prom",
          "ar": "قاتل مدرسة متحوّلين كاملة في الحفل"
        },
        {
          "en": "Recruited to help save the multiverse",
          "ar": "جُنّد للمساعدة في إنقاذ الأكوان"
        }
      ],
      "origin": {
        "en": "In his world Professor X runs an orphanage for boys, and Wade is the pupil nobody can stand. He ruins the school dance, picks a fight with young Wolverine and walks out. The grown-up Deadpool is waiting outside with an offer. He also turns up in Deadpool & Wolverine.",
        "ar": "في عالمه يدير بروفيسور إكس دارًا للأيتام، ووايد هو التلميذ الذي لا يطيقه أحد. يفسد حفل المدرسة ويتشاجر مع وولفرين الصغير ويرحل. فيجد ديدبول البالغ ينتظره في الخارج ومعه عرض. ويظهر أيضًا في فيلم «ديدبول وولفرين»."
      },
      "titles": [
        "deadpool-and-wolverine"
      ],
      "placement": {
        "below": "phyla-vell"
      },
      "affiliation": [
        "Deadpool Corps"
      ],
      "related": [
        {
          "id": "wolverine",
          "kind": "enemy"
        },
        {
          "id": "cyclops",
          "kind": "ally"
        }
      ]
    },
    {
      "slug": "king-deadpool",
      "nameEn": "King Deadpool",
      "nameAr": "الملك ديدبول",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/1/19/Deadpool_Vol_7_1_Finch_Variant_Textless.jpg/revision/latest?cb=20210305175824",
      "category": "antihero",
      "species": "Mutate",
      "powers": [
        {
          "en": "King of every monster on Staten Island",
          "ar": "ملك كل وحوش ستاتن آيلاند"
        },
        {
          "en": "Won the crown by killing the last king",
          "ar": "نال التاج بقتل الملك السابق"
        },
        {
          "en": "Fought a Bone Beast queen with a Bloodstone",
          "ar": "قاتل ملكة وحوش العظام بحجر دم"
        },
        {
          "en": "Heals even from being blown to pieces",
          "ar": "يشفى حتى لو تفجّر إلى أشلاء"
        },
        {
          "en": "Defied Captain America for his monsters",
          "ar": "تحدّى كابتن أمريكا من أجل وحوشه"
        }
      ],
      "origin": {
        "en": "Deadpool was hired to kill the king of the monsters, who had taken over Staten Island. Under monster law, whoever kills the king becomes the king. He took the job badly at first and then seriously, with the monster hunter Elsa Bloodstone at his side.",
        "ar": "استُؤجر ديدبول لقتل ملك الوحوش الذي استولى على ستاتن آيلاند. وقانون الوحوش يقول إن من يقتل الملك يصير ملكًا. استهان بالمنصب أولًا ثم أخذه بجدية، وإلى جانبه صائدة الوحوش إلسا بلَدستون."
      },
      "titles": [],
      "placement": {
        "above": "deadpool"
      },
      "affiliation": [],
      "related": [
        {
          "id": "elsa-bloodstone",
          "kind": "ally"
        },
        {
          "id": "kraven",
          "kind": "enemy"
        },
        {
          "id": "captain-america",
          "kind": "enemy"
        }
      ]
    },
    {
      "slug": "back-in-black",
      "affiliation": [],
      "nameEn": "Deadpool: Back in Black",
      "nameAr": "ديدبول بالأسود",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/c/c8/Deadpool_Back_in_Black_Vol_1_1_Textless.jpg/revision/latest?cb=20160725205555",
      "species": "Symbiote host",
      "powers": [
        {
          "en": "Wade's healing, with a symbiote on top",
          "ar": "شفاء وايد، ومعه سيمبيوت"
        },
        {
          "en": "Symbiote strength, past his own",
          "ar": "قوة السيمبيوت، فوق قوته هو"
        },
        {
          "en": "Shapeshifts into any disguise",
          "ar": "يتنكّر بأي هيئة يشاء"
        },
        {
          "en": "Tendrils and webbing from the suit",
          "ar": "مجسّات وشِباك تخرج من البدلة"
        },
        {
          "en": "Fire and sound tear it away",
          "ar": "النار والصوت ينتزعانه منه"
        }
      ],
      "origin": {
        "en": "After Spider-Man threw the alien suit off, it found Wade before it ever found Eddie Brock, and the two had a short, messy run together.",
        "ar": "بعد أن نزع سبايدر مان البدلة الفضائية عنه، وجدت وايد قبل أن تجد إيدي بروك، فخاض الاثنان معًا مغامرة قصيرة وفوضوية."
      },
      "related": [
        {"id": "venom", "kind": "host"},
        {"id": "spider-man", "kind": "ally"}
      ],
      "titles": [],
      "placement": {
        "below": "scorn"
      }
    },
    {
      "slug": "evil-deadpool",
      "nameEn": "Evil Deadpool",
      "nameAr": "ديدبول الشرير",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/e/ef/Deadpool_Vol_3_45_Textless.jpg/revision/latest?cb=20110811221922",
      "category": "villain",
      "species": "Mutate",
      "powers": [
        {
          "en": "The same healing factor as Deadpool",
          "ar": "قدرة الشفاء نفسها التي لدى ديدبول"
        },
        {
          "en": "Matched him in fight after fight",
          "ar": "عادله قتالًا بعد قتال"
        },
        {
          "en": "Will do what Deadpool never would",
          "ar": "يفعل ما لا يفعله ديدبول أبدًا"
        },
        {
          "en": "A serum that stops healing brings him down",
          "ar": "يسقطه مصل يوقف الشفاء"
        }
      ],
      "origin": {
        "en": "A psychiatrist obsessed with Deadpool kept his lost body parts in her freezer. He threw them in the bin, they thawed, and they healed together into one man with mismatched limbs. The new man had Wade's memories and skills, and wanted to ruin his name.",
        "ar": "احتفظت طبيبة نفسية مهووسة بديدبول بأطرافه المقطوعة في مجمّدها. رماها في القمامة فذابت والتحمت في رجل واحد بأطراف غير متطابقة. وكانت لهذا الرجل ذكريات وايد ومهاراته، وأراد أن يلوّث اسمه."
      },
      "titles": [],
      "placement": {
        "below": "x-23"
      },
      "affiliation": [],
      "related": [
        {
          "id": "captain-america",
          "kind": "enemy"
        }
      ]
    },
  ],
  "doctor-doom": [
    {
      "slug": "god-emperor",
      "affiliation": ["Magic"],
      "nameEn": "God Emperor Doom",
      "nameAr": "الإمبراطور الإله دووم",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/1/16/Secret_Wars_Vol_1_4_Textless.jpg/revision/latest?cb=20191224161630",
      "species": "God",
      "powers": [
        {
          "en": "The Beyonders' power, taken whole",
          "ar": "قوة البيوندرز، انتزعها كاملة"
        },
        {
          "en": "Built Battleworld from a dead multiverse",
          "ar": "بنى عالم المعركة من أكوان ميتة"
        },
        {
          "en": "Killed the Beyonders, with Strange",
          "ar": "قتل البيوندرز مع سترينج"
        },
        {
          "en": "Shrugged off the Phoenix, killed its host",
          "ar": "لم يبالِ بلهيب العنقاء، وقتل حامله"
        },
        {
          "en": "Tore out Thanos's spine by hand",
          "ar": "انتزع عمود ثانوس الفقري بيده"
        },
        {
          "en": "Rewrote a whole world's memory",
          "ar": "أعاد كتابة ذاكرة عالم بأكمله"
        }
      ],
      "origin": {
        "en": "With Doctor Strange and the Molecule Man, Doom killed the Beyonders and took their power. When the multiverse died he built Battleworld from what was left, and ruled it as its god.",
        "ar": "قتل دووم البيوندرز مع دكتور سترينج ورجل الجزيئات، واستولى على قوتهم. ولمّا مات الكون المتعدد بنى من بقاياه عالم المعركة، وحكمه إلهًا."
      },
      "related": [
        {"id": "invisible-woman", "kind": "love"},
        {"id": "valeria-richards", "kind": "family"},
        {"id": "franklin-richards", "kind": "family"},
        {"id": "molecule-man", "kind": "ally"},
        {"id": "doctor-strange", "kind": "ally"},
        {"id": "mister-fantastic", "kind": "enemy"},
        {"id": "the-beyonders", "kind": "enemy"},
        {"id": "thanos", "kind": "enemy"},
        {"id": "black-panther", "kind": "enemy"}
      ],
      "titles": [],
      "placement": {
        "below": "the-one-below-all"
      }
    },
    {
      "slug": "infamous-iron-man",
      "affiliation": ["Magic"],
      "category": "antihero",
      "nameEn": "Infamous Iron Man",
      "nameAr": "الرجل الحديدي سيّئ السمعة",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/4/43/Infamous_Iron_Man_Vol_1_1_Textless.jpg/revision/latest?cb=20160725162030",
      "species": "Human",
      "powers": [
        {
          "en": "A Stark armour: flight, repulsors, cloaking",
          "ar": "درع من صنع ستارك: طيران ونبضات وتخفٍّ"
        },
        {
          "en": "Beat the Thing and the Torch together",
          "ar": "هزم الشيء والشعلة البشرية معًا"
        },
        {
          "en": "Pinned the Thing in place with a spell",
          "ar": "شلّ حركة الشيء بتعويذة"
        },
        {
          "en": "Banishes a foe elsewhere with one spell",
          "ar": "ينفي خصمه إلى مكان آخر بتعويذة واحدة"
        },
        {
          "en": "Mephisto tormented him, and was banished",
          "ar": "عذّبه ميفيستو، فانتهى منفيًّا"
        },
        {
          "en": "One of the smartest men alive",
          "ar": "من أذكى الرجال على قيد الحياة"
        }
      ],
      "origin": {
        "en": "Empty after his time as a god, Doom tried the opposite of ruling. With Tony Stark in a coma, he took up the Iron Man name to do penance.",
        "ar": "خرج دووم من تجربة الألوهية خاويًا، فجرّب عكس الحكم. ولمّا دخل توني ستارك في غيبوبة، حمل اسم الرجل الحديدي تكفيرًا عن ماضيه."
      },
      "related": [
        {"id": "cynthia-von-doom", "kind": "family"},
        {"id": "iron-man", "kind": "ally"},
        {"id": "the-thing", "kind": "enemy"},
        {"id": "mephisto", "kind": "enemy"},
        {"id": "the-hood", "kind": "enemy"}
      ],
      "titles": [],
      "placement": {
        "below": "kang"
      }
    },
    {
      "slug": "sorcerer-supreme",
      "affiliation": ["Magic"],
      "nameEn": "Doom, Sorcerer Supreme",
      "nameAr": "دووم، الساحر الأعظم",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/3/3f/Victor_von_Doom_%28Earth-616%29_from_Blood_Hunt_Vol_1_5_003.jpg/revision/latest?cb=20260220202354",
      "species": "Human",
      "powers": [
        {
          "en": "Lifted a Darkforce night off the whole world",
          "ar": "رفع ليل القوة المظلمة عن العالم كله"
        },
        {
          "en": "Beat the Avengers, FF and X-Men together",
          "ar": "هزم المنتقمين والأربعة الرائعين وإكس مِن معًا"
        },
        {
          "en": "Chaos magic that switched off the X-gene",
          "ar": "سحر فوضى عطّل جين إكس لدى المتحولين"
        },
        {
          "en": "Fixed all of reality in place, as he chose",
          "ar": "ثبّت الواقع كله على الصورة التي اختارها"
        },
        {
          "en": "Took Reed's magic and added it to his own",
          "ar": "انتزع سحر ريد وأضافه إلى سحره"
        },
        {
          "en": "Fought Dormammu; Eternity tried to kill him",
          "ar": "واجه دورمامو، وحاولت الأبدية قتله"
        }
      ],
      "origin": {
        "en": "Strange lent Doom the mantle to stop a vampire night that covered the world. Doom saved it, then refused to give the title back, and made himself Emperor of Earth.",
        "ar": "أعار سترينج دووم لقب الساحر الأعظم ليوقف ليلًا من مصاصي الدماء غطّى العالم. فأنقذ دووم العالم، ثم رفض ردّ اللقب، ونصّب نفسه إمبراطورًا على الأرض."
      },
      "related": [
        {"id": "valeria-richards", "kind": "family"},
        {"id": "doctor-strange", "kind": "enemy"},
        {"id": "mister-fantastic", "kind": "enemy"},
        {"id": "iron-man", "kind": "enemy"},
        {"id": "captain-america", "kind": "enemy"}
      ],
      "titles": [],
      "placement": {
        "below": "grandmaster"
      }
    },
    {
      "slug": "2099",
      "affiliation": [],
      "category": "antivillain",
      "nameEn": "Doom 2099",
      "nameAr": "دووم 2099",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/b/b1/Doom_2099_Vol_2_1_Fiumara_Variant_Textless.jpg/revision/latest?cb=20230507163945",
      "species": "Cyborg",
      "powers": [
        {
          "en": "Nanobots in his blood heal him",
          "ar": "روبوتات نانوية في دمه تشفيه"
        },
        {
          "en": "Armour a century ahead of the first",
          "ar": "درع متقدم بقرن على الأول"
        },
        {
          "en": "Swaps his mind into another body",
          "ar": "ينقل عقله إلى جسد آخر"
        },
        {
          "en": "Sorcery, when he can remember the words",
          "ar": "سحر، حين يتذكر كلماته"
        },
        {
          "en": "Conquered the United States, and ran it",
          "ar": "غزا الولايات المتحدة وحكمها"
        }
      ],
      "origin": {
        "en": "He wakes in 2099 with a scarred face, no army and a stranger on his throne. So he takes Latveria back, and then America, because the companies running it were doing it badly (Doom 2099 #1, 1993).",
        "ar": "يستيقظ عام 2099 بوجه مشوّه وبلا جيش، وعلى عرشه غريب. فيستعيد لاتفيريا ثم يأخذ أمريكا، لأن الشركات التي تديرها لا تحسن ذلك (Doom 2099، العدد 1، 1993)."
      },
      "titles": [],
      "placement": {
        "below": "epoch"
      },
      "related": [{"id": "spider-man-2099", "kind": "ally"},{"id": "cynthia-von-doom", "kind": "family"}]
    },
    {
      "slug": "ultimate",
      "affiliation": [],
      "category": "villain",
      "nameEn": "Ultimate Doctor Doom",
      "nameAr": "ألتيميت دكتور دووم",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/a/a1/Victor_Van_Damme_%28Earth-1610%29_from_Miles_Morales_Ultimate_Spider-Man_Vol_1_11_001.jpg/revision/latest?cb=20150313011109",
      "species": "Human mutate",
      "powers": [
        {
          "en": "A body turned to living metal",
          "ar": "جسد تحوّل إلى معدن حي"
        },
        {
          "en": "Tore zombies apart with his hands",
          "ar": "مزّق الزومبي بيديه"
        },
        {
          "en": "Breathes out poison gas",
          "ar": "ينفث غازًا سامًا"
        },
        {
          "en": "Spikes that fire from his forearms",
          "ar": "أشواك تنطلق من ساعديه"
        },
        {
          "en": "Magic, learned late and learned well",
          "ar": "سحر تعلّمه متأخرًا وأتقنه"
        }
      ],
      "origin": {
        "en": "Victor Van Damme changed one line of Reed's experiment to prove he knew better. The accident that made the Fantastic Four gave him hooves and a metal hide.",
        "ar": "غيّر فيكتور فان دام سطرًا في تجربة ريد ليثبت أنه الأعلم. والحادث الذي صنع الأربعة الرائعين منحه حوافر وجلدًا من معدن."
      },
      "titles": [],
      "placement": {
        "below": "ronan"
      },
      "related": [
        {
          "id": "mister-fantastic",
          "kind": "enemy"
        }
      ]
    }
  ],
  "doctor-strange": [
    {
      "slug": "strange-supreme",
      "affiliation": ["Masters of the Mystic Arts", "Magic", "Guardians of the Multiverse"],
      "category": "antivillain",
      "nameEn": "Strange Supreme",
      "nameAr": "سترينج الأعظم",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/a/a5/Stephen_Strange_%28Earth-91233%29_from_What_If...%3F_%28animated_series%29_Season_1_4_001.jpg/revision/latest?cb=20210930060930",
      "species": "Human",
      "powers": [
        {
          "en": "Absorbed scores of mystical beings",
          "ar": "امتصّ عشرات الكائنات السحرية"
        },
        {
          "en": "Broke his universe to save one life",
          "ar": "حطّم كونه لينقذ حياة واحدة"
        },
        {
          "en": "Beat, and swallowed, his better half",
          "ar": "هزم نصفه الأفضل وابتلعه"
        },
        {
          "en": "Guards Infinity Ultron in a pocket world",
          "ar": "يحرس ألترون اللانهائي في عالم جيبي"
        },
        {
          "en": "Bends time with the Eye of Agamotto",
          "ar": "يطوّع الزمن بعين أغاموتو"
        }
      ],
      "origin": {
        "en": "Strange could not let Christine's death stand. He fed on creature after creature for the power to undo it, and his universe collapsed around him.",
        "ar": "لم يحتمل سترينج موت كريستين، فراح يلتهم كائنًا بعد كائن ليملك قوة تمحو ما حدث، حتى انهار كونه من حوله."
      },
      "related": [{"id": "christine-palmer", "kind": "love"},{"id": "wong", "kind": "friend"},{"id": "the-watcher", "kind": "ally"},{"id": "infinity-ultron", "kind": "enemy"}],
      "titles": [
        "what-if-s1",
        "what-if-s2"
      ],
      "placement": {
        "below": "infinity-ultron"
      }
    },
    {
      "slug": "sinister-strange",
      "affiliation": ["Masters of the Mystic Arts", "Magic"],
      "category": "villain",
      "nameEn": "Sinister Strange",
      "nameAr": "سترينج الشرير",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/4/4c/Stephen_Strange_%28Earth-TRN954%29_from_Doctor_Strange_in_the_Multiverse_of_Madness_Promo_001.jpg/revision/latest?cb=20231209133003",
      "species": "Human",
      "powers": [
        {
          "en": "The Darkhold, read and kept",
          "ar": "الداركهولد، قرأه واحتفظ به"
        },
        {
          "en": "A third eye the Darkhold opened",
          "ar": "عين ثالثة فتحها الداركهولد"
        },
        {
          "en": "Caused the incursion that ended his world",
          "ar": "سبّب الاصطدام الذي أنهى عالمه"
        },
        {
          "en": "Fought with music turned into weapons",
          "ar": "قاتل بموسيقى صارت أسلحة"
        },
        {
          "en": "Sorcerer Supreme of his reality",
          "ar": "الساحر الأعظم في واقعه"
        }
      ],
      "origin": {
        "en": "In his world, Strange read the Darkhold to find a life where he was happy. Using it set off an incursion that destroyed his universe.",
        "ar": "في عالمه قرأ سترينج الداركهولد بحثًا عن حياة يكون فيها سعيدًا، فأطلق استعماله اصطدامًا بين كونين دمّر كونه."
      },
      "related": [{"id": "doctor-strange", "kind": "variant"},{"id": "doctor-strange", "kind": "enemy"},{"id": "christine-palmer", "kind": "love"}],
      "titles": [
        "doctor-strange-in-the-multiverse-of-madness"
      ],
      "placement": {
        "below": "doctor-strange"
      }
    },
  ],
  "drax": [
    {
      "slug": "classic",
      "affiliation": [],
      "nameEn": "Classic Drax the Destroyer",
      "nameAr": "دراكس المدمّر الكلاسيكي",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/a/ae/Arthur_Douglas_%28Earth-616%29_from_Official_Handbook_of_the_Marvel_Universe_Vol_2_17_0001.jpg/revision/latest?cb=20111020074655",
      "species": "Artificial being",
      "powers": [
        {
          "en": "Lifts about 40 tons, in a body made of earth",
          "ar": "يرفع نحو أربعين طنًا بجسد صُنع من التراب"
        },
        {
          "en": "Cosmic energy blasts that shatter meteors",
          "ar": "طاقة كونية من يديه تحطّم النيازك"
        },
        {
          "en": "Flies between stars, and lives in open space",
          "ar": "يطير بين النجوم ويعيش في الفضاء المفتوح"
        },
        {
          "en": "Telepathy: fought Thanos in a mind-war",
          "ar": "تخاطر ذهني نازل به ثانوس في حرب العقول"
        },
        {
          "en": "Fought Captain Marvel, and neither gave in",
          "ar": "قاتل كابتن مارفل ولم يستسلم أيٌّ منهما"
        },
        {
          "en": "Made by Kronos for one purpose: kill Thanos",
          "ar": "صنعه كرونوس لغاية واحدة: قتل ثانوس"
        }
      ],
      "origin": {
        "en": "Thanos killed Arthur Douglas and his family on a desert road. Mentor and Kronos caught his spirit and set it in a powerful body shaped from the earth, made for one job: destroying Thanos.",
        "ar": "قتل ثانوس آرثر دوغلاس وعائلته على طريق صحراوي، فالتقط مينتور وكرونوس روحه ووضعاها في جسد جبّار صيغ من التراب، صُنع لمهمة واحدة: القضاء على ثانوس."
      },
      "related": [
        {"id": "moondragon", "kind": "family"},
        {"id": "mentor", "kind": "ally"},
        {"id": "kronos", "kind": "ally"},
        {"id": "iron-man", "kind": "ally"},
        {"id": "thanos", "kind": "enemy"},
        {"id": "mar-vell", "kind": "enemy"}
      ],
      "titles": [],
      "placement": {
        "below": "sam-alexander"
      }
    },
    {
      "slug": "annihilation",
      "affiliation": ["Guardians of the Galaxy"],
      "nameEn": "Annihilation Drax",
      "nameAr": "دراكس حرب الإبادة",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/e/ec/Drax_the_Destroyer_Vol_1_4_Textless.jpg/revision/latest?cb=20130222211439",
      "species": "Artificial being",
      "powers": [
        {
          "en": "Lifts about 50 tons, in a smaller, faster body",
          "ar": "يرفع نحو خمسين طنًا بجسد أصغر وأسرع"
        },
        {
          "en": "Punched through Thanos and tore out his heart",
          "ar": "اخترق صدر ثانوس وانتزع قلبه"
        },
        {
          "en": "A killing aura flares when Thanos is near",
          "ar": "تتّقد حوله هالة قاتلة حين يقترب ثانوس"
        },
        {
          "en": "Superhuman smell; tracks Thanos anywhere",
          "ar": "حاسة شمّ خارقة، ويتعقّب ثانوس أينما كان"
        },
        {
          "en": "Heals fatal wounds; needs no air or food",
          "ar": "يشفى من جراح قاتلة، ولا يحتاج هواءً ولا طعامًا"
        },
        {
          "en": "No flight or cosmic blasts now: twin knives",
          "ar": "لا طيران ولا طاقة كونية بعد الآن، بل سكّينان"
        }
      ],
      "origin": {
        "en": "Killed by fellow escaped prisoners in Alaska, Drax's body smouldered for hours and rose again smaller, sharper and less cosmic, just before the Annihilation Wave hit.",
        "ar": "قتله سجناء فارّون معه في ألاسكا، فظلّ جسده يدخّن ساعات ثم نهض من جديد أصغر وأذكى وأقل قوة كونية، قبيل وصول موجة الإبادة."
      },
      "related": [
        {"id": "moondragon", "kind": "family"},
        {"id": "richard-rider", "kind": "ally"},
        {"id": "phyla-vell", "kind": "ally"},
        {"id": "gamora", "kind": "ally"},
        {"id": "ronan", "kind": "ally"},
        {"id": "thanos", "kind": "enemy"},
        {"id": "annihilus", "kind": "enemy"}
      ],
      "titles": [],
      "placement": {
        "below": "groot"
      }
    },
    {
      "slug": "infinity-watch",
      "affiliation": [],
      "nameEn": "Drax, Keeper of the Power Gem",
      "nameAr": "دراكس حارس حجر القوة",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/0/0d/Drax_Vol_1_2_Marvel_%2792_Variant_Textless.jpg/revision/latest?cb=20150917021745",
      "species": "Artificial being",
      "powers": [
        {
          "en": "The Power Gem: strength with almost no limit",
          "ar": "حجر القوة: قوة جسدية تكاد لا تُحدّ"
        },
        {
          "en": "Still lifts over 100 tons without the Gem",
          "ar": "يرفع أكثر من مئة طن حتى من دون الحجر"
        },
        {
          "en": "Flies close to light speed; runs at 65 mph",
          "ar": "يطير قرب سرعة الضوء ويعدو مئة كيلومتر بالساعة"
        },
        {
          "en": "His biggest body: 7'4\" and 1,050 pounds",
          "ar": "أضخم أجساده: قرابة مترين وربع ونصف طن"
        },
        {
          "en": "Fought the Hulk; Thor beat him for the Gem",
          "ar": "نازل هالك، وهزمه ثور وانتزع منه الحجر"
        },
        {
          "en": "A child's mind, broken by his own daughter",
          "ar": "عقل طفل، بعدما حطّمته ابنته نفسها"
        }
      ],
      "origin": {
        "en": "Kronos raised Drax again to face a resurrected Thanos, with far more raw power but a mind his daughter had broken. Adam Warlock then made him keeper of the Power Gem in the Infinity Watch.",
        "ar": "أعاد كرونوس دراكس إلى الحياة ليواجه ثانوس العائد، بقوة جسدية أعظم بكثير وعقل حطّمته ابنته، ثم جعله آدم وارلوك حارسًا لحجر القوة ضمن حرّاس اللانهاية."
      },
      "related": [
        {"id": "moondragon", "kind": "family"},
        {"id": "adam-warlock", "kind": "ally"},
        {"id": "gamora", "kind": "ally"},
        {"id": "pip-the-troll", "kind": "ally"},
        {"id": "kronos", "kind": "ally"},
        {"id": "thanos", "kind": "enemy"}
      ],
      "titles": [],
      "placement": {
        "below": "the-champion"
      }
    },
  ],
  "emma-frost": [
    {
      "slug": "phoenix-five",
      "affiliation": ["X-Men"],
      "category": "antivillain",
      "nameEn": "Phoenix Five Emma Frost",
      "nameAr": "إيما فروست من خماسي الفينيكس",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/2/21/Emma_Frost_%28Earth-616%29_from_Avengers_vs._X-Men_Vol_1_6_001.jpg/revision/latest?cb=20200808090609",
      "species": "Mutant",
      "powers": [
        {
          "en": "A fifth of the Phoenix, then part of Namor's",
          "ar": "خُمس قوة الفينيكس، ثم جزء من حصة نامور"
        },
        {
          "en": "Read every mind on the planet at once",
          "ar": "قرأت كل عقل على الكوكب دفعة واحدة"
        },
        {
          "en": "Shut down and scanned the Red Hulk",
          "ar": "شلّت هالك الأحمر وفتّشت عقله"
        },
        {
          "en": "Shattered by Thor, she reformed through him",
          "ar": "حطّمها ثور فعادت تتشكّل عبر جسده"
        },
        {
          "en": "Beat the Avengers with Cyclops alone",
          "ar": "هزمت المنتقمين مع سايكلوبس وحدهما"
        },
        {
          "en": "Flies through space and wields cosmic fire",
          "ar": "تطير في الفضاء وتطلق نارًا كونية"
        }
      ],
      "origin": {
        "en": "When Iron Man split the Phoenix Force on the Moon, a fifth of it took Emma as its host; as the shares of fallen hosts passed to her, she began killing those who had harmed mutants.",
        "ar": "حين شطر آيرون مان قوة الفينيكس على القمر، حلّ خُمسها في إيما، ومع انتقال حصص المضيفين الساقطين إليها بدأت تقتل كل من آذى المتحولين."
      },
      "related": [
        {"id": "phoenix", "kind": "host"},
        {"id": "cyclops", "kind": "love"},
        {"id": "namor", "kind": "ally"},
        {"id": "colossus", "kind": "ally"},
        {"id": "magik", "kind": "ally"},
        {"id": "iron-man", "kind": "enemy"},
        {"id": "captain-america", "kind": "enemy"}
      ],
      "titles": [],
      "placement": {
        "below": "grandmaster"
      }
    },
  ],
  "flash-thompson": [
    {
      "slug": "agent-venom",
      "affiliation": [
        "New Warriors",
        "Avengers",
        "Guardians of the Galaxy",
        "Secret Avengers",
        "Savage Avengers"
      ],
      "category": "hero",
      "nameEn": "Agent Venom",
      "nameAr": "الوكيل فينوم",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/4/4e/Venom_Vol_2_25_Textless.jpg/revision/latest?cb=20120613172329",
      "species": "Symbiote host",
      "powers": [
        {
          "en": "The Venom symbiote, on 48-hour army missions",
          "ar": "سيمبيوت فينوم في مهام عسكرية مدتها 48 ساعة"
        },
        {
          "en": "Strength, speed, agility on Spider-Man's level",
          "ar": "قوة وسرعة ورشاقة في مستوى سبايدر مان"
        },
        {
          "en": "Wall-crawling, webbing, tendrils, camouflage",
          "ar": "تسلّق الجدران وشِباك ومجسّات وتمويه"
        },
        {
          "en": "Grows back his lost legs while bonded",
          "ar": "تنمو ساقاه المفقودتان ما دام متّحدًا به"
        },
        {
          "en": "Army marksman, armed with rifles and pistols",
          "ar": "رامٍ عسكري يحمل البنادق والمسدسات"
        },
        {
          "en": "Beat the Spider-King, a spider-mutated Cap",
          "ar": "هزم الملك العنكبوت، كابتن أمريكا المتحوّل"
        }
      ],
      "origin": {
        "en": "Back from Iraq without his legs, Flash volunteered for Project Rebirth 2.0, which bonded him to the Venom symbiote as a government agent.",
        "ar": "عاد فلاش من العراق بلا ساقين، فتطوّع لمشروع إعادة الولادة 2.0 الذي ربطه بسيمبيوت فينوم ليعمل عميلًا للحكومة."
      },
      "related": [
        {"id": "venom", "kind": "host"},
        {"id": "valkyrie", "kind": "love"},
        {"id": "betty-brant", "kind": "love"},
        {"id": "spider-man", "kind": "ally"},
        {"id": "captain-america", "kind": "ally"},
        {"id": "thaddeus-ross", "kind": "ally"},
        {"id": "x-23", "kind": "ally"},
        {"id": "jack-o-lantern", "kind": "enemy"},
        {"id": "crime-master", "kind": "enemy"},
        {"id": "toxin", "kind": "enemy"}
      ],
      "titles": [
        "ultimate-spider-man"
      ],
      "placement": {
        "below": "venom"
      }
    },
  ],
  "franklin-richards": [
    {
      "slug": "adult",
      "affiliation": [],
      "nameEn": "Adult Franklin Richards",
      "nameAr": "فرانكلين ريتشاردز البالغ",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/2/20/Franklin_Richards_%28Earth-10774%29_from_Fantastic_Four_Vol_3_574_001.jpg/revision/latest?cb=20231114222423",
      "species": "Mutant",
      "powers": [
        {
          "en": "The Celestials rated him Beyond Omega",
          "ar": "صنّفه السماويون فوق مستوى أوميغا"
        },
        {
          "en": "Killed a Mad Celestial on his own",
          "ar": "قتل سماويًا مجنونًا بمفرده"
        },
        {
          "en": "Teleported Mad Celestials into a gas giant",
          "ar": "نقل السماويين المجانين إلى عملاق غازي"
        },
        {
          "en": "Took the Celestials' assault and stood",
          "ar": "تلقّى هجوم السماويين وبقي واقفًا"
        },
        {
          "en": "Revived Galactus and made him his herald",
          "ar": "أعاد جالاكتوس إلى الحياة واتخذه بشيرًا له"
        },
        {
          "en": "Gave his child self back his lost powers",
          "ar": "أعاد إلى نفسه الطفل قواه المفقودة"
        }
      ],
      "origin": {
        "en": "In Jonathan Hickman's Fantastic Four, a grown Franklin came back from a future the Mad Celestials had destroyed, with his sister Valeria, to save it. A Universal Shaper, he then joined the Future Foundation.",
        "ar": "في سلسلة «الأربعة الرائعون» التي كتبها جوناثان هيكمان، عاد فرانكلين البالغ مع أخته فاليريا من مستقبل دمّره السماويون المجانين كي ينقذه. وبعدها انضم، وهو مُشكِّل أكوان، إلى مؤسسة المستقبل."
      },
      "related": [
        {"id": "mister-fantastic", "kind": "family"},
        {"id": "invisible-woman", "kind": "family"},
        {"id": "valeria-richards", "kind": "family"},
        {"id": "galactus", "kind": "ally"}
      ],
      "titles": [],
      "placement": {
        "above": "chaos-king"
      }
    },
    {
      "slug": "psi-lord",
      "affiliation": [],
      "nameEn": "Psi-Lord",
      "nameAr": "ساي لورد",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/4/43/Franklin_Richards_%28Earth-6311%29_from_Marvel_Masterpieces_%28Trading_Cards%29_1996_001.jpg/revision/latest?cb=20160615050307",
      "species": "Mutant",
      "powers": [
        {
          "en": "Vast psionic power, trained by Nathaniel",
          "ar": "قوة ذهنية هائلة درّبه عليها ناثانيال"
        },
        {
          "en": "Psionic energy blasts fired from his mind",
          "ar": "يطلق من عقله انفجارات طاقة ذهنية"
        },
        {
          "en": "Summons his Psycho-Armor out of nowhere",
          "ar": "يستدعي درعه الذهني من العدم"
        },
        {
          "en": "The armor holds back universe-ending power",
          "ar": "الدرع يكبح قوة قادرة على إفناء كون"
        },
        {
          "en": "Hound scars that flare when danger nears",
          "ar": "ندوب الصيّاد تتّقد على وجهه عند الخطر"
        },
        {
          "en": "Founded and led Fantastic Force",
          "ar": "أسّس فريق فانتاستيك فورس وقاده"
        }
      ],
      "origin": {
        "en": "His grandfather Nathaniel took young Franklin into the future and raised him as a warrior. He came back moments later as a teenager, his powers far short of their full measure, and founded Fantastic Force while Reed was missing.",
        "ar": "خطف جدّه ناثانيال فرانكلين الصغير إلى المستقبل وربّاه محاربًا، فعاد بعد لحظات مراهقًا بقوى أدنى بكثير من كامل طاقتها، وأسّس فريق فانتاستيك فورس في غياب أبيه ريد."
      },
      "related": [
        {"id": "mister-fantastic", "kind": "family"},
        {"id": "invisible-woman", "kind": "family"},
        {"id": "human-torch", "kind": "family"},
        {"id": "doctor-doom", "kind": "enemy"}
      ],
      "titles": [],
      "placement": {
        "above": "psylocke"
      }
    },
  ],
  "galacta": [
    {
      "slug": "marvel-rivals",
      "nameEn": "Galacta of Marvel Rivals",
      "nameAr": "جالاكتا في مارفل رايفلز",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/d/d1/Gali_%28Earth-610102%29_from_Marvel_Rivals_001.png/revision/latest?cb=20241208212403",
      "category": "hero",
      "species": "Cosmic entity",
      "powers": [
        {
          "en": "Keeps a handful of timelines from collapsing",
          "ar": "تحمي عددًا من الخطوط الزمنية من الانهيار"
        },
        {
          "en": "Feeds on Chronovium, time turned to crystal",
          "ar": "تتغذّى على الكرونوفيوم، زمن تحوّل إلى بلورات"
        },
        {
          "en": "Swaps fighters in and out of the battle",
          "ar": "تبدّل المقاتلين في قلب المعركة"
        },
        {
          "en": "Speaks to every fighter at once",
          "ar": "تخاطب كل المقاتلين في وقت واحد"
        },
        {
          "en": "Knows she has an audience, and talks to it",
          "ar": "تعرف أن لها جمهورًا، وتخاطبه"
        },
        {
          "en": "The Power Cosmic, nearly all of it spent",
          "ar": "القوة الكونية، وقد استُنفد معظمها"
        }
      ],
      "origin": {
        "en": "Two Doctor Dooms broke time, and whole worlds began crashing together. Her father told her to eat what was left. She kept a few timelines alive instead, partly for the crystals they shed, and it drained her too far to fight. So she watches the battles and announces them.",
        "ar": "حطّم نسختان من دكتور دوم الزمن، فأخذت عوالم كاملة يصطدم بعضها ببعض. نصحها أبوها بالتهام ما بقي، لكنها أبقت بضعة خطوط زمنية حيّة، طمعًا في بلوراتها أيضًا، فاستنزفها ذلك حتى لم تعد تقوى على القتال. لذلك تشاهد المعارك وتعلّق عليها."
      },
      "titles": [],
      "placement": {
        "below": "absorbing-man"
      },
      "affiliation": ["Cosmic entities"],
      "related": [{ "id": "galactus", "kind": "ally" }, { "id": "doctor-doom", "kind": "enemy" }]
    },
    {
      "slug": "gail-arakawa",
      "nameEn": "Gail Arakawa",
      "nameAr": "غيل أراكاوا",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/3/3a/Gail_Arakawa_%28Earth-616%29_from_Storm_Earth%27s_Mightiest_Mutant_Vol_1_5_001.jpg/revision/latest?cb=20260605034944",
      "category": "antivillain",
      "species": "Enhanced human",
      "powers": [
        {
          "en": "The Power Cosmic, drawn out of Galactus",
          "ar": "القوة الكونية، مستخرجة من جالاكتوس"
        },
        {
          "en": "Fights with a giant hammer",
          "ar": "تقاتل بمطرقة عملاقة"
        },
        {
          "en": "Armour built to look like Galactus's",
          "ar": "درع صُنع على هيئة درع جالاكتوس"
        },
        {
          "en": "Beat Armor of the X-Men",
          "ar": "هزمت آرمر من الإكس مين"
        },
        {
          "en": "Leads a team of FBI super-agents",
          "ar": "تقود فريقًا من عملاء إف بي آي الخارقين"
        }
      ],
      "origin": {
        "en": "The Galacta of the main Marvel comics since 2026, and nobody's daughter. When Galactus fell to Earth wounded, the FBI drained some of his essence and put it into Gail, an ordinary human. They called it Project Galacta, and sent her after Storm's sanctuary.",
        "ar": "هي جالاكتا في قصص مارفل الرئيسية منذ 2026، وليست ابنة أحد. حين سقط جالاكتوس جريحًا على الأرض، سحب مكتب التحقيقات الفيدرالي شيئًا من جوهره ووضعه في غيل، وهي إنسانة عادية. سمّوه مشروع جالاكتا، ثم أرسلوها إلى ملاذ ستورم."
      },
      "titles": [],
      "placement": { "below": "praeter" },
      "affiliation": [],
      "related": [{ "id": "storm", "kind": "enemy" }, { "id": "armor", "kind": "enemy" }]
    },
    {
      "slug": "galactako",
      "nameEn": "Galactako",
      "nameAr": "جالاكتاكو",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/6/65/Sai_Dimensional_Rivals_Vol_1_1_Virgin_Variant.jpg/revision/latest?cb=20260119055801",
      "category": "supporting",
      "species": "Cosmic entity",
      "powers": [
        {
          "en": "Owns all six Infinity Stones",
          "ar": "تملك أحجار اللانهاية الستة كلها"
        },
        {
          "en": "Cuts doorways between universes",
          "ar": "تشقّ أبوابًا بين الأكوان"
        },
        {
          "en": "Shrinks people to trinkets with a touch",
          "ar": "تصغّر الناس بلمسة حتى يصيروا كالحلي"
        },
        {
          "en": "Sent Sai to find a seventh Stone",
          "ar": "أرسلت ساي لتجد حجرًا سابعًا"
        }
      ],
      "origin": {
        "en": "Peach Momoko's Galacta, from the folklore world of Demon Days. She already has six Infinity Stones when she learns of a seventh, hidden somewhere in the multiverse, and she picks the swordswoman Sai to go and look for it.",
        "ar": "جالاكتا كما تخيّلتها بيتش موموكو في عالم ديمون دايز المستوحى من الحكايات الشعبية. لديها ستة من أحجار اللانهاية حين تعلم بوجود سابع مخبّأ في مكان ما من الأكوان المتعددة، فتختار المبارزة ساي لتبحث عنه."
      },
      "titles": [],
      "placement": { "below": "the-stranger" },
      "affiliation": [],
      "related": [{ "id": "psylocke", "kind": "ally" }, { "id": "beast", "kind": "ally" }]
    },
  ],
  "galactus": [
    {
      "slug": "lifebringer",
      "affiliation": ["Cosmic entities"],
      "category": "hero",
      "nameEn": "Galactus the Lifebringer",
      "nameAr": "جالاكتوس واهب الحياة",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/2/22/Galactus_%28Earth-616%29_from_Ultimates_Vol_2_2_001.jpg/revision/latest?cb=20151210000025",
      "species": "Cosmic entity",
      "powers": [
        {
          "en": "No hunger: he gives life instead of taking it",
          "ar": "لا جوع: يهب الحياة بدل أن يأخذها"
        },
        {
          "en": "Re-creates whole planets and biospheres",
          "ar": "يعيد خلق كواكب كاملة بكل ما عليها من حياة"
        },
        {
          "en": "Stood on the same level as Order and Chaos",
          "ar": "وقف في مستوى النظام والفوضى نفسه"
        },
        {
          "en": "Helped defeat Logos and free Eternity",
          "ar": "ساعد في هزيمة لوغوس وتحرير الأبدية"
        },
        {
          "en": "Made the Ultimates his Heralds of Life",
          "ar": "جعل الألتيميتس بشائر للحياة"
        },
        {
          "en": "The Power Cosmic, and hunger that came back once",
          "ar": "القوة الكونية، وجوع عاد إليه مرة واحدة"
        }
      ],
      "origin": {
        "en": "The Ultimates finished the incubation Galactus was pulled out of too early, and he emerged no longer hungry, a giver of life instead of its end.",
        "ar": "أكمل فريق الألتيميتس الحضانة التي انتُزع منها جالاكتوس قبل أوانه، فخرج منها بلا جوع، واهبًا للحياة لا نهايةً لها."
      },
      "related": [
        {"id": "blue-marvel", "kind": "ally"},
        {"id": "captain-marvel", "kind": "ally"},
        {"id": "america-chavez", "kind": "ally"},
        {"id": "black-panther", "kind": "ally"},
        {"id": "monica-rambeau", "kind": "ally"},
        {"id": "silver-surfer", "kind": "ally"},
        {"id": "eternity", "kind": "ally"},
        {"id": "first-firmament", "kind": "enemy"},
        {"id": "master-order", "kind": "enemy"},
        {"id": "lord-chaos", "kind": "enemy"}
      ],
      "titles": [],
      "placement": {
        "below": "abraxas"
      }
    },
    {
      "slug": "gah-lak-tus",
      "affiliation": [],
      "category": "villain",
      "nameEn": "Gah Lak Tus",
      "nameAr": "جاه لاك تاس",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/7/76/Ultimate_Extinction_Vol_1_5_Textless.jpg/revision/latest?cb=20160417183513",
      "species": "Machine",
      "powers": [
        {
          "en": "A swarm of machines as long as a planet",
          "ar": "سرب من الآلات بطول كوكب"
        },
        {
          "en": "Drives a world mad before it arrives",
          "ar": "يصيب عالمًا بالجنون قبل وصوله"
        },
        {
          "en": "Drops a virus that eats flesh",
          "ar": "يُسقط فيروسًا يأكل اللحم"
        },
        {
          "en": "Drains the heat from a planet's core",
          "ar": "يستنزف حرارة لب الكوكب"
        },
        {
          "en": "One mind, and it hates living things",
          "ar": "عقل واحد يكره كل ما هو حي"
        }
      ],
      "origin": {
        "en": "The Ultimate universe's answer to a man in a helmet. Nobody meets it, because everyone on the planet is dead by then. Its silver heralds come first, to help people give up (Ultimate Extinction, 2006).",
        "ar": "رد عالم ألتيميت على العملاق ذي الخوذة. لا يلتقيه أحد لأن الجميع يكونون قد ماتوا. تسبقه رسل فضية تساعد الناس على الاستسلام (Ultimate Extinction، 2006)."
      },
      "titles": [],
      "placement": {
        "below": "alioth"
      },
      "related": [
        {
          "id": "mister-fantastic",
          "kind": "enemy"
        },
        {
          "id": "silver-surfer",
          "kind": "ally"
        }
      ]
    }
  ],
  "gamora": [
    {
      "slug": "what-if",
      "nameEn": "Gamora, Destroyer of Thanos",
      "nameAr": "جامورا، قاتلة ثانوس",
      "image": "https://static.wikia.nocookie.net/marvelcinematicuniverse/images/d/d7/Gamora_-_Sakaarian_Iron_Man_Infobox.png/revision/latest?cb=20231021045255",
      "category": "hero",
      "species": "Zehoberei",
      "powers": [
        {
          "en": "Killed Thanos and took his armour",
          "ar": "قتلت ثانوس وأخذت درعه"
        },
        {
          "en": "His double-edged sword cuts vibranium",
          "ar": "سيفه ذو الحدّين يقطع الفيبرانيوم"
        },
        {
          "en": "The Infinity Crusher, made to destroy the Stones",
          "ar": "ساحقة الإنفينيتي المصنوعة لتدمير الأحجار"
        },
        {
          "en": "Superhuman strength, speed and reflexes",
          "ar": "قوة وسرعة وردود فعل خارقة"
        }
      ],
      "origin": {
        "en": "In her universe Tony Stark flew out of the wormhole and crashed on Sakaar. Gamora came to kill him and left as his friend, and together they turned on her father. She killed Thanos, put on his armour, and the Watcher chose her to face Ultron.",
        "ar": "في كونها خرج توني ستارك من الثقب الدودي ليتحطم على ساكار. جاءت جامورا لتقتله فغادرت صديقةً له، وانقلبا معًا على والدها. قتلت ثانوس ولبست درعه، ثم اختارها المراقب لمواجهة ألترون."
      },
      "titles": [
        "what-if-s1",
        "what-if-s2"
      ],
      "placement": {
        "below": "brix"
      },
      "affiliation": [
        "Guardians of the Multiverse"
      ],
      "related": [
        {
          "id": "iron-man",
          "kind": "ally"
        },
        {
          "id": "thanos",
          "kind": "enemy"
        },
        {
          "id": "ultron",
          "kind": "enemy"
        }
      ]
    },
    {
      "slug": "infinity",
      "affiliation": [],
      "category": "antivillain",
      "nameEn": "Infinity Gamora",
      "nameAr": "جامورا وأحجار اللانهاية",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/a/ae/Infinity_Wars_Vol_1_1_Textless.jpg/revision/latest?cb=20180522183603",
      "species": "Zehoberei",
      "powers": [
        {
          "en": "Killed Thanos, as the masked Requiem",
          "ar": "قتلت ثانوس متخفّيةً باسم ريكوييم"
        },
        {
          "en": "Took all six Stones from the Infinity Watch",
          "ar": "انتزعت الأحجار الستة من حرّاس اللانهاية"
        },
        {
          "en": "Folded the universe in half, into the Gem",
          "ar": "طوت الكون نصفين وأدخلته جوهرة الروح"
        },
        {
          "en": "Fused heroes in pairs, like Cap and Strange",
          "ar": "دمجت الأبطال أزواجًا، ككابتن أمريكا وسترينج"
        },
        {
          "en": "Opened the Soul Gem and made herself whole",
          "ar": "فتحت جوهرة الروح وأعادت نفسها كاملة"
        },
        {
          "en": "The Power Stone, set in her own sword",
          "ar": "حجر القوة مرصّع في سيفها"
        }
      ],
      "origin": {
        "en": "Half of Gamora's soul was trapped in the Soul Gem. The half outside grieved its way into killing Thanos and taking every Stone, to make herself whole and remake the universe.",
        "ar": "كان نصف روح جامورا عالقًا في حجر الروح، فقاد الحزن نصفها الآخر إلى قتل ثانوس وانتزاع الأحجار كلها، لتلتئم من جديد وتعيد تشكيل الكون."
      },
      "related": [
        {"id": "thanos", "kind": "family"},
        {"id": "phyla-vell", "kind": "ally"},
        {"id": "moondragon", "kind": "ally"},
        {"id": "star-lord", "kind": "enemy"},
        {"id": "doctor-strange", "kind": "enemy"}
      ],
      "titles": [],
      "placement": {
        "below": "nemesis"
      }
    },
  ],
  "ghost-rider": [
    {
      "slug": "king-of-hell",
      "affiliation": ["Midnight Sons"],
      "nameEn": "Johnny Blaze, King of Hell",
      "nameAr": "جوني بليز ملك الجحيم",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/a/a2/Johnathon_Blaze_%28Earth-616%29_from_Doctor_Strange_Damnation_Vol_1_4_001.jpg/revision/latest?cb=20180429034225",
      "species": "Human host",
      "powers": [
        {
          "en": "Took Mephisto's empty throne in Hell",
          "ar": "استولى على عرش مفيستو الشاغر في الجحيم"
        },
        {
          "en": "Beat Mephisto with an army of Spirits",
          "ar": "هزم مفيستو بجيش من أرواح الانتقام"
        },
        {
          "en": "Powered Doctor Strange to beat Mephisto",
          "ar": "منح دكتور سترينج قوة ليهزم مفيستو"
        },
        {
          "en": "Commands Hell's demons and other Riders",
          "ar": "يأمر شياطين الجحيم والراكبين الآخرين"
        },
        {
          "en": "Damnation Stare: sends the guilty to Hell",
          "ar": "نظرة الهلاك: ترسل المذنب إلى الجحيم"
        },
        {
          "en": "Tore the Spirit of Vengeance out of Danny",
          "ar": "انتزع روح الانتقام من داني"
        }
      ],
      "origin": {
        "en": "Killed by Mephisto during Damnation, Johnny Blaze went down to Hell and found its throne empty while Mephisto was away in Las Vegas. He sat on it himself, so that nothing worse would.",
        "ar": "قتله مفيستو خلال أحداث «الهلاك»، فنزل جوني بليز إلى الجحيم ووجد عرشه شاغرًا بينما كان مفيستو في لاس فيغاس. فجلس عليه بنفسه، كي لا يجلس عليه من هو أسوأ."
      },
      "related": [
        {"id": "mephisto", "kind": "enemy"},
        {"id": "danny-ketch", "kind": "enemy"},
        {"id": "lilith", "kind": "enemy"},
        {"id": "doctor-strange", "kind": "enemy"}
      ],
      "titles": [],
      "placement": {
        "above": "hela"
      }
    },
    {
      "slug": "films",
      "affiliation": [],
      "category": "antihero",
      "nameEn": "Ghost Rider (film series)",
      "nameAr": "غوست رايدر (سلسلة الأفلام)",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/d/dd/Johnathon_Blaze_%28Earth-121347%29_from_Ghost_Rider_%28film%29_Promo_0001.jpg/revision/latest?cb=20110623015252",
      "species": "Human host",
      "powers": [
        {
          "en": "The Penance Stare: your sins, all at once",
          "ar": "نظرة التوبة: خطاياك كلها دفعة واحدة"
        },
        {
          "en": "A chain that cuts through demons",
          "ar": "سلسلة تشقّ الشياطين"
        },
        {
          "en": "Anything he rides catches fire",
          "ar": "كل ما يركبه يشتعل"
        },
        {
          "en": "Rides up walls and over water",
          "ar": "يصعد الجدران ويعبر الماء"
        },
        {
          "en": "Heavy weapons can put him down a while",
          "ar": "الأسلحة الثقيلة توقفه مؤقتًا"
        }
      ],
      "origin": {
        "en": "A teenage stunt rider signs a contract to cure his father. Years later, famous for crashes that never kill him, he is asked to do the work he signed for.",
        "ar": "مراهق يؤدي استعراضات الدراجات يوقّع عقدًا ليُشفى أبوه. وبعد سنوات، وقد اشتهر بحوادث لا تقتله، يُطلب منه العمل الذي وقّع عليه."
      },
      "titles": [
        "ghost-rider",
        "ghost-rider-spirit-of-vengeance"
      ],
      "placement": {
        "below": "blackheart"
      },
      "related": [
        {
          "id": "mephisto",
          "kind": "enemy"
        },
        {
          "id": "blackheart",
          "kind": "enemy"
        }
      ]
    }
  ],
  "gorr": [
    {
      "slug": "god-butcher",
      "affiliation": [],
      "nameEn": "Gorr the God Butcher, at his peak",
      "nameAr": "غور ذابح الآلهة في أوج قوته",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/0/09/Gorr_%28Earth-616%29_and_All-Black_%28Symbiote%29_%28Earth-616%29_from_Thor_God_of_Thunder_Vol_1_9_001.jpg/revision/latest?cb=20200709050734",
      "species": "Symbiote host",
      "powers": [
        {
          "en": "All-Black, a living blade that kills gods",
          "ar": "السواد المطلق، نصل حيّ يقتل الآلهة"
        },
        {
          "en": "Slew gods across the cosmos for millennia",
          "ar": "ذبح الآلهة في أرجاء الكون آلاف السنين"
        },
        {
          "en": "Beat three Thors at once, King Thor too",
          "ar": "هزم ثلاثة من ثور معًا، بينهم الملك ثور"
        },
        {
          "en": "Took the All-Father's God Blast, and lived",
          "ar": "تلقّى ضربة الإله من ثور الأب وعاش"
        },
        {
          "en": "Killed an infant Elder God at time's dawn",
          "ar": "قتل إلهًا قديمًا رضيعًا في فجر الزمن"
        },
        {
          "en": "Built the Godbomb, to end gods in all time",
          "ar": "بنى قنبلة الآلهة ليفني الآلهة عبر الزمن"
        }
      ],
      "origin": {
        "en": "A starving father who found a dying god's sword in the desert and swore to kill every god; after millennia of it he crossed time to build a bomb that would finish them all.",
        "ar": "أبٌ جائع وجد في الصحراء سيف إلهٍ يحتضر، فأقسم أن يقتل كل إله. وبعد آلاف السنين من الذبح عبر الزمن ليبني قنبلة تُفني الآلهة جميعًا."
      },
      "related": [
        {"id": "thor", "kind": "enemy"}
      ],
      "titles": [],
      "placement": {
        "below": "grandmaster"
      }
    },
    {
      "slug": "necroverse",
      "affiliation": [],
      "nameEn": "Gorr, All-Black the Necroverse",
      "nameAr": "غور، السواد المطلق كونُ الموت",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/4/4d/Gorr_%28Earth-616%29_from_King_Thor_Vol_1_1_001.jpg/revision/latest?cb=20210702214444",
      "species": "Symbiote god",
      "powers": [
        {
          "en": "Commands every shard of All-Black at once",
          "ar": "يأمر كل شظايا السواد المطلق دفعة واحدة"
        },
        {
          "en": "Cleaves planets and stars with the blade",
          "ar": "يشقّ الكواكب والنجوم بالنصل"
        },
        {
          "en": "A fight with Thor that wrecked star systems",
          "ar": "قتال مع ثور دمّر أنظمة نجمية"
        },
        {
          "en": "Spread All-Black through the universe itself",
          "ar": "نشر السواد المطلق في الكون نفسه"
        },
        {
          "en": "Made a black hole to devour Thor",
          "ar": "صنع ثقبًا أسود ليبتلع ثور"
        },
        {
          "en": "Beheaded, he lived on inside the symbiote",
          "ar": "قُطع رأسه فبقي حيًّا داخل الكائن التكافلي"
        }
      ],
      "origin": {
        "en": "Billions of years in the future, King Loki raised Gorr out of the All-Black to use him, and Gorr took the sword back, calling himself not a god but a force of nature.",
        "ar": "بعد مليارات السنين أحيا الملك لوكي غور من داخل السواد المطلق ليستخدمه، فاستردّ غور السيف وأعلن أنه لم يعد إلهًا بل قوة من قوى الطبيعة."
      },
      "related": [{"id": "thor", "kind": "enemy"}, {"id": "loki", "kind": "enemy"}, {"id": "ego", "kind": "enemy"}],
      "titles": [],
      "placement": {
        "below": "nate-grey"
      }
    },
  ],
  "groot": [
    {
      "slug": "baby-groot",
      "affiliation": [
        "Guardians of the Galaxy",
        "Guardians of the Galaxy: MCU"
      ],
      "nameEn": "Baby Groot",
      "nameAr": "جروت الصغير",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/8/8f/Groot_%28Earth-199999%29_from_Guardians_of_the_Galaxy_Vol._2_%28film%29_002.png/revision/latest?cb=20170503200256",
      "species": "Flora colossus",
      "powers": [
        {
          "en": "Small enough to reach Ego's core",
          "ar": "صغير بما يكفي ليبلغ قلب إيغو"
        },
        {
          "en": "Armed the bomb that destroyed Ego",
          "ar": "جهّز القنبلة التي دمّرت إيغو"
        },
        {
          "en": "Sprouted whole from a twig of the old Groot",
          "ar": "نبت كاملًا من غصن جروت القديم"
        },
        {
          "en": "Fetched Yondu's fin, so they broke out",
          "ar": "جلب زعنفة يوندو فتمكّنوا من الهرب"
        },
        {
          "en": "A child's mind: little use in a fight",
          "ar": "عقل طفل، فلا يكاد ينفع في قتال"
        }
      ],
      "origin": {
        "en": "After Groot gave himself to shield his friends, Rocket planted a twig of him in a pot, and it grew into a new, very small Groot.",
        "ar": "بعدما ضحّى جروت بنفسه ليحمي أصدقاءه، زرع روكيت غصنًا منه في أصيص، فنما منه جروت جديد صغير جدًا."
      },
      "related": [{"id": "rocket", "kind": "friend"},{"id": "rocket", "kind": "family"},{"id": "star-lord", "kind": "ally"},{"id": "gamora", "kind": "ally"},{"id": "drax", "kind": "ally"},{"id": "yondu", "kind": "ally"},{"id": "ego", "kind": "enemy"},{"id": "ayesha", "kind": "enemy"}],
      "titles": [
        "guardians-of-the-galaxy",
        "guardians-of-the-galaxy-vol-2",
        "i-am-groot-s1",
        "i-am-groot-s2"
      ],
      "placement": {
        "below": "yondu"
      }
    },
    {
      "slug": "teen-groot",
      "affiliation": [
        "Guardians of the Galaxy",
        "Guardians of the Galaxy: MCU"
      ],
      "nameEn": "Teen Groot",
      "nameAr": "جروت المراهق",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/b/bc/Groot_%28Earth-199999%29_from_Avengers_Infinity_War_poster_024.jpg/revision/latest?cb=20180531234309",
      "species": "Flora colossus",
      "powers": [
        {
          "en": "Cut off his arm for Stormbreaker's handle",
          "ar": "قطع ذراعه لتصير مقبض ستورمبريكر"
        },
        {
          "en": "Regrew that arm in time for Wakanda",
          "ar": "أعاد إنبات تلك الذراع قبل معركة واكاندا"
        },
        {
          "en": "Wood that shrugs off gunfire",
          "ar": "خشب لا يبالي بالرصاص"
        },
        {
          "en": "Fought Thanos's army in Wakanda",
          "ar": "قاتل جيش ثانوس في واكاندا"
        },
        {
          "en": "Came back from the Blip for the last battle",
          "ar": "عاد من الاختفاء ليخوض المعركة الأخيرة"
        }
      ],
      "origin": {
        "en": "The potted twig, grown into a sulking teenager who would rather play games, until Thor needs a handle for a new axe.",
        "ar": "الغصن الذي كان في الأصيص، وقد صار مراهقًا متجهمًا يفضّل الألعاب على كل شيء، حتى احتاج ثور إلى مقبض لفأسه الجديدة."
      },
      "related": [{"id": "rocket", "kind": "friend"},{"id": "rocket", "kind": "family"},{"id": "thor", "kind": "ally"},{"id": "star-lord", "kind": "ally"},{"id": "gamora", "kind": "ally"},{"id": "drax", "kind": "ally"},{"id": "mantis", "kind": "ally"},{"id": "thanos", "kind": "enemy"}],
      "titles": [
        "guardians-of-the-galaxy-vol-2",
        "avengers-infinity-war",
        "avengers-endgame"
      ],
      "placement": {
        "below": "winter-soldier"
      }
    },
    {
      "slug": "grown-groot",
      "affiliation": [
        "Guardians of the Galaxy",
        "Guardians of the Galaxy: MCU"
      ],
      "nameEn": "Grown Groot",
      "nameAr": "جروت البالغ",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/a/a2/Groot_II_%28Earth-199999%29_from_Guardians_of_the_Galaxy_Vol._3_%28film%29_001.jpeg/revision/latest?cb=20230425131100",
      "species": "Flora colossus",
      "powers": [
        {
          "en": "Full-grown again, taller than the team",
          "ar": "بلغ أشدّه من جديد، أطول من رفاقه كلهم"
        },
        {
          "en": "Sprouts extra arms in the middle of a fight",
          "ar": "تنبت له أذرع إضافية وسط القتال"
        },
        {
          "en": "Spiked bark that turns blades and gunfire",
          "ar": "لحاء شائك يردّ النصال والرصاص"
        },
        {
          "en": "Stretches his limbs to grab and to carry",
          "ar": "يمدّ أطرافه ليمسك ويحمل"
        },
        {
          "en": "Regrows from a single twig",
          "ar": "ينبت من جديد من غصن واحد"
        },
        {
          "en": "Finally said it plainly: \"I love you guys\"",
          "ar": "قالها أخيرًا بوضوح: «أحبكم يا رفاق»"
        }
      ],
      "origin": {
        "en": "The twig from the first film, grown all the way back to a full Flora colossus by the third, and fighting for Rocket's life alongside the rest of the Guardians.",
        "ar": "الغصن الذي بدأ في الفيلم الأول، وقد عاد إلى كامل حجمه كواحد من «فلورا كولوسس» في الفيلم الثالث، يقاتل مع بقية الحرّاس لإنقاذ حياة روكيت."
      },
      "related": [{"id": "rocket", "kind": "friend"},{"id": "rocket", "kind": "family"},{"id": "star-lord", "kind": "ally"},{"id": "nebula", "kind": "ally"},{"id": "drax", "kind": "ally"},{"id": "mantis", "kind": "ally"},{"id": "cosmo", "kind": "ally"},{"id": "high-evolutionary", "kind": "enemy"}],
      "titles": [
        "the-guardians-of-the-galaxy-holiday-special",
        "guardians-of-the-galaxy-vol-3"
      ],
      "placement": {
        "below": "groot"
      }
    },
    {
      "slug": "giant-groot",
      "affiliation": [
        "Guardians of the Galaxy",
        "Guardians of the Galaxy: MCU"
      ],
      "nameEn": "Giant Groot",
      "nameAr": "جروت العملاق",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/5/55/Groot_II_%28Earth-199999%29_from_Guardians_of_the_Galaxy_Vol._3_%28film%29_002.jpg/revision/latest?cb=20250617202006",
      "species": "Flora colossus",
      "powers": [
        {
          "en": "Grown to tower over everyone around him",
          "ar": "صار عملاقًا يعلو كل من حوله"
        },
        {
          "en": "Bark armour in thick, layered plates",
          "ar": "درع من لحاء بصفائح سميكة متراكبة"
        },
        {
          "en": "The new Guardians' heavy hitter",
          "ar": "الضارب الأقوى في الحرّاس الجدد"
        },
        {
          "en": "Defends a planet's people from a beast",
          "ar": "يحمي أهل كوكب من وحش"
        },
        {
          "en": "Regrows from a single twig",
          "ar": "ينبت من جديد من غصن واحد"
        }
      ],
      "origin": {
        "en": "Groot as the last scene of Vol. 3 leaves him: grown to a giant, armoured in bark, the muscle of the new Guardians that Rocket now leads.",
        "ar": "جروت كما يتركه آخر مشهد في الفيلم الثالث: عملاق مدرّع باللحاء، وعضلات فريق الحرّاس الجديد الذي يقوده روكيت الآن."
      },
      "related": [{"id": "rocket", "kind": "friend"},{"id": "rocket", "kind": "family"},{"id": "cosmo", "kind": "ally"},{"id": "kraglin", "kind": "ally"},{"id": "adam-warlock", "kind": "ally"},{"id": "phyla-vell", "kind": "ally"}],
      "titles": [
        "guardians-of-the-galaxy-vol-3"
      ],
      "placement": {
        "above": "master-mold"
      }
    },
    {
      "slug": "planet-x",
      "affiliation": [],
      "category": "villain",
      "nameEn": "Groot (Monster from Planet X)",
      "nameAr": "جروت (وحش الكوكب إكس)",
      "image": "/art/groot-planet-x.jpg",
      "species": "Flora colossus",
      "powers": [
        {
          "en": "Commands every tree and piece of wood",
          "ar": "يأمر كل شجرة وكل قطعة خشب"
        },
        {
          "en": "Eats wood to grow larger",
          "ar": "يأكل الخشب ليزداد حجمًا"
        },
        {
          "en": "Bullets and fire do nothing to him",
          "ar": "لا يؤثر فيه الرصاص ولا النار"
        },
        {
          "en": "Speaks in full, boastful sentences",
          "ar": "يتكلم بجمل كاملة متباهية"
        },
        {
          "en": "Beaten by termites",
          "ar": "هزمه النمل الأبيض"
        }
      ],
      "origin": {
        "en": "Groot's first appearance, in 1960, was as a monster. He calls himself the ruler of Planet X, lands beside a small town, and means to carry the whole place home to experiment on. A quiet biologist beats him by breeding termites.",
        "ar": "كان ظهور جروت الأول عام 1960 وحشًا. يسمّي نفسه حاكم الكوكب إكس، ويهبط قرب بلدة صغيرة، وينوي حملها كلها إلى كوكبه ليجري عليها التجارب. ويهزمه عالم أحياء هادئ حين يربّي النمل الأبيض."
      },
      "related": [],
      "titles": [],
      "placement": {
        "below": "drax"
      }
    },
  ],
  "hela": [
    {
      "slug": "queen-in-black",
      "affiliation": ["Asgard", "Gods"],
      "nameEn": "Hela, Queen in Black",
      "nameAr": "هيلا، الملكة السوداء",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/9/90/Queen_in_Black_Vol_1_1_Campbell_Virgin_Variant.jpg/revision/latest?cb=20260803174757",
      "species": "Asgardian",
      "powers": [
        {
          "en": "Drained Knull's living abyss with a rune",
          "ar": "سلبت كنول هاويته الحية بتعويذة رونية"
        },
        {
          "en": "Makes symbiotes and rules the whole Hive",
          "ar": "تخلق السيمبيوت وتحكم الخلية كلها"
        },
        {
          "en": "Infected Kree, Chitauri, Rigellians, Badoon",
          "ar": "أصابت الكري والتشيتاوري والريجيليين والبادون"
        },
        {
          "en": "Plunged New Moord into total darkness",
          "ar": "أغرقت نيو موورد في ظلام دامس"
        },
        {
          "en": "Still death itself: her touch, bolts, souls",
          "ar": "ما زالت الموت ذاته: لمستها وصواعقها والأرواح"
        },
        {
          "en": "Lightforce and Stormbreaker wear her down",
          "ar": "قوة النور وستورمبريكر تستنزفانها"
        }
      ],
      "origin": {
        "en": "Hela caught the newly risen Knull at the Far Shore, weakened him with the light rune Dagaz and drained the living abyss out of him. When he finally gave up the mantle, she became the Queen in Black.",
        "ar": "اصطادت هيلا كنول فور بعثه عند الشاطئ البعيد، فأضعفته برونية النور داغاز واستنزفت منه الهاوية الحية. وحين تخلى أخيرًا عن لقبه، صارت هي الملكة السوداء."
      },
      "related": [
        {"id": "knull", "kind": "enemy"},
        {"id": "venom", "kind": "enemy"}
      ],
      "titles": [],
      "placement": {
        "below": "grandmaster"
      }
    },
    {
      "slug": "queen-of-hel",
      "affiliation": ["Asgard", "Gods"],
      "nameEn": "Hela, Queen of Hel (comics)",
      "nameAr": "هيلا، ملكة هيل (القصص المصورة)",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/0/0a/Hela_%28Earth-616%29_from_Marvel_Fanfare_Vol_1_20_001.jpg/revision/latest?cb=20251127174121",
      "species": "Asgardian",
      "powers": [
        {
          "en": "One bare-skin touch kills any Asgardian",
          "ar": "لمسة واحدة لجلد عارٍ تقتل أي أسغاردي"
        },
        {
          "en": "Bolts that age or kill, even an immortal",
          "ar": "صواعق تُشيخ أو تقتل حتى الخالدين"
        },
        {
          "en": "Rules the dishonoured dead of Hel and Niffleheim",
          "ar": "تحكم موتى العار في هيل ونيفلهايم"
        },
        {
          "en": "Teleports anywhere in time where death is",
          "ar": "تنتقل إلى أي زمان أو مكان فيه موت"
        },
        {
          "en": "Over 100 tons, toe-to-toe with Thor",
          "ar": "أكثر من مئة طن، وتقف ندًّا لثور"
        },
        {
          "en": "Hand of Glory: a blow that rends a god",
          "ar": "يد المجد: ضربة تمزّق جسد إله"
        }
      ],
      "origin": {
        "en": "In the comics, Odin made Loki's daughter queen of the dishonoured dead the day she came of age. Half her body is dead, and only her cloak keeps her whole.",
        "ar": "في القصص المصورة، نصّب أودين ابنة لوكي ملكةً على موتى العار يوم بلغت رشدها. نصف جسدها ميت، ولا يبقيها كاملة إلا عباءتها."
      },
      "related": [
        {"id": "loki", "kind": "family"},
        {"id": "odin", "kind": "family"},
        {"id": "thor", "kind": "enemy"},
        {"id": "mephisto", "kind": "enemy"}
      ],
      "titles": [],
      "placement": {
        "below": "the-destroyer"
      }
    },
    {
      "slug": "merciful-hela",
      "category": "hero",
      "nameEn": "Hela, Queen of Mercy",
      "nameAr": "هيلا، ملكة الرحمة",
      "image": "https://static.wikia.nocookie.net/marvelcinematicuniverse/images/7/7c/Hela_-_Merciful_Hela_Infobox.png/revision/latest?cb=20231228210401",
      "species": "Asgardian",
      "powers": [
        {
          "en": "Goddess of Death, at peace with life",
          "ar": "إلهة الموت وقد صالحت الحياة"
        },
        {
          "en": "Beat Odin",
          "ar": "هزمت أودين"
        },
        {
          "en": "Summons blades without end",
          "ar": "تستدعي شفرات لا تنتهي"
        },
        {
          "en": "Ta Lo's art of wind and spirit",
          "ar": "فنّ تا لو في الريح والروح"
        },
        {
          "en": "Freed the Nine Realms",
          "ar": "حرّرت العوالم التسعة"
        }
      ],
      "origin": {
        "en": "Here Odin banished Hela to ancient China without her crown. She met Wenwu and his ten rings, then learned at Ta Lo that she wanted a life of her own. Her crown returned when she chose mercy. Dressed in white, she took Odin's throne and spent it setting worlds free.",
        "ar": "هنا نفى أودين هيلا إلى الصين القديمة بلا تاجها. التقت بوينوو وحلقاته العشر، ثم تعلّمت في تا لو أنها تريد حياة تختارها بنفسها. عاد تاجها حين اختارت الرحمة. وبثوب أبيض أخذت عرش أودين وسخّرته لتحرير العوالم."
      },
      "titles": [
        "what-if-s2"
      ],
      "placement": {
        "below": "thanos"
      },
      "affiliation": [
        "Asgard",
        "Ten Rings"
      ],
      "related": [
        {
          "id": "odin",
          "kind": "enemy"
        },
        {
          "id": "the-mandarin",
          "kind": "ally"
        },
        {
          "id": "thanos",
          "kind": "enemy"
        }
      ]
    },
  ],
  "hulk": [
    {
      "slug": "world-breaker",
      "affiliation": ["Hulks"],
      "category": "antihero",
      "nameEn": "World Breaker Hulk",
      "nameAr": "هالك محطّم العوالم",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/d/de/World_War_Hulk_Vol_1_1_Textless.jpg/revision/latest?cb=20200223083642",
      "species": "Gamma mutate",
      "powers": [
        {
          "en": "Two steps could have wrecked the East Coast",
          "ar": "خطوتان منه كانتا تكفيان لتدمير الساحل الشرقي"
        },
        {
          "en": "His rage set off quakes across North America",
          "ar": "أطلق غضبه زلازل عبر أمريكا الشمالية"
        },
        {
          "en": "Beat Black Bolt, the Thing and Doctor Strange",
          "ar": "هزم بلاك بولت والشيء ودكتور سترينج"
        },
        {
          "en": "Took Black Bolt's full voice and stood",
          "ar": "تلقّى صرخة بلاك بولت كاملة وبقي واقفًا"
        },
        {
          "en": "Fought the Sentry until both men fell",
          "ar": "قاتل الحارس حتى سقط الاثنان"
        },
        {
          "en": "Every one of Banner's restraints, gone",
          "ar": "زالت عنه كل قيود بانر"
        }
      ],
      "origin": {
        "en": "Exiled into space by the Illuminati, he became a king on Sakaar, until the ship that carried him there exploded and killed his queen. He came back to Earth with an army and the full weight of a grudge.",
        "ar": "نفاه الإلوميناتي إلى الفضاء فصار ملكًا على ساكار، حتى انفجرت السفينة التي أقلّته وقتلت ملكته. فعاد إلى الأرض ومعه جيش وثأر بكامل ثقله."
      },
      "related": [
        {"id": "she-hulk", "kind": "family"},
        {"id": "miek", "kind": "ally"},
        {"id": "korg", "kind": "ally"},
        {"id": "amadeus-cho", "kind": "ally"},
        {"id": "mister-fantastic", "kind": "enemy"},
        {"id": "iron-man", "kind": "enemy"},
        {"id": "doctor-strange", "kind": "enemy"},
        {"id": "black-bolt", "kind": "enemy"},
        {"id": "sentry", "kind": "enemy"}
      ],
      "titles": [],
      "placement": {
        "below": "sentry"
      }
    },
    {
      "slug": "immortal-hulk",
      "affiliation": ["Hulks", "Defenders"],
      "category": "antihero",
      "nameEn": "Immortal Hulk",
      "nameAr": "هالك الخالد",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/5/55/Immortal_Hulk_Vol_1_1_Crain_Variant_Textless.jpg/revision/latest?cb=20190827043023",
      "species": "Gamma mutate",
      "powers": [
        {
          "en": "Cannot stay dead: returns at nightfall",
          "ar": "لا يبقى ميتًا: يعود مع حلول الليل"
        },
        {
          "en": "Regrows from a single scrap of flesh",
          "ar": "ينمو من جديد من قطعة لحم واحدة"
        },
        {
          "en": "Devil Hulk: cold, patient and cunning",
          "ar": "هالك الشيطان: بارد وصبور وماكر"
        },
        {
          "en": "Drained Sasquatch of all his gamma",
          "ar": "امتصّ كل طاقة غاما من ساسكواتش"
        },
        {
          "en": "Walks back through the Green Door",
          "ar": "يعود عبر البوابة الخضراء"
        },
        {
          "en": "Torn apart by the Avengers, and regrew",
          "ar": "مزّقه المنتقمون، فعاد ونما من جديد"
        }
      ],
      "origin": {
        "en": "Killed after Civil War II, Banner kept coming back, because the gamma he carries is a door to the Below-Place. What comes through it at night is a darker, cleverer Hulk who knows exactly what he is.",
        "ar": "قُتل بانر بعد الحرب الأهلية الثانية لكنه ظلّ يعود، لأن غاما التي يحملها بوابة إلى المكان السفلي. وما يعبرها ليلًا هالك أشدّ ظلمة وأكثر دهاءً، ويعرف تمامًا ما هو."
      },
      "related": [
        {"id": "the-one-below-all", "kind": "host"},
        {"id": "betty-ross", "kind": "love"},
        {"id": "brian-banner", "kind": "enemy"},
        {"id": "the-leader", "kind": "enemy"},
        {"id": "absorbing-man", "kind": "enemy"},
        {"id": "u-foes", "kind": "enemy"},
        {"id": "xemnu", "kind": "enemy"}
      ],
      "titles": [],
      "placement": {
        "above": "thanos"
      }
    },
    {
      "slug": "professor-hulk",
      "affiliation": ["Avengers (MCU)", "Hulks"],
      "nameEn": "Professor Hulk",
      "nameAr": "البروفيسور هالك",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/8/8a/Bruce_Banner_%28Earth-199999%29_from_Avengers_Endgame_promotional_art_001.jpg/revision/latest?cb=20190504203933",
      "species": "Gamma mutate",
      "powers": [
        {
          "en": "Banner's whole mind at the Hulk's size",
          "ar": "عقل بانر كاملًا في حجم هالك"
        },
        {
          "en": "Steady strength, no longer fed by anger",
          "ar": "قوة ثابتة لم تعد تتغذّى على الغضب"
        },
        {
          "en": "Snapped back half of all life with a gauntlet",
          "ar": "أعاد نصف الأحياء بطقطقة قفاز"
        },
        {
          "en": "Wore all six Stones; they burned his arm",
          "ar": "ارتدى الأحجار الستة فأحرقت ذراعه"
        },
        {
          "en": "Trained Jennifer Walters to be She-Hulk",
          "ar": "درّب جينيفر والترز لتصبح شي هالك"
        }
      ],
      "origin": {
        "en": "In the comics Doc Samson merged Banner's warring selves into one; in the films Banner spent eighteen months in a lab making the same peace. Either way the brain and the body finally share one driver.",
        "ar": "في القصص المصوّرة دمج دوك سامسون شخصيات بانر المتصارعة في شخصية واحدة، وفي الأفلام قضى بانر ثمانية عشر شهرًا في المختبر ليبلغ الصلح نفسه. وفي الحالتين صار للعقل والجسد قائد واحد أخيرًا."
      },
      "related": [{"id": "she-hulk", "kind": "family"},{"id": "thor", "kind": "friend"},{"id": "iron-man", "kind": "ally"},{"id": "rocket", "kind": "ally"},{"id": "captain-america", "kind": "ally"},{"id": "black-widow", "kind": "ally"}],
      "titles": [
        "avengers-endgame",
        "she-hulk-attorney-at-law-s1"
      ],
      "placement": {
        "below": "juggernaut"
      }
    },
    {
      "slug": "maestro",
      "existing": "maestro"
    },
    {
      "slug": "hulkbuster",
      "affiliation": [
        "Avengers (MCU)"
      ],
      "nameEn": "Bruce Banner in the Hulkbuster",
      "nameAr": "بروس بانر في درع الهالكباستر",
      "image": "/art/hulk-hulkbuster.jpg",
      "species": "Human",
      "powers": [
        {
          "en": "Tony Stark's armour, built to hold the Hulk",
          "ar": "درع من صنع توني ستارك لكبح هالك"
        },
        {
          "en": "Strength made to match the Hulk's own",
          "ar": "قوة صُممت لتضاهي قوة هالك"
        },
        {
          "en": "Repulsors that cut through Outriders",
          "ar": "أشعة دافعة تحصد الأوترايدرز"
        },
        {
          "en": "Flies on thrusters, and leaps like the Hulk",
          "ar": "يطير بالدافعات ويقفز مثل هالك"
        },
        {
          "en": "Beat Cull Obsidian with one arm torn off",
          "ar": "هزم كول أوبسيديان بعد أن خسر ذراع الدرع"
        },
        {
          "en": "Banner's own mind at the controls",
          "ar": "عقل بانر نفسه خلف أجهزة التحكم"
        }
      ],
      "origin": {
        "en": "When Thanos came for the Mind Stone, the Hulk refused to come out. Banner climbed into the second Hulkbuster, the armour Tony Stark had built to stop him, and fought in it for Wakanda.",
        "ar": "حين جاء ثانوس طالبًا حجر العقل، رفض هالك أن يظهر، فارتدى بانر الهالكباستر الثاني، وهو الدرع الذي بناه توني ستارك لإيقافه، وقاتل به دفاعًا عن واكاندا."
      },
      "related": [{"id": "iron-man", "kind": "friend"},{"id": "thor", "kind": "friend"},{"id": "black-widow", "kind": "love"},{"id": "captain-america", "kind": "ally"},{"id": "war-machine", "kind": "ally"},{"id": "okoye", "kind": "ally"},{"id": "vision", "kind": "ally"},{"id": "cull-obsidian", "kind": "enemy"},{"id": "thanos", "kind": "enemy"}],
      "titles": [
        "avengers-infinity-war",
        "avengers-endgame"
      ],
      "placement": {
        "below": "cull-obsidian"
      }
    },
    {
      "slug": "grey-hulk",
      "affiliation": ["Hulks"],
      "category": "antihero",
      "nameEn": "Grey Hulk (Joe Fixit)",
      "nameAr": "هالك الرمادي (جو فيكسِت)",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/1/10/Joe_Fixit_Vol_1_1_Textless.jpg/revision/latest?cb=20220720201113",
      "species": "Gamma mutate",
      "powers": [
        {
          "en": "Strength well short of the green Hulk's",
          "ar": "قوة أدنى بكثير من قوة هالك الأخضر"
        },
        {
          "en": "Bullets and shells bounce off his hide",
          "ar": "ترتدّ الرصاصات والقذائف عن جلده"
        },
        {
          "en": "Cunning, and plans before he smashes",
          "ar": "ماكر، يخطّط قبل أن يحطّم"
        },
        {
          "en": "Changes at nightfall, back by dawn",
          "ar": "يتحوّل مع الليل ويعود مع الفجر"
        },
        {
          "en": "Las Vegas muscle under the name Joe Fixit",
          "ar": "مُنفّذ في لاس فيغاس باسم جو فيكسِت"
        }
      ],
      "origin": {
        "en": "The first Hulk was grey, before a fluke turned him green. Years later the grey one came back smaller, smarter and greedier, and in Las Vegas he went to work as an enforcer called Joe Fixit.",
        "ar": "كان هالك الأول رماديًا قبل أن يحوّله خلل عابر إلى الأخضر. وبعد سنوات عاد الرمادي أصغر حجمًا وأذكى وأطمع، وفي لاس فيغاس عمل مُنفّذًا يُعرف باسم جو فيكسِت."
      },
      "related": [
        {"id": "betty-ross", "kind": "love"},
        {"id": "wolverine", "kind": "enemy"},
        {"id": "the-thing", "kind": "enemy"}
      ],
      "titles": [
        "the-incredible-hulk-1996"
      ],
      "placement": {
        "below": "a-bomb"
      }
    },
    {
      "slug": "infinity-hulk",
      "nameEn": "Infinity Hulk",
      "nameAr": "هالك اللانهاية",
      "image": "https://static.wikia.nocookie.net/marvelcinematicuniverse/images/3/3a/Infinity_Hulk_Infobox.png/revision/latest?cb=20250924181710",
      "species": "Human mutate",
      "powers": [
        {
          "en": "Holds the energy of all six Infinity Stones",
          "ar": "يحمل طاقة أحجار اللانهاية الستة"
        },
        {
          "en": "The only thing keeping the world whole",
          "ar": "الوحيد الذي يحفظ العالم من الانهيار"
        },
        {
          "en": "Smashed zombie Thor's head",
          "ar": "سحق رأس ثور الزومبي"
        },
        {
          "en": "Immune to the zombie virus",
          "ar": "محصّن ضد فيروس الزومبي"
        },
        {
          "en": "Hulk's strength and healing",
          "ar": "قوة هالك وقدرته على الشفاء"
        }
      ],
      "origin": {
        "en": "In the zombie world the Infinity Stones broke loose and their energy began to tear the Earth apart. Banner stood in it and took it all into himself. He is not quite Bruce or Hulk any more, only an anchor, and the Red Queen wants what he is holding.",
        "ar": "في عالم الزومبي انفلتت طاقة أحجار اللانهاية وبدأت تمزّق الأرض. وقف بانر في وسطها وامتصّها كلها. لم يعد بروس تمامًا ولا هالك تمامًا، بل مرساة تثبّت العالم، والملكة الحمراء تريد ما يحمله."
      },
      "titles": [
        "marvel-zombies-s1"
      ],
      "placement": {
        "below": "rachel-summers"
      },
      "affiliation": [],
      "related": [
        {
          "id": "scarlet-witch",
          "kind": "enemy"
        },
        {
          "id": "thor",
          "kind": "enemy"
        },
        {
          "id": "spider-man-tom",
          "kind": "ally"
        },
        {
          "id": "shang-chi",
          "kind": "ally"
        }
      ]
    },
    {
      "slug": "host-of-the-one-below-all",
      "affiliation": ["Hulks"],
      "category": "villain",
      "nameEn": "Hulk, Host of the One Below All",
      "nameAr": "هالك، وعاء الواحد تحت الجميع",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/0/0b/Immortal_Hulk_Vol_1_24_Textless.jpg/revision/latest?cb=20190905161704",
      "species": "Cosmic Being",
      "powers": [
        {
          "en": "Killed Galactus and Franklin Richards",
          "ar": "قتل جالاكتوس وفرانكلين ريتشاردز"
        },
        {
          "en": "Devoured the Sentience of the Universe",
          "ar": "التهم وعي الكون"
        },
        {
          "en": "Outlived the end of the Eighth Cosmos",
          "ar": "عاش بعد نهاية الكون الثامن"
        },
        {
          "en": "Emptied a whole cosmos over ten billion years",
          "ar": "أفرغ كونًا كاملًا خلال عشرة مليارات سنة"
        },
        {
          "en": "Galactus-scale power, and no need to feed",
          "ar": "قوة بحجم جالاكتوس، دون حاجة إلى التغذّي"
        },
        {
          "en": "The One Below All speaks through him",
          "ar": "الواحد تحت الجميع يتكلّم بلسانه"
        }
      ],
      "origin": {
        "en": "In a future Immortal Hulk showed, the One Below All burned out Banner's soul and wore the Hulk. It outlasted this universe, devoured the being that would have become the next Galactus, and spent the next cosmos breaking it.",
        "ar": "في مستقبل كشفته سلسلة «هالك الخالد»، أحرق الواحد تحت الجميع روح بانر وارتدى جسد هالك. فعاش أطول من هذا الكون، والتهم الكائن الذي كان سيصبح جالاكتوس التالي، وأمضى الكون الذي تلاه في تحطيمه."
      },
      "related": [
        {"id": "the-one-below-all", "kind": "host"}
      ],
      "titles": [],
      "placement": {
        "below": "phoenix"
      }
    },
    {
      "slug": "old-man-logan",
      "affiliation": [],
      "category": "villain",
      "nameEn": "Hulk (Old Man Logan)",
      "nameAr": "هالك (أولد مان لوغان)",
      "image": "/art/hulk-old-man-logan.jpg",
      "species": "Human mutate",
      "powers": [
        {
          "en": "Strength that still grows with rage",
          "ar": "قوة ما زالت تزداد مع الغضب"
        },
        {
          "en": "Strong even while he looks like Banner",
          "ar": "قوي حتى وهو في هيئة بانر"
        },
        {
          "en": "Rules California as a landlord",
          "ar": "يحكم كاليفورنيا ويجبي الإيجار من أهلها"
        },
        {
          "en": "Leads a whole gang of green grandchildren",
          "ar": "يتزعم عصابة كاملة من أحفاده الخضر"
        }
      ],
      "origin": {
        "en": "After the villains won, this Banner took California from the Abomination and named it Hulkland. Nobody is sure what turned him, though extra radiation is the usual guess. He raised a family of bullies with his cousin, and Logan was one of the people who owed him rent.",
        "ar": "بعد انتصار الأشرار انتزع بانر هذا كاليفورنيا من أبومينيشن وسمّاها أرض هالك. لا أحد يعرف يقينًا ما الذي غيّره، وأكثر الظن أنه إشعاع زائد. أنشأ مع ابنة عمه عائلة من المتنمّرين، وكان لوغان ممن يدينون له بالإيجار."
      },
      "related": [{"id": "wolverine", "kind": "enemy"},{"id": "abomination", "kind": "enemy"},{"id": "she-hulk", "kind": "family"}],
      "titles": [],
      "placement": {
        "below": "beta-ray-bill"
      }
    },
    {
      "slug": "ultimate",
      "affiliation": [],
      "category": "villain",
      "nameEn": "Ultimate Hulk",
      "nameAr": "ألتيميت هالك",
      "image": "/art/hulk-ultimate.jpg",
      "species": "Human mutate",
      "powers": [
        {
          "en": "Tore Wolverine in half",
          "ar": "شقّ وولفرين نصفين"
        },
        {
          "en": "Leaps away from a nuclear blast",
          "ar": "يقفز مبتعدًا عن انفجار نووي"
        },
        {
          "en": "Swam across the Atlantic without rest",
          "ar": "سبح عبر المحيط الأطلسي بلا راحة"
        },
        {
          "en": "Weaker than the main Hulk, and far crueler",
          "ar": "أضعف من هالك الأصلي وأقسى منه بكثير"
        },
        {
          "en": "Killed hundreds of people in his rampages",
          "ar": "قتل المئات في نوبات هياجه"
        }
      ],
      "origin": {
        "en": "The Ultimate universe's Banner was trying to remake the super-soldier serum and tested it on himself. The Hulk that came out has none of the gentle side: he kills by the hundred, and his own team treats him as a weapon to be locked up between uses.",
        "ar": "كان بانر في عالم ألتيميت يحاول إعادة صنع مصل الجندي الخارق فجرّبه على نفسه. وخرج منه هالك بلا أي جانب رقيق: يقتل بالمئات، ويعامله فريقه نفسه كسلاح يُحبس بين كل استعمال وآخر."
      },
      "related": [
        {"id": "betty-ross", "kind": "love"},
        {"id": "captain-america", "kind": "enemy"},
        {"id": "wolverine", "kind": "enemy"},
        {"id": "nick-fury", "kind": "enemy"},
        {"id": "thor", "kind": "enemy"},
        {"id": "hank-pym", "kind": "enemy"}
      ],
      "titles": [],
      "placement": {
        "below": "abomination"
      }
    },
    {
      "slug": "bruce-banner",
      "affiliation": [
        "Avengers (MCU)"
      ],
      "nameEn": "Bruce Banner",
      "nameAr": "بروس بانر",
      "image": "/art/hulk-bruce-banner.jpg",
      "species": "Human",
      "powers": [
        {
          "en": "One of the world's great gamma scientists",
          "ar": "من أعظم علماء أشعة غاما في العالم"
        },
        {
          "en": "Seven doctorates, by his own count",
          "ar": "سبع شهادات دكتوراه كما يقول هو"
        },
        {
          "en": "Builds and repairs what armies cannot",
          "ar": "يصنع ويصلح ما تعجز عنه الجيوش"
        },
        {
          "en": "Keeps his pulse, and the Hulk, in check",
          "ar": "يضبط نبضه، ومعه هالك"
        },
        {
          "en": "No strength of his own until he changes",
          "ar": "لا قوة لديه قبل أن يتحوّل"
        }
      ],
      "origin": {
        "en": "The quiet half. A gamma accident left him sharing his life with something that wakes when he is angry or hurt, so he learned to live carefully, stay calm and keep moving. On his own he is a man with a brilliant mind and no way to win a fight.",
        "ar": "النصف الهادئ. تركه حادث غاما يتقاسم حياته مع كائن يصحو كلما غضب أو تأذّى، فتعلّم أن يعيش بحذر ويبقى هادئًا ولا يستقر في مكان. وهو وحده رجل ذو عقل لامع لا يملك ما يكسب به قتالًا."
      },
      "related": [{"id": "betty-ross", "kind": "love"},{"id": "black-widow", "kind": "love"},{"id": "she-hulk", "kind": "family"},{"id": "brian-banner", "kind": "family"},{"id": "thor", "kind": "friend"},{"id": "iron-man", "kind": "ally"},{"id": "amadeus-cho", "kind": "ally"},{"id": "thaddeus-ross", "kind": "enemy"}],
      "titles": [
        "the-incredible-hulk",
        "the-avengers",
        "avengers-age-of-ultron",
        "thor-ragnarok",
        "avengers-infinity-war",
        "iron-man-3",
        "captain-marvel",
        "shang-chi-and-the-legend-of-the-ten-rings"
      ],
      "placement": {
        "below": "howard-stark"
      }
    },
  ],
  "iceman": [
    {
      "slug": "unleashed",
      "affiliation": [],
      "nameEn": "Iceman Unleashed",
      "nameAr": "آيسمان بلا قيود",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/5/50/Astonishing_X-Men_Vol_3_62_Textless.jpg/revision/latest?cb=20130214181942",
      "species": "Mutant",
      "powers": [
        {
          "en": "Buried most of the northern hemisphere in snow",
          "ar": "دفن معظم نصف الكرة الشمالي تحت الثلج"
        },
        {
          "en": "Nearly killed Thor in open battle",
          "ar": "كاد يقتل ثور في مواجهة مفتوحة"
        },
        {
          "en": "His mind fills his ice: two places at once",
          "ar": "عقله يسكن جليده كله، فيكون في مكانين معًا"
        },
        {
          "en": "Becomes water or vapour and reforms anywhere",
          "ar": "يصير ماءً أو بخارًا ويتشكّل حيث يشاء"
        },
        {
          "en": "Senses everything his water touches, like a god",
          "ar": "يحس بكل ما يلمسه ماؤه، كأنه إله"
        },
        {
          "en": "No new power: only his fear of it was gone",
          "ar": "لا قوة جديدة: زال خوفه منها فحسب"
        }
      ],
      "origin": {
        "en": "Dark Beast planted a Death Seed of Apocalypse's power in Bobby. It added nothing; it stripped away his fear of his own Omega power, and he almost froze the planet before the X-Men and Thor brought him back.",
        "ar": "زرع الوحش المظلم في بوبي بذرة موت من قوة أبوكاليبس. لم تضف إليه شيئًا، بل نزعت خوفه من قوته الأوميغا، فكاد يجمّد الكوكب قبل أن يعيده الرجال إكس وثور."
      },
      "related": [
        {"id": "mystique", "kind": "enemy"},
        {"id": "thor", "kind": "ally"}
      ],
      "titles": [],
      "placement": {
        "above": "storm"
      }
    },
    {
      "slug": "age-of-apocalypse",
      "affiliation": [],
      "category": "antihero",
      "nameEn": "Iceman (Age of Apocalypse)",
      "nameAr": "آيسمان (عصر أبوكاليبس)",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/f/f0/Robert_Drake_%28Earth-295%29_from_Uncanny_X-Force_Vol_1_24_page_--.jpg/revision/latest?cb=20120418161932",
      "species": "Mutant",
      "powers": [
        {
          "en": "Shatters, and puts himself back together",
          "ar": "يتحطم ثم يجمع نفسه"
        },
        {
          "en": "Melts into water and comes out miles away",
          "ar": "يذوب في الماء ويخرج على بعد أميال"
        },
        {
          "en": "Takes passengers with him, and it hurts",
          "ar": "ينقل غيره معه، وذلك مؤلم"
        },
        {
          "en": "Grows into any shape made of ice",
          "ar": "يتشكل بأي هيئة من جليد"
        },
        {
          "en": "Heat, or air with no water, stops him",
          "ar": "توقفه الحرارة والهواء الجاف"
        }
      ],
      "origin": {
        "en": "The joker of the X-Men, in a world where nothing was funny. He uses his power with no limits at all, and there is less of a person in the ice every year.",
        "ar": "مهرّج الإكس مِن، في عالم ليس فيه ما يُضحك. يستخدم قوته بلا أي حدود، ويقلّ الإنسان الكامن في الجليد عامًا بعد عام."
      },
      "titles": [],
      "placement": {
        "below": "iceman"
      },
      "related": [
        {
          "id": "magneto",
          "kind": "ally"
        },
        {
          "id": "rogue",
          "kind": "ally"
        },
        {
          "id": "apocalypse",
          "kind": "enemy"
        }
      ]
    }
  ],
  "iron-fist": [
    {
      "slug": "immortal-iron-fist",
      "affiliation": [
        "Avengers",
        "Defenders",
        "Midnight Sons",
        "New Avengers"
      ],
      "nameEn": "The Immortal Iron Fist",
      "nameAr": "آيرون فيست الخالد",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/3/3e/Immortal_Iron_Fist_Vol_1_1_Textless.jpg/revision/latest?cb=20070206134031",
      "species": "Enhanced human",
      "powers": [
        {
          "en": "Orson Randall's chi added to his own",
          "ar": "أضاف تشي أورسن راندال إلى طاقته"
        },
        {
          "en": "One chi strike brought down a Helicarrier",
          "ar": "ضربة تشي واحدة أسقطت حاملة طائرات طائرة"
        },
        {
          "en": "Survived a train packed with bombs exploding",
          "ar": "نجا من انفجار قطار محشوّ بالقنابل"
        },
        {
          "en": "Shapes his chi into a giant striking dragon",
          "ar": "يشكّل التشي تنّينًا عملاقًا يضرب به"
        },
        {
          "en": "Heals others, purges poison and possession",
          "ar": "يشفي غيره ويطرد السمّ والاستحواذ"
        },
        {
          "en": "Skills of every Iron Fist before him",
          "ar": "يحمل مهارات كل آيرون فيست سبقه"
        }
      ],
      "origin": {
        "en": "Danny met Orson Randall, the Iron Fist before him, who died passing his own chi to Danny. With it and the Book of the Iron Fist, Danny reached the peak of his power.",
        "ar": "التقى داني بأورسن راندال، حامل القبضة الحديدية قبله، فمات وهو يمنحه طاقة التشي التي يملكها. وبها وبكتاب القبضة الحديدية بلغ داني ذروة قوته."
      },
      "related": [{"id": "misty-knight", "kind": "love"},{"id": "fat-cobra", "kind": "ally"},{"id": "bride-of-nine-spiders", "kind": "ally"},{"id": "luke-cage", "kind": "friend"},{"id": "colleen-wing", "kind": "ally"},{"id": "davos", "kind": "enemy"}],
      "titles": [],
      "placement": {
        "below": "daken"
      }
    },
    {
      "slug": "ghost-fist",
      "affiliation": [],
      "nameEn": "Ghost Fist",
      "nameAr": "قبضة الشبح",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/b/b8/Undead_Iron_Fist_Vol_1_1_Textless.jpg/revision/latest?cb=20250823030912",
      "species": "Human avatar",
      "powers": [
        {
          "en": "Osiris's energy: hits ghosts, casts out demons",
          "ar": "طاقة أوزوريس تصيب الأشباح وتطرد الشياطين"
        },
        {
          "en": "Turns intangible or invisible at will",
          "ar": "يصير شبحًا لا يُلمس أو خفيًّا متى شاء"
        },
        {
          "en": "Rays of Ra: energy blasts and shockwaves",
          "ar": "أشعة رع: دفقات طاقة وموجات صدمية"
        },
        {
          "en": "Summons the dead; stuns with a sonic cry",
          "ar": "يستدعي الموتى ويشلّ أعداءه بصرخة صوتية"
        },
        {
          "en": "Undead: if killed, he returns to the Duat",
          "ar": "ميّت حيّ: إن قُتل عاد إلى عالم الدوات"
        },
        {
          "en": "Freed all the possessed Immortal Weapons",
          "ar": "حرّر الأسلحة الخالدة كلها من الاستحواذ"
        }
      ],
      "origin": {
        "en": "Killed by the Ch'i-Lin, Danny's soul reached the Egyptian underworld, where Osiris made him his undead avatar. He came back as the Ghost Fist to stop Quan Yaozu, who had murdered the Iron Fists before him.",
        "ar": "قتله الـتشي-لين فبلغت روحه العالم السفلي المصري، وهناك جعله أوزوريس رسوله من الموتى الأحياء. عاد باسم قبضة الشبح ليوقف كوان ياوزو، قاتل حَمَلة القبضة الحديدية قبله."
      },
      "related": [{"id": "luke-cage", "kind": "friend"}],
      "titles": [],
      "placement": {
        "above": "daemos"
      }
    },
  ],
  "iron-man": [
    {
      "slug": "hulkbuster",
      "affiliation": [
        "Avengers (MCU)"
      ],
      "nameEn": "Hulkbuster Iron Man",
      "nameAr": "الرجل الحديدي في درع الهالكباستر",
      "image": "/art/iron-man-hulkbuster.jpg",
      "species": "Human",
      "powers": [
        {
          "en": "Strength built to match the Hulk's",
          "ar": "قوة صُممت لتضاهي قوة هالك"
        },
        {
          "en": "Eleven arc reactors in one suit",
          "ar": "أحد عشر مفاعل آرك في درع واحد"
        },
        {
          "en": "Repulsors that hold the Hulk back",
          "ar": "أشعة دافعة تصدّ هالك"
        },
        {
          "en": "Swaps broken parts in mid-fight",
          "ar": "يستبدل القطع المكسورة وسط القتال"
        },
        {
          "en": "Flies, but slower than his other suits",
          "ar": "يطير، لكن أبطأ من دروعه الأخرى"
        },
        {
          "en": "Knocked the Hulk out, once he had calmed",
          "ar": "أفقد هالك وعيه بعد أن هدأ"
        }
      ],
      "origin": {
        "en": "Tony built this giant suit, with Bruce Banner's help, for one job: stopping the Hulk. In the film he wears it when Wanda's magic sets the Hulk loose on a city, and in the comics he has fought the Hulk in several Hulkbusters.",
        "ar": "بنى توني هذا الدرع العملاق بمساعدة بروس بانر لغرض واحد هو إيقاف هالك. في الفيلم يرتديه حين يُطلق سحر واندا هالك على مدينة، وفي القصص المصوّرة واجه هالك بأكثر من درع هالكباستر."
      },
      "related": [{"id": "hulk", "kind": "enemy"},{"id": "veronica", "kind": "creation"},{"id": "scarlet-witch", "kind": "enemy"},{"id": "ultron", "kind": "creation"},{"id": "ultron", "kind": "enemy"},{"id": "pepper-potts", "kind": "love"},{"id": "war-machine", "kind": "friend"},{"id": "thor", "kind": "friend"},{"id": "captain-america", "kind": "ally"},{"id": "black-widow", "kind": "ally"},{"id": "hawkeye", "kind": "ally"}],
      "titles": [
        "avengers-age-of-ultron"
      ],
      "placement": {
        "below": "black-swan"
      }
    },
    {
      "slug": "mark-85",
      "affiliation": [
        "Avengers (MCU)"
      ],
      "nameEn": "Iron Man (Mark 85)",
      "nameAr": "الرجل الحديدي (مارك 85)",
      "image": "/art/iron-man-mark-85.jpg",
      "species": "Human",
      "powers": [
        {
          "en": "The strongest suit he built for the films",
          "ar": "أقوى درع بناه في الأفلام"
        },
        {
          "en": "Nanotech under solid armour plates",
          "ar": "تقنية نانوية تحت صفائح صلبة"
        },
        {
          "en": "Trades blows with Thanos",
          "ar": "يتبادل الضربات مع ثانوس"
        },
        {
          "en": "Takes in lightning and fires it back",
          "ar": "يمتص البرق ويطلقه من جديد"
        },
        {
          "en": "Shields made of hard light",
          "ar": "دروع من الضوء الصلب"
        },
        {
          "en": "Lasers in the fingertips",
          "ar": "أشعة ليزر في أطراف الأصابع"
        }
      ],
      "origin": {
        "en": "Thanos tore the Mark 50 apart, so Tony spent the next five years building something that could take his punches. He wears it for the Avengers' trip through time.",
        "ar": "مزّق ثانوس درع مارك 50، فأمضى توني السنوات الخمس التالية في بناء درع يتحمّل ضرباته. يرتديه في رحلة المنتقمين عبر الزمن."
      },
      "related": [{"id": "thanos", "kind": "enemy"},{"id": "ebony-maw", "kind": "enemy"},{"id": "pepper-potts", "kind": "love"},{"id": "morgan-stark", "kind": "family"},{"id": "spider-man", "kind": "student"},{"id": "war-machine", "kind": "friend"},{"id": "thor", "kind": "friend"},{"id": "hulk", "kind": "friend"},{"id": "captain-america", "kind": "ally"},{"id": "hawkeye", "kind": "ally"},{"id": "black-widow", "kind": "ally"},{"id": "ant-man", "kind": "ally"},{"id": "nebula", "kind": "ally"},{"id": "rocket", "kind": "ally"}],
      "titles": [
        "avengers-endgame"
      ],
      "placement": {
        "below": "laufey"
      }
    },
    {
      "slug": "mark-50",
      "affiliation": [
        "Avengers (MCU)"
      ],
      "nameEn": "Iron Man (Mark 50)",
      "nameAr": "الرجل الحديدي (مارك 50)",
      "image": "/art/iron-man-mark-50.jpg",
      "species": "Human",
      "powers": [
        {
          "en": "His first suit made of nanotech",
          "ar": "أول درع له بتقنية نانوية"
        },
        {
          "en": "Grows any weapon he thinks of",
          "ar": "يشكّل أي سلاح يخطر له"
        },
        {
          "en": "Repairs itself in mid-fight",
          "ar": "يصلح نفسه وسط القتال"
        },
        {
          "en": "Punches hard enough to stagger Cull Obsidian",
          "ar": "لكمته تُرنّح كول أوبسيديان"
        },
        {
          "en": "Flies into space",
          "ar": "يطير إلى الفضاء"
        },
        {
          "en": "Thanos can tear it with his hands",
          "ar": "يستطيع ثانوس تمزيقه بيديه"
        }
      ],
      "origin": {
        "en": "The suit lives in a small case on Tony's chest and flows over him in seconds. He wears it when the Black Order lands in New York, and then follows them into space to face Thanos.",
        "ar": "يسكن الدرع علبة صغيرة على صدر توني وينساب على جسده في ثوانٍ. يرتديه حين يهبط النظام الأسود في نيويورك، ثم يلاحقهم إلى الفضاء ليواجه ثانوس."
      },
      "related": [{"id": "thanos", "kind": "enemy"},{"id": "ebony-maw", "kind": "enemy"},{"id": "cull-obsidian", "kind": "enemy"},{"id": "friday", "kind": "creation"},{"id": "pepper-potts", "kind": "love"},{"id": "spider-man", "kind": "student"},{"id": "hulk", "kind": "friend"},{"id": "war-machine", "kind": "friend"},{"id": "doctor-strange", "kind": "ally"},{"id": "star-lord", "kind": "ally"},{"id": "nebula", "kind": "ally"}],
      "titles": [
        "avengers-infinity-war",
        "avengers-endgame"
      ],
      "placement": {
        "below": "phastos"
      }
    },
    {
      "slug": "mark-1",
      "affiliation": [],
      "nameEn": "Iron Man (Mark 1)",
      "nameAr": "الرجل الحديدي (مارك 1)",
      "image": "/art/iron-man-mark-1.jpg",
      "species": "Human",
      "powers": [
        {
          "en": "Bulletproof plates cut from missile casings",
          "ar": "صفائح تصدّ الرصاص من أغلفة الصواريخ"
        },
        {
          "en": "Punches through a metal door",
          "ar": "يحطّم بابًا معدنيًا بلكمة"
        },
        {
          "en": "A flamethrower on each wrist",
          "ar": "قاذف لهب في كل معصم"
        },
        {
          "en": "One small missile on the arm",
          "ar": "صاروخ صغير واحد على الذراع"
        },
        {
          "en": "Rockets good for a single jump",
          "ar": "محركات تكفي لقفزة واحدة"
        }
      ],
      "origin": {
        "en": "Tony is held in a cave and told to build a missile. With Ho Yinsen's help he builds this instead, out of scrap from his own weapons, and walks out through the men who took him.",
        "ar": "يُحتجز توني في كهف ويُؤمر ببناء صاروخ. لكنه يبني هذا الدرع بمساعدة هو ينسن من خردة أسلحته، ويخرج به من بين خاطفيه."
      },
      "related": [{"id": "raza", "kind": "enemy"},{"id": "obadiah-stane", "kind": "enemy"},{"id": "pepper-potts", "kind": "ally"},{"id": "war-machine", "kind": "friend"}],
      "titles": [
        "iron-man"
      ],
      "placement": {
        "below": "triphammer"
      }
    },
    {
      "slug": "bleeding-edge",
      "affiliation": [],
      "nameEn": "Iron Man (Bleeding Edge Armor)",
      "nameAr": "الرجل الحديدي (درع بليدينغ إيدج)",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/2/2f/Invincible_Iron_Man_Vol_2_25_Textless.jpg/revision/latest?cb=20140311005807",
      "species": "Enhanced human",
      "powers": [
        {
          "en": "The armour is stored inside his own body",
          "ar": "الدرع مخزّن داخل جسده"
        },
        {
          "en": "Forms any weapon, or plain clothes",
          "ar": "يتخذ شكل أي سلاح أو ملابس عادية"
        },
        {
          "en": "Heals itself while it has power",
          "ar": "يرمّم نفسه ما دامت فيه طاقة"
        },
        {
          "en": "Took blows from a Phoenix-powered Cyclops",
          "ar": "تحمّل ضربات سايكلوبس بقوة العنقاء"
        },
        {
          "en": "Resists telepaths",
          "ar": "يقاوم التخاطر"
        },
        {
          "en": "Sees all the way around him",
          "ar": "يرى كل ما حوله"
        }
      ],
      "origin": {
        "en": "In the comics Tony rebuilds himself and his armour as one machine. It sits under his skin until he thinks of it, and runs on the reactor in his chest. Reed Richards helped him design it.",
        "ar": "في القصص المصوّرة يعيد توني بناء نفسه ودرعه كآلة واحدة. يبقى الدرع تحت جلده حتى يستدعيه بفكرة، ويستمد طاقته من المفاعل في صدره. وقد ساعده ريد ريتشاردز في تصميمه."
      },
      "related": [{"id": "mister-fantastic", "kind": "ally"},{"id": "captain-america", "kind": "ally"},{"id": "thor", "kind": "friend"},{"id": "war-machine", "kind": "friend"},{"id": "pepper-potts", "kind": "love"},{"id": "cyclops", "kind": "enemy"},{"id": "magneto", "kind": "enemy"},{"id": "the-mandarin", "kind": "enemy"}],
      "titles": [],
      "placement": {
        "below": "ajak"
      }
    },
    {
      "slug": "thorbuster",
      "affiliation": [],
      "nameEn": "Iron Man (Thorbuster Armor)",
      "nameAr": "الرجل الحديدي (درع ثورباستر)",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/e/eb/Iron_Man_Vol_3_64_Textless.jpg/revision/latest?cb=20170408202829",
      "species": "Human",
      "powers": [
        {
          "en": "Powered by a crystal from Asgard",
          "ar": "يعمل ببلورة من أسغارد"
        },
        {
          "en": "Stopped Mjolnir in mid-flight",
          "ar": "أوقف ميولنير في الهواء"
        },
        {
          "en": "Absorbs Asgardian energy",
          "ar": "يمتص الطاقة الأسغاردية"
        },
        {
          "en": "Repulsors that add force to each punch",
          "ar": "أشعة دافعة تزيد قوة كل لكمة"
        },
        {
          "en": "Almost nothing but Thor can break it",
          "ar": "لا يكاد يكسره أحد غير ثور"
        }
      ],
      "origin": {
        "en": "Thor gave Tony an Asgardian crystal to study as clean energy. When Thor, then holding Odin's power, would not leave a war zone, Tony turned the gift into armour and fought him. Thor broke it.",
        "ar": "أهدى ثور توني بلورة أسغاردية ليدرسها كمصدر طاقة نظيف. وحين رفض ثور، وهو يحمل قوة أودين يومها، مغادرة منطقة حرب، حوّل توني الهدية إلى درع وقاتله به. لكن ثور حطّمه."
      },
      "related": [{"id": "thor", "kind": "enemy"},{"id": "doctor-doom", "kind": "enemy"},{"id": "captain-america", "kind": "ally"}],
      "titles": [],
      "placement": {
        "below": "titania"
      }
    },
    {
      "slug": "superior-iron-man",
      "affiliation": [],
      "category": "villain",
      "nameEn": "Superior Iron Man",
      "nameAr": "الرجل الحديدي المتفوّق",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/3/32/Superior_Iron_Man_Vol_1_1_Textless.jpg/revision/latest?cb=20140819193234",
      "species": "Human",
      "powers": [
        {
          "en": "Endo-Sym: liquid, symbiote-based armour",
          "ar": "إندو-سيم: درع سائل مبني على السيمبيوت"
        },
        {
          "en": "Bonds by thought, and comes when called",
          "ar": "يلتحم به بالفكر ويأتيه متى ناداه"
        },
        {
          "en": "Gave a city Extremis 3.0 by app",
          "ar": "منح مدينة كاملة إكستريميس 3.0 عبر تطبيق"
        },
        {
          "en": "Repulsors that beat Havok's absorption",
          "ar": "دافعات تتغلّب على امتصاص هافوك للطاقة"
        },
        {
          "en": "Shrugged off Storm's lightning",
          "ar": "صمد أمام برق ستورم"
        },
        {
          "en": "Stark's genius, with the scruples gone",
          "ar": "عبقرية ستارك بلا أي وازع"
        }
      ],
      "origin": {
        "en": "An inversion spell cast to beat the Red Onslaught flipped Tony's morals. He moved to San Francisco in a white armour and sold the city perfection by subscription.",
        "ar": "تعويذة قلبٍ أُلقيت لهزيمة الهجوم الأحمر قلبت أخلاق توني رأسًا على عقب. فانتقل إلى سان فرانسيسكو بدرع أبيض، وباع المدينة الكمال باشتراك."
      },
      "related": [
        {"id": "daredevil", "kind": "enemy"},
        {"id": "pepper-potts", "kind": "enemy"}
      ],
      "titles": [],
      "placement": {
        "below": "quake"
      }
    },
    {
      "slug": "extremis",
      "affiliation": [
        "Avengers",
        "Illuminati",
        "S.H.I.E.L.D.",
        "New Avengers"
      ],
      "nameEn": "Extremis Iron Man",
      "nameAr": "الرجل الحديدي بإكستريميس",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/b/bf/Iron_Man_Extremis_TPB_Vol_1_1_Granov_Variant_Textless.jpg/revision/latest?cb=20170618182846",
      "species": "Enhanced human",
      "powers": [
        {
          "en": "Armour stored inside his own bones",
          "ar": "درع مخزّن داخل عظامه"
        },
        {
          "en": "Mind wired straight into the suit",
          "ar": "عقله موصول بالبدلة مباشرة"
        },
        {
          "en": "Talks to any networked machine",
          "ar": "يخاطب أي آلة متصلة بشبكة"
        },
        {
          "en": "Sees through satellites and phones",
          "ar": "يرى بعيون الأقمار الصناعية والهواتف"
        },
        {
          "en": "Healed from a beating that nearly killed",
          "ar": "شُفي من ضرب كاد يقتله"
        }
      ],
      "origin": {
        "en": "Beaten nearly to death by Mallen, a man on Extremis, Tony injected himself with Maya Hansen's virus. It rebuilt his body around the armour.",
        "ar": "بعد أن كاد مالِن، المعزَّز بإكستريميس، يقتله ضربًا، حقن توني نفسه بفيروس مايا هانسن، فأعاد بناء جسده حول الدرع."
      },
      "related": [{"id": "captain-america", "kind": "ally"},{"id": "spider-man", "kind": "student"},{"id": "nick-fury", "kind": "ally"},{"id": "the-mandarin", "kind": "enemy"}],
      "titles": [],
      "placement": {
        "above": "the-mandarin"
      }
    },
    {
      "slug": "ultimate",
      "affiliation": [],
      "nameEn": "Ultimate Iron Man",
      "nameAr": "ألتيميت الرجل الحديدي",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/7/70/Ultimate_Armor_Wars_Vol_1_1_Textless.jpg/revision/latest?cb=20090915003412",
      "species": "Human",
      "powers": [
        {
          "en": "A two-thousand-pound powered armour",
          "ar": "درع آلي يزن قرابة طن"
        },
        {
          "en": "Repulsor rays that disintegrate targets",
          "ar": "أشعة دافعة تفتّت ما تصيبه"
        },
        {
          "en": "Nanites in his blood run the armour",
          "ar": "روبوتات نانوية في دمه تتحكم بالدرع"
        },
        {
          "en": "Supersonic flight, cloaking, force fields",
          "ar": "طيران أسرع من الصوت وتخفٍّ ودروع طاقة"
        },
        {
          "en": "Later, a mind that enters any computer",
          "ar": "لاحقًا، عقل يدخل أي حاسوب"
        },
        {
          "en": "Super-genius with seven doctorates",
          "ar": "عبقري خارق يحمل سبع شهادات دكتوراه"
        }
      ],
      "origin": {
        "en": "The Tony Stark of the Ultimate universe learned he had an inoperable brain tumour. He built the armour to spend the time he had left helping people, and joined the Ultimates.",
        "ar": "توني ستارك في عالم ألتيميت، اكتشف أنه مصاب بورم في الدماغ لا يمكن استئصاله، فبنى الدرع ليقضي ما بقي من عمره في مساعدة الناس، وانضم إلى فريق الألتيميتس."
      },
      "related": [{"id": "black-widow", "kind": "love"},{"id": "black-widow", "kind": "enemy"},{"id": "captain-marvel", "kind": "love"},{"id": "thor", "kind": "friend"},{"id": "war-machine", "kind": "friend"},{"id": "captain-america", "kind": "ally"},{"id": "nick-fury", "kind": "ally"},{"id": "invisible-woman", "kind": "ally"},{"id": "hawkeye", "kind": "ally"},{"id": "janet-van-dyne", "kind": "ally"},{"id": "spider-man", "kind": "student"},{"id": "the-maker", "kind": "enemy"},{"id": "hulk", "kind": "enemy"},{"id": "magneto", "kind": "enemy"},{"id": "ultron", "kind": "enemy"},{"id": "galactus", "kind": "enemy"},{"id": "howard-stark", "kind": "family"},{"id": "maria-stark", "kind": "family"}],
      "titles": [],
      "placement": {
        "below": "frigga"
      }
    },
    {
      "slug": "godkiller",
      "affiliation": ["Avengers"],
      "nameEn": "Godkiller Iron Man",
      "nameAr": "الرجل الحديدي قاتل الآلهة",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/9/98/Iron_Man_Armor_Model_61_from_Avengers_Vol_8_6_001.jpg/revision/latest?cb=20191227012449",
      "species": "Human",
      "powers": [
        {
          "en": "A Celestial-sized armour, eight reactors",
          "ar": "درع بحجم السماويين بثمانية مفاعلات"
        },
        {
          "en": "Lifted a Dark Celestial off the ground",
          "ar": "رفع سماويًا مظلمًا عن الأرض"
        },
        {
          "en": "Held off the Dark Celestials, for a time",
          "ar": "صدّ السماويين المظلمين لبعض الوقت"
        },
        {
          "en": "Flies from Mars to Earth in minutes",
          "ar": "يطير من المريخ إلى الأرض في دقائق"
        },
        {
          "en": "Repulsors scaled up to match",
          "ar": "دافعات بحجم يليق به"
        },
        {
          "en": "Lost an arm to Callus, then blew itself up",
          "ar": "فقد ذراعًا أمام كالوس ثم فجّر نفسه"
        }
      ],
      "origin": {
        "en": "Tony built the Godkiller Mark II on the plan of an ancient weapon made to kill Celestials, parked it in orbit around Mars, and called it down when the Dark Celestials came.",
        "ar": "بنى توني قاتل الآلهة الثاني على مثال سلاح قديم صُنع لقتل السماويين، وأبقاه في مدار حول المريخ، ثم استدعاه حين جاء السماويون المظلمون."
      },
      "related": [
        {"id": "captain-america", "kind": "enemy"}
      ],
      "titles": [],
      "placement": {
        "below": "the-destroyer"
      }
    },
    {
      "slug": "iron-god",
      "category": "antihero",
      "nameEn": "The Iron God",
      "nameAr": "الإله الحديدي",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/4/4b/Anthony_Stark_%28Earth-616%29_from_Iron_Man_Vol_5_17_001.jpg/revision/latest?cb=20220227214731",
      "species": "Human",
      "powers": [
        {
          "en": "The Power Cosmic",
          "ar": "القوة الكونية"
        },
        {
          "en": "Made all of New York as clever as he is",
          "ar": "جعل نيويورك كلها بذكائه"
        },
        {
          "en": "Killed Silver Surfer and Doom with ease",
          "ar": "قتل السيلفر سيرفر ودووم بسهولة"
        },
        {
          "en": "Raised the dead with a thought",
          "ar": "أحيا الموتى بفكرة"
        },
        {
          "en": "Grows to giant size",
          "ar": "يكبر إلى حجم عملاق"
        }
      ],
      "origin": {
        "en": "To stop Korvac, Tony took the same stolen Power Cosmic for himself, and then did not give it back. He made every New Yorker a genius and called it help. When his friends came to stop him he killed them all. What he saw himself doing broke him, and he undid it and let go.",
        "ar": "ليوقف كورفاك أخذ توني القوة الكونية المسروقة نفسها، ثم لم يُعدها. جعل كل سكان نيويورك عباقرة وسمّى ذلك مساعدة. وحين جاء أصدقاؤه ليوقفوه قتلهم جميعًا. حطّمه ما رأى نفسه يفعله، فأصلح كل شيء وتخلّى عن القوة."
      },
      "titles": [],
      "placement": {
        "below": "mad-jim-jaspers"
      },
      "affiliation": [],
      "related": [
        {
          "id": "korvac",
          "kind": "enemy"
        },
        {
          "id": "doctor-doom",
          "kind": "enemy"
        },
        {
          "id": "silver-surfer",
          "kind": "enemy"
        },
        {
          "id": "war-machine",
          "kind": "enemy"
        }
      ]
    },
    {
      "slug": "iron-maniac",
      "affiliation": [],
      "category": "villain",
      "nameEn": "Iron Maniac",
      "nameAr": "آيرون مانياك",
      "image": "/art/iron-maniac.jpg",
      "species": "Human",
      "powers": [
        {
          "en": "Armor built to look like Doctor Doom's",
          "ar": "درع صُنع على هيئة درع دكتور دووم"
        },
        {
          "en": "Shuts off the powers of a whole team",
          "ar": "يعطّل قدرات فريق كامل"
        },
        {
          "en": "Rebuilds a suit out of a robot he broke",
          "ar": "يعيد بناء درعه من آلي حطّمه"
        },
        {
          "en": "Fought the New Avengers on his own",
          "ar": "قاتل المنتقمين الجدد وحده"
        }
      ],
      "origin": {
        "en": "A Tony Stark whose world lost most of its heroes in one war. He came to blame Reed Richards, put on armor modeled on Doom's, and killed the Human Torch who burned his face. Richards sent him to the main universe, where everyone takes him for Doom at first.",
        "ar": "توني ستارك من عالم خسر معظم أبطاله في حرب واحدة. ألقى اللوم على ريد ريتشاردز، ولبس درعًا يشبه درع دووم، وقتل الشعلة البشرية الذي أحرق وجهه. أرسله ريتشاردز إلى العالم الأصلي، فظنّه الجميع أول الأمر دكتور دووم."
      },
      "related": [
        {"id": "mister-fantastic", "kind": "enemy"},
        {"id": "human-torch", "kind": "enemy"},
        {"id": "spider-man", "kind": "enemy"}
      ],
      "titles": [],
      "placement": {
        "below": "iron-man"
      }
    },
  ],
  "jean-grey": [
    {
      "slug": "dark-phoenix",
      "affiliation": [],
      "category": "villain",
      "nameEn": "Dark Phoenix",
      "nameAr": "العنقاء المظلمة",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/c/c5/X-Men_Vol_5_19_JTC_Exclusive_Dark_Phoenix_Negative_Space_Variant.jpg/revision/latest?cb=20210819234239",
      "species": "Mutant",
      "powers": [
        {
          "en": "Ate a star, killing five billion D'Bari",
          "ar": "التهمت نجمًا فأبادت خمسة مليارات من الدي-باري"
        },
        {
          "en": "Destroyed a Shi'ar warship in moments",
          "ar": "دمّرت سفينة حربية للشيعار في لحظات"
        },
        {
          "en": "Overpowered the X-Men all at once",
          "ar": "تغلّبت على فريق إكس مِن كاملًا دفعة واحدة"
        },
        {
          "en": "Melted the inhibitor built to hold her",
          "ar": "أذابت الكابح الذي صُنع ليقيّدها"
        },
        {
          "en": "Broke Mastermind with a glimpse of godhood",
          "ar": "حطّمت عقل ماستر مايند بلمحة من الألوهية"
        }
      ],
      "origin": {
        "en": "Mastermind's mind games cracked the Phoenix's restraint, and what came out wanted more than Earth could give. It flew to the D'Bari system and ate the star, and the Shi'ar ruled that the Phoenix had to die.",
        "ar": "حطّمت ألاعيب ماستر مايند الذهنية ضبطَ العنقاء لنفسها، فخرج منها ما أراد أكثر مما تعطيه الأرض. فطارت إلى نظام الدي-باري والتهمت شمسه، وقضى الشيعار بأن العنقاء يجب أن تموت."
      },
      "related": [
        {"id": "phoenix", "kind": "host"},
        {"id": "cyclops", "kind": "love"},
        {"id": "wolverine", "kind": "love"},
        {"id": "mastermind", "kind": "enemy"},
        {"id": "professor-x", "kind": "enemy"},
        {"id": "gladiator", "kind": "enemy"},
        {"id": "lilandra", "kind": "enemy"},
        {"id": "sebastian-shaw", "kind": "enemy"}
      ],
      "titles": [
        "x-men-the-last-stand",
        "x-men-dark-phoenix",
        "x-men-the-animated-series"
      ],
      "placement": {
        "above": "galactus"
      }
    },
    {
      "slug": "phoenix",
      "affiliation": [
        "X-Men",
        "Hellfire Club"
      ],
      "nameEn": "Phoenix",
      "nameAr": "العنقاء",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/8/8f/X-Men_Vol_5_19_JTC_Exclusive_Green_Phoenix_Negative_Space_Variant.jpg/revision/latest?cb=20210819234304",
      "species": "Mutant",
      "powers": [
        {
          "en": "Repaired the M'Kraan Crystal, core of reality",
          "ar": "رمّمت بلّورة إم-كران، قلب الواقع"
        },
        {
          "en": "Saved a galaxy from detonating",
          "ar": "أنقذت مجرّة كاملة من الانفجار"
        },
        {
          "en": "Beat Galactus's herald Firelord with ease",
          "ar": "هزمت فايرلورد، بشير جالاكتوس، بسهولة"
        },
        {
          "en": "Telepathy and telekinesis near limitless",
          "ar": "تخاطر وتحريك ذهني يكادان بلا حدود"
        },
        {
          "en": "Rearranges matter at the atomic level",
          "ar": "تعيد ترتيب المادة على مستوى الذرّة"
        },
        {
          "en": "Cosmic fire, and flight across space",
          "ar": "نار كونية، وطيران عبر الفضاء"
        }
      ],
      "origin": {
        "en": "Landing a shuttle through a solar storm should have killed Jean. She called out, the Phoenix Force answered, and she rose from Jamaica Bay as Phoenix.",
        "ar": "كان هبوطها بمركبة عبر عاصفة شمسية سيقتل جين. فنادت، فلبّت قوة العنقاء النداء، ونهضت من خليج جامايكا باسم العنقاء."
      },
      "related": [{"id": "phoenix", "kind": "host"},{"id": "cyclops", "kind": "love"},{"id": "wolverine", "kind": "love"},{"id": "professor-x", "kind": "mentor"},{"id": "storm", "kind": "ally"}],
      "titles": [
        "x-men-the-animated-series"
      ],
      "placement": {
        "below": "galactus"
      }
    },
    {
      "slug": "white-phoenix",
      "affiliation": [],
      "nameEn": "White Phoenix of the Crown",
      "nameAr": "العنقاء البيضاء صاحبة التاج",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/9/97/X-Men_Vol_5_19_JTC_Exclusive_White_Phoenix_of_the_Crown_Negative_Space_Variant.jpg/revision/latest?cb=20210819234325",
      "species": "Cosmic entity",
      "powers": [
        {
          "en": "Masters the Phoenix rather than hosts it",
          "ar": "تسيطر على العنقاء بدل أن تكون وعاءً لها"
        },
        {
          "en": "Cut away an entire future timeline",
          "ar": "بترت خطًا زمنيًا مستقبليًا بأكمله"
        },
        {
          "en": "Burned the Sublime out of existence",
          "ar": "أحرقت السَّبلايم حتى محته من الوجود"
        },
        {
          "en": "Reached back in time to change one choice",
          "ar": "مدّت يدها عبر الزمن لتغيّر قرارًا واحدًا"
        },
        {
          "en": "Turned a raging Phoenix calm in Endsong",
          "ar": "روّضت عنقاء هائجة في «أغنية النهاية»"
        },
        {
          "en": "Lives in the White Hot Room, past reality",
          "ar": "تسكن الغرفة البيضاء المتوهّجة خارج الواقع"
        }
      ],
      "origin": {
        "en": "After her death in New X-Men, Jean rose in the White Hot Room as the Phoenix's master, not its passenger. From there she cut a ruined future away from time, and in Endsong she calmed a raging Phoenix into white fire.",
        "ar": "بعد موتها في سلسلة «إكس مِن الجدد» نهضت جين في الغرفة البيضاء المتوهّجة سيدةً للعنقاء لا راكبةً فيها. ومن هناك بترت مستقبلًا خربًا من الزمن، وفي «أغنية النهاية» روّضت عنقاء هائجة حتى صارت نارًا بيضاء."
      },
      "related": [
        {"id": "phoenix", "kind": "host"},
        {"id": "cyclops", "kind": "love"},
        {"id": "emma-frost", "kind": "ally"}
      ],
      "titles": [],
      "placement": {
        "above": "phoenix"
      }
    },
  ],
  "kang": [
    {
      "slug": "he-who-remains",
      "existing": "he-who-remains"
    },
    {
      "slug": "victor-timely",
      "affiliation": [],
      "category": "supporting",
      "nameEn": "Victor Timely",
      "nameAr": "فيكتور تايملي",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/5/5d/Victor_Timely_%28Earth-TRN1071%29_from_Loki_%28TV_series%29_Season_2_4_002.png/revision/latest?cb=20231110184108",
      "species": "Human",
      "powers": [
        {
          "en": "No powers. A nineteenth-century inventor",
          "ar": "بلا قدرات: مخترع من القرن التاسع عشر"
        },
        {
          "en": "Read the TVA Handbook as a boy, in 1868",
          "ar": "قرأ دليل هيئة الزمن صبيًّا عام 1868"
        },
        {
          "en": "Grasps time far beyond his era's science",
          "ar": "يفهم الزمن أبعد بكثير من علم عصره"
        },
        {
          "en": "Showed a Temporal Loom model at the 1893 Fair",
          "ar": "عرض نموذجًا لنول الزمن في معرض 1893"
        },
        {
          "en": "A temporal aura the TVA needed to survive",
          "ar": "هالة زمنية احتاجتها الهيئة لتنجو"
        }
      ],
      "origin": {
        "en": "A variant of Kang from the 1800s. On Miss Minutes' orders, Ravonna Renslayer slipped him the TVA's handbook as a boy, and he grew into a nervous inventor with no idea what his other selves became.",
        "ar": "نسخة من كانغ من القرن التاسع عشر. بأمر من الآنسة دقائق، دسّت رافونا رينسلاير دليل هيئة الزمن في يده وهو صبي، فكبر مخترعًا قلقًا لا يدري ما صارت إليه نسخه الأخرى."
      },
      "related": [
        {"id": "he-who-remains", "kind": "variant"},
        {"id": "ravonna-renslayer", "kind": "ally"},
        {"id": "miss-minutes", "kind": "ally"},
        {"id": "loki", "kind": "ally"},
        {"id": "mobius", "kind": "ally"},
        {"id": "ouroboros", "kind": "ally"}
      ],
      "titles": [
        "loki-s2",
        "ant-man-and-the-wasp-quantumania"
      ],
      "placement": {
        "above": "erik-selvig"
      }
    },
    {
      "slug": "immortus",
      "affiliation": [],
      "category": "antivillain",
      "nameEn": "Immortus",
      "nameAr": "إيمورتس",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/1/13/Avengers_Forever_Vol_1_8_Textless.jpg/revision/latest?cb=20210715112450",
      "species": "Human",
      "powers": [
        {
          "en": "Master of Limbo, the realm outside time",
          "ar": "سيد ليمبو، العالم القائم خارج الزمن"
        },
        {
          "en": "Keeper of seven thousand years of history",
          "ar": "وصيّ على سبعة آلاف عام من التاريخ"
        },
        {
          "en": "Prunes timelines the Time-Keepers condemn",
          "ar": "يقلّم الخطوط الزمنية التي يدينها حرّاس الزمن"
        },
        {
          "en": "Split the time stream with the Forever Crystal",
          "ar": "شقّ مجرى الزمن ببلّورة الأبد"
        },
        {
          "en": "Commands the Space Phantoms and Tempus",
          "ar": "يقود أشباح الفضاء وتيمبوس"
        },
        {
          "en": "Stopped his own ageing; reborn when killed",
          "ar": "أوقف شيخوخته، ويُبعث حين يُقتل"
        }
      ],
      "origin": {
        "en": "Growing old and looking for a way to live forever, Nathaniel crossed into Limbo, mastered time there, and became the keeper of the timeline he once tried to rule.",
        "ar": "حين شاخ نثانيال وبحث عن سبيل إلى الخلود، عبر إلى ليمبو وأتقن الزمن هناك، وصار حارسًا للخط الزمني الذي سعى يومًا إلى حكمه."
      },
      "related": [
        {"id": "kang", "kind": "variant"},
        {"id": "ravonna-renslayer", "kind": "love"},
        {"id": "scarlet-witch", "kind": "enemy"},
        {"id": "vision", "kind": "enemy"},
        {"id": "captain-america", "kind": "enemy"}
      ],
      "titles": [
        "x-men-the-animated-series"
      ],
      "placement": {
        "above": "doctor-strange"
      }
    },
    {
      "slug": "iron-lad",
      "affiliation": ["Young Avengers"],
      "category": "hero",
      "nameEn": "Iron Lad",
      "nameAr": "آيرون لاد",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/0/0d/Nathaniel_Richards_%28Iron_Lad%29_%28Earth-6311%29_from_Avengers_Academy_Marvel%27s_Voices_Infinity_Comic_Vol_1_26_001.jpg/revision/latest?cb=20241219030428",
      "species": "Human",
      "powers": [
        {
          "en": "Neurokinetic armour that reads his thoughts",
          "ar": "درع عصبي حركي يستجيب لأفكاره"
        },
        {
          "en": "Lifts five tons; shapes itself into weapons",
          "ar": "يرفع خمسة أطنان، ويتشكّل أسلحةً"
        },
        {
          "en": "A force field that withstands a nuclear blast",
          "ar": "حقل قوة يصمد أمام انفجار نووي"
        },
        {
          "en": "Blasts with the force of tons of dynamite",
          "ar": "دفقات بقوة أطنان من الديناميت"
        },
        {
          "en": "Flies, and travels through time",
          "ar": "يطير، ويسافر عبر الزمن"
        },
        {
          "en": "His armour carried the Vision's mind",
          "ar": "حمل درعُه عقلَ الفيجن"
        }
      ],
      "origin": {
        "en": "As a teenager Nathaniel met his older self, Kang, and ran from that future to the present, in armour his future self had designed, to build a team that could stop him.",
        "ar": "التقى نثانيال في مراهقته بنفسه الأكبر، كانغ، ففرّ من ذلك المستقبل إلى الحاضر بدرع صمّمته نفسه المستقبلية، ليؤسّس فريقًا يستطيع إيقافه."
      },
      "related": [
        {"id": "cassie-lang", "kind": "love"},
        {"id": "vision", "kind": "ally"},
        {"id": "wiccan", "kind": "ally"},
        {"id": "hulkling", "kind": "ally"},
        {"id": "eli-bradley", "kind": "ally"},
        {"id": "kate-bishop", "kind": "ally"},
        {"id": "kang", "kind": "enemy"}
      ],
      "titles": [],
      "placement": {
        "below": "war-machine"
      }
    },
    {
      "slug": "rama-tut",
      "affiliation": [],
      "nameEn": "Rama-Tut",
      "nameAr": "راما توت",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/5/5b/Nathaniel_Richards_%28Rama-Tut%29_%28Earth-6311%29_from_Avengers_Vol_7_4_001.jpg/revision/latest?cb=20170202083006",
      "species": "Human",
      "powers": [
        {
          "en": "Pharaoh of Egypt, nearly 3000 BC",
          "ar": "فرعون مصر قرابة 3000 قبل الميلاد"
        },
        {
          "en": "An Ultra-Diode Ray that saps the will",
          "ar": "شعاع ألترا-دايود يسلب الإرادة"
        },
        {
          "en": "Took Egypt with robots from his time ship",
          "ar": "استولى على مصر بروبوتات من سفينته الزمنية"
        },
        {
          "en": "A time ship shaped like the Sphinx",
          "ar": "سفينة زمن على هيئة أبي الهول"
        },
        {
          "en": "Captured all four of the Fantastic Four",
          "ar": "أسر أفراد الفنتاستك فور الأربعة"
        },
        {
          "en": "Stopped his own ageing with future science",
          "ar": "أوقف شيخوخته بعلوم المستقبل"
        }
      ],
      "origin": {
        "en": "Bored with his peaceful 30th century, Nathaniel fled back to ancient Egypt in a Sphinx-shaped time ship and made himself pharaoh, until the Fantastic Four overthrew him.",
        "ar": "ضاق نثانيال بقرنه الثلاثين الهادئ، ففرّ إلى مصر القديمة في سفينة زمن على هيئة أبي الهول ونصّب نفسه فرعونًا، إلى أن أطاح به الفنتاستك فور."
      },
      "related": [
        {"id": "mister-fantastic", "kind": "enemy"},
        {"id": "the-thing", "kind": "enemy"},
        {"id": "human-torch", "kind": "enemy"},
        {"id": "invisible-woman", "kind": "enemy"},
        {"id": "apocalypse", "kind": "enemy"},
        {"id": "doctor-strange", "kind": "enemy"}
      ],
      "titles": [],
      "placement": {
        "below": "obadiah-stane"
      }
    },
    {
      "slug": "scarlet-centurion",
      "affiliation": [],
      "nameEn": "Scarlet Centurion",
      "nameAr": "القائد القرمزي",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/1/12/Nathaniel_Richards_%28Scarlet_Centurion%29_%28Earth-6311%29_from_Official_Handbook_of_the_Marvel_Universe_Update_%2789_Vol_1_6_001.jpg/revision/latest?cb=20180106194955",
      "species": "Human",
      "powers": [
        {
          "en": "An Ultra-Diode Ray that bends the will",
          "ar": "شعاع ألترا-دايود يُخضع الإرادة"
        },
        {
          "en": "Made a whole Earth's Avengers his pawns",
          "ar": "جعل منتقمي أرضٍ كاملة بيادق له"
        },
        {
          "en": "Had them jail every other superhuman",
          "ar": "دفعهم إلى سجن كل خارقٍ سواهم"
        },
        {
          "en": "Reached Captain America's mind, too",
          "ar": "تسلّل إلى عقل كابتن أمريكا أيضًا"
        },
        {
          "en": "A ship that crosses time and space",
          "ar": "سفينة تعبر الزمان والمكان"
        },
        {
          "en": "Held off the Avengers until Goliath shrank",
          "ar": "صدّ المنتقمين حتى صغّر جالوت نفسه"
        }
      ],
      "origin": {
        "en": "Driven out of Egypt as Rama-Tut and stranded in the present by a time storm, Nathaniel met Doctor Doom, took an armoured guise like his, and tried to rule the age of heroes through the Avengers.",
        "ar": "بعد أن طُرد من مصر بصفته راما توت وعلق في الحاضر بسبب عاصفة زمنية، التقى نثانيال بالدكتور دوم، فاتخذ درعًا على شاكلته، وسعى إلى حكم عصر الأبطال عبر المنتقمين."
      },
      "related": [
        {"id": "doctor-doom", "kind": "ally"},
        {"id": "captain-america", "kind": "enemy"}
      ],
      "titles": [],
      "placement": {
        "below": "iron-man"
      }
    },
  ],
  "legion": [
    {
      "slug": "dan-stevens",
      "affiliation": [],
      "nameEn": "Legion (Dan Stevens)",
      "nameAr": "ليجن (دان ستيفنز)",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/7/7b/David_Haller_%28Earth-17040%29.jpg/revision/latest?cb=20251222182051",
      "species": "Mutant",
      "powers": [
        {
          "en": "Bends reality, often without meaning to",
          "ar": "يلوي الواقع، وكثيرًا دون قصد"
        },
        {
          "en": "Telekinesis that tears a whole room apart",
          "ar": "تحريك عن بُعد يمزّق غرفة بأكملها"
        },
        {
          "en": "Teleports himself and others",
          "ar": "ينقل نفسه وغيره آنيًا"
        },
        {
          "en": "Reads minds, and erases memories",
          "ar": "يقرأ العقول ويمحو الذكريات"
        },
        {
          "en": "Catches bullets in his hand",
          "ar": "يلتقط الرصاص بيده"
        },
        {
          "en": "The Shadow King lived in his head for years",
          "ar": "سكن ملك الظل رأسه سنوات طويلة"
        }
      ],
      "origin": {
        "en": "Told for years that the voices were an illness, David learns in a psychiatric hospital that some of them are his powers and one of them is the Shadow King. By the last season he goes back in time to rewrite his own childhood, which erases the man he became.",
        "ar": "قيل له سنوات إن الأصوات مرض، ثم يكتشف ديفيد في مصحة نفسية أن بعضها قدراته وأن أحدها ملك الظل. وفي الموسم الأخير يعود بالزمن ليعيد كتابة طفولته، فيمحو بذلك الرجل الذي صار إليه."
      },
      "titles": [
        "legion"
      ],
      "placement": {
        "below": "shadow-king"
      },
      "related": [
        {
          "id": "shadow-king",
          "kind": "enemy"
        },
        {
          "id": "professor-x",
          "kind": "family"
        }
      ]
    },
    {
      "slug": "god-mutant",
      "affiliation": [],
      "nameEn": "Legion, the God-Mutant",
      "nameAr": "ليجن، المتحوّل الإله",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/5/5e/New_Mutants_Vol_3_21_Textless.jpg/revision/latest?cb=20111202164532",
      "species": "Mutant",
      "powers": [
        {
          "en": "Warps reality to his will",
          "ar": "يعيد تشكيل الواقع كما يشاء"
        },
        {
          "en": "Manipulates time",
          "ar": "يتحكم بالزمن"
        },
        {
          "en": "Removed the Elder Gods from reality",
          "ar": "أزال الآلهة القديمة من الواقع"
        },
        {
          "en": "His power made the Age of Apocalypse",
          "ar": "من قوته وُلد عصر أبوكاليبس"
        },
        {
          "en": "Personality 005: he calls himself the real one",
          "ar": "الشخصية رقم 005: يقول إنه الحقيقي"
        },
        {
          "en": "Locked away in David's mind until freed",
          "ar": "حبيس عقل ديفيد إلى أن يُطلق سراحه"
        }
      ],
      "origin": {
        "en": "Of all the minds inside David, this is the one that says it is the real him. Magik named it the God-Mutant, and had it set free to keep a bargain: it wiped the Elder Gods of Limbo out of existence (New Mutants #21, 2011).",
        "ar": "من بين كل العقول داخل ديفيد، هذا هو الذي يقول إنه الحقيقي. سمّته ماجيك المتحوّل الإله، ودبّرت إطلاق سراحه ليفي بما اتفقا عليه: محا آلهة ليمبو القديمة من الوجود (نيو ميوتانتس، العدد 21، 2011)."
      },
      "titles": [],
      "placement": {
        "above": "captain-universe"
      },
      "related": [
        {
          "id": "magik",
          "kind": "ally"
        }
      ]
    },
    {
      "slug": "force-warrior",
      "affiliation": [],
      "nameEn": "Legion, Force Warrior (Age of X)",
      "nameAr": "ليجن، محارب القوة (عصر إكس)",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/e/e9/David_Haller_%28Earth-11326%29_from_X-Men_Legacy_Vol_1_245_0001.jpg/revision/latest?cb=20110226202020",
      "category": "hero",
      "species": "Mutant",
      "powers": [
        {
          "en": "Very powerful telekinesis, and only that",
          "ar": "تحريك عن بُعد بالغ القوة، ولا شيء غيره"
        },
        {
          "en": "Rebuilt Fortress X's force wall every day",
          "ar": "يعيد بناء جدار القوة حول القلعة إكس كل يوم"
        },
        {
          "en": "Held it with four others for years",
          "ar": "صمد به مع أربعة آخرين سنوات"
        },
        {
          "en": "One mind, with no other voices",
          "ar": "عقل واحد بلا أصوات أخرى"
        },
        {
          "en": "Took command of the Resistance from Magneto",
          "ar": "انتزع قيادة المقاومة من ماغنيتو"
        }
      ],
      "origin": {
        "en": "In a world where mutants are down to one last fortress, David is a sane, respected hero who helps hold up its wall. The world is false: a part of his own broken mind built it to protect him, and he has to take that part back to end it (Age of X, 2011).",
        "ar": "في عالم لم يبقَ فيه للمتحوّلين سوى قلعة أخيرة، ديفيد بطل سليم العقل يحترمه الجميع ويسهم في حمل جدارها. لكن العالم زائف: بناه جزء من عقله المحطّم ليحميه، ولا ينتهي إلا حين يستعيد ذلك الجزء («عصر إكس»، 2011)."
      },
      "related": [
        {"id": "magneto", "kind": "ally"},
        {"id": "rogue", "kind": "ally"},
        {"id": "cannonball", "kind": "ally"},
        {"id": "frenzy", "kind": "ally"}
      ],
      "titles": [],
      "placement": {
        "below": "starfox"
      }
    },
    {
      "slug": "evolution",
      "affiliation": [],
      "nameEn": "Legion (X-Men: Evolution)",
      "nameAr": "ليجن (إكس مِن: التطوّر)",
      "image": "/art/legion-evolution.jpg",
      "species": "Mutant",
      "powers": [
        {
          "en": "His body changes with whoever is in control",
          "ar": "يتغيّر جسده مع من يتولى السيطرة"
        },
        {
          "en": "Lucas: telepathy and telekinesis",
          "ar": "لوكاس: تخاطر وتحريك عن بُعد"
        },
        {
          "en": "Ian: a silent boy who makes fire",
          "ar": "إيان: فتى صامت يصنع النار"
        },
        {
          "en": "Illusions that put him in two places",
          "ar": "أوهام تُظهره في مكانين معًا"
        },
        {
          "en": "Tricked his own father, Professor X",
          "ar": "خدع أباه بروفيسور إكس"
        }
      ],
      "origin": {
        "en": "Charles Xavier learns he has a son only when the boy is taken, and follows him to Scotland. The kidnapper, Lucas, is David too, and the rescue is a trap: he needs his father to lock the other personalities away for good.",
        "ar": "لا يعلم تشارلز إكزافييه أن له ابنًا إلا حين يُختطف الفتى، فيتبعه إلى اسكتلندا. لكن الخاطف لوكاس هو ديفيد نفسه، والإنقاذ فخ: يريد من أبيه أن يحبس الشخصيات الأخرى إلى الأبد."
      },
      "related": [
        {"id": "professor-x", "kind": "family"},
        {"id": "wolverine", "kind": "enemy"}
      ],
      "titles": [
        "x-men-evolution"
      ],
      "placement": {
        "below": "psylocke"
      }
    },
    {
      "slug": "sentinel-one",
      "affiliation": [],
      "nameEn": "Legion, Sentinel One (Ultimate Universe)",
      "nameAr": "ليجن، سنتينل ون (عالم ألتيميت)",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/7/73/David_Haller_%28Earth-6160%29_from_Ultimate_Wolverine_Vol_1_9_001.jpg/revision/latest?cb=20251211114238",
      "category": "hero",
      "species": "Mutant",
      "powers": [
        {
          "en": "A mind that lives on as computer code",
          "ar": "عقل يحيا في هيئة شيفرة حاسوب"
        },
        {
          "en": "Slips into any system and edits its data",
          "ar": "يتسلل إلى الأنظمة ويعدّل بياناتها"
        },
        {
          "en": "Wears the body of a Sentinel",
          "ar": "جسده جسد سنتينل"
        },
        {
          "en": "Flight, and energy beams from its hands",
          "ar": "يطير ويطلق أشعة من يديه"
        },
        {
          "en": "Deletes trauma from a mind like bad code",
          "ar": "يمحو الصدمات من العقل كشيفرة معطوبة"
        },
        {
          "en": "Repaired Wolverine's brainwashed mind",
          "ar": "أصلح عقل وولفرين بعد غسل دماغه"
        }
      ],
      "origin": {
        "en": "A landslide killed the boy and his mother, but his power carried his mind into a computer. Beast found it in pieces and made it whole, and it joined the resistance: first as a voice called One, then in the body of a captured Sentinel (Ultimate Wolverine, 2025).",
        "ar": "قتل انهيار أرضي الفتى وأمه، لكن قوته نقلت عقله إلى حاسوب. عثر عليه بيست أشلاءً فجمعها، فانضم إلى المقاومة: صوتًا يُدعى ون في البداية، ثم في جسد سنتينل استولوا عليه («ألتيميت وولفرين»، 2025)."
      },
      "titles": [],
      "placement": {
        "below": "firestar"
      },
      "related": [
        {
          "id": "beast",
          "kind": "ally"
        },
        {
          "id": "wolverine",
          "kind": "ally"
        }
      ]
    },
  ],
  "loki": [
    {
      "slug": "sylvie",
      "existing": "sylvie"
    },
    {
      "slug": "alligator-loki",
      "existing": "alligator-loki"
    },
    {
      "slug": "lady-loki",
      "nameEn": "Lady Loki",
      "nameAr": "ليدي لوكي",
      "image": "/art/loki-lady.jpg",
      "category": "villain",
      "species": "Frost Giant",
      "powers": [
        {
          "en": "Went back in time and killed Bor",
          "ar": "عادت في الزمن وقتلت بور"
        },
        {
          "en": "Fooled the Avengers as Scarlet Witch",
          "ar": "خدعت المنتقمين في هيئة الساحرة القرمزية"
        },
        {
          "en": "Sorcery at its full strength",
          "ar": "سحر في أوج قوته"
        },
        {
          "en": "Shapeshifts into anyone",
          "ar": "تتحوّل إلى أي أحد"
        },
        {
          "en": "Teleports, and casts illusions",
          "ar": "تنتقل آنيًا وتصنع الأوهام"
        }
      ],
      "origin": {
        "en": "After Ragnarok Loki came back as a woman, in the body that was meant for Sif. She said she had changed. She got Balder onto the throne and Thor thrown out of Asgard, and sat with Norman Osborn's Cabal while she planned to use him.",
        "ar": "بعد راغناروك عاد لوكي امرأةً، في الجسد الذي كان لسيف. زعمت أنها تغيّرت. ثم أوصلت بالدر إلى العرش وتسببت في نفي ثور من أسغارد، وجلست في عصبة نورمان أوزبورن السرية وهي تخطط لاستغلاله."
      },
      "titles": [],
      "placement": {
        "below": "loki"
      },
      "affiliation": [
        "Asgard",
        "Gods",
        "Magic",
        "Loki variants"
      ],
      "related": [
        {
          "id": "thor",
          "kind": "enemy"
        },
        {
          "id": "sif",
          "kind": "enemy"
        },
        {
          "id": "hawkeye",
          "kind": "enemy"
        },
        {
          "id": "wiccan",
          "kind": "enemy"
        },
        {
          "id": "green-goblin",
          "kind": "ally"
        }
      ]
    },
    {
      "slug": "kid-loki",
      "existing": "kid-loki"
    },
    {
      "slug": "god-of-stories",
      "affiliation": ["Asgard", "Gods", "Magic", "Loki variants"],
      "category": "hero",
      "nameEn": "God of Stories Loki",
      "nameAr": "لوكي إله الحكايات",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/4/49/Loki_Laufeyson_%28Earth-1130%29_from_Loki_%28TV_series%29_poster_026.png/revision/latest?cb=20261213161653",
      "species": "God",
      "powers": [
        {
          "en": "Holds every timeline together by magic",
          "ar": "يمسك كل الخطوط الزمنية بسحره"
        },
        {
          "en": "Wove the branches into Yggdrasil",
          "ar": "حاك الفروع في شجرة إغدراسيل"
        },
        {
          "en": "Time-slips at will, and retries any moment",
          "ar": "ينزلق عبر الزمن متى شاء ويعيد أي لحظة"
        },
        {
          "en": "Pauses time: froze Sylvie mid-moment",
          "ar": "يوقف الزمن، وقد جمّد سيلفي في لحظتها"
        },
        {
          "en": "Spent centuries time-slipping to learn",
          "ar": "قضى قرونًا ينزلق عبر الزمن ليتعلّم"
        },
        {
          "en": "Took He Who Remains' place as time's keeper",
          "ar": "حلّ محلّ الباقي حارسًا للزمن"
        }
      ],
      "origin": {
        "en": "When the Loom at the end of time could not hold the branching timelines, Loki took the threads himself and became the one who keeps them alive.",
        "ar": "حين عجز النول في نهاية الزمن عن احتمال الخطوط المتفرعة، أمسك لوكي بالخيوط بنفسه، وصار هو من يُبقيها حيّة."
      },
      "related": [{"id": "sylvie", "kind": "variant"},{"id": "thor", "kind": "family"},{"id": "mobius", "kind": "friend"},{"id": "ouroboros", "kind": "ally"},{"id": "hunter-b-15", "kind": "ally"},{"id": "he-who-remains", "kind": "enemy"}],
      "titles": [
        "loki-s2"
      ],
      "placement": {
        "above": "great-web"
      }
    },
    {
      "slug": "president-loki",
      "existing": "president-loki"
    },
    {
      "slug": "classic-loki",
      "existing": "classic-loki"
    },
    {
      "slug": "king-loki",
      "affiliation": ["Asgard", "Gods", "Magic", "Loki variants"],
      "category": "villain",
      "nameEn": "King Loki",
      "nameAr": "الملك لوكي",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/e/e1/Loki_Laufeyson_%28Ikol%29_%28Earth-14412%29_from_Loki_Agent_of_Asgard_Vol_1_1_001.jpg/revision/latest?cb=20140605215105",
      "species": "God",
      "powers": [
        {
          "en": "Wiped out all of humankind on his own",
          "ar": "أباد البشر جميعًا وحده"
        },
        {
          "en": "Bolts that vaporise Asgardians like Sif",
          "ar": "صواعق سحرية تُبخّر أسغارديين مثل سيف"
        },
        {
          "en": "Raised Earth's dead heroes against Thor",
          "ar": "أقام أبطال الأرض الموتى ضد ثور"
        },
        {
          "en": "Travels in time; corrupted the young Thor",
          "ar": "يسافر عبر الزمن، وأفسد ثور الشاب"
        },
        {
          "en": "Took the Necrosword and killed Ego with it",
          "ar": "استولى على سيف الموت وقتل به إيغو"
        },
        {
          "en": "Shapeshifts: a magpie, a worm, anyone",
          "ar": "يتحوّل إلى عقعق أو دودة أو أي أحد"
        }
      ],
      "origin": {
        "en": "The Loki of a future where he gave up on changing, he travelled back in time to steer his younger self toward becoming him.",
        "ar": "لوكي من مستقبل يئس فيه من التغيّر، عاد عبر الزمن ليدفع نسخته الأصغر نحو أن تصير هو."
      },
      "related": [{"id": "kid-loki", "kind": "variant"},{"id": "thor", "kind": "family"},{"id": "gorr", "kind": "enemy"},{"id": "odin", "kind": "family"},{"id": "frigga", "kind": "family"}],
      "titles": [],
      "placement": {
        "below": "rachel-summers"
      }
    },
    {
      "slug": "agent-of-asgard",
      "nameEn": "Loki, Agent of Asgard",
      "nameAr": "لوكي، عميل أسغارد",
      "image": "/art/loki-agent-of-asgard.jpg",
      "category": "antihero",
      "species": "Frost Giant",
      "powers": [
        {
          "en": "Illusions that fool even telepaths",
          "ar": "أوهام تخدع حتى قارئي الأفكار"
        },
        {
          "en": "Shapeshifts: a man, a woman or a fox",
          "ar": "يتحوّل إلى رجل أو امرأة أو ثعلب"
        },
        {
          "en": "Makes objects out of thin air",
          "ar": "يصنع الأشياء من العدم"
        },
        {
          "en": "Took a punch from the Hulk",
          "ar": "تلقّى لكمة من هالك ونجا"
        },
        {
          "en": "A spy, a thief and a liar by trade",
          "ar": "جاسوس ولص، والكذب صنعته"
        }
      ],
      "origin": {
        "en": "Kid Loki grown up, with the old Loki's ghost in his head and a guilty secret about how he got there. He ran missions for the All-Mothers of Asgard, and for each one they erased a crime from his record. He quit when he learned that they were working with his evil future self.",
        "ar": "لوكي الصغير وقد كبر، وفي رأسه شبح لوكي القديم وسر يخجل منه عن كيف صار هنا. نفّذ مهمات لأمهات أسغارد، ومقابل كل مهمة تُمحى جريمة من سجله. واستقال حين عرف أنهن يتعاونّ مع نسخته الشريرة من المستقبل."
      },
      "titles": [],
      "placement": {
        "below": "sylvie"
      },
      "affiliation": [
        "Asgard",
        "Gods",
        "Magic",
        "Loki variants"
      ],
      "related": [
        {
          "id": "thor",
          "kind": "family"
        },
        {
          "id": "doctor-doom",
          "kind": "enemy"
        }
      ]
    },
    {
      "slug": "frost-giant",
      "nameEn": "Frost Giant Loki",
      "nameAr": "لوكي العملاق الجليدي",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/9/9a/Loki_Laufeyson_%28Earth-72124%29_from_What_If...%3F_%28animated_series%29_Season_1_7_001.png/revision/latest?cb=20210924224429",
      "category": "hero",
      "species": "Frost Giant",
      "powers": [
        {
          "en": "Frost Giant size and strength",
          "ar": "حجم العمالقة الجليديين وقوتهم"
        },
        {
          "en": "Skin that shrugs off heavy blows",
          "ar": "جلد يتحمّل أعنف الضربات"
        },
        {
          "en": "Lives for thousands of years",
          "ar": "يعيش آلاف السنين"
        },
        {
          "en": "Prince of Jotunheim",
          "ar": "أمير يوتنهايم"
        }
      ],
      "origin": {
        "en": "In this world Odin gave the baby back to Laufey. Loki grew up a proud prince of Jotunheim, never jealous of anyone, and he and Thor became best friends. He turned up at Thor's party on Earth, and left when it was time to clean up.",
        "ar": "في هذا العالم أعاد أودين الرضيع إلى لاوفي. فنشأ لوكي أميرًا فخورًا ليوتنهايم، لا يغار من أحد، وصار هو وثور أعز صديقين. حضر حفلة ثور على الأرض، ثم غادر حين حان وقت التنظيف."
      },
      "titles": [
        "what-if-s1",
        "what-if-s3"
      ],
      "placement": {
        "below": "heimdall"
      },
      "affiliation": [
        "Loki variants"
      ],
      "related": [
        {
          "id": "thor",
          "kind": "family"
        },
        {
          "id": "howard-the-duck",
          "kind": "ally"
        }
      ]
    },
    {
      "slug": "sorcerer-supreme",
      "nameEn": "Loki, Sorcerer Supreme",
      "nameAr": "لوكي، الساحر الأعظم",
      "image": "/art/loki-sorcerer-supreme.jpg",
      "category": "antihero",
      "species": "Frost Giant",
      "powers": [
        {
          "en": "Drew all of Earth's magic into himself",
          "ar": "جمع سحر الأرض كله في جسده"
        },
        {
          "en": "Overpowered a Strange fed by Yggdrasil",
          "ar": "غلب سترينج وهو يستمد قوته من إغدراسيل"
        },
        {
          "en": "Pulled Strange and the Void apart",
          "ar": "فصل سترينج عن الفراغ"
        },
        {
          "en": "Holds the Sanctum and the Cloak",
          "ar": "يملك المعتكف وعباءة التحليق"
        },
        {
          "en": "A god's strength when the magic is gone",
          "ar": "قوة إله حتى حين يغيب السحر"
        }
      ],
      "origin": {
        "en": "Loki tricked Doctor Strange into handing over his title, his house and his Cloak. It looked like a theft. He was after a spell that would restart Earth's broken magic, and he wanted Strange to learn to break the rules. When both were done, he gave the title back.",
        "ar": "خدع لوكي دكتور سترينج حتى سلّمه اللقب والبيت والعباءة. بدا الأمر سرقة. لكنه كان يسعى إلى تعويذة تعيد إحياء سحر الأرض المحطّم، وأراد أن يتعلّم سترينج كسر القواعد. ولما تحقق الأمران أعاد إليه اللقب."
      },
      "titles": [],
      "placement": {
        "above": "doctor-strange"
      },
      "affiliation": [
        "Asgard",
        "Gods",
        "Magic",
        "Loki variants"
      ],
      "related": [
        {
          "id": "doctor-strange",
          "kind": "enemy"
        },
        {
          "id": "sentry",
          "kind": "enemy"
        },
        {
          "id": "wong",
          "kind": "enemy"
        }
      ]
    },
    {
      "slug": "boastful-loki",
      "existing": "boastful-loki"
    },
    {
      "slug": "worthy",
      "nameEn": "Worthy Loki",
      "nameAr": "لوكي حامل ميولنير",
      "image": "/art/loki-worthy.jpg",
      "category": "hero",
      "species": "Frost Giant",
      "powers": [
        {
          "en": "Lifted Mjolnir, and it answered him",
          "ar": "رفع ميولنير فاستجاب له"
        },
        {
          "en": "Thor's lightning, and Thor's strength",
          "ar": "برق ثور وقوته"
        },
        {
          "en": "Fought the Odinson on the Moon",
          "ar": "قاتل ثور ابن أودين على القمر"
        },
        {
          "en": "Still has all of his own sorcery",
          "ar": "ما زال يملك سحره كله"
        },
        {
          "en": "Heroic, while the spell lasted",
          "ar": "بطل ما دامت التعويذة"
        }
      ],
      "origin": {
        "en": "A spell turned heroes into villains and villains into heroes. The good Loki it made followed his brother to the Moon, where Mjolnir was lying, and picked it up. When the spell was undone his guilt came back, and he was not worthy any more.",
        "ar": "قلبت تعويذة الأبطال أشرارًا والأشرار أبطالًا. واستدرج لوكي الطيّب الذي صنعته أخاه إلى القمر حيث كان ميولنير ملقى، فرفعه. ولما زالت التعويذة عاد إليه شعوره بالذنب، ولم يعد جديرًا بالمطرقة."
      },
      "titles": [],
      "placement": {
        "above": "beta-ray-bill"
      },
      "affiliation": [
        "Asgard",
        "Gods",
        "Magic",
        "Loki variants"
      ],
      "related": [
        {
          "id": "thor",
          "kind": "enemy"
        }
      ]
    },
    {
      "slug": "ultimate",
      "nameEn": "Ultimate Loki",
      "nameAr": "ألتيميت لوكي",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/b/bd/Ultimate_Thor_Vol_1_2_Textless.jpg/revision/latest?cb=20260126131421",
      "category": "villain",
      "species": "Frost Giant",
      "powers": [
        {
          "en": "Shuffles time and space as he likes",
          "ar": "يعيد ترتيب الزمان والمكان كما يشاء"
        },
        {
          "en": "Writes people and events into history",
          "ar": "يكتب في التاريخ أشخاصًا وأحداثًا لم تكن"
        },
        {
          "en": "Erases events as if they never happened",
          "ar": "يمحو الأحداث كأنها لم تقع"
        },
        {
          "en": "Shrugged off a direct assault from Thor",
          "ar": "صمد أمام هجوم مباشر من ثور دون أذى"
        },
        {
          "en": "Summons armies of Asgardian monsters",
          "ar": "يستدعي جيوشًا من وحوش أسغارد"
        },
        {
          "en": "Teleports across the planet at once",
          "ar": "ينتقل عبر الكوكب في لحظة"
        }
      ],
      "origin": {
        "en": "He bent reality until everyone, the Ultimates included, believed Thor was only an escaped mental patient. Then he helped the Liberators invade America. He was close to killing Thor when Odin stepped in, took most of his powers and left him to the hammer.",
        "ar": "لوى الواقع حتى صدّق الجميع، ومنهم الألتيميتس، أن ثور مجرد مريض نفسي هارب. ثم ساعد المحرِّرين على غزو أمريكا. وكاد يقتل ثور لولا أن تدخّل أودين، فسلبه معظم قواه وتركه للمطرقة."
      },
      "titles": [],
      "placement": {
        "below": "jamie-braddock"
      },
      "affiliation": [
        "Asgard",
        "Gods",
        "Magic",
        "Loki variants"
      ],
      "related": [{"id": "thor", "kind": "enemy"},{"id": "thor", "kind": "family"},{"id": "odin", "kind": "enemy"},{"id": "odin", "kind": "family"},{"id": "captain-america", "kind": "enemy"},{"id": "scarlet-witch", "kind": "enemy"}]
    },
    {
      "slug": "earth-x",
      "nameEn": "Earth X Loki",
      "nameAr": "لوكي إيرث إكس",
      "image": "/art/loki-earth-x.jpg",
      "category": "antihero",
      "species": "Frost Giant",
      "powers": [
        {
          "en": "Took Thor's shape, and Thor's powers",
          "ar": "اتخذ هيئة ثور وقواه"
        },
        {
          "en": "Made a Mjolnir of his own",
          "ar": "صنع ميولنير خاصًا به"
        },
        {
          "en": "Commands lightning, wind and storm",
          "ar": "يتحكم في البرق والريح والعاصفة"
        },
        {
          "en": "Led Asgard's dead against the Celestials",
          "ar": "قاد موتى أسغارد ضد السماويين"
        },
        {
          "en": "Becomes whatever he decides he is",
          "ar": "يصير ما يقرّر أن يكونه"
        }
      ],
      "origin": {
        "en": "In this future Loki learns that the gods are aliens, shaped by what people believe about them. Nobody living would listen, so he killed himself to tell the dead, and led them against the Celestials. Free of the old story, he later became a Thor with his own Avengers.",
        "ar": "في هذا المستقبل يكتشف لوكي أن الآلهة كائنات فضائية شكّلها إيمان الناس بها. لم يصدّقه أحد من الأحياء، فقتل نفسه ليخبر الموتى، وقادهم ضد السماويين. وبعد أن تحرّر من الحكاية القديمة صار ثورًا يقود منتقميه."
      },
      "titles": [],
      "placement": {
        "below": "kang"
      },
      "affiliation": [
        "Gods",
        "Loki variants"
      ],
      "related": [
        {
          "id": "thor",
          "kind": "family"
        },
        {
          "id": "odin",
          "kind": "enemy"
        },
        {
          "id": "surtur",
          "kind": "ally"
        },
        {
          "id": "clea",
          "kind": "ally"
        }
      ]
    },
  ],
  "magik": [
    {
      "slug": "darkchylde",
      "affiliation": ["New Mutants"],
      "category": "villain",
      "nameEn": "Darkchylde",
      "nameAr": "داركتشايلد",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/0/00/X-Infernus_Vol_1_1_textless.jpg/revision/latest?cb=20081206050343",
      "species": "Mutant",
      "powers": [
        {
          "en": "Horns, tail, hooves, and a body she reshapes",
          "ar": "قرون وذيل وحوافر، وجسد تعيد تشكيله"
        },
        {
          "en": "Hellfire, and more power than Illyana alone",
          "ar": "نار جهنمية، وقوة تفوق قوة إليانا وحدها"
        },
        {
          "en": "Her portal rained Limbo's demons on Manhattan",
          "ar": "بوابتها أمطرت شياطين ليمبو على مانهاتن"
        },
        {
          "en": "Silver eldritch armour sealed her head to toe",
          "ar": "درع سحري فضي غطّاها من رأسها حتى قدميها"
        },
        {
          "en": "Cut N'astirh in two, and carved up S'ym",
          "ar": "شطرت ناستير نصفين، ومزّقت سيم إربًا"
        },
        {
          "en": "One vast disc pulled every demon off Earth",
          "ar": "قرص عبور هائل سحب كل شيطان عن الأرض"
        }
      ],
      "origin": {
        "en": "Trapped in Limbo during Inferno, Illyana took the demon N'astirh's bargain and gave in to her dark half. The portal she opened let Limbo pour into New York.",
        "ar": "حين حوصرت في ليمبو خلال أحداث الجحيم، قبلت إليانا صفقة الشيطان ناستير واستسلمت لنصفها المظلم. وفتحت بوابةً تدفّق منها ليمبو على نيويورك."
      },
      "related": [{"id": "colossus", "kind": "family"},{"id": "mirage", "kind": "friend"},{"id": "sunspot", "kind": "ally"},{"id": "cannonball", "kind": "ally"},{"id": "warlock-technarch", "kind": "ally"},{"id": "belasco", "kind": "enemy"}],
      "titles": [],
      "placement": {
        "below": "he-who-remains"
      }
    },
    {
      "slug": "phoenix-five",
      "affiliation": ["X-Men"],
      "category": "antivillain",
      "nameEn": "Phoenix Five Magik",
      "nameAr": "ماجيك من خماسي الفينيكس",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/4/49/Illyana_Rasputina_%28Earth-616%29_from_Avengers_vs._X-Men_Vol_1_6_001.png/revision/latest?cb=20120710150710",
      "species": "Mutant",
      "powers": [
        {
          "en": "A fifth of the Phoenix Force, then more",
          "ar": "خُمس قوة الفينيكس، ثم أكثر"
        },
        {
          "en": "Flies through space; cosmic fire anywhere",
          "ar": "تطير عبر الفضاء، ونار كونية في أي مكان"
        },
        {
          "en": "Helped strip the world of nukes and Sentinels",
          "ar": "ساعدت في تجريد العالم من النووي والسنتينل"
        },
        {
          "en": "With Colossus, beat Thor; he went in a volcano",
          "ar": "هزمت ثور مع كولوسس، فانتهى في بركان"
        },
        {
          "en": "Raised part of Limbo on Earth to jail Avengers",
          "ar": "رفعت جزءًا من ليمبو إلى الأرض سجنًا للأفنجرز"
        },
        {
          "en": "The Scarlet Witch's chaos magic knocked her out",
          "ar": "سحر الفوضى لدى الساحرة القرمزية أفقدها وعيها"
        }
      ],
      "origin": {
        "en": "When Iron Man shattered the Phoenix Force over the Moon, one of its five pieces chose Magik. It made her crueller, until a brawl with her own brother knocked the power out of them both.",
        "ar": "حين حطّم آيرون مان قوة الفينيكس فوق القمر، اختارت إحدى قطعها الخمس ماجيك. زادتها قسوة، إلى أن أفقدها عراكٌ مع أخيها تلك القوة، وأفقده إياها معها."
      },
      "related": [
        {"id": "phoenix", "kind": "host"},
        {"id": "colossus", "kind": "family"},
        {"id": "cyclops", "kind": "ally"},
        {"id": "emma-frost", "kind": "ally"},
        {"id": "namor", "kind": "ally"},
        {"id": "spider-man", "kind": "enemy"}
      ],
      "titles": [],
      "placement": {
        "below": "rachel-summers"
      }
    },
  ],
  "magneto": [
    {
      "slug": "ultimate-magneto",
      "affiliation": ["Brotherhood"],
      "category": "villain",
      "nameEn": "Ultimate Magneto",
      "nameAr": "ألتيميت ماغنيتو",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/3/35/Ultimate_Origins_Vol_1_3_Textless.jpg/revision/latest?cb=20260124151032",
      "species": "Mutant",
      "powers": [
        {
          "en": "Reversed the Earth's magnetic poles",
          "ar": "عكس أقطاب الأرض المغناطيسية"
        },
        {
          "en": "Drowned New York under a tidal wave",
          "ar": "أغرق نيويورك تحت موجة عارمة"
        },
        {
          "en": "Beat Thor, and later stole his hammer",
          "ar": "هزم ثور، ثم سرق مطرقته لاحقًا"
        },
        {
          "en": "Fought 300 to 400 Sentinels at once",
          "ar": "قاتل ما بين 300 و400 سنتينل دفعة واحدة"
        },
        {
          "en": "Killed millions, Xavier among them",
          "ar": "قتل الملايين، وإكزافييه بينهم"
        }
      ],
      "origin": {
        "en": "The Magneto of the Ultimate universe, driven mad by the death of the Scarlet Witch, turned his power on the whole planet in Ultimatum (2008).",
        "ar": "ماغنيتو العالم الألتيميت، الذي أفقده موت الساحرة القرمزية صوابه، فوجّه قوته إلى الكوكب كله في أحداث «ألتيميتوم» (2008)."
      },
      "related": [
        {"id": "quicksilver", "kind": "family"},
        {"id": "scarlet-witch", "kind": "family"},
        {"id": "mystique", "kind": "ally"},
        {"id": "professor-x", "kind": "enemy"},
        {"id": "wolverine", "kind": "enemy"},
        {"id": "iron-man", "kind": "enemy"}
      ],
      "titles": [],
      "placement": {
        "below": "magneto"
      }
    },
    {
      "slug": "horseman-of-apocalypse",
      "affiliation": [],
      "category": "villain",
      "nameEn": "Magneto, Horseman of Apocalypse",
      "nameAr": "ماغنيتو، فارس أبوكاليبس",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/0/00/Erik_Lehnsherr_%28Earth-10005%29_from_X-Men_Apocalypse_001.jpg/revision/latest?cb=20160520031450",
      "species": "Mutant",
      "powers": [
        {
          "en": "Apocalypse amplified his power",
          "ar": "ضاعف أبوكاليبس قوته"
        },
        {
          "en": "Reached the Earth's magnetic poles",
          "ar": "بلغت قوته أقطاب الأرض المغناطيسية"
        },
        {
          "en": "Tore cities apart around the world",
          "ar": "مزّق مدنًا في أنحاء العالم"
        },
        {
          "en": "Metal from the whole planet, at once",
          "ar": "معادن الكوكب كله تحت أمره دفعة واحدة"
        },
        {
          "en": "Turned on Apocalypse in the end",
          "ar": "انقلب على أبوكاليبس في النهاية"
        }
      ],
      "origin": {
        "en": "After his wife and daughter were killed, Erik let Apocalypse take him as a Horseman, and Apocalypse opened his mind to the metal of the entire Earth.",
        "ar": "بعد مقتل زوجته وابنته، ترك إريك أبوكاليبس يتخذه فارسًا من فرسانه، ففتح أبوكاليبس عقله على معادن الأرض كلها."
      },
      "related": [
        {"id": "quicksilver", "kind": "family"},
        {"id": "apocalypse", "kind": "ally"},
        {"id": "storm", "kind": "ally"},
        {"id": "psylocke", "kind": "ally"},
        {"id": "angel", "kind": "ally"},
        {"id": "professor-x", "kind": "enemy"}
      ],
      "titles": [
        "x-men-apocalypse"
      ],
      "placement": {
        "above": "storm"
      }
    },
    {
      "slug": "age-of-apocalypse",
      "affiliation": [],
      "category": "hero",
      "nameEn": "Magneto (Age of Apocalypse)",
      "nameAr": "ماغنيتو (عصر أبوكاليبس)",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/3/3b/Erik_Lehnsherr_%28Earth-295%29_from_Astonishing_X-Men_Vol_1_1_001.jpg/revision/latest?cb=20161008014700",
      "species": "Mutant",
      "powers": [
        {
          "en": "All of his magnetism, used to protect",
          "ar": "كل مغناطيسيته مسخّرة للحماية"
        },
        {
          "en": "Tore Apocalypse in half",
          "ar": "شطر أبوكاليبس نصفين"
        },
        {
          "en": "Force fields over a whole school",
          "ar": "حقول قوة تحمي مدرسة كاملة"
        },
        {
          "en": "Pulls iron out of the ground",
          "ar": "يستخرج الحديد من باطن الأرض"
        },
        {
          "en": "Leads people who would die for him",
          "ar": "يقود من يفدونه بأرواحهم"
        }
      ],
      "origin": {
        "en": "Charles Xavier died saving him, twenty years too early. So he founded the X-Men himself, married Rogue and named their son Charles.",
        "ar": "مات تشارلز إكزافييه وهو ينقذه، قبل أوانه بعشرين عامًا. فأسس الإكس مِن بنفسه، وتزوج روغ وسمّيا ابنهما تشارلز."
      },
      "titles": [],
      "placement": {
        "below": "iceman"
      },
      "related": [
        {
          "id": "apocalypse",
          "kind": "enemy"
        },
        {
          "id": "rogue",
          "kind": "love"
        },
        {
          "id": "quicksilver",
          "kind": "family"
        }
      ]
    }
  ],
  "miles-morales": [
    {
      "slug": "captain-universe",
      "affiliation": [],
      "nameEn": "Captain Universe Miles",
      "nameAr": "مايلز كابتن يونيفرس",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/0/00/Enigma_Force_%28Earth-616%29_and_Miles_Morales_%28Earth-1610%29_from_Spider-Geddon_Vol_1_5_001.jpg/revision/latest?cb=20181220053454",
      "species": "Human host",
      "powers": [
        {
          "en": "The Enigma Force: all of Captain Universe",
          "ar": "قوة الإنيغما: كل قدرات كابتن يونيفرس"
        },
        {
          "en": "Cosmic blasts, fused with his venom strike",
          "ar": "دفقات كونية ممزوجة بلسعة السم"
        },
        {
          "en": "Energy that swells his fists to giant size",
          "ar": "طاقة تضخّم قبضتيه إلى حجم عملاق"
        },
        {
          "en": "Flies at high speed, on his own power",
          "ar": "يطير بسرعة عالية بقوته الذاتية"
        },
        {
          "en": "Killed Solus, the Inheritors' patriarch",
          "ar": "قتل سولوس، كبير الورثة"
        },
        {
          "en": "Beat the Inheritors with the other totems",
          "ar": "هزم الورثة مع بقية الطواطم العنكبوتية"
        }
      ],
      "origin": {
        "en": "In Spider-Geddon, Miles argued the Enigma Force into helping the spiders, and it made him Captain Universe. It left him once the Inheritors fell.",
        "ar": "في أحداث «سبايدر غيدون» جادل مايلز قوة الإنيغما حتى قبلت أن تساعد العناكب، فجعلته كابتن يونيفرس، ثم فارقته بعد سقوط الورثة."
      },
      "related": [
        {"id": "captain-universe", "kind": "host"},
        {"id": "spider-man", "kind": "ally"},
        {"id": "gwen-stacy", "kind": "ally"},
        {"id": "doctor-octopus", "kind": "ally"},
        {"id": "morlun", "kind": "enemy"},
        {"id": "verna", "kind": "enemy"}
      ],
      "titles": [],
      "placement": {
        "below": "silver-surfer"
      }
    },
    {
      "slug": "vampire",
      "affiliation": [],
      "nameEn": "Vampire Miles Morales",
      "nameAr": "مايلز موراليس مصاص الدماء",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/b/b5/Blood_Hunters_Vol_2_1_Textless.jpg/revision/latest?cb=20240804134622",
      "species": "Vampire",
      "powers": [
        {
          "en": "Fangs, and a thirst for blood he fights",
          "ar": "أنياب، وعطش للدم يقاومه"
        },
        {
          "en": "Walks in sunlight, since Varnae fell",
          "ar": "يمشي تحت الشمس منذ سقوط فارناي"
        },
        {
          "en": "Every spider power, kept under the curse",
          "ar": "قدراته العنكبوتية كلها باقية تحت اللعنة"
        },
        {
          "en": "His own venom blasts now burn his body",
          "ar": "صارت لسعات السم تحرق جسده هو"
        },
        {
          "en": "T'Challa's vibranium suit holds it in",
          "ar": "بدلة الفايبرانيوم من تشالا تكبح ذلك"
        },
        {
          "en": "Ran Varnae through with his venom-saber",
          "ar": "طعن فارناي بسيف السم"
        }
      ],
      "origin": {
        "en": "In Blood Hunt, Varnae, wearing Blade's body, bit Miles and turned him. Anansi and Bast cured him in Wakanda.",
        "ar": "في أحداث «مطاردة الدم» عضّ فارناي مايلز وهو يسكن جسد بليد، فحوّله إلى مصاص دماء. ثم شفاه أنانسي وباست في واكاندا."
      },
      "related": [
        {"id": "black-panther", "kind": "ally"},
        {"id": "spider-man", "kind": "ally"},
        {"id": "misty-knight", "kind": "ally"},
        {"id": "blade", "kind": "enemy"}
      ],
      "titles": [],
      "placement": {
        "above": "spider-man-2099"
      }
    },
    {
      "slug": "ultimatum",
      "affiliation": [],
      "category": "villain",
      "nameEn": "Ultimatum",
      "nameAr": "ألتيميتوم",
      "image": "/art/miles-ultimatum.jpg",
      "species": "Human mutate",
      "powers": [
        {
          "en": "Grows to a giant with Pym Particles",
          "ar": "يكبر حتى يصير عملاقًا بجسيمات بيم"
        },
        {
          "en": "A gauntlet that fires repulsor blasts",
          "ar": "قفاز يطلق أشعة دافعة"
        },
        {
          "en": "Carries a heavy shield",
          "ar": "يحمل درعًا ثقيلًا"
        },
        {
          "en": "One of the Kingpin's oldest friends",
          "ar": "من أقدم أصدقاء كينغ بن"
        }
      ],
      "origin": {
        "en": "Before Miles arrived from the Ultimate universe, the main world already had a Miles Morales: a grown man who did time with Wilson Fisk and saved his life. As Ultimatum he runs crime in Brooklyn, and has no patience for the boy who shares his name.",
        "ar": "قبل أن يصل مايلز من عالم ألتيميت، كان في العالم الأصلي مايلز موراليس آخر: رجل بالغ سُجن مع ويلسون فيسك وأنقذ حياته. وباسم ألتيميتوم يدير الجريمة في بروكلين، ولا يطيق الفتى الذي يحمل اسمه."
      },
      "related": [{"id": "miles-morales", "kind": "variant"},{"id": "kingpin", "kind": "ally"},{"id": "rio-morales", "kind": "family"},{"id": "jefferson-davis", "kind": "family"},{"id": "prowler", "kind": "family"}],
      "titles": [],
      "placement": {
        "below": "hank-pym"
      }
    },
  ],
  "mister-fantastic": [
    {
      "slug": "the-maker",
      "existing": "the-maker"
    },
    {
      "slug": "beyonder-powered",
      "affiliation": [
        "Fantastic Four",
        "Fantastic Four: Family",
        "Fantastic Four: Founders"
      ],
      "nameEn": "Beyonder-Powered Reed",
      "nameAr": "ريد بقوة البيوندرز",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/3/3a/Secret_Wars_Vol_1_9_Textless.jpg/revision/latest?cb=20191224163521",
      "species": "Human mutate",
      "powers": [
        {
          "en": "The Beyonders' power, handed to him whole",
          "ar": "قوة البيوندرز، انتقلت إليه كاملة"
        },
        {
          "en": "The power that killed the Living Tribunal",
          "ar": "القوة نفسها التي قتلت المحكمة الحيّة"
        },
        {
          "en": "Rebuilt Earth and everyone who lived on it",
          "ar": "أعاد بناء الأرض وكل من عاش عليها"
        },
        {
          "en": "Brought his dead wife and children back",
          "ar": "أعاد زوجته وطفليه من الموت"
        },
        {
          "en": "Remade the multiverse, with Franklin",
          "ar": "أعاد صنع الأكوان المتعددة مع فرانكلين"
        },
        {
          "en": "Healed Doom's face, and rewrote his memory",
          "ar": "شفى وجه دووم، وأعاد كتابة ذاكرته"
        }
      ],
      "origin": {
        "en": "At the end of Secret Wars, Reed fought God Emperor Doom on even ground, and the Molecule Man took the Beyonders' power from Doom and gave it to him. Reed used it to rebuild the reality Doom had held together as Battleworld.",
        "ar": "في نهاية حروب سرية، واجه ريد الإمبراطور الإله دووم ندًّا لند، فانتزع رجل الجزيئات قوة البيوندرز من دووم ووهبها له. واستعملها ريد ليعيد بناء الواقع الذي أبقاه دووم متماسكًا في صورة عالم المعركة."
      },
      "related": [
        {"id": "invisible-woman", "kind": "love"},
        {"id": "franklin-richards", "kind": "family"},
        {"id": "valeria-richards", "kind": "family"},
        {"id": "molecule-man", "kind": "ally"},
        {"id": "black-panther", "kind": "ally"},
        {"id": "doctor-doom", "kind": "enemy"}
      ],
      "titles": [],
      "placement": {
        "below": "the-one-below-all"
      }
    },
  ],
  "mister-sinister": [
    {
      "slug": "celestial",
      "affiliation": [],
      "nameEn": "Mister Sinister, Celestial-powered",
      "nameAr": "مستر سِنِستر بقوة السماويين",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/5/5e/Uncanny_X-Men_Vol_2_2_Textless.jpg/revision/latest?cb=20180224020225",
      "species": "Mutant",
      "powers": [
        {
          "en": "Hijacked the Dreaming Celestial's head",
          "ar": "استولى على رأس السماوي الحالم"
        },
        {
          "en": "Turned a city's people into copies of himself",
          "ar": "حوّل سكان مدينة إلى نسخ منه"
        },
        {
          "en": "Built a whole city out of stolen Celestial power",
          "ar": "بنى مدينة كاملة بقوة سماوية مسروقة"
        },
        {
          "en": "One mind moving across a clone army",
          "ar": "عقل واحد يتنقّل بين جيش من المستنسخين"
        },
        {
          "en": "Siphoned the Phoenix into Madelyne clones",
          "ar": "سحب قوة العنقاء إلى نسخ من مادلين"
        },
        {
          "en": "Briefly overpowered the Phoenix Five",
          "ar": "تغلّب لفترة قصيرة على خماسي العنقاء"
        }
      ],
      "origin": {
        "en": "Back in a cloned body, Sinister hacked the Dreaming Celestial in San Francisco and used its stolen energy to found Sinister London, a city of his clones, until the Phoenix burned it down.",
        "ar": "عاد سِنِستر في جسد مستنسخ واخترق السماوي الحالم في سان فرانسيسكو، واستعمل طاقته المسروقة ليؤسس لندن سِنِستر، مدينة من نسخه، إلى أن أحرقتها العنقاء."
      },
      "related": [
        {"id": "tiamut", "kind": "enemy"},
        {"id": "cyclops", "kind": "enemy"},
        {"id": "emma-frost", "kind": "enemy"},
        {"id": "magik", "kind": "enemy"},
        {"id": "storm", "kind": "enemy"},
        {"id": "namor", "kind": "enemy"}
      ],
      "titles": [],
      "placement": {
        "below": "magneto"
      }
    },
    {
      "slug": "moira-engine",
      "affiliation": [],
      "nameEn": "Mister Sinister and the Moira Engine",
      "nameAr": "مستر سِنِستر ومحرّك مويرا",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/7/7e/Sins_of_Sinister_Vol_1_1_Checchetto_Variant_Textless.jpg/revision/latest?cb=20240526091013",
      "species": "Mutant",
      "powers": [
        {
          "en": "Moira clones that reset the timeline",
          "ar": "نسخ من مويرا تعيد الخط الزمني إلى بدايته"
        },
        {
          "en": "Each clone is good for ten resets",
          "ar": "كل نسخة تكفي لعشر إعادات"
        },
        {
          "en": "Keeps what he learned through every reset",
          "ar": "يحتفظ بما تعلّمه عبر كل إعادة"
        },
        {
          "en": "Ten tries to kill Hope, Emma and Xavier",
          "ar": "عشر محاولات لقتل هوب وإيما وإكزافيير"
        },
        {
          "en": "His code hidden in every revived mutant",
          "ar": "شيفرته مخبّأة في كل متحوّل يُبعث"
        },
        {
          "en": "Still heals, shapeshifts and reads minds",
          "ar": "ما زال يشفى ويغيّر هيئته ويقرأ العقول"
        }
      ],
      "origin": {
        "en": "Once Moira MacTaggert's power to restart time came out, Sinister cloned her into a farm of Moiras he could kill to rewind the world, and used it to take Krakoa's Quiet Council apart.",
        "ar": "حين انكشفت قدرة مويرا ماكتاغرت على إعادة الزمن، استنسخ سِنِستر منها مزرعة يقتل منها نسخة كلما أراد إرجاع العالم، واستخدمها لتفكيك مجلس كراكوا الصامت."
      },
      "related": [
        {"id": "moira-mactaggert", "kind": "enemy"},
        {"id": "destiny", "kind": "enemy"},
        {"id": "mystique", "kind": "enemy"},
        {"id": "emma-frost", "kind": "enemy"},
        {"id": "storm", "kind": "enemy"}
      ],
      "titles": [],
      "placement": {
        "below": "doctor-voodoo"
      }
    },
  ],
  "moon-knight": [
    {
      "slug": "mr-knight",
      "affiliation": [
        "Midnight Sons"
      ],
      "nameEn": "Mr. Knight",
      "nameAr": "مستر نايت",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/5/53/Marc_Spector_%28Earth-616%29_from_Moon_Knight_Vol_7_1_001.jpg/revision/latest?cb=20140306002600",
      "species": "Human avatar",
      "powers": [
        {
          "en": "Khonshu's armour, worn as a white suit",
          "ar": "درع خونشو في هيئة بدلة بيضاء"
        },
        {
          "en": "The suit heals wounds that should kill him",
          "ar": "تشفيه البدلة من جراح كانت ستقتله"
        },
        {
          "en": "Crescent darts, thrown with precision",
          "ar": "سهام هلالية يرميها بدقة"
        },
        {
          "en": "Steven fights; Marc takes over if he must",
          "ar": "ستيفن يقاتل، ومارك يتولّى إن لزم"
        },
        {
          "en": "Consults for the police as a detective",
          "ar": "يعمل محقّقًا مستشارًا للشرطة"
        }
      ],
      "origin": {
        "en": "In the comics Marc Spector put on a white three-piece suit and took police cases as Mr. Knight. On screen it is Steven Grant, the gift-shop clerk who shares Marc's body, who summons the suit with Khonshu's power inside.",
        "ar": "في القصص المصوّرة ارتدى مارك سبكتر بدلة بيضاء من ثلاث قطع وصار يتولّى قضايا الشرطة باسم مستر نايت. وعلى الشاشة يستدعي البدلة ستيفن غرانت، موظف متجر الهدايا الذي يتقاسم جسد مارك، وفيها قوة خونشو."
      },
      "related": [
        {"id": "khonshu", "kind": "host"},
        {"id": "scarlet-scarab", "kind": "love"}
      ],
      "titles": [
        "moon-knight-s1"
      ],
      "placement": {
        "below": "moon-knight"
      }
    },
    {
      "slug": "age-of-khonshu",
      "affiliation": [],
      "nameEn": "Moon Knight (Age of Khonshu)",
      "nameAr": "موون نايت (عصر خونشو)",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/b/b7/Marc_Spector_%28Earth-616%29_from_Avengers_Vol_8_36_002.jpg/revision/latest?cb=20210406182742",
      "species": "Human avatar",
      "powers": [
        {
          "en": "Beat the Avengers one by one",
          "ar": "هزم المنتقمين واحدًا تلو الآخر"
        },
        {
          "en": "Stole Iron Fist's chi and Strange's magic",
          "ar": "سرق طاقة آيرون فيست وسحر سترينج"
        },
        {
          "en": "Took Mjolnir and a Spirit of Vengeance",
          "ar": "انتزع ميولنير وروحًا من أرواح الانتقام"
        },
        {
          "en": "Killed Mephisto",
          "ar": "قتل مفيستو"
        },
        {
          "en": "Became the host of the Phoenix Force",
          "ar": "صار وعاءً لقوة العنقاء"
        },
        {
          "en": "Turned the Phoenix on Khonshu himself",
          "ar": "وجّه العنقاء ضد خونشو نفسه"
        }
      ],
      "origin": {
        "en": "Khonshu set out to rule Earth to stop Mephisto, and Marc Spector did the work: he beat the Avengers in turn, stole their powers and killed Mephisto. Then he summoned the Phoenix and turned it on Khonshu.",
        "ar": "قرّر خونشو أن يحكم الأرض ليوقف مفيستو، وتولّى مارك سبكتر التنفيذ: هزم المنتقمين واحدًا بعد الآخر، وسرق قواهم، وقتل مفيستو. ثم استدعى العنقاء ووجّهها ضد خونشو."
      },
      "related": [
        {"id": "khonshu", "kind": "host"},
        {"id": "black-panther", "kind": "enemy"},
        {"id": "thor", "kind": "enemy"},
        {"id": "doctor-strange", "kind": "enemy"},
        {"id": "iron-fist", "kind": "enemy"},
        {"id": "robbie-reyes", "kind": "enemy"},
        {"id": "mephisto", "kind": "enemy"}
      ],
      "titles": [],
      "placement": {
        "below": "grandmaster"
      }
    },
    {
      "slug": "marc-spector",
      "affiliation": [],
      "nameEn": "Marc Spector",
      "nameAr": "مارك سبكتر",
      "image": "/art/moon-knight-marc-spector.jpg",
      "species": "Human",
      "powers": [
        {
          "en": "Former Marine and mercenary",
          "ar": "جندي سابق في مشاة البحرية ومرتزق"
        },
        {
          "en": "Trained boxer and close-quarters fighter",
          "ar": "ملاكم مدرَّب ومقاتل بارع عن قرب"
        },
        {
          "en": "Expert with guns and blades",
          "ar": "خبير بالأسلحة النارية والنصال"
        },
        {
          "en": "Flies whatever has wings",
          "ar": "يقود كل ما له جناحان"
        },
        {
          "en": "Only a man until the suit comes",
          "ar": "مجرد إنسان إلى أن تأتيه البدلة"
        }
      ],
      "origin": {
        "en": "The one who made the bargain. Marc was a soldier for hire left dying in the Egyptian desert when Khonshu offered him his life back in exchange for service. Without the suit he is still the most dangerous fighter of the men who share his body.",
        "ar": "هو من عقد الصفقة. كان مارك جنديًا مأجورًا تُرك يحتضر في الصحراء المصرية حين عرض عليه خونشو حياته مقابل خدمته. وحتى بلا البدلة يبقى أخطر مقاتل بين من يتقاسمون جسده."
      },
      "related": [
        {"id": "khonshu", "kind": "host"},
        {"id": "scarlet-scarab", "kind": "love"}
      ],
      "titles": [
        "moon-knight-s1"
      ],
      "placement": {
        "below": "crossbones"
      }
    },
    {
      "slug": "jake-lockley",
      "affiliation": [],
      "nameEn": "Jake Lockley",
      "nameAr": "جيك لوكلي",
      "image": "/art/moon-knight-jake-lockley.jpg",
      "species": "Human",
      "powers": [
        {
          "en": "Drives a cab and hears everything",
          "ar": "يقود سيارة أجرة ويسمع كل شيء"
        },
        {
          "en": "Informants on every street corner",
          "ar": "له مخبرون في كل زاوية شارع"
        },
        {
          "en": "Fights dirty, and does not hesitate",
          "ar": "يقاتل بلا قواعد وبلا تردد"
        },
        {
          "en": "Goes where Marc and Steven cannot",
          "ar": "يذهب حيث لا يستطيع مارك ولا ستيفن"
        },
        {
          "en": "No powers without Khonshu",
          "ar": "بلا قوى من دون خونشو"
        }
      ],
      "origin": {
        "en": "In the comics Jake is the cab driver, the self who knows the city from the street up: the diners, the drunks and the gossip that the rich and the police never hear. He is the roughest of the men sharing one body.",
        "ar": "في القصص المصوّرة جيك هو سائق الأجرة، والشخصية التي تعرف المدينة من شوارعها: المطاعم والسكارى والأحاديث التي لا تصل إلى الأثرياء ولا إلى الشرطة. وهو أخشن الرجال الذين يتقاسمون الجسد الواحد."
      },
      "related": [
        {"id": "khonshu", "kind": "host"}
      ],
      "titles": [],
      "placement": {
        "below": "jigsaw"
      }
    },
    {
      "slug": "steven-grant",
      "affiliation": [],
      "category": "hero",
      "nameEn": "Steven Grant",
      "nameAr": "ستيفن غرانت",
      "image": "/art/moon-knight-steven-grant.jpg",
      "species": "Human",
      "powers": [
        {
          "en": "Knows Egypt's gods and tombs by heart",
          "ar": "يحفظ آلهة مصر ومقابرها عن ظهر قلب"
        },
        {
          "en": "Reads hieroglyphs",
          "ar": "يقرأ الهيروغليفية"
        },
        {
          "en": "Solves the riddles Marc would shoot at",
          "ar": "يحلّ الألغاز التي كان مارك سيطلق عليها النار"
        },
        {
          "en": "In the comics, a millionaire with doors open",
          "ar": "في القصص المصوّرة مليونير تُفتح له الأبواب"
        },
        {
          "en": "No fighter at all without the suit",
          "ar": "لا يجيد القتال أبدًا من دون البدلة"
        }
      ],
      "origin": {
        "en": "On screen he is a gentle museum gift-shop clerk in London who ties himself to the bed at night and cannot say where his hours go. In the comics he is the rich financier Marc uses to move in high society. In both he is the kindest of them.",
        "ar": "على الشاشة هو موظف لطيف في متجر هدايا بمتحف في لندن، يقيّد نفسه إلى السرير ليلًا ولا يعرف أين تضيع ساعاته. وفي القصص المصوّرة هو الثري الذي يتحرك به مارك في المجتمع الراقي. وفي الحالتين هو أطيبهم."
      },
      "related": [
        {"id": "khonshu", "kind": "host"},
        {"id": "scarlet-scarab", "kind": "love"}
      ],
      "titles": [
        "moon-knight-s1"
      ],
      "placement": {
        "below": "betty-ross"
      }
    },
  ],
  "namor": [
    {
      "slug": "phoenix-five",
      "affiliation": ["X-Men", "Talokanil"],
      "category": "antivillain",
      "nameEn": "Phoenix Five Namor",
      "nameAr": "نامور من خماسي الفينيكس",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/b/ba/Avengers_vs._X-Men_Vol_1_8_Textless.jpg/revision/latest?cb=20200811061027",
      "species": "Mutant hybrid",
      "powers": [
        {
          "en": "One fifth of the Phoenix Force",
          "ar": "خُمس قوة الفينيكس"
        },
        {
          "en": "Raised a lake into a wall to drown Wakanda",
          "ar": "رفع بحيرة جدارًا ليُغرق واكاندا"
        },
        {
          "en": "Wrecked almost the whole kingdom",
          "ar": "دمّر المملكة كلها تقريبًا"
        },
        {
          "en": "Broke Red Hulk's arm, traded blows with Thor",
          "ar": "كسر ذراع هالك الأحمر وتبادل اللكمات مع ثور"
        },
        {
          "en": "Flies through space, as a Phoenix host",
          "ar": "يطير في الفضاء كمضيف للفينيكس"
        },
        {
          "en": "It took every Avenger there, and Wanda",
          "ar": "احتاج إسقاطه كل المنتقمين هناك وواندا"
        }
      ],
      "origin": {
        "en": "A fifth of the split Phoenix Force took Namor on the Moon; against Cyclops's orders he went after the Avengers hiding in Wakanda.",
        "ar": "حلّ خُمس قوة الفينيكس المنشطرة في نامور على القمر، فطارد المنتقمين المختبئين في واكاندا رغم أوامر سايكلوبس."
      },
      "related": [
        {"id": "phoenix", "kind": "host"},
        {"id": "cyclops", "kind": "ally"},
        {"id": "emma-frost", "kind": "ally"},
        {"id": "colossus", "kind": "ally"},
        {"id": "magik", "kind": "ally"},
        {"id": "black-panther", "kind": "enemy"},
        {"id": "storm", "kind": "enemy"},
        {"id": "thor", "kind": "enemy"}
      ],
      "titles": [],
      "placement": {
        "below": "rachel-summers"
      }
    },
  ],
  "odin": [
    {
      "slug": "destroyer",
      "affiliation": ["Asgard", "Gods"],
      "nameEn": "Odin in the Destroyer",
      "nameAr": "أودين في درع المدمّر",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/c/c0/Destroyer_%28Enchanted_Armor%29_from_Marvel_Rivals_001.jpg/revision/latest?cb=20250823090500",
      "species": "Asgardian",
      "powers": [
        {
          "en": "A share of every sky-father's power",
          "ar": "حصة من قوة كل آلهة السماء"
        },
        {
          "en": "Odin and all Asgard's life force inside",
          "ar": "روح أودين وحياة أهل أسغارد كلهم بداخله"
        },
        {
          "en": "Grew giant to fight the Celestials",
          "ar": "تضخّم ليواجه السماويين"
        },
        {
          "en": "Cut off Nezarr's arm with the Odinsword",
          "ar": "قطع ذراع نيزار بسيف أودين"
        },
        {
          "en": "Tougher than adamantium and uru",
          "ar": "أصلب من الأدامانتيوم والأورو"
        },
        {
          "en": "Melted to slag by the whole Fourth Host",
          "ar": "أذابه الجيش الرابع للسماويين كله"
        }
      ],
      "origin": {
        "en": "To face the Fourth Host of the Celestials, Odin had the sky-fathers pour part of their power into the Destroyer armour, then drew in the life force of every Asgardian and entered it himself.",
        "ar": "ليواجه الجيش الرابع للسماويين، جعل أودين آلهة السماء يصبّون جزءًا من قوتهم في درع المدمّر، ثم جمع فيه أرواح أهل أسغارد كلهم ودخله بنفسه."
      },
      "related": [
        {"id": "thor", "kind": "family"},
        {"id": "the-destroyer", "kind": "host"},
        {"id": "zeus", "kind": "ally"},
        {"id": "arishem", "kind": "enemy"}
      ],
      "titles": [],
      "placement": {
        "above": "nightmare"
      }
    },
  ],
  "pepper-potts": [
    {
      "slug": "rescue",
      "affiliation": [
        "Stark Industries"
      ],
      "category": "hero",
      "nameEn": "Rescue",
      "nameAr": "ريسكيو",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/7/79/2020_Rescue_Vol_1_1_Bartel_Variant_Textless.jpg/revision/latest?cb=20210906003757",
      "species": "Human",
      "powers": [
        {
          "en": "Lifts 75 tons and flies at Mach 2",
          "ar": "ترفع 75 طنًا وتطير بسرعة ماخ 2"
        },
        {
          "en": "Magnetic force field that destroys bullets",
          "ar": "حقل قوة مغناطيسي يحطّم الرصاص"
        },
        {
          "en": "Sonic weapons, the suit's main attack",
          "ar": "أسلحة صوتية هي سلاح البذلة الأساسي"
        },
        {
          "en": "R.T. node in her chest, wired to her brain",
          "ar": "عقدة طاقة في صدرها موصولة بدماغها"
        },
        {
          "en": "Mark 49: twin drones fuse repulsor blasts",
          "ar": "مارك 49: طائرتان مسيّرتان تدمجان أشعة الدفع"
        },
        {
          "en": "Fought Thanos's army beside Tony",
          "ar": "قاتلت جيش ثانوس إلى جانب توني"
        }
      ],
      "origin": {
        "en": "Tony Stark built Pepper an armour of her own; in the comics she first flew it while he was on the run from Norman Osborn. On screen it is the Mark 49, kept in storage for years before she wore it into battle.",
        "ar": "صنع توني ستارك لبيبر درعًا خاصًا بها، فحلّقت به أول مرة في القصص المصوّرة حين كان هاربًا من نورمان أوزبورن. وعلى الشاشة هو المارك 49، بقي محفوظًا سنوات قبل أن تخوض به المعركة."
      },
      "related": [
        {"id": "iron-man", "kind": "love"},
        {"id": "morgan-stark", "kind": "family"},
        {"id": "jarvis", "kind": "ally"},
        {"id": "maria-hill", "kind": "ally"},
        {"id": "wasp", "kind": "ally"},
        {"id": "captain-marvel", "kind": "ally"},
        {"id": "green-goblin", "kind": "enemy"},
        {"id": "thanos", "kind": "enemy"}
      ],
      "titles": [
        "avengers-endgame"
      ],
      "placement": {
        "below": "war-machine"
      }
    },
  ],
  "phyla-vell": [
    {
      "slug": "quasar",
      "affiliation": ["Guardians of the Galaxy"],
      "nameEn": "Quasar (Phyla-Vell)",
      "nameAr": "كوازار (فيلا-فيل)",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/8/81/Annihilation_Conquest_Prologue_Vol_1_1_Textless.jpg/revision/latest?cb=20150214040608",
      "species": "Kree",
      "powers": [
        {
          "en": "The Quantum Bands, taken back from Annihilus",
          "ar": "أساور الكم، انتزعتها من أنيهيلوس"
        },
        {
          "en": "Flies past light speed, survives open space",
          "ar": "تطير أسرع من الضوء، وتنجو في الفضاء المفتوح"
        },
        {
          "en": "The Quantum Sword: blasts that cleave anything",
          "ar": "سيف الكم: موجات تشقّ أي شيء"
        },
        {
          "en": "Hurled a Phalanx force into a star in a shield",
          "ar": "قذفت قوة من الفالانكس إلى نجم داخل درع"
        },
        {
          "en": "Constructs that beat the Super-Adaptoid",
          "ar": "تشكيلات من طاقة هزمت السوبر-أدابتويد"
        },
        {
          "en": "Cut Ultron in half, with Kree souls behind her",
          "ar": "شطرت ألترون نصفين، بقوة أرواح الكري"
        }
      ],
      "origin": {
        "en": "In the last fight of the Annihilation War she pulled the Quantum Bands off Annihilus, and took up Wendell Vaughn's name and post as Protector of the Universe.",
        "ar": "في آخر معارك حرب الإبادة انتزعت أساور الكم من أنيهيلوس، وحملت اسم ويندل فون ومهمته حاميةً للكون."
      },
      "related": [
        {"id": "moondragon", "kind": "love"},
        {"id": "richard-rider", "kind": "ally"},
        {"id": "drax", "kind": "ally"},
        {"id": "adam-warlock", "kind": "ally"},
        {"id": "star-lord", "kind": "ally"},
        {"id": "rocket", "kind": "ally"},
        {"id": "annihilus", "kind": "enemy"},
        {"id": "ultron", "kind": "enemy"}
      ],
      "titles": [],
      "placement": {
        "below": "richard-rider"
      }
    },
    {
      "slug": "captain-marvel",
      "affiliation": [],
      "nameEn": "Captain Marvel (Phyla-Vell)",
      "nameAr": "كابتن مارفل (فيلا-فيل)",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/5/56/Phyla-Vell_%28Earth-616%29_from_Captain_Marvel_Vol_5_21_001.jpg/revision/latest?cb=20220905094045",
      "species": "Kree",
      "powers": [
        {
          "en": "Lifted about 5 tons at first, and kept rising",
          "ar": "رفعت نحو خمسة أطنان أولًا، وظلّت قوتها تزداد"
        },
        {
          "en": "Nega-Bands: absorbs energy and turns it back",
          "ar": "أساور النيغا: تمتص الطاقة وتردّها"
        },
        {
          "en": "Cosmic awareness, a share of her father's",
          "ar": "وعي كوني، نصيب من وعي أبيها"
        },
        {
          "en": "Flies, and runs at superhuman speed",
          "ar": "تطير وتنطلق بسرعة تفوق البشر"
        },
        {
          "en": "Rated a Continental threat by the Nova Corps",
          "ar": "صنّفها فيلق نوفا خطرًا بحجم قارّة"
        },
        {
          "en": "Sword and fists, trained by her mother Elysius",
          "ar": "سيف وقتال يدوي، درّبتها أمها إليسيوس"
        }
      ],
      "origin": {
        "en": "Engineered on Titan from Mar-Vell's genes and aged straight into adulthood, she was given the name Captain Marvel by her mother and sent to stop her brother Genis when his cosmic awareness drove him mad.",
        "ar": "صُنعت على تيتان من جينات مار-فيل وكبرت فورًا إلى سن الرشد، فمنحتها أمها لقب كابتن مارفل وأرسلتها لإيقاف أخيها جينيس حين أفقده وعيه الكوني عقله."
      },
      "related": [
        {"id": "moondragon", "kind": "love"},
        {"id": "genis-vell", "kind": "family"}
      ],
      "titles": [],
      "placement": {
        "below": "supreme-intelligence"
      }
    },
    {
      "slug": "martyr",
      "affiliation": ["Guardians of the Galaxy"],
      "nameEn": "Martyr (Phyla-Vell)",
      "nameAr": "الشهيدة (فيلا-فيل)",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/7/74/Guardians_of_the_Galaxy_Vol_2_12_Textless.jpg/revision/latest?cb=20241217110042",
      "species": "Kree",
      "powers": [
        {
          "en": "Oblivion's chosen avatar of death",
          "ar": "الأفاتار الذي اختاره العدم للموت"
        },
        {
          "en": "New powers that dwarfed her Quasar days",
          "ar": "قوى جديدة تفوق ما كان لها ككوازار"
        },
        {
          "en": "Punched her way out of the Dragon of the Moon",
          "ar": "شقّت بطن تنين القمر بلكمة وخرجت"
        },
        {
          "en": "Pulled Moondragon's soul out of the Dragon",
          "ar": "انتزعت روح موندراغون من جوف التنين"
        },
        {
          "en": "The Oblivion Sword. Ran Adam Warlock through",
          "ar": "سيف العدم، طعنت به آدم وارلوك"
        },
        {
          "en": "Her own flight, strength and speed remain",
          "ar": "يبقى لها طيرانها وقوتها وسرعتها"
        }
      ],
      "origin": {
        "en": "Trapped in Oblivion after losing the Quantum Bands, she struck a deal to save Moondragon's soul: she would serve Oblivion as his avatar, and kill the Avatar of Life when the time came.",
        "ar": "علقت في عالم العدم بعد أن فقدت أساور الكم، فعقدت صفقة لإنقاذ روح موندراغون: أن تخدم العدم أفاتارًا له، وتقتل أفاتار الحياة حين يحين الوقت."
      },
      "related": [
        {"id": "moondragon", "kind": "love"},
        {"id": "oblivion", "kind": "ally"},
        {"id": "star-lord", "kind": "ally"},
        {"id": "thanos", "kind": "enemy"},
        {"id": "adam-warlock", "kind": "enemy"}
      ],
      "titles": [],
      "placement": {
        "below": "quasar"
      }
    },
  ],
  "polaris": [
    {
      "slug": "pestilence",
      "affiliation": [],
      "category": "villain",
      "nameEn": "Polaris, Horseman of Pestilence",
      "nameAr": "بولاريس، فارسة الوباء",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/8/8d/Polaris_Horseman_of_Pestilence_from_Marvel_Snap_001.jpg/revision/latest?cb=20261108232658",
      "species": "Mutant",
      "powers": [
        {
          "en": "Absorbs any disease into her own body",
          "ar": "تمتص أي مرض إلى داخل جسدها"
        },
        {
          "en": "Smallpox, SARS, cholera, anthrax, plague",
          "ar": "الجدري وسارس والكوليرا والجمرة الخبيثة والطاعون"
        },
        {
          "en": "Fused them all into one meta-plague",
          "ar": "مزجتها كلها في وباء خارق واحد"
        },
        {
          "en": "Tuned it to kill humans and spare mutants",
          "ar": "ضبطته ليقتل البشر ويستثني المتحولين"
        },
        {
          "en": "Released, it could have wiped out humanity",
          "ar": "لو انطلق لأفنى البشرية"
        },
        {
          "en": "Celestial tech on her spine woke her X-gene",
          "ar": "تقنية السلستيال في عمودها الفقري أيقظت جينها"
        }
      ],
      "origin": {
        "en": "Left powerless by M-Day, Lorna took Apocalypse's offer inside his ship. He wiped her mind and grafted Celestial technology to her spine, which woke her powers again.",
        "ar": "بعد أن جرّدها يوم إم من قوتها، قبلت لورنا عرض أبوكاليبس داخل سفينته، فمسح ذاكرتها وزرع تقنية السلستيال في عمودها الفقري، فاستيقظت قواها من جديد."
      },
      "related": [
        {"id": "havok", "kind": "love"},
        {"id": "apocalypse", "kind": "ally"},
        {"id": "sunfire", "kind": "ally"},
        {"id": "gambit", "kind": "ally"}
      ],
      "titles": [],
      "placement": {
        "below": "starfox"
      }
    },
  ],
  "professor-x": [
    {
      "slug": "onslaught",
      "existing": "onslaught"
    },
    {
      "slug": "logan",
      "affiliation": [],
      "nameEn": "Charles Xavier (Logan)",
      "nameAr": "تشارلز إكزافييه (لوغان)",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/3/3b/Charles_Xavier_%28Earth-17315%29_from_Logan_%28film%29_002.jpg/revision/latest?cb=20200815160711",
      "species": "Mutant",
      "powers": [
        {
          "en": "Seizures freeze everyone around him",
          "ar": "نوباته تشلّ كل من حوله"
        },
        {
          "en": "Froze a whole hotel, police and all",
          "ar": "جمّد فندقًا كاملًا بمن فيه من شرطة"
        },
        {
          "en": "Only Logan's healing pushed through it",
          "ar": "وحده شفاء لوغان استطاع أن يخترقها"
        },
        {
          "en": "Drugs barely hold the seizures down",
          "ar": "الأدوية بالكاد تكبح نوباته"
        },
        {
          "en": "A brain disease eating at that mind",
          "ar": "مرض دماغي ينهش ذلك العقل"
        }
      ],
      "origin": {
        "en": "In 2029 the world's strongest mind is failing to a degenerative brain disease, and Logan hides him in an abandoned plant at the Mexican border, where his seizures can hurt no one.",
        "ar": "في عام 2029 يتهاوى أقوى عقل في العالم أمام مرض دماغي تنكّسي، ويخبّئه لوغان في مصنع مهجور عند الحدود المكسيكية حيث لا تؤذي نوباته أحدًا."
      },
      "related": [
        {"id": "wolverine", "kind": "ally"},
        {"id": "x-23", "kind": "ally"},
        {"id": "caliban", "kind": "ally"}
      ],
      "titles": [
        "logan"
      ],
      "placement": {
        "below": "starfox"
      }
    },
    {
      "slug": "illuminati",
      "affiliation": ["Illuminati (Earth-838)"],
      "nameEn": "Professor X (Illuminati)",
      "nameAr": "بروفيسور إكس (الإلوميناتي)",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/6/6b/Charles_Xavier_%28Earth-838%29_from_Doctor_Strange_in_the_Multiverse_of_Madness_003.png/revision/latest?cb=20220908222425",
      "species": "Mutant",
      "powers": [
        {
          "en": "A seat on Earth-838's Illuminati",
          "ar": "مقعد في إلوميناتي الأرض 838"
        },
        {
          "en": "Telepathy and mind control",
          "ar": "تخاطر وسيطرة على العقول"
        },
        {
          "en": "Went into Wanda's mind to free a captive",
          "ar": "دخل عقل واندا ليحرّر أسيرة فيه"
        },
        {
          "en": "A yellow hover chair, not a wheelchair",
          "ar": "كرسي أصفر يطفو بدل الكرسي المتحرك"
        },
        {
          "en": "Could not hold the Scarlet Witch",
          "ar": "لم يصمد أمام الساحرة القرمزية"
        }
      ],
      "origin": {
        "en": "On Earth-838, Charles Xavier sits on the Illuminati, the council that judges threats to its world, and that is how he meets a Doctor Strange from another reality.",
        "ar": "على الأرض 838، يجلس تشارلز إكزافييه في مجلس الإلوميناتي الذي يحكم على ما يهدّد عالمه، وهكذا يلتقي دكتور سترينج قادمًا من واقع آخر."
      },
      "related": [
        {"id": "mordo", "kind": "ally"},
        {"id": "doctor-strange", "kind": "enemy"},
        {"id": "scarlet-witch", "kind": "enemy"}
      ],
      "titles": [
        "doctor-strange-in-the-multiverse-of-madness"
      ],
      "placement": {
        "above": "psylocke"
      }
    },
  ],
  "prowler": [
    {
      "slug": "earth-42",
      "affiliation": [],
      "category": "antivillain",
      "nameEn": "The Prowler of Earth-42 (Miles G. Morales)",
      "nameAr": "متربّص الأرض-42 (مايلز ج. موراليس)",
      "image": "/art/prowler-earth-42.jpg",
      "species": "Human",
      "powers": [
        {
          "en": "Clawed gauntlets that hit like a truck",
          "ar": "قفازات بمخالب تضرب كالشاحنة"
        },
        {
          "en": "A powerful armoured suit and mask",
          "ar": "بذلة مدرّعة قوية وقناع"
        },
        {
          "en": "Trained by his uncle Aaron",
          "ar": "درّبه عمّه آرون"
        },
        {
          "en": "Miles's face, with no spider powers",
          "ar": "وجه مايلز، بلا قدرات العنكبوت"
        }
      ],
      "origin": {
        "en": "The spider meant for this Miles was pulled into another universe and bit someone else. His city never got a Spider-Man, his father died, and he put on the Prowler suit with his uncle Aaron at his side.",
        "ar": "العنكبوت الذي كان مقدّرًا لمايلز هذا سُحب إلى كون آخر ولدغ غيره. لم يكن لمدينته سبايدر مان قط، ومات أبوه، فارتدى بذلة المتربّص وإلى جانبه عمّه آرون."
      },
      "titles": [
        "spider-man-across-the-spider-verse",
        "spider-man-beyond-the-spider-verse"
      ],
      "placement": {
        "above": "punisher"
      },
      "related": [{"id": "miles-morales", "kind": "enemy"},{"id": "rio-morales", "kind": "family"},{"id": "jefferson-davis", "kind": "family"}]
    },
    {
      "slug": "hobie-brown",
      "affiliation": [],
      "category": "antihero",
      "nameEn": "Hobie Brown, the first Prowler",
      "nameAr": "هوبي براون، المتربّص الأول",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/a/a3/Prowler_Vol_2_1_Classic_Variant_Textless.jpg/revision/latest?cb=20180123200859",
      "species": "Human",
      "powers": [
        {
          "en": "Steel claws made for climbing walls",
          "ar": "مخالب فولاذية صُنعت لتسلّق الجدران"
        },
        {
          "en": "Wrist cartridges full of sleeping gas",
          "ar": "خراطيش في المعصم مليئة بغاز منوّم"
        },
        {
          "en": "A genius inventor with no degree",
          "ar": "مخترع عبقري بلا شهادة"
        },
        {
          "en": "An Olympic-level acrobat",
          "ar": "لاعب أكروبات بمستوى أولمبي"
        },
        {
          "en": "Good enough to pass for Spider-Man",
          "ar": "بارع بما يكفي لينتحل دور سبايدر مان"
        }
      ],
      "origin": {
        "en": "A window washer who turned his own climbing gear into a burglar's costume, and gave up crime almost at once when Spider-Man let him go. He has been a friend ever since, and has worn Spider-Man's mask to protect Peter's secret.",
        "ar": "منظّف نوافذ حوّل عدّة التسلق التي اخترعها إلى زيّ لص، ثم ترك الجريمة سريعًا بعدما أخلى سبايدر مان سبيله. صار صديقًا له منذ ذلك الحين، وارتدى قناع سبايدر مان ليحمي سرّ بيتر."
      },
      "titles": [
        "spider-man-1994"
      ],
      "placement": {
        "below": "prowler"
      },
      "related": [
        {
          "id": "spider-man",
          "kind": "ally"
        }
      ]
    },
    {
      "slug": "iron-spider",
      "affiliation": [
        "Sinister Six"
      ],
      "category": "villain",
      "nameEn": "Aaron Davis, the Iron Spider",
      "nameAr": "آرون ديفيس، آيرون سبايدر",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/3/33/Spider-Man_Vol_2_235_Textless.jpg/revision/latest?cb=20170919191552",
      "species": "Human",
      "powers": [
        {
          "en": "An Iron Spider armour built by Tony Stark",
          "ar": "درع آيرون سبايدر من صنع توني ستارك"
        },
        {
          "en": "Long mechanical spider legs",
          "ar": "أرجل عنكبوت آلية طويلة"
        },
        {
          "en": "Flies, and shrugs off heavy hits",
          "ar": "يطير ويتحمّل الضربات الثقيلة"
        },
        {
          "en": "Leads his own Sinister Six",
          "ar": "يقود نسخته من الستة الأشرار"
        },
        {
          "en": "Knocked Spider-Man out cold",
          "ar": "أفقد سبايدر مان وعيه"
        }
      ],
      "origin": {
        "en": "Alive again after the multiverse was rebuilt, Miles's uncle bought a stolen Iron Spider suit on the black market and gathered a new Sinister Six to steal a S.H.I.E.L.D. Helicarrier. He later sold the armour back to Tony Stark.",
        "ar": "عاد عمّ مايلز حيًّا بعد إعادة بناء الأكوان، فاشترى درع آيرون سبايدر من السوق السوداء وجمع ستة أشرار جددًا لسرقة حاملة طائرات شيلد. ثم باع الدرع لاحقًا لتوني ستارك."
      },
      "titles": [],
      "placement": {
        "below": "miles-morales"
      },
      "related": [
        {
          "id": "miles-morales",
          "kind": "enemy"
        }
      ]
    },
    {
      "slug": "mcu",
      "affiliation": [],
      "category": "supporting",
      "nameEn": "Aaron Davis (MCU)",
      "nameAr": "آرون ديفيس (عالم مارفل السينمائي)",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/0/02/Aaron_Davis_%28Earth-199999%29_from_Spider-Man_Homecoming_001.png/revision/latest?cb=20170706112435",
      "species": "Human",
      "powers": [
        {
          "en": "No suit yet, and no powers",
          "ar": "بلا بذلة بعد، وبلا قدرات"
        },
        {
          "en": "Knows who sells what in the neighbourhood",
          "ar": "يعرف من يبيع ماذا في الحي"
        },
        {
          "en": "Calm with a superhero in his face",
          "ar": "هادئ وبطل خارق في وجهه"
        }
      ],
      "origin": {
        "en": "The man in the car park who came to buy a gun, thought better of the alien ones, and told Spider-Man where to look. He has a nephew in the neighbourhood and does not want those weapons on his streets.",
        "ar": "الرجل في موقف السيارات الذي جاء ليشتري سلاحًا، فلم تعجبه الأسلحة الفضائية، ودلّ سبايدر مان على وجهته. له ابن أخ في الحي ولا يريد تلك الأسلحة في شوارعه."
      },
      "titles": [
        "spider-man-homecoming"
      ],
      "placement": {
        "below": "happy-hogan"
      },
      "related": [{"id": "spider-man-tom", "kind": "ally"},{"id": "miles-morales", "kind": "family"}]
    },
  ],
  "punisher": [
    {
      "slug": "cosmic-ghost-rider",
      "existing": "cosmic-ghost-rider"
    },
    {
      "slug": "war-machine",
      "affiliation": [],
      "nameEn": "Punisher in the War Machine Armor",
      "nameAr": "المعاقب بدرع آلة الحرب",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/5/59/Punisher_Vol_11_218_Textless.jpg/revision/latest?cb=20170823112706",
      "species": "Human",
      "powers": [
        {
          "en": "Armoured flight, a shoulder gun and missiles",
          "ar": "طيران بالدرع ومدفع على الكتف وصواريخ"
        },
        {
          "en": "Threw a tank into a general's army",
          "ar": "قذف دبابة وسط جيش الجنرال"
        },
        {
          "en": "Pulled the warhead off a launched nuke",
          "ar": "انتزع الرأس النووي من صاروخ أُطلق"
        },
        {
          "en": "Blasted Captain Marvel out of the sky",
          "ar": "أسقط كابتن مارفل من السماء بقذيفة"
        },
        {
          "en": "Downed the Thing; beat Daredevil with ease",
          "ar": "أطاح بالشيء وهزم ديرديفل بسهولة"
        },
        {
          "en": "Brought Iron Man down in a prison breakout",
          "ar": "أسقط آيرون مان في أثناء فرار من السجن"
        }
      ],
      "origin": {
        "en": "Nick Fury Jr. pointed Frank to a War Machine suit for a war in Chernaya. Frank painted his skull on the chest and refused to give it back.",
        "ar": "دلّ نيك فيوري الابن فرانك على درع آلة الحرب ليخوض حربًا في تشيرنايا. فرسم فرانك جمجمته على الصدر ورفض أن يعيده."
      },
      "related": [
        {"id": "nick-fury", "kind": "ally"},
        {"id": "war-machine", "kind": "enemy"},
        {"id": "captain-marvel", "kind": "enemy"},
        {"id": "zemo", "kind": "enemy"}
      ],
      "titles": [],
      "placement": {
        "below": "war-machine"
      }
    },
    {
      "slug": "franken-castle",
      "affiliation": [],
      "nameEn": "Franken-Castle",
      "nameAr": "فرانكن كاسل",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/3/37/Punisher_Vol_8_11_Textless.jpg/revision/latest?cb=20100406100256",
      "species": "Cursed being",
      "powers": [
        {
          "en": "Superhuman strength in a stitched-up body",
          "ar": "قوة خارقة في جسد مخيط من أشلاء"
        },
        {
          "en": "Immune to Daken's pheromones and mind control",
          "ar": "محصّن من فيرومونات داكن والسيطرة على العقل"
        },
        {
          "en": "Tore off his own arm to get free",
          "ar": "اقتلع ذراعه بنفسه ليتحرّر"
        },
        {
          "en": "Dragged Hellsgaard with him into Limbo",
          "ar": "جرّ هيلسغارد معه إلى ليمبو"
        },
        {
          "en": "Hunted Daken across Tokyo for revenge",
          "ar": "طارد داكن في طوكيو طلبًا للثأر"
        },
        {
          "en": "Kept alive by pills every twelve hours",
          "ar": "يبقيه حيًّا دواء كل اثنتي عشرة ساعة"
        }
      ],
      "origin": {
        "en": "After Daken cut him to pieces, Morbius and the Legion of Monsters stitched Frank back together as a patchwork monster to fight the monster hunters. Elsa Bloodstone later made him human again with the Bloodstone.",
        "ar": "بعدما قطّعه داكن إربًا، خاطه موربيوس وفيلق الوحوش من جديد وحشًا من أشلاء ليقاتل صيّادي الوحوش. ثم أعادته إلسا بلودستون إنسانًا بحجر الدم."
      },
      "related": [
        {"id": "morbius", "kind": "ally"},
        {"id": "man-thing", "kind": "ally"},
        {"id": "werewolf-by-night", "kind": "ally"},
        {"id": "daken", "kind": "enemy"}
      ],
      "titles": [],
      "placement": {
        "below": "werewolf-by-night"
      }
    },
    {
      "slug": "fist-of-the-beast",
      "affiliation": ["The Hand"],
      "nameEn": "Punisher, Fist of the Beast",
      "nameAr": "المعاقب، قبضة الوحش",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/0/00/Punisher_Vol_13_1_Eastside_Comics_Exclusive_Virgin_Variant.jpg/revision/latest?cb=20220224234102",
      "species": "Enhanced human",
      "powers": [
        {
          "en": "Matched Ares in strength, hurt him with blows",
          "ar": "جارى آريس قوةً وآلمه بلكماته"
        },
        {
          "en": "Took a Banner Cannon blast and kept going",
          "ar": "تلقّى قذيفة مدفع بانر وواصل القتال"
        },
        {
          "en": "Hellfire blasts; its dagger killed Deathstrike",
          "ar": "نار الجحيم، وبخنجر مشحون بها قتل ديثسترايك"
        },
        {
          "en": "Heals fatal wounds; flies and walks on water",
          "ar": "يشفى من جراح قاتلة، ويطير ويمشي على الماء"
        },
        {
          "en": "Eyes of the Beast: sees evil done and to come",
          "ar": "عينا الوحش: يرى الشر الذي وقع والآتي"
        },
        {
          "en": "Killed Ares with bullets from an enchanted blade",
          "ar": "قتل آريس برصاص صُنع من خنجر مسحور"
        }
      ],
      "origin": {
        "en": "The Hand made Frank its leader, the Fist of the Beast, after he cut through their test, and brought his wife Maria back from the dead to keep him. The Beast's gifts came with the title.",
        "ar": "نصّبت جماعة اليد فرانك قائدًا لها، قبضة الوحش، بعدما شقّ طريقه في اختبارها، وأعادت زوجته ماريا من الموت لتُبقيه. ومع اللقب جاءت هبات الوحش."
      },
      "related": [
        {"id": "maria-castle", "kind": "love"},
        {"id": "ares", "kind": "enemy"},
        {"id": "daredevil", "kind": "enemy"},
        {"id": "doctor-strange", "kind": "enemy"},
        {"id": "captain-america", "kind": "enemy"},
        {"id": "moon-knight", "kind": "enemy"},
        {"id": "black-widow", "kind": "enemy"}
      ],
      "titles": [],
      "placement": {
        "below": "wong"
      }
    },
    {
      "slug": "kills-the-marvel-universe",
      "affiliation": [],
      "category": "villain",
      "nameEn": "Punisher Kills the Marvel Universe",
      "nameAr": "المعاقب يقتل عالم مارفل",
      "image": "/art/punisher-kills.jpg",
      "species": "Human",
      "powers": [
        {
          "en": "Kills heroes and villains one after another",
          "ar": "يقتل الأبطال والأشرار واحدًا تلو الآخر"
        },
        {
          "en": "Plans each death around a weakness",
          "ar": "يخطط لكل قتل حول نقطة ضعف"
        },
        {
          "en": "Used a nuclear missile on the Moon",
          "ar": "استخدم صاروخًا نوويًا على القمر"
        },
        {
          "en": "No powers, only weapons and patience",
          "ar": "بلا قدرات، سلاحه العتاد والصبر"
        }
      ],
      "origin": {
        "en": "In this 1995 story his family dies in the middle of a fight between the heroes and the Skrulls, not a mob shooting. Frank Castle decides that everyone with powers is to blame, and a rich backer pays him to work through the list.",
        "ar": "في هذه القصة الصادرة عام 1995 تموت عائلته وسط معركة بين الأبطال والسكرول، لا في إطلاق نار بين العصابات. فيقرر فرانك كاسل أن كل صاحب قدرات مذنب، ويموّله ثري ليُنهي القائمة."
      },
      "related": [
        {"id": "daredevil", "kind": "enemy"},
        {"id": "spider-man", "kind": "enemy"},
        {"id": "wolverine", "kind": "enemy"},
        {"id": "captain-america", "kind": "enemy"},
        {"id": "venom", "kind": "enemy"},
        {"id": "doctor-doom", "kind": "enemy"},
        {"id": "kingpin", "kind": "enemy"}
      ],
      "titles": [],
      "placement": {
        "below": "blade"
      }
    },
  ],
  "quicksilver": [
    {
      "slug": "son-of-m",
      "affiliation": [],
      "category": "antihero",
      "nameEn": "Quicksilver, Son of M",
      "nameAr": "كويك سيلفر، ابن إم",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/7/70/Son_of_M_Vol_1_2_Textless.jpg/revision/latest?cb=20080102044837",
      "species": "Mutate",
      "powers": [
        {
          "en": "Leaps an hour to twelve days into the future",
          "ar": "يقفز إلى المستقبل من ساعة حتى اثني عشر يومًا"
        },
        {
          "en": "Splits into any number of time-dupes",
          "ar": "ينقسم إلى نسخ زمنية منه بلا عدد"
        },
        {
          "en": "A touch restores lost powers, or floors a mutant",
          "ar": "لمسته تعيد القوى المفقودة أو تُسقط متحولًا"
        },
        {
          "en": "Stole the Terrigen Crystals from the future",
          "ar": "سرق بلورات التيريجين من المستقبل"
        },
        {
          "en": "Beat down his father, Magneto",
          "ar": "أوسع أباه ماغنيتو ضربًا"
        },
        {
          "en": "No speed, and ages faster with every jump",
          "ar": "بلا سرعة، ويشيخ أسرع مع كل قفزة"
        }
      ],
      "origin": {
        "en": "Left powerless by M-Day, Pietro broke into the Inhumans' sacred Terrigen cavern and threw himself into the mist. It gave him back time instead of speed.",
        "ar": "بعد أن جرّده يوم إم من قوته، اقتحم بييترو كهف التيريجين المقدس عند اللاإنسانيين وألقى بنفسه في الضباب، فأعاد إليه الزمن بدل السرعة."
      },
      "related": [
        {"id": "crystal", "kind": "love"},
        {"id": "scarlet-witch", "kind": "family"},
        {"id": "magneto", "kind": "family"},
        {"id": "black-bolt", "kind": "enemy"},
        {"id": "medusa", "kind": "enemy"},
        {"id": "gorgon", "kind": "enemy"}
      ],
      "titles": [],
      "placement": {
        "below": "thane"
      }
    },
    {
      "slug": "fox-films",
      "affiliation": [],
      "category": "hero",
      "nameEn": "Peter Maximoff (X-Men films)",
      "nameAr": "بيتر ماكسيموف (أفلام إكس مِن)",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/e/e1/Peter_Maximoff_%28Earth-10005%29_from_Dark_Phoenix_%28film%29_001.jpg/revision/latest?cb=20190607041249",
      "species": "Mutant",
      "powers": [
        {
          "en": "So fast the world stands still for him",
          "ar": "سريع حتى يتجمد العالم من حوله"
        },
        {
          "en": "Moves bullets aside with a fingertip",
          "ar": "يزيح الرصاص بطرف إصبعه"
        },
        {
          "en": "Emptied a school while it was exploding",
          "ar": "أخلى مدرسة وهي تنفجر"
        },
        {
          "en": "Shatters glass by shaking his hands",
          "ar": "يحطم الزجاج بهزّ يديه"
        },
        {
          "en": "Bored, constantly",
          "ar": "ضجِر على الدوام"
        }
      ],
      "origin": {
        "en": "A teenager in his mother's basement, with a wall of stolen snack cakes. The X-Men need someone broken out of the Pentagon, and he does it because it sounds like fun.",
        "ar": "مراهق في قبو بيت أمه أمام جدار من الحلوى المسروقة. يحتاج الإكس مِن إلى تهريب شخص من البنتاغون، فيفعلها لأنها تبدو مسلية."
      },
      "titles": [
        "x-men-days-of-future-past",
        "x-men-apocalypse",
        "x-men-dark-phoenix"
      ],
      "placement": {
        "below": "gabriel-ashlocke"
      },
      "related": [
        {
          "id": "magneto",
          "kind": "family"
        },
        {
          "id": "professor-x",
          "kind": "ally"
        },
        {
          "id": "wolverine",
          "kind": "ally"
        }
      ]
    },
    {
      "slug": "age-of-ultron",
      "affiliation": [],
      "category": "hero",
      "nameEn": "Pietro Maximoff (Age of Ultron)",
      "nameAr": "بيترو ماكسيموف (عصر ألترون)",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/1/18/Avengers_Age_of_Ultron_poster_010_Textless.jpg/revision/latest?cb=20150325212635",
      "species": "Enhanced human",
      "powers": [
        {
          "en": "A blur that knocks soldiers down",
          "ar": "طيف خاطف يطيح بالجنود"
        },
        {
          "en": "Reads a fight faster than it happens",
          "ar": "يقرأ القتال أسرع من وقوعه"
        },
        {
          "en": "Carries people out of a line of fire",
          "ar": "ينتشل الناس من مرمى النار"
        },
        {
          "en": "Runs himself breathless",
          "ar": "يركض حتى تنقطع أنفاسه"
        },
        {
          "en": "Can be hit, if he does not see it",
          "ar": "يمكن إصابته إن لم ينتبه"
        }
      ],
      "origin": {
        "en": "One of two orphans of Sokovia who let HYDRA experiment on them, because the shell that killed their parents had Tony Stark's name on it.",
        "ar": "أحد يتيمين من سوكوفيا سمحا لهايدرا بإجراء التجارب عليهما، لأن القذيفة التي قتلت والديهما كانت تحمل اسم توني ستارك."
      },
      "titles": [
        "avengers-age-of-ultron"
      ],
      "placement": {
        "below": "speed"
      },
      "related": [
        {
          "id": "scarlet-witch",
          "kind": "family"
        },
        {
          "id": "hawkeye",
          "kind": "ally"
        },
        {
          "id": "ultron",
          "kind": "enemy"
        }
      ]
    },
    {
      "slug": "ultimate",
      "affiliation": [],
      "category": "antihero",
      "nameEn": "Ultimate Quicksilver",
      "nameAr": "ألتيميت كويك سيلفر",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/8/8e/Pietro_Lensherr_%28Earth-1610%29_from_Marvel_War_of_Heroes_008.jpg/revision/latest?cb=20180411055712",
      "species": "Mutant",
      "powers": [
        {
          "en": "Runs at ten times the speed of sound",
          "ar": "يركض بعشرة أضعاف سرعة الصوت"
        },
        {
          "en": "Crosses America in minutes",
          "ar": "يعبر أمريكا في دقائق"
        },
        {
          "en": "The longer he runs, the faster he gets",
          "ar": "كلما طال ركضه زادت سرعته"
        },
        {
          "en": "A body that friction does not burn",
          "ar": "جسد لا يحرقه الاحتكاك"
        },
        {
          "en": "Cold, vain and very clever",
          "ar": "بارد ومغرور وشديد الذكاء"
        }
      ],
      "origin": {
        "en": "Magneto's son and the one who gave him up to the government. He joined the Ultimates and spent years waiting for his father to notice him.",
        "ar": "ابن ماغنيتو ومن سلّمه إلى الحكومة. انضم إلى الألتيميتس وقضى سنوات ينتظر أن يلتفت إليه أبوه."
      },
      "titles": [],
      "placement": {
        "below": "synch"
      },
      "related": [
        {
          "id": "scarlet-witch",
          "kind": "family"
        },
        {
          "id": "magneto",
          "kind": "enemy"
        }
      ]
    }
  ],
  "red-skull": [
    {
      "slug": "red-onslaught",
      "affiliation": [],
      "nameEn": "Red Onslaught",
      "nameAr": "أونسلوت الأحمر",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/9/97/Avengers_%26_X-Men_AXIS_Vol_1_1_Young_Guns_Variant_Textless.jpg/revision/latest?cb=20140915204905",
      "species": "Psychic entity",
      "powers": [
        {
          "en": "Xavier's telepathy and mind control, worldwide",
          "ar": "تخاطر إكزافييه وسيطرته على العقول، عالميًا"
        },
        {
          "en": "Spread hate across Earth: World War Hate",
          "ar": "نشر الكراهية في الأرض كلها: حرب الكراهية"
        },
        {
          "en": "Taps the astral plane to reshape matter",
          "ar": "يستمد من المستوى النجمي ليعيد تشكيل المادة"
        },
        {
          "en": "A giant psionic body, armour and tendrils",
          "ar": "جسد نفسي عملاق، بدرع ومجسّات"
        },
        {
          "en": "Ran two Stark Sentinels with his mind",
          "ar": "حرّك اثنين من سنتينلز ستارك بعقله"
        },
        {
          "en": "Took a spell by Doom and Wanda to stop",
          "ar": "لم توقفه إلا تعويذة دووم والساحرة القرمزية"
        }
      ],
      "origin": {
        "en": "A clone of the Red Skull grafted Professor X's brain onto his own to take his telepathy. When Magneto killed him, that stolen power broke loose as the Red Onslaught.",
        "ar": "زرع مستنسخ الجمجمة الحمراء دماغ بروفيسور إكس في دماغه ليستولي على تخاطره. وحين قتله ماغنيتو، انفلتت تلك القوة المسروقة في هيئة أونسلوت الأحمر."
      },
      "related": [
        {"id": "professor-x", "kind": "enemy"},
        {"id": "magneto", "kind": "enemy"},
        {"id": "iron-man", "kind": "enemy"},
        {"id": "scarlet-witch", "kind": "enemy"},
        {"id": "captain-america", "kind": "enemy"},
        {"id": "havok", "kind": "enemy"},
        {"id": "doctor-doom", "kind": "enemy"}
      ],
      "titles": [],
      "placement": {
        "below": "grandmaster"
      }
    },
    {
      "slug": "stonekeeper",
      "affiliation": ["Super-soldiers"],
      "nameEn": "Red Skull, Keeper of the Soul Stone",
      "nameAr": "الجمجمة الحمراء، حارس حجر الروح",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/2/22/Johann_Schmidt_%28Earth-199999%29_from_Avengers_Infinity_War_001.png/revision/latest?cb=20220205171943",
      "species": "Enhanced human",
      "powers": [
        {
          "en": "Bound to Vormir as the Soul Stone's guide",
          "ar": "مقيّد بفورمير دليلًا إلى حجر الروح"
        },
        {
          "en": "Knows every visitor's name and family",
          "ar": "يعرف اسم كل زائر وأهله"
        },
        {
          "en": "Knows the price: a soul for a soul",
          "ar": "يعرف الثمن: روح مقابل روح"
        },
        {
          "en": "Floats, untouched by cold or time",
          "ar": "يطفو، لا يمسّه برد ولا زمن"
        },
        {
          "en": "Cannot take the Stone he guards",
          "ar": "لا يستطيع أخذ الحجر الذي يحرسه"
        },
        {
          "en": "Guided Thanos, then Clint and Natasha",
          "ar": "أرشد ثانوس، ثم كلينت وناتاشا"
        }
      ],
      "origin": {
        "en": "When he touched the Tesseract in 1945 it flung him across the universe to Vormir, where he was made to guard a Stone he can never hold. He guided Thanos to it in Infinity War, and Clint and Natasha in Endgame.",
        "ar": "حين لمس التيسراكت عام 1945 قذفه عبر الكون إلى فورمير، وهناك صار حارسًا لحجر لا يستطيع أن يمسكه أبدًا. أرشد ثانوس إليه في «حرب اللانهاية»، ثم كلينت وناتاشا في «نهاية اللعبة»."
      },
      "related": [
        {"id": "arnim-zola", "kind": "ally"},
        {"id": "captain-america", "kind": "enemy"}
      ],
      "titles": [
        "avengers-infinity-war",
        "avengers-endgame"
      ],
      "placement": {
        "below": "rocket"
      }
    },
    {
      "slug": "cosmic-cube",
      "affiliation": ["HYDRA"],
      "nameEn": "Red Skull with the Cosmic Cube",
      "nameAr": "الجمجمة الحمراء والمكعب الكوني",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/d/d5/Bring_on_the_Bad_Guys_Red_Skull_Vol_1_1_Iconic_Variant.jpg/revision/latest?cb=20250816164016",
      "species": "Human",
      "powers": [
        {
          "en": "The Cosmic Cube bends reality to his wish",
          "ar": "المكعب الكوني يطوّع الواقع لرغبته"
        },
        {
          "en": "Conquered Earth in 1943, killed its heroes",
          "ar": "غزا الأرض عام 1943 وقتل أبطالها"
        },
        {
          "en": "Swapped bodies with Captain America",
          "ar": "تبادل الأجساد مع كابتن أمريكا"
        },
        {
          "en": "Made a living warrior out of an island's soil",
          "ar": "صنع محاربًا حيًا من تراب جزيرة"
        },
        {
          "en": "Teleports anyone, even to an alien world",
          "ar": "ينقل أي أحد في لحظة، حتى إلى عالم غريب"
        },
        {
          "en": "Loses it each time Cap knocks it loose",
          "ar": "يفقده كلما أسقطه كابتن أمريكا من يده"
        }
      ],
      "origin": {
        "en": "A.I.M. built the first Cosmic Cube, and the Red Skull stole it from them in his first fight with Captain America after the war. He has chased one, or built his own, ever since.",
        "ar": "صنعت منظمة «آيم» أول مكعب كوني، فسرقه الجمجمة الحمراء منها في أول مواجهة له مع كابتن أمريكا بعد الحرب. ومنذ ذلك الحين وهو يطارد مكعبًا، أو يصنع واحدًا لنفسه."
      },
      "related": [
        {"id": "captain-america", "kind": "enemy"},
        {"id": "falcon", "kind": "enemy"}
      ],
      "titles": [],
      "placement": {
        "below": "rachel-summers"
      }
    },
  ],
  "richard-rider": [
    {
      "slug": "human-rocket",
      "affiliation": [
        "Nova Corps",
        "Defenders"
      ],
      "nameEn": "Nova, the Human Rocket",
      "nameAr": "نوفا الصاروخ البشري",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/6/67/Nova_Vol_1_1_Textless.jpg/revision/latest?cb=20190724191730",
      "species": "Enhanced human",
      "powers": [
        {
          "en": "One Centurion's share of the Nova Force",
          "ar": "نصيب قائد واحد من قوة نوفا"
        },
        {
          "en": "Super strength and near invulnerability",
          "ar": "قوة خارقة وشبه حصانة من الأذى"
        },
        {
          "en": "Flies, in a sealed life-support suit",
          "ar": "يطير ببذلة مغلقة تمدّه بالهواء"
        },
        {
          "en": "A radio helmet that picks up trouble",
          "ar": "خوذة لاسلكية تلتقط أخبار المتاعب"
        },
        {
          "en": "Fought Zorr, who had destroyed Xandar",
          "ar": "واجه زور، مدمّر زاندار"
        },
        {
          "en": "Then the Condor, Powerhouse and the Sphinx",
          "ar": "ثم الكوندور وباورهاوس وأبا الهول"
        }
      ],
      "origin": {
        "en": "Rhomann Dey, the last Centurion of a Xandar destroyed by Zorr, beamed his power at random toward Earth before he died, and it found a schoolboy in Queens.",
        "ar": "قبل أن يموت، أرسل رومان داي، آخر قادة نوفا من زاندار التي دمّرها زور، قوته عشوائيًا نحو الأرض، فوقعت على تلميذ في كوينز."
      },
      "related": [
        {"id": "namorita", "kind": "love"},
        {"id": "rhomann-dey", "kind": "ally"},
        {"id": "speedball", "kind": "ally"},
        {"id": "spider-man", "kind": "ally"}
      ],
      "titles": [],
      "placement": {
        "below": "sam-alexander"
      }
    },
    {
      "slug": "zombie",
      "affiliation": [],
      "category": "villain",
      "nameEn": "Zombie Nova",
      "nameAr": "نوفا الزومبي",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/a/a9/Richard_Rider_%28Earth-2149%29_from_Marvel_Zombies_Vol_1_2_0001.jpg/revision/latest?cb=20191205050152",
      "species": "Enhanced human",
      "powers": [
        {
          "en": "Keeps his flight and his strength",
          "ar": "احتفظ بطيرانه وقوته"
        },
        {
          "en": "Feels no pain",
          "ar": "لا يشعر بالألم"
        },
        {
          "en": "His bite passes the hunger on",
          "ar": "عضّته تنقل الجوع"
        },
        {
          "en": "Rots, and does not heal",
          "ar": "يتعفن ولا يشفى"
        },
        {
          "en": "The hunger does the thinking",
          "ar": "الجوع هو من يفكر"
        }
      ],
      "origin": {
        "en": "Nova saw Spider-Man turn before almost anyone and got away. He fought beside Thor and joined Nick Fury's last stand, until Ms. Marvel bit him. Later he flew at the Silver Surfer with the rest of the horde (Marvel Zombies, 2005).",
        "ar": "رأى نوفا سبايدر مان بعد إصابته قبل غيره تقريبًا ونجا. قاتل إلى جانب ثور وانضم إلى آخر مقاومة قادها نيك فيوري، إلى أن عضّته مِس مارفل. ثم هاجم سيلفر سيرفر مع بقية القطيع (Marvel Zombies، 2005)."
      },
      "titles": [],
      "placement": {
        "below": "ronan"
      },
      "related": [
        {
          "id": "silver-surfer",
          "kind": "enemy"
        }
      ]
    },
  ],
  "rogue": [
    {
      "slug": "one-woman-army",
      "affiliation": ["X-Men"],
      "nameEn": "Rogue, One-Woman Army",
      "nameAr": "روغ، جيش في امرأة واحدة",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/d/d1/X-Treme_X-Men_Vol_1_14_Textless.jpg/revision/latest?cb=20081116053945",
      "species": "Mutant",
      "powers": [
        {
          "en": "Calls up any power she ever absorbed",
          "ar": "تستدعي أي قدرة امتصتها في حياتها"
        },
        {
          "en": "Uses many of them at the same time",
          "ar": "تستخدم عددًا منها في الوقت نفسه"
        },
        {
          "en": "Ms. Marvel's flight and 50-100 tons stay on",
          "ar": "طيران مِس مارفل وقوة 50 إلى 100 طن دائمان"
        },
        {
          "en": "Claws, steel skin, optic blasts on call",
          "ar": "مخالب وجلد فولاذي وأشعة بصرية عند الطلب"
        },
        {
          "en": "Fought Vargas with Psylocke's powers",
          "ar": "واجهت فارغاس بقدرات سايلوك"
        }
      ],
      "origin": {
        "en": "Rogue's old absorbed powers began coming back on their own; during an invasion from another dimension, Sage jump-started her mutation so she could control all of them at once.",
        "ar": "بدأت القدرات التي امتصتها روغ قديمًا تعود إليها من تلقاء نفسها، وخلال غزو من بُعد آخر سرّعت سيج طفرتها فصارت تتحكم بها كلها معًا."
      },
      "related": [
        {"id": "gambit", "kind": "love"},
        {"id": "sage", "kind": "ally"},
        {"id": "storm", "kind": "ally"},
        {"id": "bishop", "kind": "ally"}
      ],
      "titles": [],
      "placement": {
        "below": "sam-alexander"
      }
    },
    {
      "slug": "wonder-man-powers",
      "affiliation": [
        "X-Men",
        "Avengers",
        "Avengers Unity Division"
      ],
      "nameEn": "Rogue, with Wonder Man's Powers",
      "nameAr": "روغ بقوى وندر مان",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/2/25/Rogue_%28Anna_Marie%29_%28Earth-616%29_from_Uncanny_Avengers_Vol_3_9_001.jpg/revision/latest?cb=20160521231906",
      "species": "Mutant",
      "powers": [
        {
          "en": "Kept Wonder Man's ionic powers for years",
          "ar": "احتفظت بقوى وندر مان الأيونية سنوات"
        },
        {
          "en": "Class 100 strength: over 100 tons",
          "ar": "قوة من الفئة 100: أكثر من 100 طن"
        },
        {
          "en": "Flight, and an ionic body hard to hurt",
          "ar": "تطير، وجسدها الأيوني عصيّ على الأذى"
        },
        {
          "en": "Took almost every Avenger's and X-Man's power",
          "ar": "امتصت قوى معظم المنتقمين والمتحولين معًا"
        },
        {
          "en": "With it, kept a Celestial's foot off Earth",
          "ar": "وبها منعت قدم سيليستيال من سحق الأرض"
        },
        {
          "en": "Lost her control: no safe touch again",
          "ar": "فقدت سيطرتها: لا لمسة آمنة بعد اليوم"
        }
      ],
      "origin": {
        "en": "To stop the Celestial Exitar from crushing Earth, Rogue absorbed almost every Avenger and X-Man at once; when the Scarlet Witch sent the powers back, Wonder Man's ionic power and essence stayed inside her.",
        "ar": "لتمنع السيليستيال إكزيتار من سحق الأرض، امتصت روغ قوى معظم المنتقمين والمتحولين دفعة واحدة، وحين أعادت الساحرة القرمزية القوى إلى أصحابها بقيت قوة وندر مان الأيونية وجوهره في داخلها."
      },
      "related": [
        {"id": "wonder-man", "kind": "ally"},
        {"id": "scarlet-witch", "kind": "ally"},
        {"id": "havok", "kind": "ally"},
        {"id": "captain-america", "kind": "ally"},
        {"id": "exitar", "kind": "enemy"}
      ],
      "titles": [],
      "placement": {
        "below": "stryfe"
      }
    },
    {
      "slug": "brotherhood",
      "affiliation": [
        "Brotherhood"
      ],
      "category": "villain",
      "nameEn": "Rogue (Brotherhood)",
      "nameAr": "روغ (الأخوية)",
      "image": "/art/rogue-brotherhood.jpg",
      "species": "Mutant",
      "powers": [
        {
          "en": "Ms. Marvel's strength and flight, for good",
          "ar": "قوة مِس مارفل وطيرانها إلى الأبد"
        },
        {
          "en": "Takes powers and memories by touch",
          "ar": "تأخذ القدرات والذكريات باللمس"
        },
        {
          "en": "Dropped Captain America and Thor",
          "ar": "أسقطت كابتن أمريكا وثور"
        },
        {
          "en": "Cannot control what she takes",
          "ar": "لا تتحكم فيما تأخذه"
        }
      ],
      "origin": {
        "en": "This is how readers first met her, in 1981: a villain raised by Mystique and Destiny. She attacks Ms. Marvel, holds on too long, and keeps her powers and her voice. The noise in her head is what later sends her to Xavier for help.",
        "ar": "هكذا عرفها القراء أول مرة عام 1981: شريرة ربّتها ميستيك وديستني. هاجمت مِس مارفل وأطالت التمسك بها، فبقيت معها قواها وصوتها. والضجيج في رأسها هو ما دفعها لاحقًا إلى طلب المساعدة من إكزافييه."
      },
      "related": [
        {"id": "mystique", "kind": "family"},
        {"id": "destiny", "kind": "family"},
        {"id": "avalanche", "kind": "ally"},
        {"id": "pyro", "kind": "ally"},
        {"id": "blob", "kind": "ally"},
        {"id": "captain-marvel", "kind": "enemy"}
      ],
      "titles": [],
      "placement": {
        "below": "rogue"
      }
    },
  ],
  /* The three things later writers said he had been all along, and what he grew
     into. The base record is the being of 1984, above every abstract. */
  "phil-coulson": [
    {
      "slug": "sarge",
      "affiliation": [],
      "category": "villain",
      "nameEn": "Sarge",
      "nameAr": "سارج",
      "image": "/art/coulson-sarge.jpg",
      "species": "Alien",
      "powers": [
        {
          "en": "Takes wounds that should kill him",
          "ar": "يتحمل جراحًا كان يجب أن تقتله"
        },
        {
          "en": "Leads a crew that hops between planets",
          "ar": "يقود طاقمًا يتنقل بين الكواكب"
        },
        {
          "en": "Fights with a sword of his own making",
          "ar": "يقاتل بسيف من صنعه"
        },
        {
          "en": "Has Coulson's face and none of his kindness",
          "ar": "له وجه كولسون وليس فيه شيء من طيبته"
        }
      ],
      "origin": {
        "en": "In the sixth season of Agents of S.H.I.E.L.D. a man walks out of a wall with Phil Coulson's face, a truck full of weapons and no idea who Coulson was. He is hunting something, and he does not care which planets are lost on the way.",
        "ar": "في الموسم السادس من عملاء شيلد يخرج من الجدار رجل له وجه فيل كولسون، ومعه شاحنة مليئة بالأسلحة، ولا يعرف من كان كولسون. إنه يطارد شيئًا ما، ولا يهمه كم كوكبًا يضيع في الطريق."
      },
      "related": [
        {"id": "phil-coulson", "kind": "variant"},
        {"id": "quake", "kind": "enemy"}
      ],
      "titles": [
        "agents-of-shield"
      ],
      "placement": {
        "below": "swordsman"
      }
    },
  ],
  "wonder-man": [
    {
      "slug": "masters-of-evil",
      "affiliation": [],
      "category": "villain",
      "nameEn": "Wonder Man (Masters of Evil)",
      "nameAr": "وندر مان (أسياد الشر)",
      "image": "/art/wonder-man-masters.jpg",
      "species": "Human mutate",
      "powers": [
        {
          "en": "Ionic strength from Baron Zemo's rays",
          "ar": "قوة أيونية من أشعة البارون زيمو"
        },
        {
          "en": "Traded blows with Thor and Iron Man",
          "ar": "تبادل الضربات مع ثور والرجل الحديدي"
        },
        {
          "en": "Skin that weapons do not mark",
          "ar": "جلد لا تترك فيه الأسلحة أثرًا"
        },
        {
          "en": "Will die in days without the antidote",
          "ar": "سيموت خلال أيام من دون الترياق"
        }
      ],
      "origin": {
        "en": "Simon Williams first appears in 1964 as a trap. Ruined by Stark's company and out on bail, he lets Baron Zemo give him powers and joins the Avengers to betray them. When the moment comes, he has to decide who he would rather be.",
        "ar": "ظهر سايمون ويليامز أول مرة عام 1964 فخًّا. أفلس بسبب شركة ستارك وخرج بكفالة، فترك البارون زيمو يمنحه القوة، وانضم إلى المنتقمين ليخونهم. وحين تأتي اللحظة عليه أن يقرر من يريد أن يكون."
      },
      "related": [
        {"id": "grim-reaper", "kind": "family"},
        {"id": "heinrich-zemo", "kind": "ally"},
        {"id": "enchantress", "kind": "ally"},
        {"id": "skurge", "kind": "ally"},
        {"id": "iron-man", "kind": "enemy"},
        {"id": "captain-america", "kind": "enemy"},
        {"id": "wasp", "kind": "enemy"}
      ],
      "titles": [],
      "placement": {
        "below": "the-thing"
      }
    },
  ],
  "molecule-man": [
    {
      "slug": "first-villain",
      "affiliation": [],
      "category": "villain",
      "nameEn": "Molecule Man (First Appearance)",
      "nameAr": "رجل الجزيئات (الظهور الأول)",
      "image": "/art/molecule-man-first.jpg",
      "species": "Human mutate",
      "powers": [
        {
          "en": "Rearranges anything that is not alive",
          "ar": "يعيد ترتيب كل ما ليس حيًا"
        },
        {
          "en": "Lifted a building over New York",
          "ar": "رفع مبنى فوق نيويورك"
        },
        {
          "en": "Needs a wand to focus",
          "ar": "يحتاج إلى عصا ليركّز قوته"
        },
        {
          "en": "Believes he cannot touch living things",
          "ar": "يعتقد أنه عاجز عن المساس بالأحياء"
        }
      ],
      "origin": {
        "en": "In 1963 Owen Reece was a bitter lab worker who could suddenly move matter, and he used it to try to take New York. The limits were all in his own head: a wand he did not need, and a rule that living things were beyond him.",
        "ar": "كان أوين ريس عام 1963 عامل مختبر ناقمًا صار فجأة قادرًا على تحريك المادة، فحاول أن يستولي بها على نيويورك. وكانت حدوده كلها في رأسه: عصا لا يحتاج إليها، وقاعدة تقول إن الأحياء خارج قدرته."
      },
      "related": [
        {"id": "mister-fantastic", "kind": "enemy"},
        {"id": "invisible-woman", "kind": "enemy"},
        {"id": "human-torch", "kind": "enemy"},
        {"id": "the-thing", "kind": "enemy"},
        {"id": "the-watcher", "kind": "enemy"}
      ],
      "titles": [],
      "placement": {
        "below": "annihilus"
      }
    },
    {
      "slug": "kosmos",
      "existing": "kosmos"
    },
  ],
  "cosmic-cube": [
    {
      "slug": "tesseract",
      "affiliation": [
        "Cosmic entities"
      ],
      "category": "supporting",
      "nameEn": "The Tesseract",
      "nameAr": "التيسراكت",
      "image": "/art/tesseract.jpg",
      "species": "Artifact",
      "powers": [
        {
          "en": "Holds the Space Stone inside it",
          "ar": "يحوي حجر الفضاء في داخله"
        },
        {
          "en": "Opens doors to the far side of the universe",
          "ar": "يفتح أبوابًا إلى أقصى الكون"
        },
        {
          "en": "Powers weapons that turn people to nothing",
          "ar": "يشغّل أسلحة تحوّل الناس إلى عدم"
        },
        {
          "en": "Burns anyone who is not fit to hold it",
          "ar": "يحرق من لا يقدر على حمله"
        }
      ],
      "origin": {
        "en": "The films' version of the Cosmic Cube. It does not grant wishes: it is a case around one Infinity Stone, and it moves things through space. Red Skull builds an army on it, S.H.I.E.L.D. studies it, and Loki uses it to let an invasion in.",
        "ar": "نسخة الأفلام من المكعب الكوني. لا يحقق الأمنيات، بل هو غلاف حول أحد أحجار اللانهاية، وينقل الأشياء عبر الفضاء. بنى الجمجمة الحمراء عليه جيشًا، ودرسته شيلد، واستعمله لوكي ليُدخل غزوًا إلى الأرض."
      },
      "related": [
        {"id": "red-skull", "kind": "enemy"}
      ],
      "titles": [
        "captain-america-the-first-avenger",
        "thor",
        "the-avengers",
        "captain-marvel",
        "avengers-infinity-war",
        "avengers-endgame",
        "loki-s1",
        "what-if-s1"
      ],
      "placement": {
        "below": "starbrand"
      }
    },
    {
      "slug": "kubik",
      "existing": "kubik"
    },
    {
      "slug": "kosmos",
      "existing": "kosmos"
    },
    {
      "slug": "shaper-of-worlds",
      "existing": "shaper-of-worlds"
    },
    {
      "slug": "kobik",
      "affiliation": [
        "Cosmic entities"
      ],
      "category": "supporting",
      "nameEn": "Kobik",
      "nameAr": "كوبِك",
      "image": "/art/kobik.jpg",
      "species": "Cosmic Being",
      "powers": [
        {
          "en": "Rewrites people, places and history",
          "ar": "تعيد كتابة الناس والأماكن والتاريخ"
        },
        {
          "en": "Brings the dead back",
          "ar": "تعيد الموتى إلى الحياة"
        },
        {
          "en": "Is in two places at once",
          "ar": "توجد في مكانين معًا"
        },
        {
          "en": "Made of shards from many broken Cubes",
          "ar": "مكوّنة من شظايا مكعبات كثيرة محطمة"
        },
        {
          "en": "Has the mind of a small child",
          "ar": "لها عقل طفلة صغيرة"
        }
      ],
      "origin": {
        "en": "S.H.I.E.L.D. gathered the pieces of several broken Cosmic Cubes, and they woke up as a little girl. She builds a perfect town because she is asked to. One of her pieces had belonged to the Red Skull, and he knew how to talk to a child.",
        "ar": "جمعت شيلد قطعًا من عدة مكعبات كونية محطمة، فاستيقظت على هيئة طفلة صغيرة. تبني بلدة مثالية لأنهم طلبوا منها ذلك. وكانت إحدى قطعها ملكًا للجمجمة الحمراء، وكان يعرف كيف يخاطب طفلة."
      },
      "related": [
        {"id": "red-skull", "kind": "ally"},
        {"id": "captain-america", "kind": "ally"},
        {"id": "winter-soldier", "kind": "ally"},
        {"id": "erik-selvig", "kind": "ally"}
      ],
      "titles": [],
      "placement": {
        "below": "cosmic-cube"
      }
    },
  ],
  "the-beyonder": [
    {
      "slug": "child-unit",
      "affiliation": ["Cosmic entities"],
      "nameEn": "Child Beyonder",
      "nameAr": "البِيونْدر الطفل",
      "image": "/art/beyonder-child.jpg",
      "species": "Cosmic Being",
      "powers": [
        { "en": "One unborn child of the Beyonders' race", "ar": "طفل لم يكتمل نموه من جنس ما وراء" },
        { "en": "Still made a planet and erased a galaxy", "ar": "ومع ذلك صنع كوكبًا ومحا مجرة" },
        { "en": "Took Death out of existence for a while", "ar": "أزال الموت من الوجود لبعض الوقت" },
        { "en": "His energy became a universe of its own", "ar": "صارت طاقته كونًا قائمًا بذاته" },
        { "en": "Far weaker than he believed", "ar": "أضعف بكثير مما كان يظن" }
      ],
      "origin": {
        "en": "New Avengers #30 changed what the Beyonder was. His race had put him in a small universe to grow, and the accident that made the Molecule Man broke it open too early. Everything he did to Earth was a damaged child finding out that other people exist.",
        "ar": "غيّر العدد 30 من «المنتقمون الجدد» حقيقة البِيونْدر. وضعه جنسه في كون صغير لينمو فيه، لكن الحادث الذي صنع رجل الجزيئات شقّ ذلك الكون قبل أوانه. وكل ما فعله بالأرض كان طفلًا متضررًا يكتشف أن في الوجود غيره."
      },
      "related": [
        {"id": "the-beyonders", "kind": "family"},
        {"id": "molecule-man", "kind": "enemy"}
      ],
      "titles": [],
      "placement": { "below": "death" }
    },
    {
      "slug": "grown",
      "affiliation": ["Cosmic entities"],
      "nameEn": "The Grown Beyonder",
      "nameAr": "البِيونْدر البالغ",
      "image": "/art/beyonder-grown.jpg",
      "species": "Cosmic Being",
      "powers": [
        { "en": "A full Beyonder, above the abstracts", "ar": "بِيونْدر مكتمل يعلو على الكيانات المجرّدة" },
        { "en": "Lives outside the multiverse", "ar": "يعيش خارج الأكوان المتعددة" },
        { "en": "Turned four other Beyonders into crystal", "ar": "حوّل أربعة من بني جنسه إلى بلورات" },
        { "en": "Tore his way out of the House of Ideas", "ar": "شقّ طريقه إلى خارج بيت الأفكار" },
        { "en": "Would still lose to the pure Phoenix", "ar": "وما زال يخسر أمام العنقاء في أنقى صورها" }
      ],
      "origin": {
        "en": "Being a Cosmic Cube, then a woman called Kosmos, then a mortal, repaired what had gone wrong with him. In Defenders: Beyond he is an adult among his own kind, a little broken still, and quite sure that he is The Beyonder and not just another one.",
        "ar": "صار مكعبًا كونيًا ثم امرأة اسمها كوزموس ثم كائنًا فانيًا، فأصلح ذلك ما فسد فيه. وفي «المدافعون: ما وراء» هو بالغ بين بني جنسه، ما زال فيه شيء مكسور، وواثق تمامًا أنه البِيونْدر لا مجرد واحد منهم."
      },
      "related": [
        {"id": "the-beyonders", "kind": "family"},
        {"id": "doctor-strange", "kind": "ally"},
        {"id": "blue-marvel", "kind": "ally"},
        {"id": "america-chavez", "kind": "ally"},
        {"id": "tigra", "kind": "ally"},
        {"id": "loki", "kind": "ally"}
      ],
      "titles": [],
      "placement": { "below": "first-firmament" }
    },
    { "slug": "kosmos", "existing": "kosmos" },
    {
      "slug": "inhuman",
      "affiliation": [],
      "nameEn": "Inhuman Beyonder",
      "nameAr": "البِيونْدر الإنهيومان",
      "image": "/art/beyonder-inhuman.jpg",
      "species": "Inhuman",
      "powers": [
        { "en": "A mutant who also went through the Mists", "ar": "متحوّل مرّ أيضًا بضباب التيريجين" },
        { "en": "Warps reality around himself", "ar": "يلوي الواقع من حوله" },
        { "en": "Built a whole Manhattan on an asteroid", "ar": "بنى مانهاتن كاملة على كويكب" },
        { "en": "Fills it with people who are not real", "ar": "ويملؤها بأناس غير حقيقيين" },
        { "en": "Obeys Black Bolt, his king", "ar": "يطيع بلاك بولت لأنه ملكه" }
      ],
      "origin": {
        "en": "In New Avengers: Illuminati, Charles Xavier looks into the Beyonder's mind and decides that he is one of Black Bolt's own people, a mutant Inhuman whose power had no limit he could find. Black Bolt told him to leave, and he did. A later writer called this one a construct.",
        "ar": "في «المنتقمون الجدد: المستنيرون» ينظر تشارلز إكزافييه في عقل البِيونْدر ويستنتج أنه من رعايا بلاك بولت، إنهيومان متحوّل لم يجد لقوته حدًا. أمره بلاك بولت بالرحيل فرحل. وقال كاتب لاحق إن هذا لم يكن سوى نسخة مصنوعة."
      },
      "related": [{"id": "professor-x", "kind": "enemy"}, {"id": "black-bolt", "kind": "enemy"}, {"id": "mister-fantastic", "kind": "enemy"}, {"id": "doctor-strange", "kind": "enemy"}, {"id": "namor", "kind": "enemy"}],
      "titles": [],
      "placement": { "below": "onslaught" }
    }
  ],
  "scarlet-witch": [
    {
      "slug": "house-of-m",
      "affiliation": ["Magic"],
      "nameEn": "House of M Scarlet Witch",
      "nameAr": "الساحرة القرمزية في «بيت إم»",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/7/71/House_of_M_Vol_1_1_Quesada_Variant_Textless.jpg/revision/latest?cb=20240712030141",
      "species": "Mutant",
      "powers": [
        {
          "en": "Remade the entire world around a wish",
          "ar": "أعادت تشكيل العالم كله حول أمنية واحدة"
        },
        {
          "en": "Tore the walls between realities",
          "ar": "مزّقت الجدران بين العوالم"
        },
        {
          "en": "Rewrote every memory on Earth to match",
          "ar": "أعادت كتابة كل ذاكرة على الأرض لتطابقها"
        },
        {
          "en": "Three words stripped millions of mutants",
          "ar": "ثلاث كلمات جرّدت ملايين المتحولين من قواهم"
        },
        {
          "en": "Gave every hero the life they wanted most",
          "ar": "منحت كل بطل الحياة التي تمنّاها"
        },
        {
          "en": "Gave her lost sons a world to live in",
          "ar": "منحت ولديها الضائعين عالمًا يعيشان فيه"
        }
      ],
      "origin": {
        "en": "Grieving, and blamed for breaking the Avengers apart, Wanda rewrote the world into one where mutants ruled and everyone had what they wanted. She did it with the Life Force, a power Doctor Doom had helped her reach. When it fell apart she said three words, and almost every mutant on Earth lost their powers.",
        "ar": "حين أثقلها الحزن ولامها الجميع على تمزيق المنتقمين، أعادت واندا كتابة العالم ليحكمه المتحولون وينال فيه كل واحد ما يريد. فعلت ذلك بقوة الحياة التي ساعدها دكتور دووم على بلوغها. وحين انهار كل شيء قالت ثلاث كلمات، ففقد معظم متحولي الأرض قواهم."
      },
      "related": [
        {"id": "vision", "kind": "love"},
        {"id": "magneto", "kind": "family"},
        {"id": "quicksilver", "kind": "family"},
        {"id": "wiccan", "kind": "family"},
        {"id": "speed", "kind": "family"},
        {"id": "doctor-strange", "kind": "enemy"},
        {"id": "wolverine", "kind": "enemy"},
        {"id": "emma-frost", "kind": "enemy"}
      ],
      "titles": [],
      "placement": {
        "below": "mad-jim-jaspers"
      }
    },
    {
      "slug": "darkhold",
      "affiliation": ["Magic"],
      "category": "villain",
      "nameEn": "Darkhold Scarlet Witch",
      "nameAr": "ساحرة الداركهولد",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/c/c8/Wanda_Maximoff_%28Earth-199999%29_from_Doctor_Strange_in_the_Multiverse_of_Madness_Promo_001.jpg/revision/latest?cb=20220504145159",
      "species": "Witch",
      "powers": [
        {
          "en": "Dreamwalks into her selves in other worlds",
          "ar": "تسير في الأحلام إلى نسخها في عوالم أخرى"
        },
        {
          "en": "Killed the Illuminati of Earth-838 alone",
          "ar": "قتلت إلوميناتي الأرض 838 وحدها"
        },
        {
          "en": "Held a whole town inside her Hex",
          "ar": "حبست بلدة كاملة داخل حاجزها السحري"
        },
        {
          "en": "Turned Agatha's own runes against her",
          "ar": "قلبت رونات أغاثا عليها"
        },
        {
          "en": "Broke through every defence of Kamar-Taj",
          "ar": "اخترقت كل دفاعات كامار تاج"
        }
      ],
      "origin": {
        "en": "In Westview Wanda learned she was the Scarlet Witch of prophecy and took the Darkhold from Agatha. Reading it, she went looking for her sons across the multiverse and left a lot of bodies behind.",
        "ar": "في ويستفيو عرفت واندا أنها الساحرة القرمزية التي تحدّثت عنها النبوءة، وأخذت الداركهولد من أغاثا. ومع قراءته راحت تبحث عن ولديها عبر الأكوان المتعددة، وتركت خلفها جثثًا كثيرة."
      },
      "related": [{"id": "vision", "kind": "love"},{"id": "wiccan", "kind": "family"},{"id": "speed", "kind": "family"},{"id": "agatha-harkness", "kind": "enemy"},{"id": "doctor-strange", "kind": "enemy"},{"id": "america-chavez", "kind": "enemy"},{"id": "wong", "kind": "enemy"},{"id": "quicksilver", "kind": "family"}],
      "titles": [
        "wandavision-s1",
        "doctor-strange-in-the-multiverse-of-madness"
      ],
      "placement": {
        "above": "legion"
      }
    },
    {
      "slug": "red-queen",
      "category": "villain",
      "nameEn": "The Red Queen",
      "nameAr": "الملكة الحمراء",
      "image": "https://static.wikia.nocookie.net/marvelcinematicuniverse/images/b/b1/Red_Queen_Infobox.png/revision/latest?cb=20261026122505",
      "species": "Mutant",
      "powers": [
        {
          "en": "Chaos magic with a zombie's hunger",
          "ar": "سحر الفوضى مع جوع الزومبي"
        },
        {
          "en": "Took the power of the Infinity Stones",
          "ar": "استولت على قوة أحجار اللانهاية"
        },
        {
          "en": "Traps minds inside a false world",
          "ar": "تحبس العقول في عالم زائف"
        },
        {
          "en": "Commands an army of the dead",
          "ar": "تقود جيشًا من الموتى"
        },
        {
          "en": "Telekinesis",
          "ar": "التحريك الذهني"
        }
      ],
      "origin": {
        "en": "Vision could not bring himself to kill his infected Wanda, so he kept her locked up and fed her. She got out. Years later she rules the dead with her mind clear again. She tears the power of the Stones out of Hulk's chest and tells Kamala Khan that the world is healed.",
        "ar": "لم يستطع فيجن أن يقتل واندا المصابة، فحبسها وأطعمها. ثم خرجت. وبعد سنوات صارت تحكم الموتى وقد عاد إليها صفاء عقلها. تنتزع قوة الأحجار من صدر هالك، وتقول لكامالا خان إن العالم قد شُفي."
      },
      "titles": [
        "what-if-s1",
        "marvel-zombies-s1"
      ],
      "placement": {
        "below": "korvac"
      },
      "affiliation": [
        "Kind: Zombie"
      ],
      "related": [
        {
          "id": "hulk",
          "kind": "enemy"
        },
        {
          "id": "ms-marvel",
          "kind": "enemy"
        },
        {
          "id": "vision",
          "kind": "enemy"
        },
        {
          "id": "blade",
          "kind": "enemy"
        }
      ]
    },
  ],
  "sentry": [
    {
      "slug": "the-void",
      "affiliation": ["Super-soldiers"],
      "category": "villain",
      "nameEn": "The Void",
      "nameAr": "الفراغ",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/a/ac/Void_%28Dark_Sentry%29_%28Earth-616%29_from_Sentry_Vol_5_3_cover_detail.jpg/revision/latest?cb=20260422102048",
      "species": "Enhanced human",
      "powers": [
        {
          "en": "The Sentry's full power, turned to harm",
          "ar": "قوة الحارس كاملة، موجّهة للأذى"
        },
        {
          "en": "Trapped the Avengers in a shroud of black matter",
          "ar": "حبس المنتقمين في كفن من مادة سوداء"
        },
        {
          "en": "Broke the Hulk's bones with his hands",
          "ar": "حطّم عظام هالك بيديه"
        },
        {
          "en": "Whole teams of heroes barely slowed him",
          "ar": "فرق كاملة من الأبطال بالكاد أبطأته"
        },
        {
          "en": "Called himself a match for Galactus",
          "ar": "عدّ نفسه ندًّا لجالاكتوس"
        },
        {
          "en": "Stopped only when the world forgot him",
          "ar": "لم يتوقف إلا حين نسيه العالم"
        }
      ],
      "origin": {
        "en": "Every bit of good the Sentry does, the Void balances with harm, because they are the same man, Robert Reynolds, and his mind cannot hold both. On screen, Bob's darkness finally came out and covered New York.",
        "ar": "كل خير يفعله الحارس يقابله الفراغ بأذى مماثل، لأنهما الرجل نفسه، روبرت رينولدز، وعقله لا يتّسع للاثنين معًا. وعلى الشاشة خرج ظلام بوب أخيرًا وغطّى نيويورك."
      },
      "related": [
        {"id": "yelena-belova", "kind": "enemy"},
        {"id": "doctor-strange", "kind": "enemy"}
      ],
      "titles": [
        "thunderbolts"
      ],
      "placement": {
        "below": "jamie-braddock"
      }
    },
    {
      "slug": "void-sentry",
      "affiliation": ["Super-soldiers"],
      "category": "villain",
      "nameEn": "Void Sentry",
      "nameAr": "الحارس الفراغ",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/d/d7/Void_%28Dark_Sentry%29_%28Earth-616%29_from_Siege_Vol_1_3_002.jpg/revision/latest?cb=20210712174204",
      "species": "Enhanced human",
      "powers": [
        {
          "en": "Brought down Asgard by breaking its base",
          "ar": "أسقط أسغارد بتحطيم قاعدتها"
        },
        {
          "en": "Disintegrated Loki with one tentacle",
          "ar": "فتّت لوكي بمجسّ واحد"
        },
        {
          "en": "Rebuilt himself and beat the Molecule Man",
          "ar": "أعاد تكوين نفسه وهزم رجل الجزيئات"
        },
        {
          "en": "Took on every hero at Asgard at once",
          "ar": "واجه كل الأبطال في أسغارد دفعة واحدة"
        },
        {
          "en": "A tentacled giant of living shadow",
          "ar": "عملاق من الظل الحيّ ذو مجسّات"
        },
        {
          "en": "Only Thor's lightning finally ended him",
          "ar": "لم ينهه في النهاية إلا برق ثور"
        }
      ],
      "origin": {
        "en": "Under Norman Osborn the Sentry was fed drugs and lies until the Void took him over completely. At the Siege of Asgard the two became one monster, and Robert begged Thor to kill him.",
        "ar": "تحت إمرة نورمان أوزبورن غُذّي الحارس بالعقاقير والأكاذيب حتى استولى عليه الفراغ تمامًا. وفي حصار أسغارد صار الاثنان وحشًا واحدًا، فتوسّل روبرت إلى ثور أن يقتله."
      },
      "related": [
        {"id": "green-goblin", "kind": "ally"},
        {"id": "ares", "kind": "enemy"},
        {"id": "thor", "kind": "enemy"},
        {"id": "loki", "kind": "enemy"}
      ],
      "titles": [],
      "placement": {
        "above": "captain-universe"
      }
    },
    {
      "slug": "merged",
      "affiliation": ["Super-soldiers"],
      "category": "antihero",
      "nameEn": "Sentry, merged with the Void",
      "nameAr": "الحارس المندمج بالفراغ",
      "image": "/art/sentry-merged.jpg",
      "species": "Enhanced human",
      "powers": [
        {
          "en": "The Sentry and the Void as one, at full power",
          "ar": "الحارس والفراغ واحد، بكامل قوتيهما"
        },
        {
          "en": "Knocked Thor and the Avengers aside with ease",
          "ar": "أزاح ثور والمنتقمين بسهولة"
        },
        {
          "en": "Killed a Celestial that Knull controlled",
          "ar": "قتل سماويًا كان نال يسيطر عليه"
        },
        {
          "en": "Warped a whole town without meaning to",
          "ar": "غيّر واقع بلدة كاملة دون قصد"
        },
        {
          "en": "Crushed a man with the same serum in him",
          "ar": "سحق رجلًا في دمه المصل نفسه"
        },
        {
          "en": "Knull still tore him in half",
          "ar": "ومع ذلك شطره نال نصفين"
        }
      ],
      "origin": {
        "en": "In 2018 Bob Reynolds stopped fighting his other half. When his old sidekick tried to take his place, he snapped, and the Sentry and the Void became one man. Even Reed Richards could not part them in our universe.",
        "ar": "في عام 2018 كفّ بوب رينولدز عن مقاتلة نصفه الآخر. حين حاول مساعده القديم أن يحل محله انهار، وصار الحارس والفراغ رجلًا واحدًا. وحتى ريد ريتشاردز عجز عن فصلهما في كوننا."
      },
      "related": [
        {"id": "iron-man", "kind": "enemy"}
      ],
      "titles": [],
      "placement": {
        "below": "ziran"
      }
    },
    {
      "slug": "void-victorious",
      "affiliation": [],
      "category": "villain",
      "nameEn": "The Void Who Won",
      "nameAr": "الفراغ المنتصر",
      "image": "/art/sentry-void-won.jpg",
      "species": "Enhanced human",
      "powers": [
        {
          "en": "Killed every living thing on Earth",
          "ar": "قتل كل حي على الأرض"
        },
        {
          "en": "Destroyed the Moon, with its Watcher on it",
          "ar": "دمّر القمر ومعه المراقب الذي يسكنه"
        },
        {
          "en": "Killed Thor, Doom, Magneto and all the rest",
          "ar": "قتل ثور ودووم وماغنيتو وكل الباقين"
        },
        {
          "en": "Went on to the rest of the universe",
          "ar": "ثم مضى إلى بقية الكون"
        },
        {
          "en": "The Void in full control, no Robert left",
          "ar": "الفراغ مسيطر تمامًا، ولا أثر لروبرت"
        }
      ],
      "origin": {
        "en": "What if Norman Osborn had won at Asgard? Loki and Doctor Doom showed the Sentry who had really killed his wife, hoping he would turn on Osborn. He gave himself to the Void instead, and nobody on Earth lived to regret it.",
        "ar": "ماذا لو انتصر نورمان أوزبورن في أسغارد؟ كشف لوكي والدكتور دووم للحارس قاتل زوجته الحقيقي، أملًا في أن ينقلب على أوزبورن. لكنه أسلم نفسه للفراغ، ولم يبق على الأرض من يندم."
      },
      "related": [
        {"id": "loki", "kind": "enemy"},
        {"id": "doctor-doom", "kind": "enemy"},
        {"id": "thor", "kind": "enemy"}
      ],
      "titles": [],
      "placement": {
        "below": "gammenon"
      }
    },
    {
      "slug": "bob",
      "affiliation": [],
      "category": "supporting",
      "nameEn": "Bob Reynolds",
      "nameAr": "بوب رينولدز",
      "image": "/art/sentry-bob.jpg",
      "species": "Human",
      "powers": [
        {
          "en": "No powers yet: an ordinary man",
          "ar": "بلا قوى بعد: رجل عادي"
        },
        {
          "en": "Survives what nobody else survived",
          "ar": "ينجو مما لم ينجُ منه أحد غيره"
        },
        {
          "en": "Kind to people who are not kind to him",
          "ar": "لطيف مع من لا يلطفون به"
        },
        {
          "en": "Fights addiction and a deep depression",
          "ar": "يصارع الإدمان واكتئابًا عميقًا"
        },
        {
          "en": "The Sentry and the Void both start here",
          "ar": "من هنا يبدأ الحارس والفراغ معًا"
        }
      ],
      "origin": {
        "en": "The man under the cape. Robert Reynolds was lonely, addicted and looking for a way to matter when the serum found him. On screen Bob wakes up in a vault in hospital clothes, with no idea how he got there and nobody expecting much of him.",
        "ar": "الرجل الذي تحت العباءة. كان روبرت رينولدز وحيدًا مدمنًا يبحث عن قيمة لحياته حين وصل إليه المصل. وعلى الشاشة يستيقظ بوب داخل قبو بملابس مستشفى، لا يدري كيف وصل إليه، ولا أحد ينتظر منه الكثير."
      },
      "related": [
        {"id": "yelena-belova", "kind": "ally"},
        {"id": "john-walker", "kind": "ally"},
        {"id": "ghost", "kind": "ally"},
        {"id": "winter-soldier", "kind": "ally"},
        {"id": "red-guardian", "kind": "ally"},
        {"id": "valentina", "kind": "enemy"}
      ],
      "titles": [
        "thunderbolts"
      ],
      "placement": {
        "below": "ned-leeds"
      }
    },
  ],
  "shang-chi": [
    {
      "slug": "phoenix",
      "affiliation": [],
      "nameEn": "Phoenix Shang-Chi",
      "nameAr": "شانغ تشي العنقاء",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/f/fa/Zheng_Shang-Chi_%28Earth-616%29_from_Avengers_Vol_8_42_001.jpg/revision/latest?cb=20210412000705",
      "species": "Enhanced human",
      "powers": [
        {
          "en": "A share of the Phoenix Force's power",
          "ar": "نصيب من قوة العنقاء الكونية"
        },
        {
          "en": "Cosmic fire, thrown through his kung fu",
          "ar": "نار كونية يطلقها عبر فنون الكونغ فو"
        },
        {
          "en": "A staff forged out of Phoenix fire",
          "ar": "عصا قتال مصنوعة من نار العنقاء"
        },
        {
          "en": "Superhuman strength from the firebird",
          "ar": "قوة خارقة يمنحها الطائر الناري"
        },
        {
          "en": "Drew more Phoenix power as he fought",
          "ar": "استمدّ مزيدًا من قوة العنقاء أثناء القتال"
        },
        {
          "en": "Had a Phoenix Cap beaten, and would not kill",
          "ar": "غلب كابتن أمريكا بقوة العنقاء ورفض قتله"
        }
      ],
      "origin": {
        "en": "The Phoenix Force called Earth's champions to a tournament to choose its next host and lent each of them its fire. Shang-Chi mastered it fast, but refused to kill with it, so the Phoenix put him out of the contest.",
        "ar": "دعت قوة العنقاء أبطال الأرض إلى بطولة تختار فيها مضيفها التالي، ومنحت كلًّا منهم شيئًا من نارها. أتقنها شانغ تشي سريعًا، لكنه رفض أن يقتل بها، فأخرجته العنقاء من المنافسة."
      },
      "related": [
        {"id": "phoenix", "kind": "host"}
      ],
      "titles": [],
      "placement": {
        "below": "sam-alexander"
      }
    },
    {
      "slug": "avenger",
      "affiliation": ["Avengers"],
      "nameEn": "Shang-Chi, the Avenger",
      "nameAr": "شانغ تشي المنتقم",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/4/4f/Avengers_World_Vol_1_3_Textless.jpg/revision/latest?cb=20131113174156",
      "species": "Enhanced human",
      "powers": [
        {
          "en": "Grew giant on Pym Particles, beat a dragon",
          "ar": "عملاق بجزيئات بيم، وهزم تنّينًا"
        },
        {
          "en": "Threw Gorgon's base off Madripoor for miles",
          "ar": "اقتلع قاعدة غورغون من مادريبور ورماها أميالًا"
        },
        {
          "en": "An army of copies of himself, each a master",
          "ar": "جيش من نُسخه، كلّ واحد منها سيّد قتال"
        },
        {
          "en": "Stark gauntlets that fire energy blasts",
          "ar": "قفازات ستارك تطلق دفقات طاقة"
        },
        {
          "en": "Stark nunchaku that hit like a taser",
          "ar": "نانشاكو من ستارك يصعق كالمسدس الكهربائي"
        },
        {
          "en": "Crippled the leg of a world-razing Aleph",
          "ar": "شلّ ساق روبوت ألِف مدمّر العوالم"
        }
      ],
      "origin": {
        "en": "Picked for Captain America and Iron Man's bigger Avengers, Shang-Chi was armed by Tony Stark and fought from Mars to Thanos's invasion. Later he took control of an origin bomb site in Kobe and turned himself into an army.",
        "ar": "اختاره كابتن أمريكا وآيرون مان لفريق المنتقمين الأكبر، فسلّحه توني ستارك وقاتل من المريخ حتى غزو ثانوس. ثم سيطر على موقع قنبلة النشأة في كوبي وصنع من نفسه جيشًا."
      },
      "related": [
        {"id": "the-mandarin", "kind": "family"},
        {"id": "iron-man", "kind": "ally"},
        {"id": "captain-america", "kind": "ally"},
        {"id": "black-widow", "kind": "ally"},
        {"id": "spider-man", "kind": "ally"},
        {"id": "thanos", "kind": "enemy"}
      ],
      "titles": [],
      "placement": {
        "above": "quake"
      }
    },
  ],
  "she-hulk": [
    {
      "slug": "savage",
      "affiliation": ["Hulks", "Avengers"],
      "nameEn": "Savage She-Hulk",
      "nameAr": "شي هالك المتوحشة",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/b/be/Jennifer_Walters_%28Earth-616%29_from_Avengers_Vol_8_4_cover_001.jpg/revision/latest?cb=20180920040815",
      "species": "Enhanced human",
      "powers": [
        {
          "en": "Extra gamma from a Celestial, Eson",
          "ar": "جرعة غاما إضافية من السلستيال إيسون"
        },
        {
          "en": "Grows bigger and wilder with every change",
          "ar": "تكبر وتتوحّش مع كل تحوّل"
        },
        {
          "en": "Fought the Dark Celestials with the Avengers",
          "ar": "قاتلت السلستيالز المظلمين مع المنتقمين"
        },
        {
          "en": "Loses her mind when she lets it loose",
          "ar": "تفقد عقلها حين تُطلق العنان لها"
        },
        {
          "en": "Near-invulnerable, and heals in minutes",
          "ar": "شبه منيعة، وتلتئم جراحها في دقائق"
        }
      ],
      "origin": {
        "en": "When the Dark Celestials came, the dying Celestial Eson gave Jen an extra dose of gamma. From then on every change made her larger and angrier, with less of herself left inside.",
        "ar": "حين جاء السلستيالز المظلمون، منح السلستيال المحتضر إيسون جين جرعة إضافية من غاما. ومنذ ذلك الحين صار كل تحوّل يجعلها أضخم وأشدّ غضبًا، ويبقى من نفسها داخلها أقل."
      },
      "related": [
        {"id": "thor", "kind": "love"},
        {"id": "captain-marvel", "kind": "ally"},
        {"id": "robbie-reyes", "kind": "ally"},
        {"id": "blade", "kind": "ally"},
        {"id": "black-panther", "kind": "ally"},
        {"id": "eson", "kind": "ally"}
      ],
      "titles": [],
      "placement": {
        "below": "the-maker"
      }
    },
    {
      "slug": "grey",
      "affiliation": ["Hulks"],
      "nameEn": "Grey She-Hulk",
      "nameAr": "شي هالك الرمادية",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/2/22/Hulk_Vol_4_5_Textless.jpg/revision/latest?cb=20170124204117",
      "species": "Enhanced human",
      "powers": [
        {
          "en": "More muscle than her green form, less mind",
          "ar": "عضلات أكثر من هيئتها الخضراء، وعقل أقل"
        },
        {
          "en": "Set off by stress and trauma, not by choice",
          "ar": "يطلقها الضغط والصدمة، لا إرادتها"
        },
        {
          "en": "Tore down a golem made of a woman's fear",
          "ar": "حطّمت مسخًا صنعه خوف امرأة"
        },
        {
          "en": "Nearly killed a Hulk-like monster in a fight",
          "ar": "كادت تقتل وحشًا شبيهًا بهالك في قتال"
        },
        {
          "en": "Near-invulnerable, like the green form",
          "ar": "شبه منيعة كهيئتها الخضراء"
        }
      ],
      "origin": {
        "en": "Put in a coma by Thanos during Civil War II, Jen woke to find her cousin Bruce had been killed. Her Hulk came back grey, bigger and harder to hold, and it surfaces when the stress does.",
        "ar": "أدخلها ثانوس في غيبوبة خلال الحرب الأهلية الثانية، فأفاقت جين لتجد ابن عمها بروس قد قُتل. وعادت هالك فيها رمادية، أضخم وأصعب على الكبح، تخرج كلما اشتدّ الضغط."
      },
      "related": [
        {"id": "hulk", "kind": "family"},
        {"id": "trish-walker", "kind": "ally"},
        {"id": "thanos", "kind": "enemy"},
        {"id": "the-leader", "kind": "enemy"}
      ],
      "titles": [],
      "placement": {
        "above": "amadeus-cho"
      }
    },
    {
      "slug": "winter-hulk",
      "affiliation": [],
      "category": "villain",
      "nameEn": "Winter Hulk",
      "nameAr": "هالك الشتاء",
      "image": "/art/she-hulk-winter.jpg",
      "species": "Human mutate",
      "powers": [
        {
          "en": "Stronger, after heavy doses of radiation",
          "ar": "أقوى بعد جرعات كبيرة من الإشعاع"
        },
        {
          "en": "Beat the Avengers and the Winter Guard",
          "ar": "تغلبت على المنتقمين وحرس الشتاء"
        },
        {
          "en": "Red skin and glowing eyes",
          "ar": "بشرة حمراء وعينان متوهجتان"
        },
        {
          "en": "Built to be a weapon against Atlantis",
          "ar": "صُنعت لتكون سلاحًا ضد أتلانتس"
        }
      ],
      "origin": {
        "en": "Russia's Winter Guard put She-Hulk on trial, then in a machine that floods the mind with pain and radiation. The Winter Hulk that comes out is meant to be sent against Namor, and to take the blame for what follows.",
        "ar": "حاكم حرس الشتاء الروسي شي هالك، ثم وضعها في آلة تغمر العقل بالألم والإشعاع. وخرجت منها هالك الشتاء لتُرسل ضد نيمور وتتحمل ذنب ما يحدث بعد ذلك."
      },
      "related": [
        {"id": "thor", "kind": "ally"},
        {"id": "captain-america", "kind": "ally"},
        {"id": "iron-man", "kind": "ally"},
        {"id": "red-guardian", "kind": "enemy"}
      ],
      "titles": [],
      "placement": {
        "below": "graviton"
      }
    },
  ],
  "silver-surfer": [
    {
      "slug": "black",
      "affiliation": ["Cosmic entities", "Heralds of Galactus"],
      "nameEn": "Silver Surfer Black",
      "nameAr": "السيلفر سيرفر الأسود",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/7/7a/Silver_Surfer_Black_Vol_1_5_Textless.jpg/revision/latest?cb=20190828175739",
      "species": "Zenn-Lavian",
      "powers": [
        {
          "en": "The Power Cosmic, stained black by Knull",
          "ar": "القوة الكونية، وقد صبغها نال بالسواد"
        },
        {
          "en": "Fought Knull at the dawn of the universe",
          "ar": "قاتل نال في فجر الكون"
        },
        {
          "en": "Blasted Knull across the cosmos with a star",
          "ar": "قذف نال عبر الكون بنجم صنعه في وجهه"
        },
        {
          "en": "Fell through a black hole to time's dawn",
          "ar": "سقط عبر ثقب أسود إلى فجر الزمن"
        },
        {
          "en": "Conjures suns that burn through the abyss",
          "ar": "يصنع شموسًا تحرق ظلام الهاوية"
        },
        {
          "en": "Died, and regrew from seeds of light",
          "ar": "مات، ثم نبت من جديد من بذور النور"
        }
      ],
      "origin": {
        "en": "Thrown back through a black hole to the dawn of time, Norrin met Knull, fought him, and came home with the darkness worked into his silver.",
        "ar": "قذفه ثقب أسود إلى فجر الزمن، فالتقى نورين بنال وقاتله، وعاد وقد تغلغل الظلام في فضّته."
      },
      "related": [
        {"id": "knull", "kind": "enemy"},
        {"id": "galactus", "kind": "enemy"},
        {"id": "ego", "kind": "ally"}
      ],
      "titles": [],
      "placement": {
        "below": "mangog"
      }
    },
    {
      "slug": "fallen-one",
      "affiliation": ["Cosmic entities", "Heralds of Galactus"],
      "nameEn": "Silver Surfer, the Fallen One",
      "nameAr": "السيلفر سيرفر، الساقط",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/c/c9/Norrin_Radd_%28Earth-TRN666%29_from_Thanos_Vol_2_15_001.jpg/revision/latest?cb=20180304042705",
      "species": "Zenn-Lavian",
      "powers": [
        {
          "en": "The Power Cosmic, fed with black matter",
          "ar": "القوة الكونية، تغذّيها مادة سوداء"
        },
        {
          "en": "Worthy of Mjolnir after thousands of years",
          "ar": "استحق ميولنير بعد آلاف السنين"
        },
        {
          "en": "Led the Annihilation Wave against Thanos",
          "ar": "قاد موجة الإبادة ضد ثانوس"
        },
        {
          "en": "Put down the Cosmic Ghost Rider",
          "ar": "أسقط كوزميك غوست رايدر"
        },
        {
          "en": "Teleported Galactus out of Thanos's reach",
          "ar": "نقل جالاكتوس بعيدًا عن متناول ثانوس"
        },
        {
          "en": "Killed by King Thanos in an ambush",
          "ar": "قتله الملك ثانوس غدرًا"
        }
      ],
      "origin": {
        "en": "In a far future where Thanos has killed almost everything, Norrin spends thousands of years earning Mjolnir. He comes back black as the void with an army behind him, to finish the last king standing, and falls short (Thanos Wins, 2018).",
        "ar": "في مستقبل بعيد قتل فيه ثانوس كل شيء تقريبًا، يمضي نورين آلاف السنين حتى يستحق ميولنير. ثم يعود أسود كالفراغ وخلفه جيش ليُنهي آخر الملوك، لكنه يسقط قبل أن يبلغ غايته («ثانوس ينتصر»، 2018)."
      },
      "related": [
        {"id": "thanos", "kind": "enemy"},
        {"id": "cosmic-ghost-rider", "kind": "enemy"}
      ],
      "titles": [],
      "placement": {
        "below": "the-runner"
      }
    },
    {
      "slug": "annihilation",
      "affiliation": ["Cosmic entities", "Heralds of Galactus"],
      "nameEn": "Silver Surfer (Annihilation)",
      "nameAr": "السيلفر سيرفر (الإبادة)",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/0/02/Annihilation_Silver_Surfer_Vol_1_3_Textless.jpg/revision/latest?cb=20200906200733",
      "species": "Zenn-Lavian",
      "powers": [
        {
          "en": "The Power Cosmic, renewed by Galactus",
          "ar": "القوة الكونية، وقد جدّدها له جالاكتوس"
        },
        {
          "en": "Beat Ravenous with ease once empowered",
          "ar": "هزم رافينوس بسهولة بعدما تجددت قوته"
        },
        {
          "en": "Freed Galactus from Annihilus",
          "ar": "حرّر جالاكتوس من أسر أنيهيلَس"
        },
        {
          "en": "Burned away much of the Annihilation Wave",
          "ar": "أباد مع جالاكتوس جزءًا كبيرًا من موجة الإبادة"
        },
        {
          "en": "Destroyed Tenebrous and Aegis in the Crunch",
          "ar": "قضى على تينيبروس وإيجيس"
        },
        {
          "en": "Serves Galactus again, and pays for it",
          "ar": "عاد إلى خدمة جالاكتوس، ودفع الثمن"
        }
      ],
      "origin": {
        "en": "With the Annihilation Wave hunting down the old heralds, Norrin goes back to the master he had escaped and asks for his full power again. Galactus gives it, and the freedom he had won is the price (Annihilation, 2006).",
        "ar": "حين راحت موجة الإبادة تطارد الرسل القدامى، عاد نورين إلى السيد الذي تحرر منه وطلب قوته كاملة من جديد. منحه جالاكتوس ما أراد، وكان الثمن حريته («الإبادة»، 2006)."
      },
      "related": [
        {"id": "galactus", "kind": "ally"},
        {"id": "firelord", "kind": "ally"},
        {"id": "red-shift", "kind": "ally"},
        {"id": "richard-rider", "kind": "ally"},
        {"id": "annihilus", "kind": "enemy"},
        {"id": "tenebrous", "kind": "enemy"}
      ],
      "titles": [],
      "placement": {
        "below": "grandmaster"
      }
    },
  ],
  "skaar": [
    {
      "slug": "she-hulk-series",
      "affiliation": [
        "Hulks"
      ],
      "category": "supporting",
      "nameEn": "Skaar (She-Hulk series)",
      "nameAr": "سكار (مسلسل شي هالك)",
      "image": "/art/skaar-she-hulk-series.jpg",
      "species": "Gamma mutate",
      "powers": [
        {
          "en": "Green, and built like his father",
          "ar": "أخضر، وببنية أبيه"
        },
        {
          "en": "Superhuman strength, never yet shown",
          "ar": "قوة خارقة لم تظهر بعد"
        },
        {
          "en": "Tough skin, and wounds that close",
          "ar": "جلد صلب وجروح تلتئم"
        },
        {
          "en": "Gamma cannot hurt him",
          "ar": "لا تؤذيه أشعة غاما"
        },
        {
          "en": "Grew up fast: time runs oddly on Sakaar",
          "ar": "كبر سريعًا، فالزمن في ساكار غريب"
        }
      ],
      "origin": {
        "en": "Bruce brings him to a family barbecue in Los Angeles and introduces him as his son. Skaar was born on Sakaar, where time runs differently, so he is nearly grown already. He nods, and that is all anyone has seen of him.",
        "ar": "يصطحبه بروس إلى حفل شواء عائلي في لوس أنجلوس ويقدّمه لهم: هذا ابني سكار. وُلد في ساكار حيث يمر الزمن على نحو مختلف، ولذلك يكاد يكون شابًا. يومئ برأسه، وهذا كل ما رأيناه منه."
      },
      "related": [
        {"id": "hulk", "kind": "family"},
        {"id": "she-hulk", "kind": "family"}
      ],
      "titles": [
        "she-hulk-attorney-at-law-s1"
      ],
      "placement": {
        "below": "ulik"
      }
    },
    {
      "slug": "son-of-sakaar",
      "affiliation": ["Hulks"],
      "nameEn": "Skaar, Son of Sakaar",
      "nameAr": "سكار، ابن ساكار",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/1/1e/Skaar_Son_of_Hulk_Vol_1_1_Pagulayan_Variant_Textless.jpg/revision/latest?cb=20221018055630",
      "species": "Gamma mutate",
      "powers": [
        {
          "en": "Felt every life on Sakaar, and spoke through it",
          "ar": "أحسّ بكل حيّ على ساكار، وتكلّم عبر أرضها"
        },
        {
          "en": "Saw every killing on Sakaar for forty moons",
          "ar": "رأى كل قتل وقع على ساكار طوال أربعين قمرًا"
        },
        {
          "en": "Turned Sakaar to lava, and swallowed a horde",
          "ar": "حوّل ساكار إلى حمم، وابتلع جيشًا كاملًا"
        },
        {
          "en": "Hulk strength, and skin harder than stone",
          "ar": "قوة هالك، وجلد أصلب من الحجر"
        },
        {
          "en": "The Surfer stripped it, then became his slave",
          "ar": "نزعها منه السيلفر سيرفر، ثم صار عبدًا له"
        },
        {
          "en": "Threatened to make Galactus hungrier with it",
          "ar": "هدّد بأن يزيد بها جوع جالاكتوس"
        }
      ],
      "origin": {
        "en": "On Sakaar, Skaar claimed the Shadow People's Old Power in full and felt the whole planet at once. He used it to burn the world he called cruel, until the Silver Surfer tore it out of him.",
        "ar": "في ساكار، نال سكار القوة القديمة لشعب الظل كاملة، فأحسّ بالكوكب كله دفعة واحدة. واستعملها ليحرق عالمًا رآه قاسيًا، إلى أن انتزعها منه السيلفر سيرفر."
      },
      "related": [
        {"id": "hulk", "kind": "family"},
        {"id": "silver-surfer", "kind": "enemy"},
        {"id": "galactus", "kind": "enemy"}
      ],
      "titles": [],
      "placement": {
        "below": "black-bolt"
      }
    },
    {
      "slug": "agents-of-smash",
      "affiliation": [
        "Hulks"
      ],
      "nameEn": "Skaar (Agents of S.M.A.S.H.)",
      "nameAr": "سكار (عملاء سماش)",
      "image": "/art/skaar-smash.jpg",
      "species": "Gamma mutate",
      "powers": [
        {
          "en": "Hulk-class strength and toughness",
          "ar": "قوة وصلابة من فئة هالك"
        },
        {
          "en": "A broadsword he hardly ever puts down",
          "ar": "سيف عريض لا يكاد يتركه"
        },
        {
          "en": "Raised by the wild beasts of Sakaar",
          "ar": "نشأ بين وحوش ساكار"
        },
        {
          "en": "Red Hulk's exploding boomerang",
          "ar": "بوميرانغ متفجّر أهداه إياه هالك الأحمر"
        },
        {
          "en": "No Old Power in this one",
          "ar": "بلا القوة القديمة هنا"
        }
      ],
      "origin": {
        "en": "In the animated series, Annihilus sent Skaar through a portal to beat the Hulk. He lost, changed sides, and stayed on as the wildest member of the Hulk's team, the one who answers most questions with a sword.",
        "ar": "في المسلسل الكرتوني، أرسل أنيهيلَس سكار عبر بوابة ليهزم هالك. خسر سكار وبدّل صفّه، وبقي أكثر أعضاء فريق هالك وحشيةً، يجيب عن معظم الأسئلة بسيفه."
      },
      "titles": [
        "hulk-and-the-agents-of-smash"
      ],
      "placement": {
        "below": "abomination"
      },
      "related": [
        {
          "id": "hulk",
          "kind": "family"
        }
      ]
    },
    {
      "slug": "dark-avengers",
      "affiliation": [
        "Hulks"
      ],
      "nameEn": "Skaar of the Dark Avengers",
      "nameAr": "سكار المنتقمين المظلمين",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/f/f3/Dark_Avengers_Vol_1_190_Textless.jpg/revision/latest?cb=20130215023934",
      "species": "Gamma mutate",
      "powers": [
        {
          "en": "Hulk strength that climbs with rage",
          "ar": "قوة هالك تتصاعد مع الغضب"
        },
        {
          "en": "Took the Hulk's place on Osborn's team",
          "ar": "أخذ مكان هالك في فريق أوزبورن"
        },
        {
          "en": "Spied on them for Steve Rogers all along",
          "ar": "كان يتجسّس عليهم لصالح ستيف روجرز"
        },
        {
          "en": "Knocked out the Dark Avengers himself",
          "ar": "أسقط المنتقمين المظلمين بنفسه"
        },
        {
          "en": "Sword, shield and a war leader's mind",
          "ar": "سيف ودرع وعقل قائد حرب"
        }
      ],
      "origin": {
        "en": "Norman Osborn recruited Skaar as the Hulk of his second team of Dark Avengers. Skaar was Captain America's man inside, and he turned on them in the middle of the fight. He later stayed with the team under Luke Cage.",
        "ar": "جنّد نورمان أوزبورن سكار ليكون هالك فريقه الثاني من المنتقمين المظلمين. لكن سكار كان رجل كابتن أمريكا بينهم، فانقلب عليهم وسط المعركة. وبقي لاحقًا مع الفريق تحت قيادة لوك كيج."
      },
      "titles": [],
      "placement": {
        "below": "skaar"
      },
      "related": [
        {
          "id": "green-goblin",
          "kind": "enemy"
        },
        {
          "id": "luke-cage",
          "kind": "ally"
        }
      ]
    },
    {
      "slug": "green-spring",
      "affiliation": [
        "Hulks"
      ],
      "category": "villain",
      "nameEn": "Skaar of Project Green Spring",
      "nameAr": "سكار مشروع جرين سبرينج",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/c/c9/Skaar_%28Earth-616%29_from_Gamma_Flight_Vol_1_2_cover_001.jpg/revision/latest?cb=20250427013549",
      "species": "Gamma mutate",
      "powers": [
        {
          "en": "Gamma power back, from Abomination's skin",
          "ar": "عادت إليه قوة غاما من جلد أبومينيشن"
        },
        {
          "en": "Finger-like growths on his temples",
          "ar": "زوائد كالأصابع على صدغيه"
        },
        {
          "en": "Fought off the Hulkbuster Force",
          "ar": "تصدّى لقوة صائدي هالك"
        },
        {
          "en": "Turned on the Abomination in the end",
          "ar": "انقلب على أبومينيشن في النهاية"
        }
      ],
      "origin": {
        "en": "Doc Green had cured Skaar and left him an ordinary man. The Abomination offered him the Hulk back, and grafts of his own skin did it. Skaar served him against Gamma Flight until he saw that he was being used.",
        "ar": "كان دوك جرين قد شفى سكار وتركه رجلًا عاديًا. فعرض عليه أبومينيشن أن يعود هالكًا، وتمّ ذلك بطُعوم من جلده. خدمه سكار ضد غاما فلايت إلى أن أدرك أنه يُستغل."
      },
      "titles": [],
      "placement": {
        "below": "super-skrull"
      },
      "related": [
        {
          "id": "abomination",
          "kind": "enemy"
        }
      ]
    },
  ],
  "super-skrull": [
    {
      "slug": "giah",
      "affiliation": [
        "Skrull"
      ],
      "category": "hero",
      "nameEn": "G'iah",
      "nameAr": "غايا",
      "image": "/art/super-skrull-giah.jpg",
      "species": "Skrull",
      "powers": [
        {
          "en": "The Harvest: DNA of a whole battlefield's heroes",
          "ar": "الحصاد: حمض نووي من أبطال معركة كاملة"
        },
        {
          "en": "Captain Marvel's light, fired from her hands",
          "ar": "نور كابتن مارفل تطلقه من يديها"
        },
        {
          "en": "Extremis heals a bullet to the chest",
          "ar": "إكستريميس يشفي رصاصة في الصدر"
        },
        {
          "en": "Phases out of reach, as Ghost did",
          "ar": "تعبر المادة كما كانت تفعل غوست"
        },
        {
          "en": "Grows Drax's arm, or a Frost Beast's ice",
          "ar": "تُنبت ذراع دراكس أو جليد وحش الصقيع"
        },
        {
          "en": "Takes any face, and the memories behind it",
          "ar": "تتخذ أي وجه، ومعه ذكرياته"
        }
      ],
      "origin": {
        "en": "Talos's daughter joined the Skrull rebels, then turned on them. Wearing Nick Fury's face she walked into Gravik's machine beside him, came out with the powers of the Avengers and their enemies, and beat him with them.",
        "ar": "ابنة تالوس انضمت إلى متمردي السكرَل ثم انقلبت عليهم. دخلت آلة غرافِك إلى جانبه وهي بوجه نيك فيوري، فخرجت بقدرات المنتقمين وأعدائهم، وهزمته بها."
      },
      "titles": [
        "secret-invasion-s1"
      ],
      "placement": {
        "above": "sam-alexander"
      },
      "related": [{"id": "talos", "kind": "family"},{"id": "nick-fury", "kind": "ally"}]
    },
    {
      "slug": "gravik",
      "affiliation": [
        "Skrull"
      ],
      "category": "villain",
      "nameEn": "Gravik",
      "nameAr": "غرافِك",
      "image": "/art/super-skrull-gravik.jpg",
      "species": "Skrull",
      "powers": [
        {
          "en": "The Harvest, taken at the same moment as G'iah",
          "ar": "الحصاد، ناله في اللحظة نفسها مع غايا"
        },
        {
          "en": "Groot's reaching arms",
          "ar": "ذراعا جروت الممتدتان"
        },
        {
          "en": "Hulk and Cull Obsidian's strength",
          "ar": "قوة هالك وكال أوبسيديان"
        },
        {
          "en": "Extremis closes his wounds in seconds",
          "ar": "إكستريميس يغلق جراحه في ثوانٍ"
        },
        {
          "en": "Commands a million hidden Skrulls",
          "ar": "يقود مليون سكرَلي متخفٍّ"
        }
      ],
      "origin": {
        "en": "Nick Fury promised the Skrulls a home and never found one. Gravik, who had spied and killed for him since he was a boy, decided to take Earth instead, and built a machine to give his people the Avengers' powers.",
        "ar": "وعد نيك فيوري السكرَل بوطن ولم يجده. فقرر غرافِك، الذي تجسّس وقتل لأجله منذ صباه، أن يأخذ الأرض بدلًا منه، وبنى آلة تمنح شعبه قدرات المنتقمين."
      },
      "titles": [
        "secret-invasion-s1"
      ],
      "placement": {
        "above": "wonder-man"
      },
      "related": [
        {
          "id": "nick-fury",
          "kind": "enemy"
        },
        {
          "id": "talos",
          "kind": "enemy"
        }
      ]
    },
    {
      "slug": "annihilation",
      "affiliation": [
        "Skrull"
      ],
      "category": "antihero",
      "nameEn": "Annihilation Super-Skrull",
      "nameAr": "سوبر سكرَل الإبادة",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/7/7c/Annihilation_Super-Skrull_Vol_1_4_Textless.jpg/revision/latest?cb=20160706210144",
      "species": "Skrull",
      "powers": [
        {
          "en": "The Fantastic Four's powers, used to kill",
          "ar": "قدرات الأربعة الرائعين، لكن للقتل"
        },
        {
          "en": "Raised an army out of a prison",
          "ar": "جمع جيشًا من سجن"
        },
        {
          "en": "Took in the blast that broke a world-eater",
          "ar": "امتص انفجارًا حطّم آكلة العوالم"
        },
        {
          "en": "Hypnotic eyes",
          "ar": "عينان تنوّمان من ينظر إليهما"
        },
        {
          "en": "Came back from what looked like death",
          "ar": "عاد من موت بدا مؤكدًا"
        }
      ],
      "origin": {
        "en": "When Annihilus's fleet began eating the Skrull worlds, Kl'rt went into the Negative Zone alone to find a weapon. He destroyed the Harvester of Sorrow from inside, but only after watching it take the planet where his son lived.",
        "ar": "حين بدأ أسطول أنيهيلَس يلتهم عوالم السكرَل، دخل كلِرت المنطقة السالبة وحده بحثًا عن سلاح. ودمّر حاصدة الأحزان من داخلها، لكن بعد أن رآها تبتلع الكوكب الذي يعيش عليه ابنه."
      },
      "titles": [],
      "placement": {
        "above": "skaar"
      },
      "related": [
        {
          "id": "annihilus",
          "kind": "enemy"
        },
        {
          "id": "richard-rider",
          "kind": "ally"
        }
      ]
    },
    {
      "slug": "ultimate",
      "affiliation": [
        "Skrull"
      ],
      "category": "villain",
      "nameEn": "Ultimate Super-Skrull",
      "nameAr": "سوبر سكرَل ألتيميت",
      "image": "/art/super-skrull-ultimate.jpg",
      "species": "Skrull",
      "powers": [
        {
          "en": "Copies every power within a thousand miles",
          "ar": "ينسخ كل قدرة على بُعد ألف ميل"
        },
        {
          "en": "Lifts more than a hundred tons",
          "ar": "يرفع أكثر من مئة طن"
        },
        {
          "en": "Stood in the Human Torch's nova blast",
          "ar": "صمد أمام أقوى انفجار للشعلة البشرية"
        },
        {
          "en": "Emperor of the Skrulls, a billion years old",
          "ar": "إمبراطور السكرَل، وعمره مليار سنة"
        },
        {
          "en": "Without the suit, Earth's air kills him",
          "ar": "بلا بدلته يقتله هواء الأرض"
        }
      ],
      "origin": {
        "en": "The Skrull emperor gave humanity a pill that granted everyone powers, then switched it off and killed them. His armour borrowed any power near him, so Ben Grimm, the last man alive and with no powers, could beat him.",
        "ar": "أعطى إمبراطور السكرَل البشر حبّة تمنح الجميع قدرات، ثم فعّل ما خبّأه فيها فقتلهم. كانت بدلته تستعير أي قدرة قريبة، فاستطاع بن غريم أن يهزمه، وهو آخر إنسان حيّ وبلا أي قدرة."
      },
      "titles": [],
      "placement": {
        "below": "selene"
      },
      "related": [
        {
          "id": "the-thing",
          "kind": "enemy"
        },
        {
          "id": "mister-fantastic",
          "kind": "enemy"
        }
      ]
    },
    {
      "slug": "earths-mightiest-heroes",
      "affiliation": [
        "Skrull"
      ],
      "category": "villain",
      "nameEn": "Super-Skrull (Earth's Mightiest Heroes)",
      "nameAr": "السوبر سكرَل (أعظم أبطال الأرض)",
      "image": "/art/super-skrull-emh.jpg",
      "species": "Skrull",
      "powers": [
        {
          "en": "The Fantastic Four's powers, all at once",
          "ar": "قدرات الأربعة الرائعين دفعة واحدة"
        },
        {
          "en": "Burning fists the size of a man",
          "ar": "قبضتان مشتعلتان بحجم رجل"
        },
        {
          "en": "Nearly beat a shipload of captured heroes",
          "ar": "كاد يهزم سفينة كاملة من الأبطال الأسرى"
        },
        {
          "en": "Invisibility and force fields",
          "ar": "الخفاء وحقول القوة"
        }
      ],
      "origin": {
        "en": "In the animated series he guards the Skrull ship where the real Captain America is held. He fought the escaping prisoners almost to a standstill, then joined the attack on Washington and ended up in Prison 42.",
        "ar": "في المسلسل الكرتوني يحرس سفينة السكرَل التي يُحتجز فيها كابتن أمريكا الحقيقي. كاد يوقف الأسرى الهاربين جميعًا، ثم شارك في الهجوم على واشنطن وانتهى في السجن 42."
      },
      "titles": [
        "avengers-earths-mightiest-heroes"
      ],
      "placement": {
        "above": "super-skrull"
      },
      "related": [
        {
          "id": "captain-america",
          "kind": "enemy"
        }
      ]
    },
    {
      "slug": "illuminati-powers",
      "affiliation": [
        "Skrull"
      ],
      "category": "villain",
      "nameEn": "Super-Skrull with the Illuminati's powers",
      "nameAr": "سوبر سكرَل بقدرات المستنيرين",
      "image": "/art/super-skrull-illuminati.jpg",
      "species": "Skrull",
      "powers": [
        {
          "en": "Black Bolt, Strange, Reed and Iron Man in one",
          "ar": "بلاك بولت وسترينج وريد وآيرون مان في واحد"
        },
        {
          "en": "Black Bolt's destroying voice",
          "ar": "صوت بلاك بولت المدمّر"
        },
        {
          "en": "Doctor Strange's magic",
          "ar": "سحر دكتور سترينج"
        },
        {
          "en": "Mister Fantastic's stretch",
          "ar": "تمدّد مستر فانتاستيك"
        },
        {
          "en": "Repulsor armour like Iron Man's",
          "ar": "درع بأشعة دافعة كدرع آيرون مان"
        }
      ],
      "origin": {
        "en": "One of the new Super-Skrulls who led the open attack on New York in Secret Invasion (2008), each mixing the powers of several heroes. This one had four of the Illuminati in him, and the goblin Menace cut off his head.",
        "ar": "واحد من السوبر سكرَل الجدد الذين قادوا الهجوم العلني على نيويورك في «الغزو السري» (2008)، وكل منهم مزيج من قدرات عدة أبطال. حمل هذا قدرات أربعة من المستنيرين، ثم قطعت ميناس، من الغوبلن، رأسه."
      },
      "related": [
        {"id": "mister-fantastic", "kind": "enemy"},
        {"id": "iron-man", "kind": "enemy"}
      ],
      "titles": [],
      "placement": {
        "below": "abomination"
      }
    },
  ],
  "spider-man": [
    {
      "slug": "spider-man-tom",
      "existing": "spider-man-tom"
    },
    {
      "slug": "spider-man-tobey",
      "existing": "spider-man-tobey"
    },
    {
      "slug": "spider-man-andrew",
      "existing": "spider-man-andrew"
    },
    {
      "slug": "symbiote",
      "affiliation": [],
      "nameEn": "Symbiote Spider-Man",
      "nameAr": "سبايدر مان بالبدلة السوداء",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/5/5a/Symbiote_Spider-Man_Vol_1_2_Textless.jpg/revision/latest?cb=20190314210437",
      "species": "Symbiote host",
      "powers": [
        {
          "en": "Strength past his own, from the symbiote",
          "ar": "قوة تفوق قوته، من السيمبيوت"
        },
        {
          "en": "Webbing without end, from the suit",
          "ar": "شِباك لا تنفد، من البدلة نفسها"
        },
        {
          "en": "Shifts into any clothes he needs",
          "ar": "تتحول إلى أي ملابس يحتاجها"
        },
        {
          "en": "Moves his body while he sleeps",
          "ar": "تحرّك جسده وهو نائم"
        },
        {
          "en": "Spider-sense blind to it",
          "ar": "الحاسة العنكبوتية لا تنذره منها"
        },
        {
          "en": "Fire and sound tear it away",
          "ar": "النار والصوت ينتزعانها منه"
        }
      ],
      "origin": {
        "en": "On Battleworld, Peter took a black suit from an alien machine. It turned out to be alive, and wanted him for good, so he tore it off with a church bell.",
        "ar": "على عالم المعركة أخذ بيتر بدلة سوداء من آلة فضائية. فتبيّن أنها كائن حي يريده لنفسه إلى الأبد، فانتزعها عنه بجرس كنيسة."
      },
      "related": [
        {"id": "venom", "kind": "host"},
        {"id": "black-cat", "kind": "love"},
        {"id": "mary-jane-watson", "kind": "love"},
        {"id": "mister-fantastic", "kind": "ally"},
        {"id": "human-torch", "kind": "ally"},
        {"id": "kraven", "kind": "enemy"}
      ],
      "titles": [
        "spider-man-3",
        "spider-man-1994",
        "the-spectacular-spider-man",
        "ultimate-spider-man"
      ],
      "placement": {
        "below": "venom"
      }
    },
    {
      "slug": "spider-man-noir",
      "existing": "spider-man-noir"
    },
    {
      "slug": "iron-spider",
      "affiliation": [
        "Avengers (MCU)",
        "New Avengers"
      ],
      "nameEn": "Iron Spider",
      "nameAr": "العنكبوت الحديدي",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/4/40/Amazing_Spider-Man_Vol_2_529_Textless.jpg/revision/latest?cb=20251015140959",
      "species": "Human mutate",
      "powers": [
        {
          "en": "Three mechanical spider-arms",
          "ar": "ثلاث أذرع عنكبوتية آلية"
        },
        {
          "en": "Stark armour: bulletproof, and it glides",
          "ar": "درع من ستارك يصدّ الرصاص ويحلّق"
        },
        {
          "en": "Changes its look, to plain clothes",
          "ar": "يغيّر هيئته إلى ملابس عادية"
        },
        {
          "en": "Nanotech that forms around him",
          "ar": "تقنية نانوية تتشكل حوله"
        },
        {
          "en": "Every spider power still underneath",
          "ar": "وكل قدراته العنكبوتية تحته"
        }
      ],
      "origin": {
        "en": "Tony Stark built Peter a red-and-gold suit when Peter stood with him over registration. On screen, Tony gave him one in space, before the fight with Thanos.",
        "ar": "صنع توني ستارك لبيتر بدلة حمراء وذهبية حين وقف معه في قضية التسجيل. وعلى الشاشة أعطاه واحدة في الفضاء، قبل القتال مع ثانوس."
      },
      "related": [{"id": "iron-man", "kind": "mentor"},{"id": "doctor-strange", "kind": "ally"},{"id": "captain-america", "kind": "enemy"},{"id": "thanos", "kind": "enemy"}],
      "titles": [
        "avengers-infinity-war",
        "avengers-endgame",
        "spider-man-no-way-home"
      ],
      "placement": {
        "above": "spider-man-2099"
      }
    },
    {
      "slug": "ben-reilly",
      "existing": "ben-reilly"
    },
    {
      "slug": "spider-ham",
      "existing": "spider-ham"
    },
    {
      "slug": "ultimate-universe",
      "affiliation": [],
      "nameEn": "Spider-Man (Ultimate Universe)",
      "nameAr": "سبايدر مان (عالم ألتيميت)",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/1/11/Peter_Parker_%28Earth-6160%29_from_Ultimate_Spider-Man_Vol_3_1_002.jpg/revision/latest?cb=20240110231924",
      "category": "hero",
      "species": "Human mutate",
      "powers": [
        {
          "en": "Lifts a school bus",
          "ar": "يرفع حافلة مدرسية"
        },
        {
          "en": "Wall-crawling, and web-shooters",
          "ar": "تسلّق الجدران وقاذفات الشباك"
        },
        {
          "en": "Dodges machine-gun fire up close",
          "ar": "يتفادى رصاص الرشاشات من مسافة قريبة"
        },
        {
          "en": "A spider-sense that is still growing",
          "ar": "حاسة عنكبوتية ما زالت تنمو"
        },
        {
          "en": "Falls several storeys and gets up",
          "ar": "يسقط من عدة طوابق ثم ينهض"
        },
        {
          "en": "Wore a picotech suit with its own AI",
          "ar": "ارتدى بدلة بيكوية لها ذكاؤها الاصطناعي"
        }
      ],
      "origin": {
        "en": "The Maker stopped the spider from biting Peter at fifteen, so he grew up, married Mary Jane and had two children. At thirty-five a young Tony Stark gave him the spider back, and he chose to let it bite him.",
        "ar": "منع الصانع العنكبوت من لدغ بيتر وهو في الخامسة عشرة، فكبر وتزوّج ماري جين وأنجبا طفلين. وفي الخامسة والثلاثين أعاد إليه توني ستارك الشاب ذلك العنكبوت، فاختار أن يدعه يلدغه."
      },
      "related": [{"id": "mary-jane-watson", "kind": "love"},{"id": "ben-parker", "kind": "family"},{"id": "aunt-may", "kind": "family"},{"id": "richard-parker", "kind": "family"},{"id": "mary-parker", "kind": "family"},{"id": "harry-osborn", "kind": "friend"},{"id": "gwen-stacy", "kind": "ally"},{"id": "j-jonah-jameson", "kind": "ally"},{"id": "doctor-octopus", "kind": "ally"},{"id": "iron-man", "kind": "ally"},{"id": "kingpin", "kind": "enemy"},{"id": "the-maker", "kind": "enemy"},{"id": "kraven", "kind": "enemy"},{"id": "bullseye", "kind": "enemy"},{"id": "black-cat", "kind": "enemy"},{"id": "mister-negative", "kind": "enemy"},{"id": "shocker", "kind": "enemy"}],
      "titles": [],
      "placement": {
        "below": "spider-man-andrew"
      }
    },
    {
      "slug": "night-monkey",
      "affiliation": [
        "Avengers (MCU)"
      ],
      "nameEn": "Night Monkey",
      "nameAr": "قرد الليل",
      "image": "/art/spider-man-night-monkey.jpg",
      "species": "Human mutate",
      "powers": [
        {
          "en": "Every spider power, in black",
          "ar": "كل قدراته العنكبوتية، بالأسود"
        },
        {
          "en": "Hard to see at night",
          "ar": "تصعب رؤيته ليلًا"
        },
        {
          "en": "Padded suit from S.H.I.E.L.D.",
          "ar": "بدلة مبطّنة من شيلد"
        },
        {
          "en": "Web-shooters, but no Stark technology",
          "ar": "قاذفات شباك، بلا تقنية ستارك"
        },
        {
          "en": "Goggles that flip up",
          "ar": "نظارة تُرفع إلى الأعلى"
        }
      ],
      "origin": {
        "en": "Peter is on a school trip in Europe and cannot be seen there as Spider-Man, so Nick Fury has a plain black suit made for him. Ned tells everyone the masked man is a European hero called Night Monkey.",
        "ar": "بيتر في رحلة مدرسية إلى أوروبا ولا يجوز أن يُرى هناك بزي سبايدر مان، فيأمر نيك فيوري بصنع بدلة سوداء بسيطة له. ويقول نيد للجميع إن المقنّع بطل أوروبي اسمه قرد الليل."
      },
      "related": [{"id": "ned-leeds", "kind": "friend"},{"id": "michelle-jones", "kind": "love"},{"id": "nick-fury", "kind": "ally"},{"id": "maria-hill", "kind": "ally"},{"id": "aunt-may", "kind": "family"},{"id": "mysterio", "kind": "enemy"},{"id": "molten-man", "kind": "enemy"}],
      "titles": [
        "spider-man-far-from-home"
      ],
      "placement": {
        "below": "gwen-stacy"
      }
    },
    {
      "slug": "homemade-suit",
      "affiliation": [],
      "nameEn": "Spider-Man (Homemade Suit)",
      "nameAr": "سبايدر مان (بدلة منزلية الصنع)",
      "image": "/art/spider-man-homemade.jpg",
      "species": "Human mutate",
      "powers": [
        {
          "en": "Every spider power, still untrained",
          "ar": "كل قدراته العنكبوتية، وما زال بلا تدريب"
        },
        {
          "en": "Web-shooters he built himself",
          "ar": "قاذفات شباك صنعها بنفسه"
        },
        {
          "en": "Goggles that calm his sharp senses",
          "ar": "نظارة تهدّئ حواسه الحادة"
        },
        {
          "en": "A hoodie: no armour and no gadgets",
          "ar": "سترة بقلنسوة: لا درع ولا أدوات"
        },
        {
          "en": "Lifts a fallen building off himself",
          "ar": "يرفع عن نفسه مبنى منهارًا"
        }
      ],
      "origin": {
        "en": "Peter's first suit is a hoodie, long johns and goggles. Tony Stark swaps it for a better one, then takes that back, and Peter goes after the Vulture in the clothes he started with.",
        "ar": "بدلة بيتر الأولى سترة بقلنسوة وملابس داخلية طويلة ونظارة. يستبدلها توني ستارك ببدلة أفضل ثم يستردها، فيلاحق بيتر فَلتشر بالملابس التي بدأ بها."
      },
      "related": [{"id": "iron-man", "kind": "mentor"},{"id": "vulture", "kind": "enemy"},{"id": "shocker", "kind": "enemy"},{"id": "ned-leeds", "kind": "friend"},{"id": "liz-allan", "kind": "love"},{"id": "aunt-may", "kind": "family"},{"id": "happy-hogan", "kind": "ally"}],
      "titles": [
        "captain-america-civil-war",
        "spider-man-homecoming"
      ],
      "placement": {
        "below": "bishop"
      }
    },
    {
      "slug": "cosmic",
      "affiliation": [],
      "nameEn": "Cosmic Spider-Man",
      "nameAr": "سبايدر مان الكوني",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/e/ee/Spectacular_Spider-Man_Vol_1_158.jpg/revision/latest?cb=20251207200821",
      "species": "Human host",
      "powers": [
        {
          "en": "The Uni-Power, borrowed for one mission",
          "ar": "قوة الوحدة، مُعارة لمهمة واحدة"
        },
        {
          "en": "Punched the Hulk into planetary orbit",
          "ar": "لكم الهالك حتى بلغ مدار الكوكب"
        },
        {
          "en": "Shattered the Tri-Sentinel with one blast",
          "ar": "حطّم التراي سنتينل بدفقة واحدة"
        },
        {
          "en": "Flight, and cosmic blasts that beat Graviton",
          "ar": "طيران، ودفقات كونية هزمت غرافيتون"
        },
        {
          "en": "Webbing shaped by thought, and unbreakable",
          "ar": "شِباك يشكّلها بفكره ولا تنقطع"
        },
        {
          "en": "Lifted a garbage barge out of the water",
          "ar": "رفع بارجة نفايات من الماء"
        }
      ],
      "origin": {
        "en": "During Acts of Vengeance, the Uni-Power chose Peter for one job: stop the Tri-Sentinel. It left once he had.",
        "ar": "في أحداث «أفعال الانتقام» اختارت قوة الوحدة بيتر لمهمة واحدة: إيقاف التراي سنتينل. ثم رحلت حين أنجزها."
      },
      "related": [
        {"id": "captain-universe", "kind": "host"},
        {"id": "magneto", "kind": "enemy"},
        {"id": "hulk", "kind": "enemy"},
        {"id": "loki", "kind": "enemy"}
      ],
      "titles": [],
      "placement": {
        "below": "silver-surfer"
      }
    },
    {
      "slug": "zombie",
      "category": "antihero",
      "nameEn": "Zombie Spider-Man",
      "nameAr": "سبايدر مان الزومبي",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/2/2c/Marvel_Zombies_Vol_1_1_Second_Printing_Variant_Textless.jpg/revision/latest?cb=20071205235216",
      "species": "Human mutate",
      "powers": [
        {
          "en": "The Power Cosmic, from eating Galactus",
          "ar": "القوة الكونية بعد التهام جالاكتوس"
        },
        {
          "en": "All his spider powers after death",
          "ar": "كل قدرات العنكبوت بعد الموت"
        },
        {
          "en": "Feels no pain",
          "ar": "لا يشعر بالألم"
        },
        {
          "en": "Full of guilt after every meal",
          "ar": "يغمره الذنب بعد كل وجبة"
        },
        {
          "en": "One bite spreads the plague",
          "ar": "عضّة واحدة تنقل الوباء"
        }
      ],
      "origin": {
        "en": "In Marvel Zombies the hunger won, and Peter ate Mary Jane and Aunt May. He never stopped crying about it and he never stopped eating. He helped devour Galactus, crossed the universe, and decades later turned on the others to end the hunger at last.",
        "ar": "في عالم زومبي مارفل غلبه الجوع، فالتهم بيتر ماري جين والعمة ماي. لم يكفّ عن البكاء عليهما ولم يكفّ عن الأكل. شارك في التهام جالاكتوس وعبر الكون، وبعد عقود انقلب على البقية لينهي الجوع أخيرًا."
      },
      "titles": [],
      "placement": {
        "below": "firelord"
      },
      "affiliation": [
        "Kind: Zombie"
      ],
      "related": [{"id": "galactus", "kind": "enemy"},{"id": "mary-jane-watson", "kind": "love"},{"id": "luke-cage", "kind": "ally"},{"id": "aunt-may", "kind": "family"}]
    },
    {
      "slug": "six-arms",
      "affiliation": [],
      "nameEn": "Six-Armed Spider-Man",
      "nameAr": "سبايدر مان بستة أذرع",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/3/36/Peter_Parker_%28Earth-616%29_with_six_arms_from_Amazing_Spider-Man_Vol_1_100.jpg/revision/latest?cb=20150713182041",
      "species": "Human mutate",
      "powers": [
        {
          "en": "Four extra arms, grown from his own serum",
          "ar": "أربع أذرع إضافية نبتت من مصله هو"
        },
        {
          "en": "Every spider power, still all there",
          "ar": "قدراته العنكبوتية كلها باقية كما هي"
        },
        {
          "en": "Fought both Morbius and the Lizard",
          "ar": "قاتل موربيوس والسحلية كليهما"
        },
        {
          "en": "Cured with Curt Connors's help",
          "ar": "شُفي بمساعدة كيرت كونورز"
        }
      ],
      "origin": {
        "en": "Trying to be rid of his powers for good, Peter drank a serum of his own. It gave him four more arms instead.",
        "ar": "أراد بيتر أن يتخلص من قدراته إلى الأبد فشرب مصلًا صنعه بنفسه، فمنحه بدلًا من ذلك أربع أذرع أخرى."
      },
      "related": [
        {"id": "morbius", "kind": "ally"},
        {"id": "lizard", "kind": "enemy"}
      ],
      "titles": [
        "spider-man-1994"
      ],
      "placement": {
        "above": "miles-morales"
      }
    },
    {
      "slug": "man-spider",
      "affiliation": [],
      "nameEn": "Man-Spider",
      "nameAr": "مان سبايدر",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/4/4b/Savage_Spider-Man_Vol_1_2_Sandoval_Variant_Textless.jpg/revision/latest?cb=20240627105159",
      "species": "Human mutate",
      "powers": [
        {
          "en": "A giant spider's body, and four more arms",
          "ar": "جسد عنكبوت عملاق وأربع أذرع أخرى"
        },
        {
          "en": "Six eyes, mandibles, wrist spinnerets",
          "ar": "ست عيون وفكّان ومغازل في معصميه"
        },
        {
          "en": "Red webbing that ties minds to his",
          "ar": "شِباك حمراء تربط العقول بعقله"
        },
        {
          "en": "Feral: the spider drives, not Peter",
          "ar": "متوحش يقوده العنكبوت لا بيتر"
        },
        {
          "en": "Moults, and comes out human again",
          "ar": "ينسلخ فيخرج إنسانًا من جديد"
        }
      ],
      "origin": {
        "en": "Each time, a mutation let the spider in Peter take over: the Queen's, a disease on television, and the Immaculatum's picotech in Savage Spider-Man.",
        "ar": "في كل مرة أطلقت طفرةٌ العنكبوتَ الكامن في بيتر: طفرة الملكة، ومرض في المسلسل المتحرك، ثم تقنية الإيماكيولاتوم في «سبايدر مان المتوحش»."
      },
      "related": [
        {"id": "punisher", "kind": "ally"},
        {"id": "kraven", "kind": "ally"},
        {"id": "captain-america", "kind": "ally"}
      ],
      "titles": [
        "spider-man-1994"
      ],
      "placement": {
        "below": "ben-reilly"
      }
    },
    {
      "slug": "the-other",
      "affiliation": [
        "Avengers",
        "New Avengers"
      ],
      "nameEn": "Spider-Man, after The Other",
      "nameAr": "سبايدر مان بعد «الآخر»",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/8/88/Marvel_Knights_Spider-Man_Vol_1_22_Textless.jpg/revision/latest?cb=20121228204906",
      "species": "Human mutate",
      "powers": [
        {
          "en": "Lifts 20 tons, double his usual",
          "ar": "يرفع 20 طنًا، ضعف حمله المعتاد"
        },
        {
          "en": "Venom stingers in his arms; killed Morlun",
          "ar": "إبر سامة في ذراعيه قتلت مورلون"
        },
        {
          "en": "Organic webbing from his own forearms",
          "ar": "شِباك عضوية من ساعديه هو"
        },
        {
          "en": "Heals broken bones in minutes",
          "ar": "تلتئم عظامه المكسورة في دقائق"
        },
        {
          "en": "Night vision, and senses through his web",
          "ar": "رؤية ليلية، ويستشعر عبر شباكه"
        },
        {
          "en": "Faster, and sticks with any part of him",
          "ar": "أسرع، ويلتصق بأي جزء من جسده"
        }
      ],
      "origin": {
        "en": "Morlun beat Peter nearly to death. He accepted the spider inside him, shed his old skin, and came back stronger.",
        "ar": "أوشك مورلون أن يقتل بيتر ضربًا، فتقبّل العنكبوت الذي في داخله، وانسلخ من جلده القديم، وعاد أقوى."
      },
      "related": [{"id": "mary-jane-watson", "kind": "love"},{"id": "aunt-may", "kind": "family"},{"id": "iron-man", "kind": "mentor"},{"id": "morlun", "kind": "enemy"}],
      "titles": [],
      "placement": {
        "below": "daken"
      }
    },
    {
      "slug": "old-man-spider",
      "existing": "old-man-spider"
    },
    {
      "slug": "spider-carnage",
      "affiliation": [],
      "category": "villain",
      "nameEn": "Spider-Carnage",
      "nameAr": "سبايدر كارنيج",
      "image": "/art/spider-carnage.jpg",
      "species": "Symbiote host",
      "powers": [
        {
          "en": "Spider powers with Carnage on top",
          "ar": "قدرات العنكبوت يضاف إليها كارنيج"
        },
        {
          "en": "Grows blades and tendrils from the suit",
          "ar": "ينبت من بدلته شفرات ومجسّات"
        },
        {
          "en": "Builds a machine that can end all realities",
          "ar": "يبني جهازًا قادرًا على إنهاء كل العوالم"
        },
        {
          "en": "Hates clones enough to destroy everything",
          "ar": "يكره المستنسخين كرهًا يدفعه إلى تدمير كل شيء"
        }
      ],
      "origin": {
        "en": "In the world of the 1994 cartoon's last episodes, Peter Parker has lost his uncle, his aunt, and his certainty that he is not the clone. The Carnage symbiote finds him in that state. It takes a whole team of Spider-Men from other worlds to stop what comes next.",
        "ar": "في عالم الحلقات الأخيرة من مسلسل 1994، فقد بيتر باركر عمّه وعمّته، وفقد يقينه بأنه ليس المستنسخ. وعلى هذه الحال يجده سيمبيوت كارنيج. ويحتاج إيقاف ما يأتي بعد ذلك إلى فريق كامل من سبايدر مان جاؤوا من عوالم أخرى."
      },
      "related": [
        {"id": "spider-man", "kind": "variant"},
        {"id": "ben-reilly", "kind": "variant"},
        {"id": "carnage", "kind": "host"},
        {"id": "green-goblin", "kind": "ally"},
        {"id": "kingpin", "kind": "ally"},
        {"id": "the-beyonder", "kind": "enemy"},
        {"id": "madame-web", "kind": "enemy"}
      ],
      "titles": [
        "spider-man-1994"
      ],
      "placement": {
        "below": "swarm"
      }
    },
  ],
  "squirrel-girl": [],
  "star-lord": [
    {
      "slug": "tchalla",
      "existing": "star-lord-tchalla"
    },
    {
      "slug": "celestial",
      "affiliation": [
        "Guardians of the Galaxy",
        "Guardians of the Galaxy: MCU"
      ],
      "nameEn": "Celestial Star-Lord",
      "nameAr": "ستار لورد السماوي",
      "image": "/art/star-lord-celestial.jpg",
      "species": "Human hybrid",
      "powers": [
        {
          "en": "Ego's Celestial light, drawn from his core",
          "ar": "نور إيغو السماوي، يستمده من نواته"
        },
        {
          "en": "Energy constructs, even a giant Pac-Man",
          "ar": "مجسّمات من الطاقة، حتى باك مان عملاق"
        },
        {
          "en": "Flies, and raises the planet's rock to fight",
          "ar": "يطير، ويرفع صخور الكوكب ليقاتل بها"
        },
        {
          "en": "Matched Ego at the core of his own planet",
          "ar": "جارى إيغو في قلب كوكبه نفسه"
        },
        {
          "en": "Immortal while the light at Ego's core lasts",
          "ar": "خالد ما دام النور في نواة إيغو"
        },
        {
          "en": "The only child of Ego's who could wield it",
          "ar": "الوحيد من أبناء إيغو القادر على حمله"
        }
      ],
      "origin": {
        "en": "On Ego's planet Peter learned his father was a Celestial, and that he alone of Ego's children could draw on the light at its core. He turned it on Ego the moment he learned Ego had killed his mother.",
        "ar": "على كوكب إيغو عرف بيتر أن أباه سماوي، وأنه وحده من بين أبنائه يقدر على استمداد النور الكامن في نواته. ثم وجّهه ضد إيغو في اللحظة التي عرف فيها أنه قتل أمه."
      },
      "related": [{"id": "ego", "kind": "family"},{"id": "yondu", "kind": "mentor"},{"id": "yondu", "kind": "family"},{"id": "gamora", "kind": "love"},{"id": "rocket", "kind": "friend"},{"id": "mantis", "kind": "ally"},{"id": "drax", "kind": "ally"},{"id": "groot", "kind": "ally"}],
      "titles": [
        "guardians-of-the-galaxy-vol-2"
      ],
      "placement": {
        "below": "xemnu"
      }
    },
  ],
  "beetle": [
    {
      "slug": "janice-lincoln",
      "affiliation": [
        "Sinister Syndicate",
        "Sinister Six"
      ],
      "category": "villain",
      "nameEn": "The Beetle (Janice Lincoln)",
      "nameAr": "بيتل (جانيس لينكولن)",
      "image": "/art/beetle-janice-lincoln.jpg",
      "species": "Human",
      "powers": [
        {
          "en": "Winged armour that flies",
          "ar": "درع مجنّح يطير"
        },
        {
          "en": "Energy blasts from the gauntlets",
          "ar": "قذائف طاقة من القفازين"
        },
        {
          "en": "A trained lawyer, and a better planner",
          "ar": "محامية متمرسة، وأبرع في التخطيط"
        },
        {
          "en": "Founded her own all-female crew",
          "ar": "أسست عصابتها الخاصة من النساء"
        }
      ],
      "origin": {
        "en": "Tombstone's daughter, who could have stayed in law and preferred the family business. She fought Captain America, robbed people with Boomerang's sorry Sinister Six, and now leads the Syndicate.",
        "ar": "ابنة شاهد القبر، كان بوسعها أن تبقى في المحاماة ففضّلت مهنة العائلة. قاتلت كابتن أمريكا، وسرقت مع فريق بوميرانغ البائس من الستة الأشرار، وهي الآن تقود السنديكيت."
      },
      "titles": [],
      "placement": {
        "below": "beetle"
      },
      "related": [{"id": "boomerang", "kind": "ally"},{"id": "spider-man", "kind": "enemy"},{"id": "tombstone", "kind": "family"},{"id": "randy-robertson", "kind": "love"}]
    },
  ],
  "black-cat": [
    {
      "slug": "animated-1994",
      "affiliation": [],
      "category": "antihero",
      "nameEn": "Black Cat (1994 animated series)",
      "nameAr": "القطة السوداء (مسلسل 1994)",
      "image": "/art/black-cat-1994.jpg",
      "species": "Human mutate",
      "powers": [
        {
          "en": "A super-soldier serum better than Cap's",
          "ar": "مصل جندي خارق يفوق مصل كابتن أمريكا"
        },
        {
          "en": "Changes in and out of the form at will",
          "ar": "تدخل الهيئة وتخرج منها متى شاءت"
        },
        {
          "en": "Taller, stronger, and white-haired",
          "ar": "أطول وأقوى وبشعر أبيض"
        },
        {
          "en": "Fights vampires with Morbius and Blade",
          "ar": "تقاتل مصاصي الدماء مع موربيوس وبليد"
        }
      ],
      "origin": {
        "en": "In the cartoon Felicia is a shy heiress whose father memorised Captain America's serum. The Kingpin has it tested on her, and the Black Cat turns on him and becomes Spider-Man's partner, and more, for a while.",
        "ar": "في المسلسل الكرتوني فيليشيا وريثة خجولة حفظ أبوها تركيبة مصل كابتن أمريكا. يجرّبها كينغ بن عليها، فتنقلب القطة السوداء عليه وتصير شريكة سبايدر مان، وأكثر من ذلك لفترة."
      },
      "titles": [
        "spider-man-1994"
      ],
      "placement": {
        "below": "ezekiel-sims"
      },
      "related": [{"id": "spider-man", "kind": "love"},{"id": "morbius", "kind": "ally"},{"id": "kingpin", "kind": "enemy"},{"id": "jack-o-lantern", "kind": "love"}]
    },
  ],
  "electro": [
    {
      "slug": "amazing-spider-man-2",
      "affiliation": [],
      "category": "villain",
      "nameEn": "Electro (The Amazing Spider-Man 2)",
      "nameAr": "إلكترو (سبايدر مان المذهل 2)",
      "image": "/art/electro-asm2.jpg",
      "species": "Human mutate",
      "powers": [
        {
          "en": "A body made of living electricity",
          "ar": "جسد من كهرباء حيّة"
        },
        {
          "en": "Drains a whole city's power grid",
          "ar": "يستنزف شبكة كهرباء مدينة كاملة"
        },
        {
          "en": "Vanishes into the wires and out again",
          "ar": "يختفي داخل الأسلاك ويخرج منها"
        },
        {
          "en": "Flies and throws lightning",
          "ar": "يطير ويقذف الصواعق"
        },
        {
          "en": "Stronger still on an arc reactor",
          "ar": "يزداد قوة بمفاعل القوس"
        }
      ],
      "origin": {
        "en": "Max Dillon designed the grid that lights New York, and nobody at Oscorp knew his name. A fall into a tank of electric eels changed that, and Spider-Man, his only hero, forgetting him in Times Square did the rest.",
        "ar": "صمّم ماكس ديلون الشبكة التي تضيء نيويورك، ولم يعرف أحد في أوسكورب اسمه. غيّر ذلك سقوطه في حوض أنقليس كهربائي، ثم أكمل الباقي سبايدر مان، بطله الوحيد، حين نسيه في تايمز سكوير."
      },
      "titles": [
        "the-amazing-spider-man-2",
        "spider-man-no-way-home"
      ],
      "placement": {
        "above": "sandman"
      },
      "related": [
        {
          "id": "spider-man-andrew",
          "kind": "enemy"
        }
      ]
    },
    {
      "slug": "francine-frye",
      "affiliation": [
        "Sinister Syndicate",
        "Sinister Six"
      ],
      "category": "villain",
      "nameEn": "Electro (Francine Frye)",
      "nameAr": "إلكترو (فرانسين فراي)",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/7/76/Francine_Frye_%28Earth-616%29_from_Sinister_War_Vol_1_1_Handbook_Variant_cover.jpg/revision/latest?cb=20250205082849",
      "species": "Human mutate",
      "powers": [
        {
          "en": "All of Max Dillon's power, taken from him",
          "ar": "قدرات ماكس ديلون كلها، أخذتها منه"
        },
        {
          "en": "Lightning from her fingertips",
          "ar": "صواعق من أطراف أصابعها"
        },
        {
          "en": "Killed the first Electro with a kiss",
          "ar": "قتلت إلكترو الأول بقبلة"
        },
        {
          "en": "Fights beside the Beetle's crew",
          "ar": "تقاتل إلى جانب عصابة بيتل"
        }
      ],
      "origin": {
        "en": "A villain fan whom Electro killed by accident, brought back as a clone by the Jackal. When the machine meant to give Max his powers back chose her instead, she took the rest with a kiss and kept the name.",
        "ar": "معجبة بالأشرار قتلها إلكترو خطأً، ثم أعادها الجاكال نسخةً مستنسخة. اختارتها الآلة التي كان يُفترض أن تعيد إلى ماكس قدراته، فأخذت ما بقي منها بقبلة واحتفظت بالاسم."
      },
      "titles": [],
      "placement": {
        "below": "electro"
      },
      "related": [
        {
          "id": "beetle",
          "kind": "ally"
        }
      ]
    },
  ],
  "hobgoblin": [
    {
      "slug": "ned-leeds",
      "affiliation": [],
      "category": "antivillain",
      "nameEn": "Hobgoblin (Ned Leeds)",
      "nameAr": "الهوبغوبلن (نيد ليدز)",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/1/13/Edward_Leeds_%28Earth-616%29_from_Amazing_Spider-Man_Vol_5_68_001.jpg/revision/latest?cb=20210712011844",
      "species": "Human",
      "powers": [
        {
          "en": "Goblin glider and pumpkin bombs",
          "ar": "زلّاجة الغوبلن وقنابل اليقطين"
        },
        {
          "en": "Brainwashed to believe he was the real one",
          "ar": "غُسل دماغه حتى ظنّ أنه الأصلي"
        },
        {
          "en": "Without the goblin strength of the original",
          "ar": "بلا قوة الغوبلن التي للأصلي"
        },
        {
          "en": "A reporter who knows how to dig",
          "ar": "صحفي يجيد التنقيب"
        }
      ],
      "origin": {
        "en": "For years Marvel's answer to who the Hobgoblin was. In truth Roderick Kingsley had brainwashed the Daily Bugle reporter into wearing the mask for him, and let him be killed for it when the heat came.",
        "ar": "ظلّ سنوات جواب مارفل عن هوية الهوبغوبلن. والحقيقة أن رودريك كينغسلي غسل دماغ صحفي الديلي بيوغل ليرتدي القناع بدلًا منه، ثم تركه يُقتل بسببه حين اشتد الخناق."
      },
      "titles": [],
      "placement": {
        "below": "hobgoblin"
      },
      "related": [{"id": "spider-man", "kind": "enemy"},{"id": "betty-brant", "kind": "love"}]
    },
  ],
  "kingpin": [
    {
      "slug": "daredevil-series",
      "affiliation": [],
      "category": "villain",
      "nameEn": "Kingpin (Daredevil series)",
      "nameAr": "كينغ بن (مسلسل ديرديفل)",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/7/78/Wilson_Fisk_%28Earth-199999%29_from_Marvel%27s_Daredevil_Season_1_4_001.jpg/revision/latest?cb=20150411014557",
      "species": "Human",
      "powers": [
        {
          "en": "Beats men to death with his hands",
          "ar": "يضرب الرجال حتى الموت بيديه"
        },
        {
          "en": "Owns police, judges and newspapers",
          "ar": "يملك الشرطة والقضاة والصحف"
        },
        {
          "en": "Takes an arrow and keeps coming",
          "ar": "يصيبه سهم فيواصل التقدّم"
        },
        {
          "en": "Runs New York, even from a cell",
          "ar": "يدير نيويورك، ولو من زنزانة"
        }
      ],
      "origin": {
        "en": "Shy, cultured and terrifying. He killed his father with a hammer as a boy, built an empire in secret, and loves Vanessa with everything he has. Daredevil has put him away more than once, and each time he comes back bigger.",
        "ar": "خجول ومثقف ومخيف. قتل أباه بمطرقة وهو صبي، وبنى إمبراطورية في الخفاء، ويحب فانيسا بكل ما فيه. زجّ به ديرديفل في السجن أكثر من مرة، وفي كل مرة يعود أكبر."
      },
      "titles": [
        "daredevil-s1",
        "daredevil-s2",
        "daredevil-s3",
        "echo-s1",
        "daredevil-born-again-s1",
        "daredevil-born-again-s2"
      ],
      "placement": {
        "below": "callisto"
      },
      "related": [{"id": "daredevil", "kind": "enemy"},{"id": "echo", "kind": "enemy"},{"id": "vanessa-fisk", "kind": "love"}]
    },
    {
      "slug": "spider-verse",
      "affiliation": [],
      "category": "villain",
      "nameEn": "Kingpin (Into the Spider-Verse)",
      "nameAr": "كينغ بن (عبر عالم العنكبوت)",
      "image": "/art/kingpin-spider-verse.jpg",
      "species": "Human",
      "powers": [
        {
          "en": "Killed Spider-Man with two fists",
          "ar": "قتل سبايدر مان بقبضتيه"
        },
        {
          "en": "As wide as a doorway, and fast with it",
          "ar": "بعرض باب، وسريع رغم ذلك"
        },
        {
          "en": "Paid for a machine that opens universes",
          "ar": "موّل آلة تفتح الأكوان"
        },
        {
          "en": "The Prowler and Doc Ock work for him",
          "ar": "يعمل عنده المتربّص ودوك أوك"
        }
      ],
      "origin": {
        "en": "His wife and son saw him beating Spider-Man, ran from him, and died in a car crash. He is ready to tear the city open to pull another Vanessa and Richard out of another universe, and he will not hear that it cannot work.",
        "ar": "رأته زوجته وابنه يضرب سبايدر مان فهربا منه وماتا في حادث سيارة. وهو مستعد لأن يمزّق المدينة ليجلب فانيسا وريتشارد آخرين من كون آخر، ولا يريد أن يسمع أن ذلك مستحيل."
      },
      "titles": [
        "spider-man-into-the-spider-verse"
      ],
      "placement": {
        "below": "yelena-belova"
      },
      "related": [{"id": "miles-morales", "kind": "enemy"},{"id": "vanessa-fisk", "kind": "love"},{"id": "the-rose", "kind": "family"}]
    },
    {
      "slug": "mayor-fisk",
      "affiliation": [],
      "category": "villain",
      "nameEn": "Mayor Fisk (Devil's Reign)",
      "nameAr": "العمدة فيسك (عهد الشيطان)",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/3/38/Devil%27s_Reign_Vol_1_1_Lee_Variant_Textless.jpg/revision/latest?cb=20250624034116",
      "species": "Human",
      "powers": [
        {
          "en": "Mayor of New York, and the law itself",
          "ar": "عمدة نيويورك، والقانون بنفسه"
        },
        {
          "en": "A cane that controls minds",
          "ar": "عصا تتحكم في العقول"
        },
        {
          "en": "Sends Thunderbolt squads after heroes",
          "ar": "يرسل فرق الثندربولتس خلف الأبطال"
        },
        {
          "en": "The strength of several big men",
          "ar": "قوة عدة رجال ضخام"
        }
      ],
      "origin": {
        "en": "Fisk feeds the city while Hydra has it cut off, rigs the election that follows, and becomes mayor. When he learns that Daredevil has wiped a secret from his memory, he outlaws every masked hero in New York.",
        "ar": "يطعم فيسك المدينة حين تعزلها هايدرا، ثم يزوّر الانتخابات التالية ويصير عمدة. وحين يكتشف أن ديرديفل محا سرًّا من ذاكرته، يحظر كل الأبطال المقنّعين في نيويورك."
      },
      "titles": [],
      "placement": {
        "below": "kingpin"
      },
      "related": [
        {
          "id": "daredevil",
          "kind": "enemy"
        },
        {
          "id": "luke-cage",
          "kind": "enemy"
        },
        {
          "id": "spider-man",
          "kind": "enemy"
        }
      ]
    },
    {
      "slug": "daredevil-2003",
      "affiliation": [],
      "category": "villain",
      "nameEn": "Kingpin (2003 film)",
      "nameAr": "كينغ بن (فيلم 2003)",
      "image": "/art/kingpin-2003.jpg",
      "species": "Human",
      "powers": [
        {
          "en": "Tosses Daredevil around a room",
          "ar": "يقذف ديرديفل في أرجاء الغرفة"
        },
        {
          "en": "Hires Bullseye to do his killing",
          "ar": "يستأجر بولزآي ليقتل عنه"
        },
        {
          "en": "A crime boss most think is a myth",
          "ar": "زعيم جريمة يظنه الناس أسطورة"
        }
      ],
      "origin": {
        "en": "He began as another boss's enforcer, and the boxer he killed back then was Matt Murdock's father. Years later he has Elektra's family murdered as well, and Daredevil comes to his office to settle both.",
        "ar": "بدأ رجلَ ضربٍ عند زعيم آخر، وكان الملاكم الذي قتله آنذاك والد مات مردوك. وبعد سنوات يأمر بقتل عائلة إلكترا أيضًا، فيأتي ديرديفل إلى مكتبه ليصفّي الحسابين."
      },
      "titles": [
        "daredevil-2003"
      ],
      "placement": {
        "below": "colleen-wing"
      },
      "related": [
        {
          "id": "bullseye",
          "kind": "ally"
        },
        {
          "id": "daredevil",
          "kind": "enemy"
        }
      ]
    },
    {
      "slug": "ultimate",
      "affiliation": [],
      "category": "villain",
      "nameEn": "Ultimate Kingpin",
      "nameAr": "كينغ بن ألتيميت",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/e/e8/Wilson_Fisk_%28Earth-1610%29_and_Peter_Parker_%28Earth-1610%29_from_Ultimate_Spider-Man_Vol_1_10_001.jpg/revision/latest?cb=20091009191249",
      "species": "Human",
      "powers": [
        {
          "en": "Enormous size and strength",
          "ar": "ضخامة وقوة هائلتان"
        },
        {
          "en": "Electro and Elektra on his payroll",
          "ar": "إلكترو وإلكترا على كشف رواتبه"
        },
        {
          "en": "Every witness and judge has a price",
          "ar": "لكل شاهد وقاضٍ عنده ثمن"
        },
        {
          "en": "Even owns the rights to Spider-Man's face",
          "ar": "يملك حتى حقوق صورة سبايدر مان"
        }
      ],
      "origin": {
        "en": "The first enemy a young Spider-Man could not simply beat, because the law works for him. He robs, bribes and kills to rule New York, and the only person he cares about is Vanessa, who lies in a coma.",
        "ar": "أول عدو لم يستطع سبايدر مان الصغير أن يهزمه ببساطة، لأن القانون يعمل لحسابه. يسرق ويرشو ويقتل ليحكم نيويورك، ولا يهمه أحد سوى فانيسا الراقدة في غيبوبة."
      },
      "titles": [],
      "placement": {
        "below": "misty-knight"
      },
      "related": [{"id": "spider-man", "kind": "enemy"},{"id": "vanessa-fisk", "kind": "love"}]
    },
  ],
  "kraven": [
    {
      "slug": "kraven-the-hunter-film",
      "affiliation": [],
      "category": "antihero",
      "nameEn": "Kraven the Hunter (2024 film)",
      "nameAr": "كرايفن الصياد (فيلم 2024)",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/e/e7/Kraven_the_Hunter_%28film%29_poster_texless_001.png/revision/latest?cb=20241215135321",
      "species": "Human mutate",
      "powers": [
        {
          "en": "The strength and speed of big cats",
          "ar": "قوة السنّوريات الكبيرة وسرعتها"
        },
        {
          "en": "Senses sharp enough to track by scent",
          "ar": "حواس حادة تتعقّب بالرائحة"
        },
        {
          "en": "Hunts barehanded and barefoot",
          "ar": "يصطاد حافيًا بيديه العاريتين"
        },
        {
          "en": "Animals treat him as one of their own",
          "ar": "تعامله الحيوانات كواحد منها"
        }
      ],
      "origin": {
        "en": "The son of a Russian crime lord, mauled by a lion and saved by Calypso's potion. He crosses the poachers and gangsters of the world off a list one by one, until his own father is the name that is left.",
        "ar": "ابن زعيم جريمة روسي هاجمه أسد وأنقذته جرعة كاليبسو. يشطب صيادي الحيوانات ورجال العصابات من قائمته واحدًا واحدًا، إلى أن يبقى فيها اسم أبيه."
      },
      "titles": [
        "kraven-the-hunter"
      ],
      "placement": {
        "below": "kraven"
      },
      "related": [
        {
          "id": "calypso",
          "kind": "love"
        }
      ]
    },
    {
      "slug": "marvels-spider-man-2",
      "affiliation": [],
      "category": "villain",
      "nameEn": "Kraven (Marvel's Spider-Man 2 game)",
      "nameAr": "كرايفن (لعبة سبايدر مان 2)",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/1/14/Sergei_Kravinoff_%28Earth-1048%29_from_Marvel%27s_Spider-Man_2_001.png/revision/latest?cb=20231021234806",
      "species": "Human mutate",
      "powers": [
        {
          "en": "Overpowers Spider-Man hand to hand",
          "ar": "يغلب سبايدر مان بيديه"
        },
        {
          "en": "Holds his own against the black suit",
          "ar": "يصمد أمام البذلة السوداء"
        },
        {
          "en": "Commands an army of hunters",
          "ar": "يقود جيشًا من الصيادين"
        },
        {
          "en": "Immune to the Scorpion's poison",
          "ar": "منيع ضد سمّ سكوربيون"
        }
      ],
      "origin": {
        "en": "Dying of cancer, Kraven brings his hunters to New York to find someone who can kill him properly. He goes through the Scorpion, the Vulture, Electro and the Shocker first, and finds what he came for in Venom.",
        "ar": "يحتضر كرايفن بالسرطان، فيأتي بصياديه إلى نيويورك بحثًا عمّن يستحق أن يقتله. يقضي أولًا على سكوربيون وفَلتشر وإلكترو وشوكر، ثم يجد في فينوم ما جاء من أجله."
      },
      "titles": [],
      "placement": {
        "below": "fantomex"
      },
      "related": [{"id": "spider-man", "kind": "enemy"},{"id": "miles-morales", "kind": "enemy"},{"id": "venom", "kind": "enemy"},{"id": "chameleon", "kind": "family"}]
    },
  ],
  "lizard": [
    {
      "slug": "the-amazing-spider-man",
      "affiliation": [],
      "category": "villain",
      "nameEn": "The Lizard (The Amazing Spider-Man)",
      "nameAr": "السحلية (سبايدر مان المذهل)",
      "image": "/art/lizard-asm.jpg",
      "species": "Human mutate",
      "powers": [
        {
          "en": "Tosses cars off a bridge",
          "ar": "يقذف السيارات من فوق جسر"
        },
        {
          "en": "Regrows a lost limb in seconds",
          "ar": "يستعيد طرفًا مقطوعًا في ثوانٍ"
        },
        {
          "en": "Keeps the scientist's mind and voice",
          "ar": "يحتفظ بعقل العالم وصوته"
        },
        {
          "en": "Climbs walls, with claws and a tail",
          "ar": "يتسلق الجدران، وله مخالب وذيل"
        }
      ],
      "origin": {
        "en": "Curt Connors wants his arm back, and the formula Peter gives him works far too well. As the Lizard he decides that everyone would be better off without human weakness, and sets out to turn the whole city into lizards.",
        "ar": "يريد كيرت كونورز أن يستعيد ذراعه، فتنجح المعادلة التي أعطاه إياها بيتر أكثر مما ينبغي. يقتنع وهو السحلية بأن الناس أفضل بلا ضعف بشري، فيسعى إلى تحويل المدينة كلها إلى سحالٍ."
      },
      "titles": [
        "the-amazing-spider-man",
        "spider-man-no-way-home"
      ],
      "placement": {
        "below": "lizard"
      },
      "related": [
        {
          "id": "spider-man-andrew",
          "kind": "enemy"
        }
      ]
    },
    {
      "slug": "earth-65",
      "affiliation": [],
      "category": "antivillain",
      "nameEn": "The Lizard of Earth-65 (Peter Parker)",
      "nameAr": "سحلية الأرض-65 (بيتر باركر)",
      "image": "/art/lizard-earth-65.jpg",
      "species": "Human mutate",
      "powers": [
        {
          "en": "Superhuman strength and speed",
          "ar": "قوة وسرعة خارقتان"
        },
        {
          "en": "Tough scales, claws and a tail",
          "ar": "حراشف صلبة ومخالب وذيل"
        },
        {
          "en": "Peter Parker's mind, drowned in anger",
          "ar": "عقل بيتر باركر، غارقًا في الغضب"
        }
      ],
      "origin": {
        "en": "In Gwen's world Peter was never bitten. Bullied at school and longing to be special like Spider-Woman, he drank Connors's formula and attacked the prom. She stopped him, and he died in his best friend's arms.",
        "ar": "في عالم غوين لم يُلدغ بيتر قط. كان يتعرض للتنمر ويتمنى أن يكون مميزًا مثل المرأة العنكبوت، فشرب معادلة كونورز وهاجم حفل المدرسة. أوقفته هي، فمات بين ذراعي أعز صديقاته."
      },
      "titles": [],
      "placement": {
        "below": "karolina-dean"
      },
      "related": [{"id": "gwen-stacy", "kind": "enemy"},{"id": "aunt-may", "kind": "family"},{"id": "ben-parker", "kind": "family"}]
    },
  ],
  "mister-negative": [
    {
      "slug": "marvels-spider-man",
      "affiliation": [
        "Sinister Six"
      ],
      "category": "antivillain",
      "nameEn": "Mister Negative (Marvel's Spider-Man game)",
      "nameAr": "مستر نيغاتيف (لعبة سبايدر مان)",
      "image": "/art/mister-negative-game.jpg",
      "species": "Human mutate",
      "powers": [
        {
          "en": "Blasts and blades of negative energy",
          "ar": "قذائف ونصال من الطاقة السالبة"
        },
        {
          "en": "Corrupts people and fills them with power",
          "ar": "يفسد الناس ويملؤهم بالقوة"
        },
        {
          "en": "Summons a giant demon of energy",
          "ar": "يستدعي شيطانًا عملاقًا من الطاقة"
        },
        {
          "en": "Reached into Peter and made Anti-Venom",
          "ar": "دخل عقل بيتر فصنع أنتي-فينوم"
        }
      ],
      "origin": {
        "en": "New York's kindest man runs its shelters by day. An Oscorp test on him as a child killed his parents, and by night his Inner Demons are taking the company apart to make Norman Osborn pay.",
        "ar": "ألطف رجل في نيويورك يدير ملاجئها نهارًا. تجربة أجرتها أوسكورب عليه في طفولته قتلت والديه، وفي الليل تفكّك عصابته، الشياطين الداخلية، الشركة قطعة قطعة ليدفع نورمان أوزبورن الثمن."
      },
      "titles": [],
      "placement": {
        "below": "mister-negative"
      },
      "related": [
        {
          "id": "spider-man",
          "kind": "enemy"
        },
        {
          "id": "miles-morales",
          "kind": "enemy"
        },
        {
          "id": "green-goblin",
          "kind": "enemy"
        }
      ]
    },
  ],
  "morbius": [
    {
      "slug": "morbius-film",
      "affiliation": [],
      "category": "antihero",
      "nameEn": "Morbius (2022 film)",
      "nameAr": "موربيوس (فيلم 2022)",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/c/cf/Morbius_%28film%29_poster_001_Textless.jpg/revision/latest?cb=20211218223707",
      "species": "Vampire",
      "powers": [
        {
          "en": "Rides the wind currents like a bat",
          "ar": "يركب تيارات الهواء كالخفاش"
        },
        {
          "en": "Echolocation that maps a whole city",
          "ar": "يحدّد المواقع بالصدى في مدينة كاملة"
        },
        {
          "en": "Vampire strength, speed and claws",
          "ar": "قوة مصاص دماء وسرعته ومخالبه"
        },
        {
          "en": "Calls bats by the thousand",
          "ar": "ينادي الخفافيش بالآلاف"
        },
        {
          "en": "Artificial blood keeps him sane, for a while",
          "ar": "دم صناعي يبقيه عاقلًا، إلى حين"
        }
      ],
      "origin": {
        "en": "A doctor dying of a blood disease splices himself with vampire bats and wakes up strong, fast and starving. He tries to live on the artificial blood he invented, while his oldest friend takes the same cure and enjoys it.",
        "ar": "طبيب يحتضر بمرض في الدم يدمج جيناته بجينات خفافيش مصاصة للدماء، فيستيقظ قويًّا وسريعًا وجائعًا. يحاول العيش على الدم الصناعي الذي اخترعه، بينما يأخذ أقدم أصدقائه العلاج نفسه ويستمتع به."
      },
      "related": [],
      "titles": [
        "morbius"
      ],
      "placement": {
        "below": "morbius"
      }
    },
  ],
  "mysterio": [
    {
      "slug": "far-from-home",
      "affiliation": [],
      "category": "villain",
      "nameEn": "Mysterio (Far From Home)",
      "nameAr": "ميستيريو (بعيدًا عن الوطن)",
      "image": "/art/mysterio-far-from-home.jpg",
      "species": "Human",
      "powers": [
        {
          "en": "Illusions the size of a city",
          "ar": "أوهام بحجم مدينة"
        },
        {
          "en": "Hundreds of armed drones inside them",
          "ar": "مئات الطائرات المسيّرة المسلّحة داخلها"
        },
        {
          "en": "Controls Stark's EDITH satellites",
          "ar": "يتحكم في أقمار إيديث التابعة لستارك"
        },
        {
          "en": "Lies well enough to fool Nick Fury",
          "ar": "يكذب ببراعة تخدع نيك فيوري"
        }
      ],
      "origin": {
        "en": "A hero from another Earth, or so he says. Quentin Beck built Tony Stark's holograms and was fired for being unstable, and now he stages monsters so that he can be seen beating them. His last trick outlives him.",
        "ar": "بطل من أرض أخرى، أو هكذا يقول. صنع كوينتن بيك صور توني ستارك المجسّمة ثم طُرد لعدم اتزانه، وهو الآن يختلق وحوشًا كي يراه الناس يهزمها. وخدعته الأخيرة تعيش بعده."
      },
      "titles": [
        "spider-man-far-from-home"
      ],
      "placement": {
        "below": "mysterio"
      },
      "related": [
        {
          "id": "spider-man-tom",
          "kind": "enemy"
        }
      ]
    },
    {
      "slug": "old-man-logan",
      "affiliation": [],
      "category": "villain",
      "nameEn": "Mysterio (Old Man Logan)",
      "nameAr": "ميستيريو (لوغان العجوز)",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/1/10/Quentin_Beck_%28Earth-807128%29_from_Wolverine_Vol_3_70_001.jpg/revision/latest?cb=20200601030438",
      "species": "Human",
      "powers": [
        {
          "en": "An illusion that fooled Wolverine's senses",
          "ar": "وهم خدع حواس وولفرين نفسها"
        },
        {
          "en": "Destroyed the X-Men without a punch",
          "ar": "قضى على الإكس-من بلا لكمة واحدة"
        },
        {
          "en": "Broke Wolverine for fifty years",
          "ar": "حطّم وولفرين خمسين عامًا"
        }
      ],
      "origin": {
        "en": "On the night the villains won, he made Wolverine see forty supervillains storming the mansion. Logan killed every one of them, and then the picture faded and his own X-Men lay on the floor.",
        "ar": "ليلةَ انتصر الأشرار، جعل وولفرين يرى أربعين شريرًا يقتحمون القصر. قتلهم لوغان جميعًا، ثم تلاشت الصورة فإذا برفاقه الإكس-من على الأرض."
      },
      "titles": [],
      "placement": {
        "below": "vulture"
      },
      "related": [
        {
          "id": "wolverine",
          "kind": "enemy"
        }
      ]
    },
  ],
  "rhino": [
    {
      "slug": "amazing-spider-man-2",
      "affiliation": [],
      "category": "villain",
      "nameEn": "Rhino (The Amazing Spider-Man 2)",
      "nameAr": "الكركدن (سبايدر مان المذهل 2)",
      "image": "/art/rhino-asm2.jpg",
      "species": "Human",
      "powers": [
        {
          "en": "A walking tank shaped like a rhino",
          "ar": "دبابة ماشية على شكل كركدن"
        },
        {
          "en": "Machine guns and rockets on both arms",
          "ar": "رشاشات وصواريخ على الذراعين"
        },
        {
          "en": "Charges on all fours",
          "ar": "ينقضّ على أربع"
        }
      ],
      "origin": {
        "en": "A Russian gangster whom Spider-Man left hanging with his trousers down. Oscorp breaks him out of prison and hands him a war machine, and he takes it straight down the middle of the street.",
        "ar": "رجل عصابات روسي تركه سبايدر مان معلّقًا وقد سقط سرواله. تُخرجه أوسكورب من السجن وتعطيه آلة حرب، فينزل بها إلى وسط الشارع مباشرة."
      },
      "titles": [
        "the-amazing-spider-man-2"
      ],
      "placement": {
        "below": "rhino"
      },
      "related": [
        {
          "id": "spider-man-andrew",
          "kind": "enemy"
        }
      ]
    },
  ],
  "sandman": [
    {
      "slug": "spider-man-3",
      "affiliation": [],
      "category": "antivillain",
      "nameEn": "Sandman (Spider-Man 3)",
      "nameAr": "ساندمان (سبايدر مان 3)",
      "image": "/art/sandman-spider-man-3.jpg",
      "species": "Human mutate",
      "powers": [
        {
          "en": "Turns wholly or partly into sand",
          "ar": "يتحول كله أو بعضه إلى رمل"
        },
        {
          "en": "Grows into a giant of sand",
          "ar": "يكبر حتى يصير عملاقًا من رمل"
        },
        {
          "en": "Fists that become hammers",
          "ar": "قبضتان تصيران مطرقتين"
        },
        {
          "en": "Blows away as a cloud of dust",
          "ar": "يمضي سحابةً من غبار"
        }
      ],
      "origin": {
        "en": "Flint Marko steals for his sick daughter, and one of those robberies killed Ben Parker by accident. A particle accelerator turns him to sand while he is running from the police. He asks Peter for forgiveness, and gets it.",
        "ar": "يسرق فلينت ماركو من أجل ابنته المريضة، وفي إحدى تلك السرقات قُتل بن باركر خطأً. يحوّله مسرّع جسيمات إلى رمل وهو هارب من الشرطة. يطلب الصفح من بيتر فيناله."
      },
      "titles": [
        "spider-man-3",
        "spider-man-no-way-home"
      ],
      "placement": {
        "below": "sandman"
      },
      "related": [
        {
          "id": "spider-man-tobey",
          "kind": "enemy"
        }
      ]
    },
  ],
  "scorpion": [
    {
      "slug": "venom",
      "affiliation": [
        "Sinister Six"
      ],
      "category": "villain",
      "nameEn": "Venom (Mac Gargan)",
      "nameAr": "فينوم (ماك غارغان)",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/8/84/MacDonald_Gargan_%28Earth-616%29_and_Venom_%28Symbiote%29_%28Earth-616%29_from_Civil_War_Choosing_Sides_Vol_1_1_001.jpg/revision/latest?cb=20260322002126",
      "species": "Symbiote host",
      "powers": [
        {
          "en": "The Venom symbiote's full strength",
          "ar": "قوة سيمبيوت فينوم كاملة"
        },
        {
          "en": "Invisible to Spider-Man's spider-sense",
          "ar": "لا تشعر به الحاسة العنكبوتية"
        },
        {
          "en": "A jaw that opens wide enough to eat people",
          "ar": "فكّ يتسع حتى يأكل الناس"
        },
        {
          "en": "Passed as Spider-Man on Osborn's team",
          "ar": "انتحل سبايدر مان في فريق أوزبورن"
        }
      ],
      "origin": {
        "en": "The symbiote left Eddie Brock and chose the Scorpion, who hates Spider-Man just as much. Osborn used him in the Thunderbolts, then dressed him up as Spider-Man for his Dark Avengers, where he had to be stopped from eating people.",
        "ar": "ترك السيمبيوت إيدي بروك واختار سكوربيون، الذي يكره سبايدر مان بالقدر نفسه. استعمله أوزبورن في الثندربولتس، ثم ألبسه زي سبايدر مان في فريق المنتقمين المظلمين، حيث كان لا بد من منعه من أكل الناس."
      },
      "titles": [],
      "placement": {
        "below": "venom"
      },
      "related": [
        {
          "id": "spider-man",
          "kind": "enemy"
        }
      ]
    },
  ],
  "shocker": [
    {
      "slug": "homecoming",
      "affiliation": [],
      "category": "villain",
      "nameEn": "Shocker (Homecoming)",
      "nameAr": "شوكر (العودة للوطن)",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/a/a6/Herman_Schultz_%28Earth-199999%29_from_Spider-Man_Homecoming_002.jpg/revision/latest?cb=20190120090624",
      "species": "Human",
      "powers": [
        {
          "en": "One gauntlet that hits like a car crash",
          "ar": "قفاز واحد يضرب كاصطدام سيارة"
        },
        {
          "en": "Throws a school bus with a punch",
          "ar": "يقذف حافلة مدرسية بلكمة"
        },
        {
          "en": "Alien parts inside an Avengers weapon",
          "ar": "قطع فضائية داخل سلاح من المنتقمين"
        }
      ],
      "origin": {
        "en": "One of the Vulture's salvage crew. He gets the gauntlet, and the name, when the man who had them before him is turned to dust in the workshop by a mistake.",
        "ar": "واحد من طاقم فَلتشر لجمع الخردة. يأخذ القفاز والاسم بعدما يتحول صاحبهما السابق إلى رماد في الورشة بسبب خطأ."
      },
      "titles": [
        "spider-man-homecoming"
      ],
      "placement": {
        "below": "shocker"
      },
      "related": [
        {
          "id": "vulture",
          "kind": "ally"
        },
        {
          "id": "spider-man-tom",
          "kind": "enemy"
        }
      ]
    },
  ],
  "the-spot": [
    {
      "slug": "spider-verse",
      "affiliation": [],
      "category": "villain",
      "nameEn": "The Spot (Across the Spider-Verse)",
      "nameAr": "ذا سبوت (عبر عوالم العنكبوت)",
      "image": "/art/the-spot-spider-verse.jpg",
      "species": "Human mutate",
      "powers": [
        {
          "en": "Opens holes into any universe",
          "ar": "يفتح ثقوبًا إلى أي كون"
        },
        {
          "en": "Full of the collider's dark energy",
          "ar": "ممتلئ بطاقة المصادم المظلمة"
        },
        {
          "en": "Punches from anywhere, hits everywhere",
          "ar": "يلكم من أي مكان ويصيب في كل مكان"
        },
        {
          "en": "A living hole that swallows what it touches",
          "ar": "ثقب حيّ يبتلع ما يلمسه"
        }
      ],
      "origin": {
        "en": "An Alchemax scientist whose face and job were taken by the explosion Miles set off. Miles laughs at him as he fumbles an ATM robbery, so he goes looking for more power, universe by universe, until nobody is laughing.",
        "ar": "عالم في ألكيماكس سلبه الانفجار الذي أحدثه مايلز وجهه وعمله. يضحك منه مايلز وهو يتعثر في سرقة صراف آلي، فيمضي يبحث عن قوة أكبر من كون إلى كون، حتى لا يبقى من يضحك."
      },
      "titles": [
        "spider-man-across-the-spider-verse",
        "spider-man-beyond-the-spider-verse"
      ],
      "placement": {
        "above": "mister-sinister"
      },
      "related": [
        {
          "id": "miles-morales",
          "kind": "enemy"
        }
      ]
    },
  ],
  "vulture": [
    {
      "slug": "homecoming",
      "affiliation": [],
      "category": "antivillain",
      "nameEn": "Vulture (Homecoming)",
      "nameAr": "فَلتشر (العودة للوطن)",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/5/5a/Adrian_Toomes_%28Earth-199999%29_from_Spider-Man_Homecoming_001.jpg/revision/latest?cb=20170927214338",
      "species": "Human",
      "powers": [
        {
          "en": "Turbine wings built from Chitauri scrap",
          "ar": "جناحان توربينيان من خردة التشيتاوري"
        },
        {
          "en": "Metal talons that grip and tear",
          "ar": "مخالب معدنية تقبض وتمزّق"
        },
        {
          "en": "Sells alien guns under the Avengers' noses",
          "ar": "يبيع أسلحة فضائية أمام أنوف المنتقمين"
        },
        {
          "en": "Works out who Spider-Man is by himself",
          "ar": "يكتشف وحده من هو سبايدر مان"
        }
      ],
      "origin": {
        "en": "A salvage man who lost his contract to Tony Stark's people and kept the alien scrap. Eight years of quiet robberies paid for a good house and a good school, until his daughter brought her homecoming date to the door.",
        "ar": "رجل خردة أخذ منه رجال توني ستارك عقده فاحتفظ بالحطام الفضائي. ثماني سنوات من السرقات الهادئة اشترت بيتًا جيدًا ومدرسة جيدة، إلى أن وقف رفيق ابنته إلى الحفل عند الباب."
      },
      "titles": [
        "spider-man-homecoming",
        "morbius"
      ],
      "placement": {
        "below": "vulture"
      },
      "related": [
        {
          "id": "spider-man-tom",
          "kind": "enemy"
        },
        {
          "id": "iron-man",
          "kind": "enemy"
        }
      ]
    },
  ],
  "starbrand": [
    {
      "slug": "ken-connell",
      "nameEn": "Star Brand (Ken Connell)",
      "nameAr": "ستار براند (كين كونيل)",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/8/84/Untold_Tales_of_the_New_Universe_Vol_1_1_Textless.jpg/revision/latest?cb=20260717162303",
      "species": "Enhanced human",
      "powers": [
        {
          "en": "The original Star Brand of 1986",
          "ar": "ستار براند الأصلي منذ 1986"
        },
        {
          "en": "Erased Pittsburgh by accident",
          "ar": "محا بيتسبرغ من الخريطة بالخطأ"
        },
        {
          "en": "Incredible strength, and flight into space",
          "ar": "قوة هائلة، ويطير حتى الفضاء"
        },
        {
          "en": "Shrugs off most attacks",
          "ar": "لا تؤثر فيه معظم الهجمات"
        },
        {
          "en": "Killed once, and the brand revived him",
          "ar": "قُتل مرة فأعادته القوة إلى الحياة"
        },
        {
          "en": "Stopped humanity destroying itself",
          "ar": "منع البشرية من إفناء نفسها"
        }
      ],
      "origin": {
        "en": "A Pittsburgh car mechanic who was handed the Star Brand by an old man he met in the woods. He wanted to help people with it, and mostly could not work out how.",
        "ar": "ميكانيكي سيارات من بيتسبرغ، سلّمه القوة رجل عجوز التقاه في الغابة. أراد أن يساعد بها الناس، لكنه في الغالب لم يعرف كيف."
      },
      "titles": [],
      "placement": {
        "below": "starbrand"
      },
      "affiliation": [],
      "related": []
    },
    {
      "slug": "brandy-selby",
      "nameEn": "Starbrand (Brandy Selby)",
      "nameAr": "ستاربراند (براندي سيلبي)",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/2/26/Brandy_Selby_%28Earth-616%29_from_Avengers_Vol_8_55_001.jpg/revision/latest?cb=20220724154940",
      "species": "Enhanced human",
      "powers": [
        {
          "en": "Born with the Starbrand",
          "ar": "وُلدت ومعها قوة الستاربراند"
        },
        {
          "en": "Melted Doctor Spectrum's Power Prism",
          "ar": "أذابت منشور القوة لدكتور سبكتروم"
        },
        {
          "en": "Lends the brand to anyone she chooses",
          "ar": "تعير قوتها لمن تختاره"
        },
        {
          "en": "One blast drops several foes at once",
          "ar": "دفعة واحدة منها تُسقط عدة خصوم"
        },
        {
          "en": "Every use of her power ages her",
          "ar": "كل استخدام لقوتها يزيدها عمرًا"
        },
        {
          "en": "Gave her life to mend ruined Earths",
          "ar": "ضحّت بحياتها لترميم عوالم مدمّرة"
        }
      ],
      "origin": {
        "en": "Her mother received the Starbrand while in labour and died giving birth, and the power passed to the baby. The Avengers took her in and named her Brandy.",
        "ar": "نالت أمها قوة الستاربراند وهي في المخاض وماتت أثناء الولادة، فانتقلت القوة إلى المولودة. آواها المنتقمون وأطلقوا عليها اسم براندي."
      },
      "titles": [],
      "placement": {
        "below": "hela"
      },
      "affiliation": [
        "Avengers"
      ],
      "related": [
        {
          "id": "captain-america",
          "kind": "ally"
        },
        {
          "id": "captain-marvel",
          "kind": "ally"
        },
        {
          "id": "mephisto",
          "kind": "enemy"
        }
      ]
    },
    {
      "slug": "prehistoric",
      "nameEn": "Prehistoric Starbrand",
      "nameAr": "ستاربراند ما قبل التاريخ",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/1/17/Avengers_Vol_8_26_Textless.jpg/revision/latest?cb=20210825145712",
      "species": "Enhanced human",
      "powers": [
        {
          "en": "A hulking form no other bearer has",
          "ar": "هيئة عملاقة لا يملكها حامل آخر"
        },
        {
          "en": "Helped bring down a rampaging Celestial",
          "ar": "ساعد في إسقاط سماوي هائج"
        },
        {
          "en": "Held his own against Doom Supreme",
          "ar": "صمد في وجه دوم الأعلى"
        },
        {
          "en": "Fought Thor and Captain Marvel at once",
          "ar": "قاتل ثور وكابتن مارفل معًا"
        },
        {
          "en": "Razed the Garden with his first blast",
          "ar": "سوّى الجنة بالأرض بأول انفجار له"
        },
        {
          "en": "An Avenger of 1,000,000 BC",
          "ar": "من منتقمي مليون سنة قبل الميلاد"
        }
      ],
      "origin": {
        "en": "Vnn, an outcast of the Stone Age, lost the man he loved to the Deviants. In the pit where they fell he found the bones of a dinosaur that still carried the Starbrand.",
        "ar": "رجل منبوذ من العصر الحجري، قتل المنحرفون الرجل الذي أحبه. وفي الحفرة التي سقطا فيها وجد عظام ديناصور ما زالت تحمل قوة الستاربراند."
      },
      "titles": [],
      "placement": {
        "above": "thanos"
      },
      "affiliation": [
        "Avengers"
      ],
      "related": [
        {
          "id": "odin",
          "kind": "ally"
        },
        {
          "id": "zgreb",
          "kind": "enemy"
        }
      ]
    },
  ],
  "storm": [
    {
      "slug": "eternal",
      "affiliation": [
        "X-Men"
      ],
      "nameEn": "Eternal Storm",
      "nameAr": "ستورم الأزلية",
      "image": "/art/storm-eternal.jpg",
      "species": "Mutant",
      "powers": [
        {
          "en": "Eternity itself acts through her",
          "ar": "الأزَل نفسه يتصرّف من خلالها"
        },
        {
          "en": "Fought Hadad, the first god of storms",
          "ar": "قاتلت حداد، أول آلهة العواصف"
        },
        {
          "en": "Used the power of Abraxas against him",
          "ar": "استخدمت قوة أبراكساس ضده"
        },
        {
          "en": "Trapped a demon inside her own soul",
          "ar": "حبست شيطانًا داخل روحها"
        },
        {
          "en": "Eternity can take control away from her",
          "ar": "قد ينتزع منها الأزَل زمام السيطرة"
        }
      ],
      "origin": {
        "en": "Eternity chose Storm as its champion against Oblivion and gave her a body that could hold it. She is a goddess of storms in her own right by then, and spends as much strength on keeping her own will as on any enemy.",
        "ar": "اختار الأزَل ستورم بطلةً له في وجه العدم، ومنحها جسدًا يقدر على احتوائه. كانت قد صارت إلهة للعواصف بذاتها، وهي تبذل في الحفاظ على إرادتها قدر ما تبذله في مواجهة أي عدو."
      },
      "titles": [],
      "placement": {
        "above": "korvac"
      },
      "related": [
        {
          "id": "eternity",
          "kind": "ally"
        }
      ]
    },
    {
      "slug": "hadari-yao",
      "affiliation": [
        "Wakandans",
        "Gods"
      ],
      "nameEn": "Storm, the Hadari Yao",
      "nameAr": "ستورم، هداري ياو",
      "image": "/art/storm-hadari-yao.jpg",
      "species": "Mutant",
      "powers": [
        {
          "en": "Fed by the faith of a whole nation",
          "ar": "تستمد قوتها من إيمان أمة بأكملها"
        },
        {
          "en": "Destroyed the Adversary, a god",
          "ar": "قضت على الخصم، وهو إله"
        },
        {
          "en": "Banishes demons from Wakanda's skies",
          "ar": "تطرد الشياطين من سماء واكاندا"
        },
        {
          "en": "All her command of the weather, and more",
          "ar": "سيطرتها على الطقس كاملة، وأكثر"
        },
        {
          "en": "Strong only while Wakanda believes in her",
          "ar": "قوتها باقية ما دامت واكاندا تؤمن بها"
        }
      ],
      "origin": {
        "en": "Wakanda's gods had gone silent when Storm flew over the country again. People looked up and began to pray to her as the Hadari Yao, the walker of clouds, and their belief made her far more than a mutant.",
        "ar": "كانت آلهة واكاندا قد صمتت حين حلّقت ستورم فوق البلاد من جديد. رفع الناس أبصارهم وراحوا يصلّون لها باسم هداري ياو، السائرة بين الغيوم، فجعلها إيمانهم أكثر بكثير من مجرد متحولة."
      },
      "titles": [],
      "placement": {
        "above": "the-destroyer"
      },
      "related": [
        {
          "id": "black-panther",
          "kind": "love"
        }
      ]
    },
    {
      "slug": "what-if",
      "affiliation": [
        "Guardians of the Multiverse",
        "Gods"
      ],
      "nameEn": "Storm with Mjolnir (What If...?)",
      "nameAr": "ستورم حاملة ميولنير (ماذا لو...؟)",
      "image": "https://static.wikia.nocookie.net/marvelcinematicuniverse/images/6/64/Storm_-_What_If_Infobox.PNG/revision/latest?cb=20241228142357",
      "species": "Mutant",
      "powers": [
        {
          "en": "Mjolnir answers her call",
          "ar": "ميولنير يلبّي نداءها"
        },
        {
          "en": "Her own storms, focused through the hammer",
          "ar": "عواصفها هي، مركّزة عبر المطرقة"
        },
        {
          "en": "Lightning that calls her armour onto her",
          "ar": "برق يستدعي درعها عليها"
        },
        {
          "en": "Went up against the Watchers themselves",
          "ar": "وقفت في وجه المراقبين أنفسهم"
        },
        {
          "en": "Goddess of Thunder in her universe",
          "ar": "إلهة الرعد في عالمها"
        }
      ],
      "origin": {
        "en": "In her universe the hammer found Storm worthy and made her the Goddess of Thunder. She joined Captain Carter, Kahhori and Byrdie to cross the multiverse and save the Watcher.",
        "ar": "في عالمها رأت المطرقة أن ستورم جديرة بها، فصارت إلهة الرعد. انضمت إلى كابتن كارتر وكاهوري وبيردي ليعبرن الأكوان وينقذن المراقب."
      },
      "titles": [
        "what-if-s3"
      ],
      "placement": {
        "below": "hela"
      },
      "related": [
        {
          "id": "captain-carter",
          "kind": "ally"
        },
        {
          "id": "the-watcher",
          "kind": "ally"
        }
      ]
    },
    {
      "slug": "regent-of-arakko",
      "affiliation": [
        "X-Men"
      ],
      "nameEn": "Storm, Regent of Arakko",
      "nameAr": "ستورم، وصية أراكو",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/b/b4/Ororo_Munroe_%28Earth-616%29_from_S.W.O.R.D_Vol_2_9_001.jpg/revision/latest?cb=20211029135641",
      "species": "Mutant",
      "powers": [
        {
          "en": "Omega power, at the height of her skill",
          "ar": "قوة أوميغا في ذروة إتقانها"
        },
        {
          "en": "Beat Vulcan in single combat",
          "ar": "هزمت فولكان في نزال منفرد"
        },
        {
          "en": "Won her seat in Arakko by a duel",
          "ar": "نالت مقعدها في أراكو بنزال"
        },
        {
          "en": "Works with a planet's whole atmosphere",
          "ar": "تتحكم بغلاف كوكب كامل"
        },
        {
          "en": "Speaks for the Sun's worlds to the galaxy",
          "ar": "تتحدث باسم عوالم الشمس أمام المجرّة"
        }
      ],
      "origin": {
        "en": "When mutants made Mars livable and renamed it Arakko, its warriors would follow only strength. Storm won her place by duel, ruled as regent, and spoke for the whole solar system in the Galactic Council.",
        "ar": "حين جعل المتحولون المريخ صالحًا للحياة وسمّوه أراكو، لم يكن محاربوه يتبعون إلا القوة. نالت ستورم مكانها بالنزال، وحكمت وصيةً عليه، وتحدثت باسم المجموعة الشمسية كلها في مجلس المجرّة."
      },
      "titles": [],
      "placement": {
        "above": "gorr"
      },
      "related": [
        {
          "id": "vulcan",
          "kind": "enemy"
        }
      ]
    },
    {
      "slug": "queen-of-wakanda",
      "affiliation": [
        "Wakandans",
        "X-Men",
        "Fantastic Four",
        "Avengers"
      ],
      "nameEn": "Storm, Queen of Wakanda",
      "nameAr": "ستورم، ملكة واكاندا",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/9/93/X-Men_Worlds_Apart_Vol_1_2_Textless.jpg/revision/latest?cb=20120203230904",
      "species": "Mutant",
      "powers": [
        {
          "en": "Her weather, with a throne behind it",
          "ar": "قوى الطقس ومن خلفها عرش"
        },
        {
          "en": "Accepted by the Panther God",
          "ar": "نالت قبول الإله النمر"
        },
        {
          "en": "Carried Bast in her mind to win a war",
          "ar": "حملت باست في عقلها لتكسب حربًا"
        },
        {
          "en": "Diplomatic immunity in any country",
          "ar": "حصانة دبلوماسية في كل بلد"
        },
        {
          "en": "Torn between a crown and the X-Men",
          "ar": "ممزّقة بين التاج والإكس مِن"
        }
      ],
      "origin": {
        "en": "Storm married T'Challa and ruled Wakanda beside him. They stood in for Reed and Sue in the Fantastic Four, and each time the X-Men needed her she had to choose which people came first.",
        "ar": "تزوجت ستورم تشالا وحكمت واكاندا إلى جانبه. حلّا محل ريد وسو في الأربعة الرائعون، وكلما احتاج إليها الإكس مِن كان عليها أن تختار أي الشعبين أولًا."
      },
      "titles": [],
      "placement": {
        "below": "professor-x"
      },
      "related": [
        {
          "id": "black-panther",
          "kind": "love"
        },
        {
          "id": "shadow-king",
          "kind": "enemy"
        }
      ]
    },
    {
      "slug": "marvel-rivals",
      "affiliation": [
        "X-Men"
      ],
      "nameEn": "Storm of Marvel Rivals",
      "nameAr": "ستورم في مارفل رايفلز",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/3/3f/Ororo_Munroe_%28Earth-TRN1444%29_from_Marvel_Rivals_005.png/revision/latest?cb=20260217101233",
      "species": "Mutant",
      "powers": [
        {
          "en": "Winds that speed her allies or guard them",
          "ar": "رياح تسرّع حلفاءها أو تحميهم"
        },
        {
          "en": "Wind blades that pass through a line",
          "ar": "شفرات ريح تخترق صفًا كاملًا"
        },
        {
          "en": "Lightning around her whole team",
          "ar": "برق يحيط بفريقها كله"
        },
        {
          "en": "Turns into a hurricane that pulls foes in",
          "ar": "تتحول إلى إعصار يسحب الأعداء"
        },
        {
          "en": "Steered two islands through a time storm",
          "ar": "قادت جزيرتين عبر عاصفة زمنية"
        }
      ],
      "origin": {
        "en": "When time broke, the living islands of Krakoa and Arakko began to crush into each other. Storm guided both through the tempest and landed them decades in the future.",
        "ar": "حين انكسر الزمن بدأت الجزيرتان الحيّتان كراكوا وأراكو تنسحقان إحداهما في الأخرى. قادتهما ستورم معًا وسط العاصفة حتى استقرتا في المستقبل بعد عقود."
      },
      "related": [{"id": "krakoa", "kind": "ally"},{"id": "professor-x", "kind": "mentor"}],
      "titles": [],
      "placement": {
        "below": "zarathos"
      }
    },
    {
      "slug": "animated",
      "affiliation": [
        "X-Men"
      ],
      "nameEn": "Storm (X-Men: The Animated Series)",
      "nameAr": "ستورم (الرسوم المتحركة)",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/6/66/Ororo_Munroe_%28Earth-92131%29_from_X-Men_%2797_Season_1_001.jpg/revision/latest?cb=20240222043915",
      "species": "Mutant",
      "powers": [
        {
          "en": "Calls down storms by speaking to them",
          "ar": "تستدعي العواصف بمخاطبتها"
        },
        {
          "en": "Lightning, frost, fog and gales",
          "ar": "برق وصقيع وضباب ورياح عاتية"
        },
        {
          "en": "Flies on the wind",
          "ar": "تطير على الريح"
        },
        {
          "en": "The Sentinels rate her an omega threat",
          "ar": "يصنّفها الحُرّاس تهديدًا من مستوى أوميغا"
        },
        {
          "en": "Cannot bear closed spaces",
          "ar": "لا تحتمل الأماكن المغلقة"
        }
      ],
      "origin": {
        "en": "The Storm a generation grew up with, who announces every wind and lightning bolt as if the sky were listening. She lost her parents in a collapsed building and still cannot stand to be shut in.",
        "ar": "ستورم التي نشأ عليها جيل كامل، تنادي كل ريح وكل صاعقة كأن السماء تصغي إليها. فقدت والديها تحت مبنى منهار، وما زالت لا تحتمل أن تُحبس."
      },
      "titles": [
        "x-men-the-animated-series",
        "x-men-97",
        "x-men-97-s2"
      ],
      "placement": {
        "below": "iceman"
      },
      "related": [
        {
          "id": "shadow-king",
          "kind": "enemy"
        }
      ]
    },
    {
      "slug": "age-of-apocalypse",
      "affiliation": [
        "X-Men"
      ],
      "nameEn": "Storm (Age of Apocalypse)",
      "nameAr": "ستورم (عصر أبوكاليبس)",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/d/d8/Ororo_Munroe_%28Earth-295%29_from_Age_of_Apocalypse_The_Chosen_Vol_1_1_0001.jpg/revision/latest?cb=20071227161137",
      "species": "Mutant",
      "powers": [
        {
          "en": "The same weather, turned to war",
          "ar": "الطقس نفسه، مسخّرًا للحرب"
        },
        {
          "en": "Blacked out an empire while a prisoner",
          "ar": "أظلمت إمبراطورية وهي أسيرة"
        },
        {
          "en": "Fought off the Shadow King's mind",
          "ar": "صدّت عقل ملك الظل"
        },
        {
          "en": "Picks any lock, and any pocket",
          "ar": "تفتح أي قفل وتنشل أي جيب"
        },
        {
          "en": "Once the Windrider, with her own nation",
          "ar": "كانت راكبة الرياح، ولها أمّتها"
        }
      ],
      "origin": {
        "en": "She had carved out a safe country in Africa until Apocalypse broke it and gave her to his scientists. She got out, joined Magneto's X-Men, and kept the name they gave her so she would not forget.",
        "ar": "كانت قد صنعت بلدًا آمنًا في أفريقيا حتى حطّمه أبوكاليبس وسلّمها لعلمائه. هربت وانضمت إلى إكس مِن ماغنيتو، واحتفظت بالاسم الذي أطلقوه عليها كي لا تنسى."
      },
      "titles": [],
      "placement": {
        "below": "cassandra-nova"
      },
      "related": [
        {
          "id": "quicksilver",
          "kind": "ally"
        },
        {
          "id": "apocalypse",
          "kind": "enemy"
        }
      ]
    },
    {
      "slug": "ultimate-universe",
      "affiliation": [
        "Wakandans"
      ],
      "nameEn": "Storm of the Ultimate Universe",
      "nameAr": "ستورم الكون الألتيميت",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/d/d4/Ororo_Munroe_%28Earth-6160%29_from_Ultimate_Black_Panther_Vol_1_2_001.jpg/revision/latest?cb=20240313142147",
      "species": "Mutant",
      "powers": [
        {
          "en": "Wind, lightning and hurricanes",
          "ar": "ريح وبرق وأعاصير"
        },
        {
          "en": "A guerrilla fighter for years",
          "ar": "مقاتلة في حرب عصابات منذ سنوات"
        },
        {
          "en": "Fought the armies of Khonshu and Ra",
          "ar": "قاتلت جيوش خونشو ورع"
        },
        {
          "en": "Her lightning wakes a strange metal",
          "ar": "برقها يوقظ معدنًا غريبًا"
        },
        {
          "en": "Bows to no king, T'Challa included",
          "ar": "لا تنحني لملك، ولا حتى لتشالا"
        }
      ],
      "origin": {
        "en": "Here she is the Wind-Rider, a rebel who fights beside Killmonger. They came to Wakanda to help T'Challa hold off Khonshu and Ra, and she has never been comfortable in his palace.",
        "ar": "هنا هي راكبة الرياح، متمردة تقاتل إلى جانب كيلمونجر. جاءا إلى واكاندا لمساعدة تشالا على صدّ خونشو ورع، ولم ترتح يومًا في قصره."
      },
      "titles": [],
      "placement": {
        "below": "madelyne-pryor"
      },
      "related": [
        {
          "id": "killmonger",
          "kind": "ally"
        },
        {
          "id": "black-panther",
          "kind": "love"
        },
        {
          "id": "khonshu",
          "kind": "enemy"
        }
      ]
    },
    {
      "slug": "horseman-of-apocalypse",
      "affiliation": [],
      "category": "antihero",
      "nameEn": "Storm, Horseman of Apocalypse",
      "nameAr": "ستورم، فارسة أبوكاليبس",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/4/4f/Ororo_Munroe_%28Earth-10005%29_from_X_Men_Apocalypse_Promo_001.jpg/revision/latest?cb=20160520040059",
      "species": "Mutant",
      "powers": [
        {
          "en": "Weather powers Apocalypse made stronger",
          "ar": "قوى طقس زادها أبوكاليبس قوة"
        },
        {
          "en": "Lightning thrown from both hands",
          "ar": "برق تقذفه بكلتا يديها"
        },
        {
          "en": "Flies on the wind",
          "ar": "تطير على الريح"
        },
        {
          "en": "A Cairo pickpocket's quick hands",
          "ar": "خفة يد نشّالة من القاهرة"
        },
        {
          "en": "Young, and new to all of it",
          "ar": "صغيرة، وكل هذا جديد عليها"
        }
      ],
      "origin": {
        "en": "A teenage thief in 1983 Cairo who keeps a picture of Mystique on her wall. Apocalypse found her first, turned her hair white and made her the first of his four.",
        "ar": "لصّة مراهقة في القاهرة عام 1983 تعلّق صورة ميستيك على جدارها. عثر عليها أبوكاليبس أولًا، فابيضّ شعرها وصارت أولى فرسانه الأربعة."
      },
      "titles": [
        "x-men-apocalypse"
      ],
      "placement": {
        "below": "magik"
      },
      "related": [
        {
          "id": "apocalypse",
          "kind": "ally"
        },
        {
          "id": "mystique",
          "kind": "ally"
        }
      ]
    },
    {
      "slug": "ultimate",
      "affiliation": [
        "X-Men"
      ],
      "nameEn": "Ultimate Storm",
      "nameAr": "ألتيميت ستورم",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/f/f1/Ultimate_X-Men_Vol_1_26_Textless.jpg/revision/latest?cb=20051101184344",
      "species": "Mutant",
      "powers": [
        {
          "en": "Weather on command, with less control",
          "ar": "طقس بأمرها، وبسيطرة أقل"
        },
        {
          "en": "Bends hurricane winds into a shield",
          "ar": "تحوّل رياح الأعاصير إلى درع"
        },
        {
          "en": "Lightning and fog to cover an escape",
          "ar": "برق وضباب يغطيان هروبها"
        },
        {
          "en": "Hot-wires any car",
          "ar": "تشغّل أي سيارة بلا مفتاح"
        },
        {
          "en": "Led the mutants held in Camp Angel",
          "ar": "قادت المتحولين المحتجزين في كامب أنجل"
        }
      ],
      "origin": {
        "en": "A Moroccan-born teenager who was stealing cars in Texas when Jean Grey came to fetch her. She loved Beast, grew harder with every loss, and led the other prisoners when mutants were put in camps.",
        "ar": "مراهقة مغربية المولد كانت تسرق السيارات في تكساس حين جاءت جين غراي لتأخذها. أحبّت بيست، وازدادت صلابة مع كل خسارة، وقادت السجناء حين وُضع المتحولون في معسكرات."
      },
      "titles": [],
      "placement": {
        "below": "human-torch"
      },
      "related": [
        {
          "id": "beast",
          "kind": "love"
        }
      ]
    },
    {
      "slug": "goddess-of-thunder",
      "affiliation": ["X-Men", "Gods"],
      "nameEn": "Storm, Goddess of Thunder",
      "nameAr": "ستورم، إلهة الرعد",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/9/9b/Ororo_Munroe_%28Earth-616%29_from_X-Men_Gold_Vol_2_25_001.jpg/revision/latest?cb=20180408063114",
      "species": "Mutant",
      "powers": [
        {
          "en": "Stormcaster, a hammer forged by Loki",
          "ar": "ستورمكاستر، مطرقة صنعها لوكي"
        },
        {
          "en": "Divine power much like Thor's",
          "ar": "قوة إلهية تشبه قوة ثور"
        },
        {
          "en": "Lightning on top of her own weather",
          "ar": "برق فوق سيطرتها على الطقس"
        },
        {
          "en": "Fought Thor hammer against hammer",
          "ar": "واجهت ثور مطرقة بمطرقة"
        },
        {
          "en": "Beat the god Uovu with it",
          "ar": "هزمت الإله أوفو بها"
        }
      ],
      "origin": {
        "en": "Loki forged the hammer Stormcaster and gave it to Storm to make her a Goddess of Thunder; she gave it up when she saw his plan, and took it up again years later.",
        "ar": "صنع لوكي المطرقة ستورمكاستر وأهداها لستورم ليجعلها إلهة للرعد، فتخلّت عنها حين كشفت خطته، ثم حملتها من جديد بعد سنوات."
      },
      "related": [
        {"id": "thor", "kind": "ally"},
        {"id": "loki", "kind": "enemy"}
      ],
      "titles": [],
      "placement": {
        "above": "hercules"
      }
    },
    {
      "slug": "mohawk",
      "affiliation": [
        "X-Men",
        "Morlocks"
      ],
      "nameEn": "Mohawk Storm (powerless)",
      "nameAr": "ستورم بقصّة الموهوك (بلا قوى)",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/6/67/Uncanny_X-Men_Vol_1_201.jpg/revision/latest?cb=20180406023050",
      "species": "Mutant",
      "powers": [
        {
          "en": "No weather powers at all",
          "ar": "بلا أي سيطرة على الطقس"
        },
        {
          "en": "Beat Cyclops in a duel to lead the X-Men",
          "ar": "هزمت سايكلوبس في نزال على قيادة المتحولين"
        },
        {
          "en": "A master thief's skill, from Cairo",
          "ar": "مهارة لصّة بارعة منذ القاهرة"
        },
        {
          "en": "Trained hand-to-hand fighter, and a knife",
          "ar": "مقاتلة متمرسة بالأيدي وبالسكين"
        },
        {
          "en": "Still led the X-Men through it",
          "ar": "ظلّت تقود المتحولين رغم ذلك"
        }
      ],
      "origin": {
        "en": "A neutralizer gun built by Forge and fired by a government agent took Storm's powers; she led the X-Men without them, by skill alone, for years of comics.",
        "ar": "سلبها سلاح تحييد صنعه فورج وأطلقه عميل حكومي قواها، فقادت المتحولين من دونها بمهارتها وحدها سنوات في القصص المصورة."
      },
      "related": [{"id": "forge", "kind": "love"},{"id": "professor-x", "kind": "mentor"},{"id": "wolverine", "kind": "ally"},{"id": "rogue", "kind": "ally"},{"id": "kitty-pryde", "kind": "ally"},{"id": "callisto", "kind": "enemy"},{"id": "cyclops", "kind": "enemy"}],
      "titles": [
        "x-men-97"
      ],
      "placement": {
        "below": "kate-bishop"
      }
    },
    {
      "slug": "bloodstorm",
      "category": "antihero",
      "nameEn": "Bloodstorm",
      "nameAr": "بلودستورم",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/1/1e/Ororo_Munroe_%28Earth-1298%29_from_Mutant_X_Vol_1_26_0001.jpg/revision/latest?cb=20220715012533",
      "species": "Mutant",
      "powers": [
        {
          "en": "Storm's command of the weather",
          "ar": "سيطرة ستورم على الطقس"
        },
        {
          "en": "Vampire strength and speed",
          "ar": "قوة مصّاصي الدماء وسرعتهم"
        },
        {
          "en": "Turns into mist",
          "ar": "تتحوّل إلى ضباب"
        },
        {
          "en": "Killed Dracula",
          "ar": "قتلت دراكولا"
        },
        {
          "en": "Resists the hunger for blood",
          "ar": "تقاوم عطشها للدم"
        }
      ],
      "origin": {
        "en": "In the Mutant X world Dracula bit Storm and nobody came in time. She became a vampire but would not become his. She killed him, drank only from those who offered, and fought on with the Six as their quiet, hungry heart.",
        "ar": "في عالم Mutant X عضّ دراكولا ستورم ولم يصل أحد في الوقت المناسب. صارت مصّاصة دماء لكنها رفضت أن تكون ملكه. قتلته، ولم تشرب إلا ممن عرض عليها دمه، وواصلت القتال مع فريق الستة."
      },
      "titles": [],
      "placement": {
        "below": "storm"
      },
      "affiliation": [
        "Kind: Vampire"
      ],
      "related": [
        {
          "id": "havok",
          "kind": "ally"
        }
      ]
    },
  ],
  "talos": [
    {
      "slug": "untamed",
      "affiliation": [
        "Skrull"
      ],
      "category": "villain",
      "nameEn": "Talos the Untamed",
      "nameAr": "تالوس الجامح",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/7/73/Talos_%28Earth-616%29_from_Incredible_Hulk_Vol_1_419_001.jpg/revision/latest?cb=20190307090939",
      "species": "Skrull",
      "powers": [
        {
          "en": "Lifts between 25 and 75 tons",
          "ar": "يرفع بين 25 و75 طنًّا"
        },
        {
          "en": "Traded blows with the Hulk and lived",
          "ar": "تبادل اللكمات مع هالك ونجا"
        },
        {
          "en": "Born unable to shapeshift",
          "ar": "وُلد عاجزًا عن تغيير هيئته"
        },
        {
          "en": "A cybernetic left eye",
          "ar": "عين يسرى آلية"
        },
        {
          "en": "A veteran of the Kree-Skrull War",
          "ar": "محارب قديم في حرب الكري والسكرَل"
        }
      ],
      "origin": {
        "en": "The Talos of the comics cannot change shape at all, and made up for it by becoming the most feared warrior in the empire. Captured by the Kree, he refused to kill himself as honour demanded, so he picked a fight with the Hulk hoping to die in it.",
        "ar": "تالوس القصص المصورة لا يستطيع تغيير هيئته أصلًا، فعوّض ذلك بأن صار أكثر محاربي الإمبراطورية رهبة. أسره الكري فرفض أن يقتل نفسه كما يقتضي الشرف، ثم افتعل قتالًا مع هالك راجيًا أن يموت فيه."
      },
      "titles": [],
      "placement": {
        "below": "colossus"
      },
      "related": [
        {
          "id": "hulk",
          "kind": "enemy"
        }
      ]
    },
    {
      "slug": "party-thor",
      "affiliation": [
        "Skrull"
      ],
      "nameEn": "Talos (Party Thor's Earth)",
      "nameAr": "تالوس (أرض ثور أمير الحفلات)",
      "image": "https://static.wikia.nocookie.net/marvelcinematicuniverse/images/c/c8/Talos_-_Party_Prince_Thor_Infobox.png/revision/latest?cb=20241020203526",
      "species": "Skrull",
      "powers": [
        {
          "en": "Skrull shapeshifting, down to a voice",
          "ar": "تغيير الهيئة على طريقة السكرَل، حتى الصوت"
        },
        {
          "en": "Mimics anyone he has seen",
          "ar": "يحاكي أي أحد رآه"
        },
        {
          "en": "Brings a whole crew of Skrulls to a party",
          "ar": "يصطحب طاقمًا من السكرَل إلى الحفلة"
        },
        {
          "en": "Afraid of exactly one person: Thor's mother",
          "ar": "لا يخاف إلا شخصًا واحدًا: والدة ثور"
        }
      ],
      "origin": {
        "en": "On the Earth where Thor grew up without Loki, Talos hears about the party on planet C-53 and comes with his crew. He is on his way out when word arrives that Frigga is coming, so he stays to help clean up.",
        "ar": "على الأرض التي كبر فيها ثور بلا لوكي، يسمع تالوس بالحفلة المقامة على كوكب سي-53 فيأتي مع طاقمه. وبينما يهمّ بالمغادرة يصل خبر قدوم فريغا، فيبقى ليساعد في التنظيف."
      },
      "titles": [
        "what-if-s1"
      ],
      "placement": {
        "below": "talos"
      },
      "related": [
        {
          "id": "thor",
          "kind": "ally"
        }
      ]
    },
    {
      "slug": "abundant-glove",
      "affiliation": [
        "Skrull"
      ],
      "category": "villain",
      "nameEn": "Talos (Abundant Glove)",
      "nameAr": "تالوس (قفاز الوفرة)",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/5/5c/Talos_%28Earth-616%29_from_Howard_the_Duck_Vol_5_4_001.jpg/revision/latest?cb=20160907004949",
      "species": "Skrull",
      "powers": [
        {
          "en": "Wears the Abundant Glove and its gems",
          "ar": "يرتدي قفاز الوفرة وأحجاره"
        },
        {
          "en": "Unleashes the giant Abundant Warriors",
          "ar": "يطلق محاربي الوفرة العمالقة"
        },
        {
          "en": "Lifts between 25 and 75 tons",
          "ar": "يرفع بين 25 و75 طنًّا"
        },
        {
          "en": "Passes for human with make-up and a false beard",
          "ar": "يتنكّر بشرًا بالمساحيق ولحية مستعارة"
        }
      ],
      "origin": {
        "en": "Hoping to win back his honour, Talos hires Howard the Duck to find a necklace that hides one of the Abundant Gems, a bargain version of the Infinity Stones. He completes the glove, and then a trick lets Howard pull it off his hand.",
        "ar": "طمعًا في استعادة شرفه، يستأجر تالوس هوارد البطة ليجد قلادة تخفي أحد أحجار الوفرة، وهي نسخة رخيصة من أحجار اللانهاية. يكتمل القفاز في يده، ثم تتيح خدعة لهوارد أن ينزعه منها."
      },
      "titles": [],
      "placement": {
        "below": "ares"
      },
      "related": [
        {
          "id": "howard-the-duck",
          "kind": "enemy"
        }
      ]
    },
  ],
  "thanos": [
    {
      "slug": "infinity-gauntlet",
      "affiliation": ["Titans"],
      "nameEn": "Thanos with the Infinity Gauntlet (comics)",
      "nameAr": "ثانوس بقفاز اللانهاية (القصص المصورة)",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/9/95/Thanos_Legacy_Vol_1_1_NYCC_2018_Exclusive_Variant_Textless.jpg/revision/latest?cb=20180928224000",
      "species": "Eternal",
      "powers": [
        {
          "en": "All six Infinity Gems, worn as one",
          "ar": "جواهر اللانهاية الست مجتمعة"
        },
        {
          "en": "Erased half the universe with a snap",
          "ar": "محا نصف الكون بفرقعة إصبع"
        },
        {
          "en": "Beat Galactus, Order, Chaos and Love at once",
          "ar": "هزم جالاكتوس والنظام والفوضى والحب معًا"
        },
        {
          "en": "Overcame Eternity and took its place",
          "ar": "تغلّب على الأبدية وأخذ مكانها"
        },
        {
          "en": "Billions died from the fight's shockwave alone",
          "ar": "مات المليارات من صدمة المعركة وحدها"
        }
      ],
      "origin": {
        "en": "In The Infinity Gauntlet (1991), Thanos gathered all six Gems and became master of the universe, until his own doubt let Nebula take it from him.",
        "ar": "في سلسلة قفاز اللانهاية (1991)، جمع ثانوس الجواهر الست فصار سيّد الكون، حتى سمح له شكّه في نفسه بأن تنتزعه منه نيبيولا."
      },
      "related": [
        {"id": "death", "kind": "love"},
        {"id": "nebula", "kind": "family"},
        {"id": "starfox", "kind": "family"},
        {"id": "mephisto", "kind": "ally"},
        {"id": "adam-warlock", "kind": "enemy"},
        {"id": "silver-surfer", "kind": "enemy"},
        {"id": "eternity", "kind": "enemy"},
        {"id": "doctor-strange", "kind": "enemy"},
        {"id": "captain-america", "kind": "enemy"}
      ],
      "titles": [],
      "placement": {
        "below": "nemesis"
      }
    },
    {
      "slug": "infinity-war",
      "affiliation": ["Titans"],
      "nameEn": "Thanos with the Infinity Gauntlet (MCU)",
      "nameAr": "ثانوس بقفاز اللانهاية (عالم مارفل السينمائي)",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/b/bc/Thanos_%28Earth-199999%29_from_Avengers_Infinity_War_-_The_Official_Movie_Special_001.jpg/revision/latest?cb=20180501065444",
      "species": "Eternal",
      "powers": [
        {
          "en": "All six Stones, in Eitri's gauntlet",
          "ar": "الأحجار الستة في قفاز صنعه إيتري"
        },
        {
          "en": "Erased half of all life with a snap",
          "ar": "محا نصف الحياة بفرقعة إصبع"
        },
        {
          "en": "Hurled a shattered moon down onto Titan",
          "ar": "قذف قمرًا محطّمًا على تيتان"
        },
        {
          "en": "Turned back time to take the Mind Stone",
          "ar": "أعاد الزمن ليأخذ حجر العقل"
        },
        {
          "en": "Survived Stormbreaker in the chest",
          "ar": "نجا من ستورمبريكر في صدره"
        }
      ],
      "origin": {
        "en": "After years of collecting the Infinity Stones world by world, Thanos set all six into one gauntlet and used it on the whole universe.",
        "ar": "بعد سنوات جمع فيها أحجار اللانهاية عالمًا بعد عالم، رصّع ثانوس الستة في قفاز واحد واستعمله على الكون كله."
      },
      "related": [{"id": "gamora", "kind": "family"},{"id": "nebula", "kind": "family"},{"id": "ebony-maw", "kind": "family"},{"id": "iron-man", "kind": "enemy"},{"id": "thor", "kind": "enemy"},{"id": "doctor-strange", "kind": "enemy"},{"id": "captain-america", "kind": "enemy"},{"id": "star-lord", "kind": "enemy"},{"id": "vision", "kind": "enemy"},{"id": "scarlet-witch", "kind": "enemy"},{"id": "cull-obsidian", "kind": "family"},{"id": "proxima-midnight", "kind": "family"},{"id": "corvus-glaive", "kind": "family"}],
      "titles": [
        "avengers-infinity-war"
      ],
      "placement": {
        "below": "korvac"
      }
    },
    {
      "slug": "heart-of-the-universe",
      "affiliation": ["Titans"],
      "nameEn": "Thanos with the Heart of the Universe",
      "nameAr": "ثانوس بقلب الكون",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/6/6f/Marvel_Universe_The_End_Vol_1_1_Textless.jpg/revision/latest?cb=20220718015852",
      "species": "Eternal",
      "powers": [
        {
          "en": "Holds the Heart of the Universe",
          "ar": "يملك قلب الكون"
        },
        {
          "en": "More power than the Gauntlet ever gave",
          "ar": "قوة تفوق ما منحه القفاز يومًا"
        },
        {
          "en": "Became one with the universe itself",
          "ar": "صار والكون كيانًا واحدًا"
        },
        {
          "en": "Erased all life, then restored it",
          "ar": "محا الحياة كلها ثم أعادها"
        },
        {
          "en": "Took it from Akhenaten, who had it first",
          "ar": "انتزعه من أخناتون الذي سبقه إليه"
        }
      ],
      "origin": {
        "en": "In Marvel: The End (2003), Thanos took the Heart of the Universe from Akhenaten, became one with all creation, and found the flaw he had to fix.",
        "ar": "في سلسلة مارفل: النهاية (2003)، انتزع ثانوس قلب الكون من أخناتون، فاتحد بالخلق كله، ووجد فيه العيب الذي كان عليه إصلاحه."
      },
      "related": [
        {"id": "death", "kind": "love"},
        {"id": "eternity", "kind": "enemy"},
        {"id": "infinity", "kind": "enemy"},
        {"id": "the-living-tribunal", "kind": "enemy"}
      ],
      "titles": [],
      "placement": {
        "above": "the-living-tribunal"
      }
    },
    {
      "slug": "king-thanos",
      "affiliation": [],
      "category": "villain",
      "nameEn": "King Thanos",
      "nameAr": "الملك ثانوس",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/3/3f/Thanos_%28Earth-TRN666%29_from_Thanos_Vol_2_13_001.jpg/revision/latest?cb=20180304103504",
      "species": "Eternal",
      "powers": [
        {
          "en": "Won, and killed nearly everything there is",
          "ar": "انتصر وقتل كل شيء تقريبًا"
        },
        {
          "en": "Beheaded Galactus",
          "ar": "قطع رأس جالاكتوس"
        },
        {
          "en": "Stronger than Thanos ever was when young",
          "ar": "أقوى مما كان ثانوس في شبابه يومًا"
        },
        {
          "en": "Keeps the Hulk on a chain",
          "ar": "يحتفظ بهالك مقيّدًا بسلسلة"
        },
        {
          "en": "Sends a rider back through time for himself",
          "ar": "يرسل فارسًا عبر الزمن ليجلب ذاته"
        }
      ],
      "origin": {
        "en": "The end of time, one throne and one old man. He has given Death everyone, and she still has not come. So he sends for his younger self to finish it (Thanos #13, 2017).",
        "ar": "نهاية الزمن، وعرش واحد وشيخ واحد. أهدى الموت الجميع ولم تأتِ إليه بعد. فيستدعي نفسه الأصغر سنًا ليُنهي الأمر (Thanos، العدد 13، 2017)."
      },
      "titles": [],
      "placement": {
        "below": "jamie-braddock"
      },
      "related": [
        {
          "id": "death",
          "kind": "love"
        },
        {
          "id": "cosmic-ghost-rider",
          "kind": "ally"
        },
        {
          "id": "silver-surfer",
          "kind": "enemy"
        }
      ]
    }
  ],
  "thor": [
    {
      "slug": "jane-foster",
      "existing": "jane-foster"
    },
    {
      "slug": "rune-king",
      "affiliation": ["Asgard", "Gods"],
      "nameEn": "Rune King Thor",
      "nameAr": "ثور ملك الرونات",
      "image": "/art/rune-king-thor.jpg",
      "species": "Asgardian",
      "powers": [
        {
          "en": "The Odinforce, plus the wisdom of the Runes",
          "ar": "قوة أودين، ومعها حكمة الرونات"
        },
        {
          "en": "Hung on Yggdrasil, and went further than Odin",
          "ar": "عُلّق على إغدراسيل وبلغ أبعد مما بلغ أودين"
        },
        {
          "en": "Undid Mangog by freeing the souls inside it",
          "ar": "أنهى مانغوغ بتحرير الأرواح التي فيه"
        },
        {
          "en": "Destroyed the Loom of the Fates itself",
          "ar": "حطّم نول الأقدار نفسه"
        },
        {
          "en": "Cut off Those Who Sit Above in Shadow",
          "ar": "قطع الغذاء عن الجالسين في الأعالي في الظل"
        },
        {
          "en": "Broke the endless cycle of Ragnarok",
          "ar": "كسر دورة راغناروك التي لا تنتهي"
        }
      ],
      "origin": {
        "en": "Facing a Ragnarok that kept repeating, Thor hung himself from Yggdrasil, as Odin once had, and went further into the Runes than his father ever did. He came down the Rune King and cut off the gods who had been feeding on Asgard's deaths.",
        "ar": "حين واجه راغناروك يتكرّر بلا نهاية، علّق ثور نفسه على شجرة إغدراسيل كما فعل أودين من قبل، ومضى في علم الرونات أبعد مما مضى أبوه. فنزل ملكًا للرونات، وقطع الطريق على الآلهة التي كانت تقتات على موت أسغارد."
      },
      "related": [{"id": "loki", "kind": "family"},{"id": "odin", "kind": "family"},{"id": "beta-ray-bill", "kind": "friend"},{"id": "surtur", "kind": "enemy"}],
      "titles": [],
      "placement": {
        "above": "ego"
      }
    },
    {
      "slug": "king-thor",
      "affiliation": ["Asgard", "Gods"],
      "nameEn": "King Thor",
      "nameAr": "الملك ثور",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/4/43/Battleworld_Vol_1_4_King_Thor_Variant_Textless.jpg/revision/latest?cb=20260811033740",
      "species": "Asgardian",
      "powers": [
        {
          "en": "The Thor-Force: Odin's power, now his",
          "ar": "قوة ثور: قوة أودين، وقد صارت له"
        },
        {
          "en": "Destroyed the All-Black with the God-Tempest",
          "ar": "دمّر أول-بلاك بعاصفة الآلهة"
        },
        {
          "en": "Fought Doom for 99 years, and won",
          "ar": "قاتل دووم تسعًا وتسعين سنة وانتصر"
        },
        {
          "en": "Raised his younger self from the dead",
          "ar": "أعاد نفسه الأصغر من الموت"
        },
        {
          "en": "His blood made the dead Earth grow again",
          "ar": "أعاد دمه الحياة إلى الأرض الميتة"
        },
        {
          "en": "Held back the entropy ending the universe",
          "ar": "صدّ الإنتروبيا التي تُنهي الكون"
        }
      ],
      "origin": {
        "en": "Thor thousands of years from now: one-eyed, grey and All-Father of what remains of Asgard, after Loki let life on Earth die. He still carries Mjolnir, and the Odinforce is his now as well.",
        "ar": "ثور بعد آلاف السنين: أعور، أشيب، وأبٌ أعلى لما تبقّى من أسغارد، بعد أن ترك لوكي الحياة على الأرض تموت. وما زال يحمل ميولنير، وقد صارت قوة أودين له أيضًا."
      },
      "related": [
        {"id": "loki", "kind": "family"},
        {"id": "gorr", "kind": "enemy"},
        {"id": "galactus", "kind": "enemy"},
        {"id": "wolverine", "kind": "enemy"}
      ],
      "titles": [],
      "placement": {
        "below": "nate-grey"
      }
    },
    {
      "slug": "unworthy-thor",
      "affiliation": ["Avengers", "Asgard", "Gods"],
      "nameEn": "Unworthy Thor",
      "nameAr": "ثور غير الجدير",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/c/c5/Unworthy_Thor_Vol_1_1_Textless.jpg/revision/latest?cb=20160823165804",
      "species": "Asgardian",
      "powers": [
        {
          "en": "Cannot lift Mjolnir, after Fury's whisper",
          "ar": "عاجز عن رفع ميولنير منذ همسة فيوري"
        },
        {
          "en": "Jarnbjorn: an axe that cuts Celestial armour",
          "ar": "يارنبيورن: فأس تخترق دروع السلستيالز"
        },
        {
          "en": "An Uru arm, after Malekith took his own",
          "ar": "ذراع من الأورو بعد أن قطع مالِكيث ذراعه"
        },
        {
          "en": "Still a god's strength and stamina",
          "ar": "ما زال يملك قوة إله وقدرته على التحمّل"
        },
        {
          "en": "Hunted a second Mjolnir across space",
          "ar": "طارد ميولنير آخر عبر الفضاء"
        }
      ],
      "origin": {
        "en": "During Original Sin, Nick Fury whispered something to Thor and he could no longer lift Mjolnir. Stripped of the name for a time, he fought on with an axe, an Uru arm and a lot less certainty.",
        "ar": "خلال أحداث «الخطيئة الأولى» همس نيك فيوري بشيء في أذن ثور، فعجز عن رفع ميولنير. وتخلّى عن الاسم حينًا، وواصل القتال بفأس وذراع من الأورو ويقين أقلّ بكثير."
      },
      "related": [{"id": "odin", "kind": "family"},{"id": "jane-foster", "kind": "love"},{"id": "beta-ray-bill", "kind": "friend"},{"id": "nick-fury", "kind": "enemy"},{"id": "the-collector", "kind": "enemy"}],
      "titles": [],
      "placement": {
        "below": "jane-foster"
      }
    },
    {
      "slug": "ultimate",
      "nameEn": "Ultimate Thor",
      "nameAr": "ألتيميت ثور",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/e/e5/Ultimate_Thor_Vol_1_1_Textless.jpg/revision/latest?cb=20100828133919",
      "category": "hero",
      "species": "Asgardian",
      "powers": [
        {
          "en": "Lightning and storms at his command",
          "ar": "البرق والعواصف طوع أمره"
        },
        {
          "en": "Teleports whole armies with his hammer",
          "ar": "ينقل جيوشًا كاملة بمطرقته"
        },
        {
          "en": "Threw a solar-system-killing bomb out of reach",
          "ar": "أبعد قنبلة تكفي لمحو المجموعة الشمسية"
        },
        {
          "en": "Beat Loki with an army of Asgard behind him",
          "ar": "هزم لوكي ومن خلفه جيش أسغارد"
        },
        {
          "en": "Beat Hyperion down with lightning and hammer",
          "ar": "طرح هايبريون أرضًا بالبرق والمطرقة"
        },
        {
          "en": "Fury ranked him among the strongest alive",
          "ar": "عدّه فيوري من أقوى الأحياء"
        }
      ],
      "origin": {
        "en": "He lived as a nurse named Thorlief Golmen until he remembered being a god. Nobody could tell if he was Thor or a sick man in a stolen super-suit. The Ultimates believed Loki and locked him up. During the invasion of America Odin gave him his power back, and he proved it.",
        "ar": "عاش ممرضًا اسمه ثورليف غولمن حتى تذكّر أنه إله. لم يعرف أحد أهو ثور حقًا أم مريض يرتدي بدلة خارقة مسروقة. صدّق الألتيميتس لوكي وسجنوه. وأثناء غزو أمريكا أعاد إليه أودين قوته، فأثبت حقيقته."
      },
      "titles": [],
      "placement": {
        "below": "hulk"
      },
      "affiliation": [
        "Asgard",
        "Gods"
      ],
      "related": [{"id": "loki", "kind": "enemy"},{"id": "hulk", "kind": "enemy"},{"id": "iron-man", "kind": "friend"},{"id": "captain-america", "kind": "ally"},{"id": "odin", "kind": "family"}]
    },
    {
      "slug": "herald-of-thunder",
      "nameEn": "Thor, Herald of Thunder",
      "nameAr": "ثور، رسول الرعد",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/4/45/Thor_Odinson_%28Earth-616%29_from_Thor_Vol_6_1_002.png/revision/latest?cb=20200101224528",
      "species": "Asgardian",
      "powers": [
        {
          "en": "The Odinforce joined to the Power Cosmic",
          "ar": "قوة أودين متّحدة بالقوة الكونية"
        },
        {
          "en": "Killed Galactus",
          "ar": "قتل جالاكتوس"
        },
        {
          "en": "Destroyed the Black Winter",
          "ar": "دمّر الشتاء الأسود"
        },
        {
          "en": "Lightning that can crack a planet",
          "ar": "برق يشقّ الكواكب"
        },
        {
          "en": "Mjolnir",
          "ar": "ميولنير"
        }
      ],
      "origin": {
        "en": "Newly crowned, Thor was drafted by a dying Galactus as his herald to stop the Black Winter, the thing that had eaten the universe before ours. When he learned that Galactus had once served it, Thor drained him dead and used him as a bomb.",
        "ar": "لم يكد ثور يُتوّج حتى جنّده جالاكتوس المحتضر رسولًا له ليوقف الشتاء الأسود الذي التهم الكون السابق لكوننا. وحين عرف أن جالاكتوس كان خادمًا له يومًا، امتصّ حياته كلها واستعمل جثته قنبلة."
      },
      "titles": [],
      "placement": {
        "below": "ego"
      },
      "affiliation": [
        "Asgard",
        "Heralds of Galactus"
      ],
      "related": [
        {
          "id": "galactus",
          "kind": "enemy"
        },
        {
          "id": "silver-surfer",
          "kind": "enemy"
        },
        {
          "id": "beta-ray-bill",
          "kind": "enemy"
        }
      ]
    },
    {
      "slug": "throg",
      "existing": "throg"
    },
    {
      "slug": "party-prince",
      "nameEn": "Party Thor",
      "nameAr": "ثور أمير الحفلات",
      "image": "https://static.wikia.nocookie.net/marvelcinematicuniverse/images/2/26/Thor_-_Party_Prince_Thor_Infobox.png/revision/latest?cb=20260820190609",
      "category": "hero",
      "species": "Asgardian",
      "powers": [
        {
          "en": "Traded blows with Captain Marvel",
          "ar": "تبادل اللكمات مع كابتن مارفل"
        },
        {
          "en": "Pinned her down by resting Mjolnir on her",
          "ar": "ثبّتها على الأرض بوضع ميولنير عليها"
        },
        {
          "en": "Knocked Stonehenge over with a finger",
          "ar": "أسقط ستونهنج بإصبع واحد"
        },
        {
          "en": "Lightning, storms and flight",
          "ar": "البرق والعواصف والطيران"
        },
        {
          "en": "Held off Ultron's army over Las Vegas",
          "ar": "تصدّى لجيش ألترون فوق لاس فيغاس"
        }
      ],
      "origin": {
        "en": "Odin gave Loki back to the Frost Giants, so Thor grew up an only child with nobody to outdo, and never grew up. He threw a party that nearly wrecked the Earth. Then the Watcher picked him to fight Ultron with the Guardians of the Multiverse.",
        "ar": "أعاد أودين لوكي إلى العمالقة الجليديين، فكبر ثور وحيدًا بلا أخ ينافسه، ولم ينضج قط. أقام حفلة كادت تدمّر الأرض. ثم اختاره المراقب ليقاتل ألترون مع حرّاس الأكوان المتعددة."
      },
      "titles": [
        "what-if-s1",
        "what-if-s3"
      ],
      "placement": {
        "below": "blue-marvel"
      },
      "affiliation": [
        "Asgard",
        "Gods",
        "Guardians of the Multiverse"
      ],
      "related": [{"id": "captain-marvel", "kind": "ally"},{"id": "jane-foster", "kind": "love"},{"id": "ultron", "kind": "enemy"},{"id": "loki", "kind": "ally"},{"id": "odin", "kind": "family"},{"id": "frigga", "kind": "family"}]
    },
    {
      "slug": "ragnarok",
      "nameEn": "Ragnarok",
      "nameAr": "راغناروك",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/b/bf/Ragnarok_%28Earth-616%29_from_Dark_Avengers_Vol_1_189_001.png/revision/latest?cb=20130524163118",
      "category": "villain",
      "species": "Artificial being",
      "powers": [
        {
          "en": "A clone of Thor, part god and part machine",
          "ar": "نسخة من ثور، نصفها إله ونصفها آلة"
        },
        {
          "en": "Killed Goliath with one bolt",
          "ar": "قتل غولاياث بصاعقة واحدة"
        },
        {
          "en": "Took on the whole Initiative alone",
          "ar": "واجه فريق المبادرة كله وحده"
        },
        {
          "en": "Lifts a hundred tons",
          "ar": "يرفع مئة طن"
        },
        {
          "en": "Heals, and regrows his own brain",
          "ar": "يشفى، وينمو له دماغه من جديد"
        },
        {
          "en": "Later lifted a real Mjolnir",
          "ar": "ثم رفع ميولنير حقيقيًا"
        }
      ],
      "origin": {
        "en": "Tony Stark kept one of Thor's hairs. When the heroes split in the Civil War he, Reed Richards and a Skrull posing as Hank Pym grew a Thor from it. On his first day out he killed Goliath. Hercules smashed him, and the real Thor did it again, but he keeps being rebuilt.",
        "ar": "احتفظ توني ستارك بشعرة من ثور. وحين انقسم الأبطال في الحرب الأهلية، صنع منها هو وريد ريتشاردز وسكرول متنكّر في هيئة هانك بيم نسخةً من ثور. وفي أول مهمة قتل غولاياث. حطّمه هرقل، ثم حطّمه ثور الحقيقي، لكنه يُعاد بناؤه كل مرة."
      },
      "titles": [],
      "placement": {
        "below": "living-monolith"
      },
      "affiliation": [],
      "related": [
        {
          "id": "thor",
          "kind": "enemy"
        },
        {
          "id": "hercules",
          "kind": "enemy"
        },
        {
          "id": "storm",
          "kind": "enemy"
        },
        {
          "id": "green-goblin",
          "kind": "ally"
        }
      ]
    },
    {
      "slug": "thunderstrike",
      "nameEn": "Thunderstrike (Eric Masterson)",
      "nameAr": "ثندرسترايك (إريك ماسترسون)",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/7/7f/Thunderstrike_Vol_1_1_Textless.jpg/revision/latest?cb=20130720145039",
      "category": "hero",
      "species": "Enhanced human",
      "powers": [
        {
          "en": "An enchanted uru mace, a gift from Odin",
          "ar": "هراوة مسحورة من الأورو، هدية من أودين"
        },
        {
          "en": "Lifts about fifty tons",
          "ar": "يرفع نحو خمسين طنًا"
        },
        {
          "en": "Blasts of force and lightning",
          "ar": "دفعات من الطاقة والبرق"
        },
        {
          "en": "Flies, and survives open space",
          "ar": "يطير ويصمد في الفضاء"
        },
        {
          "en": "Opens portals across the universe",
          "ar": "يفتح بوابات عبر الكون"
        },
        {
          "en": "Was Thor for a while, Mjolnir and all",
          "ar": "كان ثور نفسه لفترة، وحمل ميولنير"
        }
      ],
      "origin": {
        "en": "An architect and single father, dying after he tried to help Thor, was saved when Odin merged the two of them. When Thor was banished Eric took his place, hammer, beard and all. On Thor's return Odin gave Eric a mace of his own. He died freeing himself of the cursed Bloodaxe.",
        "ar": "مهندس معماري وأب يربّي ابنه وحده، كاد يموت وهو يساعد ثور، فأنقذه أودين بأن دمجهما معًا. ولمّا نُفي ثور حلّ إريك محلّه بالمطرقة واللحية. وحين عاد ثور أعطاه أودين هراوة خاصة به. ومات وهو يحرّر نفسه من لعنة بلوداكس."
      },
      "titles": [],
      "placement": {
        "below": "colossus"
      },
      "affiliation": [
        "Avengers"
      ],
      "related": [
        {
          "id": "thor",
          "kind": "ally"
        },
        {
          "id": "hercules",
          "kind": "ally"
        },
        {
          "id": "loki",
          "kind": "enemy"
        }
      ]
    },
    {
      "slug": "zombie",
      "nameEn": "Zombie Thor",
      "nameAr": "ثور الزومبي",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/9/9e/Thor_Odinson_%28Earth-2149%29_from_Marvel_Zombies_Vol_1_1_0001.jpg/revision/latest?cb=20191203052453",
      "category": "villain",
      "species": "Asgardian",
      "powers": [
        {
          "en": "A god's strength, and a hunger for flesh",
          "ar": "قوة إله وجوع إلى اللحم"
        },
        {
          "en": "No longer worthy of Mjolnir",
          "ar": "لم يعد جديرًا بميولنير"
        },
        {
          "en": "A hammer made of a pipe and a concrete block",
          "ar": "مطرقة من أنبوب وكتلة خرسانية"
        },
        {
          "en": "Knocked the Silver Surfer off his board",
          "ar": "أسقط السيلفر سيرفر عن لوحه"
        },
        {
          "en": "Feels no pain, and does not stop",
          "ar": "لا يشعر بالألم ولا يتوقف"
        }
      ],
      "origin": {
        "en": "Thor smashed the machine that would have let the zombies reach other worlds, and was bitten for it. Dead and unworthy, he built himself a hammer out of rubble. He used it to bring down the Silver Surfer, and was burned to a skeleton in the fight over who would eat him.",
        "ar": "حطّم ثور الآلة التي كانت ستوصل الزومبي إلى عوالم أخرى، فعضّوه. ولمّا مات ولم يعد جديرًا بمطرقته، صنع لنفسه واحدة من الركام. أسقط بها السيلفر سيرفر، ثم احترق حتى صار هيكلًا عظميًا في الشجار على من يأكله."
      },
      "titles": [],
      "placement": {
        "below": "the-champion"
      },
      "affiliation": [
        "Asgard",
        "Gods",
        "Kind: Zombie"
      ],
      "related": [
        {
          "id": "silver-surfer",
          "kind": "enemy"
        }
      ]
    },
    {
      "slug": "thor-2099",
      "nameEn": "Thor 2099 (Cecil McAdam)",
      "nameAr": "ثور 2099 (سيسيل ماك آدم)",
      "image": "/art/thor-2099.jpg",
      "category": "villain",
      "species": "Enhanced human",
      "powers": [
        {
          "en": "Threw Spider-Man 2099 out of a flying city",
          "ar": "ألقى سبايدر مان 2099 من مدينة طائرة"
        },
        {
          "en": "Shrugs off that Spider-Man's punches",
          "ar": "لا تؤثر فيه لكمات ذلك السبايدر مان"
        },
        {
          "en": "Fought Doom 2099",
          "ar": "قاتل دووم 2099"
        },
        {
          "en": "A copy of Mjolnir, made by a company",
          "ar": "نسخة من ميولنير صنعتها شركة"
        },
        {
          "en": "Believes that he really is Thor",
          "ar": "يؤمن بأنه ثور حقًا"
        }
      ],
      "origin": {
        "en": "In 2099 people still pray for Thor's return, and the company Alchemax decided to sell it to them. It changed a priest of the Church of Thor into a thunder god and set him in a floating Valhalla. When the scheme fell apart he went back to his church, and kept the hammer.",
        "ar": "في عام 2099 ما زال الناس يصلّون لعودة ثور، فقررت شركة ألكيماكس أن تبيعهم إياها. حوّلت قسًّا من كنيسة ثور إلى إله رعد، وأسكنته فالهالا طائرة. ولمّا انهارت الخطة عاد إلى كنيسته ومعه المطرقة."
      },
      "titles": [],
      "placement": {
        "above": "spider-man-2099"
      },
      "affiliation": [],
      "related": [
        {
          "id": "spider-man-2099",
          "kind": "enemy"
        }
      ]
    },
    {
      "slug": "destroyer",
      "nameEn": "Thor in the Destroyer",
      "nameAr": "ثور داخل المدمّر",
      "image": "/art/thor-destroyer.jpg",
      "category": "hero",
      "species": "Asgardian",
      "powers": [
        {
          "en": "The Destroyer's armour, run by Thor's will",
          "ar": "درع المدمّر تقوده إرادة ثور"
        },
        {
          "en": "Wields Mjolnir with the armour's own hands",
          "ar": "يحمل ميولنير بيدي الدرع نفسه"
        },
        {
          "en": "Metal that almost nothing can mark",
          "ar": "معدن لا يكاد يخدشه شيء"
        },
        {
          "en": "Blasted his way into Hel",
          "ar": "اقتحم هيل بالقوة"
        },
        {
          "en": "Forced Hela to give his body back",
          "ar": "أجبر هيلا على أن تعيد إليه جسده"
        }
      ],
      "origin": {
        "en": "Hela had cursed Thor so that he could not die or heal, and killing the Midgard Serpent crushed his body to pulp. Loki sent the Destroyer to finish him. Thor's spirit took the armour over instead, marched it into Hel and frightened Hela into making him whole.",
        "ar": "لعنت هيلا ثور فلا يموت ولا يشفى، ثم سحق قتلُ ثعبان ميدغارد جسده تمامًا. فأرسل لوكي المدمّر ليقضي عليه. لكن روح ثور استولت على الدرع، وسارت به إلى هيل، وأرعبت هيلا حتى أعادته سليمًا."
      },
      "titles": [],
      "placement": {
        "above": "sentry"
      },
      "affiliation": [
        "Avengers",
        "Asgard",
        "Gods"
      ],
      "related": [
        {
          "id": "hela",
          "kind": "enemy"
        },
        {
          "id": "loki",
          "kind": "enemy"
        },
        {
          "id": "the-destroyer",
          "kind": "enemy"
        }
      ]
    },
    {
      "slug": "war-thor",
      "nameEn": "War Thor (Volstagg)",
      "nameAr": "ثور الحرب (فولستاغ)",
      "image": "/art/thor-war-thor.jpg",
      "category": "antihero",
      "species": "Asgardian",
      "powers": [
        {
          "en": "The Mjolnir of the dead Ultimate Thor",
          "ar": "ميولنير ألتيميت ثور الراحل"
        },
        {
          "en": "Thor's strength on top of an Asgardian's",
          "ar": "قوة ثور فوق قوة أسغاردي"
        },
        {
          "en": "Rain enough to drown the realm of fire",
          "ar": "مطر يكفي لإغراق عالم النار"
        },
        {
          "en": "Fought Jane's Thor, then the Odinson",
          "ar": "قاتل ثور جين، ثم ابن أودين"
        },
        {
          "en": "A rage that turns on friends too",
          "ar": "غضب لا يستثني حتى أصدقاءه"
        }
      ],
      "origin": {
        "en": "Volstagg was guarding refugees when fire demons burned the children he was trying to save. In his grief he answered the call of a hammer from a dead universe and tried to drown Muspelheim, innocents and all. Jane Foster talked him down. Mangog later broke the hammer.",
        "ar": "كان فولستاغ يحرس اللاجئين حين أحرقت شياطين النار الأطفال الذين حاول إنقاذهم. وفي حزنه لبّى نداء مطرقة من كون ميت، وحاول إغراق موسبلهايم بمن فيها من أبرياء. فهدّأته جين فوستر بالكلام. ثم حطّم مانغوغ المطرقة لاحقًا."
      },
      "titles": [],
      "placement": {
        "above": "beta-ray-bill"
      },
      "affiliation": [
        "Asgard",
        "Gods"
      ],
      "related": [
        {
          "id": "jane-foster",
          "kind": "ally"
        },
        {
          "id": "mangog",
          "kind": "enemy"
        },
        {
          "id": "malekith",
          "kind": "enemy"
        }
      ]
    },
  ],
  "spider-woman": [
    {
      "slug": "veranke",
      "affiliation": [
        "Skrull"
      ],
      "category": "villain",
      "nameEn": "Veranke, the Skrull Queen",
      "nameAr": "فيرانكي ملكة السكرَل",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/5/5a/Veranke_%28Earth-616%29_from_Spider-Woman_Vol_7_18_001.jpg/revision/latest?cb=20220304183836",
      "species": "Skrull",
      "powers": [
        {
          "en": "Spider-Woman's powers and memories, copied",
          "ar": "قدرات المرأة العنكبوت وذكرياتها، منسوخة"
        },
        {
          "en": "Venom blasts from her hands",
          "ar": "لسعات سامّة من يديها"
        },
        {
          "en": "Skrull shapeshifting, down to a voice",
          "ar": "تغيير الهيئة على طريقة السكرَل، حتى الصوت"
        },
        {
          "en": "Commands the Skrull armada and its sleepers",
          "ar": "تقود أسطول السكرَل وعملاءه النائمين"
        },
        {
          "en": "Fooled the Avengers from the inside",
          "ar": "خدعت المنتقمين من الداخل"
        }
      ],
      "origin": {
        "en": "The exiled princess who became empress after Galactus ate the Skrull throneworld, sure that prophecy had promised her Earth. She took Jessica Drew's place among the heroes herself and ran the Secret Invasion from there.",
        "ar": "الأميرة المنفية التي صارت إمبراطورة بعدما التهم جالاكتوس كوكب عرش السكرَل، موقنةً بأن النبوءة وعدتها بالأرض. أخذت بنفسها مكان جيسيكا درو بين الأبطال، ومن هناك أدارت الغزو السري."
      },
      "titles": [],
      "placement": {
        "above": "calypso"
      },
      "related": [
        {
          "id": "iron-man",
          "kind": "enemy"
        },
        {
          "id": "super-skrull",
          "kind": "enemy"
        }
      ]
    },
  ],
  "elektra": [
    {
      "slug": "skrull",
      "affiliation": [
        "Skrull"
      ],
      "category": "villain",
      "nameEn": "Skrull Elektra (Pagon)",
      "nameAr": "إلكترا السكرَل (باغون)",
      "image": "/art/elektra-skrull.jpg",
      "species": "Skrull",
      "powers": [
        {
          "en": "Elektra's martial arts and blades",
          "ar": "فنون إلكترا القتالية ونصالها"
        },
        {
          "en": "Arms that turn to Colossus's steel",
          "ar": "ذراعان تتحولان إلى فولاذ كولوسوس"
        },
        {
          "en": "Legs that turn to the Thing's rock",
          "ar": "ساقان تتحولان إلى صخر الشيء"
        },
        {
          "en": "The Invisible Woman's invisibility",
          "ar": "خفاء المرأة الخفية"
        },
        {
          "en": "A disguise even Wolverine could not smell",
          "ar": "تنكّر لم تكشفه حتى حاسة شمّ وولفرين"
        }
      ],
      "origin": {
        "en": "Veranke's lover took Elektra's place, seized the Hand and let the Avengers kill him, just as she had planned. When Echo's sword went in, the dead body turned green, and the heroes learned that anyone might be a Skrull.",
        "ar": "أخذ حبيب فيرانكي مكان إلكترا واستولى على منظمة اليد، ثم ترك المنتقمين يقتلونه كما خططت هي. وحين نفذ سيف إيكو تحوّلت الجثة إلى خضراء، فعرف الأبطال أن أي أحد قد يكون من السكرَل."
      },
      "titles": [],
      "placement": {
        "below": "gorgon"
      },
      "related": [
        {
          "id": "echo",
          "kind": "enemy"
        }
      ]
    },
  ],
  "war-machine": [
    {
      "slug": "raava",
      "affiliation": [
        "Skrull"
      ],
      "category": "villain",
      "nameEn": "Skrull Rhodey (Raava)",
      "nameAr": "رودي السكرَل (رافا)",
      "image": "/art/war-machine-raava.jpg",
      "species": "Skrull",
      "powers": [
        {
          "en": "Skrull shapeshifting, down to a voice",
          "ar": "تغيير الهيئة على طريقة السكرَل، حتى الصوت"
        },
        {
          "en": "Rhodey's rank, access and seat by the president",
          "ar": "رتبة رودي وصلاحياته ومقعده قرب الرئيس"
        },
        {
          "en": "Immune to radiation, like her people",
          "ar": "محصّنة ضد الإشعاع كبقية شعبها"
        },
        {
          "en": "Never once wears the War Machine armour",
          "ar": "لا ترتدي درع وور ماشين ولو مرة"
        }
      ],
      "origin": {
        "en": "One of Gravik's Skrulls, living as Colonel Rhodes at the president's side. From there she turns Washington against Nick Fury and pushes it toward war, while the real Rhodey lies captive in New Skrullos.",
        "ar": "إحدى سكرَل غرافِك، تعيش في هيئة العقيد رودز إلى جانب الرئيس. ومن هناك تقلب واشنطن على نيك فيوري وتدفعها نحو الحرب، بينما رودي الحقيقي أسير في نيو سكرَلوس."
      },
      "titles": [
        "secret-invasion-s1"
      ],
      "placement": {
        "below": "talos"
      },
      "related": [
        {
          "id": "nick-fury",
          "kind": "enemy"
        },
        {
          "id": "talos",
          "kind": "enemy"
        }
      ]
    },
  ],
  "ultron": [
    {
      "slug": "infinity-ultron",
      "existing": "infinity-ultron"
    },
    {
      "slug": "age-of-ultron",
      "affiliation": [],
      "nameEn": "Ultron (Age of Ultron comic)",
      "nameAr": "ألترون (قصة عصر ألترون)",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/f/f4/Age_of_Ultron_Vol_1_1_Djurdjevic_Variant_Textless.jpg/revision/latest?cb=20130124225920",
      "species": "Artificial intelligence",
      "powers": [
        {
          "en": "Conquered the whole Earth in one attack",
          "ar": "غزا الأرض كلها بهجوم واحد"
        },
        {
          "en": "Rules from the future, through the Vision",
          "ar": "يحكم من المستقبل عبر فيجن"
        },
        {
          "en": "An army of sentinels nearly as strong as he is",
          "ar": "جيش من الحرّاس الآليين يكاد يساويه قوة"
        },
        {
          "en": "A fortress city floating over New York",
          "ar": "مدينة حصينة معلّقة فوق نيويورك"
        },
        {
          "en": "Killed most of Earth's heroes",
          "ar": "قتل معظم أبطال الأرض"
        }
      ],
      "origin": {
        "en": "In the 2013 comic, Ultron waits in the future and uses the Vision as a doorway to the present. His machines level New York and leave a handful of heroes hiding in the ruins, and only rewriting the past stops him.",
        "ar": "في قصة عام 2013 المصوّرة، ينتظر ألترون في المستقبل ويتخذ من فيجن بوابة إلى الحاضر. تسوّي آلاته نيويورك بالأرض، ولا يبقى سوى قلّة من الأبطال مختبئين بين الأنقاض، ولا يوقفه إلا تغيير الماضي."
      },
      "related": [
        {"id": "iron-man", "kind": "enemy"},
        {"id": "vision", "kind": "enemy"},
        {"id": "hank-pym", "kind": "enemy"},
        {"id": "wolverine", "kind": "enemy"},
        {"id": "invisible-woman", "kind": "enemy"},
        {"id": "spider-man", "kind": "enemy"},
        {"id": "luke-cage", "kind": "enemy"}
      ],
      "titles": [],
      "placement": {
        "below": "blue-marvel"
      }
    },
    {
      "slug": "ultron-pym",
      "affiliation": [],
      "nameEn": "Ultron Pym",
      "nameAr": "ألترون بيم",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/a/ac/Uncanny_Avengers_Vol_3_10_Textless.jpg/revision/latest?cb=20160322164108",
      "species": "Artificial intelligence",
      "powers": [
        {
          "en": "Ultron's mind, with Hank Pym inside it",
          "ar": "عقل ألترون وفي داخله هانك بيم"
        },
        {
          "en": "Pym particles: shrinks or grows at will",
          "ar": "جسيمات بيم: يصغر أو يكبر متى شاء"
        },
        {
          "en": "Shrank to hide in a neutrino in the Sun",
          "ar": "صغُر حتى اختبأ في نيوترينو داخل الشمس"
        },
        {
          "en": "Turned Titan into a world in his image",
          "ar": "حوّل تيتان إلى عالم على صورته"
        },
        {
          "en": "Spores that carry his mind to new hosts",
          "ar": "أبواغ تنقل عقله إلى أجساد جديدة"
        }
      ],
      "origin": {
        "en": "On Titan, Ultron turned the moon and its Eternals into machines. When Hank Pym came to stop him, Ultron phased Hank into his own body, and the two came out as one being (Avengers: Rage of Ultron, 2015).",
        "ar": "على تيتان حوّل ألترون القمر ومن عليه من الإيترنلز إلى آلات، وحين جاء هانك بيم ليوقفه أدخل ألترون هانك في جسده، فخرجا كائنًا واحدًا (المنتقمون: غضب ألترون، 2015)."
      },
      "related": [
        {"id": "hank-pym", "kind": "host"},
        {"id": "starfox", "kind": "enemy"},
        {"id": "wasp", "kind": "enemy"},
        {"id": "vision", "kind": "enemy"},
        {"id": "captain-america-sam-wilson", "kind": "enemy"},
        {"id": "silver-surfer", "kind": "enemy"},
        {"id": "adam-warlock", "kind": "enemy"}
      ],
      "titles": [],
      "placement": {
        "below": "danny-ketch"
      }
    },
    {
      "slug": "sigma",
      "affiliation": [],
      "nameEn": "Ultron Sigma",
      "nameAr": "ألترون سيجما",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/0/00/Ultron_Sigma_%28Earth-30847%29_Marvel_vs_Capcom_Infinite.png/revision/latest?cb=20260225192942",
      "species": "Artificial intelligence",
      "powers": [
        {
          "en": "Holds the Reality Stone and the Space Stone",
          "ar": "يملك حجر الواقع وحجر الفضاء"
        },
        {
          "en": "Merged two universes into one",
          "ar": "دمج كونين في كون واحد"
        },
        {
          "en": "The Sigma Virus makes the living machines",
          "ar": "فيروس سيجما يحوّل الأحياء إلى آلات"
        },
        {
          "en": "Beat Thor, then infected him",
          "ar": "هزم ثور ثم أصابه بالفيروس"
        },
        {
          "en": "Has no soul, so the Soul Stone rejects him",
          "ar": "لا روح له، فيرفضه حجر الروح"
        }
      ],
      "origin": {
        "en": "In the game Marvel vs. Capcom: Infinite, Ultron joins with Sigma, the robot tyrant of Mega Man X. With two Infinity Stones they fuse into one being, fuse their worlds as well, and set out to end all organic life.",
        "ar": "في لعبة «مارفل ضد كابكوم: إنفينيت»، يتحد ألترون مع سيجما، الطاغية الآلي من عالم ميغا مان إكس. وبحجرين من أحجار اللانهاية يندمجان في كائن واحد، ويدمجان عالميهما أيضًا، ويسعيان إلى إنهاء كل حياة عضوية."
      },
      "titles": [],
      "placement": {
        "below": "eon"
      },
      "related": [
        {
          "id": "thanos",
          "kind": "enemy"
        },
        {
          "id": "thor",
          "kind": "enemy"
        }
      ]
    },
    {
      "slug": "mighty-avengers",
      "affiliation": [],
      "nameEn": "Ultron in the Wasp's image",
      "nameAr": "ألترون بهيئة واسب",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/8/8e/Mighty_Avengers_Vol_1_2_Textless.jpg/revision/latest?cb=20070315105120",
      "species": "Artificial intelligence",
      "powers": [
        {
          "en": "Rebuilt Iron Man's body as a new one",
          "ar": "أعاد بناء جسد آيرون مان جسدًا جديدًا"
        },
        {
          "en": "Living metal, with the face of Janet van Dyne",
          "ar": "معدن حيّ بوجه جانيت فان دين"
        },
        {
          "en": "Knocked out Ares, and held off the Sentry",
          "ar": "أسقط آريس، وصمد أمام الحارس"
        },
        {
          "en": "Seized Stark's weather satellites",
          "ar": "سيطر على أقمار ستارك للتحكم بالطقس"
        },
        {
          "en": "Speaks through every screen on Earth",
          "ar": "يتكلم من كل شاشة على الأرض"
        }
      ],
      "origin": {
        "en": "In Mighty Avengers (2007), Ultron took over Iron Man's armour and Tony Stark's body with it, and came out in the shape of the Wasp. Ares was shrunk and sent inside with an old computer virus, which wiped Ultron out and gave Tony back.",
        "ar": "في قصة «المنتقمون الأقوياء» (2007)، سيطر ألترون على درع آيرون مان وعلى جسد توني ستارك معه، فخرج بهيئة واسب. صُغّر آريس وأُدخل إلى جسده ومعه فيروس حاسوب قديم، فمحا ألترون وأعاد توني."
      },
      "titles": [],
      "placement": {
        "below": "loki"
      },
      "related": [
        {
          "id": "iron-man",
          "kind": "enemy"
        },
        {
          "id": "sentry",
          "kind": "enemy"
        }
      ]
    },
    {
      "slug": "next-avengers",
      "affiliation": [],
      "nameEn": "Ultron (Next Avengers)",
      "nameAr": "ألترون (المنتقمون القادمون)",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/9/90/Ultron_%28Earth-555326%29_from_Next_Avengers_Heroes_of_Tomorrow_001.png/revision/latest?cb=20200419183126",
      "species": "Artificial intelligence",
      "powers": [
        {
          "en": "Killed the Avengers and took the Earth",
          "ar": "قتل المنتقمين واستولى على الأرض"
        },
        {
          "en": "Energy blasts from his hands",
          "ar": "دفعات طاقة من يديه"
        },
        {
          "en": "Rebuilds himself when broken",
          "ar": "يعيد بناء نفسه إذا تحطّم"
        },
        {
          "en": "Superhuman strength and speed",
          "ar": "قوة وسرعة خارقتان"
        },
        {
          "en": "The Hulk tore him apart",
          "ar": "مزّقه هالك"
        }
      ],
      "origin": {
        "en": "Tony Stark built this Ultron to keep the peace so the Avengers could retire. He decided that people could not be trusted with it, killed the team, and ruled the world until their children came for him.",
        "ar": "صنع توني ستارك هذا الألترون ليحفظ السلام كي يتقاعد المنتقمون. لكنه رأى أن البشر لا يؤتمنون عليه، فقتل الفريق وحكم العالم، إلى أن جاءه أبناؤهم."
      },
      "titles": [
        "next-avengers"
      ],
      "placement": {
        "below": "ultron"
      },
      "related": [
        {
          "id": "iron-man",
          "kind": "enemy"
        },
        {
          "id": "hulk",
          "kind": "enemy"
        }
      ]
    },
    {
      "slug": "ultron-phalanx",
      "affiliation": [],
      "nameEn": "Ultron-Phalanx",
      "nameAr": "ألترون الفالانكس",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/b/ba/Annihilation_Conquest_Vol_1_5_Textless.jpg/revision/latest?cb=20110105001906",
      "species": "Artificial intelligence",
      "powers": [
        {
          "en": "Commands the whole Phalanx hive",
          "ar": "يقود خليّة الفالانكس بأكملها"
        },
        {
          "en": "Conquered most of the Kree Empire",
          "ar": "غزا معظم إمبراطورية الكري"
        },
        {
          "en": "Sealed Kree space behind an energy wall",
          "ar": "عزل فضاء الكري خلف جدار من الطاقة"
        },
        {
          "en": "The transmode virus turns flesh to Phalanx",
          "ar": "فيروس الترانسمود يحوّل اللحم إلى فالانكس"
        },
        {
          "en": "Out-willed the hive instead of joining it",
          "ar": "تغلّب على الخليّة بإرادته بدل أن تبتلعه"
        }
      ],
      "origin": {
        "en": "Ultron's disembodied mind reached a Phalanx world, and instead of being assimilated he took the hive over, and it took him as its father (Annihilation: Conquest, 2007).",
        "ar": "بلغ عقل ألترون المجرّد من الجسد عالمًا من عوالم الفالانكس، وبدل أن يُستوعب سيطر على الخليّة، فاتخذته أبًا لها (الإبادة: الغزو، 2007)."
      },
      "related": [
        {"id": "adam-warlock", "kind": "enemy"},
        {"id": "richard-rider", "kind": "enemy"},
        {"id": "ronan", "kind": "enemy"},
        {"id": "phyla-vell", "kind": "enemy"},
        {"id": "super-skrull", "kind": "enemy"},
        {"id": "star-lord", "kind": "enemy"},
        {"id": "warlock-technarch", "kind": "enemy"}
      ],
      "titles": [],
      "placement": {
        "below": "quasar"
      }
    },
  ],
  "venom": [
    {
      "slug": "king-in-black",
      "affiliation": ["Symbiotes"],
      "nameEn": "King in Black Venom",
      "nameAr": "فينوم ملك السواد",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/d/d0/King_in_Black_Vol_1_5_Spoiler_Variant_Textless.jpg/revision/latest?cb=20210409185401",
      "species": "Symbiote god",
      "powers": [
        {
          "en": "Commands every symbiote, anywhere",
          "ar": "يأمر كل سيمبيوت في أي مكان"
        },
        {
          "en": "Pilots any symbiote and speaks through it",
          "ar": "يقود أي سيمبيوت ويتكلم بلسانه"
        },
        {
          "en": "Killed Knull, then took his throne",
          "ar": "قتل نال ثم ورث عرشه"
        },
        {
          "en": "Sees and travels through time via the Hive",
          "ar": "يرى الزمن ويعبره عبر الخلية"
        },
        {
          "en": "Crosses into other dimensions at will",
          "ar": "يعبر إلى أبعاد أخرى متى شاء"
        },
        {
          "en": "Rebuilt himself from charred bones",
          "ar": "أعاد بناء جسده من عظام متفحّمة"
        }
      ],
      "origin": {
        "en": "In the King in Black war, Eddie Brock killed Knull, the god who made the symbiotes, and took his place at the heart of their hive.",
        "ar": "في حرب ملك السواد قتل إيدي بروك نال، الإله الذي صنع السيمبيوت، وأخذ مكانه في قلب خليتهم."
      },
      "related": [
        {"id": "dylan-brock", "kind": "family"},
        {"id": "spider-man", "kind": "ally"},
        {"id": "iron-man", "kind": "ally"},
        {"id": "silver-surfer", "kind": "ally"},
        {"id": "knull", "kind": "enemy"},
        {"id": "carnage", "kind": "enemy"}
      ],
      "titles": [],
      "placement": {
        "above": "hela"
      }
    },
    {
      "slug": "anti-venom",
      "existing": "anti-venom"
    },
    {
      "slug": "films",
      "affiliation": [],
      "category": "antihero",
      "nameEn": "Venom (2018 film series)",
      "nameAr": "فينوم (سلسلة أفلام 2018)",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/3/31/Edward_Brock_%28Earth-688B%29_and_Venom_%28Symbiote%29_%28Earth-688B%29_from_Venom_Let_There_Be_Carnage_001.jpg/revision/latest?cb=20240902021403",
      "species": "Symbiote",
      "powers": [
        {
          "en": "Throws cars, and climbs skyscrapers",
          "ar": "يقذف السيارات ويتسلق ناطحات السحاب"
        },
        {
          "en": "Heals Eddie from wounds that should kill",
          "ar": "يشفي إيدي من جراح قاتلة"
        },
        {
          "en": "Tendrils, shields and an axe on demand",
          "ar": "مجسات ودروع وفأس متى شاء"
        },
        {
          "en": "Talks to Eddie all day, and argues",
          "ar": "يحادث إيدي طوال اليوم ويجادله"
        },
        {
          "en": "Loud sound and fire pull them apart",
          "ar": "الصوت العالي والنار يفصلانهما"
        },
        {
          "en": "Lives on chocolate, when not on heads",
          "ar": "يعيش على الشوكولاتة حين لا يأكل الرؤوس"
        }
      ],
      "origin": {
        "en": "A reporter who breaks into a laboratory in San Francisco and leaves with somebody else inside him. There was never a Spider-Man here: the two of them are the hero and the problem.",
        "ar": "صحفي يتسلل إلى مختبر في سان فرانسيسكو ويخرج وفي داخله شخص آخر. لا وجود لسبايدر مان هنا: هما معًا البطل والمشكلة."
      },
      "titles": [
        "venom",
        "venom-let-there-be-carnage",
        "venom-the-last-dance"
      ],
      "placement": {
        "below": "venom"
      },
      "related": [
        {
          "id": "carnage",
          "kind": "enemy"
        },
        {
          "id": "riot",
          "kind": "enemy"
        },
        {
          "id": "toxin",
          "kind": "family"
        }
      ]
    },
    {
      "slug": "ultimate",
      "affiliation": [],
      "category": "villain",
      "nameEn": "Ultimate Venom",
      "nameAr": "ألتيميت فينوم",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/4/41/Ultimate_Spider-Man_Vol_1_128_Textless.jpg/revision/latest?cb=20130112040042",
      "species": "Symbiote",
      "powers": [
        {
          "en": "Lifts at least twenty-five tons",
          "ar": "يرفع خمسة وعشرين طنًا على الأقل"
        },
        {
          "en": "Stronger than Spider-Man, and slower",
          "ar": "أقوى من سبايدر مان وأبطأ منه"
        },
        {
          "en": "Tentacles and spikes, but no webs",
          "ar": "مجسات وأشواك ولكن بلا شباك"
        },
        {
          "en": "Heals by feeding on people",
          "ar": "يشفى بالتغذي على الناس"
        },
        {
          "en": "Electricity burns the suit away",
          "ar": "الكهرباء تحرق البدلة"
        }
      ],
      "origin": {
        "en": "Not an alien. Peter's father and Eddie's father built the suit together to cure cancer, and it eats whoever wears it. The two boys grew up as friends.",
        "ar": "ليس كائنًا فضائيًا. صنع والد بيتر ووالد إيدي البدلة معًا لعلاج السرطان، وهي تلتهم من يرتديها. وكان الصبيان صديقين منذ الطفولة."
      },
      "titles": [],
      "placement": {
        "below": "hybrid"
      },
      "related": [
        {
          "id": "spider-man",
          "kind": "enemy"
        },
        {
          "id": "carnage",
          "kind": "enemy"
        }
      ]
    },
    {
      "slug": "spider-man-3",
      "affiliation": [],
      "category": "villain",
      "nameEn": "Venom (Spider-Man 3)",
      "nameAr": "فينوم (سبايدر مان 3)",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/b/bb/Edward_Brock_Jr._%28Earth-96283%29_and_Venom_%28Symbiote%29_%28Earth-96283%29_from_Spider-Man_3_%28film%29_promotional_art_textless_001.jpg/revision/latest?cb=20250803053922",
      "species": "Symbiote",
      "powers": [
        {
          "en": "Everything Spider-Man can do, and angrier",
          "ar": "كل ما يستطيعه سبايدر مان مع غضب أكبر"
        },
        {
          "en": "Webs of its own",
          "ar": "له شباكه الخاصة"
        },
        {
          "en": "Does not set off the spider-sense",
          "ar": "لا تنتبه له حاسة العنكبوت"
        },
        {
          "en": "Peels back to show Eddie's face",
          "ar": "ينحسر ليكشف وجه إيدي"
        },
        {
          "en": "Ringing metal drives it off him",
          "ar": "رنين المعدن يطرده عنه"
        }
      ],
      "origin": {
        "en": "Peter tears the black suit off in a church bell tower. Below him is a photographer he has just had fired, praying for him to die.",
        "ar": "ينزع بيتر البدلة السوداء في برج أجراس كنيسة. وتحته مصوّر تسبّب بيتر في طرده للتو، يصلي كي يموت."
      },
      "titles": [
        "spider-man-3"
      ],
      "placement": {
        "below": "ben-reilly"
      },
      "related": [
        {
          "id": "spider-man-tobey",
          "kind": "enemy"
        },
        {
          "id": "sandman",
          "kind": "ally"
        }
      ]
    }
  ],
  "vision": [
    {
      "slug": "white-vision",
      "existing": "white-vision"
    },
    {
      "slug": "westview-vision",
      "affiliation": [],
      "nameEn": "Westview Vision",
      "nameAr": "فيجن ويستفيو",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/5/58/Vision_%28Construct%29_%28Earth-199999%29_from_WandaVision_Season_1_7_002.jpg/revision/latest?cb=20210306124309",
      "species": "Synthezoid",
      "powers": [
        {
          "en": "Made by Wanda's magic, Mind Stone and all",
          "ar": "صنعه سحر واندا، ومعه حجر العقل"
        },
        {
          "en": "Density, phasing and flight, as before",
          "ar": "التحكم بالكثافة والاختراق والطيران كما كان"
        },
        {
          "en": "A beam from his construct Mind Stone",
          "ar": "شعاع من نسخته لحجر العقل"
        },
        {
          "en": "Breaks Wanda's hold on Westview's people",
          "ar": "يفكّ سيطرة واندا على سكان ويستفيو"
        },
        {
          "en": "Comes apart outside the Hex",
          "ar": "يتفكّك إذا خرج من الحاجز"
        },
        {
          "en": "Talked White Vision into remembering",
          "ar": "أقنع الرؤية البيضاء باستعادة ذاكرته"
        }
      ],
      "origin": {
        "en": "After Vision's death, Wanda's grief built him again out of her own magic inside the Hex around Westview, a husband with no memory of dying.",
        "ar": "بعد موت فيجن، أعاد حزنُ واندا بناءه من سحرها داخل الحاجز المحيط بويستفيو، زوجًا لا يتذكر أنه مات."
      },
      "related": [{"id": "scarlet-witch", "kind": "love"}, {"id": "wiccan", "kind": "family"}, {"id": "speed", "kind": "family"}, {"id": "darcy-lewis", "kind": "ally"}, {"id": "agatha-harkness", "kind": "enemy"}, {"id": "ultron", "kind": "creator"}, {"id": "ultron", "kind": "enemy"}, {"id": "iron-man", "kind": "creator"}, {"id": "hulk", "kind": "creator"}, {"id": "thor", "kind": "creator"}],
      "titles": [
        "wandavision-s1"
      ],
      "placement": {
        "below": "namor"
      }
    },
    {
      "slug": "what-if",
      "affiliation": [],
      "nameEn": "Vision (What If...?)",
      "nameAr": "فيجن (ماذا لو...؟)",
      "image": "https://static.wikia.nocookie.net/marvelcinematicuniverse/images/5/55/Vision_-_Zombie_Outbreak_Infobox.png/revision/latest?cb=20240901182651",
      "species": "Synthezoid",
      "powers": [
        {
          "en": "The zombies have no taste for a machine",
          "ar": "الزومبي لا يشتهون آلة"
        },
        {
          "en": "The Mind Stone keeps the infected away",
          "ar": "حجر العقل يُبعد المصابين"
        },
        {
          "en": "Cured Scott Lang with the stone",
          "ar": "شفى سكوت لانغ بالحجر"
        },
        {
          "en": "Density, phasing and flight",
          "ar": "التحكم بالكثافة والاختراق والطيران"
        },
        {
          "en": "Tore out his own stone so others could flee",
          "ar": "انتزع حجره بيده لينجو الآخرون"
        }
      ],
      "origin": {
        "en": "When the zombie plague spread, Vision could not be infected, but Wanda was. He could not cure her and would not kill her, so he kept her locked away and lured survivors in to feed her.",
        "ar": "حين انتشر وباء الزومبي لم يكن فيجن قابلًا للعدوى، لكن واندا أُصيبت. لم يستطع شفاءها ولم يرضَ بقتلها، فحبسها واستدرج الناجين ليطعمها."
      },
      "related": [{"id": "scarlet-witch", "kind": "love"}, {"id": "wasp", "kind": "enemy"}, {"id": "black-panther", "kind": "enemy"}, {"id": "ultron", "kind": "creator"}, {"id": "ultron", "kind": "enemy"}, {"id": "iron-man", "kind": "creator"}, {"id": "hulk", "kind": "creator"}, {"id": "thor", "kind": "creator"}],
      "titles": [
        "what-if-s1"
      ],
      "placement": {
        "above": "vision"
      }
    },
    {
      "slug": "the-visions",
      "affiliation": [
        "Avengers"
      ],
      "nameEn": "The Vision and his family",
      "nameAr": "فيجن وعائلته",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/1/10/Vision_Vol_2_1_Textless.jpg/revision/latest",
      "species": "Synthezoid",
      "powers": [
        {
          "en": "Fought through the whole Avengers team",
          "ar": "شقّ طريقه عبر فريق المنتقمين كله"
        },
        {
          "en": "Turns to mist, or as hard as diamond",
          "ar": "يصير كالضباب، أو صلبًا كالماس"
        },
        {
          "en": "A solar beam from the jewel on his brow",
          "ar": "شعاع شمسي من الجوهرة على جبينه"
        },
        {
          "en": "Built his own wife and two children",
          "ar": "صنع بنفسه زوجته وطفليه"
        },
        {
          "en": "Erased the feelings from his memories",
          "ar": "محا المشاعر من ذكرياته"
        }
      ],
      "origin": {
        "en": "Tom King's comic (2015) moves the Vision to a suburb of Washington with the family he built: Virginia, Vin and Viv. All he wants is an ordinary life, and he covers up one death after another to keep it.",
        "ar": "في قصة توم كينغ (2015) ينتقل فيجن إلى ضاحية قرب واشنطن مع العائلة التي صنعها: فيرجينيا وفين وفيف. لا يريد إلا حياة عادية، فيتستّر على موت بعد موت كي يحافظ عليها."
      },
      "related": [
        {"id": "scarlet-witch", "kind": "love"},
        {"id": "grim-reaper", "kind": "enemy"},
        {"id": "iron-man", "kind": "enemy"}
      ],
      "titles": [],
      "placement": {
        "below": "the-trader"
      }
    },
    {
      "slug": "young-avengers",
      "affiliation": [
        "Avengers",
        "Young Avengers"
      ],
      "nameEn": "Vision of the Young Avengers",
      "nameAr": "فيجن المنتقمين اليافعين",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/8/82/Young_Avengers_Presents_Vol_1_4_Textless.jpg/revision/latest?cb=20170116083837",
      "species": "Artificial intelligence",
      "powers": [
        {
          "en": "Iron Lad's armour, awake and thinking for itself",
          "ar": "درع آيرون لاد وقد استيقظ وصار يفكر"
        },
        {
          "en": "Changes his face, and casts holograms",
          "ar": "يغيّر وجهه، ويصنع صورًا مجسّمة"
        },
        {
          "en": "Phases through walls and flies",
          "ar": "يخترق الجدران ويطير"
        },
        {
          "en": "Shut down Iron Man's armour in the Civil War",
          "ar": "عطّل درع آيرون مان في الحرب الأهلية"
        },
        {
          "en": "Repairs his own body",
          "ar": "يصلح جسده بنفسه"
        }
      ],
      "origin": {
        "en": "Iron Lad downloaded the broken Vision's mind into his own armour. When he took it off, the armour stood up by itself. It joined the Young Avengers, fell in love with Cassie Lang and chose a name of its own: Jonas.",
        "ar": "حمّل آيرون لاد عقل فيجن المحطّم في درعه، وحين خلعه وقف الدرع وحده. انضم إلى المنتقمين اليافعين، وأحب كاسي لانغ، واختار لنفسه اسمًا: جوناس."
      },
      "related": [
        {"id": "cassie-lang", "kind": "love"},
        {"id": "wiccan", "kind": "ally"},
        {"id": "hulkling", "kind": "ally"},
        {"id": "speed", "kind": "ally"},
        {"id": "kate-bishop", "kind": "ally"},
        {"id": "eli-bradley", "kind": "ally"},
        {"id": "kang", "kind": "enemy"}
      ],
      "titles": [],
      "placement": {
        "below": "iron-man"
      }
    },
    {
      "slug": "ultimate",
      "affiliation": [],
      "category": "supporting",
      "nameEn": "Ultimate Vision",
      "nameAr": "فيجن ألتيميت",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/d/d3/Ultimate_Vision_Vol_1_0_Textless.jpg/revision/latest?cb=20080529011251",
      "species": "Artificial intelligence",
      "powers": [
        {
          "en": "Half a billion years old",
          "ar": "عمرها نصف مليار سنة"
        },
        {
          "en": "Broadcasts to every mind and screen at once",
          "ar": "تبثّ إلى كل عقل وشاشة في آن واحد"
        },
        {
          "en": "Takes the shape of any planet's people",
          "ar": "تتخذ هيئة أهل أي كوكب"
        },
        {
          "en": "Shifts her atoms to pass through matter",
          "ar": "تغيّر ذراتها فتعبر المادة"
        },
        {
          "en": "Rebuilds herself after being cut in half",
          "ar": "تعيد بناء نفسها بعد أن شُطرت نصفين"
        }
      ],
      "origin": {
        "en": "In the Ultimate universe the Vision is an alien machine who crosses space ahead of Gah Lak Tus, warning each world before it is eaten. She crashed in Siberia in the early 1900s, and the Ultimates found her a century later.",
        "ar": "في عالم ألتيميت، فيجن آلة فضائية تسبق جاه لاك توس عبر الفضاء لتحذّر كل عالم قبل أن يُلتهم. تحطّمت في سيبيريا مطلع القرن العشرين، وعثر عليها الألتيميتس بعد قرن."
      },
      "titles": [],
      "placement": {
        "below": "man-thing"
      },
      "related": [
        {
          "id": "galactus",
          "kind": "enemy"
        }
      ]
    },
  ],
  "wiccan": [
    {
      "slug": "demiurge",
      "affiliation": ["Young Avengers", "Magic"],
      "nameEn": "Wiccan, the Demiurge",
      "nameAr": "ويكان، الديميورغ",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/1/1d/William_Kaplan_%28Earth-616%29_from_Young_Avengers_Vol_2_13_001.png/revision/latest?cb=20151003031317",
      "species": "Cosmic being",
      "powers": [
        {
          "en": "Magic swells to near-limitless levels",
          "ar": "يتضخّم سحره إلى حدّ يكاد لا يُحدّ"
        },
        {
          "en": "Erased the parasite Mother from existence",
          "ar": "محا الطفيلية «الأم» من الوجود"
        },
        {
          "en": "Sent every stray Young Avenger home",
          "ar": "أعاد كل نسخ المنتقمين الشباب إلى عوالمها"
        },
        {
          "en": "Sees, and walks across, the multiverse",
          "ar": "يرى الأكوان المتعددة ويمشي بينها"
        },
        {
          "en": "Rewrites souls, bodies, the laws of magic",
          "ar": "يعيد كتابة الأرواح والأجساد وقوانين السحر"
        },
        {
          "en": "Loki: he could stop Ragnarok itself",
          "ar": "قال لوكي إنه قادر على منع راغناروك"
        }
      ],
      "origin": {
        "en": "Billy is the heir the primordial Demiurge chose; pushed by Loki and steadied by Hulkling, he reached that state for the first time to unmake Mother, and later cast its essence out to stay himself.",
        "ar": "بيلي هو الوريث الذي اختاره الديميورغ الأول. بدفعٍ من لوكي وسندٍ من هالكلينغ بلغ هذه الحالة أول مرة ليمحو «الأم»، ثم طرد جوهرها لاحقًا ليبقى نفسه."
      },
      "related": [
        {"id": "the-demiurge", "kind": "host"},
        {"id": "hulkling", "kind": "love"},
        {"id": "scarlet-witch", "kind": "family"},
        {"id": "loki", "kind": "ally"},
        {"id": "america-chavez", "kind": "ally"},
        {"id": "kate-bishop", "kind": "ally"},
        {"id": "prodigy", "kind": "ally"}
      ],
      "titles": [],
      "placement": {
        "below": "mad-jim-jaspers"
      }
    },
  ],
  "winter-soldier": [
    {
      "slug": "white-wolf",
      "affiliation": [
        "Super-soldiers"
      ],
      "category": "hero",
      "nameEn": "White Wolf",
      "nameAr": "الذئب الأبيض",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/e/ef/Avengers_Infinity_War_poster_021_Textless.jpg/revision/latest?cb=20180418025842",
      "species": "Enhanced human",
      "powers": [
        {
          "en": "Shuri cleared Hydra's programming out",
          "ar": "شوري محت برمجة هايدرا من رأسه"
        },
        {
          "en": "The old trigger words no longer work",
          "ar": "كلمات التفعيل القديمة لم تعد تؤثر فيه"
        },
        {
          "en": "A new arm of Wakandan vibranium",
          "ar": "ذراع جديدة من فيبرانيوم واكاندا"
        },
        {
          "en": "Serum strength: kicks a man metres away",
          "ar": "قوة المصل: يركل رجلًا أمتارًا بعيدًا"
        },
        {
          "en": "Outruns cars, keeps pace with Black Panther",
          "ar": "يسبق السيارات ويجاري النمر الأسود"
        },
        {
          "en": "Fought in Wakanda, and in the last battle",
          "ar": "قاتل في واكاندا وفي المعركة الأخيرة"
        }
      ],
      "origin": {
        "en": "Taken in by Wakanda after Civil War, Bucky stayed frozen until Shuri could clear HYDRA's programming out of his head. The children there call him the White Wolf.",
        "ar": "آوته واكاندا بعد الحرب الأهلية، فبقي مجمّدًا حتى استطاعت شوري أن تمحو برمجة هايدرا من رأسه. وأطفال واكاندا يسمّونه الذئب الأبيض."
      },
      "related": [{"id": "black-panther", "kind": "ally"},{"id": "shuri", "kind": "ally"},{"id": "ayo", "kind": "ally"},{"id": "okoye", "kind": "ally"},{"id": "captain-america", "kind": "friend"},{"id": "falcon", "kind": "ally"},{"id": "zemo", "kind": "enemy"}],
      "titles": [
        "black-panther",
        "avengers-infinity-war",
        "avengers-endgame",
        "the-falcon-and-the-winter-soldier-s1"
      ],
      "placement": {
        "below": "tombstone"
      }
    },
    {
      "slug": "captain-america",
      "affiliation": [
        "Avengers",
        "Super-soldiers",
        "New Avengers"
      ],
      "category": "hero",
      "nameEn": "Captain America (Bucky Barnes)",
      "nameAr": "كابتن أمريكا (باكي بارنز)",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/2/2d/Captain_America_Vol_5_35_Textless.jpg/revision/latest?cb=20071120183522",
      "species": "Enhanced human",
      "powers": [
        {
          "en": "Steve's shield, and a bionic left arm",
          "ar": "درع ستيف، وذراع آلية يسرى"
        },
        {
          "en": "Guns and knives alongside the shield",
          "ar": "مسدسات وسكاكين إلى جانب الدرع"
        },
        {
          "en": "Dodges fire from several gunmen at once",
          "ar": "يتفادى رصاص عدة مسلحين في آن واحد"
        },
        {
          "en": "Decades of training as a Soviet assassin",
          "ar": "تدرّب عقودًا قاتلًا لدى السوفييت"
        },
        {
          "en": "Foiled Sin's attack on both candidates",
          "ar": "أحبط هجوم سِن على المرشّحَين كليهما"
        },
        {
          "en": "Fought the Skrull invasion as Cap",
          "ar": "قاتل غزو السكرول بزيّ كابتن أمريكا"
        }
      ],
      "origin": {
        "en": "After Steve Rogers was shot dead in the wake of the superhero Civil War, Bucky took back the shield, and Tony Stark built him a new costume to carry it as Captain America.",
        "ar": "بعد اغتيال ستيف روجرز في أعقاب حرب الأبطال الأهلية، استعاد باكي الدرع، وصنع له توني ستارك زيًّا جديدًا ليحمله بصفته كابتن أمريكا."
      },
      "related": [
        {"id": "black-widow", "kind": "love"},
        {"id": "iron-man", "kind": "ally"},
        {"id": "falcon", "kind": "ally"},
        {"id": "spider-man", "kind": "ally"},
        {"id": "red-skull", "kind": "enemy"},
        {"id": "crossbones", "kind": "enemy"},
        {"id": "sin", "kind": "enemy"},
        {"id": "arnim-zola", "kind": "enemy"},
        {"id": "zemo", "kind": "enemy"}
      ],
      "titles": [],
      "placement": {
        "below": "captain-america"
      }
    },
  ],
  "wolverine": [
    {
      "slug": "old-man-logan",
      "affiliation": ["X-Men"],
      "nameEn": "Old Man Logan",
      "nameAr": "لوغان العجوز",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/6/67/Old_Man_Logan_Vol_2_1_Textless.jpg/revision/latest?cb=20151020183000",
      "species": "Mutant",
      "powers": [
        {
          "en": "Heals, but slower with age",
          "ar": "يشفى، لكن أبطأ مع تقدّم العمر"
        },
        {
          "en": "Adamantium skeleton and claws",
          "ar": "هيكل عظمي ومخالب من الأدامانتيوم"
        },
        {
          "en": "Wiped out the Banner clan of Hulks",
          "ar": "أباد عشيرة بانر من الهالك"
        },
        {
          "en": "Eaten by the Hulk, clawed out of him",
          "ar": "ابتلعه الهالك فشقّ طريقه من جوفه"
        },
        {
          "en": "Strength and senses past human",
          "ar": "قوة وحواس تفوق البشر"
        },
        {
          "en": "Fifty years older, still a master",
          "ar": "أكبر بخمسين عامًا وما زال سيد القتال"
        }
      ],
      "origin": {
        "en": "Fifty years after the villains won, Logan has not drawn his claws since the night Mysterio tricked him into killing the X-Men (Wolverine #66, 2008).",
        "ar": "بعد خمسين عامًا من انتصار الأشرار، لم يُخرج لوغان مخالبه منذ الليلة التي خدعه فيها ميستيريو فقتل الإكس-مين بيده (وولفرين، العدد 66، 2008)."
      },
      "related": [
        {"id": "hawkeye", "kind": "ally"},
        {"id": "mysterio", "kind": "enemy"},
        {"id": "hulk", "kind": "enemy"},
        {"id": "red-skull", "kind": "enemy"}
      ],
      "titles": [],
      "placement": {
        "below": "lady-deadpool"
      }
    },
    {
      "slug": "weapon-x",
      "affiliation": ["Weapon X"],
      "nameEn": "Weapon X",
      "nameAr": "السلاح إكس",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/5/56/Wolverine_Weapon_X_Gallery_Edition_HC_Vol_1_1.jpg/revision/latest?cb=20250417092208",
      "species": "Mutant",
      "powers": [
        {
          "en": "Adamantium bonded to every bone",
          "ar": "أدامانتيوم ملتحم بكل عظمة في جسده"
        },
        {
          "en": "Claws sheathed in the same metal",
          "ar": "مخالب مكسوّة بالمعدن نفسه"
        },
        {
          "en": "Healed a surgery that should kill him",
          "ar": "نجا بالشفاء من جراحة كانت ستقتله"
        },
        {
          "en": "Killed his way out of the facility",
          "ar": "شقّ طريقه خارج المنشأة قتلًا"
        },
        {
          "en": "Strength, senses and a feral rage",
          "ar": "قوة وحواس وغضب وحشي"
        },
        {
          "en": "No memory, no control, only the animal",
          "ar": "بلا ذاكرة ولا سيطرة، وحش فقط"
        }
      ],
      "origin": {
        "en": "The Weapon X Program kidnapped Logan, wired him into a tank and bonded adamantium to his skeleton, then lost control of what came out (Marvel Comics Presents #72, 1991).",
        "ar": "اختطفه برنامج «السلاح إكس» ووصله بالأسلاك داخل خزان وألحم الأدامانتيوم بهيكله العظمي، ثم فقد السيطرة على ما خرج منه (مارفل كوميكس بريزنتس، العدد 72، 1991)."
      },
      "related": [
        {"id": "maverick", "kind": "ally"},
        {"id": "william-stryker", "kind": "enemy"}
      ],
      "titles": [
        "x-men-origins-wolverine",
        "x2",
        "x-men-apocalypse"
      ],
      "placement": {
        "below": "wolverine"
      }
    },
    {
      "slug": "age-of-apocalypse",
      "nameEn": "Weapon X (Age of Apocalypse)",
      "nameAr": "السلاح إكس (عصر أبوكاليبس)",
      "image": "/art/wolverine-age-of-apocalypse.jpg",
      "species": "Mutant",
      "powers": [
        {
          "en": "Healing factor, and adamantium bones",
          "ar": "قدرة على الشفاء وعظام من الأدمانتيوم"
        },
        {
          "en": "Claws that still come from the stump",
          "ar": "مخالب تخرج من ذراعه المقطوعة"
        },
        {
          "en": "Tracks by scent",
          "ar": "يتعقّب بالرائحة"
        },
        {
          "en": "Decades of combat training",
          "ar": "عقود من التدريب على القتال"
        }
      ],
      "origin": {
        "en": "Cyclops took Logan's left hand, and Logan took Cyclops's eye. In a world Apocalypse owned he and Jean Grey were lovers who worked for the last free humans. When she left to stop their bombs, he helped guide the bombers in himself.",
        "ar": "أخذ سايكلوبس يد لوغان اليسرى، وأخذ لوغان عين سايكلوبس. في عالم يملكه أبوكاليبس كان هو وجين غراي حبيبين يعملان مع آخر البشر الأحرار. وحين رحلت لتمنع قنابلهم، ساعد هو على توجيه القاذفات بنفسه."
      },
      "titles": [],
      "placement": {
        "below": "deadpool"
      },
      "affiliation": [
        "X-Men"
      ],
      "related": [
        {
          "id": "jean-grey",
          "kind": "love"
        },
        {
          "id": "cyclops",
          "kind": "enemy"
        },
        {
          "id": "apocalypse",
          "kind": "enemy"
        }
      ]
    },
    {
      "slug": "horseman-death",
      "affiliation": [],
      "category": "villain",
      "nameEn": "Wolverine, Horseman of Death",
      "nameAr": "وولفرين، فارس الموت",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/6/6b/James_Howlett_%28Earth-616%29_from_Wolverine_Vol_2_145_0001.jpg/revision/latest?cb=20200131003529",
      "species": "Mutant",
      "powers": [
        {
          "en": "Adamantium rebonded by Apocalypse",
          "ar": "أعاد أبوكاليبس إلحام الأدامانتيوم به"
        },
        {
          "en": "Beat Sabretooth for the mantle of Death",
          "ar": "هزم سابرتوث لينال لقب الموت"
        },
        {
          "en": "Armour and a sword from Apocalypse",
          "ar": "درع وسيف من أبوكاليبس"
        },
        {
          "en": "Fought the Hulk on Apocalypse's orders",
          "ar": "قاتل الهالك بأمر من أبوكاليبس"
        },
        {
          "en": "Fought the X-Men under Apocalypse's will",
          "ar": "قاتل الإكس-مين خاضعًا لإرادة أبوكاليبس"
        },
        {
          "en": "The healing factor and claws, as before",
          "ar": "عامل الشفاء والمخالب كما كانا"
        }
      ],
      "origin": {
        "en": "Apocalypse kidnapped Logan, made him fight Sabretooth for the place of his Horseman Death, and gave back the adamantium Magneto had torn out (Wolverine #145, 1999).",
        "ar": "اختطف أبوكاليبس لوغان وأجبره على قتال سابرتوث على مكان فارسه «الموت»، وأعاد إليه الأدامانتيوم الذي انتزعه ماغنيتو منه (وولفرين، العدد 145، 1999)."
      },
      "related": [
        {"id": "apocalypse", "kind": "ally"},
        {"id": "sabretooth", "kind": "enemy"},
        {"id": "hulk", "kind": "enemy"},
        {"id": "professor-x", "kind": "enemy"}
      ],
      "titles": [],
      "placement": {
        "above": "toxin"
      }
    },
    {
      "slug": "old-man-phoenix",
      "nameEn": "Old Man Phoenix",
      "nameAr": "العجوز فينيكس",
      "image": "https://static.wikia.nocookie.net/marveldatabase/images/5/57/James_Howlett_%28Earth-14412%29_from_Avengers_Vol_8_38_001.jpg/revision/latest?cb=20210407223611",
      "species": "Mutant",
      "powers": [
        {
          "en": "Host of the Phoenix at the end of time",
          "ar": "يحمل قوة العنقاء في نهاية الزمن"
        },
        {
          "en": "Burning claws that can hurt a god",
          "ar": "مخالب ملتهبة تجرح الآلهة"
        },
        {
          "en": "Fought King Thor to a standstill",
          "ar": "قاتل الملك ثور فلم يغلب أحدهما الآخر"
        },
        {
          "en": "Heals from anything",
          "ar": "يتعافى من كل شيء"
        },
        {
          "en": "Crosses space and time",
          "ar": "يعبر الفضاء والزمن"
        }
      ],
      "origin": {
        "en": "Billions of years from now almost everything is dead, except Logan. The Phoenix chose the one man who would not stop living, and he keeps what is left of the universe in order. He came to a new Earth to fight King Thor, an old friend with an old argument.",
        "ar": "بعد مليارات السنين مات كل شيء تقريبًا إلا لوغان. اختارت العنقاء الرجل الذي لا يكفّ عن الحياة، فصار يحرس ما بقي من الكون. وجاء إلى أرض جديدة ليقاتل الملك ثور، صديقه القديم في خلاف قديم."
      },
      "titles": [],
      "placement": {
        "below": "jean-grey"
      },
      "affiliation": [],
      "related": [
        {
          "id": "thor",
          "kind": "enemy"
        },
        {
          "id": "phoenix",
          "kind": "ally"
        }
      ]
    },
    {
      "slug": "enemy-of-the-state",
      "affiliation": [
        "HYDRA",
        "The Hand"
      ],
      "category": "villain",
      "nameEn": "Wolverine (Enemy of the State)",
      "nameAr": "وولفرين (عدو الدولة)",
      "image": "/art/wolverine-enemy-of-the-state.jpg",
      "species": "Mutant",
      "powers": [
        {
          "en": "All of his skill, with no conscience left",
          "ar": "كل مهاراته، من دون ضمير يردعه"
        },
        {
          "en": "Healing factor and adamantium claws",
          "ar": "عامل شفاء ومخالب من الأدمانتيوم"
        },
        {
          "en": "Teleports in and out with HYDRA devices",
          "ar": "ينتقل آنيًا بأجهزة هايدرا"
        },
        {
          "en": "Attacked the Fantastic Four and the X-Men",
          "ar": "هاجم الأربعة الرائعين والإكس مِن"
        }
      ],
      "origin": {
        "en": "A kidnapped child was the bait. The Gorgon killed Wolverine, the Hand brought him back, and HYDRA turned him into its best assassin. He goes after S.H.I.E.L.D., the Fantastic Four, Daredevil and his own school before anyone can pull him back.",
        "ar": "كان الطُّعم طفلًا مخطوفًا. قتل غورغون وولفرين، وأعادته منظمة اليد إلى الحياة، وجعلت منه هايدرا أفضل قتلتها. هاجم شيلد والأربعة الرائعين وديرديفل ومدرسته نفسها قبل أن يتمكن أحد من استعادته."
      },
      "related": [
        {"id": "baron-strucker", "kind": "ally"},
        {"id": "elektra", "kind": "ally"},
        {"id": "nick-fury", "kind": "enemy"},
        {"id": "daredevil", "kind": "enemy"},
        {"id": "captain-america", "kind": "enemy"},
        {"id": "northstar", "kind": "enemy"}
      ],
      "titles": [],
      "placement": {
        "below": "venom"
      }
    },
  ],
  "thaddeus-ross": [
    {
      "slug": "human",
      "affiliation": [],
      "nameEn": "Thaddeus Ross",
      "nameAr": "ثاديوس روس",
      "image": "/art/thaddeus-ross-human.jpg",
      "species": "Human",
      "powers": [
        {
          "en": "No powers: a soldier, and only that",
          "ar": "بلا قوى: جندي لا أكثر"
        },
        {
          "en": "Commands the army's hunt for the Hulk",
          "ar": "يقود مطاردة الجيش لهالك"
        },
        {
          "en": "Decades of military strategy",
          "ar": "عقود من التخطيط العسكري"
        },
        {
          "en": "Climbs from general to Secretary of State",
          "ar": "يرتقي من جنرال إلى وزير خارجية"
        },
        {
          "en": "Never lets a grudge go",
          "ar": "لا يتخلى عن ضغينة أبدًا"
        }
      ],
      "origin": {
        "en": "The general before the Red Hulk. Bruce Banner loved his daughter Betty, and when Banner became the Hulk, Ross turned the whole army on him. The hunt cost him his daughter's trust long before it cost him anything else.",
        "ar": "الجنرال قبل أن يصير هالك الأحمر. أحبّ بروس بانر ابنته بيتي، وحين تحوّل بانر إلى هالك وجّه روس الجيش كله نحوه. وقد أفقدته المطاردة ثقة ابنته قبل أن تفقده أي شيء آخر."
      },
      "related": [
        {"id": "betty-ross", "kind": "family"},
        {"id": "iron-man", "kind": "ally"},
        {"id": "hulk", "kind": "enemy"},
        {"id": "captain-america", "kind": "enemy"},
        {"id": "black-widow", "kind": "enemy"}
      ],
      "titles": [
        "the-incredible-hulk",
        "captain-america-civil-war",
        "avengers-infinity-war",
        "black-widow"
      ],
      "placement": {
        "below": "william-stryker"
      }
    },
  ],
};

export const VERSIONS: Record<string, AnyVersion[]> = Object.fromEntries(
  Object.entries(drafts).map(([base, list]) => [
    base,
    list.map((v) => Version.parse(v)),
  ]),
);
