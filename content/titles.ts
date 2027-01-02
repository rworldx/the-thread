import { z } from "zod";
import { TitleSource } from "./schema";

/**
 * THE CORPUS.
 *
 * Migrated 1:1 from the source document — ONE NODE PER LINE. Where the source
 * lists seasons separately (Loki season 1, Loki season 2) they are separate
 * nodes, because they sit at different points in the order. Where it lists a
 * range ("Agents of S.H.I.E.L.D. season 1 – season 7") it is one node covering
 * seasons 1–7, because nobody navigates that show by season.
 *
 * `releaseDate` carries only the year the source gave. `scripts/sync-tmdb.ts`
 * upgrades every one to a full ISO date and fills `runtimeMin`, `tmdbId`,
 * `posterPath`, `posterTint`, and a seed `spoilerSafe`. Until it runs, the
 * `Title` gate in schema.ts refuses to build. That is deliberate.
 *
 * The four `(((...)))` markers in the source are encoded as cross-universe
 * `requires` edges plus an `editorNote`. They are the only four editor's notes
 * in the corpus, and `lib/validate.ts` rule B11 keeps it that way.
 */

type Draft = z.input<typeof TitleSource>;

// ---------------------------------------------------------------------------
// Marvel Cinematic Universe — The Infinity Saga
// ---------------------------------------------------------------------------

const phase1: Draft[] = [
  {
    id: "iron-man",
    titleEn: "Iron Man",
    titleAr: "الرجل الحديدي",
    type: "film",
    universe: "mcu",
    saga: "infinity",
    phase: 1,
    releaseDate: "2008",
    storyYear: 2010,
    essential: true,
    context: {
      ar: "يقع المهندس الملياردير توني ستارك أسيرًا في كهف بأفغانستان، فيصنع لنفسه بدلة مدرّعة فريدة مزوّدة بالسلاح ليحارب بها الشر.",
    },
  },
  {
    id: "the-incredible-hulk",
    titleEn: "The Incredible Hulk",
    titleAr: "هالك المذهل",
    type: "film",
    universe: "mcu",
    saga: "infinity",
    phase: 1,
    releaseDate: "2008",
    storyYear: 2011,
    optional: true,
    context: {
      ar: "يجوب العالِم بروس بانر الأرض بحثًا عن ترياق لقوة الغضب الجامحة التي تسكنه: هالك. لكن قادة عسكريين يحلمون باستغلال قوته يجبرونه على العودة إلى المدن، فيجد نفسه وجهًا لوجه أمام عدو جديد قاتل.",
    },
  },
  {
    id: "iron-man-2",
    titleEn: "Iron Man 2",
    titleAr: "الرجل الحديدي 2",
    type: "film",
    universe: "mcu",
    saga: "infinity",
    phase: 1,
    releaseDate: "2010",
    // Hand-picked short path (see `essentials` in content/schema.ts).
    essentials: [
      "iron-man",
    ],
    storyYear: 2011,
    essential: true,
    requires: ["iron-man"],
    context: {
      ar: "بعدما عرف العالم أن المخترع الملياردير توني ستارك هو نفسه البطل المدرّع الرجل الحديدي، تضغط عليه الحكومة والصحافة والرأي العام ليسلّم تقنيته للجيش. يرفض ستارك التخلي عن اختراعه، فيمضي ومعه بيبر بوتس وجيمس «رودي» رودز ليعقد تحالفات جديدة… ويواجه أعداء أقوياء.",
    },
  },
  {
    id: "thor",
    titleEn: "Thor",
    titleAr: "ثور",
    type: "film",
    universe: "mcu",
    saga: "infinity",
    phase: 1,
    releaseDate: "2011",
    // Hand-picked short path (see `essentials` in content/schema.ts).
    essentials: [
      "iron-man",
      "iron-man-2",
    ],
    storyYear: 2011,
    essential: true,
    context: {
      ar: "يتحدى ثور، الإله المحارب القوي والمغرور، إرادة أبيه أودين، فيُشعل بتهوّره حربًا قديمة من جديد. عقابًا له يُنفى إلى الأرض ليعيش بين البشر، وهناك يتعلّم ما يعنيه أن يكون بطلًا حقيقيًا حين يرسل أخطر أشرار عالمه أحلك قوى أسغارد لغزو الأرض.",
    },
  },
  {
    id: "captain-america-the-first-avenger",
    titleEn: "Captain America: The First Avenger",
    titleAr: "كابتن أمريكا: المنتقم الأول",
    type: "film",
    universe: "mcu",
    saga: "infinity",
    phase: 1,
    releaseDate: "2011",
    // Hand-picked short path (see `essentials` in content/schema.ts).
    essentials: [
      "iron-man-2",
      "thor",
    ],
    storyYear: 1943,
    essential: true,
    context: {
      ar: "في أثناء الحرب العالمية الثانية، يتحوّل ستيف روجرز، الشاب العليل القادم من بروكلين، إلى الجندي الخارق كابتن أمريكا ليخدم المجهود الحربي. وعليه أن يوقف الجمجمة الحمراء، رئيس التسليح القاسي لدى أدولف هتلر وزعيم منظمة تسعى إلى السيطرة على العالم بجهاز غامض ذي قوة لا حدود لها.",
    },
  },
  {
    id: "the-avengers",
    titleEn: "The Avengers",
    titleAr: "المنتقمون",
    type: "film",
    universe: "mcu",
    saga: "infinity",
    phase: 1,
    releaseDate: "2012",
    // Hand-picked short path (see `essentials` in content/schema.ts).
    essentials: [
      "iron-man",
      "the-incredible-hulk",
      "thor",
      "captain-america-the-first-avenger",
    ],
    storyYear: 2012,
    essential: true,
    requires: [
      "iron-man",
      "iron-man-2",
      "thor",
      "captain-america-the-first-avenger",
    ],
    // Hulk is skippable per the source, so it stays a soft edge — otherwise it
    // would drag a non-essential title onto the spine and trip rule B10.
    enriches: ["the-incredible-hulk"],
    context: {
      ar: "حين يظهر عدو لم يحسب له أحد حسابًا ويهدد أمن العالم وسلامته، يحتاج نيك فيوري، مدير وكالة حفظ السلام الدولية المعروفة باسم شيلد، إلى فريق يعيد العالم من حافة الكارثة. وهكذا تنطلق حملة تجنيد جريئة تجوب أرجاء الأرض!",
    },
  },
];

const phase2: Draft[] = [
  {
    id: "iron-man-3",
    titleEn: "Iron Man 3",
    titleAr: "الرجل الحديدي 3",
    type: "film",
    universe: "mcu",
    saga: "infinity",
    phase: 2,
    releaseDate: "2013",
    // Hand-picked short path (see `essentials` in content/schema.ts).
    essentials: [
      "iron-man",
      "iron-man-2",
      "the-avengers",
    ],
    storyYear: 2012,
    essential: true,
    requires: ["iron-man-2", "the-avengers"],
    context: {
      ar: "حين يُمزّق إرهابي رهيب يُدعى الماندرين عالمَ توني ستارك، يبدأ رحلة طويلة ليعيد بناء نفسه ويثأر لما حدث.",
    },
  },
  {
    id: "thor-the-dark-world",
    titleEn: "Thor: The Dark World",
    titleAr: "ثور: العالم المظلم",
    type: "film",
    universe: "mcu",
    saga: "infinity",
    phase: 2,
    releaseDate: "2013",
    // Hand-picked short path (see `essentials` in content/schema.ts).
    essentials: [
      "thor",
      "the-avengers",
    ],
    storyYear: 2013,
    essential: true,
    requires: ["thor", "the-avengers"],
    context: {
      ar: "يقاتل ثور ليعيد النظام إلى أرجاء الكون… لكن عرقًا قديمًا يقوده ماليكيث المتعطش للانتقام يعود ليغرق الكون في الظلام من جديد. وأمام عدو لا يقوى عليه حتى أودين وأسغارد، يخوض ثور أخطر رحلاته وأكثرها مساسًا به، رحلة تجمعه مجددًا بجين فوستر وتضطره إلى التضحية بكل شيء لإنقاذنا جميعًا.",
    },
  },
  {
    id: "captain-america-the-winter-soldier",
    titleEn: "Captain America: The Winter Soldier",
    titleAr: "كابتن أمريكا: جندي الشتاء",
    type: "film",
    universe: "mcu",
    saga: "infinity",
    phase: 2,
    releaseDate: "2014",
    // Hand-picked short path (see `essentials` in content/schema.ts).
    essentials: [
      "captain-america-the-first-avenger",
      "the-avengers",
    ],
    storyYear: 2014,
    essential: true,
    requires: ["captain-america-the-first-avenger", "the-avengers"],
    context: {
      ar: "بعد الأحداث المدمرة في نيويورك مع المنتقمين، يعيش ستيف روجرز، أي كابتن أمريكا، حياة هادئة في واشنطن محاولًا التأقلم مع العالم الحديث. لكن حين يتعرض زميل له في شيلد لهجوم، يتورط ستيف في شبكة من المكائد تهدد العالم كله. يتحالف مع الأرملة السوداء ليكشف مؤامرة تتسع يومًا بعد يوم، بينما يصدّ قتلة محترفين أُرسلوا لإسكاته عند كل منعطف. ومع انكشاف المخطط بأكمله، يستعين الاثنان بحليف جديد هو فالكون، لكنهما سرعان ما يواجهان عدوًا رهيبًا لم يتوقعاه: جندي الشتاء.",
    },
  },
  {
    id: "guardians-of-the-galaxy",
    titleEn: "Guardians of the Galaxy",
    titleAr: "حراس المجرة",
    type: "film",
    universe: "mcu",
    saga: "infinity",
    phase: 2,
    releaseDate: "2014",
    // Hand-picked short path (see `essentials` in content/schema.ts).
    essentials: [
      "the-avengers",
      "thor-the-dark-world",
    ],
    storyYear: 2014,
    essential: true,
    context: {
      ar: "على بُعد سنوات ضوئية من الأرض، وبعد 26 عامًا من اختطافه، يصبح بيتر كويل الهدف الأول لمطاردة شرسة إثر عثوره على كرة يسعى إليها رونان المُتّهِم.",
    },
  },
  {
    id: "avengers-age-of-ultron",
    titleEn: "Avengers: Age of Ultron",
    titleAr: "المنتقمون: عصر ألترون",
    type: "film",
    universe: "mcu",
    saga: "infinity",
    phase: 2,
    releaseDate: "2015",
    // Hand-picked short path (see `essentials` in content/schema.ts).
    essentials: [
      "the-avengers",
      "iron-man-3",
      "thor-the-dark-world",
      "captain-america-the-winter-soldier",
    ],
    storyYear: 2015,
    essential: true,
    requires: [
      "the-avengers",
      "iron-man-3",
      "thor-the-dark-world",
      "captain-america-the-winter-soldier",
    ],
    context: {
      ar: "يحاول توني ستارك إحياء برنامج متوقف لحفظ السلام، فتخرج الأمور عن السيطرة، ويخوض أقوى أبطال الأرض اختبارهم الأصعب ومصير الكوكب معلّق في الميزان. ومع ظهور الشرير ألترون، يقع على المنتقمين أن يمنعوه من تنفيذ خططه الرهيبة، فتمهّد تحالفات قلقة ومواجهات غير متوقعة لمغامرة ملحمية فريدة تجوب العالم.",
    },
  },
  {
    id: "ant-man",
    titleEn: "Ant-Man",
    titleAr: "الرجل النملة",
    type: "film",
    universe: "mcu",
    saga: "infinity",
    phase: 2,
    releaseDate: "2015",
    // Hand-picked short path (see `essentials` in content/schema.ts).
    essentials: [
      "the-avengers",
      "avengers-age-of-ultron",
    ],
    storyYear: 2015,
    essential: true,
    requires: ["avengers-age-of-ultron"],
    context: {
      ar: "يمتلك اللص البارع سكوت لانغ قدرة مذهلة على التقلّص مع ازدياد قوته، وعليه أن يكتشف البطل الكامن فيه ويساعد معلّمه الدكتور هانك بيم على حماية سر بدلة أنت مان المدهشة من جيل جديد من التهديدات الضخمة. وفي وجه عقبات تبدو مستحيلة، يخطط بيم ولانغ لعملية سطو عليها أن تنجح… لإنقاذ العالم.",
    },
  },
];

const phase3: Draft[] = [
  {
    id: "captain-america-civil-war",
    titleEn: "Captain America: Civil War",
    titleAr: "كابتن أمريكا: الحرب الأهلية",
    type: "film",
    universe: "mcu",
    saga: "infinity",
    phase: 3,
    releaseDate: "2016",
    // Hand-picked short path (see `essentials` in content/schema.ts).
    essentials: [
      "captain-america-the-first-avenger",
      "the-avengers",
      "captain-america-the-winter-soldier",
      "avengers-age-of-ultron",
      "ant-man",
    ],
    storyYear: 2016,
    essential: true,
    requires: ["avengers-age-of-ultron", "captain-america-the-winter-soldier"],
    context: {
      ar: "في أعقاب أحداث «عصر ألترون»، تُقرّ حكومات العالم مجتمعةً قانونًا ينظّم كل نشاط لأصحاب القدرات الخارقة. ينقسم المنتقمون حول القانون إلى فريقين، أحدهما يقف مع الرجل الحديدي والآخر مع كابتن أمريكا، فتندلع معركة ملحمية بين حلفاء الأمس.",
    },
  },
  {
    id: "doctor-strange",
    titleEn: "Doctor Strange",
    titleAr: "دكتور سترينج",
    type: "film",
    universe: "mcu",
    saga: "infinity",
    phase: 3,
    releaseDate: "2016",
    // Hand-picked short path (see `essentials` in content/schema.ts).
    essentials: [
      "the-avengers",
    ],
    storyYear: 2016,
    essential: true,
    context: {
      ar: "بعدما تتحطم مسيرته، يحصل جرّاح لامع ومغرور على فرصة جديدة في الحياة حين تحتضنه ساحرة وتدرّبه على حماية العالم من الشر.",
    },
  },
  {
    id: "spider-man-homecoming",
    titleEn: "Spider-Man: Homecoming",
    titleAr: "سبايدر مان: العودة للوطن",
    type: "film",
    universe: "mcu",
    saga: "infinity",
    phase: 3,
    releaseDate: "2017",
    // Hand-picked short path (see `essentials` in content/schema.ts).
    essentials: [
      "iron-man",
      "the-avengers",
      "captain-america-civil-war",
    ],
    storyYear: 2016,
    essential: true,
    requires: ["captain-america-civil-war"],
    context: {
      ar: "بعد أحداث «كابتن أمريكا: الحرب الأهلية»، يحاول بيتر باركر، بمساعدة معلّمه توني ستارك، أن يوازن بين حياته كطالب ثانوي عادي في كوينز بنيويورك ومكافحة الجريمة بشخصيته الأخرى سبايدر مان، بينما يظهر تهديد جديد: فَلتشر.",
    },
  },
  {
    id: "guardians-of-the-galaxy-vol-2",
    titleEn: "Guardians of the Galaxy Vol. 2",
    titleAr: "حراس المجرة: الجزء الثاني",
    type: "film",
    universe: "mcu",
    saga: "infinity",
    phase: 3,
    releaseDate: "2017",
    // Hand-picked short path (see `essentials` in content/schema.ts).
    essentials: [
      "guardians-of-the-galaxy",
    ],
    storyYear: 2014,
    essential: true,
    requires: ["guardians-of-the-galaxy"],
    context: {
      ar: "يقاتل الحراس للحفاظ على عائلتهم التي وجدوها حديثًا، بينما يكشفون ألغاز الأب الحقيقي لبيتر كويل.",
    },
  },
  {
    id: "thor-ragnarok",
    titleEn: "Thor: Ragnarok",
    titleAr: "ثور: راجناروك",
    type: "film",
    universe: "mcu",
    saga: "infinity",
    phase: 3,
    releaseDate: "2017",
    // Hand-picked short path (see `essentials` in content/schema.ts).
    essentials: [
      "thor",
      "the-avengers",
      "thor-the-dark-world",
      "avengers-age-of-ultron",
      "doctor-strange",
    ],
    storyYear: 2017,
    essential: true,
    requires: [
      "thor-the-dark-world",
      "avengers-age-of-ultron",
      "doctor-strange",
    ],
    context: {
      ar: "يقع ثور سجينًا في الطرف الآخر من الكون، فيسابق الزمن ليعود إلى أسغارد ويمنع راغناروك، أي دمار عالمه ونهاية حضارة أسغارد، على يد تهديد جديد وقوي: هيلا التي لا تعرف الرحمة.",
    },
  },
  {
    id: "black-panther",
    titleEn: "Black Panther",
    titleAr: "النمر الأسود",
    type: "film",
    universe: "mcu",
    saga: "infinity",
    phase: 3,
    releaseDate: "2018",
    // Hand-picked short path (see `essentials` in content/schema.ts).
    essentials: [
      "avengers-age-of-ultron",
      "captain-america-civil-war",
    ],
    storyYear: 2016,
    essential: true,
    requires: ["captain-america-civil-war"],
    context: {
      ar: "يعود الملك تشالا إلى واكاندا، البلد الإفريقي المنعزل والمتقدم تقنيًا، ليتولى قيادة بلاده. لكنه سرعان ما يجد عرشه مهددًا من فصائل داخل البلاد وخارجها. وبالقوى المخصصة لملوك واكاندا، يتقمص تشالا عباءة بلاك بانثر، وينضم إليه حبيبته السابقة ناكيا والملكة الأم وأخته الأميرة الصغيرة وعضوات من دورا ميلاجي («القوات الخاصة» في واكاندا) وعميل سري أمريكي، ليمنعوا جرّ واكاندا إلى حرب عالمية.",
    },
  },
  {
    id: "avengers-infinity-war",
    titleEn: "Avengers: Infinity War",
    titleAr: "المنتقمون: حرب اللانهاية",
    type: "film",
    universe: "mcu",
    saga: "infinity",
    phase: 3,
    releaseDate: "2018",
    // Hand-picked short path (see `essentials` in content/schema.ts).
    essentials: [
      "the-avengers",
      "guardians-of-the-galaxy",
      "avengers-age-of-ultron",
      "captain-america-civil-war",
      "doctor-strange",
      "thor-ragnarok",
      "black-panther",
    ],
    storyYear: 2018,
    essential: true,
    requires: [
      "thor-ragnarok",
      "black-panther",
      "doctor-strange",
      "guardians-of-the-galaxy-vol-2",
      "spider-man-homecoming",
    ],
    context: {
      ar: "واصل المنتقمون وحلفاؤهم حماية العالم من تهديدات أكبر من أن يواجهها بطل وحده، لكن خطرًا جديدًا يخرج الآن من ظلال الكون: ثانوس. طاغية ذاع صيته السيئ بين المجرات، يسعى إلى جمع أحجار اللانهاية الستة، وهي قطع ذات قوة لا يتخيلها عقل، ليفرض بها إرادته الملتوية على الواقع كله. كل ما قاتل المنتقمون من أجله قادهم إلى هذه اللحظة، ولم يكن مصير الأرض والوجود نفسه يومًا أكثر غموضًا.",
    },
  },
  {
    id: "ant-man-and-the-wasp",
    titleEn: "Ant-Man and the Wasp",
    titleAr: "الرجل النملة والدبورة",
    type: "film",
    universe: "mcu",
    saga: "infinity",
    phase: 3,
    releaseDate: "2018",
    // Hand-picked short path (see `essentials` in content/schema.ts).
    essentials: [
      "ant-man",
      "captain-america-civil-war",
    ],
    storyYear: 2018,
    essential: true,
    requires: ["ant-man", "captain-america-civil-war"],
    context: {
      ar: "حين توشك فترة إقامته الجبرية على الانتهاء، يخاطر سكوت لانغ بحريته من جديد ليساعد هوب فان دين والدكتور هانك بيم على الغوص في عالم الكم، ومحاولة إنجاز مهمة إنقاذ شديدة الخطورة في سباق مع الزمن وضد كل الاحتمالات.",
    },
  },
  {
    id: "captain-marvel",
    titleEn: "Captain Marvel",
    titleAr: "كابتن مارفل",
    type: "film",
    universe: "mcu",
    saga: "infinity",
    phase: 3,
    releaseDate: "2019",
    // Hand-picked short path (see `essentials` in content/schema.ts).
    essentials: [
      "the-avengers",
      "avengers-infinity-war",
    ],
    storyYear: 1995,
    essential: true,
    context: {
      ar: "تتابع القصة كارول دانفرز وهي تصبح واحدة من أقوى أبطال الكون، حين تجد الأرض نفسها في قلب حرب مجرّية بين عرقين فضائيين. تدور الأحداث في التسعينيات، وتقدّم مغامرة جديدة كليًا من حقبة لم نرها من قبل في تاريخ الكون السينمائي لمارفل.",
    },
  },
  {
    id: "avengers-endgame",
    titleEn: "Avengers: Endgame",
    titleAr: "المنتقمون: نهاية اللعبة",
    type: "film",
    universe: "mcu",
    saga: "infinity",
    phase: 3,
    releaseDate: "2019",
    storyYear: 2023,
    essential: true,
    /* Nine of the twenty-one: the films whose characters and stakes Endgame
       pays off directly. The rest are good and on the complete path. */
    rerelease: {
      name: {
        en: "Avengers: Endgame Encore",
        ar: "المنتقمون: نهاية اللعبة – إنكور",
      },
      body: {
        en: "The same film, back in cinemas on 25 September 2026 with about four extra minutes: a new opening, and an end scene that sets up Avengers: Doomsday. The longer cut played only in IMAX and Infinity Vision cinemas, and it has been on Disney+ since 13 November 2026. It takes Endgame's place in the order: there is no need to watch both.",
        ar: "الفيلم نفسه، عاد إلى صالات السينما في 25 سبتمبر 2026 مع نحو أربع دقائق إضافية: افتتاحية جديدة، ومشهد ختامي يمهّد لفيلم «المنتقمون: يوم الحساب». عُرضت النسخة الأطول في صالات آيماكس وإنفينيتي فيجن فقط، وهي متاحة على ديزني بلس منذ 13 نوفمبر 2026. تأخذ مكان «نهاية اللعبة» في الترتيب، فلا حاجة لمشاهدة النسختين.",
      },
    },
    essentials: [
      "iron-man",
      "the-avengers",
      "captain-america-the-winter-soldier",
      "guardians-of-the-galaxy",
      "captain-america-civil-war",
      "thor-ragnarok",
      "black-panther",
      "avengers-infinity-war",
      "captain-marvel",
    ],
    requires: [
      "avengers-infinity-war",
      "ant-man-and-the-wasp",
      "captain-marvel",
    ],
    // Hand-authored by the Arabic review — replacing the ar-SA seed.
    context: {
      ar: "المنتقمون يواجهون عواقب ما حدث، ويحاولون إيجاد طريق لإصلاح ما فُقد.",
    },
  },
  {
    id: "spider-man-far-from-home",
    titleEn: "Spider-Man: Far From Home",
    titleAr: "سبايدر مان: بعيدًا عن الوطن",
    type: "film",
    universe: "mcu",
    saga: "infinity",
    phase: 3,
    releaseDate: "2019",
    // Hand-picked short path (see `essentials` in content/schema.ts).
    essentials: [
      "iron-man",
      "captain-america-civil-war",
      "spider-man-homecoming",
      "avengers-infinity-war",
      "avengers-endgame",
    ],
    storyYear: 2024,
    essential: true,
    requires: ["avengers-endgame", "spider-man-homecoming"],
    context: {
      ar: "ينطلق بيتر باركر وأصدقاؤه في رحلة صيفية إلى أوروبا، لكن الراحة لن تكون من نصيبهم، إذ يضطر بيتر إلى قبول مساعدة نيك فيوري في كشف لغز كائنات تنشر الكوارث الطبيعية والدمار في أنحاء القارة.",
    },
  },
];

// ---------------------------------------------------------------------------
// MCU — The Multiverse Saga
// ---------------------------------------------------------------------------

const phase4: Draft[] = [
  {
    id: "wandavision-s1",
    titleEn: "WandaVision: Season 1",
    titleAr: "واندافيجن: الموسم الأول",
    type: "season",
    universe: "mcu",
    saga: "multiverse",
    phase: 4,
    releaseDate: "2021",
    // Hand-picked short path (see `essentials` in content/schema.ts).
    essentials: [
      "avengers-age-of-ultron",
      "captain-america-civil-war",
      "avengers-infinity-war",
      "avengers-endgame",
    ],
    storyYear: 2023,
    seasons: [1],
    showId: "wandavision",
    requires: ["avengers-endgame"],
    context: {
      ar: "يعيش واندا ماكسيموف وفيجن، وهما كائنان يتمتعان بقدرات خارقة، حياة مثالية في الضواحي، إلى أن يبدآ في الشك بأن شيئًا ما ليس على ما يبدو.",
    },
  },
  {
    id: "the-falcon-and-the-winter-soldier-s1",
    titleEn: "The Falcon and the Winter Soldier: Season 1",
    titleAr: "الفالكون وجندي الشتاء: الموسم الأول",
    type: "season",
    universe: "mcu",
    saga: "multiverse",
    phase: 4,
    releaseDate: "2021",
    // Hand-picked short path (see `essentials` in content/schema.ts).
    essentials: [
      "captain-america-the-first-avenger",
      "captain-america-the-winter-soldier",
      "captain-america-civil-war",
      "avengers-infinity-war",
      "avengers-endgame",
    ],
    storyYear: 2024,
    seasons: [1],
    showId: "the-falcon-and-the-winter-soldier",
    requires: ["avengers-endgame", "captain-america-the-winter-soldier"],
    // Hand-authored by the Arabic review — replacing the ar-SA seed.
    context: {
      ar: "سام ويلسون وباكي بارنز يجدان نفسيهما أمام مسؤولية جديدة، وسط عالم يحاول التعافي.",
    },
  },
  {
    id: "loki-s1",
    titleEn: "Loki: Season 1",
    titleAr: "لوكي: الموسم الأول",
    type: "season",
    universe: "mcu",
    saga: "multiverse",
    phase: 4,
    releaseDate: "2021",
    // Hand-picked short path (see `essentials` in content/schema.ts).
    essentials: [
      "thor",
      "the-avengers",
      "thor-ragnarok",
      "avengers-infinity-war",
      "avengers-endgame",
    ],
    storyYear: 2012,
    seasons: [1],
    showId: "loki",
    requires: ["avengers-endgame"],
    context: {
      ar: "بعدما يسرق التيسراكت خلال أحداث «المنتقمون: نهاية اللعبة»، تُقتاد نسخة بديلة من لوكي إلى هيئة التباين الزمني الغامضة، وهي جهاز بيروقراطي يعمل خارج الزمان والمكان ويراقب الخط الزمني. تخيّره الهيئة بين أمرين: أن يُمحى من الوجود لأنه «متغيّر زمني»، أو أن يساعد في إصلاح الخط الزمني وإيقاف تهديد أكبر.",
    },
  },
  {
    id: "black-widow",
    titleEn: "Black Widow",
    titleAr: "الأرملة السوداء",
    type: "film",
    universe: "mcu",
    saga: "multiverse",
    phase: 4,
    releaseDate: "2021",
    // Hand-picked short path (see `essentials` in content/schema.ts).
    essentials: [
      "the-avengers",
      "captain-america-the-winter-soldier",
      "avengers-age-of-ultron",
      "captain-america-civil-war",
    ],
    storyYear: 2016,
    requires: ["captain-america-civil-war"],
    context: {
      ar: "تواجه ناتاشا رومانوف، المعروفة بالأرملة السوداء، أحلك صفحات سجلّها حين تطفو مؤامرة خطيرة مرتبطة بماضيها. وبينما تطاردها قوة لن تتوقف عند شيء لإسقاطها، عليها أن تواجه تاريخها كجاسوسة والعلاقات المحطمة التي خلّفتها وراءها قبل أن تنضم إلى المنتقمين بزمن طويل.",
    },
  },
  {
    id: "what-if-s1",
    titleEn: "What If…?: Season 1",
    titleAr: "ماذا لو…؟: الموسم الأول",
    type: "animation",
    universe: "mcu",
    saga: "multiverse",
    phase: 4,
    releaseDate: "2021",
    // Hand-picked short path (see `essentials` in content/schema.ts).
    essentials: [
      "the-avengers",
      "avengers-infinity-war",
      "avengers-endgame",
      "loki-s1",
    ],
    storyYear: 2023,
    seasons: [1],
    showId: "what-if",
    requires: ["avengers-endgame", "loki-s1"],
    context: {
      ar: "مستوحى من القصص المصورة التي تحمل الاسم نفسه، يطرح كل فصل من هذا المسلسل التحريكي المكوّن من حكايات مستقلة سؤالًا حول لحظات شهيرة من الكون السينمائي لمارفل، فيعيد زيارتها ويقلبها رأسًا على عقب.",
    },
  },
  {
    id: "shang-chi-and-the-legend-of-the-ten-rings",
    titleEn: "Shang-Chi and the Legend of the Ten Rings",
    titleAr: "شانغ تشي وأسطورة الحلقات العشر",
    type: "film",
    universe: "mcu",
    saga: "multiverse",
    phase: 4,
    releaseDate: "2021",
    // Hand-picked short path (see `essentials` in content/schema.ts).
    essentials: [
      "iron-man",
      "iron-man-3",
      "avengers-endgame",
    ],
    storyYear: 2024,
    requires: ["avengers-endgame"],
    context: {
      ar: "يُضطر شانغ تشي إلى مواجهة ماضٍ ظن أنه تركه خلفه، حين يُستدرج إلى شباك منظمة الحلقات العشر الغامضة.",
    },
  },
  {
    id: "eternals",
    titleEn: "Eternals",
    titleAr: "الخالدون",
    type: "film",
    universe: "mcu",
    saga: "multiverse",
    phase: 4,
    releaseDate: "2021",
    storyYear: 2024,
    /* NOT a requirement. The Blip is why the world looks the way it does when
       they finally step out of it, which is a fact about the timeline rather
       than something you need in order to follow the film — it opens on the
       creation of the Earth and explains itself from there. Kept as a
       recommendation so the "+ Recommended" toggle still offers Endgame.
       See MCU_STANDALONE in lib/graph.ts. */
    requires: [],
    enriches: ["avengers-endgame"],
    context: {
      ar: "الخالدون فريق من الكائنات الفضائية القديمة يعيش على الأرض سرًا منذ آلاف السنين. وحين تجبرهم مأساة غير متوقعة على الخروج من الظل، يضطرون إلى لمّ شملهم في مواجهة أقدم أعداء البشرية: المنحرفين.",
    },
  },
  {
    id: "hawkeye-s1",
    titleEn: "Hawkeye: Season 1",
    titleAr: "هوك آي: الموسم الأول",
    type: "season",
    universe: "mcu",
    saga: "multiverse",
    phase: 4,
    releaseDate: "2021",
    // Hand-picked short path (see `essentials` in content/schema.ts).
    essentials: [
      "the-avengers",
      "avengers-age-of-ultron",
      "black-widow",
      "avengers-endgame",
    ],
    storyYear: 2024,
    seasons: [1],
    showId: "hawkeye",
    requires: ["avengers-endgame", "black-widow"],
    // Kingpin is the villain behind the Tracksuits; Daredevil season 1 is
    // where he was introduced.
    enriches: ["daredevil-s1"],
    editorNote: {
      en: "Better with: Daredevil season 1, where Kingpin is introduced.",
      ar: "يُستحسن قبله: الموسم الأول من ديرديفل، حيث يظهر كينغبين لأول مرة.",
      mentions: ["daredevil-s1"],
    },
    // Hand-authored by the Arabic review — replacing the ar-SA seed.
    context: {
      ar: "رامي سهام متمرس يلتقي بشابة تحمل طموحًا كبيرًا، خلال فترة الأعياد في نيويورك.",
    },
  },

  // ((( before the next film watch spider-man (andrew & toby) movies
  //     - optional watch daredevil season 1 )))
  {
    id: "spider-man-no-way-home",
    titleEn: "Spider-Man: No Way Home",
    titleAr: "سبايدر مان: لا مجال للعودة",
    type: "film",
    universe: "mcu",
    saga: "multiverse",
    phase: 4,
    releaseDate: "2021",
    // Hand-picked short path (see `essentials` in content/schema.ts).
    essentials: [
      "spider-man",
      "spider-man-2",
      "the-amazing-spider-man-2",
      "captain-america-civil-war",
      "spider-man-homecoming",
      "avengers-endgame",
      "spider-man-far-from-home",
      "doctor-strange",
    ],
    storyYear: 2024,
    requires: [
      "spider-man-far-from-home",
      "doctor-strange",
      "spider-man",
      "spider-man-2",
      "spider-man-3",
      "the-amazing-spider-man",
      "the-amazing-spider-man-2",
    ],
    enriches: ["daredevil-s1"],
    editorNote: {
      en: "Before this one: the Tobey Maguire and Andrew Garfield Spider-Man films. Daredevil Season 1 is optional.",
      ar: "قبل هذا الفيلم: أفلام سبايدر مان لتوبي ماغواير وأندرو غارفيلد. الموسم الأول من ديرديفل اختياري.",
      mentions: ["spider-man", "spider-man-2", "spider-man-3", "the-amazing-spider-man", "the-amazing-spider-man-2", "daredevil-s1"],
    },
    context: {
      ar: "تنكشف هوية بيتر باركر، فلا يعود قادرًا على الفصل بين حياته العادية ومخاطر كونه بطلًا خارقًا. وحين يطلب العون من دكتور سترينج تزداد المخاطر، فيُجبر على اكتشاف المعنى الحقيقي لأن يكون سبايدر مان.",
    },
  },
  {
    id: "moon-knight-s1",
    titleEn: "Moon Knight: Season 1",
    titleAr: "فارس القمر: الموسم الأول",
    type: "season",
    universe: "mcu",
    saga: "multiverse",
    phase: 4,
    releaseDate: "2022",
    storyYear: 2025,
    seasons: [1],
    showId: "moon-knight",
    context: {
      ar: "يبدأ ستيفن غرانت، الموظف الوديع في متجر للهدايا، بالمعاناة من نوبات فقدان الوعي وذكريات حياة أخرى، فيكتشف أنه مصاب باضطراب الهوية التفارقي وأنه يتشارك جسده مع المرتزق مارك سبيكتور. ومع اقتراب أعداء ستيفن ومارك منهما، عليهما أن يتعاملا مع هويتهما المعقدة بينما يُلقى بهما في لغز قاتل بين آلهة مصر الجبارة.",
    },
  },

  // ((( before the next film watch x-men & fantastic four movies
  //     - optional watch inhumans season 1 )))
  {
    id: "doctor-strange-in-the-multiverse-of-madness",
    titleEn: "Doctor Strange in the Multiverse of Madness",
    titleAr: "دكتور سترينج في تعدد الأكوان",
    type: "film",
    universe: "mcu",
    saga: "multiverse",
    phase: 4,
    releaseDate: "2022",
    // Hand-picked short path (see `essentials` in content/schema.ts).
    essentials: [
      "doctor-strange",
      "avengers-endgame",
      "wandavision-s1",
      "spider-man-no-way-home",
    ],
    storyYear: 2025,
    // The source puts the X-Men / Fantastic Four instruction in a parenthetical
    // aside, not in the list — so they are recommendations, not homework.
    // Twelve hard prerequisites for a Professor X cameo is precisely the thing
    // this site exists to prevent.
    requires: [
      "doctor-strange",
      "wandavision-s1",
      "spider-man-no-way-home",
      "what-if-s1",
    ],
    enriches: [
      "marvels-inhumans",
      // the X-Men films
      "x-men",
      "x2",
      "x-men-the-last-stand",
      "x-men-first-class",
      "x-men-days-of-future-past",
      "x-men-apocalypse",
      "x-men-dark-phoenix",
      "x-men-origins-wolverine",
      "the-wolverine",
      // the Fantastic Four films
      "fantastic-four-2005",
      "fantastic-four-rise-of-the-silver-surfer",
      "fantastic-four-2015",
    ],
    editorNote: {
      en: "Before this one: the X-Men and Fantastic Four films. Inhumans Season 1 is optional.",
      ar: "قبل هذا الفيلم: أفلام إكس مِن والأربعة الرائعون. الموسم الأول من إنهيومانز اختياري.",
      mentions: [
        "x-men",
        "x2",
        "x-men-the-last-stand",
        "x-men-origins-wolverine",
        "x-men-first-class",
        "the-wolverine",
        "x-men-days-of-future-past",
        "deadpool",
        "x-men-apocalypse",
        "logan",
        "deadpool-2",
        "x-men-dark-phoenix",
        "the-new-mutants",
        "fantastic-four-2005",
        "fantastic-four-rise-of-the-silver-surfer",
        "fantastic-four-2015",
        "marvels-inhumans",
      ],
    },
    context: {
      ar: "بمساعدة حلفاء غامضين، قدامى وجدد، يعبر دكتور سترينج الحقائق البديلة الخطرة في الأكوان المتعددة، تلك التي تحيّر العقول، ليواجه خصمًا جديدًا غامضًا.",
    },
  },
  {
    id: "ms-marvel-s1",
    titleEn: "Ms. Marvel: Season 1",
    titleAr: "مِس مارفل: الموسم الأول",
    type: "season",
    universe: "mcu",
    saga: "multiverse",
    phase: 4,
    releaseDate: "2022",
    // Hand-picked short path (see `essentials` in content/schema.ts).
    essentials: [
      "captain-marvel",
      "avengers-endgame",
    ],
    storyYear: 2025,
    seasons: [1],
    showId: "ms-marvel",
    requires: ["captain-marvel"],
    context: {
      ar: "كامالا خان طالبة متفوقة ولاعبة شغوفة بألعاب الفيديو وكاتبة نهمة لقصص المعجبين، وتعشق الأبطال الخارقين، وخصوصًا كابتن مارفل. لكنها تكافح لتجد مكانها في البيت والمدرسة، إلى أن تحصل على قوى خارقة مثل الأبطال الذين طالما أعجبت بهم. فالحياة أسهل مع القوى الخارقة… أليس كذلك؟",
    },
  },
  {
    id: "thor-love-and-thunder",
    titleEn: "Thor: Love and Thunder",
    titleAr: "ثور: الحب والرعد",
    type: "film",
    universe: "mcu",
    saga: "multiverse",
    phase: 4,
    releaseDate: "2022",
    // Hand-picked short path (see `essentials` in content/schema.ts).
    essentials: [
      "thor",
      "guardians-of-the-galaxy",
      "thor-ragnarok",
      "avengers-infinity-war",
      "avengers-endgame",
    ],
    storyYear: 2025,
    requires: ["thor-ragnarok", "avengers-endgame"],
    context: {
      ar: "يقطع غور ذابح الآلهة، القاتل المجري الذي يسعى إلى إبادة الآلهة، اعتزالَ ثور أودينسون، فيستعين ثور بالملكة فالكيري وكورغ وحبيبته السابقة جين فوستر، التي صارت تحمل ميولنير بصفتها ثور العظيمة. ينطلقون معًا في مغامرة كونية مرعبة لكشف سر انتقام ذابح الآلهة وإيقافه قبل فوات الأوان.",
    },
  },
  {
    id: "the-guardians-of-the-galaxy-holiday-special",
    titleEn: "The Guardians of the Galaxy Holiday Special",
    titleAr: "حراس المجرة: عرض العطلة الخاص",
    type: "special",
    universe: "mcu",
    saga: "multiverse",
    phase: 4,
    releaseDate: "2022",
    // Hand-picked short path (see `essentials` in content/schema.ts).
    essentials: [
      "guardians-of-the-galaxy",
      "guardians-of-the-galaxy-vol-2",
      "avengers-infinity-war",
      "avengers-endgame",
    ],
    storyYear: 2025,
    requires: ["guardians-of-the-galaxy-vol-2", "avengers-endgame"],
    context: {
      ar: "في مهمة لجعل عيد الميلاد لا يُنسى بالنسبة إلى كويل، يتوجه الحراس إلى الأرض بحثًا عن الهدية المثالية.",
    },
  },
  {
    id: "i-am-groot-s1",
    titleEn: "I Am Groot: Season 1",
    titleAr: "أنا جروت: الموسم الأول",
    type: "animation",
    universe: "mcu",
    saga: "multiverse",
    phase: 4,
    releaseDate: "2022",
    // Hand-picked short path (see `essentials` in content/schema.ts).
    essentials: [
      "guardians-of-the-galaxy",
      "guardians-of-the-galaxy-vol-2",
    ],
    storyYear: 2025,
    seasons: [1],
    showId: "i-am-groot",
    requires: ["guardians-of-the-galaxy-vol-2"],
    context: {
      ar: "لا حماية للمجرة من هذا الصغير المشاغب! استعدوا، فالطفل جروت يتصدر المشهد في مجموعة من الحلقات القصيرة خاصة به، يستعيد فيها أيام مجده وهو يكبر ويوقع نفسه في المتاعب بين النجوم.",
    },
  },
  {
    id: "she-hulk-attorney-at-law-s1",
    titleEn: "She-Hulk: Attorney at Law: Season 1",
    titleAr: "شي-هالك: محامية",
    type: "season",
    universe: "mcu",
    saga: "multiverse",
    phase: 4,
    releaseDate: "2022",
    // Hand-picked short path (see `essentials` in content/schema.ts).
    essentials: [
      "the-incredible-hulk",
      "the-avengers",
      "avengers-endgame",
      "shang-chi-and-the-legend-of-the-ten-rings",
    ],
    storyYear: 2025,
    seasons: [1],
    showId: "she-hulk-attorney-at-law",
    requires: ["avengers-endgame", "shang-chi-and-the-legend-of-the-ten-rings"],
    enriches: ["the-incredible-hulk", "daredevil-s1"],
    // A fifth note, and not from a source marker: widening B11 to cover
    // `enriches` surfaced that this episode brings Daredevil in from the
    // Netflix universe. By the rule's own logic that is a detour and gets a box.
    editorNote: {
      en: "Daredevil turns up here. His Netflix season 1 is worth seeing first, but it is not required.",
      ar: "يظهر ديرديفل في هذا المسلسل. يُستحسن مشاهدة موسمه الأول على نتفليكس أولاً، لكنه ليس شرطًا.",
      mentions: ["daredevil-s1"],
    },
    context: {
      ar: "تخوض جينيفر والترز الحياة المعقدة لمحامية عزباء في الثلاثينيات من عمرها… تصادف أنها أيضًا عملاقة خضراء خارقة القوة يبلغ طولها مترين.",
    },
  },
  {
    id: "werewolf-by-night",
    titleEn: "Werewolf by Night",
    titleAr: "المستذئب",
    type: "special",
    universe: "mcu",
    saga: "multiverse",
    phase: 4,
    releaseDate: "2022",
    storyYear: 2025,
    context: {
      ar: "في ليلة مظلمة كئيبة، تخرج جماعة سرية من صائدي الوحوش من الظل وتجتمع في معبد بلودستون المشؤوم بعد موت زعيمها. وفي تأبين غريب ومخيف لحياة الزعيم، يُدفع الحاضرون إلى منافسة غامضة وقاتلة على أثر ذي قوة هائلة، في مطاردة ستضعهم في النهاية وجهًا لوجه أمام وحش خطير.",
    },
  },
  {
    id: "black-panther-wakanda-forever",
    titleEn: "Black Panther: Wakanda Forever",
    titleAr: "النمر الأسود: واكاندا إلى الأبد",
    type: "film",
    universe: "mcu",
    saga: "multiverse",
    phase: 4,
    releaseDate: "2022",
    // Hand-picked short path (see `essentials` in content/schema.ts).
    essentials: [
      "captain-america-civil-war",
      "black-panther",
      "avengers-infinity-war",
      "avengers-endgame",
    ],
    storyYear: 2025,
    requires: ["black-panther", "avengers-endgame"],
    context: {
      ar: "بعد وفاة الملك تشالا، تقاتل الملكة راموندا وشوري وإمباكو وأوكويي ودورا ميلاجي لحماية بلادهم من تدخل القوى العالمية. وبينما يسعى أهل واكاندا إلى استقبال فصلهم التالي، على الأبطال أن يتكاتفوا، بمساعدة ناكيا من «كلاب الحرب» وإيفريت ك. روس، ليشقّوا طريقًا جديدًا لمملكة واكاندا.",
    },
  },
];

const phase5: Draft[] = [
  {
    id: "ant-man-and-the-wasp-quantumania",
    titleEn: "Ant-Man and the Wasp: Quantumania",
    titleAr: "الرجل النملة والدبورة: كوانتومانيا",
    type: "film",
    universe: "mcu",
    saga: "multiverse",
    phase: 5,
    releaseDate: "2023",
    // Hand-picked short path (see `essentials` in content/schema.ts).
    essentials: [
      "ant-man",
      "ant-man-and-the-wasp",
      "avengers-endgame",
      "loki-s1",
    ],
    storyYear: 2026,
    requires: ["ant-man-and-the-wasp", "loki-s1", "avengers-endgame"],
    context: {
      ar: "يجد الشريكان البطلان سكوت لانغ وهوب فان دين، ومعهما والدا هوب جانيت فان دين وهانك بيم، وكاسي لانغ ابنة سكوت، أنفسهم يستكشفون عالم الكم، فيلتقون مخلوقات جديدة غريبة ويخوضون مغامرة ستدفعهم إلى ما وراء حدود ما ظنوه ممكنًا.",
    },
  },
  {
    id: "guardians-of-the-galaxy-vol-3",
    titleEn: "Guardians of the Galaxy Vol. 3",
    titleAr: "حراس المجرة: الجزء الثالث",
    type: "film",
    universe: "mcu",
    saga: "multiverse",
    phase: 5,
    releaseDate: "2023",
    // Hand-picked short path (see `essentials` in content/schema.ts).
    essentials: [
      "guardians-of-the-galaxy",
      "guardians-of-the-galaxy-vol-2",
      "avengers-infinity-war",
      "avengers-endgame",
      "the-guardians-of-the-galaxy-holiday-special",
    ],
    storyYear: 2025,
    requires: [
      "guardians-of-the-galaxy-vol-2",
      "the-guardians-of-the-galaxy-holiday-special",
    ],
    context: {
      ar: "لا يزال بيتر كويل يترنح من فقدان جامورا، لكن عليه أن يجمع فريقه حوله ليدافع عن الكون ويحمي واحدًا منهم. مهمة إن لم تنجح، فقد تكون نهاية الحراس كما نعرفهم.",
    },
  },
  {
    id: "secret-invasion-s1",
    titleEn: "Secret Invasion: Season 1",
    titleAr: "الغزو السري: الموسم الأول",
    type: "season",
    universe: "mcu",
    saga: "multiverse",
    phase: 5,
    releaseDate: "2023",
    // Hand-picked short path (see `essentials` in content/schema.ts).
    essentials: [
      "the-avengers",
      "captain-marvel",
      "avengers-endgame",
      "spider-man-far-from-home",
      "the-falcon-and-the-winter-soldier-s1",
    ],
    storyYear: 2026,
    seasons: [1],
    showId: "secret-invasion",
    requires: ["captain-marvel", "the-falcon-and-the-winter-soldier-s1"],
    context: {
      ar: "يكتشف نيك فيوري وتالوس فصيلًا من السكرل المتحوّلين يتسلل إلى الأرض منذ سنوات.",
    },
  },
  {
    id: "i-am-groot-s2",
    titleEn: "I Am Groot: Season 2",
    titleAr: "أنا جروت: الموسم الثاني",
    type: "animation",
    universe: "mcu",
    saga: "multiverse",
    phase: 5,
    releaseDate: "2023",
    // Hand-picked short path (see `essentials` in content/schema.ts).
    essentials: [
      "guardians-of-the-galaxy",
      "guardians-of-the-galaxy-vol-2",
      "i-am-groot-s1",
    ],
    storyYear: 2025,
    seasons: [2],
    showId: "i-am-groot",
    requires: ["i-am-groot-s1"],
    context: {
      ar: "لا حماية للمجرة من هذا الصغير المشاغب! استعدوا، فالطفل جروت يتصدر المشهد في مجموعة من الحلقات القصيرة خاصة به، يستعيد فيها أيام مجده وهو يكبر ويوقع نفسه في المتاعب بين النجوم.",
    },
  },
  {
    id: "loki-s2",
    titleEn: "Loki: Season 2",
    titleAr: "لوكي: الموسم الثاني",
    type: "season",
    universe: "mcu",
    saga: "multiverse",
    phase: 5,
    releaseDate: "2023",
    // Hand-picked short path (see `essentials` in content/schema.ts).
    essentials: [
      "the-avengers",
      "thor-ragnarok",
      "avengers-endgame",
      "loki-s1",
      "ant-man-and-the-wasp-quantumania",
    ],
    storyYear: 2012,
    seasons: [2],
    showId: "loki",
    requires: ["loki-s1", "ant-man-and-the-wasp-quantumania"],
    context: {
      ar: "بعدما يسرق التيسراكت خلال أحداث «المنتقمون: نهاية اللعبة»، تُقتاد نسخة بديلة من لوكي إلى هيئة التباين الزمني الغامضة، وهي جهاز بيروقراطي يعمل خارج الزمان والمكان ويراقب الخط الزمني. تخيّره الهيئة بين أمرين: أن يُمحى من الوجود لأنه «متغيّر زمني»، أو أن يساعد في إصلاح الخط الزمني وإيقاف تهديد أكبر.",
    },
  },
  {
    id: "the-marvels",
    titleEn: "The Marvels",
    titleAr: "ذا مارفلز",
    type: "film",
    universe: "mcu",
    saga: "multiverse",
    phase: 5,
    releaseDate: "2023",
    // Hand-picked short path (see `essentials` in content/schema.ts).
    essentials: [
      "captain-marvel",
      "avengers-endgame",
      "wandavision-s1",
      "ms-marvel-s1",
      "secret-invasion-s1",
    ],
    storyYear: 2026,
    requires: [
      "captain-marvel",
      "ms-marvel-s1",
      "secret-invasion-s1",
      "wandavision-s1",
    ],
    context: {
      ar: "تقود المهام كارول إلى ثقب دودي غريب مرتبط بثائر من الكري، فتتشابك قواها مع قوى كامالا خان، المعجبة المتحمسة من جيرسي سيتي المعروفة باسم مِس مارفل، وابنة أختها التي انقطعت عنها، الكابتن مونيكا رامبو، رائدة الفضاء في سيبر. على هذا الثلاثي غير المتوقع أن يتعلم العمل بانسجام لإنقاذ الكون.",
    },
  },
  {
    id: "what-if-s2",
    titleEn: "What If…?: Season 2",
    titleAr: "ماذا لو…؟: الموسم الثاني",
    type: "animation",
    universe: "mcu",
    saga: "multiverse",
    phase: 5,
    releaseDate: "2023",
    // Hand-picked short path (see `essentials` in content/schema.ts).
    essentials: [
      "avengers-endgame",
      "loki-s1",
      "what-if-s1",
    ],
    storyYear: 2023,
    seasons: [2],
    showId: "what-if",
    requires: ["what-if-s1"],
    context: {
      ar: "مستوحى من القصص المصورة التي تحمل الاسم نفسه، يطرح كل فصل من هذا المسلسل التحريكي المكوّن من حكايات مستقلة سؤالًا حول لحظات شهيرة من الكون السينمائي لمارفل، فيعيد زيارتها ويقلبها رأسًا على عقب.",
    },
  },

  // ((( before watch the next show watch hawkeye; the defenders saga is recommended. Born Again is where Daredevil S3 becomes required )))
  {
    id: "echo-s1",
    titleEn: "Echo: Season 1",
    titleAr: "إيكو: الموسم الأول",
    type: "season",
    universe: "mcu",
    saga: "multiverse",
    phase: 5,
    releaseDate: "2024",
    // Hand-picked short path (see `essentials` in content/schema.ts).
    essentials: [
      "daredevil-s1",
      "avengers-endgame",
      "hawkeye-s1",
    ],
    storyYear: 2025,
    seasons: [1],
    showId: "echo",
    // Echo stands on Hawkeye. The Netflix seasons are Kingpin's and the
    // street's backstory, so they are recommended here; the hard Netflix edge
    // now sits on Born Again, the show that actually continues them.
    requires: ["hawkeye-s1"],
    enriches: ["daredevil-s1", "daredevil-s2", "daredevil-s3"],
    editorNote: {
      en: "Better with: Daredevil's three Netflix seasons, where Kingpin's story starts.",
      ar: "يُستحسن قبله: مواسم ديرديفل الثلاثة على نتفليكس، حيث تبدأ قصة كينغبين.",
      mentions: ["daredevil-s1", "daredevil-s2", "daredevil-s3"],
    },
    context: {
      ar: "تطارد إمبراطوريةُ ويلسون فيسك الإجرامية مايا، فتقودها رحلتها إلى موطنها، حيث عليها أن تواجه عائلتها وإرثها.",
    },
  },

  // ((( optional before watch the next movie watch electra & blade movies )))
  {
    id: "deadpool-and-wolverine",
    titleEn: "Deadpool & Wolverine",
    titleAr: "ديدبول وولفرين",
    type: "film",
    universe: "mcu",
    saga: "multiverse",
    phase: 5,
    releaseDate: "2024",
    // Hand-picked short path (see `essentials` in content/schema.ts).
    essentials: [
      "deadpool",
      "deadpool-2",
      "logan",
      "loki-s1",
      "loki-s2",
      "avengers-endgame",
    ],
    storyYear: 2014,
    requires: [
      "deadpool",
      "deadpool-2",
      "logan",
      "loki-s2",
      "avengers-endgame",
    ],
    enriches: [
      "elektra",
      "blade",
      "blade-ii",
      "blade-trinity",
      "the-new-mutants",
      "x-men-origins-wolverine",
    ],
    editorNote: {
      en: "Before this one: the Deadpool films and Logan. The Elektra and Blade films are optional.",
      ar: "قبل هذا الفيلم: فيلما ديدبول ولوجان. أفلام إلكترا وبليد اختيارية.",
      mentions: [
        "deadpool",
        "deadpool-2",
        "x-men-origins-wolverine",
        "the-wolverine",
        "logan",
        "elektra",
        "blade",
        "blade-ii",
        "blade-trinity",
      ],
    },
    context: {
      ar: "يكدح وايد ويلسون بلا حماسة في حياة مدنية رتيبة، بعدما طوى أيامه كمرتزق مرن الأخلاق يُدعى ديدبول. لكن حين يواجه عالمه خطر الفناء، يُضطر وايد على مضض إلى ارتداء بدلته من جديد، إلى جانب وولفرين الأكثر منه تمنّعًا.",
    },
  },
  {
    id: "agatha-all-along-s1",
    titleEn: "Agatha All Along: Season 1",
    titleAr: "أغاثا طوال الوقت: الموسم الأول",
    type: "season",
    universe: "mcu",
    saga: "multiverse",
    phase: 5,
    releaseDate: "2024",
    // Hand-picked short path (see `essentials` in content/schema.ts).
    essentials: [
      "avengers-age-of-ultron",
      "avengers-endgame",
      "wandavision-s1",
      "doctor-strange-in-the-multiverse-of-madness",
    ],
    storyYear: 2026,
    seasons: [1],
    showId: "agatha-all-along",
    requires: ["wandavision-s1"],
    context: {
      ar: "تجمع أغاثا هاركنس عصبة من الساحرات وتنطلق نزولًا، ونزولًا، ونزولًا… على طريق الساحرات.",
    },
  },
  {
    id: "what-if-s3",
    titleEn: "What If…?: Season 3",
    titleAr: "ماذا لو…؟: الموسم الثالث",
    type: "animation",
    universe: "mcu",
    saga: "multiverse",
    phase: 5,
    releaseDate: "2024",
    // Hand-picked short path (see `essentials` in content/schema.ts).
    essentials: [
      "avengers-endgame",
      "loki-s1",
      "what-if-s1",
      "what-if-s2",
    ],
    storyYear: 2023,
    seasons: [3],
    showId: "what-if",
    requires: ["what-if-s2"],
    context: {
      ar: "مستوحى من القصص المصورة التي تحمل الاسم نفسه، يطرح كل فصل من هذا المسلسل التحريكي المكوّن من حكايات مستقلة سؤالًا حول لحظات شهيرة من الكون السينمائي لمارفل، فيعيد زيارتها ويقلبها رأسًا على عقب.",
    },
  },
  {
    id: "your-friendly-neighborhood-spider-man",
    titleEn: "Your Friendly Neighborhood Spider-Man",
    titleAr: "سبايدر مان الودود",
    type: "animation",
    universe: "mcu",
    saga: "multiverse",
    phase: 5,
    releaseDate: "2025",
    storyYear: 2016,
    seasons: [1],
    showId: "your-friendly-neighborhood-spider-man",
    context: {
      ar: "بيتر باركر في طريقه ليصبح بطلًا، لكن الطريق إلى ذلك أبعد ما يكون عن العادي.",
    },
  },
  {
    id: "your-friendly-neighborhood-spider-man-s2",
    titleEn: "Your Friendly Neighborhood Spider-Man: Season 2",
    titleAr: "سبايدر مان الودود: الموسم الثاني",
    type: "animation",
    universe: "mcu",
    saga: "multiverse",
    phase: 6,
    /* Dated by Marvel Animation for Disney+. */
    releaseDate: "2027-01-13",
    // Hand-picked short path (see `essentials` in content/schema.ts).
    essentials: [
      "your-friendly-neighborhood-spider-man",
    ],
    seasons: [2],
    showId: "your-friendly-neighborhood-spider-man",
    requires: ["your-friendly-neighborhood-spider-man"],
  },
  {
    id: "captain-america-brave-new-world",
    titleEn: "Captain America: Brave New World",
    titleAr: "كابتن أمريكا: عالم جديد شجاع",
    type: "film",
    universe: "mcu",
    saga: "multiverse",
    phase: 5,
    releaseDate: "2025",
    // Hand-picked short path (see `essentials` in content/schema.ts).
    essentials: [
      "the-incredible-hulk",
      "captain-america-the-winter-soldier",
      "captain-america-civil-war",
      "avengers-endgame",
      "the-falcon-and-the-winter-soldier-s1",
      "eternals",
    ],
    storyYear: 2027,
    // Hulk is a soft edge here for the same reason it is on the-avengers: it is
    // marked skippable, the thread draws it dashed, and a hard requirement on a
    // title we tell people to skip is a trap (rule `optional-with-dependents`).
    requires: ["the-falcon-and-the-winter-soldier-s1", "eternals"],
    enriches: ["the-incredible-hulk"],
    context: {
      ar: "بعد لقائه بالرئيس الأمريكي المنتخب حديثًا ثاديوس روس، يجد سام نفسه في قلب حادثة دولية. وعليه أن يكشف السبب وراء مؤامرة عالمية خبيثة قبل أن يدفع العقل المدبر الحقيقي العالم كله إلى الغضب.",
    },
  },
  {
    id: "daredevil-born-again-s1",
    titleEn: "Daredevil: Born Again, Season 1",
    titleAr: "ديرديفل: ولادة جديدة، الموسم الأول",
    type: "season",
    universe: "mcu",
    saga: "multiverse",
    phase: 5,
    releaseDate: "2025",
    // Hand-picked short path (see `essentials` in content/schema.ts).
    essentials: [
      "daredevil-s1",
      "daredevil-s2",
      "daredevil-s3",
      "the-punisher-s1",
      "hawkeye-s1",
      "echo-s1",
    ],
    storyYear: 2026,
    seasons: [1],
    showId: "daredevil-born-again",
    // Born Again is Daredevil season 4 in all but name: it continues Netflix's
    // season 3 directly, and Echo is where Kingpin was last seen. Season 3
    // pulls in The Defenders and Punisher season 1 (it builds on both), so
    // the side seasons (Jessica Jones 2-3, Luke Cage 2, Iron Fist 2,
    // Punisher 2) stay recommended rather than required.
    requires: ["echo-s1", "daredevil-s3"],
    enriches: ["the-punisher-s2"],
    editorNote: {
      en: "Before this one: Daredevil's three Netflix seasons, and The Defenders and Punisher season 1 that season 3 builds on.",
      ar: "قبل هذا المسلسل: مواسم ديرديفل الثلاثة على نتفليكس، ومعها المدافعون والموسم الأول من المعاقب اللذان يبني عليهما الموسم الثالث.",
      mentions: [
        "daredevil-s1",
        "daredevil-s2",
        "daredevil-s3",
        "the-defenders-s1",
        "the-punisher-s1",
      ],
    },
    context: {
      ar: "يناضل مات ميردوك، المحامي الكفيف ذو الحواس الخارقة، من أجل العدالة عبر مكتب المحاماة المزدحم الذي يديره، بينما يسعى زعيم المافيا السابق ويلسون فيسك وراء طموحاته السياسية في نيويورك. وحين تبدأ هويتاهما القديمتان بالظهور، يصبح الصدام بين الرجلين حتميًا.",
    },
  },
  {
    id: "thunderbolts",
    titleEn: "Thunderbolts*",
    titleAr: "ثاندربولتس*",
    type: "film",
    universe: "mcu",
    saga: "multiverse",
    phase: 5,
    releaseDate: "2025",
    // Hand-picked short path (see `essentials` in content/schema.ts).
    essentials: [
      "captain-america-the-winter-soldier",
      "captain-america-civil-war",
      "ant-man-and-the-wasp",
      "avengers-endgame",
      "black-widow",
      "the-falcon-and-the-winter-soldier-s1",
      "hawkeye-s1",
    ],
    storyYear: 2027,
    requires: [
      "the-falcon-and-the-winter-soldier-s1",
      "black-widow",
      "ant-man-and-the-wasp-quantumania",
    ],
    context: {
      ar: "بعدما يقعون في فخ قاتل، يخوض سبعة منبوذين فقدوا إيمانهم بكل شيء مهمة خطرة ستجبرهم على مواجهة أحلك زوايا ماضيهم.",
    },
  },
  {
    id: "ironheart-s1",
    titleEn: "Ironheart: Season 1",
    titleAr: "أيرونهارت: الموسم الأول",
    type: "season",
    universe: "mcu",
    saga: "multiverse",
    phase: 5,
    releaseDate: "2025",
    // Hand-picked short path (see `essentials` in content/schema.ts).
    essentials: [
      "black-panther",
      "avengers-endgame",
      "black-panther-wakanda-forever",
    ],
    storyYear: 2026,
    seasons: [1],
    showId: "ironheart",
    requires: ["black-panther-wakanda-forever"],
    context: {
      ar: "بعد أحداث «بلاك بانثر: واكاندا إلى الأبد»، تتواجه التكنولوجيا والسحر حين تعود ريري ويليامز، المخترعة الشابة العبقرية العازمة على ترك بصمتها في العالم، إلى مدينتها شيكاغو. رؤيتها الفريدة لصنع البدلات الحديدية مبهرة، لكنها في سعيها وراء طموحاتها تتورط مع باركر روبنز الغامض والجذاب، المعروف باسم «ذا هود».",
    },
  },
];

const phase6: Draft[] = [
  {
    id: "the-fantastic-four-first-steps",
    titleEn: "The Fantastic Four: First Steps",
    titleAr: "الأربعة الرائعون: الخطوات الأولى",
    type: "film",
    universe: "mcu",
    saga: "multiverse",
    phase: 6,
    releaseDate: "2025",
    storyYear: 1964,
    context: {
      ar: "على خلفية نابضة لعالم مستقبلي بطابع كلاسيكي مستوحى من الستينيات، تُضطر عائلة مارفل الأولى إلى الموازنة بين دورها كأبطال وقوة الرابط الذي يجمعها، بينما تدافع عن الأرض في وجه إله فضائي نهِم يُدعى جالاكتوس وتابعه الغامض، السيلفر سيرفر.",
    },
  },
  {
    id: "eyes-of-wakanda-s1",
    titleEn: "Eyes of Wakanda: Season 1",
    titleAr: "عيون واكاندا: الموسم الأول",
    type: "animation",
    universe: "mcu",
    saga: "multiverse",
    phase: 6,
    releaseDate: "2025",
    // Hand-picked short path (see `essentials` in content/schema.ts).
    essentials: [
      "black-panther",
    ],
    storyYear: -1000,
    seasons: [1],
    showId: "eyes-of-wakanda",
    requires: ["black-panther"],
    context: {
      ar: "تابعوا مغامرات محاربي واكاندا الشجعان عبر التاريخ في رحلة تجوب العالم، حيث ينفذون مهام خطرة لاستعادة قطع أثرية من الفايبرانيوم من أيدي أعداء واكاندا. إنهم الهاتوت زاراز، وهذه حكايتهم.",
    },
  },
  {
    id: "marvel-zombies-s1",
    titleEn: "Marvel Zombies: Season 1",
    titleAr: "مارفل زومبيز: الموسم الأول",
    type: "animation",
    universe: "mcu",
    saga: "multiverse",
    phase: 6,
    releaseDate: "2025",
    // Hand-picked short path (see `essentials` in content/schema.ts).
    essentials: [
      "avengers-endgame",
      "what-if-s1",
      "what-if-s3",
    ],
    storyYear: 2023,
    seasons: [1],
    showId: "marvel-zombies",
    requires: ["what-if-s3"],
    context: {
      ar: "بعدما يجتاح وباء الزومبي صفوف المنتقمين، تكتشف مجموعة يائسة من الناجين مفتاح القضاء على الموتى الأحياء أصحاب القوى الخارقة، فتنطلق في سباق عبر أرض خراب، مخاطرةً بأرواحها لإنقاذ عالمها.",
    },
  },
  {
    id: "marvel-zombies-the-winter-soldier",
    titleEn: "Marvel Zombies: The Winter Soldier",
    titleAr: "مارفل زومبيز: جندي الشتاء",
    /* The first of three annual Halloween specials announced at New York
       Comic Con in October 2026 (Moon Knight's in 2028, a Guardian's in
       2029). Halloween 2027 is official; no day yet, so the month. A special, not a second season, so no season number. Nothing
       says it needs the series first, so the series enriches it. */
    type: "special",
    universe: "mcu",
    saga: "multiverse",
    phase: 6,
    releaseDate: "2027-10",
    // Hand-picked short path (see `essentials` in content/schema.ts).
    essentials: [
      "what-if-s1",
      "marvel-zombies-s1",
    ],
    enriches: ["marvel-zombies-s1"],
    /* Supplied by hand: TMDB has no record of it yet. Marvel's NYCC 2026
       reveal poster, as the MCU wiki hosts it. When TMDB lists the special
       with a poster, drop this and let the sync carry it. */
    posterUrl:
      "https://static.wikia.nocookie.net/marvelcinematicuniverse/images/3/31/Marvel_Zombies_The_Winter_Soldier_NYCC_Reveal_Poster.jpg/revision/latest?cb=20261008203712",
  },
  {
    id: "marvel-zombies-the-fist-of-khonshu",
    titleEn: "Marvel Zombies: The Fist of Khonshu",
    titleAr: "مارفل زومبيز: قبضة خونشو",
    /* The second of the three Halloween specials. Halloween 2028, no day yet. */
    type: "special",
    universe: "mcu",
    saga: "multiverse",
    phase: 6,
    releaseDate: "2028-10",
    essentials: ["marvel-zombies-s1", "marvel-zombies-the-winter-soldier"],
    enriches: ["marvel-zombies-the-winter-soldier"],
    /* By hand until TMDB lists it, like the special before it. */
    posterUrl:
      "https://static.wikia.nocookie.net/marvelcinematicuniverse/images/0/04/Marvel_Zombies_The_Fist_of_Khonshu_NYCC_Reveal_Poster.jpg/revision/latest?cb=20261008203713",
    context: {
      en: "The second of three two-part Halloween specials that carry the zombie story on, with Moon Knight in the lead.",
      ar: "الثانية من ثلاث حلقات خاصة بالهالوين، كل منها في جزأين، تكمل قصة الزومبي، وبطلها موون نايت.",
    },
  },
  {
    id: "marvel-zombies-the-last-guardian",
    titleEn: "Marvel Zombies: The Last Guardian",
    titleAr: "مارفل زومبيز: الحارس الأخير",
    /* The third and last of them. Halloween 2029, no day yet. */
    type: "special",
    universe: "mcu",
    saga: "multiverse",
    phase: 6,
    releaseDate: "2029-10",
    essentials: ["marvel-zombies-s1", "marvel-zombies-the-fist-of-khonshu"],
    enriches: ["marvel-zombies-the-fist-of-khonshu"],
    posterUrl:
      "https://static.wikia.nocookie.net/marvelcinematicuniverse/images/c/c6/Marvel_Zombies_The_Last_Guardian_NYCC_Reveal_Poster.jpg/revision/latest?cb=20261008203711",
    context: {
      en: "The last of three two-part Halloween specials that carry the zombie story on, with one of the Guardians in the lead.",
      ar: "الأخيرة من ثلاث حلقات خاصة بالهالوين، كل منها في جزأين، تكمل قصة الزومبي، وبطلها أحد الحُرّاس.",
    },
  },
  {
    id: "zodiac",
    titleEn: "Zodiac",
    titleAr: "زودياك",
    /* Announced at New York Comic Con in October 2026 for 2028; no day yet. No season
       number: TMDB's one episode is a placeholder. */
    type: "series",
    universe: "mcu",
    saga: "multiverse",
    phase: 6,
    releaseDate: "2028",
    showId: "zodiac",
    tmdbId: 337844,
    tmdbType: "tv",
    /* The reveal poster; TMDB has only the logo on black. */
    posterUrl:
      "https://static.wikia.nocookie.net/marvelcinematicuniverse/images/9/95/Zodiac_NYCC_Reveal_Poster.jpg/revision/latest?cb=20261008203427",
    context: {
      ar: "جاسوسان يطاردان أهدافًا لديهم قدرات خاصة في عالم مارفل السينمائي.",
    },
  },
  {
    id: "wonder-man-s1",
    titleEn: "Wonder Man: Season 1",
    titleAr: "وندر مان: الموسم الأول",
    type: "season",
    universe: "mcu",
    saga: "multiverse",
    phase: 6,
    releaseDate: "2026",
    storyYear: 2027,
    seasons: [1],
    showId: "wonder-man",
    context: {
      ar: "سايمون وتريفور ممثلان يقف كل منهما عند طرف مختلف من مسيرته، ويطاردان أدوارًا قد تغيّر حياتهما.",
    },
  },
  {
    id: "daredevil-born-again-s2",
    titleEn: "Daredevil: Born Again, Season 2",
    titleAr: "ديرديفل: ولادة جديدة، الموسم الثاني",
    type: "season",
    universe: "mcu",
    saga: "multiverse",
    phase: 6,
    // Ran 2026-03-24 to 2026-05-05. The corpus had 2025, which was wrong.
    releaseDate: "2026-03-24",
    // Hand-picked short path (see `essentials` in content/schema.ts).
    essentials: [
      "daredevil-s1",
      "daredevil-s2",
      "daredevil-s3",
      "daredevil-born-again-s1",
    ],
    storyYear: 2027,
    seasons: [2],
    showId: "daredevil-born-again",
    requires: ["daredevil-born-again-s1"],
    context: {
      ar: "يناضل مات ميردوك، المحامي الكفيف ذو الحواس الخارقة، من أجل العدالة عبر مكتب المحاماة المزدحم الذي يديره، بينما يسعى زعيم المافيا السابق ويلسون فيسك وراء طموحاته السياسية في نيويورك. وحين تبدأ هويتاهما القديمتان بالظهور، يصبح الصدام بين الرجلين حتميًا.",
    },
  },
  {
    id: "daredevil-born-again-s3",
    titleEn: "Daredevil: Born Again, Season 3",
    titleAr: "ديرديفل: ولادة جديدة، الموسم الثالث",
    type: "season",
    universe: "mcu",
    saga: "multiverse",
    phase: 6,
    /* The final season, eight episodes, set for March 2027 with no day yet.
       The month until Marvel names one; the sync picks it up then. */
    releaseDate: "2027-03",
    // Hand-picked short path (see `essentials` in content/schema.ts).
    essentials: [
      "daredevil-s1",
      "daredevil-s2",
      "daredevil-s3",
      "daredevil-born-again-s1",
      "daredevil-born-again-s2",
    ],
    seasons: [3],
    showId: "daredevil-born-again",
    requires: ["daredevil-born-again-s2"],
  },
  {
    id: "the-punisher-one-last-kill",
    titleEn: "The Punisher: One Last Kill",
    titleAr: "المعاقب: آخر عملية قتل",
    type: "special",
    universe: "mcu",
    saga: "multiverse",
    phase: 6,
    releaseDate: "2026",
    // Hand-picked short path (see `essentials` in content/schema.ts).
    essentials: [
      "daredevil-s2",
      "the-punisher-s1",
      "the-punisher-s2",
      "daredevil-born-again-s1",
    ],
    storyYear: 2027,
    requires: ["daredevil-born-again-s2"],
    // Frank's own two Netflix seasons: better with them, not lost without.
    enriches: ["the-punisher-s2"],
    editorNote: {
      en: "Better with: The Punisher's two Netflix seasons, Frank's own story.",
      ar: "يُستحسن قبله: موسما المعاقب على نتفليكس، قصة فرانك نفسه.",
      mentions: ["the-punisher-s1", "the-punisher-s2"],
    },
    context: {
      ar: "بينما يبحث فرانك كاسل عن معنى لحياته أبعد من الانتقام، تجرّه قوة غير متوقعة إلى القتال من جديد.",
    },
  },
  {
    /** 2026-12-18. Delayed from May 2026 to the December window. */
    id: "avengers-doomsday",
    titleEn: "Avengers: Doomsday",
    titleAr: "المنتقمون: يوم الحساب",
    type: "film",
    universe: "mcu",
    saga: "multiverse",
    phase: 6,
    /* The US opening. The site counts from TMDB's earlier date (2026-12-15),
       the first public showing anywhere; see pickReleaseDate in build.ts. It
       opened in Saudi Arabia and the UAE on the 16th. */
    releaseDate: "2026-12-18",
    storyYear: 2028,
    requires: ["avengers-endgame", "the-fantastic-four-first-steps"],
    enriches: ["loki-s2", "deadpool-and-wolverine"],
    /* Fifteen titles, about 35 hours, against a complete path of ninety-two.
       The returning cast is the rule: the Avengers films for the team and for
       Doom's actor; the Fox X-Men for the mutants who come back; Loki for the
       multiverse; then everyone announced on the poster — Shang-Chi, Wakanda,
       Sam Wilson, the Thunderbolts, the Fantastic Four. */
    essentials: [
      // Disney+'s "Countdown to Avengers: Doomsday" row on its Marvel page,
      // as of 2026-12-13, minus its trailer and special look. "Loki" there
      // is the whole series, so both seasons.
      "captain-america-the-first-avenger",
      "the-avengers",
      "avengers-infinity-war",
      "avengers-endgame",
      "x-men",
      "x2",
      "loki-s1",
      "loki-s2",
      "shang-chi-and-the-legend-of-the-ten-rings",
      "spider-man-no-way-home",
      "doctor-strange-in-the-multiverse-of-madness",
      "black-panther-wakanda-forever",
      "deadpool-and-wolverine",
      "captain-america-brave-new-world",
      "thunderbolts",
      "the-fantastic-four-first-steps",
      "visionquest",
    ],
    context: {
      ar: "أبطال محبوبون من ثلاثة أكوان مختلفة يندفعون نحو صدام قاتل، ويواجهون خطرًا يهدد وجودهم لم يعرفوا له مثيلًا من قبل.",
    },
  },
  {
    /** 2027-12-17. */
    id: "avengers-secret-wars",
    titleEn: "Avengers: Secret Wars",
    titleAr: "المنتقمون: حروب سرية",
    type: "film",
    universe: "mcu",
    saga: "multiverse",
    phase: 6,
    releaseDate: "2027-12-17",
    storyYear: 2028,
    requires: ["avengers-doomsday"],
    /* Doomsday's short list, then Doomsday: one story in two films. */
    essentials: [
      "the-avengers",
      "avengers-infinity-war",
      "avengers-endgame",
      "x-men",
      "x2",
      "loki-s1",
      "loki-s2",
      "shang-chi-and-the-legend-of-the-ten-rings",
      "spider-man-no-way-home",
      "doctor-strange-in-the-multiverse-of-madness",
      "black-panther-wakanda-forever",
      "deadpool-and-wolverine",
      "captain-america-brave-new-world",
      "thunderbolts",
      "the-fantastic-four-first-steps",
      "avengers-doomsday",
    ],
    context: {
      ar: "فيلم قادم ضمن المرحلة السادسة من الكون السينمائي لمارفل، يختتم ملحمة الأكوان المتعددة.",
    },
  },
  /**
   * ANNOUNCED AT COMIC-CON 2026, and carried by Reuters, CBC and others the
   * same day — which is the bar for putting an unmade film in a corpus that
   * refuses invented data. What is confirmed is the title, the director, the
   * lead and the window. What is NOT confirmed is the rest of the cast, so
   * neither has a character list, and both will fill themselves in from the
   * credits the moment TMDB has them.
   */
  {
    id: "black-panther-3",
    titleEn: "Black Panther 3",
    titleAr: "النمر الأسود 3",
    type: "film",
    universe: "mcu",
    saga: "multiverse",
    phase: 6,
    releaseDate: "2028-12-15",
    // Hand-picked short path (see `essentials` in content/schema.ts).
    essentials: [
      "black-panther",
      "captain-america-civil-war",
      "avengers-infinity-war",
      "avengers-endgame",
      "black-panther-wakanda-forever",
      "ironheart-s1",
      "avengers-doomsday",
      "avengers-secret-wars",
    ],
    requires: ["black-panther-wakanda-forever"],
  },
  {
    id: "x-men-2028",
    titleEn: "X-Men (2028)",
    titleAr: "إكس مِن (2028)",
    /* The Marvel Studios X-Men, the first after Secret Wars. Filed with
       Ghost Rider and Black Panther 3 under the Multiverse Saga until
       Marvel names what comes after it. */
    type: "film",
    universe: "mcu",
    saga: "multiverse",
    phase: 6,
    releaseDate: "2028-05-05",
    // Hand-picked short path (see `essentials` in content/schema.ts).
    essentials: [
      "avengers-endgame",
      "the-marvels",
      "deadpool-and-wolverine",
      "the-fantastic-four-first-steps",
      "avengers-doomsday",
      "avengers-secret-wars",
    ],
    requires: ["avengers-secret-wars"],
  },
  {
    id: "ghost-rider-2028",
    titleEn: "Ghost Rider",
    titleAr: "غوست رايدر",
    type: "film",
    universe: "mcu",
    saga: "multiverse",
    phase: 6,
    /* No date beyond the year, so the first of it — the sync will correct
       this the moment Marvel names a day. */
    releaseDate: "2028-01-01",
  },
  {
    /** Disney+, 2026-10-14. Marvel Studios, not Marvel Television. */
    id: "visionquest",
    titleEn: "VisionQuest: Season 1",
    titleAr: "رحلة فيجن: الموسم الأول",
    type: "season",
    universe: "mcu",
    saga: "multiverse",
    phase: 6,
    releaseDate: "2026-10-14",
    // Hand-picked short path (see `essentials` in content/schema.ts).
    essentials: [
      "avengers-age-of-ultron",
      "captain-america-civil-war",
      "avengers-infinity-war",
      "wandavision-s1",
      "agatha-all-along-s1",
    ],
    storyYear: 2027,
    seasons: [1],
    showId: "visionquest",
    requires: ["wandavision-s1"],
    enriches: ["avengers-age-of-ultron"],
    context: {
      ar: "رأسه مطلوب بمكافأة، وعلى فيجن أن يواجه حقيقة طبيعته ويقاوم تأثير ألترون كي ينجو.",
    },
  },
  {
    id: "spider-man-brand-new-day",
    titleEn: "Spider-Man: Brand New Day",
    titleAr: "سبايدر مان: يوم جديد تمامًا",
    type: "film",
    universe: "mcu",
    saga: "multiverse",
    phase: 6,
    releaseDate: "2026",
    // Hand-picked short path (see `essentials` in content/schema.ts).
    essentials: [
      "captain-america-civil-war",
      "spider-man-homecoming",
      "avengers-infinity-war",
      "avengers-endgame",
      "spider-man-far-from-home",
      "spider-man-no-way-home",
      "daredevil-born-again-s1",
      "the-punisher-one-last-kill",
    ],
    storyYear: 2027,
    requires: ["spider-man-no-way-home"],
    // The Punisher is in it; his special is the latest word on Frank.
    enriches: ["the-punisher-one-last-kill"],
    context: {
      ar: "يتفرغ بيتر باركر لمكافحة الجريمة بصفته سبايدر مان في عالم لم يعد يتذكره، ومع ضغط رؤية أصدقائه القدامى يمضون في حياتهم من دونه، يبدأ فيه تحوّل قد لا يملك القدرة على كبحه. لكن هذا التحول قد يكون أيضًا الشيء الوحيد القادر على إيقاف تهديد جديد صادم يطال المدينة ومن يحبهم: شرير قوي لا يستطيع أحد حتى أن يراه.",
    },
  },
];

// ---------------------------------------------------------------------------
// Sony
// ---------------------------------------------------------------------------

const sony: Draft[] = [
  {
    id: "spider-man",
    titleEn: "Spider-Man",
    titleAr: "سبايدر مان",
    type: "film",
    universe: "sony",
    releaseDate: "2002",
    context: {
      ar: "بعد لدغة عنكبوت معدّل وراثيًا في أوسكورب، يكتسب بيتر باركر، طالب الثانوية المهووس بالدراسة والمحبوب رغم ذلك، قوى مذهلة تجعله البطل الخارق المعروف باسم سبايدر مان.",
    },
  },
  {
    id: "spider-man-2",
    titleEn: "Spider-Man 2",
    titleAr: "سبايدر مان 2",
    type: "film",
    universe: "sony",
    releaseDate: "2004",
    requires: ["spider-man"],
    context: {
      ar: "يمر بيتر باركر بأزمة هوية كبيرة. أنهكه كونه سبايدر مان، فيقرر أن يركن شخصيته البطولية جانبًا، تاركًا المدينة تعاني الخراب الذي يخلّفه الشرير دكتور أوكتوبوس. وفي الأثناء، لا يزال عاجزًا عن البوح بمشاعره لماري جين واتسون، الفتاة التي أحبها منذ الطفولة. كما يبدأ غضب ما بالاختمار في صدر صديقه المقرب هاري أوزبورن…",
    },
  },
  {
    id: "spider-man-3",
    titleEn: "Spider-Man 3",
    titleAr: "سبايدر مان 3",
    type: "film",
    universe: "sony",
    releaseDate: "2007",
    requires: ["spider-man-2"],
    context: {
      ar: "يواجه سبايدر مان، الذي يبدو أنه لا يُقهر، دفعة جديدة كليًا من الأشرار، بينهم ساندمان القادر على تغيير هيئته. وبينما يغيّر كائن فضائي قوى سبايدر مان الخارقة، يتعامل بيتر باركر مع غريمه إيدي بروك، ويجد نفسه أيضًا عالقًا في مثلث حب.",
    },
  },
  {
    id: "the-amazing-spider-man",
    titleEn: "The Amazing Spider-Man",
    titleAr: "سبايدر مان المذهل",
    type: "film",
    universe: "sony",
    releaseDate: "2013",
    context: {
      ar: "يصارع المراهق بيتر باركر هموم المدرسة الثانوية من جهة، وأزماتٍ خارقة مذهلة يخوضها بهويته الأخرى سبايدر مان من جهة أخرى.",
    },
  },
  {
    id: "the-amazing-spider-man-2",
    titleEn: "The Amazing Spider-Man 2",
    titleAr: "سبايدر مان المذهل 2",
    type: "film",
    universe: "sony",
    releaseDate: "2014",
    requires: ["the-amazing-spider-man"],
    context: {
      ar: "لا يعرف بيتر باركر طعم الراحة، فبين ملاحقة الأشرار بزيّ سبايدر مان وقضاء الوقت مع حبيبته غوين ستايسي، ينتظر التخرج من الثانوية بفارغ الصبر. لم ينسَ بيتر الوعد الذي قطعه لوالد غوين بأن يحميها بالابتعاد عنها، لكنه وعد لا يقدر على الوفاء به. وتتبدّل الأمور حين يظهر شرير جديد هو إلكترو، ويعود صديق قديم هو هاري أوزبورن، ويعثر بيتر على خيوط جديدة تخص ماضيه.",
    },
  },
  {
    id: "spider-man-into-the-spider-verse",
    titleEn: "Spider-Man: Into the Spider-Verse",
    titleAr: "سبايدر مان: عبر عالم العنكبوت",
    type: "animation",
    universe: "sony",
    releaseDate: "2018",
    context: {
      ar: "بينما يحاول مايلز موراليس، المراهق ابن بروكلين، أن يجد مكانه في الحياة وهو يوازن بين المدرسة والعائلة، يلدغه عنكبوت مشع على غير توقع، فتتفجر فيه قوى لا تُصدَّق تشبه قوى سبايدر مان الأوحد. وفيما يتخبط في فهم ما تعنيه قدراته الجديدة، يكتشف مصادمًا عملاقًا بناه المجنون ويلسون فيسك، الملقب بكينغ بن، يجرّ من غير قصد آخرين من شتى أرجاء عالم العنكبوت إلى بُعده.",
    },
  },
  {
    id: "spider-man-across-the-spider-verse",
    titleEn: "Spider-Man: Across the Spider-Verse",
    titleAr: "سبايدر مان: عبر عوالم العنكبوت",
    type: "animation",
    universe: "sony",
    releaseDate: "2023",
    requires: ["spider-man-into-the-spider-verse"],
    context: {
      ar: "بعد أن يلتقي غوين ستايسي من جديد، ينطلق سبايدر مان بروكلين، الجار الودود المتفرغ لمهمته، في رحلة خاطفة عبر الأكوان المتعددة، فيصادف جمعية العناكب، فريقًا من أبطال العنكبوت مهمته حماية وجود الأكوان المتعددة ذاته. لكن حين يختلف الأبطال على طريقة التصدي لخطر جديد، يجد مايلز نفسه في مواجهة بقية العناكب، فيمضي وحده لإنقاذ أعزّ الناس إليه.",
    },
  },
  {
    /* June 25 2027, moved back three weeks from June 4 — reported by CinemaCon
       coverage and confirmed since. The trilogy's last part. */
    id: "spider-man-beyond-the-spider-verse",
    titleEn: "Spider-Man: Beyond the Spider-Verse",
    titleAr: "سبايدر مان: ما وراء عالم العنكبوت",
    type: "animation",
    universe: "sony",
    releaseDate: "2027-06-25",
    requires: ["spider-man-across-the-spider-verse"],
    context: {
      ar: "تطارده جمعية العناكب بقيادة ميغيل أوهارا ويخذله أصدقاؤه، فيضيع مايلز في أحلك زوايا عالم العنكبوت باحثًا عن طريق العودة إلى بيته. ولأنه يعلم أن رسالته لم تمزّق عائلته فحسب بل عرّضتها للخطر أيضًا، يخوض سباقًا مع الوقت عبر أقصى أطراف الزمان والمكان ليقاتل من أجل كل ما هو عزيز عليه ويجمع شمله من جديد.",
    },
  },
  {
    id: "spider-noir-s1",
    titleEn: "Spider-Noir: Season 1",
    titleAr: "سبايدر نوار: الموسم الأول",
    type: "season",
    universe: "sony",
    releaseDate: "2026",
    seasons: [1],
    showId: "spider-noir",
    context: {
      ar: "في نيويورك ثلاثينيات القرن الماضي، يُرغَم بن رايلي، المحقق الخاص الذي تقدّم به العمر وخانه الحظ، على مواجهة حياته السابقة يوم كان البطل الخارق الوحيد في المدينة.",
    },
  },
  {
    id: "venom",
    titleEn: "Venom",
    titleAr: "فينوم",
    type: "film",
    universe: "sony",
    releaseDate: "2018",
    context: {
      ar: "يحاول الصحفي الاستقصائي إيدي بروك أن ينهض من جديد بعد فضيحة أطاحت به، لكنه يصبح عن غير قصد مضيفًا لفينوم، الكائن الفضائي المتكافل العنيف ذي القوة الهائلة. وسرعان ما يضطر إلى الاعتماد على قواه الجديدة لحماية العالم من منظمة غامضة تسعى إلى امتلاك متكافل لها.",
    },
  },
  {
    id: "venom-let-there-be-carnage",
    titleEn: "Venom: Let There Be Carnage",
    titleAr: "فينوم: ليكن هناك مجزرة",
    type: "film",
    universe: "sony",
    releaseDate: "2021",
    requires: ["venom"],
    context: {
      ar: "بعد أن وجد الكائن الفضائي المتكافل جسدًا يسكنه في الصحفي الاستقصائي إيدي بروك، عليه الآن أن يواجه عدوًا جديدًا هو كارنيج، الوجه الآخر للقاتل المتسلسل كليتوس كاسادي.",
    },
  },
  {
    id: "venom-the-last-dance",
    titleEn: "Venom: The Last Dance",
    titleAr: "فينوم: الرقصة الأخيرة",
    type: "film",
    universe: "sony",
    releaseDate: "2024",
    requires: ["venom-let-there-be-carnage"],
    context: {
      ar: "يعيش إيدي وفينوم حياة الهاربين، يطاردهما عالم كلٍّ منهما والطوق يضيق حولهما، حتى يُرغَم الثنائي على قرار موجع يُسدل الستار على رقصتهما الأخيرة.",
    },
  },
  {
    id: "morbius",
    titleEn: "Morbius",
    titleAr: "موربيوس",
    type: "film",
    universe: "sony",
    releaseDate: "2022",
    context: {
      ar: "يعاني الدكتور مايكل موربيوس مرضًا نادرًا وخطيرًا في الدم، ويصرّ على إنقاذ من يواجهون المصير نفسه، فيخوض مقامرة يائسة. لكن ما يبدو في البداية نجاحًا مذهلًا سرعان ما يتكشّف عن علاج قد يكون أسوأ من الداء.",
    },
  },
  {
    id: "madame-web",
    titleEn: "Madame Web",
    titleAr: "مدام ويب",
    type: "film",
    universe: "sony",
    releaseDate: "2024",
    context: {
      ar: "تُضطر المسعفة كاساندرا ويب إلى مواجهة حقائق تتكشّف عن ماضيها، فتنشأ بينها وبين ثلاث شابات ينتظرهن مستقبل حافل بالقوة رابطةٌ وثيقة… هذا إن نجون جميعًا من حاضر قاتل.",
    },
  },
  {
    id: "kraven-the-hunter",
    titleEn: "Kraven the Hunter",
    titleAr: "كرافين الصياد",
    type: "film",
    universe: "sony",
    releaseDate: "2024",
    context: {
      ar: "تدفع العلاقة المعقدة بين كرايفن كرافينوف وأبيه نيكولاي، رجل العصابات القاسي، إلى طريق الانتقام بعواقب دامية، فيسعى ليصبح لا أعظم صياد في العالم فحسب، بل أحد أكثر من فيه إثارةً للرعب.",
    },
  },
];

// ---------------------------------------------------------------------------
// Fox — Fantastic Four
// ---------------------------------------------------------------------------

const fantasticFour: Draft[] = [
  {
    id: "fantastic-four-2005",
    titleEn: "Fantastic Four",
    titleAr: "الأربعة الرائعون",
    type: "film",
    universe: "fox",
    releaseDate: "2005",
    storyRank: 1,
    context: {
      ar: "خلال رحلة إلى الفضاء، تغيّر الأشعة الكونية أربعة علماء: يكتسب ريد ريتشاردز القدرة على مطّ جسده، وتصبح سو ستورم قادرة على الاختفاء، ويتحكم جوني ستورم في النار، أما بن غريم فيتحول إلى… شيء خارق القوة. وصار على هؤلاء \"الأربعة الرائعين\" أن يتكاتفوا لإحباط خطط دكتور دووم الشريرة وإنقاذ العالم من دمار محتوم.",
    },
  },
  {
    id: "fantastic-four-rise-of-the-silver-surfer",
    titleEn: "Fantastic Four: Rise of the Silver Surfer",
    titleAr: "الأربعة الرائعون: صعود المتزلج الفضي",
    type: "film",
    universe: "fox",
    releaseDate: "2007",
    storyRank: 2,
    requires: ["fantastic-four-2005"],
    context: {
      ar: "يعود الأربعة الرائعون إلى الشاشة الكبيرة بينما يهدد الأرضَ عدو جديد جبار هو السيلفر سيرفر، الذي يبدو أن لا شيء قادر على إيقافه. لكن الأمور ليست كما تبدو، فهناك أعداء قدامى وجدد يشكّلون خطرًا أكبر مما يدركه هؤلاء الأبطال الشجعان.",
    },
  },
  {
    id: "fantastic-four-2015",
    titleEn: "Fantastic Four",
    titleAr: "الأربعة الرائعون",
    type: "film",
    universe: "fox",
    releaseDate: "2015",
    storyRank: 3,
    context: {
      ar: "ينتقل أربعة شبان منبوذين إلى كون خطير يغيّر أجسادهم على نحو صادم. وبعد أن انقلبت حياتهم رأسًا على عقب بلا رجعة، عليهم أن يتعلموا تطويع قدراتهم الجديدة المرعبة والعمل معًا لإنقاذ الأرض من صديق قديم صار عدوًا.",
    },
  },
];

// ---------------------------------------------------------------------------
// The Defenders Saga
// ---------------------------------------------------------------------------

const defenders: Draft[] = [
  {
    id: "daredevil-s1",
    titleEn: "Daredevil: Season 1",
    titleAr: "ديرديفل: الموسم الأول",
    type: "season",
    universe: "defenders",
    releaseDate: "2015",
    seasons: [1],
    showId: "daredevil",
    context: {
      ar: "يعمل مات موردوك محاميًا في النهار، أما في الليل فيجوب شوارع هيلز كيتشن باسم ديرديفل ليحارب الجريمة، مستعينًا بحواس شديدة الحدة اكتسبها بعد أن فقد بصره صغيرًا.",
    },
  },
  {
    id: "jessica-jones-s1",
    titleEn: "Jessica Jones: Season 1",
    titleAr: "جيسيكا جونز: الموسم الأول",
    type: "season",
    universe: "defenders",
    releaseDate: "2015",
    seasons: [1],
    showId: "jessica-jones",
    context: {
      ar: "بعد نهاية مأساوية لمسيرتها القصيرة كبطلة خارقة، تعيد جيسيكا جونز بناء حياتها الشخصية وعملها كمحققة، وتنجرّ إلى قضايا يتورط فيها أشخاص يملكون قدرات استثنائية في مدينة نيويورك.",
    },
  },
  {
    id: "daredevil-s2",
    titleEn: "Daredevil: Season 2",
    titleAr: "ديرديفل: الموسم الثاني",
    type: "season",
    universe: "defenders",
    releaseDate: "2016",
    seasons: [2],
    showId: "daredevil",
    requires: ["daredevil-s1"],
    context: {
      ar: "يعمل مات موردوك محاميًا في النهار، أما في الليل فيجوب شوارع هيلز كيتشن باسم ديرديفل ليحارب الجريمة، مستعينًا بحواس شديدة الحدة اكتسبها بعد أن فقد بصره صغيرًا.",
    },
  },
  {
    id: "luke-cage-s1",
    titleEn: "Luke Cage: Season 1",
    titleAr: "لوك كيج: الموسم الأول",
    type: "season",
    universe: "defenders",
    releaseDate: "2016",
    seasons: [1],
    showId: "luke-cage",
    requires: ["jessica-jones-s1"],
    context: {
      ar: "تمنح تجربةٌ تعرّضت للتخريب رجلًا متهمًا ظلمًا قوةً خارقة وجسدًا عصيًّا على الأذى، فيفرّ من السجن ليصبح بطلًا خارقًا يعمل بالأجر.",
    },
  },
  {
    id: "iron-fist-s1",
    titleEn: "Iron Fist: Season 1",
    titleAr: "آيرون فيست: الموسم الأول",
    type: "season",
    universe: "defenders",
    releaseDate: "2017",
    seasons: [1],
    showId: "iron-fist",
    context: {
      ar: "يعود داني راند إلى الظهور بعد 15 عامًا ظنّ فيها الجميع أنه مات. والآن، وقد امتلك قوة آيرون فيست، يسعى إلى استعادة ماضيه وتحقيق قدره.",
    },
  },
  {
    id: "the-defenders-s1",
    titleEn: "The Defenders: Season 1",
    titleAr: "المدافعون: الموسم الأول",
    type: "season",
    universe: "defenders",
    releaseDate: "2017",
    seasons: [1],
    showId: "the-defenders",
    requires: [
      "daredevil-s2",
      "jessica-jones-s1",
      "luke-cage-s1",
      "iron-fist-s1",
    ],
    context: {
      ar: "يوحّد ديرديفل وجيسيكا جونز ولوك كيج وآيرون فيست صفوفهم في وجه أعداء مشتركين، بينما تهدد مؤامرة شريرة مدينة نيويورك.",
    },
  },
  {
    id: "the-punisher-s1",
    titleEn: "The Punisher: Season 1",
    titleAr: "المعاقب: الموسم الأول",
    type: "season",
    universe: "defenders",
    releaseDate: "2017",
    // Hand-picked short path (see `essentials` in content/schema.ts).
    essentials: [
      "daredevil-s2",
    ],
    seasons: [1],
    showId: "the-punisher",
    requires: ["daredevil-s2"],
    context: {
      ar: "يسعى جندي سابق في مشاة البحرية إلى معاقبة المجرمين الذين قتلوا عائلته، فإذا به عالق في شباك مؤامرة عسكرية.",
    },
  },
  {
    id: "jessica-jones-s2",
    titleEn: "Jessica Jones: Season 2",
    titleAr: "جيسيكا جونز: الموسم الثاني",
    type: "season",
    universe: "defenders",
    releaseDate: "2018",
    // Hand-picked short path (see `essentials` in content/schema.ts).
    essentials: [
      "jessica-jones-s1",
      "the-defenders-s1",
    ],
    seasons: [2],
    showId: "jessica-jones",
    requires: ["the-defenders-s1"],
    context: {
      ar: "بعد نهاية مأساوية لمسيرتها القصيرة كبطلة خارقة، تعيد جيسيكا جونز بناء حياتها الشخصية وعملها كمحققة، وتنجرّ إلى قضايا يتورط فيها أشخاص يملكون قدرات استثنائية في مدينة نيويورك.",
    },
  },
  {
    id: "luke-cage-s2",
    titleEn: "Luke Cage: Season 2",
    titleAr: "لوك كيج: الموسم الثاني",
    type: "season",
    universe: "defenders",
    releaseDate: "2018",
    // Hand-picked short path (see `essentials` in content/schema.ts).
    essentials: [
      "luke-cage-s1",
      "the-defenders-s1",
    ],
    seasons: [2],
    showId: "luke-cage",
    requires: ["the-defenders-s1"],
    context: {
      ar: "تمنح تجربةٌ تعرّضت للتخريب رجلًا متهمًا ظلمًا قوةً خارقة وجسدًا عصيًّا على الأذى، فيفرّ من السجن ليصبح بطلًا خارقًا يعمل بالأجر.",
    },
  },
  {
    id: "iron-fist-s2",
    titleEn: "Iron Fist: Season 2",
    titleAr: "آيرون فيست: الموسم الثاني",
    type: "season",
    universe: "defenders",
    releaseDate: "2018",
    // Hand-picked short path (see `essentials` in content/schema.ts).
    essentials: [
      "iron-fist-s1",
      "the-defenders-s1",
    ],
    seasons: [2],
    showId: "iron-fist",
    requires: ["the-defenders-s1"],
    context: {
      ar: "يعود داني راند إلى الظهور بعد 15 عامًا ظنّ فيها الجميع أنه مات. والآن، وقد امتلك قوة آيرون فيست، يسعى إلى استعادة ماضيه وتحقيق قدره.",
    },
  },
  {
    id: "daredevil-s3",
    titleEn: "Daredevil: Season 3",
    titleAr: "ديرديفل: الموسم الثالث",
    type: "season",
    universe: "defenders",
    releaseDate: "2018",
    // Hand-picked short path (see `essentials` in content/schema.ts).
    essentials: [
      "daredevil-s1",
      "daredevil-s2",
      "the-defenders-s1",
    ],
    seasons: [3],
    showId: "daredevil",
    requires: ["the-defenders-s1", "the-punisher-s1"],
    context: {
      ar: "يعمل مات موردوك محاميًا في النهار، أما في الليل فيجوب شوارع هيلز كيتشن باسم ديرديفل ليحارب الجريمة، مستعينًا بحواس شديدة الحدة اكتسبها بعد أن فقد بصره صغيرًا.",
    },
  },
  {
    id: "the-punisher-s2",
    titleEn: "The Punisher: Season 2",
    titleAr: "المعاقب: الموسم الثاني",
    type: "season",
    universe: "defenders",
    releaseDate: "2019",
    // Hand-picked short path (see `essentials` in content/schema.ts).
    essentials: [
      "daredevil-s2",
      "the-punisher-s1",
    ],
    seasons: [2],
    showId: "the-punisher",
    requires: ["the-punisher-s1"],
    context: {
      ar: "يسعى جندي سابق في مشاة البحرية إلى معاقبة المجرمين الذين قتلوا عائلته، فإذا به عالق في شباك مؤامرة عسكرية.",
    },
  },
  {
    id: "jessica-jones-s3",
    titleEn: "Jessica Jones: Season 3",
    titleAr: "جيسيكا جونز: الموسم الثالث",
    type: "season",
    universe: "defenders",
    releaseDate: "2019",
    // Hand-picked short path (see `essentials` in content/schema.ts).
    essentials: [
      "jessica-jones-s1",
      "jessica-jones-s2",
    ],
    seasons: [3],
    showId: "jessica-jones",
    requires: ["jessica-jones-s2"],
    context: {
      ar: "بعد نهاية مأساوية لمسيرتها القصيرة كبطلة خارقة، تعيد جيسيكا جونز بناء حياتها الشخصية وعملها كمحققة، وتنجرّ إلى قضايا يتورط فيها أشخاص يملكون قدرات استثنائية في مدينة نيويورك.",
    },
  },
];

// ---------------------------------------------------------------------------
// Fox — X-Men, Deadpool, Wolverine
// ---------------------------------------------------------------------------

/**
 * `storyRank` here is the source document's own ordering, which for this block
 * is by EVENTS, not release: First Class → Origins: Wolverine → X-Men → X2.
 * The user reads it that way by default and can flip to release order, which
 * `releaseOrder` derives from `releaseDate` as it does everywhere else.
 *
 * These are deliberately NOT `requires` edges. First Class is not a
 * prerequisite of Origins: Wolverine — it merely comes first — and encoding a
 * reading order as a hard dependency would drag the whole block into every
 * `pathTo` result that touches any one of these films.
 */
const xmen: Draft[] = [
  {
    id: "x-men-first-class",
    titleEn: "X-Men: First Class",
    titleAr: "إكس مِن: الصف الأول",
    type: "film",
    universe: "fox",
    releaseDate: "2011",
    storyRank: 4,
    context: {
      ar: "قبل أن يحمل تشارلز زافيير وإريك لينشر اسمَي بروفيسور إكس وماغنيتو، كانا شابين يكتشفان قواهما للمرة الأولى. وقبل أن يصيرا عدوين لدودين، كانا أقرب صديقين، يعملان جنبًا إلى جنب مع متحولين آخرين، بعضهم مألوف وبعضهم جديد، لصدّ أعظم خطر عرفه العالم.",
    },
  },
  {
    id: "x-men-origins-wolverine",
    titleEn: "X-Men Origins: Wolverine",
    titleAr: "إكس مِن الأصول: وولفرين",
    type: "film",
    universe: "fox",
    releaseDate: "2009",
    storyRank: 5,
    context: {
      ar: "بعد أن سعى لوغان طوال 200 عام إلى عيش حياة عادية، ينطلق ليثأر لمقتل أحدهم، فيخضع لبرنامج \"السلاح إكس\" للمتحولين ويصبح وولفرين.",
    },
  },
  {
    id: "x-men",
    titleEn: "X-Men",
    titleAr: "إكس مِن",
    type: "film",
    universe: "fox",
    releaseDate: "2000",
    storyRank: 6,
    context: {
      ar: "يصل المتحولان روغ ووولفرين إلى أكاديمية خاصة تحتضن أمثالهما، يقيم فيها فريق من الأبطال الخارقين هو إكس مِن، وعليه أن يتصدى لمنظمة إرهابية تملك قوى مشابهة.",
    },
  },
  {
    id: "x2",
    titleEn: "X2",
    titleAr: "إكس 2",
    type: "film",
    universe: "fox",
    releaseDate: "2003",
    storyRank: 7,
    requires: ["x-men"],
    context: {
      ar: "يواجه البروفيسور تشارلز زافيير وفريقه من الأبطال الخارقين الموهوبين وراثيًا موجة متصاعدة من العداء للمتحولين يقودها العقيد ويليام سترايكر. ولا بد لستورم ووولفرين وجين غراي من التحالف مع ماغنيتو وميستيك لإفشال مخطط سترايكر الرامي إلى إبادة المتحولين جميعًا.",
    },
  },
  {
    id: "x-men-the-last-stand",
    titleEn: "X-Men: The Last Stand",
    titleAr: "إكس مِن: الموقف الأخير",
    type: "film",
    universe: "fox",
    releaseDate: "2006",
    storyRank: 8,
    requires: ["x2"],
    context: {
      ar: "حين يُكتشف علاج للتحوّل، تُرسم خطوط الصراع بين فريق إكس مِن بقيادة البروفيسور تشارلز زافيير وأخوية المتحولين التي يتزعمها ماغنيتو.",
    },
  },
  {
    id: "the-wolverine",
    titleEn: "The Wolverine",
    titleAr: "وولفرين",
    type: "film",
    universe: "fox",
    releaseDate: "2013",
    // Hand-picked short path (see `essentials` in content/schema.ts).
    essentials: [
      "x-men",
      "x-men-the-last-stand",
    ],
    storyRank: 9,
    requires: ["x-men-the-last-stand"],
    context: {
      ar: "في رحلة إلى اليابان المعاصرة تقلب حياته رأسًا على عقب، يواجه وولفرين عدوه الأخطر، وتُمتحن حدوده الجسدية والعاطفية، وحدوده كإنسان فانٍ.",
    },
  },
  {
    id: "x-men-days-of-future-past",
    titleEn: "X-Men: Days of Future Past",
    titleAr: "إكس مِن: أيام المستقبل الماضي",
    type: "film",
    universe: "fox",
    releaseDate: "2014",
    // Hand-picked short path (see `essentials` in content/schema.ts).
    essentials: [
      "x-men",
      "x2",
      "x-men-the-last-stand",
      "x-men-first-class",
    ],
    storyRank: 10,
    requires: ["x-men-first-class", "x-men-the-last-stand", "the-wolverine"],
    context: {
      ar: "يخوض فريق إكس مِن بأكمل تشكيلاته حربًا من أجل بقاء جنسه عبر حقبتين زمنيتين، إذ يتحد أفراده مع نسخهم الأصغر سنًا في معركة ملحمية لا بد أن تغيّر الماضي… لإنقاذ مستقبلنا.",
    },
  },
  {
    id: "x-men-apocalypse",
    titleEn: "X-Men: Apocalypse",
    titleAr: "إكس مِن: أبوكاليبس",
    type: "film",
    universe: "fox",
    releaseDate: "2016",
    // Hand-picked short path (see `essentials` in content/schema.ts).
    essentials: [
      "x-men-first-class",
      "x-men-days-of-future-past",
    ],
    storyRank: 11,
    requires: ["x-men-days-of-future-past"],
    // Hand-authored by the Arabic review — replacing the ar-SA seed.
    context: {
      ar: "يستيقظ كائن قديم بقوة هائلة، ويجد عالمًا مختلفًا عما عرفه.",
    },
  },
  {
    id: "x-men-dark-phoenix",
    titleEn: "X-Men: Dark Phoenix",
    titleAr: "إكس مِن: العنقاء المظلمة",
    type: "film",
    universe: "fox",
    releaseDate: "2019",
    // Hand-picked short path (see `essentials` in content/schema.ts).
    essentials: [
      "x-men-first-class",
      "x-men-days-of-future-past",
      "x-men-apocalypse",
    ],
    storyRank: 12,
    requires: ["x-men-apocalypse"],
    context: {
      ar: "يواجه فريق إكس مِن أعتى خصومه وأشدهم بأسًا حين تبدأ إحدى أفراده، جين غراي، بالخروج عن السيطرة. ففي مهمة إنقاذ في الفضاء الخارجي، تصيبها قوة كونية غامضة فتكاد تودي بحياتها. وما إن تعود إلى الأرض حتى تجعلها هذه القوة أقوى بما لا يُقاس، وأشد اضطرابًا بكثير. وعلى الفريق الآن أن يتكاتف لإنقاذ روحها، ومواجهة كائنات فضائية تريد استغلال قدرات جين الجديدة للسيطرة على المجرة.",
    },
  },
  {
    id: "deadpool",
    titleEn: "Deadpool",
    titleAr: "ديدبول",
    type: "film",
    universe: "fox",
    releaseDate: "2016",
    storyRank: 13,
    context: {
      ar: "قصة نشأة وايد ويلسون، العنصر السابق في القوات الخاصة الذي صار مرتزقًا، وخضع لتجربة غير مشروعة منحته قدرة على الشفاء السريع، فتقمّص شخصية ديدبول. وبقدراته الجديدة وحسّ فكاهة قاتم وملتوٍ، يطارد ديدبول الرجل الذي كاد يدمّر حياته.",
    },
  },
  {
    id: "deadpool-2",
    titleEn: "Deadpool 2",
    titleAr: "ديدبول 2",
    type: "film",
    universe: "fox",
    releaseDate: "2018",
    storyRank: 14,
    requires: ["deadpool"],
    context: {
      ar: "يخوض المرتزق سليط اللسان ديدبول معركة ضد كايبل الشرير الجبار وأشرار آخرين لإنقاذ حياة صبي.",
    },
  },
  {
    id: "the-new-mutants",
    titleEn: "The New Mutants",
    titleAr: "المتحولون الجدد",
    type: "film",
    universe: "fox",
    releaseDate: "2020",
    storyRank: 15,
    context: {
      ar: "يُحتجز خمسة متحولين شبان رغمًا عنهم في منشأة سرية، وفيها يكتشفون قدراتهم للمرة الأولى، فيقاتلون للإفلات من خطايا الماضي وإنقاذ أنفسهم.",
    },
  },
  {
    id: "logan",
    titleEn: "Logan",
    titleAr: "لوجان",
    type: "film",
    universe: "fox",
    releaseDate: "2017",
    // Hand-picked short path (see `essentials` in content/schema.ts).
    essentials: [
      "x-men",
      "x2",
      "x-men-days-of-future-past",
    ],
    storyRank: 16,
    requires: ["x-men-days-of-future-past"],
    context: {
      ar: "في المستقبل القريب، يرعى لوغان المنهَك البروفيسور إكس العليل في مخبأ على الحدود المكسيكية. لكن محاولاته للتواري عن العالم وعن إرثه تنقلب رأسًا على عقب حين تصل متحولة صغيرة تطاردها قوى مظلمة.",
    },
  },
];

// ---------------------------------------------------------------------------
// Marvel series, old and new — source lists these as ranges, so one node each
// ---------------------------------------------------------------------------

const series: Draft[] = [
  {
    id: "agents-of-shield",
    titleEn: "Agents of S.H.I.E.L.D.",
    titleAr: "عملاء شيلد",
    type: "series",
    universe: "marvel-tv",
    releaseDate: "2013",
    // Hand-picked short path (see `essentials` in content/schema.ts).
    essentials: [
      "iron-man",
      "the-avengers",
    ],
    seasons: [1, 2, 3, 4, 5, 6, 7],
    showId: "agents-of-shield",
    requires: ["captain-america-the-winter-soldier"],
    // Marvel Television, ABC, 2013. The edge into Marvel Studios' own film is
    // real and it now crosses a universe boundary, which is exactly the case an
    // editor's note exists for.
    editorNote: {
      en: "Before this one: Captain America: The Winter Soldier. Different company, same year, and season one is built to land on that film.",
      ar: "قبل هذا المسلسل: «كابتن أمريكا: جندي الشتاء». شركة مختلفة والسنة نفسها، والموسم الأول مبنيّ ليصل إلى ذلك الفيلم.",
      mentions: ["captain-america-the-winter-soldier"],
    },
    context: {
      ar: "يجمع العميل فيل كولسون من منظمة شيلد (قسم التدخل الاستراتيجي والإنفاذ والإمداد للأمن الداخلي) فريقًا من العملاء للتحقيق في كل جديد وغريب ومجهول حول العالم، ليحمي المألوف مما يفوق المألوف.",
    },
  },
  {
    id: "agent-carter",
    titleEn: "Marvel's Agent Carter",
    titleAr: "العميلة كارتر",
    type: "series",
    universe: "marvel-tv",
    releaseDate: "2015",
    seasons: [1, 2],
    showId: "agent-carter",
    requires: ["captain-america-the-first-avenger"],
    editorNote: {
      en: "Before this one: Captain America: The First Avenger. Peggy Carter's story starts there, and this is Marvel Television rather than Marvel Studios.",
      ar: "قبل هذا المسلسل: «كابتن أمريكا: المنتقم الأول». قصة بيغي كارتر تبدأ هناك، وهذا العمل من إنتاج مارفل تلفيجن لا مارفل ستوديوز.",
      mentions: ["captain-america-the-first-avenger"],
    },
    // Hand-authored by the Arabic review — TMDB had no overview at all.
    context: {
      ar: "تواصل بيغي كارتر عملها بعد الحرب، في زمن لا يمنح النساء بسهولة المكانة التي يستحققنها.",
    },
  },
  {
    id: "marvels-inhumans",
    titleEn: "Marvel's Inhumans: Season 1",
    titleAr: "إنهيومانز: الموسم الأول",
    type: "season",
    universe: "marvel-tv",
    releaseDate: "2017",
    // Hand-picked short path (see `essentials` in content/schema.ts).
    essentials: [
      "agents-of-shield",
    ],
    seasons: [1],
    showId: "marvels-inhumans",
    requires: ["agents-of-shield"],
    // Hand-authored by the Arabic review — TMDB had no overview at all.
    context: { ar: "عائلة ملكية ذات قدرات خاصة تواجه اضطرابًا يهدد مكانتها." },
  },
  {
    id: "runaways",
    titleEn: "Marvel's Runaways",
    titleAr: "الهاربون",
    type: "series",
    universe: "marvel-tv",
    releaseDate: "2017",
    seasons: [1, 2, 3],
    showId: "runaways",
    // Hand-authored by the Arabic review — TMDB had no overview at all.
    context: {
      ar: "مجموعة من المراهقين تكتشف أن عائلاتهم تخفي أسرارًا كبيرة.",
    },
  },
  {
    id: "cloak-and-dagger",
    titleEn: "Marvel's Cloak & Dagger",
    titleAr: "كلوك ودايجر",
    type: "series",
    universe: "marvel-tv",
    releaseDate: "2018",
    seasons: [1, 2],
    showId: "cloak-and-dagger",
    // Hand-authored by the Arabic review — TMDB had no overview at all.
    context: { ar: "شابان من خلفيتين مختلفتين تجمعهما حادثة غيّرت حياتهما." },
  },
  {
    id: "the-gifted",
    titleEn: "The Gifted",
    titleAr: "الموهوبون",
    type: "series",
    universe: "fox",
    releaseDate: "2017",
    storyRank: 17,
    seasons: [1, 2],
    showId: "the-gifted",
    // Hand-authored by the Arabic review — TMDB had no overview at all.
    context: { ar: "عائلة تهرب بعد اكتشاف قدرات غير عادية لدى أطفالها." },
  },
  {
    id: "legion",
    titleEn: "Legion",
    titleAr: "ليجن",
    type: "series",
    universe: "fox",
    releaseDate: "2017",
    storyRank: 18,
    seasons: [1, 2, 3],
    showId: "legion",
    context: {
      ar: "ديفيد هالر، المعروف باسم ليجن، شاب مضطرب قد يكون أكثر من مجرد إنسان. شُخّص بالفصام، فقضى سنوات يتنقل بين المصحات النفسية. لكن بعد لقاء غريب بمريضة أخرى، يواجه احتمال أن تكون الأصوات التي يسمعها والرؤى التي يراها حقيقية.",
    },
  },
];


/**
 * THE WIDER CANON — everything a person can actually sit down and watch.
 *
 * The site claims 'every film, series, one-shot and special', and at 173
 * titles that was false: the 1940s serial, the 1970s live-action run, four
 * anime series, two decades of Saturday-morning animation and a dozen more
 * were simply absent. These are all real, released, cast-carrying projects.
 *
 * NOT INCLUDED, deliberately: motion comics and mockumentary shorts. The
 * animated shorts and LEGO specials Disney+ carries are in `disneyShelf`.
 */
const widerCanon: Draft[] = [
  {
    id: "captain-america-1944",
    titleEn: "Captain America (1944)",
    titleAr: "كابتن أمريكا (1944)",
    universe: "legacy",
    releaseDate: "1944-02-05",
    /**
     * A FILM, AND PINNED, after getting this wrong twice.
     *
     * Typed as a film, a name-and-year search found nothing and its
     * 244-minute total tripped the featurette guard. Retyped as a series to
     * satisfy that, the TV endpoint handed it THE FALCON AND THE WINTER
     * SOLDIER — a 2021 show, with Anthony Mackie's cast attached to a 1944
     * serial. Both failures were the same mistake: reshaping the record to
     * suit a search instead of telling the search what the record is.
     *
     * TMDB holds it as a movie. 244 minutes is what fifteen chapters add up
     * to, and that is a fact about serials rather than a bad match.
     */
    type: "film",
    tmdbId: 106355,
    tmdbType: "movie",
    optional: true,
  },
  {
    id: "the-marvel-super-heroes-1966",
    titleEn: "The Marvel Super Heroes",
    titleAr: "أبطال مارفل الخارقون",
    type: "animation",
    universe: "animation",
    releaseDate: "1966-09-01",
    /* A SERIES, so it needs a season. Without one the sync treats a
       title as a film — searches the movie endpoint and never sums the
       per-episode runtimes, which is why 24 of these arrived with no
    /* See the note above: a series needs a season to be synced as one. */
    seasons: [1],
    showId: "the-marvel-super-heroes-1966",
    /* PINNED. Name-and-year search resolved this to the wrong work —
       the 1978 Hulk series matched the 2008 FILM and took Edward Norton
    /* PINNED: the name alone is ambiguous across decades. */
    tmdbId: 2164,
    tmdbType: "tv",
    optional: true,
    context: {
      ar: "مسلسل رسوم متحركة عُرف بحركته المحدودة جدًا، يجمع خمسة من أشهر أبطال مارفل كوميكس الخارقين: هالك المذهل، وثور الجبار، وكابتن أمريكا، والرجل الحديدي، ونيمور.",
    },
  },
  {
    id: "fantastic-four-1967",
    titleEn: "Fantastic Four (1967)",
    titleAr: "الأربعة الرائعون (1967)",
    type: "animation",
    universe: "animation",
    releaseDate: "1967-09-09",
    /* A SERIES, so it needs a season. Without one the sync treats a
       title as a film — searches the movie endpoint and never sums the
       per-episode runtimes, which is why 24 of these arrived with no
    /* See the note above: a series needs a season to be synced as one. */
    seasons: [1],
    showId: "fantastic-four-1967",
    optional: true,
  },
  {
    id: "spider-man-1967",
    titleEn: "Spider-Man (1967)",
    titleAr: "سبايدر مان (1967)",
    type: "animation",
    universe: "animation",
    releaseDate: "1967-09-09",
    /* A SERIES, so it needs a season. Without one the sync treats a
       title as a film — searches the movie endpoint and never sums the
       per-episode runtimes, which is why 24 of these arrived with no
    /* See the note above: a series needs a season to be synced as one. */
    seasons: [1, 2, 3],
    showId: "spider-man-1967",
    /* PINNED. Name-and-year search resolved this to the wrong work —
       the 1978 Hulk series matched the 2008 FILM and took Edward Norton
    /* PINNED: the name alone is ambiguous across decades. */
    tmdbId: 1482,
    tmdbType: "tv",
    optional: true,
    context: {
      ar: "لدغة من عنكبوت مشعّ تحوّل فتى مراهقًا إلى بطل خارق.",
    },
  },
  {
    id: "spider-man-1977",
    titleEn: "Spider-Man (1977)",
    titleAr: "سبايدر مان (1977)",
    type: "film",
    universe: "legacy",
    releaseDate: "1977-09-14",
    optional: true,
  },
  {
    id: "the-amazing-spider-man-1977",
    titleEn: "The Amazing Spider-Man (1977)",
    titleAr: "سبايدر مان المذهل (1977)",
    type: "series",
    universe: "legacy",
    releaseDate: "1977-09-14",
    /* A SERIES, so it needs a season. Without one the sync treats a
       title as a film — searches the movie endpoint and never sums the
       per-episode runtimes, which is why 24 of these arrived with no
    /* See the note above: a series needs a season to be synced as one. */
    seasons: [1, 2],
    showId: "the-amazing-spider-man-1977",
    optional: true,
  },
  {
    id: "the-incredible-hulk-1978",
    titleEn: "The Incredible Hulk (1978)",
    titleAr: "الهالك المذهل (1978)",
    type: "series",
    universe: "legacy",
    releaseDate: "1978-11-04",
    /* A SERIES, so it needs a season. Without one the sync treats a
       title as a film — searches the movie endpoint and never sums the
       per-episode runtimes, which is why 24 of these arrived with no
    /* See the note above: a series needs a season to be synced as one. */
    seasons: [1, 2, 3, 4, 5],
    showId: "the-incredible-hulk-1978",
    /* PINNED. Name-and-year search resolved this to the wrong work —
       the 1978 Hulk series matched the 2008 FILM and took Edward Norton
       with it. An id cannot be ambiguous. */
    tmdbId: 648,
    tmdbType: "tv",
    optional: true,
  },
  {
    id: "dr-strange-1978",
    titleEn: "Dr. Strange",
    titleAr: "الدكتور سترينج",
    type: "film",
    universe: "legacy",
    releaseDate: "1978-09-06",
    optional: true,
  },
  {
    id: "the-new-fantastic-four-1978",
    titleEn: "The New Fantastic Four",
    titleAr: "الأربعة الرائعون الجدد",
    type: "animation",
    universe: "animation",
    releaseDate: "1978-09-09",
    /* Thirteen episodes of about 22 minutes. TMDB has the series but none of its episode runtimes.
       See `runtimeFallbackMin` on the schema: a stated figure where the
       sync came back empty, kept separate from the fetched field so F7
       still holds. */
    runtimeFallbackMin: 286,
    optional: true,
  },
  {
    id: "spider-man-toei-1978",
    titleEn: "Spider-Man (Toei)",
    titleAr: "سبايدر مان (توي)",
    type: "series",
    universe: "legacy",
    releaseDate: "1978-05-17",
    /* A SERIES, so it needs a season. Without one the sync treats a
       title as a film — searches the movie endpoint and never sums the
       per-episode runtimes, which is why 24 of these arrived with no
    /* See the note above: a series needs a season to be synced as one. */
    seasons: [1],
    showId: "spider-man-toei-1978",
    optional: true,
  },
  {
    id: "captain-america-1979",
    titleEn: "Captain America (1979)",
    titleAr: "كابتن أمريكا (1979)",
    type: "film",
    universe: "legacy",
    releaseDate: "1979-01-19",
    optional: true,
  },
  {
    id: "captain-america-ii-1979",
    titleEn: "Captain America II: Death Too Soon",
    titleAr: "كابتن أمريكا 2: موت مبكر",
    type: "film",
    universe: "legacy",
    releaseDate: "1979-11-23",
    optional: true,
  },
  {
    id: "spider-woman-1979",
    titleEn: "Spider-Woman",
    titleAr: "المرأة العنكبوت",
    type: "animation",
    universe: "animation",
    releaseDate: "1979-09-22",
    /* A SERIES, so it needs a season. Without one the sync treats a
       title as a film — searches the movie endpoint and never sums the
       per-episode runtimes, which is why 24 of these arrived with no
    /* See the note above: a series needs a season to be synced as one. */
    seasons: [1],
    showId: "spider-woman-1979",
    optional: true,
  },
  {
    id: "fred-and-barney-meet-the-thing",
    titleEn: "Fred and Barney Meet the Thing",
    titleAr: "فريد وبارني يقابلان الثينغ",
    type: "animation",
    universe: "animation",
    releaseDate: "1979-09-08",
    /* A SERIES, so it needs a season. Without one the sync treats a
       title as a film — searches the movie endpoint and never sums the
       per-episode runtimes, which is why 24 of these arrived with no
    /* See the note above: a series needs a season to be synced as one. */
    seasons: [1],
    showId: "fred-and-barney-meet-the-thing",
    optional: true,
  },
  {
    id: "spider-man-1981",
    titleEn: "Spider-Man (1981)",
    titleAr: "سبايدر مان (1981)",
    type: "animation",
    universe: "animation",
    releaseDate: "1981-09-12",
    /* A SERIES, so it needs a season. Without one the sync treats a
       title as a film — searches the movie endpoint and never sums the
       per-episode runtimes, which is why 24 of these arrived with no
    /* See the note above: a series needs a season to be synced as one. */
    seasons: [1],
    showId: "spider-man-1981",
    /* PINNED. Name-and-year search resolved this to the wrong work —
       the 1978 Hulk series matched the 2008 FILM and took Edward Norton
    /* PINNED: the name alone is ambiguous across decades. */
    tmdbId: 3973,
    tmdbType: "tv",
    optional: true,
  },
  {
    id: "spider-man-amazing-friends",
    titleEn: "Spider-Man and His Amazing Friends",
    titleAr: "سبايدر مان وأصدقاؤه المذهلون",
    type: "animation",
    universe: "animation",
    releaseDate: "1981-09-12",
    /* A SERIES, so it needs a season. Without one the sync treats a
       title as a film — searches the movie endpoint and never sums the
       per-episode runtimes, which is why 24 of these arrived with no
    /* See the note above: a series needs a season to be synced as one. */
    seasons: [1, 2, 3],
    showId: "spider-man-amazing-friends",
    optional: true,
    context: {
      ar: "مسلسل رسوم متحركة أمريكي من إنتاج مارفل برودكشنز، يجمع اثنين من أشهر شخصيات مارفل كوميكس، سبايدر مان وآيسمان، مع شخصية جديدة ابتُكرت له هي فايرستار. وتحت اسم \"أصدقاء العنكبوت\"، يتصدى الثلاثي لأشرار كثيرين.",
    },
  },
  {
    id: "the-incredible-hulk-1982",
    titleEn: "The Incredible Hulk (1982)",
    titleAr: "الهالك المذهل (1982)",
    type: "animation",
    universe: "animation",
    releaseDate: "1982-09-18",
    /* A SERIES, so it needs a season. Without one the sync treats a
       title as a film — searches the movie endpoint and never sums the
       per-episode runtimes, which is why 24 of these arrived with no
    /* See the note above: a series needs a season to be synced as one. */
    seasons: [1],
    showId: "the-incredible-hulk-1982",
    /* PINNED. Name-and-year search resolved this to the wrong work —
       the 1978 Hulk series matched the 2008 FILM and took Edward Norton
       with it. An id cannot be ambiguous. */
    tmdbId: 11328,
    tmdbType: "tv",
    optional: true,
  },
  {
    id: "the-incredible-hulk-returns",
    titleEn: "The Incredible Hulk Returns",
    titleAr: "عودة الهالك المذهل",
    type: "film",
    universe: "legacy",
    releaseDate: "1988-05-22",
    optional: true,
  },
  {
    id: "the-trial-of-the-incredible-hulk",
    titleEn: "The Trial of the Incredible Hulk",
    titleAr: "محاكمة الهالك المذهل",
    type: "film",
    universe: "legacy",
    releaseDate: "1989-05-07",
    optional: true,
  },
  {
    id: "pryde-of-the-x-men",
    titleEn: "Pryde of the X-Men",
    titleAr: "كبرياء الإكس مِن",
    type: "animation",
    universe: "animation",
    releaseDate: "1989-09-16",
    /* A single 22-minute animated pilot. TMDB carries no runtime for it.
       See `runtimeFallbackMin` on the schema: a stated figure where the
       sync came back empty, kept separate from the fetched field so F7
       still holds. */
    runtimeFallbackMin: 22,
    optional: true,
  },
  {
    id: "the-death-of-the-incredible-hulk",
    titleEn: "The Death of the Incredible Hulk",
    titleAr: "موت الهالك المذهل",
    type: "film",
    universe: "legacy",
    releaseDate: "1990-02-18",
    optional: true,
  },
  {
    id: "spider-man-unlimited",
    titleEn: "Spider-Man Unlimited",
    titleAr: "سبايدر مان بلا حدود",
    type: "animation",
    universe: "animation",
    releaseDate: "1999-10-02",
    /* A SERIES, so it needs a season. Without one the sync treats a
       title as a film — searches the movie endpoint and never sums the
       per-episode runtimes, which is why 24 of these arrived with no
    /* See the note above: a series needs a season to be synced as one. */
    seasons: [1],
    showId: "spider-man-unlimited",
    optional: true,
    context: {
      ar: "يسافر سبايدر مان إلى الأرض المضادة لإنقاذ طاقم مكوك أرضي عالق هناك، فيكتشف نسخة مشوّهة من عالمه يحكمها الطغيان.",
    },
  },
  {
    id: "the-avengers-united-they-stand",
    titleEn: "The Avengers: United They Stand",
    titleAr: "المنتقمون: متّحدين يقفون",
    type: "animation",
    universe: "animation",
    releaseDate: "1999-10-30",
    /* A SERIES, so it needs a season. Without one the sync treats a
       title as a film — searches the movie endpoint and never sums the
       per-episode runtimes, which is why 24 of these arrived with no
    /* See the note above: a series needs a season to be synced as one. */
    seasons: [1],
    showId: "the-avengers-united-they-stand",
    optional: true,
  },
  {
    id: "mutant-x",
    titleEn: "Mutant X",
    titleAr: "ميوتانت إكس",
    type: "series",
    universe: "legacy",
    releaseDate: "2001-10-06",
    /* A SERIES, so it needs a season. Without one the sync treats a
       title as a film — searches the movie endpoint and never sums the
       per-episode runtimes, which is why 24 of these arrived with no
    /* See the note above: a series needs a season to be synced as one. */
    seasons: [1, 2, 3],
    showId: "mutant-x",
    /* PINNED. Name-and-year search resolved this to the wrong work —
       the 1978 Hulk series matched the 2008 FILM and took Edward Norton
    /* PINNED: the name alone is ambiguous across decades. */
    tmdbId: 1449,
    tmdbType: "tv",
    optional: true,
  },
  {
    id: "spider-man-2003",
    titleEn: "Spider-Man: The New Animated Series",
    titleAr: "سبايدر مان: المسلسل المتحرك الجديد",
    type: "animation",
    universe: "animation",
    releaseDate: "2003-07-11",
    /* A SERIES, so it needs a season. Without one the sync treats a
       title as a film — searches the movie endpoint and never sums the
       per-episode runtimes, which is why 24 of these arrived with no
    /* See the note above: a series needs a season to be synced as one. */
    seasons: [1],
    showId: "spider-man-2003",
    optional: true,
  },
  {
    id: "fantastic-four-worlds-greatest-heroes",
    titleEn: "Fantastic Four: World's Greatest Heroes",
    titleAr: "الأربعة الرائعون: أعظم أبطال العالم",
    type: "animation",
    universe: "animation",
    releaseDate: "2006-09-02",
    /* A SERIES, so it needs a season. Without one the sync treats a
       title as a film — searches the movie endpoint and never sums the
       per-episode runtimes, which is why 24 of these arrived with no
    /* See the note above: a series needs a season to be synced as one. */
    seasons: [1],
    showId: "fantastic-four-worlds-greatest-heroes",
    optional: true,
    context: {
      ar: "يخوض مستر فانتاستيك والمرأة الخفية والشعلة البشرية والشيء معارك ضد بعض من ألدّ أعدائهم، ومنهم دكتور دووم ورونان المُتّهِم ومالتيبل مان ورجل الخلد.",
    },
  },
  {
    id: "punisher-war-zone",
    titleEn: "Punisher: War Zone",
    titleAr: "المعاقب: منطقة حرب",
    type: "film",
    universe: "legacy",
    releaseDate: "2008-12-05",
    optional: true,
    context: {
      ar: "يشنّ فرانك كاسل، البطل المقتصّ الذي لا يرحم، حربه المنفردة على عالم الجريمة المنظمة، ويضع نصب عينيه زعيم العصابة المتهوّر بيلي روسوتي. وبعدما يتركه كاسل مشوّهًا تشويهًا مروّعًا، ينطلق روسوتي طلبًا للثأر باسمه الجديد: جيغسو. ومع \"فرقة ملاحقة المعاقب\" على أعقاب فرانك، وعجز مكتب التحقيقات الفيدرالي عن القبض على جيغسو، لا بد لفرانك من التصدي للجيش الرهيب الذي جنّده جيغسو قبل أن تفلت جرائم أخرى له من العقاب.",
    },
  },
  {
    id: "the-super-hero-squad-show",
    titleEn: "The Super Hero Squad Show",
    titleAr: "عرض فرقة الأبطال الخارقين",
    type: "animation",
    universe: "animation",
    releaseDate: "2009-09-14",
    /* A SERIES, so it needs a season. Without one the sync treats a
       title as a film — searches the movie endpoint and never sums the
       per-episode runtimes, which is why 24 of these arrived with no
    /* See the note above: a series needs a season to be synced as one. */
    seasons: [1, 2],
    showId: "the-super-hero-squad-show",
    optional: true,
  },
  {
    id: "iron-man-armored-adventures",
    titleEn: "Iron Man: Armored Adventures",
    titleAr: "الرجل الحديدي: مغامرات مدرّعة",
    type: "animation",
    universe: "animation",
    releaseDate: "2009-04-24",
    /* A SERIES, so it needs a season. Without one the sync treats a
       title as a film — searches the movie endpoint and never sums the
       per-episode runtimes, which is why 24 of these arrived with no
    /* See the note above: a series needs a season to be synced as one. */
    seasons: [1, 2],
    showId: "iron-man-armored-adventures",
    optional: true,
  },
  {
    id: "marvel-anime-iron-man",
    titleEn: "Marvel Anime: Iron Man",
    titleAr: "أنمي مارفل: الرجل الحديدي",
    type: "animation",
    universe: "animation",
    releaseDate: "2010-10-01",
    /* A SERIES, so it needs a season. Without one the sync treats a
       title as a film — searches the movie endpoint and never sums the
       per-episode runtimes, which is why 24 of these arrived with no
    /* See the note above: a series needs a season to be synced as one. */
    seasons: [1],
    showId: "marvel-anime-iron-man",
    optional: true,
  },
  {
    id: "marvel-anime-wolverine",
    titleEn: "Marvel Anime: Wolverine",
    titleAr: "أنمي مارفل: وولفرين",
    type: "animation",
    universe: "animation",
    releaseDate: "2011-01-07",
    /* A SERIES, so it needs a season. Without one the sync treats a
       title as a film — searches the movie endpoint and never sums the
       per-episode runtimes, which is why 24 of these arrived with no
    /* See the note above: a series needs a season to be synced as one. */
    seasons: [1],
    showId: "marvel-anime-wolverine",
    optional: true,
  },
  {
    id: "marvel-anime-x-men",
    titleEn: "Marvel Anime: X-Men",
    titleAr: "أنمي مارفل: إكس مِن",
    type: "animation",
    universe: "animation",
    releaseDate: "2011-04-01",
    /* A SERIES, so it needs a season. Without one the sync treats a
       title as a film — searches the movie endpoint and never sums the
       per-episode runtimes, which is why 24 of these arrived with no
    /* See the note above: a series needs a season to be synced as one. */
    seasons: [1],
    showId: "marvel-anime-x-men",
    optional: true,
  },
  {
    id: "marvel-anime-blade",
    titleEn: "Marvel Anime: Blade",
    titleAr: "أنمي مارفل: بليد",
    type: "animation",
    universe: "animation",
    releaseDate: "2011-07-01",
    /* A SERIES, so it needs a season. Without one the sync treats a
       title as a film — searches the movie endpoint and never sums the
       per-episode runtimes, which is why 24 of these arrived with no
    /* See the note above: a series needs a season to be synced as one. */
    seasons: [1],
    showId: "marvel-anime-blade",
    optional: true,
  },
  {
    id: "iron-man-hulk-heroes-united",
    titleEn: "Iron Man & Hulk: Heroes United",
    titleAr: "الرجل الحديدي وهالك: أبطال متّحدون",
    type: "animation",
    universe: "animation",
    releaseDate: "2013-12-03",
    optional: true,
    context: {
      ar: "على الرجل الحديدي الذي لا يُقهر وهالك المذهل أن يتحدا لإنقاذ الأرض من أخطر تهديد واجهته حتى الآن! فحين يحاول عالِمان من هايدرا شحن مفاعل ستارك القوسي بطاقة غاما التي يحملها هالك، يطلقان كائنًا من الكهرباء الخالصة يُدعى زاكس… متعطشًا للدمار. ولا يقف في وجه زاكس ومخططه لإغراق الكوكب في الظلام سوى الرجل الحديدي وهالك معًا. لكن على الثنائي البطولي أولًا أن يشق طريقه عبر وحوش الويندِغو المزمجرة، وروبوتات فتاكة، والعملاق ذي الحراشف أبومينيشن. فهل ينجح اثنان من أعتى أبطال مارفل في العمل معًا من دون أن يسحق أحدهما الآخر قبل فوات الأوان؟",
    },
  },
  {
    id: "iron-man-captain-america-heroes-united",
    titleEn: "Iron Man & Captain America: Heroes United",
    titleAr: "الرجل الحديدي وكابتن أمريكا: أبطال متّحدون",
    type: "animation",
    universe: "animation",
    releaseDate: "2014-07-29",
    optional: true,
  },
  {
    id: "marvel-disk-wars-the-avengers",
    titleEn: "Marvel Disk Wars: The Avengers",
    titleAr: "حروب أقراص مارفل: المنتقمون",
    type: "animation",
    universe: "animation",
    releaseDate: "2014-04-02",
    /* A SERIES, so it needs a season. Without one the sync treats a
       title as a film — searches the movie endpoint and never sums the
       per-episode runtimes, which is why 24 of these arrived with no
    /* See the note above: a series needs a season to be synced as one. */
    seasons: [1],
    showId: "marvel-disk-wars-the-avengers",
    optional: true,
  },
  {
    id: "marvel-super-hero-adventures-frost-fight",
    titleEn: "Marvel Super Hero Adventures: Frost Fight!",
    titleAr: "مغامرات أبطال مارفل: معركة الصقيع",
    type: "animation",
    universe: "animation",
    releaseDate: "2015-12-15",
    optional: true,
  },
  {
    id: "powers",
    titleEn: "Powers",
    titleAr: "باورز",
    type: "series",
    universe: "legacy",
    releaseDate: "2015-03-10",
    /* A SERIES, so it needs a season. Without one the sync treats a
       title as a film — searches the movie endpoint and never sums the
       per-episode runtimes, which is why 24 of these arrived with no
    /* See the note above: a series needs a season to be synced as one. */
    seasons: [1, 2],
    showId: "powers",
    optional: true,
  },
  {
    id: "hulk-where-monsters-dwell",
    titleEn: "Hulk: Where Monsters Dwell",
    titleAr: "هالك: حيث تسكن الوحوش",
    type: "animation",
    universe: "animation",
    releaseDate: "2016-10-21",
    optional: true,
  },
  {
    id: "marvel-future-avengers",
    titleEn: "Marvel Future Avengers",
    titleAr: "منتقمو مارفل المستقبليون",
    type: "animation",
    universe: "animation",
    releaseDate: "2017-07-01",
    /* A SERIES, so it needs a season. Without one the sync treats a
       title as a film — searches the movie endpoint and never sums the
       per-episode runtimes, which is why 24 of these arrived with no
    /* See the note above: a series needs a season to be synced as one. */
    seasons: [1, 2],
    showId: "marvel-future-avengers",
    optional: true,
  },
  {
    id: "avengers-black-panthers-quest",
    titleEn: "Marvel's Avengers: Black Panther's Quest",
    titleAr: "منتقمو مارفل: رحلة النمر الأسود",
    type: "animation",
    universe: "animation",
    releaseDate: "2018-09-23",
    /* A SERIES, so it needs a season. Without one the sync treats a
       title as a film — searches the movie endpoint and never sums the
       per-episode runtimes, which is why 24 of these arrived with no
       runtime. */
    /* Black Panther's Quest is SEASON 5 of Avengers Assemble on TMDB (show
       59427), not a show of its own. As `seasons: [1]` it synced Avengers
       Assemble's first season, dated 2013, and that season was counted
       twice. Season 5 on the shared show fixes both. */
    seasons: [5],
    showId: "avengers-assemble",
    optional: true,
    context: {
      ar: "مغامرات جديدة لأقوى فريق من الأبطال الخارقين في كون مارفل. بتشكيلة من النجوم تضم الرجل الحديدي وكابتن أمريكا وثور وهالك وهوك آي وفالكون، وتنضم إليهم أحيانًا الأرملة السوداء، حين يحلو لها ذلك فقط، يشكّل المنتقمون فريقًا بكل ما للكلمة من معنى، وينقذون العالم من أعظم الأخطار التي يمكن تخيّلها، أخطارٍ لا يقوى بطل خارق وحده على الصمود أمامها.",
    },
  },
  {
    id: "spidey-and-his-amazing-friends",
    titleEn: "Marvel's Spidey and His Amazing Friends",
    titleAr: "سبايدي وأصدقاؤه المذهلون",
    type: "animation",
    universe: "animation",
    releaseDate: "2021-08-06",
    /* A SERIES, so it needs a season. Without one the sync treats a
       title as a film — searches the movie endpoint and never sums the
       per-episode runtimes, which is why 24 of these arrived with no
    /* See the note above: a series needs a season to be synced as one. */
    seasons: [1, 2, 3, 4, 5],
    showId: "spidey-and-his-amazing-friends",
    optional: true,
  },
  {
    id: "moon-girl-and-devil-dinosaur",
    titleEn: "Moon Girl and Devil Dinosaur",
    titleAr: "مون غيرل وديفل ديناصور",
    type: "animation",
    universe: "animation",
    releaseDate: "2023-02-10",
    /* A SERIES, so it needs a season. Without one the sync treats a
       title as a film — searches the movie endpoint and never sums the
       per-episode runtimes, which is why 24 of these arrived with no
       runtime at all. */
    seasons: [1, 2],
    showId: "moon-girl-and-devil-dinosaur",
    optional: true,
  },
];

// ---------------------------------------------------------------------------
// Legacy — 1998–2011
// ---------------------------------------------------------------------------

const legacy: Draft[] = [
  {
    id: "blade",
    titleEn: "Blade",
    titleAr: "بليد",
    type: "film",
    universe: "legacy",
    releaseDate: "1998",
    context: {
      ar: "يصبح بليد، \"سائر النهار\" الذي يجمع بين نصف مصاص دماء ونصف إنسان، حاميًا للبشرية في وجه جيش من مصاصي الدماء يعمل في الخفاء.",
    },
  },
  {
    id: "blade-ii",
    titleEn: "Blade II",
    titleAr: "بليد 2",
    type: "film",
    universe: "legacy",
    releaseDate: "2002",
    requires: ["blade"],
    // Hand-authored by the Arabic review — replacing the ar-SA seed.
    context: {
      ar: "يجد صائد مصاصي الدماء نفسه مضطرًا للتعاون مع من لا يثق بهم.",
    },
  },
  {
    id: "daredevil-2003",
    titleEn: "Daredevil",
    titleAr: "ديرديفل",
    type: "film",
    universe: "legacy",
    releaseDate: "2003",
    // Hand-authored by the Arabic review — TMDB had no overview at all.
    context: {
      ar: "محامٍ كفيف يستخدم مهاراته الخاصة لمواجهة الجريمة في المدينة.",
    },
  },
  {
    id: "hulk-2003",
    titleEn: "Hulk",
    titleAr: "هالك",
    type: "film",
    universe: "legacy",
    releaseDate: "2003",
    context: {
      ar: "يتعرض بروس بانر، الباحث في علم الوراثة صاحب الماضي المأساوي، لجرعة هائلة من الإشعاع في مختبره، فيصير يتحول كلما غضب إلى وحش أخضر هائج.",
    },
  },
  {
    id: "blade-trinity",
    titleEn: "Blade: Trinity",
    titleAr: "بليد: الثالوث",
    type: "film",
    universe: "legacy",
    releaseDate: "2004",
    requires: ["blade-ii"],
    context: {
      ar: "ظل بليد سنوات يحارب مصاصي الدماء تحت جنح الليل. لكنه الآن، وقد صار هدفًا لمكتب التحقيقات الفيدرالي، يُجبَر على الخروج إلى وضح النهار، فيضطر إلى التحالف مع جماعة من صائدي مصاصي الدماء البشر لم يكن يعلم بوجودها: \"متعقبو الليل\". ومع أبيغيل وهانيبال، وهما من أمهر أفرادها تدريبًا، يتتبع بليد أثر الدم وصولًا إلى الكائن العتيق الذي يطارده هو الآخر: مصاص الدماء الأول، دراكولا.",
    },
  },
  {
    id: "the-punisher-2004",
    titleEn: "The Punisher (2004)",
    titleAr: "المعاقب (2004)",
    type: "film",
    universe: "legacy",
    releaseDate: "2004",
    context: {
      ar: "حين تُذبح زوجة فرانك كاسل وابنه، وهو عميل متخفٍّ في مكتب التحقيقات الفيدرالي، يصبح \"المعاقب\": منتقمًا لا يرحم، لا يتورع عن شيء في سبيل الثأر لعائلته.",
    },
  },
  {
    id: "elektra",
    titleEn: "Elektra",
    titleAr: "إلكترا",
    type: "film",
    universe: "legacy",
    releaseDate: "2005",
    requires: ["daredevil-2003"],
    // Hand-authored by the Arabic review — TMDB had no overview at all.
    context: {
      ar: "قاتلة مأجورة تجد نفسها أمام مهمة تجعلها تعيد التفكير في خياراتها.",
    },
  },
  {
    id: "ghost-rider",
    titleEn: "Ghost Rider",
    titleAr: "غوست رايدر",
    type: "film",
    universe: "legacy",
    releaseDate: "2007",
    context: {
      ar: "لإنقاذ أبيه المحتضر، يبيع جوني بليز، سائق الدراجات الاستعراضي الشاب، روحه لميفيستوفيليس، ويفترق بحزن عن روكسان سيمبسون، حب حياته ذات القلب النقي. وبعد سنوات، تتقاطع طرقه من جديد مع روكسان، وقد صارت صحفية طموحًا، ومع ميفيستوفيليس أيضًا، الذي يعرض عليه تحرير روحه إن صار غوست رايدر الأسطوري المشتعل.",
    },
  },
  {
    /**
     * A Blinky Productions short by Chris R. Notarile, 11 minutes, 2009.
     *
     * TMDB has no record of it at all, so `tmdbId` stays null and the poster,
     * the runtime and the providers come back empty. IMDb does have it, which
     * is why `imdbId` is set by hand: the ratings sync keys on that and picks
     * up the real 4.6. This is the only title in the corpus whose id is
     * hand-written, and the reason is written here so nobody deletes it as
     * clutter.
     */
    id: "elektra-the-hand-and-the-devil",
    titleEn: "Elektra: The Hand & the Devil",
    titleAr: "إلكترا: اليد والشيطان",
    type: "short",
    universe: "legacy",
    releaseDate: "2009",
    /* Eleven minutes. TMDB has no runtime for this short and IMDb does — see
       `runtimeFallbackMin` on the schema for why this is a separate field and
       not `runtimeMin`. */
    runtimeFallbackMin: 11,
    imdbId: "tt1513070",
    // Supplied by hand, because no service the sync reads has this poster.
    posterUrl:
      "https://m.media-amazon.com/images/M/MV5BYjdjZGZmOTAtYjE2OS00Zjc4LTg1NTktNzA3MDkwNTExZTJmXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
    optional: true,
    requires: ["daredevil-2003"],
  },
  {
    id: "ghost-rider-spirit-of-vengeance",
    titleEn: "Ghost Rider: Spirit of Vengeance",
    titleAr: "غوست رايدر: روح الانتقام",
    type: "film",
    universe: "legacy",
    releaseDate: "2011",
    requires: ["ghost-rider"],
    context: {
      ar: "حين يعود الشيطان ساعيًا إلى السيطرة على العالم في هيئة بشرية، يخرج جوني بليز من مخبئه على مضض ليتحول إلى غوست رايدر، البطل الخارق ذي القوى الغيبية الذي ينفث اللهب، وينقذ صبيًا في العاشرة من نهاية مشؤومة.",
    },
  },
];

// ---------------------------------------------------------------------------
// Animation
// ---------------------------------------------------------------------------

const animation: Draft[] = [
  {
    id: "x-men-the-animated-series",
    titleEn: "X-Men: The Animated Series",
    titleAr: "إكس مِن: المسلسل الكرتوني",
    type: "series",
    universe: "animation",
    releaseDate: "1992",
    seasons: [1, 2, 3, 4, 5],
    showId: "x-men-animated",
    // Hand-authored by the Arabic review — TMDB had no overview at all.
    context: {
      ar: "مسلسل الرسوم المتحركة الكلاسيكي من التسعينيات الذي قدّم عالم المتحولين لجيل كامل.",
    },
  },
  {
    id: "spider-man-1994",
    titleEn: "Spider-Man: The Animated Series (1994)",
    titleAr: "سبايدر مان: المسلسل الكرتوني",
    type: "series",
    universe: "animation",
    releaseDate: "1994",
    seasons: [1, 2, 3, 4, 5],
    showId: "spider-man-1994",
    context: {
      ar: "بعد أن يلدغه عنكبوت معدّل جينيًا، يكتسب بيتر باركر قوى خارقة تشبه قدرات العنكبوت، فيسخّرها لمحاربة الجريمة وهو يحاول التوفيق بينها وبين متاعب حياته الشخصية.",
    },
  },
  {
    id: "the-spectacular-spider-man",
    titleEn: "The Spectacular Spider-Man",
    titleAr: "سبايدر مان المذهل (2008)",
    type: "series",
    universe: "animation",
    releaseDate: "2008",
    seasons: [1, 2],
    showId: "the-spectacular-spider-man",
    context: {
      ar: "أمضى بيتر باركر، الفتى غير العادي ذو الستة عشر عامًا، الصيف في التصدي للمجرمين العاديين بقواه المكتشفة حديثًا. والآن، مع دخوله سنته الثالثة في الثانوية، عليه أن يخفي هويته السرية ويواجه أشرارًا خارقين في العالم الحقيقي.",
    },
  },
  {
    id: "ultimate-spider-man",
    titleEn: "Ultimate Spider-Man",
    titleAr: "سبايدر مان المطلق",
    type: "series",
    universe: "animation",
    releaseDate: "2012",
    seasons: [1, 2, 3, 4],
    showId: "ultimate-spider-man",
    context: {
      ar: "يتلقى سبايدر مان تدريبه على يد شيلد، ويحارب الشر إلى جانب فريق جديد من زملائه المراهقين.",
    },
  },
  {
    id: "spider-man-2017",
    titleEn: "Spider-Man (2017)",
    titleAr: "سبايدر مان (2017)",
    type: "series",
    universe: "animation",
    releaseDate: "2017",
    seasons: [1, 2, 3],
    showId: "spider-man-2017",
    context: {
      ar: "بيتر باركر مراهق ذكي وشجاع رغم قلة ثقته بنفسه، وطالب جديد في مدرسة ميدتاون الثانوية، يلدغه عنكبوت مشع فيمنحه قوى خارقة. وبعد وفاة عمه يصبح بطلًا اسمه سبايدر مان، وعليه أن يتأقلم مع أسلوب حياته الجديد.",
    },
  },
  {
    id: "x-men-97",
    titleEn: "X-Men '97: Season 1",
    titleAr: "إكس مِن '97: الموسم الأول",
    type: "animation",
    universe: "animation",
    releaseDate: "2024",
    seasons: [1],
    showId: "x-men-97",
    requires: ["x-men-the-animated-series"],
    context: {
      ar: "يواجه فريق إكس مِن، وهم عصبة من المتحولين يسخّرون مواهبهم الخارقة لحماية عالم يكرههم ويخشاهم، تحديًا لم يعرفوا له مثيلًا، ويُرغَمون على مواجهة مستقبل جديد خطير لم يكن في الحسبان.",
    },
  },
  // -------------------------------------------------------------------------
  // Marvel Animated Features — the direct-to-video films, 2006 to 2018.
  //
  // A separate line from the series and easy to miss entirely: none of them is
  // canon to anything, several are the only animated origin a character has,
  // and Hulk Vs. is two shorts in one release. TMDB ids are hand-set because
  // several share a name with a live-action film ("Doctor Strange", "The
  // Invincible Iron Man") and the search cannot tell them apart.
  // -------------------------------------------------------------------------
  {
    id: "hulk-vs",
    titleEn: "Hulk Vs.",
    titleAr: "هالك ضد",
    type: "animation",
    universe: "animation",
    tmdbId: 394355,
    tmdbType: "movie",
    releaseDate: "2009-01-27",
    optional: true,
  },
  {
    id: "ultimate-avengers",
    titleEn: "Ultimate Avengers: The Movie",
    titleAr: "المنتقمون النهائيون",
    type: "animation",
    universe: "animation",
    tmdbId: 14609,
    tmdbType: "movie",
    releaseDate: "2006-02-21",
    optional: true,
  },
  {
    id: "ultimate-avengers-2",
    titleEn: "Ultimate Avengers 2",
    titleAr: "المنتقمون النهائيون 2",
    type: "animation",
    universe: "animation",
    tmdbId: 14611,
    tmdbType: "movie",
    releaseDate: "2006-08-08",
    optional: true,
  },
  {
    id: "planet-hulk",
    titleEn: "Planet Hulk",
    titleAr: "كوكب هالك",
    type: "animation",
    universe: "animation",
    tmdbId: 30675,
    tmdbType: "movie",
    releaseDate: "2010-02-02",
    optional: true,
  },
  {
    id: "doctor-strange-2007",
    titleEn: "Doctor Strange: The Sorcerer Supreme",
    titleAr: "دكتور سترينج: الساحر الأعظم",
    type: "animation",
    universe: "animation",
    tmdbId: 14830,
    tmdbType: "movie",
    releaseDate: "2007-08-14",
    optional: true,
  },
  {
    id: "next-avengers",
    titleEn: "Next Avengers: Heroes of Tomorrow",
    titleAr: "المنتقمون القادمون",
    type: "animation",
    universe: "animation",
    tmdbId: 14613,
    tmdbType: "movie",
    releaseDate: "2008-09-02",
    optional: true,
  },
  {
    id: "thor-tales-of-asgard",
    titleEn: "Thor: Tales of Asgard",
    titleAr: "ثور: حكايات أسجارد",
    type: "animation",
    universe: "animation",
    tmdbId: 63686,
    tmdbType: "movie",
    releaseDate: "2011-05-16",
    optional: true,
  },
  {
    id: "iron-man-rise-of-technovore",
    titleEn: "Iron Man: Rise of Technovore",
    titleAr: "الرجل الحديدي: صعود تكنوفور",
    type: "animation",
    universe: "animation",
    tmdbId: 169934,
    tmdbType: "movie",
    releaseDate: "2013-04-24",
    optional: true,
  },
  {
    id: "avengers-confidential",
    titleEn: "Avengers Confidential: Black Widow & Punisher",
    titleAr: "المنتقمون: الأرملة السوداء والمعاقب",
    type: "animation",
    universe: "animation",
    tmdbId: 257346,
    tmdbType: "movie",
    releaseDate: "2014-04-19",
    optional: true,
  },
  {
    id: "the-invincible-iron-man",
    titleEn: "The Invincible Iron Man",
    titleAr: "الرجل الحديدي الذي لا يُقهر",
    type: "animation",
    universe: "animation",
    tmdbId: 13647,
    tmdbType: "movie",
    releaseDate: "2007-01-23",
    optional: true,
    context: {
      ar: "يسعى رجل صناعة مغرور إلى إخراج معبد صيني قديم من باطن الأرض، فيُصاب بجروح خطيرة ويقع أسيرًا في يد قوات معادية. ولكي يردّ الضربة، لا بد له أن يحوّل أفكاره عن درع آلي ثوري إلى حقيقة ويقاتل بطلًا خارقًا.",
    },
  },
  {
    id: "marvel-rising-secret-warriors",
    titleEn: "Marvel Rising: Secret Warriors",
    titleAr: "مارفل رايزنغ: المحاربون السريون",
    type: "animation",
    universe: "animation",
    tmdbId: 491633,
    tmdbType: "movie",
    releaseDate: "2018-09-30",
    optional: true,
  },
  {
    /** Marvel Action Hour, 1994 to 1996. Two seasons. */
    id: "iron-man-1994",
    /**
     * Hand-set. TMDB indexes this as plain "Iron Man", which the search cannot
     * tell from the 2008 film, and renaming our node to match would collide
     * with it in F8b. An explicit id is the honest resolution.
     */
    tmdbId: 3097,
    tmdbType: "tv",
    titleEn: "Iron Man: The Animated Series",
    titleAr: "الرجل الحديدي: المسلسل الكرتوني",
    type: "animation",
    universe: "animation",
    releaseDate: "1994",
    seasons: [1, 2],
    showId: "iron-man-1994",
  },
  {
    /** The other half of the Marvel Action Hour. */
    id: "fantastic-four-1994",
    titleEn: "Fantastic Four: The Animated Series",
    titleAr: "الأربعة الرائعون: المسلسل الكرتوني",
    type: "animation",
    universe: "animation",
    releaseDate: "1994",
    seasons: [1, 2],
    showId: "fantastic-four-1994",
  },
  {
    /** UPN, 1996 to 1997, sharing an hour with Spider-Man. */
    id: "the-incredible-hulk-1996",
    /** Hand-set for the same reason: TMDB calls it "The Incredible Hulk", and
     *  so do a 1977 series, a 1982 series and the 2008 film. */
    tmdbId: 6332,
    tmdbType: "tv",
    titleEn: "The Incredible Hulk: The Animated Series",
    titleAr: "هالك المذهل: المسلسل الكرتوني",
    type: "animation",
    universe: "animation",
    releaseDate: "1996",
    seasons: [1, 2],
    showId: "the-incredible-hulk-1996",
  },
  {
    id: "x-men-evolution",
    titleEn: "X-Men: Evolution",
    titleAr: "إكس مِن: التطوّر",
    type: "animation",
    universe: "animation",
    releaseDate: "2000",
    seasons: [1, 2, 3, 4],
    showId: "x-men-evolution",
    context: {
      ar: "يقاتل المراهقون سايكلوبس وجين غراي وروغ ونايت كرولر وكيتي برايد وسبايك من أجل عالم يخشاهم ويكرههم.",
    },
  },
  {
    id: "wolverine-and-the-x-men",
    titleEn: "Wolverine and the X-Men",
    titleAr: "وولفرين وإكس مِن",
    type: "animation",
    universe: "animation",
    releaseDate: "2008",
    seasons: [1],
    showId: "wolverine-and-the-x-men",
    context: {
      ar: "على وولفرين وفريق إكس مِن أن يتحدوا من جديد، لا لمحاربة قسم الاستجابة للمتحولين الذي يزداد قوة فحسب، بل لمنع مستقبل كارثي حذّر زافيير وولفرين من أنه يجب ألا يقع أبدًا.",
    },
  },
  {
    /** 2010 to 2012, two seasons, then replaced by Avengers Assemble. */
    id: "avengers-earths-mightiest-heroes",
    titleEn: "The Avengers: Earth's Mightiest Heroes",
    titleAr: "المنتقمون: أعظم أبطال الأرض",
    type: "animation",
    universe: "animation",
    releaseDate: "2010",
    seasons: [1, 2],
    showId: "avengers-earths-mightiest-heroes",
  },
  {
    id: "avengers-assemble",
    titleEn: "Marvel's Avengers Assemble",
    titleAr: "المنتقمون: اتحدوا",
    type: "animation",
    universe: "animation",
    releaseDate: "2013",
    /* Season 5 is Black Panther's Quest, which has its own node. */
    seasons: [1, 2, 3, 4],
    showId: "avengers-assemble",
    context: {
      ar: "مغامرات جديدة لأقوى فريق من الأبطال الخارقين في كون مارفل. بتشكيلة من النجوم تضم الرجل الحديدي وكابتن أمريكا وثور وهالك وهوك آي وفالكون، وتنضم إليهم أحيانًا الأرملة السوداء، حين يحلو لها ذلك فقط، يشكّل المنتقمون فريقًا بكل ما للكلمة من معنى، وينقذون العالم من أعظم الأخطار التي يمكن تخيّلها، أخطارٍ لا يقوى بطل خارق وحده على الصمود أمامها.",
    },
  },
  {
    id: "hulk-and-the-agents-of-smash",
    titleEn: "Hulk and the Agents of S.M.A.S.H.",
    titleAr: "هالك وعملاء سماش",
    type: "animation",
    universe: "animation",
    releaseDate: "2013",
    seasons: [1, 2],
    showId: "hulk-and-the-agents-of-smash",
  },
  {
    id: "guardians-of-the-galaxy-2015",
    titleEn: "Marvel's Guardians of the Galaxy",
    titleAr: "حرّاس المجرّة: المسلسل الكرتوني",
    type: "animation",
    universe: "animation",
    releaseDate: "2015",
    seasons: [1, 2, 3],
    showId: "guardians-of-the-galaxy-2015",
  },
  {
    /** Nine episodes from 2026-07-01. */
    id: "x-men-97-s2",
    titleEn: "X-Men '97: Season 2",
    titleAr: "إكس مِن '97: الموسم الثاني",
    type: "animation",
    universe: "animation",
    releaseDate: "2026-07-01",
    seasons: [2],
    showId: "x-men-97",
    requires: ["x-men-97"],
    context: {
      ar: "يواجه فريق إكس مِن، وهم عصبة من المتحولين يسخّرون مواهبهم الخارقة لحماية عالم يكرههم ويخشاهم، تحديًا لم يعرفوا له مثيلًا، ويُرغَمون على مواجهة مستقبل جديد خطير لم يكن في الحسبان.",
    },
  },
  {
    id: "x-men-97-s3",
    titleEn: "X-Men '97: Season 3",
    titleAr: "إكس مِن '97: الموسم الثالث",
    type: "animation",
    universe: "animation",
    /* Confirmed for 2027, with a fourth season already set for 2028. */
    releaseDate: "2027",
    seasons: [3],
    showId: "x-men-97",
    requires: ["x-men-97-s2"],
  },
  {
    id: "x-men-97-s4",
    titleEn: "X-Men '97: Season 4",
    titleAr: "إكس مِن '97: الموسم الرابع",
    type: "animation",
    universe: "animation",
    /* In production. Brad Winderbaum, August 2026: season 3 next year, season
       4 the year after. No month yet. */
    releaseDate: "2028",
    seasons: [4],
    showId: "x-men-97",
    castUnannounced: true,
    requires: ["x-men-97-s3"],
  },
  /**
   * BIG HERO 6 — MARVEL'S, AND KEPT QUIET ABOUT IT.
   *
   * Based on the Marvel team Steve Seagle and Duncan Rouleau created in 1998,
   * and made by WALT DISNEY ANIMATION STUDIOS, not Marvel Studios: no Marvel
   * logo before it, one Stan Lee scene after the credits, and no link to any
   * other Marvel film. It is here on the site's own rule (a real, released,
   * cast-carrying adaptation of Marvel characters), filed with animation
   * because that is what it is, and it needs nothing watched before it.
   *
   * The series continues the film directly — Hiro starting at SFIT, the team
   * rebuilt — so it requires the film. Baymax! is six shorts on Disney+ about
   * Baymax doing his job in San Fransokyo: after the film, asking nothing of
   * it but the robot, so the film enriches it rather than gates it.
   */
  {
    id: "big-hero-6",
    titleEn: "Big Hero 6",
    titleAr: "الأبطال الستة",
    type: "film",
    universe: "animation",
    releaseDate: "2014-11-07",
    tmdbId: 177572,
    tmdbType: "movie",
  },
  {
    id: "big-hero-6-the-series",
    titleEn: "Big Hero 6: The Series",
    titleAr: "الأبطال الستة: المسلسل",
    type: "animation",
    universe: "animation",
    releaseDate: "2017-11-20",
    seasons: [1, 2, 3],
    showId: "big-hero-6-the-series",
    requires: ["big-hero-6"],
    tmdbId: 68665,
    tmdbType: "tv",
  },
  {
    id: "baymax-s1",
    titleEn: "Baymax!",
    titleAr: "بايماكس!",
    type: "animation",
    universe: "animation",
    releaseDate: "2022-06-29",
    seasons: [1],
    showId: "baymax",
    enriches: ["big-hero-6"],
    tmdbId: 114466,
    tmdbType: "tv",
  },
];


// ---------------------------------------------------------------------------
// Everything else Disney+ files under Marvel
//
// Shorts, LEGO specials and preschool series. They were left out once, because
// nobody needs them before anything else. A reader who opens Animated and does
// not find what Disney+ shows them there is not helped by that, so they are
// here, and every one is `optional`.
// ---------------------------------------------------------------------------

/** Episode numbers from one to another, for `specials`. */
const range = (from: number, to: number) =>
  Array.from({ length: to - from + 1 }, (_, i) => from + i);

const disneyShelf: Draft[] = [
  {
    id: "silver-surfer-1998",
    titleEn: "Silver Surfer",
    titleAr: "سيلفر سيرفر",
    type: "animation",
    universe: "animation",
    releaseDate: "1998-02-07",
    tmdbId: 1130,
    tmdbType: "tv",
    seasons: [1],
    showId: "silver-surfer-1998",
    optional: true,
    context: {
      ar: "يتمرد السيلفر سيرفر على سيده جالاكتوس، ثم يجوب الكون باحثًا عن كوكبه المفقود.",
    },
  },
  {
    id: "phineas-and-ferb-mission-marvel",
    titleEn: "Phineas and Ferb: Mission Marvel",
    titleAr: "فينياس وفيرب: مهمة مارفل",
    type: "animation",
    universe: "animation",
    releaseDate: "2013-08-16",
    tmdbId: 284019,
    tmdbType: "movie",
    optional: true,
    context: {
      ar: "يتعاون فينياس وفيرب مع المنتقمين لإنقاذ العالم من الدكتور دوفنشميرتز ومجموعة من الأشرار الخارقين الخطرين.",
    },
  },
  {
    id: "marvel-super-hero-adventures-2017",
    titleEn: "Marvel Super Hero Adventures",
    titleAr: "مغامرات أبطال مارفل الخارقين",
    type: "animation",
    universe: "animation",
    releaseDate: "2017-10-13",
    tmdbId: 93508,
    tmdbType: "tv",
    seasons: [1, 2, 3, 4],
    showId: "marvel-super-hero-adventures-2017",
    optional: true,
    context: {
      ar: "يعود سبايدر مان بمغامرات جديدة مع أصدقائه من الأبطال القدامى والجدد، ويروي ما تعلّمه من دروس في الطريق.",
    },
    videosFallback: [
      { key: "fxXVRWxlCws", name: "Episode 1: One Big Mess", type: "Clip" },
      { key: "SuzJ2B9KnsQ", name: "Episode 6: The Toys Are Back in Town", type: "Clip" },
      { key: "37tGYtTP5Rc", name: "Episode 7: Way Outer Space", type: "Clip" },
    ],
  },
  {
    id: "iron-man-and-his-awesome-friends",
    titleEn: "Iron Man and His Awesome Friends",
    titleAr: "الرجل الحديدي وأصدقاؤه المذهلون",
    type: "animation",
    universe: "animation",
    releaseDate: "2025-08-11",
    tmdbId: 274388,
    tmdbType: "tv",
    seasons: [1],
    showId: "iron-man-and-his-awesome-friends",
    optional: true,
    context: {
      ar: "يتعاون الأصدقاء العباقرة توني ستارك وريري ويليامز وأماديوس تشو على حل المشكلات، كبيرها وصغيرها، ويحمون مدينتهم.",
    },
  },
  {
    id: "meet-iron-man-and-his-awesome-friends",
    titleEn: "Meet Iron Man and His Awesome Friends",
    titleAr: "تعرّفوا على الرجل الحديدي وأصدقائه المذهلين",
    type: "animation",
    universe: "animation",
    releaseDate: "2025-07-14",
    tmdbId: 294895,
    tmdbType: "tv",
    seasons: [1],
    showId: "meet-iron-man-and-his-awesome-friends",
    optional: true,
    context: {
      ar: "ينطلق المخترع الصغير توني ستارك مع أصدقائه الأبطال في مغامرات مثيرة، سلاحهم فيها التقنية والتعاون وسرعة البديهة.",
    },
    videosFallback: [
      { key: "NoEIebdjkcg", name: "Meet Tony Stark and tour the IQ", type: "Clip" },
      { key: "O84a3sqhKEY", name: "Iron Man goes on a rescue mission", type: "Clip" },
      { key: "S700IsBAgR0", name: "Meet Ironheart", type: "Clip" },
    ],
  },
  {
    id: "meet-spidey-and-his-amazing-friends",
    titleEn: "Meet Spidey and His Amazing Friends",
    titleAr: "تعرّفوا على سبايدي وأصدقائه المذهلين",
    type: "animation",
    universe: "animation",
    releaseDate: "2021-06-21",
    tmdbId: 127635,
    tmdbType: "tv",
    showId: "meet-spidey-and-his-amazing-friends",
    specials: range(1, 52),
    optional: true,
    context: {
      en: "Very short episodes about Peter, Gwen and Miles: their gadgets, their friends and the villains they stop, with a few songs along the way.",
      ar: "حلقات قصيرة جدًا عن بيتر وغوين ومايلز: أدواتهم وأصدقاؤهم والأشرار الذين يوقفونهم، ومعها بضع أغنيات.",
    },
    videosFallback: [
      { key: "owPifjETqmA", name: "Short 1: S.O.S. Kitty", type: "Clip" },
      { key: "gbPIHok7qIE", name: "Short 3: A Helping Hulk", type: "Clip" },
      { key: "8N76fe_3Rp8", name: "Short 5: Rock-a-Bye Rhino", type: "Clip" },
    ],
    castFallback: [
      { actor: "Benjamin Valic", character: "Peter Parker / Spidey (voice)" },
      { actor: "Lily Sanfelippo", character: "Gwen Stacy / Ghost-Spider (voice)" },
      { actor: "Jakari Fraser", character: "Miles Morales / Spin (voice)" },
    ],
  },
  {
    id: "spidey-and-iron-man-avengers-team-up",
    titleEn: "Spidey and Iron Man: Avengers Team-Up!",
    titleAr: "سبايدي والرجل الحديدي: المنتقمون يتّحدون!",
    type: "animation",
    universe: "animation",
    releaseDate: "2025-10-16",
    tmdbId: 1564058,
    tmdbType: "movie",
    enriches: ["spidey-and-his-amazing-friends", "iron-man-and-his-awesome-friends"],
    optional: true,
    context: {
      ar: "يتحد سبايدي والرجل الحديدي مع المنتقمين ليمنعوا ألترون والغرين غوبلن من السيطرة على كل أجهزة المدينة.",
    },
    videosFallback: [
      { key: "DltvqxSIkYY", name: "Premiere promo", type: "Teaser" },
      { key: "VlOuNA3FLB0", name: "The full special", type: "Clip" },
    ],
  },
  {
    id: "spidey-and-the-avengers-halloween-team-up",
    titleEn: "Spidey and the Avengers: Halloween Team-Up!",
    titleAr: "سبايدي والمنتقمون: معًا في الهالوين!",
    type: "animation",
    universe: "animation",
    releaseDate: "2026-09-24",
    tmdbId: 1750432,
    tmdbType: "movie",
    enriches: ["spidey-and-iron-man-avengers-team-up"],
    optional: true,
    context: {
      ar: "تنقلب خطط سبايدي والمنتقمين للهالوين رأسًا على عقب بسبب «هالوز إيف» الغامضة، التي تعبث بسحرها مع الأطفال وتنوي إفساد العيد إلى الأبد.",
    },
    videosFallback: [
      { key: "luYZ3toWpHg", name: "Official trailer", type: "Trailer" },
    ],
  },
  {
    id: "jeff-and-his-super-hero-friends",
    titleEn: "Jeff & His Super Hero Friends",
    titleAr: "جيف وأصدقاؤه الأبطال الخارقون",
    type: "animation",
    universe: "animation",
    releaseDate: "2026-07-17",
    tmdbId: 336977,
    tmdbType: "tv",
    seasons: [1],
    showId: "jeff-and-his-super-hero-friends",
    /* TMDB's only poster has no title on it; this is the official one, from IMDb. */
    posterUrl:
      "https://m.media-amazon.com/images/M/MV5BNzM2NmQ3YjYtOTUzZC00MWY3LWE0NjUtYmEyNjk4MTYxYWRhXkEyXkFqcGc@._V1_.jpg",
    optional: true,
    context: {
      en: "Six shorts of three minutes each, in which Jeff the Land Shark turns an ordinary day for the heroes upside down.",
      ar: "ست حلقات من ثلاث دقائق، يقلب فيها جيف القرش البري يومًا عاديًا في حياة الأبطال رأسًا على عقب.",
    },
    videosFallback: [
      { key: "EiybTGONkLU", name: "Jeff vs Jeff?!", type: "Clip" },
      { key: "VBykdVhkzp0", name: "Jeff and Spider-Man Get Spooked!", type: "Clip" },
      { key: "sP5bStFwE6s", name: "All episodes together", type: "Clip" },
    ],
  },
  {
    id: "doctor-doom-vs-the-avengers",
    titleEn: "Doctor Doom vs. The Avengers",
    titleAr: "دكتور دووم ضد المنتقمين",
    type: "animation",
    universe: "animation",
    releaseDate: "2026-11-24",
    tmdbId: 1876373,
    tmdbType: "movie",
    optional: true,
    context: {
      ar: "يواجه هالك والرجل الحديدي وكابتن أمريكا وثور وبلاك بانثر واحدًا من أقوى خصومهم: دكتور دووم. تظهر ديناصورات في نيويورك وروبوتات في برج المنتقمين، ثم تكشف المرأة الخفية من يقف وراء ذلك وتروي حكايته، قبل معركة كبيرة في لاتفيريا.",
    },
    videosFallback: [
      { key: "8PGFpFo2fDI", name: "The full special", type: "Clip" },
    ],
  },
  {
    id: "moon-girls-lab",
    titleEn: "Moon Girl's Lab",
    titleAr: "مختبر مون غيرل",
    type: "animation",
    universe: "animation",
    releaseDate: "2024-06-11",
    tmdbId: 302416,
    tmdbType: "tv",
    enriches: ["moon-girl-and-devil-dinosaur"],
    optional: true,
    context: {
      en: "Short videos in which Lunella explains the science behind her inventions.",
      ar: "مقاطع قصيرة تشرح فيها لونيلا العلم الذي تقوم عليه اختراعاتها.",
    },
    videosFallback: [
      { key: "7R_wFGfs69s", name: "Short 1: Adaptations", type: "Clip" },
      { key: "0G1xA0E-6_c", name: "Short 2: States of Matter", type: "Clip" },
      { key: "GaueL4dux_0", name: "Short 3: Plants", type: "Clip" },
    ],
    castFallback: [
      { actor: "Diamond White", character: "Lunella Lafayette / Moon Girl (voice)" },
      { actor: "Fred Tatasciore", character: "Devil Dinosaur (voice)" },
      { actor: "Libe Barer", character: "Casey Calderon (voice)" },
      { actor: "Gary Anthony Williams", character: "Rockin' Rudy (voice)" },
      { actor: "Sasheer Zamata", character: "Flying Fox (voice)" },
      { actor: "Laurence Fishburne", character: "The Beyonder (voice)" },
    ],
  },
  {
    id: "ant-man-shorts",
    titleEn: "Marvel's Ant-Man",
    titleAr: "الرجل النملة: حلقات قصيرة",
    type: "animation",
    universe: "animation",
    releaseDate: "2017-06-10",
    tmdbId: 73919,
    tmdbType: "tv",
    seasons: [1],
    showId: "ant-man-shorts",
    optional: true,
    context: {
      ar: "يواجه سكوت لانغ كل شيء، من الأشرار الخارقين إلى غزو فضائي مصغّر، ويساعد كاسي أحيانًا في واجباتها. ومعه واسب وهانك بيم، يحمي العالم شبرًا بعد شبر.",
    },
    videosFallback: [
      { key: "uDi5UYAdVsk", name: "Episode 1: Science Fair", type: "Clip" },
      { key: "KcFzak964cE", name: "Exterminator", type: "Clip" },
      { key: "gQQVw_0t16o", name: "Alien Invasion", type: "Clip" },
    ],
  },
  {
    id: "avengers-assemble-secret-wars-shorts",
    titleEn: "Avengers: Secret Wars Shorts",
    titleAr: "المنتقمون: الحروب السرية، حلقات قصيرة",
    type: "animation",
    universe: "animation",
    releaseDate: "2017-06-03",
    tmdbId: 59427,
    tmdbType: "tv",
    showId: "avengers-assemble-secret-wars-shorts",
    specials: range(1, 5),
    enriches: ["avengers-assemble"],
    /* TMDB files these under the parent show; this is the shorts' own poster. */
    posterUrl:
      "https://images.justwatch.com/poster/319640332/s718/avengers-secret-wars-shorts.jpg",
    optional: true,
    context: {
      en: "Missions of about five minutes each, led in turn by Black Panther, Captain Marvel, Ant-Man and Wasp, Vision and Ms. Marvel.",
      ar: "مهام مدة كل منها نحو خمس دقائق، يقودها بالتناوب بلاك بانثر، ثم كابتن مارفل، ثم أنت مان وواسب، ثم فيجن، ثم مِس مارفل.",
    },
    videosFallback: [
      { key: "bawJxcqDWAk", name: "Black Panther", type: "Clip" },
      { key: "2dT2LKI2oRs", name: "Captain Marvel", type: "Clip" },
      { key: "z2RiqrYdJEU", name: "Ms. Marvel", type: "Clip" },
    ],
    castFallback: [
      { actor: "Kathreen Khavari", character: "Kamala Khan / Ms. Marvel (voice)" },
      { actor: "Roger Craig Smith", character: "Captain America (voice)" },
      { actor: "Grey DeLisle", character: "Captain Marvel (voice)" },
      { actor: "James C. Mathis III", character: "Black Panther (voice)" },
      { actor: "Josh Keaton", character: "Ant-Man (voice)" },
      { actor: "Kari Wahlgren", character: "Wasp (voice)" },
      { actor: "David Kaye", character: "Vision (voice)" },
      { actor: "David Shaughnessy", character: "Klaw (voice)" },
    ],
  },
  {
    id: "spider-man-2017-shorts",
    titleEn: "Marvel's Spider-Man Shorts",
    titleAr: "سبايدر مان: حلقات قصيرة",
    type: "animation",
    universe: "animation",
    releaseDate: "2017-06-01",
    tmdbId: 314498,
    tmdbType: "tv",
    seasons: [1],
    showId: "spider-man-2017-shorts",
    optional: true,
    context: {
      en: "Peter Parker works out what has happened to him the way he would any experiment, from the first observation to the conclusion.",
      ar: "يفهم بيتر باركر ما حدث له كما لو كان تجربة علمية، من الملاحظة الأولى حتى الاستنتاج.",
    },
    videosFallback: [
      { key: "dzo5L0wG7mw", name: "Origin 1", type: "Clip" },
      { key: "0TTaT2QAf6Y", name: "Origin 2", type: "Clip" },
      { key: "7T9LITHxeiw", name: "Origin 3", type: "Clip" },
    ],
    castFallback: [
      { actor: "Robbie Daymond", character: "Peter Parker / Spider-Man (voice)" },
      { actor: "Stan Lee", character: "Cameraman (voice)" },
    ],
  },
  {
    id: "guardians-of-the-galaxy-2015-shorts",
    titleEn: "Marvel's Guardians of the Galaxy Shorts",
    titleAr: "حُرّاس المجرّة: حلقات قصيرة",
    type: "animation",
    universe: "animation",
    releaseDate: "2015-08-01",
    tmdbId: 63181,
    tmdbType: "tv",
    showId: "guardians-of-the-galaxy-2015-shorts",
    specials: range(1, 16),
    /* The shorts' own poster, not the parent show's. */
    posterUrl:
      "https://m.media-amazon.com/images/M/MV5BNmMxYjUxYTctZmU1ZC00ZTZkLWE3YTAtMzRiZjk0MzVlN2VlXkEyXkFqcGc@._V1_.jpg",
    optional: true,
    context: {
      en: "Two-part origins for Star-Lord, Groot, Rocket, Drax and Gamora, and six later shorts about jobs that go wrong.",
      ar: "أصل كل من ستار لورد وجروت وروكيت ودراكس وجامورا في جزأين، ثم ست حلقات قصيرة عن مهام لا تسير كما يجب.",
    },
    videosFallback: [
      { key: "cdBu-j_HGKE", name: "Gamora Origins preview", type: "Teaser" },
      { key: "_foPRESVUco", name: "Star-Lord, Part 1", type: "Clip" },
      { key: "VpC67_kyMh4", name: "Groot, Part 1", type: "Clip" },
    ],
    castFallback: [
      { actor: "Will Friedle", character: "Peter Quill / Star-Lord (voice)" },
      { actor: "Vanessa Marshall", character: "Gamora (voice)" },
      { actor: "Trevor Devall", character: "Rocket Raccoon (voice)" },
      { actor: "Kevin Michael Richardson", character: "Groot (voice)" },
      { actor: "David Sobolov", character: "Drax (voice)" },
      { actor: "Cree Summer", character: "Meredith Quill / Nebula (voice)" },
      { actor: "James Arnold Taylor", character: "Yondu (voice)" },
      { actor: "Jonathan Adams", character: "Ronan the Accuser (voice)" },
      { actor: "Dave Fennoy", character: "Korath (voice)" },
      { actor: "Jeff Bennett", character: "Rhomann Dey (voice)" },
    ],
  },
  {
    id: "marvels-rocket-and-groot",
    titleEn: "Marvel's Rocket & Groot",
    titleAr: "روكيت وجروت",
    type: "animation",
    universe: "animation",
    releaseDate: "2017-03-10",
    tmdbId: 70784,
    tmdbType: "tv",
    seasons: [1],
    showId: "marvels-rocket-and-groot",
    optional: true,
    context: {
      ar: "قبل أن ينضما إلى حُرّاس المجرّة، كان روكيت وجروت صائدي جوائز يحاولان الحصول على سفينة.",
    },
    videosFallback: [
      { key: "SmzJcUFEYe8", name: "Space Walk", type: "Clip" },
      { key: "v_Pixc2lbE0", name: "Short Cut", type: "Clip" },
      { key: "73pNQBUEjh4", name: "Furball", type: "Clip" },
    ],
  },
  {
    id: "marvels-ultimate-comics",
    titleEn: "Marvel's Ultimate Comics",
    titleAr: "مارفل ألتيميت كوميكس",
    type: "animation",
    universe: "animation",
    releaseDate: "2016-11-04",
    tmdbId: 112193,
    tmdbType: "tv",
    seasons: [1],
    showId: "marvels-ultimate-comics",
    optional: true,
    context: {
      ar: "يوقف سبايدر مان لصوصًا في منشأة لستارك، فيكافئه الرجل الحديدي بتدريب عملي يفسده باتروك القافز. وفي واكاندا، يقطع الشبح زيارة إيفريت ك. روس إلى بلاك بانثر.",
    },
    videosFallback: [
      { key: "k-dQlHA-VB8", name: "Training Day, Part 1", type: "Clip" },
      { key: "itlc8E6MzD4", name: "The Visitor", type: "Clip" },
    ],
  },
  {
    id: "marvel-funko-shorts",
    titleEn: "Marvel Funko Shorts",
    titleAr: "مارفل فانكو: حلقات قصيرة",
    type: "animation",
    universe: "animation",
    releaseDate: "2016-11-30",
    tmdbId: 85324,
    tmdbType: "tv",
    seasons: [1],
    showId: "marvel-funko-shorts",
    optional: true,
    context: {
      ar: "حلقات من تعاون مارفل وفانكو بدأت عام 2016، وفيها أشهر الأبطال والأشرار على هيئة دمى: سبايدر مان والرجل الحديدي ولوكي وروكيت وجروت والجامع وديدبول وفينوم.",
    },
  },
  {
    id: "marvel-battleworld-mystery-of-the-thanostones",
    titleEn: "Marvel Battleworld: Mystery of the Thanostones",
    titleAr: "مارفل باتلوورلد: لغز أحجار ثانوس",
    type: "animation",
    universe: "animation",
    releaseDate: "2020-06-17",
    tmdbId: 113903,
    tmdbType: "tv",
    seasons: [1],
    showId: "marvel-battleworld-mystery-of-the-thanostones",
    context: {
      ar: "هل يستطيع الرجل الحديدي وكابتن مارفل وسبايدر-هام وجروت وثروغ معرفة ما يريده ثانوس، ولماذا جيء بهم إلى هذا العالم الغريب؟",
    },
  },
  {
    id: "marvel-battleworld-treachery-at-twilight",
    titleEn: "Marvel Battleworld: Treachery at Twilight",
    titleAr: "مارفل باتلوورلد: خيانة عند الغسق",
    type: "animation",
    universe: "animation",
    releaseDate: "2021-06-11",
    tmdbId: 136455,
    tmdbType: "tv",
    seasons: [1],
    showId: "marvel-battleworld-treachery-at-twilight",
    requires: ["marvel-battleworld-mystery-of-the-thanostones"],
    optional: true,
    context: {
      ar: "يتآمر لوكي مع ثانوس لاستعادة السيطرة على عالم المعارك، لكن ثانوس لا يعرف أن لوكي يسعى وراء سلاح أسطوري: سيف الغسق.",
    },
    videosFallback: [
      { key: "SRSpe_2WKIU", name: "Official trailer", type: "Trailer" },
      { key: "ZU4AbSetmdM", name: "Episode 1: The Twilight Sword", type: "Clip" },
    ],
  },
  {
    id: "marvel-rising-initiation",
    titleEn: "Marvel Rising: Initiation",
    titleAr: "مارفل رايزنغ: البداية",
    type: "animation",
    universe: "animation",
    releaseDate: "2018-08-13",
    tmdbId: 83043,
    tmdbType: "tv",
    seasons: [1],
    showId: "marvel-rising-initiation",
    optional: true,
    context: {
      ar: "تُتَّهم غوين ستايسي ظلمًا بجريمة لم ترتكبها، فتحاول إثبات براءتها. لكن والدها، وهو نقيب في شرطة نيويورك، يقود مطاردتها بنفسه، ويلاحقها أيضًا أبطال شباب آخرون: مِس مارفل وفتاة السنجاب وكويك وباتريوت.",
    },
  },
  {
    id: "marvel-rising-chasing-ghosts",
    titleEn: "Marvel Rising: Chasing Ghosts",
    titleAr: "مارفل رايزنغ: مطاردة الأشباح",
    type: "animation",
    universe: "animation",
    releaseDate: "2019-01-16",
    tmdbId: 576743,
    tmdbType: "movie",
    enriches: ["marvel-rising-secret-warriors"],
    optional: true,
    context: {
      ar: "تتعقب غوين ستايسي الشريرين شيث وإكزايل، ومعها هذه المرة بقية الفريق لإسقاطهما نهائيًا.",
    },
  },
  {
    id: "marvel-rising-heart-of-iron",
    titleEn: "Marvel Rising: Heart of Iron",
    titleAr: "مارفل رايزنغ: قلب من حديد",
    type: "animation",
    universe: "animation",
    releaseDate: "2019-04-03",
    tmdbId: 583209,
    tmdbType: "movie",
    enriches: ["marvel-rising-chasing-ghosts"],
    optional: true,
    context: {
      ar: "تجد ريري ويليامز صعوبة في التأقلم مع الجامعة وهي أصغر طلابها. ثم يدمّر كائن فضائي مختبر الهندسة وتُختطف صديقتها المقرّبة، فتستلهم الرجل الحديدي وتضع خطة لإنقاذها.",
    },
  },
  {
    id: "marvel-rising-battle-of-the-bands",
    titleEn: "Marvel Rising: Battle of the Bands",
    titleAr: "مارفل رايزنغ: معركة الفرق الموسيقية",
    type: "animation",
    universe: "animation",
    releaseDate: "2019-08-28",
    tmdbId: 592687,
    tmdbType: "movie",
    enriches: ["marvel-rising-heart-of-iron"],
    optional: true,
    context: {
      ar: "في يوم مسابقة غوين الموسيقية، تدفعها هجمات غامضة هي والفريق إلى التحقيق. هل ينقذون المدينة وتصل غوين إلى حفلها في الموعد؟",
    },
  },
  {
    id: "marvel-rising-operation-shuri",
    titleEn: "Marvel Rising: Operation Shuri",
    titleAr: "مارفل رايزنغ: عملية شوري",
    type: "animation",
    universe: "animation",
    releaseDate: "2019-10-11",
    tmdbId: 592688,
    tmdbType: "movie",
    enriches: ["marvel-rising-battle-of-the-bands"],
    optional: true,
    context: {
      ar: "أحدث مهام الفريق: قضاء الوقت مع شوري، أميرة واكاندا، لتعرف كيف يعيش المراهقون العاديون. لكن لا شيء عادي حين ترافق واحدة من أذكى الناس وأشهرهم.",
    },
  },
  {
    id: "marvel-rising-playing-with-fire",
    titleEn: "Marvel Rising: Playing with Fire",
    titleAr: "مارفل رايزنغ: اللعب بالنار",
    type: "animation",
    universe: "animation",
    releaseDate: "2019-12-18",
    tmdbId: 592689,
    tmdbType: "movie",
    enriches: ["marvel-rising-operation-shuri"],
    optional: true,
    context: {
      ar: "تسرق شريرة شابة وقوية قوى إنفيرنو، وعلى الفريق أن يهزمها ويساعد صديقه. لكن هل يريد إنفيرنو استعادة قواه أصلًا؟ وفي الأثناء تتعلم أمريكا تشافيز من مِس مارفل درسًا عن الصداقة والعائلة.",
    },
  },
  {
    id: "lego-marvel-maximum-overload",
    titleEn: "LEGO Marvel Super Heroes: Maximum Overload",
    titleAr: "ليغو مارفل: الحمولة القصوى",
    type: "animation",
    universe: "animation",
    releaseDate: "2013-11-05",
    tmdbId: 62576,
    tmdbType: "tv",
    seasons: [1],
    showId: "lego-marvel-maximum-overload",
    optional: true,
    context: {
      ar: "يواجه سبايدر مان وأبطال مارفل الخارقون لوكي الماكر وفريقًا من الأشرار في مغامرة من مكعبات ليغو.",
    },
    videosFallback: [
      { key: "VJm1MTeO_LY", name: "Episode 1: Faceful of Danger", type: "Clip" },
      { key: "6B3-E2ArufA", name: "Episode 2: Maximum Overload", type: "Clip" },
    ],
  },
  {
    id: "lego-marvel-avengers-reassembled",
    titleEn: "LEGO Marvel Super Heroes: Avengers Reassembled!",
    titleAr: "ليغو مارفل: المنتقمون يجتمعون من جديد!",
    type: "animation",
    universe: "animation",
    releaseDate: "2015-11-16",
    tmdbId: 368304,
    tmdbType: "movie",
    optional: true,
    context: {
      ar: "يُجبَر المنتقمون على «الاحتفال» مع ألترون، وهو يحاول تفكيك الفريق بالسيطرة على بذلة الرجل الحديدي تمهيدًا للاستيلاء على العالم.",
    },
    videosFallback: [
      { key: "9rJaeqMle8U", name: "Ultron Crashes the Party", type: "Clip" },
      { key: "0-_jBxMTeb8", name: "Episode 1", type: "Clip" },
      { key: "c58Rk6MkoyQ", name: "The full special", type: "Clip" },
    ],
  },
  {
    id: "lego-marvel-the-thanos-threat",
    titleEn: "LEGO Guardians of the Galaxy: The Thanos Threat",
    titleAr: "ليغو حُرّاس المجرّة: خطر ثانوس",
    type: "animation",
    universe: "animation",
    releaseDate: "2017-12-09",
    tmdbId: 509080,
    tmdbType: "movie",
    optional: true,
    context: {
      ar: "على الحُرّاس إيصال حجر البناء إلى المنتقمين قبل أن يسرقه منهم الرافاجرز أو ثانوس وأتباعه.",
    },
  },
  {
    id: "lego-marvel-trouble-in-wakanda",
    titleEn: "LEGO Black Panther: Trouble in Wakanda",
    titleAr: "ليغو بلاك بانثر: متاعب في واكاندا",
    type: "animation",
    universe: "animation",
    releaseDate: "2018-06-04",
    tmdbId: 528222,
    tmdbType: "movie",
    optional: true,
    context: {
      ar: "يصدّ بلاك بانثر ثانوس بمساعدة المنتقمين. ثم يعرض كيلمونجر ويوليسيس كلاو على ثانوس خطة للاستيلاء على فايبرانيوم واكاندا، فيعمل بلاك بانثر مع شوري وأوكويي والمنتقمين لإيقافهم.",
    },
    videosFallback: [
      { key: "YvC7MBX-nuM", name: "Get Outta Here, Thanos!", type: "Teaser" },
      { key: "ZEPDN5S_6tY", name: "Episode 2: Something Strange", type: "Clip" },
      { key: "QKzcBdjTqr4", name: "All episodes together", type: "Clip" },
    ],
  },
  {
    id: "lego-spider-man-vexed-by-venom",
    titleEn: "LEGO Spider-Man: Vexed by Venom",
    titleAr: "ليغو سبايدر مان: إزعاج من فينوم",
    type: "animation",
    universe: "animation",
    releaseDate: "2019-08-03",
    tmdbId: 622230,
    tmdbType: "movie",
    optional: true,
    context: {
      ar: "بلغت سرقة التقنيات ذروتها بسبب الغرين غوبلن وفينوم. هل يوقف سبايدر مان خطتهما الغامضة قبل أن تُدمَّر نيويورك؟",
    },
  },
  {
    id: "lego-marvel-climate-conundrum",
    titleEn: "LEGO Marvel Avengers: Climate Conundrum",
    titleAr: "ليغو المنتقمون: معضلة المناخ",
    type: "animation",
    universe: "animation",
    releaseDate: "2020-11-01",
    tmdbId: 112851,
    tmdbType: "tv",
    seasons: [1],
    showId: "lego-marvel-climate-conundrum",
    optional: true,
    context: {
      ar: "يبدأ مؤتمر تنظيف البيئة بداية متعثرة حين يكتشف توني ستارك أن منافسه فيه هو غريمه جاستن هامر.",
    },
    videosFallback: [
      { key: "Oyjq47HJVrY", name: "Episode 1: Iron Rivalry", type: "Clip" },
    ],
  },
  {
    id: "lego-marvel-loki-in-training",
    titleEn: "LEGO Marvel Avengers: Loki in Training",
    titleAr: "ليغو المنتقمون: لوكي تحت التدريب",
    type: "animation",
    universe: "animation",
    releaseDate: "2021-11-01",
    tmdbId: 899249,
    tmdbType: "movie",
    optional: true,
    context: {
      ar: "يعلن لوكي رغبته في الانضمام إلى المنتقمين، فيقبله الرجل الحديدي متدرّبًا. خطة رائعة، إلى أن يصل ثانوس إلى الأرض بحثًا عن لوكي.",
    },
    videosFallback: [
      { key: "cy6BI0oh65s", name: "Part 1: Unexpected Guest", type: "Clip" },
      { key: "N3j_frNEIDw", name: "Part 2: Hero in Training", type: "Clip" },
      { key: "Wsk2P0XUpg8", name: "The full special", type: "Clip" },
    ],
  },
  {
    id: "lego-marvel-time-twisted",
    titleEn: "LEGO Marvel Avengers: Time Twisted",
    titleAr: "ليغو المنتقمون: الزمن المقلوب",
    type: "animation",
    universe: "animation",
    releaseDate: "2022-01-17",
    tmdbId: 940543,
    tmdbType: "movie",
    optional: true,
    context: {
      ar: "يسرق ثانوس النفق الكمّي، فينطلق المنتقمون في مهمة لمنعه من تغيير التاريخ.",
    },
    videosFallback: [
      { key: "6jABYn4G67Q", name: "Avengers Assemble!", type: "Clip" },
      { key: "uQlqyGrSduE", name: "New Age of Ultron", type: "Clip" },
      { key: "bD2wo3Bx23o", name: "Secret Agent Ant-Man", type: "Clip" },
    ],
  },
  {
    id: "lego-marvel-code-red",
    titleEn: "LEGO Marvel Avengers: Code Red",
    titleAr: "ليغو المنتقمون: الإنذار الأحمر",
    type: "animation",
    universe: "animation",
    releaseDate: "2023-10-26",
    tmdbId: 1154598,
    tmdbType: "movie",
    optional: true,
    context: {
      ar: "يحتفل المنتقمون بأحدث انتصاراتهم، ثم يختفي الحارس الأحمر في ظروف غامضة. ومع التحقيق يكتشفون أنه ليس المفقود الوحيد، وأن خلف الأمر خصمًا لم يواجهوا مثله من قبل.",
    },
  },
  {
    id: "lego-marvel-mission-demolition",
    titleEn: "LEGO Marvel Avengers: Mission Demolition",
    titleAr: "ليغو المنتقمون: مهمة هدم",
    type: "animation",
    universe: "animation",
    releaseDate: "2024-10-17",
    tmdbId: 1359227,
    tmdbType: "movie",
    optional: true,
    context: {
      ar: "شاب يحلم بأن يصبح بطلًا يطلق دون قصد شريرًا جديدًا قويًا، يريد تخليص العالم من المنتقمين.",
    },
  },
  {
    id: "lego-marvel-strange-tails",
    titleEn: "LEGO Marvel Avengers: Strange Tails",
    titleAr: "ليغو المنتقمون: ذيول غريبة",
    type: "animation",
    universe: "animation",
    releaseDate: "2025-11-14",
    tmdbId: 305165,
    tmdbType: "tv",
    seasons: [1],
    showId: "lego-marvel-strange-tails",
    optional: true,
    context: {
      ar: "جعل هوك آي والمنتقمون إنقاذ العالم يبدو سهلًا، لكنهم الآن أمام أغرب خطر واجهوه: وسائل التواصل الاجتماعي. ولا بد من فريق جديد يساعدهم على مؤثّرة مصممة على إحداث كارثة.",
    },
  },
  {
    id: "history-of-the-marvel-universe-side-scroll",
    titleEn: "History of the Marvel Universe: Side-Scroll",
    titleAr: "تاريخ عالم مارفل: شريط متحرّك",
    type: "animation",
    universe: "animation",
    releaseDate: "2026-11-01",
    tmdbId: 1814398,
    tmdbType: "movie",
    optional: true,
    context: {
      ar: "ساعتان من الموسيقى مع رسوم كريس جياروسو من «تاريخ عالم مارفل»، تمر أمامك واحدة بعد أخرى.",
    },
    videosFallback: [
      { key: "U-uWdbBiWFU", name: "The ten-hour version", type: "Clip" },
    ],
  },
  {
    id: "find-the-x-men-with-cerebro",
    titleEn: "Find the X-Men with Cerebro (LoFi)",
    titleAr: "ابحث عن الإكس مِن مع سيريبرو (لو-فاي)",
    type: "animation",
    universe: "animation",
    /* On Disney+; no source gives the day. */
    releaseDate: "2026",
    out: true,
    tmdbId: 1879794,
    tmdbType: "movie",
    posterUrl: "https://the-thread-marvel.vercel.app/art/find-the-x-men-with-cerebro.jpg",
    optional: true,
    context: {
      ar: "فيديو بموسيقى هادئة ورسوم لفنان مارفل مات بروكس، يستخدم فيه بروفيسور إكس سيريبرو للعثور على متحوّلين، منهم وولفرين وسايكلوبس وجين غراي وماغنيتو.",
    },
    videosFallback: [
      { key: "S3xeogZsPkg", name: "The ten-hour version", type: "Clip" },
    ],
  },
  {
    id: "x-men-97-yule-log",
    titleEn: "X-Men '97: Yule Log",
    titleAr: "إكس مِن 97: موقد العيد",
    type: "animation",
    universe: "animation",
    releaseDate: "2026-12-18",
    tmdbId: 1886720,
    tmdbType: "movie",
    optional: true,
    context: {
      ar: "استرخِ على صوت النار في مدرسة بروفيسور إكس للموهوبين، وحاول أن تعرف أي شخصية يرمز إليها كل لهب.",
    },
    videosFallback: [
      { key: "jGelxWFIE1E", name: "The long fireplace version", type: "Clip" },
    ],
  },
  {
    id: "avengers-mightiest-friends",
    titleEn: "Avengers: Mightiest Friends",
    titleAr: "المنتقمون: أعظم الأصدقاء",
    type: "animation",
    universe: "animation",
    releaseDate: "2027",
    tmdbId: 297767,
    tmdbType: "tv",
    showId: "avengers-mightiest-friends",
    enriches: ["iron-man-and-his-awesome-friends"],
    optional: true,
    context: {
      ar: "الرجل الحديدي وكابتن أمريكا وهالك وبلاك بانثر والأرملة السوداء وثور، أطفالًا، يحاولون أن يكونوا في أفضل حال وهم يواجهون أشرارًا مشهورين.",
    },
  },
];

// ---------------------------------------------------------------------------
// Marvel One-Shots — short, canon, and on nobody else's list
//
// Direct-to-video shorts from Marvel Studios, 2011 to 2014, all on Disney+
// since January 2022. They are genuinely part of the MCU and genuinely
// skippable, which is exactly what `optional` is for.
// ---------------------------------------------------------------------------

const oneShots: Draft[] = [
  {
    id: "the-consultant",
    titleEn: "The Consultant",
    titleAr: "المستشار",
    type: "short",
    universe: "mcu",
    saga: "infinity",
    phase: 1,
    releaseDate: "2011",
    // Hand-picked short path (see `essentials` in content/schema.ts).
    essentials: [
      "iron-man-2",
      "the-incredible-hulk",
    ],
    optional: true,
    // `enriches`, not `requires`: The Incredible Hulk is itself optional, and a
    // hard edge into an optional title makes the graph claim something false.
    enriches: ["the-incredible-hulk"],
  },
  {
    id: "a-funny-thing-happened-on-the-way-to-thors-hammer",
    titleEn: "A Funny Thing Happened on the Way to Thor's Hammer",
    titleAr: "طرفة وقعت في الطريق إلى مطرقة ثور",
    type: "short",
    universe: "mcu",
    saga: "infinity",
    phase: 1,
    releaseDate: "2011",
    // Hand-picked short path (see `essentials` in content/schema.ts).
    essentials: [
      "iron-man-2",
      "thor",
    ],
    optional: true,
    requires: ["thor"],
  },
  {
    id: "item-47",
    titleEn: "Item 47",
    titleAr: "القطعة 47",
    type: "short",
    universe: "mcu",
    saga: "infinity",
    phase: 2,
    releaseDate: "2012",
    // Hand-picked short path (see `essentials` in content/schema.ts).
    essentials: [
      "the-avengers",
    ],
    optional: true,
    requires: ["the-avengers"],
  },
  {
    id: "agent-carter-one-shot",
    titleEn: "Agent Carter",
    titleAr: "العميلة كارتر",
    type: "short",
    universe: "mcu",
    saga: "infinity",
    phase: 2,
    releaseDate: "2013",
    // Hand-picked short path (see `essentials` in content/schema.ts).
    essentials: [
      "captain-america-the-first-avenger",
    ],
    optional: true,
    requires: ["captain-america-the-first-avenger"],
  },
  {
    id: "all-hail-the-king",
    titleEn: "All Hail the King",
    titleAr: "ليحيَ الملك",
    type: "short",
    universe: "mcu",
    saga: "infinity",
    phase: 2,
    releaseDate: "2014",
    // Hand-picked short path (see `essentials` in content/schema.ts).
    essentials: [
      "iron-man",
      "iron-man-3",
    ],
    optional: true,
    requires: ["iron-man-3"],
  },
];

// ---------------------------------------------------------------------------
// Pre-1998 and licensed-out oddities
//
// None of these are Marvel Studios canon and none of them is a prerequisite of
// anything. They are here because the legacy universe is not honest without
// them: this is what the characters were doing while the rights were scattered.
// ---------------------------------------------------------------------------

const preLegacy: Draft[] = [
  {
    id: "howard-the-duck",
    titleEn: "Howard the Duck",
    titleAr: "هوارد البطة",
    type: "film",
    universe: "legacy",
    releaseDate: "1986",
    optional: true,
  },
  {
    id: "the-punisher-1989",
    titleEn: "The Punisher (1989)",
    titleAr: "المعاقب (1989)",
    type: "film",
    universe: "legacy",
    releaseDate: "1989",
    optional: true,
  },
  {
    id: "captain-america-1990",
    titleEn: "Captain America",
    titleAr: "كابتن أمريكا",
    type: "film",
    universe: "legacy",
    releaseDate: "1990",
    optional: true,
    context: {
      ar: "خلال الحرب العالمية الثانية، يخضع جندي أمريكي شجاع ومحب لوطنه لتجارب تحوّله إلى جندي خارق جديد يحمل اسم \"كابتن أمريكا\". وبينما يسابق الزمن نحو ألمانيا لتخريب صواريخ الشرير النازي \"الجمجمة الحمراء\"، ينتهي به الأمر متجمدًا حتى تسعينيات القرن العشرين. وحين يستفيق، يكتشف أن الجمجمة الحمراء غيّر هويته وصار يخطط لاختطاف رئيس الولايات المتحدة.",
    },
  },
  {
    id: "generation-x",
    titleEn: "Generation X",
    titleAr: "الجيل إكس",
    type: "film",
    universe: "legacy",
    releaseDate: "1996",
    optional: true,
  },
  {
    id: "nick-fury-agent-of-shield",
    titleEn: "Nick Fury: Agent of S.H.I.E.L.D.",
    titleAr: "نيك فيوري: عميل شيلد",
    type: "film",
    universe: "legacy",
    releaseDate: "1998",
    optional: true,
  },
  {
    id: "man-thing",
    titleEn: "Man-Thing",
    titleAr: "مان ثينغ",
    type: "film",
    universe: "legacy",
    releaseDate: "2005",
    optional: true,
  },
  {
    id: "blade-the-series",
    titleEn: "Blade: The Series",
    titleAr: "بليد: المسلسل",
    type: "series",
    universe: "legacy",
    releaseDate: "2006",
    seasons: [1],
    showId: "blade-the-series",
    optional: true,
    requires: ["blade-trinity"],
  },
];

// ---------------------------------------------------------------------------
// Marvel Television, continued
// ---------------------------------------------------------------------------

const marvelTv: Draft[] = [
  {
    /** Hulu, 2020-10-16. Ten episodes, cancelled after one season. */
    id: "helstrom",
    titleEn: "Helstrom: Season 1",
    titleAr: "هيلستروم: الموسم الأول",
    type: "season",
    universe: "marvel-tv",
    releaseDate: "2020-10-16",
    seasons: [1],
    showId: "helstrom",
    optional: true,
  },
  /**
   * THE TWO HULU ADULT ANIMATIONS, which the corpus had never heard of.
   *
   * M.O.D.O.K. and Hit-Monkey are Marvel Television shows that shipped while
   * everyone was watching Disney+, and they fell through exactly the gap that
   * catches every Marvel list: not MCU, not Netflix, not a Fox film, and
   * animated, which most people file as "for children" and skip.
   *
   * They are `optional` for the same reason the rest of this section is —
   * nothing in the main thread requires them — but "optional" is a routing
   * fact, not a judgement, and leaving them out entirely made the site wrong.
   */
  {
    id: "modok-s1",
    titleEn: "M.O.D.O.K.: Season 1",
    titleAr: "مودوك: الموسم الأول",
    type: "animation",
    universe: "marvel-tv",
    releaseDate: "2021-05-21",
    seasons: [1],
    showId: "modok",
    optional: true,
  },
  /* One entry for both seasons, like every other finished show outside the MCU. */
  {
    id: "hit-monkey",
    titleEn: "Hit-Monkey",
    titleAr: "هيت مانكي",
    type: "animation",
    universe: "marvel-tv",
    releaseDate: "2021-11-17",
    seasons: [1, 2],
    showId: "hit-monkey",
    optional: true,
  },
];

// ---------------------------------------------------------------------------

const drafts: Draft[] = [
  ...phase1,
  ...phase2,
  ...phase3,
  ...phase4,
  ...phase5,
  ...phase6,
  ...sony,
  ...fantasticFour,
  ...defenders,
  ...xmen,
  ...series,
  ...marvelTv,
  ...legacy,
  ...widerCanon,
  ...preLegacy,
  ...oneShots,
  ...animation,
  ...disneyShelf,
];

/**
 * Parsed at module load. A malformed node is a crash here, at import time,
 * rather than a blank panel three screens deep in the UI.
 */
export const titles = drafts.map((d, i) => {
  const parsed = TitleSource.safeParse(d);
  if (!parsed.success) {
    throw new Error(
      `content/titles.ts: node #${i} (${String(d.id)}) failed schema:\n` +
        JSON.stringify(parsed.error.format(), null, 2),
    );
  }
  return parsed.data;
});

export const byId = new Map(titles.map((t) => [t.id, t]));
