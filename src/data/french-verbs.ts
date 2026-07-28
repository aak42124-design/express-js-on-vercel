// French verb conjugation data — all major tenses, regular + irregular verbs

export type Tense =
  | "présent"
  | "passé_composé"
  | "imparfait"
  | "futur_simple"
  | "conditionnel"
  | "subjonctif"
  | "impératif"
  | "plus_que_parfait";

export type VerbGroup = "er" | "ir" | "re" | "irregular";

export interface ConjugationRow {
  pronoun: string;
  form: string;
  note?: string;  // pronunciation note or irregularity flag
}

export interface TenseTable {
  tense: Tense;
  tenseName: string;        // Display name
  tensenameEn: string;      // English
  rows: ConjugationRow[];
  usage: string;            // one-sentence usage note
}

export interface VerbExercise {
  type: "fill" | "choose";
  prompt: string;
  sentence?: string;
  options?: string[];
  answer: string;
  explanation: string;
}

export interface VerbLesson {
  id: string;
  level: "A1" | "A2" | "B1" | "B2";
  verb: string;             // infinitive
  verbEn: string;           // English meaning
  group: VerbGroup;
  meaning: string;          // extended meaning / usage note
  tables: TenseTable[];
  examples: { fr: string; en: string; tense: Tense }[];
  exercises: VerbExercise[];
}

// ─── Helper: build conjugation rows ──────────────────────────────────────────

const PRONOUNS = ["je", "tu", "il/elle/on", "nous", "vous", "ils/elles"];

function rows(forms: string[], notes?: (string | undefined)[]): ConjugationRow[] {
  return PRONOUNS.map((p, i) => ({
    pronoun: p,
    form: forms[i],
    note: notes?.[i],
  }));
}

// ─── A1: -ER model (parler), -IR model (finir), avoir, être ─────────────────

const A1_VERBS: VerbLesson[] = [
  {
    id: "a1-v01",
    level: "A1",
    verb: "parler",
    verbEn: "to speak",
    group: "er",
    meaning: "The model -ER verb. 90% of French verbs follow this pattern. Remove -ER and add the endings. Note: je/tu/il/ils endings are all silent!",
    tables: [
      {
        tense: "présent",
        tenseName: "Présent",
        tensenameEn: "Present",
        usage: "Ongoing actions, general truths, habitual actions.",
        rows: rows(["parle", "parles", "parle", "parlons", "parlez", "parlent"],
                   ["silent -e", "silent -es", "silent -e", undefined, undefined, "silent -ent"]),
      },
      {
        tense: "impératif",
        tenseName: "Impératif",
        tensenameEn: "Imperative",
        usage: "Commands and requests. Uses tu/nous/vous forms. No pronoun written.",
        rows: [
          { pronoun: "tu", form: "parle!", note: "no -s in tu imperative for -ER verbs" },
          { pronoun: "nous", form: "parlons!", note: "let's speak" },
          { pronoun: "vous", form: "parlez!", note: "formal command" },
          { pronoun: "", form: "", note: "" },
          { pronoun: "", form: "", note: "" },
          { pronoun: "", form: "", note: "" },
        ],
      },
    ],
    examples: [
      { fr: "Je parle français.", en: "I speak French.", tense: "présent" },
      { fr: "Nous parlons avec nos amis.", en: "We speak with our friends.", tense: "présent" },
      { fr: "Parlez plus lentement !", en: "Speak more slowly!", tense: "impératif" },
      { fr: "Parlons de ça.", en: "Let's talk about that.", tense: "impératif" },
    ],
    exercises: [
      { type: "fill", prompt: "Tu ___ (parler) très bien.", sentence: "Tu ___ très bien.", answer: "parles", explanation: "Tu → -es. Parler: parl- + -es = parles." },
      { type: "choose", prompt: "Which is correct for 'ils'?", options: ["parlent", "parles", "parlons", "parle"], answer: "parlent", explanation: "Ils → -ent. Ils parlent. (Silent -ent!)" },
      { type: "fill", prompt: "Informal command 'Speak!': ___", sentence: "___!", answer: "Parle", explanation: "Imperative tu-form for -ER verbs: no -s! Parle! (not *Parles!)" },
      { type: "fill", prompt: "Vous ___ anglais ou français ?", sentence: "Vous ___?", answer: "parlez", explanation: "Vous → -ez. Parlez." },
      { type: "choose", prompt: "Je/il/ils endings of parler — what do they share?", options: ["Same spelling and sound", "Same spelling, but different sounds", "Different spelling, same sound (all silent)", "Nothing in common"], answer: "Different spelling, same sound (all silent)", explanation: "Je parle, il parle, ils parlent — all three sound identical: /paʁl/." },
    ],
  },
  {
    id: "a1-v02",
    level: "A1",
    verb: "avoir",
    verbEn: "to have",
    group: "irregular",
    meaning: "The essential auxiliary verb. Used to form compound tenses (passé composé, plus-que-parfait) with most verbs. Also used in many idiomatic expressions: avoir faim (to be hungry), avoir raison (to be right), avoir peur (to be afraid).",
    tables: [
      {
        tense: "présent",
        tenseName: "Présent",
        tensenameEn: "Present",
        usage: "Possession, age, compound tense auxiliary.",
        rows: rows(["ai", "as", "a", "avons", "avez", "ont"],
                   ["j'ai", undefined, undefined, undefined, undefined, undefined]),
      },
    ],
    examples: [
      { fr: "J'ai un chat.", en: "I have a cat.", tense: "présent" },
      { fr: "Tu as quel âge ?", en: "How old are you?", tense: "présent" },
      { fr: "Il a faim.", en: "He is hungry. (lit. has hunger)", tense: "présent" },
      { fr: "Nous avons raison.", en: "We are right.", tense: "présent" },
    ],
    exercises: [
      { type: "fill", prompt: "J'___ un livre. (I have a book)", sentence: "J'___ un livre.", answer: "ai", explanation: "Je + avoir → j'ai. (elision: je + ai → j'ai)" },
      { type: "choose", prompt: "Avoir form for 'nous'?", options: ["ont", "avez", "avons", "a"], answer: "avons", explanation: "Nous → avons." },
      { type: "fill", prompt: "Ils ___ un chien. (They have a dog)", sentence: "Ils ___ un chien.", answer: "ont", explanation: "Ils → ont. (Note: liaison: ils_ont /ilzɔ̃/)" },
      { type: "choose", prompt: "Idiomatic: 'to be hungry' in French:", options: ["être faim", "avoir faim", "faire faim", "donner faim"], answer: "avoir faim", explanation: "Avoir faim = to be hungry (lit. 'to have hunger'). Many 'to be + adj.' expressions use avoir in French." },
      { type: "fill", prompt: "Tu ___ quel âge? (How old are you?)", sentence: "Tu ___ quel âge ?", answer: "as", explanation: "Tu → as. Avoir l'âge = to be a certain age." },
    ],
  },
  {
    id: "a1-v03",
    level: "A1",
    verb: "être",
    verbEn: "to be",
    group: "irregular",
    meaning: "The most essential verb. Auxiliary for motion verbs + reflexives in compound tenses. Past participle: été. Used for identity, origin, profession, characteristics.",
    tables: [
      {
        tense: "présent",
        tenseName: "Présent",
        tensenameEn: "Present",
        usage: "Identity, state, origin, profession. Also auxiliary for motion verbs in compound tenses.",
        rows: rows(["suis", "es", "est", "sommes", "êtes", "sont"]),
      },
    ],
    examples: [
      { fr: "Je suis français.", en: "I am French.", tense: "présent" },
      { fr: "Nous sommes étudiants.", en: "We are students.", tense: "présent" },
      { fr: "Vous êtes prêts ?", en: "Are you ready?", tense: "présent" },
      { fr: "Ils sont contents.", en: "They are happy.", tense: "présent" },
    ],
    exercises: [
      { type: "fill", prompt: "Nous ___ fatigués. (We are tired)", sentence: "Nous ___ fatigués.", answer: "sommes", explanation: "Nous → sommes. Must be memorized — unique form." },
      { type: "choose", prompt: "Être form for 'vous'?", options: ["sont", "suis", "êtes", "est"], answer: "êtes", explanation: "Vous → êtes. (Note circumflex on ê)" },
      { type: "fill", prompt: "Elle ___ médecin. (She is a doctor)", sentence: "Elle ___ médecin.", answer: "est", explanation: "Elle → est. Note: no article with profession after être: elle est médecin (not *une médecin)." },
      { type: "fill", prompt: "Je ___ très content(e). (I am very happy)", sentence: "Je ___ très content(e).", answer: "suis", explanation: "Je → suis." },
      { type: "choose", prompt: "Être is used as auxiliary with:", options: ["Most verbs", "Only -ER verbs", "Motion verbs + reflexive verbs", "Only -IR verbs"], answer: "Motion verbs + reflexive verbs", explanation: "Aller, venir, partir, arriver, sortir, etc. + all reflexive verbs use être as auxiliary." },
    ],
  },
];

// ─── A2: aller (futur proche), pouvoir, vouloir, passé composé ─────────────

const A2_VERBS: VerbLesson[] = [
  {
    id: "a2-v01",
    level: "A2",
    verb: "aller",
    verbEn: "to go",
    group: "irregular",
    meaning: "Highly irregular and very frequent. Used for location ('I'm going to…'), and to form the near future: aller + infinitive = going to do something. Past participle: allé (uses être).",
    tables: [
      {
        tense: "présent",
        tenseName: "Présent",
        tensenameEn: "Present",
        usage: "Movement, location, health. Also forms futur proche with + infinitive.",
        rows: rows(["vais", "vas", "va", "allons", "allez", "vont"],
                   ["j'e → j'ai — je vais", undefined, undefined, undefined, undefined, undefined]),
      },
      {
        tense: "passé_composé",
        tenseName: "Passé composé",
        tensenameEn: "Past (perfect)",
        usage: "Completed trip/movement in the past. Uses être — agree participle!",
        rows: [
          { pronoun: "je (m)", form: "suis allé", note: "être auxiliary" },
          { pronoun: "je (f)", form: "suis allée", note: "+e for feminine" },
          { pronoun: "tu (m)", form: "es allé" },
          { pronoun: "il", form: "est allé" },
          { pronoun: "elle", form: "est allée", note: "+e for elle" },
          { pronoun: "nous", form: "sommes allé(e)s" },
        ],
      },
    ],
    examples: [
      { fr: "Je vais à l'école.", en: "I go to school.", tense: "présent" },
      { fr: "Il va pleuvoir.", en: "It's going to rain.", tense: "présent" },
      { fr: "Nous allons manger.", en: "We are going to eat.", tense: "présent" },
      { fr: "Elle est allée au cinéma.", en: "She went to the cinema.", tense: "passé_composé" },
    ],
    exercises: [
      { type: "fill", prompt: "Je ___ au cinéma ce soir. (I'm going to the cinema)", sentence: "Je ___ au cinéma ce soir.", answer: "vais", explanation: "Je → vais. Irregular." },
      { type: "fill", prompt: "Futur proche: Nous ___ manger à midi.", sentence: "Nous ___ manger à midi.", answer: "allons", explanation: "Futur proche: aller + infinitive. Nous + aller → allons." },
      { type: "choose", prompt: "Passé composé of aller uses which auxiliary?", options: ["avoir", "être", "either", "aller itself"], answer: "être", explanation: "Aller uses être. Je suis allé(e). The participle agrees with the subject." },
      { type: "fill", prompt: "Elles sont ___ (aller) au marché.", sentence: "Elles sont ___ au marché.", answer: "allées", explanation: "Elles (feminine plural) → allées (-e for fem., -s for plural)." },
      { type: "choose", prompt: "Near future: 'They are going to study':", options: ["Ils vont étudier", "Ils iront étudier", "Ils vont à étudier", "Ils étudient"], answer: "Ils vont étudier", explanation: "Futur proche: aller (conjugated) + infinitive (no preposition). Ils vont étudier." },
    ],
  },
  {
    id: "a2-v02",
    level: "A2",
    verb: "pouvoir",
    verbEn: "to be able to / can",
    group: "irregular",
    meaning: "Modal verb expressing ability or permission. Always followed by an infinitive. Conditional form 'je pourrais' is used for polite requests. Past participle: pu (with avoir).",
    tables: [
      {
        tense: "présent",
        tenseName: "Présent",
        tensenameEn: "Present",
        usage: "Ability (can), permission (may), possibility.",
        rows: rows(["peux", "peux", "peut", "pouvons", "pouvez", "peuvent"],
                   ["je/tu: peux — note double x", "same", undefined, undefined, undefined, undefined]),
      },
      {
        tense: "conditionnel",
        tenseName: "Conditionnel",
        tensenameEn: "Conditional",
        usage: "Polite requests: 'Could you...' 'Would you be able to...'",
        rows: rows(["pourrais", "pourrais", "pourrait", "pourrions", "pourriez", "pourraient"]),
      },
    ],
    examples: [
      { fr: "Je peux t'aider.", en: "I can help you.", tense: "présent" },
      { fr: "Est-ce que tu peux venir ?", en: "Can you come?", tense: "présent" },
      { fr: "Pourriez-vous répéter ?", en: "Could you repeat that?", tense: "conditionnel" },
      { fr: "Nous ne pouvons pas partir.", en: "We cannot leave.", tense: "présent" },
    ],
    exercises: [
      { type: "fill", prompt: "Je ___ vous aider. (I can help you)", sentence: "Je ___ vous aider.", answer: "peux", explanation: "Je → peux. (Note: special form — not *pou-e)" },
      { type: "choose", prompt: "Polite form: '___-vous m'aider ?' (Could you help me?)", options: ["Pouvez", "Peuvent", "Pourriez", "Pouviez"], answer: "Pourriez", explanation: "Polite request = conditional: Pourriez-vous m'aider ?" },
      { type: "fill", prompt: "Il ne ___ pas dormir. (He cannot sleep)", sentence: "Il ne ___ pas dormir.", answer: "peut", explanation: "Il → peut. Pouvoir: can, able to." },
      { type: "fill", prompt: "Nous ___ partir maintenant. (We can leave now)", sentence: "Nous ___ partir maintenant.", answer: "pouvons", explanation: "Nous → pouvons." },
      { type: "choose", prompt: "Pouvoir is always followed by:", options: ["que + subjunctive", "an infinitive directly", "à + infinitive", "de + infinitive"], answer: "an infinitive directly", explanation: "Pouvoir + infinitive (no preposition): je peux partir, tu peux venir." },
    ],
  },
];

// ─── B1: vouloir, venir, prendre, savoir + multiple tenses ──────────────────

const B1_VERBS: VerbLesson[] = [
  {
    id: "b1-v01",
    level: "B1",
    verb: "venir",
    verbEn: "to come",
    group: "irregular",
    meaning: "Important irregular -IR verb. 'Venir de + infinitive' means 'to have just done something' (recent past). Uses être in passé composé. Many compounds: devenir (become), revenir (come back), prévenir (warn).",
    tables: [
      {
        tense: "présent",
        tenseName: "Présent",
        tensenameEn: "Present",
        usage: "Coming, arriving. Also used in 'venir de + inf.' for recent past.",
        rows: rows(["viens", "viens", "vient", "venons", "venez", "viennent"],
                   [undefined, undefined, undefined, undefined, undefined, "double N: viennent"]),
      },
      {
        tense: "futur_simple",
        tenseName: "Futur simple",
        tensenameEn: "Future",
        usage: "Future events. Stem: viendr-",
        rows: rows(["viendrai", "viendras", "viendra", "viendrons", "viendrez", "viendront"]),
      },
      {
        tense: "subjonctif",
        tenseName: "Subjonctif",
        tensenameEn: "Subjunctive",
        usage: "After vouloir que, il faut que, etc. Two stems: vienn- (sing/3pl) and ven- (nous/vous).",
        rows: rows(["vienne", "viennes", "vienne", "venions", "veniez", "viennent"],
                   ["irregular stem", undefined, undefined, "regular stem", "regular stem", "irregular stem"]),
      },
    ],
    examples: [
      { fr: "Il vient de Paris.", en: "He comes from Paris.", tense: "présent" },
      { fr: "Je viens de manger.", en: "I just ate. (recent past)", tense: "présent" },
      { fr: "Il viendra demain.", en: "He will come tomorrow.", tense: "futur_simple" },
      { fr: "Il faut qu'il vienne.", en: "He needs to come.", tense: "subjonctif" },
    ],
    exercises: [
      { type: "fill", prompt: "Ils ___ (venir) à la fête ce soir.", sentence: "Ils ___ à la fête ce soir.", answer: "viennent", explanation: "Ils → viennent (double N — irregular). Don't forget the E!" },
      { type: "fill", prompt: "Recent past: Je ___ de finir le livre.", sentence: "Je ___ de finir le livre.", answer: "viens", explanation: "Venir de + infinitive = have just done. Je viens de finir = I just finished." },
      { type: "choose", prompt: "Futur simple of venir uses which stem?", options: ["ven-", "vien-", "viendr-", "viendr- or ven-"], answer: "viendr-", explanation: "Irregular future stem: viendr-. Je viendrai, tu viendras, etc." },
      { type: "fill", prompt: "Subjonctif: Il faut que tu ___ (venir).", sentence: "Il faut que tu ___.", answer: "viennes", explanation: "Venir subjunctive: vienn- + -es = viennes." },
      { type: "choose", prompt: "'Devenir' (to become) is conjugated like:", options: ["Être", "Avoir", "Venir", "Aller"], answer: "Venir", explanation: "Devenir is a compound of venir. Same conjugation pattern: je deviens, tu deviens, etc." },
    ],
  },
  {
    id: "b1-v02",
    level: "B1",
    verb: "savoir / connaître",
    verbEn: "to know",
    group: "irregular",
    meaning: "Two verbs = 'to know'. Savoir = know a fact/skill (je sais que..., je sais nager). Connaître = know a person/place (je connais Paris). Never interchange them! Both irregular in present.",
    tables: [
      {
        tense: "présent",
        tenseName: "Savoir — Présent",
        tensenameEn: "Present",
        usage: "Factual knowledge, learned skills, knowing that/how.",
        rows: rows(["sais", "sais", "sait", "savons", "savez", "savent"]),
      },
      {
        tense: "présent",
        tenseName: "Connaître — Présent",
        tensenameEn: "Present",
        usage: "Familiarity with people, places, works of art.",
        rows: rows(["connais", "connais", "connaît", "connaissons", "connaissez", "connaissent"],
                   [undefined, undefined, "circumflex on î", undefined, undefined, undefined]),
      },
    ],
    examples: [
      { fr: "Je sais que tu as raison.", en: "I know (that) you're right.", tense: "présent" },
      { fr: "Sais-tu nager ?", en: "Do you know how to swim?", tense: "présent" },
      { fr: "Je connais Marie.", en: "I know Marie (person).", tense: "présent" },
      { fr: "Connaissez-vous Paris ?", en: "Do you know Paris?", tense: "présent" },
    ],
    exercises: [
      { type: "choose", prompt: "Je ___ nager. (I know how to swim)", options: ["connais", "sais", "sais à", "connais à"], answer: "sais", explanation: "Skill (how to swim) → savoir. Je sais nager." },
      { type: "choose", prompt: "Je ___ très bien ce quartier. (I know this neighborhood well)", options: ["sais", "connais", "suis", "vois"], answer: "connais", explanation: "Familiarity with a place → connaître. Je connais ce quartier." },
      { type: "fill", prompt: "Il ___ (savoir) la vérité. (He knows the truth)", sentence: "Il ___ la vérité.", answer: "sait", explanation: "Il → sait. Factual knowledge → savoir." },
      { type: "choose", prompt: "Connaître il-form has:", options: ["Normal I", "Circumflex î (il connaît)", "Nothing unusual", "Silent T"], answer: "Circumflex î (il connaît)", explanation: "Il connaît (circumflex on î). Old spelling preserved the distinction from 'connait'." },
      { type: "fill", prompt: "Vous ___ (connaître) mon ami Paul ?", sentence: "Vous ___ mon ami Paul ?", answer: "connaissez", explanation: "Vous → connaissez. (Note: -aiss- stem)" },
    ],
  },
];

// ─── B2: complex tenses + irregular verbs ────────────────────────────────────

const B2_VERBS: VerbLesson[] = [
  {
    id: "b2-v01",
    level: "B2",
    verb: "faire",
    verbEn: "to do / to make",
    group: "irregular",
    meaning: "Extremely high-frequency irregular verb. Used in hundreds of idioms. Also used for weather (il fait chaud), causative construction (faire + inf = cause to do). Imperative: fais/faisons/faites. Note: vous faites (not *faisez).",
    tables: [
      {
        tense: "présent",
        tenseName: "Présent",
        tensenameEn: "Present",
        usage: "Actions, making, doing, weather, causative.",
        rows: rows(["fais", "fais", "fait", "faisons", "faites", "font"],
                   [undefined, undefined, undefined, undefined, "IRREGULAR: faites!", "IRREGULAR: font!"]),
      },
      {
        tense: "futur_simple",
        tenseName: "Futur simple",
        tensenameEn: "Future",
        usage: "Future actions. Stem: fer-",
        rows: rows(["ferai", "feras", "fera", "ferons", "ferez", "feront"]),
      },
      {
        tense: "conditionnel",
        tenseName: "Conditionnel",
        tensenameEn: "Conditional",
        usage: "Hypothetical actions, polite requests.",
        rows: rows(["ferais", "ferais", "ferait", "ferions", "feriez", "feraient"]),
      },
      {
        tense: "subjonctif",
        tenseName: "Subjonctif",
        tensenameEn: "Subjunctive",
        usage: "After expressions of doubt, wish, necessity.",
        rows: rows(["fasse", "fasses", "fasse", "fassions", "fassiez", "fassent"],
                   ["irregular -ass- stem", undefined, undefined, undefined, undefined, undefined]),
      },
    ],
    examples: [
      { fr: "Qu'est-ce que tu fais ?", en: "What are you doing?", tense: "présent" },
      { fr: "Il fait beau aujourd'hui.", en: "The weather is nice today.", tense: "présent" },
      { fr: "Je ferai de mon mieux.", en: "I will do my best.", tense: "futur_simple" },
      { fr: "Il faudrait que tu fasses attention.", en: "You should pay attention.", tense: "subjonctif" },
    ],
    exercises: [
      { type: "fill", prompt: "Vous ___ (faire) du sport ? (Do you do sport?)", sentence: "Vous ___ du sport ?", answer: "faites", explanation: "Vous → faites (irregular! NOT *faisez)." },
      { type: "fill", prompt: "Futur: Je ___ (faire) tout mon possible.", sentence: "Je ___ tout mon possible.", answer: "ferai", explanation: "Faire future stem: fer-. Je ferai." },
      { type: "choose", prompt: "Subjunctive of faire?", options: ["faise", "fasse", "face", "faisse"], answer: "fasse", explanation: "Faire subjunctive: fasse (irregular -ass- stem). Il faut que je fasse..." },
      { type: "fill", prompt: "Ils ___ (faire) une promenade. (They are taking a walk)", sentence: "Ils ___ une promenade.", answer: "font", explanation: "Ils → font (irregular! NOT *faisent)." },
      { type: "choose", prompt: "Causative: 'Il fait réparer la voiture' means:", options: ["He repairs the car himself", "He has/gets the car repaired", "He lets the car be repaired", "He needs to repair the car"], answer: "He has/gets the car repaired", explanation: "Faire + infinitive = causative: cause something to be done. Il fait réparer = he has it repaired (by someone else)." },
    ],
  },
  {
    id: "b2-v02",
    level: "B2",
    verb: "devoir",
    verbEn: "to have to / must / to owe",
    group: "irregular",
    meaning: "Modal verb expressing obligation, necessity, probability. Meaning shifts by tense: présent=must, conditionnel=should, passé composé=had to (and did), imparfait=was supposed to. Past participle: dû (masc.) / due (fem.).",
    tables: [
      {
        tense: "présent",
        tenseName: "Présent — obligation",
        tensenameEn: "Present — obligation",
        usage: "Strong obligation or necessity. Also: probability (il doit être en retard = he must be late).",
        rows: rows(["dois", "dois", "doit", "devons", "devez", "doivent"]),
      },
      {
        tense: "conditionnel",
        tenseName: "Conditionnel — moral obligation",
        tensenameEn: "Conditional — should",
        usage: "'Should': softer obligation, advice, suggestion.",
        rows: rows(["devrais", "devrais", "devrait", "devrions", "devriez", "devraient"]),
      },
      {
        tense: "imparfait",
        tenseName: "Imparfait — unfulfilled duty",
        tensenameEn: "Imperfect",
        usage: "'Was supposed to' (may or may not have happened).",
        rows: rows(["devais", "devais", "devait", "devions", "deviez", "devaient"]),
      },
    ],
    examples: [
      { fr: "Je dois partir maintenant.", en: "I must leave now.", tense: "présent" },
      { fr: "Tu devrais manger plus de légumes.", en: "You should eat more vegetables.", tense: "conditionnel" },
      { fr: "Il devait venir mais il est malade.", en: "He was supposed to come but he's ill.", tense: "imparfait" },
      { fr: "J'ai dû annuler le rendez-vous.", en: "I had to cancel the appointment.", tense: "passé_composé" },
    ],
    exercises: [
      { type: "fill", prompt: "Je ___ (devoir) finir ce travail.", sentence: "Je ___ finir ce travail.", answer: "dois", explanation: "Je → dois. Strong present obligation." },
      { type: "choose", prompt: "'You should rest' — which tense of devoir?", options: ["Tu dois te reposer", "Tu devais te reposer", "Tu devrais te reposer", "Tu devras te reposer"], answer: "Tu devrais te reposer", explanation: "Should = devrais (conditional). Less forceful than dois (must)." },
      { type: "fill", prompt: "Il ___ (devoir — imparfait) venir mais il est absent.", sentence: "Il ___ venir mais il est absent.", answer: "devait", explanation: "Imparfait = 'was supposed to'. He was expected but didn't come." },
      { type: "fill", prompt: "Nous ___ (devoir) partir tôt demain. (We must leave early)", sentence: "Nous ___ partir tôt demain.", answer: "devons", explanation: "Nous → devons." },
      { type: "choose", prompt: "'Il doit être fatigué' — what does doit express here?", options: ["Obligation", "Probability/deduction", "Permission", "Future intention"], answer: "Probability/deduction", explanation: "Devoir + être + adjective = logical deduction: 'He must be tired' (I conclude he is)." },
    ],
  },
];

export function getAllVerbLessons(): VerbLesson[] {
  return [...A1_VERBS, ...A2_VERBS, ...B1_VERBS, ...B2_VERBS];
}

export const VERB_LESSONS_BY_LEVEL: Record<string, VerbLesson[]> = {
  A1: A1_VERBS,
  A2: A2_VERBS,
  B1: B1_VERBS,
  B2: B2_VERBS,
};

// ─── Translation-drill questions (EN → FR, typed) ─────────────────────────────
// Shown in the verb section as "see English → type French"

export interface VerbDrill {
  en: string;           // English prompt shown to learner
  fr: string;           // correct French answer
  alternates?: string[]; // also accepted
  hint?: string;        // short grammar hint shown after answer
  tense: Tense;
  level: "A1" | "A2" | "B1" | "B2";
}

export const VERB_DRILLS: VerbDrill[] = [
  // ── A1 être ─────────────────────────────────────────
  { en: "I am",           fr: "Je suis",         hint: "je → suis",  tense: "présent", level: "A1" },
  { en: "You are (informal)", fr: "Tu es",        hint: "tu → es",    tense: "présent", level: "A1" },
  { en: "He is",          fr: "Il est",           hint: "il → est",   tense: "présent", level: "A1" },
  { en: "She is",         fr: "Elle est",         hint: "elle → est", tense: "présent", level: "A1" },
  { en: "We are",         fr: "Nous sommes",      hint: "nous → sommes", tense: "présent", level: "A1" },
  { en: "You are (formal/plural)", fr: "Vous êtes", hint: "vous → êtes", tense: "présent", level: "A1" },
  { en: "They are (masc.)", fr: "Ils sont",       hint: "ils → sont", tense: "présent", level: "A1" },
  { en: "They are (fem.)", fr: "Elles sont",      hint: "elles → sont", tense: "présent", level: "A1" },
  // ── A1 avoir ────────────────────────────────────────
  { en: "I have",         fr: "J'ai",             hint: "je + ai → j'ai (elision)", tense: "présent", level: "A1" },
  { en: "You have",       fr: "Tu as",            hint: "tu → as",    tense: "présent", level: "A1" },
  { en: "He has",         fr: "Il a",             hint: "il → a",     tense: "présent", level: "A1" },
  { en: "We have",        fr: "Nous avons",       hint: "nous → avons", tense: "présent", level: "A1" },
  { en: "They have",      fr: "Ils ont",          hint: "ils → ont (liaison: /ilzɔ̃/)", tense: "présent", level: "A1" },
  // ── A1 aller ────────────────────────────────────────
  { en: "I go",           fr: "Je vais",          hint: "irregular: aller",  tense: "présent", level: "A1" },
  { en: "You go",         fr: "Tu vas",           hint: "tu → vas",          tense: "présent", level: "A1" },
  { en: "He goes",        fr: "Il va",            hint: "il → va",           tense: "présent", level: "A1" },
  { en: "We go",          fr: "Nous allons",      hint: "nous → allons",     tense: "présent", level: "A1" },
  { en: "They go",        fr: "Ils vont",         hint: "ils → vont",        tense: "présent", level: "A1" },
  // ── A1 parler ────────────────────────────────────────
  { en: "I speak",        fr: "Je parle",         hint: "-ER verb: +e",      tense: "présent", level: "A1" },
  { en: "You speak",      fr: "Tu parles",        hint: "-ER verb: +es",     tense: "présent", level: "A1" },
  { en: "She speaks",     fr: "Elle parle",       hint: "-ER verb: +e",      tense: "présent", level: "A1" },
  { en: "We speak",       fr: "Nous parlons",     hint: "-ER verb: +ons",    tense: "présent", level: "A1" },
  { en: "They speak",     fr: "Ils parlent",      hint: "-ER verb: +ent (silent)", tense: "présent", level: "A1" },
  // ── A1 manger/aimer ─────────────────────────────────
  { en: "I eat",          fr: "Je mange",         hint: "-ER verb",   tense: "présent", level: "A1" },
  { en: "I like",         fr: "J'aime",           hint: "aimer → j'aime", tense: "présent", level: "A1" },
  { en: "I want",         fr: "Je veux",          hint: "vouloir → veux",  tense: "présent", level: "A1" },
  { en: "I can",          fr: "Je peux",          hint: "pouvoir → peux",  tense: "présent", level: "A1" },
  { en: "I must / I have to", fr: "Je dois",      hint: "devoir → dois",   tense: "présent", level: "A1" },
  { en: "I know (a fact)", fr: "Je sais",         hint: "savoir → sais",   tense: "présent", level: "A1" },
  { en: "I know (a person)", fr: "Je connais",    hint: "connaître → connais", tense: "présent", level: "A1" },
  { en: "I come",         fr: "Je viens",         hint: "venir → viens",   tense: "présent", level: "A1" },
  { en: "I do / I make",  fr: "Je fais",          hint: "faire → fais",    tense: "présent", level: "A1" },
  { en: "I take",         fr: "Je prends",        hint: "prendre → prends", tense: "présent", level: "A1" },
  { en: "I see",          fr: "Je vois",          hint: "voir → vois",     tense: "présent", level: "A1" },
  { en: "I say",          fr: "Je dis",           hint: "dire → dis",      tense: "présent", level: "A1" },
  { en: "I put",          fr: "Je mets",          hint: "mettre → mets",   tense: "présent", level: "A1" },
  { en: "I write",        fr: "J'écris",          hint: "écrire → j'écris", tense: "présent", level: "A1" },
  { en: "I read",         fr: "Je lis",           hint: "lire → lis",      tense: "présent", level: "A1" },
  { en: "I sleep",        fr: "Je dors",          hint: "dormir → dors",   tense: "présent", level: "A1" },
  { en: "I leave / I go out", fr: "Je sors",      hint: "sortir → sors",   tense: "présent", level: "A1" },
  // ── A2 passé composé ────────────────────────────────
  { en: "I spoke (past)", fr: "J'ai parlé",       hint: "avoir + parlé",   tense: "passé_composé", level: "A2" },
  { en: "I ate (past)",   fr: "J'ai mangé",       hint: "avoir + mangé",   tense: "passé_composé", level: "A2" },
  { en: "I went (past)",  fr: "Je suis allé",     alternates: ["Je suis allée"], hint: "être + allé(e)", tense: "passé_composé", level: "A2" },
  { en: "She went (past)", fr: "Elle est allée",  hint: "être + allée (-e for fem.)", tense: "passé_composé", level: "A2" },
  { en: "He came (past)", fr: "Il est venu",      hint: "être + venu",     tense: "passé_composé", level: "A2" },
  { en: "We arrived (past)", fr: "Nous sommes arrivés", hint: "être + arrivés", tense: "passé_composé", level: "A2" },
  { en: "I had (past)",   fr: "J'ai eu",          hint: "avoir → participe: eu", tense: "passé_composé", level: "A2" },
  { en: "I was (past)",   fr: "J'ai été",         hint: "être → participe: été", tense: "passé_composé", level: "A2" },
  { en: "I did (past)",   fr: "J'ai fait",        hint: "faire → participe: fait", tense: "passé_composé", level: "A2" },
  { en: "I saw (past)",   fr: "J'ai vu",          hint: "voir → participe: vu", tense: "passé_composé", level: "A2" },
  { en: "I took (past)",  fr: "J'ai pris",        hint: "prendre → participe: pris", tense: "passé_composé", level: "A2" },
  { en: "I understood (past)", fr: "J'ai compris", hint: "comprendre → compris", tense: "passé_composé", level: "A2" },
  // ── A2 futur proche ─────────────────────────────────
  { en: "I am going to eat", fr: "Je vais manger", hint: "aller + infinitif", tense: "présent", level: "A2" },
  { en: "She is going to come", fr: "Elle va venir", hint: "aller + infinitif", tense: "présent", level: "A2" },
  { en: "We are going to leave", fr: "Nous allons partir", hint: "aller + infinitif", tense: "présent", level: "A2" },
  // ── B1 imparfait ────────────────────────────────────
  { en: "I was speaking",  fr: "Je parlais",      hint: "imparfait: stem + -ais", tense: "imparfait", level: "B1" },
  { en: "She was eating",  fr: "Elle mangeait",   hint: "imparfait: stem + -ait", tense: "imparfait", level: "B1" },
  { en: "We were going",   fr: "Nous allions",    hint: "aller: imparfait nous allions", tense: "imparfait", level: "B1" },
  { en: "I was (ongoing state)", fr: "J'étais",   hint: "être imparfait: j'étais", tense: "imparfait", level: "B1" },
  { en: "He had (ongoing state)", fr: "Il avait", hint: "avoir imparfait: il avait", tense: "imparfait", level: "B1" },
  { en: "It was raining",  fr: "Il pleuvait",     hint: "pleuvoir imparfait",        tense: "imparfait", level: "B1" },
  // ── B1 futur simple ─────────────────────────────────
  { en: "I will speak",    fr: "Je parlerai",     hint: "futur: infinitif + -ai",  tense: "futur_simple", level: "B1" },
  { en: "She will come",   fr: "Elle viendra",    hint: "venir futur: viendr-",    tense: "futur_simple", level: "B1" },
  { en: "We will have",    fr: "Nous aurons",     hint: "avoir futur: aur-",       tense: "futur_simple", level: "B1" },
  { en: "They will be",    fr: "Ils seront",      hint: "être futur: ser-",        tense: "futur_simple", level: "B1" },
  { en: "I will go",       fr: "J'irai",          hint: "aller futur: ir-",        tense: "futur_simple", level: "B1" },
  { en: "He will do",      fr: "Il fera",         hint: "faire futur: fer-",       tense: "futur_simple", level: "B1" },
  { en: "You will see",    fr: "Tu verras",       hint: "voir futur: verr-",       tense: "futur_simple", level: "B1" },
  // ── B2 conditionnel ─────────────────────────────────
  { en: "I would speak",   fr: "Je parlerais",    hint: "conditionnel: infinitif + -ais", tense: "conditionnel", level: "B2" },
  { en: "She would come",  fr: "Elle viendrait",  hint: "venir: viendr- + -ait",   tense: "conditionnel", level: "B2" },
  { en: "I would like",    fr: "Je voudrais",     hint: "vouloir conditionnel: voudr-", tense: "conditionnel", level: "B2" },
  { en: "Could you help?", fr: "Pourriez-vous m'aider ?", hint: "pouvoir conditionnel poli", tense: "conditionnel", level: "B2" },
  { en: "If I had time, I would go", fr: "Si j'avais le temps, j'irais", hint: "si + imparfait → conditionnel", tense: "conditionnel", level: "B2" },
  // ── B2 subjonctif ────────────────────────────────────
  { en: "It is necessary that you speak", fr: "Il faut que tu parles", hint: "il faut que + subjonctif", tense: "subjonctif", level: "B2" },
  { en: "I want him to come", fr: "Je veux qu'il vienne", hint: "vouloir que + vienne (irrég.)", tense: "subjonctif", level: "B2" },
  { en: "Although it is difficult", fr: "Bien que ce soit difficile", hint: "bien que + soit (être subj.)", tense: "subjonctif", level: "B2" },
];

/** Return drills for a given level, deduplicated and shuffled by stage seed */
export function getVerbDrills(level: string, stage: number, count = 20): VerbDrill[] {
  const pool = VERB_DRILLS.filter((d) => d.level === level);
  if (pool.length === 0) return VERB_DRILLS.slice(0, count);
  // Simple deterministic shuffle using stage as seed
  const seed = stage * 2654435761;
  const sorted = [...pool].sort((a, b) => {
    const ha = ((a.fr.charCodeAt(0) * seed) >>> 0) % 997;
    const hb = ((b.fr.charCodeAt(0) * seed) >>> 0) % 997;
    return ha - hb;
  });
  const result: VerbDrill[] = [];
  const seen = new Set<string>();
  for (const d of sorted) {
    if (!seen.has(d.en)) { seen.add(d.en); result.push(d); }
    if (result.length >= count) break;
  }
  // Pad if needed
  for (const d of sorted) {
    if (result.length >= count) break;
    if (!result.includes(d)) result.push(d);
  }
  return result.slice(0, count);
}

// ─── Placement test: 20 curated questions spanning A1–B2 ──────────────────
export const PLACEMENT_DRILLS: VerbDrill[] = [
  // A1 (5 questions)
  { en: "I speak",           fr: "Je parle",         hint: "-ER verb: +e",        tense: "présent", level: "A1" },
  { en: "You have",          fr: "Tu as",            hint: "avoir → tu as",      tense: "présent", level: "A1" },
  { en: "We are",            fr: "Nous sommes",      hint: "être → nous sommes", tense: "présent", level: "A1" },
  { en: "He goes",           fr: "Il va",            hint: "aller → il va",      tense: "présent", level: "A1" },
  { en: "I can",             fr: "Je peux",          hint: "pouvoir → peux",     tense: "présent", level: "A1" },
  // A2 (5 questions)
  { en: "I ate (past)",      fr: "J'ai mangé",       hint: "avoir + mangé",      tense: "passé_composé", level: "A2" },
  { en: "She went (past)",   fr: "Elle est allée",   hint: "être + allée",       tense: "passé_composé", level: "A2" },
  { en: "We are going to leave", fr: "Nous allons partir", hint: "aller + infinitif", tense: "présent", level: "A2" },
  { en: "I did (past)",      fr: "J'ai fait",        hint: "faire → fait",       tense: "passé_composé", level: "A2" },
  { en: "I saw (past)",      fr: "J'ai vu",          hint: "voir → vu",          tense: "passé_composé", level: "A2" },
  // B1 (5 questions)
  { en: "I was speaking",    fr: "Je parlais",        hint: "imparfait: -ais",   tense: "imparfait", level: "B1" },
  { en: "I will speak",      fr: "Je parlerai",       hint: "futur: +-ai",       tense: "futur_simple", level: "B1" },
  { en: "She will come",     fr: "Elle viendra",      hint: "venir futur: viendr-", tense: "futur_simple", level: "B1" },
  { en: "He had (ongoing)",  fr: "Il avait",          hint: "avoir imparfait",    tense: "imparfait", level: "B1" },
  { en: "I was (ongoing)",   fr: "J'étais",           hint: "être imparfait",     tense: "imparfait", level: "B1" },
  // B2 (5 questions)
  { en: "I would speak",     fr: "Je parlerais",      hint: "conditionnel: +-ais",tense: "conditionnel", level: "B2" },
  { en: "I would like",      fr: "Je voudrais",       hint: "vouloir conditionnel", tense: "conditionnel", level: "B2" },
  { en: "Could you help?",   fr: "Pourriez-vous m'aider ?", hint: "pouvoir conditionnel", tense: "conditionnel", level: "B2" },
  { en: "It is necessary that you speak", fr: "Il faut que tu parles", hint: "il faut que + subj.", tense: "subjonctif", level: "B2" },
  { en: "I want him to come", fr: "Je veux qu'il vienne", hint: "vouloir que + subj.", tense: "subjonctif", level: "B2" },
];

export function getPlacementStartLevel(score: number, total: number): number {
  const pct = score / total;
  if (pct >= 0.95) return 81;
  if (pct >= 0.80) return 61;
  if (pct >= 0.55) return 41;
  if (pct >= 0.30) return 21;
  return 1;
}

export function getVerbLesson(level: string, stage: number): VerbLesson {
  const lessons = VERB_LESSONS_BY_LEVEL[level] ?? A1_VERBS;
  return lessons[(stage - 1) % lessons.length];
}

export const TENSE_DISPLAY: Record<Tense, { fr: string; en: string; color: string }> = {
  présent:           { fr: "Présent",           en: "Present",      color: "text-emerald-400" },
  passé_composé:     { fr: "Passé composé",     en: "Past",         color: "text-blue-400" },
  imparfait:         { fr: "Imparfait",          en: "Imperfect",    color: "text-sky-400" },
  futur_simple:      { fr: "Futur simple",       en: "Future",       color: "text-violet-400" },
  conditionnel:      { fr: "Conditionnel",       en: "Conditional",  color: "text-gold-400" },
  subjonctif:        { fr: "Subjonctif",         en: "Subjunctive",  color: "text-pink-400" },
  impératif:         { fr: "Impératif",          en: "Imperative",   color: "text-orange-400" },
  plus_que_parfait:  { fr: "Plus-que-parfait",   en: "Pluperfect",   color: "text-indigo-400" },
};

