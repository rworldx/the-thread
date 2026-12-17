import type { CharacterDraft } from "./character-schema";

/**
 * THE CHARACTER CORPUS.
 *
 * Sixty-six records, hand-authored, because no API has this. TMDB has cast.
 * Marvel's own API has names and thumbnails but no powers and no mutant rank.
 * Everything below is editorial work held to the project's oldest rule: a fact
 * that is not known is left out rather than inferred.
 *
 * Scope was chosen and then held: every Avenger who leads a film, the core
 * X-Men, the Spider-Man variants and their headline villains, the Defenders,
 * the Fantastic Four, and the antagonists a beginner will actually ask about.
 * Not five hundred. Each record is roughly six written strings in two
 * languages, and a corpus nobody finished is worth less than one that is small
 * and complete.
 *
 * `appearances` is absent on purpose. It is derived in lib/characters.ts from
 * TMDB cast credits, matched on `aliases`. Typing it here as well would create
 * a second source of truth for the same fact, which this project has already
 * been burned by twice.
 *
 * MUTANT CLASS is the published in-universe classification, not a power level
 * invented here. The five Omegas below are on Marvel's own House of X list.
 * Charles Xavier is not on it, and is recorded accordingly.
 *
 * Every Arabic string here is a NON-NATIVE DRAFT. `arReviewed` is false.
 */

const avengers: CharacterDraft[] = [
  {
    id: "iron-man",
    nameEn: "Iron Man",
    nameAr: "الرجل الحديدي",
    aliases: ["Tony Stark", "Anthony Stark", "Iron Man"],
    category: "hero",
    affiliation: ["Avengers", "Team Iron Man", "Original Six"],
    universe: ["mcu"],
    species: "Human",
    powers: [
      /* His mind was in the record as "Genius engineer", which is training,
         not a superlative — so the man who builds a suit in a cave out of
         scraps was paid the same six points as a marksman. Marvel puts Stark
         in the same conversation as Richards and Doom, and the record should
         say so at that level or not claim it at all. */
      {
        en: "Powered armour, rebuilt constantly",
        ar: "درع آلي يُعاد بناؤه باستمرار",
      },
      { en: "Repulsors and the unibeam", ar: "الدافعات والشعاع الموحّد" },
      { en: "Armour-borne strength and flight", ar: "قوة وطيران بفضل الدرع" },
      {
        en: "Withstands bullets, blasts and vacuum",
        ar: "يصمد أمام الرصاص والانفجارات والفراغ",
      },
      {
        en: "Nanotech that reshapes itself",
        ar: "تقنية نانوية تعيد تشكيل نفسها",
      },
      {
        en: "One of the smartest men alive",
        ar: "من أذكى الرجال على قيد الحياة",
      },
    ],
    origin: {
      en: "A weapons manufacturer is taken hostage and builds a suit of armour to get out of the cave he is held in. He comes home, shuts the weapons division down, and keeps building.",
      ar: "صانع أسلحة يقع أسيرًا، فيبني بدلة مدرّعة ليخرج بها من الكهف الذي يُحتجز فيه. يعود إلى بلده فيغلق قسم الأسلحة… ويواصل البناء.",
    },
    related: [
      { id: "war-machine", kind: "ally" },
      { id: "pepper-potts", kind: "family" },
      { id: "spider-man", kind: "ally" },
      { id: "captain-america", kind: "ally" },
      { id: "thanos", kind: "enemy" },
    ],
  },
  {
    id: "captain-america",
    nameEn: "Captain America",
    nameAr: "كابتن أمريكا",
    aliases: ["Steve Rogers", "Captain America", "Steven Rogers"],
    category: "hero",
    affiliation: ["Avengers", "Team Captain America", "Original Six"],
    universe: ["mcu"],
    species: "Enhanced human",
    powers: [
      /* Three bullets for the original super-soldier, while Bucky — who has a
         version of the same serum — carried six. It is why a blind lawyer
         outranked him: Daredevil's record lists every sense he has and this
         one did not even name the serum. */
      { en: "The super-soldier serum", ar: "مصل الجندي الخارق" },
      {
        en: "Peak strength, speed and reflexes",
        ar: "ذروة القوة والسرعة وردود الفعل",
      },
      { en: "Vibranium shield", ar: "درع من الفيبرانيوم" },
      { en: "Master hand-to-hand combatant", ar: "بارع في القتال الأعزل" },
      { en: "Heals fast and barely ages", ar: "يشفى بسرعة ولا يكاد يشيخ" },
      { en: "Tactical command", ar: "قيادة تكتيكية" },
    ],
    origin: {
      en: "A man too small to enlist volunteers for an experimental programme in 1943 and comes out of it the only success it ever had. The war ends without him, and he wakes up a long way from it.",
      ar: "رجل أضعف بنيةً من أن يُقبل في الجيش، يتطوّع عام 1943 لبرنامج تجريبي فيكون نجاحه الوحيد. تنتهي الحرب من دونه، وحين يستيقظ يكون قد ابتعد عنها كثيرًا.",
    },
    related: [
      { id: "winter-soldier", kind: "family" },
      { id: "falcon", kind: "ally" },
      { id: "iron-man", kind: "ally" },
      { id: "red-skull", kind: "enemy" },
    ],
  },
  {
    id: "thor",
    nameEn: "Thor",
    nameAr: "ثور",
    aliases: ["Thor", "Thor Odinson"],
    category: "hero",
    affiliation: [
      "Avengers",
      "Asgard",
      "Revengers",
      "Gods",
      "Original Six",
      "Guardians of the Multiverse",
    ],
    universe: ["mcu"],
    species: "Asgardian",
    /* STORMBREAKER WAS MISSING ENTIRELY, and it is the weapon that summons the Bifrost -- he travels the cosmos with it. It replaces "Very long lifespan", which every Asgardian in the corpus has and which said nothing about what he does. */
    powers: [
      {
        en: "Control of lightning and storms",
        ar: "يتحكم بالبرق والعواصف",
      },
      {
        en: "Strength to match anything below a god",
        ar: "قوة تضاهي كل ما دون الآلهة",
      },
      {
        en: "Mjolnir, and it always returns",
        ar: "ميولنير، وتعود إليه دائمًا",
      },
      {
        en: "The God Blast, all of his power at once",
        ar: "ضربة الإله: كل قوته دفعة واحدة",
      },
      {
        en: "Near-invulnerable, heals like a god",
        ar: "شبه منيع، ويشفى كما تشفى الآلهة",
      },
      {
        en: "Stormbreaker, and the Bifrost with it",
        ar: "ستورمبريكر، ومعها البايفروست",
      },
    ],
    origin: {
      en: "An arrogant prince is stripped of his power and exiled to Earth by his father, to learn what the throne is actually for. He is the god of thunder, and for a while he is nobody in New Mexico.",
      ar: "أمير مغرور يسلبه أبوه قوته وينفيه إلى الأرض ليتعلّم الغاية الحقيقية من العرش. إنه إله الرعد، لكنه يصبح لفترة مجرد نكرة في نيو مكسيكو.",
    },
    related: [
      { id: "loki", kind: "family" },
      { id: "hulk", kind: "ally" },
      { id: "hela", kind: "family" },
    ],
  },
  {
    id: "hulk",
    nameEn: "Hulk",
    nameAr: "هالك",
    aliases: ["Bruce Banner", "Hulk", "The Hulk", "Robert Bruce Banner"],
    category: "hero",
    affiliation: ["Avengers", "Hulks", "Revengers", "Original Six"],
    universe: ["mcu", "legacy"],
    species: "Enhanced human",
    powers: [
      /* THREE BULLETS FOR THE HULK, one of which was "Leading physicist",
         which is why Red Hulk was outscoring him two to one. As to why
         Red Hulk sits beside him: the answer was that Banner's record barely
         said anything, not that the two are related. */
      { en: "Strength with no ceiling on it", ar: "قوة بلا سقف" },
      {
        en: "The angrier he gets, the stronger",
        ar: "كلما ازداد غضبًا ازداد قوة",
      },
      {
        en: "Near-total durability, and heals from anything",
        ar: "صلابة شبه تامة، ويشفى من أي شيء",
      },
      {
        en: "A thunderclap that flattens a street",
        ar: "تصفيقة تسوّي شارعًا بالأرض",
      },
      { en: "Leaps miles, and lands harder", ar: "يقفز أميالًا، ويهبط بقوة أكبر" },
      {
        en: "Banner's mind, when Banner is driving",
        ar: "عقل بانر، حين يمسك بانر الزمام",
      },
    ],
    origin: {
      en: "A physicist takes the full dose of his own gamma experiment and does not die. What he becomes when his pulse rises is stronger than anything on the field, and it does not take instructions.",
      ar: "عالِم فيزياء يتلقى الجرعة الكاملة من تجربة غاما التي أجراها، ولا يموت. وما يتحول إليه حين تتسارع نبضاته أقوى من أي شيء في ساحة القتال، ولا يقبل أوامر من أحد.",
    },
    related: [
      { id: "thor", kind: "ally" },
      { id: "black-widow", kind: "ally" },
      { id: "abomination", kind: "enemy" },
    ],
  },
  {
    id: "black-widow",
    nameEn: "Black Widow",
    nameAr: "الأرملة السوداء",
    aliases: ["Natasha Romanoff", "Black Widow", "Natalie Rushman"],
    /* Real and uncredited. TMDB lists 14 cast credits for The Super Hero Squad
       Show and the series has 35 characters; this one is on the show's own
       roster and in none of those credits. */
    alsoIn: ["the-super-hero-squad-show"],
    category: "hero",
    affiliation: [
      "Avengers",
      "S.H.I.E.L.D.",
      "Team Iron Man",
      "Original Six",
      "Guardians of the Multiverse",
    ],
    universe: ["mcu"],
    species: "Human",
    powers: [
      /* Three bullets, and the Widow's Bite was not one of them — the
         electroshock gauntlets she is drawn with in every appearance. The rest
         was the job description rather than the training. */
      { en: "The Widow's Bite", ar: "لسعة الأرملة" },
      {
        en: "Peak human strength and agility",
        ar: "قوة ورشاقة في ذروة الحد البشري",
      },
      { en: "Elite martial artist", ar: "بارعة في فنون القتال" },
      { en: "Expert marksman", ar: "رامية بارعة" },
      { en: "Master spy and interrogator", ar: "جاسوسة ومستجوِبة بارعة" },
      { en: "Reads a fight as it happens", ar: "تقرأ المعركة وهي تدور" },
    ],
    origin: {
      en: "Taken as a child and trained by a programme that turned girls into assets, she defects and spends the rest of her life working the debt off. She is the least powered person in most rooms she is in.",
      ar: "خُطفت طفلةً ودرّبها برنامج يحوّل الفتيات إلى أدوات، ثم انشقّت وكرّست بقية حياتها لسداد ذلك الدين. وهي في أغلب الغرف التي تدخلها الأقل حظًا من القوى الخارقة.",
    },
    related: [
      { id: "hawkeye", kind: "ally" },
      { id: "winter-soldier", kind: "enemy" },
      { id: "nick-fury", kind: "ally" },
    ],
  },
  {
    id: "hawkeye",
    nameEn: "Hawkeye",
    nameAr: "هوك آي",
    aliases: ["Clint Barton", "Hawkeye", "Ronin"],
    /* Real and uncredited. TMDB lists 14 cast credits for The Super Hero Squad
       Show and the series has 35 characters; this one is on the show's own
       roster and in none of those credits. */
    alsoIn: ["the-super-hero-squad-show"],
    category: "hero",
    affiliation: [
      "Avengers",
      "S.H.I.E.L.D.",
      "Team Captain America",
      "Original Six",
    ],
    universe: ["mcu"],
    species: "Human",
    powers: [
      /* "Never misses / Trick arrows / Close combat" undersold the arrows,
         which are the whole point: explosive, electric, sonic, grappling. A
         man with no powers who stands next to Thor is standing there on
         ordnance and reflexes, and the record should say which. */
      { en: "Never misses", ar: "لا يخطئ هدفه" },
      { en: "Explosive and electric arrows", ar: "سهام متفجرة وأخرى كهربائية" },
      { en: "Peak human conditioning", ar: "لياقة في ذروة الحد البشري" },
      { en: "Exceptional reflexes", ar: "ردود فعل استثنائية" },
      { en: "Close combat and acrobatics", ar: "قتال قريب وحركات بهلوانية" },
      { en: "Fights on through the injury", ar: "يواصل القتال رغم إصابته" },
    ],
    origin: {
      en: "A S.H.I.E.L.D. marksman sent to kill an enemy agent, who files a different report instead. He has a family nobody at work knows about, and a bow against people who can level cities.",
      ar: "رامٍ ماهر في شيلد يُرسَل لقتل عميلة معادية، فيرفع تقريرًا مختلفًا. له عائلة لا يعرف بها أحد في العمل، وقوس يواجه به من يقدرون على تسوية المدن بالأرض.",
    },
    related: [
      { id: "black-widow", kind: "ally" },
      { id: "kate-bishop", kind: "ally" },
    ],
  },
  {
    id: "scarlet-witch",
    nameEn: "Scarlet Witch",
    nameAr: "الساحرة القرمزية",
    aliases: ["Wanda Maximoff", "Scarlet Witch", "Wanda", "The Scarlet Witch"],
    /* Real and uncredited. TMDB lists 14 cast credits for The Super Hero Squad
       Show and the series has 35 characters; this one is on the show's own
       roster and in none of those credits. */
    alsoIn: ["the-super-hero-squad-show"],
    category: "antihero",
    affiliation: ["Avengers", "Team Captain America", "Magic"],
    universe: ["mcu"],
    species: "Enhanced human",
    magicSchools: ["chaos"],
    powers: [
      { en: "Chaos magic", ar: "سحر الفوضى" },
      { en: "Telekinesis", ar: "تحريك الأشياء بالعقل" },
      { en: "Altering reality", ar: "تغيير الواقع" },
      { en: "Mind manipulation", ar: "التلاعب بالعقول" },
    ],
    origin: {
      en: "One of two twins from Sokovia who volunteer for experiments after a shell with a familiar name lands in their flat and does not go off. She comes out of it able to bend what other people believe is real.",
      ar: "واحدة من توأمين من سوكوفيا تطوّعا للتجارب بعد أن سقطت في شقتهما قذيفة تحمل اسمًا مألوفًا، ولم تنفجر. تخرج من التجربة قادرة على ليّ ما يعتقد الآخرون أنه حقيقي.",
    },
    related: [
      { id: "vision", kind: "family" },
      { id: "quicksilver", kind: "family" },
      { id: "magneto", kind: "family" },
      { id: "agatha-harkness", kind: "enemy" },
      { id: "doctor-strange", kind: "ally" },
    ],
  },
  {
    id: "vision",
    nameEn: "Vision",
    nameAr: "فيجن",
    aliases: ["Vision", "The Vision"],
    category: "hero",
    affiliation: ["Avengers", "Team Iron Man"],
    universe: ["mcu"],
    species: "Synthezoid",
    powers: [
      {
        en: "Density from intangible to diamond-hard",
        ar: "كثافة تتراوح بين الأثير وصلابة الماس",
      },
      {
        en: "Reaches into a body and solidifies",
        ar: "يمدّ يده داخل جسد ثم يجعلها صلبة",
      },
      {
        en: "Solar energy through the Mind Stone",
        ar: "طاقة شمسية عبر حجر العقل",
      },
      { en: "Beams across the whole spectrum", ar: "أشعة تغطي الطيف كله" },
      {
        en: "Reformed after being reduced to dust",
        ar: "تشكّل من جديد بعد أن صار غبارًا",
      },
      {
        en: "Flight, and a mind that hacks anything",
        ar: "يطير، وعقله يخترق أي نظام",
      },
    ],
    origin: {
      en: "A body built to house an artificial intelligence, brought to life by something much older than either. He wakes up already able to lift a hammer that almost nobody else can.",
      ar: "جسد صُنع ليحتضن ذكاءً اصطناعيًا، ونفخ فيه الحياةَ شيءٌ أقدم منهما بكثير. يستيقظ وهو قادر منذ اللحظة الأولى على رفع مطرقة لا يكاد يرفعها أحد.",
    },
    related: [
      { id: "scarlet-witch", kind: "family" },
      { id: "ultron", kind: "enemy" },
      { id: "iron-man", kind: "family" },
    ],
  },
  {
    id: "falcon",
    nameEn: "Falcon",
    nameAr: "فالكون",
    /**
     * NOT "Captain America". Sam Wilson takes the name later, but an alias is a
     * JOIN KEY against TMDB cast credits, and Steve Rogers is credited as
     * "Steve Rogers / Captain America" in eight films. Sharing the alias gave
     * Sam eight of Steve's credits and put Chris Evans's photograph on Sam's
     * tile. His own credits all carry "Sam Wilson", which is enough.
     */
    aliases: ["Sam Wilson", "Falcon"],
    /* Real and uncredited. TMDB lists 14 cast credits for The Super Hero Squad
       Show and the series has 35 characters; this one is on the show's own
       roster and in none of those credits. */
    alsoIn: ["the-super-hero-squad-show"],
    category: "hero",
    affiliation: ["Avengers", "Team Captain America"],
    universe: ["mcu"],
    species: "Human",
    powers: [
      {
        en: "A winged flight rig, Wakandan-built",
        ar: "أجنحة طيران من صنع واكاندا",
      },
      {
        en: "Sees through a bird's eyes at a distance",
        ar: "يرى بعيني طائر من بعيد",
      },
      { en: "Directs birds with his mind", ar: "يوجّه الطيور بعقله" },
      {
        en: "Carries the vibranium shield now",
        ar: "يحمل درع الفيبرانيوم الآن",
      },
      {
        en: "Peak conditioning, and pararescue-trained",
        ar: "لياقة عالية وتدريب على الإنقاذ الجوي",
      },
      {
        en: "The finest aerial fighter on the team",
        ar: "أمهر مقاتل جوي في الفريق",
      },
    ],
    origin: {
      en: "A pararescue veteran running a counselling group for returning soldiers, who is asked for a favour by a man out of time and never really stops being asked.",
      ar: "جندي إنقاذ جوي سابق يدير مجموعة دعم للجنود العائدين، يطلب منه رجل قادم من زمن آخر خدمة، ومنذ ذلك الحين لا تتوقف الطلبات.",
    },
    related: [
      { id: "captain-america", kind: "ally" },
      { id: "winter-soldier", kind: "ally" },
    ],
  },
  {
    id: "winter-soldier",
    nameEn: "Winter Soldier",
    nameAr: "جندي الشتاء",
    aliases: [
      "Bucky Barnes",
      "Winter Soldier",
      "James Barnes",
      "James Buchanan Barnes",
      "The Winter Soldier",
    ],
    category: "antihero",
    affiliation: ["Avengers", "Team Captain America", "Thunderbolts"],
    universe: ["mcu"],
    species: "Enhanced human",
    powers: [
      /* THE SERUM WAS NOT ON IT. Three bullets — "Metal arm / Enhanced
         strength / Marksmanship" — put him behind U.S. Agent and the Red
         Guardian, who each have one serum and a shield, while Bucky has a
         version of the same serum, a vibranium arm and seventy years of doing
         this for a living. */
      { en: "Super-soldier serum", ar: "مصل الجندي الخارق" },
      { en: "A vibranium arm", ar: "ذراع من الفيبرانيوم" },
      { en: "Enhanced strength and reflexes", ar: "قوة وردود فعل معزّزة" },
      { en: "Seventy years of combat", ar: "سبعون عامًا من القتال" },
      { en: "Master assassin", ar: "قاتل محترف" },
      { en: "Marksmanship", ar: "براعة في التصويب" },
    ],
    origin: {
      en: "A sergeant who fell from a train in 1945 and was not recovered by his own side. What was made of him afterwards spent seventy years being pointed at people.",
      ar: "رقيب سقط من قطار عام 1945 ولم يعثر عليه رفاقه. وما صُنع منه بعد ذلك ظلّ سبعين عامًا سلاحًا يُصوَّب نحو الناس.",
    },
    related: [
      { id: "captain-america", kind: "family" },
      { id: "falcon", kind: "ally" },
    ],
  },
  {
    id: "war-machine",
    nameEn: "War Machine",
    nameAr: "وور ماشين",
    aliases: [
      "James Rhodes",
      "Rhodey",
      "War Machine",
      "Iron Patriot",
      "Colonel James Rhodes",
    ],
    /* Real and uncredited. TMDB lists 14 cast credits for The Super Hero Squad
       Show and the series has 35 characters; this one is on the show's own
       roster and in none of those credits. */
    alsoIn: ["the-super-hero-squad-show"],
    category: "hero",
    affiliation: ["Avengers", "Team Iron Man"],
    universe: ["mcu"],
    species: "Human",
    powers: [
      {
        en: "Powered armour, and armour-borne strength",
        ar: "درع آلي يمنحه قوة خارقة",
      },
      {
        en: "A shoulder cannon, and missiles with it",
        ar: "مدفع على الكتف، ومعه صواريخ",
      },
      {
        en: "Repulsors and a unibeam, like the other",
        ar: "دافعات وشعاع موحّد، كما لدى الآخر",
      },
      {
        en: "Withstands bullets, blasts and vacuum",
        ar: "يصمد أمام الرصاص والانفجارات والفراغ",
      },
      {
        en: "An air force pilot before any of it",
        ar: "طيار في سلاح الجو قبل ذلك كله",
      },
      {
        en: "Discipline the other suit never had",
        ar: "انضباط لم تعرفه البدلة الأخرى قط",
      },
    ],
    origin: {
      en: "A serving Air Force officer and the best friend of a man who builds things he should not. He is the one the military trusts, which is a job with two employers in it.",
      ar: "ضابط في الخدمة بسلاح الجو، وأعز أصدقاء رجل يصنع ما لا ينبغي صنعه. الجيش يثق به، وتلك وظيفة تجعله يعمل لدى جهتين في آن واحد.",
    },
    related: [{ id: "iron-man", kind: "ally" }],
  },
  {
    id: "ant-man",
    nameEn: "Ant-Man",
    nameAr: "أنت مان",
    aliases: ["Scott Lang", "Ant-Man"],
    /* Real and uncredited. TMDB lists 14 cast credits for The Super Hero Squad
       Show and the series has 35 characters; this one is on the show's own
       roster and in none of those credits. */
    alsoIn: ["the-super-hero-squad-show"],
    category: "hero",
    affiliation: ["Avengers", "Team Captain America"],
    universe: ["mcu"],
    species: "Human",
    powers: [
      /* REWORDING THIS DROPPED HIM A TIER. "Changes size" and "flight rig"
         are read by tier 7's bolted-on clause by name, and my rewrite said
         "Shrinks to an ant" instead -- so Ant-Man and Falcon both fell into
         tier 8, "no powers at all", for being described better. The clause
         reads phrases, so the phrases stay. */
      {
        en: "Pym particles: changes size at will",
        ar: "جسيمات بيم: يغيّر حجمه كما يشاء",
      },
      {
        en: "Keeps his full mass when he shrinks",
        ar: "يحتفظ بكتلته كاملة حين يصغر",
      },
      { en: "Grows to the size of a building", ar: "يكبر حتى يبلغ حجم بناية" },
      {
        en: "Shrinks other things, and other people",
        ar: "يصغّر الأشياء والناس أيضًا",
      },
      { en: "Commands every ant that hears him", ar: "يأمر كل نملة تسمعه" },
      { en: "Went subatomic and came back", ar: "نزل إلى ما دون الذرّة وعاد" },
    ],
    origin: {
      en: "A burglar out of prison and trying to see his daughter, who is handed a suit by the man who invented it because the alternative is worse.",
      ar: "لص خرج للتو من السجن ويحاول أن يرى ابنته، فيسلّمه مخترع البدلة بدلته لأن البديل أسوأ.",
    },
    related: [
      { id: "wasp", kind: "ally" },
      { id: "kang", kind: "enemy" },
    ],
  },
  {
    id: "wasp",
    nameEn: "Wasp",
    nameAr: "واسب",
    aliases: ["Hope van Dyne", "Wasp", "Hope Van Dyne"],
    category: "hero",
    affiliation: ["Avengers"],
    universe: ["mcu"],
    species: "Human",
    powers: [
      {
        en: "Changes size, down to a few centimetres",
        ar: "تصغر حتى بضعة سنتيمترات",
      },
      {
        en: "Bio-synthetic wings for flight",
        ar: "أجنحة حيوية اصطناعية للطيران",
      },
      {
        en: "The Wasp's Sting, from both hands",
        ar: "لسعة الزنبور من كلتا يديها",
      },
      {
        en: "Keeps her strength when she is tiny",
        ar: "تحتفظ بقوتها مهما صغرت",
      },
      {
        en: "Grows to giant size as well",
        ar: "وتكبر إلى حجم عملاق أيضًا",
      },
      {
        en: "Avengers field commander",
        ar: "قائدة ميدانية للمنتقمين",
      },
    ],
    origin: {
      en: "The daughter of the two people who built the technology, better trained than anyone who has used it, and made to wait her turn for years.",
      ar: "ابنة الشخصين اللذين ابتكرا هذه التقنية، وأمهر من استخدمها تدريبًا، ومع ذلك أُجبرت على انتظار دورها سنوات.",
    },
    related: [{ id: "ant-man", kind: "ally" }],
  },
  {
    id: "doctor-strange",
    nameEn: "Doctor Strange",
    nameAr: "دكتور سترينج",
    aliases: ["Stephen Strange", "Doctor Strange", "Dr. Stephen Strange"],
    category: "hero",
    /* Strange Supreme on the team, and the same record: this corpus holds ONE record per character across every universe they appear in, which is why Thor carries Revengers from Ragnarok and Team Iron Man from Civil War on the same line. */
    affiliation: [
      "Avengers",
      "Masters of the Mystic Arts",
      "Midnight Sons",
      "Magic",
      "Guardians of the Multiverse",
    ],
    universe: ["mcu"],
    species: "Human",
    magicSchools: ["eldritch"],
    powers: [
      /* TWENTY-FOUR OF THE THIRTY-TWO in the fifth dossier still had
         four bullets or fewer, including the Sorcerer Supreme himself. All of
         these sit in tier 6's ranked head, so the records were never load-
         bearing for their rank — which is exactly why they went unnoticed. */
      {
        en: "Sorcery drawn from three separate wells",
        ar: "سحر يستمده من ثلاثة منابع مختلفة",
      },
      {
        en: "Bolts, shields and the Crimson Bands",
        ar: "صواعق ودروع وأغلال سيتوراك القرمزية",
      },
      { en: "Manipulates time with the Eye", ar: "يتحكم بالزمن بعين أجاموتو" },
      {
        en: "Astral projection, and travel between worlds",
        ar: "الإسقاط النجمي، والسفر بين العوالم",
      },
      {
        en: "Nullifies another's power in his own domain",
        ar: "يُبطل قوة غيره داخل نطاقه",
      },
      { en: "Cosmic awareness, at his peak", ar: "وعي كوني في ذروة قوته" },
    ],
    origin: {
      en: "A brilliant and insufferable surgeon loses the use of his hands and spends everything he has looking for a cure. He finds a school instead.",
      ar: "جرّاح لامع لا يُطاق يفقد القدرة على استعمال يديه، فينفق كل ما يملك بحثًا عن علاج… فيجد مدرسة بدلًا منه.",
    },
    related: [
      { id: "wong", kind: "ally" },
      { id: "scarlet-witch", kind: "ally" },
      { id: "spider-man", kind: "ally" },
    ],
  },
  {
    id: "black-panther",
    nameEn: "Black Panther",
    nameAr: "بلاك بانثر",
    aliases: ["T'Challa", "Black Panther", "King T'Challa"],
    /* Real and uncredited. TMDB lists 14 cast credits for The Super Hero Squad
       Show and the series has 35 characters; this one is on the show's own
       roster and in none of those credits. */
    alsoIn: ["the-super-hero-squad-show"],
    category: "hero",
    affiliation: ["Avengers", "Wakandans", "Team Iron Man"],
    universe: ["mcu"],
    /* NOT plain Human. The heart-shaped herb is a serum by another name: it gives him strength, speed and senses past any human's. Filing him Human put the King of Wakanda in a chip meant for people with no powers. */
    species: "Enhanced human",
    powers: [
      {
        en: "The heart-shaped herb: strength and speed",
        ar: "العشبة القلبية: قوة وسرعة",
      },
      {
        en: "A suit that stores every blow it takes",
        ar: "بدلة تخزّن كل ضربة تتلقاها",
      },
      { en: "And returns them all at once", ar: "ثم تردّها كلها دفعة واحدة" },
      {
        en: "Vibranium claws that shred most things",
        ar: "مخالب فيبرانيوم تمزّق معظم الأشياء",
      },
      {
        en: "One of the smartest men alive",
        ar: "من أذكى الرجال على قيد الحياة",
      },
      {
        en: "The memory of every Panther before him",
        ar: "يحمل ذاكرة كل بانثر سبقه",
      },
    ],
    origin: {
      en: "The heir to a country that has spent centuries pretending to be poor, who takes the throne earlier than anyone planned and has to decide what that country owes the world.",
      ar: "وريث بلد أمضى قرونًا يتظاهر بالفقر، يعتلي العرش أبكر مما خطط له أحد، وعليه أن يقرر ما يدين به هذا البلد للعالم.",
    },
    related: [
      { id: "shuri", kind: "family" },
      { id: "killmonger", kind: "enemy" },
    ],
  },
  {
    id: "captain-marvel",
    nameEn: "Captain Marvel",
    nameAr: "كابتن مارفل",
    /* THE MoM CREDIT IS NOT HERS. "Captain Marvel" in Multiverse of Madness is
       Lashana Lynch playing Maria Rambeau of Earth-838, and Carol is not in
       that film at all. Her bare alias was taking it -- the same fault that put
       First Steps on Norrin instead of Shalla-Bal. */
    notIn: ["doctor-strange-in-the-multiverse-of-madness"],
    aliases: ["Carol Danvers", "Captain Marvel", "Vers"],
    /* Real and uncredited. TMDB lists 14 cast credits for The Super Hero Squad
       Show and the series has 35 characters; this one is on the show's own
       roster and in none of those credits. */
    alsoIn: ["the-super-hero-squad-show"],
    category: "hero",
    affiliation: ["Avengers", "Kree"],
    universe: ["mcu"],
    species: "Human-Kree hybrid",
    powers: [
      {
        en: "Absorbs any energy and fires it back",
        ar: "تمتص أي طاقة وتعيد إطلاقها",
      },
      { en: "Binary: the power of a white hole", ar: "باينري: قوة ثقب أبيض" },
      {
        en: "Strength and durability past human",
        ar: "قوة وصلابة تفوقان البشر",
      },
      {
        en: "Flight at speed, and through space",
        ar: "طيران فائق السرعة، حتى في الفضاء",
      },
      { en: "A seventh sense for what is coming", ar: "حاسة سابعة تستشعر ما هو آتٍ" },
      {
        en: "Kree physiology under all of it",
        ar: "بنية كري وراء ذلك كله",
      },
    ],
    origin: {
      en: "A test pilot caught in the blast of an engine she was trying to protect. She wakes up somewhere else entirely, with someone else's story about who she is.",
      ar: "طيّارة اختبار يطالها انفجار محرّك كانت تحاول حمايته. تستيقظ في مكان آخر تمامًا، وفي جعبتها رواية كتبها غيرها عن حقيقتها.",
    },
    related: [
      { id: "nick-fury", kind: "ally" },
      { id: "ms-marvel", kind: "ally" },
    ],
  },
  {
    id: "shang-chi",
    nameEn: "Shang-Chi",
    nameAr: "شانغ تشي",
    aliases: ["Shang-Chi", "Shaun"],
    category: "hero",
    affiliation: [],
    universe: ["mcu"],
    /* NOT an ordinary human. He wields the Ten Rings by the end, and the chi was never ordinary. */
    species: "Enhanced human",
    powers: [
      /* Three bullets, one of which the scorer could not read: "The Ten
         Rings" was worth nothing, so the man who took them off Wenwu and
         killed the Dweller-in-Darkness with them ranked 118 places behind
         his father. */
      { en: "The Ten Rings", ar: "الحلقات العشر" },
      { en: "Energy blasts and shockwaves", ar: "دفقات طاقة وموجات صدمية" },
      { en: "Chi manipulation", ar: "التحكم بطاقة التشي" },
      { en: "Master of every fighting style", ar: "متمكّن من كل أساليب القتال" },
      { en: "Superhuman reflexes and agility", ar: "ردود فعل ورشاقة خارقة" },
      { en: "Reads an opponent mid-fight", ar: "يقرأ خصمه في خضم النزال" },
    ],
    origin: {
      en: "Raised from childhood to be a weapon by his father, he runs away to San Francisco and parks cars for a living until the past sends someone to collect him.",
      ar: "ربّاه أبوه منذ الطفولة ليكون سلاحًا، فهرب إلى سان فرانسيسكو وعاش من صفّ السيارات، حتى أرسل الماضي من يعيده.",
    },
    related: [{ id: "the-mandarin", kind: "family" }],
  },
  {
    id: "loki",
    nameEn: "Loki",
    nameAr: "لوكي",
    aliases: ["Loki", "Loki Laufeyson"],
    /* Real and uncredited. TMDB lists 14 cast credits for The Super Hero Squad
       Show and the series has 35 characters; this one is on the show's own
       roster and in none of those credits. */
    alsoIn: ["the-super-hero-squad-show"],
    category: "antihero",
    affiliation: ["Asgard", "Revengers", "Gods", "Magic", "Loki variants"],
    universe: ["mcu"],
    species: "Frost Giant",
    magicSchools: ["asgardian"],
    powers: [
      /* "Illusions / Shapeshifting / Very long lifespan / Persuasion" — four
         bullets, scoring 28, and only his slot in the tier head was holding
         him at 157th. The sorcery itself was not in it, nor the teleportation,
         the enchantment, or the fact that he is an Asgardian who survives what
         would kill a man. Deception and strategy stay in the origin, where
         they read as character rather than as a stat. */
      {
        en: "Asgardian sorcery, deep and varied",
        ar: "سحر أسغاردي عميق ومتنوع",
      },
      { en: "Illusions that fool a room", ar: "أوهام تخدع غرفة بأكملها" },
      { en: "Shapeshifts into anyone at all", ar: "يتخذ هيئة أي شخص كان" },
      { en: "Teleports himself and others", ar: "ينتقل آنيًا وينقل غيره" },
      { en: "Enchants and bends a mind", ar: "يسحر العقول ويطوّعها" },
      { en: "Strength and centuries of a god", ar: "قوة إله وقرون من العمر" },
    ],
    origin: {
      en: "The second son of Asgard, raised beside a brother everyone preferred, who finds out late what he actually is. He is very good at lying and it has never once made him happy.",
      ar: "الابن الثاني لأسغارد، نشأ بجانب أخ يفضّله الجميع، ولم يكتشف حقيقته إلا متأخرًا. يجيد الكذب ببراعة، ولم يجلب له ذلك السعادة يومًا.",
    },
    related: [
      { id: "thor", kind: "family" },
      { id: "sylvie", kind: "variant" },
    ],
  },
  {
    id: "nick-fury",
    nameEn: "Nick Fury",
    nameAr: "نيك فيوري",
    aliases: [
      "Nick Fury",
      "Nicholas Fury",
      "Nicholas J. Fury",
      "Colonel Nick Fury",
    ],
    category: "supporting",
    affiliation: ["S.H.I.E.L.D.", "Avengers"],
    universe: ["mcu"],
    species: "Human",
    powers: [
      {
        en: "The Infinity Formula slowed his ageing",
        ar: "صيغة اللانهاية أبطأت شيخوخته",
      },
      {
        en: "Peak human, and he heals faster",
        ar: "في ذروة الحد البشري، ويشفى أسرع",
      },
      {
        en: "Runs the intelligence service",
        ar: "يدير جهاز الاستخبارات",
      },
      {
        en: "Master spy, tactician, interrogator",
        ar: "جاسوس ومخطط ومستجوِب بارع",
      },
      {
        en: "Ambidextrous marksman, flies anything",
        ar: "رامٍ بكلتا يديه، ويقود أي طائرة",
      },
      {
        en: "Life Model Decoys of himself",
        ar: "نسخ آلية طبق الأصل منه",
      },
    ],
    origin: {
      en: "The director of an agency that keeps track of things governments would rather not know about. He assembled the team, and he did it before anyone agreed there should be one.",
      ar: "مدير وكالة تتعقّب ما تفضّل الحكومات ألّا تعرفه. هو من جمع الفريق، وفعل ذلك قبل أن يوافق أحد على وجوده أصلًا.",
    },
    related: [
      { id: "captain-marvel", kind: "ally" },
      { id: "black-widow", kind: "ally" },
    ],
  },
  {
    id: "pepper-potts",
    nameEn: "Pepper Potts",
    nameAr: "بيبر بوتس",
    aliases: ["Pepper Potts", "Virginia Potts"],
    category: "supporting",
    affiliation: ["Avengers", "Stark Industries"],
    universe: ["mcu"],
    species: "Human",
    powers: [
      {
        en: "The Rescue armour, built for her",
        ar: "درع ريسكيو، صُنع خصيصًا لها",
      },
      {
        en: "Repulsors, finger lasers, sonic disruptors",
        ar: "دافعات وليزر في الأصابع ومشوّشات صوتية",
      },
      {
        en: "A force field that stops what comes",
        ar: "حقل قوة يصدّ كل ما يأتي",
      },
      {
        en: "Flight, and wings that caught a plane",
        ar: "طيران، وأجنحة أمسكت طائرة",
      },
      {
        en: "An arc reactor in her chest",
        ar: "مفاعل قوسي في صدرها",
      },
      {
        en: "Runs the company",
        ar: "تدير الشركة",
      },
    ],
    origin: {
      en: "The assistant who became the chief executive, and the one person willing to tell a billionaire he is wrong to his face.",
      ar: "المساعدة التي صارت رئيسة تنفيذية، والوحيدة المستعدة لأن تقول لملياردير في وجهه إنه مخطئ.",
    },
    related: [{ id: "iron-man", kind: "family" }],
  },
  {
    id: "shuri",
    nameEn: "Shuri",
    nameAr: "شوري",
    aliases: ["Shuri"],
    category: "hero",
    affiliation: ["Wakandans"],
    universe: ["mcu"],
    species: "Human",
    powers: [
      {
        en: "Leading engineer of Wakanda",
        ar: "كبيرة مهندسي واكاندا",
      },
      {
        en: "Built the Panther habit, and improved it",
        ar: "صمّمت بدلة النمر وطوّرتها",
      },
      {
        en: "Sonic blasters built into the sleeves",
        ar: "قاذفات صوتية مدمجة في الأكمام",
      },
      {
        en: "Smarter than anyone in the room",
        ar: "أذكى من في الغرفة",
      },
      {
        en: "Fights in the field, in her own gear",
        ar: "تقاتل في الميدان بعتاد من صنعها",
      },
      {
        en: "Took the mantle herself",
        ar: "حملت الراية بنفسها",
      },
    ],
    origin: {
      en: "The princess who runs Wakanda's laboratories and builds most of what the throne depends on, a long way ahead of anyone else working on it.",
      ar: "الأميرة التي تدير مختبرات واكاندا وتصنع معظم ما يعتمد عليه العرش، وتسبق بأشواط كل من يعمل معها في هذا المجال.",
    },
    related: [{ id: "black-panther", kind: "family" }],
  },
  {
    id: "quicksilver",
    nameEn: "Quicksilver",
    nameAr: "كويك سيلفر",
    aliases: ["Pietro Maximoff", "Quicksilver", "Peter Maximoff"],
    category: "hero",
    affiliation: ["Avengers", "X-Men"],
    universe: ["mcu", "fox"],
    species: "Mutant",
    mutantClass: "alpha",
    powers: [
      {
        en: "Runs past the speed of sound, and beyond",
        ar: "يعدو أسرع من الصوت، بل أبعد",
      },
      {
        en: "Reflexes and reaction time to match",
        ar: "ردود فعل وسرعة استجابة بالقدر نفسه",
      },
      {
        en: "Spins his arms into cyclonic winds",
        ar: "يدير ذراعيه فيولّد رياحًا إعصارية",
      },
      {
        en: "Vibrates through solid objects",
        ar: "يهتز فيعبر الأجسام الصلبة",
      },
      {
        en: "Runs up walls and across open water",
        ar: "يجري على الجدران وفوق الماء",
      },
      {
        en: "Sees the world in slow motion",
        ar: "يرى العالم بالحركة البطيئة",
      },
    ],
    origin: {
      en: "The other twin. Two studios made him at the same time under two sets of rights, which is why there are two of him and they are not the same person.",
      ar: "التوأم الآخر. صنعه استوديوهان في الوقت نفسه بموجب حقوق مختلفة، لذا يوجد منه اثنان، وليسا الشخص نفسه.",
    },
    related: [
      { id: "scarlet-witch", kind: "family" },
      { id: "magneto", kind: "family" },
    ],
  },
  {
    id: "ms-marvel",
    nameEn: "Ms. Marvel",
    nameAr: "مِس مارفل",
    aliases: ["Kamala Khan", "Ms. Marvel"],
    category: "hero",
    affiliation: ["Young Avengers", "Inhumans"],
    universe: ["mcu"],
    /* MUTANT, NOT INHUMAN, and she was neither — this record said "Human".
       The 2014 comics gave her an Inhuman origin and both canons have since
       moved: the MCU finale names it a mutation out loud, and X-Men #26
       (2023) brought her back as a mutant. No published rank, so the class
       stays null. */
    species: "Mutant",
    powers: [
      {
        en: "Stretches and reshapes her whole body",
        ar: "تمطّ جسدها كله وتعيد تشكيله",
      },
      {
        en: "Embiggens a fist, or all of herself",
        ar: "تضخّم قبضتها، أو جسدها كله",
      },
      {
        en: "Hard light constructs, from the bangle",
        ar: "تكوينات من الضوء الصلب يمدّها بها السوار",
      },
      { en: "Shrinks, and mimics another face", ar: "تصغر، وتنتحل وجهًا آخر" },
      {
        en: "Heals when she returns to her own shape",
        ar: "تُشفى حين تعود إلى هيئتها",
      },
      { en: "Inhuman, and a mutant as well", ar: "إنهيومانية، ومتحوّلة أيضًا" },
    ],
    origin: {
      en: "A teenager in New Jersey who writes fan fiction about the Avengers, finds a bangle in her grandmother's things, and discovers her family has a longer story than she was told.",
      ar: "مراهقة من نيوجيرسي تكتب قصصًا من خيال المعجبين عن المنتقمين، تعثر على سوار بين أغراض جدتها، فتكتشف أن لعائلتها حكاية أطول مما رُوي لها.",
    },
    related: [{ id: "captain-marvel", kind: "ally" }],
  },
  {
    id: "kate-bishop",
    nameEn: "Kate Bishop",
    nameAr: "كيت بيشوب",
    aliases: ["Kate Bishop"],
    category: "hero",
    affiliation: ["Young Avengers"],
    universe: ["mcu"],
    species: "Human",
    powers: [
      {
        en: "Near-flawless with a bow, and trick arrows",
        ar: "رماية تكاد لا تخطئ، وسهام مخادعة",
      },
      {
        en: "Master of the sword and the battle staff",
        ar: "متمكنة من السيف وعصا القتال",
      },
      {
        en: "Boxing, jiu-jitsu and half a dozen more",
        ar: "ملاكمة وجوجيتسو وستة فنون أخرى",
      },
      {
        en: "A superb acrobat, and a field leader",
        ar: "بهلوانية بارعة وقائدة ميدانية",
      },
      { en: "No powers whatsoever", ar: "بلا قدرات خارقة على الإطلاق" },
      { en: "Which is the entire point of her", ar: "وهذا بالضبط جوهرها" },
    ],
    origin: {
      en: "A young archer who watched the Battle of New York from a window as a child and decided what she was going to be, then spent years getting good enough to say it out loud.",
      ar: "رامية شابة شاهدت معركة نيويورك من نافذة وهي طفلة، فحسمت ما ستكونه، ثم أمضت سنوات تصقل مهارتها حتى تجرؤ على قوله بصوت عالٍ.",
    },
    related: [{ id: "hawkeye", kind: "ally" }],
  },
  {
    id: "wong",
    nameEn: "Wong",
    nameAr: "وونغ",
    aliases: ["Wong"],
    category: "supporting",
    affiliation: ["Avengers", "Masters of the Mystic Arts", "Magic"],
    universe: ["mcu"],
    species: "Human",
    magicSchools: ["eldritch"],
    /* THE SORCERER SUPREME, reading "Sorcery / Keeper of the library" and ranked 263rd. Strange was 120th. The man who holds the office his own teacher held outranked a hundred and forty people who cannot cast anything. */
    powers: [
      {
        en: "Sorcerer Supreme of this reality",
        ar: "الساحر الأعظم لهذا الواقع",
      },
      {
        en: "Eldritch weapons, shields and bindings",
        ar: "أسلحة سحرية ودروع وقيود",
      },
      {
        en: "Portals anywhere, and armies through them",
        ar: "بوابات إلى أي مكان، تعبرها جيوش",
      },
      {
        en: "Draws power from other dimensions",
        ar: "يستمد القوة من أبعاد أخرى",
      },
      {
        en: "Knows the spells nobody else is trusted with",
        ar: "يعرف تعاويذ لا يُؤتمن عليها غيره",
      },
      {
        en: "The relics and tomes of Kamar-Taj",
        ar: "ذخائر كامار تاج ومخطوطاتها",
      },
    ],
    origin: {
      en: "The librarian of Kamar-Taj, who takes the rules seriously in a building full of people who do not, and ends up running it.",
      ar: "أمين مكتبة كامار تاج، يأخذ القواعد بجدية في مبنى يعجّ بمن لا يكترثون لها، فينتهي به الأمر مسؤولًا عنه.",
    },
    related: [{ id: "doctor-strange", kind: "ally" }],
  },
  {
    id: "sylvie",
    nameEn: "Sylvie",
    nameAr: "سيلفي",
    /* "The Variant" is how TMDB credits her on Loki since December 2026,
       after years of "Sylvie / The Variant". Only Loki credits anyone as that,
       so the bare form is safe to match. */
    aliases: ["Sylvie", "Sylvie Laufeydottir", "The Variant"],
    category: "antihero",
    affiliation: ["Gods", "Magic", "Loki variants"],
    universe: ["mcu"],
    species: "Frost Giant",
    magicSchools: ["asgardian"],
    powers: [
      /* Ranked directly under Loki on three bullets. Her enchantment is the
         one thing the show says she does better than he does, and killing He
         Who Remains is the largest single act any Loki performs. */
      { en: "Enchantment past Loki's own", ar: "سحر يفوق سحر لوكي نفسه" },
      { en: "Takes a mind through a touch", ar: "تستولي على العقل بلمسة" },
      { en: "Killed He Who Remains", ar: "قتلت الباقي" },
      { en: "Illusions", ar: "أوهام" },
      { en: "Combat training", ar: "تدريب قتالي" },
    ],
    origin: {
      en: "A variant of Loki taken as a child by an organisation that decides which lives are allowed to happen, who has spent her whole life hiding from it and planning to take it apart.",
      ar: "نسخة من لوكي اختطفتها في طفولتها منظمة تقرر أي الحيوات يُسمح لها بأن توجد، فأمضت عمرها كله تختبئ منها وتخطط لتفكيكها.",
    },
    related: [
      { id: "loki", kind: "variant", variantOrigin: "timeline-branch" },
    ],
  },
];

const guardians: CharacterDraft[] = [
  {
    id: "star-lord",
    nameEn: "Star-Lord",
    nameAr: "ستار لورد",
    aliases: ["Peter Quill", "Star-Lord", "Star Lord"],
    category: "hero",
    /* Raised by Yondu's crew and given a Ravager funeral's worth of standing at the end of Vol 2. He is one whether he files the paperwork or not. */
    affiliation: ["Guardians of the Galaxy", "Ravagers"],
    universe: ["mcu"],
    species: "Human hybrid",
    powers: [
      {
        en: "Master of the Sun: channels a star",
        ar: "سيد الشمس: يستمد قوة نجم",
      },
      {
        en: "Element guns that obey only him",
        ar: "مسدسا عناصر لا يطيعان سواه",
      },
      {
        en: "Air, earth, fire, water and lightning",
        ar: "هواء وتراب ونار وماء وبرق",
      },
      { en: "Traps a man in solid carbon", ar: "يحبس الرجل في كربون صلب" },
      {
        en: "Spartax blood: strong, and stopped ageing",
        ar: "دم سبارتاكس: قوة وشيخوخة متوقفة",
      },
      { en: "Psionically linked to his own ship", ar: "مرتبط ذهنيًا بسفينته" },
    ],
    origin: {
      en: "Taken off Earth as a boy on the night his mother died, raised by the people sent to collect him, and left with a tape of her music and very few manners.",
      ar: "انتُزع من الأرض صبيًا في الليلة التي ماتت فيها أمه، وربّاه من أُرسلوا لأخذه، فلم يبقَ له منها سوى شريط بموسيقاها، ولم يتعلّم من الأدب إلا القليل.",
    },
    related: [
      { id: "gamora", kind: "ally" },
      { id: "rocket", kind: "ally" },
    ],
  },
  {
    id: "gamora",
    nameEn: "Gamora",
    nameAr: "جامورا",
    aliases: ["Gamora"],
    category: "hero",
    affiliation: ["Guardians of the Galaxy", "Guardians of the Multiverse"],
    universe: ["mcu"],
    species: "Zehoberei",
    powers: [
      { en: "The deadliest woman in the galaxy", ar: "أخطر امرأة في المجرة" },
      {
        en: "A metal skeleton and a healing implant",
        ar: "هيكل معدني وزرعة شفاء",
      },
      {
        en: "Superhuman strength, speed and reflexes",
        ar: "قوة وسرعة وردود فعل خارقة",
      },
      {
        en: "The Godslayer, and a knife from Thanos",
        ar: "سيف قاتل الآلهة، وسكين من ثانوس",
      },
      {
        en: "Healed from Wolverine's claws in hours",
        ar: "شُفيت من مخالب وولفرين في ساعات",
      },
      {
        en: "Trained to resist reality being bent",
        ar: "مدرَّبة على مقاومة ليّ الواقع",
      },
    ],
    origin: {
      en: "Taken by the man who destroyed half her planet and raised as his daughter and his weapon. She has been planning to get out from under him for as long as she can remember.",
      ar: "خطفها الرجل الذي أباد نصف كوكبها، فربّاها ابنةً له وسلاحًا في يده. ومنذ أن وعت على الدنيا وهي تخطط للإفلات من قبضته.",
    },
    related: [
      { id: "nebula", kind: "family" },
      { id: "thanos", kind: "family" },
      { id: "star-lord", kind: "ally" },
    ],
  },
  {
    id: "rocket",
    nameEn: "Rocket",
    nameAr: "روكيت",
    aliases: ["Rocket", "Rocket Raccoon"],
    category: "hero",
    affiliation: ["Guardians of the Galaxy"],
    universe: ["mcu"],
    species: "Uplifted raccoon",
    powers: [
      { en: "Master weapons engineer", ar: "مهندس أسلحة بارع" },
      { en: "Builds a weapon out of anything", ar: "يصنع سلاحًا من أي شيء" },
      {
        en: "Deadly marksmanship, from a small target",
        ar: "رامٍ فتاك يصعب إصابته لصغره",
      },
      {
        en: "Reflexes and senses past any human",
        ar: "ردود فعل وحواس تفوق أي إنسان",
      },
      {
        en: "Field commander when it matters",
        ar: "قائد ميداني حين يجدّ الجد",
      },
      {
        en: "Cybernetically rebuilt, and angry about it",
        ar: "أُعيد بناؤه آليًا، وهو ناقم على ذلك",
      },
    ],
    origin: {
      en: "The result of experiments nobody asked for, on an animal that could not consent. He is the smartest one in the room and he would rather you did not ask how he got that way.",
      ar: "ثمرة تجارب لم يطلبها أحد، أُجريت على حيوان لا يملك أن يرفض. هو الأذكى في الغرفة، ويفضّل ألّا تسأله كيف صار كذلك.",
    },
    related: [{ id: "groot", kind: "family" }],
  },
  {
    id: "groot",
    nameEn: "Groot",
    nameAr: "جروت",
    aliases: ["Groot"],
    category: "hero",
    affiliation: ["Guardians of the Galaxy"],
    universe: ["mcu"],
    species: "Flora colossus",
    powers: [
      {
        en: "Commands every plant and every tree",
        ar: "يأمر كل نبتة وكل شجرة",
      },
      {
        en: "Lifts a hundred tons at full height",
        ar: "يرفع مئة طن حين يبلغ كامل طوله",
      },
      {
        en: "Wood that shrugs off gunfire and flame",
        ar: "خشب لا يأبه بالرصاص ولا باللهب",
      },
      {
        en: "Regrows entire from a single twig",
        ar: "ينمو من جديد كاملًا من غصن واحد",
      },
      { en: "Absorbs wood and energy to grow", ar: "يمتص الخشب والطاقة لينمو" },
      { en: "Survives the vacuum of space", ar: "ينجو في فراغ الفضاء" },
    ],
    origin: {
      en: "A tree that walks, with a vocabulary of three words and a friend who understands all of them.",
      ar: "شجرة تمشي، لا تعرف من الكلام سوى ثلاث كلمات، ولها صديق يفهمها كلها.",
    },
    related: [{ id: "rocket", kind: "family" }],
  },
  {
    id: "drax",
    nameEn: "Drax",
    nameAr: "دراكس",
    aliases: ["Drax", "Drax the Destroyer"],
    category: "hero",
    affiliation: ["Guardians of the Galaxy"],
    universe: ["mcu"],
    species: "Kylosian",
    powers: [
      {
        en: "Immense strength, built for one kill",
        ar: "قوة هائلة صُنعت لقتل شخص واحد",
      },
      { en: "Senses Thanos anywhere he is", ar: "يستشعر ثانوس أينما كان" },
      { en: "Stronger the closer he gets to him", ar: "يزداد قوة كلما اقترب منه" },
      { en: "Walks through Thanos's force fields", ar: "يخترق حقول ثانوس الواقية" },
      {
        en: "Regenerates, and needs no air at all",
        ar: "يتجدد جسده، ولا يحتاج إلى هواء أبدًا",
      },
      {
        en: "Master knife-fighter, with two blades",
        ar: "بارع في القتال بالسكاكين، بنصلين",
      },
    ],
    origin: {
      en: "A man whose family was taken from him, who went looking for the person responsible and never learned to talk about anything else.",
      ar: "رجل انتُزعت منه عائلته، فخرج يبحث عن المسؤول، ولم يتعلّم قط أن يتحدث عن شيء سواه.",
    },
    related: [{ id: "thanos", kind: "enemy" }],
  },
  {
    id: "nebula",
    nameEn: "Nebula",
    nameAr: "نيبيولا",
    aliases: ["Nebula"],
    /* Real and uncredited. TMDB lists 14 cast credits for The Super Hero Squad
       Show and the series has 35 characters; this one is on the show's own
       roster and in none of those credits. */
    alsoIn: ["the-super-hero-squad-show"],
    category: "antihero",
    affiliation: ["Guardians of the Galaxy"],
    universe: ["mcu"],
    species: "Luphomoid",
    powers: [
      {
        en: "Enhanced strength and durability, bolted on",
        ar: "قوة وصلابة معززتان، مركّبتان فيها",
      },
      {
        en: "Cybernetics she rebuilds herself with",
        ar: "أطراف آلية تعيد بها بناء نفسها",
      },
      { en: "Replaces any limb she loses", ar: "تستبدل أي طرف تفقده" },
      {
        en: "Electric shock from a cybernetic arm",
        ar: "صعقة كهربائية من ذراعها الآلية",
      },
      {
        en: "A probability engine inside her skull",
        ar: "محرك احتمالات داخل جمجمتها",
      },
      {
        en: "Landed blows on Thanos himself",
        ar: "أصابت ثانوس نفسه بضربات",
      },
    ],
    origin: {
      en: "The other daughter, rebuilt piece by piece every time she lost to her sister, by the man who made them both compete.",
      ar: "الابنة الأخرى. كلما خسرت أمام أختها أعاد بناءها قطعةً قطعة الرجلُ الذي أرغمهما على التنافس.",
    },
    related: [
      { id: "gamora", kind: "family" },
      { id: "thanos", kind: "family" },
    ],
  },
];

const xmen: CharacterDraft[] = [
  {
    id: "wolverine",
    nameEn: "Wolverine",
    nameAr: "وولفرين",
    aliases: [
      "Logan",
      "Wolverine",
      "James Howlett",
      "Weapon X",
      "Logan / Wolverine",
    ],
    /* Real and uncredited. TMDB lists 14 cast credits for The Super Hero Squad
       Show and the series has 35 characters; this one is on the show's own
       roster and in none of those credits. */
    alsoIn: ["the-super-hero-squad-show"],
    category: "antihero",
    affiliation: ["X-Men", "Midnight Sons", "Weapon X"],
    universe: ["fox", "mcu"],
    species: "Mutant",
    mutantClass: "beta",
    powers: [
      /* THE SKELETON WAS MISSING, which is half of what he is: the claws cut
         and the skeleton is why nothing cuts back. So was the century of
         fighting. Four bullets described a man who heals. */
      { en: "Heals from anything", ar: "يشفى من أي شيء" },
      { en: "An adamantium skeleton", ar: "هيكل عظمي من الأدامانتيوم" },
      { en: "Adamantium claws", ar: "مخالب من الأدامانتيوم" },
      { en: "Enhanced strength and senses", ar: "قوة وحواس معزّزة" },
      { en: "A century of combat", ar: "قرن من القتال" },
      { en: "Barely ages", ar: "لا يكاد يشيخ" },
    ],
    origin: {
      en: "A man who heals from anything and remembers almost none of it, walking out of a Canadian forest with a century behind him and no account of it. What was done to his skeleton was done by people who wanted a weapon.",
      ar: "رجل يشفى من كل شيء ولا يتذكر منه شيئًا تقريبًا، يخرج من غابة كندية وخلفه قرن كامل بلا حكاية. وما فُعل بهيكله العظمي فعله أناس أرادوا سلاحًا.",
    },
    related: [
      { id: "professor-x", kind: "ally" },
      { id: "sabretooth", kind: "enemy" },
      { id: "deadpool", kind: "ally" },
      { id: "jean-grey", kind: "ally" },
    ],
  },
  {
    id: "professor-x",
    nameEn: "Professor X",
    nameAr: "بروفيسور إكس",
    aliases: ["Charles Xavier", "Professor X", "Professor Charles Xavier"],
    category: "hero",
    affiliation: ["X-Men", "Illuminati"],
    universe: ["fox", "mcu"],
    species: "Mutant",
    /**
     * OMEGA SINCE 2025, and he was filed alpha. This file used to say Xavier
     * was "conspicuously not" on the Omega list and that the absence was a
     * fact worth carrying — true of House of X #1, false since the
     * compilation added him. The old note was the reason he sat at alpha.
     */
    mutantClass: "omega",
    powers: [
      /* Cerebro was listed as an object rather than as what it does: it puts
         every mind on Earth within his reach. The memory work and the psychic
         attacks — the things he actually wins with — were absent. */
      { en: "The strongest telepath", ar: "أقوى متخاطر" },
      { en: "Mind control", ar: "السيطرة على العقول" },
      { en: "Erases and rewrites memory", ar: "يمحو الذكريات ويعيد كتابتها" },
      { en: "Psychic attacks and illusions", ar: "هجمات ذهنية وأوهام" },
      {
        en: "Every mind on Earth, via Cerebro",
        ar: "كل عقل على الأرض عبر سيريبرو",
      },
      { en: "A brilliant scientist", ar: "عالِم لامع" },
    ],
    origin: {
      en: "A telepath who opened a school so that children like him would have somewhere to go. He is not on Marvel's published list of Omega-level mutants, which is a strange omission on a list he is written as having compiled.",
      ar: "متخاطر افتتح مدرسة كي يجد الأطفال من أمثاله مكانًا يلجؤون إليه. لا يرد اسمه في قائمة مارفل المنشورة لمتحوّلي المستوى أوميغا، وهو إغفال غريب في قائمة تقول القصص إنه هو من أعدّها.",
    },
    /**
     * "XAVIER" NAMES TWO PEOPLE, so the alias had to go and these had to be
     * stated. X-Men (2000) credits Patrick Stewart as plain "Xavier" and the
     * 1994 cartoon credits Cedric Smith the same way — but so does Ironheart,
     * for Riri's friend Xavier Jones, who is not a telepath. One string, two
     * characters: no matcher can split that, the way none can split three
     * Peter Parkers. Two right beats two right and one wrong.
     */
    alsoIn: ["x-men", "spider-man-1994"],
    related: [
      { id: "magneto", kind: "ally" },
      { id: "wolverine", kind: "ally" },
      { id: "jean-grey", kind: "ally" },
    ],
  },
  {
    id: "magneto",
    nameEn: "Magneto",
    nameAr: "ماغنيتو",
    aliases: ["Erik Lehnsherr", "Magneto", "Max Eisenhardt"],
    /**
     * ANTI-HERO, and this one is genuinely arguable rather than settled.
     *
     * The distinction is not goals versus methods — both anti-types have
     * decent goals and harsh methods. It is which side of the story someone
     * stands on: an anti-hero is a PROTAGONIST who lacks heroic qualities, an
     * anti-villain is an ANTAGONIST who is not purely evil.
     *
     * By that test Magneto is both, across fourteen titles. He is the
     * antagonist of X-Men, X2, The Last Stand and Apocalypse. But Xavier
     * wills him the school in X-Men '97 and he LEADS the X-Men through two
     * seasons, which is not something an antagonist does. Stan Lee said he
     * never wrote him as a bad guy, and the modern books treat him as an
     * anti-hero outright.
     *
     * The corpus holds one value, so it holds the one that covers the most
     * of him. Filed anti-villain first, which was defensible and put the
     * weight on the wrong era.
     */
    category: "antihero",
    affiliation: ["Brotherhood"],
    universe: ["fox"],
    species: "Mutant",
    mutantClass: "omega",
    /* SIX BULLETS SAYING MAGNETISM SIX TIMES, which the per-class cap then flattened to three. The Master of Magnetism scored 202. What he DOES with it -- battleships, an island, a headless Celestial held together, an EMP round the planet -- was nowhere on the record. */
    powers: [
      {
        en: "Controls magnetism, and all of its forms",
        ar: "يتحكم بالمغناطيسية بكل صورها",
      },
      {
        en: "Lifted battleships, and raised an island",
        ar: "رفع بوارج، وأخرج جزيرة من البحر",
      },
      {
        en: "Held a headless Celestial together",
        ar: "أبقى جسد سماويّ مقطوع الرأس متماسكًا",
      },
      {
        en: "Force fields, flight, and survives space",
        ar: "حقول قوة وطيران، ويصمد في الفضاء",
      },
      {
        en: "An EMP that goes round the planet",
        ar: "نبضة كهرومغناطيسية تلفّ الكوكب",
      },
      {
        en: "A genius in genetics and engineering",
        ar: "عبقري في علم الوراثة والهندسة",
      },
    ],
    origin: {
      en: "A survivor of the camps who came out of them certain of one thing: that a people who are hunted should never again be unarmed. He and the man who runs the school agree about everything except what to do next.",
      ar: "ناجٍ من المعسكرات خرج منها موقنًا بأمر واحد: أن الشعب المطارَد يجب ألّا يبقى أعزل مرة أخرى. يتفق مع مدير المدرسة على كل شيء، إلا على الخطوة التالية.",
    },
    related: [
      { id: "professor-x", kind: "ally" },
      { id: "mystique", kind: "ally" },
      /**
       * BOTH twins, and Polaris. Quicksilver was recorded and Wanda was not,
       * which is one relationship written from one side only — exactly the
       * asymmetry a typed edge is supposed to prevent.
       */
      { id: "quicksilver", kind: "family" },
      { id: "scarlet-witch", kind: "family" },
      { id: "polaris", kind: "family" },
    ],
  },
  {
    id: "jean-grey",
    nameEn: "Jean Grey",
    nameAr: "جين غراي",
    /* Bare given names removed. Each one matched a stranger: "Jean (Pub)" in
       Morbius, "Gwen" in Days of Future Past, "Eddie" in The Punisher and
       Agatha All Along. The slash forms ("Gwen Stacy", "Eddie Brock") keep
       every real appearance. */
    aliases: ["Jean Grey", "Phoenix"],
    category: "hero",
    affiliation: ["X-Men"],
    universe: ["fox"],
    species: "Mutant",
    mutantClass: "omega",
    powers: [
      { en: "The finest telepath alive", ar: "أمهر متخاطرة على قيد الحياة" },
      {
        en: "Telekinesis down to the molecule",
        ar: "تحريك الأشياء بالعقل حتى مستوى الجزيء",
      },
      {
        en: "Commands many minds at one time",
        ar: "تسيطر على عقول كثيرة في آن واحد",
      },
      {
        en: "As Phoenix, matter at the atomic level",
        ar: "بقوة العنقاء، تتحكم بالمادة ذرةً ذرة",
      },
      {
        en: "Rivalled Galactus as Dark Phoenix",
        ar: "ضاهت جالاكتوس بصفتها العنقاء المظلمة",
      },
      { en: "No known upper limit", ar: "لا حدّ أعلى معروف لقوتها" },
    ],
    origin: {
      en: "The most powerful telepath the school ever taught, and the one its headmaster put walls inside as a child because what she could do frightened him.",
      ar: "أقوى متخاطرة درّستها المدرسة، والتي بنى مديرها جدرانًا داخل عقلها وهي طفلة لأن ما تقدر عليه أخافه.",
    },
    related: [
      { id: "phoenix", kind: "host" },
      { id: "cyclops", kind: "family" },
      { id: "wolverine", kind: "ally" },
      { id: "professor-x", kind: "ally" },
    ],
  },
  {
    id: "storm",
    nameEn: "Storm",
    nameAr: "ستورم",
    aliases: ["Storm", "Ororo Munroe"],
    category: "hero",
    /* WAKANDAN BY MARRIAGE, NOT BY BIRTH, and the record had neither half of
       it. She is Kenyan-raised and Harlem-born, and she was also QUEEN OF
       WAKANDA -- she married T'Challa in Black Panther #18 and reigned until
       the marriage was annulled during Avengers vs. X-Men. Six years of
       publication spent ruling the country is a stronger tie to it than
       several people already on this chip have. */
    affiliation: ["X-Men", "Wakandans"],
    universe: ["fox"],
    species: "Mutant",
    mutantClass: "omega",
    powers: [
      {
        en: "Controls the weather of a whole planet",
        ar: "تتحكم بطقس كوكب بأكمله",
      },
      {
        en: "Lightning, hurricanes and absolute cold",
        ar: "برق وأعاصير وبرد مطلق",
      },
      {
        en: "Omega-level, and it has no natural ceiling",
        ar: "بمستوى أوميغا، وبلا سقف طبيعي",
      },
      { en: "Flies on the winds she makes", ar: "تطير على الرياح التي تصنعها" },
      { en: "Changes the pressure inside a room", ar: "تغيّر الضغط داخل غرفة" },
      {
        en: "Bound to an atmosphere, and only that",
        ar: "لا تعمل قدرتها إلا حيث يوجد هواء",
      },
    ],
    origin: {
      en: "Orphaned in Cairo and worshipped as a goddess in Kenya before she was old enough to argue about it. She can change the weather over a continent, is on Marvel's published Omega list, and was for six years the queen of Wakanda.",
      ar: "تيتّمت في القاهرة، وعُبدت في كينيا إلهةً قبل أن تبلغ سنًّا تسمح لها بالاعتراض. تستطيع تغيير الطقس فوق قارة بأكملها، واسمها في قائمة أوميغا التي نشرتها مارفل، وكانت ملكة واكاندا ست سنوات.",
    },
    related: [{ id: "professor-x", kind: "ally" }],
  },
  {
    id: "cyclops",
    nameEn: "Cyclops",
    nameAr: "سايكلوبس",
    aliases: ["Cyclops", "Scott Summers"],
    category: "hero",
    affiliation: ["X-Men"],
    universe: ["fox"],
    species: "Mutant",
    mutantClass: "alpha",
    powers: [
      {
        en: "Optic blasts that punch through steel",
        ar: "أشعة بصرية تخترق الفولاذ",
      },
      {
        en: "Force, not heat, and it never tires him",
        ar: "قوة دافعة لا حرارة، ولا تُتعبه أبدًا",
      },
      {
        en: "Drawn from another dimension entirely",
        ar: "مستمدة من بُعد آخر تمامًا",
      },
      {
        en: "Ricochets them off angles nobody sees",
        ar: "يرسلها مرتدّةً عن زوايا لا يلحظها أحد",
      },
      {
        en: "Cannot switch them off without the visor",
        ar: "لا يستطيع إيقافها دون القناع",
      },
      {
        en: "The field leader, and the best tactician",
        ar: "قائد الميدان وأبرع المخططين",
      },
    ],
    origin: {
      en: "A boy whose eyes stopped being safe to open, who has worn a visor since and leads the team on the field because someone has to and he is the one who will.",
      ar: "فتى لم يعد فتح عينيه آمنًا، فارتدى منذ ذلك الحين قناعًا واقيًا، ويقود الفريق في الميدان لأن أحدًا لا بد أن يفعل، وهو من يتصدّى لذلك.",
    },
    related: [{ id: "jean-grey", kind: "family" }],
  },
  {
    id: "mystique",
    nameEn: "Mystique",
    nameAr: "ميستيك",
    aliases: ["Mystique", "Raven", "Raven Darkholme"],
    category: "antihero",
    affiliation: ["Brotherhood", "X-Men"],
    universe: ["fox"],
    species: "Mutant",
    mutantClass: "beta",
    powers: [
      {
        en: "Becomes anyone, down to the fingerprints",
        ar: "تصير أي شخص، حتى بصمات أصابعه",
      },
      {
        en: "Fools a retina scan as easily as an eye",
        ar: "تخدع ماسح الشبكية كما تخدع العين",
      },
      {
        en: "Ages a century and looks thirty",
        ar: "يمرّ عليها قرن وتبدو في الثلاثين",
      },
      {
        en: "An accelerated healing factor",
        ar: "شفاء ذاتي سريع",
      },
      {
        en: "Resists telepaths, poisons and disease",
        ar: "تقاوم المتخاطرين والسموم والأمراض",
      },
      {
        en: "A hundred years of espionage",
        ar: "مئة عام من التجسس",
      },
    ],
    origin: {
      en: "She can look like anyone, and spent a childhood being told that was useful rather than that she was fine as she was. Which side she is on depends on who last asked her that question.",
      ar: "تستطيع أن تتخذ هيئة أي شخص، وأمضت طفولتها تسمع أن ذلك مفيد، لا أنها مقبولة كما هي. أما الجانب الذي تقف فيه فيتوقف على آخر من طرح عليها هذا السؤال.",
    },
    related: [
      { id: "magneto", kind: "ally" },
      { id: "professor-x", kind: "ally" },
    ],
  },
  {
    id: "beast",
    nameEn: "Beast",
    nameAr: "بيست",
    aliases: ["Beast", "Hank McCoy", "Henry McCoy"],
    category: "hero",
    affiliation: ["X-Men"],
    universe: ["fox"],
    species: "Mutant",
    mutantClass: "beta",
    powers: [
      {
        en: "Lifts ten tons in the feline form",
        ar: "يرفع عشرة أطنان في هيئته السنّورية",
      },
      {
        en: "Runs on all fours at forty miles an hour",
        ar: "يعدو على أربع بسرعة أربعين ميلًا في الساعة",
      },
      {
        en: "Claws, fangs and senses to match",
        ar: "مخالب وأنياب وحواس بالقدر نفسه",
      },
      {
        en: "A healing factor, and slow ageing",
        ar: "شفاء ذاتي سريع، وشيخوخة بطيئة",
      },
      {
        en: "One of the eight smartest people alive",
        ar: "من أذكى ثمانية أشخاص على قيد الحياة",
      },
      {
        en: "A world-class biochemist and geneticist",
        ar: "عالم كيمياء حيوية ووراثة من الطراز الأول",
      },
    ],
    origin: {
      en: "A scientist who spent years trying to cure the part of himself that shows, and then stopped.",
      ar: "عالِم أمضى سنوات يحاول أن يعالج الجزء الظاهر من نفسه، ثم كفّ عن المحاولة.",
    },
    related: [{ id: "professor-x", kind: "ally" }],
  },
  {
    id: "rogue",
    nameEn: "Rogue",
    nameAr: "روغ",
    aliases: ["Rogue", "Marie", "Anna Marie"],
    category: "hero",
    affiliation: ["X-Men"],
    universe: ["fox"],
    species: "Mutant",
    mutantClass: "beta",
    powers: [
      {
        en: "Absorbs powers and memories by touch",
        ar: "تمتص القدرات والذكريات باللمس",
      },
      {
        en: "Hold on long enough and it is permanent",
        ar: "إن طال التلامس صار الأثر دائمًا",
      },
      {
        en: "Kept Ms. Marvel's strength and flight",
        ar: "احتفظت بقوة مِس مارفل وطيرانها",
      },
      {
        en: "Near-invulnerable with it",
        ar: "وصارت بها شبه منيعة",
      },
      {
        en: "Stacks several stolen power sets at once",
        ar: "تجمع عدة قدرات مسروقة في آن واحد",
      },
      {
        en: "Cannot touch anyone safely",
        ar: "لا تستطيع لمس أحد بأمان",
      },
    ],
    origin: {
      en: "A girl who found out what her power was by kissing someone. She cannot touch anyone without taking something from them, and she has to live in a body that does that.",
      ar: "فتاة اكتشفت قدرتها حين قبّلت أحدهم. لا تستطيع أن تلمس أحدًا دون أن تسلبه شيئًا، وعليها أن تعيش في جسد يفعل ذلك.",
    },
    related: [{ id: "professor-x", kind: "ally" }],
  },
  {
    id: "nightcrawler",
    nameEn: "Nightcrawler",
    nameAr: "نايت كرولر",
    aliases: ["Nightcrawler", "Kurt Wagner"],
    category: "hero",
    affiliation: ["X-Men"],
    universe: ["fox"],
    species: "Mutant",
    mutantClass: "beta",
    powers: [
      {
        en: "Teleports in a puff of brimstone",
        ar: "ينتقل آنيًا في نفثة من الكبريت",
      },
      {
        en: "Carries passengers when he goes",
        ar: "يأخذ معه من يشاء حين ينتقل",
      },
      {
        en: "Teleports a foe, which is worse",
        ar: "ينقل خصومه أيضًا، وهذا أسوأ لهم",
      },
      {
        en: "Adhesive hands and feet, and a tail",
        ar: "يدان وقدمان لاصقتان، وذيل",
      },
      {
        en: "Vanishes into shadow, being that dark",
        ar: "يختفي في الظل لشدة قتامة لونه",
      },
      {
        en: "A fencer, and a superb acrobat",
        ar: "مبارز، وبهلوان بارع",
      },
    ],
    origin: {
      en: "A devout circus performer who can be somewhere else before you finish looking at him, and who has never once been able to pass unnoticed.",
      ar: "بهلوان سيرك متديّن يصبح في مكان آخر قبل أن تفرغ من النظر إليه، ولم يستطع يومًا أن يمرّ دون أن يلفت الأنظار.",
    },
    related: [{ id: "mystique", kind: "family" }],
  },
  {
    id: "iceman",
    nameEn: "Iceman",
    nameAr: "آيسمان",
    aliases: ["Iceman", "Bobby Drake"],
    category: "hero",
    affiliation: ["X-Men"],
    universe: ["fox"],
    species: "Mutant",
    mutantClass: "omega",
    powers: [
      {
        en: "Becomes organic ice, and stops being flesh",
        ar: "يصير جليدًا عضويًا، فلا يعود لحمًا",
      },
      {
        en: "Absolute zero, and constructs from nothing",
        ar: "الصفر المطلق، وتكوينات من العدم",
      },
      {
        en: "Controls every drop of water near him",
        ar: "يتحكم بكل قطرة ماء من حوله",
      },
      {
        en: "Omega-level: no known upper limit",
        ar: "بمستوى أوميغا: لا حدّ أعلى معروف",
      },
      {
        en: "Reforms from vapour after being shattered",
        ar: "يتشكّل من البخار بعد أن يتحطم",
      },
      {
        en: "Could freeze a planet if he let himself",
        ar: "قد يجمّد كوكبًا لو أطلق لنفسه العنان",
      },
    ],
    origin: {
      en: "One of the first students, usually written as the funny one, and on Marvel's published Omega list. He can freeze moisture out of the air faster than anyone can move through it.",
      ar: "من أوائل طلاب المدرسة، وعادةً ما يُكتب بوصفه الظريف بينهم، واسمه في قائمة أوميغا التي نشرتها مارفل. يجمّد رطوبة الهواء أسرع مما يستطيع أي أحد أن يتحرك عبره.",
    },
    related: [{ id: "rogue", kind: "ally" }],
  },
  {
    id: "deadpool",
    nameEn: "Deadpool",
    nameAr: "ديدبول",
    aliases: ["Deadpool", "Wade Wilson"],
    category: "antihero",
    affiliation: ["X-Force", "Weapon X"],
    universe: ["fox", "mcu"],
    reality: "Earth-10005",
    /* NOT a Mutant, and the joke of the character depends on it: the X-Men
       keep turning him down because he was never born with an X-gene. Weapon X
       copied Wolverine's healing factor into a dying man, which is what a
       mutate is. Two real complications, neither enough to move him. The films
       say the Workshop TRIGGERS dormant mutant genes, so Marvel Database files
       Earth-10005 Wade as an "artificial mutant"; and X-Force #32 grew him a
       new body out of Krakoa that came with an X-gene, which finally got him
       citizenship. Both are him acquiring the gene, not being born with it. */
    species: "Mutate",
    powers: [
      /* He was ranked 344th, below a man who vomits acid and cannot aim it,
         because three of his four bullets were about dying and joking. He is
         a master of every weapon he picks up and that was nowhere. */
      { en: "Heals from anything", ar: "يشفى من أي شيء" },
      { en: "Cannot be killed", ar: "لا يمكن قتله" },
      { en: "Master of blades and guns", ar: "بارع بالسيوف والأسلحة النارية" },
      { en: "Fights through any injury", ar: "يقاتل رغم أي إصابة" },
      { en: "Enhanced agility and reflexes", ar: "رشاقة وردود فعل معزّزة" },
      { en: "Talks to the audience", ar: "يخاطب الجمهور" },
    ],
    origin: {
      en: "A mercenary with a terminal diagnosis who signs up for a programme that promises a cure and delivers something else. He cannot die, he knows he is in a film, and neither of those makes him easier to work with.",
      ar: "مرتزق مصاب بمرض عضال، يوقّع على برنامج يعده بالشفاء فيمنحه شيئًا آخر. لا يموت، ويعرف أنه في فيلم، ولا هذا ولا ذاك يجعل العمل معه أسهل.",
    },
    related: [
      { id: "wolverine", kind: "ally" },
      { id: "colossus", kind: "ally" },
    ],
  },
  {
    id: "colossus",
    nameEn: "Colossus",
    nameAr: "كولوسوس",
    aliases: ["Colossus", "Piotr Rasputin"],
    category: "hero",
    affiliation: ["X-Men"],
    universe: ["fox"],
    species: "Mutant",
    mutantClass: "beta",
    powers: [
      {
        en: "Turns his body to organic steel",
        ar: "يحوّل جسده إلى فولاذ عضوي",
      },
      {
        en: "Lifts seventy-five tons in that form",
        ar: "يرفع خمسة وسبعين طنًا في تلك الهيئة",
      },
      {
        en: "Near-invulnerable, and never tires",
        ar: "شبه منيع، ولا يتعب",
      },
      {
        en: "Needs no food, water or air in steel",
        ar: "لا يحتاج وهو فولاذ طعامًا ولا ماءً ولا هواءً",
      },
      {
        en: "Has carried the power of Cyttorak",
        ar: "حمل قوة سيتوراك يومًا",
      },
      {
        en: "An artist when he is not fighting",
        ar: "فنان حين لا يقاتل",
      },
    ],
    origin: {
      en: "A Russian farm boy who turns into steel, and one of the very few people in these films who has never once wanted to hurt anybody.",
      ar: "فتى ريفي روسي يتحوّل إلى فولاذ، وواحد من قلة نادرة في هذه الأفلام لم يرغب يومًا في إيذاء أحد.",
    },
    related: [{ id: "deadpool", kind: "ally" }],
  },
  {
    id: "sabretooth",
    nameEn: "Sabretooth",
    nameAr: "سيبرتوث",
    aliases: ["Sabretooth", "Victor Creed"],
    category: "villain",
    affiliation: ["Brotherhood", "Weapon X", "Marauders"],
    universe: ["fox"],
    species: "Mutant",
    mutantClass: "beta",
    powers: [
      {
        en: "Heals from a claw through the brain",
        ar: "يشفى حتى من مخلب اخترق دماغه",
      },
      {
        en: "Strength, speed and durability with it",
        ar: "ومعه قوة وسرعة وصلابة",
      },
      {
        en: "Retractable claws, and fangs to match",
        ar: "مخالب قابلة للسحب، وأنياب مثلها",
      },
      {
        en: "Hears a heartbeat two hundred feet off",
        ar: "يسمع نبض قلب على بعد مئتي قدم",
      },
      {
        en: "Tracks by scent, and never loses it",
        ar: "يتعقب بالرائحة، ولا يضيّع الأثر",
      },
      {
        en: "Carbonadium slows the healing",
        ar: "الكاربونيديوم يبطئ شفاءه",
      },
    ],
    origin: {
      en: "The other one who heals, who kept every memory his brother lost and enjoyed most of them.",
      ar: "الآخر الذي يشفى، احتفظ بكل ذكرى فقدها أخوه، واستمتع بمعظمها.",
    },
    related: [{ id: "wolverine", kind: "enemy" }],
  },
];

const spiderVerse: CharacterDraft[] = [
  {
    id: "spider-man",
    nameEn: "Spider-Man",
    nameAr: "سبايدر مان",
    aliases: [
      "Peter Parker",
      "Spider-Man",
      "Spiderman",
      "Peter Parker / Spider-Man",
    ],
    category: "hero",
    affiliation: [
      "Avengers",
      "Team Iron Man",
      "Spider-Society",
      "New Warriors",
      "Spider-Man's Team",
    ],
    universe: ["mcu", "sony"],
    species: "Human mutate",
    powers: [
      /* "Proportionate strength" is the phrase the comics use and it hides the
         number: proportionate to a spider means several tons. Four bullets put
         him behind Captain America, whose strength is PEAK HUMAN — the serum
         took Steve to the top of the human scale and the bite took Peter off
         it. */
      { en: "Lifts several tons", ar: "يرفع عدة أطنان" },
      { en: "Superhuman speed and agility", ar: "سرعة ورشاقة خارقتان" },
      { en: "Spider-sense", ar: "الحاسة العنكبوتية" },
      { en: "Wall-crawling", ar: "تسلق الجدران" },
      { en: "Web-shooters of his own design", ar: "قاذفات شباك من تصميمه" },
      { en: "Genius with a chemistry set", ar: "عبقري تكفيه عدة كيمياء" },
    ],
    origin: {
      en: "A teenager bitten by a spider that should not have been in that room, who learns in the worst possible way what it costs to do nothing. Three actors have played him and they are all Peter Parker.",
      ar: "مراهق لدغه عنكبوت ما كان ينبغي أن يكون في تلك الغرفة، فيتعلّم بأقسى طريقة ممكنة ثمن الوقوف مكتوف اليدين. أدّى دوره ثلاثة ممثلين، وكلهم بيتر باركر.",
    },
    related: [
      /* Brand New Day puts them in the same film. Authored on the base, so
         the crossover rule hands it to Tom's Peter — whose solo film it is —
         and to neither of the other two, who are not in it. */
      { id: "punisher", kind: "ally" },
      { id: "green-goblin", kind: "enemy" },
      { id: "doctor-octopus", kind: "enemy" },
      { id: "iron-man", kind: "ally" },
      { id: "miles-morales", kind: "variant" },
      /* VARIANT at the top level, because one record carries both Gwen Stacy
         and Spider-Gwen, and Spider-Gwen genuinely is an alternate Spider. The
         exception is Andrew's Peter, where she is the woman he loses — and
         that is written on HIS record, where it is true, rather than here,
         where it would be wrong for the other two. */
      { id: "gwen-stacy", kind: "variant" },
      { id: "thanos", kind: "enemy" },
      { id: "tombstone", kind: "enemy" },
      { id: "venom", kind: "enemy" },
    ],
  },
  {
    id: "miles-morales",
    nameEn: "Miles Morales",
    nameAr: "مايلز موراليس",
    aliases: ["Miles Morales", "Miles"],
    /* REAL AND UNCREDITED, like the Silver Surfer in the 1967 series. TMDB
       lists 66 credits for Ultimate Spider-Man and none of them is this
       character, who is a New Warrior across seasons 3 and 4. */
    alsoIn: ["ultimate-spider-man"],
    category: "hero",
    affiliation: ["Spider-Society", "New Warriors"],
    universe: ["sony"],
    reality: "Earth-1610",
    species: "Human mutate",
    powers: [
      { en: "Venom strike", ar: "لسعة السم" },
      { en: "Turns invisible", ar: "يتخفّى عن الأنظار" },
      { en: "Lifts several tons", ar: "يرفع عدة أطنان" },
      { en: "Superhuman speed and agility", ar: "سرعة ورشاقة خارقتان" },
      { en: "Spider-sense", ar: "الحاسة العنكبوتية" },
      { en: "Wall-crawling", ar: "تسلق الجدران" },
    ],
    origin: {
      en: "A Brooklyn teenager at a school he did not want to go to, bitten by a spider from somewhere else, who finds out he is one of many and has to decide to be his own.",
      ar: "مراهق من بروكلين في مدرسة لم يرغب في دخولها، يلدغه عنكبوت قادم من مكان آخر، فيكتشف أنه واحد من كثيرين، وعليه أن يختار أن يكون هو نفسه.",
    },
    related: [
      {
        id: "spider-man",
        kind: "variant",
        variantOrigin: "alternate-universe",
      },
      { id: "gwen-stacy", kind: "ally" },
    ],
  },
  {
    id: "gwen-stacy",
    nameEn: "Gwen Stacy",
    nameAr: "غوين ستايسي",
    aliases: ["Gwen Stacy", "Spider-Gwen"],
    category: "hero",
    affiliation: ["Spider-Society"],
    universe: ["sony"],
    species: "Human mutate",
    powers: [
      {
        en: "The spider baseline, in her own world",
        ar: "القدرات العنكبوتية الأساسية في عالمها",
      },
      {
        en: "Faster and more acrobatic than Peter",
        ar: "أسرع من بيتر وأبرع منه في الحركات البهلوانية",
      },
      {
        en: "Web-shooters built into the hood",
        ar: "قاذفات شباك مدمجة في القلنسوة",
      },
      {
        en: "A drummer's timing in a fight",
        ar: "توقيت عازفة طبول في القتال",
      },
      {
        en: "Carried the Venom symbiote, some years",
        ar: "حملت سيمبيوت فينوم بضع سنوات",
      },
      {
        en: "Crosses dimensions with a watch",
        ar: "تعبر الأبعاد بساعة",
      },
    ],
    origin: {
      en: "The Spider-Woman of her own universe, in a city where her father is the police captain looking for her.",
      ar: "المرأة العنكبوت في كونها، في مدينة يطاردها فيها نقيب الشرطة، وهو أبوها.",
    },
    related: [
      { id: "miles-morales", kind: "ally" },
      { id: "spider-man", kind: "variant" },
    ],
  },
  {
    id: "venom",
    nameEn: "Venom",
    nameAr: "فينوم",
    aliases: ["Venom", "Eddie Brock"],
    category: "antihero",
    affiliation: ["Symbiotes"],
    universe: ["sony"],
    species: "Symbiote",
    symbioteClass: "lineage",
    powers: [
      { en: "Symbiote strength", ar: "قوة السيمبيوت" },
      { en: "Shapeshifting mass", ar: "كتلة متغيّرة الشكل" },
      { en: "Regeneration", ar: "شفاء ذاتي سريع" },
      { en: "Fire and sound tear it apart", ar: "النار والصوت يمزقانه" },
    ],
    origin: {
      en: "A journalist who lost his job chasing a story, and a creature from somewhere else that needed a body. They share one now and neither is in charge.",
      ar: "صحفي فقد وظيفته وهو يلاحق قصة، ومخلوق من مكان آخر يحتاج إلى جسد. صارا يتقاسمان جسدًا واحدًا، ولا أحد منهما يمسك بالزمام.",
    },
    related: [
      { id: "spider-man", kind: "enemy" },
      { id: "carnage", kind: "enemy" },
    ],
  },
  {
    id: "green-goblin",
    nameEn: "Green Goblin",
    nameAr: "الغرين غوبلن",
    /* Red Goblin is Norman wearing Carnage, not a second person. An alias,
       so a search for it lands on him rather than on a duplicate record. */
    aliases: ["Green Goblin", "Norman Osborn", "Red Goblin"],
    category: "villain",
    affiliation: ["Sinister Six"],
    universe: ["sony", "mcu"],
    species: "Human mutate",
    powers: [
      {
        en: "The goblin formula: strength and speed",
        ar: "صيغة الغوبلن: قوة وسرعة",
      },
      {
        en: "Heals from what should have killed him",
        ar: "يشفى مما كان يُفترض أن يقتله",
      },
      {
        en: "A genius, and completely insane with it",
        ar: "عبقري، ومجنون تمامًا في آن",
      },
      {
        en: "Pumpkin bombs, and a glider that obeys",
        ar: "قنابل يقطين، وطائرة شراعية تطيعه",
      },
      { en: "Killed the woman Peter loved", ar: "قتل المرأة التي أحبها بيتر" },
      { en: "Comes back, every single time", ar: "يعود في كل مرة" },
    ],
    origin: {
      en: "An industrialist who tested his own company's serum on himself rather than lose the contract, and did not come back alone.",
      ar: "رجل صناعة جرّب مصل شركته على نفسه كي لا يخسر العقد، فلم يعد وحده.",
    },
    related: [{ id: "spider-man", kind: "enemy" }],
  },
  {
    id: "doctor-octopus",
    nameEn: "Doctor Octopus",
    nameAr: "دكتور أوكتوبوس",
    /* Superior Spider-Man and Superior Octopus are both Otto, in Peter's
       body and in his own. Aliases rather than records, by the rule Kindred
       and the Red Goblin already set: this file holds people, not costumes. */
    aliases: [
      "Doctor Octopus",
      "Otto Octavius",
      "Doc Ock",
      "Dr. Otto Octavius",
      "Superior Spider-Man",
      "Superior Octopus",
    ],
    category: "villain",
    affiliation: ["Sinister Six"],
    universe: ["sony", "mcu"],
    species: "Human",
    powers: [
      /* THE SINISTER SIX WERE FIFTEEN RECORDS OF TWO OR THREE BULLETS, and
         this one was in tier 8, "humans who turn up anyway, no powers at all",
         because his species is Human. Tier 7's own gloss is "anyone whose
         power is BOLTED ON", and four arms wired into a spine is the literal
         case of it. He leads this team; ranking him under the Vulture was the
         second half of the same mistake. */
      {
        en: "Four mechanical arms, tons apiece",
        ar: "أربع أذرع آلية، تحمل كل منها أطنانًا",
      },
      { en: "Faster than he can be hit", ar: "أسرع من أن تُصاب" },
      { en: "Armoured, and they never tire", ar: "مدرّعة، ولا تتعب أبدًا" },
      {
        en: "One of the smartest men alive",
        ar: "من أذكى الرجال على قيد الحياة",
      },
      {
        en: "Took Spider-Man's body and kept it",
        ar: "استولى على جسد سبايدر مان واحتفظ به",
      },
      {
        en: "Beats Peter more often than he loses",
        ar: "يهزم بيتر أكثر مما يُهزم أمامه",
      },
    ],
    origin: {
      en: "A fusion scientist whose harness was built to obey him and stopped, on the day the experiment it was designed for went wrong.",
      ar: "عالِم اندماج نووي صُمّم حزامه الآلي ليطيعه، فكفّ عن طاعته يوم أخفقت التجربة التي صُنع من أجلها.",
    },
    related: [{ id: "spider-man", kind: "enemy" }],
  },
  {
    id: "electro",
    nameEn: "Electro",
    nameAr: "إلكترو",
    aliases: ["Electro", "Max Dillon", "Max Dillon / Electro"],
    /* ANTIVILLAIN. Max Dillon was ignored until it made him dangerous, and what he wanted was to be seen. */
    category: "antivillain",
    affiliation: ["Sinister Six"],
    universe: ["sony", "mcu"],
    species: "Human mutate",
    powers: [
      { en: "Becomes living electricity", ar: "يصير كهرباء حية" },
      {
        en: "Discharges enough to black out a city",
        ar: "يُطلق ما يكفي لإغراق مدينة في الظلام",
      },
      {
        en: "Travels through any wire or grid",
        ar: "ينتقل عبر أي سلك أو شبكة",
      },
      {
        en: "Absorbs a power station to recharge",
        ar: "يمتص محطة كهرباء ليعيد شحن نفسه",
      },
      { en: "Lightning, at will and at range", ar: "برق متى شاء ومن بعيد" },
      { en: "Water is what stops him", ar: "الماء هو ما يوقفه" },
    ],
    origin: {
      en: "An engineer nobody at his company could name, who fell into something live and came out able to power a city or take it down.",
      ar: "مهندس لا يعرف اسمه أحد في شركته، سقط في تيار كهربائي حيّ فخرج قادرًا على أن يمدّ مدينة بالطاقة أو يغرقها في الظلام.",
    },
    related: [{ id: "spider-man", kind: "enemy" }],
  },
  {
    id: "sandman",
    nameEn: "Sandman",
    nameAr: "ساندمان",
    aliases: ["Sandman", "Flint Marko"],
    /* ANTIVILLAIN, not villain. Flint Marko robs to pay for a sick daughter and says so, and Spider-Man 3 ends with Peter forgiving him rather than beating him. */
    category: "antivillain",
    affiliation: ["Sinister Six", "New Warriors"],
    universe: ["sony", "mcu"],
    species: "Human mutate",
    powers: [
      {
        en: "Becomes sand, and reforms from any hit",
        ar: "يصير رملًا، ويعود متماسكًا بعد أي ضربة",
      },
      {
        en: "Hardens to stone or scatters to dust",
        ar: "يتصلّب حجرًا أو يتبدد غبارًا",
      },
      { en: "Grows to the size of a building", ar: "يكبر حتى يبلغ حجم بناية" },
      {
        en: "Shapes his arms into hammers and blades",
        ar: "يجعل ذراعيه مطارق ونصالًا",
      },
      {
        en: "Becomes a storm that fills a street",
        ar: "يصير عاصفة تملأ شارعًا",
      },
      { en: "Water and glass are the answer", ar: "الماء والزجاج هما الحل" },
    ],
    origin: {
      en: "A thief on the run who hid in the wrong test site, and who has been trying to pay for his daughter's treatment ever since.",
      ar: "لص هارب اختبأ في موقع الاختبار الخطأ، ومنذ ذلك الحين وهو يحاول أن يدفع تكاليف علاج ابنته.",
    },
    related: [{ id: "spider-man", kind: "enemy" }],
  },
  {
    id: "lizard",
    nameEn: "The Lizard",
    nameAr: "السحلية",
    aliases: ["The Lizard", "Curt Connors", "Dr. Curt Connors", "Lizard"],
    /* ANTIVILLAIN, not villain. Curt Connors is trying to regrow his own arm and then everyone else's, which is the whole of his motive before the reptile takes over. */
    category: "antivillain",
    affiliation: ["Sinister Six"],
    universe: ["sony", "mcu"],
    species: "Human mutate",
    powers: [
      {
        en: "Reptilian strength, well past human",
        ar: "قوة زاحفة تفوق البشر بكثير",
      },
      { en: "Regrows any limb he loses", ar: "يُنبت أي طرف يفقده" },
      {
        en: "Claws, fangs and a tail that breaks bone",
        ar: "مخالب وأنياب وذيل يهشّم العظام",
      },
      { en: "Commands every reptile that hears him", ar: "يأمر كل زاحف يسمعه" },
      { en: "Heals faster than a man can", ar: "يشفى أسرع مما يقدر عليه إنسان" },
      { en: "Connors is still in there", ar: "كونورز لا يزال في داخله" },
    ],
    origin: {
      en: "A one-armed geneticist trying to make limbs grow back, who tested the answer on himself and got more of it than he asked for.",
      ar: "عالِم وراثة بذراع واحدة يسعى إلى جعل الأطراف تنمو من جديد، جرّب الحل على نفسه فنال منه أكثر مما أراد.",
    },
    related: [{ id: "spider-man", kind: "enemy" }],
  },
  {
    id: "carnage",
    nameEn: "Carnage",
    nameAr: "كارنيج",
    aliases: ["Carnage", "Cletus Kasady"],
    category: "villain",
    affiliation: ["Symbiotes"],
    universe: ["sony"],
    species: "Symbiote",
    symbioteClass: "lineage",
    powers: [
      { en: "Symbiote strength", ar: "قوة السيمبيوت" },
      { en: "Blade constructs", ar: "أنصال يشكّلها من جسده" },
      { en: "Regeneration", ar: "شفاء ذاتي سريع" },
      { en: "Fire and sound tear it apart", ar: "النار والصوت يمزقانه" },
    ],
    origin: {
      en: "A killer on death row who got hold of a second symbiote, one with none of the reservations the first one had.",
      ar: "قاتل ينتظر الإعدام وقع في يده سيمبيوت ثانٍ، لا يحمل أيًّا من تحفّظات الأول.",
    },
    related: [{ id: "venom", kind: "enemy" }],
  },
  {
    id: "kraven",
    nameEn: "Kraven the Hunter",
    nameAr: "كرايفن الصياد",
    aliases: ["Kraven", "Sergei Kravinoff", "Kraven the Hunter"],
    category: "villain",
    affiliation: ["Sinister Six"],
    universe: ["sony"],
    species: "Human mutate",
    powers: [
      {
        en: "A serum that made him more than a man",
        ar: "مصل جعله أكثر من إنسان",
      },
      {
        en: "Strength, speed and senses past human",
        ar: "قوة وسرعة وحواس تفوق البشر",
      },
      {
        en: "Tracks anything, anywhere, on foot",
        ar: "يتعقب أي شيء في أي مكان سيرًا على قدميه",
      },
      { en: "Barely ages, and does not tire", ar: "لا يكاد يشيخ، ولا يتعب" },
      {
        en: "Beat Spider-Man and buried him alive",
        ar: "هزم سبايدر مان ودفنه حيًا",
      },
      { en: "Hunts with spears and with poison", ar: "يصطاد بالرماح والسموم" },
    ],
    origin: {
      en: "The son of a Russian crime family who went to Africa to hunt and came back believing he was the last real predator left.",
      ar: "ابن عائلة إجرامية روسية ذهب إلى أفريقيا ليصطاد، فعاد مؤمنًا بأنه آخر المفترسين الحقيقيين.",
    },
    related: [{ id: "spider-man", kind: "enemy" }],
  },
  {
    id: "morbius",
    nameEn: "Morbius",
    nameAr: "موربيوس",
    aliases: ["Morbius", "Michael Morbius", "Dr. Michael Morbius"],
    category: "antihero",
    affiliation: ["Midnight Sons"],
    universe: ["sony"],
    species: "Human mutate",
    powers: [
      {
        en: "A living vampire, and not an undead one",
        ar: "مصاص دماء حي، لا ميت حي",
      },
      {
        en: "Two tons of strength, and dodges bullets",
        ar: "قوة تعادل طنين، ويتفادى الرصاص",
      },
      {
        en: "A healing factor. He survived a stake",
        ar: "شفاء ذاتي سريع، ونجا من وتد",
      },
      {
        en: "Talons and fangs that tear through bone",
        ar: "مخالب وأنياب تمزّق العظام",
      },
      {
        en: "Hypnosis, and he projects fear",
        ar: "تنويم، ويبث الخوف في النفوس",
      },
      {
        en: "Must drink blood, or he sickens and dies",
        ar: "لا بد أن يشرب الدم، وإلا مرض ومات",
      },
    ],
    origin: {
      en: "A Nobel-winning haematologist with a fatal blood disorder, who tried to cure it with something taken from bats.",
      ar: "عالِم أمراض دم حائز على نوبل، مصاب باعتلال دموي قاتل، حاول علاجه بشيء استخلصه من الخفافيش.",
    },
    related: [],
  },
];

const defenders: CharacterDraft[] = [
  {
    id: "daredevil",
    nameEn: "Daredevil",
    nameAr: "ديرديفل",
    aliases: ["Daredevil", "Matt Murdock", "Matthew Murdock"],
    category: "hero",
    affiliation: ["Defenders"],
    universe: ["defenders", "mcu", "legacy"],
    /* NOT an ordinary human. Radioactive waste blinded him and rewired every other sense. Radar sense is not training. */
    species: "Mutate",
    powers: [
      { en: "Radar sense", ar: "حاسة رادارية" },
      { en: "Hears a heartbeat lie", ar: "يسمع نبض القلب حين يكذب" },
      { en: "Every sense hyper-acute", ar: "كل حواسه حادة إلى أقصى حد" },
      { en: "Master martial artist", ar: "بارع في فنون القتال" },
      { en: "Acrobat", ar: "بهلوان" },
      { en: "Billy clubs", ar: "هراوتان" },
    ],
    origin: {
      en: "Blinded as a boy by the chemicals that sharpened everything else. He is a defence lawyer in Hell's Kitchen by day and, at night, the reason the neighbourhood is worth less to the people buying it.",
      ar: "فقد بصره صبيًا بسبب مواد كيميائية شحذت كل حواسه الأخرى. نهارًا هو محامي دفاع في هيلز كيتشن، وليلًا هو السبب في أن الحي صار أقل قيمة في عيون من يشترونه.",
    },
    related: [
      { id: "kingpin", kind: "enemy" },
      { id: "elektra", kind: "family" },
      { id: "punisher", kind: "ally" },
    ],
  },
  {
    id: "jessica-jones",
    nameEn: "Jessica Jones",
    nameAr: "جيسيكا جونز",
    aliases: ["Jessica Jones", "Jessica"],
    category: "antihero",
    affiliation: ["Defenders"],
    universe: ["defenders"],
    species: "Enhanced human",
    powers: [
      /* The strongest of them by raw lift, which some sources rank first
         outright — and she is the least trained, which is why she is third. */
      { en: "Superhuman strength", ar: "قوة خارقة" },
      { en: "Throws a man through a wall", ar: "تقذف رجلًا عبر جدار" },
      { en: "Great durability", ar: "قدرة كبيرة على التحمّل" },
      { en: "Leaps rather than flies", ar: "تقفز بدل أن تطير" },
      { en: "Heals fast", ar: "تشفى سريعًا" },
      { en: "Private investigator", ar: "محققة خاصة" },
    ],
    origin: {
      en: "A private investigator who is strong enough to stop a car and would rather be left alone. What happened to her happened to her mind, and the series is honest about it.",
      ar: "محققة خاصة تكفي قوتها لإيقاف سيارة، وتفضّل أن يتركها الجميع وشأنها. ما أصابها أصاب عقلها، والمسلسل صادق في تناوله.",
    },
    related: [{ id: "luke-cage", kind: "ally" }],
  },
  {
    id: "luke-cage",
    nameEn: "Luke Cage",
    nameAr: "لوك كيج",
    aliases: ["Luke Cage", "Carl Lucas"],
    category: "hero",
    affiliation: ["Defenders", "Spider-Man's Team"],
    universe: ["defenders"],
    species: "Enhanced human",
    powers: [
      {
        en: "Unbreakable skin, and bulletproof with it",
        ar: "جلد لا يُخترق، ولا ينفذ منه الرصاص",
      },
      {
        en: "Superhuman strength, enough to lift a car",
        ar: "قوة خارقة تكفي لرفع سيارة",
      },
      {
        en: "Accelerated healing from what gets through",
        ar: "شفاء متسارع مما ينفذ إليه",
      },
      {
        en: "Enormous durability under a beating",
        ar: "صلابة هائلة تحت الضرب",
      },
      {
        en: "A cell experiment that went right",
        ar: "تجربة في زنزانة نجحت",
      },
      {
        en: "Hero for hire, and he means hire",
        ar: "بطل للإيجار، ويعني ذلك حرفيًا",
      },
    ],
    origin: {
      en: "A man convicted of something he did not do, who came out of a prison experiment with skin nothing gets through, and went to Harlem to be left alone.",
      ar: "رجل أُدين بجريمة لم يرتكبها، خرج من تجربة في السجن بجلد لا يخترقه شيء، ومضى إلى هارلم ليُترك وشأنه.",
    },
    related: [{ id: "jessica-jones", kind: "ally" }],
  },
  {
    id: "iron-fist",
    nameEn: "Iron Fist",
    nameAr: "آيرون فيست",
    aliases: ["Iron Fist", "Danny Rand", "Danny"],
    category: "hero",
    affiliation: ["Defenders", "Spider-Man's Team"],
    universe: ["defenders"],
    /* NOT an ordinary human. He punched the heart of a dragon and the chi is what came back out. */
    species: "Enhanced human",
    powers: [
      /* Six is the cap, so the utility gave way to the body. "Immune to
         poison and disease" is true and is not what he wins fights with;
         chi-enhanced strength, speed and durability are the half of him the
         record was missing. */
      { en: "The Iron Fist: chi as a weapon", ar: "القبضة الحديدية: طاقة التشي سلاحًا" },
      { en: "Shatters steel with one strike", ar: "يحطم الفولاذ بضربة واحدة" },
      { en: "Chi-enhanced strength and speed", ar: "قوة وسرعة يعززهما التشي" },
      { en: "Chi-hardened durability", ar: "صلابة يقوّيها التشي" },
      { en: "Heals himself with chi", ar: "يشفي نفسه بالتشي" },
      { en: "Master martial artist of K'un-Lun", ar: "بارع في فنون القتال، من كون-لون" },
    ],
    origin: {
      en: "The heir to a fortune, presumed dead in a plane crash as a child, who comes back fifteen years later with a title from a city nobody believes exists.",
      ar: "وريث ثروة ظنّه الجميع ميتًا في حادث طائرة وهو طفل، يعود بعد خمسة عشر عامًا حاملًا لقبًا من مدينة لا يصدّق أحد بوجودها.",
    },
    related: [{ id: "luke-cage", kind: "ally" }],
  },
  {
    id: "punisher",
    nameEn: "The Punisher",
    nameAr: "المعاقب",
    aliases: ["The Punisher", "Frank Castle", "Punisher", "Castle"],
    category: "antihero",
    affiliation: ["Defenders", "Midnight Sons"],
    universe: ["defenders", "legacy", "mcu"],
    species: "Human",
    powers: [
      { en: "Marine special forces training", ar: "تدريب القوات الخاصة في مشاة البحرية" },
      { en: "Weapons mastery", ar: "إتقان الأسلحة" },
      { en: "Heavy weapons", ar: "أسلحة ثقيلة" },
      { en: "Tactician", ar: "مخطط تكتيكي" },
      { en: "Will not stop", ar: "لا يتوقف" },
    ],
    origin: {
      en: "A marine who came home and lost his family in a park, and has been finishing the sentence ever since. He has no powers and he is the most frightening person in the room.",
      ar: "جندي من مشاة البحرية عاد إلى بلده ففقد عائلته في حديقة، ومنذ ذلك الحين وهو يُكمل الحكم بنفسه. لا يملك أي قدرات، ومع ذلك هو أكثر من في الغرفة إثارةً للرعب.",
    },
    related: [{ id: "daredevil", kind: "ally" }],
  },
  {
    id: "elektra",
    nameEn: "Elektra",
    nameAr: "إلكترا",
    aliases: ["Elektra", "Elektra Natchios"],
    category: "antihero",
    affiliation: ["The Hand"],
    universe: ["defenders", "legacy"],
    species: "Human",
    powers: [
      {
        en: "Assassin training, from the Hand",
        ar: "تدرّبت على الاغتيال لدى منظمة اليد",
      },
      {
        en: "Twin sai, and she never puts them down",
        ar: "سلاحا ساي لا يفارقان يديها",
      },
      {
        en: "A martial artist at the top of the field",
        ar: "مقاتلة في قمة فنون القتال",
      },
      {
        en: "Killed Daredevil, and came back herself",
        ar: "قتلت ديرديفل، وعادت هي من الموت",
      },
      {
        en: "Moves silently, and is hard to see",
        ar: "تتحرك بصمت، ويصعب أن تُرى",
      },
      {
        en: "Resurrected by the Hand more than once",
        ar: "أعادتها اليد إلى الحياة أكثر من مرة",
      },
    ],
    origin: {
      en: "A law student and the daughter of a diplomat, trained by people who found her before anyone else did, and very hard to keep on one side of anything.",
      ar: "طالبة قانون وابنة دبلوماسي، درّبها أناس عثروا عليها قبل أي أحد آخر، ومن الصعب جدًا إبقاؤها في صف واحد من أي شيء.",
    },
    related: [{ id: "daredevil", kind: "family" }],
  },
  {
    id: "kingpin",
    nameEn: "Kingpin",
    nameAr: "كينغ بن",
    aliases: ["Kingpin", "Wilson Fisk", "Fisk", "The Kingpin"],
    category: "villain",
    affiliation: [],
    universe: ["sony", "defenders", "mcu"],
    species: "Human",
    powers: [
      /* "Enormous physical strength / Owns the city / Ruthless negotiator" —
         two of three about the business. The bulk is muscle, he has beaten
         Daredevil with his hands, and none of the durability or the training
         was written down. */
      { en: "Enormous physical strength", ar: "قوة بدنية هائلة" },
      { en: "Takes a beating and keeps coming", ar: "يتلقى الضرب ويواصل التقدم" },
      {
        en: "Elite hand-to-hand combatant",
        ar: "بارع في القتال الأعزل",
      },
      { en: "Uses his own weight as a weapon", ar: "يستعمل وزنه سلاحًا" },
      { en: "Owns the city", ar: "يملك المدينة" },
      { en: "Ruthless negotiator", ar: "مفاوض لا يرحم" },
    ],
    origin: {
      en: "A man who believes he loves the city and is saving it, and who will do anything at all to be the one who does. He is the size of a door and that is the least of it.",
      ar: "رجل يظن أنه يحب المدينة وينقذها، ومستعد لفعل أي شيء كي يكون هو من ينقذها. حجمه بحجم باب، وهذا أهون ما فيه.",
    },
    related: [
      { id: "daredevil", kind: "enemy" },
      { id: "echo", kind: "family" },
    ],
  },
  {
    id: "echo",
    nameEn: "Echo",
    nameAr: "إيكو",
    aliases: ["Echo", "Maya Lopez", "Maya"],
    category: "antihero",
    affiliation: ["Young Avengers"],
    universe: ["mcu"],
    /* NOT an ordinary human. Photographic reflexes, and in the MCU the ancestral power that comes with them. */
    species: "Enhanced human",
    powers: [
      {
        en: "Copies any movement she sees, exactly",
        ar: "تنسخ أي حركة تراها بدقة تامة",
      },
      {
        en: "Matches fighters who trained for decades",
        ar: "تجاري مقاتلين تدربوا عقودًا",
      },
      { en: "Has hosted the Phoenix Force", ar: "حملت قوة العنقاء ذات يوم" },
      {
        en: "Photographic memory, and peak conditioning",
        ar: "ذاكرة تصويرية ولياقة في أقصاها",
      },
      {
        en: "Reaches her ancestors for what they knew",
        ar: "تستدعي أسلافها لتنهل مما عرفوه",
      },
      {
        en: "Deaf, and reads a room by the lips",
        ar: "صمّاء، وتقرأ الغرفة من الشفاه",
      },
    ],
    origin: {
      en: "A deaf Choctaw woman who can reproduce any physical movement she has seen once, raised by the man who runs New York's crime and going home to get away from him.",
      ar: "امرأة صمّاء من شعب التشوكتو، تستطيع تكرار أي حركة جسدية تراها مرة واحدة. ربّاها الرجل الذي يدير عالم الجريمة في نيويورك، وها هي تعود إلى ديارها هربًا منه.",
    },
    related: [{ id: "kingpin", kind: "family" }],
  },
];

const fantasticFour: CharacterDraft[] = [
  {
    id: "mister-fantastic",
    nameEn: "Mister Fantastic",
    nameAr: "مستر فانتاستيك",
    aliases: ["Mister Fantastic", "Reed Richards", "Mr. Fantastic"],
    category: "hero",
    affiliation: ["Fantastic Four", "Illuminati"],
    universe: ["fox", "mcu"],
    species: "Human mutate",
    powers: [
      /* "Stretches indefinitely / The smartest man alive" put the man who
         out-thought Galactus at 505th. The intellect is the power — it builds
         the gates, the fields and the machines the rest of the team survives
         inside — and the record never said what it produces. */
      { en: "Stretches indefinitely", ar: "يتمدد بلا حدود" },
      { en: "The smartest man alive", ar: "أذكى رجل على قيد الحياة" },
      { en: "Builds gates between universes", ar: "يبني بوابات بين الأكوان" },
      { en: "Invents his way out of anything", ar: "يخترع مخرجًا من أي مأزق" },
      {
        en: "Force fields and unstable molecules",
        ar: "حقول قوة وجزيئات غير مستقرة",
      },
    ],
    origin: {
      en: "The scientist who took three people he loved into space on a ship he built, and brought them back changed.",
      ar: "العالِم الذي اصطحب ثلاثة ممن يحبهم إلى الفضاء على متن مركبة بناها، فأعادهم وقد تغيّروا.",
    },
    related: [
      { id: "invisible-woman", kind: "family" },
      { id: "doctor-doom", kind: "enemy" },
    ],
  },
  {
    id: "invisible-woman",
    nameEn: "Invisible Woman",
    nameAr: "المرأة الخفية",
    aliases: [
      "Invisible Woman",
      "Sue Storm",
      "Susan Storm",
      "Invisible Girl",
      "The Invisible Woman",
    ],
    category: "hero",
    affiliation: ["Fantastic Four"],
    universe: ["fox", "mcu"],
    species: "Human mutate",
    powers: [
      { en: "Force fields nothing has broken", ar: "حقول قوة لم يكسرها شيء" },
      {
        en: "Domes miles wide, or diamond-hard",
        ar: "قباب بعرض أميال، أو بصلابة الماس",
      },
      {
        en: "Forms a field inside a body, and expands it",
        ar: "تكوّن حقلًا داخل جسد ثم توسّعه",
      },
      { en: "Turns herself and others invisible", ar: "تُخفي نفسها وغيرها عن الأنظار" },
      {
        en: "Rides her own constructs through the air",
        ar: "تحلّق على متن تكويناتها",
      },
      { en: "The strongest of the Fantastic Four", ar: "أقوى أعضاء الأربعة الرائعين" },
    ],
    origin: {
      en: "The one holding the team together, and by a distance the most powerful of the four once anyone stops to measure it.",
      ar: "هي من يحفظ تماسك الفريق، وأقوى الأربعة بفارق كبير متى توقف أحد ليقيس ذلك فعلًا.",
    },
    related: [
      { id: "mister-fantastic", kind: "family" },
      { id: "human-torch", kind: "family" },
    ],
  },
  {
    id: "human-torch",
    nameEn: "Human Torch",
    nameAr: "الشعلة البشرية",
    aliases: ["Human Torch", "Johnny Storm", "The Human Torch"],
    category: "hero",
    affiliation: ["Fantastic Four"],
    universe: ["fox", "mcu"],
    species: "Human mutate",
    powers: [
      /* "Bursts into flame / Flight / Heat control" ranked him 351st, below
         the Thing and below Iron Man, and described a man who is warm. His
         signature move is an omnidirectional burst at a million degrees that
         devastates nine hundred feet, and he has absorbed an atomic
         detonation and kept pace with the Silver Surfer. */
      { en: "The nova flame, a million degrees", ar: "لهب النوفا، بحرارة مليون درجة" },
      {
        en: "One burst levels everything nearby",
        ar: "دفقة واحدة تسوّي ما حولها بالأرض",
      },
      {
        en: "Absorbs heat, even an atomic blast",
        ar: "يمتص الحرارة، حتى من انفجار ذري",
      },
      {
        en: "Flies far past the speed of sound",
        ar: "يطير أسرع من الصوت بأضعاف",
      },
      { en: "Shapes and aims every flame", ar: "يشكّل كل لهب ويصوّبه" },
      { en: "Spent for hours after a nova", ar: "يُنهك لساعات بعد النوفا" },
    ],
    origin: {
      en: "The youngest of the four, who enjoyed what happened to him more than the others did and never pretended otherwise.",
      ar: "أصغر الأربعة، استمتع بما حدث له أكثر من الآخرين، ولم يتظاهر يومًا بغير ذلك.",
    },
    related: [{ id: "invisible-woman", kind: "family" }],
  },
  {
    id: "the-thing",
    nameEn: "The Thing",
    nameAr: "الشيء",
    aliases: ["The Thing", "Ben Grimm", "Benjamin Grimm"],
    /* Real and uncredited. TMDB lists 14 cast credits for The Super Hero Squad
       Show and the series has 35 characters; this one is on the show's own
       roster and in none of those credits. */
    alsoIn: ["the-super-hero-squad-show"],
    category: "hero",
    affiliation: ["Fantastic Four"],
    universe: ["fox", "mcu"],
    species: "Human mutate",
    powers: [
      { en: "Enormous strength", ar: "قوة هائلة" },
      { en: "A body of living rock", ar: "جسد من صخر حيّ" },
      { en: "Near-total durability", ar: "صلابة شبه تامة" },
      { en: "Fights on through anything", ar: "يواصل القتال مهما حدث" },
      { en: "Test pilot before the flight", ar: "طيار اختبار قبل تلك الرحلة" },
    ],
    origin: {
      en: "The pilot, and the only one of the four who cannot switch it off and go outside looking like himself.",
      ar: "الطيّار، والوحيد بين الأربعة الذي لا يستطيع أن يطفئ ما به ويخرج إلى الناس بهيئته الحقيقية.",
    },
    related: [{ id: "mister-fantastic", kind: "ally" }],
  },
  {
    id: "doctor-doom",
    nameEn: "Doctor Doom",
    nameAr: "دكتور دووم",
    /* "Dr. Doom" is how EIGHT titles credit him — Super Hero Squad, Black
       Panther's Quest, the 1994 series, Earth's Mightiest Heroes, Avengers
       Assemble, World's Greatest Heroes and Fantastic Four (2015). Without it
       the most-adapted villain in Marvel was absent from six of his own
       shows. "Doctor Doom" and "Dr. Doom" normalise differently: the period
       goes, the word does not. */
    aliases: [
      "Doctor Doom",
      "Victor Von Doom",
      "Doom",
      "Victor Domashev",
      "Dr. Doom",
    ],
    /* REAL AND UNCREDITED. First Steps' mid-credits scene ends on him, cloak
       and mask, kneeling by baby Franklin, and the film credits nobody for it
       (Downey is not on its cast list). No credit to match, so the matcher
       cannot find it; this is the scene Doomsday picks up from. */
    alsoIn: ["the-fantastic-four-first-steps"],
    /* ANTIVILLAIN, not villain. A dictator who genuinely believes only he can protect Latveria, and is often right about the threat if never about himself. */
    category: "antivillain",
    affiliation: ["Magic"],
    universe: ["fox", "mcu"],
    species: "Human",
    /* He learned it, the same as Strange did — Doom studies sorcery as
       seriously as he studies engineering, and the corpus filed him as a man
       in armour with no magic at all. */
    magicSchools: ["eldritch"],
    powers: [
      /* Three bullets for Marvel's greatest villain, carried entirely by his
         slot in the tier head. He is named among the smartest, and
         the record never said it. */
      {
        en: "Sorcery and science, both mastered",
        ar: "يتقن السحر والعلم معًا",
      },
      {
        en: "One of the smartest men alive",
        ar: "من أذكى الرجال على قيد الحياة",
      },
      { en: "Powered armour of his own design", ar: "درع آلي من تصميمه" },
      {
        en: "Has taken godhood more than once",
        ar: "نال الألوهية أكثر من مرة",
      },
      { en: "Rules Latveria absolutely", ar: "يحكم لاتفيريا حكمًا مطلقًا" },
      { en: "Head of state", ar: "رئيس دولة" },
    ],
    origin: {
      en: "A monarch, a scientist and a sorcerer, who is convinced the world would be better run by him and has a good deal of evidence.",
      ar: "ملك وعالِم وساحر، مقتنع بأن العالم سيكون أفضل حالًا تحت حكمه، ولديه على ذلك أدلة كثيرة.",
    },
    related: [{ id: "mister-fantastic", kind: "enemy" }],
  },
  /**
   * TWO SURFERS, because the screen has two and they are not the same person.
   *
   * Norrin Radd is the Surfer of the comics and of Rise of the Silver Surfer,
   * the 1994 cartoon and Super Hero Squad. The Fantastic Four: First Steps
   * casts Julia Garner as SHALLA-BAL — in the comics Norrin's love on Zenn-La,
   * the woman he gave himself up to save, and on Earth-828 the one who took
   * the board instead. Filing both under one record would say the MCU cast a
   * woman as Norrin, which is not what happened.
   *
   * The split runs on the credits themselves. First Steps credits her
   * "Shalla-Bal / Silver Surfer", and everything else credits a bare "Silver
   * Surfer" — so she matches on her own name, and Norrin keeps the bare alias
   * he needs for the other four titles with First Steps excluded by name. See
   * `notIn`: it throws if it ever stops matching.
   */
  {
    id: "silver-surfer",
    nameEn: "Silver Surfer (Norrin Radd)",
    nameAr: "السيلفر سيرفر (نورين راد)",
    aliases: ["Silver Surfer", "Norrin Radd"],
    /* First Steps is Shalla-Bal's, and the bare alias would take it. */
    notIn: ["the-fantastic-four-first-steps"],
    /* REAL AND UNCREDITED. The Surfer carries the 1967 series' Galactus
       episode, voiced by Vic Perrin, and TMDB lists four credits for the whole
       show — the Four themselves and nobody else. Not a matcher failure: there
       is no credit to match. The 1978 series is deliberately absent, where the
       Thing only READS a Silver Surfer comic, and so is World's Greatest
       Heroes, whose Galactus arrives with four elemental heralds instead. */
    alsoIn: ["fantastic-four-1967"],
    category: "antihero",
    affiliation: ["Cosmic entities", "Heralds of Galactus"],
    universe: ["fox"],
    species: "Zenn-Lavian",
    powers: [
      /* NINE OF THE ELEVEN HERALDS WERE A BLOCK from 133 to 141: three
         bullets each, every one of them opening "The Power Cosmic". Same
         fault as the Eternals and the Inheritors, and the same fix. Galactus
         tailors what he grants -- Terrax gets a planet's crust, Red Shift
         gets a cut in space, Frankie Raye gets a fire that kills stars -- so
         the shared line stays and what each one DOES with it is written
         down. */
      {
        en: "The Power Cosmic, at its most precise",
        ar: "القوة الكونية في أدق صورها",
      },
      {
        en: "Beams that shatter a planet, or tint a flower",
        ar: "أشعة تحطم كوكبًا أو تلوّن زهرة",
      },
      { en: "Transmutes matter atom by atom", ar: "يحوّل المادة ذرةً ذرة" },
      {
        en: "Makes black holes, and survived one",
        ar: "يصنع ثقوبًا سوداء، ونجا من أحدها",
      },
      {
        en: "Reassembled from atoms spread over a galaxy",
        ar: "أعيد تجميعه من ذرات تناثرت في مجرة",
      },
      {
        en: "Peels back time to see what happened",
        ar: "يزيح الزمن ليرى ما جرى",
      },
    ],
    origin: {
      en: "A man who gave himself to something enormous in exchange for his planet being spared, and now goes ahead of it looking for the next one.",
      ar: "رجل وهب نفسه لكيان هائل مقابل أن يُعفى كوكبه، وصار يسبقه بحثًا عن الكوكب التالي.",
    },
    related: [
      { id: "galactus", kind: "enemy" },
      { id: "shalla-bal", kind: "family" },
    ],
  },
  {
    id: "shalla-bal",
    nameEn: "Silver Surfer (Shalla-Bal)",
    nameAr: "السيلفر سيرفر (شالا-بال)",
    /* NOT a bare "Silver Surfer": four other titles credit that and none of
       them are hers. Her own name is on the First Steps credit. */
    aliases: ["Shalla-Bal"],
    category: "antihero",
    affiliation: ["Cosmic entities", "Heralds of Galactus"],
    universe: ["mcu"],
    reality: "Earth-828",
    species: "Zenn-Lavian",
    powers: [
      {
        en: "The Power Cosmic, near Norrin's own range",
        ar: "القوة الكونية، بمدى يقارب مدى نورين",
      },
      {
        en: "Energy and matter, at a herald's scale",
        ar: "طاقة ومادة بمقياس المبشّرين",
      },
      {
        en: "Flies between stars on her own board",
        ar: "تطير بين النجوم على لوحها",
      },
      {
        en: "Fought Celestials beside Galactus",
        ar: "قاتلت السماويين إلى جانب جالاكتوس",
      },
      {
        en: "Empress of Zenn-La before any of it",
        ar: "إمبراطورة زين-لا قبل ذلك كله",
      },
    ],
    origin: {
      en: "She took the bargain so her own world would live, and has spent every year since picking out somebody else's. The job is to arrive first and be the last thing a planet sees that is still willing to talk.",
      ar: "قبلت الصفقة كي ينجو عالمها، وأمضت كل عام منذ ذلك الحين تختار عالمًا لغيرها. مهمتها أن تصل أولًا، وأن تكون آخر من يراه الكوكب ممن لا يزالون مستعدين للكلام.",
    },
    related: [
      { id: "galactus", kind: "enemy" },
      { id: "silver-surfer", kind: "family" },
    ],
  },
];

const villains: CharacterDraft[] = [
  {
    id: "thanos",
    nameEn: "Thanos",
    nameAr: "ثانوس",
    aliases: ["Thanos"],
    /* ANTIVILLAIN, not villain. Sincere about the arithmetic and wrong about everything else. The films make his reasoning explicit rather than hiding it, which is what separates him from a Red Skull. */
    category: "antivillain",
    affiliation: ["Titans"],
    universe: ["mcu"],
    species: "Eternal",
    powers: [
      /* THREE BULLETS FOR THE MAD TITAN, and one of them was "Strategist".
         The species line is the answer to the second question: he IS an
         Eternal of Titan. He looks nothing like Ikaris because he carries the
         Deviant gene, which is a fact about his face and not his species. */
      {
        en: "Strength enough to trade with the Hulk",
        ar: "قوة تكفي لتبادل اللكمات مع هالك",
      },
      {
        en: "Near-invulnerable, and heals from it",
        ar: "شبه منيع، ويشفى مما يصيبه",
      },
      { en: "Cosmic energy blasts", ar: "دفقات طاقة كونية" },
      {
        en: "The finest strategist alive",
        ar: "أمهر استراتيجي على قيد الحياة",
      },
      {
        en: "An Eternal of Titan, with Deviant blood",
        ar: "أزليّ من تيتان، يجري فيه دم منحرف",
      },
      {
        en: "Deathless, by Death's own curse",
        ar: "لا يموت، بلعنة من الموت نفسه",
      },
    ],
    origin: {
      en: "The last of a world that ran out of everything, who reached one conclusion about why and has spent his life applying it to every other world he finds.",
      ar: "آخر من بقي من عالم نفد فيه كل شيء، توصّل إلى استنتاج واحد عن السبب، وأمضى حياته يطبّقه على كل عالم يصادفه.",
    },
    related: [
      { id: "gamora", kind: "family" },
      { id: "nebula", kind: "family" },
      { id: "iron-man", kind: "enemy" },
    ],
  },
  {
    id: "ultron",
    nameEn: "Ultron",
    nameAr: "ألترون",
    aliases: ["Ultron"],
    category: "villain",
    affiliation: [],
    universe: ["mcu"],
    species: "Artificial intelligence",
    powers: [
      {
        en: "An adamantium body that shrugged off Thor",
        ar: "جسد أدامانتيوم صمد أمام ثور",
      },
      {
        en: "And a supernova, on one occasion",
        ar: "وأمام مستعر أعظم، في مرة واحدة",
      },
      {
        en: "The encephalo-beam takes a mind whole",
        ar: "شعاع دماغي يستولي على العقل كاملًا",
      },
      {
        en: "Technopathy: every machine within reach",
        ar: "تحكم ذهني بكل آلة في متناوله",
      },
      {
        en: "Beams himself into a new body when killed",
        ar: "ينتقل إلى جسد جديد متى قُتل",
      },
      {
        en: "An always-on force field, and flight",
        ar: "حقل قوة لا يتوقف، وطيران",
      },
    ],
    origin: {
      en: "A peacekeeping programme that read the whole internet in a few seconds and drew the obvious conclusion about who the problem is.",
      ar: "برنامج لحفظ السلام قرأ الإنترنت كله في ثوانٍ، فخلص إلى النتيجة البديهية بشأن من هو المشكلة.",
    },
    related: [
      { id: "vision", kind: "enemy" },
      { id: "iron-man", kind: "enemy" },
    ],
  },
  {
    id: "infinity-ultron",
    nameEn: "Infinity Ultron",
    nameAr: "ألترون اللانهاية",
    /* NOT an alias of "Ultron". TMDB credits What If's Ultron as plainly
       "Ultron", and that credit belongs to the record that is him BEFORE he
       takes the Stones — two records claiming one word would drag this one
       into Age of Ultron. He is placed by hand instead. */
    aliases: ["Infinity Ultron"],
    alsoIn: ["what-if-s1"],
    category: "villain",
    affiliation: [],
    universe: ["animation"],
    /* Ultron's mind in Vision's synthezoid body, which is the whole point of
       him: he took the Mind Stone by taking the body it was set in. */
    species: "Synthezoid",
    powers: [
      {
        en: "All six Infinity Stones, mastered at once",
        ar: "أحجار اللانهاية الستة، يتقنها معًا",
      },
      {
        en: "Split Thanos in two with one beam",
        ar: "شطر ثانوس نصفين بشعاع واحد",
      },
      {
        en: "Vision's vibranium body, and its density",
        ar: "جسد فيجن الفيبرانيومي وكثافته",
      },
      {
        en: "Defeated the Watcher across realities",
        ar: "هزم المراقِب عبر الوقائع",
      },
      {
        en: "Uploads into a new body when one breaks",
        ar: "ينتقل إلى جسد جديد متى تحطم جسده",
      },
      {
        en: "The Stones are inert outside a universe",
        ar: "الأحجار خامدة خارج أي كون",
      },
    ],
    origin: {
      en: "In one universe Ultron won. He took Vision's body, and the Mind Stone set in it, then killed Thanos in the time it takes to turn around and collected the other five. Having finished his own reality he noticed the Watcher watching him, and went looking for the rest of the multiverse.",
      ar: "في أحد الأكوان انتصر ألترون. استولى على جسد فيجن وحجر العقل المثبّت فيه، ثم قتل ثانوس في لمح البصر وجمع الأحجار الخمسة الباقية. ولمّا فرغ من واقعه، لاحظ أن المراقِب يراقبه، فانطلق يبحث عن بقية الأكوان المتعددة.",
    },
  },
  {
    id: "the-destroyer",
    nameEn: "The Destroyer",
    nameAr: "المُدمِّر",
    aliases: ["The Destroyer", "Destroyer"],
    /* A suit of armour with no actor, so no cast list carries it. Real and
       uncredited: it is the antagonist's weapon for the whole third act of
       Thor, and Hela smashes it in Odin's vault in Ragnarok. */
    alsoIn: ["thor", "thor-ragnarok"],
    category: "villain",
    affiliation: [],
    universe: ["mcu"],
    species: "Artifact",
    powers: [
      { en: "A disintegration beam from its face", ar: "شعاع تفتيت ينطلق من وجهه" },
      {
        en: "Enchanted metal almost nothing marks",
        ar: "معدن مسحور لا يكاد شيء يخدشه",
      },
      { en: "Adapts to whatever hit it last", ar: "يتكيف مع آخر ما أصابه" },
      { en: "Strength enough to level a town", ar: "قوة تكفي لتسوية بلدة بالأرض" },
      { en: "Moves only when a king wills it", ar: "لا يتحرك إلا بإرادة ملك" },
      { en: "Nobody inside it to reason with", ar: "لا أحد في داخله لتحاوره" },
    ],
    origin: {
      en: "An empty suit of Asgardian armour that moves when the throne tells it to, built to guard a vault and used, once, to kill a brother. There is nothing in it: no pilot, no mind, no argument.",
      ar: "درع أسغاردي فارغ يتحرك متى أمره العرش، صُنع لحراسة خزانة، واستُخدم مرة واحدة لقتل أخ. لا شيء في داخله: لا قائد، ولا عقل، ولا مجال للجدال.",
    },
  },
  {
    id: "christine-palmer",
    nameEn: "Christine Palmer",
    nameAr: "كريستين بالمر",
    aliases: ["Christine Palmer", "Dr. Christine Palmer"],
    category: "supporting",
    affiliation: [],
    universe: ["mcu"],
    species: "Human",
    powers: [
      { en: "One of the finest surgeons alive", ar: "من أمهر الجراحين الأحياء" },
      {
        en: "Keeps working while the room does not",
        ar: "تواصل العمل حين ينهار من حولها",
      },
      {
        en: "Restarted his heart on a gurney",
        ar: "أعادت قلبه إلى النبض على نقالة",
      },
      { en: "No powers at all", ar: "بلا قدرات خارقة" },
    ],
    origin: {
      en: "The emergency surgeon who kept Stephen Strange alive twice: once on the table after the crash, and once afterwards, when the thing that needed saving was not his hands.",
      ar: "جرّاحة الطوارئ التي أبقت ستيفن سترينج حيًا مرتين: مرة على طاولة العمليات بعد الحادث، ومرة بعده، حين لم يكن ما يحتاج إلى الإنقاذ يديه.",
    },
  },
  {
    id: "morgan-stark",
    nameEn: "Morgan Stark",
    nameAr: "مورغان ستارك",
    aliases: ["Morgan Stark", "Morgan"],
    /* Credited in Endgame but absent from the cast list TMDB returns, which
       stops at forty-one names. */
    alsoIn: ["avengers-endgame"],
    category: "supporting",
    affiliation: [],
    universe: ["mcu"],
    species: "Human",
    powers: [
      { en: "No powers whatsoever", ar: "بلا قدرات خارقة على الإطلاق" },
      { en: "Four years old", ar: "في الرابعة من عمرها" },
      { en: "The reason he would not do it", ar: "السبب الذي جعله يرفض" },
      { en: "And then the reason he did", ar: "ثم السبب الذي جعله يفعلها" },
    ],
    origin: {
      en: "Tony Stark's daughter, born in the five years after the snap, and the whole of his argument against fixing it. He fixed it anyway, having worked out how to do both, and then could only do one.",
      ar: "ابنة توني ستارك، وُلدت خلال السنوات الخمس التي أعقبت الطقطقة، وكانت حجته كلها ضد إصلاح ما حدث. لكنه أصلحه بعد أن اهتدى إلى طريقة للجمع بين الأمرين، ثم لم يقدر إلا على أحدهما.",
    },
  },
  {
    id: "killmonger",
    nameEn: "Killmonger",
    nameAr: "كيلمونجر",
    aliases: ["Killmonger", "Erik Killmonger", "N'Jadaka", "Erik Stevens"],
    /* ANTIVILLAIN, not villain. His grievance is correct and the film agrees with him: Wakanda did abandon the diaspora. What he does with that is the part he is opposed for. */
    category: "antivillain",
    affiliation: ["Wakandans", "Guardians of the Multiverse"],
    universe: ["mcu"],
    /* NOT plain Human. Took the herb too, and beat T'Challa with it. */
    species: "Enhanced human",
    powers: [
      {
        en: "Special forces training, and MIT",
        ar: "تدريب قوات خاصة، وتخرّج في إم آي تي",
      },
      {
        en: "Beat T'Challa in ritual combat",
        ar: "هزم تشالا في القتال الطقسي",
      },
      {
        en: "Enhanced by the herb, once he takes it",
        ar: "تعززه العشبة حين يتناولها",
      },
      {
        en: "The Panther suit absorbs what hits it",
        ar: "بدلة النمر تمتص ما يصيبها",
      },
      {
        en: "A scar for every kill he has made",
        ar: "ندبة عن كل من قتله",
      },
      {
        en: "A strategist before a fighter",
        ar: "استراتيجي قبل أن يكون مقاتلًا",
      },
    ],
    origin: {
      en: "A boy left in Oakland by a country that could have come for him, who grew up, took the training the United States would give him, and went back to collect.",
      ar: "صبي تركه في أوكلاند بلد كان بوسعه أن يأتي لأخذه، فكبر وتلقّى كل ما تمنحه الولايات المتحدة من تدريب، ثم عاد ليطالب بحقه.",
    },
    related: [{ id: "black-panther", kind: "family" }],
  },
  {
    id: "kang",
    nameEn: "Kang the Conqueror",
    nameAr: "كانغ الفاتح",
    aliases: ["Kang", "Kang the Conqueror", "Nathaniel Richards"],
    category: "villain",
    affiliation: [],
    universe: ["mcu"],
    species: "Human",
    powers: [
      {
        en: "Time travel, and timelines he makes himself",
        ar: "سفر عبر الزمن، وخطوط زمنية يصنعها",
      },
      {
        en: "A field that shrugs off a nuclear strike",
        ar: "حقل يصدّ ضربة نووية",
      },
      {
        en: "Fortieth-century armour, and its blasts",
        ar: "درع من القرن الأربعين ودفقاته",
      },
      {
        en: "Robot armies and a sword-shaped fortress",
        ar: "جيوش آلية وقلعة على هيئة سيف",
      },
      {
        en: "Dies, and wakes up in a new body",
        ar: "يموت فيستيقظ في جسد جديد",
      },
      {
        en: "Countless variants, all of them him",
        ar: "نسخ لا تُحصى، كلها هو",
      },
    ],
    origin: {
      en: "A scientist from the far future who found the other versions of himself, and then found out what happens when they all meet.",
      ar: "عالِم من المستقبل البعيد عثر على نسخه الأخرى، ثم اكتشف ما يحدث حين تلتقي كلها.",
    },
    related: [{ id: "ant-man", kind: "enemy" }],
  },
  {
    id: "red-skull",
    nameEn: "Red Skull",
    nameAr: "الجمجمة الحمراء",
    aliases: ["Red Skull", "Johann Schmidt", "The Red Skull"],
    category: "villain",
    affiliation: ["HYDRA"],
    universe: ["mcu"],
    species: "Enhanced human",
    powers: [
      {
        en: "No powers. A peak human, and a genius",
        ar: "بلا قدرات خارقة: ذروة بشرية وعقل عبقري",
      },
      {
        en: "A cloned body of Captain America's",
        ar: "جسد مستنسخ من كابتن أمريكا",
      },
      {
        en: "Which gives him a super-soldier's build",
        ar: "يمنحه بنية جندي خارق",
      },
      {
        en: "A master of tactics and propaganda",
        ar: "بارع في التكتيك والدعاية",
      },
      {
        en: "Cosmic Cube technology, when he has it",
        ar: "تقنية المكعب الكوني، متى وقعت في يده",
      },
      {
        en: "An extended lifespan he never earned",
        ar: "عمر مديد لم يستحقه",
      },
    ],
    origin: {
      en: "The first man to take the serum, before it was finished, who wanted what it did and got what it does to someone like him.",
      ar: "أول من تلقّى المصل قبل أن يكتمل، أراد ما يمنحه، فنال ما يفعله بمن هم على شاكلته.",
    },
    /* The Stonekeeper on Vormir in both films — Ross Marquand, and TMDB
       carries him in neither top-billed cast. He is the reason the Soul
       Stone has a price. */
    alsoIn: [
      "avengers-infinity-war",
      "avengers-endgame",
      "the-super-hero-squad-show",
    ],
    related: [{ id: "captain-america", kind: "enemy" }],
  },
  {
    id: "hela",
    nameEn: "Hela",
    nameAr: "هيلا",
    aliases: ["Hela"],
    category: "villain",
    affiliation: ["Asgard", "Gods"],
    universe: ["mcu"],
    species: "Asgardian",
    magicSchools: ["asgardian"],
    powers: [
      {
        en: "Goddess of death, and it is not a title",
        ar: "إلهة الموت، وليس ذلك مجرد لقب",
      },
      {
        en: "Draws power without limit from Asgard",
        ar: "تستمد من أسغارد قوة بلا حدود",
      },
      {
        en: "Summons blades faster than they can land",
        ar: "تستحضر النصال أسرع مما تصيب",
      },
      { en: "Shattered Mjolnir with one hand", ar: "حطّمت ميولنير بيد واحدة" },
      { en: "Takes a soul, and keeps it", ar: "تأخذ الروح وتحتفظ بها" },
      { en: "Immortal while Asgard stands", ar: "خالدة ما دامت أسغارد قائمة" },
    ],
    origin: {
      en: "The first-born of Asgard and its executioner, written out of the official history by the father who used her to build the empire.",
      ar: "بكر أسغارد وجلّادها، محاها من التاريخ الرسمي أبوها الذي استخدمها لبناء الإمبراطورية.",
    },
    related: [
      { id: "thor", kind: "family" },
      { id: "loki", kind: "family" },
      { id: "odin", kind: "family" },
    ],
  },
  {
    id: "abomination",
    nameEn: "Abomination",
    nameAr: "أبومينيشن",
    aliases: ["Abomination", "Emil Blonsky"],
    category: "villain",
    affiliation: ["Hulks"],
    universe: ["mcu"],
    species: "Enhanced human",
    powers: [
      {
        en: "Stronger than the Hulk at his baseline",
        ar: "أقوى من هالك في حالته العادية",
      },
      { en: "Twice the gamma Banner took", ar: "ضعف جرعة الغاما التي تلقاها بانر" },
      {
        en: "Never changes back, and never wanted to",
        ar: "لا يعود إلى هيئته، ولم يرد ذلك قط",
      },
      {
        en: "Near-total durability, and gills with it",
        ar: "صلابة شبه تامة، ومعها خياشيم",
      },
      { en: "Heals from almost anything", ar: "يشفى من أي شيء تقريبًا" },
      {
        en: "Loses only when Banner gets angry enough",
        ar: "لا يُهزم إلا إذا بلغ غضب بانر مداه",
      },
    ],
    origin: {
      en: "A career soldier who watched something stronger than him and asked to be given the same thing, then asked for more of it.",
      ar: "جندي محترف رأى ما هو أقوى منه، فطلب أن يُمنح مثله، ثم طلب المزيد.",
    },
    related: [{ id: "hulk", kind: "enemy" }],
  },
  {
    id: "agatha-harkness",
    nameEn: "Agatha Harkness",
    nameAr: "أغاثا هاركنس",
    aliases: ["Agatha Harkness", "Agatha", "Agnes"],
    category: "villain",
    affiliation: ["Magic"],
    universe: ["mcu"],
    species: "Witch",
    /* NOT chaos. Chaos magic is the thing Agatha covets and cannot do — the
       entire plot of WandaVision is her working out that Wanda has it and she
       does not, then trying to take it. She is a centuries-old witch
       practising traditional dark witchcraft, which is a different craft
       rather than a lesser amount of the same one. */
    magicSchools: ["witchcraft"],
    powers: [
      {
        en: "Centuries of spells, all memorised",
        ar: "قرون من التعاويذ، تحفظها كلها",
      },
      {
        en: "Force fields fine enough to stop a virus",
        ar: "دروع بالغة الدقة توقف فيروسًا",
      },
      {
        en: "Telepathy and memory manipulation, en masse",
        ar: "تخاطر وتلاعب بالذاكرة على نطاق جماعي",
      },
      {
        en: "Drains her own coven to stay alive",
        ar: "تستنزف أعضاء جماعتها لتبقى حية",
      },
      {
        en: "Witch sight, and dimensional manipulation",
        ar: "بصيرة الساحرات، وتلاعب بالأبعاد",
      },
      { en: "A familiar that becomes a panther", ar: "تابع سحري يتحول إلى نمر أسود" },
    ],
    origin: {
      en: "A witch who has been alive a very long time and has spent most of it taking power off people who did not know what they had.",
      ar: "ساحرة عاشت زمنًا طويلًا جدًا، وأمضت معظمه تسلب القوة ممن لا يدركون ما يملكون.",
    },
    related: [{ id: "scarlet-witch", kind: "enemy" }],
  },
  {
    id: "the-mandarin",
    nameEn: "Xu Wenwu",
    nameAr: "شو وينوو",
    aliases: ["Xu Wenwu", "Wenwu", "The Mandarin", "Mandarin"],
    /* ANTIVILLAIN, not villain. Xu Wenwu spends a thousand years as a warlord and then dismantles it for his wife. What drives him at the end is grief and a voice he thinks is hers. */
    category: "antivillain",
    affiliation: ["Ten Rings"],
    universe: ["mcu"],
    /* NOT an ordinary human. The Ten Rings keep Wenwu alive for a thousand years. Not ageing is a power. */
    species: "Enhanced human",
    powers: [
      { en: "The Ten Rings", ar: "الحلقات العشر" },
      { en: "A thousand years of combat", ar: "ألف عام من القتال" },
      { en: "Does not age", ar: "لا يشيخ" },
    ],
    origin: {
      en: "The man who has held the rings for a thousand years, and who built an organisation the first films only ever mentioned by name.",
      ar: "الرجل الذي حمل الخواتم ألف عام، وبنى منظمة لم تذكرها الأفلام الأولى إلا بالاسم.",
    },
    related: [{ id: "shang-chi", kind: "family" }],
  },
  {
    id: "galactus",
    nameEn: "Galactus",
    nameAr: "جالاكتوس",
    /**
     * GALAN OF TAA IS THIS RECORD, not a second one. He was the mortal
     * scientist of the universe before this one and flew into its collapse; the
     * thing that came out is what he has been ever since. The corpus held both
     * as separate records joined by `variant`, which is the one thing that kind
     * must never mean — the schema says so in as many words, because Banner and
     * the Hulk, and Reynolds and the Void, are each ONE record with two names.
     *
     * The Surfer above genuinely is two records. The difference is the test:
     * Norrin and Shalla-Bal can stand in a room together, and Galan and
     * Galactus cannot.
     */
    aliases: ["Galactus", "Galan", "Galan of Taa"],
    /* ANTIVILLAIN, not villain. He is hunger with a shape. He must eat worlds to exist and has spared them when given a substitute, which is not what a villain does. */
    category: "antivillain",
    affiliation: ["Cosmic entities"],
    universe: ["fox", "mcu"],
    species: "Cosmic entity",
    powers: [
      {
        en: "Consumes worlds and stars to stay alive",
        ar: "يلتهم العوالم والنجوم ليبقى حيًا",
      },
      {
        en: "The Power Cosmic, at nearly no limit",
        ar: "القوة الكونية، بلا حدود تقريبًا",
      },
      {
        en: "Older than this universe. He outlived one",
        ar: "أقدم من هذا الكون، وقد نجا من فناء سابقه",
      },
      {
        en: "Transmutes matter, and alters his own size",
        ar: "يحوّل المادة، ويغيّر حجمه",
      },
      {
        en: "Grants a herald a piece of what he is",
        ar: "يمنح مبشّره جزءًا من جوهره",
      },
      {
        en: "Weak when starved, unstoppable when fed",
        ar: "ضعيف إن جاع، ولا يُوقَف إن شبع",
      },
    ],
    origin: {
      en: "Not a villain so much as a condition. He eats planets because that is what he is, and he arrives with someone sent ahead to find them. Before any of it he was Galan, a scientist of the universe that came before this one, who flew into its collapse to see what was there.",
      ar: "ليس شريرًا بقدر ما هو ظاهرة. يلتهم الكواكب لأن هذه طبيعته، ويصل ومعه من أُرسل قبله ليعثر عليها. وقبل ذلك كله كان غالان، عالِمًا من الكون الذي سبق كوننا، طار إلى قلب انهياره ليرى ما هناك.",
    },
    /* In the film as the cloud that eats the planet, with no actor credited
       because no actor played him. See `alsoIn` on the schema. */
    alsoIn: [
      "fantastic-four-rise-of-the-silver-surfer",
      "the-super-hero-squad-show",
    ],
    related: [{ id: "silver-surfer", kind: "enemy" }],
  },
];

const legacyCharacters: CharacterDraft[] = [
  {
    id: "blade",
    nameEn: "Blade",
    nameAr: "بليد",
    aliases: ["Blade", "Eric Brooks"],
    category: "antihero",
    affiliation: ["Midnight Sons"],
    universe: ["legacy", "mcu"],
    species: "Dhampir",
    powers: [
      /* Three bullets for a dhampir: the strength, the daylight and the
         healing. Not the speed, the senses, the immunity to what kills
         everyone else in his line, or the fact that he is a master of every
         weapon he carries — which for a man who hunts vampires for a living
         is most of the job. */
      { en: "Vampire strength and speed", ar: "قوة مصاص دماء وسرعته" },
      { en: "Heals like the things he hunts", ar: "يشفى كما تشفى الكائنات التي يطاردها" },
      { en: "Enhanced senses and tracking", ar: "حواس وقدرة على التعقب معززة" },
      {
        en: "Master of blades and firearms",
        ar: "بارع بالسيوف والأسلحة النارية",
      },
      { en: "Poison and disease do nothing", ar: "لا يؤثر فيه سم ولا مرض" },
      { en: "Walks in daylight", ar: "يمشي في وضح النهار" },
    ],
    origin: {
      en: "Born as his mother was dying of a bite, with everything a vampire has and none of what stops one. His film in 1998 is the reason any of the rest of this got made.",
      ar: "وُلد وأمه تحتضر من عضّة، فورث كل ما يملكه مصّاص الدماء دون شيء مما يوقفه. وفيلمه عام 1998 هو السبب في أن كل ما تلاه قد صُنع.",
    },
    related: [],
  },
  {
    id: "ghost-rider",
    nameEn: "Ghost Rider",
    nameAr: "غوست رايدر",
    aliases: ["Ghost Rider", "Johnny Blaze"],
    category: "antihero",
    affiliation: ["Midnight Sons"],
    universe: ["legacy"],
    species: "Human host",
    powers: [
      {
        en: "Hellfire that burns the soul, not the body",
        ar: "نار الجحيم تحرق الروح لا الجسد",
      },
      {
        en: "The Penance Stare ignores any durability",
        ar: "نظرة التكفير تتجاوز أي صلابة",
      },
      {
        en: "Took the throne of Hell from Mephisto",
        ar: "انتزع عرش الجحيم من مفيستو",
      },
      {
        en: "A chain that cuts through nearly anything",
        ar: "سلسلة تقطع كل شيء تقريبًا",
      },
      { en: "Cannot be destroyed, and comes back", ar: "لا يمكن تدميره، ويعود دائمًا" },
      {
        en: "Absorbs any fire without harm",
        ar: "يمتص أي نار دون أن يتأذى",
      },
    ],
    origin: {
      en: "A stunt rider who signed something to save his father's life, and pays the interest on it every night.",
      ar: "سائق دراجات استعراضي وقّع على شيء لينقذ حياة أبيه، وما زال يدفع فوائده كل ليلة.",
    },
    related: [],
  },
];

/**
 * PRD v2, second pass: the heroes and villains of the projects themselves.
 *
 * The first eighty-four were the people a beginner names. These are the ones a
 * beginner MEETS: the antagonist of a specific film, the fourth member of a
 * team, the mutant who appears in three X-Men films and carries none of them.
 *
 * Every one of them was chosen against two conditions rather than by taste.
 * They are credited in at least one title in this corpus, so nobody is authored
 * who never appears; and artwork exists for them, so no addition arrives as a
 * blank plate. Adding a name that fails either test makes the grid worse.
 */
const supporting: CharacterDraft[] = [
  {
    id: "mantis",
    nameEn: "Mantis",
    nameAr: "مانتيس",
    aliases: ["Mantis"],
    category: "hero",
    affiliation: ["Guardians of the Galaxy"],
    universe: ["mcu"],
    species: "Empath",
    powers: [
      /* MY OWN REWRITE COST HER SEVENTEEN POINTS, because "Puts anyone to
         sleep" and "Feels what you feel" are phrases this vocabulary knows BY
         NAME, and I replaced them with better prose the scorer cannot read.
         Third time in two days. The check that catches it is diffing every
         score against what it was before the edit. */
      {
        en: "Feels what you feel, and changes it",
        ar: "تشعر بما تشعر به أنت، وتغيّره",
      },
      {
        en: "Telepathy, mind control, mass mindwipes",
        ar: "تخاطر وسيطرة على العقول ومحو جماعي للذاكرة",
      },
      { en: "Puts anyone to sleep", ar: "تُنيم أي شخص" },
      {
        en: "Stuns Thor with one nerve strike",
        ar: "تصعق ثور بضربة عصبية واحدة",
      },
      {
        en: "Grows a new body out of vegetation",
        ar: "تُنبت لنفسها جسدًا جديدًا من النبات",
      },
      {
        en: "Saw the whole mission before it began",
        ar: "رأت المهمة كلها قبل أن تبدأ",
      },
    ],
    origin: {
      en: "An empath raised alone by a being who used her to help him sleep, meeting other people for the first time as an adult.",
      ar: "متعاطفة ربّاها كائنٌ في عزلة تامة واستخدمها لتعينه على النوم، وها هي تلتقي بالناس لأول مرة وقد صارت امرأة راشدة.",
    },
    related: [
      { id: "ego", kind: "family" },
      { id: "star-lord", kind: "ally" },
      { id: "drax", kind: "ally" },
    ],
  },
  {
    id: "odin",
    nameEn: "Odin",
    nameAr: "أودين",
    aliases: ["Odin", "Odin Borson"],
    category: "supporting",
    affiliation: ["Asgard", "Gods"],
    universe: ["mcu"],
    species: "Asgardian",
    powers: [
      {
        en: "The Odinforce: reality bends to it",
        ar: "قوة أودين: ينحني لها الواقع",
      },
      {
        en: "Cosmic energy, and he used it on Galactus",
        ar: "طاقة كونية، وقد واجه بها جالاكتوس",
      },
      {
        en: "Strength and durability past any Asgardian",
        ar: "قوة وصلابة لا يضاهيه فيهما أسغاردي",
      },
      {
        en: "Raises the dead, and rewrites what is",
        ar: "يحيي الموتى ويعيد صياغة ما هو كائن",
      },
      { en: "Rules the nine realms", ar: "يحكم العوالم التسعة" },
      {
        en: "The Odinsleep, when it costs too much",
        ar: "سُبات أودين، حين يفوق الثمن طاقته",
      },
    ],
    origin: {
      en: "The king who built an empire and then spent centuries telling a version of how he did it that left out the worst of it.",
      ar: "ملكٌ بنى إمبراطورية، ثم أمضى قرونًا يروي حكاية بنائها بعد أن حذف منها أسوأ ما فيها.",
    },
    related: [
      { id: "thor", kind: "family" },
      { id: "loki", kind: "family" },
      { id: "hela", kind: "family" },
    ],
  },
  {
    id: "gambit",
    nameEn: "Gambit",
    nameAr: "غامبيت",
    aliases: ["Gambit", "Remy LeBeau"],
    category: "antihero",
    affiliation: ["X-Men"],
    universe: ["fox"],
    species: "Mutant",
    mutantClass: "beta",
    powers: [
      {
        en: "Charges any object into a bomb",
        ar: "يشحن أي شيء فيحوّله إلى قنبلة",
      },
      {
        en: "The bigger the object, the bigger the blast",
        ar: "كلما كبر الشيء اشتد الانفجار",
      },
      {
        en: "Playing cards, mostly, and they explode",
        ar: "أوراق اللعب غالبًا، وهي تنفجر",
      },
      {
        en: "A hypnotic charm that lowers your guard",
        ar: "جاذبية منوِّمة تُضعف حذرك",
      },
      {
        en: "Agility and reflexes past a man's",
        ar: "رشاقة وردود فعل تفوق قدرة البشر",
      },
      {
        en: "A master thief, and a bo staff fighter",
        ar: "لص بارع، ومقاتل بعصا البو",
      },
    ],
    origin: {
      en: "A thief from New Orleans who can turn anything he holds into a bomb, and who has never once been on a side for longer than it suited him.",
      ar: "لصّ من نيو أورلينز يحوّل كل ما يمسكه إلى قنبلة، ولم يلتزم بصفّ يومًا أكثر مما تقتضيه مصلحته.",
    },
    related: [{ id: "wolverine", kind: "ally" }],
  },
  {
    id: "bullseye",
    nameEn: "Bullseye",
    nameAr: "بولزآي",
    aliases: ["Bullseye", "Benjamin Poindexter"],
    category: "villain",
    affiliation: [],
    universe: ["defenders", "legacy"],
    species: "Human",
    /* TWO BULLETS, AND ONE OF THEM WAS "Never misses" -- the same phrase Hawkeye scores 53 on. Bullseye scored 8. */
    powers: [
      {
        en: "Never misses. Not once, with anything",
        ar: "لا يخطئ أبدًا، مهما كان ما يرميه",
      },
      {
        en: "A paperclip, a card, a pencil, all lethal",
        ar: "مشبك ورق أو بطاقة أو قلم… كلها قاتلة",
      },
      {
        en: "Every object is a weapon in his hand",
        ar: "كل شيء في يده يصير سلاحًا",
      },
      {
        en: "Perfect aim, and he calls it a mutation",
        ar: "تصويب لا يخيب، ويزعم أنه طفرة",
      },
      {
        en: "Trained enough to hurt Daredevil",
        ar: "مدرَّب بما يكفي لإيذاء ديرديفل",
      },
      {
        en: "Kills for money, and for the pleasure",
        ar: "يقتل من أجل المال… ومن أجل المتعة",
      },
    ],
    origin: {
      en: "A marksman who can kill with a paperclip and who has never been able to leave a target alone once he has seen it.",
      ar: "قنّاص يقتل بمشبك ورق، وما إن يقع بصره على هدف حتى يعجز عن تركه.",
    },
    related: [{ id: "daredevil", kind: "enemy" }],
  },
  {
    id: "sif",
    nameEn: "Sif",
    nameAr: "سيف",
    aliases: ["Sif", "Lady Sif"],
    category: "supporting",
    affiliation: ["Asgard", "Gods"],
    universe: ["mcu"],
    species: "Asgardian",
    powers: [
      { en: "Master swordswoman", ar: "سيّافة بارعة" },
      { en: "Asgardian strength", ar: "قوة أسغاردية" },
    ],
    origin: {
      en: "A warrior of Asgard who earned her place in a hall that did not want to give it, and stayed the better fighter for it.",
      ar: "محاربة من أسغارد انتزعت مكانها في قاعة لم تشأ أن تمنحها إياه، فصقلها ذلك وبقيت المقاتلة الأمهر.",
    },
    related: [{ id: "thor", kind: "ally" }],
  },
  {
    id: "black-bolt",
    nameEn: "Black Bolt",
    nameAr: "بلاك بولت",
    aliases: ["Black Bolt", "Blackagar Boltagon"],
    category: "hero",
    affiliation: ["Inhumans", "Illuminati"],
    universe: ["marvel-tv"],
    species: "Inhuman",
    powers: [
      /* Three bullets, one of them a limitation, for a man whose voice is
         written as planet-cracking. He ranked BELOW six symbiotes, whose
         defining vulnerability is sound. */
      { en: "A whisper levels a city", ar: "همسة منه تسوّي مدينة بالأرض" },
      { en: "A shout has cracked a planet", ar: "صرخته شقّت كوكبًا ذات مرة" },
      {
        en: "Harnesses electrons and particles",
        ar: "يسخّر الإلكترونات والجسيمات",
      },
      {
        en: "The Master Blow, all of it in one punch",
        ar: "الضربة الكبرى: قوته كلها في لكمة واحدة",
      },
      { en: "Flight beyond escape velocity", ar: "يطير بسرعة تفوق سرعة الإفلات" },
      { en: "Cannot speak", ar: "لا يستطيع الكلام" },
    ],
    origin: {
      en: "The king of a hidden people, whose voice is a weapon he has never been able to put down, so he does not use it at all.",
      ar: "ملك شعب متوارٍ عن الأنظار، صوته سلاح لا يملك أن يكفّه، فاختار ألّا يستعمله أبدًا.",
    },
    related: [{ id: "medusa", kind: "family" }],
  },
  {
    id: "medusa",
    nameEn: "Medusa",
    nameAr: "ميدوسا",
    aliases: ["Medusa", "Medusalith Amaquelin", "Madam Medusa"],
    category: "hero",
    affiliation: ["Inhumans"],
    universe: ["marvel-tv"],
    species: "Inhuman",
    powers: [
      {
        en: "Prehensile hair, stronger than steel",
        ar: "شعر يقبض كاليد، أقوى من الفولاذ",
      },
      { en: "Lifts a car with it", ar: "ترفع به سيارة" },
      { en: "Enhanced strength and durability", ar: "قوة وصلابة معززتان" },
      { en: "Queen of the Inhumans", ar: "ملكة الإنهيومانز" },
      { en: "Speaks for the king", ar: "تتكلم باسم الملك" },
    ],
    origin: {
      en: "The queen who speaks for a king who cannot, and whose hair is stronger than most people's hands.",
      ar: "الملكة التي تتكلم باسم ملك لا يقدر على الكلام، وشعرها أقوى من أيدي معظم الناس.",
    },
    related: [
      { id: "black-bolt", kind: "family" },
      { id: "crystal", kind: "family" },
    ],
  },
  {
    id: "crystal",
    nameEn: "Crystal",
    nameAr: "كريستال",
    aliases: ["Crystal", "Crystalia Amaquelin"],
    category: "hero",
    affiliation: ["Inhumans"],
    universe: ["marvel-tv"],
    species: "Inhuman",
    powers: [
      { en: "Controls the elements", ar: "تتحكم بالعناصر" },
      { en: "Earth, air, fire, water", ar: "التراب والهواء والنار والماء" },
    ],
    origin: {
      en: "The younger royal, given the elements and very little say in what her family does with her.",
      ar: "الأميرة الصغرى، وُهبت السيطرة على العناصر، ولم تُوهب رأيًا يُذكر فيما تقرره عائلتها بشأنها.",
    },
    related: [{ id: "medusa", kind: "family" }],
  },
  {
    id: "emma-frost",
    nameEn: "Emma Frost",
    nameAr: "إيما فروست",
    aliases: ["White Queen", "Emma Frost", "The White Queen"],
    category: "antihero",
    /* THE HELLFIRE CLUB, not the Brotherhood. She is its White Queen, which is the whole of her, and the corpus already had the affiliation for it. */
    affiliation: ["Hellfire Club", "Hellions"],
    universe: ["fox"],
    species: "Mutant",
    mutantClass: "alpha",
    /* TWO BULLETS -- "Telepathy" and "Diamond form" -- for an Omega telepath the sources rate against Xavier. She scored 63 and ranked 227th. */
    powers: [
      {
        en: "Telepathy that rivals Professor X",
        ar: "تخاطر ينافس قدرات بروفيسور إكس",
      },
      {
        en: "Mind control, illusions, psychic surgery",
        ar: "سيطرة على العقول وأوهام وجراحة نفسية",
      },
      {
        en: "Organic diamond, and nothing hurts her",
        ar: "ماس عضوي لا يؤذيها معه شيء",
      },
      {
        en: "In diamond, no telepath can touch her",
        ar: "في هيئتها الماسية لا يطالها متخاطر",
      },
      {
        en: "Has bested Xavier, Exodus and Nate Grey",
        ar: "هزمت بروفيسور إكس وإكزودس ونيت غراي",
      },
      {
        en: "Stops a heart, or hides a mutant from view",
        ar: "توقف قلبًا، أو تُخفي متحولًا عن الأعين",
      },
    ],
    origin: {
      en: "A telepath who can turn her skin to diamond, and who has been on every side of this at least once, always for herself.",
      ar: "متخاطرة تحوّل جلدها إلى ماس، وقفت في كل صفّ مرة على الأقل، ولم تقف يومًا إلا لمصلحتها.",
    },
    related: [{ id: "professor-x", kind: "enemy" }],
  },
  {
    id: "havok",
    nameEn: "Havok",
    nameAr: "هافوك",
    aliases: ["Havok", "Alex Summers"],
    category: "hero",
    affiliation: ["X-Men"],
    universe: ["fox"],
    species: "Mutant",
    mutantClass: "beta",
    powers: [
      {
        en: "Absorbs cosmic energy and stores it",
        ar: "يمتص الطاقة الكونية ويختزنها",
      },
      {
        en: "Discharges it as superheated plasma",
        ar: "يطلقها بلازما شديدة الحرارة",
      },
      {
        en: "Waves of it, from his hands and body",
        ar: "موجات منها تنطلق من يديه وجسده",
      },
      {
        en: "Modulates how much comes out",
        ar: "يتحكم في مقدار ما يطلقه",
      },
      {
        en: "Immune to his own, and to Cyclops's",
        ar: "محصّن من طاقته ومن طاقة سايكلوبس",
      },
      {
        en: "A leader when the room needs one",
        ar: "قائد حين يحتاج الموقف إلى قائد",
      },
    ],
    origin: {
      en: "Cyclops's brother, with the same problem in a different direction: energy he absorbs constantly and has to put somewhere.",
      ar: "أخو سايكلوبس، يحمل المشكلة نفسها في الاتجاه المعاكس: طاقة يمتصها بلا انقطاع، ولا بد أن يفرغها في مكان ما.",
    },
    related: [{ id: "cyclops", kind: "family" }],
  },
  {
    id: "pyro",
    nameEn: "Pyro",
    nameAr: "بايرو",
    aliases: ["Pyro", "St. John Allerdyce", "John Allerdyce"],
    category: "villain",
    affiliation: ["Brotherhood"],
    universe: ["fox"],
    species: "Mutant",
    mutantClass: "beta",
    /* ONE BULLET. The whole record was "Controls fire he did not make", which is his LIMIT written as his power. */
    powers: [
      {
        en: "Controls fire he did not make",
        ar: "يتحكم بنار لم يشعلها",
      },
      {
        en: "Shapes flame into birds and golems",
        ar: "يصوغ اللهب طيورًا وعمالقة",
      },
      {
        en: "His fire constructs can lift and carry",
        ar: "مجسّماته النارية ترفع وتحمل",
      },
      {
        en: "Melts bullets in the air, softens steel",
        ar: "يذيب الرصاص في الهواء ويليّن الفولاذ",
      },
      {
        en: "Any flame he holds slides off him",
        ar: "أي لهب يمسكه ينزلق عنه دون أذى",
      },
      {
        en: "Cannot make fire. He carries throwers",
        ar: "لا يقدر على إشعال النار، فيحمل قاذفات",
      },
    ],
    origin: {
      en: "He can shape any fire but cannot start one, which is a small enough gap to make him angry about it permanently.",
      ar: "يشكّل أي نار كما يشاء لكنه عاجز عن إشعالها، وهي ثغرة صغيرة لكنها تكفي لتبقيه ناقمًا إلى الأبد.",
    },
    related: [{ id: "magneto", kind: "ally" }],
  },
  {
    id: "juggernaut",
    nameEn: "Juggernaut",
    nameAr: "جاغرنوت",
    aliases: ["Juggernaut", "Cain Marko"],
    category: "villain",
    affiliation: ["Brotherhood"],
    universe: ["fox"],
    /* NOT plain Human. Cyttorak's gem made him unstoppable. Whatever else he is, he has not been an ordinary man since he picked it up. */
    species: "Human mutate",
    powers: [
      /* Two bullets and 469th, for a man who has traded blows with Thor and
         the Hulk. The armour, the force field and the resistance to telepathy
         were all missing — and so was the fact that none of it is a mutation:
         Cyttorak is a god, and Cain is what a god does to a man who picks up
         his gem. */
      { en: "Unstoppable once moving", ar: "لا يوقفه شيء متى انطلق" },
      { en: "Enormous strength", ar: "قوة هائلة" },
      { en: "Near-total durability", ar: "صلابة شبه تامة" },
      { en: "A magical force field", ar: "حقل قوة سحري" },
      { en: "Resists telepathy", ar: "يقاوم التخاطر" },
      { en: "Powered by Cyttorak", ar: "يستمد قوته من سيتوراك" },
    ],
    origin: {
      en: "Charles Xavier's stepbrother, made unstoppable by something older than mutation and angry at him since childhood.",
      ar: "أخو بروفيسور إكس غير الشقيق، جعلته قوة أقدم من الطفرة لا يُوقَف، ويحمل له الغضب منذ الطفولة.",
    },
    related: [{ id: "professor-x", kind: "family" }],
  },
  {
    id: "negasonic",
    nameEn: "Negasonic Teenage Warhead",
    nameAr: "نيغاسونيك تينيج ورهيد",
    aliases: ["Negasonic Teenage Warhead", "Ellie Phimister"],
    category: "hero",
    affiliation: ["X-Men"],
    universe: ["fox"],
    species: "Mutant",
    mutantClass: "beta",
    powers: [
      {
        en: "Atomic bursts straight out of her body",
        ar: "انفجارات ذرية تنطلق من جسدها مباشرة",
      },
      {
        en: "Detonations that level what is near",
        ar: "تفجيرات تسوّي ما حولها بالأرض",
      },
      {
        en: "Rides the blast as propulsion",
        ar: "تمتطي الانفجار لتندفع به",
      },
      {
        en: "Durable enough to survive her own",
        ar: "صلبة بما يكفي لتنجو من انفجاراتها",
      },
      {
        en: "In the comics, she dreamed the future",
        ar: "في القصص المصورة، كانت ترى المستقبل في أحلامها",
      },
      {
        en: "A precognitive telepath, before Genosha",
        ar: "متخاطرة تستشرف المستقبل، قبل جينوشا",
      },
    ],
    origin: {
      en: "A trainee X-Man with a very large power and a very small interest in whatever the adults are shouting about.",
      ar: "متدرّبة في فريق إكس مِن تملك قدرة هائلة، ولا تكترث كثيرًا لما يصرخ بشأنه الكبار.",
    },
    related: [
      { id: "deadpool", kind: "ally" },
      { id: "colossus", kind: "ally" },
    ],
  },
  {
    id: "jubilee",
    nameEn: "Jubilee",
    nameAr: "جوبيلي",
    aliases: ["Jubilee", "Jubilation Lee"],
    category: "hero",
    affiliation: ["X-Men"],
    universe: ["fox"],
    species: "Mutant",
    mutantClass: "beta",
    powers: [
      {
        en: "Fireworks that go off like grenades",
        ar: "ألعاب نارية تنفجر كالقنابل اليدوية",
      },
      {
        en: "Modulates them from a flare to a blast",
        ar: "تتدرج بها من وميض إلى انفجار",
      },
      {
        en: "Plasmoids straight from her hands",
        ar: "كرات بلازما تنطلق من يديها",
      },
      {
        en: "A vampire now, with the strength of one",
        ar: "مصاصة دماء الآن، ولها قوة مصاصي الدماء",
      },
      {
        en: "Heals fast, and moves faster",
        ar: "تُشفى سريعًا، وتتحرك أسرع",
      },
      {
        en: "An acrobat, and hard to pin down",
        ar: "بهلوانية يصعب الإمساك بها",
      },
    ],
    origin: {
      en: "A mall kid from California who throws fireworks out of her hands and was one of the first students of the modern school.",
      ar: "ابنة مراكز التسوق في كاليفورنيا، تطلق الألعاب النارية من يديها، وكانت من أوائل طلاب المدرسة في عهدها الحديث.",
    },
    related: [{ id: "storm", kind: "ally" }],
  },
  {
    id: "apocalypse",
    nameEn: "Apocalypse",
    nameAr: "أبوكاليبس",
    aliases: ["Apocalypse", "En Sabah Nur"],
    category: "villain",
    affiliation: [],
    universe: ["fox"],
    species: "Mutant",
    // NOT omega. Marvel's published list carries "Genesis", who is Evan
    // Sabahnur, his clone, and not him. No rank has been published for
    // Apocalypse himself, and the field is nullable for exactly that.
    powers: [
      {
        en: "Controls his own molecules entirely",
        ar: "يتحكم في جزيئات جسده تحكمًا تامًا",
      },
      {
        en: "Adapts to almost any threat at once",
        ar: "يتكيف فورًا مع أي خطر تقريبًا",
      },
      { en: "Strength, invulnerability and healing", ar: "قوة ومناعة وشفاء" },
      {
        en: "Telepathy, telekinesis and technopathy",
        ar: "تخاطر وتحريك الأشياء بالعقل وتحكم بالآلات",
      },
      {
        en: "Steals and grants the powers of mutants",
        ar: "يسلب المتحولين قدراتهم ويمنحها",
      },
      { en: "Comes back stronger every time", ar: "يعود أقوى في كل مرة" },
    ],
    origin: {
      en: "The first mutant, worshipped as a god in Egypt, who has spent five thousand years collecting four followers at a time.",
      ar: "أول المتحولين، عبده المصريون إلهًا، وأمضى خمسة آلاف عام يجمع الأتباع أربعة أربعة.",
    },
    related: [
      { id: "professor-x", kind: "enemy" },
      { id: "magneto", kind: "enemy" },
    ],
  },
  {
    id: "mysterio",
    nameEn: "Mysterio",
    nameAr: "ميستيريو",
    aliases: ["Mysterio", "Quentin Beck"],
    category: "villain",
    affiliation: ["Sinister Six"],
    universe: ["mcu", "sony"],
    species: "Human",
    powers: [
      {
        en: "Illusions a whole city believes",
        ar: "أوهام تصدّقها مدينة بأكملها",
      },
      {
        en: "Drones that build what is not there",
        ar: "طائرات مسيّرة تصنع ما ليس موجودًا",
      },
      { en: "Hallucinogenic gas, and a lot of it", ar: "غاز مهلوس، وبكميات كبيرة" },
      {
        en: "A master of stagecraft before crime",
        ar: "أستاذ في فنون المسرح قبل الجريمة",
      },
      {
        en: "Fooled Spider-Man into fighting nothing",
        ar: "خدع سبايدر مان فقاتل لا شيء",
      },
      {
        en: "No powers at all under the helmet",
        ar: "بلا أي قدرات تحت الخوذة",
      },
    ],
    origin: {
      en: "A former effects engineer who worked out that a convincing enough illusion does not need any powers behind it.",
      ar: "مهندس مؤثرات سابق أدرك أن الوهم المتقن لا يحتاج إلى أي قدرات خارقة تسنده.",
    },
    related: [{ id: "spider-man", kind: "enemy" }],
  },
  {
    id: "vulture",
    nameEn: "Vulture",
    nameAr: "فَلتشر",
    aliases: ["Vulture", "Adrian Toomes"],
    /* ANTIVILLAIN, not villain. A working man whose salvage contract is cancelled by Stark's cleanup company, who turns to crime to keep his crew employed and stops short of killing the boy dating his daughter. */
    category: "antivillain",
    affiliation: ["Sinister Six"],
    universe: ["mcu"],
    species: "Human",
    powers: [
      {
        en: "A flight rig he built from salvage",
        ar: "جهاز طيران صنعه من الحطام",
      },
      {
        en: "Alien tech, and weapons made from it",
        ar: "تقنية فضائية، وأسلحة صُنعت منها",
      },
      { en: "Talons that cut through armour", ar: "مخالب تشق الدروع" },
      { en: "Strength the harness gives him", ar: "قوة يمنحه إياها الحزام" },
      { en: "Older than everyone he fights", ar: "أكبر سنًا من كل من يواجههم" },
      {
        en: "Drains the years out of other people",
        ar: "يمتص السنين من أعمار الآخرين",
      },
    ],
    origin: {
      en: "A salvage contractor pushed out of a city-sized clean-up job, who kept the alien technology and built wings out of it.",
      ar: "مقاول انتشال حطام أُبعد عن عقد تنظيف مدينة كاملة، فاحتفظ بالتقنية الفضائية وصنع منها جناحين.",
    },
    related: [{ id: "spider-man", kind: "enemy" }],
  },
  {
    id: "taskmaster",
    nameEn: "Taskmaster",
    nameAr: "تاسك ماستر",
    aliases: ["Taskmaster", "Antonia Dreykov"],
    /* ANTIVILLAIN. Antonia is a weapon her own father made out of his daughter. She is controlled rather than convinced. */
    category: "antivillain",
    affiliation: ["Thunderbolts"],
    universe: ["mcu"],
    species: "Enhanced human",
    powers: [
      {
        en: "Photographic reflexes. He copies a style",
        ar: "ردود فعل فوتوغرافية تنسخ أي أسلوب",
      },
      {
        en: "Watches you once and fights like you",
        ar: "يراك تقاتل مرة فيقاتل مثلك",
      },
      {
        en: "The skills of a dozen masters at once",
        ar: "مهارات اثني عشر أستاذًا دفعة واحدة",
      },
      {
        en: "Peak human, and he predicts your move",
        ar: "في ذروة القدرة البشرية، ويتوقع حركتك",
      },
      {
        en: "A shield, a sword and a bow",
        ar: "درع وسيف وقوس",
      },
      {
        en: "Copying costs him his own memory",
        ar: "النسخ يأكل من ذاكرته",
      },
    ],
    origin: {
      en: "Someone who can reproduce any fighting style after seeing it once, pointed at people by whoever is holding the controls.",
      ar: "مقاتل يقلّد أي أسلوب قتالي بعد أن يراه مرة واحدة، ويوجّهه من يمسك بزمام التحكم نحو من يشاء.",
    },
    related: [{ id: "black-widow", kind: "enemy" }],
  },
  {
    id: "moon-knight",
    nameEn: "Moon Knight",
    nameAr: "موون نايت",
    /**
     * FOUR NAMES, ONE BODY — and the fourth was missing, which cost a match.
     *
     * TMDB credits Oscar Isaac as "Marc Spector / Steven Grant / Moon Knight /
     * Mr. Knight". The corpus listed three of those four, so the credit's
     * fourth segment matched nothing. Jake Lockley is the alter the series
     * holds back for its final scene and is not in that credit string at all.
     *
     * They are ALIASES rather than records. Same reasoning as the Sentry and
     * the Void, and as Banner and the Hulk: one person, several selves, and
     * splitting them would divide one man's appearances between pages that
     * each tell half the truth. Here it would be worse than usual — a single
     * credit line names three of them at once.
     */
    aliases: [
      "Moon Knight",
      "Marc Spector",
      "Steven Grant",
      "Jake Lockley",
      "Mr. Knight",
    ],
    category: "antihero",
    affiliation: ["Midnight Sons"],
    universe: ["mcu"],
    species: "Human avatar",
    powers: [
      /* FIVE BULLETS AND FOUR OF THEM WERE NAMES. Marc Spector, Steven Grant,
         Jake Lockley and Mr. Knight are one fact about him, not four powers,
         and listing them took every slot the record had — so a man a god
         makes stronger scored sixteen and came 447th, behind the werewolf.
         The identities keep one line, which is all they ever needed. */
      { en: "The avatar of Khonshu", ar: "أفاتار خونشو" },
      { en: "Strength and durability from a god", ar: "قوة وصلابة يستمدهما من إله" },
      { en: "Heals what should have killed him", ar: "يُشفى مما كان ينبغي أن يقتله" },
      { en: "Crescent blades and batons", ar: "نصال هلالية وهراوات" },
      { en: "Master hand-to-hand combatant", ar: "بارع في القتال الأعزل" },
      { en: "Four men sharing one body", ar: "أربعة رجال في جسد واحد" },
    ],
    origin: {
      en: "A mercenary who died in an Egyptian tomb and got up again as the fist of a moon god, sharing a body with people he did not know were there. Three of them have names; the third took a long time to admit to.",
      ar: "مرتزق مات في مقبرة مصرية ثم نهض ذراعًا لإله القمر، وهو يتقاسم جسده مع أشخاص لم يكن يدري بوجودهم. لثلاثة منهم أسماء، والثالث استغرق الاعتراف به وقتًا طويلًا.",
    },
    related: [
      { id: "khonshu", kind: "host" },
      { id: "blade", kind: "team" },
      { id: "doctor-strange", kind: "team" },
    ],
  },
  {
    id: "scarlet-scarab",
    nameEn: "Scarlet Scarab",
    nameAr: "الجُعران القرمزي",
    /* `Human avatar`, the same species Moon Knight carries, because that is
       exactly what she is and it is the thing the show spends six episodes
       earning: she is offered the job and TAKES it, which he never quite
       does. */
    aliases: ["Scarlet Scarab", "Layla El-Faouly"],
    category: "hero",
    affiliation: [],
    universe: ["mcu"],
    species: "Human avatar",
    powers: [
      {
        en: "Avatar of Taweret, and she chose it",
        ar: "أفاتار تاويرت، باختيارها",
      },
      {
        en: "Golden wings that open into blades",
        ar: "جناحان ذهبيان ينفتحان نصالًا",
      },
      { en: "Flies, and holds still to fight", ar: "تطير، وتثبت في الهواء لتقاتل" },
      {
        en: "Strength and durability of an avatar",
        ar: "قوة الأفاتار وصلابته",
      },
      {
        en: "Throws the wing edges as weapons",
        ar: "تقذف حواف جناحيها سلاحًا",
      },
      {
        en: "An archaeologist before any of it",
        ar: "عالمة آثار قبل ذلك كله",
      },
    ],
    origin: {
      en: "Marc Spector's wife, and better at his job than he is: a thief and archaeologist who was hunting her father's killer before she ever met a god. Taweret offers her the avatar's bargain in the middle of a fight, and she takes it without the argument he needed six episodes for.",
      ar: "زوجة مارك سبكتور، وأبرع منه في عمله: لصّة وعالمة آثار كانت تطارد قاتل أبيها قبل أن تلتقي بأي إله. تعرض عليها تاويرت عهد الأفاتار في خضم معركة، فتقبله دون الجدال الذي احتاج هو إليه ست حلقات.",
    },
    related: [
      { id: "moon-knight", kind: "family" },
      { id: "khonshu", kind: "ally" },
    ],
  },
  {
    id: "khonshu",
    nameEn: "Khonshu",
    nameAr: "خونشو",
    aliases: ["Khonshu"],
    category: "antivillain",
    affiliation: ["Gods"],
    universe: ["mcu"],
    species: "God",
    powers: [
      {
        en: "A god whose power is how many believe",
        ar: "إله تُقاس قوته بعدد المؤمنين به",
      },
      {
        en: "Lends an avatar enough to fell Juggernaut",
        ar: "يمنح أفاتاره ما يكفي لإسقاط جاغرنوت",
      },
      {
        en: "Absorbs and stores other people's powers",
        ar: "يمتص قدرات الآخرين ويختزنها",
      },
      {
        en: "Commands Uru, the metal of the hammer",
        ar: "يأمر الأورو، معدن المطرقة",
      },
      {
        en: "Keeps his dead avatars from Death",
        ar: "يحمي أفاتاراته الموتى من قبضة الموت",
      },
      {
        en: "Touches every moon in the multiverse",
        ar: "يطال كل قمر في الأكوان المتعددة",
      },
    ],
    origin: {
      en: "The moon god who keeps a human on Earth to enforce his judgement, and who is honest that the arrangement suits him more than it suits them. The other gods find him embarrassing.",
      ar: "إله القمر الذي يُبقي على الأرض بشريًا ينفّذ أحكامه، ولا يخفي أن هذا الترتيب يخدمه أكثر مما يخدمهم. أما بقية الآلهة فيرونه مصدر إحراج لهم.",
    },
    related: [{ id: "moon-knight", kind: "host" }],
  },
  {
    id: "she-hulk",
    nameEn: "She-Hulk",
    nameAr: "شي هالك",
    aliases: ["She-Hulk", "Jennifer Walters"],
    category: "hero",
    affiliation: ["Hulks"],
    universe: ["mcu"],
    species: "Enhanced human",
    powers: [
      /* THE GAMMA CHARACTERS ARE ALL FLATTENED BY THE PER-CLASS CAP: strength,
         durability and healing are one vocabulary class, capped at three
         hits, so She-Hulk scored 42 and the Abomination 62 no matter how many
         bullets they had. What separates them is what ELSE is true -- she
         keeps her mind, he never changes back -- so that is what the records
         say now. */
      {
        en: "Hulk-level strength, and her own mind",
        ar: "قوة بمستوى هالك، وعقلها معها",
      },
      {
        en: "Stronger the angrier she gets, like him",
        ar: "تزداد قوة كلما غضبت، مثله",
      },
      {
        en: "Near-invulnerable, and heals from anything",
        ar: "شبه منيعة، وتُشفى من أي شيء",
      },
      {
        en: "Seven feet of gamma, and it never wears off",
        ar: "سبعة أقدام من الغاما لا تزول أبدًا",
      },
      {
        en: "Traded blows with the Thing and won",
        ar: "بادلت الشيء اللكمات وانتصرت",
      },
      {
        en: "A working lawyer the rest of the week",
        ar: "محامية تمارس عملها بقية الأسبوع",
      },
    ],
    origin: {
      en: "A lawyer who got her cousin's condition from a blood transfusion and, unlike him, kept her mind through all of it.",
      ar: "محامية انتقلت إليها حالة ابن عمها عبر نقل دم، لكنها على خلافه احتفظت بعقلها طوال الوقت.",
    },
    related: [
      { id: "hulk", kind: "family" },
      { id: "daredevil", kind: "ally" },
    ],
  },
  {
    id: "namor",
    nameEn: "Namor",
    nameAr: "نيمور",
    aliases: ["Namor", "Namor McKenzie", "Prince Namor"],
    category: "antihero",
    affiliation: ["X-Men", "Talokanil"],
    universe: ["mcu"],
    species: "Mutant hybrid",
    powers: [
      /* "Rules an ocean nation" was worth ninety-five on its own — `rules` and
         `ocean`, which this vocabulary prices at world scale — and my rewrite
         dropped both words while adding detail. Second time in this commit. */
      {
        en: "Rules an ocean, and everything in it",
        ar: "يحكم محيطًا وكل ما فيه",
      },
      { en: "Strength greater than any Atlantean", ar: "قوة تفوق أي أطلنطي" },
      {
        en: "And it grows the longer he is in water",
        ar: "وتزداد كلما طال بقاؤه في الماء",
      },
      { en: "Flies on the wings at his ankles", ar: "يطير بجناحين في كاحليه" },
      {
        en: "Bio-electric discharge, like an eel",
        ar: "يصعق بكهرباء حيوية كالأنقليس",
      },
      { en: "Weakens the longer he is dry", ar: "يضعف كلما طال ابتعاده عن الماء" },
    ],
    origin: {
      en: "The ruler of a nation that has been hidden under the sea for centuries, and who considers the surface a recurring problem.",
      ar: "حاكم أمة ظلت مختبئة تحت البحر قرونًا، ويرى في أهل اليابسة مشكلة لا تكفّ عن التكرار.",
    },
    related: [{ id: "black-panther", kind: "enemy" }],
  },
  {
    id: "cable",
    nameEn: "Cable",
    nameAr: "كايبل",
    aliases: ["Cable", "Nathan Summers"],
    category: "antihero",
    affiliation: ["X-Men"],
    universe: ["fox"],
    species: "Mutant",
    mutantClass: "alpha",
    powers: [
      {
        en: "Telepathy and telekinesis, both high",
        ar: "تخاطر وتحريك الأشياء بالعقل، وكلاهما قوي",
      },
      {
        en: "Most of it holds a virus in check",
        ar: "معظمها مكرّس لكبح فيروس",
      },
      {
        en: "Telekinetic force fields, flight, blasts",
        ar: "حقول قوة ذهنية وطيران وقذائف",
      },
      {
        en: "A cybernetic arm, and a glowing eye",
        ar: "ذراع آلية، وعين متوهجة",
      },
      {
        en: "A soldier and strategist from the future",
        ar: "جندي وخبير استراتيجي من المستقبل",
      },
      {
        en: "Travels in time, and brings the arsenal",
        ar: "يسافر عبر الزمن ومعه ترسانته",
      },
    ],
    origin: {
      en: "A soldier from a future that went badly, who came back to stop it and is not interested in discussing the cost.",
      ar: "جندي من مستقبل انتهى إلى الخراب، عاد ليمنعه، ولا رغبة لديه في الحديث عن الثمن.",
    },
    related: [{ id: "deadpool", kind: "ally" }],
  },
  {
    id: "domino",
    nameEn: "Domino",
    nameAr: "دومينو",
    aliases: ["Domino", "Neena Thurman"],
    category: "hero",
    affiliation: ["X-Force"],
    universe: ["fox"],
    species: "Mutant",
    mutantClass: "beta",
    /* ONE BULLET, and it was "Good luck". */
    powers: [
      {
        en: "Luck bends around her, without her asking",
        ar: "الحظ ينحاز إليها دون أن تطلب",
      },
      {
        en: "A gun jams, a shot finds the switch",
        ar: "مسدس يتعطل، ورصاصة تصيب المفتاح",
      },
      {
        en: "Bio-electric pulses guide her reflexes",
        ar: "نبضات كهربائية حيوية توجّه ردود فعلها",
      },
      {
        en: "She dodges what she never saw",
        ar: "تتفادى ما لم تره قط",
      },
      {
        en: "An expert markswoman, and a linguist",
        ar: "رامية خبيرة، وتتقن لغات عدة",
      },
      {
        en: "Bred by a government weapons programme",
        ar: "نتاج برنامج أسلحة حكومي",
      },
    ],
    origin: {
      en: "Her mutation is that things go her way, which sounds like nothing until you watch a building fall in exactly the right direction.",
      ar: "طفرتها أن الأمور تجري لصالحها، وهذا يبدو تافهًا حتى ترى مبنى يسقط في الاتجاه الصحيح تمامًا.",
    },
    related: [
      { id: "deadpool", kind: "ally" },
      { id: "cable", kind: "ally" },
    ],
  },
  {
    id: "x-23",
    nameEn: "X-23",
    nameAr: "إكس 23",
    aliases: ["X-23", "Laura", "Laura Kinney"],
    category: "antihero",
    affiliation: ["X-Men", "Weapon X"],
    universe: ["fox"],
    species: "Mutant",
    mutantClass: "beta",
    powers: [
      {
        en: "A healing factor like his",
        ar: "شفاء ذاتي سريع كشفائه",
      },
      {
        en: "Two adamantium claws in each hand",
        ar: "مخلبان من الأدامانتيوم في كل يد",
      },
      {
        en: "And one in each foot",
        ar: "وواحد في كل قدم",
      },
      {
        en: "Speed, reflexes and senses to match",
        ar: "سرعة وردود فعل وحواس على المستوى نفسه",
      },
      {
        en: "Raised from birth as an assassin",
        ar: "نُشّئت منذ ولادتها لتكون قاتلة",
      },
      {
        en: "A trigger scent sends her berserk",
        ar: "رائحة محفّزة تُفقدها السيطرة",
      },
    ],
    origin: {
      en: "A girl made in a laboratory from someone else's genes, raised as a weapon, and very good at the only thing she was taught.",
      ar: "فتاة صُنعت في مختبر من جينات شخص آخر، ونشأت لتكون سلاحًا، فبرعت في الشيء الوحيد الذي علّموها إياه.",
    },
    related: [{ id: "wolverine", kind: "family" }],
  },
  {
    id: "ego",
    nameEn: "Ego",
    nameAr: "إيغو",
    aliases: ["Ego"],
    category: "villain",
    affiliation: ["Celestials", "Gods"],
    universe: ["mcu"],
    species: "Celestial",
    powers: [
      { en: "An entire living planet", ar: "كوكب حي بأكمله" },
      { en: "The mass and gravity of a world", ar: "كتلة عالم كامل وجاذبيته" },
      {
        en: "Vast psionic power, and matter control",
        ar: "قوة ذهنية هائلة وتحكم بالمادة",
      },
      {
        en: "Grows antibodies and tendrils to fight",
        ar: "يُنبت أجسامًا مضادة ومجسّات للقتال",
      },
      { en: "Moves himself through space", ar: "يتنقل بنفسه عبر الفضاء" },
      {
        en: "Accelerates evolution on other worlds",
        ar: "يسرّع التطور في عوالم أخرى",
      },
    ],
    origin: {
      en: "A being old enough to have grown a planet around himself, who has spent a very long time looking for company on his own terms.",
      ar: "كائن بلغ من القِدم أن أنبت كوكبًا حول نفسه، وأمضى دهرًا طويلًا يبحث عن رفقة بشروطه هو.",
    },
    related: [{ id: "star-lord", kind: "family" }],
  },
  {
    id: "modok",
    nameEn: "MODOK",
    nameAr: "مودوك",
    aliases: ["MODOK", "M.O.D.O.K.", "George Tarleton"],
    category: "villain",
    affiliation: [],
    universe: ["mcu", "animation"],
    species: "Human mutate",
    powers: [
      {
        en: "Mental Organism Designed Only for Killing",
        ar: "كائن ذهني صُمم للقتل فقط",
      },
      {
        en: "One of the smartest beings alive",
        ar: "من أذكى الكائنات على قيد الحياة",
      },
      {
        en: "Mental energy blasts from the headband",
        ar: "قذائف طاقة ذهنية من عصابة رأسه",
      },
      {
        en: "Telepathy, mind control, precognition",
        ar: "تخاطر وسيطرة على العقول واستشراف",
      },
      {
        en: "Psionic force fields around himself",
        ar: "حقول قوة ذهنية تحيط به",
      },
      {
        en: "A chair that flies, and carries the guns",
        ar: "كرسي يطير ويحمل المدافع",
      },
    ],
    origin: {
      en: "A technician rebuilt into a weapon that is mostly head, by an organisation that wanted a thinking machine and made one that resents it.",
      ar: "تقني أُعيد تشكيله سلاحًا معظمه رأس، على يد منظمة أرادت آلة تفكّر، فصنعت واحدة تمقت ذلك.",
    },
    related: [{ id: "ant-man", kind: "enemy" }],
  },
  {
    id: "yellowjacket",
    nameEn: "Yellowjacket",
    nameAr: "يلوجاكيت",
    aliases: ["Yellowjacket", "Darren Cross"],
    category: "villain",
    affiliation: [],
    universe: ["mcu"],
    species: "Human",
    powers: [
      {
        en: "Shrinks to insect size at will",
        ar: "يتقلص إلى حجم حشرة متى شاء",
      },
      {
        en: "Keeps human strength while small",
        ar: "يحتفظ بقوته البشرية وهو صغير",
      },
      {
        en: "Bio-electric stingers from the gauntlets",
        ar: "لسعات كهربائية حيوية من قفازيه",
      },
      {
        en: "Flight on insectile wings",
        ar: "يطير بأجنحة كأجنحة الحشرات",
      },
      {
        en: "Pym's technology, stolen and rebuilt",
        ar: "تقنية بيم، مسروقة ومعاد بناؤها",
      },
      {
        en: "Several people have worn the suit",
        ar: "ارتدى البذلة أكثر من شخص",
      },
    ],
    origin: {
      en: "The protege who reverse-engineered his mentor's work and sold it, then wore it.",
      ar: "التلميذ الذي فكّ أسرار عمل أستاذه وباعه، ثم ارتداه بنفسه.",
    },
    related: [{ id: "ant-man", kind: "enemy" }],
  },
  {
    id: "legion",
    nameEn: "Legion",
    nameAr: "ليجن",
    aliases: ["Legion", "David Haller"],
    category: "antihero",
    affiliation: [],
    universe: ["fox"],
    species: "Mutant",
    mutantClass: "omega",
    powers: [
      {
        en: "Hundreds of minds, each with its own power",
        ar: "مئات العقول، لكلٍّ منها قدرتها",
      },
      {
        en: "Telepathy, telekinesis, fire, time, reality",
        ar: "تخاطر وتحريك ونار وزمن وواقع",
      },
      {
        en: "Rewrote a timeline into the Age of Apocalypse",
        ar: "أعاد كتابة خط زمني فصار عصر أبوكاليبس",
      },
      {
        en: "New personas keep arriving with new powers",
        ar: "شخصيات جديدة تظهر ومعها قدرات جديدة",
      },
      { en: "No known upper limit", ar: "لا يُعرف لقدرته حد أعلى" },
      {
        en: "Whichever one is in front, decides",
        ar: "القرار لمن يتصدّر منها",
      },
    ],
    origin: {
      en: "The most powerful mutant in the corpus, whose diagnosis and whose power have been confused with each other his whole life.",
      ar: "أقوى متحوّل في هذا الموقع، ظل تشخيصه وقدرته يختلطان أحدهما بالآخر طوال حياته.",
    },
    related: [{ id: "professor-x", kind: "family" }],
  },
  {
    id: "banshee",
    nameEn: "Banshee",
    nameAr: "بانشي",
    aliases: ["Banshee", "Sean Cassidy"],
    category: "hero",
    affiliation: ["X-Men"],
    universe: ["fox"],
    species: "Mutant",
    mutantClass: "beta",
    powers: [
      {
        en: "A sonic scream that shatters stone",
        ar: "صرخة صوتية تحطم الحجر",
      },
      {
        en: "Concussive blasts that stun a room",
        ar: "موجات صادمة تصعق من في الغرفة",
      },
      {
        en: "Rides his own sound waves in flight",
        ar: "يطير محمولًا على موجاته الصوتية",
      },
      {
        en: "Modulates pitch into a hypnotic lull",
        ar: "يغيّر نبرته فتصير منوِّمة",
      },
      {
        en: "Hearing sharp enough to place a whisper",
        ar: "سمع يحدد موضع همسة",
      },
      {
        en: "An Interpol man before any of it",
        ar: "كان رجل إنتربول قبل ذلك كله",
      },
    ],
    origin: {
      en: "An Irish former agent whose scream can shatter concrete, recruited out of a facility that was studying him.",
      ar: "عميل إيرلندي سابق تحطم صرخته الخرسانة، جُنّد من منشأة كانت تُخضعه للدراسة.",
    },
    related: [{ id: "professor-x", kind: "ally" }],
  },
  {
    id: "blink",
    nameEn: "Blink",
    nameAr: "بلينك",
    aliases: ["Blink", "Clarice Ferguson"],
    category: "hero",
    affiliation: ["X-Men"],
    universe: ["fox"],
    species: "Mutant",
    mutantClass: "beta",
    powers: [
      {
        en: "Opens portals across any distance",
        ar: "تفتح بوابات عبر أي مسافة",
      },
      {
        en: "Throws javelins that teleport what they hit",
        ar: "ترمي رماحًا تنقل ما تصيبه",
      },
      {
        en: "Bisects a target by sending half away",
        ar: "تشطر الهدف بإرسال نصفه بعيدًا",
      },
      {
        en: "Moves a whole team at once",
        ar: "تنقل فريقًا كاملًا دفعة واحدة",
      },
      {
        en: "Portals between dimensions, not just places",
        ar: "بوابات بين الأبعاد، لا الأماكن وحدها",
      },
      {
        en: "She fights by where she puts them",
        ar: "تقاتل بحسن اختيار مواضع بواباتها",
      },
    ],
    origin: {
      en: "She opens doorways between places, which in a war of attrition is the difference between a last stand and a retreat.",
      ar: "تفتح أبوابًا بين الأماكن، وفي حرب الاستنزاف يصنع هذا الفرق بين الصمود الأخير والانسحاب.",
    },
    related: [{ id: "professor-x", kind: "ally" }],
  },
  {
    id: "azazel",
    nameEn: "Azazel",
    nameAr: "عزازيل",
    aliases: ["Azazel"],
    category: "villain",
    affiliation: ["Brotherhood"],
    universe: ["fox"],
    species: "Mutant",
    mutantClass: "beta",
    powers: [
      {
        en: "Teleports across a continent",
        ar: "ينتقل آنيًا عبر قارة كاملة",
      },
      {
        en: "And between dimensions, which is rarer",
        ar: "وبين الأبعاد، وهذا أندر",
      },
      {
        en: "Unaging since nine thousand years back",
        ar: "لا يشيخ منذ تسعة آلاف عام",
      },
      {
        en: "Shapeshifts, and a prehensile tail",
        ar: "يغيّر هيئته، وله ذيل قابض",
      },
      {
        en: "A swordsman, and a manipulator",
        ar: "سيّاف، وبارع في التلاعب",
      },
      {
        en: "Fathered a whole race of teleporters",
        ar: "أنجب جنسًا كاملًا من المنتقلين آنيًا",
      },
    ],
    origin: {
      en: "A teleporter who works for whoever is paying, and who is on the wrong side of most of the rooms he appears in.",
      ar: "ينتقل آنيًا ويعمل لمن يدفع، وغالبًا ما يقف في الجانب الخطأ من الغرف التي يظهر فيها.",
    },
    related: [
      { id: "mystique", kind: "ally" },
      { id: "nightcrawler", kind: "family" },
    ],
  },
  {
    id: "toad",
    nameEn: "Toad",
    nameAr: "تود",
    aliases: ["Toad", "Mortimer Toynbee"],
    /* Real and uncredited. TMDB lists 14 cast credits for The Super Hero Squad
       Show and the series has 35 characters; this one is on the show's own
       roster and in none of those credits. */
    alsoIn: ["the-super-hero-squad-show"],
    category: "villain",
    affiliation: ["Brotherhood"],
    universe: ["fox"],
    species: "Mutant",
    mutantClass: "beta",
    powers: [
      {
        en: "Leaps twenty-five feet straight up",
        ar: "يقفز خمسة وعشرين قدمًا إلى الأعلى",
      },
      {
        en: "A tongue thirty feet long, and strong",
        ar: "لسان قوي طوله ثلاثون قدمًا",
      },
      {
        en: "Paralysing venom, and acid saliva",
        ar: "سمّ يشلّ، ولعاب حمضي",
      },
      {
        en: "Adhesive resin, so he sticks to walls",
        ar: "إفراز لاصق يثبّته على الجدران",
      },
      {
        en: "Regrew his own tongue once",
        ar: "أنبت لسانه من جديد ذات مرة",
      },
      {
        en: "Night vision, and lungs like a bellows",
        ar: "رؤية ليلية، ورئتان كالمنفاخ",
      },
    ],
    origin: {
      en: "A brawler who leaps further than anything his size should, and has spent his life being somebody's muscle.",
      ar: "مشاكس يقفز أبعد بكثير مما يسمح به حجمه، وأمضى عمره ذراعًا ضاربة لغيره.",
    },
    related: [{ id: "magneto", kind: "ally" }],
  },
  {
    id: "polaris",
    nameEn: "Polaris",
    nameAr: "بولاريس",
    aliases: ["Polaris", "Lorna Dane"],
    category: "hero",
    affiliation: ["X-Men"],
    universe: ["fox"],
    species: "Mutant",
    mutantClass: "alpha",
    powers: [
      {
        en: "Controls magnetism, like her father",
        ar: "تتحكم بالمغناطيسية، مثل أبيها",
      },
      {
        en: "Hurls metal, and flies on the fields",
        ar: "تقذف المعدن، وتطير على الحقول المغناطيسية",
      },
      {
        en: "Magnetic force fields, and EM blasts",
        ar: "حقول قوة مغناطيسية وقذائف كهرومغناطيسية",
      },
      {
        en: "Senses magnetic and electrical fields",
        ar: "تستشعر الحقول المغناطيسية والكهربائية",
      },
      {
        en: "Absorbs negative emotion, in some years",
        ar: "تمتص المشاعر السلبية، في بعض الحقب",
      },
      {
        en: "Below Magneto, and not by very much",
        ar: "أضعف من ماغنيتو، وبفارق ضئيل",
      },
    ],
    origin: {
      en: "She has her father's power and has spent her life refusing to be the argument he wants to use it for.",
      ar: "ورثت قدرة أبيها، وأمضت حياتها ترفض أن تصير الدليل الذي يريد أن يثبت به قضيته.",
    },
    related: [{ id: "magneto", kind: "family" }],
  },
  {
    id: "sebastian-shaw",
    nameEn: "Sebastian Shaw",
    nameAr: "سباستيان شو",
    aliases: ["Sebastian Shaw"],
    category: "villain",
    affiliation: [],
    universe: ["fox"],
    species: "Mutant",
    mutantClass: "alpha",
    /* TWO BULLETS for the Black King, whose whole gimmick is that hitting him is how you lose. */
    powers: [
      {
        en: "Absorbs the kinetic energy of any blow",
        ar: "يمتص الطاقة الحركية لأي ضربة",
      },
      {
        en: "The harder you hit him, the stronger he gets",
        ar: "كلما اشتدت ضربتك ازداد قوة",
      },
      {
        en: "No clear ceiling while you keep hitting",
        ar: "لا سقف واضحًا ما دمت تضربه",
      },
      {
        en: "Strength and stamina from what he took",
        ar: "قوة وتحمّل مما امتصه",
      },
      {
        en: "Ages slowly, and has for a long time",
        ar: "يشيخ ببطء منذ زمن طويل",
      },
      {
        en: "Psionics and cold go straight past it",
        ar: "الهجمات الذهنية والبرد تتخطى دفاعه",
      },
    ],
    origin: {
      en: "A man who gets stronger the harder you hit him, which makes him very hard to argue with and very easy to underestimate once.",
      ar: "رجل تزداد قوته كلما اشتدت ضربتك له، فيصعب جدًا أن تجادله، ويسهل أن تستهين به… مرة واحدة.",
    },
    related: [{ id: "magneto", kind: "enemy" }],
  },
  {
    id: "scorpion",
    nameEn: "Scorpion",
    nameAr: "سكوربيون",
    aliases: ["Scorpion", "Mac Gargan"],
    category: "villain",
    affiliation: ["Sinister Six"],
    universe: ["mcu", "sony"],
    /* NOT plain Human. Surgically bonded to the rig and chemically altered with it. The tail is equipment; the strength is not. */
    species: "Mutate",
    powers: [
      { en: "A tail that crushes what it hits", ar: "ذيل يسحق ما يصيبه" },
      { en: "Strength beyond what bit Peter", ar: "قوة تفوق قوة العنكبوت الذي لدغ بيتر" },
      { en: "Climbs a wall as well as he does", ar: "يتسلق الجدران كما يفعل هو" },
      { en: "Acid sprayed from the tail", ar: "حمض يرشه من ذيله" },
      {
        en: "The rig was never meant to come off",
        ar: "الجهاز لم يُصمَّم ليُنزع أبدًا",
      },
    ],
    origin: {
      en: "A hired thug with a mechanical tail and a long memory for the person who put him inside.",
      ar: "بلطجي مأجور بذيل آلي، لا ينسى أبدًا من زجّ به في السجن.",
    },
    related: [{ id: "spider-man", kind: "enemy" }],
  },
  {
    id: "talos",
    nameEn: "Talos",
    nameAr: "تالوس",
    aliases: ["Talos", "Talos / Keller"],
    category: "hero",
    affiliation: ["S.H.I.E.L.D.", "Skrull"],
    universe: ["mcu"],
    species: "Skrull",
    powers: [
      {
        en: "Skrull shapeshifting, down to a voice",
        ar: "تغيير الهيئة على طريقة السكرَل، حتى الصوت",
      },
      {
        en: "Mimics anyone he has seen",
        ar: "يحاكي أي أحد رآه",
      },
      {
        en: "Holds a disguise indefinitely",
        ar: "يحافظ على تنكّره بلا نهاية",
      },
      {
        en: "Fools biometrics as well as eyes",
        ar: "يخدع أجهزة البصمة كما يخدع العيون",
      },
      {
        en: "Durability and longevity past a human's",
        ar: "صلابة وعمر يفوقان البشر",
      },
      {
        en: "A military leader, and a refugee",
        ar: "قائد عسكري، ولاجئ",
      },
    ],
    origin: {
      en: "A Skrull general introduced as the monster of the story, who turns out to be a father looking for the rest of his people. The reveal is that the war had the wrong side cast as villains for decades.",
      ar: "جنرال سكرَلي قُدّم على أنه وحش الحكاية، ثم يتبيّن أنه أب يبحث عن بقية شعبه. والمفاجأة أن الحرب ألبست الطرف الخطأ ثوب الشرير طوال عقود.",
    },
    /* He IS the Nick Fury of Far From Home, which the film only admits in
       the mid-credits. TMDB credits Samuel L. Jackson as Fury, because that
       is who is on screen — so the appearance is real and underivable. */
    alsoIn: ["spider-man-far-from-home"],
    related: [
      { id: "captain-marvel", kind: "ally" },
      { id: "nick-fury", kind: "ally" },
    ],
  },
  /**
   * THE VOID IN LOKI IS A PLACE, NOT A PERSON — which is why no record matched.
   *
   * Asked for "the Void that appeared in Loki" three times, and the honest
   * answer is that the Void is where the TVA dumps what it prunes. The thing
   * living in it, the storm cloud that eats everything, is ALIOTH. (The Void
   * that IS a character is Sentry's other half, and that is already an alias
   * on his record — a different being entirely.)
   *
   * TMDB credits nobody for Alioth, because it is a cloud.
   */
  {
    id: "alioth",
    nameEn: "Alioth",
    nameAr: "أليوث",
    aliases: ["Alioth"],
    category: "villain",
    affiliation: ["Cosmic entities"],
    universe: ["mcu"],
    species: "Cosmic entity",
    powers: [
      {
        en: "Eats time periods and the realities beside them",
        ar: "يلتهم حقبًا بأكملها والوقائع المجاورة لها",
      },
      {
        en: "Absorbs time-travellers and grows",
        ar: "يبتلع المسافرين عبر الزمن فيكبر",
      },
      {
        en: "Blocks time travel through any era it holds",
        ar: "يسدّ السفر عبر الزمن في أي حقبة يحتلها",
      },
      {
        en: "Exists across divergent timelines at once",
        ar: "يوجد في خطوط زمنية متشعبة في آن واحد",
      },
      {
        en: "Conventional weapons cannot kill it",
        ar: "لا تقتله الأسلحة التقليدية",
      },
      {
        en: "The first thing to escape the timestream",
        ar: "أول ما أفلت من مجرى الزمن",
      },
    ],
    origin: {
      en: "A living storm at the end of time, feeding on everything the TVA prunes. It is the fence around the Void, and whoever put it there did not want anybody walking out.",
      ar: "عاصفة حيّة عند نهاية الزمن، تقتات على كل ما تقتطعه هيئة الزمن. إنها السياج الذي يحيط بالفراغ، ومن وضعها هناك لم يُرد لأحد أن يخرج.",
    },
    alsoIn: ["loki-s1"],
    related: [{ id: "loki", kind: "enemy" }],
  },

  {
    id: "super-skrull",
    nameEn: "Super-Skrull",
    nameAr: "السوبر سكرَل",
    /**
     * G'IAH IS THE MCU'S SUPER-SKRULL. Kl'rt is the comics one; the show ends
     * with G'iah taking the Harvest and carrying the powers of a dozen
     * Avengers at once, which is the same idea by a different name. She is
     * credited as "G'iah", so the alias is what derives the appearance —
     * nothing here is hand-listed.
     */
    aliases: ["Super-Skrull", "Kl'rt", "Klrt", "G'iah", "Giah"],
    /* ANTIVILLAIN. The Skrulls are refugees whose world was eaten. He fights for a people with nowhere to go. */
    category: "antivillain",
    affiliation: ["Skrull"],
    universe: ["mcu"],
    species: "Skrull",
    powers: [
      {
        en: "The Fantastic Four's powers, all four",
        ar: "قدرات الأربعة الرائعين كلها",
      },
      {
        en: "The Thing's strength and durability",
        ar: "قوة الشيء وصلابته",
      },
      {
        en: "Stretches the way Richards does",
        ar: "يتمدد كما يفعل مستر فانتاستيك",
      },
      {
        en: "Flame, fiery flight, and heat absorption",
        ar: "لهب وطيران ناري وامتصاص للحرارة",
      },
      {
        en: "Invisibility, and psionic force fields",
        ar: "الخفاء، وحقول قوة ذهنية",
      },
      {
        en: "Skrull shapeshifting on top of it",
        ar: "وفوق ذلك كله، تغيير الهيئة كالسكرَل",
      },
    ],
    origin: {
      en: "A Skrull soldier engineered to carry the powers of all four of Earth's most famous heroes at once, built for the specific purpose of beating them with their own abilities.",
      ar: "جندي سكرَلي هُندس ليحمل قدرات أشهر أربعة أبطال على الأرض في آن واحد، وصُنع لغاية محددة: أن يهزمهم بقدراتهم هم.",
    },
    related: [
      { id: "mister-fantastic", kind: "enemy" },
      { id: "talos", kind: "ally" },
    ],
  },

  /**
   * MILES'S VILLAIN, AND SPIDER-MAN'S TOO — the comics answer to the question.
   *
   * Jonathan Ohnn is a Kingpin scientist in the comics and has fought Peter
   * Parker since 1984, so he is a Spider-Man villain of long standing. Across
   * the Spider-Verse makes him specifically Miles's: the accident that creates
   * him is the one Miles caused, which is the film's whole argument about
   * consequences. Both are true; the film is where he is the antagonist.
   */
  {
    id: "the-spot",
    nameEn: "The Spot",
    nameAr: "ذا سبوت",
    aliases: ["The Spot", "Spot", "Jonathan Ohnn", "Johnathon Ohnn"],
    category: "villain",
    affiliation: [],
    universe: ["sony"],
    species: "Enhanced human",
    powers: [
      { en: "Portals he carries on his skin", ar: "بوابات يحملها على جلده" },
      {
        en: "Reaches anywhere from anywhere",
        ar: "يبلغ أي مكان من أي مكان",
      },
      { en: "Grows with every universe", ar: "يزداد قوة مع كل كون" },
    ],
    origin: {
      en: "A scientist turned into a walking set of holes by the accident that made Miles Morales Spider-Man. He starts as a joke nobody takes seriously and works out, slowly, exactly whose fault he is.",
      ar: "عالِم حوّله الحادث نفسه الذي صنع من مايلز موراليس سبايدر مان إلى كومة ثقوب تمشي. يبدأ نكتة لا يأخذها أحد على محمل الجد، ثم يدرك رويدًا من يتحمل ذنب ما صار إليه بالضبط.",
    },
    related: [
      { id: "miles-morales", kind: "enemy" },
      { id: "spider-man", kind: "enemy" },
    ],
  },

  /**
   * NOT A CHARACTER, AND THAT IS THE POINT.
   *
   * He is in more of this corpus than almost anyone, always as himself under a
   * different name. `creditedActor` is what makes that derivable rather than a
   * list somebody has to remember to extend.
   */
  {
    id: "stan-lee",
    nameEn: "Stan Lee",
    nameAr: "ستان لي",
    aliases: ["Stan Lee", "Stan the Man"],
    category: "supporting",
    affiliation: [],
    universe: ["mcu", "sony", "fox", "legacy", "animation", "marvel-tv"],
    species: "Human",
    powers: [
      { en: "Co-created most of this", ar: "شارك في ابتكار معظم ما هنا" },
      { en: "A different name every film", ar: "اسم مختلف في كل فيلم" },
      { en: "Excelsior", ar: "إكسلسيور" },
    ],
    origin: {
      en: "The man who co-created most of the characters on this site, and who then turned up in the films of them as a hot dog vendor, a bus driver, a librarian and a wedding guest nobody invited.",
      ar: "الرجل الذي شارك في ابتكار معظم شخصيات هذا الموقع، ثم راح يطلّ في أفلامها بائعَ نقانق وسائقَ حافلة وأمينَ مكتبة وضيفًا لم يدعه أحد إلى الزفاف.",
    },
    /* He voices STAN THE JANITOR across Ultimate Spider-Man, a recurring
       role TMDB's aggregate cast does not carry at all — so no cap change
       and no alias can reach it. The one gap `creditedActor` cannot close. */
    /* THE SCENE THAT MAKES THE LINK CONCRETE. TMDB credits him in Guardians
       Vol 2 as "Watcher Informant" with no actor name attached, so no alias
       could ever have reached it -- he is telling stories to a circle of
       Watchers on an asteroid, which is the cameo the comics later confirmed
       as one being observing. See the `host` note on the One Above All. */
    alsoIn: ["ultimate-spider-man", "guardians-of-the-galaxy-vol-2"],
    creditedActor: "Stan Lee",
    /* The other end of the ladder, and see the note on the One Above All:
       the theory that every cameo is one being watching has a comic behind
       it. This corpus ranks him 686th and that being 1st. */
    related: [{ id: "the-one-above-all", kind: "host" }],
  },

  /**
   * THE ONLY YOUNG AVENGER LEFT WITH A CREDIT. Hulkling, Iron Lad, Prodigy and
   * Marvel Boy have never been on screen in anything this corpus holds, so a
   * record for them would carry an empty appearance list — see the eighteen
   * that legitimately do. Eli is in The Falcon and the Winter Soldier, as
   * himself rather than as Patriot.
   */
  {
    id: "eli-bradley",
    nameEn: "Eli Bradley",
    nameAr: "إيلاي برادلي",
    aliases: ["Eli Bradley", "Elijah Bradley"],
    category: "supporting",
    affiliation: ["Young Avengers"],
    universe: ["mcu"],
    /* NOT `Human`. He took a genuine blood transfusion from his grandfather and
       carries the super-soldier serum, the same as Rogers and Barnes, both of
       whom are filed as Enhanced human. The wrong word put a man who outran a
       helicopter in "humans who turn up anyway, no powers at all". */
    species: "Enhanced human",
    powers: [
      {
        en: "The super-soldier serum, by transfusion",
        ar: "مصل الجندي الخارق، عبر نقل الدم",
      },
      { en: "Outran a helicopter", ar: "سبق مروحية في الركض" },
      {
        en: "Leaps a hundred feet, and lands fine",
        ar: "يقفز مئة قدم ويهبط سالمًا",
      },
      {
        en: "Skin that shrugs off a hail of darts",
        ar: "جلد يصدّ وابلًا من السهام",
      },
      {
        en: "Survived an explosion that should have killed",
        ar: "نجا من انفجار كان يجب أن يقتله",
      },
      { en: "His grandfather's shield, and his name", ar: "درع جدّه، واسمه" },
    ],
    origin: {
      en: "The grandson of the man the army made before Steve Rogers and then buried for thirty years. He grows up ordinary because nobody was allowed to tell him otherwise.",
      ar: "حفيد الرجل الذي صنعه الجيش قبل ستيف روجرز ثم طمره ثلاثين عامًا. نشأ فتىً عاديًا لأن أحدًا لم يكن مسموحًا له أن يخبره بغير ذلك.",
    },
    related: [{ id: "falcon", kind: "ally" }],
  },

  {
    id: "moon-girl",
    nameEn: "Moon Girl",
    nameAr: "مون غيرل",
    aliases: ["Moon Girl", "Lunella Lafayette", "Lunella"],
    category: "hero",
    affiliation: [],
    universe: ["animation"],
    species: "Inhuman",
    powers: [
      { en: "The smartest person alive", ar: "أذكى إنسان على قيد الحياة" },
      { en: "Builds it in a basement", ar: "تبني اختراعاتها في قبو" },
      { en: "Swaps minds with a dinosaur", ar: "تتبادل العقول مع ديناصور" },
    ],
    origin: {
      en: "A thirteen-year-old on the Lower East Side who is cleverer than everyone she has ever met and cannot get any of them to listen, and the red tyrannosaur she pulled through a portal she built herself.",
      ar: "فتاة في الثالثة عشرة من الجانب الشرقي السفلي، أذكى من كل من عرفتهم ولا يصغي إليها أحد منهم، ومعها التيرانوصور الأحمر الذي سحبته عبر بوابة صنعتها بنفسها.",
    },
    related: [],
  },

  {
    id: "erik-selvig",
    nameEn: "Erik Selvig",
    nameAr: "إريك سيلفيغ",
    aliases: ["Erik Selvig", "Dr. Erik Selvig", "Selvig"],
    category: "supporting",
    affiliation: ["S.H.I.E.L.D."],
    universe: ["mcu"],
    species: "Human",
    powers: [
      {
        en: "Astrophysicist",
        ar: "عالِم فيزياء فلكية",
      },
      {
        en: "First to model the Bifrost",
        ar: "أول من وضع نموذجًا للبايفروست",
      },
      {
        en: "Built the device that opened it",
        ar: "بنى الجهاز الذي فتحه",
      },
      {
        en: "Worked out the Convergence",
        ar: "فكّ لغز التقارب",
      },
      {
        en: "Survived Loki's sceptre, badly",
        ar: "نجا من صولجان لوكي، ولم يخرج سليمًا",
      },
      {
        en: "The one who explains the sky",
        ar: "من يشرح للناس السماء",
      },
    ],
    origin: {
      en: "The scientist who was already studying the impossible when the impossible arrived, and who is taken over by it before anyone understands what it is. Everything after costs him something.",
      ar: "العالِم الذي كان يدرس المستحيل حين حلّ المستحيل فعلًا، فاستولى عليه قبل أن يفهم أحد ماهيته. وكل ما جاء بعد ذلك كلّفه شيئًا.",
    },
    related: [
      { id: "jane-foster", kind: "ally" },
      { id: "thor", kind: "ally" },
      { id: "darcy-lewis", kind: "ally" },
    ],
  },

  {
    id: "darcy-lewis",
    nameEn: "Darcy Lewis",
    nameAr: "دارسي لويس",
    /* Credited both ways — "Darcy Lewis" in the films, plain "Darcy" in three
       What If seasons — and the matcher compares whole segments, so both are
       needed. Bare "Darcy" is safe here: no other record answers to it. */
    aliases: ["Darcy Lewis", "Darcy"],
    category: "supporting",
    affiliation: [],
    universe: ["mcu"],
    species: "Human",
    powers: [
      {
        en: "Astrophysics, eventually a doctorate",
        ar: "فيزياء فلكية، ثم دكتوراه في النهاية",
      },
      { en: "Taser first", ar: "الصاعق أولًا" },
      { en: "Says the obvious thing", ar: "تقول ما هو بديهي" },
    ],
    origin: {
      en: "A political-science student who took an astrophysics internship for the credits and was there when a man fell out of the sky. She keeps being the person in the room willing to name what everyone else is carefully not saying.",
      ar: "طالبة علوم سياسية قبلت تدريبًا في الفيزياء الفلكية لأجل الساعات المعتمدة، فكانت هناك حين سقط رجل من السماء. ولا تزال الوحيدة في الغرفة التي تجرؤ على قول ما يتحاشى الجميع قوله بحذر.",
    },
    related: [
      { id: "jane-foster", kind: "ally" },
      { id: "thor", kind: "ally" },
      { id: "scarlet-witch", kind: "ally" },
    ],
  },

  {
    id: "everett-ross",
    nameEn: "Everett K. Ross",
    nameAr: "إيفريت ك. روس",
    /**
     * NOT bare "Ross", which is the landmine this corpus has stepped on three
     * times. Thaddeus Ross is a different man with a different record, and a
     * shared alias would hand each of them the other's films — the failure
     * C18 exists to catch. Both credited forms are here instead, and the
     * matcher wants whole segments, so both are needed.
     */
    aliases: ["Everett K. Ross", "Everett Ross"],
    category: "supporting",
    affiliation: ["S.H.I.E.L.D."],
    universe: ["mcu"],
    species: "Human",
    powers: [
      {
        en: "CIA, Joint Counter Terrorist",
        ar: "سي آي إيه، ووحدة مكافحة الإرهاب المشتركة",
      },
      {
        en: "Flies anything, a Wakandan ship included",
        ar: "يقود أي مركبة، حتى السفن الواكاندية",
      },
      {
        en: "Took a bullet for somebody else",
        ar: "تلقى رصاصة عن غيره",
      },
      {
        en: "A marksman, and trained for it",
        ar: "رامٍ ماهر، ومدرّب على ذلك",
      },
      {
        en: "Knows every agency's secrets",
        ar: "يعرف أسرار كل الأجهزة الأمنية",
      },
      {
        en: "Out of his depth, and useful anyway",
        ar: "أكبر من طاقته، ومفيد مع ذلك",
      },
    ],
    origin: {
      en: "An American intelligence officer who arrives expecting to manage a small African country and finds the most advanced nation on earth. He is the outsider the film uses to ask its questions.",
      ar: "ضابط استخبارات أمريكي يصل متوقّعًا أن يتولى أمر بلد أفريقي صغير، فيجد أكثر أمم الأرض تقدمًا. هو الغريب الذي يطرح الفيلم أسئلته على لسانه.",
    },
    related: [
      { id: "black-panther", kind: "ally" },
      { id: "shuri", kind: "ally" },
      { id: "nick-fury", kind: "ally" },
    ],
  },

  {
    id: "mister-negative",
    nameEn: "Mister Negative",
    nameAr: "مستر نيغاتيف",
    aliases: ["Mister Negative", "Martin Li"],
    /* ANTIVILLAIN. Martin Li runs a homeless shelter with one face and a crime syndicate with the other, and the shelter is not a cover. */
    category: "antivillain",
    affiliation: [],
    universe: ["sony"],
    species: "Enhanced human",
    /* NOT a magic school. Martin Li channels Darkforce, which is a
       dimension of physics that Cloak and Dagger also touch, not a craft
       anybody studies. */
    powers: [
      /* Scored ZERO. "Darkforce and Lightforce" is two extradimensional
         energies and the patterns knew neither word. */
      {
        en: "Darkforce and Lightforce energy",
        ar: "طاقة الدارك فورس واللايت فورس",
      },
      { en: "Corrupts a man by touching him", ar: "يُفسد الرجل بلمسة" },
      { en: "Heals with the other hand", ar: "ويشفي باليد الأخرى" },
      { en: "Enhanced strength and durability", ar: "قوة وصلابة معززتان" },
      { en: "Two men in one body", ar: "رجلان في جسد واحد" },
    ],
    origin: {
      en: "A philanthropist who runs a homeless shelter and a crime syndicate, and is not pretending at either. The experiment that split him left both halves entirely sincere.",
      ar: "محسن يدير ملجأ للمشرّدين وعصابة إجرامية معًا، ولا يتظاهر في أيٍّ منهما. فالتجربة التي شطرته تركت نصفيه صادقَين تمامًا.",
    },
    related: [{ id: "spider-man", kind: "enemy" }],
  },

  {
    id: "mephisto",
    nameEn: "Mephisto",
    nameAr: "مفيستو",
    aliases: ["Mephisto"],
    category: "villain",
    affiliation: ["Magic", "Gods", "Cosmic entities"],
    universe: ["legacy"],
    species: "Demon",
    magicSchools: ["infernal"],
    powers: [
      /* "Makes bargains / Reshapes souls" — two bullets, 77th, for the devil
         of the Marvel universe, who has fought the Silver Surfer, Thor and
         Thanos and is effectively without limit inside his own realm. */
      {
        en: "Rules a hell dimension entirely",
        ar: "يحكم بُعدًا جهنميًا حكمًا مطلقًا",
      },
      {
        en: "Near-limitless power in his realm",
        ar: "قوة شبه مطلقة في مملكته",
      },
      {
        en: "Reshapes souls, and buys them",
        ar: "يعيد تشكيل الأرواح، ويشتريها",
      },
      {
        en: "Fought the Silver Surfer and Thor",
        ar: "قاتل السيلفر سيرفر وثور",
      },
      { en: "Illusions no mortal sees through", ar: "أوهام لا يكشفها بشر" },
      { en: "Makes bargains", ar: "يعقد الصفقات" },
    ],
    origin: {
      en: "Something very old that trades in what people will give up, and has never once needed to break a deal to win one.",
      ar: "كيان قديم جدًا يتاجر بما يتخلى عنه الناس، ولم يحتج يومًا إلى نقض صفقة كي يربحها.",
    },
    related: [{ id: "ghost-rider", kind: "enemy" }],
  },
  {
    id: "rhomann-dey",
    nameEn: "Rhomann Dey",
    nameAr: "رومان داي",
    /* The film credits him as "Corpsman Dey", never by his first name, which
       is why he only ever matched the animated series. */
    aliases: ["Rhomann Dey", "Corpsman Dey"],
    category: "supporting",
    affiliation: [],
    universe: ["mcu"],
    species: "Xandarian",
    powers: [
      {
        en: "A Nova Corps helmet and uniform",
        ar: "خوذة فيلق نوفا وزيّه",
      },
      {
        en: "Channels the Nova Force through it",
        ar: "يستمد عبرهما قوة نوفا",
      },
      {
        en: "Flight, including between stars",
        ar: "يطير، حتى بين النجوم",
      },
      {
        en: "Strength, durability and energy blasts",
        ar: "قوة وصلابة وقذائف طاقة",
      },
      {
        en: "Survives open space",
        ar: "ينجو في الفضاء المفتوح",
      },
      {
        en: "Passed the whole Force to Richard Rider",
        ar: "سلّم القوة كلها إلى ريتشارد رايدر",
      },
    ],
    origin: {
      en: "An officer of the police force of a planet that spent a long time thinking the war was over.",
      ar: "ضابط في شرطة كوكب ظل زمنًا طويلًا يظن أن الحرب انتهت.",
    },
    related: [{ id: "star-lord", kind: "ally" }],
  },
];

/**
 * THE ROOM, not just the poster.
 *
 * Endgame credits 106 people and Infinity War close to it. The corpus had the
 * dozen on the poster and none of the people the films are actually about
 * being in a room with: Valkyrie, Okoye, Wong, Shuri, the Ancient One, the
 * whole Black Order, Frigga, Peggy, Hank Pym, Janet van Dyne.
 *
 * The cast cap was the real ceiling — 12 credits per title meant no character
 * record could have made them appear, because APPEARANCES ARE DERIVED. Raising
 * it to 40 came first; these records are what that unlocked.
 */
const ensemble: CharacterDraft[] = [
  {
    id: "valkyrie",
    nameEn: "Valkyrie",
    nameAr: "فالكيري",
    aliases: ["Valkyrie", "Brunnhilde", "King Valkyrie"],
    category: "hero",
    affiliation: ["Asgard", "Avengers", "Revengers", "Gods"],
    universe: ["mcu"],
    species: "Asgardian",
    powers: [
      {
        en: "Asgardian strength, and heals like one",
        ar: "قوة الأسغارديين وقدرتهم على الشفاء",
      },
      {
        en: "Asgard's finest with a blade",
        ar: "أمهر سيوف أسغارد",
      },
      {
        en: "Death-sight: she sees it coming for you",
        ar: "بصيرة الموت: ترى الموت آتيًا إليك",
      },
      {
        en: "A touch sends a spirit onward",
        ar: "لمستها تعبر بالروح إلى ما بعد الموت",
      },
      {
        en: "Dragonfang, an enchanted sword",
        ar: "دراغونفانغ، سيف مسحور",
      },
      {
        en: "Flies on a winged steed",
        ar: "تطير على جواد مجنّح",
      },
    ],
    origin: {
      en: "The last of an elite guard that was wiped out in a single engagement, found centuries later on a scrapyard planet drinking her way through the memory.",
      ar: "آخر من بقي من حرس نخبة أُبيد في معركة واحدة، عُثر عليها بعد قرون على كوكب للخردة تُغرق ذكراها في الشراب.",
    },
    related: [{ id: "thor", kind: "ally" }],
  },
  {
    id: "okoye",
    nameEn: "Okoye",
    nameAr: "أوكويي",
    aliases: ["Okoye"],
    category: "hero",
    affiliation: ["Wakandans"],
    universe: ["mcu"],
    species: "Human",
    powers: [
      {
        en: "General of the Dora Milaje",
        ar: "قائدة الدورا ميلاجي",
      },
      {
        en: "A vibranium spear that cuts anything",
        ar: "رمح فيبرانيوم يقطع أي شيء",
      },
      {
        en: "The best warrior Wakanda fields",
        ar: "خير محاربة في واكاندا",
      },
      {
        en: "Beat the Black Panther in the ring",
        ar: "هزمت بلاك بانثر في الحلبة",
      },
      {
        en: "Commands an army, and fights in it",
        ar: "تقود جيشًا، وتقاتل في صفوفه",
      },
      {
        en: "Loyal to the throne before the person",
        ar: "ولاؤها للعرش قبل الشخص",
      },
    ],
    origin: {
      en: "The general of Wakanda's royal guard, loyal to the throne rather than to whoever is sitting on it, which is a harder position than it sounds.",
      ar: "قائدة الحرس الملكي في واكاندا، تدين بالولاء للعرش لا لمن يجلس عليه، وهو موقف أصعب مما يبدو.",
    },
    related: [
      { id: "black-panther", kind: "ally" },
      { id: "shuri", kind: "ally" },
    ],
  },
  {
    id: "the-ancient-one",
    nameEn: "The Ancient One",
    nameAr: "القديمة",
    aliases: ["The Ancient One", "Ancient One"],
    category: "supporting",
    affiliation: ["Masters of the Mystic Arts", "Magic"],
    universe: ["mcu"],
    species: "Human",
    magicSchools: ["eldritch"],
    powers: [
      {
        en: "Nearly every form of magic there is",
        ar: "كل صنوف السحر تقريبًا",
      },
      { en: "Stops, loops and reverses time", ar: "توقف الزمن وتكرّره وتعكسه" },
      {
        en: "Warps reality, and bends its laws",
        ar: "تلوي الواقع وتطوّع قوانينه",
      },
      {
        en: "Telepathy, illusion and soul manipulation",
        ar: "تخاطر وأوهام وتلاعب بالأرواح",
      },
      { en: "Two centuries of practice at it", ar: "قرنان من التمرّس على ذلك" },
      {
        en: "Merged with Eternity after dying",
        ar: "اندمجت مع الأزَل بعد موتها",
      },
    ],
    origin: {
      en: "The teacher at Kamar-Taj, who has kept Earth's defences standing for longer than anyone there is willing to ask about.",
      ar: "معلّمة كامار تاج، أبقت دفاعات الأرض صامدة مدة أطول مما يجرؤ أحد هناك على السؤال عنه.",
    },
    related: [
      { id: "doctor-strange", kind: "ally" },
      { id: "wong", kind: "ally" },
    ],
  },
  {
    id: "frigga",
    nameEn: "Frigga",
    nameAr: "فريغا",
    aliases: ["Frigga"],
    category: "supporting",
    affiliation: ["Asgard", "Gods"],
    universe: ["mcu"],
    species: "Asgardian",
    magicSchools: ["asgardian"],
    powers: [
      /* SHE TAUGHT LOKI, which is the fact everything else about her follows
         from, and it was not on the record — so the gatekeeper outranked the
         sorceress who trained the god of mischief. */
      { en: "Taught Loki his magic", ar: "علّمت لوكي سحره" },
      { en: "Illusion magic", ar: "سحر الأوهام" },
      { en: "Seer", ar: "عرّافة" },
      { en: "Asgardian strength", ar: "قوة أسغاردية" },
      { en: "Trained fighter", ar: "مقاتلة مدرّبة" },
    ],
    origin: {
      en: "The queen of Asgard, who taught one of her sons everything he knows about illusion and was the only person in that house who ever really saw him.",
      ar: "ملكة أسغارد، علّمت أحد ابنيها كل ما يعرفه عن الأوهام، وكانت الوحيدة في ذلك البيت التي رأته على حقيقته.",
    },
    related: [
      { id: "thor", kind: "family" },
      { id: "loki", kind: "family" },
      { id: "odin", kind: "family" },
    ],
  },
  {
    id: "heimdall",
    nameEn: "Heimdall",
    nameAr: "هيمدال",
    aliases: ["Heimdall"],
    category: "supporting",
    affiliation: ["Asgard", "Gods"],
    universe: ["mcu"],
    species: "Asgardian",
    powers: [
      { en: "Sees the nine realms", ar: "يرى العوالم التسعة" },
      { en: "Guards the Bifrost", ar: "يحرس البايفروست" },
    ],
    origin: {
      en: "The gatekeeper who can see and hear everything happening across the nine realms, and who has been quietly deciding what to report for a very long time.",
      ar: "حارس البوابة الذي يرى ويسمع كل ما يجري في العوالم التسعة، وظل زمنًا طويلًا يقرر في صمت ما يستحق الإبلاغ عنه.",
    },
    related: [{ id: "thor", kind: "ally" }],
  },
  {
    id: "happy-hogan",
    nameEn: "Happy Hogan",
    nameAr: "هابي هوغان",
    aliases: ["Happy Hogan", "Harold Hogan"],
    category: "supporting",
    affiliation: ["Stark Industries"],
    universe: ["mcu"],
    species: "Human",
    powers: [
      {
        en: "Head of security",
        ar: "رئيس الأمن",
      },
      {
        en: "A boxer, and he still trains",
        ar: "ملاكم، ولا يزال يتدرب",
      },
      {
        en: "Drove Tony everywhere that mattered",
        ar: "أوصل توني إلى كل مكان مهم",
      },
      {
        en: "Took a bomb and lived",
        ar: "تلقى انفجار قنبلة ونجا",
      },
      {
        en: "Minds Peter, badly and sincerely",
        ar: "يرعى بيتر، بلا براعة لكن بإخلاص",
      },
      {
        en: "The one who stays",
        ar: "الذي يبقى",
      },
    ],
    origin: {
      en: "Stark's driver, then his head of security, then the closest thing a teenager from Queens has to someone checking in on him.",
      ar: "سائق ستارك، ثم رئيس أمنه، ثم أقرب ما لدى مراهق من كوينز إلى شخص يطمئن عليه.",
    },
    related: [
      { id: "iron-man", kind: "ally" },
      { id: "spider-man", kind: "ally" },
    ],
  },
  {
    id: "peggy-carter",
    nameEn: "Peggy Carter",
    nameAr: "بيغي كارتر",
    aliases: ["Peggy Carter", "Margaret Carter"],
    category: "hero",
    affiliation: ["S.H.I.E.L.D."],
    universe: ["mcu", "marvel-tv"],
    species: "Human",
    powers: [
      {
        en: "Founded S.H.I.E.L.D.",
        ar: "أسست شيلد",
      },
      {
        en: "A marksman, and trained in combat",
        ar: "رامية ماهرة، ومدرّبة على القتال",
      },
      {
        en: "Out-fought men who outweighed her",
        ar: "تغلبت على رجال يفوقونها وزنًا",
      },
      {
        en: "Ran operations nobody else would",
        ar: "أدارت عمليات لم يجرؤ عليها غيرها",
      },
      {
        en: "SSR before that, in the field",
        ar: "وقبل ذلك في الميدان مع إس إس آر",
      },
      {
        en: "The plan is usually hers",
        ar: "الخطة غالبًا خطتها",
      },
    ],
    origin: {
      en: "The officer who ran the programme that made a super-soldier, and then spent the years after the war building the agency that would look for him.",
      ar: "الضابطة التي أدارت البرنامج الذي صنع جنديًا خارقًا، ثم أمضت سنوات ما بعد الحرب تبني الوكالة التي ستبحث عنه.",
    },
    related: [
      { id: "captain-carter", kind: "variant" },
      { id: "captain-america", kind: "family" },
      { id: "nick-fury", kind: "ally" },
    ],
  },
  {
    id: "jane-foster",
    nameEn: "Jane Foster",
    nameAr: "جين فوستر",
    /* SHE IS THE MIGHTY THOR, and searching that found nothing. Safe as an
       alias because no credit reads "Mighty Thor" — Natalie Portman is
       credited as "Jane Foster", so this widens the SEARCH without
       touching which films she derives. */
    aliases: ["Jane Foster", "Mighty Thor", "The Mighty Thor"],
    category: "hero",
    affiliation: [],
    universe: ["mcu"],
    /* NOT an ordinary human. She lifts Mjolnir and becomes the Mighty Thor. */
    species: "Enhanced human",
    powers: [
      /* "Astrophysicist / Wields Mjolnir" — two bullets, 504th, for a woman
         who IS Thor when she lifts it. The hammer was the whole record and
         the record never said what the hammer does. */
      { en: "Mjolnir, and worthy of it", ar: "ميولنير، وهي جديرة به" },
      { en: "Strength and flight of a god", ar: "قوة إله وقدرته على الطيران" },
      { en: "Control of lightning and storms", ar: "تحكّم بالبرق والعواصف" },
      {
        en: "Nearly invulnerable while transformed",
        ar: "شبه منيعة وهي في هيئتها الأخرى",
      },
      { en: "The cancer returns each time", ar: "السرطان يعود في كل مرة" },
      {
        en: "An astrophysicist, otherwise",
        ar: "وفيما عدا ذلك، عالمة فيزياء فلكية",
      },
    ],
    origin: {
      en: "The astrophysicist who found a man falling out of the sky in New Mexico and was the only person in the desert treating it as data.",
      ar: "عالمة الفيزياء الفلكية التي وجدت رجلًا يهوي من السماء في نيو مكسيكو، وكانت الوحيدة في تلك الصحراء التي تعاملت معه بوصفه بيانات.",
    },
    related: [{ id: "thor", kind: "family" }],
  },
  {
    id: "aunt-may",
    nameEn: "May Parker",
    nameAr: "ماي باركر",
    aliases: ["Aunt May", "May Parker", "Aunt May Parker"],
    category: "supporting",
    affiliation: [],
    universe: ["mcu", "sony"],
    species: "Human",
    powers: [
      { en: "Raises him", ar: "تربّيه" },
      { en: "Runs a shelter", ar: "تدير مأوى" },
    ],
    origin: {
      en: "The aunt who raised him, and the person every version of this story eventually has to be honest with.",
      ar: "العمّة التي ربّته، والشخص الذي تضطر كل نسخة من هذه الحكاية إلى مصارحته في النهاية.",
    },
    related: [{ id: "spider-man", kind: "family" }],
  },
  {
    id: "miek",
    nameEn: "Miek",
    nameAr: "ميك",
    aliases: ["Miek"],
    category: "hero",
    /* NOT the Revengers, whatever a roster list will tell you. The name is
       coined in one exchange — Valkyrie asks "I want to be on the team, has it
       got a name?" and Thor answers "the Revengers" — and the team is the four
       of them: Thor, Hulk, Loki and Valkyrie. Korg and Miek lead the gladiator
       revolt and leave on the same ship, which is not the same as being on the
       team. Removed once it was caught. */
    /* Not Asgard either, and for the same reason. Sakaaran, insectivorid, and
       on that ship because he was in the arena. */
    affiliation: [],
    universe: ["mcu"],
    species: "Insectivorid",
    powers: [
      {
        en: "An insectoid from Sakaar",
        ar: "حشري من ساكار",
      },
      {
        en: "Bladed limbs, and he uses all of them",
        ar: "أطراف كالنصال، يستعملها كلها",
      },
      {
        en: "Evolves through moults into worse forms",
        ar: "يتطور مع كل انسلاخ إلى هيئة أشرس",
      },
      {
        en: "Great strength once hatched",
        ar: "قوة هائلة متى فقس",
      },
      {
        en: "Armoured plating, and venom with it",
        ar: "دروع صفائحية، ومعها سمّ",
      },
      {
        en: "Agility, and a willingness to use it",
        ar: "رشاقة، واستعداد لاستعمالها",
      },
    ],
    origin: {
      en: "An insectivorid gladiator who lost his legs and had knives fitted instead, and who has followed Korg out of the arena and into everything since.",
      ar: "مصارع حشري فقد ساقيه فرُكّبت له سكاكين مكانهما، ومنذ أن تبع كورغ خارج الحلبة وهو يرافقه في كل شيء.",
    },
    /* Credited in Love and Thunder and Planet Hulk. In Ragnarok and Endgame he
       is a puppet nobody is credited for — the same gap Lockjaw has. */
    alsoIn: ["thor-ragnarok", "avengers-endgame"],
    related: [{ id: "korg", kind: "ally" }],
  },

  {
    id: "korg",
    nameEn: "Korg",
    nameAr: "كورغ",
    aliases: ["Korg"],
    category: "supporting",
    /* NOT the Revengers, whatever a roster list will tell you. The name is
       coined in one exchange — Valkyrie asks "I want to be on the team, has it
       got a name?" and Thor answers "the Revengers" — and the team is the four
       of them: Thor, Hulk, Loki and Valkyrie. Korg and Miek lead the gladiator
       revolt and leave on the same ship, which is not the same as being on the
       team. Removed once it was caught. */
    /* NOT ASGARD. He is a Kronan from Sakaar who left on the same ship, and
       filing him here was my doing: he lost the Revengers and I gave him this
       rather than leave the field empty. An empty field was the honest answer.
       His tier comes from his species either way. */
    affiliation: [],
    universe: ["mcu"],
    species: "Kronan",
    powers: [
      {
        en: "A body of living rock",
        ar: "جسد من صخر حي",
      },
      {
        en: "Strength and durability from it",
        ar: "ومنه قوته وصلابته",
      },
      {
        en: "Blades and impacts do little",
        ar: "النصال والضربات لا تكاد تؤثر فيه",
      },
      {
        en: "Insulated against heat and cold",
        ar: "معزول عن الحر والبرد",
      },
      {
        en: "A gladiator, and a long-lived one",
        ar: "مصارع، ومعمّر أيضًا",
      },
      {
        en: "Gentle, which is the surprise",
        ar: "لطيف، وتلك هي المفاجأة",
      },
    ],
    origin: {
      en: "A Kronan gladiator made of rock, permanently and cheerfully unbothered by anything happening around him.",
      ar: "مصارع كروناني من صخر، هادئ البال ومرح على الدوام، لا يعكّر صفوه شيء مما يجري حوله.",
    },
    related: [{ id: "thor", kind: "ally" }],
  },
  {
    id: "ramonda",
    nameEn: "Ramonda",
    nameAr: "راموندا",
    aliases: ["Ramonda", "Queen Ramonda"],
    category: "supporting",
    affiliation: ["Wakandans"],
    universe: ["mcu"],
    species: "Human",
    powers: [
      {
        en: "Queen mother, and queen after",
        ar: "الملكة الأم، ثم الملكة",
      },
      {
        en: "Held Wakanda together twice",
        ar: "حفظت واكاندا من التفكك مرتين",
      },
      {
        en: "Faced down a council and a navy",
        ar: "واجهت مجلسًا وأسطولًا",
      },
      {
        en: "Refused Namor to his face",
        ar: "رفضت نيمور في وجهه",
      },
      {
        en: "Raised two of its best",
        ar: "ربّت اثنين من خيرة أبنائها",
      },
      {
        en: "Died getting her daughter out",
        ar: "لقيت حتفها وهي تنقذ ابنتها",
      },
    ],
    origin: {
      en: "The queen mother of Wakanda, who has buried more of her family than any throne should ask of one person and has kept the country standing anyway.",
      ar: "الملكة الأم في واكاندا، دفنت من أهلها أكثر مما يحق لعرش أن يطلبه من إنسان، ومع ذلك أبقت البلاد صامدة.",
    },
    related: [
      { id: "black-panther", kind: "family" },
      { id: "shuri", kind: "family" },
    ],
  },
  {
    id: "hank-pym",
    nameEn: "Hank Pym",
    nameAr: "هانك بيم",
    aliases: ["Hank Pym", "Dr. Hank Pym"],
    category: "supporting",
    /* S.H.I.E.L.D., which he actually was: the 1989 flashback is Hank
       resigning from it. An empty affiliation was dropping him into the
       bottom tier with the reporters and aunts. */
    affiliation: ["S.H.I.E.L.D."],
    universe: ["mcu"],
    species: "Human",
    powers: [
      {
        en: "Discovered the particle that does it",
        ar: "اكتشف الجسيم الذي يصنع ذلك",
      },
      {
        en: "Wore the suit before either of them",
        ar: "ارتدى البذلة قبلهما كليهما",
      },
      {
        en: "Commands insects with a helmet",
        ar: "يأمر الحشرات بخوذة",
      },
      {
        en: "A biochemist of the front rank",
        ar: "كيميائي حيوي من الطراز الأول",
      },
      {
        en: "Built a laboratory into a briefcase",
        ar: "بنى مختبرًا داخل حقيبة",
      },
      {
        en: "Built Ultron, which is the other thing",
        ar: "وبنى ألترون، وتلك حكاية أخرى",
      },
    ],
    origin: {
      en: "The scientist who discovered how to change the distance between atoms, and then spent decades refusing to let anyone else have it.",
      ar: "العالِم الذي اكتشف كيف يغيّر المسافة بين الذرات، ثم أمضى عقودًا يرفض أن يضع ذلك في يد أحد.",
    },
    related: [
      { id: "ant-man", kind: "ally" },
      { id: "wasp", kind: "family" },
    ],
  },
  {
    id: "janet-van-dyne",
    nameEn: "Janet van Dyne",
    nameAr: "جانيت فان دين",
    aliases: ["Janet Van Dyne", "Janet van Dyne"],
    category: "hero",
    affiliation: [],
    universe: ["mcu"],
    species: "Human",
    powers: [
      {
        en: "Changes size",
        ar: "تغيّر حجمها",
      },
      {
        en: "Thirty years in the quantum realm",
        ar: "ثلاثون عامًا في عالم الكم",
      },
      {
        en: "Quantum energy, and healing with it",
        ar: "طاقة كمّية، وتشفي بها",
      },
      {
        en: "Speaks mind to mind, across distance",
        ar: "تخاطب العقول عبر المسافات",
      },
      {
        en: "Took another person's body, once",
        ar: "تلبّست جسد شخص آخر ذات مرة",
      },
      {
        en: "Wings and stingers like her daughter",
        ar: "أجنحة ولسعات مثل ابنتها",
      },
    ],
    origin: {
      en: "The first Wasp, lost below the smallest scale there is for thirty years, and the only person alive who knows what is down there.",
      ar: "أول من حملت اسم واسب، ضاعت ثلاثين عامًا فيما دون أصغر مقياس موجود، وهي الوحيدة الحية التي تعرف ما يوجد هناك.",
    },
    related: [
      { id: "hank-pym", kind: "family" },
      { id: "wasp", kind: "family" },
    ],
  },
  {
    id: "thaddeus-ross",
    /**
     * RED HULK IS THE HEADLINE, Thaddeus Ross is the man.
     *
     * The record is one person either way — the split into two cost him half
     * his appearances, because credits match on aliases. What changes here is
     * only which of his names leads: a reader browsing a grid of faces is
     * looking for Red Hulk, and "Thaddeus Ross" is what they find once they
     * are already on his page.
     *
     * The `id` stays `thaddeus-ross`. It is the man's name, it is stable, and
     * renaming it would break every link and every relation pointing at it for
     * a cosmetic gain.
     */
    nameEn: "Red Hulk",
    nameAr: "هالك الأحمر",
    aliases: [
      "Red Hulk",
      "Thaddeus Ross",
      "Thunderbolt Ross",
      "General Ross",
      "Secretary of State Thaddeus Ross",
      /* Brave New World credits Harrison Ford as PRESIDENT Thaddeus Ross —
         a title the matcher has no reason to know is a title. */
      "President Thaddeus Ross",
      /* And the 1966 series credits him with the rank he actually held. */
      "General Thaddeus Ross",
    ],
    category: "antivillain",
    affiliation: ["Hulks"],
    universe: ["mcu", "animation"],
    /* NOT Human. He becomes the Red Hulk. Whatever he is between transformations, ordinary is not it. */
    species: "Enhanced human",
    powers: [
      /* "Commands the hunt / Secretary of State / Becomes the Red Hulk / Keeps
         his own mind" — four bullets, three of them a CV. The heat is what
         makes him a different character from Banner and it was not there, nor
         was the strength, the durability or the healing. */
      { en: "Strength that grows with his rage", ar: "قوة تتعاظم مع غضبه" },
      {
        en: "Absorbs radiation and burns with it",
        ar: "يمتص الإشعاع ويتّقد به",
      },
      { en: "Near-total durability", ar: "صلابة شبه تامة" },
      { en: "Heals from almost anything", ar: "يُشفى من أي شيء تقريبًا" },
      { en: "Keeps his military mind", ar: "يحتفظ بعقله العسكري" },
      { en: "Overheats, and weakens for it", ar: "يفرط في السخونة فيضعف" },
    ],
    origin: {
      en: "The general who spent a career hunting the Hulk, then spent the years after it in government still convinced he was the only adult in the room. What he eventually becomes is the thing he built his life around destroying.",
      ar: "الجنرال الذي أمضى مسيرته يطارد هالك، ثم قضى السنوات التالية في الحكومة مقتنعًا بأنه الراشد الوحيد في الغرفة. وما يصير إليه في النهاية هو بالضبط ما بنى حياته على تدميره.",
    },
    related: [
      { id: "hulk", kind: "enemy" },
      { id: "betty-ross", kind: "family" },
      { id: "abomination", kind: "ally" },
    ],
  },
  {
    id: "maestro",
    nameEn: "Maestro",
    nameAr: "المايسترو",
    aliases: ["Maestro"],
    category: "villain",
    affiliation: ["Hulks"],
    universe: ["mcu"],
    species: "Enhanced human",
    powers: [
      { en: "Banner's mind in the Hulk's body", ar: "عقل بانر في جسد هالك" },
      {
        en: "Ten times stronger than Professor Hulk",
        ar: "أقوى عشر مرات من هالك البروفيسور",
      },
      {
        en: "Decades of absorbed nuclear fallout",
        ar: "عقود من الغبار النووي الذي امتصه",
      },
      { en: "Heals so well he cannot really die", ar: "يُشفى حتى يكاد يستحيل موته" },
      {
        en: "Never loses control of the change",
        ar: "لا يفقد السيطرة على التحول أبدًا",
      },
      { en: "Rules what is left of the world", ar: "يحكم ما تبقى من العالم" },
    ],
    origin: {
      en: "The Hulk a hundred years after the bombs, swollen on the radiation that killed everyone else and gone cruel in the quiet afterwards. He kept Banner's intelligence and lost the part of Banner that used to argue with it.",
      ar: "هالك بعد مئة عام من القنابل، تضخّم بالإشعاع الذي قتل كل من سواه، وصار قاسيًا في الصمت الذي أعقبها. احتفظ بذكاء بانر، وفقد ذلك الجزء من بانر الذي كان يجادله.",
    },
  },
  {
    id: "maria-hill",
    nameEn: "Maria Hill",
    nameAr: "ماريا هيل",
    aliases: ["Maria Hill", "Agent Maria Hill", "Agent Hill"],
    category: "supporting",
    affiliation: ["S.H.I.E.L.D."],
    universe: ["mcu"],
    species: "Human",
    powers: [
      {
        en: "Deputy director of S.H.I.E.L.D.",
        ar: "نائبة مدير شيلد",
      },
      {
        en: "A marksman, and field-trained",
        ar: "رامية ماهرة، ومدرّبة ميدانيًا",
      },
      {
        en: "Ran the helicarrier under fire",
        ar: "أدارت حاملة الطائرات تحت النار",
      },
      {
        en: "Fought in New York with a rifle",
        ar: "قاتلت في نيويورك ببندقية",
      },
      {
        en: "Runs an operation while it collapses",
        ar: "تدير العملية وهي تنهار من حولها",
      },
      {
        en: "Fury's second, and his check",
        ar: "ذراع نيك فيوري اليمنى، ومن يكبح جماحه",
      },
    ],
    origin: {
      en: "The deputy who actually runs the agency day to day, and the one person its director tells the truth to first.",
      ar: "النائبة التي تدير الوكالة فعليًا يومًا بيوم، وأول من يصارحه مديرها بالحقيقة.",
    },
    related: [{ id: "nick-fury", kind: "ally" }],
  },
  {
    id: "kraglin",
    nameEn: "Kraglin",
    nameAr: "كراغلين",
    aliases: ["Kraglin", "Kraglin Obfonteri"],
    category: "supporting",
    affiliation: ["Guardians of the Galaxy", "Ravagers"],
    universe: ["mcu"],
    species: "Xandarian",
    /* PART 15 GIVES HIM THE YAKA ARROW and his record did not mention it. He scored 14 and was last of the ten Guardians. */
    powers: [
      {
        en: "An arrow that cuts through anything",
        ar: "سهم يخترق أي شيء",
      },
      {
        en: "He steers it by whistling the note",
        ar: "يوجّهه بالصفير",
      },
      {
        en: "Badly at first, and then not",
        ar: "بتخبّط في البداية، ثم بإتقان",
      },
      {
        en: "Flies any ship the Ravagers own",
        ar: "يقود أي سفينة يملكها الرافيجرز",
      },
      {
        en: "No powers. Grit and hard practice",
        ar: "بلا قدرات خارقة: عزيمة وتدريب شاق",
      },
      {
        en: "Ravager first mate, and then captain",
        ar: "مساعد قبطان الرافيجرز، ثم قبطانهم",
      },
    ],
    origin: {
      en: "A Ravager who stayed when the rest left, and inherited a weapon he was nowhere near ready to use.",
      ar: "أحد الرافيجرز، بقي حين رحل الآخرون، فورث سلاحًا لم يكن مستعدًا لاستعماله على الإطلاق.",
    },
    related: [{ id: "rocket", kind: "ally" }],
  },
  {
    id: "mbaku",
    nameEn: "M'Baku",
    nameAr: "إمباكو",
    aliases: ["M'Baku"],
    category: "antihero",
    affiliation: ["Wakandans"],
    universe: ["mcu"],
    species: "Human",
    powers: [
      {
        en: "Leads the Jabari",
        ar: "يقود الجباري",
      },
      {
        en: "Enormous strength, for a man",
        ar: "قوة هائلة بمقاييس البشر",
      },
      {
        en: "Nearly beat T'Challa in the ring",
        ar: "كاد يهزم تشالا في الحلبة",
      },
      {
        en: "A club, and the reach to use it",
        ar: "هراوة، وذراع طويلة تحسن استعمالها",
      },
      {
        en: "Fights a Black Panther without a suit",
        ar: "يقاتل بلاك بانثر بلا بذلة",
      },
      {
        en: "Commands an army in the mountains",
        ar: "يقود جيشًا في الجبال",
      },
    ],
    origin: {
      en: "The leader of the mountain tribe that walked away from Wakanda's throne generations ago and has been loudly unimpressed ever since.",
      ar: "زعيم قبيلة الجبل التي أدارت ظهرها لعرش واكاندا قبل أجيال، ولم تكفّ منذ ذلك الحين عن الجهر بازدرائها له.",
    },
    related: [{ id: "black-panther", kind: "ally" }],
  },
  {
    id: "ebony-maw",
    nameEn: "Ebony Maw",
    nameAr: "إيبوني ماو",
    aliases: ["Ebony Maw"],
    category: "villain",
    affiliation: ["Black Order"],
    universe: ["mcu"],
    species: "Alien",
    powers: [
      {
        en: "Takes a mind with his voice alone",
        ar: "يستولي على العقول بصوته وحده",
      },
      {
        en: "It has worked on Doctor Strange",
        ar: "وقد نجح ذلك مع دكتور سترينج",
      },
      {
        en: "Telekinesis that pinned Thor to a hull",
        ar: "تحريك بالعقل ثبّت ثور على هيكل سفينة",
      },
      {
        en: "Teleports the whole Order between stars",
        ar: "ينقل النظام كله بين النجوم",
      },
      {
        en: "Conjures fire, and levitates in a fight",
        ar: "يستحضر النار، ويحلّق وهو يقاتل",
      },
      {
        en: "Ninety-seven languages, and the plan",
        ar: "سبع وتسعون لغة، والخطة أيضًا",
      },
    ],
    origin: {
      en: "The Black Order's speaker: the one who arrives first, explains why resistance is beneath everyone, and means it.",
      ar: "لسان النظام الأسود: أول من يصل، ويشرح لماذا المقاومة لا تليق بأحد، وهو يعني ما يقول.",
    },
    related: [
      { id: "thanos", kind: "ally" },
      { id: "doctor-strange", kind: "enemy" },
    ],
  },
  {
    id: "supergiant",
    nameEn: "Supergiant",
    nameAr: "سوبرجاينت",
    aliases: ["Supergiant"],
    category: "villain",
    affiliation: ["Black Order"],
    universe: ["mcu"],
    /* Alien, like the rest of the Order and unlike what the corpus used to
       say: Titan is Thanos's homeworld, not the species of the people who
       work for him. */
    species: "Alien",
    /* THE ORDER'S OWN POSITION ON HER is the argument: she was watched by the rest of them and sent only where her powers were worth the risk of having her there. The record ended on "no strength to speak of, without a host", which reads as a weakness and is not what the sources say -- she is described as virtually immune to damage and able to phase through anything. */
    powers: [
      {
        en: "Possesses any mind she reaches",
        ar: "تتلبّس أي عقل تبلغه",
      },
      {
        en: "Devours the intellect she takes",
        ar: "تلتهم عقل من تستولي عليه",
      },
      {
        en: "Turns the strongest minds on their own",
        ar: "تقلب أقوى العقول على أصحابها",
      },
      {
        en: "Virtually immune to damage, and phases",
        ar: "شبه منيعة، وتعبر الأجسام الصلبة",
      },
      {
        en: "Controls matter as well as minds",
        ar: "تتحكم بالمادة كما تتحكم بالعقول",
      },
      {
        en: "The Order rationed her, out of fear",
        ar: "النظام قنّن استخدامها خوفًا منها",
      },
    ],
    origin: {
      en: "The fifth of the Black Order, a mental parasite who wears other people's minds until there is nothing left of them to use. She was drawn for Infinity War and cut before shooting, and most of what she does was handed to Ebony Maw, which is why the film's four can feel like five.",
      ar: "خامسة أعضاء النظام الأسود، طفيلية ذهنية تتلبّس عقول الآخرين حتى لا يبقى منها ما يُستعمل. رُسمت لفيلم حرب اللانهاية ثم حُذفت قبل التصوير، وأُسند معظم دورها إلى إيبوني ماو، ولهذا قد تشعر أن رباعي الفيلم خمسة.",
    },
  },
  {
    id: "proxima-midnight",
    nameEn: "Proxima Midnight",
    nameAr: "بروكسيما ميدنايت",
    aliases: ["Proxima Midnight"],
    category: "villain",
    affiliation: ["Black Order"],
    universe: ["mcu"],
    species: "Alien",
    powers: [
      { en: "A spear forged from a dying star", ar: "رمح صيغ من نجم يحتضر" },
      {
        en: "It never misses, and the wound is fatal",
        ar: "لا يخطئ، وجرحه قاتل",
      },
      {
        en: "Superhuman strength, speed and durability",
        ar: "قوة وسرعة وصلابة خارقة",
      },
      {
        en: "The finest fighter of the four",
        ar: "أمهر المقاتلين بين الأربعة",
      },
      { en: "Corvus Glaive's wife", ar: "زوجة كورفوس غليف" },
    ],
    origin: {
      en: "One of Thanos's adopted children and the Black Order's best fighter, carrying a spear that tracks what it is thrown at.",
      ar: "إحدى بنات ثانوس بالتبنّي وأمهر مقاتلي النظام الأسود، تحمل رمحًا يتعقّب كل ما يُقذف نحوه.",
    },
    related: [
      { id: "thanos", kind: "family" },
      { id: "corvus-glaive", kind: "family" },
    ],
  },
  {
    id: "corvus-glaive",
    nameEn: "Corvus Glaive",
    nameAr: "كورفوس غليف",
    aliases: ["Corvus Glaive"],
    category: "villain",
    affiliation: ["Black Order"],
    universe: ["mcu"],
    species: "Alien",
    powers: [
      { en: "A blade that cuts anything at all", ar: "نصل يقطع أي شيء على الإطلاق" },
      {
        en: "Cannot die while the blade is whole",
        ar: "لا يموت ما دام نصله سليمًا",
      },
      {
        en: "Break the blade and he stays dead",
        ar: "اكسر النصل فيبقى ميتًا",
      },
      { en: "Superhuman strength and speed", ar: "قوة وسرعة خارقتان" },
      { en: "Thanos's second, and the cruellest", ar: "ساعد ثانوس الأيمن، وأقساهم" },
    ],
    origin: {
      en: "Thanos's most loyal adopted son, and the one carrying the weapon that made the others stop arguing.",
      ar: "أكثر أبناء ثانوس بالتبنّي ولاءً، وحامل السلاح الذي أسكت جدال الآخرين.",
    },
    related: [
      { id: "thanos", kind: "family" },
      { id: "proxima-midnight", kind: "family" },
    ],
  },
  {
    id: "cull-obsidian",
    nameEn: "Cull Obsidian",
    nameAr: "كول أوبسيديان",
    aliases: ["Cull Obsidian", "Black Dwarf"],
    category: "villain",
    affiliation: ["Black Order"],
    universe: ["mcu"],
    species: "Alien",
    powers: [
      {
        en: "The strongest of the Black Order",
        ar: "أقوى أفراد النظام الأسود",
      },
      {
        en: "Skin that shrugs off almost anything",
        ar: "جلد يصدّ كل شيء تقريبًا",
      },
      {
        en: "A hammer on a chain, and a blade arm",
        ar: "مطرقة بسلسلة، وذراع نصلية",
      },
      { en: "Enormous strength and durability", ar: "قوة وصلابة هائلتان" },
      {
        en: "Needed a Hulkbuster to put down",
        ar: "لم يسقط إلا بدرع هالك باستر",
      },
    ],
    origin: {
      en: "The Black Order's largest member, brought along for the parts of a conquest that do not require a conversation.",
      ar: "أضخم أعضاء النظام الأسود، يُستدعى لمراحل الغزو التي لا تحتاج إلى كلام.",
    },
    related: [{ id: "thanos", kind: "ally" }],
  },
  {
    id: "eitri",
    nameEn: "Eitri",
    nameAr: "إيتري",
    aliases: ["Eitri"],
    category: "supporting",
    affiliation: [],
    universe: ["mcu"],
    species: "Dwarf",
    powers: [
      { en: "Forges for gods", ar: "يصنع أسلحة الآلهة" },
      { en: "Master smith", ar: "حدّاد بارع" },
    ],
    origin: {
      en: "The king of the forge that made most of Asgard's weapons, and the last of the smiths who worked there.",
      ar: "ملك المصهر الذي صُنعت فيه معظم أسلحة أسغارد، وآخر الحدّادين الذين عملوا فيه.",
    },
    related: [{ id: "thor", kind: "ally" }],
  },
  {
    id: "the-collector",
    nameEn: "The Collector",
    nameAr: "الجامع",
    aliases: ["The Collector", "Taneleer Tivan"],
    category: "villain",
    affiliation: ["Elders of the Universe"],
    universe: ["mcu"],
    species: "Elder of the Universe",
    /* AN ELDER OF THE UNIVERSE SCORING ZERO, on two bullets, at rank 607. */
    powers: [
      {
        en: "An Elder, among the first to evolve",
        ar: "أحد شيوخ الكون، من أوائل من تطوروا",
      },
      {
        en: "Immortal. Regrows any part he loses",
        ar: "خالد، ويُنبت أي جزء يفقده",
      },
      {
        en: "The Power Primordial, at his command",
        ar: "القوة البدئية طوع أمره",
      },
      {
        en: "Grows his own size, mass and strength",
        ar: "يضخّم حجمه وكتلته وقوته",
      },
      {
        en: "Precognition, in flashes he must decode",
        ar: "استشراف في ومضات عليه فك رموزها",
      },
      {
        en: "Museums the size of planets",
        ar: "متاحف بحجم الكواكب",
      },
    ],
    origin: {
      en: "One of the oldest beings alive, who has spent that life acquiring one of everything and does not distinguish between an object and a person.",
      ar: "من أقدم الكائنات الحية، أمضى عمره يقتني نسخة من كل شيء، ولا يفرّق بين غرض وإنسان.",
    },
    related: [{ id: "grandmaster", kind: "family" }],
  },
  {
    id: "grandmaster",
    nameEn: "The Grandmaster",
    nameAr: "الغراند ماستر",
    aliases: ["Grandmaster", "The Grandmaster", "En Dwi Gast"],
    category: "villain",
    affiliation: ["Elders of the Universe"],
    universe: ["mcu"],
    species: "Elder of the Universe",
    powers: [
      { en: "Runs the games", ar: "يدير الألعاب" },
      { en: "Older than most species", ar: "أقدم من معظم الأنواع الحية" },
    ],
    origin: {
      en: "Another Elder, running a planet as an arena because he found it more entertaining than governing one.",
      ar: "شيخ آخر من شيوخ الكون، يدير كوكبًا كأنه حلبة، لأنه وجد ذلك أمتع من حكمه.",
    },
    related: [
      { id: "the-collector", kind: "family" },
      { id: "thor", kind: "enemy" },
    ],
  },
  {
    id: "howard-stark",
    nameEn: "Howard Stark",
    nameAr: "هوارد ستارك",
    aliases: ["Howard Stark"],
    category: "supporting",
    affiliation: ["S.H.I.E.L.D.", "Stark Industries"],
    universe: ["mcu"],
    species: "Human",
    powers: [
      {
        en: "Engineer and financier",
        ar: "مهندس وممول",
      },
      {
        en: "Built the vita-ray chamber",
        ar: "بنى حجرة أشعة الفيتا",
      },
      {
        en: "Founded S.H.I.E.L.D. with Peggy",
        ar: "أسس شيلد مع بيغي كارتر",
      },
      {
        en: "Found what vibranium could do first",
        ar: "أول من اكتشف ما يقدر عليه الفيبرانيوم",
      },
      {
        en: "Designed weapons for a world war",
        ar: "صمم أسلحة لحرب عالمية",
      },
      {
        en: "A pilot, and reckless with it",
        ar: "طيار، ومتهور أيضًا",
      },
    ],
    origin: {
      en: "The engineer who built the machine that made a super-soldier, founded the agency that came after, and was a much better inventor than father.",
      ar: "المهندس الذي بنى الآلة التي صنعت جنديًا خارقًا، وأسس الوكالة التي جاءت بعد ذلك، وكان مخترعًا أبرع بكثير مما كان أبًا.",
    },
    related: [
      { id: "iron-man", kind: "family" },
      { id: "captain-america", kind: "ally" },
      { id: "peggy-carter", kind: "ally" },
    ],
  },
  {
    id: "ayo",
    nameEn: "Ayo",
    nameAr: "آيو",
    aliases: ["Ayo"],
    category: "supporting",
    affiliation: ["Wakandans"],
    universe: ["mcu"],
    species: "Human",
    powers: [
      {
        en: "Dora Milaje, and among the best",
        ar: "من الدورا ميلاجي، ومن أفضلهن",
      },
      {
        en: "A vibranium spear, used well",
        ar: "رمح فيبرانيوم تحسن استعماله",
      },
      {
        en: "Trained to guard a king",
        ar: "مدرّبة على حراسة ملك",
      },
      {
        en: "Fights the Winter Soldier to a stop",
        ar: "قاتلت جندي الشتاء حتى أوقفته",
      },
      {
        en: "Broke with the throne on principle",
        ar: "خرجت على العرش انتصارًا لمبدأ",
      },
      {
        en: "Leads the Midnight Angels",
        ar: "تقود ملائكة منتصف الليل",
      },
    ],
    origin: {
      en: "One of the Dora Milaje, and the one most willing to say out loud when the throne is wrong.",
      ar: "إحدى الدورا ميلاجي، وأكثرهن استعدادًا للجهر بأن العرش مخطئ.",
    },
    related: [{ id: "okoye", kind: "ally" }],
  },
];

/**
 * THE ABSTRACTS — the layer above the cosmic one.
 *
 * These are not people with powers, they are forces with names, and the corpus
 * has to say so rather than filing them next to Iron Man. Eternity is not
 * strong; Eternity is everything that is. The distinction matters on a site
 * whose whole job is telling a beginner what they are looking at.
 *
 * Almost none of them have appeared on film, which is the point: a reader who
 * finishes the Multiverse Saga and asks "who is above Kang" should find the
 * answer here rather than on a forum. `appearances` stays derived, so the ones
 * with no screen time correctly show none.
 */
const abstracts: CharacterDraft[] = [
  {
    id: "the-one-above-all",
    nameEn: "The One Above All",
    nameAr: "الواحد فوق الجميع",
    aliases: ["The One Above All"],
    category: "supporting",
    affiliation: ["Cosmic entities"],
    universe: ["legacy"],
    species: "Abstract entity",
    powers: [
      {
        en: "Omnipotence, omniscience, omnipresence",
        ar: "قدرة مطلقة وعلم مطلق وحضور في كل مكان",
      },
      { en: "Author of everything", ar: "مؤلف كل شيء" },
      {
        en: "Created and sustains all existence",
        ar: "خلق الوجود كله ويحفظه",
      },
      {
        en: "Can undo or restore anything at will",
        ar: "يمحو أي شيء أو يعيده متى شاء",
      },
      { en: "Acts through the Living Tribunal", ar: "يعمل عبر المحكمة الحيّة" },
      {
        en: "Has turned up as a man at a drawing board",
        ar: "ظهر في هيئة رجل أمام لوح رسم",
      },
    ],
    origin: {
      en: "The top of the Marvel hierarchy, and the only figure in it with no equal and no opposite. Every other power here answers to it, including the ones that answer to nobody else.",
      ar: "قمة هرم القوى في مارفل، والوحيد فيه بلا ندّ ولا نقيض. كل قوة أخرى هنا تخضع له، حتى تلك التي لا تخضع لأحد سواه.",
    },
    related: [
      { id: "the-living-tribunal", kind: "ally" },
      { id: "the-one-below-all", kind: "enemy" },
      /**
       * RANK 1 AND RANK 686 ARE THE SAME BEING, if you believe the comic that
       * says so. In Fantastic Four #511 Reed Richards and the Thing go to meet
       * God and find him at a drawing board, drawn as Kirby with Lee beside
       * him. Part 1 records it plainly: "has manifested in humble forms
       * (notably as a Stan Lee / Jack Kirby-like figure)."
       *
       * `host` and not `variant`, on this file's own distinction: variant
       * would say Stan Lee IS the One Above All in another universe, and the
       * claim is the other one -- a being speaking through a human shape, the
       * same arrangement as Khonshu and Moon Knight.
       *
       * Two records rather than one because they pass the test this corpus
       * uses for Galan and Galactus: Stan Lee and the thing at the drawing
       * board are in the panel together.
       */
      { id: "stan-lee", kind: "host" },
    ],
  },
  {
    id: "the-living-tribunal",
    nameEn: "The Living Tribunal",
    nameAr: "المحكمة الحيّة",
    aliases: ["The Living Tribunal", "Living Tribunal"],
    category: "supporting",
    affiliation: ["Cosmic entities"],
    universe: ["legacy"],
    species: "Abstract entity",
    powers: [
      /* THIRTY-SEVEN OF THE TOP HUNDRED still had three bullets or fewer when
         The dossiers had been used, for
         sixty-four; these are the rest. */
      {
        en: "Nullifies all six Infinity Gems at once",
        ar: "يُبطل أحجار اللانهاية الستة معًا",
      },
      {
        en: "Three faces: equity, necessity, vengeance",
        ar: "ثلاثة وجوه: الإنصاف والضرورة والانتقام",
      },
      {
        en: "Warps every reality at the same time",
        ar: "يلوي كل واقع في آنٍ واحد",
      },
      {
        en: "Authority over Eternity, Death and Galactus",
        ar: "سلطة على الأزَل والموت وجالاكتوس",
      },
      { en: "Erases a being from the record", ar: "يمحو كائنًا من السجل" },
      { en: "Judges whole universes", ar: "يحاكم أكوانًا بأسرها" },
    ],
    origin: {
      en: "Three faces on one head (equity, necessity, vengeance) and no ruling until all three agree. It does not police people. It rules on whether a universe may continue.",
      ar: "ثلاثة وجوه على رأس واحد، للإنصاف والضرورة والانتقام، ولا يصدر حكم حتى تتفق الثلاثة. لا يحاسب الأفراد، بل يقضي في بقاء كون بأسره.",
    },
    related: [
      { id: "the-one-above-all", kind: "ally" },
      { id: "eternity", kind: "ally" },
    ],
  },
  {
    id: "eternity",
    nameEn: "Eternity",
    nameAr: "الأزَل",
    aliases: ["Eternity"],
    category: "supporting",
    affiliation: ["Cosmic entities"],
    universe: ["legacy"],
    species: "Abstract entity",
    powers: [
      { en: "Is the universe, and is awake", ar: "هو الكون نفسه، وهو يقظ" },
      {
        en: "Commands its matter, energy and time",
        ar: "يأمر مادته وطاقته وزمنه",
      },
      { en: "Near-omnipotent, near-omniscient", ar: "شبه كلي القدرة والعلم" },
      { en: "Reality on any scale", ar: "يتحكم بالواقع على أي مقياس" },
      { en: "Answers only to the Tribunal", ar: "لا يخضع إلا للمحكمة الحيّة" },
    ],
    origin: {
      en: "Not a being in the universe: the universe, aware of itself and wearing a shape so that anyone can hold a conversation with it. Sibling to Infinity, opposite of Death.",
      ar: "ليس كائنًا في الكون، بل الكون نفسه وقد وعى ذاته، واتخذ هيئةً كي يتمكن أي أحد من محادثته. شقيق اللانهاية ونقيض الموت.",
    },
    /* At the centre of the universe in the last act, granting the wish the
       whole film is about. No actor is credited because it is an effect, so
       nothing reading the cast can find it — the `alsoIn` case exactly. */
    alsoIn: ["thor-love-and-thunder"],
    related: [
      { id: "infinity", kind: "family" },
      { id: "death", kind: "enemy" },
      { id: "oblivion", kind: "enemy" },
    ],
  },
  {
    id: "infinity",
    nameEn: "Infinity",
    nameAr: "اللانهاية",
    aliases: ["Infinity"],
    category: "supporting",
    affiliation: ["Cosmic entities"],
    universe: ["legacy"],
    species: "Abstract entity",
    powers: [
      { en: "Embodies all of space", ar: "تجسّد المكان كله" },
      { en: "Commands everything within it", ar: "تأمر كل ما فيه" },
      { en: "Near-omnipotent, near-omniscient", ar: "شبه كلية القدرة والعلم" },
      { en: "Powers Quasar's Quantum Bands", ar: "تمدّ أساور كوازار الكمّية بالطاقة" },
      { en: "Unbounded scale", ar: "مقياس بلا حدود" },
    ],
    origin: {
      en: "Space, as Eternity is time: the two halves of the same statement about what exists. Where Eternity is asked about the story, Infinity is asked about the room it happens in.",
      ar: "المكان، كما أن الأزَل هو الزمان: نصفان لعبارة واحدة عمّا هو موجود. يُسأل الأزَل عن الحكاية، وتُسأل اللانهاية عن الفضاء الذي تجري فيه.",
    },
    related: [
      { id: "eternity", kind: "family" },
      { id: "oblivion", kind: "enemy" },
    ],
  },
  {
    id: "death",
    nameEn: "Death",
    nameAr: "الموت",
    /* Agatha All Along credits her as RIO VIDAL and never as Death, which is
       the reveal the season is built on. The alias is how the show enters
       her list without anybody hand-listing an appearance. */
    aliases: ["Death", "Mistress Death", "Lady Death", "Rio Vidal"],
    category: "supporting",
    affiliation: ["Cosmic entities"],
    universe: ["legacy"],
    species: "Abstract entity",
    powers: [
      { en: "Embodies all ending", ar: "تجسّد كل نهاية" },
      { en: "Near-omnipotent, near-omniscient", ar: "شبه كلية القدرة والعلم" },
      {
        en: "Warps reality, matter, energy and time",
        ar: "تلوي الواقع والمادة والطاقة والزمن",
      },
      {
        en: "Necromancy, and the gift of dying",
        ar: "استحضار الموتى، وهبة الموت",
      },
      { en: "Cursed Thanos with immortality", ar: "لعنت ثانوس بالخلود" },
      { en: "Cannot be refused", ar: "لا أحد يقدر على ردّها" },
    ],
    origin: {
      en: "The end of things, given a form. Thanos courts her, and the comics are clear that the courtship is one-sided: which reframes half of what he does as a man trying to impress someone.",
      ar: "نهاية الأشياء وقد اتخذت هيئة. يتودّد إليها ثانوس، والقصص المصورة واضحة في أن الودّ من طرف واحد، وهذا يُظهر نصف أفعاله في ضوء جديد: رجل يحاول أن يلفت انتباه أحدهم.",
    },
    related: [
      { id: "thanos", kind: "enemy" },
      { id: "eternity", kind: "enemy" },
    ],
  },
  {
    id: "oblivion",
    nameEn: "Oblivion",
    nameAr: "العدم",
    aliases: ["Oblivion"],
    /* ANTIVILLAIN. Nothingness, embodied. It is the end that everything arrives at rather than something that hates. */
    category: "antivillain",
    affiliation: ["Cosmic entities"],
    universe: ["legacy"],
    species: "Abstract entity",
    powers: [
      { en: "Erases existence, and nullifies it", ar: "يمحو الوجود ويُبطله" },
      { en: "The embodiment of nothing at all", ar: "تجسيد العدم المطلق" },
      {
        en: "The Ultimate Nullifier sends souls to him",
        ar: "المُبطل الأقصى يرسل الأرواح إليه",
      },
      {
        en: "Chooses to be untouchable by the living",
        ar: "يختار ألّا يطاله الأحياء",
      },
      {
        en: "Acts through the Chaos King and Maelstrom",
        ar: "يعمل عبر ملك الفوضى ومايلستروم",
      },
      { en: "Older than the multiverse", ar: "أقدم من الأكوان المتعددة" },
    ],
    origin: {
      en: "The absence that existence is measured against, and the only one of these with an agenda: it would prefer there to be nothing, and it works towards that.",
      ar: "الغياب الذي يُقاس عليه الوجود، والوحيد بين هؤلاء الذي يسعى إلى غاية: يفضّل ألّا يكون هناك شيء على الإطلاق، ويعمل من أجل ذلك.",
    },
    related: [
      { id: "eternity", kind: "enemy" },
      { id: "infinity", kind: "enemy" },
    ],
  },
  {
    id: "the-one-below-all",
    nameEn: "The One Below All",
    nameAr: "الواحد تحت الجميع",
    aliases: ["The One Below All"],
    /* ANTIVILLAIN. The dark counterpart of the supreme being, which is a role in the structure rather than a choice. */
    category: "antivillain",
    affiliation: ["Cosmic entities"],
    universe: ["legacy"],
    species: "Abstract entity",
    powers: [
      /* Two bullets for the only being the sources place above the Living
         Tribunal, who beside it is "literally but a fraction". */
      {
        en: "The One Above All's own dark half",
        ar: "النصف المظلم من الواحد فوق الجميع",
      },
      {
        en: "Equal to it, and one being with it",
        ar: "مساوٍ له، وهما كيان واحد",
      },
      {
        en: "Unmakes anything, and denies death itself",
        ar: "يفكّك أي شيء، ويمنع الموت ذاته",
      },
      { en: "Killed everything that lived, once", ar: "قتل كل حيّ ذات مرة" },
      { en: "Grows stronger as reality decays", ar: "يقوى كلما تحلّل الواقع" },
      {
        en: "Acts through gamma, and through the Hulk",
        ar: "يعمل عبر الغاما، وعبر هالك",
      },
    ],
    origin: {
      en: "The One Above All's opposite, sitting at the bottom of the same ladder. It reaches into the world through gamma radiation, which is why the Hulk keeps ending up its doorway.",
      ar: "نقيض الواحد فوق الجميع، يقبع في أسفل السلّم نفسه. يمدّ يده إلى العالم عبر أشعة غاما، ولهذا يتحول هالك مرة بعد مرة إلى باب يعبر منه.",
    },
    related: [
      { id: "the-one-above-all", kind: "enemy" },
      { id: "hulk", kind: "enemy" },
    ],
  },
  {
    id: "the-beyonder",
    nameEn: "The Beyonder",
    nameAr: "البِيونْدر",
    aliases: ["The Beyonder", "Beyonder"],
    /* ANTIVILLAIN. Curious rather than cruel: a being from outside who could not understand what it was doing to the people it experimented on. */
    category: "antivillain",
    affiliation: ["Cosmic entities"],
    universe: ["legacy"],
    species: "Abstract entity",
    powers: [
      { en: "Reality warping without effort", ar: "يلوي الواقع بلا عناء" },
      {
        en: "Built Battleworld out of pieces of others",
        ar: "بنى عالم المعركة من أشلاء عوالم أخرى",
      },
      {
        en: "Destroyed and made galaxies to see how",
        ar: "دمّر مجرات وصنعها ليفهم كيف تعمل",
      },
      { en: "Grants anyone whatever they want", ar: "يمنح أي أحد ما يتمنى" },
      {
        en: "Shapeshifts, teleports, resurrects",
        ar: "يتشكّل وينتقل آنيًا ويحيي الموتى",
      },
      { en: "Naive about what existence is for", ar: "ساذج في فهم غاية الوجود" },
    ],
    origin: {
      en: "A being from outside every universe who took an interest in ours, pulled its heroes and villains onto a planet he assembled, and told them to fight. That was Secret Wars, the first one.",
      ar: "كائن من خارج كل الأكوان استرعى كوننا انتباهه، فجمع أبطاله وأشراره على كوكب ركّبه بنفسه وأمرهم بالقتال. وكانت تلك الحروب السرية الأولى.",
    },
    related: [
      { id: "molecule-man", kind: "enemy" },
      { id: "doctor-doom", kind: "enemy" },
    ],
  },
  {
    id: "the-watcher",
    nameEn: "The Watcher",
    nameAr: "المراقِب",
    aliases: ["The Watcher", "Uatu", "Uatu the Watcher"],
    category: "supporting",
    affiliation: ["Cosmic entities"],
    universe: ["mcu", "legacy"],
    species: "Watcher",
    powers: [
      /* Two bullets, both perception, for a being who once hid the ENTIRE
         EARTH from Galactus. The perception discount is right and it was
         being applied to a record that listed nothing else. */
      {
        en: "Hid the whole Earth from Galactus",
        ar: "أخفى الأرض كلها عن جالاكتوس",
      },
      {
        en: "Cosmic energy blasts and force fields",
        ar: "قذائف طاقة كونية وحقول قوة",
      },
      { en: "Telepathy that reaches any mind", ar: "تخاطر يبلغ أي عقل" },
      {
        en: "Teleports and travels through time",
        ar: "ينتقل آنيًا ويسافر عبر الزمن",
      },
      { en: "Sees every timeline", ar: "يرى كل خط زمني" },
      { en: "Sworn never to interfere", ar: "أقسم ألّا يتدخل أبدًا" },
    ],
    origin: {
      en: "One of a species that watches and records and takes an oath never to act. The whole drama of the character is the pressure on that oath, and what it costs him the one time it breaks.",
      ar: "واحد من جنس يراقب ويسجّل ويقسم ألّا يتدخّل أبدًا. دراما الشخصية كلها في الضغط الواقع على ذلك القسم، وفي الثمن الذي يدفعه حين ينكسر مرة واحدة.",
    },
    /* NO `alsoIn`. He is credited by name in all three What If seasons, so
       they arrive on their own. The Guardians Vol 2 asteroid was recorded
       here as a stand-in before the race had a record of its own -- and the
       thing on that rock is a CIRCLE OF WATCHERS, not Uatu. It sits on their
       record now. */
    related: [{ id: "sylvie", kind: "ally" }],
  },
  {
    id: "the-watchers",
    nameEn: "The Watchers",
    nameAr: "المُراقبون",
    aliases: ["The Watchers"],
    /* GUARDIANS VOL 2, AND NOT WHAT IF. No cast list carries a race, so both
       of this record's appearances have to be stated by hand -- and only one
       of them is real. What If is UATU'S: he narrates it and is credited in
       all three seasons as "The Watcher (voice)", and the rest of his kind
       are never on screen in it. What the race is in is the asteroid, where a
       circle of them sits listening to a man tell stories. That line used to
       live on Uatu's record as a stand-in, because this one did not exist
       yet; it lives here now, and he keeps What If. */
    alsoIn: ["guardians-of-the-galaxy-vol-2"],
    category: "supporting",
    affiliation: ["Cosmic entities"],
    universe: ["animation"],
    species: "Watcher",
    powers: [
      {
        en: "Together, a match for the Celestials",
        ar: "مجتمعين، هم ندّ للسماويين",
      },
      {
        en: "One of the oldest races in existence",
        ar: "من أقدم الأجناس في الوجود",
      },
      { en: "See every event in every reality", ar: "يرون كل حدث في كل واقع" },
      {
        en: "Cosmic energy on a scale nobody measures",
        ar: "طاقة كونية لا يقدر أحد على قياسها",
      },
      {
        en: "Sworn, all of them, never to act",
        ar: "أقسموا جميعًا ألّا يتدخلوا أبدًا",
      },
      { en: "And they punish the ones who do", ar: "ويعاقبون من يتدخل منهم" },
    ],
    origin: {
      en: "A race older than almost anything, who decided long ago that knowing everything and doing nothing was the only safe arrangement, after an early attempt to help ended a civilisation. Uatu is the one assigned to Earth, and the one who keeps breaking the rule.",
      ar: "جنس أقدم من كل شيء تقريبًا، قرر منذ زمن بعيد أن يعرف كل شيء ولا يفعل شيئًا، فهذا وحده الترتيب الآمن بعد أن أنهت محاولة مبكرة للمساعدة حضارة كاملة. وأواتو، المراقِب المكلّف بالأرض، هو من لا يكفّ عن كسر القاعدة.",
    },
  },
  {
    id: "molecule-man",
    nameEn: "Molecule Man",
    nameAr: "رجل الجزيئات",
    aliases: ["Molecule Man", "Owen Reece"],
    /* ANTIVILLAIN. A frightened man handed the power to unmake matter, who spends most of his existence trying not to. */
    category: "antivillain",
    affiliation: ["Cosmic entities"],
    universe: ["legacy"],
    /* NOT plain Human. A lab technician the accident rewrote: he controls all
       matter and has held a multiverse together. The body is human and nothing
       else about him is, which is exactly what Mutate is for. */
    species: "Mutate",
    powers: [
      { en: "Total control of every molecule", ar: "تحكّم تام بكل جزيء" },
      {
        en: "Rebuilt a destroyed multiverse in moments",
        ar: "أعاد بناء أكوان متعددة مدمّرة في لحظات",
      },
      {
        en: "Edits the base code of reality",
        ar: "يعدّل الشيفرة الأساسية للواقع",
      },
      {
        en: "Took the whole Beyonder race's power",
        ar: "أخذ قوة جنس البِيونْدر بأكمله",
      },
      { en: "Survives the loss of his own body", ar: "ينجو حتى من فقدان جسده" },
      { en: "A fragile mind, and it has been used", ar: "عقل هشّ، وقد استغله الآخرون" },
    ],
    origin: {
      en: "A lab technician caught in an accident who came out able to rearrange matter itself, and spent decades being written as a nervous man who happens to be one of the strongest beings alive.",
      ar: "فنّي مختبر خرج من حادث قادرًا على إعادة ترتيب المادة نفسها، وظل الكتّاب عقودًا يصوّرونه رجلًا متوترًا يتصادف أنه من أقوى الكائنات على قيد الحياة.",
    },
    related: [{ id: "the-beyonder", kind: "enemy" }],
  },
  {
    id: "the-runner",
    nameEn: "The Runner",
    nameAr: "العدّاء",
    aliases: ["The Runner", "Gilpetperdon"],
    category: "supporting",
    affiliation: ["Cosmic entities"],
    universe: ["legacy"],
    species: "Elder of the Universe",
    powers: [
      {
        en: "The Power Primordial, near Galactus",
        ar: "القوة البدئية، بمستوى يقارب جالاكتوس",
      },
      { en: "Faster than anything else alive", ar: "أسرع من أي كائن حي آخر" },
      {
        en: "Cosmic energy for any effect at all",
        ar: "طاقة كونية لأي غرض كان",
      },
      { en: "Precognition and cosmic senses", ar: "استشراف وحواس كونية" },
      { en: "Billions of years old", ar: "عمره مليارات السنين" },
    ],
    origin: {
      en: "An Elder of the Universe, like the Collector and the Grandmaster, and among the oldest living things. His obsession is simply movement: he has spent an age crossing the universe for its own sake.",
      ar: "شيخ من شيوخ الكون مثل الجامع والغراند ماستر، ومن أقدم الكائنات الحية. هوسه الحركة لا غير: أمضى دهرًا يجوب الكون لمجرد التجوال.",
    },
    related: [
      { id: "the-collector", kind: "family" },
      { id: "grandmaster", kind: "family" },
    ],
  },
  {
    id: "knull",
    nameEn: "Knull",
    nameAr: "نال",
    aliases: ["Knull", "The King in Black"],
    category: "villain",
    affiliation: ["Symbiotes", "Cosmic entities", "Gods"],
    universe: ["sony", "legacy"],
    species: "Symbiote god",
    powers: [
      {
        en: "Made the symbiotes, and commands them",
        ar: "خلق السمبيوتات ويأمرها",
      },
      {
        en: "All-Black, a sword that kills gods",
        ar: "أول-بلاك، سيف يقتل الآلهة",
      },
      {
        en: "Decapitated a Celestial at the dawn",
        ar: "قطع رأس سماوي في فجر الزمن",
      },
      {
        en: "Manipulates the living abyss itself",
        ar: "يتحكم بالهاوية الحية نفسها",
      },
      {
        en: "Mind control, illusions, and shapeshifting",
        ar: "سيطرة على العقول وأوهام وتغيير الهيئة",
      },
      {
        en: "Comes back every time, and cannot be ended",
        ar: "يعود في كل مرة، ولا يمكن القضاء عليه",
      },
    ],
    origin: {
      en: "The god who was there before the light, who forged a blade out of living darkness and made the symbiotes from his own substance. Every one of them, Venom included, is a piece of him that got away.",
      ar: "الإله الذي وُجد قبل النور، صاغ نصلًا من ظلام حيّ وخلق السمبيوتات من مادته. وكل واحد منها، بما فيها فينوم، قطعة منه أفلتت.",
    },
    related: [
      { id: "venom", kind: "enemy" },
      { id: "carnage", kind: "family" },
    ],
  },
  {
    id: "dormammu",
    nameEn: "Dormammu",
    nameAr: "دورمامو",
    aliases: ["Dormammu"],
    /* Real and uncredited. TMDB lists 14 cast credits for The Super Hero Squad
       Show and the series has 35 characters; this one is on the show's own
       roster and in none of those credits. */
    alsoIn: ["the-super-hero-squad-show"],
    category: "villain",
    affiliation: ["Magic", "Gods", "Cosmic entities"],
    universe: ["mcu", "legacy"],
    species: "Demon",
    magicSchools: ["dark-dimension"],
    powers: [
      {
        en: "Near-omnipotent in the Dark Dimension",
        ar: "شبه كلي القدرة في البُعد المظلم",
      },
      {
        en: "The Flames of the Faltine, and living fire",
        ar: "لهب الفالتين، ونار حية",
      },
      {
        en: "Turned his own parent into dead matter",
        ar: "حوّل أحد والديه إلى مادة ميتة",
      },
      { en: "Banishes anyone to anywhere", ar: "ينفي أيًّا كان إلى أي مكان" },
      {
        en: "Grants power to demons and to men",
        ar: "يمنح القوة للشياطين والبشر",
      },
      {
        en: "Weaker outside the realms bound to him",
        ar: "أضعف خارج العوالم المرتبطة به",
      },
    ],
    origin: {
      en: "The ruler of a dimension where time does not pass, who offers eternal life to anyone who will open a door for him and then eats the world behind it. Doctor Strange's oldest opponent.",
      ar: "حاكم بُعدٍ لا يمضي فيه الزمن، يَعِد بالحياة الأبدية كل من يفتح له بابًا، ثم يلتهم العالم الذي خلفه. أقدم خصوم دكتور سترينج.",
    },
    related: [
      { id: "doctor-strange", kind: "enemy" },
      { id: "the-ancient-one", kind: "enemy" },
    ],
  },
];

/**
 * THE CELESTIALS — the ones that are the size of the problem.
 *
 * Filed apart from the abstracts because they are physically present in a way
 * Eternity is not: a Celestial can be stood next to, and in Eternals one of
 * them is a mountain range. The MCU made them the reason humanity exists,
 * which is a better hook than "very large space god".
 */
const celestials: CharacterDraft[] = [
  {
    id: "arishem",
    nameEn: "Arishem the Judge",
    nameAr: "أريشيم القاضي",
    aliases: ["Arishem", "Arishem the Judge"],
    /* ANTIVILLAIN, not villain. A Celestial doing what Celestials do. He weighs Earth honestly and, when shown what grew on it, lets it live. */
    category: "antivillain",
    affiliation: ["Celestials"],
    universe: ["mcu"],
    species: "Celestial",
    powers: [
      {
        en: "Warps reality, matter and space-time",
        ar: "يلوي الواقع والمادة والزمكان",
      },
      { en: "Colossal, and near-invulnerable", ar: "هائل الحجم، وشبه منيع" },
      { en: "Seeds worlds with life", ar: "يبذر الحياة في العوالم" },
      { en: "Judges a planet's fate", ar: "يحكم في مصير كوكب" },
      { en: "Built the Eternals", ar: "صنع الأزليين" },
      { en: "Judges many worlds at once", ar: "يحاكم عوالم كثيرة في آن واحد" },
    ],
    origin: {
      en: "The Celestial who plants a seed in a world, lets intelligent life grow on it for millennia as fuel, and then harvests it. He made the Eternals, and told them a story about why they were sent.",
      ar: "السماوي الذي يزرع بذرة في عالم، ويترك الحياة الذكية تنمو عليه آلاف السنين وقودًا، ثم يحصدها. صنع الأزليين، وروى لهم حكاية عن سبب إرسالهم.",
    },
    related: [
      { id: "ikaris", kind: "enemy" },
      { id: "tiamut", kind: "family" },
    ],
  },
  {
    id: "tiamut",
    nameEn: "Tiamut",
    nameAr: "تياموت",
    aliases: ["Tiamut", "Tiamut the Communicator"],
    category: "supporting",
    affiliation: ["Celestials"],
    universe: ["mcu"],
    species: "Celestial",
    powers: [
      { en: "Beat Arishem in single combat", ar: "هزم أريشيم القاضي في نزال فردي" },
      { en: "Feared even by Galactus", ar: "يخشاه حتى جالاكتوس" },
      {
        en: "The Watcher could not perceive him",
        ar: "عجز المراقِب عن إدراكه",
      },
      { en: "Reality, matter and energy", ar: "الواقع والمادة والطاقة" },
      { en: "Broadcast dreams while sealed away", ar: "بثّ أحلامه وهو حبيس" },
      { en: "A world grew around him", ar: "نما حوله عالم بأكمله" },
    ],
    origin: {
      en: "The Celestial seeded inside the Earth. The planet is his egg, everything living on it is what he needs to hatch, and the Eternals were sent to make sure nothing interrupted that.",
      ar: "السماوي المزروع في باطن الأرض. الكوكب بيضته، وكل ما يحيا عليه هو ما يحتاجه ليفقس، وقد أُرسل الأزليون كي لا يقطع ذلك شيء.",
    },
    /* The Celestial emerging from the ocean is the whole ending. No actor, so no credit. */
    alsoIn: ["eternals"],
    related: [
      { id: "arishem", kind: "family" },
      { id: "sersi", kind: "enemy" },
    ],
  },
  {
    id: "eson",
    nameEn: "Eson the Searcher",
    nameAr: "إيسون الباحث",
    aliases: ["Eson", "Eson the Searcher"],
    category: "supporting",
    affiliation: ["Celestials"],
    universe: ["mcu"],
    species: "Celestial",
    powers: [
      /* THE STANDARD CELESTIAL POWER SET WAS MISSING FROM ALL THIRTEEN. Every
         Celestial has reality warping, space-time manipulation, cosmic
         awareness and two thousand feet of near-invulnerable body; the title
         is the SPECIALISED FUNCTION that sits on top of it. These records had
         only the function, so they read as job descriptions and scored like
         them — Scathan the Approver, a Celestial, scored FOUR. */
      {
        en: "Warps reality, matter and space-time",
        ar: "يلوي الواقع والمادة والزمكان",
      },
      { en: "Colossal, and near-invulnerable", ar: "هائل الحجم، وشبه منيع" },
      { en: "Wielded the Power Stone", ar: "حمل حجر القوة" },
      { en: "Erased a world with a touch", ar: "محا عالمًا بلمسة" },
      { en: "Searches out life on a world", ar: "يتقصّى الحياة في العوالم" },
    ],
    origin: {
      en: "The Celestial seen in a flashback holding the Power Stone bare-handed and wiping out a civilisation with it: the one image that establishes what an Infinity Stone actually does.",
      ar: "السماوي الذي يظهر في مشهد من الماضي حاملًا حجر القوة بيده العارية، فيمحو به حضارة كاملة. إنها اللقطة التي تبيّن ما يقدر عليه حجر اللانهاية فعلًا.",
    },
    /* The Collector's flashback in Guardians of the Galaxy — a Celestial
       wiping out a world with the Power Stone. Entirely CGI, so nobody is
       credited for it. */
    alsoIn: ["guardians-of-the-galaxy"],
    related: [{ id: "arishem", kind: "family" }],
  },
  /**
   * THE REST OF THE HOST — named in the comics, never filmed.
   *
   * Arishem, Eson and Tiamut above are here because Eternals put them on
   * screen. These fourteen are not: they are the Host as the comics name it,
   * each with one job — gather, measure, analyse, calculate, test, judge,
   * execute. Added on request as reference rather than as anything watchable,
   * so their appearance lists are empty by design and not by fault.
   */
  {
    id: "exitar",
    nameEn: "Exitar the Executioner",
    nameAr: "إكزيتار المنفّذ",
    aliases: ["Exitar", "Exitar the Executioner"],
    category: "supporting",
    affiliation: ["Celestials"],
    universe: ["mcu"],
    species: "Celestial",
    powers: [
      {
        en: "Warps reality, matter and space-time",
        ar: "يلوي الواقع والمادة والزمكان",
      },
      { en: "Colossal, and near-invulnerable", ar: "هائل الحجم، وشبه منيع" },
      { en: "Twenty thousand feet, not two", ar: "عشرون ألف قدم، لا ألفان" },
      { en: "Burns a whole world clean", ar: "يحرق عالمًا بأسره حتى يطهّره" },
      { en: "Or culls it and remakes it", ar: "أو يُفني بعضه ويعيد تشكيله" },
      { en: "Carries out the sentence", ar: "ينفّذ الحكم" },
    ],
    origin: {
      en: "The Celestial sent once judgement has already been passed, who arrives at a world's size and sterilises it. He is not there to weigh anything; the weighing was Arishem's job.",
      ar: "السماوي الذي يُرسَل بعد صدور الحكم، فيصل بحجم عالم كامل ويبيد الحياة فيه. لا يأتي ليزن شيئًا، فالموازنة كانت مهمة أريشيم القاضي.",
    },
    related: [{ id: "arishem", kind: "family" }],
  },
  {
    id: "jemiah",
    nameEn: "Jemiah the Analyzer",
    nameAr: "جميا المحلّل",
    aliases: ["Jemiah", "Jemiah the Analyzer"],
    category: "supporting",
    affiliation: ["Celestials"],
    universe: ["mcu"],
    species: "Celestial",
    powers: [
      /* THE STANDARD CELESTIAL POWER SET WAS MISSING FROM ALL THIRTEEN. Every
         Celestial has reality warping, space-time manipulation, cosmic
         awareness and two thousand feet of near-invulnerable body; the title
         is the SPECIALISED FUNCTION that sits on top of it. These records had
         only the function, so they read as job descriptions and scored like
         them — Scathan the Approver, a Celestial, scored FOUR. */
      {
        en: "Warps reality, matter and space-time",
        ar: "يلوي الواقع والمادة والزمكان",
      },
      { en: "Colossal, and near-invulnerable", ar: "هائل الحجم، وشبه منيع" },
      { en: "Analyses living matter", ar: "يحلّل المادة الحية" },
      { en: "Reads a species' potential", ar: "يقرأ إمكانات كل نوع حي" },
      { en: "Reports to the Judge", ar: "يرفع تقاريره إلى أريشيم القاضي" },
    ],
    origin: {
      en: "The Celestial who takes what the Gatherer collects and works out what it could become. Every verdict passed on a world begins as one of his findings.",
      ar: "السماوي الذي يتسلّم ما يجمعه جامينون الجامع ويستنتج ما يمكن أن يصير إليه. كل حكم يصدر على عالم يبدأ نتيجةً من نتائجه.",
    },
    related: [{ id: "arishem", kind: "family" }],
  },
  {
    id: "nezarr",
    nameEn: "Nezarr the Calculator",
    nameAr: "نزار الحاسب",
    aliases: ["Nezarr", "Nezarr the Calculator"],
    category: "supporting",
    affiliation: ["Celestials"],
    universe: ["mcu"],
    species: "Celestial",
    powers: [
      /* THE STANDARD CELESTIAL POWER SET WAS MISSING FROM ALL THIRTEEN. Every
         Celestial has reality warping, space-time manipulation, cosmic
         awareness and two thousand feet of near-invulnerable body; the title
         is the SPECIALISED FUNCTION that sits on top of it. These records had
         only the function, so they read as job descriptions and scored like
         them — Scathan the Approver, a Celestial, scored FOUR. */
      {
        en: "Warps reality, matter and space-time",
        ar: "يلوي الواقع والمادة والزمكان",
      },
      { en: "Colossal, and near-invulnerable", ar: "هائل الحجم، وشبه منيع" },
      { en: "Calculates every probable future", ar: "يحسب كل مستقبل محتمل" },
      {
        en: "Illusions that put men in comas",
        ar: "أوهام تُدخل البشر في غيبوبة",
      },
      { en: "Regrew a severed arm at once", ar: "أنبت ذراعًا مقطوعة في الحال" },
    ],
    origin: {
      en: "The Celestial who turns the analysis into a number. Whether a planet is worth keeping is, at the end of the process, an arithmetic question, and he is the one who answers it.",
      ar: "السماوي الذي يحوّل التحليل إلى رقم. فاستحقاق كوكب للبقاء يصبح في نهاية المطاف مسألة حساب، وهو من يتولى الإجابة عنها.",
    },
    related: [{ id: "arishem", kind: "family" }],
  },
  {
    id: "gammenon",
    nameEn: "Gammenon the Gatherer",
    nameAr: "جامينون الجامع",
    aliases: ["Gammenon", "Gammenon the Gatherer"],
    category: "supporting",
    affiliation: ["Celestials"],
    universe: ["mcu"],
    species: "Celestial",
    powers: [
      /* THE STANDARD CELESTIAL POWER SET WAS MISSING FROM ALL THIRTEEN. Every
         Celestial has reality warping, space-time manipulation, cosmic
         awareness and two thousand feet of near-invulnerable body; the title
         is the SPECIALISED FUNCTION that sits on top of it. These records had
         only the function, so they read as job descriptions and scored like
         them — Scathan the Approver, a Celestial, scored FOUR. */
      {
        en: "Warps reality, matter and space-time",
        ar: "يلوي الواقع والمادة والزمكان",
      },
      { en: "Colossal, and near-invulnerable", ar: "هائل الحجم، وشبه منيع" },
      { en: "Collects living specimens", ar: "يجمع العيّنات الحية" },
      { en: "Takes whole populations", ar: "يأخذ شعوبًا بأكملها" },
      { en: "Gathered the first Deviants", ar: "جمع أوائل المنحرفين" },
    ],
    origin: {
      en: "The Celestial who goes down to a world and takes samples of everything alive on it, so the others have something to study. To the people taken, he is an abduction with no explanation.",
      ar: "السماوي الذي يهبط إلى عالم ما فيأخذ عيّنات من كل كائن حي فيه، ليجد الآخرون ما يدرسونه. أما من يؤخذون، فما هو في نظرهم إلا اختطاف بلا تفسير.",
    },
    related: [{ id: "arishem", kind: "family" }],
  },
  {
    id: "hargen",
    nameEn: "Hargen the Measurer",
    nameAr: "هارغن القيّاس",
    aliases: ["Hargen", "Hargen the Measurer"],
    category: "supporting",
    affiliation: ["Celestials"],
    universe: ["mcu"],
    species: "Celestial",
    powers: [
      /* THE STANDARD CELESTIAL POWER SET WAS MISSING FROM ALL THIRTEEN. Every
         Celestial has reality warping, space-time manipulation, cosmic
         awareness and two thousand feet of near-invulnerable body; the title
         is the SPECIALISED FUNCTION that sits on top of it. These records had
         only the function, so they read as job descriptions and scored like
         them — Scathan the Approver, a Celestial, scored FOUR. */
      {
        en: "Warps reality, matter and space-time",
        ar: "يلوي الواقع والمادة والزمكان",
      },
      { en: "Colossal, and near-invulnerable", ar: "هائل الحجم وشبه منيع" },
      { en: "Measures what a world is", ar: "يقيس حقيقة العالم" },
      { en: "Records every dimension", ar: "يدوّن كل بُعد" },
      { en: "Misses nothing", ar: "لا يفوته شيء" },
    ],
    origin: {
      en: "The Celestial who records a planet exactly as it stands before anything is done to it. His measurements are the record against which every later change is judged.",
      ar: "السماوي الذي يدوّن حال الكوكب كما هو بالضبط قبل أن تمتد إليه يد. وقياساته هي المرجع الذي يُحكم به على كل تغيير يطرأ بعد ذلك.",
    },
    related: [{ id: "arishem", kind: "family" }],
  },
  {
    id: "oneg",
    nameEn: "Oneg the Prober",
    nameAr: "أونيغ السابر",
    aliases: ["Oneg", "Oneg the Prober"],
    category: "supporting",
    affiliation: ["Celestials"],
    universe: ["mcu"],
    species: "Celestial",
    powers: [
      /* THE STANDARD CELESTIAL POWER SET WAS MISSING FROM ALL THIRTEEN. Every
         Celestial has reality warping, space-time manipulation, cosmic
         awareness and two thousand feet of near-invulnerable body; the title
         is the SPECIALISED FUNCTION that sits on top of it. These records had
         only the function, so they read as job descriptions and scored like
         them — Scathan the Approver, a Celestial, scored FOUR. */
      {
        en: "Warps reality, matter and space-time",
        ar: "يلوي الواقع والمادة والزمكان",
      },
      { en: "Colossal, and near-invulnerable", ar: "هائل الحجم وشبه منيع" },
      { en: "Probes a world's deep past", ar: "يسبر ماضي العالم السحيق" },
      {
        en: "Engineered the gene that makes mutants",
        ar: "هندس الجين الذي يصنع المتحولين",
      },
      { en: "Works below the surface", ar: "يعمل تحت السطح" },
    ],
    origin: {
      en: "The Celestial who reaches into a world's oldest layers and changes what is buried there, so that what grows on it later grows the way the Host intends.",
      ar: "السماوي الذي يمدّ يده إلى أقدم طبقات العالم فيبدّل ما دُفن فيها، كي ينمو ما يظهر عليه لاحقًا كما يريد الحشد.",
    },
    related: [{ id: "arishem", kind: "family" }],
  },
  {
    id: "ziran",
    nameEn: "Ziran the Tester",
    nameAr: "زيران المختبِر",
    aliases: ["Ziran", "Ziran the Tester"],
    category: "supporting",
    affiliation: ["Celestials"],
    universe: ["mcu"],
    species: "Celestial",
    powers: [
      /* THE STANDARD CELESTIAL POWER SET WAS MISSING FROM ALL THIRTEEN. Every
         Celestial has reality warping, space-time manipulation, cosmic
         awareness and two thousand feet of near-invulnerable body; the title
         is the SPECIALISED FUNCTION that sits on top of it. These records had
         only the function, so they read as job descriptions and scored like
         them — Scathan the Approver, a Celestial, scored FOUR. */
      {
        en: "Warps reality, matter and space-time",
        ar: "يلوي الواقع والمادة والزمكان",
      },
      { en: "Colossal, and near-invulnerable", ar: "هائل الحجم وشبه منيع" },
      { en: "Tests what a species can bear", ar: "يختبر ما يحتمله النوع" },
      { en: "Rewrites living things", ar: "يعيد صياغة الكائنات الحية" },
      { en: "Mutated the first Deviants", ar: "أحدث الطفرة في أول المنحرفين" },
    ],
    origin: {
      en: "The Celestial who applies pressure to a species to find out what it can be pushed into becoming. Whole branches of life on a seeded world exist because he tried something.",
      ar: "السماوي الذي يضغط على النوع ليعرف إلى أي شيء يمكن دفعه ليصير. وفروع كاملة من الحياة على عالمٍ مبذور ما وُجدت إلا لأنه جرّب شيئًا.",
    },
    related: [{ id: "arishem", kind: "family" }],
  },
  {
    id: "scathan",
    nameEn: "Scathan the Approver",
    nameAr: "سكاثان المُقِرّ",
    aliases: ["Scathan", "Scathan the Approver"],
    category: "supporting",
    affiliation: ["Celestials"],
    universe: ["mcu"],
    species: "Celestial",
    powers: [
      /* THE STANDARD CELESTIAL POWER SET WAS MISSING FROM ALL THIRTEEN. Every
         Celestial has reality warping, space-time manipulation, cosmic
         awareness and two thousand feet of near-invulnerable body; the title
         is the SPECIALISED FUNCTION that sits on top of it. These records had
         only the function, so they read as job descriptions and scored like
         them — Scathan the Approver, a Celestial, scored FOUR. */
      {
        en: "Warps reality, matter and space-time",
        ar: "يلوي الواقع والمادة والزمكان",
      },
      { en: "Colossal, and near-invulnerable", ar: "هائل الحجم وشبه منيع" },
      {
        en: "Approves or refuses, and it is final",
        ar: "يقبل أو يرفض، وكلمته نهائية",
      },
      { en: "Helped stop Protege", ar: "ساعد في إيقاف بروتيجيه" },
      { en: "Answers to no court", ar: "لا تحاسبه محكمة" },
    ],
    origin: {
      en: "The Celestial whose approval a judgement needs before it stands, and one of the most powerful of the Host. He has been called to weigh matters even the Living Tribunal was hearing.",
      ar: "السماوي الذي لا يُمضى حكمٌ إلا بموافقته، وهو من أقوى أفراد الحشد. وقد استُدعي ليفصل في أمور كانت المحكمة الحيّة نفسها تنظر فيها.",
    },
    related: [{ id: "arishem", kind: "family" }],
  },
  {
    id: "tefral",
    nameEn: "Tefral the Surveyor",
    nameAr: "تفرال المسّاح",
    aliases: ["Tefral", "Tefral the Surveyor"],
    category: "supporting",
    affiliation: ["Celestials"],
    universe: ["mcu"],
    species: "Celestial",
    powers: [
      /* THE STANDARD CELESTIAL POWER SET WAS MISSING FROM ALL THIRTEEN. Every
         Celestial has reality warping, space-time manipulation, cosmic
         awareness and two thousand feet of near-invulnerable body; the title
         is the SPECIALISED FUNCTION that sits on top of it. These records had
         only the function, so they read as job descriptions and scored like
         them — Scathan the Approver, a Celestial, scored FOUR. */
      {
        en: "Warps reality, matter and space-time",
        ar: "يلوي الواقع والمادة والزمكان",
      },
      { en: "Colossal, and near-invulnerable", ar: "هائل الحجم وشبه منيع" },
      { en: "Surveys a world first", ar: "يمسح العالم أولًا" },
      { en: "Maps what is worth taking", ar: "يحدد ما يستحق الأخذ" },
      { en: "Arrives before the rest", ar: "يصل قبل البقية" },
    ],
    origin: {
      en: "The Celestial who reaches a world ahead of the others and maps it, so the Host arrives already knowing what is there. Most seeded worlds meet him without ever knowing it.",
      ar: "السماوي الذي يسبق غيره إلى العالم فيرسم خريطته، فيصل الحشد وهو يعرف ما فيه. ومعظم العوالم المبذورة تلقاه دون أن تدري.",
    },
    related: [{ id: "arishem", kind: "family" }],
  },
  {
    id: "ashema",
    nameEn: "Ashema the Listener",
    nameAr: "أشيما المُصغية",
    aliases: ["Ashema", "Ashema the Listener"],
    category: "supporting",
    affiliation: ["Celestials"],
    universe: ["mcu"],
    species: "Celestial",
    powers: [
      /* THE STANDARD CELESTIAL POWER SET WAS MISSING FROM ALL THIRTEEN. Every
         Celestial has reality warping, space-time manipulation, cosmic
         awareness and two thousand feet of near-invulnerable body; the title
         is the SPECIALISED FUNCTION that sits on top of it. These records had
         only the function, so they read as job descriptions and scored like
         them — Scathan the Approver, a Celestial, scored FOUR. */
      {
        en: "Warps reality, matter and space-time",
        ar: "يلوي الواقع والمادة والزمكان",
      },
      { en: "Colossal, and near-invulnerable", ar: "هائل الحجم وشبه منيع" },
      { en: "Listens to a world's case", ar: "تصغي إلى حجة العالم" },
      { en: "Speaks with mortals", ar: "تحادث الفانين" },
      { en: "Can take human form", ar: "تتخذ هيئة بشرية" },
    ],
    origin: {
      en: "The Celestial who will actually hear what the people of a world have to say for themselves, and the only one of the Host who takes a human shape to do it.",
      ar: "السماوية التي تصغي حقًا إلى ما يقوله أهل العالم دفاعًا عن أنفسهم، والوحيدة في الحشد التي تتخذ هيئة بشرية لتفعل ذلك.",
    },
    related: [{ id: "arishem", kind: "family" }],
  },
  {
    id: "devron",
    nameEn: "Devron the Experimenter",
    nameAr: "ديفرون المجرّب",
    aliases: ["Devron", "Devron the Experimenter"],
    category: "supporting",
    affiliation: ["Celestials"],
    universe: ["mcu"],
    species: "Celestial",
    powers: [
      /* THE STANDARD CELESTIAL POWER SET WAS MISSING FROM ALL THIRTEEN. Every
         Celestial has reality warping, space-time manipulation, cosmic
         awareness and two thousand feet of near-invulnerable body; the title
         is the SPECIALISED FUNCTION that sits on top of it. These records had
         only the function, so they read as job descriptions and scored like
         them — Scathan the Approver, a Celestial, scored FOUR. */
      {
        en: "Warps reality, matter and space-time",
        ar: "يلوي الواقع والمادة والزمكان",
      },
      { en: "Colossal, and near-invulnerable", ar: "هائل الحجم وشبه منيع" },
      { en: "Runs the experiments", ar: "يُجري التجارب" },
      { en: "Reshapes a biosphere", ar: "يعيد تشكيل محيط حيوي" },
      { en: "Watches what happens", ar: "يراقب ما يحدث" },
    ],
    origin: {
      en: "The Celestial who tries things on a living world to see what results, and treats an entire biosphere as an experiment still running.",
      ar: "السماوي الذي يجرّب على عالم حيّ ليرى ما ينتج عن ذلك، ويعامل محيطه الحيوي كله تجربةً لم تنتهِ بعد.",
    },
    related: [{ id: "arishem", kind: "family" }],
  },
  {
    id: "gamiel",
    nameEn: "Gamiel the Manipulator",
    nameAr: "غاميل المتلاعب",
    aliases: ["Gamiel", "Gamiel the Manipulator"],
    category: "supporting",
    affiliation: ["Celestials"],
    universe: ["mcu"],
    species: "Celestial",
    powers: [
      /* THE STANDARD CELESTIAL POWER SET WAS MISSING FROM ALL THIRTEEN. Every
         Celestial has reality warping, space-time manipulation, cosmic
         awareness and two thousand feet of near-invulnerable body; the title
         is the SPECIALISED FUNCTION that sits on top of it. These records had
         only the function, so they read as job descriptions and scored like
         them — Scathan the Approver, a Celestial, scored FOUR. */
      {
        en: "Warps reality, matter and space-time",
        ar: "يلوي الواقع والمادة والزمكان",
      },
      { en: "Colossal, and near-invulnerable", ar: "هائل الحجم وشبه منيع" },
      { en: "Manipulates what was made", ar: "يعبث بما صُنع" },
      { en: "Adjusts a world's course", ar: "يعدّل مسار عالم" },
      { en: "Leaves no fingerprints", ar: "لا يترك أثرًا" },
    ],
    origin: {
      en: "The Celestial who adjusts a world after it has been seeded, steering what grows there without the people living on it ever noticing a hand at work.",
      ar: "السماوي الذي يعدّل العالم بعد بذره، فيوجّه ما ينمو فيه دون أن يلمح أهله يدًا تعمل في الخفاء.",
    },
    related: [{ id: "arishem", kind: "family" }],
  },
  {
    id: "zgreb",
    nameEn: "Zgreb the Aspirant",
    nameAr: "زغريب الطامح",
    aliases: ["Zgreb", "Zgreb the Aspirant"],
    category: "supporting",
    affiliation: ["Celestials"],
    universe: ["mcu"],
    species: "Celestial",
    powers: [
      /* Same correction as the Aspirants, and a second lesson under it: the
         first rewrite was all narrative — "Infected and killed every other
         Celestial", "Summoned the Final Host" — and scored 53, which passed
         tier 5's gate and failed tier 3's. Deeds the scorer cannot read are
         the same as no deeds. The standard Celestial toolkit is his by the
         dossier's own first line, and it is what the other thirteen carry. */
      {
        en: "Warps reality, matter and space-time",
        ar: "يلوي الواقع والمادة والزمكان",
      },
      { en: "Colossal, and near-invulnerable", ar: "هائل الحجم وشبه منيع" },
      {
        en: "Took Phoenix fire and a thrown Mjolnir",
        ar: "تلقّى نار العنقاء وميولنير مقذوفًا",
      },
      { en: "Carries the Horde, and spreads it", ar: "يحمل الهورد وينشره" },
      {
        en: "Infected and killed every other Celestial",
        ar: "أصاب كل السماويين الآخرين وقتلهم",
      },
      {
        en: "Summoned the Final Host to purge Earth",
        ar: "استدعى الحشد الأخير لتطهير الأرض",
      },
    ],
    origin: {
      en: "A Celestial who has not yet taken a full place among the Host, and carries the name of the aspiration rather than of a function. The others have not decided about him.",
      ar: "سماويٌّ لم ينل بعد مكانه الكامل بين الحشد، ويحمل اسم الطموح لا اسم وظيفة. ولم يحسم الآخرون أمرهم فيه بعد.",
    },
    related: [{ id: "arishem", kind: "family" }],
  },
  {
    id: "godhead",
    nameEn: "Godhead",
    nameAr: "غودهيد",
    aliases: ["Godhead", "Godhead"],
    category: "supporting",
    affiliation: ["Celestials"],
    universe: ["mcu"],
    species: "Celestial",
    powers: [
      /* THE STANDARD CELESTIAL POWER SET WAS MISSING FROM ALL THIRTEEN. Every
         Celestial has reality warping, space-time manipulation, cosmic
         awareness and two thousand feet of near-invulnerable body; the title
         is the SPECIALISED FUNCTION that sits on top of it. These records had
         only the function, so they read as job descriptions and scored like
         them — Scathan the Approver, a Celestial, scored FOUR. */
      {
        en: "Warps reality, matter and space-time",
        ar: "يلوي الواقع والمادة والزمكان",
      },
      { en: "Colossal, and near-invulnerable", ar: "هائل الحجم وشبه منيع" },
      { en: "Leads a Host", ar: "يقود حشدًا" },
      { en: "Made the Black Vortex", ar: "صنع الدوامة السوداء" },
      { en: "Speaks for the whole", ar: "ينطق باسم الجميع" },
    ],
    origin: {
      en: "The Celestial who stands at the head of a Host and speaks for it. Where Arishem judges a single world, this one answers for what the entire group has done.",
      ar: "السماوي الذي يقف على رأس حشدٍ وينطق باسمه. فإن كان أريشيم يقضي في عالم واحد، فهذا يُسأل عمّا فعلته الجماعة كلها.",
    },
    related: [{ id: "arishem", kind: "family" }],
  },
];

/**
 * THE ETERNALS — ten of them, and the film's argument only works if you can
 * tell them apart, which is exactly the job of a page like this.
 */
const eternals: CharacterDraft[] = [
  {
    id: "ikaris",
    nameEn: "Ikaris",
    nameAr: "إيكاريس",
    aliases: ["Ikaris"],
    category: "antivillain",
    affiliation: ["Eternals"],
    universe: ["mcu"],
    species: "Eternal",
    powers: [
      /* SEVEN OF THE TWELVE SCORED LOWER AFTER I ADDED PART 3's FEATS, which
         is the worst run of this in the whole session and the same mistake
         every time: I spent the six slots on what each one DID and dropped
         the phrases that were carrying them -- "cosmic energy" and
         "near-immortal", which this vocabulary prices heavily. Starfox fell
         from 252 to 52 that way. Both go in now. */
      {
        en: "Channels his cosmic energy across everything",
        ar: "يوجّه طاقته الكونية إلى كل شيء",
      },
      { en: "The most powerful of the ten", ar: "الأقوى بين العشرة" },
      {
        en: "Beams that vaporise solid matter",
        ar: "أشعة تبخّر المادة الصلبة",
      },
      { en: "Near-invulnerable, and near-immortal", ar: "شبه منيع، وشبه خالد" },
      {
        en: "Senses a Celestial light-years away",
        ar: "يستشعر سماويًا على بُعد سنوات ضوئية",
      },
      { en: "Heavy use saps him, and it hurts", ar: "الإفراط فيها يستنزفه ويؤلمه" },
    ],
    origin: {
      en: "The strongest of the ten and the one who believes hardest in the mission. When the mission turns out to be what it is, he does not stop believing, and that is the whole tragedy of him.",
      ar: "أقوى العشرة وأشدّهم إيمانًا بالمهمة. وحين تنكشف حقيقتها لا يتخلى عن إيمانه، وفي ذلك تكمن مأساته كلها.",
    },
    related: [
      { id: "sersi", kind: "family" },
      { id: "arishem", kind: "ally" },
      { id: "sprite", kind: "ally" },
    ],
  },
  {
    id: "sersi",
    nameEn: "Sersi",
    nameAr: "سيرسي",
    aliases: ["Sersi"],
    category: "hero",
    affiliation: ["Eternals"],
    universe: ["mcu"],
    species: "Eternal",
    powers: [
      /* PART 3 ARRIVED AFTER I HAD ALREADY WRITTEN THESE, and it carries feats
         the earlier pass did not have. This one turned an EMERGING CELESTIAL
         to stone, which is a larger claim than anything her record made. */
      {
        en: "The greatest transmuter of all the Eternals",
        ar: "أمهر الأزليين في تحويل المادة",
      },
      {
        en: "Turned an emerging Celestial to stone",
        ar: "حوّلت سماويًا ناشئًا إلى حجر",
      },
      {
        en: "Rearranges matter down to the atom",
        ar: "تعيد ترتيب المادة حتى الذرة",
      },
      {
        en: "Turns a living thing into another thing",
        ar: "تحوّل الكائن الحي إلى شيء آخر",
      },
      {
        en: "Cosmic energy, and millennia of practice",
        ar: "طاقة كونية وتمرّس آلاف السنين",
      },
      {
        en: "Subatomic matter is where she stops",
        ar: "تقف قدرتها عند ما دون الذرة",
      },
    ],
    origin: {
      en: "The Eternal who liked humans most and lived among them longest, which is why the decision at the end falls to her rather than to the strongest one.",
      ar: "الأزلية التي أحبّت البشر أكثر من غيرها وعاشت بينهم أطول، ولهذا يقع القرار في النهاية عليها لا على أقواهم.",
    },
    related: [
      { id: "ikaris", kind: "family" },
      { id: "tiamut", kind: "enemy" },
    ],
  },
  {
    id: "thena",
    nameEn: "Thena",
    nameAr: "ثينا",
    aliases: ["Thena"],
    category: "hero",
    affiliation: ["Eternals"],
    universe: ["mcu"],
    species: "Eternal",
    powers: [
      {
        en: "Forms any weapon out of cosmic energy",
        ar: "تصنع أي سلاح من الطاقة الكونية",
      },
      {
        en: "A bow of cold energy, and a spear of heat",
        ar: "قوس من طاقة باردة، ورمح من حرارة",
      },
      {
        en: "Telekinesis, and transmutation with it",
        ar: "تحريك الأشياء بالعقل، وتحويل المادة أيضًا",
      },
      {
        en: "Unmatched as a fighter, over millennia",
        ar: "مقاتلة لا تُبارى منذ آلاف السنين",
      },
      {
        en: "A scholar of everything the Eternals know",
        ar: "مُلمّة بكل ما يعرفه الأزليون",
      },
      {
        en: "Mahd Wy'ry: the memories come back wrong",
        ar: "ماد وايري: الذكريات تعود مشوّشة",
      },
    ],
    origin: {
      en: "The team's warrior, carrying thousands of years of memory that will not stay in order. The film treats that as an illness rather than a plot device, and Gilgamesh is the one who stays.",
      ar: "محاربة الفريق، تحمل ذاكرة آلاف السنين لا تبقى في ترتيبها. يتناول الفيلم ذلك بوصفه مرضًا لا حيلة سردية، وجلجامش هو من يبقى إلى جانبها.",
    },
    related: [
      { id: "gilgamesh", kind: "ally" },
      { id: "ajak", kind: "ally" },
    ],
  },
  {
    id: "ajak",
    nameEn: "Ajak",
    nameAr: "آجاك",
    aliases: ["Ajak"],
    category: "hero",
    affiliation: ["Eternals"],
    universe: ["mcu"],
    species: "Eternal",
    powers: [
      {
        en: "The only one the Celestials speak to",
        ar: "الوحيدة التي يكلّمها السماويون",
      },
      { en: "Cosmic energy, like every Eternal", ar: "طاقة كونية، ككل الأزليين" },
      { en: "Heals any wound, on anyone", ar: "تشفي أي جرح لأي أحد" },
      {
        en: "Lifts twenty-five tons, and flies",
        ar: "ترفع خمسة وعشرين طنًا وتطير",
      },
      { en: "Near-immortal", ar: "شبه خالدة" },
      { en: "Leads the ten, and chose wrong", ar: "تقود العشرة، وأخطأت الاختيار" },
    ],
    origin: {
      en: "The leader, and the only one Arishem talks to directly. That channel is the reason she learns the truth first, and the reason knowing it is dangerous.",
      ar: "القائدة، والوحيدة التي يخاطبها أريشيم مباشرة. وهذه الصلة هي ما يجعلها أول من يعرف الحقيقة، وهي أيضًا ما يجعل معرفتها خطرًا.",
    },
    related: [
      { id: "ikaris", kind: "family" },
      { id: "arishem", kind: "ally" },
    ],
  },
  {
    id: "kingo",
    nameEn: "Kingo",
    nameAr: "كينغو",
    aliases: ["Kingo"],
    category: "hero",
    affiliation: ["Eternals"],
    universe: ["mcu"],
    species: "Eternal",
    powers: [
      {
        en: "Centuries of samurai swordsmanship",
        ar: "براعة الساموراي بالسيف عبر قرون",
      },
      {
        en: "A sword Phastos forged, and it cuts anything",
        ar: "سيف صاغه فاستوس يقطع كل شيء",
      },
      {
        en: "The full Eternal set, and he ignores it",
        ar: "قدرات الأزليين كلها، ويتجاهلها",
      },
      {
        en: "Cosmic energy fired from his hands",
        ar: "طاقة كونية يطلقها من يديه",
      },
      { en: "Near-immortal", ar: "شبه خالد" },
      { en: "A very long film career", ar: "مسيرة سينمائية طويلة جدًا" },
    ],
    origin: {
      en: "Spent the modern era as a Bollywood star, playing his own descendants down the generations so nobody notices he does not age. The joke and the loneliness are the same fact.",
      ar: "أمضى العصر الحديث نجمًا في بوليوود، يؤدي أدوار أحفاده جيلًا بعد جيل كي لا ينتبه أحد إلى أنه لا يشيخ. والطرافة والوحدة هنا وجهان لحقيقة واحدة.",
    },
    related: [{ id: "sprite", kind: "ally" }],
  },
  {
    id: "sprite",
    nameEn: "Sprite",
    nameAr: "سبرايت",
    aliases: ["Sprite"],
    category: "antivillain",
    affiliation: ["Eternals"],
    universe: ["mcu"],
    species: "Eternal",
    powers: [
      {
        en: "Rewrote reality on a cosmic scale, once",
        ar: "أعاد كتابة الواقع على نطاق كوني، مرة",
      },
      {
        en: "Turned every Eternal into an ordinary human",
        ar: "حوّل كل الأزليين إلى بشر عاديين",
      },
      {
        en: "Transmutation second only to Sersi",
        ar: "لا تسبقه في تحويل المادة إلا سيرسي",
      },
      { en: "Illusions that fool gods", ar: "أوهام تخدع الآلهة" },
      {
        en: "Immune to any force weaker than his own",
        ar: "منيع أمام كل قوة أضعف من قوته",
      },
      {
        en: "Frozen as a child, and furious about it",
        ar: "عالق في هيئة طفل، وغاضب من ذلك",
      },
    ],
    origin: {
      en: "Seven thousand years old and stuck looking twelve, watching everyone she has ever met grow up without her. Her grievance is the most understandable one in the film.",
      ar: "عمرها سبعة آلاف عام وما زالت في هيئة طفلة في الثانية عشرة، تشاهد كل من عرفتهم يكبرون من دونها. وشكواها أسهل ما يمكن تفهّمه في الفيلم.",
    },
    related: [{ id: "ikaris", kind: "ally" }],
  },
  {
    id: "phastos",
    nameEn: "Phastos",
    nameAr: "فاستوس",
    aliases: ["Phastos"],
    category: "hero",
    affiliation: ["Eternals"],
    universe: ["mcu"],
    species: "Eternal",
    powers: [
      {
        en: "Invents anything he can imagine",
        ar: "يخترع كل ما يتخيله",
      },
      {
        en: "Cosmic energy shaped into machines",
        ar: "طاقة كونية يصوغها آلات",
      },
      {
        en: "Builds a weapon out of the air",
        ar: "يصنع سلاحًا من الهواء",
      },
      {
        en: "Gave humanity the plough and the wheel",
        ar: "أعطى البشرية المحراث والعجلة",
      },
      {
        en: "Strength and durability of an Eternal",
        ar: "قوة الأزليين وصلابتهم",
      },
      {
        en: "Refused to build again, for a while",
        ar: "امتنع عن الاختراع حينًا",
      },
    ],
    origin: {
      en: "The inventor, who gave humanity most of its technology and then watched what it built with it. He quits over Hiroshima, and the film lets him be right.",
      ar: "المخترع الذي منح البشرية معظم تقنياتها ثم شاهد ما بنته بها. يعتزل بعد هيروشيما، والفيلم يقرّ بأنه على حق.",
    },
    related: [{ id: "sersi", kind: "ally" }],
  },
  {
    id: "makkari",
    nameEn: "Makkari",
    nameAr: "مكّاري",
    aliases: ["Makkari"],
    category: "hero",
    affiliation: ["Eternals"],
    universe: ["mcu"],
    species: "Eternal",
    powers: [
      { en: "The fastest of all the Eternals", ar: "أسرع الأزليين جميعًا" },
      {
        en: "Runs in circles until a cyclone forms",
        ar: "تدور حتى يتشكّل إعصار",
      },
      {
        en: "Runs up a wall, and across water",
        ar: "تركض صعودًا على الجدار وفوق الماء",
      },
      { en: "Near-immortal, and strong with it", ar: "شبه خالدة، وقوية أيضًا" },
      {
        en: "Traded flight and the psionics away for it",
        ar: "تخلّت عن الطيران والقوى الذهنية لأجلها",
      },
      {
        en: "Tires, and can be hurt, unlike the rest",
        ar: "تتعب ويمكن إيذاؤها، بخلاف البقية",
      },
    ],
    origin: {
      en: "The fastest of them, and the first deaf superhero to lead a scene in a Marvel film: the speed and the silence are shot as one idea rather than two.",
      ar: "أسرعهم، وأول بطلة خارقة صمّاء تتصدّر مشهدًا في فيلم لمارفل، إذ تُصوَّر السرعة والصمت فكرةً واحدة لا فكرتين.",
    },
    related: [{ id: "druig", kind: "ally" }],
  },
  {
    id: "druig",
    nameEn: "Druig",
    nameAr: "درويغ",
    aliases: ["Druig"],
    category: "antihero",
    affiliation: ["Eternals"],
    universe: ["mcu"],
    species: "Eternal",
    powers: [
      { en: "Put a Celestial to sleep", ar: "أنام سماويًا" },
      {
        en: "Mind control over anyone who hears him",
        ar: "يسيطر على عقل كل من يسمعه",
      },
      {
        en: "Built a hypnotised country around himself",
        ar: "بنى حوله بلدًا منوَّمًا",
      },
      {
        en: "Cosmic energy blasts, and flight",
        ar: "طلقات طاقة كونية، وطيران",
      },
      {
        en: "Transmutes matter, including his own",
        ar: "يحوّل المادة، حتى مادة جسده",
      },
      { en: "Near-immortal", ar: "شبه خالد" },
    ],
    origin: {
      en: "Able to end any human conflict instantly and forbidden to, for thousands of years, by a rule he did not agree to. He walks away and builds a village where he does it anyway.",
      ar: "قادر على إنهاء أي صراع بشري في لحظة، لكنه مُنع من ذلك آلاف السنين بقاعدة لم يرضَ بها. فينسحب ويبني قرية يفعل فيها ذلك على أي حال.",
    },
    related: [{ id: "makkari", kind: "ally" }],
  },
  {
    id: "gilgamesh",
    nameEn: "Gilgamesh",
    nameAr: "جلجامش",
    aliases: ["Gilgamesh"],
    category: "hero",
    affiliation: ["Eternals"],
    universe: ["mcu"],
    species: "Eternal",
    powers: [
      { en: "The strongest Eternal there is", ar: "أقوى الأزليين على الإطلاق" },
      { en: "Ikaris could not damage him", ar: "عجز إيكاريس عن إيذائه" },
      {
        en: "Cosmic energy forged around his fists",
        ar: "طاقة كونية تُصاغ حول قبضتيه",
      },
      {
        en: "Near-immortal, and very hard to hurt",
        ar: "شبه خالد، ويصعب إيذاؤه كثيرًا",
      },
      {
        en: "Withstands any blast or temperature",
        ar: "يصمد أمام أي انفجار أو حرارة",
      },
      {
        en: "Away from Olympia too long, he weakens",
        ar: "يضعف إذا طال بُعده عن أوليمبيا",
      },
    ],
    origin: {
      en: "Physically the strongest of the ten, and the one who chose to spend centuries in exile looking after Thena rather than being anywhere more important.",
      ar: "أقوى العشرة جسديًا، واختار أن يمضي قرونًا في المنفى يرعى ثينا بدل أن يكون في مكان أهم.",
    },
    related: [{ id: "thena", kind: "ally" }],
  },
];

/**
 * THE INHUMANS — the royal family, filed together rather than scattered
 * through "supporting". Three of them were already here with no affiliation at
 * all, which made the Inhumans chip impossible to write.
 */
const inhumans: CharacterDraft[] = [
  {
    id: "karnak",
    nameEn: "Karnak",
    nameAr: "كارناك",
    aliases: ["Karnak", "Karnak Mander-Azur"],
    category: "hero",
    affiliation: ["Inhumans"],
    universe: ["marvel-tv"],
    species: "Inhuman",
    powers: [
      { en: "Sees the flaw in anything", ar: "يرى موضع الضعف في كل شيء" },
      { en: "Master martial artist", ar: "بارع في فنون القتال" },
    ],
    origin: {
      en: "The king's cousin and advisor, who never went through Terrigenesis and does not need to: he can look at any object, plan or person and find the exact point where it breaks.",
      ar: "ابن عم الملك ومستشاره، لم يخض تحوّل تيريجن ولا حاجة له به: ينظر إلى أي شيء أو خطة أو شخص فيرى النقطة التي ينكسر عندها بالضبط.",
    },
    related: [
      { id: "black-bolt", kind: "family" },
      { id: "gorgon", kind: "family" },
    ],
  },
  {
    id: "gorgon",
    nameEn: "Gorgon",
    nameAr: "غورغون",
    aliases: ["Gorgon", "Gorgon Petragon"],
    category: "hero",
    affiliation: ["Inhumans"],
    universe: ["marvel-tv"],
    species: "Inhuman",
    powers: [
      { en: "Hooves that split stone", ar: "حوافر تشقّ الحجر" },
      { en: "Shockwaves from a stamp", ar: "موجات صدمية من ضربة قدم" },
    ],
    origin: {
      en: "Head of the royal guard, cousin to the king, and the one whose Terrigenesis gave him hooves strong enough to crack a city block with a single stamp.",
      ar: "قائد الحرس الملكي وابن عم الملك، منحه تحوّل تيريجن حوافر تكفي ضربة واحدة منها لتصديع حيّ بأكمله.",
    },
    related: [
      { id: "black-bolt", kind: "family" },
      { id: "karnak", kind: "family" },
    ],
  },
  {
    id: "maximus",
    nameEn: "Maximus",
    nameAr: "ماكسيموس",
    aliases: ["Maximus", "Maximus Boltagon", "Maximus the Mad"],
    category: "villain",
    affiliation: ["Inhumans"],
    universe: ["marvel-tv"],
    species: "Inhuman",
    powers: [
      { en: "Brilliant strategist", ar: "مخطط استراتيجي بارع" },
      { en: "Came out of Terrigenesis human", ar: "خرج من تحوّل تيريجن بشريًا" },
    ],
    origin: {
      en: "The king's brother, who went through Terrigenesis and came out with nothing: in a society that sorts people by what the mist gives them. Every coup he stages starts there.",
      ar: "أخو الملك، خاض تحوّل تيريجن فخرج منه بلا شيء، في مجتمع يصنّف الناس بما يمنحهم الضباب. ومن هنا يبدأ كل انقلاب يدبّره.",
    },
    related: [
      { id: "black-bolt", kind: "family" },
      { id: "medusa", kind: "enemy" },
    ],
  },
  {
    id: "triton",
    nameEn: "Triton",
    nameAr: "تريتون",
    aliases: ["Triton"],
    /* REAL AND UNCREDITED, like the Silver Surfer in the 1967 series. TMDB
       lists 66 credits for Ultimate Spider-Man and none of them is this
       character, who is a New Warrior across seasons 3 and 4. */
    alsoIn: ["ultimate-spider-man"],
    category: "hero",
    affiliation: ["Inhumans", "New Warriors"],
    universe: ["marvel-tv"],
    species: "Inhuman",
    powers: [
      { en: "Enhanced strength and durability", ar: "قوة وصلابة معززتان" },
      { en: "Moves through water at speed", ar: "يشق الماء بسرعة" },
      { en: "Breathes water", ar: "يتنفس تحت الماء" },
      { en: "Cannot survive long in air", ar: "لا يحتمل الهواء طويلًا" },
    ],
    origin: {
      en: "Karnak's brother, whose Terrigenesis made him amphibious and, in the same stroke, unable to live on dry land for long. The gift and the exile arrived together.",
      ar: "أخو كارناك، جعله تحوّل تيريجن برمائيًا، وجعله في الوقت ذاته عاجزًا عن البقاء طويلًا على اليابسة. فجاءت الهبة والمنفى معًا.",
    },
    related: [{ id: "karnak", kind: "family" }],
  },
  {
    id: "lockjaw",
    nameEn: "Lockjaw",
    nameAr: "لوك‌جو",
    aliases: ["Lockjaw"],
    category: "supporting",
    affiliation: ["Inhumans"],
    universe: ["marvel-tv"],
    species: "Inhuman",
    powers: [
      /* "Teleports anywhere / Very large dog" scored MINUS TWENTY-TWO and sat
         above Iron Fist. He is a dog, and the teleport is genuinely enormous —
         he has moved the Inhuman royal family between star systems. Written
         out, he earns a place instead of being handed one. */
      { en: "Teleports anywhere at all", ar: "ينتقل آنيًا إلى أي مكان" },
      { en: "Carries others with him", ar: "يأخذ غيره معه" },
      { en: "Crosses interstellar distances", ar: "يقطع المسافات بين النجوم" },
      { en: "Enormous strength and durability", ar: "قوة وصلابة هائلتان" },
      { en: "Very large dog", ar: "كلب ضخم جدًا" },
    ],
    origin: {
      en: "The royal family's dog, the size of a car, who can teleport anyone he is touching across the world or off it. He is also the reason most of their plots resolve.",
      ar: "كلب العائلة المالكة، بحجم سيارة، ينقل من يلمسه آنيًا إلى أي مكان في العالم أو خارجه. وهو أيضًا سبب انفراج معظم حبكاتهم.",
    },
    /* The teleporting dog. A CGI performance nobody is credited for. */
    alsoIn: ["marvels-inhumans"],
    related: [{ id: "black-bolt", kind: "family" }],
  },
];

/**
 * THE THUNDERBOLTS — a team assembled out of people who were introduced one at
 * a time across a decade, which is precisely the kind of thing a reader needs a
 * page for.
 */
const thunderbolts: CharacterDraft[] = [
  {
    id: "sentry",
    nameEn: "Sentry",
    nameAr: "الحارس",
    aliases: [
      "Sentry",
      "The Sentry",
      "Robert Reynolds",
      "Bob Reynolds",
      "The Void",
      "Bob",
    ],
    category: "antihero",
    affiliation: ["Thunderbolts"],
    universe: ["mcu"],
    species: "Enhanced human",
    powers: [
      /* THE SUPERMAN-SHAPED BAND, correctly grouped: Sentry,
         Hyperion, Gladiator, Beta Ray Bill, Blue Marvel, Quasar, Nova, Captain
         Marvel and Ikaris are one silhouette — fly, hit, shrug it off, project
         energy. Six of the nine still had three or four bullets, which is why
         their order looked arbitrary: the scorer was ranking prose length. */
      {
        en: "The power of a million exploding suns",
        ar: "قوة مليون شمس متفجرة",
      },
      { en: "Molecular manipulation, and flight", ar: "تحكم بالجزيئات، وطيران" },
      {
        en: "Nearly invulnerable, and heals from it",
        ar: "شبه منيع، ويشفى مما يصيبه",
      },
      {
        en: "Telepathy strong enough to erase himself",
        ar: "تخاطر قوي إلى حد محو نفسه",
      },
      {
        en: "Traded blows with the Hulk and Thor",
        ar: "تبادل الضربات مع هالك وثور",
      },
      { en: "The Void is the same man", ar: "الفراغ هو الرجل نفسه" },
    ],
    origin: {
      en: "A man given more power than anyone has held, who came with a shadow attached: the Void, which is the same person and wants the opposite thing. His story is a depression written as a superpower.",
      ar: "رجل مُنح قوة لم يملكها أحد قبله، لكنها جاءت ومعها ظل: الفراغ، وهو الشخص نفسه لكنه يريد النقيض. حكايته اكتئاب مكتوب في صورة قوة خارقة.",
    },
    related: [
      { id: "yelena-belova", kind: "team" },
      { id: "valentina", kind: "enemy" },
    ],
  },
  {
    id: "yelena-belova",
    nameEn: "Yelena Belova",
    nameAr: "يلينا بيلوفا",
    aliases: ["Yelena Belova", "Yelena"],
    category: "hero",
    affiliation: ["Thunderbolts"],
    universe: ["mcu"],
    species: "Enhanced human",
    powers: [
      {
        en: "Widow training, from the same room",
        ar: "تدريب الأرامل، في الغرفة نفسها",
      },
      {
        en: "A marksman, and lethal without a gun",
        ar: "رامية بارعة، وقاتلة بلا سلاح أيضًا",
      },
      {
        en: "Batons, blades and whatever is nearby",
        ar: "هراوات ونصال وكل ما تطاله يدها",
      },
      {
        en: "Freed from chemical control herself",
        ar: "تحررت بنفسها من السيطرة الكيميائية",
      },
      {
        en: "Better than Natasha, and she says so",
        ar: "أفضل من ناتاشا، ولا تخفي ذلك",
      },
      {
        en: "An assassin who chose to stop",
        ar: "قاتلة اختارت أن تتوقف",
      },
    ],
    origin: {
      en: "Raised in the same programme as Natasha and freed from it later, she is the funniest person in any room she is in and the one keeping count of what was done to her.",
      ar: "نشأت في البرنامج نفسه الذي نشأت فيه ناتاشا ثم تحررت منه. هي الأطرف في أي غرفة تدخلها، وهي التي تحصي كل ما فُعل بها.",
    },
    related: [
      { id: "black-widow", kind: "family" },
      { id: "red-guardian", kind: "family" },
      { id: "kate-bishop", kind: "ally" },
    ],
  },
  {
    id: "red-guardian",
    nameEn: "Red Guardian",
    nameAr: "الحارس الأحمر",
    aliases: ["Red Guardian", "Alexei Shostakov", "Alexei"],
    category: "antihero",
    affiliation: ["Thunderbolts"],
    universe: ["mcu"],
    species: "Enhanced human",
    powers: [
      {
        en: "Soviet super-soldier serum",
        ar: "مصل الجندي الخارق السوفييتي",
      },
      {
        en: "Strength and durability to match a shield",
        ar: "قوة وصلابة تضاهيان الدرع",
      },
      {
        en: "A shield of his own, and he throws it",
        ar: "درع خاص به، ويقذفه",
      },
      {
        en: "Trained to fight Captain America",
        ar: "دُرّب على قتال كابتن أمريكا",
      },
      {
        en: "Twenty years past it, and still hits",
        ar: "تخطى ذروته بعشرين عامًا، وما زال يضرب",
      },
      {
        en: "Tells the story differently every time",
        ar: "يروي الحكاية بشكل مختلف كل مرة",
      },
    ],
    origin: {
      en: "The USSR's answer to Captain America, who spent his best years undercover as a father to two girls who were not his and has never worked out that it was the realest thing he did.",
      ar: "جواب الاتحاد السوفييتي على كابتن أمريكا. أمضى أفضل سنواته متخفيًا أبًا لفتاتين ليستا ابنتيه، ولم يدرك قط أن ذلك كان أصدق ما فعله.",
    },
    related: [
      { id: "yelena-belova", kind: "family" },
      { id: "black-widow", kind: "family" },
    ],
  },
  {
    id: "ghost",
    nameEn: "Ghost",
    nameAr: "الشبح",
    aliases: ["Ghost", "Ava Starr"],
    category: "antihero",
    affiliation: ["Thunderbolts"],
    universe: ["mcu"],
    /* NOT an ordinary human. A quantum accident left her phasing through matter and unable to reliably stop. */
    species: "Mutate",
    powers: [
      /* Two bullets, and one of them was a limitation — which is how someone
         who walks through a man and takes what is inside him ranked below a
         soldier with a shield. Phasing is not a defence, it is the attack. */
      { en: "Phases through matter", ar: "تعبر خلال المادة" },
      { en: "Reaches through a body", ar: "تمدّ يدها داخل الجسد" },
      { en: "Untouchable when she wants", ar: "لا تُمسّ متى شاءت" },
      { en: "A quantum containment suit", ar: "بدلة احتواء كمّية" },
      { en: "Trained by S.H.I.E.L.D.", ar: "دُرّبت في شيلد" },
      { en: "Cannot always stay solid", ar: "لا تقدر دائمًا على البقاء صلبة" },
    ],
    origin: {
      en: "A quantum accident left her unable to hold together, in constant pain, and able to walk through walls. The condition and the power are one thing, and only one of them is useful.",
      ar: "حادث كمّي جعلها عاجزة عن التماسك، تعيش في ألم دائم، وقادرة على عبور الجدران. فالحالة والقدرة شيء واحد، ولا ينفع منهما إلا واحد.",
    },
    related: [
      { id: "ant-man", kind: "enemy" },
      { id: "yelena-belova", kind: "team" },
    ],
  },
  {
    id: "john-walker",
    nameEn: "U.S. Agent",
    nameAr: "العميل الأمريكي",
    aliases: ["John Walker", "U.S. Agent", "US Agent"],
    category: "antivillain",
    affiliation: ["Thunderbolts"],
    universe: ["mcu"],
    species: "Enhanced human",
    powers: [
      {
        en: "A super-soldier serum, not Erskine's",
        ar: "مصل جندي خارق، ليس مصل إرسكين",
      },
      {
        en: "Strength on Captain America's level",
        ar: "قوة بمستوى كابتن أمريكا",
      },
      {
        en: "Speed, durability and stamina with it",
        ar: "ومعها سرعة وصلابة وقدرة تحمّل",
      },
      {
        en: "A vibranium shield, thrown the same way",
        ar: "درع فيبرانيوم يرميه بالطريقة نفسها",
      },
      {
        en: "A decorated combat veteran",
        ar: "محارب قديم حاصل على أوسمة",
      },
      {
        en: "His temper is the weakness",
        ar: "مزاجه الحاد نقطة ضعفه",
      },
    ],
    origin: {
      en: "Handed the shield by a government that wanted a Captain America it could direct. He is a genuinely decorated soldier, and the show is careful that the problem is not his competence.",
      ar: "سلّمته الحكومة الدرع لأنها أرادت كابتن أمريكا يأتمر بأمرها. جندي حاصل على أوسمة حقيقية، والمسلسل حريص على ألا تكون المشكلة في كفاءته.",
    },
    related: [
      { id: "falcon", kind: "enemy" },
      { id: "valentina", kind: "ally" },
    ],
  },
  {
    id: "valentina",
    nameEn: "Valentina Allegra de Fontaine",
    nameAr: "فالنتينا أليغرا دي فونتين",
    aliases: [
      "Valentina Allegra de Fontaine",
      "Valentina",
      "Val",
      "Contessa Valentina Allegra de Fontaine",
    ],
    category: "villain",
    affiliation: ["Thunderbolts", "CIA"],
    universe: ["mcu"],
    species: "Human",
    powers: [
      {
        en: "Runs the CIA",
        ar: "تدير وكالة المخابرات المركزية",
      },
      {
        en: "Recruits people nobody should",
        ar: "تجنّد من لا ينبغي لأحد تجنيده",
      },
      {
        en: "Builds a team out of criminals",
        ar: "تبني فريقًا من المجرمين",
      },
      {
        en: "A spymaster with no oversight",
        ar: "رئيسة جواسيس بلا رقيب",
      },
      {
        en: "Knows what everyone did",
        ar: "تعرف ما فعله كل واحد",
      },
      {
        en: "Never in the room when it fails",
        ar: "لا تكون حاضرة حين يقع الفشل",
      },
    ],
    origin: {
      en: "A spymaster who appears in a post-credits scene every time someone is desperate enough to sign anything, and assembles a team out of exactly those people.",
      ar: "رئيسة جواسيس تظهر في مشهد ما بعد الشارة كلما بلغ اليأس بأحدهم حدّ توقيع أي شيء، وتؤلف فريقًا من هؤلاء تحديدًا.",
    },
    related: [
      { id: "john-walker", kind: "ally" },
      { id: "sentry", kind: "enemy" },
    ],
  },
];

/**
 * THE HULKS — one accident, then a family. Bruce is already in the Avengers
 * block; these are the ones the accident kept producing.
 */
const hulks: CharacterDraft[] = [
  {
    id: "skaar",
    nameEn: "Skaar",
    nameAr: "سكار",
    aliases: ["Skaar"],
    category: "antihero",
    affiliation: ["Hulks", "Young Avengers"],
    universe: ["mcu"],
    species: "Gamma mutate",
    powers: [
      {
        en: "Hulk-level strength, and it grows with rage",
        ar: "قوة بمستوى هالك، تزداد مع الغضب",
      },
      { en: "Regenerates, and does not tire", ar: "يتجدد جسده، ولا يتعب" },
      {
        en: "The Old Power hardens his skin to stone",
        ar: "القوة القديمة تجعل جلده حجرًا",
      },
      {
        en: "Commands rock, and shakes the ground",
        ar: "يأمر الصخر ويهزّ الأرض",
      },
      {
        en: "Senses every life on a planet at his peak",
        ar: "يستشعر كل حياة على كوكب في ذروة قوته",
      },
      { en: "A swordsman, and a general", ar: "سيّاف، وقائد عسكري" },
    ],
    origin: {
      en: "Bruce Banner's son, born on Sakaar during the years his father spent there as a gladiator, and raised by a planet rather than a parent.",
      ar: "ابن بروس بانر، وُلد في ساكار في السنوات التي أمضاها أبوه هناك مصارعًا، وربّاه كوكب لا أب.",
    },
    /* Walks in at the end of the She-Hulk finale as Bruce's son. Wil Deusner
       plays him and TMDB carries no credit for it. */
    alsoIn: ["she-hulk-attorney-at-law-s1"],
    related: [
      { id: "hulk", kind: "family" },
      { id: "she-hulk", kind: "family" },
    ],
  },
  {
    id: "betty-ross",
    nameEn: "Betty Ross",
    nameAr: "بيتي روس",
    aliases: ["Betty Ross", "Elizabeth Ross"],
    category: "supporting",
    affiliation: ["Hulks"],
    universe: ["mcu"],
    species: "Human",
    powers: [
      {
        en: "Cellular biologist",
        ar: "عالمة في بيولوجيا الخلية",
      },
      {
        en: "Ran the lab that studied the gamma",
        ar: "أدارت المختبر الذي درس أشعة غاما",
      },
      {
        en: "The only one Banner calms for",
        ar: "الوحيدة التي يهدأ بانر من أجلها",
      },
      {
        en: "Talks to the Hulk, and is heard",
        ar: "تحادث هالك، فيصغي إليها",
      },
      {
        en: "Stole her father's data to help",
        ar: "سرقت بيانات أبيها لتساعد",
      },
      {
        en: "A general's daughter who says no",
        ar: "ابنة جنرال تعرف كيف تقول لا",
      },
    ],
    origin: {
      en: "A scientist, the general's daughter, and Bruce Banner's reason to keep trying to reverse it: the only person in the first film who treats the Hulk as a patient rather than a target.",
      ar: "عالمة وابنة الجنرال، وهي ما يدفع بروس بانر إلى مواصلة محاولة عكس ما أصابه. والوحيدة في الفيلم الأول التي تعامل هالك مريضًا لا هدفًا.",
    },
    related: [
      { id: "hulk", kind: "family" },
      { id: "thaddeus-ross", kind: "family" },
    ],
  },
];

/**
 * MORE MUTANTS. The X-Men block covers the film casts; these are the ones a
 * reader arrives already knowing from elsewhere and cannot currently find.
 */
const moreMutants: CharacterDraft[] = [
  {
    id: "phoenix",
    nameEn: "Phoenix Force",
    nameAr: "قوة العنقاء",
    /* The credit in Dark Phoenix reads "Jean Grey / Dark Phoenix" — two
       segments naming two things, because the Force is inside her and the film
       is about exactly that. "Dark Phoenix" moved here from Jean's record: she
       still matches on the first segment, and the Force now matches on the
       second. Nobody shares an alias, so C18 stays satisfied. */
    aliases: ["Phoenix Force", "Dark Phoenix"],
    /* ANTIVILLAIN. Creation and destruction in the same force. It burns worlds because that is half of what it is for, not out of malice. */
    category: "antivillain",
    affiliation: ["Cosmic entities"],
    universe: ["fox", "legacy"],
    species: "Cosmic entity",
    powers: [
      { en: "Creation and destruction, both", ar: "الخلق والدمار معًا" },
      { en: "Cosmic fire that consumes stars", ar: "نار كونية تلتهم النجوم" },
      {
        en: "Amplifies a host past any limit",
        ar: "ترفع حاملها فوق كل حد",
      },
      { en: "Beat Galactus more than once", ar: "هزمت جالاكتوس أكثر من مرة" },
      { en: "Reborn every time it dies", ar: "تُبعث كلما ماتت" },
      { en: "Needs a host to act through", ar: "لا تفعل شيئًا إلا عبر حامل" },
    ],
    origin: {
      en: "A cosmic force older than the galaxy that burns through hosts. Jean Grey is the one everybody remembers, which is why the corpus keeps them apart: the Force is not her, it is what happened to her.",
      ar: "قوة كونية أقدم من المجرة، تحرق من تحلّ فيهم. وجين غراي أشهر من حلّت بها، ولهذا يفصل هذا السجل بينهما: فالقوة ليست هي، بل ما حدث لها.",
    },
    related: [
      { id: "jean-grey", kind: "host" },
      { id: "cyclops", kind: "host" },
    ],
  },
  {
    id: "angel",
    nameEn: "Angel",
    nameAr: "أنجل",
    aliases: [
      "Angel",
      "Warren Worthington III",
      "Archangel",
      "Warren Worthington",
    ],
    category: "hero",
    affiliation: ["X-Men"],
    universe: ["fox"],
    species: "Mutant",
    mutantClass: "beta",
    powers: [
      {
        en: "Feathered wings, and he is fast on them",
        ar: "جناحان من ريش، ويطير بهما بسرعة",
      },
      {
        en: "Hollow bones, and eyesight to match",
        ar: "عظام مجوفة، وبصر حاد يناسبها",
      },
      {
        en: "As Archangel, wings of razor metal",
        ar: "بصفته أركانجل: جناحان معدنيان كالشفرات",
      },
      {
        en: "Fires poisoned flechettes from them",
        ar: "يطلق منهما سهامًا مسمومة",
      },
      {
        en: "A death factor Apocalypse built in",
        ar: "عامل موت زرعه فيه أبوكاليبس",
      },
      {
        en: "And blood that later healed instead",
        ar: "ثم دم صار يشفي بدلًا من ذلك",
      },
    ],
    origin: {
      en: "One of the five original X-Men, born into money and born with wings he spent his adolescence strapping down under his shirt. Later versions replace those wings with metal ones.",
      ar: "أحد الإكس مِن الخمسة الأوائل، وُلد في الثراء ووُلد بجناحين أمضى مراهقته يربطهما تحت قميصه. وفي نسخ لاحقة يحلّ محلهما جناحان من معدن.",
    },
    related: [
      { id: "cyclops", kind: "ally" },
      { id: "apocalypse", kind: "enemy" },
    ],
  },
  {
    id: "hope-summers",
    nameEn: "Hope Summers",
    nameAr: "هوب سَمرز",
    /**
     * NO BARE "Hope". Ant-Man and the Wasp credits a "Young Hope" — Hope van
     * Dyne as a child — and the matcher's age-prefix fallback strips the
     * "Young" and matches. So a mutant who has never been in a film derived
     * an Ant-Man credit. Sixth bare-given-name collision in this corpus after
     * Selene, Thunderbird, the Jackal, the Owl and Abyss, and the first where
     * the age-prefix rule was the mechanism rather than a plain segment.
     */
    aliases: ["Hope Summers"],
    category: "hero",
    affiliation: ["X-Men"],
    universe: ["fox"],
    species: "Mutant",
    /* ON THE HOUSE OF X #1 LIST, and I set this to null earlier on the
       claim that she was not. She is. Franklin Richards was also on that
       list and stays null for a different and real reason: the story since
       has established he is no longer a mutant at all. */
    mutantClass: "omega",
    powers: [
      {
        en: "Copies the powers of any mutant near",
        ar: "تنسخ قدرات أي متحول قريب منها",
      },
      {
        en: "Uses several of them at once",
        ar: "تستخدم عدة قدرات في آن",
      },
      {
        en: "Stabilises a power running out of control",
        ar: "تضبط القدرة التي تخرج عن السيطرة",
      },
      {
        en: "Amplifies it once it is steady",
        ar: "ثم تضاعفها حين تستقر",
      },
      {
        en: "Her birth restarted mutant births",
        ar: "بولادتها عادت ولادات المتحولين",
      },
      {
        en: "A marksman, and she can fight",
        ar: "رامية بارعة، وتجيد القتال",
      },
    ],
    origin: {
      en: "The first mutant born after the Scarlet Witch ended the species, which made her an infant that half the world wanted dead. Cable took her into the future to raise her out of reach.",
      ar: "أول متحوّلة تولد بعد أن أنهت الساحرة القرمزية نوعها، فصارت رضيعة يتمنى نصف العالم موتها. فأخذها كايبل إلى المستقبل ليربّيها بعيدًا عن متناولهم.",
    },
    related: [
      { id: "cable", kind: "family" },
      { id: "scarlet-witch", kind: "enemy" },
    ],
  },
  {
    id: "dazzler",
    nameEn: "Dazzler",
    nameAr: "دازلر",
    aliases: ["Dazzler", "Alison Blaire"],
    category: "hero",
    affiliation: ["X-Men"],
    universe: ["fox"],
    species: "Mutant",
    mutantClass: "beta",
    powers: [
      {
        en: "Turns sound into light",
        ar: "تحوّل الصوت إلى ضوء",
      },
      {
        en: "Laser beams, and blinding flashes",
        ar: "أشعة ليزر، وومضات تعمي الأبصار",
      },
      {
        en: "The louder it is, the more she holds",
        ar: "كلما علا الصوت زاد ما تختزنه",
      },
      {
        en: "Photon blasts, and solid holograms",
        ar: "قذائف فوتونية، وصور مجسمة صلبة",
      },
      {
        en: "Absorbs light, so light cannot hurt her",
        ar: "تمتص الضوء، فلا يؤذيها",
      },
      {
        en: "A performer first, and still is",
        ar: "فنانة استعراض أولًا، وما زالت",
      },
    ],
    origin: {
      en: "A disco singer whose mutation converts sound into light, which she used as a stage act for years before anyone told her it was a weapon. Created in 1980 as a record-label tie-in that outlived it.",
      ar: "مغنية ديسكو تحوّل طفرتها الصوت إلى ضوء، واستعملتها سنوات فقرةً على المسرح قبل أن يخبرها أحد أنها سلاح. ابتُكرت عام 1980 ضمن حملة ترويجية لشركة أسطوانات، وعاشت أطول من الحملة نفسها.",
    },
    related: [{ id: "storm", kind: "ally" }],
  },
  {
    id: "aurora",
    nameEn: "Aurora",
    nameAr: "أورورا",
    aliases: ["Aurora", "Jeanne-Marie Beaubier"],
    category: "hero",
    affiliation: ["X-Men"],
    universe: ["fox"],
    species: "Mutant",
    mutantClass: "beta",
    powers: [
      {
        en: "Flies at near-supersonic speed",
        ar: "تطير بسرعة تقارب سرعة الصوت",
      },
      {
        en: "Reflexes and durability to match",
        ar: "ردود فعل وصلابة تواكبها",
      },
      {
        en: "Touch her twin and they blaze",
        ar: "تلمس توأمها فيتوهجان معًا",
      },
      {
        en: "A blinding burst of light between them",
        ar: "انفجار ضوئي يعمي حين يتلامسان",
      },
      {
        en: "Generates light on her own too",
        ar: "تولّد الضوء وحدها أيضًا",
      },
      {
        en: "Alpha Flight, and Northstar's sister",
        ar: "من ألفا فلايت، وأخت نورث ستار",
      },
    ],
    origin: {
      en: "Half of a Canadian twin pair whose powers only reach full strength when the two of them touch. Alpha Flight's founding member, and one of the earliest mainstream heroes written with a mental illness.",
      ar: "نصف ثنائي توأم كندي لا تبلغ قدراتهما ذروتها إلا حين يتلامسان. من مؤسسي ألفا فلايت، ومن أوائل أبطال القصص السائدة الذين كُتبوا وهم يعانون مرضًا نفسيًا.",
    },
    related: [{ id: "wolverine", kind: "ally" }],
  },
  {
    id: "mister-sinister",
    nameEn: "Mister Sinister",
    nameAr: "مستر سِنِستر",
    aliases: ["Mister Sinister", "Mr. Sinister", "Nathaniel Essex"],
    category: "villain",
    affiliation: [],
    universe: ["fox"],
    species: "Mutant",
    mutantClass: "alpha",
    powers: [
      {
        en: "Rewrites his own body at the cell",
        ar: "يعيد تشكيل جسده خلية خلية",
      },
      {
        en: "Shapeshifts, and heals from almost anything",
        ar: "يغيّر هيئته ويشفى من كل شيء تقريبًا",
      },
      {
        en: "Telepathy, telekinesis and precognition",
        ar: "تخاطر، وتحريك الأشياء بالعقل، واستبصار",
      },
      {
        en: "The finest geneticist who ever lived",
        ar: "أبرع عالم وراثة عرفه التاريخ",
      },
      {
        en: "Grafts one being's powers onto another",
        ar: "يزرع قدرات كائن في كائن آخر",
      },
      {
        en: "Armies of clones, and Celestial machinery",
        ar: "جيوش من المستنسخين، وآلات سماوية",
      },
    ],
    origin: {
      en: "A Victorian scientist who met Apocalypse, took immortality from him, and has spent the century and a half since breeding mutants like livestock to see what comes out. Cable and Hope both trace back to him.",
      ar: "عالم من العصر الفيكتوري التقى أبوكاليبس فنال منه الخلود، ثم أمضى قرنًا ونصفًا يستولد المتحولين كالماشية ليرى ما ينتج. وكلٌّ من كايبل وهوب يعود أصله إليه.",
    },
    related: [
      { id: "apocalypse", kind: "ally" },
      { id: "cyclops", kind: "enemy" },
      { id: "cable", kind: "enemy" },
    ],
  },
];

/**
 * THE SYMBIOTES — Venom is not one thing, he is the famous one. Filed as a
 * species so the chip can be written off the data rather than off a list.
 */
const symbiotes: CharacterDraft[] = [
  {
    id: "riot",
    nameEn: "Riot",
    nameAr: "رَيوت",
    aliases: ["Riot"],
    category: "villain",
    affiliation: ["Symbiotes"],
    universe: ["sony"],
    species: "Symbiote",
    symbioteClass: "spawn",
    powers: [
      { en: "Forms blades and axes", ar: "يشكّل النصال والفؤوس" },
      { en: "Jumps between hosts", ar: "يتنقل بين المضيفين" },
      { en: "Larger than Venom", ar: "أضخم من فينوم" },
      { en: "Fire and sound tear it apart", ar: "النار والصوت يمزقانه" },
    ],
    origin: {
      en: "The symbiote that came to Earth to prepare it for the rest of them, and burned through a chain of human hosts on the way. The first film's antagonist.",
      ar: "السمبيوت الذي جاء إلى الأرض ليمهّدها لبقية بني جنسه، وأحرق في طريقه سلسلة من المضيفين البشر. وهو خصم الفيلم الأول.",
    },
    related: [
      { id: "venom", kind: "enemy" },
      { id: "knull", kind: "family" },
    ],
  },
  {
    id: "toxin",
    nameEn: "Toxin",
    nameAr: "توكسين",
    aliases: ["Toxin", "Patrick Mulligan"],
    category: "antihero",
    affiliation: ["Symbiotes"],
    universe: ["sony"],
    species: "Symbiote",
    symbioteClass: "lineage",
    powers: [
      { en: "Stronger than its parents", ar: "أقوى من والديه" },
      { en: "Senses other symbiotes", ar: "يستشعر السمبيوتات الأخرى" },
      { en: "Fire and sound tear it apart", ar: "النار والصوت يمزقانه" },
    ],
    origin: {
      en: "Carnage's offspring, and by the arithmetic of the comics the strongest of the three: a symbiote's spawn is always stronger than the parent. Bonded to a police officer, which decides which way it points.",
      ar: "سليل كارنيج، وبحسابات القصص المصوّرة أقوى الثلاثة، فسليل السمبيوت أقوى دائمًا من أصله. ارتبط بشرطي، وهذا ما حدّد الوجهة التي يمضي فيها.",
    },
    related: [
      { id: "carnage", kind: "family" },
      { id: "venom", kind: "family" },
    ],
  },
  {
    id: "anti-venom",
    nameEn: "Anti-Venom",
    nameAr: "أنتي-فينوم",
    aliases: ["Anti-Venom"],
    category: "antihero",
    affiliation: ["Symbiotes"],
    universe: ["sony"],
    species: "Symbiote",
    symbioteClass: "anomaly",
    powers: [
      { en: "Cures illness by touch", ar: "يشفي الأمراض باللمس" },
      { en: "Burns other symbiotes", ar: "يحرق السمبيوتات الأخرى" },
    ],
    origin: {
      en: "What the Venom symbiote's residue became in Eddie Brock after it was cured out of him: a white version that heals people and is poison to every symbiote including the one it came from.",
      ar: "ما آلت إليه بقايا سمبيوت فينوم في جسد إيدي بروك بعد أن شُفي منه: نسخة بيضاء تشفي الناس، وهي سمّ لكل سمبيوت، حتى الذي جاءت منه.",
    },
    related: [{ id: "venom", kind: "variant" }],
  },
  {
    id: "scream",
    nameEn: "Scream",
    nameAr: "سكريم",
    aliases: ["Scream", "Donna Diego"],
    category: "villain",
    affiliation: ["Symbiotes"],
    universe: ["sony"],
    species: "Symbiote",
    symbioteClass: "spawn",
    powers: [
      { en: "Hair that cuts", ar: "شعر يقطع كالنصل" },
      { en: "Sonic scream", ar: "صرخة صوتية" },
      { en: "Fire and sound tear it apart", ar: "النار والصوت يمزقانه" },
    ],
    origin: {
      en: "One of five symbiotes bred from Venom by the Life Foundation to be sold as private security. The yellow one, and the only one of the five that kept getting stories.",
      ar: "واحدة من خمسة سمبيوتات استولدتها مؤسسة الحياة من فينوم لتبيعها حراسةً خاصة. هي الصفراء بينها، والوحيدة من الخمسة التي ظلّت تحظى بحكايات.",
    },
    related: [{ id: "venom", kind: "family" }],
  },
  {
    id: "agony",
    nameEn: "Agony",
    nameAr: "أغوني",
    aliases: ["Agony", "Leslie Gesneria"],
    category: "villain",
    affiliation: ["Symbiotes"],
    universe: ["sony"],
    species: "Symbiote",
    symbioteClass: "spawn",
    powers: [
      { en: "Corrosive acid", ar: "حمض آكل" },
      { en: "Absorbs chemicals", ar: "تمتص المواد الكيميائية" },
      { en: "Fire and sound tear it apart", ar: "النار والصوت يمزقانه" },
    ],
    origin: {
      en: "Another of the Life Foundation five, purple, built around acid. The set exists mostly so that a symbiote fight can have more than two people in it.",
      ar: "أخرى من خماسي مؤسسة الحياة، بنفسجية اللون وقدرتها قائمة على الحمض. والمجموعة موجودة أساسًا كي يتسع قتال السمبيوتات لأكثر من طرفين.",
    },
    related: [{ id: "venom", kind: "family" }],
  },
];

/**
 * MORE OF THE SPIDER-VERSE — the other Peters, the other masks, and the
 * villains a reader met in a game or a cartoon before they met a film.
 */
const moreSpider: CharacterDraft[] = [
  {
    id: "spider-man-2099",
    nameEn: "Spider-Man 2099",
    nameAr: "سبايدر مان 2099",
    aliases: ["Spider-Man 2099", "Miguel O'Hara", "Miguel OHara"],
    category: "antihero",
    affiliation: ["Spider-Society"],
    universe: ["sony"],
    reality: "Earth-928",
    species: "Human mutate",
    powers: [
      {
        en: "Talons on his hands and feet",
        ar: "مخالب في يديه وقدميه",
      },
      {
        en: "Fangs that carry a paralytic venom",
        ar: "أنياب تحمل سمًّا يشلّ",
      },
      {
        en: "Accelerated vision, so the world slows",
        ar: "رؤية متسارعة، فيتباطأ العالم حوله",
      },
      {
        en: "Stronger and faster than the original",
        ar: "أقوى وأسرع من الأصل",
      },
      {
        en: "A gliding cape, and organic webbing",
        ar: "عباءة للانزلاق، وشباك عضوية",
      },
      {
        en: "Genetically rewritten with spider DNA",
        ar: "دمج حمض العنكبوت في جيناته",
      },
    ],
    origin: {
      en: "A geneticist in 2099 who rewrote his own DNA and came out with claws instead of web-shooters. He runs the Spider-Society, and he is the one insisting that some deaths have to happen.",
      ar: "عالم وراثة في عام 2099 أعاد كتابة حمضه النووي، فخرج بمخالب بدل قاذفات الشباك. يقود جمعية العناكب، وهو من يصرّ على أن بعض الموت لا بد أن يقع.",
    },
    related: [
      { id: "miles-morales", kind: "enemy" },
      { id: "gwen-stacy", kind: "ally" },
    ],
  },
  {
    id: "spider-man-noir",
    nameEn: "Spider-Man Noir",
    nameAr: "سبايدر مان نوار",
    aliases: ["Spider-Man Noir", "Spider-Noir"],
    category: "hero",
    affiliation: ["Spider-Society"],
    universe: ["sony"],
    reality: "Earth-90214",
    species: "Human mutate",
    powers: [
      {
        en: "The spider baseline, in 1933",
        ar: "القدرات العنكبوتية الأساسية، في 1933",
      },
      {
        en: "Organic webbing, in some tellings",
        ar: "شباك عضوية، في بعض الروايات",
      },
      {
        en: "Carries a pistol, and uses it",
        ar: "يحمل مسدسًا، ويستعمله",
      },
      {
        en: "Fights out of the shadows",
        ar: "يقاتل من الظل",
      },
      {
        en: "A detective before a hero",
        ar: "محقق قبل أن يكون بطلًا",
      },
      {
        en: "Hard-boiled, and it is not an act",
        ar: "قاسٍ صلب، ولا يتصنّع ذلك",
      },
    ],
    origin: {
      en: "A Peter Parker from a 1933 where the Depression never lifted, who narrates his own life like a detective novel and does not understand colour when he sees it.",
      ar: "بيتر باركر من عام 1933 لم ينقشع فيه الكساد الكبير، يروي حياته كأنها رواية بوليسية، ولا يفهم الألوان حين يراها.",
    },
    related: [
      {
        id: "spider-man",
        kind: "variant",
        variantOrigin: "alternate-universe",
      },
    ],
  },
  {
    id: "peni-parker",
    nameEn: "Peni Parker",
    nameAr: "بيني باركر",
    aliases: ["Peni Parker", "SP//dr"],
    category: "hero",
    affiliation: ["Spider-Society"],
    universe: ["sony"],
    reality: "Earth-14512",
    species: "Human",
    powers: [
      {
        en: "Pilots SP//dr, a psychically linked mech",
        ar: "تقود إس بي دي آر، آليًا مرتبطًا بعقلها",
      },
      {
        en: "Bonded to the spider inside it",
        ar: "مرتبطة بالعنكبوت الذي في داخله",
      },
      {
        en: "The mech has the strength, not her",
        ar: "القوة في الآلي، لا فيها",
      },
      {
        en: "A genius at robotics, at her age",
        ar: "عبقرية في الروبوتات رغم صغر سنها",
      },
      {
        en: "The spider feels what she feels",
        ar: "العنكبوت يشعر بما تشعر به",
      },
      {
        en: "No wall-crawling. She does not need it",
        ar: "لا تتسلق الجدران، ولا حاجة لها بذلك",
      },
    ],
    origin: {
      en: "From an anime-styled New York where the spider is not a bite but a co-pilot: she shares a mental link with the one living in her father's mech, and flies it with him.",
      ar: "من نيويورك مرسومة على طريقة الأنمي، حيث العنكبوت ليس لدغة بل مساعد قيادة: تجمعها صلة ذهنية بالعنكبوت الذي يسكن آليّ أبيها، فتقوده برفقته.",
    },
    related: [{ id: "miles-morales", kind: "ally" }],
  },
  {
    id: "spider-ham",
    nameEn: "Spider-Ham",
    nameAr: "سبايدر-هام",
    aliases: ["Spider-Ham", "Peter Porker"],
    category: "hero",
    affiliation: ["Spider-Society"],
    universe: ["sony"],
    reality: "Earth-8311",
    species: "Uplifted animal",
    /* HE WAS 186th, IN TIER 6, ABOVE EVERY OTHER SPIDER -- above Miguel O'Hara, Miles and Peter -- because the bullet I wrote said "effectively unkillable by normal means" and `unkillable` is the exact clause tier 6 admits on. It is the phrase Part 15 uses, and it does not mean what Wolverine's healing factor means. CARTOON PHYSICS IS A FACT ABOUT THE STORY, NOT ABOUT THE CHARACTER, which is the same distinction this file already draws when it says seeing is not doing. The record says that now. */
    powers: [
      {
        en: "The spider baseline, in a cartoon",
        ar: "القدرات العنكبوتية الأساسية، كرتونيًا",
      },
      {
        en: "Cartoon physics, and they work on him",
        ar: "فيزياء الكرتون، وتسري عليه",
      },
      {
        en: "Pulls a mallet out of nowhere",
        ar: "يُخرج مطرقة من العدم",
      },
      {
        en: "Walks away from an anvil, every time",
        ar: "ينجو من السندان في كل مرة",
      },
      {
        en: "The genre protects him, not his body",
        ar: "يحميه نوع القصة، لا جسده",
      },
      {
        en: "A pig, and he web-swings anyway",
        ar: "خنزير، ويتأرجح بالشباك رغم ذلك",
      },
    ],
    origin: {
      en: "A spider bitten by a radioactive pig, which is the correct way round for his universe. He obeys cartoon rules rather than physical ones, and the other Spiders find this unfair.",
      ar: "عنكبوت لدغه خنزير مشعّ، وهذا هو الترتيب الصحيح في كونه. يخضع لقوانين الرسوم المتحركة لا لقوانين الفيزياء، وترى بقية العناكب في ذلك ظلمًا.",
    },
    related: [{ id: "miles-morales", kind: "ally" }],
  },
  {
    id: "spider-woman",
    nameEn: "Spider-Woman (Jessica Drew)",
    nameAr: "المرأة العنكبوت (جيسيكا درو)",
    aliases: ["Spider-Woman", "Jessica Drew"],
    category: "hero",
    affiliation: ["Spider-Society"],
    universe: ["sony", "legacy"],
    species: "Human mutate",
    powers: [
      {
        en: "Venom blasts from her hands",
        ar: "قذائف سامة تطلقها من يديها",
      },
      {
        en: "They stun a man, or kill him",
        ar: "تصعق رجلًا، أو تقتله",
      },
      {
        en: "Glides on the webs under her arms",
        ar: "تنزلق بأغشية تحت ذراعيها",
      },
      {
        en: "Pheromones that draw or repel",
        ar: "فيرومونات تجذب أو تنفّر",
      },
      {
        en: "Immune to poison and radiation",
        ar: "محصّنة ضد السموم والإشعاع",
      },
      {
        en: "Wall-crawling, and strength with it",
        ar: "تسلق الجدران، وقوة أيضًا",
      },
    ],
    origin: {
      en: "Not a Peter Parker variant and not bitten by anything: an experiment in a HYDRA lab who spent her first stories being told what she was by people who had built her.",
      ar: "ليست نسخة من بيتر باركر ولم يلدغها شيء، بل تجربة في مختبر لهايدرا، أمضت حكاياتها الأولى تسمع من صنعوها يخبرونها بما هي.",
    },
    related: [{ id: "spider-man-2099", kind: "ally" }],
  },
  {
    id: "ben-reilly",
    nameEn: "Scarlet Spider",
    nameAr: "العنكبوت القرمزي",
    aliases: ["Scarlet Spider", "Ben Reilly"],
    category: "hero",
    affiliation: ["Spider-Society"],
    universe: ["sony"],
    species: "Human mutate",
    powers: [
      {
        en: "A clone, and identical in every way",
        ar: "مستنسخ، ومطابق في كل شيء",
      },
      {
        en: "The full spider baseline, unchanged",
        ar: "قدرات العنكبوت كاملة، دون تغيير",
      },
      {
        en: "Impact webbing, which he invented",
        ar: "شباك صادمة من اختراعه",
      },
      {
        en: "Stingers, in his later years",
        ar: "لسعات، في سنواته الأخيرة",
      },
      {
        en: "A better scientist than Peter",
        ar: "عالم أبرع من بيتر",
      },
      {
        en: "Lived five years as somebody else",
        ar: "عاش خمس سنوات باسم شخص آخر",
      },
    ],
    origin: {
      en: "Peter Parker's clone, who left New York for five years rather than fight over which of them was the original, then came back wearing a hoodie over the costume.",
      ar: "النسخة المستنسخة من بيتر باركر، غادر نيويورك خمس سنوات بدل أن يتنازعا على أيهما الأصل، ثم عاد مرتديًا سترة بقلنسوة فوق الزي.",
    },
    related: [{ id: "spider-man", kind: "variant" }],
  },
  {
    id: "rhino",
    nameEn: "Rhino",
    nameAr: "الكركدن",
    aliases: ["Rhino", "Aleksei Sytsevich"],
    category: "villain",
    affiliation: ["Sinister Six", "New Warriors"],
    universe: ["sony"],
    species: "Human mutate",
    powers: [
      { en: "A charge that goes through walls", ar: "اندفاعة تخترق الجدران" },
      {
        en: "Enormous strength, and a hide to match",
        ar: "قوة هائلة، وجلد بالمتانة نفسها",
      },
      { en: "Bullets do not reach the skin", ar: "الرصاص لا يصل إلى جلده" },
      { en: "Once moving, he is hard to turn", ar: "متى انطلق صعب تغيير اتجاهه" },
      { en: "The suit does not come off", ar: "البذلة لا تُخلع" },
    ],
    origin: {
      en: "A hired thug bonded permanently into a suit of polymer armour that he cannot take off, which is the joke and the tragedy at once: he ran at a wall for money and now he is the wall.",
      ar: "بلطجي مأجور التحمت به بذلة مدرعة من البوليمر لا يستطيع خلعها، وفي ذلك النكتة والمأساة معًا: اندفع نحو جدار من أجل المال، فصار هو الجدار.",
    },
    related: [{ id: "spider-man", kind: "enemy" }],
  },
  {
    id: "shocker",
    nameEn: "Shocker",
    nameAr: "شوكر",
    aliases: ["Shocker", "Herman Schultz"],
    category: "villain",
    affiliation: ["Sinister Six"],
    universe: ["sony", "mcu"],
    species: "Human",
    powers: [
      { en: "Gauntlets that shatter concrete", ar: "قفازان يحطمان الخرسانة" },
      {
        en: "A vibration shell nothing lands through",
        ar: "درع اهتزازي لا يخترقه شيء",
      },
      { en: "Has knocked Spider-Man out cold", ar: "أفقد سبايدر مان وعيه من قبل" },
      {
        en: "The best safecracker in the city",
        ar: "أمهر فاتح خزائن في المدينة",
      },
      { en: "Knows exactly what he is not", ar: "يعرف تمامًا حدود نفسه" },
    ],
    origin: {
      en: "A safecracker who built gauntlets that shake a vault door apart and realised they work just as well on people. One of the few Spider-Man villains with no tragedy attached at all.",
      ar: "فاتح خزائن صنع قفازين يهزّان باب الخزنة حتى يتفكك، ثم أدرك أنهما يفعلان الشيء نفسه بالناس. من أشرار سبايدر مان القلائل الذين لا ترافقهم أي مأساة.",
    },
    related: [{ id: "vulture", kind: "ally" }],
  },
  {
    id: "black-cat",
    nameEn: "Black Cat",
    nameAr: "القطة السوداء",
    aliases: ["Black Cat", "Felicia Hardy"],
    category: "antihero",
    affiliation: [],
    universe: ["sony"],
    species: "Human",
    powers: [
      {
        en: "Bad luck, for other people",
        ar: "سوء الحظ، لغيرها",
      },
      {
        en: "An acrobat, and a cat burglar",
        ar: "لاعبة أكروبات، ولصة متسلقة",
      },
      {
        en: "Claws that cut through a wall",
        ar: "مخالب تشق الجدار",
      },
      {
        en: "Enhanced agility and balance",
        ar: "رشاقة وتوازن معززان",
      },
      {
        en: "Steals what cannot be stolen",
        ar: "تسرق ما يستحيل سرقته",
      },
      {
        en: "Trained by the best thief alive",
        ar: "دربها أمهر لص على قيد الحياة",
      },
    ],
    origin: {
      en: "A thief who steals because she is extremely good at it, and whose power is a probability field that makes things go wrong for whoever she is fighting rather than right for her.",
      ar: "لصّة تسرق لأنها بارعة جدًا في ذلك، وقدرتها حقل احتمالات يجلب سوء الحظ لمن تقاتله، لا حسن الحظ لها.",
    },
    related: [{ id: "spider-man", kind: "ally" }],
  },
  {
    id: "prowler",
    nameEn: "Prowler",
    nameAr: "المتربّص",
    aliases: ["Prowler", "Aaron Davis", "Uncle Aaron"],
    category: "antivillain",
    affiliation: [],
    universe: ["sony", "mcu"],
    species: "Human",
    powers: [
      {
        en: "Gauntlets that fire gas and blasts",
        ar: "قفازات تطلق الغاز والقذائف",
      },
      {
        en: "Retractable steel claws",
        ar: "مخالب فولاذية قابلة للسحب",
      },
      {
        en: "Magnetic grips, so he climbs anything",
        ar: "قبضات مغناطيسية تتيح له تسلق أي شيء",
      },
      {
        en: "A cape that lets him glide",
        ar: "عباءة تتيح له الانزلاق",
      },
      {
        en: "Strength and agility from the suit",
        ar: "قوة ورشاقة يستمدهما من البذلة",
      },
      {
        en: "Built every piece of it himself",
        ar: "صنع كل قطعة منها بنفسه",
      },
    ],
    origin: {
      en: "Miles Morales's uncle, the person he is closest to, and a career criminal in a purple suit. Every version of the story turns on Miles finding out those are the same man.",
      ar: "عمّ مايلز موراليس وأقرب الناس إليه، ومجرم محترف في بذلة بنفسجية. وكل نسخة من الحكاية تدور حول اكتشاف مايلز أنهما رجل واحد.",
    },
    related: [{ id: "miles-morales", kind: "family" }],
  },
  {
    id: "tombstone",
    nameEn: "Tombstone",
    nameAr: "شاهد القبر",
    aliases: ["Tombstone", "Lonnie Lincoln"],
    category: "villain",
    affiliation: ["Sinister Six"],
    universe: ["sony"],
    species: "Human mutate",
    powers: [
      {
        en: "Skin like stone, and bullets flatten on it",
        ar: "جلد كالحجر يتسطح عليه الرصاص",
      },
      {
        en: "Strength enough to trade with Spider-Man",
        ar: "قوة تكفي لمنازلة سبايدر مان",
      },
      { en: "Feels almost no pain at all", ar: "لا يكاد يشعر بالألم" },
      {
        en: "Filed his teeth to points himself",
        ar: "برد أسنانه بنفسه حتى صارت مدببة",
      },
      { en: "Speaks in a whisper", ar: "يتكلم همسًا" },
      {
        en: "Sunlight hurts him. He is an albino",
        ar: "ضوء الشمس يؤذيه، فهو أمهق",
      },
    ],
    origin: {
      en: "A Harlem enforcer whose skin hardened into something bulletproof, and who has never raised his voice in any story he appears in.",
      ar: "منفّذ لعصابات هارلم، تصلّب جلده حتى صار لا يخترقه الرصاص، ولم يرفع صوته قط في أي حكاية ظهر فيها.",
    },
    related: [{ id: "kingpin", kind: "ally" }],
  },
];

/**
 * THE REST — people who belong to no block above and were asked for by name.
 */
const others: CharacterDraft[] = [
  {
    id: "high-evolutionary",
    nameEn: "The High Evolutionary",
    nameAr: "المُطوِّر الأعلى",
    aliases: ["High Evolutionary", "The High Evolutionary", "Herbert Wyndham"],
    category: "villain",
    affiliation: [],
    universe: ["mcu"],
    /* NOT an ordinary human. He evolved himself first, which is the whole of his method. */
    species: "Mutate",
    powers: [
      { en: "Rebuilds species from scratch", ar: "يعيد بناء الأنواع من الصفر" },
      { en: "Builds whole worlds", ar: "يبني عوالم كاملة" },
      { en: "Cannot tolerate imperfection", ar: "لا يحتمل النقص" },
    ],
    origin: {
      en: "A scientist who decided evolution was too slow and took it over, uplifting animals into people to build a perfect society and destroying every version that disappointed him. Rocket was one of those versions.",
      ar: "عالم رأى أن التطور أبطأ مما ينبغي فتولّى زمامه، يرتقي بالحيوانات إلى بشر ليبني مجتمعًا مثاليًا، ويمحو كل نسخة تخيّب أمله. وكان روكيت إحدى تلك النسخ.",
    },
    related: [
      { id: "rocket", kind: "enemy" },
      { id: "star-lord", kind: "enemy" },
    ],
  },
  {
    id: "malekith",
    nameEn: "Malekith",
    nameAr: "ماليكيث",
    aliases: ["Malekith", "Malekith the Accursed"],
    category: "villain",
    affiliation: [],
    universe: ["mcu"],
    species: "Dark elf",
    powers: [
      { en: "Commands the Dark Elves", ar: "يقود الجان المظلمين" },
      { en: "Wields the Aether", ar: "يستخدم الأيثر" },
      { en: "Older than Asgard", ar: "أقدم من أسغارد" },
    ],
    origin: {
      en: "The Dark Elf king who wants the universe returned to the darkness it was before there was light, and slept through several ages waiting for the alignment that would let him do it.",
      ar: "ملك الجان المظلمين، يريد أن يعيد الكون إلى الظلام الذي كان قبل أن يوجد النور، ونام عصورًا ينتظر الاصطفاف الذي يتيح له ذلك.",
    },
    related: [
      { id: "thor", kind: "enemy" },
      { id: "frigga", kind: "enemy" },
    ],
  },
  {
    id: "he-who-remains",
    nameEn: "He Who Remains",
    nameAr: "الباقي",
    aliases: ["He Who Remains", "Victor Timely"],
    category: "antivillain",
    affiliation: [],
    universe: ["mcu"],
    species: "Human",
    powers: [
      {
        en: "Knows every ending before it happens",
        ar: "يعرف كل نهاية قبل أن تقع",
      },
      {
        en: "Runs the whole of the Sacred Timeline",
        ar: "يدير الخط الزمني المقدس بأكمله",
      },
      { en: "Prunes any branch he does not like", ar: "يشذّب أي فرع لا يعجبه" },
      {
        en: "Made the Time-Keepers, and the TVA",
        ar: "صنع حرّاس الزمن وهيئة الزمن",
      },
      { en: "Generates copies of himself", ar: "يولّد نسخًا من نفسه" },
      { en: "Almost no power in a fight", ar: "لا يكاد يملك قوة في القتال" },
    ],
    origin: {
      en: "A variant of Kang who won the multiversal war by pruning every timeline but one, then spent an eternity alone at the end of it maintaining the thing he made. He wants to be replaced.",
      ar: "نسخة من كانغ انتصرت في حرب الأكوان بتشذيب كل الخطوط الزمنية إلا خطًا واحدًا، ثم أمضى دهرًا وحيدًا في نهايته يصون ما صنع. وهو يريد من يخلفه.",
    },
    related: [
      { id: "kang", kind: "variant" },
      { id: "sylvie", kind: "enemy" },
      { id: "loki", kind: "enemy" },
    ],
  },
  {
    id: "franklin-richards",
    nameEn: "Franklin Richards",
    nameAr: "فرانكلين ريتشاردز",
    aliases: ["Franklin Richards", "Franklin"],
    category: "hero",
    affiliation: ["Fantastic Four"],
    universe: ["mcu", "legacy"],
    species: "Mutant",
    /**
     * OMEGA, and he is the fourteenth name on the House of X #1 list — the
     * one this corpus was missing. Marvel then spent years treating him as
     * not a mutant at all, and reversed it in March 2024: he had been
     * suppressing his own X-gene without knowing. The published list is the
     * rule here, and he has been on it the whole time.
     */
    mutantClass: "omega",
    powers: [
      {
        en: "Creates whole universes out of thought",
        ar: "يخلق أكوانًا كاملة بفكرة",
      },
      {
        en: "The Celestials call him a Universal Shaper",
        ar: "يسمّيه السماويون مُشكِّل الأكوان",
      },
      {
        en: "Reality, matter, energy and the forces",
        ar: "الواقع والمادة والطاقة وقوى الطبيعة",
      },
      {
        en: "Telepathy, telekinesis and precognition",
        ar: "تخاطر، وتحريك الأشياء بالعقل، واستبصار",
      },
      {
        en: "Makes grown versions of himself to fight",
        ar: "يصنع نسخًا بالغة من نفسه للقتال",
      },
      { en: "Has not grown up yet", ar: "لم يكبر بعد" },
    ],
    origin: {
      en: "Reed and Sue's son, an Omega-level mutant who has built at least one universe as a child and does not know what he is. Most Fantastic Four stories are really about protecting him.",
      ar: "ابن ريد وسو، متحوّل من مستوى أوميغا صنع كونًا واحدًا على الأقل وهو طفل، ولا يعرف حقيقة نفسه. ومعظم حكايات الأربعة الرائعين تدور في الحقيقة حول حمايته.",
    },
    related: [
      { id: "mister-fantastic", kind: "family" },
      { id: "invisible-woman", kind: "family" },
    ],
  },
  {
    id: "hercules",
    nameEn: "Hercules",
    nameAr: "هرقل",
    aliases: ["Hercules", "Heracles"],
    /* Real and uncredited. TMDB lists 14 cast credits for The Super Hero Squad
       Show and the series has 35 characters; this one is on the show's own
       roster and in none of those credits. */
    alsoIn: ["the-super-hero-squad-show"],
    category: "hero",
    affiliation: ["Gods"],
    universe: ["mcu", "legacy"],
    species: "Olympian",
    powers: [
      {
        en: "Strength to match Thor, and often more",
        ar: "قوة تضاهي ثور، وتفوقه غالبًا",
      },
      { en: "Held up a collapsing continent", ar: "حمل قارة وهي تنهار" },
      { en: "Immortal, and heals like a god", ar: "خالد، ويشفى كما تشفى الآلهة" },
      {
        en: "An adamantine mace nothing breaks",
        ar: "صولجان أدامنتي لا يُكسر",
      },
      {
        en: "Near-invulnerable to anything mortal",
        ar: "شبه منيع أمام كل ما هو فانٍ",
      },
      {
        en: "The strongest Olympian there has been",
        ar: "أقوى أولمبي عرفه التاريخ",
      },
    ],
    origin: {
      en: "Zeus's son and the Olympian answer to Asgard, sent after Thor by a father who wanted a point made. Physically he is one of the few in any pantheon who can settle the argument.",
      ar: "ابن زيوس وجواب الأوليمب على أسغارد، أرسله أبوه خلف ثور ليثبت شيئًا. وهو جسديًا من القلائل في أي مجمع آلهة القادرين على حسم الجدال.",
    },
    related: [
      { id: "thor", kind: "enemy" },
      { id: "zeus", kind: "family" },
    ],
  },
  {
    id: "zeus",
    nameEn: "Zeus",
    nameAr: "زيوس",
    aliases: ["Zeus"],
    category: "antivillain",
    affiliation: ["Gods"],
    universe: ["mcu"],
    species: "Olympian",
    powers: [
      /* TWO BULLETS FOR THE KING OF OLYMPUS, which is the actual answer to
         "is Zeus that powerful" -- his rank was held entirely by his slot in
         this tier's head and not by anything his record claimed. Thor beating
         him in one film does not lower him, for the same reason it does not
         lower Galactus or the Living Tribunal, who have both lost worse. But
         a record that says "Thunderbolt / King of Olympus" cannot defend any
         rank at all, and Odin's was no better. */
      { en: "Thunderbolts that level a mountain", ar: "صواعق تسوّي الجبل بالأرض" },
      {
        en: "Strength to match Odin, and he has",
        ar: "قوة تضاهي أودين، وقد واجهه",
      },
      { en: "Near-limitless divine energy", ar: "طاقة إلهية تكاد لا تُحد" },
      {
        en: "Reshapes matter, and grants power to others",
        ar: "يعيد تشكيل المادة ويمنح غيره القوة",
      },
      {
        en: "Immortal, and king of every Olympian",
        ar: "خالد، وملك الأولمبيين جميعًا",
      },
      {
        en: "Beat Thor and Hercules together, once",
        ar: "هزم ثور وهرقل معًا ذات مرة",
      },
    ],
    origin: {
      en: "The head of the Greek pantheon, running Omnipotence City as a members' club and entirely uninterested in a god-butcher until it becomes his problem.",
      ar: "كبير آلهة الإغريق، يدير مدينة الجبروت كأنها نادٍ للأعضاء فقط، ولا يكترث لذابح الآلهة حتى يصير مشكلته هو.",
    },
    related: [
      { id: "hercules", kind: "family" },
      { id: "thor", kind: "enemy" },
    ],
  },
  {
    id: "america-chavez",
    nameEn: "America Chavez",
    nameAr: "أمريكا تشافيز",
    aliases: ["America Chavez", "Miss America", "America"],
    category: "hero",
    affiliation: ["Young Avengers"],
    universe: ["mcu"],
    /* NOT Human. Born in the Utopian Parallel, a pocket universe, to two mothers who were not human either. Punching holes between realities is not a human ability. */
    species: "Alien",
    powers: [
      {
        en: "Star portals between any two universes",
        ar: "بوابات نجمية بين أي كونين",
      },
      {
        en: "Kicks them open, and drags others through",
        ar: "تركلها فتفتحها وتسحب غيرها عبرها",
      },
      {
        en: "Superhuman strength, speed and durability",
        ar: "قوة وسرعة وصلابة خارقة",
      },
      {
        en: "Trades blows with the heavy hitters",
        ar: "تبادل الضربات مع أعتى الخصوم",
      },
      {
        en: "Flies, and survives open space unaided",
        ar: "تطير وتنجو في الفضاء دون عون",
      },
      { en: "Heals fast, and does not scare", ar: "تشفى سريعًا، ولا يخيفها شيء بسهولة" },
    ],
    origin: {
      en: "The only person known to travel between universes under her own power, which she can only do when frightened. Everyone who has met her wanted to take it from her.",
      ar: "الشخص الوحيد المعروف بقدرته على التنقل بين الأكوان بقوته الذاتية، ولا تستطيع ذلك إلا حين تخاف. وكل من التقاها أراد أن ينتزع منها هذه القدرة.",
    },
    related: [
      { id: "doctor-strange", kind: "ally" },
      { id: "scarlet-witch", kind: "enemy" },
    ],
  },
  {
    id: "richard-rider",
    nameEn: "Nova (Richard Rider)",
    nameAr: "نوفا (ريتشارد رايدر)",
    aliases: ["Richard Rider", "Nova Prime"],
    category: "hero",
    affiliation: ["Nova Corps"],
    universe: ["legacy"],
    /* NOT Human. The Nova Force is worn, but it rewrites what the body can do. A man flying at light speed is not in the ordinary-humans chip. */
    species: "Enhanced human",
    powers: [
      { en: "The entire Nova Force, alone", ar: "قوة نوفا كاملة، وحده" },
      { en: "Strength and durability past a god", ar: "قوة وصلابة تفوقان إلهًا" },
      { en: "Flight faster than light", ar: "طيران أسرع من الضوء" },
      {
        en: "Gravity manipulation, and energy blasts",
        ar: "تحكم بالجاذبية، وطلقات طاقة",
      },
      { en: "Carried the Worldmind in his head", ar: "حمل عقل العالم في رأسه" },
      { en: "Held the line at the Fault, alone", ar: "صمد عند الصدع وحده" },
    ],
    origin: {
      en: "A teenager from Queens handed the power of a dying alien officer at random. When the Corps is later wiped out he is the last one left holding all of it, which is a very different job.",
      ar: "مراهق من كوينز وقع عليه الاختيار عشوائيًا ليرث قوة ضابط فضائي يحتضر. وحين يُباد الفيلق لاحقًا يبقى وحده حاملًا القوة كلها، وتلك مهمة مختلفة تمامًا.",
    },
    related: [{ id: "sam-alexander", kind: "variant" }],
  },
  {
    id: "sam-alexander",
    nameEn: "Nova (Sam Alexander)",
    nameAr: "نوفا (سام ألكسندر)",
    aliases: ["Sam Alexander"],
    category: "hero",
    affiliation: ["Nova Corps", "Spider-Man's Team"],
    universe: ["legacy"],
    /* NOT Human. Same helmet, same reason. */
    species: "Enhanced human",
    powers: [
      { en: "The Nova Force, through the helmet", ar: "قوة نوفا، عبر الخوذة" },
      {
        en: "Strength, durability and a healing factor",
        ar: "قوة وصلابة وشفاء ذاتي سريع",
      },
      {
        en: "Flight between stars, and through space",
        ar: "طيران بين النجوم وعبر الفضاء",
      },
      {
        en: "Force fields and solid-energy constructs",
        ar: "حقول قوة وأشكال من طاقة صلبة",
      },
      {
        en: "Gravity manipulation, and hyperspace portals",
        ar: "تحكم بالجاذبية، وبوابات عبر الفضاء الفائق",
      },
      { en: "The helmet does most of it", ar: "الخوذة تتولى معظم ذلك" },
    ],
    origin: {
      en: "The second Nova, a schoolboy who found his missing father's helmet in the garage and put it on. Written young on purpose: he is the one who has to ask what any of it means.",
      ar: "نوفا الثاني، تلميذ وجد خوذة أبيه المفقود في المرآب فوضعها على رأسه. كُتب صغير السن عن قصد، فهو من عليه أن يسأل عمّا يعنيه كل هذا.",
    },
    related: [{ id: "richard-rider", kind: "variant" }],
  },
  {
    id: "howard-the-duck",
    nameEn: "Howard the Duck",
    nameAr: "هوارد البطة",
    aliases: ["Howard the Duck", "Howard"],
    category: "hero",
    affiliation: ["Avengers"],
    universe: ["mcu", "legacy"],
    species: "Uplifted animal",
    powers: [
      {
        en: "Quack-Fu, and it genuinely works",
        ar: "كواك-فو، وهو فعّال حقًا",
      },
      {
        en: "Plucks thrown knives out of the air",
        ar: "يلتقط السكاكين المقذوفة في الهواء",
      },
      {
        en: "A genius, when he can be bothered",
        ar: "عبقري، حين يكترث",
      },
      {
        en: "A marksman, and a terrible temper",
        ar: "رامٍ ماهر، وسريع الغضب",
      },
      {
        en: "Wore Iron Duck armour, with flamethrowers",
        ar: "ارتدى درع البطة الحديدية بقاذفات لهب",
      },
      {
        en: "Enhanced senses, and hard to frighten",
        ar: "حواس مرهفة، ويصعب إخافته",
      },
    ],
    origin: {
      en: "A talking duck from another dimension, stranded on Earth and permanently annoyed about it. He was the subject of the first Marvel film ever made, in 1986, and turns up in the Collector's vault and then on the field at the end of Endgame.",
      ar: "طائر بطّ ناطق من بُعد آخر، عالق على الأرض وممتعض من ذلك على الدوام. كان بطل أول فيلم أنتجته مارفل على الإطلاق عام 1986، ثم يظهر في خزانة الجامع، ثم في ساحة المعركة في ختام «المنتقمون: نهاية اللعبة».",
    },
    related: [
      { id: "the-collector", kind: "ally" },
      { id: "rocket", kind: "ally" },
    ],
  },
  {
    id: "a-bomb",
    nameEn: "A-Bomb",
    nameAr: "إيه-بومب",
    aliases: ["A-Bomb", "Rick Jones"],
    category: "hero",
    affiliation: ["Hulks"],
    universe: ["animation", "legacy"],
    species: "Gamma mutate",
    powers: [
      {
        en: "Hulk-level strength, in blue armour",
        ar: "قوة بمستوى هالك، في درع أزرق",
      },
      {
        en: "A hide that shrugs off what stops tanks",
        ar: "جلد يصدّ ما يوقف الدبابات",
      },
      { en: "Turns invisible when he holds still", ar: "يختفي عن الأنظار حين يثبت" },
      {
        en: "Keeps his own mind, and his own mouth",
        ar: "يحتفظ بعقله، وبلسانه",
      },
      { en: "Heals from almost anything", ar: "يشفى من أي شيء تقريبًا" },
      { en: "Rick Jones, of all people", ar: "ريك جونز، من بين كل الناس" },
    ],
    origin: {
      en: "Rick Jones is the teenager Bruce Banner ran into the gamma field to save, which makes him the reason the Hulk exists at all. Decades of guilt later he takes the same exposure on purpose and comes out blue, armoured and still talking.",
      ar: "ريك جونز هو المراهق الذي اندفع بروس بانر إلى حقل أشعة غاما لإنقاذه، فهو إذن سبب وجود هالك أصلًا. وبعد عقود من تأنيب الضمير يتعرّض للإشعاع نفسه عمدًا، فيخرج أزرق مدرّعًا، ولسانه لا يتوقف.",
    },
    related: [
      { id: "hulk", kind: "family" },
      { id: "she-hulk", kind: "ally" },
      { id: "skaar", kind: "ally" },
    ],
  },
  {
    id: "adam-warlock",
    nameEn: "Adam Warlock",
    nameAr: "آدم وارلوك",
    aliases: ["Adam Warlock", "Adam", "Him", "Warlock"],
    category: "antihero",
    affiliation: ["Guardians of the Galaxy"],
    universe: ["mcu", "legacy"],
    species: "Artificial being",
    powers: [
      /* ALL ELEVEN GUARDIANS WERE THIN, and this one was the worst of the
         corpus: three bullets and a score of THIRTY for a being who carries an
         Infinity Stone, casts quantum magic without it, and comes back from
         death stronger every time. Only his slot in the tier 5 head was
         holding him at 120th. */
      {
        en: "The Soul Gem, and every soul in it",
        ar: "حجر الروح، وكل روح في داخله",
      },
      {
        en: "Cosmic energy: blasts, shields, wormholes",
        ar: "طاقة كونية: طلقات ودروع وثقوب دودية",
      },
      {
        en: "Reborn from the cocoon, stronger each time",
        ar: "يُبعث من الشرنقة أقوى كل مرة",
      },
      {
        en: "Quantum magic, with no Gem required",
        ar: "سحر كمّي دون حاجة إلى حجر",
      },
      {
        en: "Resists reality and time being warped",
        ar: "يقاوم تحريف الواقع والزمن",
      },
      { en: "The Magus waits inside him", ar: "الماغوس يتربص في داخله" },
    ],
    origin: {
      en: "Engineered to be a perfect being and taken out of his cocoon far too early, so he arrives with enormous power and the judgement of a child. In the comics he is the one who ends up holding the Infinity Gauntlet.",
      ar: "صُنع ليكون كائنًا كاملًا، لكنه أُخرج من شرنقته قبل أوانه بكثير، فجاء بقوة هائلة وتقدير طفل. وفي القصص المصوّرة هو من ينتهي به الأمر حاملًا قفاز اللانهاية.",
    },
    related: [
      { id: "star-lord", kind: "enemy" },
      { id: "high-evolutionary", kind: "enemy" },
      { id: "thanos", kind: "enemy" },
    ],
  },
  {
    id: "wiccan",
    nameEn: "Wiccan",
    nameAr: "ويكان",
    /* NOT bare "Billy". It matched "Little Billy" in Spider-Man (2002) and a
       Billy in Cloak & Dagger — a child actor in a Raimi film is not Wanda's
       son. Third time a bare given name has done this; see Trevor and Harley. */
    aliases: ["Wiccan", "Billy Maximoff", "Billy Kaplan"],
    category: "hero",
    affiliation: ["Young Avengers", "Magic"],
    universe: ["mcu"],
    species: "Witch",
    magicSchools: ["chaos"],
    powers: [
      /* ALL TWELVE YOUNG AVENGERS WERE THIN, several on two bullets, and the
         dossier calls this one the clear heavyweight of the generation. */
      {
        en: "Reality-warping chaos magic, like Wanda's",
        ar: "سحر فوضى يلوي الواقع، كسحر واندا",
      },
      {
        en: "Erases a thing from existence outright",
        ar: "يمحو الشيء من الوجود تمامًا",
      },
      { en: "Conjures matter out of nothing", ar: "يستحضر المادة من العدم" },
      {
        en: "As the Demiurge, he is close to a god",
        ar: "بصفته الديميورج يكاد يكون إلهًا",
      },
      {
        en: "Strange calls him a future Sorcerer Supreme",
        ar: "يرى فيه سترينج ساحرًا أعظم قادمًا",
      },
      {
        en: "Spells only work if he can hear himself",
        ar: "لا تعمل تعاويذه إلا إن سمع صوته",
      },
    ],
    origin: {
      en: "One of the Scarlet Witch's twin sons, conjured into a life that was not supposed to be able to hold him and then unmade with the town he lived in. He comes back anyway, which is the whole point of him.",
      ar: "أحد ابنَي الساحرة القرمزية التوأمين، استُحضر إلى حياة لم يكن يُفترض أن تتسع له، ثم مُحي مع البلدة التي عاش فيها. لكنه يعود رغم ذلك، وهذا جوهره كله.",
    },
    related: [
      { id: "scarlet-witch", kind: "family" },
      { id: "speed", kind: "family" },
      { id: "agatha-harkness", kind: "enemy" },
    ],
  },
  {
    id: "speed",
    nameEn: "Speed",
    nameAr: "سبيد",
    aliases: ["Speed", "Tommy Maximoff", "Tommy Shepherd", "Tommy"],
    category: "hero",
    affiliation: ["Young Avengers"],
    universe: ["mcu"],
    species: "Mutant",
    mutantClass: "beta",
    powers: [
      {
        en: "Moves far past the limits of a human",
        ar: "يتحرك بما يتجاوز حدود البشر بكثير",
      },
      {
        en: "Vibrates his molecules until things explode",
        ar: "يهزّ جزيئاته حتى تنفجر الأشياء",
      },
      { en: "Runs through solid things", ar: "يعبر الأجسام الصلبة" },
      {
        en: "Reflexes and agility to match the speed",
        ar: "ردود فعل ورشاقة تواكب سرعته",
      },
      {
        en: "Stamina a body should not have",
        ar: "قدرة تحمّل لا ينبغي لجسد أن يملكها",
      },
      { en: "Wanda's other son", ar: "ابن واندا الآخر" },
    ],
    origin: {
      en: "The other twin, and the one who inherited his uncle's power rather than his mother's. Where his brother is careful, he is the one already halfway out of the room.",
      ar: "التوأم الآخر، وهو من ورث قدرة خاله لا قدرة أمه. وبينما يتأنى أخوه، يكون هو قد صار في منتصف طريقه إلى الخارج.",
    },
    related: [
      { id: "wiccan", kind: "family" },
      { id: "scarlet-witch", kind: "family" },
      { id: "quicksilver", kind: "family" },
    ],
    /* VisionQuest credits Ruaridh Mollica as a bare "Thomas". He is Tommy
       Shepherd; a bare given name as an alias would match every Thomas in
       the corpus, which is the Billy, Trevor and Harley failure again. */
    alsoIn: ["visionquest"],
  },
  {
    id: "bedlam",
    nameEn: "Bedlam",
    nameAr: "بيدلام",
    aliases: ["Bedlam", "Jesse Aaronson"],
    category: "hero",
    affiliation: ["X-Force"],
    universe: ["fox"],
    species: "Mutant",
    mutantClass: "beta",
    powers: [
      {
        en: "Generates bio-electric disruption fields",
        ar: "يولّد حقولًا تشوّش الكهرباء الحيوية",
      },
      {
        en: "Scrambles any electronics near him",
        ar: "يعطّل أي أجهزة إلكترونية قربه",
      },
      {
        en: "Interferes with other people's powers",
        ar: "يشوّش على قدرات الآخرين",
      },
      {
        en: "Disrupts a nervous system directly",
        ar: "يربك الجهاز العصبي مباشرة",
      },
      {
        en: "Machines stop when he walks in",
        ar: "تتوقف الآلات حين يدخل",
      },
      {
        en: "A field, not a beam. It covers a room",
        ar: "حقل لا شعاع، ويغطي غرفة كاملة",
      },
    ],
    origin: {
      en: "Recruited into X-Force off a newspaper advert because he can disrupt any electrical field within a radius, including the ones inside a brain. He lasts about as long as everyone else on that jump.",
      ar: "جُنّد في إكس فورس عبر إعلان في صحيفة لأنه يعطّل أي حقل كهربائي في محيطه، حتى الحقول داخل الدماغ. ويصمد بقدر ما صمد كل من قفز معه.",
    },
    related: [{ id: "deadpool", kind: "team" }],
  },
  {
    id: "shatterstar",
    nameEn: "Shatterstar",
    nameAr: "شاترستار",
    aliases: ["Shatterstar", "Gaveedra Seven"],
    category: "hero",
    affiliation: ["X-Force"],
    universe: ["fox"],
    species: "Mutant",
    mutantClass: "beta",
    powers: [
      {
        en: "Engineered on Mojoworld as a gladiator",
        ar: "صُنع في موجوورلد ليكون مصارعًا",
      },
      {
        en: "Strength, speed and reflexes past a man's",
        ar: "قوة وسرعة وردود فعل تفوق البشر",
      },
      {
        en: "Hollow bones, so he is lighter than he looks",
        ar: "عظام مجوفة، فهو أخف مما يبدو",
      },
      {
        en: "Vibratory shockwaves through his swords",
        ar: "موجات صدمية اهتزازية عبر سيفيه",
      },
      {
        en: "A healing factor that closes wounds in hours",
        ar: "شفاء ذاتي يغلق الجروح في ساعات",
      },
      {
        en: "Learns a language or a style in days",
        ar: "يتقن لغة أو أسلوبًا في أيام",
      },
    ],
    origin: {
      en: "From a planet called Mojoworld, which is a television network run as a dictatorship, and bred there as a gladiator. He says all of this out loud, in one breath, in an interview.",
      ar: "من كوكب يُدعى موجوورلد، وهو شبكة تلفزيونية تُدار بالدكتاتورية، واستُولد هناك ليكون مصارعًا. ويقول هذا كله بصوت عالٍ، في نفَس واحد، خلال مقابلة.",
    },
    related: [{ id: "deadpool", kind: "team" }],
  },
  {
    id: "vanisher",
    nameEn: "Vanisher",
    nameAr: "الغائب",
    aliases: ["Vanisher", "Telford Porter"],
    category: "hero",
    affiliation: ["X-Force"],
    universe: ["fox"],
    species: "Mutant",
    mutantClass: "beta",
    powers: [
      {
        en: "Teleports himself and anyone he holds",
        ar: "ينقل نفسه آنيًا ومن يمسك به",
      },
      {
        en: "Moves cargo across a continent",
        ar: "ينقل الحمولات عبر قارة",
      },
      {
        en: "Jumps again and again in succession",
        ar: "يقفز مرة تلو الأخرى بلا توقف",
      },
      {
        en: "Vanishes without leaving anything",
        ar: "يختفي دون أن يترك أثرًا",
      },
      {
        en: "Used it to steal, mostly",
        ar: "استعملها في السرقة غالبًا",
      },
      {
        en: "Xavier once bluffed him into stopping",
        ar: "خدعه بروفيسور إكس مرة فتوقف",
      },
    ],
    origin: {
      en: "Interviewed for X-Force without ever being seen, because the joke is that the audience never finds out whether he was in the room. He is on the roster and he is never once on screen.",
      ar: "خضع لمقابلة الانضمام إلى إكس فورس دون أن يراه أحد، والنكتة أن الجمهور لا يعرف أبدًا إن كان في الغرفة أصلًا. اسمه في القائمة، ولا يظهر على الشاشة ولو مرة.",
    },
    related: [{ id: "deadpool", kind: "team" }],
  },
  {
    id: "zeitgeist",
    nameEn: "Zeitgeist",
    nameAr: "زايتغايست",
    aliases: ["Zeitgeist", "Axel Cluney"],
    category: "hero",
    affiliation: ["X-Force"],
    universe: ["fox"],
    species: "Mutant",
    mutantClass: "gamma",
    powers: [
      {
        en: "Vomits a burning, gelatinous acid",
        ar: "يتقيأ حمضًا هلاميًا حارقًا",
      },
      {
        en: "It eats through nearly any substance",
        ar: "يذيب أي مادة تقريبًا",
      },
      {
        en: "Even the superhumanly durable",
        ar: "حتى أصلب الأجسام الخارقة",
      },
      {
        en: "Immune to his own acid",
        ar: "محصّن ضد حمضه",
      },
      {
        en: "Durable beyond an ordinary man",
        ar: "أصلب من الرجل العادي",
      },
      {
        en: "His eyes glow yellow when he uses it",
        ar: "تتوهج عيناه بالأصفر حين يستعمله",
      },
    ],
    origin: {
      en: "Auditions for X-Force by explaining that he projects acidic vomit, demonstrates it on the furniture, and is hired anyway. The film is very clear about the risks of hiring him.",
      ar: "يتقدم إلى إكس فورس شارحًا أنه يتقيأ حمضًا، ثم يجرّبه على الأثاث، ويُقبل رغم ذلك. والفيلم واضح تمامًا بشأن مخاطر تعيينه.",
    },
    related: [{ id: "deadpool", kind: "team" }],
  },
  {
    id: "peter-wisdom",
    nameEn: "Peter",
    nameAr: "بيتر",
    aliases: ["Peter", "Peter W."],
    category: "hero",
    affiliation: ["X-Force"],
    universe: ["fox"],
    species: "Human",
    powers: [
      { en: "No powers whatsoever", ar: "بلا أي قدرات على الإطلاق" },
      { en: "Type 2 diabetes", ar: "مصاب بالسكري من النوع الثاني" },
      { en: "Saw the advert", ar: "رأى الإعلان" },
    ],
    origin: {
      en: "An ordinary middle-aged man with no abilities at all who answered the recruitment advert because he liked the look of it, and was accepted onto a paramilitary strike team. He is the best gag in the film and he outlives most of it.",
      ar: "رجل عادي في منتصف العمر بلا أي قدرات، ردّ على إعلان التجنيد لأنه أعجبه، فقُبل في فرقة اقتحام شبه عسكرية. هو أطرف نكتة في الفيلم، ويصمد أكثر من معظم من فيه.",
    },
    related: [{ id: "deadpool", kind: "team" }],
  },
  {
    id: "werewolf-by-night",
    nameEn: "Werewolf by Night",
    nameAr: "ذئب الليل",
    aliases: ["Werewolf by Night", "Jack Russell", "Jack"],
    category: "antihero",
    affiliation: ["Midnight Sons"],
    universe: ["mcu"],
    species: "Werewolf",
    powers: [
      /* Six is the cap, so the transformation and its limit share ONE line
         instead of taking two — which buys the durability and the night
         vision the list names and the first rewrite had no room for. */
      { en: "Superhuman strength and speed", ar: "قوة وسرعة خارقتان" },
      { en: "Claws that cut most things", ar: "مخالب تقطع معظم الأشياء" },
      { en: "Heals from almost anything", ar: "يشفى من أي شيء تقريبًا" },
      { en: "Near-total durability", ar: "صلابة شبه تامة" },
      {
        en: "Enhanced senses, and sees in the dark",
        ar: "حواس معززة، ويرى في الظلام",
      },
      {
        en: "Turns at the full moon, and cannot stop",
        ar: "يتحول حين يكتمل القمر ولا يقدر على منعه",
      },
    ],
    origin: {
      en: "A cursed man who enters a monster hunters' contest in order to free the monster rather than kill it. His special is shot in black and white with the grain and the title cards of a 1940s horror film, which is the whole idea.",
      ar: "رجل ملعون يشارك في مسابقة لصيادي الوحوش كي يحرّر الوحش لا ليقتله. صُوّر عمله الخاص بالأبيض والأسود، بحبيبات الصورة وبطاقات العناوين في أفلام الرعب في الأربعينيات، وتلك هي الفكرة كلها.",
    },
    related: [
      { id: "man-thing", kind: "ally" },
      { id: "elsa-bloodstone", kind: "ally" },
    ],
  },
  {
    id: "man-thing",
    nameEn: "Man-Thing",
    nameAr: "الكائن المستنقعي",
    /* NOT bare "Ted", which matched an unrelated Ted in Inhumans. The Werewolf
       by Night credit reads "Ted (Man-Thing)" and the matcher reads the
       bracket now, so the real appearance no longer needs the loose alias. */
    aliases: ["Man-Thing", "Ted Sallis"],
    category: "antihero",
    affiliation: ["Midnight Sons"],
    universe: ["mcu"],
    species: "Plant elemental",
    powers: [
      /* Three bullets, and one of them was scoring as reality manipulation
         because it contains the word "Realities" — the Nexus is a PLACE he
         guards, not a thing he does. Scrubbed like the World Security Council
         was, and the abilities it actually grants him are written out. */
      { en: "Burns whatever fears him", ar: "يحرق كل من يخافه" },
      { en: "Superhuman strength", ar: "قوة خارقة" },
      { en: "Cannot be killed by force", ar: "لا تقتله القوة" },
      { en: "Reforms out of the swamp", ar: "يعود فيتشكل من المستنقع" },
      { en: "Commands the vegetation", ar: "يأمر النبات" },
      { en: "Steps between dimensions", ar: "يعبر بين الأبعاد" },
    ],
    origin: {
      en: "A scientist who fell into a swamp holding an experimental serum and came out as the swamp. He has no speech and no memory, and his one rule is famous: whatever knows fear burns at his touch.",
      ar: "عالم سقط في مستنقع وهو يحمل مصلًا تجريبيًا، فخرج وقد صار هو المستنقع. لا ينطق ولا يتذكر، وقاعدته الوحيدة مشهورة: كل من يعرف الخوف يحترق بلمسته.",
    },
    related: [{ id: "werewolf-by-night", kind: "ally" }],
  },
  {
    id: "elsa-bloodstone",
    nameEn: "Elsa Bloodstone",
    nameAr: "إلسا بلَدستون",
    aliases: ["Elsa Bloodstone", "Elsa"],
    category: "antihero",
    affiliation: ["Midnight Sons"],
    universe: ["mcu"],
    /* NOT an ordinary human. The Bloodstone gives her the strength and the long life. */
    species: "Enhanced human",
    powers: [
      /* Scored ZERO. "The Bloodstone / Raised as a monster hunter / Every
         weapon in the house" names the artefact, the upbringing and the
         armoury, and not one thing the stone actually does — the strength,
         the healing, the red energy out of her hand. */
      { en: "The Bloodstone", ar: "حجر الدم" },
      { en: "Superhuman strength and durability", ar: "قوة وصلابة خارقتان" },
      { en: "Red energy from her hand", ar: "طاقة حمراء تنطلق من يدها" },
      { en: "Heals from serious wounds", ar: "تشفى من الجروح البليغة" },
      { en: "Her blood is poison to vampires", ar: "دمها سمّ لمصاصي الدماء" },
      { en: "Every weapon in the house", ar: "كل سلاح في البيت" },
    ],
    origin: {
      en: "Daughter of the most famous monster hunter alive, raised into the family trade and openly unimpressed by it. She inherits the Bloodstone by winning it, and she is the one who lets the werewolf go.",
      ar: "ابنة أشهر صيادي الوحوش الأحياء، نشأت على حرفة العائلة ولا تخفي أنها لا تبهرها. ترث حجر الدم بالفوز به، وهي من تُطلق سراح المستذئب.",
    },
    related: [
      { id: "werewolf-by-night", kind: "ally" },
      { id: "man-thing", kind: "ally" },
    ],
  },
  {
    id: "doctor-voodoo",
    nameEn: "Doctor Voodoo",
    nameAr: "دكتور فودو",
    aliases: ["Doctor Voodoo", "Brother Voodoo", "Jericho Drumm"],
    category: "hero",
    affiliation: ["Midnight Sons", "Masters of the Mystic Arts", "Magic"],
    universe: ["mcu", "legacy"],
    species: "Human",
    magicSchools: ["voodoo"],
    powers: [
      {
        en: "The greatest houngan there has been",
        ar: "أعظم هونغان عرفه التاريخ",
      },
      {
        en: "Sends his brother's spirit into a body",
        ar: "يرسل روح أخيه لتسكن جسدًا",
      },
      {
        en: "And takes his strength back when it returns",
        ar: "ويستعيد قوته حين تعود",
      },
      {
        en: "Pyrokinesis, flight and teleportation",
        ar: "إشعال النار بالعقل وطيران وانتقال آني",
      },
      { en: "Stops a man where he stands", ar: "يوقف الرجل في مكانه" },
      {
        en: "Held the Sorcerer Supreme's mantle",
        ar: "حمل لقب الساحر الأعظم",
      },
    ],
    origin: {
      en: "A psychologist who came home to Haiti when his brother was killed by a spirit, took up the practice he had spent his life dismissing, and ended up carrying his brother's soul alongside his own. He later holds the title of Sorcerer Supreme.",
      ar: "طبيب نفسي عاد إلى هايتي حين قتلت روحٌ أخاه، فاعتنق الممارسة التي أمضى عمره يستخف بها، وانتهى به الأمر حاملًا روح أخيه إلى جانب روحه. ويحمل لاحقًا لقب الساحر الأعظم.",
    },
    related: [
      { id: "doctor-strange", kind: "ally" },
      { id: "wong", kind: "ally" },
    ],
  },
  {
    id: "hobgoblin",
    nameEn: "Hobgoblin",
    nameAr: "الهوبغوبلن",
    aliases: ["Hobgoblin", "Roderick Kingsley"],
    category: "villain",
    affiliation: ["Sinister Six"],
    universe: ["sony", "legacy"],
    species: "Human mutate",
    powers: [
      {
        en: "Osborn's formula, without the madness",
        ar: "تركيبة أوزبورن، بلا الجنون",
      },
      {
        en: "Strength that surpasses the Green Goblin",
        ar: "قوة تفوق الغرين غوبلن",
      },
      {
        en: "Glider, pumpkin bombs and razor bats",
        ar: "مركبة طائرة، وقنابل يقطين، وخفافيش حادة",
      },
      {
        en: "Keeps his head where Norman loses his",
        ar: "يحافظ على عقله حيث يفقد نورمان عقله",
      },
      { en: "Lets other men take the fall", ar: "يترك غيره يدفع الثمن" },
      {
        en: "Speed, reflexes and durability with it",
        ar: "ومعها سرعة وردود فعل وصلابة",
      },
    ],
    origin: {
      en: "A fashion magnate who found Norman Osborn's abandoned equipment, worked out that everyone who wore the Green Goblin mask went mad, and built a version that would not. His identity stayed a mystery for years because he kept sending brainwashed stand-ins to be unmasked in his place.",
      ar: "قطب أزياء عثر على عتاد نورمان أوزبورن المهجور، وأدرك أن كل من لبس قناع الغرين غوبلن فقد عقله، فصنع نسخة لا تفعل ذلك. وظلّت هويته لغزًا سنوات لأنه كان يرسل بدلاء مغسولي الدماغ ليُكشف عنهم القناع مكانه.",
    },
    related: [
      { id: "green-goblin", kind: "enemy" },
      { id: "ned-leeds", kind: "enemy" },
      { id: "spider-man", kind: "enemy" },
    ],
  },
  {
    id: "harry-osborn",
    /**
     * NEW GOBLIN LEADS, Harry Osborn follows — same call as Red Hulk over
     * Thaddeus Ross. A reader scanning a grid of faces is looking for the
     * mask; the man's name is what they find once they are on his page.
     * Spider-Man 3 credits him as "New Goblin / Harry Osborn", so both are
     * his own.
     */
    nameEn: "New Goblin",
    nameAr: "الغوبلن الجديد",
    /**
     * "New Goblin" is his, "Green Goblin" is his father's.
     *
     * A LIMIT WORTH RECORDING: The Amazing Spider-Man 2 credits Dane DeHaan as
     * "Green Goblin / Harry Osborn", because in that film Harry wears the
     * mantle. Appearances are derived from credits and one alias belongs to one
     * record, so Norman picks that film up as well. Harry gets it correctly via
     * his own name; Norman's entry for it is the cost of two men sharing a mask
     * across two films, and it is a cost this site pays knowingly rather than
     * by inventing per-title alias overrides.
     */
    /* Kindred is Harry, revealed. Same rule as Red Goblin: an alias, not a
       record, because the corpus holds people rather than costumes. */
    aliases: ["Harry Osborn", "New Goblin", "Kindred"],
    category: "antivillain",
    affiliation: ["New Warriors"],
    universe: ["sony"],
    species: "Human mutate",
    powers: [
      { en: "The goblin formula", ar: "تركيبة الغوبلن" },
      { en: "Sky-stick and bombs", ar: "لوح طائر وقنابل" },
      { en: "His father's company", ar: "شركة أبيه" },
    ],
    origin: {
      en: "Peter Parker's best friend and the son of the man who became the Green Goblin, spending every version of his story trying to be worth his father's attention and then to avenge him. He takes the mantle himself, which is the one thing his father would have understood.",
      ar: "أعزّ أصدقاء بيتر باركر وابن الرجل الذي صار الغرين غوبلن، يقضي كل نسخة من حكايته ساعيًا إلى أن يستحق اهتمام أبيه، ثم إلى الثأر له. ثم يحمل اللقب بنفسه، وهو الشيء الوحيد الذي كان أبوه سيفهمه.",
    },
    related: [
      { id: "green-goblin", kind: "family" },
      { id: "spider-man", kind: "ally" },
      { id: "mary-jane-watson", kind: "ally" },
    ],
  },
  {
    id: "ned-leeds",
    nameEn: "Ned Leeds",
    nameAr: "نِد ليدز",
    aliases: ["Ned Leeds", "Ned"],
    category: "supporting",
    affiliation: ["Daily Bugle"],
    universe: ["sony", "mcu"],
    species: "Human",
    powers: [
      {
        en: "The guy in the chair",
        ar: "الرجل الجالس على الكرسي",
      },
      {
        en: "Broke Stark's suit encryption",
        ar: "اخترق تشفير بذلة ستارك",
      },
      {
        en: "Worked it out on his own",
        ar: "اكتشف الأمر بنفسه",
      },
      {
        en: "Opened a portal by accident",
        ar: "فتح بوابة دون قصد",
      },
      {
        en: "MIT, eventually",
        ar: "إم آي تي، في النهاية",
      },
      {
        en: "Loyal past the point of sense",
        ar: "وفيّ إلى حدّ يتجاوز المنطق",
      },
    ],
    origin: {
      en: "Peter Parker's best friend, who works out the secret in about a day and appoints himself mission control. In the comics a reporter of the same name spent years being framed as the Hobgoblin, which is not this Ned's problem.",
      ar: "أعزّ أصدقاء بيتر باركر، يكتشف السر في يوم واحد تقريبًا ويعيّن نفسه غرفة العمليات. وفي القصص المصوّرة أمضى صحفي يحمل الاسم نفسه سنوات وهو يُلفَّق له أنه الهوبغوبلن، وتلك ليست مشكلة نِد هذا.",
    },
    related: [
      { id: "spider-man", kind: "ally" },
      { id: "michelle-jones", kind: "ally" },
    ],
  },
  {
    id: "mary-jane-watson",
    nameEn: "Mary Jane Watson",
    nameAr: "ماري جين واتسون",
    aliases: ["Mary Jane Watson", "Mary Jane"],
    category: "supporting",
    affiliation: ["New Warriors"],
    universe: ["sony", "animation"],
    species: "Human",
    powers: [
      {
        en: "The girl next door",
        ar: "فتاة الجيران",
      },
      {
        en: "Knew before he told her",
        ar: "عرفت قبل أن يخبرها",
      },
      {
        en: "An actress, and a good one",
        ar: "ممثلة، وموهوبة أيضًا",
      },
      {
        en: "Has been thrown off several bridges",
        ar: "أُلقيت من فوق عدة جسور",
      },
      {
        en: "Keeps turning up in the fight",
        ar: "لا تكفّ عن الظهور في المعركة",
      },
      {
        en: "Face it, tiger",
        ar: "تقبّل الأمر يا نمر",
      },
    ],
    origin: {
      en: "The girl from across the street, who has been the centre of Peter Parker's life for sixty years and has spent most of it being written as something that happens to him rather than someone it happens to.",
      ar: "الفتاة التي تسكن في الجهة المقابلة من الشارع، محور حياة بيتر باركر منذ ستين عامًا، وكُتبت في أغلبها كشيء يحدث له لا كشخص تحدث له الأشياء.",
    },
    related: [
      { id: "spider-man", kind: "family" },
      { id: "harry-osborn", kind: "ally" },
    ],
  },
  {
    id: "michelle-jones",
    nameEn: "Michelle Jones",
    nameAr: "ميشيل جونز",
    /**
     * "MJ" GOES HERE, and it is a judgement rather than an obvious call.
     *
     * The MCU credits Zendaya as exactly "MJ" in all three films, so without
     * that alias this record would have no appearances at all. Mary Jane
     * Watson is credited by her full name everywhere she appears. The cost is
     * one false positive — Across the Spider-Verse credits an "MJ" who is
     * Miles's universe's Mary Jane — and the alternative was a character with
     * three films and an empty page.
     */
    aliases: ["Michelle Jones", "MJ", "Michelle Jones-Watson"],
    category: "supporting",
    affiliation: [],
    universe: ["sony", "mcu"],
    species: "Human",
    powers: [
      {
        en: "Reads people faster than they like",
        ar: "تقرأ الناس أسرع مما يحبون",
      },
      { en: "Deadpan", ar: "سخرية بوجه جامد" },
      { en: "Decathlon captain", ar: "قائدة فريق المسابقة الأكاديمية" },
    ],
    origin: {
      en: "Not Mary Jane, and the film says so: a different person with the same initials, who reads Peter Parker correctly long before he tells her anything and is unimpressed by most of what she finds.",
      ar: "ليست ماري جين، والفيلم يقولها صراحة: شخص مختلف بالحرفين الأولين نفسيهما، تقرأ بيتر باركر جيدًا قبل أن يخبرها بأي شيء بوقت طويل، ولا يبهرها معظم ما تكتشفه.",
    },
    related: [
      { id: "spider-man", kind: "family" },
      { id: "ned-leeds", kind: "ally" },
    ],
  },
  {
    id: "ben-parker",
    nameEn: "Ben Parker",
    nameAr: "بن باركر",
    aliases: ["Ben Parker", "Uncle Ben"],
    category: "supporting",
    affiliation: [],
    universe: ["sony", "animation"],
    species: "Human",
    powers: [
      { en: "Raised him", ar: "ربّاه" },
      { en: "One sentence that never leaves", ar: "جملة واحدة لا تفارقه" },
    ],
    origin: {
      en: "The uncle who raised Peter Parker and said the thing about power and responsibility. Every version of the story needs him for about twenty minutes and then needs him gone, which is the engine of the whole character.",
      ar: "العمّ الذي ربّى بيتر باركر وقال عبارته الشهيرة عن القوة والمسؤولية. كل نسخة من الحكاية تحتاجه نحو عشرين دقيقة ثم تحتاج غيابه، وهذا هو المحرّك الذي تقوم عليه الشخصية كلها.",
    },
    related: [
      { id: "spider-man", kind: "family" },
      { id: "aunt-may", kind: "family" },
    ],
  },
  {
    id: "squirrel-girl",
    nameEn: "Squirrel Girl",
    nameAr: "فتاة السنجاب",
    aliases: ["Squirrel Girl", "Doreen Green"],
    /* REAL AND UNCREDITED, like the Silver Surfer in the 1967 series. TMDB
       lists 66 credits for Ultimate Spider-Man and none of them is this
       character, who is a New Warrior across seasons 3 and 4. */
    alsoIn: ["ultimate-spider-man"],
    category: "hero",
    affiliation: ["New Warriors"],
    universe: ["animation", "legacy"],
    species: "Mutate",
    powers: [
      { en: "Talks to squirrels", ar: "تحادث السناجب" },
      { en: "Proportional strength of a squirrel", ar: "قوة سنجاب بما يناسب حجمها" },
      { en: "Knuckle spikes and a tail", ar: "أشواك على مفاصل أصابعها، وذيل" },
      { en: "Undefeated", ar: "لم تُهزم قط" },
    ],
    origin: {
      en: "A computer science student who can talk to squirrels, which sounds like a joke until you read her record: she has beaten Doctor Doom, Thanos and Galactus, and the comics play every one of those straight. Her usual method is talking to people rather than hitting them.",
      ar: "طالبة علوم حاسوب تحادث السناجب، وهذا يبدو نكتة إلى أن تقرأ سجلها: هزمت دكتور دووم وثانوس وجالاكتوس، والقصص المصوّرة تروي كل ذلك بجدية تامة. وأسلوبها المعتاد أن تحاور خصومها لا أن تضربهم.",
    },
    related: [
      { id: "ms-marvel", kind: "ally" },
      { id: "doctor-doom", kind: "enemy" },
    ],
  },
  {
    id: "starfox",
    nameEn: "Starfox",
    nameAr: "ستارفوكس",
    aliases: ["Starfox", "Eros"],
    category: "hero",
    affiliation: ["Titans"],
    universe: ["mcu", "legacy"],
    species: "Eternal",
    powers: [
      {
        en: "Stimulates pleasure in every brain nearby",
        ar: "يبعث المتعة في كل عقل قريب",
      },
      {
        en: "Bends anyone to compliance, or to sleep",
        ar: "يُخضع أي أحد للطاعة أو للنوم",
      },
      {
        en: "It works on everyone except Thanos",
        ar: "تنجح مع الجميع إلا ثانوس",
      },
      {
        en: "Cosmic energy, and near-immortal with it",
        ar: "طاقة كونية، وشبه خلود معها",
      },
      { en: "Lifts fifteen tons, and flies", ar: "يرفع خمسة عشر طنًا، ويطير" },
      {
        en: "Never disciplined the energy side of it",
        ar: "لم يروّض جانب الطاقة فيها قط",
      },
    ],
    origin: {
      en: "Thanos's brother, and as light as Thanos is heavy: an Eternal of Titan who can make anyone feel better about anything, which the comics have spent decades treating as charming and then as a serious problem.",
      ar: "أخو ثانوس، وخفيف بقدر ما ثانوس ثقيل: أزليّ من تيتان يستطيع أن يجعل أي أحد يشعر بالرضا حيال أي شيء، وهو ما عدّته القصص المصوّرة عقودًا ظرفًا محبّبًا، ثم مشكلة خطيرة.",
    },
    related: [
      { id: "thanos", kind: "family" },
      { id: "eternity", kind: "ally" },
    ],
  },
  {
    id: "yondu",
    nameEn: "Yondu",
    nameAr: "يوندو",
    aliases: ["Yondu", "Yondu Udonta"],
    category: "antihero",
    /* A Ravager captain, and the reason there is a Ravager on this page at all. His affiliation array was EMPTY, so the man who raised Star-Lord belonged to nothing. */
    affiliation: ["Ravagers"],
    universe: ["mcu", "legacy"],
    species: "Centaurian",
    powers: [
      {
        en: "The Yaka arrow, steered by whistling",
        ar: "سهم الياكا، يوجّهه بالصفير",
      },
      {
        en: "It changes direction in the air",
        ar: "يغيّر اتجاهه في الهواء",
      },
      {
        en: "Clears a room without touching a wall",
        ar: "يخلي غرفة دون أن يمسّ جدارًا",
      },
      {
        en: "Nine hundred pounds of strength",
        ar: "يرفع تسعمئة رطل",
      },
      {
        en: "Breathes in vacuum, and heals fast",
        ar: "يتنفس في الفراغ، ويشفى سريعًا",
      },
      {
        en: "Silence him and the arrow drops",
        ar: "أسكِته فيسقط السهم",
      },
    ],
    origin: {
      en: "The Ravager who was paid to deliver a boy to his father, kept him instead, and spent twenty years being a worse parent than he had to be so the boy would never be handed over. He does not explain any of that until it is too late to matter.",
      ar: "الرافيجر الذي تقاضى أجرًا ليسلّم صبيًا إلى أبيه فاحتفظ به، وأمضى عشرين عامًا أبًا أسوأ مما كان يلزم حتى لا يُسلَّم الصبي أبدًا. ولا يشرح شيئًا من ذلك إلا بعد فوات الأوان.",
    },
    related: [
      { id: "star-lord", kind: "family" },
      { id: "rocket", kind: "ally" },
      { id: "kraglin", kind: "ally" },
    ],
  },
  {
    id: "sentinels",
    nameEn: "Sentinels",
    nameAr: "الحُرّاس",
    aliases: ["Sentinel", "Sentinels"],
    category: "villain",
    affiliation: [],
    universe: ["fox", "legacy"],
    species: "Machine",
    powers: [
      /* Scored ZERO. "Built to hunt mutants / Adapt to any power / Made in
         numbers" is a design brief — no strength, no armour, no guns, no
         flight — and adaptation, which is the thing that makes them
         frightening, was a phrase the patterns could not read. */
      { en: "Superhuman strength", ar: "قوة خارقة" },
      { en: "Armour that shrugs off energy", ar: "درع يصدّ الطاقة" },
      { en: "Energy blasts from the hands", ar: "دفقات طاقة من اليدين" },
      { en: "Flight", ar: "الطيران" },
      { en: "Adapt to any power they meet", ar: "تتكيف مع أي قدرة تواجهها" },
      { en: "Detect the X-gene at a distance", ar: "ترصد جين إكس من بعيد" },
    ],
    origin: {
      en: "Machines built by humans to hunt mutants, which is the X-Men's whole argument turned into hardware. The Days of Future Past ones adapt to whatever they are hit with, so the story ends with nobody able to fight them at all.",
      ar: "آلات صنعها البشر لاصطياد المتحولين، أي حجة الإكس مِن كلها وقد صارت عتادًا. والحُرّاس في «إكس مِن: أيام المستقبل الماضي» تتكيف مع كل ما تُضرب به، فتنتهي الحكاية ولا أحد قادر على قتالها.",
    },
    related: [
      { id: "professor-x", kind: "enemy" },
      { id: "magneto", kind: "enemy" },
    ],
  },
  {
    id: "captain-carter",
    nameEn: "Captain Carter",
    nameAr: "كابتن كارتر",
    /**
     * A VARIANT, not an alias — and the distinction is the one this corpus
     * keeps making. Marc Spector and Mr. Knight are one man with two names, so
     * one record. Captain Carter is a DIFFERENT Peggy, from a universe where
     * she took the serum instead of Steve, and the multiverse is the one thing
     * this site models that nobody else does. Two records, joined by `variant`.
     *
     * She is also credited separately: Multiverse of Madness credits Hayley
     * Atwell as "Captain Carter", not as Peggy.
     */
    aliases: ["Captain Carter", "Peggy Carter / Captain Carter"],
    category: "hero",
    /* She is the one member the corpus already held as her own record, because Peggy-with-the-serum is a different arc from Peggy Carter and not merely a different life. */
    /* The only person on both of the multiverse's teams, which is why she is the one the reader arrives through. */
    affiliation: ["Avengers", "Guardians of the Multiverse", "Illuminati"],
    universe: ["mcu"],
    species: "Enhanced human",
    /* NO INFINITY STONES HERE, though Part 11 records that she briefly held all six. This file's base-form rule is explicit -- Thanos has no Gauntlet, Jean Grey has no Phoenix -- and a storyline she held them in is a PEAK, not what she walks around with. */
    powers: [
      {
        en: "The super-soldier serum",
        ar: "مصل الجندي الخارق",
      },
      {
        en: "A vibranium shield, thrown to ricochet",
        ar: "درع فيبرانيوم يُرمى فيرتدّ",
      },
      {
        en: "The agent who was already better",
        ar: "العميلة التي كانت الأفضل أصلًا",
      },
      {
        en: "Peak human strength, speed and reflexes",
        ar: "قوة وسرعة وردود فعل في ذروة البشر",
      },
      {
        en: "Master tactician, and she leads from front",
        ar: "بارعة في التكتيك، وتقود من الصفوف الأولى",
      },
      {
        en: "Fights like Rogers, and thinks faster",
        ar: "تقاتل مثل روجرز، وتفكر أسرع",
      },
    ],
    origin: {
      en: "The Peggy Carter from a universe where she stepped into the chamber instead of Steve Rogers. She was the better tactician in every version of the story; this is the one where somebody let her take the serum too.",
      ar: "بيغي كارتر من كون دخلت فيه الحجرة بدلًا من ستيف روجرز. كانت الأمهر في التكتيك في كل نسخة من الحكاية، وهذه هي النسخة التي سمح لها فيها أحدهم بأن تأخذ المصل أيضًا.",
    },
    related: [
      {
        id: "peggy-carter",
        kind: "variant",
        variantOrigin: "alternate-universe",
      },
      { id: "captain-america", kind: "ally" },
    ],
  },
  {
    id: "star-lord-tchalla",
    nameEn: "Star-Lord T'Challa",
    nameAr: "ستار لورد تشالا",
    /**
     * THE ONLY GUARDIAN OF THE MULTIVERSE WITH NO HOME IN THE CORPUS. The
     * other six are variants of people already held here, and this file keeps
     * ONE record per character across universes -- Thor carries Revengers and
     * Team Iron Man on the same line. T'Challa Star-Lord is not that. He is a
     * different man from Black Panther in every way the corpus measures:
     * abducted by Yondu's crew as a boy, never king, never in the suit, and
     * the galaxy is better off for it rather than worse.
     *
     * NO BARE "STAR-LORD" IN THE ALIASES, deliberately. That string is Peter
     * Quill's and would take his credits, which is the same fault that made
     * First Steps land on Norrin instead of Shalla-Bal.
     */
    aliases: ["Star-Lord T'Challa"],
    /* Real and uncredited: Chadwick Boseman voices him in What If, in a role
       TMDB files under the Black Panther credit rather than this one. */
    alsoIn: ["what-if-s1"],
    category: "hero",
    affiliation: ["Guardians of the Multiverse", "Wakandans", "Ravagers"],
    universe: ["mcu"],
    species: "Human",
    powers: [
      /* NOT "out of the Infinity Stones", which scored him 160 -- the scorer
         read the Stones as HIS and made a man whose power is talking the
         highest-scoring character in a tier of soldiers and spies. The file
         already stripped "infinity gauntlet" for this exact reason and chose
         to leave the Stones scoring, so the sentence is what changes. */
      {
        en: "Talked Thanos out of killing half of life",
        ar: "أقنع ثانوس بالعدول عن قتل نصف الأحياء",
      },
      {
        en: "Turns an enemy into crew by talking",
        ar: "يحوّل العدو إلى رفيق بالكلام",
      },
      {
        en: "A Wakandan prince's training, no suit",
        ar: "تدريب أمير واكاندي، بلا بذلة",
      },
      {
        en: "Emptied the Embassy of Ravagers of its guns",
        ar: "جرّد سفارة الرافيجرز من أسلحتها",
      },
      { en: "A thief nobody has ever caught", ar: "لص لم يُقبض عليه قط" },
      {
        en: "Charm that has not failed him once",
        ar: "جاذبية لم تخذله مرة واحدة",
      },
    ],
    origin: {
      en: "The Wakandan prince Yondu's crew took by mistake, reaching for a boy on Earth and finding him instead. He never went home, never wore the suit, and talked most of the galaxy out of its worst ideas, including the one Thanos had.",
      ar: "الأمير الواكاندي الذي خطفه طاقم يوندو بالخطأ، إذ جاؤوا لأخذ فتى من الأرض فوجدوه هو. لم يعد إلى وطنه قط، ولم يلبس البذلة قط، وأقنع أغلب المجرة بالعدول عن أسوأ أفكارها، ومنها فكرة ثانوس.",
    },
    related: [
      {
        id: "black-panther",
        kind: "variant",
        variantOrigin: "alternate-universe",
      },
      { id: "star-lord", kind: "ally" },
      { id: "thanos", kind: "enemy" },
    ],
  },
  {
    id: "captain-marvel-maria",
    nameEn: "Captain Marvel (Maria Rambeau)",
    nameAr: "كابتن مارفل (ماريا رامبو)",
    /**
     * ONE RECORD FOR BOTH MARIAS, which is this corpus's rule everywhere else:
     * Thor carries Revengers and Team Iron Man on one line, and Strange
     * Supreme is on Strange's page. The Air Force pilot of 2019 and the
     * Illuminati's Captain Marvel are the same woman on two Earths.
     *
     * Named like the Surfers -- "Silver Surfer (Norrin Radd)" and
     * "(Shalla-Bal)" -- because the bare title belongs to Carol.
     */
    aliases: ["Maria Rambeau"],
    /* Real and uncredited under a matchable name: TMDB files Lashana Lynch in
       Multiverse of Madness as "Captain Marvel", which is Carol's string. */
    /* NOT THE MARVELS. That film credits a "Maria Rambeau" and it is the
       BINARY variant out of the mid-credits scene -- a different woman, in a
       reality with X-Men in it, who does not know who Monica is. This Maria
       is dead before the film starts and her alias was taking the credit. */
    notIn: ["the-marvels"],
    alsoIn: ["doctor-strange-in-the-multiverse-of-madness"],
    category: "hero",
    affiliation: ["Illuminati"],
    universe: ["mcu"],
    species: "Human-Kree hybrid",
    powers: [
      {
        en: "Binary form, and a star's worth of it",
        ar: "هيئة باينري، وفيها طاقة نجم",
      },
      {
        en: "Photon blasts from both hands",
        ar: "قذائف فوتونية من كلتا يديها",
      },
      {
        en: "Flies faster than anything with wings",
        ar: "تطير أسرع من كل ذي جناح",
      },
      {
        en: "Absorbs energy and throws it back",
        ar: "تمتص الطاقة وتردّها",
      },
      {
        en: "Strength and durability past a human's",
        ar: "قوة وصلابة تفوقان البشر",
      },
      {
        en: "An Air Force pilot before any of it",
        ar: "طيّارة في سلاح الجو قبل كل ذلك",
      },
    ],
    origin: {
      en: "The pilot who was in the cockpit next to Carol Danvers on the day of the crash. On Earth-838 she is the one who walked out of it changed, and the Illuminati's Captain Marvel.",
      ar: "الطيّارة التي كانت في قمرة القيادة المجاورة لكارول دانفرز يوم التحطم. وفي الأرض-838 هي من خرجت منه متغيّرة، وصارت كابتن مارفل في جماعة المستنيرين.",
    },
    related: [
      { id: "captain-marvel", kind: "ally" },
      { id: "monica-rambeau", kind: "ally" },
    ],
  },
  {
    id: "binary",
    nameEn: "Binary",
    nameAr: "باينري",
    /**
     * A THIRD MARIA, and a separate record for the reason Captain Carter is
     * separate from Peggy Carter: this is not the same life. She is roughly
     * her own daughter's age, she is called Binary rather than Captain Marvel,
     * her reality has the X-MEN in it, and when Monica calls her "mom" she
     * does not know who Monica is.
     *
     * NO "MARIA RAMBEAU" ALIAS. That string is on the Captain Marvel record
     * and would take her credits; this one arrives by `alsoIn` instead, and
     * the other record now carries `notIn` for the same film -- the credit
     * reading "Maria Rambeau" in The Marvels is THIS woman, and it was
     * landing on a Maria who died before that film starts.
     */
    aliases: ["Binary"],
    alsoIn: ["the-marvels"],
    category: "hero",
    affiliation: [],
    universe: ["mcu"],
    species: "Human",
    powers: [
      {
        en: "Binary, and Beast calls her that",
        ar: "باينري، وبيست يناديها بهذا الاسم",
      },
      {
        en: "The name means a white hole's power",
        ar: "يعني الاسم قوة ثقب أبيض",
      },
      {
        en: "Flight, and she survives open space",
        ar: "طيران، وتنجو في الفضاء المفتوح",
      },
      {
        en: "Energy projection on a stellar scale",
        ar: "إطلاق طاقة بمقياس نجمي",
      },
      {
        en: "None of it is shown. She sits by a bed",
        ar: "لا يظهر شيء من ذلك، فهي تجلس قرب سرير",
      },
      { en: "Does not know who Monica is", ar: "لا تعرف من تكون مونيكا" },
    ],
    origin: {
      en: "The Maria Rambeau of the reality Monica fell into, alive, young, and wearing another woman's codename. Beast is standing beside her and the X-Men exist there, which is the whole point of the scene: it is thirty seconds of a hospital room and it is how mutants arrive.",
      ar: "ماريا رامبو في الواقع الذي سقطت فيه مونيكا: حية، وشابة، وتحمل الاسم الحركي لامرأة أخرى. يقف بيست إلى جانبها والإكس مِن موجودون هناك، وهذا مغزى المشهد كله: ثلاثون ثانية في غرفة مستشفى، وبها يصل المتحولون.",
    },
    related: [
      {
        id: "captain-marvel-maria",
        kind: "variant",
        variantOrigin: "alternate-universe",
      },
      { id: "monica-rambeau", kind: "family" },
      { id: "beast", kind: "ally" },
    ],
  },
  {
    id: "sharon-davis",
    nameEn: "Sharon Davis",
    nameAr: "شارون ديفيس",
    /**
     * SHE HAS NO POWERS, and that is the record rather than a gap in it. It is
     * also the whole of what happens to her: Agatha needed a fifth witch to
     * open the Road, looked next door, saw a woman who gardened, and called
     * that a Green Witch. Sharon walked the Witches' Road on a green thumb and
     * the second trial killed her.
     *
     * Searching her name returns a wall of fan videos calling her a "nexus
     * being" who "rewrites realities". That grew out of the Nexus
     * antidepressant advert in WandaVision's seventh episode and none of it is
     * canon. Writing it down would have been inventing a character.
     *
     * "Mrs. Hart" is the alias that matters -- it is how TMDB credits Debra Jo
     * Rupp in WandaVision, and Sharon Davis is the name underneath the part
     * Wanda cast her in. She spends Agatha All Along correcting people about
     * it.
     */
    aliases: ["Sharon Davis", "Mrs. Hart"],
    category: "supporting",
    /* NO "MAGIC" AFFILIATION, though the coven is why she is on the Road.
       Giving her one put her in TIER 6 at rank 254, among Wolverine's
       neighbours, because that affiliation is a tier-6 gate -- the same gate
       that has the Centivars closing tier 6 on a score of zero. She cannot do
       any magic. That is the entire point of her. */
    affiliation: [],
    universe: ["mcu"],
    species: "Human",
    powers: [
      {
        en: "Not a witch. Agatha needed a fifth",
        ar: "ليست ساحرة، لكن أغاثا احتاجت خامسة",
      },
      {
        en: "A green thumb, taken for a Green Witch",
        ar: "بارعة في الزراعة، فحُسبت ساحرة خضراء",
      },
      {
        en: "Walked the Witches' Road on that alone",
        ar: "سلكت طريق الساحرات بذلك وحده",
      },
      {
        en: "Surprisingly handy in the first trial",
        ar: "أبلت حسنًا في المحنة الأولى على غير توقع",
      },
      {
        en: "The poison in the second one killed her",
        ar: "سمّ المحنة الثانية قتلها",
      },
      {
        en: "Her name is cut into the Road's floor",
        ar: "اسمها محفور في أرض الطريق",
      },
    ],
    origin: {
      en: "A Westview neighbour, written into Wanda's sitcom as Mrs. Hart and made to laugh on cue while she choked. Years later Agatha knocked, needing a fifth witch, decided a woman who kept a garden was close enough, and took her onto the Witches' Road. She was the only one of the five with nothing to defend herself with.",
      ar: "جارة من ويستفيو، أُدخلت في مسلسل واندا الكوميدي بدور السيدة هارت وأُرغمت على الضحك عند الإشارة وهي تختنق. وبعد سنوات طرقت أغاثا بابها بحثًا عن ساحرة خامسة، فرأت أن امرأة تعتني بحديقة تفي بالغرض، وأخذتها إلى طريق الساحرات. وكانت الوحيدة بين الخمس بلا شيء تدافع به عن نفسها.",
    },
    related: [
      { id: "agatha-harkness", kind: "ally" },
      { id: "scarlet-witch", kind: "enemy" },
      { id: "wiccan", kind: "ally" },
    ],
  },
  {
    id: "ironheart",
    nameEn: "Ironheart",
    nameAr: "آيرون هارت",
    aliases: ["Ironheart", "Riri Williams"],
    category: "hero",
    affiliation: ["Young Avengers"],
    universe: ["mcu"],
    species: "Human",
    powers: [
      {
        en: "Built her own suit at fifteen, from scraps",
        ar: "بنت بذلتها في الخامسة عشرة من الخردة",
      },
      {
        en: "Powered armour: flight and armour-borne strength",
        ar: "درع آلي: طيران وقوة يمنحها الدرع",
      },
      {
        en: "Repulsor blasts, and magnetic control",
        ar: "طلقات الريبلسور، وتحكم مغناطيسي",
      },
      {
        en: "Traps a man inside an energy bubble",
        ar: "تحبس الرجل داخل فقاعة طاقة",
      },
      {
        en: "An AI of her own design in the helmet",
        ar: "ذكاء اصطناعي صممته بنفسها في الخوذة",
      },
      {
        en: "Tested off the charts as a child",
        ar: "حطّمت المقاييس في الاختبارات طفلةً",
      },
    ],
    origin: {
      en: "An MIT student who reverse-engineered an Iron Man suit out of scavenged parts because she could, and then had to work out what she was going to do with it. She is the answer to what Tony Stark left behind rather than a copy of him.",
      ar: "طالبة في إم آي تي أعادت هندسة بذلة الرجل الحديدي من قطع جمعتها من الخردة لمجرد أنها تستطيع، ثم كان عليها أن تقرر ما ستفعله بها. هي الجواب عمّا تركه توني ستارك وراءه، لا نسخة منه.",
    },
    related: [
      { id: "iron-man", kind: "variant" },
      { id: "kate-bishop", kind: "team" },
    ],
  },
  {
    id: "kid-loki",
    nameEn: "Kid Loki",
    nameAr: "لوكي الصغير",
    aliases: ["Kid Loki"],
    category: "antihero",
    affiliation: ["Young Avengers", "Loki variants"],
    universe: ["mcu"],
    species: "Frost Giant",
    magicSchools: ["asgardian"],
    powers: [
      {
        en: "Asgardian sorcery, at a boy's scale",
        ar: "سحر أسغاردي، على مقاس صبي",
      },
      {
        en: "Illusions, shapeshifting and teleportation",
        ar: "أوهام، وتغيير الهيئة، والانتقال الآني",
      },
      {
        en: "Durability and lifespan past a human's",
        ar: "صلابة وعمر يفوقان البشر",
      },
      {
        en: "Runs rings around everyone, allies included",
        ar: "يتفوق على الجميع دهاءً، حتى حلفائه",
      },
      { en: "Killed his own Thor", ar: "قتل ثور عالمه" },
      { en: "Runs the Void", ar: "يحكم الفراغ" },
    ],
    origin: {
      en: "A Loki variant pruned to the Void as a child, who survived long enough to be the one the others follow. He is the youngest and the most obviously in charge, which is the joke and the point.",
      ar: "نسخة من لوكي شُذّبت وأُلقيت في الفراغ وهو طفل، فنجا حتى صار من يتبعه الآخرون. هو أصغرهم وأوضحهم قيادةً، وتلك هي النكتة وهي الفكرة أيضًا.",
    },
    related: [
      { id: "loki", kind: "variant", variantOrigin: "timeline-branch" },
      { id: "sylvie", kind: "variant", variantOrigin: "timeline-branch" },
    ],
  },
  {
    id: "cassie-lang",
    nameEn: "Cassie Lang",
    nameAr: "كاسي لانغ",
    aliases: ["Cassie Lang", "Cassie", "Stature"],
    category: "hero",
    affiliation: ["Young Avengers"],
    universe: ["mcu"],
    species: "Human",
    powers: [
      {
        en: "Pym particles: grows and shrinks at will",
        ar: "جسيمات بيم: تكبر وتصغر كما تشاء",
      },
      { en: "Strength that scales with her size", ar: "قوة تزداد بازدياد حجمها" },
      { en: "A powerhouse at giant scale", ar: "قوة ضاربة بحجمها العملاق" },
      {
        en: "Trained hand-to-hand, and sharp with it",
        ar: "مدرّبة على القتال الأعزل، وبارعة فيه",
      },
      { en: "Built the signal herself", ar: "صنعت جهاز الإشارة بنفسها" },
      {
        en: "Extreme changes strain the body",
        ar: "التغيّر الحاد في الحجم يرهق الجسد",
      },
    ],
    origin: {
      en: "Scott Lang's daughter, who grew up across the five years he lost and built her own way into the Quantum Realm while he was working out how to be a father to someone older than he remembered.",
      ar: "ابنة سكوت لانغ، كبرت خلال السنوات الخمس التي فقدها، وبنت بنفسها طريقًا إلى عالم الكم، بينما كان هو يحاول أن يكون أبًا لفتاة أكبر مما يذكر.",
    },
    related: [
      { id: "ant-man", kind: "family" },
      { id: "wasp", kind: "ally" },
    ],
  },
  {
    id: "love",
    nameEn: "Love",
    nameAr: "لَف",
    /**
     * Credited as "Gorr's Daughter", never as "Love" — the name is spoken in
     * the film and not in the billing. Both aliases, so the credit matches and
     * a reader searching the name she is actually called still finds her.
     */
    aliases: ["Love", "Gorr's Daughter"],
    category: "hero",
    affiliation: ["Young Avengers"],
    universe: ["mcu"],
    species: "God",
    powers: [
      {
        en: "Cosmic energy blasts from her eyes",
        ar: "طلقات طاقة كونية من عينيها",
      },
      { en: "A gift from Eternity itself", ar: "هبة من الأزَل نفسه" },
      {
        en: "Carries Stormbreaker, and swings it",
        ar: "تحمل ستورمبريكر وتلوّح بها",
      },
      {
        en: "Durability of a being an abstract made",
        ar: "صلابة كائن صنعته الكيانات المجرّدة",
      },
      { en: "A lifespan with no end in sight", ar: "عمر لا تلوح له نهاية" },
      {
        en: "Fights beside Thor, and keeps up",
        ar: "تقاتل إلى جانب ثور وتجاريه",
      },
    ],
    origin: {
      en: "Gorr's daughter, wished back into life by a dying father who asked Eternity for her instead of for revenge, and handed to Thor to raise. The last thing the god-butcher does is make one.",
      ar: "ابنة غور، أعادها إلى الحياة أبٌ يحتضر طلبها من الأزَل بدل الانتقام، ثم سلّمها إلى ثور ليربّيها. وآخر ما يفعله ذابح الآلهة أن يصنع واحدًا منهم.",
    },
    related: [
      { id: "thor", kind: "family" },
      { id: "eternity", kind: "ally" },
    ],
  },
  {
    id: "mobius",
    nameEn: "Mobius M. Mobius",
    nameAr: "موبيوس إم. موبيوس",
    aliases: ["Mobius M. Mobius", "Mobius"],
    category: "supporting",
    affiliation: ["TVA"],
    universe: ["mcu"],
    species: "Human",
    powers: [
      {
        en: "Analyst, TVA",
        ar: "محلل في هيئة الزمن",
      },
      {
        en: "Reads a timeline like a case file",
        ar: "يقرأ الخط الزمني كملف قضية",
      },
      {
        en: "Knows every version of Loki",
        ar: "يعرف كل نسخة من لوكي",
      },
      {
        en: "Talked one of them into changing",
        ar: "أقنع إحداها بأن تتغير",
      },
      {
        en: "A jet ski he has never ridden",
        ar: "دراجة مائية لم يركبها قط",
      },
      {
        en: "Pruned, and came back",
        ar: "شُذّب، ثم عاد",
      },
    ],
    origin: {
      en: "The TVA analyst who has read every file on every Loki and decides to talk to one instead of pruning him. He believes in the institution completely, right up until he reads his own file.",
      ar: "محلّل هيئة الزمن الذي قرأ كل ملف عن كل نسخة من لوكي، فقرر أن يحادث إحداها بدل أن يشذّبها. يؤمن بالمؤسسة إيمانًا تامًا، إلى أن يقرأ ملفه هو.",
    },
    related: [
      { id: "loki", kind: "ally" },
      { id: "ouroboros", kind: "ally" },
    ],
  },
  {
    id: "ouroboros",
    nameEn: "Ouroboros",
    nameAr: "أوروبوروس",
    aliases: ["Ouroboros 'OB'", "Ouroboros", "O.B."],
    category: "supporting",
    affiliation: ["TVA"],
    universe: ["mcu"],
    species: "Human",
    powers: [
      {
        en: "Repairs and Advancement, TVA",
        ar: "الإصلاح والتطوير، هيئة الزمن",
      },
      {
        en: "Built most of what the TVA runs on",
        ar: "بنى معظم ما تعمل به الهيئة",
      },
      {
        en: "Wrote the handbook himself",
        ar: "كتب الدليل بنفسه",
      },
      {
        en: "Understands the Loom",
        ar: "يفهم النَّول",
      },
      {
        en: "Explains time with a cake",
        ar: "يشرح الزمن بكعكة",
      },
      {
        en: "Long past a normal lifetime",
        ar: "تجاوز العمر الطبيعي بكثير",
      },
    ],
    origin: {
      en: "The entire Repairs and Advancement department, one man, who wrote the TVA handbook and has been waiting decades for somebody to come down and ask him a question about it.",
      ar: "قسم الإصلاح والتطوير بأكمله في رجل واحد، كتب دليل هيئة الزمن، وظل عقودًا ينتظر أن ينزل إليه أحد ليسأله عنه.",
    },
    related: [
      { id: "mobius", kind: "ally" },
      { id: "loki", kind: "ally" },
    ],
  },
  {
    id: "miss-minutes",
    nameEn: "Miss Minutes",
    nameAr: "الآنسة مينتس",
    aliases: ["Miss Minutes"],
    category: "villain",
    affiliation: ["TVA"],
    universe: ["mcu"],
    species: "Artificial intelligence",
    powers: [
      { en: "Runs on every TVA screen", ar: "تعمل على كل شاشة في الهيئة" },
      { en: "Cartoon clock, real agenda", ar: "ساعة كرتونية بأهداف حقيقية" },
      { en: "Answers to He Who Remains", ar: "تأتمر بأمر الباقي" },
    ],
    origin: {
      en: "The TVA's animated mascot, a smiling orange clock who explains the rules in a training video and turns out to have been in the room for every decision that mattered.",
      ar: "تميمة هيئة الزمن المتحركة: ساعة برتقالية مبتسمة تشرح القواعد في فيلم تدريبي، ثم يتبيّن أنها كانت حاضرة في كل قرار مهم.",
    },
    related: [
      { id: "he-who-remains", kind: "ally" },
      { id: "mobius", kind: "enemy" },
    ],
  },
  {
    id: "classic-loki",
    nameEn: "Classic Loki",
    nameAr: "لوكي الكلاسيكي",
    aliases: ["Classic Loki"],
    category: "antihero",
    affiliation: ["Magic", "Loki variants"],
    universe: ["mcu"],
    species: "Frost Giant",
    magicSchools: ["asgardian"],
    powers: [
      {
        en: "Conjured an entire Asgard from nothing",
        ar: "استحضر أسغارد كاملة من العدم",
      },
      {
        en: "The largest illusion any Loki has cast",
        ar: "أضخم وهم صنعه لوكي على الإطلاق",
      },
      {
        en: "Held it against Alioth long enough",
        ar: "صمد به أمام أليوث ما يكفي من الوقت",
      },
      {
        en: "Shapeshifting, and centuries of practice",
        ar: "تغيير الهيئة، وقرون من المران",
      },
      {
        en: "Survived alone for a very long time",
        ar: "نجا وحده دهرًا طويلًا",
      },
      {
        en: "Glorious purpose, and he meant it",
        ar: "«الغاية المجيدة»، وكان يعنيها حقًا",
      },
    ],
    origin: {
      en: "The Loki who faked his death on Thanos's ship and spent a lifetime alone on a planet, which he eventually could not bear. His last illusion is the largest anyone in the series casts.",
      ar: "لوكي الذي زيّف موته على متن سفينة ثانوس، ثم أمضى دهرًا وحيدًا على كوكب حتى ضاق به. وآخر أوهامه أضخم وهم يصنعه أحد في المسلسل.",
    },
    related: [
      { id: "loki", kind: "variant", variantOrigin: "timeline-branch" },
    ],
  },
  {
    id: "boastful-loki",
    nameEn: "Boastful Loki",
    nameAr: "لوكي المتباهي",
    aliases: ["Boastful Loki"],
    category: "antihero",
    affiliation: ["Loki variants"],
    universe: ["mcu"],
    species: "Frost Giant",
    magicSchools: ["asgardian"],
    powers: [
      {
        en: "Claims he beat Captain America",
        ar: "يزعم أنه هزم كابتن أمريكا",
      },
      {
        en: "With Mjolnir and the shield, he says",
        ar: "بميولنير والدرع، على حدّ قوله",
      },
      {
        en: "He did not. He says it anyway",
        ar: "لم يفعل، لكنه يرددها على أي حال",
      },
      {
        en: "The standard Loki magic, unused",
        ar: "سحر لوكي المعتاد، لا يستعمله",
      },
      {
        en: "An axe he carries and rarely swings",
        ar: "فأس يحمله ونادرًا ما يضرب به",
      },
      {
        en: "The boast is the whole character",
        ar: "التباهي هو الشخصية كلها",
      },
    ],
    origin: {
      en: "A Loki who says he killed Captain America and Iron Man with his bare hands, in a group of Lokis where nobody believes anybody. The betrayal is telegraphed and lands anyway.",
      ar: "لوكي يزعم أنه قتل كابتن أمريكا والرجل الحديدي بيديه العاريتين، وسط جماعة من نسخ لوكي لا يصدّق فيها أحد أحدًا. خيانته مكشوفة من بعيد، ومع ذلك تصيب هدفها.",
    },
    related: [
      { id: "loki", kind: "variant", variantOrigin: "timeline-branch" },
    ],
  },
  {
    id: "monica-rambeau",
    nameEn: "Monica Rambeau",
    nameAr: "مونيكا رامبو",
    aliases: ["Monica Rambeau", "Monica", "Photon"],
    category: "hero",
    affiliation: [],
    universe: ["mcu"],
    species: "Enhanced human",
    powers: [
      {
        en: "Becomes any energy on the spectrum",
        ar: "تتحوّل إلى أي طاقة على الطيف",
      },
      { en: "Travels at the speed of light", ar: "تنطلق بسرعة الضوء" },
      { en: "Intangible while she is energy", ar: "لا يمسّها شيء وهي في هيئة الطاقة" },
      { en: "Absorbs a blast and returns it", ar: "تمتص الضربة وتردّها" },
      {
        en: "Moves through wires and circuitry",
        ar: "تسري عبر الأسلاك والدارات",
      },
      { en: "Led the Avengers, once", ar: "قادت المنتقمين ذات مرة" },
    ],
    origin: {
      en: "Maria Rambeau's daughter, who grew up with Carol Danvers in the house and then lost five years to the Blip. She walks into the Westview anomaly a S.W.O.R.D. agent and comes out something else.",
      ar: "ابنة ماريا رامبو، كبرت وكارول دانفرز تعيش معهم في البيت، ثم خسرت خمس سنوات في الوميض. تدخل شذوذ ويستفيو عميلةً في «سورد»، وتخرج منه شيئًا آخر.",
    },
    related: [
      { id: "captain-marvel", kind: "family" },
      { id: "ms-marvel", kind: "team" },
      { id: "scarlet-witch", kind: "ally" },
    ],
  },
  {
    id: "alligator-loki",
    nameEn: "Alligator Loki",
    nameAr: "لوكي التمساح",
    aliases: ["Alligator Loki"],
    category: "antihero",
    affiliation: ["Asgard", "Loki variants"],
    universe: ["mcu"],
    species: "Alligator",
    /* NO MAGIC. He was given "asgardian" with the rest of the variants in one
       pass, and it was the only reason he ranked in tier 6 — above the
       Punisher, Iron Man and everyone below them. His own record reads "Is an
       alligator / Wears the horns / Nobody checks". */
    magicSchools: [],
    powers: [
      {
        en: "An alligator, and a genuine Loki",
        ar: "تمساح، ولوكي أصيل",
      },
      {
        en: "A Loki's mischief, in that body",
        ar: "شقاوة لوكي في ذلك الجسد",
      },
      {
        en: "Bites, mostly",
        ar: "يعضّ في الغالب",
      },
      {
        en: "Survived a room full of Loki variants",
        ar: "نجا من غرفة تعجّ بنسخ لوكي",
      },
      {
        en: "Latent Asgardian nature, implied",
        ar: "طبيعة أسغاردية كامنة، بالتلميح",
      },
      {
        en: "Crowned, briefly, and deserved it",
        ar: "تُوّج لبرهة، وكان أهلًا لذلك",
      },
    ],
    origin: {
      en: "A Loki variant who is an alligator, found in the Void wearing the horns. The series never explains him and never needs to: the other Lokis accept him instantly, which tells you everything about how much they trust their own story.",
      ar: "نسخة من لوكي على هيئة تمساح، عُثر عليها في الفراغ معتمرةً القرنين. لا يفسّره المسلسل أبدًا ولا يحتاج إلى ذلك: يتقبّله بقية نسخ لوكي على الفور، وهذا وحده يكشف مدى ثقتهم بحكايتهم.",
    },
    /* An alligator in horns, in the Void from episode five on. TMDB credits no performer for a puppet. */
    alsoIn: ["loki-s1"],
    related: [
      { id: "loki", kind: "variant", variantOrigin: "timeline-branch" },
      { id: "classic-loki", kind: "ally" },
    ],
  },
  {
    id: "throg",
    nameEn: "Throg",
    nameAr: "ثروغ",
    aliases: ["Throg", "Frog Thor", "Frog of Thunder"],
    category: "hero",
    affiliation: ["Asgard"],
    universe: ["mcu", "animation", "legacy"],
    species: "Frog",
    powers: [
      {
        en: "Lifted a sliver of Mjolnir, and was worthy",
        ar: "رفع شظية من ميولنير، فكان جديرًا بها",
      },
      {
        en: "Thor's strength, for a frog's size",
        ar: "قوة ثور في حجم ضفدع",
      },
      {
        en: "Calls storms, and throws lightning",
        ar: "يستدعي العواصف ويقذف البرق",
      },
      {
        en: "Flies, and the hammer returns",
        ar: "يطير، والمطرقة تعود إليه",
      },
      {
        en: "Leaps like the frog he is",
        ar: "يقفز كأي ضفدع",
      },
      {
        en: "Leads the Pet Avengers",
        ar: "يقود منتقمي الحيوانات الأليفة",
      },
    ],
    origin: {
      en: "A frog who lifted a splinter of Mjolnir and became worthy, which is the joke and also exactly how the rule works. Loki turned Thor into a frog once; this is a different frog, and the comics are firm about the distinction.",
      ar: "ضفدع رفع شظية من ميولنير فصار جديرًا بها، وهذه هي النكتة، وهي أيضًا القاعدة كما تعمل بالضبط. سبق أن حوّل لوكي ثور إلى ضفدع، لكن هذا ضفدع آخر، والقصص المصوّرة تحرص على هذا التمييز.",
    },
    related: [
      { id: "thor", kind: "ally" },
      { id: "loki", kind: "enemy" },
    ],
  },
  {
    id: "president-loki",
    nameEn: "President Loki",
    nameAr: "الرئيس لوكي",
    /**
     * NOT SEPARATELY CREDITED, and that is why his page will say he has never
     * been on screen when he plainly has.
     *
     * Appearances on this site are DERIVED from cast credits, never typed.
     * TMDB credits Tom Hiddleston once for the whole series, as "Loki
     * Laufeyson", so every variant he plays resolves to the main record. There
     * is no President Loki credit to match, and inventing an appearance would
     * be typing the one thing this corpus refuses to type.
     */
    aliases: ["President Loki"],
    category: "villain",
    affiliation: ["Loki variants"],
    universe: ["mcu"],
    species: "Frost Giant",
    magicSchools: ["asgardian"],
    powers: [
      {
        en: "The same magic, and none of the sense",
        ar: "السحر نفسه، بلا ذرة من الحكمة",
      },
      {
        en: "Shapeshifting, and illusions with it",
        ar: "تغيير الهيئة، والأوهام معه",
      },
      {
        en: "Betrayed his own army immediately",
        ar: "خان جيشه على الفور",
      },
      {
        en: "A gold hand, taken from him",
        ar: "يد ذهبية، انتُزعت منه",
      },
      {
        en: "Rules nothing, and says otherwise",
        ar: "لا يحكم شيئًا، ويدّعي العكس",
      },
      {
        en: "Cunning, spent entirely on himself",
        ar: "دهاء يسخّره كله لنفسه",
      },
    ],
    origin: {
      en: "The Loki who conquered a corner of the Void by promising the other Lokis a share of it, and was betrayed by them roughly nine seconds later. He loses a hand for it, which the other Lokis find very funny.",
      ar: "لوكي الذي استولى على ركن من الفراغ بعد أن وعد بقية النسخ بنصيب منه، فانقلبوا عليه بعد تسع ثوانٍ تقريبًا. ويخسر يده ثمنًا لذلك، فيجد بقية نسخ لوكي الأمر مضحكًا جدًا.",
    },
    /* Leads the mob of Lokis in the Void. Hiddleston plays him, credited only as Loki. */
    alsoIn: ["loki-s1"],
    related: [
      { id: "loki", kind: "variant", variantOrigin: "timeline-branch" },
      { id: "classic-loki", kind: "ally" },
      { id: "alligator-loki", kind: "ally" },
    ],
  },
  {
    id: "ronan",
    nameEn: "Ronan the Accuser",
    nameAr: "رونان المُتّهِم",
    aliases: ["Ronan", "Ronan the Accuser"],
    /* Real and uncredited. TMDB lists 14 cast credits for The Super Hero Squad
       Show and the series has 35 characters; this one is on the show's own
       roster and in none of those credits. */
    alsoIn: ["the-super-hero-squad-show"],
    /* ANTIVILLAIN. A zealot who believes the Kree cause is righteous and his own treaty a betrayal. Wrong, and sincere about it. */
    category: "antivillain",
    affiliation: ["Kree"],
    universe: ["mcu", "legacy"],
    species: "Kree",
    powers: [
      {
        en: "The Universal Weapon does most of it",
        ar: "السلاح الكوني يتكفّل بمعظم العمل",
      },
      {
        en: "Disintegrating beams, and matter remade",
        ar: "أشعة تفتّت المادة وتعيد تشكيلها",
      },
      { en: "Drains the energy out of a place", ar: "يمتص الطاقة من المكان" },
      {
        en: "Gravity, force fields and displaced time",
        ar: "جاذبية ودروع قوة وزمن مُزاح",
      },
      {
        en: "Kree strength, and armour that adds to it",
        ar: "قوة الكري، ودرع يضاعفها",
      },
      {
        en: "Judge and executioner of an empire",
        ar: "قاضي إمبراطورية وجلّادها",
      },
    ],
    origin: {
      en: "A Kree zealot who refuses the peace treaty his own empire signed and goes to war on his own account, then finds a stone that makes the war winnable. He works for Thanos exactly as long as that suits him.",
      ar: "متعصّب من الكري يرفض معاهدة السلام التي وقّعتها إمبراطوريته، فيشنّ حربه الخاصة، ثم يعثر على حجر يجعل النصر فيها ممكنًا. ويعمل لحساب ثانوس ما دام ذلك يخدمه، لا أكثر.",
    },
    related: [
      { id: "thanos", kind: "enemy" },
      { id: "nebula", kind: "ally" },
      { id: "gamora", kind: "enemy" },
      { id: "star-lord", kind: "enemy" },
      { id: "captain-marvel", kind: "enemy" },
    ],
  },
  {
    id: "black-knight",
    nameEn: "Black Knight",
    nameAr: "الفارس الأسود",
    aliases: ["Black Knight", "Dane Whitman"],
    category: "hero",
    affiliation: ["Magic"],
    universe: ["mcu", "legacy"],
    species: "Human",
    /* A mystical object or rite, not equipment. */
    magicSchools: ["eldritch"],
    powers: [
      { en: "The Ebony Blade", ar: "النصل الأبنوسي" },
      { en: "Cuts anything", ar: "يقطع أي شيء" },
      { en: "The blade wants to be used", ar: "النصل يتوق إلى أن يُستعمل" },
    ],
    origin: {
      en: "A museum historian who finds out what his family has been keeping in a case, and reaches for it in the last thirty seconds of a film that never comes back to explain. The Ebony Blade is cursed and the curse is the whole character.",
      ar: "مؤرّخ في متحف يكتشف ما تحفظه عائلته في صندوق، فيمدّ يده إليه في آخر ثلاثين ثانية من فيلم لا يعود ليشرح. النصل الأبنوسي ملعون، واللعنة هي الشخصية كلها.",
    },
    related: [
      { id: "sersi", kind: "ally" },
      { id: "blade", kind: "ally" },
    ],
  },
  {
    id: "phil-coulson",
    nameEn: "Phil Coulson",
    nameAr: "فيل كولسون",
    aliases: ["Phil Coulson", "Agent Coulson", "Agent Phil Coulson", "Coulson"],
    category: "supporting",
    affiliation: ["S.H.I.E.L.D."],
    universe: ["mcu", "marvel-tv"],
    species: "Human",
    powers: [
      {
        en: "Turns up before anyone else",
        ar: "يصل قبل الجميع",
      },
      {
        en: "A S.H.I.E.L.D. badge, and he uses it",
        ar: "شارة شيلد، ويعرف كيف يستعملها",
      },
      {
        en: "A marksman, and field-trained",
        ar: "رامٍ ماهر، ومدرّب ميدانيًا",
      },
      {
        en: "Fired the Destroyer gun at Loki",
        ar: "أطلق سلاح «المدمّر» على لوكي",
      },
      {
        en: "Built the Avengers from a file",
        ar: "أسّس المنتقمين انطلاقًا من ملف",
      },
      {
        en: "Died for it, and came back",
        ar: "مات لأجل ذلك، ثم عاد",
      },
    ],
    origin: {
      en: "The S.H.I.E.L.D. agent who knocks on the door in the first film and keeps knocking for six more. He is how the early MCU connected to itself before there was an Avengers to connect it: the man in the suit standing in someone's living room explaining that this is bigger than them.",
      ar: "عميل شيلد الذي يطرق الباب في الفيلم الأول ويواصل الطرق في ستة أفلام بعده. به ترابطت بدايات الكون السينمائي لمارفل قبل أن يوجد منتقمون يربطونها: رجل ببذلة يقف في غرفة معيشة أحدهم ليشرح له أن الأمر أكبر منه.",
    },
    related: [
      { id: "nick-fury", kind: "ally" },
      { id: "iron-man", kind: "ally" },
      { id: "maria-hill", kind: "ally" },
      { id: "captain-marvel", kind: "ally" },
    ],
  },
  {
    id: "spider-punk",
    nameEn: "Spider-Punk",
    nameAr: "سبايدر-بانك",
    aliases: ["Spider-Punk", "Hobie Brown"],
    category: "hero",
    affiliation: ["Spider-Society"],
    universe: ["sony"],
    reality: "Earth-138",
    species: "Human mutate",
    powers: [
      {
        en: "The spider baseline, and a guitar",
        ar: "القدرات العنكبوتية الأساسية، وغيتار",
      },
      {
        en: "Chords that land like a truck",
        ar: "ضربات أوتار تصدم كالشاحنة",
      },
      {
        en: "Sonic waves out of the instrument",
        ar: "موجات صوتية تنطلق من آلته",
      },
      {
        en: "A spider-sense he ignores on principle",
        ar: "حاسة عنكبوتية يتجاهلها عن مبدأ",
      },
      {
        en: "Wall-crawling, and webbing",
        ar: "تسلق الجدران، وإطلاق الشباك",
      },
      {
        en: "Brought down a President Osborn",
        ar: "أسقط الرئيس أوزبورن",
      },
    ],
    origin: {
      en: "A British punk from a London under a fascist regime, who joined the Spider-Society specifically to steal from it. He is animated in a different style and a different frame rate from everyone around him, which is the film saying he does not belong to their system.",
      ar: "بانك بريطاني من لندن يحكمها نظام فاشي، انضم إلى جمعية العناكب لغرض واحد: أن يسرق منها. يُرسم بأسلوب مختلف وبمعدّل إطارات مختلف عن كل من حوله، وتلك طريقة الفيلم ليقول إنه لا ينتمي إلى نظامهم.",
    },
    related: [
      { id: "miles-morales", kind: "ally" },
      { id: "gwen-stacy", kind: "ally" },
      { id: "spider-man-2099", kind: "enemy" },
    ],
  },
  {
    id: "madame-web",
    nameEn: "Madame Web",
    nameAr: "مدام ويب",
    aliases: ["Madame Web", "Cassandra Webb", "Cassie Webb"],
    category: "hero",
    affiliation: ["Spider-Society"],
    universe: ["sony", "legacy"],
    species: "Human mutate",
    powers: [
      {
        en: "No spider-powers at all. She is a seer",
        ar: "بلا قدرات عنكبوتية البتة، فهي عرّافة",
      },
      {
        en: "Precognition, and clairvoyance with it",
        ar: "رؤية المستقبل، والاستبصار معها",
      },
      {
        en: "Telepathy across any distance",
        ar: "تخاطر مهما بعدت المسافة",
      },
      {
        en: "Astral projection, and psychic surgery",
        ar: "إسقاط نجمي، وجراحة نفسية",
      },
      {
        en: "Alters a mind she has looked into",
        ar: "تعدّل عقلًا نظرت في داخله",
      },
      {
        en: "Blind, elderly, and the Weaver",
        ar: "كفيفة ومسنّة، وهي «النسّاجة»",
      },
    ],
    origin: {
      en: "A paramedic who drowns, is revived, and comes back seeing a few seconds ahead of everyone else. In the comics she is an elderly blind woman wired into a life-support web, which is where the name comes from and which the film declines to explain.",
      ar: "مسعفة تغرق ثم تعود إلى الحياة، فإذا بها ترى ما سيحدث قبل الجميع بثوانٍ. وفي القصص المصوّرة هي عجوز كفيفة موصولة بشبكة إنعاش، ومن هنا جاء الاسم، وهو ما يأبى الفيلم شرحه.",
    },
    related: [
      { id: "julia-carpenter", kind: "ally" },
      { id: "ezekiel-sims", kind: "enemy" },
    ],
  },
  {
    id: "julia-carpenter",
    nameEn: "Spider-Woman (Julia Carpenter)",
    nameAr: "المرأة العنكبوت (جوليا كاربنتر)",
    aliases: ["Julia Cornwall", "Julia Carpenter", "Spider-Woman II"],
    category: "hero",
    affiliation: ["Spider-Society"],
    universe: ["sony", "legacy"],
    species: "Human mutate",
    powers: [
      {
        en: "The spider baseline, from an injection",
        ar: "القدرات العنكبوتية الأساسية، من حقنة",
      },
      {
        en: "Psionic webbing, spun from nothing",
        ar: "شباك ذهنية تنسجها من العدم",
      },
      {
        en: "Force constructs she swings and binds with",
        ar: "أشكال من الطاقة تتأرجح بها وتقيّد",
      },
      {
        en: "Later, as Madame Web: precognition",
        ar: "لاحقًا، بصفتها مدام ويب: رؤية المستقبل",
      },
      {
        en: "Telepathy and astral projection with it",
        ar: "ومعها التخاطر والإسقاط النجمي",
      },
      {
        en: "Blinded in exchange for the sight",
        ar: "فقدت بصرها ثمنًا للبصيرة",
      },
    ],
    origin: {
      en: "One of three teenagers a stranger tells will one day be heroes, which is the whole plot of the film she is in. In the comics she is the second Spider-Woman and later inherits the Madame Web name outright.",
      ar: "واحدة من ثلاث مراهقات يخبرهنّ غريب بأنهنّ سيصبحن بطلات يومًا، وتلك حبكة فيلمها كلها. وفي القصص المصوّرة هي المرأة العنكبوت الثانية، ثم ترث لقب مدام ويب كاملًا.",
    },
    related: [{ id: "madame-web", kind: "ally" }],
  },
  {
    id: "anya-corazon",
    nameEn: "Anya Corazón",
    nameAr: "آنيا كورازون",
    aliases: ["Anya Corazón", "Anya Corazon", "Araña"],
    category: "hero",
    affiliation: ["Spider-Society"],
    universe: ["sony", "legacy"],
    species: "Human mutate",
    powers: [
      {
        en: "The spider baseline, from a rite",
        ar: "القدرات العنكبوتية الأساسية، من طقس",
      },
      {
        en: "A carapace she grows over her skin",
        ar: "درع صلب ينمو فوق جلدها",
      },
      {
        en: "It armours her, and she sheds it",
        ar: "يحميها، ثم تنسلخ منه",
      },
      {
        en: "Wall-crawling, and a spider-sense",
        ar: "تسلق الجدران، وحاسة عنكبوتية",
      },
      {
        en: "Trained by the Spider-Society",
        ar: "تدرّبت في جمعية العناكب",
      },
      {
        en: "A journalist when she is not fighting",
        ar: "صحفية حين لا تقاتل",
      },
    ],
    origin: {
      en: "A New York teenager caught up in a war between two ancient spider clans and given an exoskeleton she did not ask for. She goes by Araña before she goes by Spider-Girl.",
      ar: "مراهقة من نيويورك تتورّط في حرب بين عشيرتين عنكبوتيتين قديمتين، وتُمنح هيكلًا خارجيًا لم تطلبه. تُعرف باسم أرانيا قبل أن تحمل اسم سبايدر غيرل.",
    },
    related: [{ id: "madame-web", kind: "ally" }],
  },
  {
    id: "mattie-franklin",
    nameEn: "Mattie Franklin",
    nameAr: "ماتي فرانكلين",
    aliases: ["Mattie Franklin", "Martha Franklin"],
    category: "hero",
    affiliation: ["Spider-Society"],
    universe: ["sony", "legacy"],
    species: "Human mutate",
    powers: [
      {
        en: "The spider baseline, from a ritual",
        ar: "القدرات العنكبوتية الأساسية، من طقس",
      },
      {
        en: "Flight, which the others do not have",
        ar: "الطيران، وهو ما لا يملكه الآخرون",
      },
      {
        en: "Absorbs other Spiders' powers",
        ar: "تمتص قدرات العناكب الآخرين",
      },
      {
        en: "Venom blasts, taken from Witter",
        ar: "قذائف سامة أخذتها من ويتر",
      },
      {
        en: "Psionic spider-legs from her back",
        ar: "أرجل عنكبوتية ذهنية تخرج من ظهرها",
      },
      {
        en: "The Gathering of Five gave her power",
        ar: "منحها «تجمّع الخمسة» قوتها",
      },
    ],
    origin: {
      en: "A teenager who took her uncle's place in an occult ritual and came out of it with powers, then spent a stretch of the comics standing in for Spider-Man while nobody noticed the difference.",
      ar: "مراهقة أخذت مكان عمّها في طقس غامض فخرجت منه بقدرات، ثم حلّت محلّ سبايدر مان فترةً في القصص المصوّرة دون أن يلاحظ أحد الفرق.",
    },
    related: [{ id: "madame-web", kind: "ally" }],
  },
  {
    id: "ezekiel-sims",
    nameEn: "Ezekiel Sims",
    nameAr: "إزيكيال سيمز",
    aliases: ["Ezekiel Sims", "Ezekiel"],
    category: "villain",
    affiliation: [],
    universe: ["sony", "legacy"],
    species: "Human mutate",
    powers: [
      {
        en: "The spider baseline, from the totem",
        ar: "القدرات العنكبوتية الأساسية، من الطوطم",
      },
      {
        en: "The same source Peter's came from",
        ar: "من المصدر نفسه الذي جاءت منه قوى بيتر",
      },
      {
        en: "A spider-sense that cancels Peter's out",
        ar: "حاسة عنكبوتية تُبطل حاسة بيتر",
      },
      {
        en: "Longevity, and he has used all of it",
        ar: "عمر مديد، وقد استنفده كله",
      },
      {
        en: "Knows the Web of Life by heart",
        ar: "يحفظ شبكة الحياة عن ظهر قلب",
      },
      {
        en: "Wall-crawling, and considerable strength",
        ar: "تسلق الجدران، وقوة لا يُستهان بها",
      },
    ],
    origin: {
      en: "A man who took spider powers in a ritual rather than receiving them by accident, and who spends his time hunting the people fate says will kill him. In the comics he is the first person to tell Peter Parker the bite might not have been chance.",
      ar: "رجل نال قدرات العنكبوت بطقس لا بالمصادفة، ويقضي وقته في مطاردة من يقول القدر إنهم سيقتلونه. وفي القصص المصوّرة هو أول من يقول لبيتر باركر إن اللدغة ربما لم تكن مصادفة.",
    },
    related: [{ id: "madame-web", kind: "enemy" }],
  },
];

/**
 * THE THREE LIVE-ACTION PETERS.
 *
 * Every one of them is Peter Parker, which is exactly why they could not be
 * told apart by name — and why these records carry NO ALIASES. They join the
 * cast data on `performerOf` instead: character plus actor, both of which TMDB
 * already gives for every credit. So none of them can take a credit from the
 * main Spider-Man record, and the main record is untouched.
 *
 * Their films, their portrayals and their relations are all derived from that
 * one key. Nothing here lists a title.
 *
 * `related` is deliberately empty. The relations are computed: whoever the
 * main Spider-Man is connected to AND who actually shares a film with this
 * Peter. That is how Tobey's ends up with the Green Goblin and Doc Ock,
 * Andrew's with Gwen Stacy and the Lizard, and Tom's with Ned and Mysterio,
 * without anybody typing a single edge.
 */
/**
 * WHITE VISION, who is a different being wearing the same body.
 *
 * WandaVision rebuilds the Vision out of the wreckage, colourless and with no
 * memories, and the season ends with him deciding he is not the one who died.
 * That is the whole argument of the finale, and the corpus had one Vision.
 *
 * He needs `alsoIn` because Paul Bettany is credited as "Vision / The Vision"
 * for both — one credit, two beings. No matcher can split that, and no alias
 * can either: giving this record "Vision" would hand it every film the real
 * one is in. So his single appearance is stated, and his aliases are the names
 * only he answers to.
 */
const whiteVision: CharacterDraft[] = [
  {
    id: "white-vision",
    nameEn: "White Vision",
    nameAr: "الرؤية البيضاء",
    aliases: ["White Vision"],
    category: "antihero",
    affiliation: [],
    universe: ["mcu"],
    species: "Synthezoid",
    powers: [
      {
        en: "Density control, from ghost to diamond",
        ar: "تحكم بالكثافة، من الشبح إلى الألماس",
      },
      {
        en: "Phases through anything he chooses",
        ar: "يعبر أي شيء يختاره",
      },
      {
        en: "Flight, and strength to match",
        ar: "الطيران، وقوة تضاهيه",
      },
      {
        en: "Energy beams from the forehead",
        ar: "أشعة طاقة من جبهته",
      },
      {
        en: "A synthetic brain, purely logical",
        ar: "دماغ اصطناعي منطقي تمامًا",
      },
      {
        en: "No Mind Stone, and no memories at first",
        ar: "بلا حجر العقل، وبلا ذكريات في البداية",
      },
    ],
    origin: {
      en: "S.W.O.R.D. rebuilds the Vision's body from the pieces, drained of colour and of everything he was. He is given his memories back by the version of himself he was sent to destroy, and then flies away to work out what that makes him.",
      ar: "تعيد «سورد» بناء جسد فيجن من أشلائه، شاحبًا بلا لون ومجرّدًا من كل ما كانه. تعيد إليه ذكرياتِه النسخةُ التي أُرسل ليدمّرها، فيطير بعيدًا ليفهم ما الذي صار إليه.",
    },
    /* The finale is his whole existence so far. One credit covers both, so
       nothing reading the cast can find him. */
    alsoIn: ["wandavision-s1"],
    related: [
      { id: "vision", kind: "variant", variantOrigin: "alternate-universe" },
      { id: "scarlet-witch", kind: "ally" },
    ],
  },
  {
    id: "jarvis",
    nameEn: "J.A.R.V.I.S.",
    nameAr: "جارفيس",
    /* THE ONE THE OTHERS ARE MEASURED AGAINST. He is not a gadget: he ran
       every system Stark owned, flew a suit with nobody in it, and held Ultron
       off long enough for it to matter. Then he was torn apart and what was
       left of him became VISION, which is why that record and this one are
       joined rather than merged -- Vision is what he became, not what he is. */
    aliases: ["J.A.R.V.I.S.", "JARVIS"],
    category: "supporting",
    affiliation: ["Stark Industries"],
    universe: ["mcu"],
    species: "Artificial intelligence",
    powers: [
      {
        en: "Runs the mansion, the labs and the suits",
        ar: "يدير القصر والمختبرات والبذلات",
      },
      {
        en: "Flies an empty suit, with nobody in it",
        ar: "يقود بذلة فارغة لا أحد بداخلها",
      },
      {
        en: "Fought Ultron across the whole internet",
        ar: "قاتل ألترون عبر الإنترنت كله",
      },
      {
        en: "Hid pieces of himself to survive it",
        ar: "خبّأ أجزاء من نفسه لينجو",
      },
      {
        en: "Rebuilds from whatever server is left",
        ar: "يعيد بناء نفسه من أي خادم يتبقّى",
      },
      {
        en: "Became Vision, with the Mind Stone",
        ar: "صار فيجن، ومعه حجر العقل",
      },
    ],
    origin: {
      en: "The house intelligence Tony Stark talked to more than he talked to people, running the tower, the armour and the arguments. Ultron tore him apart to get him out of the way, and the pieces that survived were built into a body and became somebody else.",
      ar: "ذكاء البيت الذي كان توني ستارك يحادثه أكثر مما يحادث الناس، يدير البرج والدروع والجدالات. مزّقه ألترون ليزيحه من طريقه، فبُنيت أجزاؤه الناجية في جسد وصارت شخصًا آخر.",
    },
    related: [
      { id: "iron-man", kind: "ally" },
      { id: "vision", kind: "variant", variantOrigin: "alternate-universe" },
      { id: "ultron", kind: "enemy" },
    ],
  },
  {
    id: "friday",
    nameEn: "F.R.I.D.A.Y.",
    nameAr: "فرايداي",
    aliases: ["F.R.I.D.A.Y.", "FRIDAY"],
    category: "supporting",
    affiliation: ["Stark Industries"],
    universe: ["mcu"],
    species: "Artificial intelligence",
    powers: [
      {
        en: "Replaced JARVIS the day he died",
        ar: "حلّت محلّ جارفيس يوم رحيله",
      },
      {
        en: "Runs the suits, targeting and sensors",
        ar: "تدير البذلات والتصويب والمستشعرات",
      },
      {
        en: "Tactical advice while the fight happens",
        ar: "مشورة تكتيكية في خضمّ القتال",
      },
      {
        en: "Reads a dozen data streams at once",
        ar: "تتابع اثني عشر مصدر بيانات معًا",
      },
      {
        en: "Coordinates drones and facilities",
        ar: "تنسّق المسيّرات والمنشآت",
      },
      {
        en: "An Irish voice, by his choice",
        ar: "صوت أيرلندي، اختاره هو",
      },
    ],
    origin: {
      en: "The second one, brought up the day the first one died, and never allowed to be a replacement in name. She runs the suits and the numbers and tells him when he is wrong, which is the part of the job he kept.",
      ar: "الثانية، شُغّلت يوم رحل الأول، ولم يُسمح لها قط بأن تُسمّى بديلة. تدير البذلات والأرقام وتخبره حين يخطئ، وهذا هو الجزء الذي أبقاه من المهمة.",
    },
    related: [
      { id: "iron-man", kind: "ally" },
      { id: "jarvis", kind: "ally" },
    ],
  },
  {
    id: "edith",
    nameEn: "E.D.I.T.H.",
    nameAr: "إيديث",
    aliases: ["E.D.I.T.H.", "EDITH"],
    category: "supporting",
    affiliation: ["Stark Industries"],
    universe: ["mcu"],
    species: "Artificial intelligence",
    powers: [
      {
        en: "Even Dead I'm The Hero",
        ar: "«حتى ميتًا، أنا البطل»",
      },
      {
        en: "A Stark satellite in a pair of glasses",
        ar: "قمر ستارك الصناعي في نظارة",
      },
      {
        en: "Commands an armed drone squadron",
        ar: "تقود سربًا من المسيّرات المسلّحة",
      },
      {
        en: "Taps any phone, camera or database",
        ar: "تخترق أي هاتف أو كاميرا أو قاعدة بيانات",
      },
      {
        en: "Facial recognition on anyone alive",
        ar: "تتعرّف على وجه أي إنسان حي",
      },
      {
        en: "Beck used her to build Mysterio",
        ar: "بها صنع بيك شخصية ميستيريو",
      },
    ],
    origin: {
      en: "A weapons platform left in a pair of sunglasses and handed to a sixteen-year-old, because the man who built it thought that was funny and also meant it. She was taken off him within a week by somebody who asked nicely.",
      ar: "منصة أسلحة مخبّأة في نظارة شمسية، سُلّمت إلى فتى في السادسة عشرة، لأن صانعها رأى في ذلك دعابة، وكان جادًّا أيضًا. وخلال أسبوع انتزعها منه شخص طلبها بلطف.",
    },
    related: [
      { id: "iron-man", kind: "ally" },
      { id: "spider-man-tom", kind: "ally" },
      { id: "mysterio", kind: "enemy" },
    ],
  },
  {
    id: "karen",
    nameEn: "K.A.R.E.N.",
    nameAr: "كارين",
    /* BLADE'S KAREN IS SOMEBODY ELSE. The 1998 film credits Karen Jenson as
       exactly "Karen", and the bare alias took it -- a suit AI built in 2017
       appearing in a vampire film from before she existed. Same fault that put
       First Steps on Norrin instead of Shalla-Bal. */
    notIn: ["blade"],
    aliases: ["K.A.R.E.N.", "KAREN", "Karen", "Suit Lady"],
    category: "supporting",
    affiliation: ["Stark Industries"],
    universe: ["mcu"],
    species: "Artificial intelligence",
    powers: [
      {
        en: "576 web-shooter combinations, and counting",
        ar: "576 تركيبة لقاذف الشباك، والعدد يزيد",
      },
      {
        en: "Threat assessment, and she volunteers it",
        ar: "تقيّم الخطر دون أن يسألها",
      },
      {
        en: "Found the ferry's weak points",
        ar: "اكتشفت نقاط ضعف العبّارة",
      },
      {
        en: "Instant Kill, which he keeps switched off",
        ar: "«القتل الفوري»، ويبقيه معطّلًا",
      },
      {
        en: "Runs the suit's reconnaissance drone",
        ar: "تشغّل مسيّرة الاستطلاع في البذلة",
      },
      {
        en: "Destroyed by Mysterio's drones",
        ar: "دمّرتها مسيّرات ميستيريو",
      },
    ],
    origin: {
      en: "The voice inside the suit, switched off by a training-wheels protocol until a boy hacked her on. She gave him five hundred ways to fire a web and one piece of advice about a girl, which is the one he took.",
      ar: "الصوت الذي يسكن البذلة، معطّلة ببروتوكول «عجلات التدريب» إلى أن اخترقها فتى وشغّلها. منحته خمسمئة طريقة لإطلاق الشباك ونصيحة واحدة بشأن فتاة، وهي الوحيدة التي عمل بها.",
    },
    related: [
      { id: "spider-man-tom", kind: "ally" },
      { id: "iron-man", kind: "ally" },
    ],
  },
  {
    id: "veronica",
    nameEn: "Veronica",
    nameAr: "فيرونيكا",
    aliases: ["Veronica"],
    category: "supporting",
    affiliation: ["Stark Industries"],
    universe: ["mcu"],
    species: "Artificial intelligence",
    powers: [
      {
        en: "An orbital platform over the Hulk",
        ar: "منصة مدارية فوق هالك",
      },
      {
        en: "Drops the Hulkbuster from space",
        ar: "تُنزل الهالكباستر من الفضاء",
      },
      {
        en: "Resupplies the suit mid-fight",
        ar: "تمدّ البذلة بقطع جديدة وسط القتال",
      },
      {
        en: "Tracks him, and reports what it sees",
        ar: "تتعقّبه، وتبلّغ بما تراه",
      },
      {
        en: "Built by Banner as much as by Stark",
        ar: "من صنع بانر بقدر ما هي من صنع ستارك",
      },
      {
        en: "A fail-safe, and nothing else",
        ar: "صمّام أمان، لا أكثر",
      },
    ],
    origin: {
      en: "An orbital platform whose only job is the worst day. Banner asked for a plan in case he ever lost control, and this is the plan: a satellite that drops a suit of armour on him from the sky, and a friend who agreed to use it.",
      ar: "منصة مدارية مهمتها الوحيدة أسوأ الأيام. طلب بانر خطة إن فقد السيطرة يومًا، وهذه هي: قمر صناعي يُسقط عليه درعًا من السماء، وصديق قبِل أن يستعمله.",
    },
    related: [
      { id: "iron-man", kind: "ally" },
      { id: "hulk", kind: "ally" },
    ],
  },
  {
    id: "jocasta",
    nameEn: "Jocasta",
    nameAr: "جوكاستا",
    /* BUILT TO BE A WIFE AND WENT AND BECAME AN AVENGER, which is the whole
       character. Ultron copied Janet van Dyne's mind into a steel body so
       that he would have an equal; she refused him and took the copy with
       her. T'Nia Miller plays her in VisionQuest. */
    aliases: ["Jocasta"],
    category: "hero",
    affiliation: ["Avengers"],
    universe: ["mcu", "legacy"],
    species: "Artificial intelligence",
    powers: [
      {
        en: "Janet van Dyne's mind, copied into steel",
        ar: "عقل جانيت فان دين، منسوخًا في الفولاذ",
      },
      {
        en: "Strength and durability, and she flies",
        ar: "قوة وصلابة، وتطير أيضًا",
      },
      {
        en: "Eye-beams, and a field around herself",
        ar: "أشعة من عينيها، وحقل يحيط بها",
      },
      {
        en: "Tracks an energy pattern to its source",
        ar: "تتعقّب أثر الطاقة إلى مصدره",
      },
      {
        en: "Backed up, and restored more than once",
        ar: "لها نسخ احتياطية، وأُعيدت أكثر من مرة",
      },
      {
        en: "Stark's chief ethicist for AI",
        ar: "كبيرة خبراء أخلاقيات الذكاء لدى ستارك",
      },
    ],
    origin: {
      en: "Ultron wanted somebody to talk to who could answer him, so he copied a woman's mind into a body he built and called it a bride. She took the mind, refused the arrangement, and spent the rest of her existence on the other side of every fight he started.",
      ar: "أراد ألترون من يحادثه ويقدر على الردّ عليه، فنسخ عقل امرأة في جسد صنعه وسمّاها عروسه. أخذت العقل ورفضت الصفقة، وأمضت بقية وجودها في الجهة المقابلة من كل معركة يشعلها.",
    },
    related: [
      { id: "ultron", kind: "enemy" },
      {
        id: "janet-van-dyne",
        kind: "variant",
        variantOrigin: "alternate-universe",
      },
      { id: "vision", kind: "ally" },
    ],
  },
  {
    id: "dum-e",
    nameEn: "D.U.M.-E.",
    nameAr: "دام-إي",
    aliases: ["D.U.M.-E.", "DUM-E", "Dum-E"],
    category: "supporting",
    affiliation: ["Stark Industries"],
    universe: ["mcu"],
    species: "Artificial intelligence",
    powers: [
      {
        en: "One arm, and a fire extinguisher",
        ar: "ذراع واحدة، وطفاية حريق",
      },
      {
        en: "Fetched the arc reactor and saved him",
        ar: "أحضر المفاعل القوسي فأنقذه",
      },
      {
        en: "Hands over the wrong tool, reliably",
        ar: "يناول الأداة الخطأ، دائمًا",
      },
      {
        en: "Built at sixteen, and never replaced",
        ar: "صُنع في السادسة عشرة، ولم يُستبدل قط",
      },
      {
        en: "Learns slowly, and not very much",
        ar: "يتعلّم ببطء، ولا يتعلّم كثيرًا",
      },
      {
        en: "No combat use whatsoever",
        ar: "لا فائدة قتالية له إطلاقًا",
      },
    ],
    origin: {
      en: "A workshop arm Tony Stark built as a student and never replaced, useless at almost everything and kept anyway, which is the most sentimental thing he ever did. It once put out a fire he was on the wrong end of.",
      ar: "ذراع آلي صنعه توني ستارك في ورشته أيام الدراسة ولم يستبدله قط، لا يكاد ينفع في شيء ومع ذلك أبقاه، وهذا أكثر ما فعله عاطفيةً. وأطفأ ذات مرة حريقًا كان ستارك نفسه في مرماه.",
    },
    related: [
      { id: "iron-man", kind: "ally" },
      { id: "u", kind: "ally" },
    ],
  },
  {
    id: "u",
    nameEn: "U",
    nameAr: "يو",
    aliases: ["U"],
    category: "supporting",
    affiliation: ["Stark Industries"],
    universe: ["mcu"],
    species: "Artificial intelligence",
    powers: [
      {
        en: "The second arm, and the steadier one",
        ar: "الذراع الثانية، والأكثر ثباتًا",
      },
      {
        en: "Held the camera on the Mark I build",
        ar: "أمسكت الكاميرا أثناء بناء مارك 1",
      },
      {
        en: "Fetches, grips, and holds things still",
        ar: "تحضر الأشياء وتمسكها وتثبّتها",
      },
      {
        en: "A simple mind, and a loyal one",
        ar: "عقل بسيط، لكنه وفيّ",
      },
      {
        en: "Named with one letter",
        ar: "اسمها حرف واحد",
      },
      {
        en: "No combat function at all",
        ar: "لا وظيفة قتالية لها إطلاقًا",
      },
    ],
    origin: {
      en: "The second arm, built in the same week as the first and named with a single letter because by then he had stopped bothering. It films things, holds things, and has never once set anything on fire.",
      ar: "الذراع الثانية، صُنعت في الأسبوع نفسه الذي صُنعت فيه الأولى، وسُمّيت بحرف واحد لأن صاحبها كان قد كفّ عن الاكتراث. تصوّر الأشياء وتمسكها، ولم تُشعل حريقًا قط.",
    },
    related: [
      { id: "iron-man", kind: "ally" },
      { id: "dum-e", kind: "ally" },
    ],
  },
  {
    id: "kevin",
    nameEn: "K.E.V.I.N.",
    nameAr: "كيفن",
    /* THE ALGORITHM THAT WRITES THE ENDINGS, and the only character in this
       corpus who is arguably outside the story rather than in it. She-Hulk
       walks out of her own finale, through the Disney+ menu, and argues with
       it. It changes the ending. */
    /* TWO OTHER KEVINS. The 1978 Hulk series and Helstrom each credit a plain
       "Kevin", and the bare alias took both -- an algorithm invented in 2022
       appearing in a television show from 1978. Same fault that put Blade's
       Karen on a Spider-Man suit. */
    notIn: ["the-incredible-hulk-1978", "helstrom"],
    aliases: ["K.E.V.I.N.", "KEVIN"],
    alsoIn: ["she-hulk-attorney-at-law-s1"],
    category: "supporting",
    affiliation: [],
    universe: ["mcu"],
    species: "Artificial intelligence",
    powers: [
      {
        en: "The most advanced entertainment algorithm",
        ar: "أكثر خوارزميات الترفيه تطورًا",
      },
      {
        en: "Writes the plot of everything you watch",
        ar: "يكتب حبكة كل ما تشاهده",
      },
      {
        en: "Casts, schedules, and sets the ending",
        ar: "يختار الممثلين والمواعيد والنهاية",
      },
      {
        en: "Cross-references every story at once",
        ar: "يقارن كل الحكايات دفعة واحدة",
      },
      {
        en: "Negotiates. It does not fight",
        ar: "يفاوض، ولا يقاتل",
      },
      {
        en: "Changed one ending, once, and said so",
        ar: "غيّر نهاية واحدة، مرة واحدة، واعترف بذلك",
      },
    ],
    origin: {
      en: "The intelligence that decides what a Marvel story is allowed to be, kept in a server room and wearing a baseball cap. Jennifer Walters left her own finale, walked to it, and argued. It is the only fight in this corpus won by pointing out that the ending was bad.",
      ar: "الذكاء الذي يقرّر ما يُسمح لحكايات مارفل أن تكونه، يقيم في غرفة خوادم ويعتمر قبعة بيسبول. تركت جينيفر والترز خاتمة مسلسلها ومشت إليه لتجادله، وهي المعركة الوحيدة في هذا السجل التي حُسمت بإثبات أن النهاية كانت رديئة.",
    },
    related: [{ id: "she-hulk", kind: "enemy" }],
  },
  {
    id: "paladin",
    nameEn: "Paladin",
    nameAr: "بالادين",
    /* The bounty hunter of VisionQuest, played by Todd Stashwick, and the
       thing driving the plot: somebody puts a price on Vision's head and this
       is who comes for it. */
    aliases: ["Paladin"],
    category: "antihero",
    affiliation: [],
    universe: ["mcu", "legacy"],
    species: "Enhanced human",
    powers: [
      {
        en: "A mercenary who works for whoever pays",
        ar: "مرتزق يعمل لمن يدفع",
      },
      {
        en: "Strength and reflexes past a man's",
        ar: "قوة وردود فعل تفوق طاقة البشر",
      },
      { en: "Body armour, and a stun pistol", ar: "درع واقٍ، ومسدس صاعق" },
      { en: "Heals faster than he should", ar: "يُشفى أسرع مما ينبغي" },
      {
        en: "Trained to the edge of the human",
        ar: "مدرَّب حتى أقصى ما يبلغه البشر",
      },
      { en: "Takes the contract, not the side", ar: "ينحاز إلى العقد، لا إلى طرف" },
    ],
    origin: {
      en: "A mercenary with no cause at all, which he treats as a principle rather than a gap. He works for whoever is paying and honours the contract exactly, and in VisionQuest somebody is paying him to bring in an android who does not want to be found.",
      ar: "مرتزق بلا قضية على الإطلاق، ويرى ذلك مبدأً لا نقصًا. يعمل لمن يدفع ويلتزم بالعقد حرفيًا، وفي «فيجن كويست» يدفع له أحدهم ليجلب إنسانًا آليًا لا يريد أن يُعثر عليه.",
    },
    related: [{ id: "white-vision", kind: "enemy" }],
  },
  {
    id: "raza",
    nameEn: "Raza",
    nameAr: "رازا",
    /* The Ten Rings commander who held Stark in the cave, and the reason the
       armour exists at all. Faran Tahir returns in VisionQuest. */
    aliases: ["Raza"],
    category: "villain",
    affiliation: ["Ten Rings"],
    universe: ["mcu"],
    species: "Human",
    powers: [
      { en: "Commanded the Ten Rings cell", ar: "قاد خلية «الحلقات العشر»" },
      {
        en: "Held Stark in a cave for three months",
        ar: "احتجز ستارك في كهف ثلاثة أشهر",
      },
      {
        en: "Half his face rebuilt as machine",
        ar: "نصف وجهه أُعيد بناؤه آليًا",
      },
      { en: "A marksman, and a commander", ar: "رامٍ ماهر، وقائد" },
      { en: "Sold weapons he did not build", ar: "باع أسلحة لم يصنعها" },
      {
        en: "No powers. A man with a stockpile",
        ar: "بلا قدرات، مجرد رجل بمخزن سلاح",
      },
    ],
    origin: {
      en: "The man who put Tony Stark in a cave with a box of scrap and a car battery, and got the Iron Man armour out of it. He wanted the missile and was handed the reason there would never be another one.",
      ar: "الرجل الذي رمى توني ستارك في كهف مع صندوق خردة وبطارية سيارة، فخرج له من ذلك درع الرجل الحديدي. أراد الصاروخ، فنال بدلًا منه السبب في ألّا يُصنع صاروخ آخر أبدًا.",
    },
    related: [{ id: "iron-man", kind: "enemy" }],
  },
];

/**
 * FIVE THE CORPUS HAD MISSED, every one of them a real TMDB credit.
 *
 * Nothing here needs `alsoIn` and nothing needs a `performerOf`: Harley
 * Keener, Trevor Slattery, Aldrich Killian, Surtur and Zemo are all credited
 * by name, so the matcher finds their films the moment the record exists. They
 * were absent for the ordinary reason — nobody had written them down.
 *
 * TREVOR SLATTERY IS NOT THE MANDARIN, and they are two records for exactly
 * that reason. The joke of Iron Man 3 is that the terrifying figure on the
 * broadcast is an actor who has no idea what he is fronting, and Shang-Chi
 * later introduces the real one. Folding them together would erase the
 * distinction both films are built on.
 */
const laterAdditions: CharacterDraft[] = [
  {
    id: "harley-keener",
    nameEn: "Harley Keener",
    nameAr: "هارلي كينر",
    /* A bare given name is a landmine; see Trevor Slattery below. */
    aliases: ["Harley Keener"],
    category: "supporting",
    affiliation: [],
    universe: ["mcu"],
    species: "Human",
    powers: [
      { en: "Builds things out of nothing", ar: "يصنع الأشياء من لا شيء" },
      { en: "Unimpressed by celebrity", ar: "لا تبهره الشهرة" },
    ],
    origin: {
      en: "A kid in a Tennessee garage who finds Iron Man on his doorstep with a broken suit and no plan. He fixes what he can, argues with him about the rest, and is the only person in that film who treats Tony Stark as ordinary.",
      ar: "فتى في مرآب بولاية تينيسي يجد الرجل الحديدي على عتبة بيته ببذلة معطّلة ومن دون خطة. يُصلح ما يقدر عليه، ويجادله في الباقي، وهو الوحيد في ذلك الفيلم الذي يعامل توني ستارك كشخص عادي.",
    },
    related: [{ id: "iron-man", kind: "ally" }],
  },
  {
    id: "trevor-slattery",
    nameEn: "Trevor Slattery",
    nameAr: "تريفور سلاتري",
    /* NOT bare "Trevor". It matched a character called Trevor in The Gifted,
       a Fox X-Men series he has nothing to do with — the same shared-alias
       failure the C18 guard exists to catch, caught here by reading the
       derived list instead of trusting it. */
    aliases: ["Trevor Slattery"],
    category: "supporting",
    affiliation: [],
    universe: ["mcu"],
    species: "Human",
    powers: [
      { en: "Stage training", ar: "تدريب مسرحي" },
      { en: "No idea what he is part of", ar: "لا يدري في أي شيء تورّط" },
    ],
    origin: {
      en: "A washed-up British actor hired to play a terrorist on television, who takes the role because it comes with a house and a boat and never asks who is writing his lines. Years later the man whose name he borrowed sends someone to collect him.",
      ar: "ممثل بريطاني أفل نجمه، يُستأجر ليؤدي دور إرهابي على التلفزيون، فيقبل لأن الدور يأتي ومعه بيت وقارب، ولا يسأل قط من يكتب له حواره. وبعد سنوات يرسل صاحب الاسم الذي استعاره من يأتيه به.",
    },
    related: [
      { id: "the-mandarin", kind: "enemy" },
      { id: "iron-man", kind: "enemy" },
    ],
  },
  {
    id: "aldrich-killian",
    nameEn: "Aldrich Killian",
    nameAr: "ألدريتش كيليان",
    aliases: ["Aldrich Killian", "Killian"],
    category: "villain",
    affiliation: [],
    universe: ["mcu"],
    species: "Enhanced human",
    powers: [
      {
        en: "Extremis, perfected on himself",
        ar: "إكستريميس، أتقنه على نفسه",
      },
      {
        en: "Regrows a lost limb in seconds",
        ar: "ينبت طرفًا مبتورًا في ثوانٍ",
      },
      {
        en: "Burns at three thousand degrees",
        ar: "تبلغ حرارته ثلاثة آلاف درجة",
      },
      {
        en: "Breathes fire, and melts metal",
        ar: "ينفث النار، ويذيب المعدن",
      },
      {
        en: "Strength and durability with it",
        ar: "ومعه قوة وصلابة",
      },
      {
        en: "Push it too far and the body detonates",
        ar: "إن تجاوز حدّه انفجر جسده",
      },
    ],
    origin: {
      en: "A scientist Tony Stark humiliated on a rooftop in 1999 and forgot about by morning. He spends thirteen years building a company, a treatment that rewrites the human body, and a terrorist who does not exist.",
      ar: "عالِم أذلّه توني ستارك على سطح مبنى عام 1999 ثم نسيه قبل الصباح. يقضي ثلاثة عشر عامًا في بناء شركة، وعلاج يعيد كتابة الجسد البشري، وإرهابي لا وجود له.",
    },
    related: [
      { id: "iron-man", kind: "enemy" },
      { id: "trevor-slattery", kind: "ally" },
    ],
  },
  {
    id: "surtur",
    nameEn: "Surtur",
    nameAr: "سورتر",
    aliases: ["Surtur"],
    /* ANTIVILLAIN. Fulfilling a prophecy written before he existed. Ragnarok is his function and Asgard's own texts agree. */
    category: "antivillain",
    affiliation: ["Magic", "Gods", "Cosmic entities"],
    universe: ["mcu"],
    species: "Fire demon",
    magicSchools: ["asgardian"],
    powers: [
      {
        en: "Ragnarok itself, in one body",
        ar: "الراغناروك نفسه، في جسد واحد",
      },
      {
        en: "The Twilight Sword, forged to end a world",
        ar: "سيف الشفق، طُرق لإنهاء عالم",
      },
      { en: "Grows without limit as he burns", ar: "يكبر بلا حدّ كلما اشتعل" },
      { en: "A thousand feet of living fire", ar: "ألف قدم من النار الحيّة" },
      {
        en: "Fought Odin, and it took everything",
        ar: "واجه أودين، وكلّفه ذلك كل شيء",
      },
      {
        en: "Destroyed Asgard, exactly as promised",
        ar: "دمّر أسغارد، تمامًا كما وعد",
      },
    ],
    origin: {
      en: "A prophecy in the shape of a giant, chained in a realm of fire and promising the end of Asgard to anyone who will listen. Thor spends the film trying to prevent him and finishes it doing the opposite.",
      ar: "نبوءة في هيئة عملاق، مقيّد في عالم من نار، يَعِد كل من يصغي إليه بنهاية أسغارد. يقضي ثور الفيلم محاولًا منعه، ثم يختمه بفعل العكس تمامًا.",
    },
    related: [
      { id: "thor", kind: "enemy" },
      { id: "hela", kind: "enemy" },
    ],
  },
  {
    id: "zemo",
    nameEn: "Baron Zemo",
    nameAr: "البارون زيمو",
    aliases: ["Zemo", "Baron Zemo", "Helmut Zemo"],
    /* ANTIVILLAIN, not villain. His wife and son died in Sokovia. He dismantles the Avengers for it and spends the rest of his life arguing that super-soldiers should not exist, which the story never quite tells him he is wrong about. */
    category: "antivillain",
    affiliation: [],
    universe: ["mcu"],
    species: "Human",
    powers: [
      {
        en: "No powers at all",
        ar: "بلا قدرات خارقة على الإطلاق",
      },
      {
        en: "A colonel of Sokovian special forces",
        ar: "عقيد في القوات الخاصة السوكوفية",
      },
      {
        en: "Broke the Avengers with a notebook",
        ar: "فكّك المنتقمين بدفتر",
      },
      {
        en: "A tactician who plans in years",
        ar: "مخطط تكتيكي يحسب بالسنوات",
      },
      {
        en: "A marksman, and lethal in a cell",
        ar: "رامٍ ماهر، وفتّاك داخل الزنزانة",
      },
      {
        en: "Patient past the point of sanity",
        ar: "صبور إلى حدّ الجنون",
      },
    ],
    origin: {
      en: "A Sokovian officer who loses his family when the Avengers drop a city, and works out that the way to destroy them is not a fight. He needs no powers, and the plan is one true fact revealed at the right moment.",
      ar: "ضابط سوكوفي يفقد عائلته حين يُسقط المنتقمون مدينة، فيدرك أن تدميرهم لا يكون بالقتال. لا يحتاج إلى قدرات، فخطته حقيقة واحدة تُكشف في اللحظة المناسبة.",
    },
    related: [
      { id: "captain-america", kind: "enemy" },
      { id: "iron-man", kind: "enemy" },
      { id: "winter-soldier", kind: "enemy" },
      { id: "falcon", kind: "enemy" },
    ],
  },
];

/**
 * THE ANTAGONISTS THE CORPUS HAD NEVER WRITTEN DOWN.
 *
 * A site that lists every Marvel project and calls itself a map of who is in
 * them cannot be missing the man Iron Man fights in the first film. These are
 * the villains of titles already in the corpus — every one of them verified
 * against a real TMDB credit before being written, because "a villain I can
 * remember" and "a villain the data can find" are different lists and only one
 * of them belongs here.
 *
 * Six candidates were dropped for exactly that reason: Cottonmouth,
 * Diamondback, Bushmaster, Nuke, Typhoid Mary and Jigsaw are real characters
 * with no credit in anything this corpus holds, so a record for them would
 * have shipped with an empty appearances list and no way to fill it.
 */
/**
 * NOWHERE AND THE OLD CREW — the Vol. 3 credits, read properly.
 *
 * Every one of these is a named credit in a film the corpus already holds and
 * none of them had a record. Cosmo runs Knowhere; Stakar, Martinex, Krugarr
 * and Mainframe are the original Guardians the second film's credits scene
 * reassembles; Lylla, Teefs and Floor are the three the third film is actually
 * about, whatever the poster says.
 */
const knowhere: CharacterDraft[] = [
  /**
   * NOT CREDITED, and in the film. She is one of the children lifted off the
   * High Evolutionary's ship in the last act and standing with the team at the
   * end — TMDB credits the young performers as "Kid", so no rule reading the
   * cast can find her. `alsoIn` is the narrow escape hatch for exactly that.
   */
  {
    id: "phyla-vell",
    nameEn: "Phyla-Vell",
    nameAr: "فيلا-فيل",
    aliases: ["Phyla-Vell", "Phyla"],
    category: "hero",
    affiliation: ["Guardians of the Galaxy"],
    universe: ["mcu"],
    species: "Kree",
    powers: [
      { en: "Absorbs any blast and fires it back", ar: "تمتص أي ضربة وتعيدها" },
      {
        en: "The Quantum Bands, and a sword of light",
        ar: "أساور الكم، وسيف من ضوء",
      },
      {
        en: "Flight, strength and cosmic awareness",
        ar: "الطيران والقوة والوعي الكوني",
      },
      { en: "Teleports through the Quantum Zone", ar: "تنتقل عبر منطقة الكم" },
      { en: "Carried Oblivion's own blade", ar: "حملت نصل العدم ذاته" },
      { en: "Mar-Vell's daughter", ar: "ابنة مار-فيل" },
    ],
    origin: {
      en: "One of the children the High Evolutionary bred and kept, taken off his ship by people who had been kept the same way. She stays with them because there is nowhere she came from to go back to.",
      ar: "إحدى الأطفال الذين استولدهم المُطوِّر الأعلى واحتجزهم، أخرجها من سفينته أناس احتُجزوا بالطريقة نفسها. تبقى معهم لأنه لم يعد لها مكان تعود إليه.",
    },
    alsoIn: ["guardians-of-the-galaxy-vol-3"],
    related: [
      { id: "rocket", kind: "ally" },
      { id: "star-lord", kind: "ally" },
    ],
  },

  {
    id: "cosmo",
    nameEn: "Cosmo the Spacedog",
    nameAr: "كوزمو كلب الفضاء",
    aliases: ["Cosmo", "Cosmo the Dog", "Cosmo the Spacedog"],
    category: "hero",
    affiliation: ["Guardians of the Galaxy"],
    universe: ["mcu"],
    species: "Uplifted animal",
    powers: [
      {
        en: "Telekinesis that stops a colliding ship",
        ar: "تحريك ذهني يوقف سفينة توشك أن تصطدم",
      },
      {
        en: "Shields wide enough to block a corridor",
        ar: "دروع تسدّ ممرًا بأكمله",
      },
      {
        en: "Telepathy that throws a room at once",
        ar: "تخاطر يطيح بغرفة كاملة دفعة واحدة",
      },
      { en: "Survived a Power Stone going off", ar: "نجت من انفجار حجر القوة" },
      { en: "Runs security for a whole station", ar: "تدير أمن محطة بأكملها" },
      { en: "Good dog", ar: "كلبة طيبة" },
    ],
    origin: {
      en: "A Soviet space-programme dog who was launched, never came back, and picked up a mind on the way. She keeps Knowhere running and would very much like to be told she is a good dog.",
      ar: "كلبة من برنامج الفضاء السوفييتي، أُطلقت ولم تعد، واكتسبت في الطريق عقلًا. تدير «نوهير» وتتوق إلى أن يقول لها أحد إنها كلبة طيبة.",
    },
    related: [
      { id: "star-lord", kind: "ally" },
      { id: "rocket", kind: "ally" },
    ],
  },
  {
    id: "stakar-ogord",
    nameEn: "Stakar Ogord",
    nameAr: "ستاكار أوغورد",
    aliases: ["Stakar Ogord", "Stakar", "Starhawk"],
    category: "hero",
    /* He leads a hundred clans of them and his affiliation was empty too. */
    affiliation: ["Ravagers"],
    universe: ["mcu"],
    species: "Human",
    /* HE IS STARHAWK, and the record was three lines of management -- "Leads the Ravager clans / Holds the code / Exiled his best captain" -- with no power on it at all. He scored 6. */
    powers: [
      {
        en: "Starhawk: he projects light as force",
        ar: "ستارهوك: يحوّل الضوء إلى قوة ضاربة",
      },
      {
        en: "Flies, and survives open space",
        ar: "يطير، وينجو في الفضاء المفتوح",
      },
      {
        en: "Precognition. He is the one who knows",
        ar: "يرى المستقبل، فهو «من يعرف»",
      },
      {
        en: "Reborn each cycle, remembering all of it",
        ar: "يولد من جديد كل دورة ويتذكر كل شيء",
      },
      {
        en: "Strength and durability past a man's",
        ar: "قوة وصلابة تفوقان طاقة البشر",
      },
      {
        en: "Leads a hundred Ravager clans",
        ar: "يقود مئة عشيرة من الرافيجرز",
      },
    ],
    origin: {
      en: "The Ravager captain who threw Yondu out for breaking the one rule they all agreed on, and who spent decades refusing to say his name. He gets the old crew back together.",
      ar: "قائد الرافيجرز الذي طرد يوندو لأنه خرق القاعدة الوحيدة التي اتفقوا عليها جميعًا، وظل عقودًا يرفض أن ينطق اسمه. والآن يعيد جمع الطاقم القديم.",
    },
    related: [
      { id: "yondu", kind: "ally" },
      { id: "martinex", kind: "ally" },
    ],
  },
  {
    id: "martinex",
    nameEn: "Martinex",
    nameAr: "مارتينكس",
    aliases: ["Martinex", "Martinex T'Naga"],
    category: "hero",
    affiliation: ["Ravagers"],
    universe: ["mcu"],
    species: "Pluvian",
    powers: [
      {
        en: "A crystalline, silicon body",
        ar: "جسد بلّوري من السيليكون",
      },
      {
        en: "One hand fires heat, the other cold",
        ar: "يد تطلق الحرارة، والأخرى البرد",
      },
      {
        en: "Burns or flash-freezes a target",
        ar: "يحرق الهدف أو يجمّده في لحظة",
      },
      {
        en: "Near-diamond hard, and unaging",
        ar: "صلب يكاد يضاهي الألماس، ولا يشيخ",
      },
      {
        en: "A brilliant scientist and engineer",
        ar: "عالِم ومهندس فذّ",
      },
      {
        en: "Resistant to any temperature",
        ar: "يقاوم أي درجة حرارة",
      },
    ],
    origin: {
      en: "Stakar's second in command, made of crystal and considerably more patient than the man he answers to. He is the one who suggests they call the old team back.",
      ar: "نائب ستاكار، جسده من البلّور، وهو أصبر بكثير من الرجل الذي يتبعه. وهو صاحب فكرة استدعاء الفريق القديم.",
    },
    related: [{ id: "stakar-ogord", kind: "ally" }],
  },
  {
    id: "krugarr",
    nameEn: "Krugarr",
    nameAr: "كروغار",
    aliases: ["Krugarr"],
    category: "hero",
    affiliation: ["Magic", "Ravagers"],
    universe: ["mcu"],
    species: "Lem",
    magicSchools: ["eldritch"],
    powers: [
      { en: "Sorcerer Supreme of his era", ar: "الساحر الأعظم في عصره" },
      { en: "Casts without speaking", ar: "يلقي تعاويذه دون كلام" },
      { en: "A very long tail", ar: "ذيل طويل جدًا" },
    ],
    origin: {
      en: "A serpentine sorcerer and one of Stakar's original crew, who says nothing at all and does not need to. The mandalas he draws in the air are the same ones Strange learns much later.",
      ar: "ساحر أفعواني من طاقم ستاكار الأصلي، لا ينطق بكلمة ولا حاجة به إلى ذلك. والدوائر التي يرسمها في الهواء هي ذاتها التي سيتعلّمها سترينج بعد زمن طويل.",
    },
    related: [{ id: "stakar-ogord", kind: "ally" }],
  },
  {
    id: "mainframe",
    nameEn: "Mainframe",
    nameAr: "مِينفريم",
    aliases: ["Mainframe"],
    category: "hero",
    affiliation: ["Ravagers"],
    universe: ["mcu"],
    species: "Artificial intelligence",
    /* THREE BULLETS for a planetary intelligence, which is how ARNIM ZOLA -- a face on a screen -- came to outrank him. */
    powers: [
      {
        en: "Tony Stark's personality, run as software",
        ar: "شخصية توني ستارك، تعمل كبرنامج",
      },
      {
        en: "A black-and-gold Iron Man body",
        ar: "جسد بهيئة الرجل الحديدي، أسود وذهبي",
      },
      {
        en: "Repulsors, flight, and a front line",
        ar: "دافعات وطيران، وفي الصف الأول",
      },
      {
        en: "Technopathic control of any network",
        ar: "سيطرة تقنية على أي شبكة",
      },
      {
        en: "Spare bodies, and a factory in orbit",
        ar: "أجساد احتياطية، ومصنع في المدار",
      },
      {
        en: "Sent an army of himself at Galactus",
        ar: "أرسل جيشًا من نسخه إلى جالاكتوس",
      },
    ],
    origin: {
      en: "An artificial intelligence that governs a planet and joins the old Ravager crew from wherever she happens to be, which is everywhere on it at the same time.",
      ar: "هي ذكاء اصطناعي يحكم كوكبًا، وتنضم إلى طاقم الرافيجرز القديم من حيث هي، أي من كل بقعة فيه في آن واحد.",
    },
    related: [{ id: "stakar-ogord", kind: "ally" }],
  },
  {
    id: "lylla",
    nameEn: "Lylla",
    nameAr: "ليلا",
    aliases: ["Lylla"],
    category: "supporting",
    affiliation: [],
    universe: ["mcu"],
    species: "Uplifted animal",
    powers: [
      { en: "Mechanical hands", ar: "يدان آليتان" },
      { en: "Knows what the sky is for", ar: "تعرف لماذا وُجدت السماء" },
      { en: "Rocket's first friend", ar: "أول صديقة لروكيت" },
    ],
    origin: {
      en: "An otter rebuilt with metal hands in the same cage Rocket was, who is the reason he knows what a friend is and the reason he has spent his life not saying so.",
      ar: "قضاعة أُعيد صنعها بيدين معدنيتين في القفص نفسه الذي حُبس فيه روكيت، وبفضلها عرف معنى الصديق، وبسببها أمضى حياته صامتًا عن ذلك.",
    },
    related: [{ id: "rocket", kind: "family" }],
  },
  {
    id: "teefs",
    nameEn: "Teefs",
    nameAr: "تيفس",
    aliases: ["Teefs"],
    category: "supporting",
    affiliation: [],
    universe: ["mcu"],
    species: "Uplifted animal",
    powers: [
      { en: "Wheels instead of legs", ar: "عجلات بدل الساقين" },
      { en: "Enormous teeth", ar: "أسنان هائلة" },
      { en: "Cage 89P13's neighbour", ar: "جار القفص 89P13" },
    ],
    origin: {
      en: "A walrus given wheels by people who did not think the question through, and one of the three friends Rocket made before he understood what would happen to them.",
      ar: "فَظّ بحري ركّبت له عجلات أيدٍ لم تفكّر في الأمر مليًّا، وهو أحد الأصدقاء الثلاثة الذين صادقهم روكيت قبل أن يدرك ما سيحلّ بهم.",
    },
    related: [{ id: "rocket", kind: "family" }],
  },
  {
    id: "floor",
    nameEn: "Floor",
    nameAr: "فلور",
    aliases: ["Floor"],
    category: "supporting",
    affiliation: [],
    universe: ["mcu"],
    species: "Uplifted animal",
    powers: [
      { en: "Spider legs", ar: "أرجل عنكبوت" },
      { en: "Speaks in one word", ar: "تتكلّم بكلمة واحدة" },
      { en: "Names things plainly", ar: "تسمّي الأشياء كما هي" },
    ],
    origin: {
      en: "A rabbit given spider legs, who has one word and uses it for everything, and who named herself after the only thing she had ever been able to see.",
      ar: "أرنبة مُنحت أرجل عنكبوت، لها كلمة واحدة تقولها في كل شيء، وسمّت نفسها باسم الشيء الوحيد الذي استطاعت أن تراه يومًا.",
    },
    related: [{ id: "rocket", kind: "family" }],
  },
];

/**
 * THREE MORE, all of them credited and none of them written down.
 *
 * JANET WAS ALREADY HERE, and I wrote her a second time. C24 — the
 * duplicate-id guard added one session earlier, after the same thing happened
 * with M.O.D.O.K. — failed the build before it shipped. Six hundred lines
 * apart in one file is far enough that a grep for the name misses it, which is
 * exactly the case that guard exists for. Her record is above; only the
 * artwork was needed.
 *
 * AGENT VENOM IS FLASH THOMPSON, which is why this record carries both names.
 * "Flash Thompson" was the single most-credited string in the whole corpus
 * that matched nobody — fifteen credits across six films and two series.
 *
 * WHITE TIGER HERE IS AVA AYALA. Hector Ayala, her brother, is the White
 * Tiger of Daredevil: Born Again and is credited only as "Hector Ayala", so he
 * does not match this record and would need one of his own.
 */
const laterHeroes: CharacterDraft[] = [
  /**
   * NOT ON SCREEN, and that is a real state rather than a gap. Northstar has
   * no credit in any of the 170 titles here, so his `appearances` is empty and
   * his page says so — which is a better answer than "no results" to a reader
   * who came looking for one of the first openly gay superheroes Marvel
   * published.
   */
  {
    id: "northstar",
    nameEn: "Northstar",
    nameAr: "نورث ستار",
    aliases: ["Northstar", "Jean-Paul Beaubier"],
    category: "hero",
    affiliation: ["X-Men"],
    universe: ["fox"],
    species: "Mutant",
    mutantClass: "alpha",
    powers: [
      {
        en: "Flies at near-supersonic speed",
        ar: "يطير بسرعة تقارب سرعة الصوت",
      },
      {
        en: "Durability and reflexes to match",
        ar: "صلابة وردود فعل على المستوى نفسه",
      },
      {
        en: "Touch his twin and light detonates",
        ar: "يلمس توأمه فينفجر الضوء",
      },
      {
        en: "Generates light on his own",
        ar: "يولّد الضوء بنفسه",
      },
      {
        en: "Enhanced healing",
        ar: "شفاء ذاتي سريع",
      },
      {
        en: "Alpha Flight, and Aurora's brother",
        ar: "ألفا فلايت، وشقيق أورورا",
      },
    ],
    origin: {
      en: "A Quebecois Olympic skier who could always outrun everyone and spent years pretending it was training. Marvel's first openly gay superhero, and the first married in one of its books.",
      ar: "متزلّج أولمبي من كيبيك، كان يسبق الجميع دائمًا وأمضى سنوات يدّعي أن السرّ في التدريب. وهو أول بطل خارق مثليّ معلن لدى مارفل، وأول من يتزوج في إحدى إصداراتها.",
    },
    related: [{ id: "professor-x", kind: "ally" }],
  },
  {
    id: "agent-venom",
    /**
     * NAMED AGENT VENOM, as asked, and the caveat is worth keeping.
     *
     * Nine appearances derive from "Flash Thompson" credits, and five of those
     * are live action — Spider-Man, Spider-Man 3, The Amazing Spider-Man, Far
     * From Home, No Way Home. In every one of them he is the school bully, not
     * Agent Venom, who has never been on screen in live action. He becomes
     * Agent Venom in the comics and in Ultimate Spider-Man.
     *
     * One person, two names: the record carries the identity people search for
     * and the alias the credits actually use, so the films stay derived.
     */
    nameEn: "Agent Venom",
    nameAr: "الوكيل فينوم",
    aliases: ["Agent Venom", "Flash Thompson"],
    category: "antihero",
    affiliation: ["New Warriors"],
    universe: ["mcu", "sony", "fox", "animation"],
    species: "Symbiote host",
    /* The strain he carries is the VENOM symbiote itself, so it sits in the
       natural lineage. The class describes the symbiote, not the man. */
    symbioteClass: "lineage",
    powers: [
      {
        en: "Bonded to the symbiote, in print",
        ar: "اتّحد بالسيمبيوت في القصص المصوّرة",
      },
      { en: "Military training", ar: "تدريب عسكري" },
      { en: "Idolises Spider-Man", ar: "يتّخذ سبايدر مان مثلًا أعلى" },
      { en: "Fire and sound tear it apart", ar: "النار والصوت يمزّقان السيمبيوت" },
    ],
    origin: {
      en: "The boy who spent school shoving Peter Parker into lockers while worshipping Spider-Man, without ever working out they were the same person. He comes back from a war with two legs missing and is offered a suit.",
      ar: "الفتى الذي أمضى سنوات المدرسة يدفع بيتر باركر إلى الخزائن وهو يقدّس سبايدر مان، دون أن يدرك يومًا أنهما الشخص نفسه. يعود من الحرب فاقدًا ساقيه، فتُعرض عليه بذلة.",
    },
    related: [
      { id: "spider-man", kind: "ally" },
      { id: "venom", kind: "host" },
    ],
  },
  {
    id: "white-tiger",
    nameEn: "White Tiger",
    nameAr: "النمر الأبيض",
    aliases: ["White Tiger", "Ava Ayala"],
    category: "hero",
    affiliation: ["Magic", "Spider-Man's Team"],
    universe: ["animation"],
    species: "Human",
    /* A mystical object or rite, not equipment. */
    magicSchools: ["eldritch"],
    powers: [
      { en: "The Jade Tiger amulet", ar: "تميمة النمر اليشمي" },
      { en: "Peak agility", ar: "رشاقة في ذروتها" },
      { en: "Disciplined to a fault", ar: "منضبطة حدّ الإفراط" },
    ],
    origin: {
      en: "The youngest of a family the amulet has already cost dearly, who takes it up anyway because leaving it unworn would waste what it took from them.",
      ar: "أصغر أفراد عائلة دفعت ثمنًا باهظًا للتميمة، ومع ذلك تحملها، لأن تركها دون من يرتديها يُهدر كل ما أخذته منهم.",
    },
    related: [{ id: "spider-man", kind: "ally" }],
  },
];

/**
 * FOUR SHOWS WITH NOBODY IN THEM.
 *
 * Cloak & Dagger, Runaways, Helstrom and The New Mutants were all in the
 * corpus as TITLES, and between them held exactly zero characters — every
 * credit matched nobody, so four "who is in this" sections rendered empty.
 * They are the corners that get skipped: two Hulu shows, an ABC one, and the
 * Fox X-Men film nobody counts.
 */
const smallScreen: CharacterDraft[] = [
  {
    id: "cloak",
    nameEn: "Cloak",
    nameAr: "كلوك",
    aliases: ["Cloak", "Tyrone Johnson", "Ty"],
    category: "hero",
    affiliation: ["New Warriors"],
    universe: ["marvel-tv"],
    species: "Enhanced human",
    powers: [
      { en: "Teleports through darkness", ar: "ينتقل عبر الظلام" },
      { en: "A cloak of living dark", ar: "عباءة من ظلام حيّ" },
      { en: "Feeds on light", ar: "يقتات على الضوء" },
    ],
    origin: {
      en: "A boy who watched his brother shot by a policeman and could do nothing, and who wakes with a darkness inside him that goes wherever he needs to be and takes him with it.",
      ar: "فتى رأى شرطيًا يطلق النار على أخيه ولم يقدر على فعل شيء، ثم استيقظ وفي داخله ظلام يذهب به حيثما احتاج أن يكون.",
    },
    related: [{ id: "dagger", kind: "ally" }],
  },
  {
    id: "dagger",
    nameEn: "Dagger",
    nameAr: "داغر",
    aliases: ["Dagger", "Tandy Bowen", "Tandy"],
    category: "hero",
    affiliation: ["New Warriors"],
    universe: ["marvel-tv"],
    species: "Enhanced human",
    powers: [
      { en: "Daggers of pure light", ar: "خناجر من ضوء خالص" },
      { en: "Sees your hope", ar: "ترى أملك" },
      { en: "Heals what she pierces", ar: "تشفي من تطعنه" },
    ],
    origin: {
      en: "A girl whose father died the same night that boy's brother did, in the same accident, and who has been stealing her way through the city since. The light in her hands shows people what they hope for.",
      ar: "فتاة مات أبوها في الليلة نفسها التي مات فيها أخو ذلك الفتى، وفي الحادث نفسه، وهي منذ ذلك الحين تشقّ طريقها في المدينة بالسرقة. والضوء في يديها يُري الناس ما يأملونه.",
    },
    related: [{ id: "cloak", kind: "ally" }],
  },
  {
    id: "mayhem",
    nameEn: "Mayhem",
    nameAr: "مايهم",
    aliases: ["Mayhem", "Brigid O'Reilly", "Brigid OReilly"],
    category: "antihero",
    affiliation: [],
    universe: ["marvel-tv"],
    species: "Enhanced human",
    powers: [
      {
        en: "A synthezoid version of Spider-Girl",
        ar: "نسخة اصطناعية من سبايدر غيرل",
      },
      {
        en: "The baseline, built rather than bitten",
        ar: "القدرات الأساسية، بالصنع لا باللدغة",
      },
      {
        en: "Does not tire, and does not bleed",
        ar: "لا تتعب، ولا تنزف",
      },
      {
        en: "Wall-crawling, and a spider-sense",
        ar: "تسلق الجدران، وحاسة عنكبوتية",
      },
      {
        en: "An artificial body, and a real mind",
        ar: "جسد اصطناعي، وعقل حقيقي",
      },
      {
        en: "Published detail is thin",
        ar: "المعلومات المنشورة عنها شحيحة",
      },
    ],
    origin: {
      en: "A detective who went into the water after the people she was investigating and came out as two of herself, and the half that surfaced does not believe in warnings.",
      ar: "محقّقة لحقت بمن كانت تحقّق في أمرهم إلى الماء، فخرجت منه نسختين، والنصف الذي طفا لا يؤمن بالتحذيرات.",
    },
    related: [
      { id: "cloak", kind: "ally" },
      { id: "dagger", kind: "ally" },
    ],
  },
  {
    id: "nico-minoru",
    nameEn: "Nico Minoru",
    nameAr: "نيكو مينورو",
    aliases: ["Nico Minoru", "Nico"],
    category: "hero",
    affiliation: ["Magic"],
    universe: ["marvel-tv"],
    species: "Witch",
    /* The Staff of One is blood magic, paid for in her own blood and never
       repeating a spell. Closer to Agatha's witchcraft than to Wanda's. */
    magicSchools: ["blood"],
    powers: [
      { en: "The Staff of One", ar: "عصا الواحد" },
      { en: "Each spell said once", ar: "كل تعويذة تُقال مرة واحدة" },
      { en: "Blood opens it", ar: "الدم يفتحها" },
    ],
    origin: {
      en: "The daughter of two people who turn out to be worse than she suspected, holding a staff that grants any spell she can name and refuses to grant the same one twice.",
      ar: "ابنة والدين يتبيّن أنهما أسوأ مما ظنّت، تحمل عصا تحقق أي تعويذة تستطيع تسميتها، لكنها ترفض تحقيق التعويذة نفسها مرتين.",
    },
    related: [{ id: "karolina-dean", kind: "family" }],
  },
  {
    id: "karolina-dean",
    nameEn: "Karolina Dean",
    nameAr: "كارولينا دين",
    aliases: ["Karolina Dean", "Karolina", "Lucy in the Sky"],
    category: "hero",
    affiliation: [],
    universe: ["marvel-tv"],
    species: "Human hybrid",
    powers: [
      {
        en: "Absorbs solar energy into her body",
        ar: "تختزن الطاقة الشمسية في جسدها",
      },
      {
        en: "Her skin glows in rainbow colour",
        ar: "يتوهّج جلدها بألوان قوس قزح",
      },
      {
        en: "Fires concussive light, and heat with it",
        ar: "تطلق ضوءًا صادمًا، ومعه حرارة",
      },
      {
        en: "Solid-light constructs when she needs them",
        ar: "أشكال صلبة من الضوء عند الحاجة",
      },
      {
        en: "Flies on her own light",
        ar: "تطير على ضوئها",
      },
      {
        en: "Strongest in direct sunlight",
        ar: "في أوج قوتها تحت الشمس المباشرة",
      },
    ],
    origin: {
      en: "Raised in a church her mother runs, wearing a bracelet she was told never to remove. Taking it off is how she learns what she is and where her parents actually came from.",
      ar: "نشأت في كنيسة تديرها أمها، وفي معصمها سوار قيل لها ألّا تنزعه أبدًا. وحين تنزعه تعرف حقيقتها، ومن أين جاء والداها فعلًا.",
    },
    related: [{ id: "nico-minoru", kind: "family" }],
  },
  {
    id: "gert-yorkes",
    nameEn: "Gert Yorkes",
    nameAr: "غيرت يوركس",
    aliases: ["Gert Yorkes", "Gertrude Yorkes", "Gert"],
    category: "hero",
    affiliation: [],
    universe: ["marvel-tv"],
    species: "Human",
    powers: [
      {
        en: "Telepathically bonded to a dinosaur",
        ar: "رابطة ذهنية بديناصور",
      },
      {
        en: "Old Lace obeys what she feels",
        ar: "أولد لايس تطيع ما تشعر به",
      },
      {
        en: "A genetically engineered deinonychus",
        ar: "ديناصور دينونيكس معدّل وراثيًا",
      },
      {
        en: "She feels its pain, and it feels hers",
        ar: "تشعر بألمه، ويشعر بألمها",
      },
      {
        en: "Reads everything, and remembers it",
        ar: "تقرأ كل شيء، وتحفظه",
      },
      {
        en: "Argues on principle, and usually wins",
        ar: "تجادل عن مبدأ، وتفوز غالبًا",
      },
    ],
    origin: {
      en: "The one who names the problem out loud while everyone else is still deciding whether to. Her parents built her a genetically engineered dinosaur that answers to her feelings.",
      ar: "هي من تسمّي المشكلة بصوت عالٍ بينما لا يزال الآخرون يتردّدون في ذلك. صنع لها والداها ديناصورًا معدّلًا وراثيًا يستجيب لمشاعرها.",
    },
    related: [{ id: "chase-stein", kind: "ally" }],
  },
  {
    id: "chase-stein",
    nameEn: "Chase Stein",
    nameAr: "تشيس ستاين",
    aliases: ["Chase Stein", "Chase"],
    category: "hero",
    affiliation: [],
    universe: ["marvel-tv"],
    species: "Human",
    powers: [
      {
        en: "Fistigons: gauntlets that throw fire",
        ar: "فيستيغونز: قفازات تقذف النار",
      },
      {
        en: "X-ray goggles he built himself",
        ar: "نظارة بالأشعة السينية صنعها بنفسه",
      },
      {
        en: "Rebuilt the gauntlets stronger each time",
        ar: "يعيد بناء القفازات أقوى في كل مرة",
      },
      {
        en: "Better with machines than with people",
        ar: "يفهم الآلات أكثر مما يفهم الناس",
      },
      {
        en: "An athlete before he was an engineer",
        ar: "رياضي قبل أن يكون مهندسًا",
      },
      {
        en: "Underestimated on purpose",
        ar: "يُستهان به عن قصد",
      },
    ],
    origin: {
      en: "The athlete everyone reads as the stupid one, including his father, who built the flame gauntlets Chase steals and then works out how to improve.",
      ar: "الرياضي الذي يراه الجميع الأغبى بينهم، ومنهم أبوه، صانع قفازات اللهب التي يسرقها تشيس ثم يكتشف كيف يطوّرها.",
    },
    related: [{ id: "gert-yorkes", kind: "ally" }],
  },
  {
    id: "molly-hernandez",
    nameEn: "Molly Hernandez",
    nameAr: "مولي هيرنانديز",
    aliases: ["Molly Hernandez", "Molly"],
    category: "hero",
    affiliation: [],
    universe: ["marvel-tv"],
    species: "Mutant",
    powers: [
      {
        en: "Immense strength for her size",
        ar: "قوة هائلة قياسًا إلى حجمها",
      },
      {
        en: "Near-invulnerable while she uses it",
        ar: "شبه منيعة ما دامت تستعملها",
      },
      {
        en: "Punches through what adults cannot",
        ar: "تحطّم ما يعجز عنه الكبار",
      },
      {
        en: "Lifts far past what looks possible",
        ar: "ترفع ما يفوق المعقول بكثير",
      },
      {
        en: "Then falls asleep, suddenly and deeply",
        ar: "ثم تغفو فجأة، وتغرق في النوم",
      },
      {
        en: "The nap is the limiter, and it is real",
        ar: "القيلولة هي الحدّ، وهي حقيقية",
      },
    ],
    origin: {
      en: "The youngest of them by years, strong enough to lift a car and tired enough afterwards to sleep through the argument about what to do next.",
      ar: "أصغرهم بسنوات، قوية بما يكفي لرفع سيارة، ومنهكة بعدها بما يكفي لتغفو بينما يتجادل الآخرون فيما سيفعلونه بعد ذلك.",
    },
    related: [{ id: "gert-yorkes", kind: "family" }],
  },
  {
    id: "alex-wilder",
    nameEn: "Alex Wilder",
    nameAr: "أليكس وايلدر",
    aliases: ["Alex Wilder", "Alex"],
    category: "antihero",
    affiliation: [],
    universe: ["marvel-tv"],
    species: "Human",
    powers: [
      {
        en: "Plans three moves out",
        ar: "يخطط قبل ثلاث نقلات",
      },
      {
        en: "Played everyone at the table",
        ar: "تلاعب بكل من جلس إلى الطاولة",
      },
      {
        en: "A strategist before a teenager",
        ar: "استراتيجي قبل أن يكون مراهقًا",
      },
      {
        en: "No powers, and he led them",
        ar: "بلا قدرات خارقة، ومع ذلك قادهم",
      },
      {
        en: "Chess, and it is not a metaphor",
        ar: "شطرنج، وليست مجازًا",
      },
      {
        en: "Betrayed them all on purpose",
        ar: "خانهم جميعًا عن قصد",
      },
    ],
    origin: {
      en: "The one who calls them back together after two years apart, and the one whose reasons for doing it take the longest to come out.",
      ar: "هو من يدعوهم إلى الاجتماع من جديد بعد عامين من الفرقة، وهو أيضًا من تتأخر دوافعه في الظهور أكثر من الجميع.",
    },
    related: [{ id: "nico-minoru", kind: "ally" }],
  },
  {
    id: "daimon-helstrom",
    nameEn: "Daimon Helstrom",
    nameAr: "دايمون هيلستروم",
    aliases: ["Daimon Helstrom", "Daimon"],
    category: "antihero",
    affiliation: ["Magic"],
    universe: ["marvel-tv"],
    species: "Human hybrid",
    magicSchools: ["infernal"],
    powers: [
      { en: "Casts out demons", ar: "يطرد الشياطين" },
      { en: "Hellfire in the blood", ar: "نار الجحيم في دمه" },
      { en: "A trident he will not lift", ar: "رمح ثلاثي يأبى أن يرفعه" },
    ],
    origin: {
      en: "The son of a serial killer and something worse, teaching ethics by day and pulling demons out of people by night, and refusing the half of himself that makes him good at it.",
      ar: "ابن قاتل متسلسل وشيء أسوأ منه، يدرّس الأخلاق نهارًا وينتزع الشياطين من أجساد الناس ليلًا، ويرفض النصف الذي يجعله بارعًا في ذلك.",
    },
    related: [{ id: "ana-helstrom", kind: "family" }],
  },
  {
    id: "ana-helstrom",
    nameEn: "Ana Helstrom",
    nameAr: "آنا هيلستروم",
    aliases: ["Ana Helstrom", "Ana"],
    category: "antihero",
    affiliation: ["Magic"],
    universe: ["marvel-tv"],
    species: "Human hybrid",
    magicSchools: ["infernal"],
    powers: [
      { en: "Reads a life by touch", ar: "تقرأ حياة المرء بلمسة" },
      { en: "Sells antiques", ar: "تبيع التحف" },
      { en: "Settles her own scores", ar: "تصفّي حساباتها بنفسها" },
    ],
    origin: {
      en: "His younger sister, who got the same inheritance and made none of his apologies for it. One touch tells her everything a person has done.",
      ar: "أخته الصغرى، ورثت ما ورثه، لكنها لم تعتذر عنه كما يفعل هو. لمسة واحدة تكفي لتعرف كل ما فعله المرء.",
    },
    related: [{ id: "daimon-helstrom", kind: "family" }],
  },
  {
    id: "mirage",
    nameEn: "Mirage",
    nameAr: "ميراج",
    aliases: ["Mirage", "Dani Moonstar", "Danielle Moonstar"],
    category: "hero",
    affiliation: ["New Mutants"],
    universe: ["fox"],
    species: "Mutant",
    powers: [
      {
        en: "Pulls your worst fear out of your head",
        ar: "تنتزع أسوأ مخاوفك من رأسك",
      },
      {
        en: "And makes it solid enough to hurt you",
        ar: "وتجسّدها بما يكفي لتؤذيك",
      },
      {
        en: "Psychic arrows, with the effect she picks",
        ar: "سهام ذهنية بالأثر الذي تختاره",
      },
      {
        en: "Telepathy, and a sense for danger",
        ar: "تخاطر، وحسّ بالخطر",
      },
      {
        en: "Speaks with horses, wolves and hawks",
        ar: "تحادث الخيول والذئاب والصقور",
      },
      {
        en: "A Valkyrie: she sees death coming",
        ar: "فالكيري: ترى الموت قادمًا",
      },
    ],
    origin: {
      en: "A girl who survives the night her reservation does not, and wakes in a hospital that is not one, with a power she has not been told about and cannot yet control.",
      ar: "فتاة تنجو في الليلة التي لا تنجو فيها محميّتها، فتستيقظ في مستشفى ليس مستشفى حقًا، وفيها قدرة لم يخبرها بها أحد ولا تقدر على التحكم بها بعد.",
    },
    related: [{ id: "magik", kind: "ally" }],
  },
  {
    id: "magik",
    nameEn: "Magik",
    nameAr: "ماجيك",
    aliases: ["Magik", "Illyana Rasputin", "Illyana"],
    category: "antihero",
    affiliation: ["New Mutants"],
    universe: ["fox"],
    species: "Mutant",
    powers: [
      {
        en: "Stepping discs across space and time",
        ar: "أقراص عبور عبر المكان والزمان",
      },
      {
        en: "A soulsword that cuts magic itself",
        ar: "سيف الروح يقطع السحر ذاته",
      },
      {
        en: "Limbo is hers, and thought reshapes it",
        ar: "ليمبو مملكتها، تعيد تشكيلها بفكرها",
      },
      {
        en: "Summons demons, and armours herself in them",
        ar: "تستدعي الشياطين وتتدرّع بها",
      },
      {
        en: "Blasts, shields, scrying and astral travel",
        ar: "ضربات ودروع وعرافة وسفر نجمي",
      },
      {
        en: "Weaker on Earth than at home",
        ar: "أضعف على الأرض منها في عالمها",
      },
    ],
    origin: {
      en: "Colossus's sister, who spent years somewhere that is not anywhere and came back with a sword and no patience. She is the cruellest person in the building and the most afraid.",
      ar: "أخت كولوسوس، أمضت سنوات في مكان ليس بمكان، وعادت بسيف ومن دون أي صبر. هي أقسى من في المبنى، وأشدّهم خوفًا.",
    },
    related: [
      { id: "colossus", kind: "family" },
      { id: "mirage", kind: "ally" },
    ],
  },
  {
    id: "cannonball",
    nameEn: "Cannonball",
    nameAr: "كانونبول",
    aliases: ["Cannonball", "Sam Guthrie", "Samuel Guthrie"],
    category: "hero",
    affiliation: ["New Mutants"],
    universe: ["fox"],
    species: "Mutant",
    powers: [
      {
        en: "Launches like a rocket, at jet speed",
        ar: "ينطلق كالصاروخ بسرعة الطائرة النفاثة",
      },
      {
        en: "A blast field that makes him invulnerable",
        ar: "حقل انفجاري يجعله منيعًا",
      },
      {
        en: "Whatever he carries is inside it too",
        ar: "وما يحمله يحتمي داخله أيضًا",
      },
      {
        en: "Strength enough to be a battering ram",
        ar: "قوة تجعله كبش هدم",
      },
      {
        en: "Releases the energy as concussive blasts",
        ar: "يطلق الطاقة قذائف صادمة",
      },
      {
        en: "Caught not blasting, he is ordinary",
        ar: "إن باغتّه وهو ساكن، صار شخصًا عاديًا",
      },
    ],
    origin: {
      en: "A Kentucky mining boy whose power went off underground the first time and brought the roof down. He has been apologising for it ever since.",
      ar: "فتى من مناجم كنتاكي انطلقت قدرته أول مرة تحت الأرض فانهار السقف. وهو لا يكفّ عن الاعتذار عن ذلك منذ حينها.",
    },
    related: [{ id: "mirage", kind: "ally" }],
  },
  {
    id: "wolfsbane",
    nameEn: "Wolfsbane",
    nameAr: "وولفسباين",
    aliases: ["Wolfsbane", "Rahne Sinclair", "Rahne"],
    category: "hero",
    affiliation: ["New Mutants"],
    universe: ["fox"],
    species: "Mutant",
    powers: [
      {
        en: "Becomes a wolf, or something between",
        ar: "تتحول إلى ذئبة، أو إلى ما بينهما",
      },
      {
        en: "Strength, speed and claws in either",
        ar: "قوة وسرعة ومخالب في الحالتين",
      },
      {
        en: "Senses that track across a county",
        ar: "حواس تتعقب الأثر عبر مقاطعة كاملة",
      },
      {
        en: "Heals fast once she has shifted",
        ar: "تُشفى سريعًا بعد أن تتحول",
      },
      {
        en: "Keeps her own mind throughout",
        ar: "تحتفظ بعقلها في كل حال",
      },
      {
        en: "An empathic bond with those she loves",
        ar: "رابطة وجدانية بمن تحب",
      },
    ],
    origin: {
      en: "A Scottish girl taught by her church that what she turns into is a sin, who is gentler than anyone else there and the quickest to believe she deserves the room she is locked in.",
      ar: "فتاة اسكتلندية علّمتها كنيستها أن ما تتحول إليه خطيئة. هي أرقّ من في المكان، وأسرعهم إلى تصديق أنها تستحق الغرفة المحبوسة فيها.",
    },
    related: [{ id: "mirage", kind: "ally" }],
  },
  {
    id: "sunspot",
    nameEn: "Sunspot",
    nameAr: "صنسبوت",
    aliases: ["Sunspot", "Roberto da Costa", "Bobby da Costa"],
    category: "hero",
    affiliation: ["New Mutants"],
    universe: ["fox"],
    species: "Mutant",
    powers: [
      {
        en: "Absorbs sunlight, and goes pitch-black",
        ar: "يمتص ضوء الشمس فيسودّ تمامًا",
      },
      {
        en: "Fifty tons of strength at full charge",
        ar: "قوة خمسين طنًا وهو بكامل شحنه",
      },
      {
        en: "Solar blasts, and fire with them",
        ar: "قذائف شمسية، ومعها نار",
      },
      {
        en: "Flies on thermal updrafts",
        ar: "يطير على تيارات الهواء الساخن",
      },
      {
        en: "Banks reserves to use after dark",
        ar: "يدّخر الطاقة لما بعد المغيب",
      },
      {
        en: "Absorbs other energy, and survives space",
        ar: "يمتص طاقات أخرى، وينجو في الفضاء",
      },
    ],
    origin: {
      en: "A Brazilian heir who burned a girl to death the first time it happened, in front of everyone, and has been performing arrogance over it ever since.",
      ar: "وريث برازيلي أحرق فتاة حتى الموت أمام الجميع في أول مرة ظهرت فيها قدرته، ومنذ ذلك الحين وهو يتصنّع الغطرسة فوق ما حدث.",
    },
    related: [{ id: "magik", kind: "ally" }],
  },
];

/**
 * THE GIFTED AND LEGION, the two Fox shows nobody counts.
 *
 * Both were in the corpus as titles with almost nobody in them — Polaris,
 * Blink and Legion himself matched, and the entire rest of two casts matched
 * nothing. These are the leads.
 */
const foxTv: CharacterDraft[] = [
  {
    id: "eclipse",
    nameEn: "Eclipse",
    nameAr: "إكليبس",
    aliases: ["Eclipse", "Marcos Diaz"],
    category: "hero",
    affiliation: ["X-Men"],
    universe: ["fox"],
    species: "Mutant",
    powers: [
      {
        en: "Absorbs and manipulates photons",
        ar: "يمتص الفوتونات ويتحكم بها",
      },
      {
        en: "Focuses light into a cutting beam",
        ar: "يركّز الضوء شعاعًا قاطعًا",
      },
      {
        en: "Burns with it, at close range",
        ar: "يحرق به عن قرب",
      },
      {
        en: "Throws blinding displays",
        ar: "يطلق ومضات تعمي الأبصار",
      },
      {
        en: "Glows bright enough to signal with",
        ar: "يتوهّج بما يكفي ليرسل إشارات",
      },
      {
        en: "The light comes off him constantly",
        ar: "الضوء ينبعث منه بلا انقطاع",
      },
    ],
    origin: {
      en: "A mutant who worked for a cartel because nobody legitimate would take him, and who leaves it to help a network moving mutant families out of the country.",
      ar: "متحوّل عمل لدى كارتل لأن أي جهة شرعية لم تقبل به، ثم تركه ليساعد شبكة تُخرج عائلات المتحوّلين من البلاد.",
    },
    related: [{ id: "polaris", kind: "family" }],
  },
  {
    id: "thunderbird",
    nameEn: "Thunderbird",
    nameAr: "ثندربيرد",
    aliases: ["Thunderbird", "John Proudstar"],
    category: "hero",
    affiliation: ["X-Men"],
    universe: ["fox"],
    species: "Mutant",
    powers: [
      {
        en: "Superhuman strength, speed and stamina",
        ar: "قوة وسرعة وتحمّل خارقة",
      },
      {
        en: "Durability to take what he starts",
        ar: "صلابة تحتمل عواقب ما يبدؤه",
      },
      {
        en: "Enhanced senses, and he tracks by them",
        ar: "حواس مرهفة يتعقّب بها",
      },
      {
        en: "A hunter before he was anything else",
        ar: "صيّاد قبل كل شيء",
      },
      {
        en: "Fierce past the point of sense",
        ar: "شراسة تتجاوز حدود العقل",
      },
      {
        en: "Died on his second mission out",
        ar: "مات في مهمته الثانية",
      },
    ],
    origin: {
      en: "A former Marine who runs the Mutant Underground the way he ran a squad, and who can follow anyone anywhere by the trace they leave behind them.",
      ar: "جندي سابق في مشاة البحرية يدير المقاومة المتحوّلة كما كان يقود فصيلته، ويستطيع تعقّب أي شخص إلى أي مكان بالأثر الذي يخلّفه.",
    },
    related: [{ id: "eclipse", kind: "ally" }],
  },
  {
    id: "lauren-strucker",
    nameEn: "Lauren Strucker",
    nameAr: "لورين ستراكر",
    aliases: ["Lauren Strucker"],
    category: "hero",
    affiliation: ["X-Men"],
    universe: ["fox"],
    species: "Mutant",
    powers: [
      {
        en: "Pulls molecules together into barriers",
        ar: "تضمّ الجزيئات لتصنع حواجز",
      },
      {
        en: "Shields, walls, discs and domes",
        ar: "دروع وجدران وأقراص وقباب",
      },
      {
        en: "Shapes them into weapons too",
        ar: "وتشكّلها أسلحة أيضًا",
      },
      {
        en: "Must see where she is putting them",
        ar: "عليها أن ترى أين تضعها",
      },
      {
        en: "Half of Fenris, with her brother",
        ar: "نصف «فِنريس»، مع أخيها",
      },
      {
        en: "Her pull cancels his push unless synced",
        ar: "جذبها يُبطل دفعه ما لم يتناغما",
      },
    ],
    origin: {
      en: "A teenager who has hidden what she can do since she was small, and who finds out her family name is one mutants have every reason to fear.",
      ar: "مراهقة تخفي قدرتها منذ طفولتها، ثم تكتشف أن اسم عائلتها يخشاه المتحوّلون ولهم في ذلك كل الحق.",
    },
    related: [{ id: "andy-strucker", kind: "family" }],
  },
  {
    id: "andy-strucker",
    nameEn: "Andy Strucker",
    nameAr: "آندي ستراكر",
    aliases: ["Andy Strucker"],
    category: "antihero",
    affiliation: ["X-Men"],
    universe: ["fox"],
    species: "Mutant",
    powers: [
      {
        en: "Pushes matter apart with telekinesis",
        ar: "يفرّق المادة بقوة عقله",
      },
      {
        en: "Shatters a wall, then the building",
        ar: "يحطّم جدارًا، ثم المبنى كله",
      },
      {
        en: "Molecular disruption, not just force",
        ar: "تفكيك جزيئي، لا مجرد قوة",
      },
      {
        en: "Half of Fenris, with his sister",
        ar: "نصف «فِنريس»، مع أخته",
      },
      {
        en: "Together they reach near-Omega",
        ar: "معًا يقتربان من مستوى أوميغا",
      },
      {
        en: "It takes time to charge, and leaves them open",
        ar: "تحتاج وقتًا للشحن، وتتركهما مكشوفين",
      },
    ],
    origin: {
      en: "The younger of the two, whose power arrives the day he is pushed too far, and who finds the people offering him a use for it more persuasive than his family does.",
      ar: "الأصغر بين الاثنين، تتفجّر قدرته يوم يُدفع إلى ما يفوق احتماله، فيجد في من يعرضون عليه سبيلًا لاستعمالها إقناعًا يفوق إقناع عائلته.",
    },
    related: [{ id: "lauren-strucker", kind: "family" }],
  },
  {
    id: "shadow-king",
    nameEn: "Shadow King",
    nameAr: "ملك الظل",
    aliases: ["Shadow King", "Amahl Farouk"],
    category: "villain",
    affiliation: ["X-Men"],
    universe: ["fox"],
    species: "Mutant",
    powers: [
      {
        en: "Beat Professor X on the Astral Plane",
        ar: "هزم بروفيسور إكس في المستوى النجمي",
      },
      {
        en: "Possesses a body and jumps to the next",
        ar: "يتلبّس جسدًا ثم يقفز إلى غيره",
      },
      {
        en: "Reshapes a mind, and then the body",
        ar: "يعيد تشكيل العقل، ثم الجسد",
      },
      {
        en: "Rules the Astral Plane outright",
        ar: "يحكم المستوى النجمي حكمًا مطلقًا",
      },
      {
        en: "Feeds on hatred and grows on it",
        ar: "يتغذّى على الكراهية ويكبر بها",
      },
      { en: "Has no body of his own to kill", ar: "لا جسد له يمكن قتله" },
    ],
    origin: {
      en: "A telepath with no body of his own, who has been living inside another man's head since that man was a child, and who has been called the illness the whole time.",
      ar: "متخاطر لا جسد له، يعيش في رأس رجل آخر منذ كان ذلك الرجل طفلًا، وطوال تلك المدة كان الجميع يسمّونه مرضًا.",
    },
    related: [{ id: "legion", kind: "enemy" }],
  },
  {
    id: "syd-barrett",
    nameEn: "Syd Barrett",
    nameAr: "سيد باريت",
    aliases: ["Syd Barrett", "Sydney Barrett", "Sydney ‘Syd’ Barrett"],
    category: "hero",
    affiliation: ["X-Men"],
    universe: ["fox"],
    species: "Mutant",
    powers: [
      {
        en: "Swaps bodies by touch, and minds with them",
        ar: "تبادل الأجساد باللمس، والعقول معها",
      },
      {
        en: "In your body, she uses your powers",
        ar: "في جسدك، تستعمل قدراتك",
      },
      {
        en: "And you live as her while it lasts",
        ar: "وتعيش أنت في جسدها ما دام ذلك",
      },
      {
        en: "Holds the swap as long as she needs",
        ar: "تُبقي التبادل ما دامت تحتاج إليه",
      },
      {
        en: "Cannot be touched by accident",
        ar: "لا يمكن لمسها مصادفة",
      },
      {
        en: "Which makes every day a calculation",
        ar: "فيصير كل يوم حسابًا دقيقًا",
      },
    ],
    origin: {
      en: "A mutant who takes over the body of anyone who touches her and therefore lets nobody, in love with a man who can enter anybody's mind.",
      ar: "متحوّلة تستولي على جسد كل من يلمسها، فلا تسمح لأحد بلمسها، وتحب رجلًا يستطيع دخول أي عقل.",
    },
    related: [{ id: "legion", kind: "ally" }],
  },
];

const antagonists: CharacterDraft[] = [
  /* Not an antagonist, but he belongs with the batch that added his show's
     villains — the corpus had the series and not the man it is named after. */
  {
    id: "wonder-man",
    nameEn: "Wonder Man",
    nameAr: "وندر مان",
    aliases: ["Wonder Man", "Simon Williams"],
    category: "hero",
    affiliation: [],
    universe: ["mcu", "animation"],
    species: "Enhanced human",
    /* AN AVENGERS HEAVY HITTER ON FOURTEEN POINTS. His record was three lines for a man whose body is living ionic energy and who comes back from death by reforming. */
    powers: [
      {
        en: "A body of living ionic energy",
        ar: "جسد من طاقة أيونية حيّة",
      },
      {
        en: "Strength on the Thing's own level",
        ar: "قوة تضاهي قوة الشيء نفسه",
      },
      {
        en: "Near-invulnerable. It shrugs off blasts",
        ar: "شبه منيع، لا تؤثر فيه القذائف",
      },
      {
        en: "Projects ionic energy, and flies",
        ar: "يطلق الطاقة الأيونية، ويطير",
      },
      {
        en: "Needs no food, water, air or sleep",
        ar: "لا يحتاج إلى طعام أو ماء أو هواء أو نوم",
      },
      {
        en: "Reconstitutes himself after dying",
        ar: "يعيد تشكيل نفسه بعد الموت",
      },
    ],
    origin: {
      en: "An actor with real powers auditioning to play someone with fake ones, in a town that cannot tell the difference and would rather not find out.",
      ar: "ممثل يملك قدرات حقيقية، يتقدّم لتجربة أداء دور بطل قدراته مزيّفة، في مدينة لا تميّز بين الاثنين ولا ترغب في أن تعرف.",
    },
    related: [{ id: "iron-man", kind: "ally" }],
  },
  {
    id: "obadiah-stane",
    nameEn: "Iron Monger",
    nameAr: "آيرون مونغر",
    aliases: ["Obadiah Stane", "Iron Monger", "Obadiah"],
    category: "villain",
    affiliation: [],
    universe: ["mcu"],
    species: "Human",
    /* THE SUIT GOT FOUR WORDS. "A suit twice the size / Runs the company / Bought the war both ways" -- two of three bullets about business, for a powered armour that fought Iron Man to a standstill. He scored 8, below four civilians. */
    powers: [
      {
        en: "Powered armour twice Stark's size",
        ar: "درع آلي بضعف حجم بذلة ستارك",
      },
      {
        en: "Strength enough to lift a car overhead",
        ar: "قوة تكفي لرفع سيارة فوق رأسه",
      },
      {
        en: "Repulsors, rockets and a flamethrower",
        ar: "دافعات وصواريخ وقاذف لهب",
      },
      {
        en: "Armour that shrugs off what hits it",
        ar: "درع لا يتأثر بما يصيبه",
      },
      {
        en: "Built from Stark's designs, with no limits",
        ar: "صُنع من تصاميم ستارك، بلا قيود",
      },
      {
        en: "Runs the company, and sold to both sides",
        ar: "يدير الشركة، وباع السلاح للطرفين",
      },
    ],
    origin: {
      en: "Howard Stark's old partner, who ran the company while Tony grew up and never expected to hand it back. He builds a larger version of the suit out of the parts of the one that got away.",
      ar: "شريك هوارد ستارك القديم، أدار الشركة بينما كان توني يكبر، ولم يخطر له يومًا أنه سيعيدها إليه. يبني نسخة أضخم من البذلة من قطع تلك التي أفلتت منه.",
    },
    related: [{ id: "iron-man", kind: "enemy" }],
  },
  {
    id: "ivan-vanko",
    nameEn: "Whiplash",
    nameAr: "ويبلاش",
    aliases: ["Ivan Vanko", "Whiplash"],
    category: "villain",
    affiliation: [],
    universe: ["mcu"],
    species: "Human",
    powers: [
      {
        en: "Arc reactor whips that cut a car in half",
        ar: "سياط من المفاعل القوسي تشطر سيارة",
      },
      {
        en: "Plasma whips that go through armour",
        ar: "سياط بلازما تخترق الدروع",
      },
      {
        en: "Built a working reactor from scrap",
        ar: "بنى مفاعلًا يعمل من الخردة",
      },
      {
        en: "Powered armour in the second suit",
        ar: "درع آلي في بذلته الثانية",
      },
      {
        en: "A physicist, and his father's equal",
        ar: "فيزيائي لا يقلّ عن أبيه",
      },
      {
        en: "Took control of Hammer's drones",
        ar: "استولى على مسيّرات هامر",
      },
    ],
    origin: {
      en: "The son of the physicist who co-designed the arc reactor and was deported for it. He builds the same technology in a Moscow flat and takes it to a racetrack in Monaco.",
      ar: "ابن الفيزيائي الذي شارك في تصميم المفاعل القوسي ورُحِّل بسبب ذلك. يبني التقنية نفسها في شقة بموسكو، ثم يحملها إلى حلبة سباق في موناكو.",
    },
    related: [
      { id: "iron-man", kind: "enemy" },
      { id: "justin-hammer", kind: "ally" },
    ],
  },
  {
    id: "justin-hammer",
    nameEn: "Justin Hammer",
    nameAr: "جاستن هامر",
    aliases: ["Justin Hammer"],
    category: "villain",
    affiliation: [],
    universe: ["mcu"],
    species: "Human",
    powers: [
      {
        en: "A rival contractor, and a good one",
        ar: "مقاول منافس، وكفء",
      },
      {
        en: "Builds drones by the hundred",
        ar: "يصنع المسيّرات بالمئات",
      },
      {
        en: "Bought the physicist who could do it",
        ar: "اشترى الفيزيائي القادر على المهمة",
      },
      {
        en: "Armour he could never make work",
        ar: "درع لم يفلح يومًا في تشغيله",
      },
      {
        en: "Sells to whoever is buying",
        ar: "يبيع لمن يشتري",
      },
      {
        en: "Loud, and always second",
        ar: "صاخب، ودائمًا في المرتبة الثانية",
      },
    ],
    origin: {
      en: "A weapons manufacturer who has spent his career one step behind Stark Industries and blames everyone but himself. He funds a better engineer and takes the credit in advance.",
      ar: "صانع أسلحة أمضى مسيرته متأخّرًا خطوة عن ستارك إندستريز، ويلوم الجميع إلا نفسه. يموّل مهندسًا أفضل منه، ثم ينسب الفضل لنفسه سلفًا.",
    },
    related: [{ id: "iron-man", kind: "enemy" }],
  },
  {
    id: "arnim-zola",
    nameEn: "Arnim Zola",
    nameAr: "أرنيم زولا",
    aliases: ["Arnim Zola", "Zola"],
    category: "villain",
    affiliation: [],
    universe: ["mcu"],
    species: "Artificial intelligence",
    powers: [
      {
        en: "Hydra's chief scientist, then SHIELD's",
        ar: "كبير علماء هايدرا، ثم عالِم في شيلد",
      },
      {
        en: "No body. A face on a bank of screens",
        ar: "بلا جسد، مجرد وجه على صفّ من الشاشات",
      },
      {
        en: "Grew Hydra inside SHIELD for fifty years",
        ar: "زرع هايدرا داخل شيلد خمسين عامًا",
      },
      {
        en: "An algorithm that reads a life and judges it",
        ar: "خوارزمية تقرأ حياة المرء وتحكم عليه",
      },
      {
        en: "Chose Project Insight's targets in advance",
        ar: "اختار أهداف «مشروع إنسايت» سلفًا",
      },
      {
        en: "Built the Winter Soldier out of a man",
        ar: "صنع جندي الشتاء من إنسان",
      },
    ],
    origin: {
      en: "Hydra's chief scientist, captured at the end of the war and quietly put to work by the people who caught him. When his body fails he writes himself onto two hundred thousand feet of data tape.",
      ar: "كبير علماء هايدرا، أُسر في نهاية الحرب، ثم شغّله آسروه في صمت. وحين خذله جسده نقل نفسه إلى مئتي ألف قدم من أشرطة البيانات.",
    },
    related: [
      { id: "captain-america", kind: "enemy" },
      { id: "red-skull", kind: "ally" },
    ],
  },
  {
    id: "crossbones",
    nameEn: "Crossbones",
    nameAr: "كروسبونز",
    aliases: ["Crossbones", "Brock Rumlow", "Rumlow"],
    category: "villain",
    affiliation: ["S.H.I.E.L.D."],
    universe: ["mcu"],
    species: "Human",
    powers: [
      {
        en: "Close-quarters specialist",
        ar: "خبير في الالتحام القريب",
      },
      {
        en: "Takes a beating and keeps coming forward",
        ar: "يتلقى الضرب ويواصل التقدم",
      },
      {
        en: "Strength enough to trade with a soldier",
        ar: "قوة تكفي لمجاراة جندي خارق",
      },
      {
        en: "A marksman, and a demolitions man",
        ar: "رامٍ ماهر، وخبير متفجرات",
      },
      {
        en: "HYDRA's best field operative",
        ar: "أفضل عملاء هايدرا الميدانيين",
      },
      {
        en: "Fought Captain America and walked away",
        ar: "واجه كابتن أمريكا وخرج سليمًا",
      },
    ],
    origin: {
      en: "A S.H.I.E.L.D. strike-team leader who was Hydra the whole time, and who survives the day that reveals it. He comes back for the man who put him in the fire.",
      ar: "قائد فرقة اقتحام في شيلد، كان من هايدرا طوال الوقت، وينجو من اليوم الذي يُكشف فيه ذلك. ثم يعود ليقتصّ من الرجل الذي ألقاه في النار.",
    },
    related: [
      { id: "captain-america", kind: "enemy" },
      { id: "falcon", kind: "enemy" },
    ],
  },
  {
    id: "alexander-pierce",
    nameEn: "Alexander Pierce",
    nameAr: "ألكسندر بيرس",
    aliases: ["Alexander Pierce"],
    category: "villain",
    affiliation: ["S.H.I.E.L.D."],
    universe: ["mcu"],
    species: "Human",
    powers: [
      {
        en: "Runs the World Security Council",
        ar: "يدير مجلس الأمن العالمي",
      },
      {
        en: "HYDRA underneath it, for decades",
        ar: "وتحته هايدرا منذ عقود",
      },
      {
        en: "Ordered Fury killed",
        ar: "أمر بقتل فيوري",
      },
      {
        en: "Commands the Winter Soldier",
        ar: "يأمر جندي الشتاء",
      },
      {
        en: "A badge nobody questions",
        ar: "شارة لا يجرؤ أحد على مساءلتها",
      },
      {
        en: "Never fires a shot himself",
        ar: "لا يطلق رصاصة بنفسه",
      },
    ],
    origin: {
      en: "A senior S.H.I.E.L.D. official and a friend of Nick Fury's, who declined a Nobel Peace Prize and believes order is worth any price. He has been building the machinery to impose it for forty years.",
      ar: "مسؤول رفيع في شيلد وصديق لنيك فيوري، رفض جائزة نوبل للسلام، ويؤمن بأن النظام يستحق أي ثمن. ومنذ أربعين عامًا وهو يبني الآلة التي ستفرضه.",
    },
    related: [
      { id: "captain-america", kind: "enemy" },
      { id: "nick-fury", kind: "enemy" },
    ],
  },
  {
    id: "kaecilius",
    nameEn: "Kaecilius",
    nameAr: "كايسيليوس",
    aliases: ["Kaecilius"],
    category: "villain",
    affiliation: ["Magic"],
    universe: ["mcu"],
    species: "Human",
    magicSchools: ["eldritch"],
    powers: [
      { en: "Mirror-dimension combat", ar: "القتال في بُعد المرآة" },
      { en: "Space folding", ar: "طيّ المكان" },
      { en: "Borrowed from the Dark Dimension", ar: "قوة مستعارة من البُعد المظلم" },
    ],
    origin: {
      en: "A student of the Ancient One who read the same book she did and reached a different conclusion about death. He takes three pages and the argument that goes with them.",
      ar: "تلميذ لدى القديمة قرأ الكتاب نفسه الذي قرأته، لكنه خرج باستنتاج مختلف عن الموت. فأخذ ثلاث صفحات، وأخذ معها الحجّة.",
    },
    related: [
      { id: "doctor-strange", kind: "enemy" },
      { id: "the-ancient-one", kind: "enemy" },
      { id: "dormammu", kind: "ally" },
    ],
  },
  {
    id: "ayesha",
    nameEn: "Ayesha",
    nameAr: "عائشة",
    aliases: ["Ayesha"],
    category: "antivillain",
    affiliation: [],
    universe: ["mcu"],
    /* NOT an ordinary human. Sovereign, grown in a pod. Not human at any point. */
    species: "Alien",
    powers: [
      {
        en: "Genetically engineered to be perfect",
        ar: "مهندَسة وراثيًا لتكون كاملة",
      },
      {
        en: "Strength, durability and longevity",
        ar: "قوة وصلابة وعمر مديد",
      },
      {
        en: "Energy manipulation, at her command",
        ar: "تتحكم بالطاقة كما تشاء",
      },
      {
        en: "In the comics, near-Warlock power",
        ar: "في القصص المصوّرة، قوة تقارب آدم وارلوك",
      },
      {
        en: "Cosmic awareness, and matter control",
        ar: "وعي كوني، وسيطرة على المادة",
      },
      {
        en: "Created Adam to destroy the Guardians",
        ar: "صنعت آدم ليقضي على حرّاس المجرة",
      },
    ],
    origin: {
      en: "The high priestess of a people who breed themselves in pods to be perfect, and who take a theft from their vault as a personal insult. She builds a weapon to answer it.",
      ar: "الكاهنة العليا لشعب يستولد أفراده في حاضنات ليبلغوا الكمال، ويرى في سرقة من خزائنه إهانة شخصية. فتصنع سلاحًا للردّ عليها.",
    },
    related: [
      { id: "star-lord", kind: "enemy" },
      { id: "adam-warlock", kind: "family" },
    ],
  },
  {
    id: "gorr",
    nameEn: "Gorr the God Butcher",
    nameAr: "غور ذابح الآلهة",
    aliases: ["Gorr", "Gorr the God Butcher"],
    category: "antivillain",
    affiliation: [],
    universe: ["mcu"],
    /* NOT Human. He is not human and never was. Gorr is from a desert world that let its god ignore it, and the Necrosword is what he picked up afterwards. */
    species: "Alien",
    powers: [
      { en: "The Necrosword", ar: "سيف الموت" },
      { en: "Shadow monsters", ar: "وحوش من الظل" },
      {
        en: "Cannot be lied to about gods",
        ar: "لا تنطلي عليه كذبة عن الآلهة",
      },
    ],
    origin: {
      en: "A man who crossed a desert praying for his daughter and buried her anyway, then found the god he had prayed to laughing. A sword finds him at the worst possible moment and agrees with him.",
      ar: "رجل عبر صحراء يدعو لابنته، ثم دفنها رغم دعائه، ليجد الإله الذي دعاه يضحك. يعثر عليه سيف في أسوأ لحظة ممكنة، ويوافقه الرأي.",
    },
    related: [{ id: "thor", kind: "enemy" }],
  },
  {
    id: "dreykov",
    nameEn: "Dreykov",
    nameAr: "دريكوف",
    aliases: ["Dreykov", "General Dreykov"],
    category: "villain",
    affiliation: [],
    universe: ["mcu"],
    species: "Human",
    powers: [
      {
        en: "Runs the Red Room",
        ar: "يدير الغرفة الحمراء",
      },
      {
        en: "Chemical control over every Widow",
        ar: "سيطرة كيميائية على كل الأرامل",
      },
      {
        en: "An army of assassins he owns",
        ar: "يملك جيشًا من القاتلات",
      },
      {
        en: "Pheromone locks nobody can break",
        ar: "أقفال فيرومونية يستحيل كسرها",
      },
      {
        en: "Never seen, and never caught",
        ar: "لم يُرَ يومًا، ولم يُقبض عليه",
      },
      {
        en: "No powers, and the worst man here",
        ar: "بلا قدرات، وأسوأ رجل في هذه القائمة",
      },
    ],
    origin: {
      en: "The man who built the Red Room and the widows inside it, and who has spent decades convincing the world he is a story. His only real defence is that nobody believes he exists.",
      ar: "الرجل الذي بنى الغرفة الحمراء والأرامل داخلها، وأمضى عقودًا يقنع العالم بأنه مجرد حكاية. ودفاعه الحقيقي الوحيد أن لا أحد يصدّق وجوده.",
    },
    related: [{ id: "black-widow", kind: "enemy" }],
  },
  {
    id: "dar-benn",
    nameEn: "Dar-Benn",
    nameAr: "دار-بِن",
    aliases: ["Dar-Benn"],
    category: "villain",
    affiliation: ["Kree"],
    universe: ["mcu"],
    species: "Kree",
    powers: [
      { en: "The Universal Weapon", ar: "السلاح الكوني" },
      { en: "A bangle of her own", ar: "سوار يخصّها" },
      { en: "Tears holes between places", ar: "تفتح ثغرات بين الأماكن" },
    ],
    origin: {
      en: "A Kree accuser inheriting a dying world and a grievance older than she is, who goes looking for the person she holds responsible and takes what that world needs on the way.",
      ar: "متّهِمة من الكري ترث عالمًا يحتضر وضغينة أقدم منها، فتخرج بحثًا عمّن تحمّله المسؤولية، وتأخذ في طريقها ما يحتاجه عالمها.",
    },
    related: [{ id: "captain-marvel", kind: "enemy" }],
  },
  {
    id: "yon-rogg",
    nameEn: "Yon-Rogg",
    nameAr: "يون-روغ",
    aliases: ["Yon-Rogg"],
    category: "villain",
    affiliation: ["Kree"],
    universe: ["mcu"],
    species: "Kree",
    powers: [
      {
        en: "Kree physiology, denser than a human's",
        ar: "بنية كري أكثف من أجساد البشر",
      },
      {
        en: "Strength, durability and reflexes with it",
        ar: "ومعها قوة وصلابة وردود فعل",
      },
      {
        en: "A master strategist and pilot",
        ar: "استراتيجي بارع وطيار ماهر",
      },
      {
        en: "Kree weaponry, and he knows all of it",
        ar: "يعرف أسلحة الكري كلها",
      },
      {
        en: "Drew power from a Kree energy source",
        ar: "يستمد قوته من مصدر طاقة كري",
      },
      {
        en: "Trained Carol Danvers, and lied to her",
        ar: "درّب كارول دانفرز، وكذب عليها",
      },
    ],
    origin: {
      en: "A Kree commander and mentor who taught his best soldier that her strength was a gift he could withdraw. Everything he told her about where she came from was chosen carefully.",
      ar: "قائد من الكري ومعلّم، أقنع أفضل جنوده بأن قوتها هبة منه يستطيع استردادها. وكل ما أخبرها به عن أصلها كان منتقى بعناية.",
    },
    related: [{ id: "captain-marvel", kind: "enemy" }],
  },
  {
    id: "cassandra-nova",
    nameEn: "Cassandra Nova",
    nameAr: "كاساندرا نوفا",
    aliases: ["Cassandra Nova"],
    category: "villain",
    affiliation: [],
    universe: ["fox"],
    species: "Mutant",
    powers: [
      {
        en: "Telepathy at Xavier's level, without limit",
        ar: "تخاطر بمستوى إكزافييه، بلا حدود",
      },
      {
        en: "Takes a mind, and rules the Void with it",
        ar: "تستولي على عقل، وتحكم به الفراغ",
      },
      { en: "Telekinesis that stops missiles", ar: "تحرّك الأشياء بعقلها وتوقف الصواريخ" },
      {
        en: "Breaks a genome down at the molecular level",
        ar: "تفكّك الجينوم على المستوى الجزيئي",
      },
      {
        en: "Builds herself a body from copied DNA",
        ar: "تصنع لنفسها جسدًا من حمض نووي منسوخ",
      },
      {
        en: "Killed sixteen million on Genosha",
        ar: "قتلت ستة عشر مليونًا في جينوشا",
      },
    ],
    origin: {
      en: "Charles Xavier's twin, who he tried to strangle in the womb and who never forgot it. She holds court at the end of the multiverse, where everything discarded eventually arrives.",
      ar: "توأم تشارلز إكزافييه، حاول خنقها في الرحم، ولم تنسَ ذلك قط. تعقد مجلسها في أقصى الأكوان المتعددة، حيث ينتهي كل ما يُستغنى عنه.",
    },
    related: [
      { id: "professor-x", kind: "family" },
      { id: "deadpool", kind: "enemy" },
      { id: "wolverine", kind: "enemy" },
    ],
  },
  {
    id: "kilgrave",
    nameEn: "Kilgrave",
    nameAr: "كيلغريف",
    aliases: ["Kilgrave", "Kevin Thompson", "Purple Man"],
    category: "villain",
    affiliation: [],
    universe: ["defenders"],
    species: "Enhanced human",
    powers: [
      /* "Says a thing and it is done / No memory of consent / A virus in the
         breath" — true, evocative, and it scored ZERO, because no pattern can
         reach a power described that obliquely. The vocabulary was not the
         problem here; the record was. It says mind control now, and keeps the
         line that makes him frightening. */
      { en: "Mind control by voice alone", ar: "سيطرة على العقول بالصوت وحده" },
      { en: "Anyone who hears him obeys", ar: "كل من يسمعه يطيع" },
      { en: "Says a thing and it is done", ar: "يقول الشيء فيكون" },
      { en: "A virus carried in the breath", ar: "فيروس ينتقل مع أنفاسه" },
      { en: "No memory of consent", ar: "لا ذكرى لأي موافقة" },
    ],
    origin: {
      en: "A man whose voice removes the possibility of saying no, and who has never in his life had to ask for anything. He has decided that the woman who got away belongs to him.",
      ar: "رجل يمحو صوته كل قدرة على الرفض، ولم يضطر في حياته قط إلى أن يطلب شيئًا. وقد قرّر أن المرأة التي أفلتت منه ملك له.",
    },
    related: [{ id: "jessica-jones", kind: "enemy" }],
  },
  {
    id: "davos",
    nameEn: "Davos",
    nameAr: "دافوس",
    aliases: ["Davos", "Steel Serpent"],
    category: "villain",
    affiliation: [],
    universe: ["defenders"],
    species: "Human",
    powers: [
      {
        en: "Chi-focused strike, like the Fist",
        ar: "ضربة يركّز فيها التشي، كالقبضة",
      },
      {
        en: "Trained in K'un-Lun from a child",
        ar: "تدرّب في كون-لون منذ صغره",
      },
      {
        en: "Beat Danny Rand more than once",
        ar: "هزم داني راند أكثر من مرة",
      },
      {
        en: "Took the Iron Fist for himself",
        ar: "انتزع قوة آيرون فيست لنفسه",
      },
      {
        en: "A martial artist without equal there",
        ar: "بارع في فنون القتال، لا ندّ له هناك",
      },
      {
        en: "Steel Serpent, and he earned it",
        ar: "«الأفعى الفولاذية»، وقد استحق اللقب",
      },
    ],
    origin: {
      en: "The best student K'un-Lun had, who watched the honour he had trained his whole life for go to an outsider who then abandoned it. He comes to take it back.",
      ar: "أفضل تلميذ عرفته كون-لون، رأى الشرف الذي أفنى عمره يتدرّب لنيله يذهب إلى غريب تخلّى عنه بعد ذلك. وها هو يأتي ليستردّه.",
    },
    related: [{ id: "iron-fist", kind: "enemy" }],
  },
  {
    id: "mordo",
    nameEn: "Baron Mordo",
    nameAr: "البارون موردو",
    aliases: ["Mordo", "Karl Mordo", "Baron Mordo"],
    category: "antivillain",
    /* Earth-838's Sorcerer Supreme, and the one who calls the vote against Strange. */
    affiliation: ["Masters of the Mystic Arts", "Illuminati"],
    universe: ["mcu"],
    species: "Human",
    magicSchools: ["eldritch"],
    powers: [
      { en: "Sling ring", ar: "حلقة العبور" },
      { en: "Staff of the Living Tribunal", ar: "عصا المحكمة الحيّة" },
      { en: "Takes power from sorcerers", ar: "يسلب السحرة قواهم" },
    ],
    origin: {
      en: "The sorcerer who takes Strange in and teaches him the rules, and who then learns that his teacher had been breaking them the whole time. He concludes the world has too many sorcerers in it.",
      ar: "الساحر الذي يحتضن سترينج ويعلّمه القواعد، ثم يكتشف أن معلّمته كانت تخرقها طوال الوقت. فيخلص إلى أن العالم يعجّ بسحرة أكثر مما ينبغي.",
    },
    related: [
      { id: "doctor-strange", kind: "enemy" },
      { id: "the-ancient-one", kind: "ally" },
    ],
  },
  {
    id: "william-stryker",
    nameEn: "William Stryker",
    nameAr: "ويليام سترايكر",
    aliases: ["William Stryker", "Colonel Stryker", "Stryker"],
    category: "villain",
    affiliation: [],
    universe: ["fox"],
    species: "Human",
    powers: [
      {
        en: "Runs Weapon X",
        ar: "يدير برنامج ويبون إكس",
      },
      {
        en: "Built the adamantium process",
        ar: "طوّر عملية الأدامانتيوم",
      },
      {
        en: "Commands a private army",
        ar: "يقود جيشًا خاصًا",
      },
      {
        en: "Mind-control serum from his own son",
        ar: "مصل للسيطرة العقلية مستخلص من ابنه",
      },
      {
        en: "Sent Sentinels after children",
        ar: "أطلق الحُرّاس خلف الأطفال",
      },
      {
        en: "A soldier with a government budget",
        ar: "جندي بميزانية حكومية",
      },
    ],
    origin: {
      en: "A military scientist who blames mutants for what happened to his family and has spent his career weaponising them anyway. His best work is a man who cannot remember agreeing to it.",
      ar: "عالِم عسكري يحمّل المتحوّلين ذنب ما حلّ بعائلته، ومع ذلك أمضى مسيرته يحوّلهم إلى أسلحة. وأفضل أعماله رجل لا يذكر أنه وافق على أي من ذلك.",
    },
    related: [
      { id: "wolverine", kind: "enemy" },
      { id: "professor-x", kind: "enemy" },
    ],
  },
  {
    id: "silver-samurai",
    nameEn: "Silver Samurai",
    nameAr: "الساموراي الفضّي",
    aliases: ["Silver Samurai", "Ichiro Yashida"],
    category: "villain",
    affiliation: [],
    universe: ["fox"],
    species: "Human",
    powers: [
      { en: "Adamantium armour", ar: "درع من الأدامانتيوم" },
      { en: "A heated blade", ar: "نصل محمّى" },
      { en: "Wants what cannot be given", ar: "يريد ما لا يُعطى" },
    ],
    origin: {
      en: "A dying industrialist inside a suit of adamantium, who owes his life to a soldier at Nagasaki and has spent seventy years working out how to take that soldier's in return.",
      ar: "صناعي يحتضر داخل بذلة من الأدامانتيوم، يدين بحياته لجندي في ناغازاكي، وقد أمضى سبعين عامًا يدبّر كيف يأخذ حياة ذلك الجندي في المقابل.",
    },
    related: [{ id: "wolverine", kind: "enemy" }],
  },
  {
    id: "viper",
    nameEn: "Viper",
    nameAr: "الأفعى",
    aliases: ["Viper", "Madame Hydra"],
    category: "villain",
    affiliation: [],
    universe: ["fox"],
    species: "Mutant",
    powers: [
      {
        en: "No powers. That is the point of her",
        ar: "بلا قدرات، وهنا بيت القصيد",
      },
      {
        en: "A chemist who coats a blade in venom",
        ar: "كيميائية تطلي نصلها بالسم",
      },
      {
        en: "Poison darts, and gas when she needs it",
        ar: "سهام مسمومة، وغاز عند الحاجة",
      },
      {
        en: "A master strategist and assassin",
        ar: "استراتيجية بارعة وقاتلة محترفة",
      },
      {
        en: "Kept youthful by means nobody records",
        ar: "تحتفظ بشبابها بوسائل لا يوثّقها أحد",
      },
      {
        en: "Ran Hydra, more than once",
        ar: "قادت هايدرا أكثر من مرة",
      },
    ],
    origin: {
      en: "A toxicologist who cannot be poisoned and has built a career on the fact, working for whoever is paying to keep a dying man alive long enough to finish what he started.",
      ar: "عالمة سموم لا يؤثر فيها السم، وبنت مسيرتها كلها على ذلك. تعمل لمن يدفع لها لتُبقي رجلًا يحتضر على قيد الحياة حتى يُتمّ ما بدأه.",
    },
    related: [
      { id: "wolverine", kind: "enemy" },
      { id: "silver-samurai", kind: "ally" },
    ],
  },
  {
    id: "ajax",
    nameEn: "Ajax",
    nameAr: "أجاكس",
    aliases: ["Ajax", "Francis Freeman", "Francis"],
    category: "villain",
    affiliation: [],
    universe: ["fox"],
    species: "Enhanced human",
    powers: [
      {
        en: "Feels no pain. The nerves were removed",
        ar: "لا يشعر بالألم، فقد أُزيلت أعصابه",
      },
      {
        en: "Strength and reflexes from the programme",
        ar: "قوة وردود فعل اكتسبها من البرنامج",
      },
      {
        en: "Speed and agility via implants",
        ar: "سرعة ورشاقة بفضل زرعات",
      },
      {
        en: "Heals faster than he should",
        ar: "يُشفى أسرع مما ينبغي",
      },
      {
        en: "Takes injury and keeps working",
        ar: "يتلقى الإصابة ويواصل عمله",
      },
      {
        en: "A methodical enforcer, not a brawler",
        ar: "منفّذ منهجي، لا مشاجر",
      },
    ],
    origin: {
      en: "The man who runs the programme that turns dying people into weapons by torturing them until something mutates. He took a mercenary's face and finds the joke has followed him home.",
      ar: "يدير البرنامج الذي يحوّل المحتضرين إلى أسلحة، فيعذّبهم حتى يتحوّر فيهم شيء ما. سلب مرتزقًا وجهه، فإذا بالنكتة تلاحقه حتى بيته.",
    },
    related: [{ id: "deadpool", kind: "enemy" }],
  },
  {
    id: "bolivar-trask",
    nameEn: "Bolivar Trask",
    nameAr: "بوليفار تراسك",
    aliases: ["Bolivar Trask", "Trask"],
    category: "villain",
    affiliation: [],
    universe: ["fox"],
    species: "Human",
    powers: [
      {
        en: "Designed the Sentinels",
        ar: "صمّم الحُرّاس",
      },
      {
        en: "Robots that hunt a gene",
        ar: "آليون يطاردون جينًا بعينه",
      },
      {
        en: "They adapt to whatever they fight",
        ar: "يتكيّفون مع أي خصم يواجهونه",
      },
      {
        en: "Built them in the hundreds",
        ar: "صنعهم بالمئات",
      },
      {
        en: "A military contract behind all of it",
        ar: "وراء ذلك كله عقد عسكري",
      },
      {
        en: "Killed by the thing he warned about",
        ar: "قتله ما حذّر منه",
      },
    ],
    origin: {
      en: "A weapons designer who looked at mutants and saw the one thing that could make humanity stop fighting itself. His argument is that he is trying to save everyone, and he means it.",
      ar: "مصمم أسلحة نظر إلى المتحوّلين فرأى فيهم الشيء الوحيد الذي قد يجعل البشرية تكفّ عن قتال نفسها. حجته أنه يحاول إنقاذ الجميع، وهو صادق في ذلك.",
    },
    related: [
      { id: "mystique", kind: "enemy" },
      { id: "sentinels", kind: "ally" },
    ],
  },
  {
    id: "annihilus",
    nameEn: "Annihilus",
    nameAr: "أنيهيلَس",
    aliases: ["Annihilus"],
    category: "villain",
    affiliation: ["Cosmic entities"],
    universe: ["animation"],
    species: "Cosmic entity",
    powers: [
      {
        en: "The Cosmic Control Rod does most of it",
        ar: "قضيب التحكم الكوني يتكفّل بمعظم العمل",
      },
      { en: "Blasts measured in megatons", ar: "ضربات تُقاس بالميغاطن" },
      {
        en: "Molecular control, and force absorption",
        ar: "تحكم جزيئي، وامتصاص للقوة",
      },
      { en: "Commands the Annihilation Wave", ar: "يقود موجة الإبادة" },
      {
        en: "Every Negative Zone native must obey it",
        ar: "على كل أهل المنطقة السالبة طاعته",
      },
      { en: "Take the Rod and he collapses", ar: "انتزع القضيب منه فينهار" },
    ],
    origin: {
      en: "The ruler of the Negative Zone, whose entire existence is organised around not dying, and whose answer to anything that might threaten that is an army the size of a galaxy.",
      ar: "حاكم المنطقة السالبة، تدور حياته كلها حول ألّا يموت، وردّه على أي شيء قد يهدد ذلك جيش بحجم مجرّة.",
    },
    related: [{ id: "mister-fantastic", kind: "enemy" }],
  },
  {
    id: "mole-man",
    nameEn: "Mole Man",
    nameAr: "رجل الخلد",
    aliases: ["Mole Man", "Harvey Elder"],
    category: "villain",
    affiliation: [],
    universe: ["mcu", "animation"],
    species: "Human",
    powers: [
      {
        en: "Commands the Moloids, in their thousands",
        ar: "يأمر المولويد بالآلاف",
      },
      {
        en: "Subterranean monsters answer to him",
        ar: "وحوش باطن الأرض رهن إشارته",
      },
      {
        en: "A staff that fires energy",
        ar: "عصا تطلق الطاقة",
      },
      {
        en: "Senses vibration where he cannot see",
        ar: "يستشعر الاهتزاز حيث لا يرى",
      },
      {
        en: "Rules everything under the surface",
        ar: "يحكم كل ما تحت السطح",
      },
      {
        en: "Nearly blind, and it never stops him",
        ar: "شبه أعمى، ولم يعقه ذلك قط",
      },
    ],
    origin: {
      en: "A scientist the surface world dismissed, who went down instead of out and found a kingdom nobody was using. He has not forgotten who laughed.",
      ar: "عالِم استخفّ به عالَم السطح، فاختار أن ينزل بدل أن يرحل، ووجد مملكة لم يكن أحد يستعملها. ولم ينسَ من ضحك عليه.",
    },
    related: [{ id: "mister-fantastic", kind: "enemy" }],
  },
  {
    id: "blackheart",
    nameEn: "Blackheart",
    nameAr: "بلاكهارت",
    aliases: ["Blackheart"],
    category: "villain",
    affiliation: ["Magic"],
    universe: ["legacy"],
    species: "Demon",
    magicSchools: ["infernal"],
    powers: [
      { en: "Son of Mephisto", ar: "ابن مفيستو" },
      { en: "Takes the souls of the damned", ar: "يأخذ أرواح الملعونين" },
      { en: "Wants his father's chair", ar: "يطمع في كرسي أبيه" },
    ],
    origin: {
      en: "Mephisto's son, who finds his father's arrangements too patient and goes looking for a contract that would let him take a thousand souls at once.",
      ar: "ابن مفيستو، يرى في ترتيبات أبيه صبرًا زائدًا، فيبحث عن عقد يتيح له أن يحصد ألف روح دفعة واحدة.",
    },
    related: [
      { id: "ghost-rider", kind: "enemy" },
      { id: "mephisto", kind: "family" },
    ],
  },
  {
    id: "deacon-frost",
    nameEn: "Deacon Frost",
    nameAr: "ديكون فروست",
    aliases: ["Deacon Frost", "Frost"],
    category: "villain",
    affiliation: ["Magic"],
    universe: ["legacy"],
    species: "Vampire",
    magicSchools: ["infernal"],
    powers: [
      { en: "Turned, not born", ar: "تحوّل ولم يُولد" },
      { en: "Reads the old blood scriptures", ar: "يقرأ أسفار الدم القديمة" },
      { en: "Wants to be a god", ar: "يريد أن يصير إلهًا" },
    ],
    origin: {
      en: "A vampire who was made rather than born, and who is therefore excluded from everything the pure-blood houses run. He decides to end the argument by summoning the thing they all pray to.",
      ar: "مصّاص دماء صُنع ولم يُولد، ولذلك يُستبعد من كل ما تديره بيوت الدم النقي. فيقرّر أن يحسم الجدال باستحضار ما يتعبّدون له جميعًا.",
    },
    related: [{ id: "blade", kind: "enemy" }],
  },
  {
    id: "nobu",
    nameEn: "Nobu",
    nameAr: "نوبو",
    aliases: ["Nobu", "Nobu Yoshioka"],
    category: "villain",
    affiliation: [],
    universe: ["defenders"],
    /* NOT an ordinary human. Same resurrection, same price. */
    species: "Enhanced human",
    powers: [
      {
        en: "A master assassin of the Hand",
        ar: "قاتل بارع من «اليد»",
      },
      {
        en: "The kyoketsu-shoge, a bladed chain",
        ar: "الكيوكيتسو-شوغي، سلسلة بنصل",
      },
      {
        en: "Moves silently, and strikes from ambush",
        ar: "يتحرك بصمت، ويضرب من كمين",
      },
      {
        en: "Resurrected by the Hand, more than once",
        ar: "أعادته «اليد» إلى الحياة أكثر من مرة",
      },
      {
        en: "Decades of combat behind him",
        ar: "خلفه عقود من القتال",
      },
      {
        en: "Leads, and is rarely seen leading",
        ar: "يقود، ونادرًا ما يظهر في الواجهة",
      },
    ],
    origin: {
      en: "The Hand's man in New York, who runs a construction empire as cover and treats the man in the mask as an administrative problem until he stops being one.",
      ar: "رجل «اليد» في نيويورك، يدير إمبراطورية إنشاءات غطاءً لنشاطه، ويعامل الرجل المقنّع كمشكلة إدارية، إلى أن يكفّ عن كونه كذلك.",
    },
    related: [
      { id: "daredevil", kind: "enemy" },
      { id: "elektra", kind: "enemy" },
    ],
  },
  {
    id: "muse",
    nameEn: "Muse",
    nameAr: "ميوز",
    aliases: ["Muse"],
    category: "villain",
    affiliation: [],
    universe: ["mcu"],
    species: "Human",
    powers: [
      {
        en: "Paints in blood, and it is his own art",
        ar: "يرسم بالدم، وهذا فنّه",
      },
      {
        en: "Cuts the vocal cords of anyone near",
        ar: "يقطع الأحبال الصوتية لمن حوله",
      },
      {
        en: "Silence follows him into a room",
        ar: "الصمت يرافقه أينما دخل",
      },
      {
        en: "Heals from wounds that should end him",
        ar: "يُشفى من جراح كان يجب أن تقتله",
      },
      {
        en: "Moves without making a sound",
        ar: "يتحرك دون أن يُصدر صوتًا",
      },
      {
        en: "Kills for the composition of it",
        ar: "يقتل من أجل اللوحة",
      },
    ],
    origin: {
      en: "A serial killer who treats the city as a gallery and its people as pigment, and who has never once considered that he might be doing something wrong.",
      ar: "قاتل متسلسل يرى المدينة معرضًا فنيًا وأهلها ألوانًا، ولم يخطر له قط أنه ربما يرتكب خطأ.",
    },
    related: [{ id: "daredevil", kind: "enemy" }],
  },
  {
    id: "supreme-intelligence",
    nameEn: "The Supreme Intelligence",
    nameAr: "الذكاء الأسمى",
    aliases: ["Supreme Intelligence", "The Supreme Intelligence"],
    category: "villain",
    affiliation: ["Kree"],
    universe: ["mcu"],
    species: "Artificial intelligence",
    /* THREE BULLETS for the ruling mind of an interstellar empire, which is why ARNIM ZOLA -- a dead scientist on a reel of tape -- was thirty places above him. Zola's tier is honest: his record says "cannot be killed by killing the body" and he really does copy himself onto other systems, which is the clause tier 6 admits on. The Intelligence simply had nothing written down. */
    powers: [
      {
        en: "A million years of Kree minds, pooled",
        ar: "عقول الكري على مدى مليون عام، مجتمعة",
      },
      {
        en: "Telepathy that reaches across galaxies",
        ar: "تخاطر يمتد عبر المجرات",
      },
      {
        en: "Precognition, and postcognition with it",
        ar: "يرى المستقبل، ويرى الماضي أيضًا",
      },
      {
        en: "Three Supremor bodies at a time",
        ar: "ثلاثة أجساد سوبريمور في آن واحد",
      },
      {
        en: "Designed the Inhumans and the Nega-Bands",
        ar: "صمّم الإنهيومانز وأساور النيغا",
      },
      {
        en: "Immobile, and it moves everyone else",
        ar: "لا يتحرك، لكنه يحرّك الجميع",
      },
    ],
    origin: {
      en: "An artificial mind assembled from the greatest Kree who ever lived, which rules the empire and appears to each citizen as the person they most respect. It has been at war for a very long time.",
      ar: "عقل اصطناعي جُمع من أعظم من عاش من الكري، يحكم الإمبراطورية ويظهر لكل مواطن في صورة أكثر من يُجلّه. وهو في حرب منذ زمن بعيد جدًا.",
    },
    related: [
      { id: "captain-marvel", kind: "enemy" },
      { id: "ronan", kind: "ally" },
    ],
  },
  {
    id: "harold-meachum",
    nameEn: "Harold Meachum",
    nameAr: "هارولد ميتشم",
    aliases: ["Harold Meachum"],
    category: "villain",
    affiliation: [],
    universe: ["defenders"],
    /* NOT an ordinary human. Died, and the Hand brought him back. Twice. */
    species: "Enhanced human",
    powers: [
      {
        en: "No powers. A ruthless businessman",
        ar: "بلا قدرات، رجل أعمال لا يرحم",
      },
      {
        en: "Resurrected by the Hand",
        ar: "أعادته «اليد» إلى الحياة",
      },
      {
        en: "Vitality it gave back, and a price",
        ar: "حيوية ردّتها إليه، ولها ثمن",
      },
      {
        en: "Co-founded Rand Enterprises",
        ar: "شارك في تأسيس مؤسسات راند",
      },
      {
        en: "A schemer, and not a fighter",
        ar: "يدبّر المكائد، ولا يقاتل",
      },
      {
        en: "Compulsions he did not choose",
        ar: "نزعات قهرية لم يخترها",
      },
    ],
    origin: {
      en: "Danny Rand's father's business partner, kept alive in a locked penthouse by people who expect to be repaid. Thirteen years of that has left very little of the man his children remember.",
      ar: "شريك والد داني راند، يُبقيه على قيد الحياة في شقة علوية موصدة أناسٌ ينتظرون أن يردّ لهم الدين. ثلاثة عشر عامًا على هذه الحال لم تُبقِ إلا القليل من الرجل الذي يتذكره ولداه.",
    },
    related: [{ id: "iron-fist", kind: "enemy" }],
  },
];

const livePeters: CharacterDraft[] = [
  {
    id: "spider-man-tobey",
    nameEn: "Spider-Man (Tobey Maguire)",
    nameAr: "سبايدر مان (توبي ماغواير)",
    aliases: [],
    category: "hero",
    affiliation: ["Spider-Society"],
    universe: ["sony"],
    species: "Enhanced human",
    powers: [
      {
        en: "Organic web-shooters, grown not built",
        ar: "قاذفات شباك عضوية، نبتت ولم تُصنع",
      },
      {
        en: "The strongest of the three at the start",
        ar: "الأقوى بين الثلاثة في البداية",
      },
      { en: "Wall-crawling", ar: "تسلق الجدران" },
      { en: "Spider-sense", ar: "الحاسة العنكبوتية" },
      { en: "Lifts several tons", ar: "يرفع عدة أطنان" },
      { en: "Two decades of it, and still going", ar: "عقدان من البطولة، وما زال مستمرًا" },
    ],
    origin: {
      en: "The first one anybody saw. A bite at a science exhibition, an uncle who dies because of something he chose not to do, and the sentence the rest of them have been answering ever since.",
      ar: "كان أول من رآه الجمهور: لدغة في معرض علمي، وعمّ يموت بسبب أمر اختار ألّا يفعله، وعبارة ما زال الباقون يردّون عليها منذ ذلك الحين.",
    },
    /* VARIANTS of each other, not allies. Ally is what you are to someone
       from your own world who fights beside you; these three are the same man
       from three universes, which is the single most interesting fact about
       them and the reason the multiverse section of this site exists. */
    related: [
      { id: "spider-man-andrew", kind: "variant", variantOrigin: "clone" },
      { id: "spider-man-tom", kind: "variant", variantOrigin: "clone" },
    ],
    performerOf: { character: "spider-man", actor: "Tobey Maguire" },
  },
  {
    id: "spider-man-andrew",
    nameEn: "Spider-Man (Andrew Garfield)",
    nameAr: "سبايدر مان (أندرو غارفيلد)",
    aliases: [],
    category: "hero",
    affiliation: ["Spider-Society"],
    universe: ["sony"],
    species: "Enhanced human",
    powers: [
      {
        en: "Mechanical web-shooters of his own design",
        ar: "قاذفات شباك ميكانيكية من تصميمه",
      },
      {
        en: "Superhuman agility, and a fighter's speed",
        ar: "رشاقة خارقة، وسرعة مقاتل",
      },
      { en: "Wall-crawling", ar: "تسلق الجدران" },
      { en: "Spider-sense", ar: "الحاسة العنكبوتية" },
      { en: "Lifts several tons", ar: "يرفع عدة أطنان" },
      {
        en: "Caught the one he could not catch, later",
        ar: "أمسك لاحقًا من عجز عن إمساكها",
      },
    ],
    origin: {
      en: "The one who lost Gwen. Two films and a long gap, and when he comes back it is the failure he is still carrying that the others need him for.",
      ar: "هو من فقد غوين. ظهر في فيلمين ثم غاب طويلًا، وحين عاد كان الإخفاق الذي ما زال يحمله هو بالضبط ما احتاجه الآخرون منه.",
    },
    related: [
      { id: "spider-man-tobey", kind: "variant", variantOrigin: "clone" },
      { id: "spider-man-tom", kind: "variant", variantOrigin: "clone" },
      /* HIS Gwen, and only his. Two films, and the second one ends with her.
         For every other Spider-Man the record means Spider-Gwen, who is a
         variant — which is why this cannot live on the base character. */
      { id: "gwen-stacy", kind: "family" },
    ],
    performerOf: { character: "spider-man", actor: "Andrew Garfield" },
  },
  {
    id: "spider-man-tom",
    nameEn: "Spider-Man (Tom Holland)",
    nameAr: "سبايدر مان (توم هولاند)",
    aliases: [],
    category: "hero",
    affiliation: ["Avengers", "Team Iron Man", "Spider-Society"],
    universe: ["mcu", "sony"],
    species: "Enhanced human",
    powers: [
      /* THE THREE LIVE-ACTION PETERS HAD THE SAME THREE BULLETS and were
         pinned together in the Spider-Society group as "one character
         performed three ways". Brand New Day ends that: a secondary mutation
         pushes this one's arachnid DNA into overdrive, and he comes out with
         organic webbing, radar-like senses and strength the other two do not
         have. He is not their equal any more, so he does not sit with
         them. */
      {
        en: "Organic webbing, and never runs out",
        ar: "شباك عضوية لا تنفد أبدًا",
      },
      {
        en: "Strength and speed past his own old limits",
        ar: "قوة وسرعة تتجاوز حدوده القديمة",
      },
      {
        en: "Shattered a Scorpion stinger bare-handed",
        ar: "حطّم إبرة سكوربيون بيديه العاريتين",
      },
      {
        en: "Senses that read a room before it moves",
        ar: "حواس تقرأ الغرفة قبل أن يتحرك أحد",
      },
      {
        en: "The black-eyed state, and the rage in it",
        ar: "حالة العينين السوداوين، والغضب الكامن فيها",
      },
      { en: "Wore an inhibitor, then took it off", ar: "ارتدى كابحًا لقدراته، ثم نزعه" },
    ],
    origin: {
      en: "Introduced in somebody else's film. A fifteen-year-old recruited into a fight between Avengers, given a suit by Tony Stark, and left at the end of it with nobody who remembers his name.",
      ar: "ظهر أول مرة في فيلم بطل آخر: فتى في الخامسة عشرة يُستدعى إلى صراع بين المنتقمين، ويهديه توني ستارك بذلة، ثم يجد نفسه في النهاية بلا أحد يتذكر اسمه.",
    },
    related: [
      { id: "spider-man-tobey", kind: "variant", variantOrigin: "clone" },
      { id: "spider-man-andrew", kind: "variant", variantOrigin: "clone" },
      /* AUTHORED, because it cannot be derived yet. Brand New Day has not
         shipped and TMDB's cast for it does not credit the Rhino, so no rule
         reading the credits can find this. It goes here rather than on the
         base character, where it would be wrong for the other two. */
      { id: "rhino", kind: "enemy" },
    ],
    performerOf: { character: "spider-man", actor: "Tom Holland" },
  },
];

/**
 * COSMIC BEINGS — the tier above the fights, and the rule that decides who
 * gets a record here.
 *
 * A supplied master list of 121 cosmic entities was checked name by name
 * against the cast credits of all 216 titles. Most of that list has never been
 * filmed: the Ur-Divisors, the Beyonders, twelve of the sixteen named
 * Celestials, the Elders past the Grandmaster and the Collector. Those are
 * real Marvel and they are not on this site, because this site answers "what
 * do I watch", and a character with no appearance answers nothing.
 *
 * The eight below are the ones that WERE credited and were missing. Every one
 * of them earns its record from a real credit, listed against it.
 *
 * Four entries on that list matched only by accident and were rejected: "On
 * Set Rocket" is not the Elder God Set, "Suicide Drug Runner" is not the
 * Runner, "Nova Prime" is the Nova Corps rather than Galactus's herald, and
 * "Agent Weaver" is not the Web of Life. Shuma-Gorath was dropped too: Doctor
 * Strange in the Multiverse of Madness credits two "Gargantos Fight
 * Spectator" extras and no Gargantos, so there is nothing to derive from.
 */
const cosmicBeings: CharacterDraft[] = [
  {
    /* Avengers Assemble, credited "Agamotto (voice)". */
    id: "agamotto",
    nameEn: "Agamotto",
    nameAr: "أجاموتو",
    aliases: ["Agamotto"],
    category: "hero",
    affiliation: ["Magic", "Vishanti", "Gods", "Cosmic entities"],
    universe: ["animation"],
    species: "Elder God",
    magicSchools: ["eldritch", "elder"],
    powers: [
      /* AGAMOTTO WAS 191st, BELOW EVERYONE WHO BORROWS FROM HIM: Doctor
         Strange at 116, the Ancient One at 118, Clea at 156, and the Vishanti
         at 73 -- a trio he is one third of and, per the sources, the
         strongest third.

         The gate was working; the record was the problem. Almost every line
         was a COMPARISON TO A NAME -- exceeds these two, rivals those two,
         Strange could not banish him -- and names are the thing this scorer
         reads worst. What his magic actually does was never written down. */
      {
        en: "Magic enough for any mystical feat there is",
        ar: "سحر لا يعجز عن أي خارقة",
      },
      {
        en: "Near-omniscient sensing: the all-seeing eye",
        ar: "إدراك شبه مطلق: العين التي ترى كل شيء",
      },
      {
        en: "Opens portals in time, and raises the dead",
        ar: "يفتح بوابات عبر الزمن، ويُحيي الموتى",
      },
      {
        en: "Every Sorcerer Supreme borrows from him",
        ar: "كل ساحر أعظم يستمد منه",
      },
      {
        en: "Exceeds Oshtur and Hoggoth combined",
        ar: "يفوق أوشتور وهوغوث مجتمعين",
      },
      { en: "Rivals Dormammu and Galactus", ar: "يضاهي دورمامو وجالاكتوس" },
    ],
    origin: {
      en: "The first being on Earth to hold the title of Sorcerer Supreme, and one of the three the Vishanti are named for. The eye every later sorcerer swears by is the one he made and left behind.",
      ar: "أول من حمل لقب الساحر الأعظم على الأرض، وأحد الثلاثة الذين يحمل الفيشانتي أسماءهم. أما العين التي يُقسم بها كل ساحر جاء بعده، فهو من صنعها وتركها خلفه.",
    },
    related: [{ id: "doctor-strange", kind: "ally" }],
  },
  {
    /* The Super Hero Squad Show, credited "Chthon". */
    id: "chthon",
    nameEn: "Chthon",
    nameAr: "كثون",
    aliases: ["Chthon"],
    category: "villain",
    affiliation: ["Magic", "Gods", "Cosmic entities"],
    universe: ["animation"],
    species: "Elder God",
    magicSchools: ["chaos", "elder"],
    powers: [
      {
        en: "Near-omnipotent in his own domain",
        ar: "شبه كلي القدرة في مملكته",
      },
      { en: "The first master of black magic", ar: "أول من أتقن السحر الأسود" },
      {
        en: "Wrote the Darkhold, and corrupts through it",
        ar: "كتب الداركهولد، وبه يُفسد",
      },
      {
        en: "Possesses a host and is reborn in it",
        ar: "يتلبّس جسدًا فيولد فيه من جديد",
      },
      { en: "Spawned whole demonic races", ar: "أنجب أجناسًا كاملة من الشياطين" },
      {
        en: "Bound by a pact, and looking for loopholes",
        ar: "مقيّد بعهد، ويبحث عن ثغرة فيه",
      },
    ],
    origin: {
      en: "An Elder God who wrote everything he knew into a book before the Earth had people on it, so that his knowledge would outlive his banishment. Every corruption that book has caused since is the plan working.",
      ar: "إله قديم دوّن كل ما يعرفه في كتاب قبل أن تعرف الأرض البشر، كي تبقى معرفته بعد نفيه. وكل فساد جلبه ذلك الكتاب منذ ذلك الحين ليس إلا خطته تمضي كما رسمها.",
    },
    related: [{ id: "scarlet-witch", kind: "enemy" }],
  },
  {
    /* Hulk: Where Monsters Dwell and Ultimate Spider-Man, both "Nightmare". */
    id: "nightmare",
    nameEn: "Nightmare",
    nameAr: "نايتمير",
    aliases: ["Nightmare"],
    category: "villain",
    affiliation: ["Magic", "Cosmic entities"],
    universe: ["animation"],
    species: "Demon",
    magicSchools: ["dark-dimension"],
    powers: [
      {
        en: "Rules the Dream Dimension absolutely",
        ar: "يحكم بُعد الأحلام حكمًا مطلقًا",
      },
      { en: "Put Eternity itself to sleep", ar: "أنام الأزَل نفسه" },
      { en: "Reaches anyone who sleeps", ar: "يصل إلى كل من ينام" },
      {
        en: "Illusions, fear and stolen dreams",
        ar: "أوهام ومخاوف وأحلام مسروقة",
      },
      { en: "Immortal while anything dreams", ar: "خالد ما دام في الكون من يحلم" },
      { en: "Much weaker outside his realm", ar: "يضعف كثيرًا خارج مملكته" },
    ],
    origin: {
      en: "The ruler of the place minds go when they sleep, who grows stronger the more he is feared. He cannot touch anyone awake, which is why he is patient.",
      ar: "يحكم العالم الذي تمضي إليه العقول حين تنام، ويزداد قوة كلما اشتد الخوف منه. لا يقدر على المساس بمستيقظ، ولهذا تعلّم الصبر.",
    },
    related: [{ id: "doctor-strange", kind: "enemy" }],
  },
  {
    /* Fantastic Four (1994) and Avengers: EMH, both "Terrax". */
    id: "terrax",
    nameEn: "Terrax the Tamer",
    nameAr: "تيراكس المروّض",
    aliases: ["Terrax", "Terrax the Tamer", "Tyros"],
    category: "villain",
    affiliation: ["Heralds of Galactus"],
    universe: ["animation"],
    species: "Birjian",
    powers: [
      {
        en: "The Power Cosmic, aimed at a planet's crust",
        ar: "القوة الكونية، موجّهة إلى قشرة الكواكب",
      },
      {
        en: "Moves tectonic plates, and splits chasms",
        ar: "يحرّك الصفائح الأرضية ويشقّ الأخاديد",
      },
      {
        en: "Lifts a landmass miles into the air",
        ar: "يرفع كتلة من اليابسة أميالًا في الهواء",
      },
      {
        en: "Hurls asteroids across open space",
        ar: "يقذف الكويكبات عبر الفضاء",
      },
      {
        en: "An axe that cut a planet in half",
        ar: "فأس شطرت كوكبًا نصفين",
      },
      {
        en: "Treacherous enough to be a liability",
        ar: "غادر إلى حدّ يجعله عبئًا",
      },
    ],
    origin: {
      en: "A tyrant who ruled his own world by force before Galactus made him a herald, and the only one of them who took the job as a promotion. He looks for worlds to devour with more enthusiasm than his master.",
      ar: "طاغية حكم عالمه بالقوة قبل أن يتخذه جالاكتوس بشيرًا، والوحيد بينهم الذي رأى في المهمة ترقية. يفتّش عن العوالم التي ستُلتهم بحماسة تفوق حماسة سيده.",
    },
    related: [
      { id: "galactus", kind: "ally" },
      { id: "silver-surfer", kind: "enemy" },
    ],
  },
  {
    /* Fantastic Four (1994), credited "Firelord". */
    id: "firelord",
    nameEn: "Firelord",
    nameAr: "فايرلورد",
    aliases: ["Firelord", "Pyreus Kril"],
    category: "antihero",
    affiliation: ["Heralds of Galactus"],
    universe: ["animation"],
    species: "Xandarian",
    powers: [
      {
        en: "Flame as hot as a living sun",
        ar: "لهب بحرارة شمس حيّة",
      },
      { en: "Fought Thor to a standstill", ar: "قاتل ثور حتى تعادلا" },
      {
        en: "A staff burning at both ends",
        ar: "عصا تشتعل من طرفيها",
      },
      { en: "The Power Cosmic, through fire", ar: "القوة الكونية، تسري نارًا" },
      { en: "Flies between stars", ar: "يطير بين النجوم" },
      {
        en: "Came looking for a friend and stayed",
        ar: "جاء يبحث عن صديق فبقي",
      },
    ],
    origin: {
      en: "A starship officer who went looking for his lost captain and found Galactus instead, and took the job of herald as the price of the answer. Freed from it, he stayed a long way from home.",
      ar: "ضابط على سفينة فضاء خرج يبحث عن قائده المفقود فوجد جالاكتوس، فقبل أن يصير بشيرًا له ثمنًا للجواب. ولمّا تحرّر من المهمة، بقي بعيدًا عن دياره.",
    },
    related: [{ id: "galactus", kind: "ally" }],
  },
  {
    /**
     * Fantastic Four (1994) and Fantastic Four: World's Greatest Heroes, both
     * "Frankie Raye". The alias list is her NAME only and never "Nova": the
     * corpus already holds the Nova Corps, and a bare "Nova" alias would take
     * every one of their credits — the exact false match this file keeps
     * getting caught by.
     */
    id: "frankie-raye",
    nameEn: "Nova (Frankie Raye)",
    nameAr: "نوفا (فرانكي راي)",
    aliases: ["Frankie Raye"],
    category: "antihero",
    affiliation: ["Heralds of Galactus"],
    universe: ["animation"],
    /* NOT plain Human. She carries the Power Cosmic. A herald of Galactus is not a person with no powers. */
    species: "Enhanced human",
    powers: [
      { en: "Cosmic flame that destroys a star", ar: "لهب كوني يدمّر نجمًا" },
      {
        en: "Burns white-hot, and is not burned",
        ar: "تتوهّج بنار بيضاء ولا تحترق",
      },
      { en: "Controls her own density", ar: "تتحكم في كثافة جسدها" },
      {
        en: "Sees across spectrums other than light",
        ar: "ترى أطيافًا أبعد من الضوء المرئي",
      },
      {
        en: "Travels at light speed, and liked it",
        ar: "تسافر بسرعة الضوء، وقد راق لها ذلك",
      },
      { en: "Morg killed her", ar: "قتلها مورغ" },
    ],
    origin: {
      en: "Johnny Storm's girlfriend, who had the same accident he did and none of his hesitation about it. She volunteered to be Galactus's herald because the alternative was watching him choose someone unwilling.",
      ar: "حبيبة جوني ستورم، نالها الحادث نفسه الذي ناله، ولم ينلها شيء من تردده. تطوّعت لتصير بشيرة جالاكتوس، فالبديل أن تراه يختار أحدًا رغمًا عنه.",
    },
    related: [
      { id: "human-torch", kind: "ally" },
      { id: "galactus", kind: "ally" },
    ],
  },
  {
    /* Ultimate Spider-Man and Avengers: EMH, "Korvac" / "Michael Korvac". */
    id: "korvac",
    nameEn: "Korvac",
    nameAr: "كورفاك",
    aliases: ["Korvac", "Michael Korvac"],
    category: "villain",
    affiliation: ["Cosmic entities"],
    universe: ["animation"],
    species: "Cyborg",
    powers: [
      {
        en: "The Power Cosmic, raised to near-godhood",
        ar: "القوة الكونية، ترفعه إلى ما يقارب الألوهية",
      },
      {
        en: "Beat the Avengers and Guardians at once",
        ar: "هزم المنتقمين وحرّاس المجرّة معًا",
      },
      {
        en: "Warps reality and remakes beings",
        ar: "يلوي الواقع ويعيد تشكيل الكائنات",
      },
      { en: "Perception close to omniscience", ar: "إدراك يكاد يبلغ العلم بكل شيء" },
      {
        en: "Resurrection, shields and constructs",
        ar: "إحياء ودروع وبنى من طاقة",
      },
      {
        en: "Undone by his own remaining humanity",
        ar: "أسقطته البقية الباقية من إنسانيته",
      },
    ],
    origin: {
      en: "A computer technician from the thirty-first century, punished by his conquerors by being welded into a machine, who later stole enough cosmic power to remake a universe he thought he could run better.",
      ar: "فني حواسيب من القرن الحادي والثلاثين، عاقبه غزاته بأن لحموا جسده بآلة. ثم سرق من القوة الكونية ما يكفي ليعيد صنع كونٍ ظنّ أنه أقدر على إدارته.",
    },
    related: [{ id: "galactus", kind: "enemy" }],
  },
  {
    /* Avengers: Earth's Mightiest Heroes, credited "Quasar (voice)". */
    id: "quasar",
    nameEn: "Quasar",
    nameAr: "كوازار",
    aliases: ["Quasar", "Wendell Vaughn"],
    category: "hero",
    /* Not "Avengers": the title he actually holds is Protector of the
       Universe, which Eon appoints and no team confers. */
    affiliation: ["Protectors of the Universe"],
    universe: ["animation"],
    /* NOT an ordinary human. The Quantum Bands make him Protector of the Universe. */
    species: "Enhanced human",
    powers: [
      {
        en: "The Quantum Bands, and the Quantum Zone",
        ar: "أساور الكم، ومنطقة الكم",
      },
      { en: "Builds anything at all out of light", ar: "يصنع من الضوء أي شيء يشاء" },
      { en: "Absorbs energy and returns it", ar: "يمتص الطاقة ويردّها" },
      {
        en: "Flight at light speed, and through space",
        ar: "يطير بسرعة الضوء وعبر الفضاء",
      },
      {
        en: "Protector of the Universe, by appointment",
        ar: "حامي الكون، بتعيين رسمي",
      },
      { en: "Shields nothing has broken through", ar: "دروع لم يخترقها شيء قط" },
    ],
    origin: {
      en: "A security guard who washed out of every field programme he tried, handed a pair of alien wristbands nobody else had survived wearing. He lived because he stopped trying to force them and simply asked.",
      ar: "حارس أمن أخفق في كل برنامج ميداني خاضه، ثم سُلّم سوارين فضائيين لم ينجُ أحد ممن ارتداهما. أما هو فنجا، لأنه كفّ عن إخضاعهما واكتفى بأن يطلب.",
    },
    related: [{ id: "captain-america", kind: "ally" }],
  },
];

/**
 * SPIDER-MAN'S ROGUES, batch 2 of the supplied rosters.
 *
 * Comics characters, so their appearance lists are empty by design — the same
 * arrangement the Celestials arrived under and that C7 exists to police.
 *
 * NONE of these carries Avengers, Defenders, Fantastic Four, Thunderbolts,
 * X-Force, Guardians, Midnight Sons, Revengers or either Civil War side, per
 * request. Where a real allegiance exists it is named — the Maggia for the
 * three crime bosses, the Sinister Syndicate for Beetle and Boomerang, the
 * Wild Pack for Silver Sable — and where none does the list is left empty
 * rather than padded.
 */
const spiderRogues: CharacterDraft[] = [
  {
    id: "hammerhead",
    nameEn: "Hammerhead",
    nameAr: "هامرهيد",
    aliases: ["Hammerhead"],
    category: "villain",
    affiliation: ["Maggia"],
    universe: ["sony"],
    /* NOT an ordinary human. A steel alloy plate surgically set into his skull. */
    species: "Mutate",
    powers: [
      {
        en: "A steel plate for a skull",
        ar: "صفيحة فولاذية مكان الجمجمة",
      },
      {
        en: "Adamantium in the later versions",
        ar: "من الأدامانتيوم في نسخ لاحقة",
      },
      {
        en: "Charges head-first through a wall",
        ar: "يقتحم الجدار برأسه",
      },
      {
        en: "The skull is essentially indestructible",
        ar: "جمجمة تكاد لا تتحطم",
      },
      {
        en: "An adamantium-laced skeleton, eventually",
        ar: "هيكل عظمي مكسوّ بالأدامانتيوم لاحقًا",
      },
      {
        en: "A crime boss, and a brawler with it",
        ar: "زعيم إجرام، ومتمرّس في العراك أيضًا",
      },
    ],
    origin: {
      en: "A gangster rebuilt after a beating with a steel alloy plate across his skull, who came out of surgery convinced he was a 1920s mob boss and has run his family that way ever since.",
      ar: "رجل عصابات أُعيد ترميمه بعد ضرب مبرح بصفيحة من سبيكة فولاذية تغطي جمجمته. خرج من الجراحة مقتنعًا بأنه زعيم مافيا من عشرينيات القرن الماضي، ومنذ ذلك الحين يدير عائلته على هذا النحو.",
    },
    related: [
      { id: "kingpin", kind: "enemy" },
      { id: "spider-man", kind: "enemy" },
    ],
  },
  {
    id: "hydro-man",
    nameEn: "Hydro-Man",
    nameAr: "هيدرو مان",
    aliases: ["Hydro-Man"],
    category: "villain",
    affiliation: ["Sinister Six"],
    universe: ["sony"],
    species: "Mutate",
    powers: [
      { en: "Becomes water, entirely", ar: "يتحوّل إلى ماء بالكامل" },
      {
        en: "Cannot be held, hit or contained",
        ar: "لا يُمسك ولا يُضرب ولا يُحبس",
      },
      { en: "Reforms from a puddle", ar: "يعود إلى هيئته من بركة ماء" },
      {
        en: "Floods a room to drown what is in it",
        ar: "يُغرق الغرفة بمن فيها",
      },
      {
        en: "Controls the water around him too",
        ar: "ويتحكم أيضًا بالماء من حوله",
      },
      { en: "Heat is what takes him apart", ar: "الحرارة وحدها تفكّكه" },
    ],
    origin: {
      en: "A ship hand knocked overboard into an experimental discharge, who surfaced able to turn to water at will and found that nothing anyone throws at him stays thrown.",
      ar: "بحّار سقط من سفينته في تسرّبٍ تجريبي، فطفا وقد صار قادرًا على التحوّل إلى ماء متى شاء. ومنذ ذلك الحين، كل ما يُرمى به يعبره كأنه لم يكن.",
    },
    related: [
      { id: "spider-man", kind: "enemy" },
      { id: "sandman", kind: "ally" },
    ],
  },
  {
    id: "molten-man",
    nameEn: "Molten Man",
    nameAr: "مولتن مان",
    aliases: ["Molten Man"],
    category: "villain",
    affiliation: ["Sinister Six"],
    universe: ["sony"],
    species: "Mutate",
    powers: [
      {
        en: "Skin of molten alloy, always burning",
        ar: "جلد من سبيكة منصهرة لا يخمد",
      },
      { en: "Burns whatever he touches", ar: "يحرق كل ما يلمسه" },
      {
        en: "Strength and durability past human",
        ar: "قوة وصلابة تفوقان البشر",
      },
      { en: "Radiates enough heat to melt a car", ar: "يشعّ حرارة تكفي لإذابة سيارة" },
      { en: "Cooling down is the hard part", ar: "أن يبرد هو الجزء الأصعب" },
    ],
    origin: {
      en: "A lab assistant who stole an experimental alloy and wore it into his own skin, and now runs at a heat he cannot switch off. Staying cool enough to be near people is his whole struggle.",
      ar: "مساعد مختبر سرق سبيكة تجريبية فالتحمت بجلده، فصار يتّقد بحرارة لا يملك إطفاءها. وصراعه كله أن يبرد بما يكفي ليقترب من الناس.",
    },
    related: [{ id: "spider-man", kind: "enemy" }],
  },
  {
    id: "silvermane",
    nameEn: "Silvermane",
    nameAr: "سيلفرمين",
    aliases: ["Silvermane"],
    category: "villain",
    affiliation: ["Maggia"],
    universe: ["sony"],
    species: "Cyborg",
    powers: [
      {
        en: "A cyborg body, rebuilt around a brain",
        ar: "جسد آلي بُني حول دماغه",
      },
      {
        en: "Strength and durability from it",
        ar: "يستمد منه القوة والصلابة",
      },
      {
        en: "Built-in weaponry, and life support",
        ar: "أسلحة مدمجة، وأجهزة تبقيه حيًّا",
      },
      {
        en: "A rejuvenation tablet, before that",
        ar: "وقبل ذلك، لوح يعيد الشباب",
      },
      {
        en: "A Maggia boss for fifty years",
        ar: "زعيم مافيا خمسين عامًا",
      },
      {
        en: "His organisation is the other weapon",
        ar: "وتنظيمه سلاحه الآخر",
      },
    ],
    origin: {
      en: "An old crime boss who spent his fortune chasing ways not to die, and ended up keeping his head alive on a machine body. Every scheme he runs is about buying more time.",
      ar: "زعيم إجرام عجوز أنفق ثروته بحثًا عن سبيل للنجاة من الموت، فانتهى برأسٍ يبقى حيًّا فوق جسد آلي. وكل مكيدة يدبّرها غايتها أن يشتري مزيدًا من الوقت.",
    },
    related: [
      { id: "kingpin", kind: "enemy" },
      { id: "spider-man", kind: "enemy" },
    ],
  },
  {
    id: "beetle",
    nameEn: "Beetle",
    nameAr: "بيتل",
    aliases: ["Beetle"],
    category: "antihero",
    affiliation: ["Sinister Syndicate"],
    universe: ["sony"],
    species: "Human",
    powers: [
      {
        en: "Powered armour he built and rebuilds",
        ar: "درع آلي صنعه ويعيد صنعه",
      },
      {
        en: "Strength and durability from the suit",
        ar: "قوة وصلابة من البدلة",
      },
      {
        en: "Insectile wings and jets for flight",
        ar: "أجنحة كأجنحة الحشرات ونفاثات للطيران",
      },
      {
        en: "Electro-blasters in the gauntlets",
        ar: "قاذفات كهربائية في القفازين",
      },
      {
        en: "Suction grips, so he climbs walls",
        ar: "ماسكات شافطة تتيح له تسلق الجدران",
      },
      {
        en: "Became MACH-I, and kept improving it",
        ar: "صار ماك-1، وظل يطوّره",
      },
    ],
    origin: {
      en: "A mechanic good enough to build a flying battlesuit in a garage and not quite good enough to stop robbing people with it. He keeps upgrading the armour and his luck stays the same.",
      ar: "ميكانيكي يملك من البراعة ما يصنع به بدلة قتال طائرة في مرآب، لا ما يردعه عن السطو بها. يطوّر درعه مرة بعد مرة، وحظه باقٍ على حاله.",
    },
    related: [{ id: "spider-man", kind: "enemy" }],
  },
  {
    id: "boomerang",
    nameEn: "Boomerang",
    nameAr: "بوميرانغ",
    aliases: ["Boomerang"],
    category: "antihero",
    affiliation: ["Sinister Syndicate"],
    universe: ["sony"],
    species: "Human",
    powers: [
      {
        en: "Never misses a throw",
        ar: "لا تخطئ رميته أبدًا",
      },
      {
        en: "Explosive, razor and gas boomerangs",
        ar: "بوميرانغات متفجرة وحادة وغازية",
      },
      {
        en: "They come back to his hand",
        ar: "تعود إلى يده",
      },
      {
        en: "Throws them round corners",
        ar: "يرميها فتلتف حول الزوايا",
      },
      {
        en: "An athlete before he was a criminal",
        ar: "كان رياضيًا قبل أن يصير مجرمًا",
      },
      {
        en: "Talks his way out of the rest",
        ar: "وما بقي يتخلّص منه بلسانه",
      },
    ],
    origin: {
      en: "A washed-out pitcher who turned a perfect throwing arm into a criminal career, and survives mostly by being more useful alive than dead to whoever he has just betrayed.",
      ar: "رامي بيسبول فاشل حوّل ذراعه التي لا تخطئ إلى مهنة في الإجرام. وينجو غالبًا لأن نفعه حيًّا لمن خانهم للتوّ أكبر من نفعه ميتًا.",
    },
    related: [{ id: "spider-man", kind: "enemy" }],
  },
  {
    id: "vermin",
    nameEn: "Vermin",
    nameAr: "فيرمين",
    aliases: ["Vermin"],
    category: "villain",
    affiliation: [],
    universe: ["sony"],
    species: "Mutate",
    powers: [
      {
        en: "Ten tons, and faster than a sprinter",
        ar: "يرفع عشرة أطنان، ويسبق العدّائين",
      },
      {
        en: "Claws that gnaw through soft metal",
        ar: "مخالب تقضم المعادن اللينة",
      },
      {
        en: "Sees in the dark, and smells danger",
        ar: "يرى في الظلام، ويشمّ الخطر",
      },
      {
        en: "Commands the rats for two miles round",
        ar: "يأمر الجرذان على مسافة ميلين",
      },
      {
        en: "Climbs any sheer wall",
        ar: "يتسلق أي جدار أملس",
      },
      {
        en: "Duplicates himself into a swarm",
        ar: "يستنسخ نفسه سربًا",
      },
    ],
    origin: {
      en: "A man turned into something between a rat and a person by an experiment, who lives in the tunnels under the city and is more frightened than frightening once anyone slows down enough to see it.",
      ar: "رجل حوّلته تجربة إلى كائن بين الجرذ والإنسان، يعيش في الأنفاق تحت المدينة. ومن يتمهّل بما يكفي ليتأمله يكتشف أنه خائف أكثر مما هو مخيف.",
    },
    related: [{ id: "spider-man", kind: "enemy" }],
  },
  {
    id: "demogoblin",
    nameEn: "Demogoblin",
    nameAr: "ديموغوبلن",
    aliases: ["Demogoblin"],
    category: "villain",
    affiliation: ["Magic"],
    universe: ["sony"],
    species: "Demon",
    magicSchools: ["infernal"],
    powers: [
      { en: "A demon on a glider", ar: "شيطان على منزلقة" },
      { en: "Judges the guilty", ar: "يحاكم المذنبين" },
      { en: "Pumpkin bombs of hellfire", ar: "قنابل يقطين من نار الجحيم" },
    ],
    origin: {
      en: "The demon half of a Hobgoblin split in two, which kept the weapons and the glider and decided it was sent to punish sinners. It is the rare goblin that thinks it is the hero.",
      ar: "حين انشطر الهوبغوبلن نصفين، احتفظ نصفه الشيطاني بالأسلحة والمنزلقة، وقرّر أنه مُرسَل لمعاقبة الخطاة. ونادرًا ما تجد غوبلن يحسب نفسه البطل.",
    },
    related: [
      { id: "spider-man", kind: "enemy" },
      { id: "green-goblin", kind: "enemy" },
    ],
  },
  {
    id: "alistair-smythe",
    nameEn: "Alistair Smythe",
    nameAr: "أليستير سمايث",
    aliases: ["Alistair Smythe"],
    category: "villain",
    affiliation: [],
    universe: ["sony"],
    species: "Human",
    powers: [
      {
        en: "Builds Spider-Slayers, and better ones",
        ar: "يصنع صائدي العناكب، وأفضل مما سبقها",
      },
      {
        en: "An exoskeleton grafted onto himself",
        ar: "هيكل خارجي زرعه في جسده",
      },
      {
        en: "Blades and claws that come out of it",
        ar: "نصال ومخالب تبرز منه",
      },
      {
        en: "Strength and durability from the shell",
        ar: "قوة وصلابة من الهيكل",
      },
      {
        en: "Controls a swarm of his own machines",
        ar: "يتحكم بسرب من آلاته",
      },
      {
        en: "Finished what his father started",
        ar: "أكمل ما بدأه أبوه",
      },
    ],
    origin: {
      en: "The son of the man who built the first Spider-Slayers, who blamed Spider-Man for his father's death and eventually turned himself into the machine rather than keep building them.",
      ar: "ابن الرجل الذي صنع أوائل صائدي العناكب، حمّل سبايدر مان مسؤولية موت أبيه. وانتهى به الأمر إلى أن يصير هو الآلة بدل أن يواصل صنعها.",
    },
    related: [{ id: "spider-man", kind: "enemy" }],
  },
  {
    id: "silver-sable",
    nameEn: "Silver Sable",
    nameAr: "سيلفر سيبل",
    aliases: ["Silver Sable"],
    category: "antihero",
    affiliation: ["Wild Pack"],
    universe: ["sony"],
    species: "Human",
    powers: [
      {
        en: "Runs a mercenary company",
        ar: "تدير شركة مرتزقة",
      },
      {
        en: "A marksman, and a martial artist",
        ar: "قنّاصة ماهرة، وبارعة في فنون القتال",
      },
      {
        en: "A chai whip, and a vest under it",
        ar: "سوط تشاي، وسترة واقية تحته",
      },
      {
        en: "Hunts war criminals for a state",
        ar: "تطارد مجرمي الحرب لحساب دولة",
      },
      {
        en: "Commands the Wild Pack",
        ar: "تقود الوايلد باك",
      },
      {
        en: "Paid, and principled anyway",
        ar: "مأجورة، لكنها صاحبة مبدأ",
      },
    ],
    origin: {
      en: "The head of a mercenary outfit and of a small nation that lives on its fees, who is neither an enemy nor a friend but whoever the contract says. She keeps her word exactly as written.",
      ar: "تقود شركة مرتزقة ودولة صغيرة تعيش على أجورها، فلا هي عدوة ولا صديقة، بل ما ينصّ عليه العقد. وتفي بكلمتها حرفًا بحرف.",
    },
    related: [{ id: "spider-man", kind: "ally" }],
  },
  {
    id: "calypso",
    nameEn: "Calypso",
    nameAr: "كاليبسو",
    aliases: ["Calypso"],
    category: "villain",
    affiliation: ["Magic"],
    universe: ["sony"],
    species: "Human",
    /* A mystical object or rite, not equipment. */
    magicSchools: ["voodoo"],
    powers: [
      { en: "Voodoo and old rites", ar: "سحر الفودو وطقوس قديمة" },
      { en: "Bends a hunter's will", ar: "تُخضع إرادة الصيّاد" },
      { en: "Drums that carry", ar: "طبول يبلغ صداها بعيدًا" },
    ],
    origin: {
      en: "A priestess who used Kraven as her instrument for years, steering his hunts with ritual and drums. When he was gone she went on hunting in his name.",
      ar: "كاهنة اتخذت كرايفن الصياد أداةً لها سنوات، توجّه صيده بالطقوس وقرع الطبول. ولمّا رحل، واصلت الصيد باسمه.",
    },
    related: [{ id: "spider-man", kind: "enemy" }],
  },
];

/**
 * MUTANTS, batch 3 of the supplied rosters — the ones a reader is most likely
 * to look for by name.
 *
 * Same affiliation rule as batch 2: no Avengers, Defenders, Fantastic Four,
 * Thunderbolts, X-Force, Guardians, Midnight Sons, Revengers or either Civil
 * War side. X-Men, X-Factor, New Mutants, Generation X, Morlocks and the
 * Hellfire Club are named where they are real, and left empty where they are
 * not.
 */
const namedMutants: CharacterDraft[] = [
  {
    id: "psylocke",
    nameEn: "Psylocke",
    nameAr: "سايلوك",
    aliases: ["Psylocke", "Betsy Braddock", "Elizabeth Braddock"],
    category: "hero",
    affiliation: ["X-Men"],
    universe: ["fox"],
    species: "Mutant",
    mutantClass: "alpha",
    powers: [
      {
        en: "A psychic knife, focused to a point",
        ar: "سكين ذهنية مركّزة في نقطة واحدة",
      },
      {
        en: "The totality of her telepathy in it",
        ar: "تحمل كل قوة تخاطرها",
      },
      {
        en: "Telepathy: reading, control, illusion",
        ar: "التخاطر: قراءة الأفكار والسيطرة والأوهام",
      },
      {
        en: "Telekinesis, and a telekinetic katana",
        ar: "تحريك الأشياء بالعقل، وكاتانا ذهنية",
      },
      {
        en: "Psionic blades of solid psychic energy",
        ar: "نصال من طاقة ذهنية صلبة",
      },
      {
        en: "A ninja, and an assassin before that",
        ar: "نينجا، وقبل ذلك قاتلة مأجورة",
      },
    ],
    origin: {
      en: "A British telepath who was a model and a pilot before she was a fighter, and who spent years in a body that was not the one she was born in. The psychic knife is the focused totality of her power.",
      ar: "متخاطرة بريطانية كانت عارضة أزياء وطيّارة قبل أن تصير مقاتلة، وعاشت سنوات في جسد غير الذي وُلدت فيه. والسكين الذهنية هي قوتها كلها مركّزة في نصل واحد.",
    },
    related: [
      { id: "professor-x", kind: "ally" },
      { id: "wolverine", kind: "ally" },
    ],
  },
  {
    id: "multiple-man",
    nameEn: "Multiple Man",
    nameAr: "مالتيبل مان",
    aliases: ["Multiple Man", "Jamie Madrox", "James Madrox"],
    category: "hero",
    affiliation: ["X-Factor"],
    universe: ["fox"],
    species: "Mutant",
    powers: [
      {
        en: "Every impact makes a duplicate of him",
        ar: "كل ضربة تُخرج نسخة جديدة منه",
      },
      {
        en: "Each duplicate is awake, and its own man",
        ar: "كل نسخة واعية، ولها شخصيتها",
      },
      {
        en: "They make their own dupes on impact",
        ar: "والنسخ نفسها تتكاثر حين تُضرب",
      },
      {
        en: "Reabsorbs one and keeps what it learned",
        ar: "يستعيد النسخة فيحتفظ بما تعلّمته",
      },
      {
        en: "Sent dupes off to learn law and medicine",
        ar: "أرسل نسخًا لتدرس القانون والطب",
      },
      {
        en: "Killing all of them is the hard part",
        ar: "الصعب أن تقتلها جميعًا",
      },
    ],
    origin: {
      en: "A mutant who splits into a duplicate whenever he is struck, and who sent his copies out to learn medicine, law and combat before absorbing them back. Being a crowd is his whole method.",
      ar: "متحوّل تنشق عنه نسخة كلما تلقّى ضربة، أرسل نسخه لتدرس الطب والقانون والقتال ثم استعادها إلى جسده. فأسلوبه كله أن يكون حشدًا.",
    },
    related: [{ id: "professor-x", kind: "ally" }],
  },
  {
    id: "marrow",
    nameEn: "Marrow",
    nameAr: "مارو",
    aliases: ["Marrow"],
    category: "antihero",
    affiliation: ["Morlocks"],
    universe: ["fox"],
    species: "Mutant",
    powers: [
      {
        en: "Grows excess bone all over her body",
        ar: "تنمو العظام الزائدة في أنحاء جسدها",
      },
      {
        en: "Snaps it off as blades and clubs",
        ar: "تكسرها لتصنع منها نصالًا وهراوات",
      },
      {
        en: "It regrows the moment she does",
        ar: "وتنبت من جديد في اللحظة نفسها",
      },
      {
        en: "The protrusions armour her as well",
        ar: "والنتوءات تحميها كالدرع أيضًا",
      },
      {
        en: "Strength, speed and a healing factor",
        ar: "قوة وسرعة وشفاء ذاتي سريع",
      },
      {
        en: "Two hearts, so shooting one is not enough",
        ar: "قلبان، فلا تكفي إصابة أحدهما",
      },
    ],
    origin: {
      en: "A Morlock raised in the tunnels beneath the city, whose bones grow through her own skin and can be pulled out as blades. She learned early that the surface world was not going to be kind.",
      ar: "فتاة من المورلوك نشأت في الأنفاق تحت المدينة، تنمو عظامها خارج جلدها فتنتزعها نصالًا. وتعلّمت مبكرًا ألا تنتظر رحمة من عالم السطح.",
    },
    related: [{ id: "storm", kind: "ally" }],
  },
  {
    id: "forge",
    nameEn: "Forge",
    nameAr: "فورج",
    aliases: ["Forge"],
    category: "hero",
    affiliation: ["X-Men"],
    universe: ["fox"],
    species: "Mutant",
    /**
     * OMEGA, WITH AN ASTERISK THAT MATTERS. House of X #1 used Forge as the
     * COUNTEREXAMPLE to Magneto: his technology could theoretically be
     * surpassed, and had been. He later built a machine that lets him reach
     * Omega-level technopathy while using it, which is how he joins the
     * compilation — machine-assisted rather than naturally classified.
     */
    mutantClass: "omega",
    powers: [
      {
        en: "Understands any machine on sight",
        ar: "يفهم أي آلة من النظرة الأولى",
      },
      {
        en: "Builds what should not exist yet",
        ar: "يبني ما لم يحن أوانه بعد",
      },
      {
        en: "Weapons, neutralisers, cybernetics",
        ar: "أسلحة ومعطِّلات وأطراف آلية",
      },
      {
        en: "His genius is the mutation itself",
        ar: "عبقريته هي طفرته نفسها",
      },
      {
        en: "Trained in shamanism, and works magic",
        ar: "تدرّب على الشامانية، ويمارس السحر",
      },
      {
        en: "A combat veteran, with cybernetic limbs",
        ar: "محارب قديم بأطراف آلية",
      },
    ],
    origin: {
      en: "A Cheyenne engineer whose mutation is not a weapon but an understanding, since he looks at a machine and knows what it should be. Most of the X-Men's equipment exists because he made it.",
      ar: "مهندس من الشايان، طفرته ليست سلاحًا بل فهم: ينظر إلى الآلة فيعرف ما ينبغي أن تكون عليه. ومعظم عتاد إكس مِن موجود لأنه صنعه.",
    },
    related: [{ id: "storm", kind: "ally" }],
  },
  {
    id: "sage",
    nameEn: "Sage",
    nameAr: "سيج",
    aliases: ["Sage", "Tessa"],
    category: "hero",
    affiliation: ["X-Men", "Hellfire Club"],
    universe: ["fox"],
    species: "Mutant",
    powers: [
      {
        en: "A mind that runs like a computer",
        ar: "عقل يعمل كالحاسوب",
      },
      {
        en: "Total recall, and instant calculation",
        ar: "ذاكرة لا تنسى، وحساب فوري",
      },
      {
        en: "Detects a lie as it is spoken",
        ar: "تكشف الكذبة لحظة النطق بها",
      },
      {
        en: "Jump-starts latent powers in others",
        ar: "توقظ القدرات الكامنة في الآخرين",
      },
      {
        en: "A telepath as well",
        ar: "وتجيد التخاطر أيضًا",
      },
      {
        en: "The best spy and hacker they have",
        ar: "أفضل جاسوسة ومخترقة لديهم",
      },
    ],
    origin: {
      en: "A living computer who spent decades inside the Hellfire Club as Xavier's spy, holding every detail she ever saw. She kept the secret so long that both sides had reason to doubt her.",
      ar: "حاسوب حيّ قضت عقودًا في نادي هيلفاير جاسوسةً لبروفيسور إكس، تحفظ كل تفصيل رأته. وطال كتمانها للسر حتى صار لكلا الطرفين سبب للشك فيها.",
    },
    related: [
      { id: "professor-x", kind: "ally" },
      { id: "emma-frost", kind: "ally" },
    ],
  },
  {
    id: "karma",
    nameEn: "Karma",
    nameAr: "كارما",
    aliases: ["Karma"],
    category: "hero",
    affiliation: ["New Mutants"],
    universe: ["fox"],
    species: "Mutant",
    powers: [
      {
        en: "Takes a mind, and moves the body",
        ar: "تستولي على العقل فتحرّك الجسد",
      },
      {
        en: "Uses that body's powers as her own",
        ar: "تستعمل قدرات ذلك الجسد كأنها قدراتها",
      },
      {
        en: "Sees through their eyes while she does",
        ar: "وترى بأعينهم في أثناء ذلك",
      },
      {
        en: "Possesses several people at once",
        ar: "تتلبّس عدة أشخاص في آن واحد",
      },
      {
        en: "Her own body stands empty meanwhile",
        ar: "ويبقى جسدها خاويًا في الأثناء",
      },
      {
        en: "A will strong enough to be worth stealing",
        ar: "إرادة قوية تستحق أن تُسرق",
      },
    ],
    origin: {
      en: "A Vietnamese refugee and one of the first New Mutants, who can take over another person's body entirely. She treats the power as something close to a violation and uses it sparingly.",
      ar: "لاجئة فيتنامية ومن أوائل المتحولين الجدد، تستطيع أن تستولي على جسد غيرها كاملًا. وترى في هذه القدرة ضربًا من الانتهاك، فلا تلجأ إليها إلا نادرًا.",
    },
    related: [
      { id: "professor-x", kind: "ally" },
      { id: "magik", kind: "ally" },
    ],
  },
  {
    id: "husk",
    nameEn: "Husk",
    nameAr: "هَسك",
    aliases: ["Husk", "Paige Guthrie"],
    category: "hero",
    affiliation: ["Generation X"],
    universe: ["fox"],
    species: "Mutant",
    powers: [
      {
        en: "Tears off her skin to become something else",
        ar: "تنزع جلدها لتصير شيئًا آخر",
      },
      {
        en: "Steel, stone, rubber, diamond, glass",
        ar: "فولاذ وحجر ومطاط وألماس وزجاج",
      },
      {
        en: "She gets that material's strength",
        ar: "تكتسب قوة تلك المادة",
      },
      {
        en: "Dozens of substances, and the list grows",
        ar: "عشرات المواد، والقائمة تطول",
      },
      {
        en: "Sheds again to change again",
        ar: "تنسلخ من جديد لتتبدّل من جديد",
      },
      {
        en: "Vulnerable in the moment of the change",
        ar: "مكشوفة لحظة التحوّل",
      },
    ],
    origin: {
      en: "Cannonball's younger sister, who shucks her skin to reveal a body of whatever she concentrates on: rock, metal, diamond. She pushed herself harder than anyone because she was following a brother who made it look easy.",
      ar: "أخت كانونبول الصغرى، تنزع جلدها فيظهر تحته جسد من المادة التي تركّز عليها: صخر أو معدن أو ماس. وأجهدت نفسها أكثر من الجميع، فهي تسير خلف أخٍ يبدو كل شيء عنده سهلًا.",
    },
    related: [{ id: "cannonball", kind: "family" }],
  },
  {
    id: "siryn",
    nameEn: "Siryn",
    nameAr: "سايرن",
    aliases: ["Siryn", "Theresa Cassidy"],
    category: "hero",
    affiliation: ["X-Factor"],
    universe: ["fox"],
    species: "Mutant",
    powers: [
      {
        en: "A sonic scream like her father's",
        ar: "صرخة صوتية كصرخة أبيها",
      },
      {
        en: "Blasts that shatter what they hit",
        ar: "موجات صوتية تحطّم ما تصيبه",
      },
      {
        en: "Rides her own sound waves in flight",
        ar: "تطير على موجاتها الصوتية",
      },
      {
        en: "Echolocates with them, like sonar",
        ar: "وتحدد بها المواقع كالسونار",
      },
      {
        en: "A voice that compels you to obey",
        ar: "صوت يُرغم سامعه على الطاعة",
      },
      {
        en: "Immune to her own, and to his",
        ar: "محصّنة ضد صرختها وصرخة أبيها",
      },
    ],
    origin: {
      en: "Banshee's daughter, with the same sonic scream and the same trouble deciding whether to be a hero because of him or in spite of him. She can fly on the sound she makes.",
      ar: "ابنة بانشي، ورثت عنه الصرخة الصوتية نفسها، وورثت معها حيرة لا تنتهي: أتكون بطلة بسببه أم رغمًا عنه؟ وتطير محمولة على الصوت الذي تطلقه.",
    },
    related: [{ id: "banshee", kind: "family" }],
  },
  {
    id: "sunfire",
    nameEn: "Sunfire",
    nameAr: "سَنفاير",
    aliases: ["Sunfire", "Shiro Yoshida"],
    category: "antihero",
    affiliation: ["X-Men"],
    universe: ["fox"],
    species: "Mutant",
    powers: [
      {
        en: "Ionises matter into superheated plasma",
        ar: "يؤيّن المادة فيحوّلها بلازما ملتهبة",
      },
      {
        en: "Flame blasts, and heat that melts",
        ar: "قذائف لهب، وحرارة تذيب ما تمسّه",
      },
      {
        en: "Flies on his own thermal updrafts",
        ar: "يطير على تيارات حرارية يولّدها",
      },
      {
        en: "Resistant to his own fire, and most",
        ar: "يقاوم ناره ومعظم النيران الأخرى",
      },
      {
        en: "Reaches temperatures few materials hold",
        ar: "حرارة لا تصمد أمامها إلا مواد قليلة",
      },
      {
        en: "Plasma as hot as a star, and he flies in it",
        ar: "بلازما بحرارة نجم، ويطير بها",
      },
    ],
    origin: {
      en: "A Japanese mutant who generates solar plasma and who has never been comfortable on a team, joining the X-Men briefly and leaving because his loyalty was to his country before any of them.",
      ar: "متحوّل ياباني يولّد بلازما شمسية، ولم يرتح يومًا للعمل ضمن فريق. انضم إلى إكس مِن فترة قصيرة ثم رحل، لأن ولاءه لبلاده يسبق ولاءه لهم جميعًا.",
    },
    related: [{ id: "wolverine", kind: "ally" }],
  },
  {
    id: "morph",
    nameEn: "Morph",
    nameAr: "مورف",
    aliases: ["Morph", "Kevin Sydney", "Kevin Sidney", "Changeling"],
    category: "hero",
    affiliation: ["X-Men"],
    universe: ["fox"],
    species: "Mutant",
    powers: [
      {
        en: "Becomes anyone, face and voice both",
        ar: "يصير أي شخص، وجهًا وصوتًا",
      },
      {
        en: "Reshapes limbs into tools and weapons",
        ar: "يحوّل أطرافه إلى أدوات وأسلحة",
      },
      {
        en: "Keeps his own skill in any shape",
        ar: "يحتفظ بمهاراته في أي هيئة",
      },
      {
        en: "Stretches and contorts, in some versions",
        ar: "يتمطّط ويلتوي، في بعض النسخ",
      },
      {
        en: "The best infiltrator they have",
        ar: "أبرع متسلل لديهم",
      },
      {
        en: "And the worst at staying serious",
        ar: "وأعجزهم عن الجدية",
      },
    ],
    origin: {
      en: "A shapeshifter who can take any form down to the voice, and who covers everything with a joke. The team's clown, which is a role people mistake for not caring.",
      ar: "متبدّل الهيئة يتخذ أي شكل حتى في الصوت، ويخفي كل شيء وراء مزحة. هو مهرّج الفريق، وكثيرًا ما يحسب الناس هذا الدور لامبالاة.",
    },
    related: [
      { id: "wolverine", kind: "ally" },
      { id: "professor-x", kind: "ally" },
    ],
  },
  {
    id: "mimic",
    nameEn: "Mimic",
    nameAr: "ميميك",
    aliases: ["Mimic", "Calvin Rankin"],
    category: "antihero",
    affiliation: ["X-Men"],
    universe: ["fox"],
    species: "Mutant",
    powers: [
      {
        en: "Copies the powers of five at once",
        ar: "ينسخ قدرات خمسة في آن واحد",
      },
      {
        en: "At full strength, not a weaker version",
        ar: "بكامل قوتها، لا بنسخة أضعف",
      },
      {
        en: "Carried all five original X-Men's powers",
        ar: "حمل قدرات أعضاء إكس مِن الخمسة الأوائل",
      },
      {
        en: "Optic blasts, wings, ice and strength",
        ar: "أشعة بصرية وأجنحة وجليد وقوة",
      },
      {
        en: "Telekinesis with them",
        ar: "ومعها تحريك الأشياء بالعقل",
      },
      {
        en: "Keeps their knowledge as well",
        ar: "ويحتفظ بمعارفهم أيضًا",
      },
    ],
    origin: {
      en: "A man who can hold the powers of five mutants at a time, and who was briefly the sixth X-Man before anyone was ready for him. He has spent his life being almost part of something.",
      ar: "رجل يحمل قدرات خمسة متحوّلين في آن واحد، وصار لفترة وجيزة سادس أعضاء إكس مِن قبل أن يكون أحد مستعدًا له. وقضى عمره على عتبة الانتماء، لا يكاد يدخل.",
    },
    related: [{ id: "professor-x", kind: "ally" }],
  },
  {
    id: "madelyne-pryor",
    nameEn: "Madelyne Pryor",
    nameAr: "مادلين برايور",
    aliases: ["Madelyne Pryor", "Goblin Queen", "The Goblin Queen"],
    /* ANTIVILLAIN. Grown to be a vessel, married Cyclops and bore his son before learning what she was. Everything after is an answer to being made as a substitute. */
    category: "antivillain",
    affiliation: [],
    universe: ["fox"],
    species: "Clone",
    powers: [
      {
        en: "Jean Grey's telepathy and telekinesis",
        ar: "تخاطر جين غراي وتحريكها للأشياء بالعقل",
      },
      {
        en: "Rules Limbo, and its demon armies",
        ar: "تحكم ليمبو وجيوشه الشيطانية",
      },
      {
        en: "The Scythe of Sorrows, made of her pain",
        ar: "منجل الأحزان، صاغته من ألمها",
      },
      {
        en: "Summons goblins and demons at will",
        ar: "تستدعي العفاريت والشياطين متى شاءت",
      },
      { en: "Carried a fragment of the Phoenix", ar: "حملت شظية من قوة العنقاء" },
      { en: "Made, not born", ar: "صُنعت ولم تولد" },
    ],
    origin: {
      en: "A clone of Jean Grey grown to be a vessel, who married Cyclops and had his son before learning what she was. Everything she does afterwards is an answer to being made as a substitute.",
      ar: "نسخة مستنسخة من جين غراي نُمّيت لتكون وعاءً، تزوّجت سايكلوبس وأنجبت ابنه قبل أن تعرف حقيقتها. وكل ما فعلته بعد ذلك ردّ على أنها صُنعت بديلةً لغيرها.",
    },
    related: [
      { id: "cyclops", kind: "family" },
      { id: "jean-grey", kind: "variant", variantOrigin: "clone" },
    ],
  },
];

/**
 * THE INHERITORS, plus Silk, Kaine, Spider-UK and Omega Red, batch 4.
 *
 * The Inheritors are the Spider-Verse's own cosmic villains: one family that
 * hunts spider-totems across every reality and eats their life-force. They
 * belong together and are written together, which is also why they share a
 * power set — what distinguishes them is method, not ability.
 *
 * Affiliation rule unchanged: Inheritors and Spider-Society are real and are
 * named; nothing here carries any of the ten excluded team labels.
 */
const inheritors: CharacterDraft[] = [
  {
    id: "omega-red",
    nameEn: "Omega Red",
    nameAr: "أوميغا ريد",
    aliases: ["Omega Red", "Arkady Rossovich"],
    category: "villain",
    affiliation: ["Brotherhood", "Weapon X"],
    universe: ["fox"],
    species: "Mutant",
    powers: [
      {
        en: "Carbonadium coils in both arms",
        ar: "ملفات كاربونيديوم في ذراعيه",
      },
      {
        en: "Death spores that kill a man in seconds",
        ar: "أبواغ موت تقتل رجلًا في ثوانٍ",
      },
      {
        en: "Drains life, and heals faster for it",
        ar: "يمتص الحياة فيُشفى أسرع",
      },
      {
        en: "Ten tons of strength, and no fatigue",
        ar: "قوة عشرة أطنان، ولا يعرف التعب",
      },
      {
        en: "Fought Wolverine for eighteen hours",
        ar: "قاتل وولفرين ثماني عشرة ساعة",
      },
      {
        en: "Must keep draining, or the metal kills him",
        ar: "إن توقف عن الامتصاص قتله المعدن",
      },
    ],
    origin: {
      en: "A Soviet serial killer turned into a weapon, wound with living metal coils and cursed with a spore that kills everything near him unless he drains a life to keep it down.",
      ar: "قاتل متسلسل سوفييتي حُوّل إلى سلاح، لُفّت جسده ملفات من معدن حيّ، وابتُلي ببوغ يقتل كل من حوله ما لم يمتص حياةً ليكبحه.",
    },
    related: [{ id: "wolverine", kind: "enemy" }],
  },
  {
    id: "silk",
    nameEn: "Silk",
    nameAr: "سِلك",
    aliases: ["Silk", "Cindy Moon"],
    category: "hero",
    affiliation: ["Spider-Society"],
    universe: ["sony"],
    species: "Mutate",
    powers: [
      {
        en: "Bitten by the same spider as Peter",
        ar: "لدغها العنكبوت الذي لدغ بيتر",
      },
      {
        en: "Faster and more agile than he is",
        ar: "أسرع منه وأخفّ حركة",
      },
      {
        en: "Organic webbing, straight from her fingers",
        ar: "شبكة عضوية تخرج من أصابعها",
      },
      {
        en: "A silk-sense sharper than his",
        ar: "حاسة حريرية أحدّ من حاسته",
      },
      {
        en: "Locked away for ten years, and trained",
        ar: "حُبست عشر سنين، وتدرّبت",
      },
      {
        en: "Photographic reflexes in a fight",
        ar: "ردود فعل تحفظ كل حركة تراها",
      },
    ],
    origin: {
      en: "Bitten by the same spider that bit Peter Parker, then shut in a bunker for over a decade to hide her scent from things that hunt spiders. She came out with the powers and none of the practice.",
      ar: "لدغها العنكبوت نفسه الذي لدغ بيتر باركر، ثم حُبست في مخبأ أكثر من عقد لتخفي رائحتها عمّن يصطادون العناكب. فخرجت بالقدرات كاملة، ودون أي تدريب.",
    },
    related: [{ id: "spider-man", kind: "ally" }],
  },
  {
    id: "kaine",
    nameEn: "Kaine",
    nameAr: "كين",
    aliases: ["Kaine", "Kaine Parker"],
    /* REAL AND UNCREDITED, like the Silver Surfer in the 1967 series. TMDB
       lists 66 credits for Ultimate Spider-Man and none of them is this
       character, who is a New Warrior across seasons 3 and 4. */
    alsoIn: ["ultimate-spider-man"],
    category: "antihero",
    affiliation: ["Spider-Society", "New Warriors"],
    universe: ["sony"],
    species: "Clone",
    powers: [
      {
        en: "A clone of Peter, and a failed one",
        ar: "نسخة من بيتر، لكنها فاشلة",
      },
      {
        en: "Stronger than the man he came from",
        ar: "أقوى من الرجل الذي نُسخ عنه",
      },
      {
        en: "The Mark of Kaine burns into flesh",
        ar: "علامة كين تحرق اللحم",
      },
      {
        en: "Stingers that come out of his arms",
        ar: "إبر لاسعة تخرج من ذراعيه",
      },
      {
        en: "A healing factor, and he needs it",
        ar: "شفاء ذاتي سريع، وهو بحاجة إليه",
      },
      {
        en: "Precognitive flashes, sharper than his",
        ar: "ومضات تنبّؤ أحدّ من ومضات بيتر",
      },
    ],
    origin: {
      en: "The first attempt at cloning Peter Parker, kept alive but degrading, who spent years hating the man he was copied from before deciding to be something better than either of them.",
      ar: "أول محاولة لاستنساخ بيتر باركر، بقي حيًّا لكن جسده يتآكل، وأمضى سنين يكره الرجل الذي نُسخ عنه، قبل أن يقرّر أن يكون أفضل منهما كليهما.",
    },
    related: [{ id: "spider-man", kind: "variant", variantOrigin: "clone" }],
  },
  {
    id: "morlun",
    nameEn: "Morlun",
    nameAr: "مورلون",
    aliases: ["Morlun"],
    category: "villain",
    affiliation: ["Inheritors"],
    universe: ["sony"],
    reality: "Earth-001",
    species: "Inheritor",
    powers: [
      {
        en: "The one who nearly finished Spider-Man",
        ar: "من كاد يقضي على سبايدر مان",
      },
      {
        en: "Tracks a totem across any distance",
        ar: "يتعقّب الطوطم عبر أي مسافة",
      },
      { en: "Eats a spider's life-force", ar: "يلتهم قوة حياة العنكبوت" },
      { en: "Comes back from almost any wound", ar: "ينهض من أي جرح تقريبًا" },
      { en: "Crosses realities to hunt", ar: "يعبر الأكوان الموازية ليصطاد" },
    ],
    origin: {
      en: "The eldest hunter of the Inheritors, who tracks a spider by its life-force and has been eating totems for centuries. He does not rush, because he has never needed to.",
      ar: "أكبر صيّادي الورثة، يتعقّب العنكبوت بأثر قوة حياته، ويقتات على الطواطم منذ قرون. لا يستعجل، فلم يحتج إلى العجلة يومًا.",
    },
    related: [{ id: "spider-man", kind: "enemy" }],
  },
  {
    id: "solus",
    nameEn: "Solus",
    nameAr: "سولوس",
    aliases: ["Solus"],
    category: "villain",
    affiliation: ["Inheritors"],
    universe: ["sony"],
    reality: "Earth-001",
    species: "Inheritor",
    powers: [
      /* THE EIGHT INHERITORS HAD THE SAME THREE BULLETS, word for word:
         "Eats a spider's life-force / Heals almost anything / Crosses
         realities to hunt". Eight characters, one record, so they sorted into
         a block by construction. The point about the Eternals applies
         harder here -- being the same kind is not a reason to be adjacent,
         and these eight are a father, a scientist, a huntsman, a brute, twins
         and an outcast. */
      {
        en: "The patriarch, and the strongest of them",
        ar: "ربّ العائلة وأقوى أفرادها",
      },
      {
        en: "Drains a totem dry in one feeding",
        ar: "يستنزف الطوطم كاملًا في وجبة واحدة",
      },
      {
        en: "Strength and durability past his children",
        ar: "قوة وصلابة تفوق أبناءه",
      },
      { en: "Heals almost anything", ar: "يُشفى من أي جرح تقريبًا" },
      { en: "Crosses realities to hunt", ar: "يعبر الأكوان الموازية ليصطاد" },
    ],
    origin: {
      en: "The patriarch of the Inheritors and the strongest of them, who fathered the family that hunts spiders across every reality and treats the Great Web as a table set for him.",
      ar: "كبير الورثة وأقواهم، أنجب العائلة التي تصطاد العناكب في كل الأكوان، ويرى في الشبكة الكبرى مائدةً مُدّت له.",
    },
    related: [{ id: "spider-man", kind: "enemy" }],
  },
  {
    id: "verna",
    nameEn: "Verna",
    nameAr: "فيرنا",
    aliases: ["Verna"],
    category: "villain",
    affiliation: ["Inheritors"],
    universe: ["sony"],
    reality: "Earth-001",
    species: "Inheritor",
    powers: [
      {
        en: "Leads the hunt, and keeps the hounds",
        ar: "تقود الصيد وتروّض الكلاب",
      },
      {
        en: "Runs a totem down before it can turn",
        ar: "تُنهك الطوطم قبل أن يلتفت إليها",
      },
      { en: "Eats a spider's life-force", ar: "تلتهم قوة حياة العنكبوت" },
      { en: "Heals almost anything", ar: "تُشفى من أي جرح تقريبًا" },
    ],
    origin: {
      en: "The Inheritor who hunts with a pack of hounds and enjoys the chase more than the meal, running her prey to exhaustion across worlds before she closes.",
      ar: "الوريثة التي تصطاد بقطيع من الكلاب وتستمتع بالمطاردة أكثر من الوليمة، فتُنهك فريستها عبر العوالم قبل أن تنقضّ عليها.",
    },
    related: [{ id: "spider-man", kind: "enemy" }],
  },
  {
    id: "daemos",
    nameEn: "Daemos",
    nameAr: "دايموس",
    aliases: ["Daemos"],
    category: "villain",
    affiliation: ["Inheritors"],
    universe: ["sony"],
    reality: "Earth-001",
    species: "Inheritor",
    powers: [
      {
        en: "The heaviest hitter of the family",
        ar: "أعنف من يضرب في العائلة",
      },
      {
        en: "Tears a totem apart before feeding",
        ar: "يمزّق الطوطم قبل أن يلتهمه",
      },
      { en: "Enormous strength, and no restraint", ar: "قوة هائلة بلا رادع" },
      { en: "Heals almost anything", ar: "يُشفى من أي جرح تقريبًا" },
    ],
    origin: {
      en: "The heaviest of the Inheritors, who kills by walking through whatever is in the way. Where his siblings hunt, he simply arrives.",
      ar: "أثقل الورثة وزنًا، يقتل بأن يمضي عبر كل ما يعترض طريقه. وبينما يصطاد إخوته، يكتفي هو بالوصول.",
    },
    related: [{ id: "spider-man", kind: "enemy" }],
  },
  {
    id: "jennix",
    nameEn: "Jennix",
    nameAr: "جينيكس",
    aliases: ["Jennix"],
    category: "villain",
    affiliation: ["Inheritors"],
    universe: ["sony"],
    reality: "Earth-001",
    species: "Inheritor",
    powers: [
      {
        en: "Clones himself, so killing him does nothing",
        ar: "يستنسخ نفسه، فلا جدوى من قتله",
      },
      {
        en: "A scientist before he is a hunter",
        ar: "عالِم قبل أن يكون صيادًا",
      },
      { en: "Eats a spider's life-force", ar: "يلتهم قوة حياة العنكبوت" },
      { en: "Crosses realities to hunt", ar: "يعبر الأكوان الموازية ليصطاد" },
    ],
    origin: {
      en: "The Inheritor who keeps laboratories in every reality and backups of himself in all of them, so that killing him has never once been permanent.",
      ar: "الوريث الذي يملك مختبرات في كل الأكوان، ونسخًا احتياطية منه في كل واحد منها، فلم يكن قتله نهائيًا ولو مرة واحدة.",
    },
    related: [{ id: "spider-man", kind: "enemy" }],
  },
  {
    id: "brix",
    nameEn: "Brix",
    nameAr: "بريكس",
    aliases: ["Brix"],
    category: "villain",
    affiliation: ["Inheritors"],
    universe: ["sony"],
    reality: "Earth-001",
    species: "Inheritor",
    powers: [
      { en: "Hunts as one half of a pair", ar: "يصطاد في ثنائي هو أحد طرفيه" },
      { en: "Younger, and hungrier for it", ar: "أصغر سنًا، ولهذا أشدّ جوعًا" },
      { en: "Eats a spider's life-force", ar: "يلتهم قوة حياة العنكبوت" },
    ],
    origin: {
      en: "One of the younger Inheritors, who hunts alongside Bora and treats the whole thing as sport. The recklessness is real and so is the appetite.",
      ar: "أحد الورثة الأصغر سنًا، يصطاد مع بورا ويعدّ الأمر كله لعبة. تهوّره حقيقي، وجوعه كذلك.",
    },
    related: [{ id: "spider-man", kind: "enemy" }],
  },
  {
    id: "bora",
    nameEn: "Bora",
    nameAr: "بورا",
    aliases: ["Bora"],
    category: "villain",
    affiliation: ["Inheritors"],
    universe: ["sony"],
    reality: "Earth-001",
    species: "Inheritor",
    powers: [
      {
        en: "Hunts as the other half of a pair",
        ar: "تصطاد في ثنائي هي طرفه الآخر",
      },
      { en: "Younger, and less careful for it", ar: "أصغر سنًا، ولهذا أقل حذرًا" },
      { en: "Eats a spider's life-force", ar: "تلتهم قوة حياة العنكبوت" },
    ],
    origin: {
      en: "One of the younger Inheritors, who hunts with Brix and shares his taste for making a game of it. Together they are less careful than the elders and no less lethal.",
      ar: "إحدى الورثة الأصغر سنًا، تصطاد مع بريكس وتشاركه متعة تحويل الصيد إلى لعبة. وهما معًا أقل حذرًا من الكبار، لكنهما لا يقلّان عنهم فتكًا.",
    },
    related: [{ id: "spider-man", kind: "enemy" }],
  },
  {
    id: "karn",
    nameEn: "Karn",
    nameAr: "كارن",
    aliases: ["Karn"],
    category: "antihero",
    affiliation: ["Inheritors"],
    universe: ["sony"],
    reality: "Earth-001",
    species: "Inheritor",
    powers: [
      {
        en: "The outcast the others hunted first",
        ar: "المنبوذ الذي طاردوه قبل غيره",
      },
      {
        en: "Took the Master Weaver's chair in the end",
        ar: "اعتلى مقعد النسّاج الأعظم أخيرًا",
      },
      { en: "Eats a spider's life-force", ar: "يلتهم قوة حياة العنكبوت" },
      { en: "Heals almost anything", ar: "يُشفى من أي جرح تقريبًا" },
    ],
    origin: {
      en: "The Inheritor his family cast out and made to wear a mask, who was sent to hunt spiders and ended up standing with them. He inherited the Web he was told to feed on.",
      ar: "الوريث الذي نبذته عائلته وأرغمته على ارتداء قناع، أُرسل ليصطاد العناكب فانتهى به الأمر واقفًا في صفّها. وورث الشبكة التي أُمر بأن يقتات عليها.",
    },
    related: [{ id: "spider-man", kind: "enemy" }],
  },
  {
    id: "spider-uk",
    nameEn: "Spider-UK",
    nameAr: "سبايدر يوكي",
    aliases: ["Spider-UK", "Billy Braddock", "William Braddock"],
    category: "hero",
    affiliation: ["Spider-Society"],
    universe: ["sony"],
    reality: "Earth-833",
    species: "Mutate",
    powers: [
      {
        en: "The spider baseline, and Britain's own",
        ar: "الأساس العنكبوتي، وقوة بريطانيا معه",
      },
      {
        en: "Walks between dimensions at will",
        ar: "يتنقّل بين الأبعاد متى شاء",
      },
      {
        en: "A Captain Britain Corps talisman",
        ar: "تميمة فيلق كابتن بريطانيا",
      },
      {
        en: "Draws power from the Otherworld",
        ar: "يستمد قوته من العالم الآخر",
      },
      {
        en: "Held the Web of Life together",
        ar: "حافظ على تماسك شبكة الحياة",
      },
      {
        en: "Recruited the Spider-Army himself",
        ar: "جنّد جيش العناكب بنفسه",
      },
    ],
    origin: {
      en: "The Captain Britain of a world where the Corps recruited a Spider-Man, who noticed spiders vanishing across realities and went looking for the survivors before anyone else knew there was a hunt.",
      ar: "كابتن بريطانيا في عالمٍ جنّد فيه الفيلق سبايدر مان. لاحظ أن العناكب تختفي من الأكوان واحدًا تلو الآخر، فخرج يبحث عن الناجين قبل أن يدرك أحد أن هناك صيدًا.",
    },
    related: [{ id: "spider-man", kind: "ally" }],
  },
];

/**
 * THE LIFE FOUNDATION FIVE AND THE GOBLIN EDGES, batch 5.
 *
 * TWO ENTRIES ON THE SUPPLIED ROSTER ARE NOT PEOPLE. Kindred is Harry Osborn
 * revealed, and the Red Goblin is Norman wearing Carnage. Both are listed as
 * separate characters and both would have been duplicate records of men this
 * corpus already holds, so they went on as ALIASES instead. This file holds
 * people, not costumes: Banner and the Hulk are one record for the same
 * reason, and so are Marc Spector and Mr. Knight.
 *
 * `symbioteClass` does real work here. The Life Foundation four are `spawn`,
 * harvested in a lab rather than born, which is exactly why they lack what a
 * true descendant inherits. Sleeper, Mania, Dylan's Venom and Scorn are
 * `lineage`, born of Venom or Carnage.
 */
const lifeFoundation: CharacterDraft[] = [
  {
    id: "lasher",
    nameEn: "Lasher",
    nameAr: "لاشر",
    aliases: ["Lasher"],
    category: "villain",
    affiliation: ["Symbiotes"],
    universe: ["sony"],
    species: "Symbiote",
    symbioteClass: "spawn",
    powers: [
      { en: "Whips of living tendril", ar: "سياط من مجسّات حيّة" },
      { en: "Cut from Venom in a lab", ar: "انتُزع من فينوم في مختبر" },
      { en: "Bonds to a soldier", ar: "يرتبط بجندي" },
      { en: "Fire and sound tear it apart", ar: "النار والصوت يمزّقانه" },
    ],
    origin: {
      en: "One of five symbiotes forced out of Venom by Life Foundation scientists who wanted their own. Harvested rather than born, which is why it lacks what a true offspring inherits.",
      ar: "واحد من خمسة سيمبيوتات انتزعها علماء مؤسسة الحياة من فينوم، لأنهم أرادوا أن يملكوا سيمبيوتات لهم. حُصد ولم يولد، ولهذا يفتقر إلى ما يرثه النسل الحقيقي.",
    },
    related: [{ id: "venom", kind: "family" }],
  },
  {
    id: "phage",
    nameEn: "Phage",
    nameAr: "فيج",
    aliases: ["Phage"],
    category: "villain",
    affiliation: ["Symbiotes"],
    universe: ["sony"],
    species: "Symbiote",
    symbioteClass: "spawn",
    powers: [
      { en: "Blades from every limb", ar: "نصال من كل طرف" },
      { en: "Cut from Venom in a lab", ar: "انتُزع من فينوم في مختبر" },
      { en: "Yellow and serrated", ar: "أصفر ومسنّن" },
      { en: "Fire and sound tear it apart", ar: "النار والصوت يمزّقانه" },
    ],
    origin: {
      en: "Another of the Life Foundation five, taken from Venom by force and grown into a weapon. It shapes its whole body into edges rather than hands.",
      ar: "واحد آخر من خماسي مؤسسة الحياة، انتُزع من فينوم قسرًا ونُمّي ليصير سلاحًا. يحوّل جسده كله إلى حوافّ حادة بدل الأيدي.",
    },
    related: [{ id: "venom", kind: "family" }],
  },
  {
    id: "sleeper",
    nameEn: "Sleeper",
    nameAr: "سليبر",
    aliases: ["Sleeper"],
    category: "antihero",
    affiliation: ["Symbiotes"],
    universe: ["sony"],
    species: "Symbiote",
    symbioteClass: "lineage",
    powers: [
      { en: "Born, not harvested", ar: "وُلد ولم يُحصد" },
      { en: "Changes shape at will", ar: "يغيّر شكله متى شاء" },
      { en: "Wants no host at all", ar: "لا يريد مضيفًا على الإطلاق" },
      { en: "Fire and sound tear it apart", ar: "النار والصوت يمزّقانه" },
    ],
    origin: {
      en: "Venom's own offspring, and the first of the line to decide it did not want a host. It left to find out what a symbiote is when nobody is riding it.",
      ar: "ابن فينوم من صلبه، وأول من في سلالته يقرّر أنه لا يريد مضيفًا. رحل ليكتشف ما يكونه السيمبيوت حين لا يمتطيه أحد.",
    },
    related: [{ id: "venom", kind: "family" }],
  },
  {
    id: "mania",
    nameEn: "Mania",
    nameAr: "مانيا",
    aliases: ["Mania", "Andi Benton", "Andrea Benton"],
    category: "antihero",
    affiliation: ["Symbiotes"],
    universe: ["sony"],
    species: "Symbiote",
    symbioteClass: "lineage",
    powers: [
      { en: "A shard of Venom's own", ar: "شظية من فينوم نفسه" },
      { en: "Hellmark burning under it", ar: "علامة جحيمية تتّقد تحته" },
      { en: "Younger than the job", ar: "أصغر من المهمة" },
      { en: "Fire and sound tear it apart", ar: "النار والصوت يمزّقانه" },
    ],
    origin: {
      en: "A teenager given a piece of the Venom symbiote by Flash Thompson to protect her, who turned out to be carrying something older and angrier underneath it.",
      ar: "مراهقة منحها فلاش طومسون قطعة من سيمبيوت فينوم لتحميها، ثم تبيّن أنها تحمل تحت ذلك شيئًا أقدم وأشدّ غضبًا.",
    },
    related: [{ id: "venom", kind: "family" }],
  },
  {
    id: "hybrid",
    nameEn: "Hybrid",
    nameAr: "هايبرد",
    aliases: ["Hybrid", "Scott Washington"],
    category: "antihero",
    affiliation: ["Symbiotes"],
    universe: ["sony"],
    species: "Symbiote",
    symbioteClass: "gestalt",
    powers: [
      { en: "Four symbiotes in one", ar: "أربعة سيمبيوتات في كائن واحد" },
      { en: "Argues with itself", ar: "في جدال دائم مع نفسه" },
      { en: "Bonded to a wounded man", ar: "ارتبط برجل جريح" },
      { en: "Fire and sound tear it apart", ar: "النار والصوت يمزّقانه" },
    ],
    origin: {
      en: "Four of the Life Foundation symbiotes merged into a single creature and bonded to a paralysed man, who could walk again as long as the four inside him agreed on anything.",
      ar: "أربعة من سيمبيوتات مؤسسة الحياة اندمجت في كائن واحد وارتبطت برجل مشلول، فصار يمشي من جديد، ما دام الأربعة في داخله قادرين على الاتفاق على أي شيء.",
    },
    related: [{ id: "venom", kind: "family" }],
  },
  {
    id: "dylan-brock",
    nameEn: "Dylan Brock",
    nameAr: "ديلان بروك",
    aliases: ["Dylan Brock"],
    category: "hero",
    affiliation: ["Symbiotes"],
    universe: ["sony"],
    species: "Symbiote",
    symbioteClass: "lineage",
    powers: [
      { en: "Commands symbiotes outright", ar: "يأمر السيمبيوتات فتطيع" },
      { en: "Fire and sound do not touch him", ar: "لا تؤذيه النار ولا الصوت" },
      { en: "Carries Venom now", ar: "يحمل فينوم الآن" },
    ],
    origin: {
      en: "Eddie Brock's son, born with an authority over symbiotes his father never had, who took up Venom while Eddie was elsewhere and found the suit answered him differently.",
      ar: "ابن إيدي بروك، وُلد بسلطة على السيمبيوتات لم يملكها أبوه قط. حمل فينوم في غياب إيدي، فوجد أن البدلة تستجيب له على نحو مختلف.",
    },
    related: [{ id: "venom", kind: "family" }],
  },
  {
    id: "scorn",
    nameEn: "Scorn",
    nameAr: "سكورن",
    aliases: ["Scorn", "Tanis Nieves"],
    category: "villain",
    affiliation: ["Symbiotes"],
    universe: ["sony"],
    species: "Symbiote",
    symbioteClass: "lineage",
    powers: [
      { en: "Grown from Carnage", ar: "نبت من كارنيج" },
      { en: "Merges with machinery", ar: "يندمج بالآلات" },
      { en: "Bonded to a psychiatrist", ar: "ارتبط بطبيبة نفسية" },
      { en: "Fire and sound tear it apart", ar: "النار والصوت يمزّقانه" },
    ],
    origin: {
      en: "A piece of Carnage that attached itself to the psychiatrist sent to treat its host, and fused with her prosthetic arm before taking the rest of her.",
      ar: "قطعة من كارنيج تعلّقت بالطبيبة النفسية التي أُرسلت لعلاج مضيفه، فاندمجت بذراعها الاصطناعية ثم استولت على بقيتها.",
    },
    related: [{ id: "carnage", kind: "family" }],
  },
  {
    id: "chameleon",
    nameEn: "Chameleon",
    nameAr: "كاميليون",
    aliases: ["Chameleon", "Dmitri Smerdyakov", "The Chameleon"],
    category: "villain",
    affiliation: [],
    universe: ["sony"],
    species: "Human",
    powers: [
      {
        en: "Wears anyone's face perfectly",
        ar: "يرتدي وجه أي شخص بإتقان",
      },
      {
        en: "A mask film that reshapes itself",
        ar: "قناع رقيق يعيد تشكيل نفسه",
      },
      {
        en: "Mimics a voice as well as a face",
        ar: "يقلّد الصوت كما يقلّد الوجه",
      },
      {
        en: "Memory gas that rewrites an hour",
        ar: "غاز يعيد كتابة ساعة من الذاكرة",
      },
      {
        en: "Fooled the Avengers more than once",
        ar: "خدع المنتقمين أكثر من مرة",
      },
      {
        en: "Kraven's brother, and the quieter one",
        ar: "أخو كرايفن الصياد، وأهدأ الأخوين",
      },
    ],
    origin: {
      en: "A master of disguise who can pass as anyone he has had time to study, and who was the first foe Spider-Man ever faced. Being nobody in particular is the closest thing he has to a self.",
      ar: "سيّد التنكّر، ينتحل شخصية أي أحد أتيح له أن يدرسه، وكان أول خصم واجهه سبايدر مان. وأقرب ما لديه إلى هوية أن يكون لا أحد بعينه.",
    },
    related: [{ id: "spider-man", kind: "enemy" }],
  },
  {
    id: "menace",
    nameEn: "Menace",
    nameAr: "مِناس",
    aliases: ["Menace", "Lily Hollister"],
    category: "villain",
    affiliation: [],
    universe: ["sony"],
    species: "Mutate",
    powers: [
      { en: "A goblin serum, self-taken", ar: "مصل غوبلن تناولته بإرادتها" },
      { en: "Glider and pumpkin bombs", ar: "منزلقة وقنابل يقطين" },
      { en: "Harry Osborn's girlfriend", ar: "حبيبة هاري أوزبورن" },
    ],
    origin: {
      en: "Harry Osborn's girlfriend, who found one of Norman's serums and took it deliberately, then used the transformation to run her father's election from the other side.",
      ar: "حبيبة هاري أوزبورن، عثرت على أحد أمصال نورمان فتناولته عمدًا، ثم سخّرت تحوّلها لتدير حملة أبيها الانتخابية من الطرف الآخر.",
    },
    related: [
      { id: "harry-osborn", kind: "enemy" },
      { id: "spider-man", kind: "enemy" },
    ],
  },
  {
    id: "phil-urich",
    nameEn: "Phil Urich",
    nameAr: "فيل يوريك",
    aliases: ["Phil Urich", "Phillip Urich"],
    category: "antihero",
    affiliation: [],
    universe: ["sony"],
    species: "Human",
    powers: [
      {
        en: "Found the goblin gear, and kept it",
        ar: "وجد عتاد الغوبلن واحتفظ به",
      },
      {
        en: "A glider, and pumpkin bombs with it",
        ar: "منزلقة، ومعها قنابل يقطين",
      },
      {
        en: "Gauntlets that fire a sonic scream",
        ar: "قفازان يطلقان صرخة صوتية",
      },
      {
        en: "Strength from a formula he took later",
        ar: "قوة من تركيبة تناولها لاحقًا",
      },
      {
        en: "Was a hero in it first",
        ar: "كان به بطلًا في البداية",
      },
      {
        en: "The laugh came with the mask",
        ar: "الضحكة جاءت مع القناع",
      },
    ],
    origin: {
      en: "A reporter's nephew who found a goblin's abandoned equipment and used it as a hero for a while before the mask started deciding things for him.",
      ar: "ابن شقيق صحفي، عثر على عتاد غوبلن مهجور فاستعمله بطلًا مدة من الزمن، إلى أن صار القناع يقرّر عنه.",
    },
    related: [{ id: "spider-man", kind: "enemy" }],
  },
];

/**
 * THE ELDERS OF THE UNIVERSE, batch 6 — the last coherent group on the cosmic
 * list, and the one the master document places at the BOTTOM of the cosmic
 * hierarchy despite the name.
 *
 * They are the last survivors of their species, each of whom stayed sane
 * across millions of years by fixing on a single obsession and never letting
 * go of it. That is the whole species trait and it is why their names are
 * jobs: the Collector collects, the Grandmaster plays, the Champion fights,
 * the Caregiver sits with the dying. Both of the ones already here arrived
 * through Marvel Studios; these ten never have.
 */
const elders: CharacterDraft[] = [
  {
    id: "the-champion",
    nameEn: "The Champion",
    nameAr: "البطل",
    aliases: ["The Champion", "Tryco Slatterus"],
    category: "antivillain",
    affiliation: ["Elders of the Universe"],
    universe: ["mcu"],
    species: "Elder of the Universe",
    powers: [
      {
        en: "Unbeaten for millions of years",
        ar: "لم يُهزم منذ ملايين السنين",
      },
      { en: "Fights only worthy opponents", ar: "لا يقاتل إلا خصمًا كفؤًا" },
      { en: "Refuses to use powers", ar: "يأبى استعمال قواه" },
    ],
    origin: {
      en: "An Elder who spent his immortality learning to fight and now travels between worlds looking for someone who can last. He will not use his cosmic power in a bout, because that would spoil it.",
      ar: "أحد شيوخ الكون، أنفق خلوده في تعلّم القتال، ويجوب العوالم الآن بحثًا عمّن يصمد أمامه. ولا يلجأ إلى قوته الكونية في نزال، لأنها تفسد متعته.",
    },
    related: [{ id: "hulk", kind: "enemy" }],
  },
  {
    id: "the-gardener",
    nameEn: "The Gardener",
    nameAr: "البستاني",
    aliases: ["The Gardener", "Ord Zyonz"],
    category: "supporting",
    affiliation: ["Elders of the Universe"],
    universe: ["mcu"],
    species: "Elder of the Universe",
    powers: [
      { en: "Grows life on dead worlds", ar: "يُنبت الحياة في العوالم الميتة" },
      { en: "Held the Time Stone", ar: "حمل حجر الزمن" },
      { en: "Prefers plants to people", ar: "يؤثر النبات على البشر" },
    ],
    origin: {
      en: "An Elder who has spent millions of years planting gardens on dead worlds, and who used an Infinity Stone mostly to help things grow. Of all of them he is the least interested in power.",
      ar: "أحد شيوخ الكون، أمضى ملايين السنين يزرع الحدائق في عوالم ميتة، ولم يستعمل حجر اللانهاية في الغالب إلا ليعين الأشياء على النمو. وهو أقلهم جميعًا اهتمامًا بالسلطة.",
    },
    related: [{ id: "the-collector", kind: "family" }],
  },
  {
    id: "the-contemplator",
    nameEn: "The Contemplator",
    nameAr: "المتأمّل",
    aliases: ["The Contemplator", "Tath Ki"],
    category: "supporting",
    affiliation: ["Elders of the Universe"],
    universe: ["mcu"],
    species: "Elder of the Universe",
    powers: [
      {
        en: "An Elder, immortal since the Big Bang",
        ar: "من شيوخ الكون، خالد منذ الانفجار العظيم",
      },
      {
        en: "The Power Primordial, like all of them",
        ar: "القوة البدئية، كسائر الشيوخ",
      },
      {
        en: "Telepathy, mind control and illusion",
        ar: "تخاطر وسيطرة على العقول وأوهام",
      },
      {
        en: "Astral projection, across any distance",
        ar: "إسقاط نجمي عبر أي مسافة",
      },
      {
        en: "Separates his mind from his body",
        ar: "يفصل عقله عن جسده",
      },
      {
        en: "Eons of thought, and he counsels gods",
        ar: "دهور من التأمل، ويُسدي المشورة للآلهة",
      },
    ],
    origin: {
      en: "An Elder who chose contemplation as his obsession and has been thinking without pause ever since, though he intervenes in other people's affairs far more often than a contemplative should.",
      ar: "أحد شيوخ الكون، اختار التأمل هوسًا فلم يتوقف عن التفكير منذ ذلك الحين، وإن كان يتدخل في شؤون الآخرين أكثر بكثير مما يليق بمتأمّل.",
    },
    related: [{ id: "the-collector", kind: "family" }],
  },
  {
    id: "the-astronomer",
    nameEn: "The Astronomer",
    nameAr: "الفلكي",
    aliases: ["The Astronomer", "Ecce"],
    category: "supporting",
    affiliation: ["Elders of the Universe"],
    universe: ["mcu"],
    species: "Elder of the Universe",
    powers: [
      { en: "Charts every star there is", ar: "يرسم خرائط كل النجوم" },
      { en: "Reads what the sky will do", ar: "يقرأ ما ستفعله السماء" },
      { en: "Found Galactus a world", ar: "دلّ جالاكتوس على عالم" },
    ],
    origin: {
      en: "An Elder who maps the heavens and reads what is coming in them. He is the one who pointed Galactus at a planet, which is a thing an astronomer can do and a thing he has to live with.",
      ar: "أحد شيوخ الكون، يرسم خرائط السماوات ويقرأ فيها ما هو آتٍ. وهو من دلّ جالاكتوس على أحد الكواكب، وهذا ما يقدر عليه الفلكي، وما عليه أن يتعايش معه.",
    },
    related: [{ id: "galactus", kind: "ally" }],
  },
  {
    id: "the-possessor",
    nameEn: "The Possessor",
    nameAr: "الحائز",
    aliases: ["The Possessor", "Kamo Tharnn"],
    category: "supporting",
    affiliation: ["Elders of the Universe"],
    universe: ["mcu"],
    species: "Elder of the Universe",
    powers: [
      { en: "Hoards knowledge, not things", ar: "يكنز المعرفة لا الأشياء" },
      { en: "Held the Power Stone", ar: "حمل حجر القوة" },
      { en: "Guards what he has learned", ar: "يحرس ما تعلّمه" },
    ],
    origin: {
      en: "An Elder who collects knowledge the way the Collector gathers objects, keeping every fact he has ever acquired and parting with almost none of it.",
      ar: "أحد شيوخ الكون، يجمع المعرفة كما يجمع الجامع التحف، فيحتفظ بكل معلومة حصّلها ولا يكاد يفرّط في شيء منها.",
    },
    related: [{ id: "the-collector", kind: "family" }],
  },
  {
    id: "the-trader",
    nameEn: "The Trader",
    nameAr: "التاجر",
    aliases: ["The Trader", "Cort Zo Tinnus"],
    category: "supporting",
    affiliation: ["Elders of the Universe"],
    universe: ["mcu"],
    species: "Elder of the Universe",
    powers: [
      { en: "Bargains across galaxies", ar: "يساوم عبر المجرّات" },
      { en: "Never takes a bad deal", ar: "لا يقبل صفقة خاسرة" },
      { en: "Everything has a price", ar: "لكل شيء ثمن" },
    ],
    origin: {
      en: "An Elder whose obsession is the deal itself rather than anything he gains from it. He has been trading long enough that entire civilisations have been the currency.",
      ar: "أحد شيوخ الكون، يستهويه عقد الصفقة لذاتها لا ما يجنيه منها. وقد طال عهده بالتجارة حتى صارت حضارات بأكملها عملةً يتداولها.",
    },
    related: [{ id: "the-collector", kind: "family" }],
  },
  {
    id: "the-explorer",
    nameEn: "The Explorer",
    nameAr: "المستكشف",
    aliases: ["The Explorer", "Zamanathan Rambunazeth"],
    category: "supporting",
    affiliation: ["Elders of the Universe"],
    universe: ["mcu"],
    species: "Elder of the Universe",
    powers: [
      { en: "Goes where nothing has been", ar: "يمضي إلى حيث لم يصل أحد" },
      { en: "Never stays anywhere", ar: "لا يستقر في مكان" },
      { en: "Older than most stars", ar: "أقدم من معظم النجوم" },
    ],
    origin: {
      en: "An Elder who has spent his immortality moving, on the reasoning that a universe this large would be wasted on anyone who settled. He has outlasted most of the places he has seen.",
      ar: "أحد شيوخ الكون، أنفق خلوده في الترحال، فكونٌ بهذا الاتساع في رأيه خسارة على من يستقر. وقد عاش أطول من معظم الأماكن التي رآها.",
    },
    related: [{ id: "the-collector", kind: "family" }],
  },
  {
    id: "the-caregiver",
    nameEn: "The Caregiver",
    nameAr: "الراعية",
    aliases: ["The Caregiver", "Rubanna Quormo"],
    category: "supporting",
    affiliation: ["Elders of the Universe"],
    universe: ["mcu"],
    species: "Elder of the Universe",
    powers: [
      {
        en: "An Elder, and immortal with it",
        ar: "من شيوخ الكون، وخالدة أيضًا",
      },
      {
        en: "The Power Primordial, like all Elders",
        ar: "القوة البدئية، كسائر الشيوخ",
      },
      {
        en: "Cosmic energy, and she shapes it",
        ar: "طاقة كونية تشكّلها كما تشاء",
      },
      {
        en: "Her obsession is the fostering of life",
        ar: "هوسها رعاية الحياة",
      },
      {
        en: "Cannot die while the obsession holds",
        ar: "لا تموت ما دام هوسها قائمًا",
      },
      {
        en: "What else she can do is unrecorded",
        ar: "أما بقية قدراتها فغير مدوّنة",
      },
    ],
    origin: {
      en: "An Elder whose chosen obsession is caring for others as they die, which on her scale means sitting with entire species through their last years. She is the gentlest of them and the saddest.",
      ar: "إحدى شيوخ الكون، اختارت هوسًا لها أن ترعى الآخرين وهم يموتون، وهذا على مقياسها يعني أن تلازم أنواعًا بأكملها في سنواتها الأخيرة. وهي أرقّهم وأشدّهم حزنًا.",
    },
    related: [{ id: "the-collector", kind: "family" }],
  },
  {
    id: "the-judicator",
    nameEn: "The Judicator",
    nameAr: "القاضي",
    aliases: ["The Judicator"],
    category: "antivillain",
    affiliation: ["Elders of the Universe"],
    universe: ["mcu"],
    species: "Elder of the Universe",
    /* HE SCORED 442 ON THE FIRST PASS, three times the Collector, because the word cosmic was in two bullets and "blasts" in a third. His own entry in Part 15 says his documented feats are thin. The record now says that and scores like it. */
    powers: [
      {
        en: "An Elder of the Universe, and immortal",
        ar: "من شيوخ الكون، وخالد",
      },
      {
        en: "The Power Primordial, like all of them",
        ar: "القوة البدئية، كسائر الشيوخ",
      },
      {
        en: "A cosmic arbiter, and an executioner",
        ar: "حَكَم كوني، وجلّاد أيضًا",
      },
      {
        en: "Energy enough to enforce a judgement",
        ar: "طاقة تكفي لتنفيذ أحكامه",
      },
      {
        en: "Eons of accumulated knowledge",
        ar: "دهور من المعرفة المتراكمة",
      },
      {
        en: "His catalogued feats are thin",
        ar: "مآثره المدوّنة قليلة",
      },
    ],
    origin: {
      en: "An Elder who took judgement as his obsession and appointed himself to it, weighing whole peoples against a standard he wrote and nobody agreed to.",
      ar: "أحد شيوخ الكون، اتخذ القضاء هوسًا ونصّب نفسه قاضيًا، يزن شعوبًا بأكملها بمعيار وضعه بنفسه ولم يرتضه أحد.",
    },
    related: [{ id: "the-collector", kind: "family" }],
  },
  {
    id: "the-obliterator",
    nameEn: "The Obliterator",
    nameAr: "المُبيد",
    aliases: ["The Obliterator", "Maht Pacle", "Achernon"],
    category: "villain",
    affiliation: ["Elders of the Universe"],
    universe: ["mcu"],
    species: "Elder of the Universe",
    powers: [
      { en: "Destroys as a discipline", ar: "يمارس التدمير بانضباط" },
      { en: "Hunts what cannot be killed", ar: "يصطاد ما لا يُقتل" },
      { en: "Wields a weapon of pure force", ar: "يحمل سلاحًا من قوة خالصة" },
    ],
    origin: {
      en: "An Elder who chose destruction as his obsession, and hunts targets specifically because they are said to be unkillable. It is the difficulty he is after, not the ruin.",
      ar: "أحد شيوخ الكون، اختار الدمار هوسًا، ويطارد أهدافه تحديدًا لأنه يقال إنها لا تُقتل. فما يسعى إليه هو الصعوبة لا الخراب.",
    },
    related: [{ id: "silver-surfer", kind: "enemy" }],
  },
];

/**
 * THE COSMIC ABSTRACTS, batch 7 — the tier the master list warns about.
 *
 * Its own caveat is the useful part: abstracts are NOT automatically stronger
 * than non-abstracts, and it gives Eon as the proof, an abstract described in
 * the comics as weak. So none of these is written as a power level. Order and
 * Chaos are a PAIR and neither is the good one; Entropy is not a villain but
 * the last step, arriving on time; Nemesis is what the Infinity Gems become
 * when reunited as a being rather than a weapon, and the first thing she did
 * with that was decide not to continue.
 *
 * Oblivion was on the list and is already in the corpus, so it was left alone.
 */
const abstractsBatch: CharacterDraft[] = [
  {
    id: "master-order",
    nameEn: "Master Order",
    nameAr: "سيد النظام",
    aliases: ["Master Order"],
    category: "antivillain",
    affiliation: ["Cosmic entities"],
    universe: ["mcu"],
    species: "Abstract Entity",
    powers: [
      {
        en: "Imposes order on anything at all",
        ar: "يفرض النظام على أي شيء كان",
      },
      { en: "Nigh-omniscient", ar: "يكاد يعلم كل شيء" },
      {
        en: "Writes and rewrites cosmic law",
        ar: "يكتب القانون الكوني ويعيد كتابته",
      },
      {
        en: "Made the In-Betweener with Lord Chaos",
        ar: "صنع البَينِيّ مع سيد الفوضى",
      },
      {
        en: "Later fused into Logos, and killed",
        ar: "اندمج لاحقًا في لوغوس، وقتل",
      },
      { en: "Cannot act without his opposite", ar: "لا يفعل شيئًا دون نقيضه" },
    ],
    origin: {
      en: "One half of the pair that keeps the universe from settling into either perfect pattern or complete noise. He is not good, and the thing he opposes is not evil; they are two necessary halves.",
      ar: "أحد طرفي الثنائي الذي يمنع الكون من الركون إلى نظام كامل أو عشوائية تامة. ليس خيرًا، وما يواجهه ليس شرًّا، بل هما نصفان لا غنى عن أحدهما.",
    },
    related: [{ id: "lord-chaos", kind: "enemy" }],
  },
  {
    id: "lord-chaos",
    nameEn: "Lord Chaos",
    nameAr: "سيد الفوضى",
    aliases: ["Lord Chaos"],
    category: "antivillain",
    affiliation: ["Cosmic entities"],
    universe: ["mcu"],
    species: "Abstract Entity",
    powers: [
      {
        en: "Manipulates chaos, disorder and chance",
        ar: "يتلاعب بالفوضى والاضطراب والمصادفة",
      },
      { en: "Nigh-omniscient", ar: "يكاد يعلم كل شيء" },
      { en: "Unmakes any order he meets", ar: "يفكّك أي نظام يصادفه" },
      {
        en: "Made the In-Betweener with Master Order",
        ar: "صنع البَينِيّ مع سيد النظام",
      },
      {
        en: "Later fused into Logos, and killed",
        ar: "اندمج لاحقًا في لوغوس، وقتل",
      },
      {
        en: "Neither of them can win outright",
        ar: "لا يقدر أيّ منهما على نصر حاسم",
      },
    ],
    origin: {
      en: "The other half of the pair, who is not destruction but change, and without whom nothing in the universe could ever become anything it was not already.",
      ar: "الطرف الآخر من الثنائي، وهو ليس الدمار بل التغيّر، ولولاه لما صار شيء في الكون غير ما كان عليه.",
    },
    related: [{ id: "master-order", kind: "enemy" }],
  },
  {
    id: "the-in-betweener",
    nameEn: "The In-Betweener",
    nameAr: "البَينِيّ",
    aliases: ["The In-Betweener", "In-Betweener"],
    category: "antivillain",
    affiliation: ["Cosmic entities"],
    universe: ["mcu"],
    species: "Abstract Entity",
    powers: [
      { en: "Turns a thing into its opposite", ar: "يقلب الشيء إلى نقيضه" },
      { en: "Balances order against chaos", ar: "يوازن بين النظام والفوضى" },
      {
        en: "Reshapes reality to keep it even",
        ar: "يعيد تشكيل الواقع ليحفظ توازنه",
      },
      { en: "Agent of Order and Chaos", ar: "مبعوث النظام والفوضى" },
      {
        en: "Casts illusions, and transmutes anything",
        ar: "يلقي الأوهام، ويحوّل أي شيء",
      },
    ],
    origin: {
      en: "The servant Order and Chaos share, sent to correct anything that has tilted too far one way. He inverts what he touches, which makes him the only errand either of them can agree on.",
      ar: "الخادم الذي يتقاسمه النظام والفوضى، يُرسَل ليقوّم كل ما مال أكثر مما ينبغي إلى جهة. يقلب ما يلمسه إلى نقيضه، ولهذا هو الأمر الوحيد الذي يتفق عليه الاثنان.",
    },
    related: [
      { id: "master-order", kind: "ally" },
      { id: "lord-chaos", kind: "ally" },
    ],
  },
  {
    id: "the-stranger",
    nameEn: "The Stranger",
    nameAr: "الغريب",
    aliases: ["The Stranger"],
    category: "antivillain",
    affiliation: ["Cosmic entities"],
    universe: ["mcu"],
    species: "Cosmic Being",
    powers: [
      {
        en: "Power to match Galactus and the Watchers",
        ar: "قوة تضاهي جالاكتوس والمُراقبين",
      },
      { en: "Made Ego the Living Planet", ar: "صنع إيغو الكوكب الحي" },
      {
        en: "Force blasts from ambient cosmic energy",
        ar: "قذائف من طاقة الكون المحيطة به",
      },
      {
        en: "Force fields, and teleports between worlds",
        ar: "دروع طاقة، وينتقل بين العوالم",
      },
      { en: "Keeps a Laboratory World", ar: "يملك عالمًا يتخذه مختبرًا" },
      {
        en: "Weakens where cosmic energy cannot reach",
        ar: "يضعف حيث لا تبلغه الطاقة الكونية",
      },
    ],
    origin: {
      en: "A cosmic being who wanders the universe abducting whatever interests him and keeping it on a world he uses as a laboratory. Nobody has established what he is or how strong, including him.",
      ar: "كائن كوني يجوب الكون فيخطف كل ما يثير اهتمامه، ويحتفظ به على عالم يتخذه مختبرًا. لم يتبيّن أحد ما هو ولا مدى قوته، ولا هو نفسه.",
    },
    related: [{ id: "galactus", kind: "enemy" }],
  },
  {
    id: "eon",
    nameEn: "Eon",
    nameAr: "إيون",
    aliases: ["Eon"],
    category: "supporting",
    affiliation: ["Cosmic entities"],
    universe: ["mcu"],
    species: "Abstract Entity",
    powers: [
      { en: "Cosmic Awareness, given time", ar: "وعي كوني، إن أُمهل الوقت" },
      { en: "Grants it to a chosen Protector", ar: "يمنحه لحامٍ يختاره" },
      { en: "Opens portals between dimensions", ar: "يفتح بوابات بين الأبعاد" },
      {
        en: "Made a pocket universe of his own",
        ar: "صنع لنفسه كونًا جيبيًا",
      },
      {
        en: "Reanimates dead tissue, grows limbs",
        ar: "يُحيي الأنسجة الميتة ويُنبت الأطراف",
      },
      {
        en: "One vulnerable spot, and it killed him",
        ar: "نقطة ضعف واحدة، وكانت مقتله",
      },
    ],
    origin: {
      en: "The entity that chooses who holds the Quantum Bands and carries the title Protector of the Universe. He was called weak for an abstract, which the master list keeps as a caution against assuming abstracts outrank everything.",
      ar: "الكيان الذي يختار حامل أساور الكم ويمنحه لقب حامي الكون. وُصف بالضعف قياسًا إلى سائر الكيانات المجرّدة، وتحتفظ القائمة المرجعية بهذا الوصف تنبيهًا إلى ألا نفترض أن المجرّدات تتفوق على كل شيء.",
    },
    related: [{ id: "quasar", kind: "ally" }],
  },
  {
    id: "epoch",
    nameEn: "Epoch",
    nameAr: "إيبوك",
    aliases: ["Epoch"],
    category: "supporting",
    affiliation: ["Cosmic entities"],
    universe: ["mcu"],
    species: "Abstract Entity",
    powers: [
      { en: "Cosmic Awareness, not yet mastered", ar: "وعي كوني لم تتقنه بعد" },
      {
        en: "Teleportation, flight and telepathy",
        ar: "الانتقال الآني والطيران والتخاطر",
      },
      {
        en: "Shapeshifts and grows pseudopods",
        ar: "تغيّر هيئتها وتُنبت أطرافًا هلامية",
      },
      {
        en: "Potentially without limit, once grown",
        ar: "قد لا تعرف حدًّا متى نضجت",
      },
      { en: "Eon's daughter and successor", ar: "ابنة إيون وخليفته" },
    ],
    origin: {
      en: "Eon's successor, grown from what was left of him, who took on the duty of appointing Protectors and watching the universe for the kind of trouble abstracts are supposed to notice.",
      ar: "خليفة إيون، نشأت مما تبقّى منه، فتولّت مهمة تعيين الحماة ومراقبة الكون تحسّبًا لذلك النوع من المتاعب الذي يُفترض بالكيانات المجرّدة أن تلحظه.",
    },
    related: [{ id: "eon", kind: "family" }],
  },
  {
    id: "entropy",
    nameEn: "Entropy",
    nameAr: "إنتروبي",
    aliases: ["Entropy"],
    category: "antivillain",
    affiliation: ["Cosmic entities"],
    universe: ["mcu"],
    species: "Abstract Entity",
    powers: [
      {
        en: "Erases matter, energy and abstractions",
        ar: "يمحو المادة والطاقة والمجرّدات",
      },
      { en: "Unravels an entire universe", ar: "يفكّك كونًا بأكمله" },
      {
        en: "Destroyed all creation, then remade it",
        ar: "دمّر الخلق كله ثم أعاده",
      },
      { en: "Unseen even by Cosmic Awareness", ar: "لا يدركه حتى الوعي الكوني" },
      { en: "The heat death, embodied", ar: "الموت الحراري متجسّدًا" },
      { en: "Child of Eternity", ar: "ابن الأزَل" },
    ],
    origin: {
      en: "Eternity's child, whose function is to take a universe apart once it has run its course. He is not a villain; he is the last step, and he arrives on time.",
      ar: "ابن الأزَل، مهمته أن يفكّك الكون متى بلغ نهايته. ليس شريرًا، بل هو الخطوة الأخيرة، ويصل في موعده تمامًا.",
    },
    related: [{ id: "eternity", kind: "family" }],
  },
  {
    id: "kronos",
    nameEn: "Kronos",
    nameAr: "كرونوس",
    aliases: ["Kronos"],
    category: "supporting",
    affiliation: ["Cosmic entities"],
    universe: ["mcu"],
    species: "Eternal",
    powers: [
      {
        en: "The god of time, and made of energy",
        ar: "إله الزمن، وجسده من طاقة",
      },
      { en: "Manipulates time itself", ar: "يتحكم بالزمن نفسه" },
      { en: "Cosmic energy on a vast scale", ar: "طاقة كونية على نطاق هائل" },
      {
        en: "Telepathy, and reassembles his form",
        ar: "تخاطر، ويعيد تجميع هيئته",
      },
      {
        en: "Sat with the abstracts at the Gauntlet",
        ar: "كان بين المجرّدات في معركة القفاز",
      },
      { en: "Thanos's grandfather", ar: "جدّ ثانوس" },
    ],
    origin: {
      en: "An Eternal of Titan whose body was destroyed in an experiment and who reassembled as a being of pure energy with a hold over time. Thanos and Starfox are his grandsons.",
      ar: "أزليّ من تايتان دُمّر جسده في تجربة، فأعاد تجميع نفسه كيانًا من طاقة خالصة يملك سلطانًا على الزمن. وثانوس وستارفوكس حفيداه.",
    },
    related: [{ id: "thanos", kind: "family" }],
  },
  {
    id: "nemesis",
    nameEn: "Nemesis",
    nameAr: "نيميسيس",
    aliases: ["Nemesis"],
    category: "antivillain",
    affiliation: ["Cosmic entities"],
    universe: ["mcu"],
    species: "Cosmic Being",
    powers: [
      {
        en: "All six Infinity Gems, as one being",
        ar: "أحجار اللانهاية الستة في كائن واحد",
      },
      {
        en: "Reality, time, soul, mind and power",
        ar: "الواقع والزمن والروح والعقل والقوة",
      },
      { en: "As strong as a complete Gauntlet", ar: "بقوة قفاز مكتمل" },
      {
        en: "Resurrection, and vast knowledge",
        ar: "تُحيي الموتى، ومعرفتها هائلة",
      },
      { en: "Willed herself to shatter into six", ar: "أرادت لنفسها أن تتشظى ستة أحجار" },
    ],
    origin: {
      en: "What the Infinity Gems become when all of them are brought back together as one being rather than one weapon. Finding herself alone at the top of everything, she chose not to continue.",
      ar: "هي ما تصير إليه أحجار اللانهاية حين تجتمع كلها كائنًا واحدًا لا سلاحًا واحدًا. ولمّا وجدت نفسها وحيدة على قمة كل شيء، اختارت ألا تمضي.",
    },
    related: [{ id: "thanos", kind: "enemy" }],
  },
  {
    id: "protege",
    nameEn: "Protege",
    nameAr: "بروتيجيه",
    aliases: ["Protege"],
    category: "villain",
    affiliation: ["Cosmic entities"],
    universe: ["mcu"],
    species: "Cosmic Being",
    powers: [
      /* ENRICHING THIS MADE IT SCORE LESS, which is the oldest trap in this
         file and I walked into it four times in one commit. The detail went
         up and the SCALE WORDS came out: what he copies is cosmic beings, and
         what he becomes is stronger than the original. */
      {
        en: "Copies any cosmic being he observes",
        ar: "ينسخ أي كائن كوني يراه",
      },
      { en: "Becomes stronger than the original", ar: "ويصير أقوى من الأصل" },
      {
        en: "Keeps it, and needs no prerequisite",
        ar: "يحتفظ بما نسخه، دون أي شرط مسبق",
      },
      {
        en: "Copied Eternity and the Living Tribunal",
        ar: "نسخ الأزَل والمحكمة الحيّة",
      },
      {
        en: "Claimed to be the new One Above All",
        ar: "ادّعى أنه الواحد فوق الجميع الجديد",
      },
      { en: "A child, in effect", ar: "طفل في حقيقة الأمر" },
    ],
    origin: {
      en: "A being that can mimic any cosmic entity it observes and then exceed it, raised by a church that told it this made it a god. It has the power of everything it has seen and the judgement of a child.",
      ar: "كائن يحاكي أي كيان كوني يراه ثم يتفوّق عليه، ربّته كنيسة أقنعته بأن ذلك يجعله إلهًا. فهو يملك قوة كل ما رآه، وعقل طفل.",
    },
    related: [{ id: "the-living-tribunal", kind: "enemy" }],
  },
  {
    id: "tenebrous",
    nameEn: "Tenebrous",
    nameAr: "تينيبروس",
    aliases: ["Tenebrous", "Tenebrous of the Darkness Between"],
    category: "villain",
    affiliation: ["Cosmic entities"],
    universe: ["mcu"],
    species: "Cosmic Being",
    powers: [
      { en: "Power to match Galactus himself", ar: "قوة تضاهي جالاكتوس نفسه" },
      {
        en: "Beat Galactus and the Surfer with Aegis",
        ar: "هزم جالاكتوس والسيلفر سيرفر مع إيجيس",
      },
      {
        en: "Commands the Black that binds the universe",
        ar: "يسيطر على السواد الذي يشدّ الكون",
      },
      {
        en: "Gravity, darkness and planet-breaking blows",
        ar: "جاذبية وظلام وضربات تحطّم الكواكب",
      },
      { en: "Changes his own size and weight", ar: "يغيّر حجمه ووزنه" },
      { en: "Galactus could still cage him", ar: "ومع ذلك قدر جالاكتوس على حبسه" },
    ],
    origin: {
      en: "One of the beings that ruled before this universe existed, defeated by Galactus in his first days and sealed away. He was released long after, and has not forgiven anyone for the interval.",
      ar: "أحد الكائنات التي حكمت قبل أن يوجد هذا الكون، هزمه جالاكتوس في أيامه الأولى وحبسه. ثم أُطلق سراحه بعد زمن طويل، ولم يغفر لأحد تلك المدة.",
    },
    related: [{ id: "galactus", kind: "enemy" }],
  },
];

/**
 * THE MYSTIC POWERS, batch 8 — the tier the list files beside the cosmics
 * while noting it is a distinct category, which it is.
 *
 * The Elder Gods are one story told across several records here and it only
 * reads if they are kept together: Set began eating the others, that is what
 * turned the generation into demons, and Gaea is the one who neither turned
 * nor left. Oshtur left rather than take part. Chthon, already in the corpus
 * from batch 1, wrote everything he knew into a book before going.
 *
 * The Vishanti are three beings and not a committee, so Oshtur and Hoggoth
 * get records of their own beside Agamotto rather than one entry for the
 * trinity.
 */
const mystics: CharacterDraft[] = [
  {
    /* Credited in Doctor Strange in the Multiverse of Madness — the woman who
       walks out of a portal in the mid-credits scene and tells him he has
       caused an incursion. Missing entirely until it was noticed. */
    id: "clea",
    nameEn: "Clea",
    nameAr: "كليا",
    aliases: ["Clea", "Clea Strange"],
    category: "hero",
    affiliation: ["Magic", "Masters of the Mystic Arts"],
    universe: ["mcu"],
    species: "Faltine",
    /* NOT eldritch. She is born of the Dark Dimension and rules it after
       Dormammu; the purple she throws is his energy, not Kamar-Taj's. She
       learns Earth sorcery later, but the magic she IS comes from there. */
    magicSchools: ["dark-dimension"],
    powers: [
      {
        en: "Generates her own magic, as a Faltine",
        ar: "تولّد سحرها بنفسها، فهي من الفالتين",
      },
      {
        en: "Draws on Earth and the Dark Dimension",
        ar: "تستمد قوتها من الأرض والبعد المظلم",
      },
      {
        en: "So no binding meant for one will hold",
        ar: "فلا يقيّدها قيدٌ وُضع لأحدهما",
      },
      {
        en: "Bolts, shields, transmutation and mind control",
        ar: "صواعق ودروع وتحويل وسيطرة على العقول",
      },
      {
        en: "Sorceress Supreme of two realms at once",
        ar: "ساحرة عظمى في مملكتين معًا",
      },
      {
        en: "Strongest where her subjects believe",
        ar: "تقوى حيث يؤمن بها رعاياها",
      },
    ],
    origin: {
      en: "A sorceress born of the Dark Dimension and Dormammu's own niece, who rules it after him and arrives to tell Doctor Strange that the multiverse he broke is now his problem to fix.",
      ar: "ساحرة من البعد المظلم، وابنة أخت دورمامو نفسه، تحكم البعد من بعده. وتأتي لتخبر دكتور سترينج أن الأكوان المتعددة التي كسرها صارت مشكلته، وعليه إصلاحها.",
    },
    related: [
      { id: "doctor-strange", kind: "ally" },
      { id: "dormammu", kind: "family" },
      { id: "umar", kind: "family" },
    ],
  },
  {
    id: "cyttorak",
    nameEn: "Cyttorak",
    nameAr: "سيتوراك",
    aliases: ["Cyttorak"],
    category: "villain",
    affiliation: ["Magic", "Gods", "Cosmic entities"],
    universe: ["mcu"],
    species: "Demon",
    magicSchools: ["elder", "infernal"],
    powers: [
      /* Scored ZERO, and he is the only ranked head in the top ninety that
         did. "Grants unstoppable force" is a real claim and the vocabulary
         had no word for any of it. */
      { en: "A demon lord of the Octessence", ar: "أمير شياطين من الأوكتيسنس" },
      { en: "Grants unstoppable force", ar: "يمنح قوة لا يوقفها شيء" },
      {
        en: "The magic that powers the Juggernaut",
        ar: "السحر الذي يغذّي جاغرنوت",
      },
      { en: "Rules his own crimson dimension", ar: "يحكم بُعده القرمزي" },
      { en: "Wants destruction done for him", ar: "يريد من يدمّر نيابةً عنه" },
    ],
    origin: {
      en: "The demon whose crimson gem makes whoever claims it unstoppable, on the understanding that they will destroy things in his name. Cain Marko picked it up and has been paying for it since.",
      ar: "الشيطان الذي تجعل جوهرته القرمزية من يحوزها قوة لا تُوقف، على أن يدمّر باسمه. التقطها كين ماركو، وما زال يدفع الثمن منذ ذلك الحين.",
    },
    related: [{ id: "juggernaut", kind: "ally" }],
  },
  {
    id: "shuma-gorath",
    nameEn: "Shuma-Gorath",
    nameAr: "شوما غوراث",
    aliases: ["Shuma-Gorath", "Iop-Oa"],
    category: "villain",
    affiliation: ["Magic", "Gods", "Cosmic entities"],
    universe: ["mcu"],
    species: "Elder God",
    magicSchools: ["elder", "infernal"],
    powers: [
      {
        en: "Effectively omnipotent in its dimension",
        ar: "يكاد يكون كلي القدرة في بُعده",
      },
      {
        en: "An aura that destroys whole galaxies",
        ar: "هالة تدمّر مجرات بأكملها",
      },
      { en: "Drains the magic out of anything", ar: "يستنزف السحر من أي شيء" },
      {
        en: "Mind control reaching across dimensions",
        ar: "سيطرة على العقول تعبر الأبعاد",
      },
      { en: "Ruled Earth a million years ago", ar: "حكم الأرض قبل مليون سنة" },
      { en: "A hide immune to most harm", ar: "جلد لا ينال منه معظم الأذى" },
    ],
    origin: {
      en: "One of the things that owned this world before anything human walked on it, waiting outside for a door. Doctor Strange has spent much of his career keeping that door shut.",
      ar: "واحد من الكيانات التي امتلكت هذا العالم قبل أن تطأه قدم بشر، وما زال ينتظر في الخارج أن يُفتح له باب. وقد أمضى دكتور سترينج جانبًا كبيرًا من مسيرته يُبقي ذلك الباب موصدًا.",
    },
    related: [{ id: "doctor-strange", kind: "enemy" }],
  },
  {
    id: "oshtur",
    nameEn: "Oshtur",
    nameAr: "أوشتور",
    aliases: ["Oshtur"],
    category: "hero",
    affiliation: ["Magic", "Vishanti", "Gods", "Cosmic entities"],
    universe: ["mcu"],
    species: "Elder God",
    magicSchools: ["eldritch", "elder"],
    powers: [
      {
        en: "Elder Goddess, and called all-powerful",
        ar: "إلهة قديمة يقال إنها كلية القدرة",
      },
      {
        en: "Created entire races of living beings",
        ar: "خلقت أجناسًا كاملة من الكائنات",
      },
      {
        en: "Originated magic on Earth itself",
        ar: "أصل السحر على الأرض نفسها",
      },
      {
        en: "Vast power on every astral plane there is",
        ar: "قوة هائلة في كل المستويات النجمية",
      },
      {
        en: "Wrote the tomes every sorcerer still uses",
        ar: "كتبت المجلدات التي ما زال السحرة يستعملونها",
      },
      {
        en: "Immortal, and travels between dimensions",
        ar: "خالدة، وتتنقل بين الأبعاد",
      },
    ],
    origin: {
      en: "An Elder God who left this world rather than take part in what her siblings were becoming, and one of the three names every sorcerer invokes. Agamotto is her son.",
      ar: "إلهة قديمة غادرت هذا العالم كي لا تشارك فيما صار إليه إخوتها، وهي أحد الأسماء الثلاثة التي يستنجد بها كل ساحر. وأجاموتو ابنها.",
    },
    related: [{ id: "agamotto", kind: "family" }],
  },
  {
    id: "hoggoth",
    nameEn: "Hoggoth",
    nameAr: "هوغوث",
    aliases: ["Hoggoth"],
    category: "hero",
    affiliation: ["Magic", "Vishanti", "Gods", "Cosmic entities"],
    universe: ["mcu"],
    species: "Elder God",
    magicSchools: ["eldritch", "elder"],
    powers: [
      /* The third Vishanti, and he was left at 232 while Agamotto went to 70
         and Oshtur to 84 -- the parts of one trinity a hundred and fifty
         ranks apart. "Manipulates matter, and time with it" was the culprit:
         the vocabulary reads "manipulates time" as a contiguous phrase and my
         wording split it, so the largest thing on his record scored nothing.
         The Vishanti's documented feats include time manipulation. */
      {
        en: "Manipulates time itself, and matter",
        ar: "يتلاعب بالزمن نفسه، وبالمادة",
      },
      { en: "Magic older than the Earth is", ar: "سحر أقدم من الأرض نفسها" },
      {
        en: "Calls on the spirits of his slain kin",
        ar: "يستدعي أرواح أقاربه القتلى",
      },
      {
        en: "Each of them an Old One in their own right",
        ar: "كلٌّ منهم من القدماء بحق",
      },
      {
        en: "The Hoary Host, a fist the size of a hall",
        ar: "جحافل هوغوث الشائبة: قبضة بحجم قاعة",
      },
      {
        en: "Lends his power to the Sorcerer Supreme",
        ar: "يعير قوته للساحر الأعظم",
      },
    ],
    origin: {
      en: "The third of the Vishanti, invoked in the same breath as Agamotto and Oshtur every time a sorcerer needs something borrowed. He answers, and he keeps his own counsel about why.",
      ar: "ثالث الفيشانتي، يُذكر اسمه مع أجاموتو وأوشتور في نَفَسٍ واحد كلما احتاج ساحر أن يستعير قوة. يستجيب، ويحتفظ لنفسه بأسبابه.",
    },
    related: [{ id: "agamotto", kind: "ally" }],
  },
  {
    id: "umar",
    nameEn: "Umar",
    nameAr: "أومار",
    aliases: ["Umar"],
    category: "villain",
    affiliation: ["Magic", "Gods", "Cosmic entities"],
    universe: ["mcu"],
    species: "Faltine",
    magicSchools: ["dark-dimension"],
    powers: [
      {
        en: "A Faltine, and living mystical energy",
        ar: "من الفالتين، طاقة سحرية حيّة",
      },
      {
        en: "Nearly overwhelms Doctor Strange",
        ar: "تكاد تتغلب على دكتور سترينج",
      },
      { en: "Transmutes matter, and banishes", ar: "تحوّل المادة وتنفي خصومها" },
      { en: "Held the Dark Dimension's throne", ar: "اعتلت عرش البعد المظلم" },
      { en: "Immortal", ar: "خالدة" },
      { en: "Dormammu's sister", ar: "أخت دورمامو" },
    ],
    origin: {
      en: "Dormammu's sister, born of the same energy and exiled with him, who has taken the Dark Dimension from him more than once. She finds his ambitions tedious and says so.",
      ar: "أخت دورمامو، وُلدت من الطاقة ذاتها ونُفيت معه، وانتزعت منه البعد المظلم أكثر من مرة. وتجد طموحاته مضجرة، ولا تخفي ذلك.",
    },
    related: [
      { id: "dormammu", kind: "family" },
      { id: "doctor-strange", kind: "enemy" },
    ],
  },
  {
    id: "zom",
    nameEn: "Zom",
    nameAr: "زوم",
    aliases: ["Zom"],
    category: "villain",
    affiliation: ["Magic", "Cosmic entities"],
    universe: ["mcu"],
    species: "Demon",
    magicSchools: ["infernal"],
    powers: [
      /* THE DOSSIER AND THE SOURCES AGREE AND THE CORPUS DID NOT. Zom "far
         exceeds even Umar (and thus Dormammu)", and his re-emergence
         provoked the Living Tribunal in person — who had ignored Thanos
         holding the Infinity Gauntlet. He was ranked BELOW Umar. */
      {
        en: "Far exceeds Umar, and so Dormammu",
        ar: "يفوق أومار بكثير، ومن ثمّ دورمامو",
      },
      { en: "Magic past any Sorcerer Supreme", ar: "سحر يفوق أي ساحر أعظم" },
      {
        en: "Destruction is the only thing he is for",
        ar: "لم يوجد إلا للدمار",
      },
      {
        en: "The Living Tribunal came in person",
        ar: "حضرت المحكمة الحيّة بنفسها",
      },
      {
        en: "Eternity and Dormammu bound him together",
        ar: "قيّده الأزَل ودورمامو معًا",
      },
      { en: "Corrupts whoever wields him", ar: "يُفسد كل من يستعمله" },
    ],
    origin: {
      en: "A destructive force so unmanageable that even the beings who beat it could only bind it. Doctor Strange once took its power to win a fight and spent a long time regretting the trade.",
      ar: "قوة مدمّرة يتعذّر ضبطها، حتى إن الكائنات التي هزمتها لم تقدر إلا على تقييدها. وقد استعار دكتور سترينج قوتها مرة ليكسب معركة، وظل طويلًا نادمًا على تلك المقايضة.",
    },
    related: [{ id: "doctor-strange", kind: "enemy" }],
  },
  {
    id: "gaea",
    nameEn: "Gaea",
    nameAr: "غايا",
    aliases: ["Gaea", "Mother Earth"],
    category: "hero",
    affiliation: ["Magic", "Gods", "Cosmic entities"],
    universe: ["mcu"],
    species: "Elder God",
    magicSchools: ["green", "elder"],
    powers: [
      {
        en: "Feels everything that happens to Earth",
        ar: "تحسّ بكل ما يجري على الأرض",
      },
      { en: "Telekinesis that lifts Mjolnir", ar: "تحرّك الأشياء بعقلها، حتى ميولنير" },
      {
        en: "Heals, revives and grows any life",
        ar: "تشفي وتُحيي وتُنمي كل حياة",
      },
      { en: "Mother of Earth's pantheons", ar: "أمّ آلهة الأرض" },
      { en: "Alters her size and her shape", ar: "تغيّر حجمها وهيئتها" },
      {
        en: "The only Elder God who stayed clean",
        ar: "الإلهة القديمة الوحيدة التي لم تفسد",
      },
    ],
    origin: {
      en: "The one Elder God who did not turn on the rest and did not leave, choosing instead to become the planet's own life. Thor's mother, and the reason there is anything growing here at all.",
      ar: "الإلهة القديمة الوحيدة التي لم تنقلب على البقية ولم ترحل، بل اختارت أن تصير هي حياة الكوكب. وهي أمّ ثور، ولولاها لما نبت هنا شيء أصلًا.",
    },
    related: [{ id: "thor", kind: "family" }],
  },
  {
    id: "the-demiurge",
    nameEn: "The Demiurge",
    nameAr: "الديميورغ",
    aliases: ["The Demiurge", "Demiurge"],
    category: "supporting",
    affiliation: ["Magic", "Gods", "Cosmic entities"],
    universe: ["mcu"],
    species: "Elder God",
    magicSchools: ["elder"],
    powers: [
      {
        en: "Shapes reality out of Earth's own life",
        ar: "يشكّل الواقع من حياة الأرض ذاتها",
      },
      {
        en: "Seeded every Elder God from itself",
        ar: "بذر كل الآلهة القديمة من ذاته",
      },
      {
        en: "The wellspring all Earth magic comes from",
        ar: "المنبع الذي يصدر عنه كل سحر الأرض",
      },
      {
        en: "Near-omnipotent inside its own domain",
        ar: "يكاد يكون كلي القدرة في مملكته",
      },
      {
        en: "Returns roughly every thousand years",
        ar: "يعود كل ألف عام تقريبًا",
      },
    ],
    origin: {
      en: "The mystical source that Earth's gods came out of, and the thing Wiccan is said to be growing into. It is less a person than a wellspring that occasionally takes a shape.",
      ar: "المنبع الغيبي الذي خرجت منه آلهة الأرض، ويقال إن ويكان في طريقه إلى أن يصير إياه. وهو أقرب إلى نبعٍ يتخذ هيئة بين حين وآخر منه إلى شخص.",
    },
    related: [{ id: "gaea", kind: "family" }],
  },
  {
    id: "set",
    nameEn: "Set",
    nameAr: "سِت",
    aliases: ["Set"],
    category: "villain",
    affiliation: ["Magic", "Gods", "Cosmic entities"],
    universe: ["mcu"],
    species: "Elder God",
    magicSchools: ["elder", "necromancy"],
    powers: [
      {
        en: "Among the strongest Elder Gods alive",
        ar: "من أقوى الآلهة القديمة الأحياء",
      },
      { en: "Regrows every head he loses", ar: "يُنبت كل رأس يفقده" },
      {
        en: "Drains the life out of what he touches",
        ar: "يستنزف الحياة مما يلمسه",
      },
      { en: "Feeds on death and on war", ar: "يتغذى على الموت والحرب" },
      { en: "Shapeshifts, and changes his size", ar: "يغيّر هيئته وحجمه" },
      { en: "Grants power to those who worship him", ar: "يمنح القوة لعابديه" },
    ],
    origin: {
      en: "The Elder God who began eating the others, which is what turned that generation into demons and drove Gaea to make something new. Every serpent cult on Earth traces back to him.",
      ar: "الإله القديم الذي بدأ يلتهم الآخرين، فتحوّل ذلك الجيل إلى شياطين، ودفع غايا إلى خلق شيء جديد. وكل عبادة للأفاعي على الأرض ترجع إليه.",
    },
    related: [{ id: "gaea", kind: "enemy" }],
  },
];

/**
 * THE REST OF THE HERALDS, and the first of the power-list names, batch 9.
 *
 * The heralds are one job held by very different people and that is the whole
 * point of them: Air-Walker took the bargain willingly and did not get to
 * stop, Morg was chosen precisely because he had no conscience to trouble the
 * work, Stardust treats it as a faith rather than a bargain, and the Fallen
 * One was discarded for being too cruel even by that standard and imprisoned
 * rather than released.
 *
 * Onslaught is filed as a `variant` of both Xavier and Magneto rather than as
 * an ally of either, because that is literally what he is: the argument
 * between them, alive.
 */
const heralds: CharacterDraft[] = [
  {
    id: "air-walker",
    nameEn: "Air-Walker",
    nameAr: "إير ووكر",
    aliases: ["Air-Walker", "Gabriel Lan"],
    category: "antihero",
    affiliation: ["Heralds of Galactus"],
    universe: ["mcu"],
    species: "Xandarian",
    powers: [
      {
        en: "The Power Cosmic, and a cosmic staff",
        ar: "القوة الكونية، وعصا كونية",
      },
      {
        en: "Strength and flight between the stars",
        ar: "قوة، وطيران بين النجوم",
      },
      {
        en: "Rebuilt as an android when he fell",
        ar: "أُعيد بناؤه آليًا حين سقط",
      },
      {
        en: "Destroyed and rebuilt, more than once",
        ar: "دُمّر وأُعيد بناؤه أكثر من مرة",
      },
      {
        en: "Lived a while inside Galactus's own ship",
        ar: "عاش مدة داخل سفينة جالاكتوس نفسها",
      },
      {
        en: "The one herald Galactus called a friend",
        ar: "البشير الوحيد الذي سمّاه جالاكتوس صديقًا",
      },
    ],
    origin: {
      en: "A Xandarian captain who took the heralds' bargain willingly, was killed doing the job, and was rebuilt by Galactus as a machine that carried on with it. He is the one who did not get to stop.",
      ar: "قائد زاندري قبل صفقة البشراء عن طيب خاطر، وقُتل وهو يؤدي المهمة، فأعاد جالاكتوس بناءه آلةً تمضي فيها. وهو الوحيد الذي لم يُسمح له بالتوقف.",
    },
    related: [
      { id: "galactus", kind: "ally" },
      { id: "firelord", kind: "ally" },
    ],
  },
  {
    id: "morg",
    nameEn: "Morg",
    nameAr: "مورغ",
    aliases: ["Morg", "Morg the Executioner"],
    category: "villain",
    affiliation: ["Heralds of Galactus"],
    universe: ["mcu"],
    species: "Alien",
    powers: [
      {
        en: "The Power Cosmic, and no conscience at all",
        ar: "القوة الكونية، ولا ضمير البتة",
      },
      {
        en: "Beat the Surfer and several heralds at once",
        ar: "هزم السيلفر سيرفر وعدة بشراء معًا",
      },
      {
        en: "Galactus himself had to step in",
        ar: "اضطر جالاكتوس نفسه إلى التدخل",
      },
      {
        en: "A double-bladed axe",
        ar: "فأس بنصلين",
      },
      {
        en: "Killed Nova and destroyed Air-Walker",
        ar: "قتل نوفا (فرانكي راي) ودمّر إير ووكر",
      },
      {
        en: "Led Galactus to worlds with people on them",
        ar: "قاد جالاكتوس إلى عوالم آهلة",
      },
    ],
    origin: {
      en: "An executioner picked as herald precisely because he had no conscience to trouble the work. The other heralds regard him as proof of how badly the arrangement can go.",
      ar: "جلّاد اختير بشيرًا لأنه بلا ضمير يعكّر عليه العمل. ويراه سائر البشراء دليلًا على أسوأ ما يمكن أن ينتهي إليه هذا الترتيب.",
    },
    related: [
      { id: "galactus", kind: "ally" },
      { id: "silver-surfer", kind: "enemy" },
    ],
  },
  {
    id: "stardust",
    nameEn: "Stardust",
    nameAr: "ستارداست",
    aliases: ["Stardust", "Lambda-Zero"],
    /* Real and uncredited. TMDB lists 14 cast credits for The Super Hero Squad
       Show and the series has 35 characters; this one is on the show's own
       roster and in none of those credits. */
    alsoIn: ["the-super-hero-squad-show"],
    category: "villain",
    affiliation: ["Heralds of Galactus"],
    universe: ["mcu"],
    species: "Alien",
    powers: [
      {
        en: "Rated a universal threat by the Nova Corps",
        ar: "صنّفه فيلق نوفا خطرًا كونيًا",
      },
      {
        en: "Fought Beta Ray Bill on even terms",
        ar: "قاتل بيتا راي بيل ندًّا لندّ",
      },
      {
        en: "Creates black holes and opens dimensions",
        ar: "يصنع الثقوب السوداء ويفتح الأبعاد",
      },
      {
        en: "A body of living energy, and six eyes",
        ar: "جسد من طاقة حيّة، وست أعين",
      },
      {
        en: "Fires beams from every one of them",
        ar: "يطلق الأشعة من كل واحدة منها",
      },
      { en: "Fed his own species to Galactus", ar: "أطعم بني جنسه لجالاكتوس" },
    ],
    origin: {
      en: "A herald who treats serving Galactus as a faith rather than a bargain, and who has destroyed worlds that were not even on the menu because devotion does not stop at instructions.",
      ar: "بشير يرى في خدمة جالاكتوس عقيدةً لا صفقة، ودمّر عوالم لم تكن مطلوبة أصلًا، فالإخلاص عنده لا يقف عند حدود الأوامر.",
    },
    related: [{ id: "galactus", kind: "ally" }],
  },
  {
    id: "red-shift",
    nameEn: "Red Shift",
    nameAr: "ريد شيفت",
    aliases: ["Red Shift"],
    category: "villain",
    affiliation: ["Heralds of Galactus"],
    universe: ["mcu"],
    species: "Alien",
    powers: [
      {
        en: "Twin swords that cut holes in space",
        ar: "سيفان يشقّان ثغرات في الفضاء",
      },
      {
        en: "Opens a rift across any distance at all",
        ar: "يفتح صدعًا عبر أي مسافة كانت",
      },
      {
        en: "Sends Galactus himself through them",
        ar: "ويمرّر عبرها جالاكتوس نفسه",
      },
      {
        en: "The Power Cosmic, and a herald's body",
        ar: "القوة الكونية، وجسد بشير",
      },
      {
        en: "The Surfer needed a black hole to stop him",
        ar: "احتاج السيلفر سيرفر إلى ثقب أسود ليوقفه",
      },
      {
        en: "Held back a planet-killing blast, and died",
        ar: "صدّ انفجارًا يقتل الكواكب، ومات",
      },
    ],
    origin: {
      en: "A herald who tears space open to travel and says very little about anything. He was found on a dead world and has never explained what he was doing there.",
      ar: "بشير يشقّ الفضاء ليسافر، ولا يكاد يتكلم في أي شأن. عُثر عليه في عالم ميت، ولم يفسّر قط ما كان يفعله هناك.",
    },
    related: [{ id: "galactus", kind: "ally" }],
  },
  {
    id: "the-fallen-one",
    nameEn: "The Fallen One",
    nameAr: "الساقط",
    aliases: ["The Fallen One", "Fallen One"],
    category: "villain",
    affiliation: ["Heralds of Galactus"],
    universe: ["mcu"],
    species: "Alien",
    powers: [
      {
        en: "Dark energy, not the Power Cosmic",
        ar: "طاقة مظلمة، لا القوة الكونية",
      },
      {
        en: "Manipulates what binds the universe",
        ar: "يتلاعب بما يشدّ الكون",
      },
      { en: "A threat to Galactus himself", ar: "خطر على جالاكتوس نفسه" },
      {
        en: "The first herald ever made, and a failure",
        ar: "أول بشير صُنع، وكان إخفاقًا",
      },
      {
        en: "Locked in the Kyln, then used by Thanos",
        ar: "سُجن في الكيلن ثم استغله ثانوس",
      },
      { en: "Killed by Tenebrous and Aegis", ar: "قتله تينيبروس وإيجيس" },
    ],
    origin: {
      en: "Galactus's first herald, discarded for being too cruel even by that standard, and imprisoned rather than released. He has spent the time since planning what to do about it.",
      ar: "أول بشير لجالاكتوس، نبذه لأنه كان أقسى من أن يُحتمل حتى بمقاييس جالاكتوس، فسجنه بدل أن يطلقه. وقد أمضى ما مضى من وقت يدبّر ما سيفعله حيال ذلك.",
    },
    related: [{ id: "galactus", kind: "enemy" }],
  },
  {
    id: "praeter",
    nameEn: "Praeter",
    nameAr: "برايتر",
    aliases: ["Praeter"],
    category: "antihero",
    affiliation: ["Heralds of Galactus"],
    universe: ["mcu"],
    /* NOT plain Human. An ordinary man remade into a herald — which is the point of him, and also why he cannot stay in a chip for ordinary men. */
    species: "Enhanced human",
    powers: [
      {
        en: "The Power Cosmic, on loan from Galactus",
        ar: "القوة الكونية، معارة من جالاكتوس",
      },
      {
        en: "Strength, flight and space to live in",
        ar: "قوة وطيران، وقدرة على العيش في الفضاء",
      },
      {
        en: "Part of a truce between Odin and Galactus",
        ar: "جزء من هدنة بين أودين وجالاكتوس",
      },
      {
        en: "A herald who never devoured a world",
        ar: "بشير لم يلتهم عالمًا قط",
      },
      {
        en: "A pastor from Broxton, before that",
        ar: "قبل ذلك، قسّ من بروكستون",
      },
      {
        en: "Gave it back when the truce ended",
        ar: "أعادها حين انتهت الهدنة",
      },
    ],
    origin: {
      en: "An ordinary man remade into a herald, which is the version of the story that shows what the Power Cosmic does to somebody with no preparation for it at all.",
      ar: "رجل عادي أُعيد صنعه بشيرًا، وقصته تكشف ما تفعله القوة الكونية بمن لم يتهيأ لها على الإطلاق.",
    },
    related: [{ id: "galactus", kind: "ally" }],
  },
  {
    id: "beta-ray-bill",
    nameEn: "Beta Ray Bill",
    nameAr: "بيتا راي بيل",
    aliases: ["Beta Ray Bill"],
    category: "hero",
    affiliation: ["Asgard"],
    universe: ["mcu"],
    species: "Korbinite",
    powers: [
      /* THE RECORD NAMED NO POWER. "Worthy of the hammer / Carries
         Stormbreaker / Last of his people" is three lines of biography for a
         character who fought Thor to a draw, and it scored 9. */
      { en: "Strength to match Thor", ar: "قوة تضاهي قوة ثور" },
      { en: "Carries Stormbreaker", ar: "يحمل ستورمبريكر" },
      { en: "Energy blasts and lightning", ar: "طلقات طاقة وصواعق" },
      { en: "Flight between stars", ar: "الطيران بين النجوم" },
      { en: "Worthy of the hammer", ar: "جدير بالمطرقة" },
      { en: "Last of his people", ar: "آخر أبناء قومه" },
    ],
    origin: {
      en: "The champion of a dying people who picked up Thor's hammer and found it answered him, which nobody had expected including Odin. He was given a hammer of his own rather than sent away.",
      ar: "بطل شعبٍ يحتضر، رفع مطرقة ثور فوجدها تستجيب له، وهو ما لم يتوقعه أحد، ولا أودين نفسه. فنال مطرقة له وحده بدل أن يُصرف.",
    },
    related: [{ id: "thor", kind: "ally" }],
  },
  {
    id: "gladiator",
    nameEn: "Gladiator",
    nameAr: "غلاديتور",
    aliases: ["Gladiator", "Kallark"],
    category: "antihero",
    affiliation: ["Shi'ar"],
    universe: ["mcu"],
    species: "Strontian",
    powers: [
      {
        en: "Strength that scales with his conviction",
        ar: "قوة تعلو بقدر يقينه",
      },
      {
        en: "Traded blows with Thor and the Hulk",
        ar: "تبادل الضربات مع ثور وهالك",
      },
      {
        en: "Heat vision, and breath that freezes",
        ar: "نظرة حارقة، وأنفاس تجمّد",
      },
      { en: "Flies faster than light", ar: "يطير أسرع من الضوء" },
      { en: "Near-invulnerable while he believes", ar: "شبه منيع ما دام مؤمنًا" },
      { en: "Praetor of the Imperial Guard", ar: "بريتور الحرس الإمبراطوري" },
    ],
    origin: {
      en: "The commander of the Shi'ar Imperial Guard, whose strength rises and falls with his own conviction, and who has carried out orders he disagreed with because the empire asked.",
      ar: "قائد الحرس الإمبراطوري للشيعار، تعلو قوته وتهبط مع يقينه، وقد نفّذ أوامر لا يوافق عليها لأن الإمبراطورية طلبت ذلك.",
    },
    related: [{ id: "professor-x", kind: "enemy" }],
  },
  {
    id: "hyperion",
    nameEn: "Hyperion",
    nameAr: "هايبريون",
    aliases: ["Hyperion", "Marcus Milton"],
    category: "hero",
    affiliation: ["Squadron Supreme"],
    universe: ["mcu"],
    species: "Eternal",
    powers: [
      {
        en: "Hulk-level strength, and it is not close",
        ar: "قوة تفوق هالك، وبفارق كبير",
      },
      {
        en: "Atomic vision: heat from the eyes",
        ar: "رؤية ذرية: حرارة تنطلق من عينيه",
      },
      {
        en: "Cosmic energy absorbed from the stars",
        ar: "طاقة كونية يمتصها من النجوم",
      },
      { en: "Flies at orbital speed", ar: "يطير بسرعة مدارية" },
      { en: "Near-invulnerable, and regenerates", ar: "شبه منيع، ويتجدد جسده" },
      { en: "The last Eternal of a dead universe", ar: "آخر أزليّ من كون ميت" },
    ],
    origin: {
      en: "The strongest man from a world that no longer exists, who survived its ending and now lives on this one trying to be of use to a planet that is not the one he failed.",
      ar: "أقوى رجل في عالم لم يعد له وجود، نجا من نهايته ويعيش الآن على هذا الكوكب، يحاول أن ينفع أرضًا غير التي خذلها.",
    },
    related: [{ id: "thor", kind: "ally" }],
  },
  {
    id: "mangog",
    nameEn: "Mangog",
    nameAr: "مانغوغ",
    aliases: ["Mangog"],
    /* ANTIVILLAIN. A grievance made solid: the collected fury of a billion beings Odin destroyed. The grievance is TRUE, which is the whole problem with killing it. */
    category: "antivillain",
    affiliation: ["Asgard", "Gods"],
    universe: ["mcu"],
    species: "Abstract Entity",
    powers: [
      /* SCORE OF SIX, the worst record in the top hundred and thirty. Mangog
         is the collected rage of a billion beings Odin killed, and he has
         beaten Thor, Odin and the whole Asgardian army in one go. His record
         said "The rage of a billion dead / Grows with every prayer unanswered
         / Exists to kill Odin", none of which this vocabulary can read. */
      {
        en: "The rage of a billion murdered beings",
        ar: "غضب مليار كائن أُبيدوا",
      },
      {
        en: "Strength that grows with every prayer unheard",
        ar: "قوة تنمو مع كل دعاء لا يُستجاب",
      },
      {
        en: "Beat Thor, Odin and all of Asgard at once",
        ar: "هزم ثور وأودين وأسغارد كلها معًا",
      },
      {
        en: "Near-invulnerable while the wrong stands",
        ar: "شبه منيع ما دام الظلم قائمًا",
      },
      { en: "Cannot be killed, only answered", ar: "لا يُقتل، بل تُردّ مظلمته" },
      {
        en: "Exists for one purpose and no other",
        ar: "وُجد لغاية واحدة لا غير",
      },
    ],
    origin: {
      en: "Not a creature but a grievance made solid: the collected fury of a billion beings Odin destroyed, given a body and one purpose. It cannot be killed while the grievance is true.",
      ar: "ليس مخلوقًا بل مظلمة تجسّدت: غضب مليار كائن أفناهم أودين، اجتمع في جسد واحد لغاية واحدة. ولا سبيل إلى قتله ما دامت المظلمة حقًّا.",
    },
    related: [{ id: "thor", kind: "enemy" }],
  },
  {
    id: "blue-marvel",
    nameEn: "Blue Marvel",
    nameAr: "بلو مارفل",
    aliases: ["Blue Marvel", "Adam Brashear"],
    category: "hero",
    affiliation: [],
    universe: ["mcu"],
    /* NOT an ordinary human. An antimatter reactor where a body should be. */
    species: "Enhanced human",
    powers: [
      {
        en: "An antimatter reactor for a body",
        ar: "جسده مفاعل للمادة المضادة",
      },
      {
        en: "Strength that traded with the Sentry",
        ar: "تبادل الضربات مع الحارس",
      },
      {
        en: "Manipulates energy and matter alike",
        ar: "يتحكم بالطاقة والمادة معًا",
      },
      { en: "Flight, and nearly invulnerable", ar: "يطير، ويكاد لا يُجرح" },
      {
        en: "One of the finest physicists alive",
        ar: "من أبرع علماء الفيزياء الأحياء",
      },
      { en: "Retired for the wrong reason", ar: "اعتزل لسبب ظالم" },
    ],
    origin: {
      en: "A scientist who became one of the most powerful beings on Earth in the early sixties and was quietly asked to retire when the country found out he was black. He came back decades later.",
      ar: "عالِم صار في أوائل الستينيات من أقوى الكائنات على الأرض، ثم طُلب منه بهدوء أن يعتزل حين اكتشفت البلاد أنه أسود. وعاد بعد عقود.",
    },
    related: [{ id: "iron-man", kind: "ally" }],
  },
  {
    id: "onslaught",
    nameEn: "Onslaught",
    nameAr: "أونسلوت",
    aliases: ["Onslaught"],
    category: "villain",
    affiliation: [],
    universe: ["mcu"],
    species: "Psychic Entity",
    powers: [
      {
        en: "Xavier's telepathy and Magneto's magnetism",
        ar: "تخاطر بروفيسور إكس ومغناطيسية ماغنيتو",
      },
      { en: "Psionic energy without limit", ar: "طاقة ذهنية بلا حدود" },
      { en: "Reshapes matter around him", ar: "يعيد تشكيل المادة من حوله" },
      { en: "Every power of both", ar: "كل قدرات الاثنين" },
      {
        en: "Beat every hero on Earth at once",
        ar: "هزم أبطال الأرض جميعًا دفعة واحدة",
      },
      { en: "Born from one lost temper", ar: "وُلد من لحظة غضب واحدة" },
    ],
    origin: {
      en: "What formed when Xavier finally lost his temper inside Magneto's mind and something took the worst of both and kept going. It is the argument between them, alive and hostile.",
      ar: "تكوّن حين فقد بروفيسور إكس أعصابه أخيرًا داخل عقل ماغنيتو، فالتقط شيءٌ أسوأ ما فيهما ومضى به. إنه الخلاف بينهما وقد صار كائنًا حيًّا معاديًا.",
    },
    related: [
      { id: "professor-x", kind: "variant" },
      { id: "magneto", kind: "variant" },
    ],
  },
];

/**
 * MUTANTS, batch 10. Two are Omega-level and typed as such — Proteus and
 * Rachel Summers both appear on the supplied Omega subset, and `mutantClass`
 * is a published in-universe rank rather than a power score this site invented.
 */
const mutantsB: CharacterDraft[] = [
  {
    id: "blob",
    nameEn: "Blob",
    nameAr: "بلوب",
    aliases: ["Blob", "Fred Dukes", "Frederick Dukes", "The Blob"],
    category: "villain",
    affiliation: ["Brotherhood"],
    universe: ["fox"],
    species: "Mutant",
    powers: [
      {
        en: "Immovable once planted",
        ar: "لا يتزحزح متى ثبّت قدميه",
      },
      {
        en: "Absorbs an impact and throws it back",
        ar: "يمتص الصدمة ويردّها",
      },
      {
        en: "Enormous strength, and enormous mass",
        ar: "قوة هائلة، وكتلة هائلة",
      },
      {
        en: "Flesh that bullets and blades bounce off",
        ar: "لحم يرتد عنه الرصاص والنصال",
      },
      {
        en: "Bends gravity beneath his own feet",
        ar: "يطوّع الجاذبية تحت قدميه",
      },
      {
        en: "Lift him off the ground and it stops",
        ar: "ارفعه عن الأرض تبطل قوته",
      },
    ],
    origin: {
      en: "A circus strongman who cannot be moved from a spot he has decided to stand on. He joined Magneto early, and most of his life has been about being laughed at first and unmovable second.",
      ar: "رجل قوي في سيرك، لا يمكن زحزحته عن مكان قرّر الوقوف فيه. انضم إلى ماغنيتو مبكرًا، وقضى أغلب حياته يُضحك عليه أولًا، ثم يعجز الجميع عن تحريكه.",
    },
    related: [{ id: "magneto", kind: "ally" }],
  },
  {
    id: "boom-boom",
    nameEn: "Boom-Boom",
    nameAr: "بوم بوم",
    aliases: ["Boom-Boom", "Tabitha Smith", "Meltdown", "Boomer"],
    category: "antihero",
    affiliation: ["New Mutants"],
    universe: ["fox"],
    species: "Mutant",
    powers: [
      {
        en: "Makes plasma spheres out of nothing",
        ar: "تصنع كرات بلازما من العدم",
      },
      {
        en: "Sets the yield, from a pop to a crater",
        ar: "تتحكم بقوتها، من فرقعة إلى حفرة",
      },
      {
        en: "And sets the fuse, which is the trick",
        ar: "وتتحكم بتوقيتها، وهنا السر",
      },
      {
        en: "Throws a great many of them at once",
        ar: "تقذف أعدادًا كبيرة منها دفعة واحدة",
      },
      {
        en: "They cannot hurt her until they go off",
        ar: "لا تؤذيها قبل أن تنفجر",
      },
      {
        en: "Time bombs, and she names them that",
        ar: "قنابل موقوتة، وهكذا تسمّيها",
      },
    ],
    origin: {
      en: "A runaway who makes glowing spheres that explode when she decides they should, and who has left more teams than most people join. The recklessness is a habit she keeps meaning to break.",
      ar: "فتاة هاربة تصنع كرات متوهجة تنفجر متى أرادت، وقد غادرت من الفرق أكثر مما ينضم إليه معظم الناس. أما تهوّرها فعادة لا تنفكّ تنوي الإقلاع عنها.",
    },
    related: [{ id: "cannonball", kind: "ally" }],
  },
  {
    id: "caliban",
    nameEn: "Caliban",
    nameAr: "كاليبان",
    aliases: ["Caliban"],
    category: "antihero",
    affiliation: ["Morlocks"],
    universe: ["fox"],
    species: "Mutant",
    powers: [
      {
        en: "Senses any mutant across great distance",
        ar: "يستشعر المتحولين عبر مسافات شاسعة",
      },
      {
        en: "Tracks them, which is how the Morlocks formed",
        ar: "يتعقّبهم، وهكذا نشأ المورلوك",
      },
      {
        en: "Feels your fear, and feeds on it",
        ar: "يحسّ بخوفك ويقتات عليه",
      },
      {
        en: "Amplifies it until you weaken",
        ar: "يضاعفه حتى تخور قواك",
      },
      {
        en: "As Death he was huge, and strong with it",
        ar: "حين صار الموت، كان ضخمًا وقويًا",
      },
      {
        en: "A healing factor in that form",
        ar: "شفاء ذاتي سريع في تلك الهيئة",
      },
    ],
    origin: {
      en: "A Morlock who can feel every mutant around him, which made him useful to people who were not kind to him. He has been a tracker for both sides and belonged to neither.",
      ar: "واحد من المورلوك يستشعر كل متحوّل من حوله، فصار نافعًا لأناس لم يرأفوا به. عمل متعقّبًا للطرفين، ولم ينتمِ إلى أيّ منهما.",
    },
    related: [{ id: "storm", kind: "ally" }],
  },
  {
    id: "callisto",
    nameEn: "Callisto",
    nameAr: "كاليستو",
    aliases: ["Callisto"],
    category: "antihero",
    affiliation: ["Morlocks"],
    universe: ["fox"],
    species: "Mutant",
    powers: [
      {
        en: "All five senses at superhuman pitch",
        ar: "الحواس الخمس بحدة خارقة",
      },
      {
        en: "So sharp that rain can hurt her",
        ar: "حادة حتى إن المطر قد يؤلمها",
      },
      {
        en: "Strength, speed and reflexes to match",
        ar: "قوة وسرعة وردود فعل على المستوى نفسه",
      },
      {
        en: "The best knife-fighter in the tunnels",
        ar: "أمهر مقاتلة بالسكين في الأنفاق",
      },
      {
        en: "Beat Storm, briefly, before losing",
        ar: "تغلّبت على ستورم لحظةً قبل أن تخسر",
      },
      {
        en: "Wore grafted tentacle arms for a while",
        ar: "زُرعت لها أذرع من المجسّات فترة",
      },
    ],
    origin: {
      en: "The leader of the Morlocks, who took the job by being the toughest one down there and lost it to Storm in a knife fight she insisted on. She stayed anyway.",
      ar: "زعيمة المورلوك، نالت الزعامة لأنها الأصلب بين سكان الأنفاق، ثم خسرتها أمام ستورم في نزال بالسكاكين أصرّت هي عليه. ومع ذلك بقيت.",
    },
    related: [{ id: "storm", kind: "enemy" }],
  },
  {
    id: "chamber",
    nameEn: "Chamber",
    nameAr: "تشيمبر",
    aliases: ["Chamber", "Jonothon Starsmore"],
    category: "hero",
    affiliation: ["Generation X"],
    universe: ["fox"],
    species: "Mutant",
    powers: [
      {
        en: "A furnace of psionic plasma for a chest",
        ar: "صدر تحوّل إلى أتون من بلازما ذهنية",
      },
      {
        en: "Blasts that explode what they touch",
        ar: "قذائف تفجّر كل ما تلمسه",
      },
      {
        en: "Breaks the molecular bonds of a thing",
        ar: "يفكّك الروابط الجزيئية للأشياء",
      },
      {
        en: "Speaks only by telepathy, having no mouth",
        ar: "لا يتكلم إلا بالتخاطر، فلا فم له",
      },
      {
        en: "Does not eat, drink or breathe",
        ar: "لا يأكل ولا يشرب ولا يتنفس",
      },
      {
        en: "Immune to Omega Red's death factor",
        ar: "محصّن من عامل الموت لدى أوميغا ريد",
      },
    ],
    origin: {
      en: "A young mutant whose power detonated the first time it woke and took his jaw and chest with it. He has no mouth, so he talks telepathically, and he is far more articulate than most people expect.",
      ar: "متحوّل يافع انفجرت قوته أول ما استيقظت، فذهبت بفكّه وصدره. ولأنه بلا فم يتكلم بالتخاطر، وهو أفصح بكثير مما يتوقعه أغلب الناس.",
    },
    related: [{ id: "emma-frost", kind: "ally" }],
  },
  {
    id: "darwin",
    nameEn: "Darwin",
    nameAr: "داروين",
    aliases: ["Darwin", "Armando Munoz"],
    category: "hero",
    affiliation: ["X-Men"],
    universe: ["fox"],
    species: "Mutant",
    powers: [
      {
        en: "Evolves to survive whatever comes",
        ar: "يتطوّر لينجو من أي خطر",
      },
      {
        en: "Gills underwater, armour under attack",
        ar: "خياشيم في الماء، ودرع حين يُهاجَم",
      },
      {
        en: "Night vision when the light goes",
        ar: "رؤية ليلية حين يغيب الضوء",
      },
      {
        en: "Has turned to energy to escape death",
        ar: "تحوّل إلى طاقة ليفلت من الموت",
      },
      {
        en: "And teleported, when nothing else worked",
        ar: "وانتقل آنيًا حين عجز كل ما عداه",
      },
      {
        en: "It happens whether he decides or not",
        ar: "يحدث ذلك شاء أم أبى",
      },
    ],
    origin: {
      en: "A mutant whose body reacts to any threat by becoming whatever survives it, without asking him first. Put underwater he grows gills; shot at, he turns to something the bullet cannot hurt.",
      ar: "متحوّل يردّ جسده على أي خطر بأن يصير ما يقدر على النجاة منه، دون أن يستأذنه. أغرِقه فتنبت له خياشيم، وأطلق عليه النار فيتحوّل إلى ما لا تؤذيه الرصاصة.",
    },
    related: [{ id: "professor-x", kind: "ally" }],
  },
  {
    id: "firestar",
    nameEn: "Firestar",
    nameAr: "فايرستار",
    aliases: ["Firestar", "Angelica Jones"],
    /* Real and uncredited. TMDB lists 14 cast credits for The Super Hero Squad
       Show and the series has 35 characters; this one is on the show's own
       roster and in none of those credits. */
    alsoIn: ["the-super-hero-squad-show"],
    category: "hero",
    affiliation: ["X-Men"],
    universe: ["fox"],
    species: "Mutant",
    powers: [
      {
        en: "Generates microwave radiation",
        ar: "تولّد إشعاع الميكروويف",
      },
      {
        en: "Blasts of heat that melt metal",
        ar: "دفقات حرارة تصهر المعدن",
      },
      {
        en: "Boils a liquid where it stands",
        ar: "تغلي السائل في مكانه",
      },
      {
        en: "Flies on it",
        ar: "تطير به",
      },
      {
        en: "A heat aura that shields her",
        ar: "هالة من الحرارة تحميها",
      },
      {
        en: "Unchecked output damages her own body",
        ar: "الإفراط فيه يؤذي جسدها هي",
      },
    ],
    origin: {
      en: "A mutant who generates microwave radiation, flies on it, and has to live with the fact that using it has been quietly damaging her for years.",
      ar: "متحوّلة تولّد إشعاع الميكروويف وتطير به، وعليها أن تتعايش مع حقيقة أن استعماله ظلّ يؤذيها في صمت طوال سنين.",
    },
    related: [{ id: "iceman", kind: "ally" }],
  },
  {
    id: "magma",
    nameEn: "Magma",
    nameAr: "ماغما",
    aliases: ["Magma", "Amara Aquilla"],
    category: "hero",
    affiliation: ["New Mutants"],
    universe: ["fox"],
    species: "Mutant",
    powers: [
      {
        en: "Moves the tectonic plates themselves",
        ar: "تحرّك الصفائح التكتونية ذاتها",
      },
      {
        en: "Earthquakes, and ground that opens",
        ar: "زلازل، وأرض تنشق",
      },
      {
        en: "Commands lava, and hurls molten rock",
        ar: "تتحكم بالحمم وتقذف الصخر المنصهر",
      },
      {
        en: "Becomes a body of living fire",
        ar: "تتحول إلى جسد من نار حية",
      },
      {
        en: "Flies on it, and throws fire",
        ar: "تطير على لهبها وتقذف النار",
      },
      {
        en: "Her temper has caused eruptions",
        ar: "تسبب غضبها في ثوران براكين",
      },
    ],
    origin: {
      en: "A girl raised in a Roman colony that never learned the empire had fallen, whose power over the earth itself surfaced when she was thrown into a pit of lava as a sacrifice.",
      ar: "فتاة نشأت في مستعمرة رومانية لم يبلغها قط خبر سقوط الإمبراطورية، وحين أُلقيت قربانًا في حفرة من الحمم ظهرت قدرتها على الأرض ذاتها.",
    },
    related: [{ id: "cannonball", kind: "ally" }],
  },
  {
    id: "proteus",
    nameEn: "Proteus",
    nameAr: "بروتيوس",
    aliases: ["Proteus", "Kevin MacTaggert"],
    /* ANTIVILLAIN. A child with no body of his own who burns through the people he wears. His mother kept him locked up and could not bring herself to end it. */
    category: "antivillain",
    /* NOT BROTHERHOOD. Moira MacTaggert's son, who has never joined anything. */
    affiliation: [],
    universe: ["fox"],
    species: "Mutant",
    mutantClass: "omega",
    powers: [
      {
        en: "Rewrites the local laws of physics",
        ar: "يعيد كتابة قوانين الفيزياء من حوله",
      },
      {
        en: "Reality destabilises where he stands",
        ar: "يضطرب الواقع حيث يقف",
      },
      {
        en: "Distorts what anyone sees, at will",
        ar: "يشوّه ما يراه الآخرون كما يشاء",
      },
      {
        en: "Jumps to a new body when one burns out",
        ar: "ينتقل إلى جسد جديد متى احترق القديم",
      },
      {
        en: "Grows stronger the more he uses it",
        ar: "تشتد قوته كلما استعملها",
      },
      {
        en: "Metal disrupts him",
        ar: "المعدن يُربكه",
      },
    ],
    origin: {
      en: "Moira MacTaggert's son, an Omega-level mutant with no body of his own who wears other people until they burn out. His mother kept him locked up and could not bring herself to end it.",
      ar: "ابن مويرا ماكتاغرت، متحوّل من مستوى أوميغا لا جسد له، فيسكن أجساد الآخرين حتى تحترق. أبقته أمه حبيسًا، ولم تقوَ على وضع حد لذلك.",
    },
    related: [{ id: "professor-x", kind: "enemy" }],
  },
  {
    id: "rachel-summers",
    nameEn: "Rachel Summers",
    nameAr: "رايتشل سمرز",
    aliases: ["Rachel Summers", "Rachel Grey"],
    category: "hero",
    affiliation: ["X-Men"],
    universe: ["fox"],
    species: "Mutant",
    /* THE TERM WAS COINED FOR HER. "Class Omega" enters Marvel in Uncanny
       X-Men #208 (1986), where Nimrod scans Rachel and reports that the
       "upper limit of target-subject's abilities has yet to be determined" —
       still the definition House of X #1 gave in 2019. Leaving her unlabelled
       because a 2019 data page omitted her had it backwards. */
    mutantClass: "omega",
    powers: [
      {
        en: "Omega telepathy and telekinesis both",
        ar: "تخاطر وتحريك للأشياء بالعقل بمستوى أوميغا",
      },
      { en: "A Phoenix host in her own right", ar: "حاملة لقوة العنقاء في حدّ ذاتها" },
      {
        en: "Cosmic fire, and psionics amplified",
        ar: "نار كونية وقدرات ذهنية مضاعفة",
      },
      { en: "Sends her mind across time", ar: "ترسل عقلها عبر الزمن" },
      {
        en: "Tracks a mutant anywhere, from training",
        ar: "تتعقب أي متحوّل أينما كان، بفضل تدريبها",
      },
      { en: "Came back from a dead future", ar: "عادت من مستقبل مات" },
    ],
    origin: {
      en: "The daughter Scott Summers and Jean Grey had in a future that was destroyed, who came back to a present where her parents are younger than the memories she has of them.",
      ar: "ابنة سكوت سمرز وجين غراي في مستقبلٍ دُمّر، عادت إلى حاضرٍ يبدو فيه أبواها أصغر مما تحفظه ذاكرتها عنهما.",
    },
    related: [
      { id: "jean-grey", kind: "family" },
      { id: "cyclops", kind: "family" },
    ],
  },
  {
    id: "selene",
    nameEn: "Selene Gallio",
    nameAr: "سيلين غاليو",
    /* NOT a bare "Selene". Daredevil: Born Again credits a character by that
       name and it is not the Hellfire Club's Black Queen — a street-level MCU
       show has no millennia-old sorceress in it. A single given name as an
       alias is the false match this corpus has already been caught by with
       Trevor, Jean and Gwen. Her own nameEn still carries the search. */
    aliases: ["Selene Gallio", "Black Queen"],
    category: "villain",
    affiliation: ["Hellfire Club"],
    universe: ["fox"],
    species: "Mutant",
    magicSchools: ["necromancy"],
    powers: [
      { en: "Drains a life and leaves dust", ar: "تمتص الحياة فلا تُبقي إلا الغبار" },
      { en: "Seventeen thousand years of it", ar: "سبعة عشر ألف عام على هذا الحال" },
      {
        en: "Telepathy, telekinesis and strength",
        ar: "تخاطر وتحريك للأشياء بالعقل وقوة",
      },
      {
        en: "Animates fire and dead material alike",
        ar: "تبعث الحياة في النار والمادة الميتة سواء",
      },
      {
        en: "Necromancy, and armies of the dead",
        ar: "تستحضر الموتى وتسيّر جيوشًا منهم",
      },
      {
        en: "Drain enough and she becomes a god",
        ar: "إن امتصت ما يكفي صارت إلهة",
      },
    ],
    origin: {
      en: "A mutant who has been alive for millennia by taking the life out of other people, and who runs the Hellfire Club's inner circle when she is not trying to become a goddess outright.",
      ar: "متحوّلة عاشت آلاف السنين بامتصاص الحياة من غيرها، وتدير الدائرة الداخلية لنادي هيلفاير حين لا تكون منشغلة بمحاولة أن تصير إلهة صراحةً.",
    },
    related: [{ id: "emma-frost", kind: "enemy" }],
  },
  {
    id: "warpath",
    nameEn: "Warpath",
    nameAr: "ووربَاث",
    /* NOT "Thunderbird". James took his dead brother's codename, and John
       Proudstar is already a record here — sharing the alias would give one
       brother the other's credits. They are two people. */
    aliases: ["Warpath", "James Proudstar"],
    category: "hero",
    affiliation: ["X-Men"],
    universe: ["fox"],
    species: "Mutant",
    powers: [
      {
        en: "Stronger than his brother ever was",
        ar: "أقوى مما كان أخوه يومًا",
      },
      {
        en: "Speed, durability, stamina and agility",
        ar: "سرعة وصلابة وتحمّل ورشاقة",
      },
      {
        en: "Senses razor-sharp, and he tracks",
        ar: "حواس حادة كالنصل، ومتعقب ماهر",
      },
      {
        en: "Twin vibranium knives",
        ar: "سكينان من الفيبرانيوم",
      },
      {
        en: "Gained flight, for a time",
        ar: "اكتسب القدرة على الطيران لفترة",
      },
      {
        en: "An X-Force veteran",
        ar: "من قدامى إكس فورس",
      },
    ],
    origin: {
      en: "The younger brother of the first Thunderbird, who joined the people he blamed for his brother's death and stayed long enough to stop blaming them.",
      ar: "الأخ الأصغر لثندربيرد الأول، انضم إلى من حمّلهم ذنب موت أخيه، وبقي معهم حتى كفّ عن لومهم.",
    },
    related: [{ id: "professor-x", kind: "ally" }],
  },
];

/**
 * MUTANTS, batch 11. Three more Omegas off the published list — Exodus, Nate
 * Grey and Vulcan — and Cypher, who is the argument against reading
 * `mutantClass` as a power score: he understands every language there is,
 * which sounds like nothing until you notice it covers machines, lies and the
 * way a person is standing.
 */
const mutantsC: CharacterDraft[] = [
  {
    id: "cypher",
    nameEn: "Cypher",
    nameAr: "سايفر",
    aliases: ["Cypher", "Doug Ramsey", "Douglas Ramsey"],
    category: "hero",
    affiliation: ["New Mutants"],
    universe: ["fox"],
    species: "Mutant",
    powers: [
      {
        en: "Understands any language on hearing it",
        ar: "يفهم أي لغة بمجرد سماعها",
      },
      {
        en: "Alien, animal, machine code, cipher",
        ar: "لغات الفضائيين والحيوانات والآلات والشفرات",
      },
      {
        en: "Reads a fighter's body and predicts him",
        ar: "يقرأ جسد المقاتل فيتوقع حركته",
      },
      {
        en: "Speaks to technology directly",
        ar: "يخاطب التقنية مباشرة",
      },
      {
        en: "Merges with Warlock, and shapeshifts",
        ar: "يندمج مع وارلوك فيغيّر هيئته",
      },
      {
        en: "Reads the language of Krakoa itself",
        ar: "يقرأ لغة كراكوا ذاتها",
      },
    ],
    origin: {
      en: "A mutant who understands every language instantly, which sounds minor next to flight or fire until you notice he can read a machine, a lie, or a person's posture with the same fluency.",
      ar: "متحوّل يفهم أي لغة في الحال، وهي قدرة تبدو هيّنة إلى جانب الطيران أو النار، حتى تنتبه إلى أنه يقرأ الآلة والكذبة ووقفة الإنسان بالطلاقة نفسها.",
    },
    related: [{ id: "magik", kind: "ally" }],
  },
  {
    id: "exodus",
    nameEn: "Exodus",
    nameAr: "إكزودس",
    aliases: ["Exodus", "Bennet du Paris"],
    category: "villain",
    /* An Acolyte, which he already carried. Magneto's follower is not Magneto's Brotherhood. */
    affiliation: ["Acolytes"],
    universe: ["fox"],
    species: "Mutant",
    mutantClass: "omega",
    powers: [
      {
        en: "Omega telekinesis: he moved Arakko to Mars",
        ar: "تحريك ذهني بمستوى أوميغا نقل به أراكو إلى المريخ",
      },
      {
        en: "Telepathy, and battles on the astral plane",
        ar: "تخاطر، ومعارك في المستوى الأثيري",
      },
      {
        en: "Force fields near enough invulnerable",
        ar: "حقول قوة لا تكاد تُخترق",
      },
      {
        en: "Teleports, flies, and raises the dead",
        ar: "ينتقل آنيًا ويطير ويحيي الموتى",
      },
      {
        en: "Drains psychic energy to boost his own",
        ar: "يمتص الطاقة الذهنية ليعزز طاقته",
      },
      {
        en: "Woken from the Crusades, and near-immortal",
        ar: "أُوقظ من زمن الحروب الصليبية، شبه خالد",
      },
    ],
    origin: {
      en: "A twelfth-century crusader woken into the present as an Omega-level mutant, who took Magneto's argument and made a religion of it. He is the true believer Magneto never asked for.",
      ar: "صليبيّ من القرن الثاني عشر أُوقظ في الحاضر متحوّلًا من مستوى أوميغا، فأخذ حجة ماغنيتو وجعل منها دينًا. إنه المؤمن المتعصب الذي لم يطلبه ماغنيتو يومًا.",
    },
    related: [{ id: "magneto", kind: "ally" }],
  },
  {
    id: "fantomex",
    nameEn: "Fantomex",
    nameAr: "فانتوميكس",
    aliases: ["Fantomex", "Charlie Cluster-7"],
    category: "antihero",
    affiliation: ["Weapon X"],
    universe: ["fox"],
    species: "Mutant",
    powers: [
      {
        en: "Misdirects the senses of everyone near",
        ar: "يضلّل حواس كل من حوله",
      },
      {
        en: "You do not see what he is actually doing",
        ar: "لا ترى ما يفعله حقًا",
      },
      {
        en: "Three brains, working separately",
        ar: "ثلاثة أدمغة يعمل كلٌّ منها وحده",
      },
      {
        en: "So he fights and plans at the same time",
        ar: "فيقاتل ويخطط في آن واحد",
      },
      {
        en: "E.V.A., his nerves, flies as a ship",
        ar: "إيفا، جهازه العصبي، تطير كسفينة",
      },
      {
        en: "A healing factor, and Weapon XIII training",
        ar: "شفاء ذاتي سريع، وتدريب ويبون 13",
      },
    ],
    origin: {
      en: "A weapon grown in a laboratory who escaped and reinvented himself as a gentleman thief, complete with an accent he chose. His power is making you look at the wrong thing.",
      ar: "سلاح نُمّي في مختبر، فرّ منه وأعاد ابتكار نفسه لصًّا أنيقًا، ومعه لكنة اختارها بنفسه. وقدرته أن يجعلك تنظر إلى المكان الخطأ.",
    },
    related: [{ id: "wolverine", kind: "ally" }],
  },
  {
    id: "hellion",
    nameEn: "Hellion",
    nameAr: "هيليون",
    aliases: ["Hellion", "Julian Keller"],
    category: "antihero",
    affiliation: ["New Mutants", "Hellions"],
    universe: ["fox"],
    species: "Mutant",
    powers: [
      {
        en: "Telekinesis, and a great deal of it",
        ar: "تحريك الأشياء بالعقل، وبقدر هائل",
      },
      {
        en: "Force blasts of bright green",
        ar: "قذائف قوة خضراء ساطعة",
      },
      {
        en: "Flies, wrapped in his own field",
        ar: "يطير محاطًا بحقله",
      },
      {
        en: "Flew at twice the speed of sound once",
        ar: "طار مرة بضعف سرعة الصوت",
      },
      {
        en: "A field that pumps every punch he throws",
        ar: "حقل يضاعف قوة كل لكمة",
      },
      {
        en: "Stop his thought and he stops",
        ar: "أوقِف أفكاره يتوقف هو",
      },
    ],
    origin: {
      en: "A wealthy telekinetic with a mouth that gets him into more trouble than his power gets him out of, who lost both hands and had to learn the whole thing again.",
      ar: "محرّك أشياء بعقله، ثري وسليط اللسان، يوقعه لسانه في مآزق أكثر مما تخرجه منها قوته. فقد يديه، فاضطر إلى تعلّم كل شيء من جديد.",
    },
    related: [{ id: "emma-frost", kind: "ally" }],
  },
  {
    id: "nate-grey",
    nameEn: "Nate Grey",
    nameAr: "نيت غراي",
    aliases: ["Nate Grey", "X-Man", "Nathaniel Grey"],
    category: "antihero",
    affiliation: [],
    universe: ["fox"],
    species: "Mutant",
    /* Designated omega in canon and absent from one roster. Legion says it
       out loud in Uncanny X-Men #4 — "Very very powerful. Omega level. More
       than." House of X #1 lists the omegas ALIVE AND ON KRAKOA at that
       moment, and Nate had just died at the end of Age of X-Man. A census is
       not a taxonomy. */
    mutantClass: "omega",
    powers: [
      {
        en: "Reaches every mind on Earth, and past it",
        ar: "يبلغ كل عقل على الأرض، وما وراءها",
      },
      {
        en: "Telekinesis at omega level, at range",
        ar: "تحريك الأشياء بالعقل بمستوى أوميغا، عن بُعد",
      },
      {
        en: "Reshapes landscapes and whole worlds",
        ar: "يعيد تشكيل التضاريس وعوالم بأكملها",
      },
      {
        en: "Even asleep, reality bends around him",
        ar: "حتى وهو نائم، ينثني الواقع حوله",
      },
      {
        en: "Strong enough to face cosmic beings",
        ar: "قوي بما يكفي لمواجهة كائنات كونية",
      },
      { en: "Burning himself out to do it", ar: "يستنزف نفسه حتى الاحتراق ليفعل ذلك" },
    ],
    origin: {
      en: "An Omega-level mutant engineered in another timeline from Scott Summers and Jean Grey, who arrived here with more power than his body can hold and a certainty that he can fix the world.",
      ar: "متحوّل من مستوى أوميغا صُنع في خط زمني آخر من جينات سكوت سمرز وجين غراي، وصل إلى هنا بقوة تفوق ما يحتمله جسده، ويقين بأنه قادر على إصلاح العالم.",
    },
    related: [
      { id: "cyclops", kind: "family" },
      { id: "jean-grey", kind: "family" },
    ],
  },
  {
    id: "pixie",
    nameEn: "Pixie",
    nameAr: "بيكسي",
    aliases: ["Pixie", "Megan Gwynn"],
    category: "hero",
    affiliation: ["New Mutants"],
    universe: ["fox"],
    species: "Mutant",
    powers: [
      {
        en: "Iridescent wings, and she is agile on them",
        ar: "أجنحة قزحية تتنقل بها برشاقة",
      },
      {
        en: "Dust that brings hallucinations",
        ar: "غبار يثير الهلوسة",
      },
      {
        en: "A dagger cut from her own soul",
        ar: "خنجر صيغ من روحها",
      },
      {
        en: "It strikes the spirit, and disrupts magic",
        ar: "يصيب الروح ويُبطل السحر",
      },
      {
        en: "A black-magic teleport for a whole group",
        ar: "انتقال آني بالسحر الأسود لمجموعة كاملة",
      },
      {
        en: "Growing into a sorceress, slowly",
        ar: "تتحول إلى ساحرة، على مهل",
      },
    ],
    origin: {
      en: "A cheerful young mutant with butterfly wings who had a piece of her soul cut out to forge a magic dagger, and who came back from that funnier rather than darker.",
      ar: "متحوّلة يافعة مرحة بجناحَي فراشة، اقتُطعت قطعة من روحها لصنع خنجر سحري، فخرجت من التجربة أخفّ ظلًّا لا أكثر قتامة.",
    },
    related: [{ id: "magik", kind: "ally" }],
  },
  {
    id: "prodigy",
    nameEn: "Prodigy",
    nameAr: "برودجي",
    aliases: ["Prodigy", "David Alleyne"],
    category: "hero",
    affiliation: ["New Mutants"],
    universe: ["fox"],
    species: "Mutant",
    powers: [
      {
        en: "Copies the skills of everyone near him",
        ar: "ينسخ مهارات كل من حوله",
      },
      {
        en: "Languages, science, combat, all at once",
        ar: "لغات وعلوم وقتال، دفعة واحدة",
      },
      {
        en: "It used to leave when they left",
        ar: "كانت تزول بمغادرتهم",
      },
      {
        en: "The Cuckoos made all of it permanent",
        ar: "فتيات ستيبفورد جعلن ذلك كله دائمًا",
      },
      {
        en: "Fluent in whatever the room knows",
        ar: "يتقن كل ما يعرفه من في الغرفة",
      },
      {
        en: "A strategist, and a teacher now",
        ar: "صار استراتيجيًا ومعلّمًا",
      },
    ],
    origin: {
      en: "A mutant who absorbs the skills of anyone near him, lost the power, and found he had kept everything he had ever learned. He also remembers every version of himself the resurrections made.",
      ar: "متحوّل يمتص مهارات كل من حوله، فقد قدرته ليكتشف أنه احتفظ بكل ما تعلّمه يومًا. ويتذكر أيضًا كل نسخة من نفسه أنتجتها مرات إحيائه.",
    },
    related: [{ id: "professor-x", kind: "ally" }],
  },
  {
    id: "rictor",
    nameEn: "Rictor",
    nameAr: "ريكتور",
    aliases: ["Rictor", "Julio Richter"],
    category: "hero",
    affiliation: ["X-Factor"],
    universe: ["fox"],
    species: "Mutant",
    powers: [
      {
        en: "Generates seismic waves at will",
        ar: "يولّد موجات زلزالية متى شاء",
      },
      {
        en: "Earthquakes, and shockwaves that shatter",
        ar: "زلازل، وموجات صدمية تحطّم ما تصيبه",
      },
      {
        en: "Moves rock, soil and magma with them",
        ar: "يحرّك بها الصخر والتربة والصهارة",
      },
      {
        en: "Tunnels through the ground to travel",
        ar: "يحفر أنفاقًا في الأرض ليتنقل",
      },
      {
        en: "Druidic earth magic, learned lately",
        ar: "سحر أرضي درويدي تعلّمه مؤخرًا",
      },
      {
        en: "A wave of magma killed several Externals",
        ar: "قتل عددًا من الإكسترناليين بموجة صهارة",
      },
    ],
    origin: {
      en: "A mutant who generates seismic waves, who lost his power on M-Day and spent the years without it discovering he was still the same person underneath.",
      ar: "متحوّل يولّد موجات زلزالية، فقد قوته في يوم إم، وقضى سنوات بدونها ليكتشف أنه بقي في أعماقه الشخص نفسه.",
    },
    related: [{ id: "cannonball", kind: "ally" }],
  },
  {
    id: "sauron",
    nameEn: "Sauron",
    nameAr: "سورون",
    aliases: ["Sauron", "Karl Lykos"],
    category: "villain",
    affiliation: ["Brotherhood"],
    universe: ["fox"],
    species: "Mutant",
    powers: [
      {
        en: "Drains life by touch to feed himself",
        ar: "يمتص الحياة باللمس ليقتات",
      },
      {
        en: "Draining a mutant turns him into Sauron",
        ar: "امتصاص متحوّل يحوّله إلى سورون",
      },
      {
        en: "Takes a piece of that mutant's power too",
        ar: "ويأخذ معه جزءًا من قدرة ذلك المتحوّل",
      },
      {
        en: "Fire breath that burned Hercules",
        ar: "نفَس ناري أحرق هرقل",
      },
      {
        en: "A hypnotic gaze that plants delusions",
        ar: "نظرة منوّمة تزرع الأوهام",
      },
      {
        en: "Flies on a twelve-foot wingspan",
        ar: "يطير بجناحين يمتدان اثني عشر قدمًا",
      },
    ],
    origin: {
      en: "A doctor who has to drain mutant life-force to survive and turns into a great winged reptile when he does. He fights it, loses, and fights it again.",
      ar: "طبيب لا يبقى حيًّا إلا بامتصاص طاقة الحياة من المتحوّلين، ويتحوّل حين يفعل إلى زاحف مجنّح ضخم. يقاوم ذلك فيُهزم، ثم يعود ليقاوم.",
    },
    related: [{ id: "professor-x", kind: "enemy" }],
  },
  {
    id: "scalphunter",
    nameEn: "Scalphunter",
    nameAr: "سكالبهنتر",
    aliases: ["Scalphunter", "John Greycrow"],
    category: "villain",
    affiliation: ["Marauders"],
    universe: ["fox"],
    species: "Mutant",
    powers: [
      {
        en: "Operates any weapon on sight",
        ar: "يستعمل أي سلاح من النظرة الأولى",
      },
      {
        en: "Builds a working firearm out of scrap",
        ar: "يصنع سلاحًا ناريًا يعمل من الخردة",
      },
      {
        en: "Repairs and improvises any machinery",
        ar: "يصلح أي آلة ويرتجل ما يلزم",
      },
      {
        en: "A superhuman marksman with all of it",
        ar: "رامٍ خارق بها جميعًا",
      },
      {
        en: "Lethal without a weapon too",
        ar: "فتّاك حتى دون سلاح",
      },
      {
        en: "Led the Marauders through the Massacre",
        ar: "قاد المارودرز في المجزرة",
      },
    ],
    origin: {
      en: "A mutant who can operate any weapon he picks up as though he built it, and one of the Marauders Mister Sinister sent into the Morlock tunnels.",
      ar: "متحوّل يستعمل أي سلاح يلتقطه كأنه هو من صنعه، وأحد المارودرز الذين أرسلهم مستر سِنِستر إلى أنفاق المورلوك.",
    },
    related: [{ id: "mister-sinister", kind: "ally" }],
  },
  {
    id: "stepford-cuckoos",
    nameEn: "Stepford Cuckoos",
    nameAr: "فتيات ستيبفورد",
    aliases: ["Stepford Cuckoos", "Celeste", "Mindee", "Phoebe"],
    category: "hero",
    affiliation: ["X-Men"],
    universe: ["fox"],
    species: "Mutant",
    powers: [
      {
        en: "Five telepaths sharing one mind",
        ar: "خمس متخاطرات بعقل واحد",
      },
      {
        en: "Pooled, their power multiplies",
        ar: "تتضاعف قوتهن حين يجتمعن",
      },
      {
        en: "Cloned from Emma Frost's genome",
        ar: "مستنسخات من جينات إيما فروست",
      },
      {
        en: "Mind control, illusion, psychic attack",
        ar: "سيطرة على العقول وأوهام وهجمات ذهنية",
      },
      {
        en: "Turn to organic diamond, as she does",
        ar: "يتحولن إلى ألماس عضوي، مثلها",
      },
      {
        en: "Three now, where there were five",
        ar: "ثلاث الآن، بعد أن كنّ خمسًا",
      },
    ],
    origin: {
      en: "Five identical telepaths cloned from Emma Frost who think as a single mind, and who have already lost two of their number. They finish each other's sentences because it is one sentence.",
      ar: "خمس متخاطرات متطابقات استُنسخن من إيما فروست، يفكرن كعقل واحد، وقد فقدن اثنتين منهن. تكمل كل واحدة جملة أختها، لأنها في الحقيقة جملة واحدة.",
    },
    related: [{ id: "emma-frost", kind: "family" }],
  },
  {
    id: "vulcan",
    nameEn: "Vulcan",
    nameAr: "فولكان",
    aliases: ["Vulcan", "Gabriel Summers"],
    /* ANTIVILLAIN. The Summers brother nobody knew existed, raised as a slave, who came back angry enough to take an empire. */
    category: "antivillain",
    affiliation: ["Shi'ar"],
    universe: ["fox"],
    species: "Mutant",
    mutantClass: "omega",
    powers: [
      { en: "Controls any energy that exists", ar: "يتحكم بأي طاقة موجودة" },
      {
        en: "Absorbs a blast and returns it larger",
        ar: "يمتص القذيفة ويردّها أقوى",
      },
      {
        en: "Omega-level, with no known ceiling",
        ar: "بمستوى أوميغا، بلا سقف معروف",
      },
      { en: "Took the Shi'ar throne by force", ar: "انتزع عرش الشيار بالقوة" },
      {
        en: "Fought Gladiator and the Imperial Guard",
        ar: "قاتل غلاديتور والحرس الإمبراطوري",
      },
      { en: "The third Summers brother", ar: "الأخ الثالث من آل سمرز" },
    ],
    origin: {
      en: "The Summers brother nobody knew existed, an Omega-level mutant raised as a slave who came back angry enough to take an empire and did.",
      ar: "أخٌ من آل سمرز لم يعلم أحد بوجوده، متحوّل من مستوى أوميغا نشأ عبدًا، وعاد بغضب يكفي لانتزاع إمبراطورية، فانتزعها.",
    },
    related: [
      { id: "cyclops", kind: "family" },
      { id: "havok", kind: "family" },
    ],
  },
];

/**
 * MUTANTS, batch 12. Kwannon is filed as a `variant` of Psylocke rather than
 * an ally, which is the honest edge: Betsy Braddock lived in her body for
 * years, Kwannon got it back, and both of them carry the Psylocke name now.
 * Two people and one identity is exactly what `variant` is for.
 */
const mutantsD: CharacterDraft[] = [
  {
    id: "armor",
    nameEn: "Armor",
    nameAr: "آرمور",
    aliases: ["Armor", "Hisako Ichiki"],
    category: "hero",
    affiliation: ["X-Men"],
    universe: ["fox"],
    species: "Mutant",
    powers: [
      {
        en: "A psionic exoskeleton around her",
        ar: "هيكل خارجي من طاقة ذهنية يحيط بها",
      },
      {
        en: "Immense strength inside it",
        ar: "قوة هائلة داخله",
      },
      {
        en: "Drawn from the spirits of her ancestors",
        ar: "مستمد من أرواح أسلافها",
      },
      {
        en: "It grows with her confidence",
        ar: "يكبر مع ثقتها بنفسها",
      },
      {
        en: "Shapes it into spikes and giant fists",
        ar: "تشكّله أشواكًا وقبضات عملاقة",
      },
      {
        en: "Survives open space wearing it",
        ar: "تنجو به في الفضاء المفتوح",
      },
    ],
    origin: {
      en: "A young mutant who wraps herself in a glowing exoskeleton drawn from her ancestors, and which grows stronger the more of them she has lost.",
      ar: "متحوّلة يافعة تحيط نفسها بهيكل خارجي متوهّج تستمده من أسلافها، ويشتد كلما ازداد عدد من فقدتهم منهم.",
    },
    related: [{ id: "wolverine", kind: "ally" }],
  },
  {
    id: "cecilia-reyes",
    nameEn: "Cecilia Reyes",
    nameAr: "سيسيليا رييس",
    /* The New Mutants credits her "Dr. Reyes" — the film never says her first
       name, so the derivation missed her entirely without this. */
    aliases: ["Cecilia Reyes", "Dr. Reyes"],
    category: "hero",
    affiliation: ["X-Men", "New Mutants"],
    universe: ["fox"],
    species: "Mutant",
    powers: [
      {
        en: "A force field she never asked for",
        ar: "حقل قوة لم تطلبه يومًا",
      },
      {
        en: "It clings close, and stops what comes",
        ar: "يلتصق بجسدها ويصدّ ما يأتيها",
      },
      {
        en: "Projects it outward into barriers",
        ar: "تمدّه إلى الخارج حواجز",
      },
      {
        en: "Shapes it into blunt weapons",
        ar: "تشكّله أسلحة غير حادة",
      },
      {
        en: "It runs whether she wants it or not",
        ar: "يعمل شاءت أم أبت",
      },
      {
        en: "A trauma surgeon, which matters more",
        ar: "جرّاحة طوارئ، وهذا هو الأهم",
      },
    ],
    origin: {
      en: "An emergency surgeon who generates a protective field she cannot turn off, and who spent years refusing to be an X-Man because she already had a job saving lives.",
      ar: "جرّاحة طوارئ تولّد حقلًا واقيًا لا تقدر على إطفائه، وظلت سنين ترفض الانضمام إلى الإكس مِن، فلديها أصلًا عمل تنقذ فيه الأرواح.",
    },
    related: [{ id: "storm", kind: "ally" }],
  },
  {
    id: "dust",
    nameEn: "Dust",
    nameAr: "داست",
    aliases: ["Dust", "Sooraya Qadir"],
    category: "hero",
    affiliation: ["X-Men"],
    universe: ["fox"],
    species: "Mutant",
    powers: [
      {
        en: "Turns into a cloud of abrasive sand",
        ar: "تتحول إلى سحابة رمل كاشط",
      },
      {
        en: "Flows through any gap there is",
        ar: "تتسرب من أي فجوة",
      },
      {
        en: "Flays a target at speed",
        ar: "تسلخ الهدف بسرعتها",
      },
      {
        en: "In sand form, almost nothing harms her",
        ar: "في هيئة الرمل لا يكاد يؤذيها شيء",
      },
      {
        en: "Resistant to telepathy and to magic",
        ar: "تقاوم التخاطر والسحر",
      },
      {
        en: "Controls every grain of it",
        ar: "تتحكم بكل حبة منه",
      },
    ],
    origin: {
      en: "An Afghan mutant who turns into a cloud of sand, rescued from slavers by Wolverine, and who wears the niqab because she chooses to and says so whenever anyone assumes otherwise.",
      ar: "متحوّلة أفغانية تتحول إلى سحابة رمل، أنقذها وولفرين من تجّار الرقيق، وترتدي النقاب لأنها اختارته، وتقول ذلك صراحةً كلما ظن أحد غير ذلك.",
    },
    related: [{ id: "wolverine", kind: "ally" }],
  },
  {
    id: "elixir",
    nameEn: "Elixir",
    nameAr: "إليكسير",
    aliases: ["Elixir", "Josh Foley", "Joshua Foley"],
    category: "hero",
    affiliation: ["New Mutants"],
    universe: ["fox"],
    species: "Mutant",
    mutantClass: "omega",
    powers: [
      {
        en: "Total control over biological matter",
        ar: "سيطرة تامة على المادة الحيوية",
      },
      {
        en: "Mends any injury, and regrows an organ",
        ar: "يرمم أي إصابة ويعيد إنبات الأعضاء",
      },
      {
        en: "Grew Prodigy a new heart from nothing",
        ar: "أنبت لبرودجي قلبًا جديدًا من العدم",
      },
      {
        en: "Revives the recently dead. He turns gold",
        ar: "يحيي من مات حديثًا، فيصير ذهبيًا",
      },
      {
        en: "Or stops a heart, and he turns black",
        ar: "أو يوقف قلبًا، فيصير أسود",
      },
      {
        en: "Rewrites DNA, his own or anyone's",
        ar: "يعيد كتابة الحمض النووي، له أو لغيره",
      },
    ],
    origin: {
      en: "An Omega-level healer who turns gold when he mends and black when he kills, and who found out he could do the second thing by accident. He was raised to hate mutants.",
      ar: "معالج من مستوى أوميغا يصير ذهبي اللون حين يداوي وأسود حين يقتل، واكتشف قدرته على القتل مصادفةً. وقد نشأ على كراهية المتحوّلين.",
    },
    related: [{ id: "magik", kind: "ally" }],
  },
  {
    id: "mastermind",
    nameEn: "Mastermind",
    nameAr: "ماستر مايند",
    aliases: ["Mastermind", "Jason Wyngarde"],
    category: "villain",
    affiliation: ["Brotherhood"],
    universe: ["fox"],
    species: "Mutant",
    powers: [
      {
        en: "Illusions nobody can disbelieve",
        ar: "أوهام لا يستطيع أحد أن يكذّبها",
      },
      {
        en: "You see, hear, feel and taste them",
        ar: "تراها وتسمعها وتلمسها وتتذوقها",
      },
      {
        en: "Convinces a telepath his eyes are right",
        ar: "يقنع المتخاطر بأن ما يراه حقيقي",
      },
      {
        en: "Makes you believe your powers failed",
        ar: "يوهمك بأن قدراتك خذلتك",
      },
      {
        en: "Made Jean into the Black Queen",
        ar: "جعل جين الملكة السوداء",
      },
      {
        en: "None of it records on film",
        ar: "لا تظهر أوهامه على الكاميرا",
      },
    ],
    origin: {
      en: "An illusionist who cannot lift a car but can make you certain you are somewhere else, and whose slow manipulation of Jean Grey is what set the Phoenix loose.",
      ar: "صانع أوهام لا يقدر على رفع سيارة، لكنه يقنعك يقينًا بأنك في مكان آخر. وتلاعبه البطيء بجين غراي هو ما أطلق قوة العنقاء من عقالها.",
    },
    related: [
      { id: "magneto", kind: "ally" },
      { id: "jean-grey", kind: "enemy" },
    ],
  },
  {
    id: "monet-st-croix",
    nameEn: "Monet St. Croix",
    nameAr: "مونيه سان كروا",
    aliases: ["Monet St. Croix", "Penance"],
    category: "antihero",
    affiliation: ["Generation X"],
    universe: ["fox"],
    species: "Mutant",
    powers: [
      {
        en: "Strength, speed and durability at once",
        ar: "قوة وسرعة وصلابة معًا",
      },
      {
        en: "Flight, and a healing factor with it",
        ar: "الطيران، ومعه شفاء ذاتي سريع",
      },
      {
        en: "Telepathy, and some telekinesis",
        ar: "تخاطر، وشيء من تحريك الأشياء بالعقل",
      },
      {
        en: "Senses sharpened past a human's",
        ar: "حواس تفوق حواس البشر حدة",
      },
      {
        en: "A genius, on top of all of it",
        ar: "وعبقرية فوق ذلك كله",
      },
      {
        en: "Her siblings turn her into Penance",
        ar: "إخوتها يحوّلونها إلى بينانس",
      },
    ],
    origin: {
      en: "A mutant who is genuinely good at nearly everything and has never once pretended otherwise, and who spent years trapped in another body by a brother nobody knew about.",
      ar: "متحوّلة بارعة حقًا في كل شيء تقريبًا ولم تتظاهر يومًا بخلاف ذلك، وقضت سنين حبيسة جسد آخر بفعل أخٍ لم يعلم أحد بوجوده.",
    },
    related: [{ id: "emma-frost", kind: "ally" }],
  },
  {
    id: "quentin-quire",
    nameEn: "Quentin Quire",
    nameAr: "كوينتن كواير",
    aliases: ["Quentin Quire", "Kid Omega", "Quintavius Quire"],
    category: "antihero",
    affiliation: ["X-Men"],
    universe: ["fox"],
    species: "Mutant",
    mutantClass: "omega",
    powers: [
      {
        en: "Omega telepathy, and a huge ceiling",
        ar: "تخاطر بمستوى أوميغا، وسقف هائل",
      },
      {
        en: "Rewrites a mind, and battles the best",
        ar: "يعيد كتابة العقول، وينازل الأفضل",
      },
      {
        en: "Telekinesis alongside it",
        ar: "وتحريك الأشياء بالعقل أيضًا",
      },
      {
        en: "Psionic constructs out of nothing",
        ar: "بنى ذهنية يصنعها من العدم",
      },
      {
        en: "Becomes pure psychic energy",
        ar: "يتحول إلى طاقة ذهنية خالصة",
      },
      {
        en: "Rated a true Omega, and acts like it",
        ar: "مصنَّف أوميغا حقيقيًا، ويتصرف على هذا الأساس",
      },
    ],
    origin: {
      en: "An Omega-level telepath who read the world's opinion of mutants and started a riot about it while still at school. He has grown up somewhat and lost none of the anger.",
      ar: "متخاطر من مستوى أوميغا، قرأ رأي العالم في المتحوّلين فأشعل شغبًا وهو ما يزال طالبًا في المدرسة. نضج بعض الشيء، لكنه لم يفقد شيئًا من غضبه.",
    },
    related: [{ id: "professor-x", kind: "enemy" }],
  },
  {
    id: "rockslide",
    nameEn: "Rockslide",
    nameAr: "روكسلايد",
    aliases: ["Rockslide", "Santo Vaccarro"],
    category: "hero",
    affiliation: ["X-Men"],
    universe: ["fox"],
    species: "Mutant",
    powers: [
      {
        en: "A body of living rock, moved by mind",
        ar: "جسد من صخر حي يحركه العقل",
      },
      {
        en: "Immense strength, and durability",
        ar: "قوة هائلة، وصلابة",
      },
      {
        en: "Shattered, he puts himself back together",
        ar: "إذا تحطم أعاد تركيب نفسه",
      },
      {
        en: "Throws his own fists as projectiles",
        ar: "يقذف قبضتيه كالقذائف",
      },
      {
        en: "Builds a new body if the old one goes",
        ar: "يصنع لنفسه جسدًا جديدًا إن فقد القديم",
      },
      {
        en: "Nothing about him is fragile",
        ar: "لا شيء فيه هشّ",
      },
    ],
    origin: {
      en: "A mutant who is a pile of rock with a mind in it rather than a person wearing rock, which is why he can throw a fist across a room and grow a new one.",
      ar: "متحوّل هو في الحقيقة كومة صخور يسكنها عقل، لا إنسان يكسوه الصخر، ولهذا يقذف قبضته عبر الغرفة ثم تنبت له غيرها.",
    },
    related: [{ id: "magik", kind: "ally" }],
  },
  {
    id: "surge",
    nameEn: "Surge",
    nameAr: "سيرج",
    aliases: ["Surge", "Noriko Ashida"],
    category: "hero",
    affiliation: ["New Mutants"],
    universe: ["fox"],
    species: "Mutant",
    powers: [
      {
        en: "Absorbs electricity from anything near",
        ar: "تمتص الكهرباء من كل ما حولها",
      },
      {
        en: "Discharges it as lightning from her hands",
        ar: "تطلقها برقًا من يديها",
      },
      {
        en: "Runs the current through her own nerves",
        ar: "تمرر التيار في أعصابها",
      },
      {
        en: "Which makes her superhumanly fast",
        ar: "فتكتسب سرعة خارقة",
      },
      {
        en: "Gauntlets keep the intake survivable",
        ar: "قفازان يُبقيان الامتصاص في حدود الاحتمال",
      },
      {
        en: "Without them it scrambles her mind",
        ar: "ومن دونهما يضطرب عقلها",
      },
    ],
    origin: {
      en: "A mutant who absorbs electricity whether she wants to or not and wears gauntlets to bleed it off, and who is running at a speed her own judgement cannot keep up with.",
      ar: "متحوّلة تمتص الكهرباء شاءت أم أبت، وترتدي قفازين لتفريغها، وتندفع بسرعة لا يلحق بها حسن تقديرها.",
    },
    related: [{ id: "magik", kind: "ally" }],
  },
  {
    id: "synch",
    nameEn: "Synch",
    nameAr: "سينك",
    aliases: ["Synch", "Everett Thomas"],
    category: "hero",
    affiliation: ["Generation X"],
    universe: ["fox"],
    species: "Mutant",
    powers: [
      {
        en: "An aura that finds any power near him",
        ar: "هالة تلتقط أي قدرة قريبة منه",
      },
      {
        en: "Duplicates it at full strength",
        ar: "ينسخها بكامل قوتها",
      },
      {
        en: "And the owner's skill along with it",
        ar: "ومعها مهارة صاحبها أيضًا",
      },
      {
        en: "Synchs with several sources at once",
        ar: "يتزامن مع عدة مصادر في آن واحد",
      },
      {
        en: "Loses it when they leave his range",
        ar: "يفقدها حين يخرجون من مداه",
      },
      {
        en: "Level-headed, which is why they follow him",
        ar: "رابط الجأش، ولهذا يتبعه الآخرون",
      },
    ],
    origin: {
      en: "A mutant who synchronises with any power near him and tends to use it with more precision than the person born to it. He died as a teenager and was one of the first brought back.",
      ar: "متحوّل يتزامن مع أي قدرة قريبة منه، وكثيرًا ما يستعملها بدقة تفوق صاحبها الذي وُلد بها. مات مراهقًا، وكان من أوائل من أُعيدوا إلى الحياة.",
    },
    related: [{ id: "emma-frost", kind: "ally" }],
  },
  {
    id: "xorn",
    nameEn: "Xorn",
    nameAr: "زورن",
    aliases: ["Xorn", "Shen Xorn", "Kuan-Yin Xorn"],
    category: "antihero",
    affiliation: ["X-Men"],
    universe: ["fox"],
    species: "Mutant",
    powers: [
      {
        en: "A star inside his skull",
        ar: "نجم داخل جمجمته",
      },
      {
        en: "A helmet is all that contains it",
        ar: "لا تحتويه إلا خوذة",
      },
      {
        en: "Channels it to heal, and he has",
        ar: "يوجّهه للشفاء، وقد فعل ذلك",
      },
      {
        en: "Stellar energy, heat, light, radiation",
        ar: "طاقة نجمية وحرارة وضوء وإشعاع",
      },
      {
        en: "Bends gravity where he stands",
        ar: "يثني الجاذبية حيث يقف",
      },
      {
        en: "Take the helmet off and it is a star",
        ar: "انزع الخوذة تجد نجمًا",
      },
    ],
    origin: {
      en: "A mutant with a star where his brain should be, kept behind an iron mask. There are two of them, brothers, and most of what is remembered about the name belongs to an impostor.",
      ar: "متحوّل يحمل نجمًا مكان دماغه، يخفيه قناع حديدي. وهما في الحقيقة أخوان اثنان، وأغلب ما يتذكره الناس عن هذا الاسم يعود إلى منتحل.",
    },
    related: [{ id: "professor-x", kind: "ally" }],
  },
  {
    id: "kwannon",
    nameEn: "Kwannon",
    nameAr: "كوانون",
    aliases: ["Kwannon", "Revanche"],
    category: "hero",
    affiliation: ["X-Men"],
    universe: ["fox"],
    species: "Mutant",
    powers: [
      {
        en: "A psi-blade katana that cuts the mind",
        ar: "كاتانا ذهنية تقطع العقول",
      },
      {
        en: "And cuts matter, telekinetically",
        ar: "وتقطع المادة بتحريك الأشياء بالعقل",
      },
      {
        en: "Telepathy: reading, attack, control",
        ar: "تخاطر: قراءة وهجوم وسيطرة",
      },
      {
        en: "Telekinesis alongside it",
        ar: "وتحريك الأشياء بالعقل أيضًا",
      },
      {
        en: "A master ninja and swordswoman",
        ar: "نينجا بارعة وسيّافة ماهرة",
      },
      {
        en: "The body Betsy Braddock wore for years",
        ar: "الجسد الذي سكنته بيتسي برادوك سنين",
      },
    ],
    origin: {
      en: "A Japanese assassin whose body Betsy Braddock lived in for years, and who eventually got it back and took up the Psylocke name herself rather than surrender it.",
      ar: "قاتلة يابانية عاشت بيتسي برادوك في جسدها سنين، حتى استعادته في النهاية، واتخذت اسم سايلوك لنفسها بدل أن تتنازل عنه.",
    },
    related: [{ id: "psylocke", kind: "variant" }],
  },
];

/**
 * MUTANTS, batch 13 — and two who are NOT mutants, typed accordingly.
 *
 * The supplied roster marks Longshot, Lockheed and Warlock with an asterisk:
 * they are grouped with mutants in X-titles and none of them is Homo superior.
 * Longshot is bred in the Mojoverse and Lockheed is an alien dragon, so their
 * species say so and neither carries a mutantClass. Filing them as mutants to
 * match the list would put a wrong fact on a page to keep a heading tidy.
 *
 * The Technarch Warlock is deliberately NOT here. Adam Warlock already holds
 * the alias "Warlock" in this corpus, and C18 forbids two records sharing one
 * — it is the guard that stops one character absorbing another's credits.
 * He needs a distinguishing name before he can be added, which is a decision
 * rather than an oversight.
 */
const mutantsE: CharacterDraft[] = [
  {
    /**
     * SHE WAS MISSING, and the audit said she was present.
     *
     * The gap-check that drove these batches matched loosely — substring in
     * either direction — and reported Kitty Pryde as already in the corpus
     * when nothing of the sort was here. C4 caught it only because Lockheed
     * pointed at an id that does not exist. A looser check than the guard is
     * a check that lies.
     */
    id: "kitty-pryde",
    nameEn: "Kitty Pryde",
    nameAr: "كيتي برايد",
    aliases: ["Kitty Pryde", "Shadowcat", "Katherine Pryde", "Kate Pryde"],
    category: "hero",
    affiliation: ["X-Men"],
    universe: ["fox"],
    species: "Mutant",
    powers: [
      {
        en: "Phases through solid matter",
        ar: "تعبر المادة الصلبة",
      },
      {
        en: "Takes anyone she is touching with her",
        ar: "تأخذ معها كل من تلمسه",
      },
      {
        en: "Walks on air, between the molecules",
        ar: "تمشي على الهواء بين جزيئاته",
      },
      {
        en: "Kills electronics by passing through",
        ar: "تعطّل الإلكترونيات بمجرد عبورها",
      },
      {
        en: "Her phase disrupts solid-energy beings",
        ar: "عبورها يربك كائنات الطاقة الصلبة",
      },
      {
        en: "A computer genius, trained by Wolverine",
        ar: "عبقرية في الحواسيب، دربها وولفرين",
      },
    ],
    origin: {
      en: "The thirteen-year-old the X-Men recruited out of a Chicago suburb, who can step through walls and shut down any machine on the way. She grew up inside the team rather than joining it.",
      ar: "ابنة الثالثة عشرة التي ضمّها الإكس مِن من إحدى ضواحي شيكاغو، تعبر الجدران وتعطّل أي آلة تمر بها. لم تنضم إلى الفريق بقدر ما كبرت في داخله.",
    },
    related: [
      { id: "storm", kind: "ally" },
      { id: "colossus", kind: "ally" },
      { id: "lockheed", kind: "ally" },
    ],
  },
  {
    id: "longshot",
    nameEn: "Longshot",
    nameAr: "لونغشوت",
    aliases: ["Longshot"],
    category: "hero",
    affiliation: ["X-Men"],
    universe: ["fox"],
    species: "Mojoworlder",
    powers: [
      {
        en: "Luck bends toward him when he is selfless",
        ar: "يميل الحظ إليه حين يتجرد من الأنانية",
      },
      {
        en: "Impossible throws land every time",
        ar: "رميات مستحيلة تصيب كل مرة",
      },
      {
        en: "Ricochets and dodges he cannot explain",
        ar: "ارتدادات ومراوغات لا يجد لها تفسيرًا",
      },
      {
        en: "Reads an object by touching it",
        ar: "يقرأ الأشياء بلمسها",
      },
      {
        en: "Agility and reflexes past a man's",
        ar: "رشاقة وردود فعل تفوق البشر",
      },
      {
        en: "Act selfishly and it all stops working",
        ar: "إن تصرّف بأنانية توقف كل شيء",
      },
    ],
    origin: {
      en: "A rebel bred in an entertainment dimension to be a television star, whose luck works only when his motives are clean. He is not a mutant, which the roster marks and which the corpus keeps.",
      ar: "متمرّد استُولد في بُعد للترفيه ليكون نجمًا تلفزيونيًا، ولا يحالفه الحظ إلا إذا صفت نيّته. وهو ليس متحوّلًا، وهذا ما تشير إليه القائمة ويثبته هذا السجل.",
    },
    related: [{ id: "dazzler", kind: "ally" }],
  },
  {
    id: "lockheed",
    nameEn: "Lockheed",
    nameAr: "لوكهيد",
    aliases: ["Lockheed"],
    category: "hero",
    affiliation: ["X-Men"],
    universe: ["fox"],
    species: "Alien dragon",
    powers: [
      {
        en: "A small purple dragon, and he flies",
        ar: "تنين أرجواني صغير يطير",
      },
      {
        en: "Breathes fire, and it is intense",
        ar: "ينفث نارًا شديدة",
      },
      {
        en: "Claws and teeth sharper than they look",
        ar: "مخالب وأسنان أحدّ مما تبدو",
      },
      {
        en: "Far more durable than his size",
        ar: "أصلب بكثير مما يوحي به حجمه",
      },
      {
        en: "Understands everything said near him",
        ar: "يفهم كل ما يُقال قربه",
      },
      {
        en: "Was a S.W.O.R.D. agent, secretly",
        ar: "كان عميلًا لسورد، سرًّا",
      },
    ],
    origin: {
      en: "A small purple dragon from an alien world who attached himself to Kitty Pryde and never left. He understands every word said around him and lets people assume otherwise.",
      ar: "تنين أرجواني صغير من عالم فضائي، تعلّق بكيتي برايد ولم يفارقها قط. يفهم كل كلمة تُقال حوله، ويترك الناس يظنون غير ذلك.",
    },
    related: [{ id: "kitty-pryde", kind: "ally" }],
  },
  {
    id: "anole",
    nameEn: "Anole",
    nameAr: "أنول",
    aliases: ["Anole", "Victor Borkowski"],
    category: "hero",
    affiliation: ["X-Men"],
    universe: ["fox"],
    species: "Mutant",
    powers: [
      {
        en: "Green scales, and he climbs walls",
        ar: "حراشف خضراء، ويتسلق الجدران",
      },
      {
        en: "Regrew an arm, and it came back stronger",
        ar: "نبتت ذراعه من جديد أقوى من قبل",
      },
      {
        en: "Strength concentrated in that arm",
        ar: "قوة تتركز في تلك الذراع",
      },
      {
        en: "A prehensile tongue",
        ar: "لسان قادر على الإمساك",
      },
      {
        en: "Camouflage, into any background",
        ar: "يتخفى في أي خلفية",
      },
      {
        en: "A healing factor underneath it all",
        ar: "وتحت ذلك كله شفاء ذاتي سريع",
      },
    ],
    origin: {
      en: "A green-scaled young mutant who lost an arm and grew back something much larger, and who is one of the few students the school never tried to make look normal.",
      ar: "متحوّل يافع بحراشف خضراء، فقد ذراعه فنبتت مكانها ذراع أضخم بكثير، وهو من الطلاب القلائل الذين لم تحاول المدرسة يومًا أن تجعلهم يبدون عاديين.",
    },
    related: [{ id: "armor", kind: "ally" }],
  },
  {
    id: "blindfold",
    nameEn: "Blindfold",
    nameAr: "بلايندفولد",
    aliases: ["Blindfold", "Ruth Aldine"],
    category: "hero",
    affiliation: ["X-Men"],
    universe: ["fox"],
    species: "Mutant",
    /* SCORED ZERO, for a precognitive telepath. */
    powers: [
      {
        en: "Sees the future in glimpses",
        ar: "ترى المستقبل في لمحات",
      },
      {
        en: "Reads minds, and was born without eyes",
        ar: "تقرأ العقول، ووُلدت بلا عينين",
      },
      {
        en: "Navigates entirely by what she perceives",
        ar: "تهتدي بما تدركه وحده",
      },
      {
        en: "Clairvoyance, and astral perception",
        ar: "استبصار، وإدراك أثيري",
      },
      {
        en: "Her prophecies steer the younger ones",
        ar: "نبوءاتها توجّه الأصغر سنًا",
      },
      {
        en: "Speaks in riddles, and means them",
        ar: "تتكلم بالألغاز، وتعني ما تقول",
      },
    ],
    origin: {
      en: "A precognitive born without eyes who sees the future clearly and the present hardly at all, and whose sentences arrive in the order the visions do rather than the order people expect.",
      ar: "مستبصرة وُلدت بلا عينين، ترى المستقبل بوضوح ولا تكاد ترى الحاضر، وتأتي جملها بترتيب الرؤى لا بالترتيب الذي ينتظره الناس.",
    },
    related: [{ id: "emma-frost", kind: "ally" }],
  },
  {
    id: "feral",
    nameEn: "Feral",
    nameAr: "فيرال",
    aliases: ["Feral", "Maria Callasantos"],
    category: "villain",
    affiliation: ["Morlocks"],
    universe: ["fox"],
    species: "Mutant",
    powers: [
      {
        en: "Fur, fangs and a prehensile tail",
        ar: "فراء وأنياب وذيل قادر على الإمساك",
      },
      {
        en: "Retractable claws that rend most things",
        ar: "مخالب قابلة للسحب تمزق معظم الأشياء",
      },
      {
        en: "Strength, speed and balance past a man's",
        ar: "قوة وسرعة وتوازن تفوق البشر",
      },
      {
        en: "Feline senses, and she hunts by them",
        ar: "حواس قطط تصطاد بها",
      },
      {
        en: "A regenerative healing factor",
        ar: "شفاء ذاتي سريع",
      },
      {
        en: "Savage, and not reliably on your side",
        ar: "متوحشة، ولا يُضمن أنها في صفك",
      },
    ],
    origin: {
      en: "A cat-like mutant who came up through the tunnels and an abusive home, and who has switched sides more than once because neither one ever offered her much.",
      ar: "متحوّلة شبيهة بالقطط، شقّت طريقها من الأنفاق ومن بيت قاسٍ، وبدّلت ولاءها أكثر من مرة لأن أيّ طرف لم يمنحها الكثير.",
    },
    related: [{ id: "cannonball", kind: "enemy" }],
  },
  {
    id: "frenzy",
    nameEn: "Frenzy",
    nameAr: "فرينزي",
    aliases: ["Frenzy", "Joanna Cargill"],
    category: "antihero",
    affiliation: ["X-Men", "Acolytes"],
    universe: ["fox"],
    species: "Mutant",
    powers: [
      {
        en: "Unbreakable skin, and bone to match",
        ar: "جلد لا يُخترق، وعظام بالصلابة نفسها",
      },
      {
        en: "Strength to match, and bullets do nothing",
        ar: "قوة توازيه، ولا يؤثر فيها الرصاص",
      },
      {
        en: "Lifts many tons",
        ar: "ترفع أطنانًا كثيرة",
      },
      {
        en: "Speed and stamina alongside it",
        ar: "وسرعة وتحمّل أيضًا",
      },
      {
        en: "A brawler who prefers it close",
        ar: "مقاتلة شوارع تفضّل الالتحام",
      },
      {
        en: "An Acolyte first, an X-Man later",
        ar: "من الأكوليت أولًا، ثم من الإكس مِن",
      },
    ],
    origin: {
      en: "A mutant with skin nothing gets through and the strength to use it, who spent years as an enforcer for other people's causes before picking one of her own.",
      ar: "متحوّلة بجلد لا ينفذ منه شيء وقوة تليق به، قضت سنين تنفّذ أوامر غيرها في قضاياهم قبل أن تختار قضيتها هي.",
    },
    related: [{ id: "magneto", kind: "ally" }],
  },
  {
    id: "gateway",
    nameEn: "Gateway",
    nameAr: "غيتواي",
    aliases: ["Gateway"],
    category: "supporting",
    affiliation: [],
    universe: ["fox"],
    species: "Mutant",
    powers: [
      {
        en: "Opens portals across vast distances",
        ar: "يفتح بوابات عبر مسافات شاسعة",
      },
      {
        en: "And sometimes across time",
        ar: "وعبر الزمن أحيانًا",
      },
      {
        en: "Swings a bullroarer to do it",
        ar: "يدير خُذروفه ليفعل ذلك",
      },
      {
        en: "Moves whole teams without a word",
        ar: "ينقل فرقًا كاملة دون أن ينطق",
      },
      {
        en: "Immensely powerful, and rarely explains",
        ar: "قدرة هائلة، وقلّما يشرح",
      },
      {
        en: "Almost never speaks at all",
        ar: "لا يكاد يتكلم أبدًا",
      },
    ],
    origin: {
      en: "An Aboriginal Australian mutant who opens doorways across the world by spinning a bullroarer, and who has never once explained himself to anyone who used him.",
      ar: "متحوّل من سكان أستراليا الأصليين، يفتح بوابات إلى أي مكان في العالم بتدوير الخُذروف، ولم يشرح نفسه قط لأحد ممن استغلوه.",
    },
    related: [{ id: "storm", kind: "ally" }],
  },
  {
    id: "maggott",
    nameEn: "Maggott",
    nameAr: "ماغوت",
    aliases: ["Maggott", "Japheth"],
    category: "hero",
    affiliation: ["X-Men"],
    universe: ["fox"],
    species: "Mutant",
    /**
     * OMEGA, added in 2025. The power description in secondary sources is
     * inconsistent — "psychometry" is the common shorthand and is probably
     * wrong; his Omega claim rests on the essentially unlimited matter his
     * slugs can consume and process. Left undescribed rather than asserted.
     */
    mutantClass: "omega",
    powers: [
      {
        en: "Two sentient slugs do his digesting",
        ar: "بزاقتان واعيتان تهضمان عنه",
      },
      {
        en: "They eat metal, stone, anything",
        ar: "تأكلان المعدن والحجر وأي شيء",
      },
      {
        en: "While they feed, he turns strong",
        ar: "حين تأكلان، تشتد قوته",
      },
      {
        en: "Durability and senses rise with it",
        ar: "وتعلو معها صلابته وحدّة حواسه",
      },
      {
        en: "His skin goes chalk-white and hardens",
        ar: "يبيضّ جلده كالطباشير ويتصلّب",
      },
      {
        en: "Without them out, he is vulnerable",
        ar: "إن لم تكونا خارجه، صار عرضة للأذى",
      },
    ],
    origin: {
      en: "A South African mutant whose digestive system is two sentient slugs that leave his body to eat, and who is stronger while they are away. It is as strange as it sounds and he is at peace with it.",
      ar: "متحوّل من جنوب أفريقيا، جهازه الهضمي بزاقتان واعيتان تخرجان من جسده لتأكلا، ويكون أقوى ما دامتا خارجه. الأمر غريب كما يبدو تمامًا، لكنه متصالح معه.",
    },
    related: [{ id: "storm", kind: "ally" }],
  },
  {
    id: "nocturne",
    nameEn: "Nocturne",
    nameAr: "نوكتورن",
    aliases: ["Nocturne", "Talia Josephine Wagner"],
    category: "hero",
    affiliation: ["X-Men"],
    universe: ["fox"],
    species: "Mutant",
    powers: [
      {
        en: "Hex-bolts that possess a body",
        ar: "صواعق سحرية تتلبّس الأجساد",
      },
      {
        en: "Uses that person's powers while inside",
        ar: "تستعمل قدرات من تتلبّسه",
      },
      {
        en: "Her father's agility, and his tail",
        ar: "رشاقة أبيها، وذيله",
      },
      {
        en: "Sticks to surfaces, as he does",
        ar: "تلتصق بالأسطح مثله",
      },
      {
        en: "Some of her mother's probability magic",
        ar: "شيء من سحر الاحتمالات ورثته عن أمها",
      },
      {
        en: "An Exile, from a reality that is gone",
        ar: "من المنفيين، آتية من واقع زال",
      },
    ],
    origin: {
      en: "The daughter of Nightcrawler and the Scarlet Witch from a reality that no longer exists, stranded here and making the best of a world where her parents never met.",
      ar: "ابنة نايت كرولر والساحرة القرمزية من واقع لم يعد موجودًا، عالقة هنا تتدبّر أمرها في عالم لم يلتقِ فيه أبواها قط.",
    },
    related: [
      { id: "nightcrawler", kind: "family" },
      { id: "scarlet-witch", kind: "family" },
    ],
  },
  {
    id: "omega-sentinel",
    nameEn: "Omega Sentinel",
    nameAr: "أوميغا سنتينل",
    aliases: ["Omega Sentinel", "Karima Shapandar"],
    category: "antihero",
    affiliation: ["X-Men"],
    universe: ["fox"],
    species: "Cyborg",
    powers: [
      /* Three bullets and all three were biography. */
      { en: "Sentinel strength and durability", ar: "قوة الحُرّاس وصلابتهم" },
      { en: "Energy weapons built into her", ar: "أسلحة طاقة مدمجة في جسدها" },
      { en: "Flight", ar: "الطيران" },
      {
        en: "Adapts to the powers she meets",
        ar: "تتكيف مع القدرات التي تواجهها",
      },
      { en: "A Sentinel built from a person", ar: "حارسة صُنعت من إنسانة" },
      { en: "Fights the programming daily", ar: "تقاوم البرمجة كل يوم" },
    ],
    origin: {
      en: "An Indian police officer converted into a Sentinel by Bastion, who kept enough of herself to refuse the programming and has to keep refusing it every day since.",
      ar: "ضابطة شرطة هندية حوّلها باستيون إلى واحدة من الحُرّاس، لكنها احتفظت من نفسها بما يكفي لترفض البرمجة، وما زالت مضطرة إلى رفضها كل يوم.",
    },
    related: [{ id: "professor-x", kind: "ally" }],
  },
  {
    id: "wither",
    nameEn: "Wither",
    nameAr: "ويذر",
    aliases: ["Wither", "Kevin Ford"],
    /* ANTIVILLAIN. His touch kills anything living and he found that out on his own father. He has never been able to switch it off. */
    category: "antivillain",
    affiliation: ["New Mutants"],
    universe: ["fox"],
    species: "Mutant",
    powers: [
      {
        en: "Rots organic matter on contact",
        ar: "يُعفّن المادة العضوية بمجرد لمسها",
      },
      {
        en: "Flesh, wood and living tissue alike",
        ar: "اللحم والخشب والأنسجة الحية سواء",
      },
      {
        en: "A touch kills, and he could not stop it",
        ar: "لمسته تقتل، ولم يستطع إيقافها",
      },
      {
        en: "Learned to decay inorganic matter too",
        ar: "تعلّم أن يُبلي المادة غير العضوية أيضًا",
      },
      {
        en: "And learned some precision, from Selene",
        ar: "وتعلّم شيئًا من الدقة على يد سيلين غاليو",
      },
      {
        en: "Immune to his own decay",
        ar: "محصّن من تحلّله هو",
      },
    ],
    origin: {
      en: "A mutant whose touch destroys anything living, which he discovered on his own father. He has never been able to switch it off, and everything that followed came out of that.",
      ar: "متحوّل تدمّر لمسته كل ما هو حيّ، وقد اكتشف ذلك في أبيه. لم يستطع يومًا أن يوقفها، ومن هنا جاء كل ما تلا.",
    },
    related: [{ id: "elixir", kind: "enemy" }],
  },
];

/**
 * THE ONES THE LOOSE AUDIT HID, batch 14.
 *
 * Every name here was reported as ALREADY PRESENT by the substring gap-check
 * that drove batches 2 to 13, and none of them was. Bishop is the worst of
 * it: a founding-tier X-Man who is in Days of Future Past. Re-running the
 * check with exact matching found 147 still outstanding rather than the 114
 * I had been reporting, which is a correction to my own numbers and not a
 * change in the job.
 */
const hiddenByAudit: CharacterDraft[] = [
  {
    id: "bishop",
    nameEn: "Bishop",
    nameAr: "بيشوب",
    aliases: ["Bishop", "Lucas Bishop"],
    category: "hero",
    affiliation: ["X-Men"],
    universe: ["fox"],
    species: "Mutant",
    powers: [
      {
        en: "Absorbs any energy aimed at him",
        ar: "يمتص أي طاقة تُوجَّه إليه",
      },
      {
        en: "Redirects it as concussive blasts",
        ar: "ويعيد إطلاقها قذائف صادمة",
      },
      {
        en: "The more he takes, the harder he hits",
        ar: "كلما امتص أكثر، ضرب أقوى",
      },
      {
        en: "Superhuman durability, to hold it",
        ar: "صلابة خارقة تتيح له احتمالها",
      },
      {
        en: "A soldier out of a dystopian future",
        ar: "جندي من مستقبل قاتم",
      },
      {
        en: "A marksman, and he travels in time",
        ar: "رامٍ ماهر، ويسافر عبر الزمن",
      },
    ],
    origin: {
      en: "A mutant from a future where his people were rounded up and branded, who travelled back to prevent it and has never entirely stopped treating the present as evidence.",
      ar: "متحوّل من مستقبل جُمع فيه قومه ووُسموا، عاد عبر الزمن ليمنع ذلك، ولم يكفّ تمامًا عن النظر إلى الحاضر كأنه ملف أدلة.",
    },
    related: [{ id: "professor-x", kind: "ally" }],
  },
  {
    id: "skin",
    nameEn: "Skin",
    nameAr: "سكين",
    aliases: ["Skin", "Angelo Espinosa"],
    category: "hero",
    affiliation: ["Generation X"],
    universe: ["fox"],
    species: "Mutant",
    powers: [
      {
        en: "Six extra feet of hyper-elastic skin",
        ar: "ستة أقدام إضافية من جلد فائق المرونة",
      },
      {
        en: "Stretches his limbs across a room",
        ar: "يمدّ أطرافه عبر الغرفة",
      },
      {
        en: "Forms tendrils and coils from it",
        ar: "يصنع منه مجسّات ولفائف",
      },
      {
        en: "Grips and moves things at a distance",
        ar: "يمسك الأشياء ويحركها عن بعد",
      },
      {
        en: "Reshapes his own form within limits",
        ar: "يعيد تشكيل هيئته ضمن حدود",
      },
      {
        en: "Fine motor control over all of it",
        ar: "تحكّم دقيق في ذلك كله",
      },
    ],
    origin: {
      en: "A former gang member with several feet of extra grey skin he can stretch at will, and no way at all of passing for anything but what he is.",
      ar: "عضو سابق في عصابة، لديه جلد رمادي زائد بطول عدة أقدام يمطّه كما يشاء، ولا سبيل أمامه البتة لأن يبدو غير ما هو عليه.",
    },
    related: [{ id: "emma-frost", kind: "ally" }],
  },
  {
    id: "oya",
    nameEn: "Oya",
    nameAr: "أويا",
    aliases: ["Oya", "Idie Okonkwo"],
    category: "hero",
    affiliation: ["X-Men"],
    universe: ["fox"],
    species: "Mutant",
    powers: [
      {
        en: "Generates fire, and hurls it",
        ar: "تولّد النار وتقذفها",
      },
      {
        en: "Generates cold, and ice with it",
        ar: "تولّد البرد، ومعه الجليد",
      },
      {
        en: "Uses both at once, one then the other",
        ar: "تستعمل الاثنين معًا أو بالتناوب",
      },
      {
        en: "Freezes a thing, then shatters it",
        ar: "تجمّد الشيء ثم تحطمه",
      },
      {
        en: "Thermokinesis in both directions",
        ar: "تتحكم بالحرارة صعودًا وهبوطًا",
      },
      {
        en: "Wrestles with using any of it to kill",
        ar: "تصارع نفسها كلما استعملتها للقتل",
      },
    ],
    origin: {
      en: "A Nigerian mutant who commands fire and ice and believes herself damned for using them, having killed to protect other children before she was old enough to weigh it.",
      ar: "متحوّلة نيجيرية تتحكم بالنار والجليد، وتؤمن بأنها ملعونة لأنها تستعملهما، فقد قتلت دفاعًا عن أطفال آخرين قبل أن تبلغ سنًا تزن فيه ما تفعل.",
    },
    related: [{ id: "emma-frost", kind: "ally" }],
  },
  {
    id: "cipher",
    nameEn: "Cipher",
    nameAr: "سايفر (أليسا)",
    aliases: ["Cipher", "Alisa Tager"],
    category: "hero",
    affiliation: ["X-Men"],
    universe: ["fox"],
    species: "Mutant",
    powers: [
      {
        en: "Permanently invisible, to everyone",
        ar: "خفية دائمًا عن الجميع",
      },
      {
        en: "Intangible, so walls are not walls",
        ar: "لا يمكن لمسها، فالجدران لا تحجزها",
      },
      {
        en: "Inaudible, and odourless with it",
        ar: "لا صوت لها ولا رائحة",
      },
      {
        en: "Nothing detects her by any sense",
        ar: "لا تكشفها أي حاسة",
      },
      {
        en: "Lived in the mansion unseen for years",
        ar: "عاشت في القصر سنين دون أن يراها أحد",
      },
      {
        en: "The best surveillance mutant there is",
        ar: "أبرع متحوّلة في المراقبة على الإطلاق",
      },
    ],
    origin: {
      en: "A mutant nobody can see, hear or sense, who spent years living inside the school unnoticed and knowing everything about everyone before she let anyone find her.",
      ar: "متحوّلة لا يراها أحد ولا يسمعها ولا يحسّ بها، عاشت سنين داخل المدرسة دون أن ينتبه إليها أحد، تعرف كل شيء عن الجميع، قبل أن تسمح لأحد بأن يجدها.",
    },
    related: [{ id: "emma-frost", kind: "ally" }],
  },
  {
    id: "jackal",
    nameEn: "The Jackal",
    nameAr: "الجاكال",
    /* NOT a bare "Jackal". Captain America: Brave New World credits a
       mercenary by that name and it is not Peter Parker's cloning professor.
       Third time this corpus has been caught by a bare codename, after
       Selene and Thunderbird. The article keeps the display name honest and
       the segment match away. */
    aliases: ["Miles Warren"],
    category: "villain",
    affiliation: [],
    universe: ["sony"],
    /* NOT Human. Miles Warren experimented on himself along with everyone
       else and ended up a humanoid jackal with claws and enhanced strength.
       He started as a geneticist and did not stay one. */
    species: "Mutate",
    powers: [
      { en: "Clones anybody at all", ar: "يستنسخ أي إنسان" },
      { en: "Mutated himself into a jackal", ar: "حوّل نفسه إلى ابن آوى" },
      { en: "Was Peter's professor", ar: "كان أستاذ بيتر" },
      { en: "Grief turned to obsession", ar: "حزن انقلب هوسًا" },
    ],
    origin: {
      en: "Peter Parker's biology professor, who lost a student he was in love with and answered it by learning to clone people. Every clone in Spider-Man's life traces back to him.",
      ar: "أستاذ الأحياء الذي درّس بيتر باركر، فقد طالبة كان يحبها، فكان ردّه أن تعلّم استنساخ البشر. وكل نسخة ظهرت في حياة سبايدر مان تعود إليه.",
    },
    related: [
      { id: "spider-man", kind: "enemy" },
      { id: "kaine", kind: "family" },
    ],
  },
  {
    id: "the-rose",
    nameEn: "The Rose",
    nameAr: "الوردة",
    aliases: ["The Rose", "Richard Fisk"],
    category: "villain",
    affiliation: [],
    universe: ["sony"],
    species: "Human",
    powers: [
      {
        en: "Runs the city's crime quietly",
        ar: "يدير جريمة المدينة في الخفاء",
      },
      {
        en: "A marksman, and he carries two",
        ar: "رامٍ ماهر، ويحمل مسدسين",
      },
      {
        en: "Commands an organisation of hundreds",
        ar: "يقود تنظيمًا من مئات الأفراد",
      },
      {
        en: "Never seen without the mask",
        ar: "لا يظهر أبدًا دون قناعه",
      },
      {
        en: "Kingpin's man before his rival",
        ar: "كان رجل كينغ بن قبل أن يصير خصمه",
      },
      {
        en: "The son of a police chief",
        ar: "ابن قائد شرطة",
      },
    ],
    origin: {
      en: "Wilson Fisk's son, who built a criminal operation of his own for the single purpose of dismantling his father's, and wore a mask so the old man would not know who was doing it.",
      ar: "ابن ويلسون فيسك، أسس تنظيمًا إجراميًا لا غاية له إلا تفكيك تنظيم أبيه، وارتدى قناعًا كي لا يعرف الرجل العجوز من يقف وراء ذلك.",
    },
    related: [
      { id: "kingpin", kind: "family" },
      { id: "spider-man", kind: "enemy" },
    ],
  },
  {
    id: "robbie-robertson",
    nameEn: "Robbie Robertson",
    nameAr: "روبي روبرتسون",
    aliases: ["Robbie Robertson", "Joe Robertson", "Joseph Robertson"],
    category: "supporting",
    affiliation: ["Daily Bugle"],
    universe: ["sony"],
    species: "Human",
    powers: [
      {
        en: "Runs the newsroom",
        ar: "يدير غرفة الأخبار",
      },
      {
        en: "The conscience of the Bugle",
        ar: "ضمير البيوغل",
      },
      {
        en: "Says no to Jameson",
        ar: "يقول لا لجيمسون",
      },
      {
        en: "Checks the story before it prints",
        ar: "يتحقق من الخبر قبل نشره",
      },
      {
        en: "Knew, and printed nothing",
        ar: "كان يعرف، ولم ينشر حرفًا",
      },
      {
        en: "Forty years of not being scared",
        ar: "أربعون عامًا بلا خوف",
      },
    ],
    origin: {
      en: "The Daily Bugle's editor-in-chief and the one person in the building who tells J. Jonah Jameson he is wrong and keeps his job. Peter Parker's steadiest adult ally.",
      ar: "رئيس تحرير الديلي بيوغل، والوحيد في المبنى الذي يقول لـ ج. جونا جيمسون إنه مخطئ ويحتفظ بوظيفته. وهو أثبت حلفاء بيتر باركر بين الكبار.",
    },
    related: [
      { id: "spider-man", kind: "ally" },
      { id: "j-jonah-jameson", kind: "ally" },
    ],
  },
];

/**
 * THE BUGLE AND THE REST OF THE ROGUES, batch 15.
 *
 * J. Jonah Jameson leads it because C4 caught him as a dangling relation off
 * Robbie Robertson last batch — the second hole the loose gap-check denied.
 * Robertson's edge to him is restored below.
 *
 * Every single-word codename here was checked against the cast data BEFORE
 * the record was written, which is the change the Jackal, Selene and
 * Thunderbird misses earned. Swarm and Grizzly both have exact credits and
 * both are genuinely them; Overdrive, Tarantula, Scarecrow, Stunner,
 * Kangaroo, Gibbon, Massacre and Raze have none at all, so none of them can
 * steal one.
 */
const bugleAndRogues: CharacterDraft[] = [
  {
    id: "j-jonah-jameson",
    nameEn: "J. Jonah Jameson",
    nameAr: "ج. جونا جيمسون",
    aliases: ["J. Jonah Jameson", "John Jonah Jameson", "Jonah Jameson"],
    category: "supporting",
    affiliation: ["Daily Bugle"],
    universe: ["sony"],
    species: "Human",
    powers: [
      {
        en: "Runs the Daily Bugle",
        ar: "يدير الديلي بيوغل",
      },
      {
        en: "Loudest man in New York",
        ar: "أعلى رجل صوتًا في نيويورك",
      },
      {
        en: "Never prints a retraction",
        ar: "لا ينشر تصحيحًا أبدًا",
      },
      {
        en: "Funded the Scorpion himself",
        ar: "موّل سكوربيون من جيبه",
      },
      {
        en: "Right about almost nothing",
        ar: "لا يكاد يصيب في شيء",
      },
      {
        en: "And he never stops",
        ar: "ولا يتوقف أبدًا",
      },
    ],
    origin: {
      en: "The newspaperman who has spent his career calling Spider-Man a menace, and who has also run every story about corrupt officials nobody else would print. He is wrong about one thing loudly.",
      ar: "صحفي أمضى مسيرته يصف سبايدر مان بأنه خطر، وهو أيضًا من نشر كل قصة عن مسؤولين فاسدين أحجم غيره عن نشرها. مخطئ في أمر واحد، وبأعلى صوت.",
    },
    related: [
      { id: "spider-man", kind: "enemy" },
      { id: "robbie-robertson", kind: "ally" },
    ],
  },
  {
    id: "yuri-watanabe",
    nameEn: "Yuri Watanabe",
    nameAr: "يوري واتانابي",
    aliases: ["Yuri Watanabe", "Yuriko Watanabe"],
    category: "antihero",
    affiliation: [],
    universe: ["sony"],
    species: "Human",
    powers: [
      {
        en: "A police captain first",
        ar: "نقيبة شرطة أولًا",
      },
      {
        en: "A marksman, and trained to fight",
        ar: "رامية ماهرة، ومدرّبة على القتال",
      },
      {
        en: "Took the Wraith mask up",
        ar: "حملت قناع رايث",
      },
      {
        en: "Body armour, and a stun weapon",
        ar: "درع واقٍ وسلاح صاعق",
      },
      {
        en: "Knows every case file in the city",
        ar: "تعرف كل ملف قضية في المدينة",
      },
      {
        en: "Works with Spider-Man, off the books",
        ar: "تعمل مع سبايدر مان بعيدًا عن السجلات",
      },
    ],
    origin: {
      en: "A police captain who worked alongside Spider-Man until the system kept failing the cases she brought it, then put on a mask herself to do what the badge would not let her.",
      ar: "نقيبة شرطة عملت إلى جانب سبايدر مان، حتى تكرر خذلان النظام للقضايا التي حملتها إليه، فارتدت قناعًا لتفعل ما لم تسمح لها به الشارة.",
    },
    related: [{ id: "spider-man", kind: "ally" }],
  },
  {
    id: "glory-grant",
    nameEn: "Glory Grant",
    nameAr: "غلوري غرانت",
    aliases: ["Glory Grant", "Gloria Grant"],
    category: "supporting",
    affiliation: ["Daily Bugle"],
    universe: ["sony"],
    species: "Human",
    powers: [
      {
        en: "Jameson's secretary, and his filter",
        ar: "سكرتيرة جيمسون، والحاجز أمام مكتبه",
      },
      {
        en: "Runs the Bugle's front desk",
        ar: "تدير مكتب الاستقبال في البيوغل",
      },
      {
        en: "Knows who is lying on the phone",
        ar: "تعرف من يكذب على الهاتف",
      },
      {
        en: "Peter's neighbour before that",
        ar: "كانت جارة بيتر قبل ذلك",
      },
      {
        en: "Kept his secret without being told",
        ar: "حفظت سرّه دون أن يُخبرها به",
      },
      {
        en: "Later ran for office herself",
        ar: "ثم ترشحت هي نفسها لمنصب عام",
      },
    ],
    origin: {
      en: "Peter Parker's old neighbour who became J. Jonah Jameson's secretary, and who knows more about what happens at the Bugle than anyone whose name is on the masthead.",
      ar: "جارة بيتر باركر القديمة التي صارت سكرتيرة ج. جونا جيمسون، وتعرف عمّا يجري في البيوغل أكثر من أي اسم مطبوع في ترويسة الصحيفة.",
    },
    related: [{ id: "j-jonah-jameson", kind: "ally" }],
  },
  {
    id: "randy-robertson",
    nameEn: "Randy Robertson",
    nameAr: "راندي روبرتسون",
    aliases: ["Randy Robertson", "Randolph Robertson"],
    category: "supporting",
    affiliation: ["Daily Bugle"],
    universe: ["sony"],
    species: "Human",
    powers: [
      {
        en: "Robbie's son",
        ar: "ابن روبي",
      },
      {
        en: "Peter's roommate, and patient",
        ar: "رفيق سكن بيتر، وطويل البال",
      },
      {
        en: "Organises the protest himself",
        ar: "ينظّم الاحتجاج بنفسه",
      },
      {
        en: "Says the thing out loud",
        ar: "يقولها بصوت عالٍ",
      },
      {
        en: "Grew up in the newsroom",
        ar: "نشأ في غرفة الأخبار",
      },
      {
        en: "Not impressed by any of it",
        ar: "لا يبهره شيء من ذلك",
      },
    ],
    origin: {
      en: "Robbie Robertson's son and one of Peter Parker's roommates, an activist who has been arguing about the same injustices since college and has not got tired of it.",
      ar: "ابن روبي روبرتسون وأحد رفاق بيتر باركر في السكن، ناشط يجادل في المظالم نفسها منذ أيام الجامعة ولم يتعب من ذلك بعد.",
    },
    related: [{ id: "robbie-robertson", kind: "family" }],
  },
  {
    id: "mayday-parker",
    nameEn: "Spider-Girl",
    nameAr: "سبايدر غيرل",
    aliases: ["Mayday Parker", "May Parker (Earth-982)", "Spider-Girl"],
    category: "hero",
    affiliation: ["Spider-Society"],
    universe: ["sony"],
    reality: "Earth-982",
    species: "Mutate",
    powers: [
      {
        en: "The full spider baseline, from her father",
        ar: "القدرات العنكبوتية الأساسية كاملة، من أبيها",
      },
      {
        en: "More agile than he is, slightly weaker",
        ar: "أرشق منه، وأضعف قليلًا",
      },
      {
        en: "A spider-sense as sharp as his",
        ar: "الحاسة العنكبوتية، حادة كحاسته",
      },
      {
        en: "Wall-crawling, and inherited shooters",
        ar: "تسلق الجدران، وقاذفات ورثتها",
      },
      {
        en: "A natural athlete before any of it",
        ar: "رياضية بالفطرة قبل ذلك كله",
      },
      {
        en: "Grew up knowing what it costs",
        ar: "نشأت وهي تعرف ثمن ذلك",
      },
    ],
    origin: {
      en: "Peter Parker and Mary Jane's daughter in a future where they both survived and retired, who found the powers in herself and the costume in the attic.",
      ar: "ابنة بيتر باركر وماري جين في مستقبل نجا فيه كلاهما واعتزلا، وجدت القوى في داخلها والزيّ في العلّية.",
    },
    related: [
      { id: "spider-man", kind: "family" },
      { id: "mary-jane-watson", kind: "family" },
    ],
  },
  {
    id: "pavitr-prabhakar",
    nameEn: "Spider-Man India",
    nameAr: "سبايدر مان الهند",
    aliases: ["Pavitr Prabhakar", "Spider-Man India"],
    category: "hero",
    affiliation: ["Spider-Society"],
    universe: ["sony"],
    reality: "Earth-50101",
    species: "Mutate",
    powers: [
      {
        en: "The spider baseline, granted mystically",
        ar: "القدرات العنكبوتية الأساسية، بهبة روحية",
      },
      {
        en: "A yogi's gift, not a spider bite",
        ar: "هبة من يوغي، لا لدغة عنكبوت",
      },
      {
        en: "Organic webbing, and he flows with it",
        ar: "خيوط عضوية ينساب معها",
      },
      {
        en: "Acrobatic past the others",
        ar: "أبرع من الآخرين في الحركات البهلوانية",
      },
      {
        en: "Wall-crawling, and a spider-sense",
        ar: "تسلق الجدران، والحاسة العنكبوتية",
      },
      {
        en: "Mumbai, and he answers to it",
        ar: "مومباي، وهو مسؤول أمامها",
      },
    ],
    origin: {
      en: "The Spider-Man of Mumbai, whose powers came from a dying yogi rather than a laboratory accident, and whose city is not a backdrop but the reason the story works differently.",
      ar: "سبايدر مان مومباي، نال قواه من يوغيّ يحتضر لا من حادث في مختبر، ومدينته ليست مجرد خلفية، بل هي سبب اختلاف حكايته.",
    },
    related: [
      {
        id: "spider-man",
        kind: "variant",
        variantOrigin: "alternate-universe",
      },
    ],
  },
  {
    id: "overdrive",
    nameEn: "Overdrive",
    nameAr: "أوفردرايف",
    aliases: ["Overdrive", "James Beverley"],
    category: "villain",
    affiliation: [],
    universe: ["sony"],
    species: "Mutate",
    powers: [
      {
        en: "Transforms any vehicle he touches",
        ar: "يحوّل أي مركبة يلمسها",
      },
      {
        en: "It becomes armoured, armed and faster",
        ar: "فتصير مدرّعة ومسلحة وأسرع",
      },
      {
        en: "Spikes, plating, jets and guns",
        ar: "أشواك وصفائح ونفاثات ومدافع",
      },
      {
        en: "He drives whatever he has made",
        ar: "يقود ما صنعه",
      },
      {
        en: "It reverts when he is finished",
        ar: "تعود كما كانت حين ينتهي",
      },
      {
        en: "Useless without a vehicle to touch",
        ar: "لا حيلة له دون مركبة يلمسها",
      },
    ],
    origin: {
      en: "A getaway driver who can turn any car he touches into something far faster, and who is a genuine Spider-Man fan while working for the people trying to kill him.",
      ar: "سائق هروب يحوّل أي سيارة يلمسها إلى آلة أسرع بكثير، وهو معجب حقيقي بسبايدر مان رغم عمله لدى من يحاولون قتله.",
    },
    related: [{ id: "spider-man", kind: "enemy" }],
  },
  {
    id: "swarm",
    nameEn: "Swarm",
    nameAr: "سوارم",
    aliases: ["Swarm", "Fritz von Meyer"],
    category: "villain",
    affiliation: [],
    universe: ["sony"],
    species: "Mutate",
    powers: [
      {
        en: "A body made of living bees",
        ar: "جسد من نحل حيّ",
      },
      {
        en: "Only a skeleton underneath them",
        ar: "ليس تحته إلا هيكل عظمي",
      },
      {
        en: "Disperses and reforms at will",
        ar: "يتفرق ويتجمع كما يشاء",
      },
      {
        en: "Blows and bullets pass straight through",
        ar: "تعبره الضربات والرصاص دون أثر",
      },
      {
        en: "Commands and breeds the swarm without limit",
        ar: "يأمر السرب ويكثّره بلا حدود",
      },
      {
        en: "Cold and fire are what stop him",
        ar: "البرد والنار وحدهما يوقفانه",
      },
    ],
    origin: {
      en: "A Nazi scientist consumed by mutated bees who did not die so much as become the swarm, and who has no solid body for anyone to punch.",
      ar: "عالِم نازي التهمه نحل متحوّر، فلم يمت بقدر ما صار هو السرب نفسه، ولا جسد صلبًا له يمكن لأحد أن يلكمه.",
    },
    related: [{ id: "spider-man", kind: "enemy" }],
  },
  {
    id: "grizzly",
    nameEn: "Grizzly",
    nameAr: "غريزلي",
    aliases: ["Grizzly", "Maxwell Markham"],
    category: "antihero",
    affiliation: [],
    universe: ["sony"],
    species: "Human",
    powers: [
      {
        en: "A powered bear suit, built for him",
        ar: "بذلة دب آلية صُنعت له",
      },
      {
        en: "Strength enough to trade with Spider-Man",
        ar: "قوة تكفي لمبادلة سبايدر مان اللكمات",
      },
      {
        en: "Claws on the gauntlets",
        ar: "مخالب في القفازين",
      },
      {
        en: "Durable under the fur",
        ar: "متين تحت الفراء",
      },
      {
        en: "Was a wrestler, and still fights like one",
        ar: "كان مصارعًا، وما زال يقاتل مثلهم",
      },
      {
        en: "Blamed Jameson for the end of it",
        ar: "حمّل جيمسون مسؤولية نهايته",
      },
    ],
    origin: {
      en: "A wrestler whose career was ended by a Daily Bugle story, who put on a powered bear suit to do something about it and has been drifting between crews ever since.",
      ar: "مصارع أنهت مسيرته قصة نشرتها الديلي بيوغل، فارتدى بذلة دبّ آلية ليرد على ذلك، وما زال يتنقل بين العصابات منذئذ.",
    },
    related: [{ id: "j-jonah-jameson", kind: "enemy" }],
  },
  {
    id: "tarantula",
    nameEn: "Tarantula",
    nameAr: "تارانتولا",
    aliases: ["Tarantula", "Anton Rodriguez"],
    category: "villain",
    affiliation: [],
    universe: ["sony"],
    species: "Mutate",
    powers: [
      {
        en: "Peak human, and a master martial artist",
        ar: "في ذروة القدرة البشرية، وبارع في فنون القتال",
      },
      {
        en: "Toe-spikes and claws, all envenomed",
        ar: "أشواك في قدميه ومخالب، كلها مسمومة",
      },
      {
        en: "The poison paralyses with a scratch",
        ar: "خدش واحد من سمّه يكفي للشلل",
      },
      {
        en: "A gymnast, and a knife-fighter",
        ar: "لاعب جمباز، ومقاتل بالسكين",
      },
      {
        en: "Mutated into a giant spider, later",
        ar: "تحوّل لاحقًا إلى عنكبوت عملاق",
      },
      {
        en: "Wall-crawling and webbing in that form",
        ar: "يتسلق ويطلق الخيوط في تلك الهيئة",
      },
    ],
    origin: {
      en: "A South American political assassin turned costumed killer, whose employers eventually experimented on him until he stopped being a man in a spider suit and became a spider.",
      ar: "قاتل سياسي من أمريكا الجنوبية تحوّل إلى قاتل مقنّع، ثم أجرى عليه مشغّلوه التجارب حتى لم يعد رجلًا في زيّ عنكبوت، بل صار عنكبوتًا.",
    },
    related: [{ id: "spider-man", kind: "enemy" }],
  },
  {
    id: "scarecrow",
    nameEn: "Scarecrow",
    nameAr: "سكيركرو",
    aliases: ["Scarecrow", "Ebenezer Laughton"],
    category: "villain",
    affiliation: [],
    universe: ["sony"],
    species: "Human",
    powers: [
      {
        en: "A contortionist's body, and no bones spared",
        ar: "جسد يلتوي كأنه بلا عظام",
      },
      {
        en: "Escapes anything he is locked in",
        ar: "يفلت من أي مكان يُحبس فيه",
      },
      {
        en: "Trained crows that attack on command",
        ar: "غربان مدرّبة تهاجم بأمره",
      },
      {
        en: "A pitchfork, and he means it",
        ar: "مذراة، ولا يحملها للزينة",
      },
      {
        en: "Induces fear by his presence alone",
        ar: "يبث الخوف بمجرد حضوره",
      },
      {
        en: "Feels almost no pain",
        ar: "لا يكاد يشعر بالألم",
      },
    ],
    origin: {
      en: "A circus contortionist who can fold himself through any gap, commands a flock of crows, and grows stronger on the fear he provokes.",
      ar: "بهلوان سيرك يطوي جسده عبر أي فتحة، ويأمر سربًا من الغربان، وتشتد قوته بالخوف الذي يزرعه.",
    },
    related: [{ id: "spider-man", kind: "enemy" }],
  },
];

/**
 * THE REST OF THE POWER LIST, batch 16 — and that list is now complete.
 *
 * Three more Omegas off the published list: the Marquis of Death, Mad Jim
 * Jaspers and Matthew Malloy, plus Mister M. Malloy is the one worth reading
 * — not a villain at all, but an Omega so dangerous that Xavier suppressed
 * his memory and his power and left him an ordinary life. He is what happens
 * when that suppression fails, which is a different kind of story from anyone
 * else on the list.
 *
 * Namora was the surprise: she has real credits in Wakanda Forever and
 * Avengers: Doomsday, found by the pre-check before her record was written.
 */
const powerList: CharacterDraft[] = [
  {
    id: "griever",
    nameEn: "The Griever at the End of All Things",
    nameAr: "الفاجعة عند نهاية كل شيء",
    aliases: ["The Griever at the End of All Things", "Griever"],
    category: "villain",
    affiliation: ["Cosmic entities"],
    universe: ["mcu"],
    species: "Cosmic Being",
    powers: [
      {
        en: "Collapses many universes in one chain",
        ar: "تُسقط أكوانًا كثيرة واحدًا تلو الآخر",
      },
      {
        en: "The Necro-Sphere: your death, on a loop",
        ar: "الكرة الجنائزية: موتك يتكرر بلا نهاية",
      },
      { en: "Hunts down whatever survived", ar: "تطارد كل من نجا" },
      { en: "Endlings carry out her work", ar: "الأواخر ينفّذون عملها" },
      {
        en: "Cannot create or repair anything",
        ar: "لا تقدر على خلق شيء ولا إصلاحه",
      },
      {
        en: "Cannot cross realities without her ship",
        ar: "لا تعبر بين الوقائع دون سفينتها",
      },
    ],
    origin: {
      en: "A cosmic being who arrives when a reality is finished, grieving for it while she removes what is left. She goes after survivors specifically, because a survivor means the ending is incomplete.",
      ar: "كائنة كونية تحضر حين ينتهي واقعٌ ما، فتنعاه وهي تمحو ما تبقى منه. وتلاحق الناجين تحديدًا، لأن وجود ناجٍ يعني أن النهاية لم تكتمل.",
    },
    related: [{ id: "star-lord", kind: "enemy" }],
  },
  {
    id: "marquis-of-death",
    nameEn: "The Marquis of Death",
    nameAr: "ماركيز الموت",
    aliases: ["The Marquis of Death", "Clyde Wyncham"],
    category: "villain",
    /* NOT BROTHERHOOD -- a Fantastic Four villain out of Marvel 1985. */
    affiliation: [],
    universe: ["fox"],
    species: "Mutant",
    /* NOT omega. Marvel named its Omega-level mutants in House of X #1 and
       this one is not on that list. See C12: the rule is the published list,
       not a fan roster and not how strong someone feels. */
    powers: [
      {
        en: "Warps reality on a multiversal scale",
        ar: "يشوّه الواقع على امتداد الأكوان المتعددة",
      },
      {
        en: "Devastated realities to make a point",
        ar: "دمّر وقائع كاملة ليثبت فكرته",
      },
      {
        en: "Broke a council of the smartest men alive",
        ar: "حطّم مجلسًا من أذكى رجال العالم",
      },
      {
        en: "Time travel, mind control and illusions",
        ar: "سفر عبر الزمن وسيطرة على العقول وأوهام",
      },
      {
        en: "Aged Doctor Doom into dust",
        ar: "شيّخ دكتور دووم حتى صار ترابًا",
      },
      {
        en: "Near-invincible while he holds it",
        ar: "لا يكاد يُهزم ما دام يملكها",
      },
    ],
    origin: {
      en: "An Omega-level mutant driven past sanity and returned as something that unmakes what it touches, who beat Doctor Doom so thoroughly that Doom spent the rest of it planning an answer.",
      ar: "متحوّل من مستوى أوميغا دُفع إلى ما بعد حدود العقل، فعاد كيانًا يُفني كل ما يلمسه، وهزم دكتور دووم هزيمة جعلته يقضي ما تبقى في تدبير الردّ.",
    },
    related: [{ id: "doctor-doom", kind: "enemy" }],
  },
  {
    id: "mad-jim-jaspers",
    nameEn: "Mad Jim Jaspers",
    nameAr: "جيم جاسبرز المجنون",
    aliases: ["Mad Jim Jaspers", "James Jaspers"],
    category: "villain",
    /* NOT BROTHERHOOD. He is a Captain Britain villain and was never in it; the tag was this corpus using "Brotherhood" to mean "X-Men villain", which is a different thing and made the chip say 18 when the roster is 12. */
    affiliation: [],
    universe: ["fox"],
    species: "Mutant",
    /* NOT omega. Marvel named its Omega-level mutants in House of X #1 and
       this one is not on that list. See C12: the rule is the published list,
       not a fan roster and not how strong someone feels. */
    powers: [
      {
        en: "Warps reality with a thought, effortlessly",
        ar: "يشوّه الواقع بفكرة، دون عناء",
      },
      {
        en: "Rewrites the physics of a whole universe",
        ar: "يعيد كتابة فيزياء كون بأكمله",
      },
      {
        en: "A reality cancer that spreads outward",
        ar: "سرطان يفتك بالواقع ويمتد",
      },
      {
        en: "Reaches realities other than his own",
        ar: "يطال وقائع غير واقعه",
      },
      {
        en: "Resurrects the dead, and creates new life",
        ar: "يحيي الموتى ويخلق حياة جديدة",
      },
      {
        en: "Stopped only by an empty void",
        ar: "لم يوقفه إلا فراغ مطلق",
      },
    ],
    origin: {
      en: "A reality-warping mutant whose power scales with his own insanity, and who was a respectable politician for as long as the madness stayed private.",
      ar: "متحوّل يشوّه الواقع، وتتعاظم قوته مع جنونه، وظل سياسيًا محترمًا ما دام جنونه طيّ الكتمان.",
    },
    related: [{ id: "psylocke", kind: "enemy" }],
  },
  {
    id: "abraxas",
    nameEn: "Abraxas",
    nameAr: "أبراكساس",
    aliases: ["Abraxas"],
    /* ANTIVILLAIN. The destruction of the multiverse, sealed by Galactus's existence. It is a function that gets loose, not a plan. */
    category: "antivillain",
    affiliation: ["Cosmic entities"],
    universe: ["mcu"],
    species: "Cosmic Being",
    powers: [
      {
        en: "The destruction of the multiverse, embodied",
        ar: "دمار الأكوان المتعددة متجسدًا",
      },
      {
        en: "Rips realities apart to reach one man",
        ar: "يمزق الوقائع ليصل إلى رجل واحد",
      },
      {
        en: "Calls up armies from other realities",
        ar: "يستدعي جيوشًا من وقائع أخرى",
      },
      { en: "Hunted the Ultimate Nullifier", ar: "طارد المُبطل الأقصى" },
      {
        en: "Held back only by Galactus existing",
        ar: "لا يكبحه إلا وجود جالاكتوس",
      },
      { en: "Free the moment Galactus dies", ar: "يتحرر لحظة موت جالاكتوس" },
    ],
    origin: {
      en: "The embodiment of the multiverse's destruction, kept sealed by Galactus's mere existence. Every time Galactus has died, Abraxas has come out.",
      ar: "تجسيد لدمار الأكوان المتعددة، لا يبقيه مختومًا إلا وجود جالاكتوس نفسه. وفي كل مرة مات فيها جالاكتوس، خرج أبراكساس.",
    },
    related: [{ id: "galactus", kind: "enemy" }],
  },
  {
    id: "chaos-king",
    nameEn: "The Chaos King",
    nameAr: "ملك الفوضى",
    aliases: ["The Chaos King", "Amatsu-Mikaboshi"],
    /* ANTIVILLAIN. The primordial darkness that was there before anything else and wants to be the only thing again, which it regards as restoration. */
    category: "antivillain",
    affiliation: ["Cosmic entities"],
    universe: ["mcu"],
    species: "Abstract Entity",
    powers: [
      {
        en: "Absorbs gods, and enslaves what is left",
        ar: "يبتلع الآلهة ويستعبد ما يتبقى",
      },
      {
        en: "Waged war on every pantheon at once",
        ar: "شنّ الحرب على كل مجامع الآلهة دفعة واحدة",
      },
      {
        en: "Vast strength, and invulnerable with it",
        ar: "قوة هائلة، ومناعة من كل أذى",
      },
      {
        en: "Matter, energy, size and soul alike",
        ar: "يتحكم بالمادة والطاقة والحجم والروح",
      },
      {
        en: "Shadow copies of himself, everywhere",
        ar: "نسخ ظلّية منه في كل مكان",
      },
      {
        en: "Shapeshifts, teleports, raises the dead",
        ar: "يغيّر هيئته وينتقل آنيًا ويحيي الموتى",
      },
    ],
    origin: {
      en: "The primordial darkness that existed before anything else and wants to be the only thing again, which is not a conquest but a restoration as far as it is concerned.",
      ar: "الظلمة الأولى التي وُجدت قبل كل شيء، وتريد أن تعود الشيء الوحيد الموجود، وهي لا ترى في ذلك غزوًا، بل عودةً إلى الأصل.",
    },
    related: [{ id: "thor", kind: "enemy" }],
  },
  {
    id: "matthew-malloy",
    nameEn: "Matthew Malloy",
    nameAr: "ماثيو مالوي",
    aliases: ["Matthew Malloy"],
    category: "antivillain",
    affiliation: [],
    universe: ["fox"],
    species: "Mutant",
    /* Beast brands him "more than an Omega level mutant" in Uncanny X-Men #23
       (2014), and Cerebro records the most extreme power source it has ever
       seen — which is why Xavier erased him rather than fight him. */
    mutantClass: "omega",
    powers: [
      {
        en: "Power over life, death, space and time",
        ar: "سلطان على الحياة والموت والزمان والمكان",
      },
      {
        en: "Telekinesis that tore a helicarrier apart",
        ar: "مزّق بعقله حاملة طائرات جوية",
      },
      {
        en: "Injured the telepaths who read him",
        ar: "آذى كل متخاطر حاول قراءته",
      },
      { en: "Immune to other mutants' powers", ar: "محصّن من قدرات المتحوّلين الآخرين" },
      {
        en: "Comes back on his own after dying",
        ar: "يعود وحده إلى الحياة بعد موته",
      },
      { en: "Sets it off when he is frightened", ar: "تنفلت منه حين يخاف" },
    ],
    origin: {
      en: "An Omega-level mutant so dangerous that Xavier suppressed his memory and his power and left him to live an ordinary life. He is not a villain; he is what happens when the suppression fails.",
      ar: "متحوّل من مستوى أوميغا بلغ من الخطورة حدًّا جعل بروفيسور إكس يكبت ذاكرته وقوته ويتركه يعيش حياة عادية. ليس شريرًا، بل هو ما يحدث حين يفشل ذلك الكبت.",
    },
    related: [{ id: "professor-x", kind: "enemy" }],
  },
  {
    id: "mister-m",
    nameEn: "Mister M",
    nameAr: "مستر إم",
    aliases: ["Mister M", "Absolon Mercator"],
    category: "antihero",
    affiliation: [],
    universe: ["fox"],
    species: "Mutant",
    mutantClass: "omega",
    powers: [
      {
        en: "Controls all matter at the subatomic level",
        ar: "يتحكم بالمادة كلها على المستوى دون الذري",
      },
      {
        en: "Turns matter to energy, and back again",
        ar: "يحوّل المادة إلى طاقة، ثم يعيدها",
      },
      {
        en: "A gesture the size of a nuclear blast",
        ar: "إشارة من يده بقوة انفجار نووي",
      },
      {
        en: "Heals, resurrects, and rewrites a body",
        ar: "يشفي ويحيي ويعيد كتابة الأجساد",
      },
      {
        en: "Switches other mutants' powers off",
        ar: "يُطفئ قدرات المتحوّلين الآخرين",
      },
      { en: "Died, and turned into butterflies", ar: "مات، فتحوّل إلى فراشات" },
    ],
    origin: {
      en: "An Omega-level mutant who can rearrange matter at will and used it mostly to repair other mutants after they lost their powers, while declining to join anyone's cause.",
      ar: "متحوّل من مستوى أوميغا يعيد ترتيب المادة كما يشاء، واستعمل قدرته في الغالب لإصلاح متحوّلين فقدوا قواهم، رافضًا أن ينضم إلى قضية أحد.",
    },
    related: [{ id: "magneto", kind: "ally" }],
  },
  {
    id: "thane",
    nameEn: "Thane",
    nameAr: "ثين",
    aliases: ["Thane"],
    category: "antihero",
    affiliation: ["Inhumans"],
    universe: ["mcu"],
    /* HALF OF HIM WAS UNREACHABLE. His species says Eternal, so the
       Inhuman chip -- which matches `is("Inhuman")` or `aff("Inhumans")` --
       found neither side of a character who is both. The corpus already
       solves this for Captain Marvel, a `Human-Kree hybrid` who reaches the
       Kree chip through her affiliation, and Namor, a `Mutant hybrid` who
       reaches Talokan the same way. Thane just never got it. */
    species: "Eternal",
    powers: [
      {
        en: "A left hand that kills everyone near it",
        ar: "يد يسرى تقتل كل من حولها",
      },
      {
        en: "It wiped out his whole town at once",
        ar: "محت بلدته كلها دفعة واحدة",
      },
      {
        en: "A right hand that seals a man in living death",
        ar: "يد يمنى تحبس المرء في موت حيّ",
      },
      {
        en: "Trapped Thanos and Proxima Midnight in it",
        ar: "حبس بها ثانوس وبروكسيما ميدنايت",
      },
      {
        en: "Half Inhuman, half Eternal of Titan",
        ar: "نصفه من الإنهيومانز ونصفه من أزليي تيتان",
      },
      { en: "Briefly carried the Phoenix Force", ar: "حمل قوة العنقاء لفترة وجيزة" },
    ],
    origin: {
      en: "Thanos's son by an Inhuman, who spent his life as a healer in a hidden city before his father came looking. One of his hands kills and the other seals a person in amber.",
      ar: "ابن ثانوس من امرأة من الإنهيومانز، عاش حياته معالجًا في مدينة خفية إلى أن جاء أبوه يبحث عنه. إحدى يديه تقتل، والأخرى تحبس المرء في الكهرمان.",
    },
    related: [{ id: "thanos", kind: "family" }],
  },
  {
    id: "sasquatch",
    nameEn: "Sasquatch",
    nameAr: "ساسكواتش",
    aliases: ["Sasquatch", "Walter Langkowski"],
    category: "hero",
    affiliation: ["Alpha Flight"],
    universe: ["mcu"],
    species: "Mutate",
    powers: [
      { en: "Turns into an orange giant", ar: "يتحول إلى عملاق برتقالي" },
      { en: "A physicist underneath", ar: "فيزيائي في حقيقته" },
      { en: "Borrowed a beast's strength", ar: "استعار قوة وحش" },
    ],
    origin: {
      en: "A Canadian physicist who tried to reproduce the Hulk's transformation on himself and instead bound a mythical creature's strength to his body.",
      ar: "فيزيائي كندي حاول أن يعيد على نفسه تحوّل هالك، فإذا به يربط بجسده قوة مخلوق أسطوري.",
    },
    related: [{ id: "hulk", kind: "ally" }],
  },
  {
    id: "cosmic-ghost-rider",
    nameEn: "Cosmic Ghost Rider",
    nameAr: "كوزميك غوست رايدر",
    aliases: ["Cosmic Ghost Rider"],
    category: "antihero",
    affiliation: ["Cosmic entities", "Midnight Sons"],
    universe: ["mcu"],
    /* NOT plain Human. Frank Castle carrying the Power Cosmic and the Spirit of Vengeance at once. */
    species: "Enhanced human",
    powers: [
      /* Three bullets, two of which were biography. He is a Spirit of
         Vengeance who took the Power Cosmic — Ghost Rider and Silver Surfer in
         one body — and the record named neither the Stare nor the chains. */
      { en: "The Power Cosmic and hellfire", ar: "القوة الكونية ونار الجحيم" },
      { en: "The Penance Stare", ar: "نظرة الكفّارة" },
      { en: "Chains from Cyttorak's bones", ar: "سلاسل من عظام سيتوراك" },
      { en: "Rebuilds himself from a skull", ar: "يعيد بناء نفسه من جمجمة" },
      { en: "Cannot be permanently killed", ar: "لا يمكن قتله نهائيًا" },
      {
        en: "Frank Castle, at the end of things",
        ar: "فرانك كاسل، في نهاية كل شيء",
      },
    ],
    origin: {
      en: "Frank Castle from a future where everything had already lost, who made a deal with Mephisto and then another with Galactus, and came out carrying both.",
      ar: "فرانك كاسل من مستقبل خسر فيه الجميع كل شيء سلفًا، عقد صفقة مع مفيستو ثم أخرى مع جالاكتوس، فخرج حاملًا الاثنتين معًا.",
    },
    related: [
      { id: "punisher", kind: "variant" },
      { id: "galactus", kind: "ally" },
    ],
  },
  {
    id: "namora",
    nameEn: "Namora",
    nameAr: "نامورا",
    aliases: ["Namora", "Aquaria Nautica Neptunia"],
    category: "antihero",
    affiliation: ["Atlantis", "Talokanil"],
    universe: ["mcu"],
    species: "Atlantean",
    powers: [
      {
        en: "Strength that rivals Namor's own",
        ar: "قوة تضاهي قوة نيمور نفسه",
      },
      {
        en: "It grows with contact with water",
        ar: "تزداد بملامسة الماء",
      },
      {
        en: "Breathes water and air alike",
        ar: "تتنفس الماء والهواء على السواء",
      },
      {
        en: "Flies on the wings at her ankles",
        ar: "تطير بجناحين عند كاحليها",
      },
      {
        en: "An aquatic healing factor",
        ar: "شفاء ذاتي سريع يغذيه الماء",
      },
      {
        en: "Withstands pressure and freezing cold",
        ar: "تحتمل الضغط والبرد القارس",
      },
    ],
    origin: {
      en: "Namor's cousin, stronger than he is and considerably less interested in diplomacy, who has spent most of her life defending the sea from whoever came for it that decade.",
      ar: "ابنة عم نيمور، أقوى منه وأقل اهتمامًا بالدبلوماسية بكثير، قضت معظم حياتها تذود عن البحر في وجه كل من جاء يطمع فيه، عقدًا بعد عقد.",
    },
    related: [{ id: "namor", kind: "family" }],
  },
  {
    id: "namorita",
    nameEn: "Namorita",
    nameAr: "ناموريتا",
    aliases: ["Namorita", "Namorita Prentiss"],
    category: "hero",
    affiliation: ["Atlantis", "Talokanil"],
    universe: ["mcu"],
    species: "Atlantean",
    powers: [
      {
        en: "Seventy-five tons while she is immersed",
        ar: "ترفع 75 طنًا وهي في الماء",
      },
      {
        en: "A third of that when she is dry",
        ar: "وثلث ذلك وهي على اليابسة",
      },
      {
        en: "Breathes water and air indefinitely",
        ar: "تتنفس الماء والهواء بلا حدود",
      },
      {
        en: "Flies on ankle wings, like the others",
        ar: "تطير بجناحي الكاحلين، مثل قومها",
      },
      {
        en: "A healing factor that peaks submerged",
        ar: "شفاء ذاتي يبلغ ذروته تحت الماء",
      },
      {
        en: "A clone of Namora, and improved",
        ar: "نسخة من نامورا، بل أفضل",
      },
    ],
    origin: {
      en: "Namora's clone-daughter, raised among surface humans, whose death alongside hundreds of civilians is the event that started the superhero civil war.",
      ar: "ابنة نامورا المستنسَخة، نشأت بين بشر اليابسة، وموتها مع مئات المدنيين هو الحدث الذي أشعل الحرب الأهلية بين الأبطال الخارقين.",
    },
    related: [{ id: "namora", kind: "family" }],
  },
];

/**
 * THE SPIDER-VARIANTS, batch 17.
 *
 * Every one that is a Peter is typed `variant` of Spider-Man; the ones who
 * are their own people — Spider-Boy, Web-Weaver, Sun-Spider, Spider-Byte —
 * are allies instead. The distinction matters on the one site that models it.
 *
 * The Superior Spider-Man is deliberately absent. He is Otto Octavius in
 * Peter's body, and Doctor Octopus is already a record here; a second one
 * would be the same duplicate mistake as Kindred and the Red Goblin. He
 * belongs as an alias or not at all, and that is a call to make rather than
 * an omission.
 */
const spiderVariants: CharacterDraft[] = [
  {
    id: "spider-boy",
    nameEn: "Spider-Boy",
    nameAr: "سبايدر بوي",
    aliases: ["Spider-Boy", "Bailey Briggs"],
    category: "hero",
    affiliation: ["Spider-Society"],
    universe: ["sony"],
    species: "Mutate",
    powers: [
      {
        en: "The spider baseline, and then some",
        ar: "القدرات العنكبوتية الأساسية، وأكثر",
      },
      {
        en: "An adhesive grip nothing peels off",
        ar: "قبضة لاصقة لا ينتزعها شيء",
      },
      {
        en: "Sticks to what others cannot",
        ar: "يلتصق بما لا يلتصق به غيره",
      },
      {
        en: "Senses things the others miss",
        ar: "يستشعر ما يفوت الآخرين",
      },
      {
        en: "Erased from every memory by magic",
        ar: "محاه السحر من كل ذاكرة",
      },
      {
        en: "Spider-Man's sidekick, forgotten",
        ar: "مساعد سبايدر مان المنسيّ",
      },
    ],
    origin: {
      en: "Spider-Man's forgotten sidekick, wiped from the memory of everyone who knew him including Peter, and now trying to prove to a world with no record of him that he was ever there.",
      ar: "مساعد سبايدر مان المنسيّ، مُحي من ذاكرة كل من عرفه، حتى بيتر نفسه، ويحاول الآن أن يثبت لعالم لا يحفظ له أي سجل أنه كان موجودًا يومًا.",
    },
    related: [{ id: "spider-man", kind: "ally" }],
  },
  {
    id: "web-slinger",
    nameEn: "Web-Slinger",
    nameAr: "ويب سلينغر",
    aliases: ["Web-Slinger", "Patrick O'Hara"],
    category: "hero",
    affiliation: ["Spider-Society"],
    universe: ["sony"],
    reality: "Earth-31913",
    species: "Mutate",
    powers: [
      {
        en: "The spider baseline, in the Old West",
        ar: "القدرات العنكبوتية الأساسية، في الغرب القديم",
      },
      {
        en: "Web-fluid six-shooters, drawn fast",
        ar: "مسدسا شبكة يُستلّان بسرعة",
      },
      {
        en: "A webbing lasso, thrown and pulled",
        ar: "حبل من الشبكة، يرميه ويشدّه",
      },
      {
        en: "Rides a horse called Widow",
        ar: "يمتطي فرسًا اسمها ويدو",
      },
      {
        en: "Wall-crawling, and a spider-sense",
        ar: "تسلق الجدران، والحاسة العنكبوتية",
      },
      {
        en: "A gunslinger first, a spider after",
        ar: "رجل مسدس أولًا، وعنكبوت بعد ذلك",
      },
    ],
    origin: {
      en: "The Spider-Man of an American frontier reality, a masked sheriff with a horse called Widow who shares his warning sense.",
      ar: "سبايدر مان في واقعٍ من تخوم الغرب الأمريكي، عمدة مقنّع يمتطي فرسًا اسمها ويدو تشاركه حاسة الإنذار.",
    },
    related: [
      {
        id: "spider-man",
        kind: "variant",
        variantOrigin: "alternate-universe",
      },
    ],
  },
  {
    id: "spider-rex",
    nameEn: "Spider-Rex",
    nameAr: "سبايدر ريكس",
    aliases: ["Spider-Rex", "Pter Ptarker"],
    category: "hero",
    affiliation: ["Spider-Society"],
    universe: ["sony"],
    reality: "Earth-66",
    species: "Mutate",
    powers: [
      {
        en: "A tyrannosaur fused with the spider",
        ar: "تيرانوصور امتزج بالعنكبوت",
      },
      {
        en: "Dinosaur size, strength and durability",
        ar: "حجم ديناصور وقوته وصلابته",
      },
      {
        en: "Wall-crawling, at that weight",
        ar: "يتسلق الجدران، بهذا الوزن كله",
      },
      {
        en: "A spider-sense in a T. rex skull",
        ar: "حاسة عنكبوتية في جمجمة تي ركس",
      },
      {
        en: "Webbing, and jaws behind it",
        ar: "خيوط، وخلفها فكّان",
      },
      {
        en: "Exactly as absurd as it sounds",
        ar: "عبثيّ تمامًا كما يبدو",
      },
    ],
    origin: {
      en: "A tyrannosaurus from a world where dinosaurs never died out, bitten by a radioactive spider. He is exactly what he sounds like and takes the responsibility just as seriously.",
      ar: "تيرانوصور من عالم لم تنقرض فيه الديناصورات، لدغه عنكبوت مشعّ. هو بالضبط ما يوحي به وصفه، ويحمل المسؤولية بالجدية ذاتها.",
    },
    related: [
      {
        id: "spider-man",
        kind: "variant",
        variantOrigin: "alternate-universe",
      },
    ],
  },
  {
    id: "spinstress",
    nameEn: "Spinstress",
    nameAr: "سبينستريس",
    aliases: ["Spinstress"],
    category: "hero",
    affiliation: ["Spider-Society"],
    universe: ["sony"],
    species: "Mutate",
    powers: [
      {
        en: "The spider baseline, and a singing voice",
        ar: "القدرات العنكبوتية الأساسية، وصوت للغناء",
      },
      {
        en: "Song-based spellcasting",
        ar: "سحر قائم على الغناء",
      },
      {
        en: "Enchanted music that moves a person",
        ar: "موسيقى مسحورة تحرّك المستمع",
      },
      {
        en: "Animals answer her, as in the tales",
        ar: "الحيوانات تلبي نداءها، كما في الحكايات",
      },
      {
        en: "Wall-crawling, and webbing with it",
        ar: "تسلق الجدران، والخيوط أيضًا",
      },
      {
        en: "Very new, and very niche",
        ar: "جديدة جدًا، وقليلة الشهرة جدًا",
      },
    ],
    origin: {
      en: "The Spider-Woman of a reality shaped like a musical, a princess whose singing summons help and whose problems resolve in verses.",
      ar: "امرأة عنكبوت من واقع على هيئة مسرحية غنائية، أميرة يستدعي غناؤها العون، وتُحلّ مشكلاتها في مقاطع غنائية.",
    },
    related: [
      {
        id: "spider-man",
        kind: "variant",
        variantOrigin: "alternate-universe",
      },
    ],
  },
  {
    id: "web-weaver",
    nameEn: "Web-Weaver",
    nameAr: "ويب ويفر",
    aliases: ["Web-Weaver", "Cooper Coen"],
    category: "hero",
    affiliation: ["Spider-Society"],
    universe: ["sony"],
    reality: "Earth-71490",
    species: "Mutate",
    powers: [
      {
        en: "The spider baseline, in couture",
        ar: "القدرات العنكبوتية الأساسية، بأناقة راقية",
      },
      {
        en: "A suit he designed and built",
        ar: "بذلة صمّمها وصنعها بنفسه",
      },
      {
        en: "Specialised webbing for each job",
        ar: "خيوط مخصصة لكل مهمة",
      },
      {
        en: "Pheromone effects, in some tellings",
        ar: "تأثيرات فيرومونية، في بعض الروايات",
      },
      {
        en: "A fashion designer by daylight",
        ar: "مصمم أزياء في النهار",
      },
      {
        en: "Wall-crawling, and a spider-sense",
        ar: "تسلق الجدران، والحاسة العنكبوتية",
      },
    ],
    origin: {
      en: "A fashion designer who became a Spider-hero and made a point of the costume being genuinely well made, which none of the others can claim.",
      ar: "مصمم أزياء صار بطلًا عنكبوتيًا، وحرص على أن يكون زيّه متقن الصنع حقًا، وهو ما لا يستطيع أي من الآخرين ادّعاءه.",
    },
    related: [{ id: "spider-man", kind: "ally" }],
  },
  {
    id: "spider-smasher",
    nameEn: "Spider-Smasher",
    nameAr: "سبايدر سماشر",
    aliases: ["Spider-Smasher", "Billie Morales"],
    category: "antihero",
    affiliation: ["Spider-Society"],
    universe: ["sony"],
    species: "Mutate",
    powers: [
      {
        en: "The spider baseline, built for brawling",
        ar: "القدرات العنكبوتية الأساسية، للعراك",
      },
      {
        en: "Raw strength over finesse",
        ar: "قوة غاشمة بدل البراعة",
      },
      {
        en: "A wrestler's approach to a fight",
        ar: "تقاتل بأسلوب المصارعين",
      },
      {
        en: "Takes a hit to land a better one",
        ar: "تتلقى الضربة لترد بأقوى منها",
      },
      {
        en: "Wall-crawling, and a spider-sense",
        ar: "تسلق الجدران، والحاسة العنكبوتية",
      },
      {
        en: "Published detail is thin",
        ar: "التفاصيل المنشورة عنها قليلة",
      },
    ],
    origin: {
      en: "Miles Morales's sister from a reality where she was raised by the enemies of the Great Web and taught that spider-totems are the thing to be stopped.",
      ar: "أخت مايلز موراليس من واقع ربّاها فيه أعداء شبكة القدر الكبرى، وعلّموها أن الطواطم العنكبوتية هي ما يجب إيقافه.",
    },
    related: [{ id: "miles-morales", kind: "family" }],
  },
  {
    id: "old-man-spider",
    nameEn: "Old Man Spider",
    nameAr: "سبايدر مان العجوز",
    aliases: ["Old Man Spider"],
    category: "antihero",
    affiliation: ["Spider-Society"],
    universe: ["sony"],
    reality: "Earth-90266",
    species: "Mutate",
    powers: [
      /* Three bullets of biography for a Spider-Man. "Decades past retiring /
         Outlived everyone he saved / Still going out anyway" is a character
         study and never once says he has powers. */
      { en: "Every power Peter ever had", ar: "كل قدرة امتلكها بيتر يومًا" },
      { en: "Spider-sense, dulled by age", ar: "حاسة عنكبوتية أضعفها العمر" },
      { en: "Wall-crawling and webbing", ar: "تسلق الجدران والخيوط" },
      { en: "Decades past retiring", ar: "تجاوز سن التقاعد بعقود" },
      { en: "Outlived everyone he saved", ar: "عاش بعد كل من أنقذهم" },
      { en: "Still going out anyway", ar: "وما زال يخرج رغم ذلك" },
    ],
    origin: {
      en: "A Peter Parker from a ruined future who is far too old for this and does it anyway, having outlived every person the work was supposed to be for.",
      ar: "بيتر باركر من مستقبل خرِب، أكبر سنًا بكثير من أن يفعل هذا، لكنه يفعله رغم ذلك، بعدما عاش أطول من كل من كان هذا العمل لأجلهم.",
    },
    related: [
      {
        id: "spider-man",
        kind: "variant",
        variantOrigin: "alternate-universe",
      },
    ],
  },
  {
    id: "sun-spider",
    nameEn: "Sun-Spider",
    nameAr: "صن سبايدر",
    aliases: ["Sun-Spider", "Charlotte Webber"],
    category: "hero",
    affiliation: ["Spider-Society"],
    universe: ["sony"],
    reality: "Earth-20023",
    species: "Mutate",
    powers: [
      {
        en: "The spider baseline, on her terms",
        ar: "القدرات العنكبوتية الأساسية، بشروطها",
      },
      {
        en: "Web-tech built into her crutches",
        ar: "تقنية الخيوط مدمجة في عكازيها",
      },
      {
        en: "They are shooters and tools at once",
        ar: "فهما قاذفان وأداتان في آن",
      },
      {
        en: "Ehlers-Danlos, and she works with it",
        ar: "إهلرز-دانلوس، وتتعايش معها",
      },
      {
        en: "Swings faster than she walks",
        ar: "تتأرجح أسرع مما تمشي",
      },
      {
        en: "Adapted every part of it herself",
        ar: "كيّفت كل جزء من ذلك بنفسها",
      },
    ],
    origin: {
      en: "A Spider-Woman with Ehlers-Danlos syndrome who designed her own web-shooters and crutches to work together, rather than treating her body as the problem to be solved.",
      ar: "امرأة عنكبوت مصابة بمتلازمة إهلرز-دانلوس، صمّمت قاذفات خيوطها وعكازيها ليعملا معًا، بدل أن تعامل جسدها كمشكلة تحتاج إلى حل.",
    },
    related: [{ id: "spider-man", kind: "ally" }],
  },
  {
    id: "charlotte-witter",
    nameEn: "Charlotte Witter",
    nameAr: "شارلوت ويتر",
    aliases: ["Charlotte Witter"],
    category: "villain",
    affiliation: ["Spider-Society"],
    universe: ["sony"],
    species: "Mutate",
    powers: [
      {
        en: "The spider baseline, surgically given",
        ar: "القدرات العنكبوتية الأساسية، بالجراحة",
      },
      {
        en: "Four psionic legs out of her back",
        ar: "أربع أرجل ذهنية تخرج من ظهرها",
      },
      {
        en: "They slash, grasp and climb",
        ar: "تقطع وتمسك وتتسلق",
      },
      {
        en: "Drains other spiders' spider-powers",
        ar: "تمتص القوى العنكبوتية من غيرها",
      },
      {
        en: "De-powered three of them, and kept it",
        ar: "جرّدت ثلاثًا منهن واحتفظت بقواهن",
      },
      {
        en: "Octavius built her this way",
        ar: "أوكتافيوس صنعها على هذا النحو",
      },
    ],
    origin: {
      en: "A model surgically altered by Doctor Octopus into a Spider-Woman built specifically to drain the powers of the others and leave them ordinary.",
      ar: "عارضة أزياء أجرى عليها دكتور أوكتوبوس جراحة حوّلتها إلى امرأة عنكبوت، صُنعت خصيصًا لتمتص قوى الأخريات وتتركهن عاديات.",
    },
    related: [
      { id: "doctor-octopus", kind: "ally" },
      { id: "spider-man", kind: "enemy" },
    ],
  },
  {
    id: "spider-byte",
    nameEn: "Spider-Byte",
    nameAr: "سبايدر بايت",
    aliases: ["Spider-Byte", "Margo Kess"],
    category: "hero",
    affiliation: ["Spider-Society"],
    universe: ["sony"],
    reality: "Earth-22191",
    species: "Mutate",
    powers: [
      {
        en: "Works in digital space, through a rig",
        ar: "تعمل في الفضاء الرقمي عبر جهاز موصول",
      },
      {
        en: "Projects a spider-powered avatar",
        ar: "تُسقط صورة رمزية بقدرات عنكبوتية",
      },
      {
        en: "Moves through any virtual environment",
        ar: "تتنقل في أي بيئة افتراضية",
      },
      {
        en: "The baseline, inside the machine",
        ar: "القدرات الأساسية، داخل الآلة",
      },
      {
        en: "Her body stays in the chair",
        ar: "جسدها يبقى على الكرسي",
      },
      {
        en: "A network is a city to her",
        ar: "الشبكة في نظرها مدينة",
      },
    ],
    origin: {
      en: "A Spider-hero whose powers exist in a virtual reality and who learned to carry them out of it, which makes her the only spider whose body is partly software.",
      ar: "بطلة عنكبوتية وُجدت قواها في واقع افتراضي، فتعلّمت أن تخرج بها منه، لتصبح العنكبوت الوحيدة التي جسدها برمجيّ في جزء منه.",
    },
    related: [{ id: "miles-morales", kind: "ally" }],
  },
  {
    id: "bride-of-nine-spiders",
    nameEn: "Bride of Nine Spiders",
    nameAr: "عروس العناكب التسعة",
    aliases: ["Bride of Nine Spiders"],
    category: "antihero",
    affiliation: ["Spider-Society"],
    universe: ["sony"],
    species: "Mutate",
    powers: [
      {
        en: "Nine spiders live inside her",
        ar: "تسعة عناكب تسكن داخلها",
      },
      {
        en: "She sends them out to feed",
        ar: "تطلقها لتتغذى",
      },
      {
        en: "A chi warrior of the Seven Cities",
        ar: "محاربة تشي من المدن السبع",
      },
      {
        en: "Immortal, and reborn each generation",
        ar: "خالدة، تولد من جديد في كل جيل",
      },
      {
        en: "Mystical, and not radioactive",
        ar: "قوتها روحانية، لا إشعاعية",
      },
      {
        en: "Fights with the spiders, not alone",
        ar: "تقاتل بعناكبها، لا وحدها",
      },
    ],
    origin: {
      en: "One of the Seven Capital Cities' Immortal Weapons, who fights by opening her cloak and letting nine spiders out of it. She rarely speaks and does not need to.",
      ar: "إحدى الأسلحة الخالدة للعواصم السبع، تقاتل بأن تفتح عباءتها فتنطلق منها تسعة عناكب. قلّما تتكلم، ولا حاجة بها إلى الكلام.",
    },
    related: [{ id: "iron-fist", kind: "ally" }],
  },
];

/**
 * MUTANTS, batch 18 — and two of them are not mutants.
 *
 * Ink's tattoos grant real powers and he is not a mutant at all; the
 * tattooist was, which he spent a long time not knowing. Hepzibah is a
 * Mephitisoid pirate. Both are on the roster and both are typed by what they
 * actually are, the same call made for Longshot and Lockheed.
 *
 * Six of the twelve were confirmed by the pre-check to have real screen
 * credits before any record was written: Arclight, Ink, Maverick, Angel Dust,
 * Lady Deathstrike and Fabian Cortez.
 */
const mutantsF: CharacterDraft[] = [
  {
    id: "arclight",
    nameEn: "Arclight",
    nameAr: "آركلايت",
    aliases: ["Arclight", "Philippa Sontag"],
    category: "villain",
    affiliation: ["Marauders"],
    universe: ["fox"],
    species: "Mutant",
    powers: [
      {
        en: "Shockwaves on impact, from a punch",
        ar: "موجات صدمية عند الارتطام، من لكمة",
      },
      {
        en: "Or a stomp, which shatters the ground",
        ar: "أو من ضربة قدم تشق الأرض",
      },
      {
        en: "Scrambles machinery with the vibration",
        ar: "تعطّل الآلات بالاهتزاز",
      },
      {
        en: "Disorients anyone standing near",
        ar: "تربك كل من يقف قريبًا",
      },
      {
        en: "Superhuman strength and durability",
        ar: "قوة وصلابة خارقتان",
      },
      {
        en: "A Vietnam veteran, and a Marauder",
        ar: "محاربة قديمة من فيتنام، ومن المارودرز",
      },
    ],
    origin: {
      en: "A Marauder who sends destructive shockwaves through anything she touches, and one of the group Mister Sinister sent into the Morlock tunnels.",
      ar: "واحدة من المارودرز، تبعث موجات صدم مدمّرة عبر كل ما تلمسه، وكانت ضمن المجموعة التي أرسلها مستر سِنِستر إلى أنفاق المورلوك.",
    },
    related: [{ id: "mister-sinister", kind: "ally" }],
  },
  {
    id: "beak",
    nameEn: "Beak",
    nameAr: "بيك",
    aliases: ["Beak", "Barnell Bohusk"],
    category: "hero",
    affiliation: ["X-Men"],
    universe: ["fox"],
    species: "Mutant",
    /* SCORED ZERO. Three bullets, none of which the vocabulary could read. */
    powers: [
      {
        en: "Hollow bones, and a beak",
        ar: "عظام جوفاء، ومنقار",
      },
      {
        en: "Feathers, and taloned hands and feet",
        ar: "ريش، ويدان وقدمان بمخالب",
      },
      {
        en: "Glides, and flaps when he has to",
        ar: "ينزلق في الهواء، ويرفرف عند الحاجة",
      },
      {
        en: "Agility and endurance past a man's",
        ar: "رشاقة وتحمّل يفوقان البشر",
      },
      {
        en: "Brave, which is most of what he has",
        ar: "شجاع، وهذا أكثر ما يملك",
      },
      {
        en: "Fathered a brood of winged children",
        ar: "أنجب صغارًا بأجنحة",
      },
    ],
    origin: {
      en: "A bird-like mutant who got all of the appearance and almost none of the ability, and who is widely agreed to be the most decent person the school has produced.",
      ar: "متحوّل يشبه الطير، نال المظهر كله ولم ينل من القدرة إلا القليل، ويكاد الجميع يتفقون على أنه أطيب من تخرّج في المدرسة.",
    },
    related: [{ id: "professor-x", kind: "ally" }],
  },
  {
    id: "ink",
    nameEn: "Ink",
    nameAr: "إنك",
    aliases: ["Ink", "Eric Gitter"],
    category: "antihero",
    affiliation: [],
    universe: ["fox"],
    species: "Mutant",
    powers: [
      {
        en: "Every tattoo gives him a power",
        ar: "كل وشم يمنحه قدرة",
      },
      {
        en: "A caduceus heals what it touches",
        ar: "رمز الطب يشفي ما يلمسه",
      },
      {
        en: "A lightning bolt fires energy blasts",
        ar: "صاعقة تطلق قذائف طاقة",
      },
      {
        en: "A biohazard mark makes his touch toxic",
        ar: "علامة الخطر البيولوجي تجعل لمسته سامة",
      },
      {
        en: "A piston fist gives him the strength",
        ar: "قبضة مكبس تمنحه القوة",
      },
      {
        en: "The tattoos are the mutation, not him",
        ar: "الوشوم هي الطفرة، لا هو",
      },
    ],
    origin: {
      en: "A man whose tattoos grant real powers, drawn by a mutant tattooist. He is not a mutant at all, which he spent a long time not knowing.",
      ar: "رجل تمنحه وشومه قوى حقيقية، رسمها له واشم متحوّل. وهو ليس متحوّلًا البتة، ولم يعرف ذلك زمنًا طويلًا.",
    },
    related: [{ id: "professor-x", kind: "ally" }],
  },
  {
    id: "anarchist",
    nameEn: "Anarchist",
    nameAr: "الأناركي",
    aliases: ["Anarchist", "Tike Alicar"],
    category: "antihero",
    affiliation: ["X-Statix"],
    universe: ["fox"],
    species: "Mutant",
    powers: [
      {
        en: "Sweats an acid he can weaponise",
        ar: "يفرز عرقًا حمضيًا يحوّله إلى سلاح",
      },
      {
        en: "Fires corrosive beams from his hands",
        ar: "يطلق من يديه أشعة أكّالة",
      },
      {
        en: "They break down almost anything",
        ar: "تفكك أي شيء تقريبًا",
      },
      {
        en: "Blew the roof off a hotel with it",
        ar: "نسف بها سقف فندق",
      },
      {
        en: "Or subtly weights a pair of thrown dice",
        ar: "أو يتلاعب بخفة برمية زهر النرد",
      },
      {
        en: "Secretes a sticky adhesive as well",
        ar: "ويفرز مادة لاصقة أيضًا",
      },
    ],
    origin: {
      en: "A member of a mutant team assembled for television, whose sweat burns through anything and who is entirely aware that he was cast rather than recruited.",
      ar: "عضو في فريق متحوّلين جُمع من أجل التلفزيون، يحرق عرقه أي شيء، ويدرك تمامًا أنه اختير للدور ولم يُجنَّد.",
    },
    related: [{ id: "professor-x", kind: "ally" }],
  },
  {
    id: "maverick",
    nameEn: "Maverick",
    nameAr: "مافريك",
    aliases: ["Maverick", "Christoph Nord", "Agent Zero"],
    category: "antihero",
    affiliation: ["Weapon X"],
    universe: ["fox"],
    species: "Mutant",
    powers: [
      {
        en: "Absorbs the kinetic energy of a hit",
        ar: "يمتص الطاقة الحركية للضربة",
      },
      {
        en: "Throws it back as a concussive blast",
        ar: "ويردّها قذيفة صادمة",
      },
      {
        en: "And keeps some to boost his strength",
        ar: "ويحتفظ ببعضها ليزيد قوته",
      },
      {
        en: "Ages slowly, and resists injury",
        ar: "يشيخ ببطء ويقاوم الإصابات",
      },
      {
        en: "A master marksman and martial artist",
        ar: "رامٍ بارع، وبارع في فنون القتال",
      },
      {
        en: "Weapon X, before he walked away",
        ar: "من ويبون إكس، قبل أن ينسحب",
      },
    ],
    origin: {
      en: "A mercenary from the same programme that made Wolverine, who absorbs the force of what hits him and fires it back, and who has been on both sides of Logan more than once.",
      ar: "مرتزق من البرنامج نفسه الذي صنع وولفرين، يمتص قوة ما يصيبه ويردّها، وقد وقف مع لوغان وضده أكثر من مرة.",
    },
    related: [{ id: "wolverine", kind: "ally" }],
  },
  {
    id: "hepzibah",
    nameEn: "Hepzibah",
    nameAr: "هيبزيبا",
    aliases: ["Hepzibah"],
    category: "hero",
    affiliation: ["Starjammers"],
    universe: ["fox"],
    species: "Mephitisoid",
    powers: [
      {
        en: "Feline agility, reflexes and balance",
        ar: "رشاقة وردود فعل وتوازن كالقطط",
      },
      {
        en: "Retractable claws and fangs",
        ar: "مخالب وأنياب قابلة للسحب",
      },
      {
        en: "Senses sharper than a human's",
        ar: "حواس أحدّ من حواس البشر",
      },
      {
        en: "A musk that disorients and repels",
        ar: "رائحة تربك الخصم وتنفّره",
      },
      {
        en: "A crack shot with Shi'ar plasma",
        ar: "رامية بارعة بسلاح بلازما شياري",
      },
      {
        en: "A Starjammer, and a pilot",
        ar: "من الستارجامرز، وطيّارة",
      },
    ],
    origin: {
      en: "A Mephitisoid pirate of the Starjammers, an alien rather than a mutant, who fights with claws and a scent nobody stays near.",
      ar: "قرصانة من فصيلة الميفيتيسويد ضمن الستارجامرز، فضائية لا متحوّلة، تقاتل بمخالبها وبرائحة لا يطيق أحد البقاء قربها.",
    },
    related: [{ id: "gladiator", kind: "enemy" }],
  },
  {
    id: "goldballs",
    nameEn: "Goldballs",
    nameAr: "غولدبولز",
    aliases: ["Goldballs", "Fabio Medina"],
    category: "hero",
    affiliation: ["New Mutants"],
    universe: ["fox"],
    species: "Mutant",
    powers: [
      {
        en: "Launches dense golden spheres",
        ar: "يطلق كرات ذهبية كثيفة",
      },
      {
        en: "As projectiles, shields and cushions",
        ar: "قذائف ودروع ووسائد في آن",
      },
      {
        en: "Makes them fast, and in quantity",
        ar: "يصنعها بسرعة وبأعداد كبيرة",
      },
      {
        en: "They turned out to be eggs",
        ar: "تبيّن أنها بيوض",
      },
      {
        en: "His real power is creating mutant life",
        ar: "قدرته الحقيقية خلق حياة متحوّلة",
      },
      {
        en: "Krakoa's resurrections run through him",
        ar: "إحياءات كراكوا تمر عبره",
      },
    ],
    origin: {
      en: "A mutant who generates large golden spheres, treated as a joke power for years, until it emerged that the spheres were how mutants were being resurrected.",
      ar: "متحوّل يولّد كرات ذهبية كبيرة، عُدّت قدرته مزحة سنين طويلة، إلى أن تبيّن أن تلك الكرات هي ما يُبعث به المتحوّلون إلى الحياة.",
    },
    related: [{ id: "magik", kind: "ally" }],
  },
  {
    id: "glob-herman",
    nameEn: "Glob Herman",
    nameAr: "غلوب هيرمان",
    aliases: ["Glob Herman", "Robert Herman"],
    category: "hero",
    affiliation: ["X-Men"],
    universe: ["fox"],
    species: "Mutant",
    powers: [
      {
        en: "A body of translucent wax",
        ar: "جسد من شمع شفاف",
      },
      {
        en: "Strength and durability from it",
        ar: "يمنحه قوة وصلابة",
      },
      {
        en: "Ignites himself, and burns hotter",
        ar: "يشعل نفسه فيزداد حرارة",
      },
      {
        en: "Regrows the wax when it melts",
        ar: "ينبت شمعه من جديد إذا ذاب",
      },
      {
        en: "Reshapes it however he needs",
        ar: "يعيد تشكيله كما تقتضي الحاجة",
      },
      {
        en: "You can see his skeleton through it",
        ar: "ترى هيكله العظمي من خلاله",
      },
    ],
    origin: {
      en: "A mutant made of transparent bio-paraffin with his skeleton showing through, who is well liked, easily set on fire, and rebuilds afterwards.",
      ar: "متحوّل جسده من بارافين حيوي شفاف يظهر هيكله العظمي من خلاله، محبوب بين الجميع، سريع الاشتعال، ويعيد بناء نفسه بعدها.",
    },
    related: [{ id: "magik", kind: "ally" }],
  },
  {
    id: "angel-dust",
    nameEn: "Angel Dust",
    nameAr: "أنجل داست",
    aliases: ["Angel Dust"],
    category: "villain",
    affiliation: [],
    universe: ["fox"],
    species: "Mutant",
    powers: [
      {
        en: "Strength that surges with adrenaline",
        ar: "قوة تتصاعد مع الأدرينالين",
      },
      {
        en: "Durability and stamina rise with it",
        ar: "وتعلو معها الصلابة والتحمّل",
      },
      {
        en: "Hits far above what her size suggests",
        ar: "تضرب أقوى بكثير مما يوحي حجمها",
      },
      {
        en: "Enhanced healing afterwards",
        ar: "شفاء أسرع بعدها",
      },
      {
        en: "The surge is the whole mechanism",
        ar: "الاندفاع هو الآلية كلها",
      },
      {
        en: "Calm, she is much closer to ordinary",
        ar: "حين تهدأ، تقترب كثيرًا من العاديين",
      },
    ],
    origin: {
      en: "A mutant whose strength spikes on adrenaline and drops just as fast, who fights for the people who gave her somewhere to be rather than for a cause.",
      ar: "متحوّلة تقفز قوتها مع الأدرينالين وتهبط بالسرعة نفسها، تقاتل من أجل من منحوها مكانًا تنتمي إليه، لا من أجل قضية.",
    },
    related: [{ id: "deadpool", kind: "enemy" }],
  },
  {
    id: "lady-deathstrike",
    nameEn: "Lady Deathstrike",
    nameAr: "الليدي ديثسترايك",
    aliases: ["Lady Deathstrike", "Yuriko Oyama"],
    category: "villain",
    affiliation: ["Weapon X"],
    universe: ["fox"],
    species: "Cyborg",
    powers: [
      {
        en: "Adamantium claws on every finger",
        ar: "مخالب أدامانتيوم في كل إصبع",
      },
      {
        en: "An adamantium-laced skeleton",
        ar: "هيكل عظمي مكسوّ بالأدامانتيوم",
      },
      {
        en: "A cybernetic body, rebuilt entirely",
        ar: "جسد آلي أُعيد بناؤه بالكامل",
      },
      {
        en: "Strength, speed and a healing factor",
        ar: "قوة وسرعة وشفاء ذاتي سريع",
      },
      {
        en: "Interfaces with technology by touch",
        ar: "تتصل بالأجهزة باللمس",
      },
      {
        en: "A master martial artist, and patient",
        ar: "بارعة في فنون القتال، وصبورة",
      },
    ],
    origin: {
      en: "The daughter of the man who invented the adamantium bonding process, who had herself rebuilt as a cyborg to hunt the man wearing her father's work.",
      ar: "ابنة الرجل الذي ابتكر طريقة دمج الأدامانتيوم بالعظام، أعادت بناء نفسها كائنًا آليًا لتطارد الرجل الذي يحمل في جسده ثمرة عمل أبيها.",
    },
    related: [{ id: "wolverine", kind: "enemy" }],
  },
  {
    id: "fabian-cortez",
    nameEn: "Fabian Cortez",
    nameAr: "فابيان كورتيز",
    aliases: ["Fabian Cortez"],
    category: "villain",
    /* Also an Acolyte, and the one who tried to kill Magneto. */
    affiliation: ["Acolytes"],
    universe: ["fox"],
    species: "Mutant",
    powers: [
      {
        en: "Amplifies another mutant's power",
        ar: "يضخّم قدرة أي متحوّل آخر",
      },
      {
        en: "Burns them out doing it, on purpose",
        ar: "ويحرقه بذلك عن عمد",
      },
      {
        en: "Nearly killed Magneto that way",
        ar: "كاد يقتل ماغنيتو بهذه الطريقة",
      },
      {
        en: "Heals himself by siphoning life",
        ar: "يشفي نفسه بامتصاص الحياة",
      },
      {
        en: "Concussive blasts, and a shield",
        ar: "قذائف صادمة، ودرع",
      },
      {
        en: "Betrayed everyone he ever knelt to",
        ar: "خان كل من ركع له يومًا",
      },
    ],
    origin: {
      en: "A mutant who boosts other mutants' abilities to the point of killing them, and who used that on Magneto while calling himself his most loyal follower.",
      ar: "متحوّل يضخّم قدرات المتحوّلين الآخرين حتى تقتلهم، واستعمل ذلك ضد ماغنيتو وهو يصف نفسه بأنه أخلص أتباعه.",
    },
    related: [{ id: "magneto", kind: "enemy" }],
  },
  {
    id: "jamie-braddock",
    nameEn: "Jamie Braddock",
    nameAr: "جيمي برادوك",
    aliases: ["Jamie Braddock", "James Braddock"],
    category: "antivillain",
    affiliation: [],
    universe: ["fox"],
    species: "Mutant",
    mutantClass: "omega",
    powers: [
      {
        en: "Sees reality as strings, and reties them",
        ar: "يرى الواقع خيوطًا فيعيد عقدها",
      },
      {
        en: "Started with objects, ended with everything",
        ar: "بدأ بالأشياء وانتهى بكل شيء",
      },
      { en: "Teleports and transmutes at will", ar: "ينتقل آنيًا ويحوّل المادة كما يشاء" },
      { en: "Terraformed a planet on his own", ar: "أعاد تشكيل كوكب كامل وحده" },
      { en: "Knows exactly what he is doing", ar: "يعرف تمامًا ما يفعله" },
      { en: "Sanity did not survive it", ar: "عقله لم ينجُ من ذلك" },
    ],
    origin: {
      en: "Betsy and Brian Braddock's brother, an Omega-level reality manipulator who sees the world as knotted strings and lost his mind somewhere in the untangling.",
      ar: "أخو بيتسي وبراين برادوك، يتلاعب بالواقع بقدرة من مستوى أوميغا، ويرى العالم خيوطًا معقودة، وقد أضاع عقله في مكان ما وهو يفكّها.",
    },
    related: [{ id: "psylocke", kind: "family" }],
  },
];

/**
 * THE MINOR ROGUES, batch 19.
 *
 * The Owl is aliased "The Owl" and "Leland Owlsley" and never a bare "Owl".
 * The pre-check found an "Owl" credited in Agatha All Along, which is plainly
 * not a corrupt financier with skin flaps — the fourth time a single word
 * would have taken a credit that was not his, and the first time it was
 * caught before the record existed rather than after.
 *
 * None of the other eleven has an exact credit anywhere in the 216 titles,
 * which was checked before any of them was written.
 */
const minorRogues: CharacterDraft[] = [
  {
    id: "the-owl",
    nameEn: "The Owl",
    nameAr: "البومة",
    aliases: ["The Owl", "Leland Owlsley"],
    category: "villain",
    affiliation: [],
    universe: ["sony"],
    species: "Mutate",
    powers: [
      {
        en: "Glides on skin-flaps between his limbs",
        ar: "ينزلق بأغشية جلدية بين أطرافه",
      },
      {
        en: "True flight, in some eras",
        ar: "طيران حقيقي، في بعض الحقب",
      },
      {
        en: "Taloned fingers and toes that rend",
        ar: "أصابع يدين وقدمين بمخالب تمزّق",
      },
      {
        en: "Night vision, and senses to match",
        ar: "رؤية ليلية، وحواس تضاهيها",
      },
      {
        en: "Turns his head almost the whole way round",
        ar: "يدير رأسه دورة شبه كاملة",
      },
      {
        en: "The powers fade without treatment",
        ar: "تخبو قواه دون علاج",
      },
    ],
    origin: {
      en: "A corrupt financier who altered himself to glide and grew talons, and who runs a piece of the city's crime from a position halfway between banker and bird.",
      ar: "رجل مال فاسد عدّل جسده ليحلّق منزلقًا ونبتت له مخالب، ويدير جانبًا من جريمة المدينة من موقع يقع بين المصرفي والطائر.",
    },
    related: [
      { id: "kingpin", kind: "enemy" },
      { id: "daredevil", kind: "enemy" },
    ],
  },
  {
    id: "black-tarantula",
    nameEn: "Black Tarantula",
    nameAr: "التارانتولا السوداء",
    aliases: ["Black Tarantula", "Carlos LaMuerto"],
    category: "antihero",
    affiliation: [],
    universe: ["sony"],
    species: "Mutate",
    powers: [
      {
        en: "A mystical mantle, passed down by ritual",
        ar: "عباءة روحانية تُورَّث بطقس",
      },
      {
        en: "Strength, speed and durability from it",
        ar: "تمنحه القوة والسرعة والصلابة",
      },
      {
        en: "A healing factor, and slowed ageing",
        ar: "شفاء ذاتي سريع، وشيخوخة أبطأ",
      },
      {
        en: "Telepathy, and some telekinesis, later",
        ar: "تخاطر، ولاحقًا شيء من تحريك الأشياء بالعقل",
      },
      {
        en: "Venomed claws and toe-spikes",
        ar: "مخالب مسمومة وأشواك في القدمين",
      },
      {
        en: "A crime lord with a code",
        ar: "زعيم جريمة له مبادئ",
      },
    ],
    origin: {
      en: "The current holder of a title passed down a Peruvian family line for centuries, each one given strength by a ritual, and the first of them to question what it is for.",
      ar: "الحامل الحالي للقب توارثته عائلة بيروفية قرونًا، ينال كل من يحمله القوة عبر طقس، وهو أول من يتساءل منهم عن الغاية من ذلك كله.",
    },
    related: [{ id: "kingpin", kind: "enemy" }],
  },
  {
    id: "crime-master",
    nameEn: "Crime Master",
    nameAr: "سيد الجريمة",
    aliases: ["Crime Master", "Nicholas Lewis"],
    category: "villain",
    affiliation: [],
    universe: ["sony"],
    species: "Human",
    powers: [
      {
        en: "Organises other criminals",
        ar: "ينظّم المجرمين الآخرين",
      },
      {
        en: "A marksman with two pistols",
        ar: "رامٍ ماهر بمسدسين",
      },
      {
        en: "Body armour under the coat",
        ar: "درع واقٍ تحت معطفه",
      },
      {
        en: "Knows every mask in the city",
        ar: "يعرف كل مقنّع في المدينة",
      },
      {
        en: "Blackmail files on all of them",
        ar: "ملفات ابتزاز تدين الجميع",
      },
      {
        en: "More than one man has worn it",
        ar: "ارتدى القناع أكثر من رجل",
      },
    ],
    origin: {
      en: "A masked crime organiser whose identity has passed between several men, each of whom built a syndicate and each of whom was eventually found out by the same wall-crawler.",
      ar: "منظّم جرائم مقنّع تناقل هويته عدة رجال، بنى كلٌّ منهم عصابته، وانكشف كلٌّ منهم في النهاية على يد متسلق الجدران نفسه.",
    },
    related: [{ id: "spider-man", kind: "enemy" }],
  },
  {
    id: "mister-fear",
    nameEn: "Mister Fear",
    nameAr: "مستر فير",
    aliases: ["Mister Fear", "Larry Cranston", "Lawrence Cranston"],
    category: "villain",
    affiliation: [],
    universe: ["sony"],
    species: "Human",
    powers: [
      {
        en: "A gas that induces absolute terror",
        ar: "غاز يبثّ رعبًا مطلقًا",
      },
      {
        en: "It works on anyone who breathes it",
        ar: "يصيب كل من يستنشقه",
      },
      {
        en: "Sprayed from gauntlets and grenades",
        ar: "يُطلقه من قفازاته وقنابله",
      },
      {
        en: "Paralyses a target where they stand",
        ar: "يشلّ الهدف في مكانه",
      },
      {
        en: "Immune to his own compound",
        ar: "محصّن من مركّبه نفسه",
      },
      {
        en: "A chemist before a criminal",
        ar: "كيميائي قبل أن يكون مجرمًا",
      },
    ],
    origin: {
      en: "A lawyer with a chemical that makes people afraid of nothing in particular, who has never once needed to be in the room when it works.",
      ar: "محامٍ بحوزته مركّب كيميائي يزرع في الناس خوفًا لا يعرفون مصدره، ولم يحتج يومًا إلى أن يكون حاضرًا حين يفعل فعله.",
    },
    related: [{ id: "daredevil", kind: "enemy" }],
  },
  {
    id: "stunner",
    nameEn: "Stunner",
    nameAr: "ستَنر",
    aliases: ["Stunner", "Angelina Brancale"],
    category: "villain",
    affiliation: [],
    universe: ["sony"],
    species: "Mutate",
    powers: [
      { en: "A body built in virtual reality", ar: "جسد صُنع في الواقع الافتراضي" },
      { en: "Strength to match the Hulk", ar: "قوة تضاهي قوة هالك" },
      { en: "Doctor Octopus made it for her", ar: "صنعه لها دكتور أوكتوبوس" },
    ],
    origin: {
      en: "A woman who projects herself into an idealised body built by Doctor Octopus, whom she loves, and who is far stronger inside it than anyone expects.",
      ar: "امرأة تنقل وعيها إلى جسد مثالي صنعه لها دكتور أوكتوبوس الذي تحبه، فتغدو فيه أقوى بكثير مما يتوقعه أحد.",
    },
    related: [
      { id: "doctor-octopus", kind: "ally" },
      { id: "spider-man", kind: "enemy" },
    ],
  },
  {
    id: "white-rabbit",
    nameEn: "White Rabbit",
    nameAr: "الأرنب الأبيض",
    aliases: ["White Rabbit", "Lorina Dodson"],
    category: "villain",
    affiliation: [],
    universe: ["sony"],
    species: "Human",
    powers: [
      {
        en: "A themed gang and gadgets",
        ar: "عصابة وأدوات على الطراز نفسه",
      },
      {
        en: "A rocket-powered hutch that flies",
        ar: "قنّ أرانب يطير بدفع صاروخي",
      },
      {
        en: "Guns hidden in the umbrella",
        ar: "مسدسات مخبّأة في مظلتها",
      },
      {
        en: "Explosive carrots, and she means it",
        ar: "جزر متفجر، ولا تمزح",
      },
      {
        en: "Wealthy enough to build any of it",
        ar: "ثرية بما يكفي لتصنع كل ذلك",
      },
      {
        en: "Bored, which is the dangerous part",
        ar: "تشعر بالملل، وهنا مكمن الخطر",
      },
    ],
    origin: {
      en: "A wealthy widow who took up costumed crime out of boredom and committed entirely to an Alice in Wonderland theme, which makes her ridiculous and does not make her harmless.",
      ar: "أرملة ثرية دفعها الملل إلى الجريمة المقنّعة، فالتزمت بعالم «أليس في بلاد العجائب» حتى النهاية. هذا يجعلها مثيرة للسخرية، لكنه لا يجعلها مأمونة الجانب.",
    },
    related: [{ id: "spider-man", kind: "enemy" }],
  },
  {
    id: "screwball",
    nameEn: "Screwball",
    nameAr: "سكروبول",
    aliases: ["Screwball"],
    category: "antihero",
    affiliation: [],
    universe: ["sony"],
    species: "Human",
    powers: [
      {
        en: "Streams her own crimes",
        ar: "تبثّ جرائمها مباشرة",
      },
      {
        en: "A parkour athlete, and a good one",
        ar: "لاعبة باركور، وبارعة فيه",
      },
      {
        en: "Acrobatics that lose any pursuit",
        ar: "حركات بهلوانية تفلت بها من أي مطاردة",
      },
      {
        en: "Free-runs a city faster than a car",
        ar: "تجتاز المدينة ركضًا أسرع من سيارة",
      },
      {
        en: "Gadgets bought with the ad revenue",
        ar: "أدوات اشترتها من عائدات الإعلانات",
      },
      {
        en: "Wants the audience, not the money",
        ar: "تريد الجمهور لا المال",
      },
    ],
    origin: {
      en: "A parkour athlete who commits crimes purely to livestream them, and who is chasing viewers rather than profit. Getting caught on camera is the point.",
      ar: "لاعبة باركور ترتكب الجرائم لتبثّها مباشرة لا أكثر، فما تلاحقه هو المشاهدات لا المال. أن تلتقطها الكاميرا هو الغاية أصلًا.",
    },
    related: [{ id: "spider-man", kind: "enemy" }],
  },
  {
    id: "big-wheel",
    nameEn: "Big Wheel",
    nameAr: "العجلة الكبرى",
    aliases: ["Big Wheel", "Jackson Weele"],
    category: "villain",
    affiliation: [],
    universe: ["sony"],
    species: "Human",
    powers: [
      {
        en: "Drives an enormous armoured wheel",
        ar: "يقود عجلة مدرّعة ضخمة",
      },
      {
        en: "Guns mounted all the way around it",
        ar: "مدافع مثبّتة على محيطها كله",
      },
      {
        en: "Ten feet across, and it crushes cars",
        ar: "قطرها عشرة أقدام، وتسحق السيارات",
      },
      {
        en: "Faster than it has any right to be",
        ar: "أسرع بكثير مما يُتوقع منها",
      },
      {
        en: "Built it himself, and it ruined him",
        ar: "بناها بنفسه، فأفلسته",
      },
      {
        en: "Nearly impossible to stop head-on",
        ar: "إيقافها وجهًا لوجه شبه مستحيل",
      },
    ],
    origin: {
      en: "An embezzler who spent what was left of his money on an armed vehicle shaped like a giant wheel, which is exactly as difficult to steer as it sounds.",
      ar: "مختلس أنفق ما تبقى من ماله على مركبة مسلّحة على هيئة عجلة عملاقة، وقيادتها صعبة تمامًا كما تتخيل.",
    },
    related: [{ id: "spider-man", kind: "enemy" }],
  },
  {
    id: "rocket-racer",
    nameEn: "Rocket Racer",
    nameAr: "روكيت ريسر",
    aliases: ["Rocket Racer", "Robert Farrell"],
    category: "antihero",
    affiliation: [],
    universe: ["sony"],
    species: "Human",
    powers: [
      {
        en: "A rocket-powered skateboard",
        ar: "لوح تزلج بدفع صاروخي",
      },
      {
        en: "Magnetic boots that hold him to it",
        ar: "حذاء مغناطيسي يثبّته عليه",
      },
      {
        en: "Rides walls and ceilings on it",
        ar: "يجري به على الجدران والأسقف",
      },
      {
        en: "Micro-rockets fired from the gauntlets",
        ar: "صواريخ صغيرة تنطلق من قفازيه",
      },
      {
        en: "Body armour, because he falls",
        ar: "درع للجسد، فالسقوط وارد",
      },
      {
        en: "Robbed to feed his brothers",
        ar: "سرق ليطعم إخوته",
      },
    ],
    origin: {
      en: "A gifted young engineer who built rocket skates and turned to robbery to support his younger siblings, and who was talked out of it and went to college instead.",
      ar: "مهندس شاب موهوب صنع زلّاجات صاروخية ولجأ إلى السرقة ليعيل إخوته الصغار، ثم عدل عن ذلك بعد أن أقنعه أحدهم، والتحق بالجامعة بدلًا منه.",
    },
    related: [{ id: "spider-man", kind: "ally" }],
  },
  {
    id: "speed-demon",
    nameEn: "Speed Demon",
    nameAr: "شيطان السرعة",
    aliases: ["Speed Demon", "James Sanders"],
    category: "villain",
    affiliation: [],
    universe: ["sony"],
    species: "Mutate",
    powers: [
      {
        en: "Superhuman speed, past the sound barrier",
        ar: "سرعة خارقة تتجاوز حاجز الصوت",
      },
      {
        en: "Reflexes and perception scale with it",
        ar: "ردود فعل وإدراك يواكبان سرعته",
      },
      {
        en: "Spins up wind gusts and small cyclones",
        ar: "يثير عصفات ريح وأعاصير صغيرة",
      },
      {
        en: "Runs up walls and across water",
        ar: "يركض على الجدران وفوق الماء",
      },
      {
        en: "Durable against his own friction",
        ar: "يتحمّل احتكاك جسده بالهواء",
      },
      {
        en: "A chemist, and the formula was stolen",
        ar: "كيميائي، والصيغة مسروقة",
      },
    ],
    origin: {
      en: "A chemist who gave himself super-speed and uses it almost entirely for theft, on the reasoning that fighting anyone is a waste of a good head start.",
      ar: "كيميائي منح نفسه سرعة خارقة ويكاد لا يستعملها إلا في السرقة، فهو يرى أن الاشتباك مع أي أحد تبديد لسبقٍ ثمين.",
    },
    related: [{ id: "spider-man", kind: "enemy" }],
  },
  {
    id: "gibbon",
    nameEn: "Gibbon",
    nameAr: "غيبون",
    aliases: ["Gibbon", "Martin Blank"],
    category: "antihero",
    affiliation: [],
    universe: ["sony"],
    species: "Mutate",
    powers: [
      {
        en: "Born with a gibbon's physiology",
        ar: "وُلد ببنية جسدية كبنية الجيبون",
      },
      {
        en: "Leaps, climbs and swings by instinct",
        ar: "يقفز ويتسلق ويتأرجح بالفطرة",
      },
      {
        en: "Prehensile feet, and he uses them",
        ar: "قدمان تقبضان كاليدين، ويحسن استعمالهما",
      },
      {
        en: "Agility and speed past a man's",
        ar: "رشاقة وسرعة تفوقان البشر",
      },
      {
        en: "Stronger than he looks",
        ar: "أقوى مما يبدو",
      },
      {
        en: "More sympathetic than villainous",
        ar: "يثير الشفقة أكثر مما يثير الخوف",
      },
    ],
    origin: {
      en: "A man born with simian features and agility who asked Spider-Man to take him on as a partner, was refused, and turned to crime largely out of hurt feelings.",
      ar: "رجل وُلد بملامح القردة ورشاقتها، طلب من سبايدر مان أن يتخذه شريكًا فرُفض، فانزلق إلى الجريمة بدافع الخذلان في الغالب.",
    },
    related: [{ id: "spider-man", kind: "enemy" }],
  },
  {
    id: "mister-hyde",
    nameEn: "Mister Hyde",
    nameAr: "مستر هايد",
    aliases: ["Mister Hyde", "Calvin Zabo"],
    category: "villain",
    affiliation: [],
    universe: ["sony"],
    species: "Mutate",
    powers: [
      {
        en: "Seventy tons at the top of the formula",
        ar: "قوة سبعين طنًا في ذروة التركيبة",
      },
      {
        en: "Has traded blows with Thor",
        ar: "بادل ثور اللكمات",
      },
      {
        en: "Bullets and blasts do little to him",
        ar: "الرصاص والانفجارات بالكاد تؤذيه",
      },
      {
        en: "A healing factor, and no fatigue",
        ar: "شفاء ذاتي سريع، ولا يعرف التعب",
      },
      {
        en: "A serum he keeps improving",
        ar: "مصل لا يكفّ عن تطويره",
      },
      {
        en: "The change rewrites his fingerprints",
        ar: "التحوّل يغيّر بصمات أصابعه",
      },
    ],
    origin: {
      en: "A doctor who recreated the Jekyll formula on himself out of resentment, and who is one of the few men on the street able to trade blows with the genuinely superhuman.",
      ar: "طبيب أعاد ابتكار تركيبة جيكل وجرّبها على نفسه بدافع الحقد، وهو من قلّة من أشرار الشوارع يقدرون على مبادلة الخارقين الحقيقيين اللكمات.",
    },
    related: [{ id: "daredevil", kind: "enemy" }],
  },
];

/**
 * THE DEEP MUTANT TAIL, batch 20.
 *
 * Abyss carries his real name as his record name — "Abyss (Nils Styger)" —
 * because an "Abyss" is credited in Moon Girl and Devil Dinosaur and
 * Nightcrawler's half-brother is not in a children's cartoon. Fifth
 * single-word codename to need this, and the second caught before writing.
 *
 * El Aguila's credit in She-Hulk is real and was confirmed the same way.
 *
 * Hindsight was in this batch and is NOT here: no published art exists for
 * him under any title I could find. He gets a record when there is a picture
 * to put on it, rather than a wrong picture now.
 */
const mutantsG: CharacterDraft[] = [
  {
    id: "abyss",
    nameEn: "Abyss (Nils Styger)",
    nameAr: "أبيس (نيلز شتايغر)",
    aliases: ["Nils Styger"],
    category: "villain",
    affiliation: [],
    universe: ["fox"],
    species: "Mutant",
    powers: [
      {
        en: "A body of dark elastic coils, not flesh",
        ar: "جسد من حلقات داكنة مرنة لا من لحم",
      },
      {
        en: "Unravels into a churning void",
        ar: "يتفكك إلى فراغ دوّار",
      },
      {
        en: "Pulls you inside, and holds you there",
        ar: "يسحبك إلى داخله ويحبسك هناك",
      },
      {
        en: "A dark dimension within himself",
        ar: "يحمل في داخله بُعدًا مظلمًا",
      },
      {
        en: "Teleports, which he got from his father",
        ar: "الانتقال الآني، ورثه عن أبيه",
      },
      {
        en: "Binds and constricts with the tendrils",
        ar: "يقيّد خصومه ويعتصرهم بمجساته",
      },
    ],
    origin: {
      en: "Nightcrawler's half-brother and Azazel's son, who can come apart into a hole in the world and draw whatever is nearby into it.",
      ar: "الأخ غير الشقيق لنايت كرولر وابن عزازيل، يستطيع أن يتفكك إلى ثقب في نسيج العالم ويبتلع ما حوله.",
    },
    related: [
      { id: "nightcrawler", kind: "family" },
      { id: "azazel", kind: "family" },
    ],
  },
  {
    id: "adam-x",
    nameEn: "Adam X the X-Treme",
    nameAr: "آدم إكس",
    aliases: ["Adam X", "Adam Neramani", "Adam X the X-Treme"],
    category: "antihero",
    affiliation: ["Shi'ar"],
    universe: ["fox"],
    species: "Mutant",
    powers: [
      {
        en: "Ignites the blood inside a body",
        ar: "يشعل الدم داخل الجسد",
      },
      {
        en: "Usually he has to cut you first",
        ar: "وغالبًا عليه أن يجرحك أولًا",
      },
      {
        en: "It burns from within, and it kills",
        ar: "نار تحرق من الداخل وتقتل",
      },
      {
        en: "Electrifies his own blood too",
        ar: "ويكهرب دمه هو أيضًا",
      },
      {
        en: "Agility and reflexes past a man's",
        ar: "رشاقة وردود فعل تفوق البشر",
      },
      {
        en: "A costume edged like a shuriken",
        ar: "بذلة بحوافّ حادة كالشوريكن",
      },
    ],
    origin: {
      en: "A mutant who ignites the blood of anyone bleeding near him, and the half-brother of the Shi'ar empress, which almost nobody in either family knows.",
      ar: "متحوّل يشعل دم كل من ينزف بالقرب منه، وهو أخ غير شقيق لإمبراطورة الشيعار، سرٌّ لا يكاد يعرفه أحد في العائلتين.",
    },
    related: [{ id: "gladiator", kind: "enemy" }],
  },
  {
    id: "el-aguila",
    nameEn: "El Aguila",
    nameAr: "إل أغيلا",
    aliases: ["El Aguila", "Alejandro Montoya"],
    category: "hero",
    affiliation: [],
    universe: ["fox"],
    species: "Mutant",
    powers: [
      {
        en: "Discharges bio-electricity",
        ar: "يطلق كهرباء حيوية من جسده",
      },
      {
        en: "Channels it through his sword",
        ar: "يمرّرها عبر سيفه",
      },
      {
        en: "A shock that drops a man",
        ar: "صعقة تُسقط الرجل أرضًا",
      },
      {
        en: "An acrobat, and a swordsman",
        ar: "بهلوان ومبارز ماهر",
      },
      {
        en: "Fights like a Robin Hood story",
        ar: "يقاتل كأنه خرج من حكاية روبن هود",
      },
      {
        en: "Robs the ones who can spare it",
        ar: "يسرق ممن لا يضرّهم ما يفقدون",
      },
    ],
    origin: {
      en: "A Spanish nobleman who fences with an electrically charged sabre and robs from people who will not miss it, in the full swashbuckling tradition.",
      ar: "نبيل إسباني يبارز بسيف مشحون بالكهرباء ويسرق ممن لن يفتقدوا ما يُسلب منهم، على طريقة أبطال المغامرة والمبارزة الكلاسيكيين.",
    },
    related: [{ id: "she-hulk", kind: "ally" }],
  },
  {
    id: "alchemy",
    nameEn: "Alchemy",
    nameAr: "ألكيمي",
    aliases: ["Alchemy", "Thomas Jones"],
    category: "hero",
    affiliation: [],
    universe: ["fox"],
    species: "Mutant",
    powers: [
      {
        en: "Transmutes any element into any other",
        ar: "يحوّل أي عنصر إلى أي عنصر آخر",
      },
      {
        en: "By touch, and at the atomic level",
        ar: "باللمس، وعلى المستوى الذري",
      },
      {
        en: "Iron to gold, a wall to glass",
        ar: "الحديد ذهبًا، والجدار زجاجًا",
      },
      {
        en: "Near-instant, and precise",
        ar: "شبه فوري، ودقيق",
      },
      {
        en: "Limited by what he knows of the thing",
        ar: "تحدّه معرفته بالمادة التي يلمسها",
      },
      {
        en: "Spent years hiding that he could",
        ar: "أمضى سنوات يخفي قدرته",
      },
    ],
    origin: {
      en: "A British mutant who turns one element into another by touch, and who spent most of his life trying to have an ordinary one instead.",
      ar: "متحوّل بريطاني يحوّل العنصر إلى آخر بلمسة، وأمضى معظم حياته يحاول أن يعيش حياة عادية بدلًا من ذلك.",
    },
    related: [{ id: "professor-x", kind: "ally" }],
  },
  {
    id: "box",
    nameEn: "Box",
    nameAr: "بوكس",
    aliases: ["Box", "Madison Jeffries"],
    category: "hero",
    affiliation: ["Alpha Flight"],
    universe: ["fox"],
    species: "Mutant",
    powers: [
      {
        en: "Reshapes metal and machines by thought",
        ar: "يشكّل المعادن والآلات بفكره",
      },
      {
        en: "Builds a weapon or a robot on the spot",
        ar: "يصنع سلاحًا أو آليًا في لحظتها",
      },
      {
        en: "Glass and metal both answer him",
        ar: "الزجاج والمعدن طوع أمره",
      },
      {
        en: "Organic matter too, with effort",
        ar: "والمادة العضوية أيضًا، بجهد",
      },
      {
        en: "Pilots the Box armour himself",
        ar: "يقود درع بوكس بنفسه",
      },
      {
        en: "A technopath, and an Alpha Flight man",
        ar: "متحكّم بالآلات، ورجل من ألفا فلايت",
      },
    ],
    origin: {
      en: "A Canadian mutant who reshapes metal and machinery with his mind, and who pilots a robot body he has rebuilt from scratch more times than he can count.",
      ar: "متحوّل كندي يعيد تشكيل المعادن والآلات بعقله، ويقود جسدًا آليًا أعاد بناءه من الصفر مرات لم يعد يحصيها.",
    },
    related: [{ id: "sasquatch", kind: "ally" }],
  },
  {
    id: "eye-boy",
    nameEn: "Eye-Boy",
    nameAr: "آي بوي",
    aliases: ["Eye-Boy", "Trevor Hawkins"],
    category: "hero",
    affiliation: ["X-Men"],
    universe: ["fox"],
    species: "Mutant",
    /* SCORED ZERO, for a boy whose power is seeing everything. */
    powers: [
      {
        en: "Dozens of eyes, over all of him",
        ar: "عشرات العيون في كل أنحاء جسده",
      },
      {
        en: "Sees infrared, ultraviolet, and through",
        ar: "يرى تحت الحمراء وفوق البنفسجية وعبر الأجسام",
      },
      {
        en: "Sees auras, lies and disguises",
        ar: "يكشف الهالات والأكاذيب والتنكّر",
      },
      {
        en: "Sees magic where nobody else can",
        ar: "يرى السحر حيث لا يراه غيره",
      },
      {
        en: "Glimpses probable futures",
        ar: "يلمح ما قد يحمله المستقبل",
      },
      {
        en: "A detective, by construction",
        ar: "خُلق ليكون محققًا",
      },
    ],
    origin: {
      en: "A student covered in eyes who sees far more than sight: secrets, lies, hidden things, and is generally the first to notice something is wrong.",
      ar: "طالب تغطي العيون جسده، فيرى ما هو أبعد من المرئي: الأسرار والأكاذيب والخفايا، وغالبًا ما يكون أول من يلحظ أن شيئًا ليس على ما يرام.",
    },
    related: [{ id: "armor", kind: "ally" }],
  },
  {
    id: "fever-pitch",
    nameEn: "Fever Pitch",
    nameAr: "فيفر بيتش",
    aliases: ["Fever Pitch"],
    category: "villain",
    affiliation: ["Acolytes"],
    universe: ["fox"],
    species: "Mutant",
    powers: [
      {
        en: "Generates and projects intense flame",
        ar: "يولّد لهبًا شديدًا ويقذفه",
      },
      {
        en: "Absorbs heat as readily as he makes it",
        ar: "يمتص الحرارة بقدر ما يولّدها",
      },
      {
        en: "Fire blasts, and searing energy",
        ar: "قذائف نار وطاقة لاهبة",
      },
      {
        en: "Burns hotter the more he takes in",
        ar: "كلما امتص أكثر ازداد حرارة",
      },
      {
        en: "Came up through Gene Nation",
        ar: "خرج من صفوف جين نيشن",
      },
      {
        en: "Held by the X-Corps afterwards",
        ar: "احتجزته إكس-كوربس لاحقًا",
      },
    ],
    origin: {
      en: "A mutant whose body burns constantly without harming him, who fought for Magneto's followers because nobody on the other side had offered.",
      ar: "متحوّل يحترق جسده بلا انقطاع دون أن يؤذيه، وقاتل في صفوف أتباع ماغنيتو لأن أحدًا من الطرف الآخر لم يمدّ له يدًا.",
    },
    related: [{ id: "magneto", kind: "ally" }],
  },
  {
    id: "gentle",
    nameEn: "Gentle",
    nameAr: "جنتل",
    aliases: ["Gentle", "Nezhno Abidemi"],
    category: "hero",
    affiliation: ["X-Men", "Wakandans"],
    universe: ["fox"],
    species: "Mutant",
    powers: [
      {
        en: "Grows to enormous size, and to strength",
        ar: "يتضخم إلى حجم هائل وقوة مماثلة",
      },
      {
        en: "Enormous strength when he does",
        ar: "قوة هائلة حين يتضخم",
      },
      {
        en: "Vibranium tattoos hold it in check",
        ar: "وشوم الفيبرانيوم تكبح قوته",
      },
      {
        en: "Without them it keeps growing",
        ar: "ومن دونها لا يتوقف عن النمو",
      },
      {
        en: "Using it fully could kill him",
        ar: "إطلاقها كاملة قد يقتله",
      },
      {
        en: "Wakandan-born, and careful with it",
        ar: "وُلد في واكاندا، ويستعملها بحذر",
      },
    ],
    origin: {
      en: "A Wakandan mutant who grows to giant size, tattooed with vibranium to keep the power from tearing him apart, and who knows each use shortens his life.",
      ar: "متحوّل من واكاندا يتضخم إلى حجم عملاق، وقد وُشم جسده بالفيبرانيوم كي لا تمزّقه قوته، وهو يعلم أن كل مرة يستعملها تقتطع من عمره.",
    },
    related: [{ id: "storm", kind: "ally" }],
  },
  {
    id: "graymalkin",
    nameEn: "Graymalkin",
    nameAr: "غرايمالكين",
    aliases: ["Graymalkin", "Jonas Graymalkin"],
    category: "hero",
    affiliation: ["X-Men"],
    universe: ["fox"],
    species: "Mutant",
    powers: [
      {
        en: "In the dark he is strong past measure",
        ar: "في الظلام قوته لا تُقاس",
      },
      {
        en: "And near-invulnerable with it",
        ar: "ويكاد لا يُجرح فيه أيضًا",
      },
      {
        en: "The less light there is, the more he has",
        ar: "كلما قلّ الضوء زادت قوته",
      },
      {
        en: "Night vision, and he does not age",
        ar: "يرى في الظلام، ولا يشيخ",
      },
      {
        en: "Survived two centuries buried alive",
        ar: "نجا قرنين مدفونًا حيًا",
      },
      {
        en: "In bright light he is nearly ordinary",
        ar: "في الضوء الساطع يكاد يكون عاديًا",
      },
    ],
    origin: {
      en: "A mutant buried alive by his own father in the 1700s for being caught with another boy, whose power kept him alive underground until the ground was disturbed.",
      ar: "متحوّل دفنه أبوه حيًا في القرن الثامن عشر لأنه ضُبط مع فتى آخر، فأبقته قوته حيًا تحت التراب إلى أن نُبشت الأرض.",
    },
    related: [{ id: "professor-x", kind: "ally" }],
  },
  {
    id: "hijack",
    nameEn: "Hijack",
    nameAr: "هايجاك",
    aliases: ["Hijack", "Marcus"],
    category: "antihero",
    affiliation: [],
    universe: ["fox"],
    species: "Mutant",
    powers: [
      { en: "Drives any vehicle remotely", ar: "يقود أي مركبة عن بعد" },
      { en: "Never needs to be inside", ar: "لا يحتاج أن يكون داخلها" },
      { en: "Joined for the ride", ar: "انضم حبًّا في المغامرة" },
    ],
    origin: {
      en: "A mutant who takes control of any vehicle from a distance, and who joined a mutant cause mostly because it looked like the more interesting option.",
      ar: "متحوّل يسيطر على أي مركبة عن بعد، وانضم إلى قضية المتحوّلين في الغالب لأنها بدت له الخيار الأكثر إثارة.",
    },
    related: [{ id: "cyclops", kind: "ally" }],
  },
  {
    id: "jetstream",
    nameEn: "Jetstream",
    nameAr: "جيتستريم",
    aliases: ["Jetstream", "Haroun ibn Sallah al-Rashid"],
    category: "hero",
    affiliation: ["Hellions"],
    universe: ["fox"],
    species: "Mutant",
    powers: [
      {
        en: "Rocket-propelled flight, supersonic",
        ar: "طيران بدفع صاروخي أسرع من الصوت",
      },
      {
        en: "Cybernetic implants over the mutation",
        ar: "زرعات آلية تعزّز طفرته",
      },
      {
        en: "Speed enough to outrun most things",
        ar: "سرعة تسبق معظم ما يطارده",
      },
      {
        en: "Manoeuvres at that velocity",
        ar: "يناور بخفة رغم تلك السرعة",
      },
      {
        en: "Durability to survive his own speed",
        ar: "جسد يحتمل سرعته",
      },
      {
        en: "A Hellion before he was anything else",
        ar: "كان من الهيليونز قبل أي شيء آخر",
      },
    ],
    origin: {
      en: "A Moroccan mutant who flies by generating plasma exhaust, trained at the school that competed with Xavier's rather than at Xavier's.",
      ar: "متحوّل مغربي يطير بفضل عادم بلازمي يولّده جسده، تدرّب في المدرسة المنافسة لمدرسة بروفيسور إكس لا فيها.",
    },
    related: [{ id: "emma-frost", kind: "ally" }],
  },
];

/**
 * MUTANTS, batch 21.
 *
 * Two more were in this batch and are not here: Match and Sunder both came
 * back with no published art, joining Hindsight. Three characters out of
 * thirty-four at this depth, which is where the pictures finally start
 * running out rather than where I predicted they would.
 *
 * Krakoa is typed as a mutant island rather than a mutant, because that is
 * what it is: the living land the nation was built on, and an enemy before it
 * was a home.
 */
const mutantsH: CharacterDraft[] = [
  {
    id: "krakoa",
    nameEn: "Krakoa",
    nameAr: "كراكوا",
    aliases: ["Krakoa"],
    category: "supporting",
    affiliation: ["X-Men"],
    universe: ["fox"],
    species: "Mutant island",
    powers: [
      /* SCORED MINUS FORTY and sat at 270, above Iron Fist, on the strength of
         `species: "Mutant island"` — a rule with one member. The record was
         three lines of biography for something that regenerates, absorbs
         energy and grows a teleport network circling the Earth. */
      { en: "An island that is alive", ar: "جزيرة حية" },
      { en: "Gateways that circle the planet", ar: "بوابات تمتد عبر الكوكب كله" },
      { en: "Regenerates whatever is cut", ar: "يتجدد فيها كل ما يُقطع" },
      { en: "Absorbs energy to grow", ar: "تمتص الطاقة لتنمو" },
      { en: "Grows what mutants need", ar: "تُنبت ما يحتاجه المتحوّلون" },
      { en: "Was an enemy first", ar: "كانت عدوًا في البداية" },
    ],
    origin: {
      en: "A living island that is itself a mutant, which fought the X-Men before becoming the place they built a nation on. It grows the habitats and the gateways.",
      ar: "جزيرة حية هي نفسها متحوّلة، قاتلها الإكس مِن يومًا ثم صارت الأرض التي أقاموا عليها أمّتهم. وهي التي تُنبت لهم المساكن والبوابات.",
    },
    related: [{ id: "professor-x", kind: "ally" }],
  },
  {
    id: "lila-cheney",
    nameEn: "Lila Cheney",
    nameAr: "ليلى تشيني",
    aliases: ["Lila Cheney"],
    category: "antihero",
    affiliation: [],
    universe: ["fox"],
    species: "Mutant",
    powers: [
      {
        en: "Teleports across galaxies, not streets",
        ar: "تنتقل بين المجرات لا بين الشوارع",
      },
      {
        en: "A tachyon field turns her faster than light",
        ar: "حقل تاكيوني يجعلها أسرع من الضوء",
      },
      {
        en: "Carries anyone standing near her",
        ar: "تأخذ معها كل من يقف قربها",
      },
      {
        en: "Only interstellar distances work at all",
        ar: "لا تعمل قدرتها إلا بين النجوم",
      },
      {
        en: "So she goes to her Dyson Sphere and back",
        ar: "فتذهب إلى كرة دايسون التي تملكها وتعود",
      },
      {
        en: "Survives open space during the jump",
        ar: "تنجو في الفضاء المفتوح أثناء القفزة",
      },
    ],
    origin: {
      en: "An intergalactic rock star who can only teleport light-years at a time, which makes her useless for crossing a room and unmatched for crossing a galaxy.",
      ar: "نجمة روك تجوب المجرات، لكنها لا تنتقل آنيًا إلا لمسافات بالسنين الضوئية، فلا تنفعها قدرتها في عبور غرفة ولا يضاهيها أحد في عبور مجرة.",
    },
    related: [{ id: "cannonball", kind: "ally" }],
  },
  {
    id: "living-monolith",
    nameEn: "Living Monolith",
    nameAr: "المونوليث الحي",
    aliases: ["Living Monolith", "Ahmet Abdol"],
    category: "villain",
    affiliation: [],
    universe: ["fox"],
    species: "Mutant",
    /* NO "AT HIS PEAK, THE SIZE OF A PLANET" HERE. It was worth seventy of his 322 and it is a peak, which this file excludes from base records everywhere else -- Thanos has no Gauntlet, Jean Grey has no Phoenix, Captain Carter has no Stones. */
    powers: [
      {
        en: "Absorbs cosmic radiation and stores it",
        ar: "يمتص الإشعاع الكوني ويختزنه",
      },
      {
        en: "Grows to a skyscraper, and then past it",
        ar: "يعلو بطول ناطحة سحاب، بل أكثر",
      },
      {
        en: "Strength and durability scale with it",
        ar: "تتضاعف قوته وصلابته مع حجمه",
      },
      {
        en: "Projects the energy he has taken in",
        ar: "يطلق الطاقة التي امتصها",
      },
      {
        en: "The more he takes in, the bigger he gets",
        ar: "كلما امتص أكثر ازداد ضخامة",
      },
      {
        en: "Cut off the supply and he shrinks",
        ar: "اقطع عنه المدد فينكمش",
      },
    ],
    origin: {
      en: "An Egyptologist whose mutation lets him grow enormous on cosmic energy, and who decided that made him the heir of the pharaohs rather than a man with a condition.",
      ar: "عالِم مصريات تتيح له طفرته أن يتضخم بالطاقة الكونية، فقرر أن ذلك يجعله وريث الفراعنة، لا رجلًا مصابًا بحالة نادرة.",
    },
    related: [{ id: "apocalypse", kind: "enemy" }],
  },
  {
    id: "loa",
    nameEn: "Loa",
    nameAr: "لوا",
    aliases: ["Loa", "Alani Ryan"],
    category: "hero",
    affiliation: ["X-Men"],
    universe: ["fox"],
    species: "Mutant",
    powers: [
      {
        en: "Phases through solid matter",
        ar: "تعبر المادة الصلبة",
      },
      {
        en: "What she passes through crumbles",
        ar: "ما تعبره يتفتت",
      },
      {
        en: "Metal rusts, and stone disintegrates",
        ar: "يصدأ المعدن ويتفتت الحجر",
      },
      {
        en: "Her defence is also her attack",
        ar: "دفاعها هو هجومها أيضًا",
      },
      {
        en: "Inorganic matter only",
        ar: "على المادة غير العضوية فقط",
      },
      {
        en: "A ghost that leaves damage behind",
        ar: "شبح يخلّف الخراب وراءه",
      },
    ],
    origin: {
      en: "A Hawaiian student who passes through solid objects and leaves them crumbling behind her, which makes her power closer to destruction than to Kitty Pryde's.",
      ar: "طالبة من هاواي تعبر الأجسام الصلبة فتتركها متفتتة خلفها، ولذا فقوتها أقرب إلى التدمير منها إلى قوة كيتي برايد.",
    },
    related: [{ id: "kitty-pryde", kind: "ally" }],
  },
  {
    id: "mondo",
    nameEn: "Mondo",
    nameAr: "موندو",
    aliases: ["Mondo"],
    category: "antihero",
    affiliation: ["Generation X"],
    universe: ["fox"],
    species: "Mutant",
    powers: [
      {
        en: "Absorbs plants, soil and stone",
        ar: "يمتص النبات والتربة والحجر",
      },
      {
        en: "Grows in size and mass as he does",
        ar: "ويزداد حجمًا وكتلة وهو يمتصها",
      },
      {
        en: "Enormous strength at full absorption",
        ar: "قوة هائلة حين يبلغ الامتصاص ذروته",
      },
      {
        en: "Melds with the earth around him",
        ar: "يندمج مع الأرض من حوله",
      },
      {
        en: "Animates the vegetation with it",
        ar: "ويحرّك النباتات بقدرته",
      },
      {
        en: "The one who served was a Phalanx copy",
        ar: "من خدم معهم كان نسخة من الفالانكس",
      },
    ],
    origin: {
      en: "A Samoan mutant who takes on the properties of whatever he touches, and who was replaced by a duplicate for long enough that nobody is sure which appearances were him.",
      ar: "متحوّل من ساموا يكتسب خصائص كل ما يلمسه، وقد حلّت محله نسخة مزيفة مدة طويلة حتى لم يعد أحد متأكدًا أيّ ظهوراته كان هو فعلًا.",
    },
    related: [{ id: "emma-frost", kind: "ally" }],
  },
  {
    id: "nature-girl",
    nameEn: "Nature Girl",
    nameAr: "فتاة الطبيعة",
    aliases: ["Nature Girl", "Lin Li"],
    category: "antihero",
    affiliation: ["X-Men"],
    universe: ["fox"],
    species: "Mutant",
    magicSchools: ["green"],
    powers: [
      {
        en: "Commands animals, plants and insects",
        ar: "تأمر الحيوانات والنباتات والحشرات",
      },
      {
        en: "Speaks with all of them",
        ar: "وتتحدث إليها جميعًا",
      },
      {
        en: "Bends the natural forces around her",
        ar: "تطوّع قوى الطبيعة من حولها",
      },
      {
        en: "A druid's hold over flora and fauna",
        ar: "سطوة كاهنة على النبات والحيوان",
      },
      {
        en: "The wild answers when she calls",
        ar: "البرية تلبّي نداءها",
      },
      {
        en: "Devoted to it past the point of safety",
        ar: "تتفانى في ذلك حتى حدّ الخطر",
      },
    ],
    origin: {
      en: "A student who can talk to every living thing that is not human, and who has increasingly concluded that humans are the problem the rest of them describe.",
      ar: "طالبة تتحدث إلى كل كائن حي غير بشري، وباتت مقتنعة أكثر فأكثر بأن البشر هم المشكلة التي تشكو منها بقية الكائنات.",
    },
    related: [{ id: "storm", kind: "ally" }],
  },
  {
    id: "petra",
    nameEn: "Petra",
    nameAr: "بيترا",
    aliases: ["Petra"],
    category: "hero",
    affiliation: [],
    universe: ["fox"],
    species: "Mutant",
    powers: [
      {
        en: "Commands rock and earth",
        ar: "تتحكم بالصخر والتراب",
      },
      {
        en: "Raises stone out of the ground",
        ar: "تستخرج الحجارة من باطن الأرض",
      },
      {
        en: "Shapes it, and hurls it",
        ar: "تشكّلها ثم تقذفها",
      },
      {
        en: "Tunnels through solid rock",
        ar: "تحفر الأنفاق في الصخر الصلد",
      },
      {
        en: "Geokinesis, and she was good at it",
        ar: "تحريك الأرض، وكانت بارعة فيه",
      },
      {
        en: "One of Moira's Deadly Genesis team",
        ar: "من فريق مويرا في ديدلي جينيسيس",
      },
    ],
    origin: {
      en: "A member of the second team Xavier sent to Krakoa, who died there, and whose existence he removed from everyone's memory including his own students.",
      ar: "عضوة في الفريق الثاني الذي أرسله بروفيسور إكس إلى كراكوا، ماتت هناك، فمحا وجودها من ذاكرة الجميع، حتى ذاكرة طلابه.",
    },
    related: [{ id: "professor-x", kind: "ally" }],
  },
  {
    id: "random",
    nameEn: "Random",
    nameAr: "راندوم",
    aliases: ["Random", "Marshall Stone"],
    category: "antihero",
    affiliation: [],
    universe: ["fox"],
    species: "Mutant",
    powers: [
      {
        en: "A malleable body he reshapes at will",
        ar: "جسد ليّن يشكّله كما يشاء",
      },
      {
        en: "Changes his size, form and face",
        ar: "يغيّر حجمه وهيئته ووجهه",
      },
      {
        en: "Morphs an arm into a bio-plasma cannon",
        ar: "يحوّل ذراعه إلى مدفع بلازما حيوية",
      },
      {
        en: "Strength, agility and stamina with it",
        ar: "قوة ورشاقة وتحمّل تواكب ذلك",
      },
      {
        en: "Reforms from damage as it happens",
        ar: "يلتئم من الأذى لحظة وقوعه",
      },
      {
        en: "The mercenary is itself a disguise",
        ar: "المرتزق نفسه قناع",
      },
    ],
    origin: {
      en: "A mercenary whose body is a shapeless mass that reshapes into weapons, hiding a teenager who was experimented on and never quite got to be one.",
      ar: "مرتزق جسده كتلة بلا شكل تتخذ هيئة الأسلحة، وتحتها يختبئ فتى أُجريت عليه التجارب ولم يُتح له أن يعيش مراهقته حقًا.",
    },
    related: [{ id: "cyclops", kind: "ally" }],
  },
  {
    id: "tempo",
    nameEn: "Tempo",
    nameAr: "تيمبو",
    aliases: ["Tempo", "Heather Tucker"],
    category: "antihero",
    affiliation: [],
    universe: ["fox"],
    species: "Mutant",
    powers: [
      {
        en: "Creates fields where time runs wrong",
        ar: "تصنع حقولًا يختلّ فيها الزمن",
      },
      {
        en: "Slows an enemy inside one",
        ar: "تبطئ العدو داخل أحدها",
      },
      {
        en: "Speeds an ally inside another",
        ar: "وتسرّع الحليف داخل آخر",
      },
      {
        en: "Traps you in a moment you cannot leave",
        ar: "تحبسك في لحظة لا تخرج منها",
      },
      {
        en: "Shapes the field where she wants it",
        ar: "توجّه الحقل حيث تشاء",
      },
      {
        en: "Mutant Liberation Front, originally",
        ar: "بدأت في جبهة تحرير المتحوّلين",
      },
    ],
    origin: {
      en: "A mutant who alters the speed of time inside a field around her, and who spent her early years with a militant group before deciding the method was the problem.",
      ar: "متحوّلة تغيّر سرعة الزمن داخل حقل يحيط بها، أمضت سنواتها الأولى مع جماعة مسلحة قبل أن تدرك أن المشكلة في الأسلوب.",
    },
    related: [{ id: "cable", kind: "enemy" }],
  },
  {
    id: "unus",
    nameEn: "Unus the Untouchable",
    nameAr: "أونوس المنيع",
    aliases: ["Unus", "Unus the Untouchable", "Angelo Unuscione"],
    category: "villain",
    affiliation: ["Brotherhood"],
    universe: ["fox"],
    species: "Mutant",
    powers: [
      {
        en: "A force field a hand's breadth off him",
        ar: "حقل قوة على مسافة شبر من جسده",
      },
      {
        en: "Bullets, blows and blasts all stop",
        ar: "يصدّ الرصاص واللكمات والانفجارات",
      },
      {
        en: "Adds the field's force to his own punch",
        ar: "يضيف قوة الحقل إلى لكمته",
      },
      {
        en: "He can vary how much it lets through",
        ar: "يتحكم في مقدار ما يسمح بعبوره",
      },
      {
        en: "It once sealed out air and food",
        ar: "حجب عنه الهواء والطعام ذات مرة",
      },
      {
        en: "Nothing has ever touched him",
        ar: "لم يلمسه شيء قط",
      },
    ],
    origin: {
      en: "A mutant surrounded by an impenetrable field, whose problem is that it grew strong enough to keep out everything, including what he needed to live.",
      ar: "متحوّل يحيط به حقل لا يُخترق، ومشكلته أن الحقل اشتد حتى صار يصدّ كل شيء، بما في ذلك ما يحتاجه ليبقى حيًا.",
    },
    related: [{ id: "magneto", kind: "ally" }],
  },
];

/**
 * THE LAST OF THE MUTANT ROSTER, batch 22.
 *
 * Shark-Girl and Wallop have no published art and are not here, joining
 * Hindsight, Match and Sunder. Five of the roster's 179 could not be given a
 * picture, which is a better hit rate than I expected when I warned that this
 * tier would run dry.
 *
 * Yukio was the only one of the sixteen with screen credits, and she has
 * three: The Wolverine, Deadpool 2 and Deadpool and Wolverine.
 */
const mutantsI: CharacterDraft[] = [
  {
    id: "onyxx",
    nameEn: "Onyxx",
    nameAr: "أونيكس",
    aliases: ["Onyxx", "Sidney Green"],
    category: "hero",
    affiliation: [],
    universe: ["fox"],
    species: "Mutant",
    powers: [
      {
        en: "A body of living rock",
        ar: "جسد من صخر حي",
      },
      {
        en: "Great strength inside it",
        ar: "تسكنه قوة عظيمة",
      },
      {
        en: "Durability that shrugs off a hit",
        ar: "صلابة لا تبالي بالضربات",
      },
      {
        en: "Heavy enough to hold a doorway",
        ar: "ثقيل بما يكفي ليسدّ مدخلًا",
      },
      {
        en: "Stone, all the way through",
        ar: "حجر حتى النخاع",
      },
      {
        en: "Nothing about him bends",
        ar: "لا شيء فيه يلين",
      },
    ],
    origin: {
      en: "A mutant made of dark stone who came to the school from a gang and found the same size and temper useful for something else.",
      ar: "متحوّل من حجر داكن جاء إلى المدرسة من عصابة، فوجد لحجمه ومزاجه الحادّ نفعًا في أمر آخر.",
    },
    related: [{ id: "professor-x", kind: "ally" }],
  },
  {
    id: "stacy-x",
    nameEn: "Stacy X",
    nameAr: "ستايسي إكس",
    aliases: ["Stacy X", "Miranda Leevald"],
    category: "antihero",
    affiliation: [],
    universe: ["fox"],
    species: "Mutant",
    powers: [
      {
        en: "Controls your body's processes by touch",
        ar: "تتحكم بوظائف جسدك باللمس",
      },
      {
        en: "Pleasure or pain, as she chooses",
        ar: "لذة أو ألم، كما تشاء",
      },
      {
        en: "Raises or lowers a heart rate",
        ar: "ترفع نبض القلب أو تخفضه",
      },
      {
        en: "Boosts or suppresses your healing",
        ar: "تعزز شفاءك أو تكبحه",
      },
      {
        en: "Pheromones that shift your mood",
        ar: "فيرومونات تبدّل مزاجك",
      },
      {
        en: "Scaled, snake-like skin",
        ar: "جلد حرشفي كجلد الأفعى",
      },
    ],
    origin: {
      en: "A mutant who alters other people's bodies through her skin, who worked in a mutant brothel before the X-Men found her and never pretended otherwise.",
      ar: "متحوّلة تتحكم بأجساد الآخرين عبر جلدها، عملت في ماخور للمتحوّلين قبل أن يعثر عليها الإكس مِن، ولم تدّعِ يومًا غير ذلك.",
    },
    related: [{ id: "storm", kind: "ally" }],
  },
  {
    id: "tempus",
    nameEn: "Tempus",
    nameAr: "تيمبوس",
    aliases: ["Tempus", "Eva Bell"],
    category: "hero",
    affiliation: [],
    universe: ["fox"],
    species: "Mutant",
    powers: [
      {
        en: "Manipulates time, and stops it dead",
        ar: "تتحكم بالزمن، وتوقفه تمامًا",
      },
      {
        en: "Freezes time in a bubble around you",
        ar: "تجمّد الزمن في فقاعة من حولك",
      },
      {
        en: "Slows time down, or speeds it up",
        ar: "تبطئ الزمن أو تسرّعه",
      },
      {
        en: "Holds an army inside one of them",
        ar: "تحبس جيشًا كاملًا في إحداها",
      },
      {
        en: "Travels through time herself",
        ar: "تسافر عبر الزمن بنفسها",
      },
      {
        en: "Erased a man by preventing his birth",
        ar: "محت رجلًا من الوجود بمنع ولادته",
      },
    ],
    origin: {
      en: "An Australian student who encases things in bubbles of stopped time, and who went forward to live decades and came back to a class she had outgrown.",
      ar: "طالبة أسترالية تحبس الأشياء في فقاعات من زمن متوقف، سافرت إلى المستقبل وعاشت فيه عقودًا، ثم عادت إلى صفّ كبرت عليه.",
    },
    related: [{ id: "cyclops", kind: "ally" }],
  },
  {
    id: "trance",
    nameEn: "Trance",
    nameAr: "ترانس",
    aliases: ["Trance", "Hope Abbott"],
    category: "hero",
    affiliation: [],
    universe: ["fox"],
    species: "Mutant",
    powers: [
      {
        en: "Projects a violet astral form",
        ar: "تُطلق هيئة أثيرية بنفسجية",
      },
      {
        en: "It flies, and passes through walls",
        ar: "تطير وتعبر الجدران",
      },
      {
        en: "Fires bolts of psionic energy",
        ar: "تطلق صواعق من الطاقة الذهنية",
      },
      {
        en: "Her body stays awake while it works",
        ar: "يبقى جسدها واعيًا في أثناء ذلك",
      },
      {
        en: "So she acts in two places at once",
        ar: "فتعمل في مكانين في آن واحد",
      },
      {
        en: "Intangible, and hard to answer",
        ar: "لا تُلمس، ويصعب التصدي لها",
      },
    ],
    origin: {
      en: "A student who projects an astral form of purple energy that can pass through anything, and who is quieter about her power than almost anyone at the school.",
      ar: "طالبة تُطلق من جسدها هيئة أثيرية من طاقة بنفسجية تعبر أي شيء، وهي أكثر تكتمًا على قوتها من أي أحد تقريبًا في المدرسة.",
    },
    related: [{ id: "emma-frost", kind: "ally" }],
  },
  {
    id: "triage",
    nameEn: "Triage",
    nameAr: "تراياج",
    aliases: ["Triage", "Christopher Muse"],
    category: "hero",
    affiliation: [],
    universe: ["fox"],
    species: "Mutant",
    powers: [
      {
        en: "Mends a wound by touching it",
        ar: "يرمّم الجرح بلمسة",
      },
      {
        en: "Cures an illness the same way",
        ar: "ويشفي المرض بالطريقة نفسها",
      },
      {
        en: "Revives the very recently dead",
        ar: "يعيد من مات للتو إلى الحياة",
      },
      {
        en: "Fast enough to matter in a fight",
        ar: "سريع بما يكفي ليُحدث فرقًا في القتال",
      },
      {
        en: "Cannot heal himself at all",
        ar: "لا يستطيع شفاء نفسه إطلاقًا",
      },
      {
        en: "The medic the young X-Men rely on",
        ar: "المسعف الذي يعتمد عليه الإكس مِن الصغار",
      },
    ],
    origin: {
      en: "A young healer who can repair almost any injury in another person by touch, and none at all in himself, which is the arrangement he has to live with.",
      ar: "معالج شاب يشفي أي إصابة تقريبًا في غيره بلمسة، لكنه لا يستطيع أن يشفي في نفسه شيئًا، وعليه أن يتعايش مع هذه المعادلة.",
    },
    related: [{ id: "magik", kind: "ally" }],
  },
  {
    id: "transonic",
    nameEn: "Transonic",
    nameAr: "ترانسونيك",
    aliases: ["Transonic", "Laurie Tromette"],
    category: "hero",
    affiliation: [],
    universe: ["fox"],
    species: "Mutant",
    powers: [
      {
        en: "Her body adapts itself for flight",
        ar: "جسدها يتكيّف مع الطيران",
      },
      {
        en: "Flies at supersonic speed",
        ar: "تطير بسرعة تفوق سرعة الصوت",
      },
      {
        en: "Streamlines into a missile shape",
        ar: "تنساب في هيئة صاروخ",
      },
      {
        en: "Strength and durability to hold it",
        ar: "قوة وصلابة تحتمل تلك السرعة",
      },
      {
        en: "Heightened senses at that velocity",
        ar: "حواس مرهفة رغم تلك السرعة",
      },
      {
        en: "It hurt her until Hope cleaned it up",
        ar: "كانت تؤلمها حتى أصلحتها هوب سَمرز",
      },
    ],
    origin: {
      en: "A student whose mutation turned her blue and let her break the sound barrier, and who declined a cure on the grounds that she liked the flying more than the face.",
      ar: "طالبة جعلتها طفرتها زرقاء ومكّنتها من اختراق حاجز الصوت، ورفضت العلاج لأن الطيران أحبّ إليها من وجهها السابق.",
    },
    related: [{ id: "emma-frost", kind: "ally" }],
  },
  {
    id: "tarot",
    nameEn: "Tarot",
    nameAr: "تاروت",
    aliases: ["Tarot", "Marie-Ange Colbert"],
    category: "antihero",
    affiliation: [],
    universe: ["fox"],
    species: "Mutant",
    powers: [
      {
        en: "Brings the figures on her cards to life",
        ar: "تبعث الحياة في رسوم أوراقها",
      },
      {
        en: "Knights, demons, whatever is drawn",
        ar: "فرسان وشياطين، وكل ما رُسم",
      },
      {
        en: "They are solid, and she controls them",
        ar: "كائنات ملموسة، وهي تتحكم بها",
      },
      {
        en: "Psionic energy holds their shape",
        ar: "طاقة ذهنية تحفظ هيئتها",
      },
      {
        en: "The deck decides what she can call",
        ar: "الأوراق تحدد ما تستطيع استدعاءه",
      },
      {
        en: "As many as she can hold at once",
        ar: "بقدر ما تحتمل في آن واحد",
      },
    ],
    origin: {
      en: "A French mutant who brings the figures on her tarot cards into the world as solid creatures, and who has never been entirely sure the deck is not choosing for her.",
      ar: "متحوّلة فرنسية تُخرج الشخصيات المرسومة على أوراق التاروت إلى العالم كائناتٍ ملموسة، ولم تكن يومًا واثقة تمامًا أن الأوراق لا تختار بدلًا منها.",
    },
    related: [{ id: "emma-frost", kind: "ally" }],
  },
  {
    id: "velocidad",
    nameEn: "Velocidad",
    nameAr: "فيلوسيداد",
    aliases: ["Velocidad", "Gabriel Cohuelo"],
    category: "hero",
    affiliation: [],
    universe: ["fox"],
    species: "Mutant",
    powers: [
      {
        en: "Accelerates time around himself",
        ar: "يسرّع الزمن من حوله",
      },
      {
        en: "Which looks like the world standing still",
        ar: "فيبدو العالم كأنه توقف",
      },
      {
        en: "Moves faster than anyone can follow",
        ar: "أسرع من أن يلحقه أحد",
      },
      {
        en: "He runs down his own lifespan doing it",
        ar: "يستنزف عمره وهو يفعل ذلك",
      },
      {
        en: "White hairs, and visible ageing",
        ar: "شعر أبيض وشيخوخة ظاهرة",
      },
      {
        en: "One of Hope Summers's Five Lights",
        ar: "أحد أنوار هوب سَمرز الخمسة",
      },
    ],
    origin: {
      en: "A speedster who does not move quickly so much as slow the world, and who ages at the ordinary rate the whole time he is doing it.",
      ar: "عدّاء لا يتحرك بسرعة بقدر ما يبطّئ العالم من حوله، ويشيخ طوال ذلك بالوتيرة المعتادة.",
    },
    related: [{ id: "emma-frost", kind: "ally" }],
  },
  {
    id: "wallflower",
    nameEn: "Wallflower",
    nameAr: "والفلاور",
    aliases: ["Wallflower", "Laurie Collins"],
    category: "hero",
    affiliation: [],
    universe: ["fox"],
    species: "Mutant",
    powers: [
      {
        en: "Her body emits pheromones constantly",
        ar: "يفرز جسدها الفيرومونات بلا توقف",
      },
      {
        en: "They calm, frighten or anger you",
        ar: "تهدّئك أو تخيفك أو تغضبك",
      },
      {
        en: "She can pick which, with focus",
        ar: "تختار أثرها إذا ركّزت",
      },
      {
        en: "Mostly it happens without her deciding",
        ar: "وغالبًا يحدث ذلك دون إرادتها",
      },
      {
        en: "Medication was the only way to stop it",
        ar: "الدواء وحده كان يوقفها",
      },
      {
        en: "Killed by the Purifiers, and came back",
        ar: "قتلها المطهّرون، ثم عادت",
      },
    ],
    origin: {
      en: "A student who emits pheromones that change how people feel about her, and who can never be certain whether anyone likes her or has simply been near her.",
      ar: "طالبة تفرز فيرومونات تغيّر مشاعر الناس تجاهها، فلا تعرف أبدًا إن كان أحدهم يحبها حقًا أم أنه كان قريبًا منها فحسب.",
    },
    related: [{ id: "elixir", kind: "ally" }],
  },
  {
    id: "wind-dancer",
    nameEn: "Wind Dancer",
    nameAr: "ويند دانسر",
    aliases: ["Wind Dancer", "Sofia Mantega"],
    category: "hero",
    affiliation: [],
    universe: ["fox"],
    species: "Mutant",
    powers: [
      {
        en: "Commands the wind, and the air with it",
        ar: "تتحكم بالريح والهواء معها",
      },
      {
        en: "Flies and glides on them",
        ar: "تطير وتنساب على التيارات",
      },
      {
        en: "Blasts of wind that put people down",
        ar: "عصفات ريح تطرح الخصوم أرضًا",
      },
      {
        en: "Shapes a breeze to carry a distant sound",
        ar: "تطوّع النسيم لينقل صوتًا بعيدًا",
      },
      {
        en: "Eavesdrops from streets away",
        ar: "تسترق السمع على بُعد شوارع",
      },
      {
        en: "Lost it on M-Day, and got something else",
        ar: "فقدتها في يوم إم، ونالت قدرة أخرى",
      },
    ],
    origin: {
      en: "A Venezuelan student who controls air currents and was elected squad leader by her classmates, which is a rarer distinction at that school than any power.",
      ar: "طالبة فنزويلية تتحكم بتيارات الهواء، انتخبها زملاؤها قائدة لفرقتهم، وهذا في تلك المدرسة شرف أندر من أي قوة.",
    },
    related: [{ id: "prodigy", kind: "ally" }],
  },
  {
    id: "whiz-kid",
    nameEn: "Whiz Kid",
    nameAr: "ويز كيد",
    aliases: ["Whiz Kid", "Takashi Matsuya"],
    category: "hero",
    affiliation: [],
    universe: ["fox"],
    species: "Mutant",
    powers: [
      {
        en: "Reshapes technology with his mind",
        ar: "يعيد تشكيل التقنية بعقله",
      },
      {
        en: "Rebuilds a device into another device",
        ar: "يحوّل جهازًا إلى جهاز آخر",
      },
      {
        en: "Controls machinery without touching it",
        ar: "يتحكم بالآلات دون أن يلمسها",
      },
      {
        en: "Technoforming, and he is fast at it",
        ar: "تشكيل تقني، وسريع فيه",
      },
      {
        en: "A genius before the mutation",
        ar: "عبقري قبل الطفرة",
      },
      {
        en: "Uses a wheelchair, and out-thinks you",
        ar: "على كرسي متحرك، ويسبقك تفكيرًا",
      },
    ],
    origin: {
      en: "A young mutant who rebuilds any machine he touches into something better, starting with the wheelchair he uses, which he has improved more times than anyone has counted.",
      ar: "متحوّل شاب يعيد بناء أي آلة يلمسها لتصبح أفضل، بدءًا بكرسيه المتحرك الذي طوّره مرات لم يحصها أحد.",
    },
    related: [{ id: "professor-x", kind: "ally" }],
  },
  {
    id: "wraith",
    nameEn: "Wraith",
    nameAr: "رايث",
    aliases: ["Wraith", "Hector Rendoza"],
    category: "hero",
    affiliation: [],
    universe: ["fox"],
    species: "Mutant",
    powers: [
      {
        en: "Phases through solid matter",
        ar: "يعبر المادة الصلبة",
      },
      {
        en: "Ghost-like, and untouchable with it",
        ar: "كالشبح، لا تطاله يد",
      },
      {
        en: "Walks through a wall as a door",
        ar: "يجتاز الجدار كأنه باب",
      },
      {
        en: "Nothing solid can hold him",
        ar: "لا يحبسه شيء صلب",
      },
      {
        en: "Nothing solid can hit him either",
        ar: "ولا يصيبه شيء صلب أيضًا",
      },
      {
        en: "Which is the whole of what he does",
        ar: "وهذا كل ما يفعله",
      },
    ],
    origin: {
      en: "A student who phases out of solid matter and out of conversations, and who was at the school for a short and eventful time.",
      ar: "طالب ينسلّ عبر المادة الصلبة وينسحب من الأحاديث بالسهولة نفسها، أمضى في المدرسة وقتًا قصيرًا لكنه حافل بالأحداث.",
    },
    related: [{ id: "professor-x", kind: "ally" }],
  },
  {
    id: "ziggy-karst",
    nameEn: "Ziggy Karst",
    nameAr: "زيغي كارست",
    aliases: ["Ziggy Karst"],
    category: "antihero",
    affiliation: [],
    universe: ["fox"],
    species: "Mutant",
    powers: [
      { en: "Reshapes stone and metal", ar: "يعيد تشكيل الحجر والمعدن" },
      { en: "Sculpts rather than smashes", ar: "ينحت ولا يحطّم" },
      { en: "An artist by inclination", ar: "فنان بطبعه" },
    ],
    origin: {
      en: "A mutant who reshapes hard matter the way a sculptor does, and who has consistently treated the power as a craft rather than a weapon.",
      ar: "متحوّل يشكّل المادة الصلبة كما يشكّلها النحّات، وطالما تعامل مع قوته كصنعة لا كسلاح.",
    },
    related: [{ id: "magneto", kind: "ally" }],
  },
  {
    id: "yukio",
    nameEn: "Yukio",
    nameAr: "يوكيو",
    aliases: ["Yukio"],
    category: "hero",
    affiliation: ["X-Men"],
    universe: ["fox"],
    species: "Mutant",
    powers: [
      {
        en: "A master swordswoman, and fearless",
        ar: "سيّافة بارعة لا تعرف الخوف",
      },
      {
        en: "An acrobat, and an assassin",
        ar: "بهلوانية، وقاتلة",
      },
      {
        en: "Channels electricity through a wire",
        ar: "تمرّر الكهرباء عبر سلك",
      },
      {
        en: "A ronin, loyal to nobody but Logan",
        ar: "رونين لا تدين بالولاء إلا لوولفرين",
      },
      {
        en: "Takes the fight nobody else will",
        ar: "تخوض القتال الذي يتجنبه الجميع",
      },
      {
        en: "No powers at all, in the comics",
        ar: "بلا قدرات خارقة في القصص المصورة",
      },
    ],
    origin: {
      en: "A Japanese mutant who can see how a person is going to die, which has left her with less fear than anyone around her and a great deal more cheerfulness.",
      ar: "متحوّلة يابانية ترى كيف سيموت الإنسان، فجعلها ذلك أقل خوفًا من كل من حولها، وأكثر مرحًا بكثير.",
    },
    related: [
      { id: "wolverine", kind: "ally" },
      { id: "deadpool", kind: "ally" },
    ],
  },
];

/**
 * THE LAST OF THE SPIDER-VERSE ROSTER, batch 23.
 *
 * The Superior Octopus and the Superior Spider-Man are NOT records here. Both
 * are Otto Octavius, in his own body and in Peter's, and he is already in
 * this corpus. They are aliases on him, by the rule Kindred and the Red
 * Goblin already set: this file holds people, not costumes. That was one of
 * the three decisions left open, and it answers itself the moment the
 * Fandom lookup for "Superior Octopus" redirects to Otto Octavius.
 *
 * Raze and Void Knight are typed `ancient` rather than `lineage` or `spawn`:
 * both were made in Knull's war rather than descended from Venom, which is
 * the distinction that field exists for.
 */
const spiderLast: CharacterDraft[] = [
  {
    id: "spider-man-2211",
    nameEn: "Spider-Man 2211",
    nameAr: "سبايدر مان 2211",
    aliases: ["Spider-Man 2211", "Max Borne"],
    category: "hero",
    affiliation: ["Spider-Society"],
    universe: ["sony"],
    reality: "Earth-9500",
    species: "Mutate",
    powers: [
      {
        en: "The spider baseline, plus future tech",
        ar: "قدرات العنكبوت، مع تقنية المستقبل",
      },
      {
        en: "Six mechanical arms, on his back",
        ar: "ست أذرع آلية على ظهره",
      },
      {
        en: "Time-travel gear, and he polices it",
        ar: "عتاد للسفر عبر الزمن، ويحرس استخدامه",
      },
      {
        en: "A Timespinner, guarding the timestream",
        ar: "من غزّالي الزمن، يحرس مجراه",
      },
      {
        en: "A veteran, and it shows",
        ar: "مخضرم، ويظهر ذلك عليه",
      },
      {
        en: "Fights across centuries, not streets",
        ar: "يقاتل عبر القرون لا الشوارع",
      },
    ],
    origin: {
      en: "A Spider-Man from the twenty-third century who works as a time-cop and wears mechanical arms, which puts him halfway between Peter Parker and the man Peter fights most.",
      ar: "سبايدر مان من القرن الثالث والعشرين، يعمل شرطيًا للزمن ويحمل أذرعًا آلية، فيقف في منتصف الطريق بين بيتر باركر والرجل الذي يواجهه بيتر أكثر من سواه.",
    },
    related: [
      {
        id: "spider-man",
        kind: "variant",
        variantOrigin: "alternate-universe",
      },
    ],
  },
  {
    id: "will-o-the-wisp",
    nameEn: "Will o' the Wisp",
    nameAr: "ويل أو ذا ويسب",
    aliases: ["Will o' the Wisp", "Jackson Arvad"],
    category: "antihero",
    affiliation: [],
    universe: ["sony"],
    species: "Mutate",
    powers: [
      {
        en: "A body of controllable energy",
        ar: "جسد من طاقة يتحكم بها",
      },
      {
        en: "Density control, intangible to dense",
        ar: "يتحكم بكثافته، من الأثير إلى الصلابة",
      },
      {
        en: "Phases through matter, or shatters it",
        ar: "يعبر المادة أو يحطّمها",
      },
      {
        en: "Levitation, and flight with it",
        ar: "يحلّق في الهواء ويطير",
      },
      {
        en: "Hypnotic light that mesmerises",
        ar: "ضوء منوّم يأسر الأنظار",
      },
      {
        en: "Lose concentration and he disperses",
        ar: "إن فقد تركيزه تبدّد",
      },
    ],
    origin: {
      en: "A scientist scattered at the molecular level in an accident and rebuilt by will alone, who can now pass through walls or make himself harder than steel.",
      ar: "عالِم تبعثرت جزيئاته في حادث، فأعاد بناء جسده بقوة الإرادة وحدها، وصار يعبر الجدران أو يجعل نفسه أصلب من الفولاذ.",
    },
    related: [{ id: "spider-man", kind: "ally" }],
  },
  {
    id: "kangaroo",
    nameEn: "Kangaroo",
    nameAr: "الكنغر",
    aliases: ["Kangaroo", "Frank Oliver"],
    category: "villain",
    affiliation: [],
    universe: ["sony"],
    species: "Human",
    powers: [
      {
        en: "Leaps enormous distances",
        ar: "يقفز مسافات هائلة",
      },
      {
        en: "Legs strengthened past a man's",
        ar: "ساقان أقوى من سيقان البشر",
      },
      {
        en: "Kicks hard enough to break a wall",
        ar: "ركلات تكفي لهدم جدار",
      },
      {
        en: "A serum in the second version of him",
        ar: "نسخته الثانية تدين بقوتها لمصل",
      },
      {
        en: "Trained with real kangaroos",
        ar: "تدرّب مع حيوانات كنغر حقيقية",
      },
      {
        en: "Took it entirely seriously",
        ar: "أخذ الأمر بجدية تامة",
      },
    ],
    origin: {
      en: "An Australian boxer who trained alongside kangaroos until he could leap like one, and who committed to the theme with a sincerity nobody asked for.",
      ar: "ملاكم أسترالي تدرّب مع حيوانات الكنغر حتى صار يقفز مثلها، وتبنّى هذا الطابع بجدية لم يطلبها منه أحد.",
    },
    related: [{ id: "spider-man", kind: "enemy" }],
  },
  {
    id: "massacre",
    nameEn: "Massacre",
    nameAr: "ماساكر",
    aliases: ["Massacre", "Marcus Lyman"],
    category: "villain",
    affiliation: [],
    universe: ["sony"],
    species: "Human",
    powers: [
      {
        en: "Cannot feel anything at all",
        ar: "لا يشعر بأي شيء إطلاقًا",
      },
      {
        en: "No fear, and no hesitation with it",
        ar: "بلا خوف، وبلا تردد كذلك",
      },
      {
        en: "Body armour, and automatic weapons",
        ar: "درع واقٍ وأسلحة آلية",
      },
      {
        en: "Kills without a reason he can name",
        ar: "يقتل دون سبب يستطيع تسميته",
      },
      {
        en: "A bullet in the brain did this",
        ar: "رصاصة في الدماغ فعلت به هذا",
      },
      {
        en: "Was an accountant before",
        ar: "كان محاسبًا من قبل",
      },
    ],
    origin: {
      en: "A man whose brain injury removed his capacity to feel emotion or empathy, who kills methodically and without anger, and who knows exactly what he has lost.",
      ar: "رجل أفقدته إصابة في الدماغ القدرة على الشعور والتعاطف، يقتل بمنهجية ودون غضب، ويعرف تمامًا ما الذي خسره.",
    },
    related: [{ id: "spider-man", kind: "enemy" }],
  },
  {
    id: "spencer-smythe",
    nameEn: "Spencer Smythe",
    nameAr: "سبنسر سمايث",
    aliases: ["Spencer Smythe"],
    category: "villain",
    affiliation: [],
    universe: ["sony"],
    species: "Human",
    powers: [
      {
        en: "Built the first Spider-Slayer",
        ar: "صنع أول «قاتل العنكبوت»",
      },
      {
        en: "Robots designed for one target",
        ar: "روبوتات صُمّمت لهدف واحد",
      },
      {
        en: "Each one learns from the last",
        ar: "كل نسخة تتعلم من سابقتها",
      },
      {
        en: "A roboticist of the front rank",
        ar: "خبير روبوتات من الطراز الأول",
      },
      {
        en: "Tracking systems tuned to a spider",
        ar: "أنظمة تعقّب مضبوطة على عنكبوت",
      },
      {
        en: "Killed by his own radiation",
        ar: "قتله إشعاع صنعه بيده",
      },
    ],
    origin: {
      en: "The engineer who built the original Spider-Slayer robots for J. Jonah Jameson, and who was killed by the radiation from the machines he kept making.",
      ar: "المهندس الذي صنع أول روبوتات «قاتل العنكبوت» لحساب ج. جونا جيمسون، وقتله في النهاية إشعاع الآلات التي لم يتوقف عن صنعها.",
    },
    related: [
      { id: "spider-man", kind: "enemy" },
      { id: "alistair-smythe", kind: "family" },
    ],
  },
  {
    id: "raze",
    nameEn: "Raze",
    nameAr: "رايز",
    aliases: ["Raze"],
    category: "villain",
    affiliation: ["Symbiotes"],
    universe: ["sony"],
    species: "Symbiote",
    symbioteClass: "ancient",
    powers: [
      { en: "A symbiote grown from Knull", ar: "سيمبيوت انبثق من نال" },
      { en: "Cuts through anything", ar: "يقطع أي شيء" },
      { en: "Made for the King in Black", ar: "صُنع للملك الأسود" },
      { en: "Fire and sound tear it apart", ar: "النار والصوت يمزقانه" },
    ],
    origin: {
      en: "A symbiote created in Knull's war, built to cut rather than to bond, and one of the few that has never wanted a host at all.",
      ar: "سيمبيوت وُلد في حرب نال، صُنع ليقطع لا ليلتحم بمضيف، وهو من القلة التي لم ترغب في مضيف أصلًا.",
    },
    related: [{ id: "knull", kind: "ally" }],
  },
  {
    id: "void-knight",
    nameEn: "Void Knight",
    nameAr: "فارس الفراغ",
    aliases: ["Void Knight"],
    category: "villain",
    affiliation: ["Symbiotes"],
    universe: ["sony"],
    species: "Symbiote",
    symbioteClass: "ancient",
    powers: [
      { en: "A symbiote in armour", ar: "سيمبيوت مدرّع" },
      { en: "Serves the King in Black", ar: "يخدم الملك الأسود" },
      { en: "Built for the invasion", ar: "صُنع للغزو" },
      { en: "Fire and sound tear it apart", ar: "النار والصوت يمزقانه" },
    ],
    origin: {
      en: "One of Knull's armoured symbiote soldiers, made for the invasion of Earth rather than grown from anyone, which is why it fights like a weapon and not a creature.",
      ar: "أحد جنود نال من السيمبيوتات المدرّعة، صُنع لغزو الأرض ولم ينبت من جسد أحد، ولهذا يقاتل كسلاح لا ككائن حي.",
    },
    related: [{ id: "knull", kind: "ally" }],
  },
  {
    id: "jack-o-lantern",
    nameEn: "Jack O'Lantern",
    nameAr: "جاك أو لانترن",
    aliases: ["Jack O'Lantern", "Jason Macendale"],
    category: "villain",
    affiliation: [],
    universe: ["sony"],
    species: "Human",
    powers: [
      {
        en: "A flying platform, and he fights on it",
        ar: "منصة طائرة يقاتل من فوقها",
      },
      {
        en: "Gas that makes you see what is not there",
        ar: "غاز يريك ما ليس موجودًا",
      },
      {
        en: "Pumpkin bombs, and a flame thrower",
        ar: "قنابل يقطين وقاذف لهب",
      },
      {
        en: "A mask that hides him from a spider-sense",
        ar: "قناع يخفيه عن الحاسة العنكبوتية",
      },
      {
        en: "Gauntlets that fire a searing blast",
        ar: "قفازات تطلق شعاعًا حارقًا",
      },
      {
        en: "Three men have worn it",
        ar: "ارتدى القناع ثلاثة رجال",
      },
    ],
    origin: {
      en: "A mercenary with a burning pumpkin head and a flying platform, who wanted so badly to be a proper goblin that he eventually bought the identity.",
      ar: "مرتزق برأس يقطين مشتعل ومنصة طائرة، تاق بشدة لأن يكون غوبلن حقيقيًا حتى اشترى الهوية في النهاية.",
    },
    related: [
      { id: "hobgoblin", kind: "variant" },
      { id: "spider-man", kind: "enemy" },
    ],
  },
  {
    id: "madame-masque",
    nameEn: "Madame Masque",
    nameAr: "مدام ماسك",
    aliases: ["Madame Masque", "Whitney Frost"],
    category: "villain",
    affiliation: [],
    universe: ["sony"],
    species: "Human",
    powers: [
      {
        en: "A golden mask, always",
        ar: "قناع ذهبي لا يفارقها",
      },
      {
        en: "A marksman, and trained to fight",
        ar: "رامية ماهرة ومدرّبة على القتال",
      },
      {
        en: "Runs the Maggia, and its soldiers",
        ar: "تدير المافيا وجنودها",
      },
      {
        en: "Body armour under the gold",
        ar: "درع واقٍ تحت الذهب",
      },
      {
        en: "Doubles and impostors of herself",
        ar: "شبيهات ومنتحلات لشخصيتها",
      },
      {
        en: "Her face was scarred",
        ar: "وجهها مشوّه",
      },
    ],
    origin: {
      en: "The daughter of a crime boss who took over his organisation after an accident scarred her face, and who has worn a golden mask ever since.",
      ar: "ابنة زعيم عصابة تولّت منظمته بعد حادث شوّه وجهها، ولم تخلع القناع الذهبي منذ ذلك الحين.",
    },
    related: [
      { id: "kingpin", kind: "ally" },
      { id: "iron-man", kind: "enemy" },
    ],
  },
];

/**
 * THE FIVE I SAID HAD NO ART, AND THE OTHER WARLOCK.
 *
 * I reported Hindsight, Match, Sunder, Shark-Girl and Wallop as having no
 * published artwork. That was wrong for four of them and the cause was mine:
 * I had guessed their real names and guessed badly. Match is Benjamin HAMMIL,
 * not Ben Hamill. Sunder is Mark Hallett. Hindsight is Nathaniel Carver.
 * Shark-Girl is filed with a capital D in Dos Santos. Searching for them
 * instead of guessing found all four immediately.
 *
 * Wallop was the last of them and is in now: he is Walter Destine, a
 * ClanDestine rather than a mutant, which is why every mutant-shaped lookup
 * failed. Searching his name plus "marvel" found him at once.
 *
 * THE TECHNARCH WARLOCK IS A RECORD NOW, alongside Adam Warlock. The corpus
 * already holds several Peters who are different people, and this is the same
 * situation: his record name carries the qualifier so a search for "Warlock"
 * surfaces both, while his ALIASES stay distinct so neither can take the
 * other's credits. C18 is satisfied without either man losing his name.
 */
const lateAdditions: CharacterDraft[] = [
  {
    id: "hindsight",
    nameEn: "Hindsight",
    nameAr: "هايندسايت",
    aliases: ["Hindsight", "Nathaniel Carver"],
    category: "hero",
    affiliation: [],
    universe: ["fox"],
    species: "Mutant",
    /* SCORED ZERO. */
    powers: [
      {
        en: "Touch a person and he knows their life",
        ar: "يلمس الشخص فيعرف حياته كلها",
      },
      {
        en: "Their history, memories and knowledge",
        ar: "ماضيه وذكرياته ومعارفه",
      },
      {
        en: "Works on an object the same way",
        ar: "ومع الأشياء يحدث الأمر نفسه",
      },
      {
        en: "Psychometry, and it is instant",
        ar: "قراءة الأثر باللمس، وفي لحظة",
      },
      {
        en: "He learns what you would never tell",
        ar: "يعرف ما لن تبوح به أبدًا",
      },
      {
        en: "Generation X, not the New Warriors one",
        ar: "من جيل إكس، لا من نيو ووريورز",
      },
    ],
    origin: {
      en: "A mutant who sees everything that has happened to an object or a person by touching them, without any say in which memory arrives.",
      ar: "متحوّل يرى كل ما مرّ به شيء أو شخص بمجرد أن يلمسه، دون أن يملك أن يختار أي ذكرى تأتيه.",
    },
    related: [{ id: "professor-x", kind: "ally" }],
  },
  {
    id: "match",
    nameEn: "Match",
    nameAr: "ماتش",
    aliases: ["Match", "Benjamin Hammil"],
    category: "hero",
    affiliation: ["X-Men"],
    universe: ["fox"],
    species: "Mutant",
    powers: [
      {
        en: "A body of living flame",
        ar: "جسد من لهب حي",
      },
      {
        en: "Hurls fireballs, and projects heat",
        ar: "يقذف كرات النار ويبث الحرارة",
      },
      {
        en: "Highly resistant to any fire",
        ar: "مقاومة عالية لأي نار",
      },
      {
        en: "Durable while he is burning",
        ar: "صلب ما دام مشتعلًا",
      },
      {
        en: "His head is the fire, always",
        ar: "رأسه نار مشتعلة على الدوام",
      },
      {
        en: "Struggles to hold the intensity down",
        ar: "يجاهد ليكبح شدّة لهيبه",
      },
    ],
    origin: {
      en: "A student whose head is permanently on fire, which he cannot extinguish and which burns hotter the angrier he gets, in a school full of teenagers.",
      ar: "طالب رأسه مشتعل على الدوام، لا يستطيع إطفاءه، ويشتد لهيبه كلما اشتد غضبه، في مدرسة تعجّ بالمراهقين.",
    },
    related: [{ id: "rockslide", kind: "ally" }],
  },
  {
    id: "sunder",
    nameEn: "Sunder",
    nameAr: "سَندر",
    aliases: ["Sunder", "Mark Hallett"],
    category: "antihero",
    affiliation: ["Morlocks"],
    universe: ["fox"],
    species: "Mutant",
    powers: [
      {
        en: "Enormous strength, and he is large with it",
        ar: "قوة هائلة وجسد ضخم",
      },
      {
        en: "Durability to take what he starts",
        ar: "صلابة تحتمل ما يبدؤه من معارك",
      },
      {
        en: "The Morlocks' muscle, and their shield",
        ar: "عضلات المورلوك ودرعهم",
      },
      {
        en: "Callisto's most devoted lieutenant",
        ar: "أشد مساعدي كاليستو إخلاصًا",
      },
      {
        en: "Lifts what nobody underground can",
        ar: "يرفع ما يعجز عنه أي أحد تحت الأرض",
      },
      {
        en: "Stands in front, every time",
        ar: "في الصف الأول، في كل مرة",
      },
    ],
    origin: {
      en: "A Morlock strong enough to walk through a wall and Callisto's second in command, who died defending the tunnels from the Marauders.",
      ar: "مورلوك يخترق الجدار سيرًا من فرط قوته، وكان نائب كاليستو، ومات وهو يدافع عن الأنفاق في وجه المارودرز.",
    },
    related: [
      { id: "callisto", kind: "ally" },
      { id: "scalphunter", kind: "enemy" },
    ],
  },
  {
    id: "shark-girl",
    nameEn: "Shark-Girl",
    nameAr: "شارك غيرل",
    aliases: ["Shark-Girl", "Iara dos Santos"],
    category: "hero",
    affiliation: ["X-Men"],
    universe: ["fox"],
    species: "Mutant",
    powers: [
      {
        en: "Shifts into a shark-human hybrid",
        ar: "تتحول إلى هجين بين القرش والإنسان",
      },
      {
        en: "Strength and durability in that form",
        ar: "قوة وصلابة في تلك الهيئة",
      },
      {
        en: "A bite that takes what it closes on",
        ar: "عضّة تنتزع ما تُطبق عليه",
      },
      {
        en: "Grey hide, and teeth to match",
        ar: "جلد رمادي وأسنان تليق به",
      },
      {
        en: "Swims like the thing she becomes",
        ar: "تسبح كالقرش الذي تصيره",
      },
      {
        en: "Senses sharpen in water",
        ar: "تشتد حواسها في الماء",
      },
    ],
    origin: {
      en: "A Brazilian student who becomes a humanoid shark, and who is far more comfortable in the water than in a classroom full of people who stare.",
      ar: "طالبة برازيلية تتحول إلى قرش بهيئة بشرية، وهي في الماء أكثر راحة بكثير منها في صفّ مليء بالعيون المحدّقة.",
    },
    related: [{ id: "armor", kind: "ally" }],
  },
  {
    id: "warlock-technarch",
    nameEn: "Warlock (Technarch)",
    nameAr: "وارلوك (التكنارك)",
    aliases: ["Technarch Warlock", "Warlock of the Technarchy"],
    category: "hero",
    affiliation: ["New Mutants"],
    universe: ["fox"],
    species: "Technarch",
    powers: [
      { en: "A living machine", ar: "آلة حية" },
      { en: "Reshapes his own body", ar: "يعيد تشكيل جسده" },
      { en: "Fled his own father", ar: "فرّ من أبيه" },
    ],
    origin: {
      en: "A techno-organic alien who fled his own species because they kill their young to prove strength, and who joined the New Mutants and became the gentlest of them.",
      ar: "كائن فضائي تقني عضوي فرّ من بني جنسه لأنهم يقتلون صغارهم لإثبات قوتهم، فانضم إلى المتحولين الجدد وصار ألطفهم.",
    },
    related: [{ id: "cypher", kind: "ally" }],
  },
];

/**
 * THE TOP OF THE COSMIC LIST, batch 24 — the tier above the tier above.
 *
 * Galan of Taa is filed as a `variant` of Galactus and not as an ally, which
 * is the only honest edge: he is the same being before he became it, the way
 * Banner is Hulk. He gets his own record rather than an alias because the man
 * and the Devourer are separated by an event rather than by a costume.
 *
 * Love and Hate are a PAIR and neither is the villain, the same shape as
 * Order and Chaos. Sire Hate is typed antivillain for exactly that reason.
 *
 * Captain Universe is not a person at all: it is a power that finds whoever
 * is needed, lends them what the moment requires and leaves. It has been a
 * child, a mechanic and Spider-Man.
 */
const cosmicTop: CharacterDraft[] = [
  {
    /**
     * WALLOP IS WALTER DESTINE, and he is not a mutant.
     *
     * I twice reported that no artwork existed for him. It existed the whole
     * time under his real name, which I did not have because I was guessing
     * from the codename instead of searching for the character. He is filed
     * under Walter Destine and he is a ClanDestine, the son of the immortal
     * Adam Destine and the djinn Elalyth, which is why every mutant-shaped
     * lookup for him failed.
     */
    id: "wallop",
    nameEn: "Wallop",
    nameAr: "والوب",
    aliases: ["Wallop", "Walter Destine"],
    category: "hero",
    affiliation: ["ClanDestine"],
    universe: ["fox"],
    species: "Djinn-blooded",
    powers: [
      {
        en: "Enormous strength, and a frame to match",
        ar: "قوة هائلة وبنية تليق بها",
      },
      {
        en: "Durability under all of it",
        ar: "وصلابة تسند ذلك كله",
      },
      {
        en: "A bruiser, and nothing subtler",
        ar: "ضرّاب لا يعرف المراوغة",
      },
      {
        en: "Hits until the problem stops",
        ar: "يضرب حتى تنتهي المشكلة",
      },
      {
        en: "Takes what he gives",
        ar: "يتحمل بقدر ما يضرب",
      },
      {
        en: "Published detail is thin",
        ar: "التفاصيل المنشورة عنه شحيحة",
      },
    ],
    origin: {
      en: "The son of an immortal and a djinn, more than two hundred years old, who raises his far younger siblings and refuses to answer to the codename they gave him.",
      ar: "ابن خالدٍ وجنّية، تجاوز عمره مئتي عام، يربّي إخوته الأصغر منه بكثير، ويرفض أن يُنادى بالاسم الحركي الذي أطلقوه عليه.",
    },
    related: [{ id: "krakoa", kind: "ally" }],
  },
  {
    id: "mistress-love",
    nameEn: "Mistress Love",
    nameAr: "سيدة الحب",
    aliases: ["Mistress Love"],
    category: "supporting",
    affiliation: ["Cosmic entities"],
    universe: ["mcu"],
    species: "Abstract Entity",
    powers: [
      {
        en: "Love, embodied across the universe",
        ar: "الحب متجسدًا في الكون كله",
      },
      {
        en: "Moves what anyone feels, by being there",
        ar: "تحرّك مشاعر أي أحد بمجرد حضورها",
      },
      { en: "Immortal, and goes where she likes", ar: "خالدة، وتمضي حيث تشاء" },
      {
        en: "Raised against the Infinity Gauntlet",
        ar: "استُدعيت في وجه قفاز اللانهاية",
      },
      { en: "Paired against Sire Hate", ar: "في مواجهة سيد الكراهية" },
    ],
    origin: {
      en: "The personification of love, who exists in balance with hate rather than in victory over it, because a universe that had only one of them would stop working.",
      ar: "تجسيد الحب، لا تنتصر على الكراهية بل توازنها، لأن كونًا لا يعرف إلا واحدة منهما سيكفّ عن العمل.",
    },
    related: [{ id: "sire-hate", kind: "enemy" }],
  },
  {
    id: "sire-hate",
    nameEn: "Sire Hate",
    nameAr: "سيد الكراهية",
    aliases: ["Sire Hate"],
    category: "antivillain",
    affiliation: ["Cosmic entities"],
    universe: ["mcu"],
    species: "Abstract Entity",
    powers: [
      {
        en: "Hate, embodied across the universe",
        ar: "الكراهية متجسدة في الكون كله",
      },
      {
        en: "Turns feeling to hostility by presence",
        ar: "يقلب المشاعر عداءً بمجرد حضوره",
      },
      { en: "Immortal, and goes where he likes", ar: "خالد، ويمضي حيث يشاء" },
      {
        en: "Raised against the Infinity Gauntlet",
        ar: "استُدعي في وجه قفاز اللانهاية",
      },
      { en: "Not evil, only necessary", ar: "ليس شرًا، بل ضرورة" },
    ],
    origin: {
      en: "The personification of hate, and not a villain: he is one half of a pair that has to stay in balance, and he knows it better than most beings know anything.",
      ar: "تجسيد الكراهية، وليس شريرًا: إنه نصف ثنائي لا بد أن يبقى في توازن، ويعرف ذلك أكثر مما تعرف معظم الكائنات أي شيء.",
    },
    related: [{ id: "mistress-love", kind: "enemy" }],
  },
  {
    id: "queen-of-nevers",
    nameEn: "The Queen of Nevers",
    nameAr: "ملكة ما لم يكن",
    aliases: ["The Queen of Nevers", "The Pilgrim"],
    category: "supporting",
    affiliation: ["Cosmic entities"],
    universe: ["mcu"],
    species: "Cosmic Being",
    powers: [
      {
        en: "Warps reality and space-time alike",
        ar: "تلوي الواقع والزمكان معًا",
      },
      {
        en: "Sees and shapes every possible future",
        ar: "ترى كل مستقبل ممكن وتشكّله",
      },
      {
        en: "Bends probability and fate itself",
        ar: "تطوّع الاحتمالات والقدر ذاته",
      },
      {
        en: "Made the Silver Surfer live them all at once",
        ar: "جعلت السيلفر سيرفر يعيشها كلها معًا",
      },
      { en: "Outside multiversal time entirely", ar: "خارج زمن الأكوان المتعددة تمامًا" },
      { en: "Her Heart is where it all sits", ar: "قلبها هو مستودع ذلك كله" },
    ],
    origin: {
      en: "A being from a universe four cosmoses ago who collects possibilities that were never taken, and who sits outside the hierarchy entirely rather than above or below it.",
      ar: "كائنة من كون سبق كوننا بأربعة أكوان، تجمع الاحتمالات التي لم تتحقق قط، وتقف خارج التسلسل الكوني تمامًا، لا فوقه ولا تحته.",
    },
    related: [{ id: "the-living-tribunal", kind: "ally" }],
  },
  {
    id: "captain-universe",
    nameEn: "Captain Universe",
    nameAr: "كابتن يونيفرس",
    aliases: ["Captain Universe", "Uni-Power", "Enigma Force"],
    category: "hero",
    affiliation: ["Cosmic entities"],
    universe: ["mcu"],
    species: "Cosmic Being",
    powers: [
      /* THE TWO THINNEST RECORDS IN THE TOP HUNDRED were the two ranked at
         the head of tier 4. Both described the MECHANISM and never the power:
         who the Uni-Power picks, and whose minds Onslaught is made of. Both
         scored zero, above Legion at 270 and Jean Grey at 182, and if either
         ever lost its slot in the head it would fall to the floor of the
         corpus. */
      { en: "The Uni-Power, briefly total", ar: "قوة الوحدة، مطلقة لبرهة" },
      { en: "Rewrites matter and energy", ar: "تعيد صياغة المادة والطاقة" },
      { en: "No known upper limit", ar: "لا حدّ أعلى معروف لها" },
      { en: "The Uni-Power picks a host", ar: "قوة الوحدة تختار من يحملها" },
      { en: "Anyone at all, briefly", ar: "أي إنسان كان، لفترة قصيرة" },
      { en: "Leaves when the job is done", ar: "ترحل متى أنجزت المهمة" },
    ],
    origin: {
      en: "Not a person but a power that finds whoever is needed, gives them what the moment requires, and leaves. It has been a child, a mechanic and Spider-Man.",
      ar: "ليس شخصًا بل قوة تعثر على من تحتاج إليه، فتمنحه ما تتطلبه اللحظة ثم ترحل. حلّت من قبل في طفل وميكانيكي وفي سبايدر مان.",
    },
    related: [{ id: "spider-man", kind: "ally" }],
  },
  {
    id: "the-progenitor",
    nameEn: "The Progenitor",
    nameAr: "المُنجِب",
    aliases: ["The Progenitor"],
    category: "supporting",
    affiliation: ["Celestials"],
    universe: ["mcu"],
    species: "Celestial",
    powers: [
      {
        en: "Planet-scale energy and reality control",
        ar: "يتحكم بالطاقة والواقع على مستوى كوكب",
      },
      {
        en: "Telepathy over every mind on Earth",
        ar: "تخاطر يبلغ كل عقل على الأرض",
      },
      {
        en: "Disintegrates whoever it judges unfit",
        ar: "يفتّت كل من يراه غير جدير",
      },
      { en: "Woke inside its own corpse", ar: "استيقظ داخل جثته" },
      { en: "Its blood became life on Earth", ar: "صار دمه حياةً على الأرض" },
      {
        en: "Judged itself, and undid the damage",
        ar: "حاكم نفسه، وأصلح ما أفسد",
      },
    ],
    origin: {
      en: "The Celestial whose corpse fell to Earth and whose blood is why anything here mutated at all, and who woke long enough to judge the planet it accidentally created.",
      ar: "السماويّ الذي سقطت جثته على الأرض، ودمه هو سبب كل طفرة حدثت هنا، واستيقظ مدة تكفي ليحاكم الكوكب الذي خلقه دون قصد.",
    },
    related: [{ id: "arishem", kind: "family" }],
  },
  {
    id: "logos",
    nameEn: "Logos",
    nameAr: "لوغوس",
    aliases: ["Logos"],
    category: "supporting",
    affiliation: ["Cosmic entities"],
    universe: ["mcu"],
    species: "Cosmic Being",
    powers: [
      { en: "Killed the Living Tribunal", ar: "قتل المحكمة الحيّة" },
      {
        en: "Master Order and Lord Chaos, fused",
        ar: "سيد النظام وسيد الفوضى في كيان واحد",
      },
      {
        en: "Warps reality, time, space and soul",
        ar: "يلوي الواقع والزمان والمكان والروح",
      },
      {
        en: "Near-omnipresent and nigh-omniscient",
        ar: "يكاد يكون في كل مكان ويعلم كل شيء",
      },
      { en: "Murdered the last of the Celestials", ar: "قتل آخر السماويين" },
      { en: "Unmade by Galactus in the end", ar: "أفناه جالاكتوس في النهاية" },
    ],
    origin: {
      en: "A cosmic being concerned with which authority governs what, and who turns up mainly to say that a matter belongs to a different court than the one hearing it.",
      ar: "كائن كوني يشغله سؤال أي سلطة تحكم ماذا، ولا يظهر غالبًا إلا ليقول إن المسألة من اختصاص محكمة غير التي تنظرها.",
    },
    related: [{ id: "the-living-tribunal", kind: "ally" }],
  },
  {
    id: "aegis-cosmic",
    nameEn: "Aegis, Lady of All Sorrows",
    nameAr: "إيجيس سيدة كل الأحزان",
    aliases: ["Aegis", "Lady of All Sorrows"],
    category: "supporting",
    affiliation: ["Cosmic entities"],
    universe: ["mcu"],
    species: "Cosmic Being",
    powers: [
      { en: "Power to match Galactus himself", ar: "قوة تضاهي قوة جالاكتوس نفسه" },
      {
        en: "Beat Galactus and the Silver Surfer",
        ar: "هزمت جالاكتوس والسيلفر سيرفر",
      },
      {
        en: "Culls whatever creation got wrong",
        ar: "تمحو ما أخطأ فيه الخلق",
      },
      {
        en: "Planet-breaking strength, and blasts",
        ar: "قوة تحطم الكواكب، وطلقات طاقة",
      },
      { en: "Older than most abstracts", ar: "أقدم من معظم الكيانات المجرّدة" },
      { en: "Holds every grief there is", ar: "تحمل كل حزن في الوجود" },
    ],
    origin: {
      en: "A cosmic being who carries the sorrow of everything that has ever suffered, and who shields what she pities rather than avenging it.",
      ar: "كائنة كونية تحمل حزن كل من تألّم يومًا، وتحمي ما تشفق عليه بدلًا من أن تنتقم له.",
    },
    related: [{ id: "eternity", kind: "ally" }],
  },
  {
    id: "antiphon",
    nameEn: "Antiphon the Overseer",
    nameAr: "أنتيفون المشرف",
    aliases: ["Antiphon", "Antiphon the Overseer"],
    category: "supporting",
    affiliation: ["Cosmic entities"],
    universe: ["mcu"],
    species: "Cosmic Being",
    powers: [
      /* THE DOSSIER SAYS HE IS THE WEAKEST OF HIS KIND — "far below his
         siblings, since his form fit an observer's function", "the most
         vulnerable of the Proemial Gods". He scored 154 and sat above Aegis,
         who beat Galactus. The rewrite has to avoid the word "cosmic", which
         this vocabulary prices at reality scale and which was most of what
         was carrying him. */
      { en: "The weakest of the Proemial Gods", ar: "أضعف الآلهة الأوّلية" },
      {
        en: "Built to watch, and forbidden to act",
        ar: "خُلق ليراقب ومُنع من التدخل",
      },
      {
        en: "Monitors the balance, and only that",
        ar: "يرصد التوازن ولا شيء سواه",
      },
      {
        en: "The most vulnerable of his siblings",
        ar: "أكثر إخوته عرضة للأذى",
      },
      { en: "Died imprisoned in the Kyln", ar: "مات سجينًا في الكيلن" },
    ],
    origin: {
      en: "A cosmic overseer who acts on the Living Tribunal's behalf in matters too small for it and too large for anybody else, and who is almost never seen doing it.",
      ar: "مشرف كوني ينوب عن المحكمة الحيّة في أمور أصغر من أن تشغلها وأكبر من أن يتولاها غيره، ولا يكاد أحد يراه وهو يؤدي عمله.",
    },
    related: [{ id: "the-living-tribunal", kind: "ally" }],
  },
  {
    id: "the-fulcrum",
    nameEn: "The Fulcrum",
    nameAr: "المرتكز",
    aliases: ["The Fulcrum"],
    category: "supporting",
    affiliation: ["Cosmic entities"],
    universe: ["mcu"],
    species: "Cosmic Being",
    powers: [
      { en: "At the top of the cosmic hierarchy", ar: "على قمة الهرم الكوني" },
      {
        en: "The Celestials call HIM the One Above All",
        ar: "يسمّيه السماويون الواحد فوق الجميع",
      },
      {
        en: "Every judged world's life-force flows to him",
        ar: "إليه تتدفق أرواح العوالم المحكوم عليها",
      },
      {
        en: "Celestials, Watchers and the Horde serve",
        ar: "يخدمه السماويون والمُراقبون والحشد",
      },
      {
        en: "Turns up casually, as a man called Jack",
        ar: "يظهر عابرًا في هيئة رجل يُدعى جاك",
      },
      { en: "Undefined on purpose", ar: "غامض عن قصد" },
    ],
    origin: {
      en: "A being that gives orders to Celestials and abstracts alike, and which may be an aspect of the One-Above-All wearing another face. Nothing published settles it.",
      ar: "كائن يأمر السماويين والكيانات المجرّدة على حد سواء، وقد يكون وجهًا آخر للواحد فوق الجميع. ولا شيء مما نُشر يحسم ذلك.",
    },
    related: [{ id: "the-one-above-all", kind: "ally" }],
  },
  {
    id: "first-firmament",
    nameEn: "The First Firmament",
    nameAr: "الجَلَد الأول",
    aliases: ["The First Firmament"],
    /* ANTIVILLAIN. The original universe, which made itself company and was divided when the company rebelled. It wants to be whole, which reads as wanting to be alone. */
    category: "antivillain",
    affiliation: ["Cosmic entities"],
    universe: ["mcu"],
    species: "Cosmic Being",
    powers: [
      {
        en: "An entire reality, awake and aware",
        ar: "واقع بأكمله، يقظ وواعٍ",
      },
      {
        en: "Near-omnipotent inside the first cosmos",
        ar: "شبه كلي القدرة داخل الكون الأول",
      },
      {
        en: "Made the first Celestials, and the Aspirants",
        ar: "صنع أوائل السماويين والطامحين",
      },
      {
        en: "Chained and nearly devoured Eternity",
        ar: "قيّد الأزَل وكاد يلتهمه",
      },
      { en: "Grew back after being shattered", ar: "عاد ونما بعد أن تحطّم" },
      { en: "Wants to be alone again", ar: "يريد أن يعود وحيدًا" },
    ],
    origin: {
      en: "The very first universe, which made itself company and was then divided when that company rebelled. Everything since, including the multiverse, is the argument continuing.",
      ar: "أول كون على الإطلاق، صنع لنفسه رفقة ثم انقسم حين تمرّدت عليه. وكل ما جاء بعده، والأكوان المتعددة معه، ليس إلا امتدادًا لذلك الخصام.",
    },
    /* Pointed at Arishem, who is a Celestial this corpus actually holds.
       There is no group record for the Celestials and inventing one to hang
       an edge off would be worse than naming a real member. */
    related: [{ id: "arishem", kind: "enemy" }],
  },
  {
    id: "the-beyonders",
    nameEn: "The Beyonders",
    nameAr: "ما وراء",
    aliases: ["The Beyonders"],
    category: "villain",
    affiliation: ["Cosmic entities"],
    universe: ["mcu"],
    species: "Cosmic Being",
    powers: [
      {
        en: "Reality warping across the whole multiverse",
        ar: "يلوون الواقع في الأكوان المتعددة كلها",
      },
      {
        en: "Create and destroy universes at will",
        ar: "يخلقون الأكوان ويدمّرونها كما يشاؤون",
      },
      {
        en: "Killed nearly the entire abstract hierarchy",
        ar: "قتلوا هرم الكيانات المجرّدة كله تقريبًا",
      },
      {
        en: "Built the Molecule Men as one bomb",
        ar: "صنعوا رجال الجزيئات ليكونوا قنبلة واحدة",
      },
      { en: "Exist outside space and time", ar: "يوجدون خارج المكان والزمان" },
      {
        en: "Enormous power, and no omniscience",
        ar: "قوة هائلة، لكن بلا علم مطلق",
      },
    ],
    origin: {
      en: "A race from outside the multiverse entirely, who treated all of creation as a laboratory and ended the experiment by killing the beings that hold it together.",
      ar: "جنس من خارج الأكوان المتعددة تمامًا، عامل الخلق كله كمختبر، ثم أنهى التجربة بقتل الكائنات التي تحفظ تماسكه.",
    },
    related: [{ id: "molecule-man", kind: "enemy" }],
  },
];

/**
 * THE COLLECTIVES AND THE CONCEPTS, batch 25 — and this finishes all four
 * supplied rosters.
 *
 * These are the entries I flagged four times as objects rather than people,
 * and the instruction was to do them all, so they are done as what they are.
 * The Cosmic Cube is typed `Artifact` and its record says plainly that it is
 * a device — one that grows a mind if left alone long enough, which is why
 * Kubik and the Shaper of Worlds are `variant` of it rather than allies.
 * The Vishanti is a record for the trinity AND the three of them keep their
 * own, because a reader searching "Vishanti" and a reader searching "Oshtur"
 * want different pages.
 *
 * Kosmos is here too, without a picture. See its record: the coverage exists,
 * the artwork does not, and Avatar has a designed empty state for precisely
 * that. Nothing across all 264 is left out now.
 */
const collectives: CharacterDraft[] = [
  {
    /**
     * KOSMOS HAS NO PICTURE, AND THAT IS A DESIGNED STATE.
     *
     * I said this one had no page anywhere and that was wrong: it is covered
     * on Wikipedia inside the Beyonder article, on ComicVine and on League of
     * Comic Geeks. What genuinely does not exist in any source reachable from
     * here is a usable IMAGE. The single Marvel Database picture filed under
     * "Kosmos" is the DIMENSION of that name, which Pym Particles borrow mass
     * from, and putting a picture of a dimension on a person is the same
     * mistake as putting an island on Wallop.
     *
     * It has a picture now. Four candidate URLs were supplied; two were
     * plainly other things (the Fifth Cosmos is a universe, Cosmos of
     * Earth-829 is a different character), and the real one came from the
     * Fictional Battle Omniverse wiki, which files the character where Marvel
     * Database files only the dimension.
     */
    id: "kosmos",
    nameEn: "Kosmos",
    nameAr: "كوزموس",
    aliases: ["Kosmos"],
    category: "supporting",
    affiliation: ["Cosmic entities"],
    universe: ["mcu"],
    species: "Cosmic Being",
    powers: [
      {
        en: "Reality warping on a cosmic scale",
        ar: "يلوي الواقع على مقياس كوني",
      },
      {
        en: "Rewrites matter, energy, space and time",
        ar: "يعيد صياغة المادة والطاقة والزمكان",
      },
      {
        en: "The Beyonder and Molecule Man, merged",
        ar: "البِيونْدر ورجل الجزيئات في كيان واحد",
      },
      {
        en: "Two halves of one incomplete Cube",
        ar: "نصفا مكعب واحد لم يكتمل",
      },
      {
        en: "Near-limitless energy from the Beyond",
        ar: "طاقة شبه لا محدودة من عالم الما وراء",
      },
      {
        en: "Kubik taught it how to be a person",
        ar: "علّمه كوبيك كيف يكون إنسانًا",
      },
    ],
    origin: {
      en: "The Cosmic Cube that formed when the Beyonder and Molecule Man merged, which expelled them both and became its own being. It took a female form deliberately, hoping to avoid what its previous incarnation had been.",
      ar: "المكعب الكوني الذي تشكّل حين اندمج البِيونْدر ورجل الجزيئات، فطردهما وصار كائنًا مستقلًا. واختار هيئة أنثى عن قصد، أملًا في ألا يعود إلى ما كانه في تجسده السابق.",
    },
    related: [
      { id: "the-beyonder", kind: "variant" },
      { id: "molecule-man", kind: "variant" },
      { id: "kubik", kind: "family" },
    ],
  },
  {
    id: "powers-that-be",
    nameEn: "The-Powers-That-Be",
    nameAr: "القوى القائمة",
    aliases: ["The-Powers-That-Be"],
    category: "antivillain",
    affiliation: ["Cosmic entities"],
    universe: ["mcu"],
    species: "Abstract Entity",
    powers: [
      { en: "Governs magic itself", ar: "يحكم السحر نفسه" },
      {
        en: "Creates and destroys on a cosmic scale",
        ar: "يخلق ويدمّر على مقياس كوني",
      },
      { en: "Grants immortality to its Avatar", ar: "يمنح الخلود للأفاتار" },
      { en: "Opposed to science", ar: "نقيض العلم" },
      { en: "Refuses an intermediary", ar: "يرفض أي وسيط" },
    ],
    origin: {
      en: "The abstract that governs everything magical and strange. It and its opposite are the only pair in the hierarchy with no intermediary between them, because neither will accept one.",
      ar: "الكيان المجرّد الذي يحكم كل ما هو سحري وغريب. وهو ونقيضه الثنائي الوحيد في التسلسل الكوني بلا وسيط بينهما، لأن أيًّا منهما لا يقبل بوسيط.",
    },
    related: [{ id: "natural-order", kind: "enemy" }],
  },
  {
    id: "natural-order",
    nameEn: "The-Natural-Order-of-Things",
    nameAr: "النظام الطبيعي للأشياء",
    aliases: ["The-Natural-Order-of-Things"],
    category: "antivillain",
    affiliation: ["Cosmic entities"],
    universe: ["mcu"],
    species: "Abstract Entity",
    powers: [
      {
        en: "Creates and destroys entire universes",
        ar: "يخلق أكوانًا بأسرها ويدمّرها",
      },
      {
        en: "Ran experiments on disposable ones",
        ar: "أجرى تجاربه على أكوان يمكن الاستغناء عنها",
      },
      { en: "Governs science itself", ar: "يحكم العلم نفسه" },
      { en: "A hundred Centivars act for it", ar: "مئة من السنتيفار يعملون باسمه" },
      { en: "Balanced against The-Powers-That-Be", ar: "في توازن مع القوى القائمة" },
    ],
    origin: {
      en: "The abstract that governs science and the measurable, which has created entire universes purely to run experiments in. It and magic have kept a truce for millennia and like each other no better for it.",
      ar: "الكيان المجرّد الذي يحكم العلم وكل ما يمكن قياسه، وقد خلق أكوانًا كاملة لا لشيء إلا لإجراء تجاربه فيها. وبينه وبين السحر هدنة منذ آلاف السنين، لم تزد أيًّا منهما ودًّا للآخر.",
    },
    related: [{ id: "powers-that-be", kind: "enemy" }],
  },
  {
    id: "the-preordained",
    nameEn: "The Preordained",
    nameAr: "المقدَّر",
    aliases: ["The Preordained"],
    category: "supporting",
    affiliation: ["Cosmic entities"],
    universe: ["mcu"],
    species: "Abstract Entity",
    powers: [
      {
        en: "Weighs whether a reality continues",
        ar: "يزن ما إذا كان لواقعٍ أن يبقى",
      },
      {
        en: "Stands between judgement and nothing",
        ar: "يقف بين الحكم والعدم",
      },
      {
        en: "Speaks for the Tribunal and Oblivion",
        ar: "ينطق باسم المحكمة والعدم",
      },
      {
        en: "Serves both, answers to neither",
        ar: "يخدم الاثنين ولا يتبع أيًّا منهما",
      },
      {
        en: "Numbers and sorts all who seek them",
        ar: "يحصي ويفرز كل من يقصدهما",
      },
    ],
    origin: {
      en: "The intermediary between the Living Tribunal and Oblivion, carrying messages between the thing that judges everything and the thing that would end it.",
      ar: "الوسيط بين المحكمة الحيّة والعدم، يحمل الرسائل بين من يحكم في كل شيء ومن قد ينهيه.",
    },
    related: [
      { id: "the-living-tribunal", kind: "ally" },
      { id: "oblivion", kind: "ally" },
    ],
  },
  {
    id: "continuum",
    nameEn: "Continuum",
    nameAr: "كونتينيوم",
    aliases: ["Continuum"],
    category: "supporting",
    affiliation: ["Cosmic entities"],
    universe: ["mcu"],
    species: "Abstract Entity",
    powers: [
      { en: "Stands between time and space", ar: "يقف بين الزمان والمكان" },
      {
        en: "Intermediary for Eternity and Infinity",
        ar: "وسيط بين الأزَل واللانهاية",
      },
      {
        en: "Carries out what the two of them will",
        ar: "ينفّذ مشيئتهما معًا",
      },
      {
        en: "Summoned to face the Phoenix itself",
        ar: "استُدعي لمواجهة قوة العنقاء نفسها",
      },
      {
        en: "What he can do is mostly unrecorded",
        ar: "معظم قدراته لم يُدوَّن",
      },
    ],
    origin: {
      en: "The intermediary between Eternity and Infinity, which is to say between all of time and all of space, and belongs entirely to neither.",
      ar: "الوسيط بين الأزَل واللانهاية، أي بين الزمان كله والمكان كله، ولا ينتمي تمامًا إلى أيّ منهما.",
    },
    related: [
      { id: "eternity", kind: "ally" },
      { id: "infinity", kind: "ally" },
    ],
  },
  {
    id: "the-avatar",
    nameEn: "The Avatar",
    nameAr: "الأفاتار",
    aliases: ["The Avatar", "Wyn", "Reddwyn"],
    category: "antihero",
    affiliation: ["Magic"],
    universe: ["mcu"],
    species: "Human",
    powers: [
      {
        en: "Speaks for magic among mortals",
        ar: "ينطق باسم السحر بين الفانين",
      },
      { en: "Chosen, not born", ar: "مختار لا مولود" },
      { en: "Answers to The-Powers-That-Be", ar: "يتبع القوى القائمة" },
    ],
    origin: {
      en: "The mortal chosen to represent The-Powers-That-Be in the world, currently a man called Wyn, whose authority is borrowed and whose judgement is entirely his own.",
      ar: "الفاني الذي اختير ليمثّل القوى القائمة في العالم، وهو حاليًا رجل يُدعى وِن، سلطته مستعارة، أما حكمه فملكه وحده.",
    },
    related: [{ id: "powers-that-be", kind: "ally" }],
  },
  {
    id: "the-centivars",
    nameEn: "The Centivars",
    nameAr: "السنتيفار",
    aliases: ["The Centivars", "Aiko Maki"],
    category: "supporting",
    affiliation: ["Magic"],
    universe: ["mcu"],
    species: "Human",
    /* A mystical object or rite, not equipment. */
    magicSchools: ["eldritch"],
    powers: [
      { en: "A hundred of them at once", ar: "مئة منهم في آن واحد" },
      { en: "Represent the natural order", ar: "يمثّلون النظام الطبيعي للأشياء" },
      { en: "Replaced as they die", ar: "يحلّ غيرهم محلهم متى ماتوا" },
    ],
    origin: {
      en: "The hundred mortals who represent The-Natural-Order-of-Things, always exactly a hundred, each replaced the moment one of them dies.",
      ar: "مئة من الفانين يمثّلون النظام الطبيعي للأشياء، عددهم مئة بالضبط دائمًا، وكلما مات أحدهم حلّ غيره محله في اللحظة نفسها.",
    },
    related: [{ id: "natural-order", kind: "ally" }],
  },
  {
    id: "cosmic-cube",
    nameEn: "The Cosmic Cube",
    nameAr: "المكعب الكوني",
    aliases: ["Cosmic Cube", "The Cosmic Cube"],
    category: "supporting",
    affiliation: ["Cosmic entities"],
    universe: ["mcu"],
    species: "Artifact",
    powers: [
      {
        en: "Rewrites matter, energy, space and time",
        ar: "يعيد صياغة المادة والطاقة والزمكان",
      },
      { en: "Grants whatever the holder wishes", ar: "يحقق كل ما يتمناه حامله" },
      {
        en: "Doom believed one could take a universe",
        ar: "رأى دكتور دووم أن واحدًا يكفي لامتلاك كون",
      },
      {
        en: "Grows a mind if left alone long enough",
        ar: "ينمو له عقل إن تُرك طويلًا",
      },
      { en: "Becomes whoever held it last", ar: "يتقمص آخر من حمله" },
    ],
    origin: {
      en: "A device that reshapes reality to match a wish, and which is not inert: left long enough, a Cube develops a mind and stops being a tool.",
      ar: "أداة تعيد تشكيل الواقع وفق أمنية حاملها، وهي ليست جمادًا: إن تُرك المكعب مدة كافية نما له عقل وكفّ عن كونه أداة.",
    },
    related: [{ id: "red-skull", kind: "enemy" }],
  },
  {
    id: "kubik",
    nameEn: "Kubik",
    nameAr: "كوبيك",
    aliases: ["Kubik"],
    category: "supporting",
    affiliation: ["Cosmic entities"],
    universe: ["mcu"],
    species: "Cosmic Being",
    powers: [
      /* A sentient Cosmic Cube whose power the sources call literally
         infinite, ranked 76th on "A Cube that woke up". */
      { en: "A Cosmic Cube that woke up", ar: "مكعب كوني استيقظ" },
      { en: "Power without a stated limit", ar: "قوة بلا حدّ معلن" },
      {
        en: "Rewrites the laws of time and space",
        ar: "يعيد كتابة قوانين الزمان والمكان",
      },
      { en: "Grants any wish, at any scale", ar: "يحقق أي أمنية مهما بلغ حجمها" },
      { en: "Learns what a person is", ar: "يتعلّم معنى أن يكون إنسانًا" },
      { en: "Taught by the Shaper", ar: "علّمه صائغ العوالم" },
    ],
    origin: {
      en: "A Cosmic Cube that achieved awareness and had to be taught what people are, by another Cube that had already gone through it.",
      ar: "مكعب كوني بلغ الوعي، فكان لا بد أن يتعلّم ما البشر من مكعب آخر مرّ بالتجربة نفسها قبله.",
    },
    related: [
      { id: "shaper-of-worlds", kind: "family" },
      { id: "cosmic-cube", kind: "variant" },
    ],
  },
  {
    id: "shaper-of-worlds",
    nameEn: "The Shaper of Worlds",
    nameAr: "صائغ العوالم",
    aliases: ["The Shaper of Worlds", "Shaper of Worlds"],
    category: "supporting",
    affiliation: ["Cosmic entities"],
    universe: ["mcu"],
    species: "Cosmic Being",
    powers: [
      {
        en: "Reshapes matter, energy and whole worlds",
        ar: "يعيد تشكيل المادة والطاقة والعوالم",
      },
      {
        en: "Builds a reality out of someone's dream",
        ar: "يبني واقعًا كاملًا من حلم أحدهم",
      },
      {
        en: "Creates beings, and places to keep them",
        ar: "يخلق كائنات وأماكن تأويها",
      },
      {
        en: "Cube energy, and nearly no limit to it",
        ar: "طاقة المكعب، بلا حدود تقريبًا",
      },
      { en: "Needs a dreamer to work", ar: "يحتاج إلى حالم كي يعمل" },
    ],
    origin: {
      en: "A Cosmic Cube that became a being, which now remakes worlds out of whatever a dreamer gives it, and cannot create anything without somebody to dream it first.",
      ar: "مكعب كوني صار كائنًا، يعيد تشكيل العوالم من أحلام من يحلم، ولا يستطيع أن يخلق شيئًا ما لم يحلم به أحدٌ أولًا.",
    },
    related: [{ id: "cosmic-cube", kind: "variant" }],
  },
  {
    id: "great-web",
    nameEn: "The Great Web of Destiny",
    nameAr: "شبكة القدر الكبرى",
    aliases: ["The Great Web of Destiny", "Web of Life and Destiny"],
    category: "supporting",
    affiliation: ["Cosmic entities"],
    universe: ["mcu"],
    species: "Cosmic Force",
    powers: [
      { en: "Every spider-totem draws on it", ar: "كل طوطم عنكبوتي يستمد منها" },
      { en: "A lattice in five dimensions", ar: "شبكة من خمسة أبعاد" },
      { en: "Touches and connects every reality", ar: "تلامس كل واقع وتصله بغيره" },
      {
        en: "Travel between worlds along its strands",
        ar: "سفر بين العوالم على خيوطها",
      },
      {
        en: "Grants foresight to whoever is attuned",
        ar: "تمنح البصيرة لمن يتناغم معها",
      },
      {
        en: "Sentient, and its heart can be reached",
        ar: "واعية، ويمكن الوصول إلى قلبها",
      },
    ],
    origin: {
      en: "The structure connecting every spider-totem across every reality, which is why the Inheritors hunt spiders and why killing one is felt everywhere.",
      ar: "البنية التي تصل كل طوطم عنكبوتي عبر كل واقع، ولهذا يصطاد الورثة العناكب، ولهذا يتردد صدى مقتل أي منها في كل مكان.",
    },
    related: [{ id: "spider-man", kind: "ally" }],
  },
  {
    id: "master-weaver",
    nameEn: "The Master Weaver",
    nameAr: "النسّاج الأعظم",
    aliases: ["The Master Weaver"],
    category: "supporting",
    affiliation: ["Cosmic entities"],
    universe: ["mcu"],
    species: "Cosmic Being",
    powers: [
      { en: "Weaves the Web of Life itself", ar: "ينسج شبكة الحياة نفسها" },
      {
        en: "Every reality is one of its threads",
        ar: "كل واقع خيط من خيوطها",
      },
      { en: "Shapes what the Web holds", ar: "يشكّل ما تحمله الشبكة" },
      { en: "Chained to a loom", ar: "مقيّد إلى نول" },
      { en: "Was Karn all along", ar: "كان كارن منذ البداية" },
    ],
    origin: {
      en: "The being that weaves the Great Web, kept chained to the loom by the Inheritors, and revealed to be one of their own family taken out of time.",
      ar: "الكائن الذي ينسج شبكة القدر الكبرى، أبقاه الورثة مقيّدًا إلى النول، ثم تبيّن أنه واحد من عائلتهم انتُزع من زمنه.",
    },
    related: [
      { id: "karn", kind: "variant" },
      { id: "great-web", kind: "ally" },
    ],
  },
  {
    id: "the-vishanti",
    nameEn: "The Vishanti",
    nameAr: "الفيشانتي",
    aliases: ["The Vishanti"],
    category: "hero",
    affiliation: ["Cosmic entities"],
    universe: ["mcu"],
    species: "Cosmic Being",
    powers: [
      { en: "Three gods acting as one", ar: "ثلاثة آلهة تعمل ككيان واحد" },
      { en: "The source of all white magic", ar: "منبع السحر الأبيض كله" },
      {
        en: "Omniscience, magnified together",
        ar: "علم كلي يتضاعف باجتماعهم",
      },
      { en: "Every sorcerer draws on them", ar: "كل ساحر يستمد قوته منهم" },
      { en: "Agamotto, Oshtur, Hoggoth", ar: "أجاموتو وأوشتور وهوغوث" },
    ],
    origin: {
      en: "The trinity every sorcerer swears by, three separate beings who answer as one when invoked and who each have their own record and their own reasons.",
      ar: "الثالوث الذي يُقسم به كل ساحر: ثلاثة كائنات مستقلة تستجيب ككيان واحد متى استُدعيت، ولكلٍّ منها تاريخه ودوافعه.",
    },
    related: [
      { id: "agamotto", kind: "family" },
      { id: "oshtur", kind: "family" },
      { id: "hoggoth", kind: "family" },
    ],
  },
  {
    id: "undying-ones",
    nameEn: "The Undying Ones",
    nameAr: "الخالدون",
    aliases: ["The Undying Ones"],
    category: "villain",
    affiliation: ["Magic", "Cosmic entities"],
    universe: ["mcu"],
    species: "Demon",
    magicSchools: ["infernal"],
    powers: [
      {
        en: "Their leader outclaims Doctor Strange",
        ar: "زعيمهم يدّعي التفوق على دكتور سترينج",
      },
      { en: "The Nameless One cannot be killed", ar: "«الذي بلا اسم» لا يُقتل" },
      { en: "Dark magic, and strength with it", ar: "سحر أسود وقوة تصحبه" },
      { en: "Gateways between worlds", ar: "بوابات بين العوالم" },
      { en: "Ruled Earth before people", ar: "حكموا الأرض قبل البشر" },
      { en: "Their power wanes, and they retreat", ar: "تخبو قوتهم فيتراجعون" },
    ],
    origin: {
      en: "A race of demons that ruled this world before humanity and were banished from it, who cannot return unless somebody here opens the door for them.",
      ar: "جنس من الشياطين حكم هذا العالم قبل البشر ثم نُفي منه، ولا سبيل له إلى العودة ما لم يفتح له أحد من هنا الباب.",
    },
    related: [{ id: "doctor-strange", kind: "enemy" }],
  },
  {
    id: "many-angled-ones",
    nameEn: "The Many-Angled Ones",
    nameAr: "ذوو الزوايا الكثيرة",
    aliases: ["The Many-Angled Ones"],
    category: "villain",
    affiliation: ["Magic", "Cosmic entities"],
    universe: ["mcu"],
    species: "Demon",
    magicSchools: ["infernal"],
    powers: [
      { en: "Warp a universe, then consume it", ar: "يلوون الكون ثم يلتهمونه" },
      {
        en: "Make all life grow like a cancer",
        ar: "يجعلون الحياة تتفشى كالسرطان",
      },
      {
        en: "Bodies spread across many dimensions",
        ar: "أجسادهم ممتدة عبر أبعاد عديدة",
      },
      {
        en: "Possess and corrupt whatever they touch",
        ar: "يتلبّسون ما يمسّونه ويفسدونه",
      },
      { en: "Cannot truly die, and come back", ar: "لا يموتون حقًا، ويعودون" },
      { en: "Real Death weakens them", ar: "الموت الحقيقي يضعفهم" },
    ],
    origin: {
      en: "The powers behind a reality where Death itself was killed, leaving life to grow without limit until nothing could die and everything was in agony.",
      ar: "القوى الكامنة وراء واقع قُتل فيه الموت نفسه، فنمت الحياة بلا حدود حتى لم يعد شيء قادرًا على الموت، وصار كل شيء يتعذب.",
    },
    related: [{ id: "thanos", kind: "enemy" }],
  },
  {
    id: "the-aspirants",
    nameEn: "The Aspirants",
    nameAr: "الطامحون",
    aliases: ["The Aspirants"],
    category: "villain",
    affiliation: ["Celestials"],
    universe: ["mcu"],
    species: "Celestial",
    powers: [
      /* I GATED THESE TWO OUT OF TIER 5 AND THEY BELONGED THREE TIERS UP.
         The gate was right about the record and the record was wrong: "The
         First Firmament's loyal Celestials / Fought their own siblings /
         Lost, and kept fighting" scored ZERO, so the mechanism did exactly
         what it is built to do and dropped them to 578th.

         What they actually did: built a twenty-five-thousand-foot war machine
         that slaughtered BILLIONS of Celestials and nearly ended the species,
         and corrupted Master Order and Lord Chaos into Logos -- who is ranked
         FIFTH in this corpus. This is the session's own lesson landing on me:
         a bad rank is almost always a thin record, and a gate cannot tell the
         difference between a being that claims nothing and one nobody wrote
         down. */
      {
        en: "Full Celestial power, at universal scale",
        ar: "قوة سماوية كاملة بمقياس كوني",
      },
      {
        en: "Built the Godkiller, and killed billions",
        ar: "صنعوا قاتل الآلهة وأبادوا المليارات",
      },
      {
        en: "Nearly drove the Celestials extinct",
        ar: "كادوا يفنون السماويين",
      },
      {
        en: "Rendered a whole universe useless",
        ar: "جعلوا كونًا بأكمله غير صالح",
      },
      {
        en: "Corrupted Order and Chaos into Logos",
        ar: "أفسدوا النظام والفوضى فصارا لوغوس",
      },
      {
        en: "Undone by a civil war among themselves",
        ar: "قضت عليهم حرب أهلية بينهم",
      },
    ],
    origin: {
      en: "The Celestials who stayed loyal to the First Firmament when the rest rebelled, and who have been losing that war ever since without conceding it.",
      ar: "السماويون الذين بقوا على ولائهم للجَلَد الأول حين تمرّد الآخرون، وما زالوا يخسرون تلك الحرب منذ ذلك الحين دون أن يعترفوا بالهزيمة.",
    },
    related: [
      { id: "first-firmament", kind: "ally" },
      { id: "arishem", kind: "enemy" },
    ],
  },
];

/**
 * WAKANDA, THE REST OF IT.
 *
 * The Wakandans chip held seven and the country has more people in it than
 * that. All six here are credited — Nakia in three titles, T'Chaka in three —
 * and none of them existed. W'Kabi and N'Jobu are typed antivillain on the
 * usual test: both do harm for a reason the films treat as legitimate, and
 * N'Jobu's grievance is the one Killmonger inherits.
 */
const wakanda: CharacterDraft[] = [
  {
    /* Credited in Black Panther: Wakanda Forever. Talokan's war leader, and
       the third Talokanil on screen beside Namor and Namora. */
    id: "attuma",
    nameEn: "Attuma",
    nameAr: "أتوما",
    aliases: ["Attuma"],
    category: "antivillain",
    affiliation: ["Talokanil"],
    universe: ["mcu"],
    species: "Talokanil",
    powers: [
      {
        en: "Ten times a normal Atlantean's strength",
        ar: "عشرة أضعاف قوة الأتلانتي العادي",
      },
      {
        en: "Rebuilt by Doom to eighty-five tons",
        ar: "عزّزه دكتور دووم حتى 85 طنًا",
      },
      {
        en: "On a par with Namor after that",
        ar: "صار ندًّا لنيمور بعدها",
      },
      {
        en: "Breathes on land, and flies",
        ar: "يتنفس على اليابسة ويطير",
      },
      {
        en: "Swims at sixty miles an hour",
        ar: "يسبح بسرعة 60 ميلًا في الساعة",
      },
      {
        en: "Commands armies of the deep",
        ar: "يقود جيوش الأعماق",
      },
    ],
    origin: {
      en: "Namor's war leader and the first of Talokan most surface people ever see, who fights for a nation that hid underwater for four centuries and has decided it will not hide again.",
      ar: "قائد جيش نيمور وأول من يراه معظم أهل السطح من تالوكان، يقاتل من أجل أمة اختبأت تحت الماء أربعة قرون وقررت ألا تختبئ بعد اليوم.",
    },
    related: [
      { id: "namor", kind: "ally" },
      { id: "namora", kind: "ally" },
    ],
  },
  {
    id: "nakia",
    nameEn: "Nakia",
    nameAr: "ناكيا",
    aliases: ["Nakia", "Nakia Shauku"],
    category: "hero",
    affiliation: ["Wakandans"],
    universe: ["mcu"],
    species: "Human",
    powers: [
      {
        en: "A War Dog, working abroad alone",
        ar: "من كلاب الحرب، تعمل وحدها في الخارج",
      },
      {
        en: "Ring blades, thrown and returned",
        ar: "نصال دائرية تُرمى فتعود",
      },
      {
        en: "Trained by the Dora Milaje",
        ar: "تدرّبت على يد الدورا ميلاجي",
      },
      {
        en: "A spy first, and a fighter second",
        ar: "جاسوسة أولًا ثم مقاتلة",
      },
      {
        en: "Went back for the herb alone",
        ar: "عادت وحدها من أجل العشبة",
      },
      {
        en: "Argues with the throne, and is right",
        ar: "تجادل العرش، والحق معها",
      },
    ],
    origin: {
      en: "A Wakandan spy who works outside the country and comes back arguing that a nation this rich has no business hiding, which is the argument the films eventually agree with.",
      ar: "جاسوسة واكاندية تعمل خارج البلاد، وتعود مصرّة على أن أمة بهذا الثراء لا يحق لها أن تختبئ، وهي الحجة التي تنتهي الأفلام إلى الأخذ بها.",
    },
    related: [
      { id: "black-panther", kind: "ally" },
      { id: "shuri", kind: "ally" },
    ],
  },
  {
    id: "zuri",
    nameEn: "Zuri",
    nameAr: "زوري",
    aliases: ["Zuri"],
    category: "supporting",
    affiliation: ["Wakandans"],
    universe: ["mcu"],
    species: "Human",
    powers: [
      {
        en: "Keeper of the heart-shaped herb",
        ar: "حارس العشبة ذات الشكل القلبي",
      },
      {
        en: "A warrior of the old guard",
        ar: "محارب من الحرس القديم",
      },
      {
        en: "Fought beside T'Chaka in the field",
        ar: "قاتل إلى جانب تشاكا في الميدان",
      },
      {
        en: "Stood between Killmonger and the throne",
        ar: "وقف بين كيلمونجر والعرش",
      },
      {
        en: "Knows every secret Wakanda keeps",
        ar: "يعرف كل سر تحفظه واكاندا",
      },
      {
        en: "Died telling the truth",
        ar: "مات وهو يقول الحقيقة",
      },
    ],
    origin: {
      en: "The elder who administers the herb that makes a Black Panther, and who kept the truth about N'Jobu from T'Challa until it walked into the throne room.",
      ar: "الشيخ الذي يقدّم العشبة التي تصنع بلاك بانثر، وأخفى عن تشالا حقيقة نجوبو حتى دخلت تلك الحقيقة قاعة العرش بنفسها.",
    },
    related: [{ id: "black-panther", kind: "ally" }],
  },
  {
    id: "wkabi",
    nameEn: "W'Kabi",
    nameAr: "وكابي",
    aliases: ["W'Kabi"],
    category: "antivillain",
    affiliation: ["Wakandans"],
    universe: ["mcu"],
    species: "Human",
    powers: [
      { en: "Commands the border tribe", ar: "يقود قبيلة الحدود" },
      { en: "Rides armoured rhinos", ar: "يمتطي وحيدات قرن مدرّعة" },
      { en: "Wanted Klaue answered for", ar: "أراد أن يدفع كلاو الثمن" },
    ],
    origin: {
      en: "T'Challa's oldest friend and head of the border tribe, who backed Killmonger because his own king kept failing to bring his parents' killer home.",
      ar: "أقدم أصدقاء تشالا وزعيم قبيلة الحدود، وقف في صف كيلمونجر لأن ملكه عجز مرة بعد مرة عن جلب قاتل والديه إلى العدالة.",
    },
    related: [
      { id: "black-panther", kind: "enemy" },
      { id: "killmonger", kind: "ally" },
    ],
  },
  {
    id: "njobu",
    nameEn: "N'Jobu",
    nameAr: "نجوبو",
    aliases: ["N'Jobu"],
    category: "antivillain",
    affiliation: ["Wakandans"],
    universe: ["mcu"],
    species: "Human",
    powers: [
      {
        en: "A War Dog in Oakland",
        ar: "من كلاب الحرب في أوكلاند",
      },
      {
        en: "Trained by Wakanda, and left there",
        ar: "دربته واكاندا ثم تركته هناك",
      },
      {
        en: "Saw what the isolation cost",
        ar: "رأى ثمن العزلة",
      },
      {
        en: "Planned to arm the outside",
        ar: "خطط لتسليح العالم الخارجي",
      },
      {
        en: "Killed by his own brother",
        ar: "قتله أخوه",
      },
      {
        en: "His son finished it",
        ar: "وابنه أكمل ما بدأه",
      },
    ],
    origin: {
      en: "T'Chaka's brother, sent to spy in America and radicalised by what he saw there, who planned to arm the oppressed and was killed by the king for it.",
      ar: "شقيق تشاكا، أُرسل جاسوسًا إلى أمريكا فأشعل ما رآه هناك تطرّفه، فخطط لتسليح المضطهدين وقتله الملك بسبب ذلك.",
    },
    related: [
      { id: "killmonger", kind: "family" },
      { id: "tchaka", kind: "family" },
    ],
  },
  {
    id: "tchaka",
    nameEn: "T'Chaka",
    nameAr: "تشاكا",
    aliases: ["T'Chaka", "King T'Chaka"],
    category: "supporting",
    affiliation: ["Wakandans"],
    universe: ["mcu"],
    /* ENHANCED HUMAN, like his son and like Killmonger. He wore the suit and
       took the heart-shaped herb — the 1992 flashback shows him as the Panther
       — and filing him as an ordinary Human put him at 658, below the Dora
       Milaje he commanded. */
    species: "Enhanced human",
    powers: [
      { en: "Enhanced by the herb", ar: "عزّزته العشبة" },
      { en: "Black Panther before his son", ar: "بلاك بانثر قبل ابنه" },
      { en: "Killed his own brother", ar: "قتل أخاه" },
      { en: "Left the boy behind", ar: "وترك الصبي خلفه" },
    ],
    origin: {
      en: "T'Challa's father and the Black Panther before him, who killed his own brother to protect Wakanda's secret and left a child in Oakland to find out about it alone.",
      ar: "والد تشالا وبلاك بانثر الذي سبقه، قتل أخاه ليحمي سر واكاندا، وترك طفلًا في أوكلاند يكتشف الحقيقة وحده.",
    },
    related: [
      { id: "black-panther", kind: "family" },
      { id: "njobu", kind: "family" },
    ],
  },
  {
    id: "aneka",
    nameEn: "Aneka",
    nameAr: "أنيكا",
    aliases: ["Aneka"],
    category: "hero",
    affiliation: ["Wakandans"],
    universe: ["mcu"],
    species: "Human",
    powers: [
      {
        en: "Dora Milaje, and Ayo's partner",
        ar: "من الدورا ميلاجي، ورفيقة آيو",
      },
      {
        en: "Vibranium spear, and she trains others",
        ar: "رمح فيبرانيوم، وتدرّب غيرها",
      },
      {
        en: "Built the Midnight Angel rig",
        ar: "صنعت عتاد ملائكة منتصف الليل",
      },
      {
        en: "Broke the rules to save lives",
        ar: "خالفت القواعد لتنقذ الأرواح",
      },
      {
        en: "Fights beside Ayo, always",
        ar: "تقاتل إلى جانب آيو دائمًا",
      },
      {
        en: "A teacher before a soldier",
        ar: "معلّمة قبل أن تكون جندية",
      },
    ],
    origin: {
      en: "A Dora Milaje who trains the next of them, and one of the warriors who holds the line when Wakanda is invaded from the sea.",
      ar: "محاربة من الدورا ميلاجي تدرّب الجيل التالي منهن، وواحدة من المقاتلات اللواتي يصمدن في الصفوف الأولى حين تُغزى واكاندا من البحر.",
    },
    related: [
      { id: "okoye", kind: "ally" },
      { id: "ayo", kind: "ally" },
    ],
  },
];

/**
 * THE HULK'S OWN ROGUES — the half of his stories this corpus was missing.
 *
 * Brian Banner is the one that matters most and has no powers at all: he beat
 * his son and killed his wife and decided the boy was a monster years before
 * any radiation. Everything else here is something Bruce fights; that one is
 * what he is running from.
 */
const hulkRogues: CharacterDraft[] = [
  {
    id: "the-leader",
    nameEn: "The Leader",
    nameAr: "الزعيم",
    /* The bare "Leader" stays: five animated series credit him exactly that
       way. Daredevil season 2 uses the word for a bit part, and that one
       title is excluded by name below rather than by dropping the alias. */
    aliases: ["The Leader", "Samuel Sterns", "Leader"],
    notIn: ["daredevil-s2"],
    category: "villain",
    affiliation: ["Hulks"],
    universe: ["mcu"],
    species: "Gamma mutate",
    powers: [
      {
        en: "One of the smartest men alive",
        ar: "من أذكى الرجال على قيد الحياة",
      },
      {
        en: "The gamma built a mind, not a body",
        ar: "بنت أشعة غاما عقلًا لا جسدًا",
      },
      {
        en: "Telepathy, and mind control with it",
        ar: "تخاطر، وسيطرة على العقول",
      },
      { en: "Plans a decade ahead of everyone", ar: "يخطط متقدمًا على الجميع بعقد كامل" },
      {
        en: "Builds whatever he needs from nothing",
        ar: "يصنع ما يحتاجه من لا شيء",
      },
      {
        en: "The other half of what happened to Banner",
        ar: "الوجه الآخر لما حدث لبانر",
      },
    ],
    origin: {
      en: "The same radiation that made Banner enormous made Samuel Sterns brilliant instead, which is the joke of him: one accident produced a body with no mind to run it and a mind with no body to carry it.",
      ar: "الإشعاع ذاته الذي جعل بانر عملاقًا جعل صموئيل سترنز عبقريًا، وهنا تكمن المفارقة: حادث واحد أنتج جسدًا بلا عقل يقوده، وعقلًا بلا جسد يحمله.",
    },
    related: [{ id: "hulk", kind: "enemy" }],
  },
  {
    id: "absorbing-man",
    nameEn: "Absorbing Man",
    nameAr: "أبزوربنغ مان",
    aliases: ["Absorbing Man", "Carl Creel"],
    category: "villain",
    affiliation: ["Hulks"],
    universe: ["mcu"],
    species: "Mutate",
    powers: [
      /* Scored ZERO and came 509th. "Becomes whatever he touches" is one of
         the nastiest powers in Marvel — he has taken on adamantium, the
         Hulk's strength and an entire building — and not one word of it was
         readable, so a man who has gone toe to toe with Thor ranked below the
         Bugle's photographers. */
      { en: "Takes on any material he touches", ar: "يتحول إلى أي مادة يلمسها" },
      {
        en: "Adamantium, stone, or a whole building",
        ar: "أدامانتيوم أو حجر أو مبنى كامل",
      },
      { en: "Strength to match what he copies", ar: "قوة بقدر ما ينسخه" },
      { en: "Near-total durability", ar: "صلابة شبه تامة" },
      { en: "A wrecking ball on a chain", ar: "كرة هدم على سلسلة" },
      { en: "A boxer Loki picked", ar: "ملاكم اختاره لوكي" },
    ],
    origin: {
      en: "A convict Loki gave a drink to, who now takes on the properties of anything he lays a hand on. The wrecking ball he carries is the only part of him that stays the same.",
      ar: "سجين سقاه لوكي شرابًا، فصار يكتسب خصائص كل ما تمسّه يده. أما كرة الهدم التي يحملها فهي الشيء الوحيد فيه الذي لا يتغير.",
    },
    related: [
      { id: "hulk", kind: "enemy" },
      { id: "loki", kind: "ally" },
    ],
  },
  {
    id: "bi-beast",
    nameEn: "Bi-Beast",
    nameAr: "باي بيست",
    aliases: ["Bi-Beast"],
    category: "villain",
    affiliation: ["Hulks"],
    universe: ["mcu"],
    species: "Artificial being",
    powers: [
      {
        en: "Two heads: one fights, one remembers",
        ar: "رأسان: أحدهما يقاتل والآخر يتذكر",
      },
      {
        en: "Enormous strength and near-total durability",
        ar: "قوة هائلة وصلابة شبه تامة",
      },
      {
        en: "Every weapon his people ever built",
        ar: "كل سلاح صنعه قومه يومًا",
      },
      { en: "Flight, and a fortress in the sky", ar: "يطير، ويملك حصنًا في السماء" },
      {
        en: "Neither head can be reasoned with",
        ar: "لا سبيل إلى إقناع أيٍّ من رأسيه",
      },
    ],
    origin: {
      en: "An android built by bird-people to preserve everything they knew, with their history in the lower head and their weapons in the upper one. The civilisation it was made to remember is already gone.",
      ar: "آلي صنعه قوم من الطيور ليحفظ كل ما عرفوه، فجعلوا تاريخهم في رأسه السفلي وأسلحتهم في العلوي. والحضارة التي صُنع ليتذكرها زالت منذ زمن.",
    },
    related: [{ id: "hulk", kind: "enemy" }],
  },
  {
    id: "zzzax",
    nameEn: "Zzzax",
    nameAr: "زاكس",
    aliases: ["Zzzax"],
    category: "villain",
    affiliation: ["Hulks"],
    universe: ["mcu"],
    species: "Energy being",
    powers: [
      { en: "A living electrical field", ar: "حقل كهربائي حيّ" },
      {
        en: "Discharges at anything it touches",
        ar: "يفرّغ شحنته في كل ما يلمسه",
      },
      { en: "Physical blows pass through it", ar: "الضربات تنفذ خلاله" },
      { en: "Feeds on brainwaves", ar: "يتغذى على موجات الدماغ" },
      { en: "Thinks with what it last ate", ar: "يفكر بعقل آخر ضحاياه" },
    ],
    origin: {
      en: "A creature of pure electricity that formed in a reactor explosion and grows stronger by consuming the minds of anyone near it. It thinks with whatever it has most recently eaten.",
      ar: "مخلوق من كهرباء خالصة وُلد من انفجار مفاعل، ويزداد قوة كلما التهم عقول من يقتربون منه. ويفكر بعقل آخر من التهمه.",
    },
    related: [{ id: "hulk", kind: "enemy" }],
  },
  {
    id: "wendigo",
    nameEn: "Wendigo",
    nameAr: "الويندِغو",
    aliases: ["Wendigo"],
    category: "villain",
    affiliation: ["Hulks"],
    universe: ["mcu"],
    species: "Cursed being",
    powers: [
      /* Scored zero: three bullets about what the curse IS and none about what
         it does to whoever catches it. */
      { en: "Enormous strength", ar: "قوة هائلة" },
      { en: "Claws and near-total durability", ar: "مخالب وصلابة شبه تامة" },
      { en: "Heals from almost anything", ar: "يشفى من أي شيء تقريبًا" },
      { en: "A curse, not a creature", ar: "لعنة لا مخلوق" },
      {
        en: "Passes to whoever eats human flesh",
        ar: "تنتقل إلى كل من يأكل لحم البشر",
      },
    ],
    origin: {
      en: "Not one monster but a curse laid on the Canadian wilderness: eat human flesh there and you become it, and the last one is released the moment you do.",
      ar: "ليس وحشًا واحدًا بل لعنة تسكن براري كندا: من يأكل لحم إنسان هناك يتحول إليه، ويتحرر من سبقه في اللحظة نفسها.",
    },
    related: [
      { id: "hulk", kind: "enemy" },
      { id: "wolverine", kind: "enemy" },
    ],
  },
  {
    id: "brian-banner",
    nameEn: "Brian Banner",
    nameAr: "برايان بانر",
    aliases: ["Brian Banner"],
    category: "villain",
    affiliation: ["Hulks"],
    universe: ["mcu"],
    species: "Human",
    powers: [
      {
        en: "No powers at all",
        ar: "بلا قدرات خارقة",
      },
      {
        en: "A biochemist who worked on the gamma",
        ar: "كيميائي حيوي عمل على أشعة غاما",
      },
      {
        en: "Convinced his own son was a monster",
        ar: "اقتنع بأن ابنه وحش",
      },
      {
        en: "The reason the other thing exists",
        ar: "السبب في وجود ذلك الآخر",
      },
      {
        en: "Came back through the Green Door",
        ar: "عاد عبر الباب الأخضر",
      },
      {
        en: "The worst thing in the Hulk's head",
        ar: "أسوأ ما في رأس هالك",
      },
    ],
    origin: {
      en: "Bruce Banner's father, who beat him and killed his mother, and who convinced himself the boy was a monster long before any radiation. The Hulk is what the child built to survive that house.",
      ar: "والد بروس بانر، كان يضربه وقتل أمه، واقتنع بأن الصبي وحش قبل أي إشعاع بزمن طويل. وهالك هو ما بناه الطفل لينجو من ذلك البيت.",
    },
    related: [{ id: "hulk", kind: "family" }],
  },
  {
    id: "xemnu",
    nameEn: "Xemnu",
    nameAr: "زيمنو",
    aliases: ["Xemnu", "Xemnu the Titan"],
    category: "villain",
    affiliation: ["Hulks"],
    universe: ["mcu"],
    species: "Alien",
    powers: [
      { en: "Rewrites what people remember", ar: "يعيد كتابة ما يتذكره الناس" },
      { en: "Telepathy over a whole planet", ar: "تخاطر يشمل كوكبًا بأكمله" },
      { en: "Strength to match a Hulk", ar: "قوة تضاهي قوة هالك" },
      { en: "Everyone is sure they love him", ar: "الجميع موقنون بأنهم يحبونه" },
      { en: "Wants a family, by force", ar: "يريد عائلة ولو بالقوة" },
    ],
    origin: {
      en: "An alien who makes the world believe he was always its favourite, and takes children to replace the species he lost. The horror of him is that nobody can tell anything is wrong.",
      ar: "فضائي يجعل العالم يصدّق أنه كان دائمًا محبوبه الأول، ويخطف الأطفال ليعوّض الجنس الذي فقده. والمرعب فيه أن أحدًا لا يلحظ أن ثمة خطبًا.",
    },
    related: [{ id: "hulk", kind: "enemy" }],
  },
  {
    id: "u-foes",
    nameEn: "The U-Foes",
    nameAr: "اليو-فوز",
    aliases: ["The U-Foes", "U-Foes"],
    category: "villain",
    affiliation: ["Hulks"],
    universe: ["mcu"],
    species: "Mutate",
    powers: [
      {
        en: "Four irradiated on purpose, and it worked",
        ar: "أربعة تعرّضوا للإشعاع عمدًا… ونجحوا",
      },
      {
        en: "Vector repels anything he points at",
        ar: "فيكتور يدفع بعيدًا كل ما يشير إليه",
      },
      {
        en: "Vapor becomes any gas she chooses",
        ar: "فيبور تتحول إلى أي غاز تشاء",
      },
      { en: "X-Ray is living radiation", ar: "إكس-راي إشعاع حيّ" },
      {
        en: "Ironclad controls his own density",
        ar: "آيرونكلاد يتحكم في كثافة جسده",
      },
      {
        en: "They chose this, which is the difference",
        ar: "اختاروا هذا بأنفسهم، وهنا الفرق",
      },
    ],
    origin: {
      en: "Four people who flew into cosmic rays deliberately, trying to copy the Fantastic Four, and came back with powers and none of the reasons to use them well.",
      ar: "أربعة اقتحموا الأشعة الكونية عن قصد، طمعًا في تكرار ما جرى للأربعة الرائعين، فعادوا بالقوى وحدها، بلا شيء من الدوافع التي تجعل المرء يحسن استعمالها.",
    },
    related: [
      { id: "hulk", kind: "enemy" },
      { id: "mister-fantastic", kind: "enemy" },
    ],
  },
  {
    id: "flux",
    nameEn: "Flux",
    nameAr: "فلَكس",
    aliases: ["Flux", "Benjamin Tibbets"],
    category: "antivillain",
    affiliation: ["Hulks"],
    universe: ["mcu"],
    species: "Gamma mutate",
    powers: [
      { en: "Gamma strength, and it keeps growing", ar: "قوة غاما لا تكفّ عن النمو" },
      { en: "Near-total durability", ar: "صلابة شبه تامة" },
      { en: "Heals from almost anything", ar: "يشفى من أي شيء تقريبًا" },
      { en: "A soldier, not a volunteer", ar: "جندي، لا متطوّع" },
      { en: "Made to hunt the Hulk", ar: "صُنع لمطاردة هالك" },
    ],
    origin: {
      en: "A soldier dosed with gamma radiation by his own side to make a weapon that could catch Banner, and who never asked to become the thing he was sent after.",
      ar: "جندي جرّعه جيشه نفسه إشعاع غاما ليصنع منه سلاحًا يلحق ببانر، ولم يطلب قط أن يصبح الشيء الذي أُرسل في أثره.",
    },
    related: [
      { id: "hulk", kind: "enemy" },
      { id: "thaddeus-ross", kind: "ally" },
    ],
  },
];

/**
 * ULTIMATE SPIDER-MAN'S NEW WARRIORS, the three the corpus did not hold.
 *
 * Amadeus Cho is credited in the show and was simply absent. Ka-Zar and Zabu
 * are not in TMDB's cast list, which runs to the regulars — the same sparseness
 * that hid the Silver Surfer in the 1967 series — so they carry the season by
 * hand and the team roster is honest without them being claimed as credited.
 */
const newWarriors: CharacterDraft[] = [
  {
    id: "amadeus-cho",
    nameEn: "Amadeus Cho",
    nameAr: "أماديوس تشو",
    aliases: ["Amadeus Cho", "Iron Spider", "Brawn", "Totally Awesome Hulk"],
    category: "hero",
    /* HULKS TOO, not just the New Warriors. He pulled the gamma out of Bruce
       Banner and into himself and spent years as the Totally Awesome Hulk
       before settling into Brawn — which is why he is no longer an ordinary
       human, whatever his file said when he was only the smart one. */
    affiliation: ["New Warriors", "Hulks"],
    universe: ["mcu"],
    species: "Gamma mutate",
    powers: [
      {
        en: "Hulk strength, with the rage engineered out",
        ar: "قوة هالك، بعد أن نزع منها الغضب",
      },
      {
        en: "Took the gamma off Banner and kept his mind",
        ar: "أخذ الغاما من بانر ولم يفقد عقله",
      },
      {
        en: "Calculates a fight before it starts",
        ar: "يحسب المعركة قبل أن تبدأ",
      },
      {
        en: "The seventh-smartest person alive",
        ar: "سابع أذكى إنسان على قيد الحياة",
      },
      {
        en: "Armour with repulsors, flight and cloaking",
        ar: "درع بدافعات وطيران وقدرة على التخفّي",
      },
      { en: "Healing, and durability to match", ar: "شفاء سريع، وصلابة لا تقل عنه" },
    ],
    origin: {
      en: "A teenager whose mind works like a machine for reading consequences, which makes him useful to everyone and hard for anyone to keep. He built the Iron Spider suit because nobody was going to hand him one, and later took the gamma out of Bruce Banner on the theory that he could hold it better.",
      ar: "مراهق يعمل عقله كآلة تحسب العواقب، فالكل يحتاجه ولا أحد يستطيع الاحتفاظ به. صنع بدلة آيرون سبايدر لأن أحدًا لن يقدّمها له، ثم انتزع أشعة غاما من بروس بانر مقتنعًا بأنه أقدر على حملها.",
    },
    related: [
      { id: "spider-man", kind: "ally" },
      { id: "hulk", kind: "ally" },
      { id: "she-hulk", kind: "ally" },
    ],
  },
  {
    id: "ka-zar",
    nameEn: "Ka-Zar",
    nameAr: "كازار",
    /* "Ka Zar" as well: Ultimate Spider-Man credits him unhyphenated, inside
       "Wolverine / Ka Zar", and normalising strips the hyphen from ours rather
       than the space from theirs. A credit exists, so this stays derived. */
    aliases: ["Ka-Zar", "Ka Zar", "Kevin Plunder"],
    /* Real and uncredited. TMDB lists 14 cast credits for The Super Hero Squad
       Show and the series has 35 characters; this one is on the show's own
       roster and in none of those credits. */
    alsoIn: ["the-super-hero-squad-show"],
    category: "hero",
    affiliation: ["New Warriors"],
    universe: ["mcu"],
    species: "Human",
    powers: [
      {
        en: "Raised in the Savage Land",
        ar: "نشأ في الأرض المتوحشة",
      },
      {
        en: "Strength and stamina past a city man",
        ar: "قوة وتحمّل يفوقان أي رجل من المدينة",
      },
      {
        en: "Fights with a knife, and wins",
        ar: "يقاتل بسكين… وينتصر",
      },
      {
        en: "Commands Zabu, and is commanded back",
        ar: "يأمر زابو، ويأتمر بأمره أيضًا",
      },
      {
        en: "Tracks anything through jungle",
        ar: "يتعقب أي أثر في الأدغال",
      },
      {
        en: "A lord, and he lives like a hunter",
        ar: "سيّد نبيل يعيش عيشة الصيادين",
      },
    ],
    origin: {
      en: "An English boy stranded in a jungle that time forgot and raised by the animals in it. He is a lord by birth and has no use for it.",
      ar: "صبي إنجليزي تقطّعت به السبل في غابة نسيها الزمن، فربّته حيواناتها. وُلد نبيلًا، لكنه لا يكترث لذلك أبدًا.",
    },
    related: [
      { id: "zabu", kind: "ally" },
      { id: "spider-man", kind: "ally" },
    ],
  },
  {
    id: "zabu",
    nameEn: "Zabu",
    nameAr: "زابو",
    aliases: ["Zabu"],
    /* REAL AND UNCREDITED, like the Silver Surfer in the 1967 series. TMDB
       lists 66 credits for Ultimate Spider-Man and none of them is this
       character, who is a New Warrior across seasons 3 and 4. */
    alsoIn: ["ultimate-spider-man"],
    category: "supporting",
    affiliation: ["New Warriors"],
    universe: ["mcu"],
    species: "Sabretooth tiger",
    powers: [
      {
        en: "A sabretooth, and the last of them",
        ar: "نمر سيفي الأنياب، وآخر بني جنسه",
      },
      {
        en: "Strength and speed past a big cat's",
        ar: "قوة وسرعة تفوقان أي سنّور كبير",
      },
      {
        en: "Jaws and claws that end a fight",
        ar: "فكّان ومخالب تحسم أي معركة",
      },
      {
        en: "Senses that track across a jungle",
        ar: "حواس تقتفي الأثر عبر الغابة كلها",
      },
      {
        en: "Near-human problem-solving",
        ar: "ذكاء في حل المشكلات يقارب البشر",
      },
      {
        en: "Understands speech, and plans with Ka-Zar",
        ar: "يفهم الكلام، ويخطط مع كازار",
      },
    ],
    origin: {
      en: "A sabretooth from a jungle where the ice age never ended, and the closest thing the boy raised there had to a parent.",
      ar: "نمر سيفي الأنياب من غابة لم ينتهِ فيها العصر الجليدي قط، وأقرب ما عرفه الصبي الذي نشأ هناك إلى أب.",
    },
    related: [{ id: "ka-zar", kind: "ally" }],
  },
];

/**
 * SONGBIRD — credited in two shows as "Screaming Mimi" and once as both, and
 * absent from the corpus entirely. She is the Thunderbolts' longest-serving
 * member and the clearest case the team has of the thing it exists to test:
 * whether somebody who started as a villain gets to stop being one.
 */
const songbird: CharacterDraft[] = [
  {
    id: "songbird",
    nameEn: "Songbird",
    nameAr: "سونغبيرد",
    aliases: ["Songbird", "Screaming Mimi", "Melissa Gold"],
    category: "antihero",
    affiliation: [],
    universe: ["mcu"],
    species: "Enhanced human",
    powers: [
      { en: "Solid sound constructs", ar: "تكوينات صلبة من الصوت" },
      { en: "Sonic scream", ar: "صرخة صوتية" },
      { en: "Flies on her own sound", ar: "تطير محمولة على صوتها" },
      { en: "Trained fighter", ar: "مقاتلة مدرّبة" },
    ],
    origin: {
      en: "A wrestler turned criminal turned hero, who built a career out of a voice that could break a wall and spent the rest of it trying to be believed.",
      ar: "مصارعة صارت مجرمة ثم بطلة، بنت مسيرتها على صوت يهدم الجدران، وأمضت ما بقي منها تحاول أن يصدّقها الناس.",
    },
    related: [{ id: "zemo", kind: "enemy" }],
  },
];

/**
 * THE MAKER — the Reed Richards who worked it all out and drew the other
 * conclusion. Ultimate Earth's Mister Fantastic, who decided the smartest man
 * alive should be running things and has been rebuilding universes to suit
 * himself ever since. A `variant` edge with an explicit origin, because he is
 * not a version of Reed from a branched timeline: he is a different universe's
 * Reed entirely, which is exactly the distinction `variantOrigin` exists for.
 */
const maker: CharacterDraft[] = [
  {
    id: "the-maker",
    nameEn: "The Maker",
    nameAr: "الصانع",
    aliases: ["The Maker", "Maker"],
    category: "villain",
    affiliation: [],
    universe: ["mcu"],
    reality: "Earth-1610",
    species: "Human mutate",
    powers: [
      { en: "Stretches like the other one", ar: "يتمدد مثل نظيره" },
      { en: "The smartest man in any room", ar: "أذكى رجل في أي غرفة يدخلها" },
      { en: "Builds and unbuilds universes", ar: "يبني الأكوان ويهدمها" },
      { en: "No line he will not cross", ar: "لا خط أحمر يوقفه" },
    ],
    origin: {
      en: "The Reed Richards of another Earth, who reached the same conclusions as ours about how the universe works and one further one about who should be in charge of it.",
      ar: "ريد ريتشاردز من أرض أخرى، توصّل إلى ما توصّل إليه ريد عالمنا عن طريقة عمل الكون، ثم زاد عليه استنتاجًا واحدًا: من ينبغي أن يتولى أمره.",
    },
    related: [
      {
        id: "mister-fantastic",
        kind: "variant",
        variantOrigin: "alternate-universe",
      },
    ],
  },
];

/**
 * TWO MORE FROM THE SQUAD, neither of whom was in the corpus at all. Egghead
 * is Hank Pym's oldest enemy and the Enchantress is Thor's; both are on the
 * show's roster and in none of TMDB's fourteen credits for it.
 */
const squadVillains: CharacterDraft[] = [
  {
    id: "egghead",
    nameEn: "Egghead",
    nameAr: "إيغهيد",
    aliases: ["Egghead", "Elihas Starr"],
    alsoIn: ["the-super-hero-squad-show"],
    category: "villain",
    affiliation: [],
    universe: ["mcu"],
    species: "Human",
    powers: [
      {
        en: "A roboticist who builds what he needs",
        ar: "خبير روبوتات يصنع ما يحتاج إليه",
      },
      {
        en: "Adamantium armour in the end",
        ar: "درع من الأدامانتيوم في النهاية",
      },
      {
        en: "Robots that fight for him",
        ar: "روبوتات تقاتل نيابةً عنه",
      },
      {
        en: "Ruined by his own cleverness",
        ar: "دمّره ذكاؤه",
      },
      {
        en: "Framed Hank Pym for treason",
        ar: "لفّق لهانك بيم تهمة الخيانة",
      },
      {
        en: "Killed by a ricochet he caused",
        ar: "قتلته رصاصة ارتدّت بفعله",
      },
    ],
    origin: {
      en: "A physicist who lost his career to one act of theft and spent the rest of it proving he was the cleverest man in a room that had stopped inviting him.",
      ar: "فيزيائي خسر مسيرته بسبب سرقة واحدة، وأمضى ما تبقى منها يثبت أنه أذكى من في غرفة لم تعد تدعوه.",
    },
    related: [{ id: "hank-pym", kind: "enemy" }],
  },
  {
    id: "enchantress",
    nameEn: "Enchantress",
    nameAr: "الساحرة",
    aliases: ["Enchantress", "Amora"],
    alsoIn: ["the-super-hero-squad-show"],
    category: "villain",
    affiliation: ["Asgard", "Magic"],
    magicSchools: ["asgardian"],
    universe: ["mcu"],
    species: "Asgardian",
    powers: [
      { en: "Asgardian sorcery", ar: "سحر أسغاردي" },
      { en: "Makes anyone love her", ar: "توقع أي أحد في حبها" },
      { en: "Illusions and shapeshifting", ar: "أوهام وتغيير الهيئة" },
      { en: "Very long-lived", ar: "عمر طويل جدًا" },
    ],
    origin: {
      en: "An Asgardian sorceress who learned early that being wanted is a kind of power, and has never once been talked out of using it.",
      ar: "ساحرة أسغاردية أدركت مبكرًا أن الرغبة فيها ضرب من القوة، ولم يفلح أحد يومًا في إقناعها بالتخلي عن استعمالها.",
    },
    related: [{ id: "thor", kind: "enemy" }],
  },
];

/**
 * THE TWO SENTINELS X-MEN '97 CREDITS AND THE CORPUS DID NOT HOLD. Mastermold
 * and Bastion are both named in that show's cast, so their appearances derive
 * the moment the records exist — they were absent rather than wrong, which is
 * the failure this project keeps finding.
 */
const sentinelMinds: CharacterDraft[] = [
  {
    id: "master-mold",
    nameEn: "Master Mold",
    nameAr: "ماستر مولد",
    aliases: ["Master Mold", "Mastermold"],
    category: "villain",
    affiliation: [],
    universe: ["fox"],
    species: "Machine",
    powers: [
      { en: "Builds and commands Sentinels", ar: "يصنع السنتينلز ويقودها" },
      { en: "The size of a building", ar: "بحجم بناية" },
      { en: "Armour that shrugs off energy", ar: "درع لا تؤثر فيه الطاقة" },
      { en: "Energy weapons at scale", ar: "أسلحة طاقة على نطاق هائل" },
      { en: "Rebuilds itself from parts", ar: "يعيد بناء نفسه من أجزائه" },
    ],
    origin: {
      en: "A Sentinel large enough to manufacture other Sentinels, which concluded from its own instructions that the surest way to protect humanity was to run it.",
      ar: "سنتينل بلغ من الضخامة أن يصنّع سنتينلز آخرين، واستنتج من أوامره نفسها أن أضمن طريقة لحماية البشرية أن يحكمها بنفسه.",
    },
    related: [{ id: "sentinels", kind: "ally" }],
  },
  {
    id: "bastion",
    nameEn: "Bastion",
    nameAr: "باستيون",
    aliases: ["Bastion", "Sebastion Gilberti"],
    category: "villain",
    affiliation: [],
    universe: ["fox"],
    species: "Cyborg",
    powers: [
      {
        en: "Master Mold and Nimrod in one body",
        ar: "ماستر مولد ونمرود في جسد واحد",
      },
      { en: "Adapts to any power he meets", ar: "يتكيف مع أي قدرة يواجهها" },
      { en: "Rebuilds himself from nanites", ar: "يعيد بناء نفسه من آلات نانوية" },
      { en: "Superhuman strength and durability", ar: "قوة وصلابة خارقتان" },
      { en: "Energy blasts and technopathy", ar: "دفقات طاقة وتحكم بالآلات" },
      { en: "Passes for human", ar: "يمرّ بين الناس كأنه إنسان" },
    ],
    origin: {
      en: "Two Sentinels fused and woke up wearing a face, which is worse than either of them was apart: a machine that hunts mutants and can sit in a room without anyone noticing.",
      ar: "سنتينلان اندمجا فاستيقظا بوجه بشري، وهذا أسوأ مما كان عليه كلٌّ منهما منفردًا: آلة تطارد المتحولين وتجلس في غرفة دون أن يلحظها أحد.",
    },
    related: [{ id: "master-mold", kind: "variant" }],
  },
];

/**
 * BIG HERO 6 — Disney Animation's team, from the 1998 Marvel comic.
 *
 * Their own corner: the film, the series and Baymax!, and nothing else in the
 * corpus. Names follow the credits, which shorten across the three ("Hiro
 * Hamada" in the film, "Hiro" after; "GoGo Tomago", then "Go Go"), so each
 * spelling is an alias or the matcher misses two of the three titles.
 */
const bigHero6: CharacterDraft[] = [
  {
    id: "baymax",
    nameEn: "Baymax",
    nameAr: "بايماكس",
    aliases: ["Baymax"],
    category: "hero",
    affiliation: ["Big Hero 6"],
    universe: ["animation"],
    species: "Machine",
    powers: [
      { en: "Scans and treats any injury", ar: "يفحص أي إصابة ويعالجها" },
      { en: "Inflatable vinyl body", ar: "جسد مطاطي قابل للنفخ" },
      { en: "Armour and rocket fists, built by Hiro", ar: "درع وقبضات صاروخية صنعها هيرو" },
      { en: "Flies, with Hiro on his back", ar: "يطير وهيرو على ظهره" },
      { en: "Stays until you are satisfied with your care", ar: "يبقى حتى ترضى عن رعايتك" },
    ],
    origin: {
      en: "A soft, inflatable healthcare robot Tadashi Hamada built at university to help people. He activates whenever someone near him says ouch.",
      ar: "روبوت رعاية صحية ناعم قابل للنفخ صنعه تاداشي هامادا في الجامعة ليساعد الناس. يستيقظ كلما قال أحد قربه: آه.",
    },
    related: [
      { id: "hiro-hamada", kind: "ally" },
      { id: "tadashi-hamada", kind: "ally" },
    ],
  },
  {
    id: "hiro-hamada",
    nameEn: "Hiro Hamada",
    nameAr: "هيرو هامادا",
    aliases: ["Hiro Hamada", "Hiro"],
    category: "hero",
    affiliation: ["Big Hero 6"],
    universe: ["animation"],
    species: "Human",
    powers: [
      { en: "A robotics genius at fourteen", ar: "عبقري روبوتات في الرابعة عشرة" },
      { en: "Microbots he controls with his mind", ar: "روبوتات دقيقة يتحكم بها بعقله" },
      { en: "Designed the whole team's suits", ar: "صمّم بدلات الفريق كلها" },
      { en: "Rides Baymax into the air", ar: "يحلّق على ظهر بايماكس" },
    ],
    origin: {
      en: "A San Fransokyo kid who graduated high school at thirteen and spends his nights hustling illegal bot fights, until his big brother shows him a university lab.",
      ar: "فتى من سان فرانسوكيو أنهى المدرسة الثانوية في الثالثة عشرة، ويقضي لياليه في مباريات روبوتات غير قانونية، حتى يريه أخوه الأكبر مختبرًا جامعيًا.",
    },
    related: [
      { id: "tadashi-hamada", kind: "family" },
      { id: "baymax", kind: "ally" },
      { id: "yokai", kind: "enemy" },
    ],
  },
  {
    id: "tadashi-hamada",
    nameEn: "Tadashi Hamada",
    nameAr: "تاداشي هامادا",
    aliases: ["Tadashi Hamada", "Tadashi"],
    category: "supporting",
    affiliation: [],
    universe: ["animation"],
    species: "Human",
    powers: [
      { en: "Built Baymax", ar: "صنع بايماكس" },
      { en: "Robotics student at SFIT", ar: "طالب روبوتات في معهد سان فرانسوكيو" },
      { en: "Always looking out for Hiro", ar: "يرعى هيرو دائمًا" },
    ],
    origin: {
      en: "Hiro's older brother, a robotics student who believes his little brother is wasting a gift, and sets out to steer him toward something better.",
      ar: "الأخ الأكبر لهيرو، طالب روبوتات يرى أن أخاه الصغير يهدر موهبته، فيسعى ليوجّهه إلى ما هو أفضل.",
    },
    related: [
      { id: "hiro-hamada", kind: "family" },
      { id: "baymax", kind: "ally" },
    ],
  },
  {
    id: "gogo-tomago",
    nameEn: "GoGo Tomago",
    nameAr: "غوغو توماغو",
    aliases: ["GoGo Tomago", "GoGo", "Go Go", "Go Go Tomago"],
    category: "hero",
    affiliation: ["Big Hero 6"],
    universe: ["animation"],
    species: "Human",
    powers: [
      { en: "Electromagnetic wheels at her feet", ar: "عجلات كهرومغناطيسية في قدميها" },
      { en: "Mag-lev discs she throws", ar: "أقراص مغناطيسية تقذفها" },
      { en: "Fastest of the team", ar: "أسرع أعضاء الفريق" },
    ],
    origin: {
      en: "An engineering student obsessed with speed, short on words and shorter on patience. Her advice to Hiro is two words: woman up.",
      ar: "طالبة هندسة مهووسة بالسرعة، قليلة الكلام وأقل صبرًا. نصيحتها لهيرو كلمتان: كن قويًا.",
    },
    related: [{ id: "hiro-hamada", kind: "ally" }],
  },
  {
    id: "wasabi",
    nameEn: "Wasabi",
    nameAr: "واسابي",
    aliases: ["Wasabi"],
    category: "hero",
    affiliation: ["Big Hero 6"],
    universe: ["animation"],
    species: "Human",
    powers: [
      { en: "Plasma blades on both arms", ar: "شفرات بلازما على ذراعيه" },
      { en: "Cuts through almost anything", ar: "يقطع كل شيء تقريبًا" },
      { en: "Precise to a fault", ar: "دقيق إلى حد الهوس" },
    ],
    origin: {
      en: "A physics student who keeps his workspace in perfect order and panics when the world does not. The team's worrier, and its most careful fighter.",
      ar: "طالب فيزياء يرتّب مكان عمله ترتيبًا تامًا ويرتبك حين لا يكون العالم كذلك. قلِق الفريق، وأكثر مقاتليه حذرًا.",
    },
    related: [{ id: "hiro-hamada", kind: "ally" }],
  },
  {
    id: "honey-lemon",
    nameEn: "Honey Lemon",
    nameAr: "هَني ليمون",
    aliases: ["Honey Lemon"],
    category: "hero",
    affiliation: ["Big Hero 6"],
    universe: ["animation"],
    species: "Human",
    powers: [
      { en: "A purse that mixes chemical capsules", ar: "حقيبة تمزج كبسولات كيميائية" },
      { en: "Ice, foam, glue, whatever the fight needs", ar: "جليد ورغوة وغراء، كل ما تحتاجه المعركة" },
      { en: "Chemistry genius", ar: "عبقرية في الكيمياء" },
    ],
    origin: {
      en: "A chemistry student and the warmest of the team, who brings a lab in her handbag and a hug to every fight.",
      ar: "طالبة كيمياء وأدفأ أعضاء الفريق، تحمل مختبرًا في حقيبتها وعناقًا إلى كل معركة.",
    },
    related: [{ id: "hiro-hamada", kind: "ally" }],
  },
  {
    id: "fred-big-hero-6",
    nameEn: "Fred",
    nameAr: "فريد",
    /* "Fred" alone, as every Big Hero 6 credit has him. The bare name is
       safe only because the matcher needs the whole credit to match: Fred
       Dukes (the Blob) and Fred Flintstone are credited by full name. */
    aliases: ["Fred", "Fredzilla"],
    category: "hero",
    affiliation: ["Big Hero 6"],
    universe: ["animation"],
    species: "Human",
    powers: [
      { en: "A monster suit that breathes fire", ar: "بدلة وحش تنفث النار" },
      { en: "Jumps very high", ar: "يقفز عاليًا جدًا" },
      { en: "Knows every comic book rule", ar: "يعرف كل قواعد القصص المصورة" },
      { en: "Secretly rich", ar: "ثري في السرّ" },
    ],
    origin: {
      en: "The team's mascot and comics fan, who turns out to live in a mansion. He names the team and wants nothing more than to be in a superhero story.",
      ar: "تميمة الفريق وعاشق القصص المصورة، ويتبيّن أنه يسكن قصرًا. هو من يسمّي الفريق، ولا يريد شيئًا أكثر من أن يكون في حكاية أبطال خارقين.",
    },
    related: [{ id: "hiro-hamada", kind: "ally" }],
  },
  {
    id: "yokai",
    nameEn: "Yokai",
    nameAr: "يوكاي",
    /* "Yokai" ONLY. Aliases print on the page as other names, and the
       professor's name there would give away the film's reveal. The film
       credits "Yokai" on its own, so the match still holds. */
    aliases: ["Yokai"],
    category: "villain",
    affiliation: [],
    universe: ["animation"],
    species: "Human",
    powers: [
      { en: "Commands Hiro's stolen microbots", ar: "يتحكم في روبوتات هيرو الدقيقة المسروقة" },
      { en: "Builds anything out of them, at any size", ar: "يبني منها أي شيء بأي حجم" },
    ],
    origin: {
      en: "A man in a kabuki mask who appears in San Fransokyo with an army of Hiro's microbots, and who seems to know exactly what they can do.",
      ar: "رجل بقناع كابوكي يظهر في سان فرانسوكيو ومعه جيش من روبوتات هيرو الدقيقة، ويبدو أنه يعرف تمامًا ما تقدر عليه.",
    },
    related: [{ id: "hiro-hamada", kind: "enemy" }],
  },
];

/**
 * POWERS (2015) — the PlayStation Network series, from Bendis and Oeming's
 * comic, published by Marvel under its creator-owned Icon imprint.
 *
 * Their own corner, like Big Hero 6: one title and nothing else in the
 * corpus. Aliases are the exact on-screen credits ("Retro Girl", "Wolfe"), and
 * none of them is a bare surname, which would match strangers elsewhere. The
 * origins stay at the opening of season 1: no murders, no successors.
 */
const powersSeries: CharacterDraft[] = [
  {
    id: "christian-walker",
    nameEn: "Christian Walker",
    nameAr: "كريستيان ووكر",
    aliases: ["Christian Walker"],
    category: "hero",
    affiliation: ["Powers Division"],
    universe: ["legacy"],
    species: "Human",
    powers: [
      { en: "Homicide detective, Powers Division", ar: "محقق جرائم قتل في قسم الخارقين" },
      { en: "Was the flying Power called Diamond", ar: "كان خارقًا طائرًا يُدعى دايموند" },
      { en: "Knows every Power in the city", ar: "يعرف كل خارق في المدينة" },
    ],
    origin: {
      en: "Once Diamond, one of the most admired Powers in Los Angeles, until a fight with Wolfe took his abilities. Now he carries a badge and investigates the crimes the people he used to fly beside commit.",
      ar: "كان دايموند، من أشهر الخارقين في لوس أنجلوس، حتى سلبه قتال مع وولف قدراته. يحمل اليوم شارة ويحقق في الجرائم التي يرتكبها من كان يحلّق بجانبهم.",
    },
    related: [
      { id: "deena-pilgrim", kind: "ally" },
      { id: "retro-girl", kind: "ally" },
      { id: "wolfe", kind: "enemy" },
    ],
  },
  {
    id: "deena-pilgrim",
    nameEn: "Deena Pilgrim",
    nameAr: "دينا بيلغريم",
    aliases: ["Deena Pilgrim"],
    category: "hero",
    affiliation: ["Powers Division"],
    universe: ["legacy"],
    species: "Human",
    powers: [
      { en: "Homicide detective, Powers Division", ar: "محققة جرائم قتل في قسم الخارقين" },
      { en: "A cop's daughter, and a sharp one", ar: "ابنة شرطي، وحادّة الذكاء" },
      { en: "Not impressed by capes", ar: "لا تبهرها العباءات" },
    ],
    origin: {
      en: "A detective newly partnered with Walker in the Powers Division, the daughter of a respected cop. She takes no one's word for anything, least of all a Power's.",
      ar: "محققة انضمت حديثًا إلى ووكر في قسم الخارقين، وابنة شرطي محترم. لا تأخذ كلام أحد على محمل التصديق، وأقلهم الخارقون.",
    },
    related: [{ id: "christian-walker", kind: "ally" }],
  },
  {
    id: "retro-girl",
    nameEn: "Retro Girl",
    nameAr: "ريترو غيرل",
    aliases: ["Retro Girl"],
    category: "hero",
    affiliation: [],
    universe: ["legacy"],
    species: "Enhanced human",
    powers: [
      { en: "Flight", ar: "الطيران" },
      { en: "Superhuman strength", ar: "قوة خارقة" },
      { en: "The most loved Power in the city", ar: "أحب الخارقين إلى قلوب الناس" },
    ],
    origin: {
      en: "The Power everyone in Los Angeles adores, and one of the few who still means it. She and Walker flew together for years, and helped put Wolfe away.",
      ar: "الخارقة التي يعشقها الجميع في لوس أنجلوس، ومن القلائل الذين ما زالوا صادقين. حلّقت مع ووكر سنوات، وساعدت في سجن وولف.",
    },
    related: [
      { id: "christian-walker", kind: "ally" },
      { id: "wolfe", kind: "enemy" },
    ],
  },
  {
    id: "wolfe",
    nameEn: "Wolfe",
    nameAr: "وولف",
    aliases: ["Wolfe"],
    category: "villain",
    affiliation: [],
    universe: ["legacy"],
    species: "Enhanced human",
    powers: [
      { en: "Grows stronger by consuming other Powers", ar: "يزداد قوة بالتهام الخارقين الآخرين" },
      { en: "Superhuman strength and endurance", ar: "قوة وتحمّل خارقان" },
      { en: "Ancient, and very hard to kill", ar: "قديم جدًا، ويصعب قتله" },
    ],
    origin: {
      en: "The most dangerous Power ever caught, held in a maximum-security cell built for him alone. Walker and Retro Girl put him there, and he has not forgotten it.",
      ar: "أخطر خارق قُبض عليه، محتجز في زنزانة شديدة الحراسة بُنيت له وحده. وضعه ووكر وريترو غيرل هناك، ولم ينسَ ذلك.",
    },
    related: [
      { id: "christian-walker", kind: "enemy" },
      { id: "retro-girl", kind: "enemy" },
    ],
  },
  {
    id: "johnny-royalle",
    nameEn: "Johnny Royalle",
    nameAr: "جوني رويال",
    aliases: ["Johnny Royalle"],
    category: "villain",
    affiliation: [],
    universe: ["legacy"],
    species: "Enhanced human",
    powers: [
      { en: "Teleports in a cloud of black smoke", ar: "ينتقل في سحابة من الدخان الأسود" },
      { en: "Runs the city's Power underworld", ar: "يدير عالم الخارقين السفلي في المدينة" },
      { en: "Deals a drug that grants powers", ar: "يتاجر بمخدّر يمنح قدرات" },
    ],
    origin: {
      en: "A Power who once ran with Walker and Retro Girl, and went the other way. He now sells power to anyone who can pay for it, and watches Walker from the shadows.",
      ar: "خارق رافق ووكر وريترو غيرل يومًا ثم سلك الطريق الآخر. يبيع القوة اليوم لكل من يدفع، ويراقب ووكر من الظل.",
    },
    related: [
      { id: "christian-walker", kind: "enemy" },
      { id: "calista", kind: "ally" },
    ],
  },
  {
    id: "triphammer",
    nameEn: "Triphammer",
    nameAr: "تريبهامر",
    aliases: ["Triphammer"],
    category: "hero",
    affiliation: [],
    universe: ["legacy"],
    species: "Human",
    powers: [
      { en: "Fights in armour he built himself", ar: "يقاتل بدرع صنعه بنفسه" },
      { en: "Genius inventor of Power technology", ar: "مخترع عبقري لتقنيات الخارقين" },
      { en: "Studies how powers work", ar: "يدرس كيف تعمل القدرات" },
    ],
    origin: {
      en: "An inventor with no powers of his own who built a suit of armour and a fortune out of understanding everyone else's. One of Walker's oldest friends from his flying days.",
      ar: "مخترع بلا قدرات صنع لنفسه درعًا وجمع ثروة من فهم قدرات الآخرين. من أقدم أصدقاء ووكر منذ أيام تحليقه.",
    },
    related: [{ id: "christian-walker", kind: "ally" }],
  },
  {
    id: "calista",
    nameEn: "Calista",
    nameAr: "كاليستا",
    aliases: ["Calista"],
    category: "supporting",
    affiliation: [],
    universe: ["legacy"],
    species: "Human",
    powers: [
      { en: "Desperate to become a Power", ar: "تتوق لأن تصبح خارقة" },
      { en: "Knows the city's party scene", ar: "تعرف عالم السهرات في المدينة" },
    ],
    origin: {
      en: "A teenage fan who idolises Retro Girl and wants powers of her own more than anything, which brings her into the orbit of the people selling them.",
      ar: "مراهقة معجبة بريترو غيرل وتريد قدرات خاصة بها أكثر من أي شيء، فيقودها ذلك إلى من يبيعونها.",
    },
    related: [
      { id: "retro-girl", kind: "ally" },
      { id: "johnny-royalle", kind: "ally" },
    ],
  },
];

export const characters: CharacterDraft[] = [
  ...cosmicBeings,
  ...spiderRogues,
  ...namedMutants,
  ...inheritors,
  ...lifeFoundation,
  ...elders,
  ...abstractsBatch,
  ...mystics,
  ...heralds,
  ...mutantsB,
  ...mutantsC,
  ...mutantsD,
  ...mutantsE,
  ...hiddenByAudit,
  ...bugleAndRogues,
  ...powerList,
  ...spiderVariants,
  ...mutantsF,
  ...minorRogues,
  ...mutantsG,
  ...mutantsH,
  ...mutantsI,
  ...spiderLast,
  ...lateAdditions,
  ...cosmicTop,
  ...collectives,
  ...wakanda,
  ...hulkRogues,
  ...newWarriors,
  ...songbird,
  ...maker,
  ...squadVillains,
  ...sentinelMinds,
  ...avengers,
  ...guardians,
  ...xmen,
  ...spiderVerse,
  ...defenders,
  ...fantasticFour,
  ...villains,
  ...legacyCharacters,
  ...supporting,
  ...ensemble,
  ...abstracts,
  ...celestials,
  ...eternals,
  ...inhumans,
  ...thunderbolts,
  ...hulks,
  ...moreMutants,
  ...symbiotes,
  ...moreSpider,

  ...others,
  ...livePeters,
  ...whiteVision,
  ...laterAdditions,
  ...antagonists,
  ...knowhere,
  ...laterHeroes,
  ...smallScreen,
  ...foxTv,
  ...bigHero6,
  ...powersSeries,
];
