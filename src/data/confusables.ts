/**
 * Confusable French word pairs/groups that learners commonly mix up.
 *
 * Each entry defines a set of words that look or sound similar, with
 * explanations of the differences. These are injected into review sessions
 * so the user practices distinguishing between them directly.
 */

export interface ConfusableWord {
  /** The French word */
  fr: string;
  /** English meaning */
  en: string;
  /** Grammar label (e.g. "preposition", "possessive adj.") */
  grammar: string;
}

export interface ConfusablePair {
  /** Unique ID for tracking */
  id: string;
  /** The confusable words (2-4) */
  words: ConfusableWord[];
  /** Bilingual explanation of how to tell them apart */
  explanation: { en: string; ar: string };
  /** CEFR levels where these words are relevant */
  levels: string[];
}

export const CONFUSABLE_PAIRS: ConfusablePair[] = [
  // ── Articles & Partitives ──────────────────────────────────────────────────
  {
    id: "du-de-des",
    words: [
      { fr: "du", en: "some (masc.)", grammar: "partitive article" },
      { fr: "de", en: "of / from", grammar: "preposition" },
      { fr: "des", en: "some (plural)", grammar: "partitive article" },
    ],
    explanation: {
      en: "'du' = de + le (some, masculine). 'des' = de + les (some, plural). 'de' alone means 'of/from' or follows certain verbs.",
      ar: "'du' = de + le (بعض، مذكر). 'des' = de + les (بعض، جمع). 'de' وحدها تعني 'من' أو ت follow أفعالاً معينة.",
    },
    levels: ["A1", "A2"],
  },
  {
    id: "un-une",
    words: [
      { fr: "un", en: "a (masc.)", grammar: "indefinite article" },
      { fr: "une", en: "a (fem.)", grammar: "indefinite article" },
    ],
    explanation: {
      en: "'un' is for masculine nouns (un chat). 'une' is for feminine nouns (une pomme). Learn each noun with its article!",
      ar: "'un' للأسماء المذكر (un chat). 'une' للأسماء المؤنث (une pomme). تعلم كل اسم مع أداته!",
    },
    levels: ["A1"],
  },
  {
    id: "le-la-les-l",
    words: [
      { fr: "le", en: "the (masc.)", grammar: "definite article" },
      { fr: "la", en: "the (fem.)", grammar: "definite article" },
      { fr: "les", en: "the (plural)", grammar: "definite article" },
      { fr: "l'", en: "the (before vowel)", grammar: "definite article" },
    ],
    explanation: {
      en: "'le' = masculine singular. 'la' = feminine singular. 'les' = plural. 'l' = used before vowels or silent h (l'eau, l'homme).",
      ar: "'le' = مذكر مفرد. 'la' = مؤنث مفرد. 'les' = جمع. 'l' = يُستخدم قبل الصوائت أو h الصامتة.",
    },
    levels: ["A1"],
  },
  {
    id: "ce-cet-cette-ces",
    words: [
      { fr: "ce", en: "this/that (masc.)", grammar: "demonstrative" },
      { fr: "cet", en: "this/that (masc. before vowel)", grammar: "demonstrative" },
      { fr: "cette", en: "this/that (fem.)", grammar: "demonstrative" },
      { fr: "ces", en: "these/those (plural)", grammar: "demonstrative" },
    ],
    explanation: {
      en: "'ce' = masculine (ce livre). 'cet' = masculine before vowels/h muet (cet homme). 'cette' = feminine (cette table). 'ces' = plural (ces livres).",
      ar: "'ce' = مذكر (ce livre). 'cet' = مذكر قبل الصوائت (cet homme). 'cette' = مؤنث (cette table). 'ces' = جمع (ces livres).",
    },
    levels: ["A1", "A2"],
  },

  // ── Possessives ────────────────────────────────────────────────────────────
  {
    id: "son-sa-ses",
    words: [
      { fr: "son", en: "his/her (masc.)", grammar: "possessive adj." },
      { fr: "sa", en: "his/her (fem.)", grammar: "possessive adj." },
      { fr: "ses", en: "his/her (plural)", grammar: "possessive adj." },
    ],
    explanation: {
      en: "The possessive matches the NOUN's gender, not the owner. 'son livre' (his book — livre is masc.). 'sa voiture' (his car — voiture is fem.).",
      ar: "الملكية تتوافق مع جنس الاسم لا المالك. 'son livre' (كتابه — livre مذكر). 'sa voiture' (سيارته — voiture مؤنث).",
    },
    levels: ["A1", "A2"],
  },
  {
    id: "mon-ma-mes",
    words: [
      { fr: "mon", en: "my (masc.)", grammar: "possessive adj." },
      { fr: "ma", en: "my (fem.)", grammar: "possessive adj." },
      { fr: "mes", en: "my (plural)", grammar: "possessive adj." },
    ],
    explanation: {
      en: "'mon' = my + masculine noun. 'ma' = my + feminine noun. 'mes' = my + plural noun. Again, it matches the noun's gender.",
      ar: "'mon' = لي + اسم مذكر. 'ma' = لي + اسم مؤنث. 'mes' = لي + اسم جمع. يتوافق مع جنس الاسم.",
    },
    levels: ["A1"],
  },

  // ── Homophones ─────────────────────────────────────────────────────────────
  {
    id: "ou-ou",
    words: [
      { fr: "ou", en: "or", grammar: "conjunction" },
      { fr: "où", en: "where", grammar: "adverb" },
    ],
    explanation: {
      en: "'ou' (no accent) = or (tea or coffee?). 'où' (with accent) = where (where are you?). The accent is the only difference!",
      ar: "'ou' (بدون تشكيل) = أو (شاي أو قهوة؟). 'où' (مع تشكيل) = أين (أين أنت؟). التشكيل هو الفرق الوحيد!",
    },
    levels: ["A1", "A2"],
  },
  {
    id: "a-a",
    words: [
      { fr: "a", en: "has (verb avoir)", grammar: "verb form" },
      { fr: "à", en: "to / at", grammar: "preposition" },
    ],
    explanation: {
      en: "'a' (no accent) = he/she/it has (il a un chat). 'à' (with accent) = to/at (à Paris, aller à l'école). The accent changes the meaning!",
      ar: "'a' (بدون تشكيل) = لديه (il a un chat). 'à' (مع تشكيل) = إلى/في (à Paris). التشكيل يغير المعنى!",
    },
    levels: ["A1", "A2"],
  },
  {
    id: "et-est",
    words: [
      { fr: "et", en: "and", grammar: "conjunction" },
      { fr: "est", en: "is (verb être)", grammar: "verb form" },
    ],
    explanation: {
      en: "'et' = and (you and me = toi et moi). 'est' = is (he is = il est). 'est' has one more letter than 'et'.",
      ar: "'et' = و (أنت وأنا = toi et moi). 'est' = هو (il est). 'est' لها حرف واحد أكثر من 'et'.",
    },
    levels: ["A1"],
  },

  // ── Adjective vs Adverb ────────────────────────────────────────────────────
  {
    id: "bien-bon",
    words: [
      { fr: "bien", en: "well / good (adv.)", grammar: "adverb" },
      { fr: "bon", en: "good (adj.)", grammar: "adjective" },
    ],
    explanation: {
      en: "'bon' = good (adjective, modifies nouns: un bon livre). 'bien' = well/good (adverb, modifies verbs: il parle bien).",
      ar: "'bon' = جيد (صفة، تصف الأسماء: un bon livre). 'bien' = جيد/حسناً (ظرف، يصف الأفعال: il parle bien).",
    },
    levels: ["A1", "A2"],
  },
  {
    id: "mais-mets-met",
    words: [
      { fr: "mais", en: "but", grammar: "conjunction" },
      { fr: "mets", en: "put (imperative)", grammar: "verb form" },
      { fr: "met", en: "puts (il met)", grammar: "verb form" },
    ],
    explanation: {
      en: "'mais' = but (conjunction). 'mets' = put! (imperative of mettre). 'met' = puts (il met). All pronounced the same!",
      ar: "'mais' = لكن. 'mets' = ضع! (أمر من mettre). 'met' = يضع (il met). جميعها تنطق بنفس الطريقة!",
    },
    levels: ["A1", "A2"],
  },

  // ── Verb forms ─────────────────────────────────────────────────────────────
  {
    id: "vais-vois-voit",
    words: [
      { fr: "vais", en: "go (je vais)", grammar: "verb aller" },
      { fr: "vois", en: "see (je vois)", grammar: "verb voir" },
      { fr: "voit", en: "sees (il voit)", grammar: "verb voir" },
    ],
    explanation: {
      en: "'vais' = I go (from aller). 'vois' = I see (from voir). 'voit' = he/she sees (from voir). The 't' at the end of 'voit' is silent.",
      ar: "'vais' = أذهب (من aller). 'vois' = أرى (من voir). 'voit' = يرى (من voir). حرف 't' في نهاية 'voit' صامت.",
    },
    levels: ["A1", "A2"],
  },
  {
    id: "suis-suie",
    words: [
      { fr: "suis", en: "am (je suis)", grammar: "verb être" },
      { fr: "suis", en: "follow (je suis)", grammar: "verb suivre" },
    ],
    explanation: {
      en: "'suis' can be from 'être' (I am = je suis content) OR from 'suivre' (I follow = je suis le prof). Context decides!",
      ar: "'suis' يمكن أن تكون من 'être' (أنا = je suis content) أو من 'suivre' (أتبع = je suis le prof). السياق يحدد!",
    },
    levels: ["A1"],
  },

  // ── Commonly confused vocabulary ───────────────────────────────────────────
  {
    id: "arriver-aider",
    words: [
      { fr: "arriver", en: "to arrive", grammar: "verb" },
      { fr: "aider", en: "to help", grammar: "verb" },
    ],
    explanation: {
      en: "'arriver' (with double r) = to arrive. 'aider' (with d) = to help. The 'd' in aider sounds like a soft 'z'.",
      ar: "'arriver' (مع r مزدوجة) = يصل. 'aider' (مع d) = يساعد. حرف 'd' في aider يُنطق كالصوت 'z' الرخو.",
    },
    levels: ["A1", "A2"],
  },
  {
    id: "demander-commander",
    words: [
      { fr: "demander", en: "to ask for", grammar: "verb" },
      { fr: "commander", en: "to order", grammar: "verb" },
    ],
    explanation: {
      en: "'demander' = to ask for / request (demander un café). 'commander' = to order (in a restaurant) or to command.",
      ar: "'demander' = يطلب (demander un café). 'commander' = يطلب (في مطعم) أو يأمر.",
    },
    levels: ["A2", "B1"],
  },
  {
    id: "voyage-voyage",
    words: [
      { fr: "voyage", en: "trip / journey (noun)", grammar: "noun" },
      { fr: "voyager", en: "to travel (verb)", grammar: "verb" },
    ],
    explanation: {
      en: "'voyage' (noun) = a trip (un voyage en France). 'voyager' (verb) = to travel (j'aime voyager). Same root, different use!",
      ar: "'voyage' (اسم) = رحلة (un voyage en France). 'voyager' (فعل) = أسافر (j'aime voyager). نفس الجذر، استخدام مختلف!",
    },
    levels: ["A1", "A2"],
  },
  {
    id: "travail-travailler",
    words: [
      { fr: "travail", en: "work (noun)", grammar: "noun" },
      { fr: "travailler", en: "to work (verb)", grammar: "verb" },
    ],
    explanation: {
      en: "'travail' = work (noun, un travail difficile). 'travailler' = to work (verb, je travaille beaucoup). Note: the 'l' doubles in the verb!",
      ar: "'travail' = عمل (اسم). 'travailler' = يعمل (فعل). لاحظ: حرف 'l' يتكرر في الفعل!",
    },
    levels: ["A1"],
  },

  // ── Prepositions ───────────────────────────────────────────────────────────
  {
    id: "dans-vers-pour",
    words: [
      { fr: "dans", en: "in / into", grammar: "preposition" },
      { fr: "vers", en: "toward", grammar: "preposition" },
      { fr: "pour", en: "for", grammar: "preposition" },
    ],
    explanation: {
      en: "'dans' = in/into (dans la maison). 'vers' = toward (vers Paris). 'pour' = for (pour toi). All indicate direction/purpose differently.",
      ar: "'dans' = في/إلى (dans la maison). 'vers' = نحو (vers Paris). 'pour' = من أجل (pour toi). جميعها تشير إلى الاتجاه/الغرض بشكل مختلف.",
    },
    levels: ["A1", "A2"],
  },
  {
    id: "chez-vers",
    words: [
      { fr: "chez", en: "at (someone's place)", grammar: "preposition" },
      { fr: "vers", en: "toward", grammar: "preposition" },
    ],
    explanation: {
      en: "'chez' = at/to someone's home or place (chez le médecin = at the doctor's). 'vers' = toward a direction or time (vers 8h = around 8).",
      ar: "'chez' = عند/إلى منزل شخص (chez le médecin = عند الطبيب). 'vers' = نحو اتجاه أو وقت (vers 8h = حوالي الساعة 8).",
    },
    levels: ["A1", "A2"],
  },

  // ── Negation ───────────────────────────────────────────────────────────────
  {
    id: "ne-nest",
    words: [
      { fr: "ne", en: "not (negation part 1)", grammar: "negation" },
      { fr: "n'est", en: "is not", grammar: "negation + verb" },
    ],
    explanation: {
      en: "'ne' goes before the verb, 'pas' after: je ne mange pas. 'n'est' = ne + est (is not). Remember: ne...pas surrounds the verb!",
      ar: "'ne' توضع قبل الفعل، 'pas' بعده: je ne mange pas. 'n'est' = ne + est (ليس). تذكر: ne...pals تحيط بالفعل!",
    },
    levels: ["A1"],
  },

  // ── Time expressions ───────────────────────────────────────────────────────
  {
    id: "maintenant-depuis-pendant",
    words: [
      { fr: "maintenant", en: "now", grammar: "adverb" },
      { fr: "depuis", en: "since / for (duration)", grammar: "preposition" },
      { fr: "pendant", en: "during / for (duration)", grammar: "preposition" },
    ],
    explanation: {
      en: "'maintenant' = now (right now). 'depuis' = since/for (ongoing: je lis depuis 2h). 'pendant' = for/during (completed: pendant 2 heures).",
      ar: "'maintenant' = الآن. 'depuis' = منذ/لمدة (مستمرة: je lis depuis 2h). 'pendant' = لمدة/أثناء (مكتملة: pendant 2 heures).",
    },
    levels: ["A2", "B1"],
  },

  // ── Similar sounding verbs ─────────────────────────────────────────────────
  {
    id: "entendre-attendre",
    words: [
      { fr: "entendre", en: "to hear", grammar: "verb" },
      { fr: "attendre", en: "to wait for", grammar: "verb" },
    ],
    explanation: {
      en: "'entendre' = to hear (j'entends la musique). 'attendre' = to wait for (j'attends le bus). The 'at-' prefix means 'toward'.",
      ar: "'entendre' = يسمع (j'entends la musique). 'attendre' = ينتظر (j'attends le bus). البادئة 'at-' تعني 'نحو'.",
    },
    levels: ["A2", "B1"],
  },
  {
    id: "appeler-appercevoir",
    words: [
      { fr: "appeler", en: "to call", grammar: "verb" },
      { fr: "apercevoir", en: "to glimpse / notice", grammar: "verb" },
    ],
    explanation: {
      en: "'appeler' = to call (je t'appelle). 'apercevoir' = to glimpse/notice (j'ai aperçu un oiseau). Very different meanings!",
      ar: "'appeler' = يتصل (je t'appelle). 'apercevoir' = يلمح/يلاحظ (j'ai aperçu un oiseau). معانٍ مختلفة تماماً!",
    },
    levels: ["A2", "B1"],
  },

  // ── Advanced confusables ───────────────────────────────────────────────────
  {
    id: "connaitre-savoir",
    words: [
      { fr: "connaître", en: "to know (person/place)", grammar: "verb" },
      { fr: "savoir", en: "to know (fact/info)", grammar: "verb" },
    ],
    explanation: {
      en: "'connaître' = to know a person/place/thing (je connais Paris). 'savoir' = to know a fact or how to do something (je sais nager).",
      ar: "'connaître' = يعرف شخص/مكان/شيء (je connais Paris). 'savoir' = يعرف حقيقة أو كيف يفعل شيئاً (je sais nager).",
    },
    levels: ["A2", "B1"],
  },
  {
    id: "croire-cuire",
    words: [
      { fr: "croire", en: "to believe", grammar: "verb" },
      { fr: "cuire", en: "to cook / to bake", grammar: "verb" },
    ],
    explanation: {
      en: "'croire' = to believe (je crois en toi). 'cuire' = to cook/bake (cuire un gâteau). The 'r' in croire is key!",
      ar: "'croire' = يصدق (je crois en toi). 'cuire' = يطبخ/يخبز (cuire un gâteau). حرف 'r' في croire هو المفتاح!",
    },
    levels: ["A2", "B1"],
  },
];

/**
 * Find confusable pairs relevant to a set of words.
 * Returns pairs where at least one word from the pair is in the user's due items.
 */
export function findRelevantConfusables(
  dueWords: string[],
  userLevel?: string,
): ConfusablePair[] {
  const dueSet = new Set(dueWords.map((w) => w.toLowerCase().trim()));

  return CONFUSABLE_PAIRS.filter((pair) => {
    // Check if any word in the pair matches a due word
    const hasMatch = pair.words.some((cw) => {
      const cwLower = cw.fr.toLowerCase().trim();
      return dueSet.has(cwLower);
    });

    // Optionally filter by level
    if (userLevel && !pair.levels.includes(userLevel)) {
      // Still include if there's a strong match
      if (!hasMatch) return false;
    }

    return hasMatch;
  });
}
