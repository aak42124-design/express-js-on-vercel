export interface ConfusableWord {
  fr: string;
  en: string;
  grammar: string;
}

export interface ConfusablePair {
  id: string;
  words: ConfusableWord[];
  explanation: { en: string; ar: string };
  levels: string[];
}

export const GERMAN_CONFUSABLE_PAIRS: ConfusablePair[] = [
  {
    id: "der-die-das",
    words: [
      { fr: "der", en: "the (masculine)", grammar: "definite article, masc. nom." },
      { fr: "die", en: "the (feminine/plural)", grammar: "definite article, fem. nom. / pl. nom. & acc." },
      { fr: "das", en: "the (neuter)", grammar: "definite article, neut. nom. & acc." },
    ],
    explanation: {
      en: "German has three grammatical genders. 'der' is for masculine nouns, 'die' for feminine (and all plural nouns), and 'das' for neuter. The gender must be memorized with each noun.",
      ar: "للألمانية ثلاثة أجناس نحوية: 'der' للمذكر، 'die' للمؤنث (وجمع جميع الأسماء المذكرة)، و'das' للحيادي. يجب حفظ الجنس مع كل اسم على حدة.",
    },
    levels: ["A1", "A2"],
  },
  {
    id: "ein-eine",
    words: [
      { fr: "ein", en: "a/an (masculine or neuter)", grammar: "indefinite article, masc./neut." },
      { fr: "eine", en: "a/an (feminine)", grammar: "indefinite article, fem." },
    ],
    explanation: {
      en: "'Ein' is used for masculine and neuter nouns, while 'eine' is for feminine nouns. The choice depends on the grammatical gender of the following noun.",
      ar: "يُستخدم 'ein' مع الأسماء المذكرة والحيادية، بينما 'eine' يُستخدم مع الأسماء المؤنثة. يعتمد الاختيار على الجنس النحوي للاسم الذي يليه.",
    },
    levels: ["A1"],
  },
  {
    id: "zu-do",
    words: [
      { fr: "zu", en: "to (preposition)", grammar: "preposition + dative" },
      { fr: "do", en: "do (not a German word)", grammar: "English auxiliary verb" },
    ],
    explanation: {
      en: "'Zu' is a German preposition meaning 'to' (e.g., 'zu Hause' = at home). 'Do' is an English word and does not exist in German. Learners sometimes confuse the two when translating directly.",
      ar: "'Zu' حرف جر ألماني يعني 'إلى' (مثل 'zu Hause' = في المنزل). أما 'do' فهي كلمة إنجليزية وليست ألمانية. يخلط المتعلمون أحياناً بينهما عند الترجمة المباشرة.",
    },
    levels: ["A1"],
  },
  {
    id: "denn-dann",
    words: [
      { fr: "denn", en: "then / because / (used in questions)", grammar: "conjunction / modal particle" },
      { fr: "dann", en: "then / in that case", grammar: "adverb" },
    ],
    explanation: {
      en: "'Denn' as a conjunction means 'because' (e.g., 'Ich gehe, denn ich bin müde'). As a modal particle in questions, it adds curiosity (e.g., 'Was machst du denn?'). 'Dann' means 'then' and indicates a sequence (e.g., 'Dann gehe ich').",
      ar: "'Denn' كأداة ربط تعني 'لأن' (مثل 'Ich gehe, denn ich bin müde'). وكمادة استفهامية تضيف فضولاً (مثل 'Was machst du denn؟'). أما 'dann' تعني 'ثم' وتدل على التسلسل (مثل 'Dann gehe ich').",
    },
    levels: ["A2", "B1"],
  },
  {
    id: "das-dass",
    words: [
      { fr: "das", en: "that / the (demonstrative article)", grammar: "demonstrative pronoun / definite article" },
      { fr: "dass", en: "that (conjunction)", grammar: "subordinating conjunction" },
    ],
    explanation: {
      en: "'Das' is an article or demonstrative pronoun meaning 'the' or 'that' (e.g., 'Das ist gut'). 'Dass' is a conjunction introducing a subordinate clause and is always followed by verb-final word order (e.g., 'Ich weiß, dass er kommt'). The double-s 'dass' has no article function.",
      ar: "'Das' أداة تعريف أو اسم إشارة تعني 'الـ' أو 'ذلك' (مثل 'Das ist gut'). أما 'dass' فهي أداة ربط تُدخل جملة تابعة وتتبعها دائماً ترتيب الفعل في النهاية (مثل 'Ich weiß, dass er kommt'). 'dass' المكتوبة بـss双重 لا وظيفة لها كأداة تعريف.",
    },
    levels: ["A2", "B1"],
  },
  {
    id: "wo-was",
    words: [
      { fr: "wo", en: "where", grammar: "interrogative adverb" },
      { fr: "was", en: "what", grammar: "interrogative pronoun" },
    ],
    explanation: {
      en: "'Wo' asks about place/location (e.g., 'Wo wohnst du?' = Where do you live?). 'Was' asks about things/objects (e.g., 'Was ist das?' = What is that?). Mixing them up changes the meaning of the question entirely.",
      ar: "'Wo'用来询问地点/位置 (مثل 'Wo wohnst du?' = أين تسكن؟). 'Was'用来询问事物/objects (مثل 'Was ist das?' = ما هذا؟). الخلط بينهما يُغيّر معنى السؤال بالكامل.",
    },
    levels: ["A1"],
  },
  {
    id: "ihr-ihr",
    words: [
      { fr: "ihr", en: "you (informal plural) / her (possessive)", grammar: "personal pronoun (nom.) / possessive pronoun" },
      { fr: "Ihr", en: "you (formal)", grammar: "formal personal pronoun (nom.)" },
    ],
    explanation: {
      en: "'Ihr' (lowercase) is the informal plural 'you' (e.g., 'Ihr seid nett') or the possessive 'her' (e.g., 'Ihr Buch' = her book). 'Ihr' (capitalized) is the formal 'you' (e.g., 'Sind Sie / Sind Ihr...?'). Context and capitalization distinguish them.",
      ar: "'ihr' (بحرف صغير) هي ضمير المخاطب الجمع غير الرسمي (مثل 'Ihr seッド nett') أو ضمير الملكية 'ها' (مثل 'ihr Buch' = كتابها). أما 'Ihr' (بحرف كبير) فهي ضمير المخاطب الرسمي (مثل 'Sind Ihr...؟'). السياق والتأخير يُميّزان بينهما.",
    },
    levels: ["A1", "A2"],
  },
  {
    id: "kennen-wissen",
    words: [
      { fr: "kennen", en: "to know (a person/place)", grammar: "verb, irregular" },
      { fr: "wissen", en: "to know (a fact/information)", grammar: "verb, irregular" },
    ],
    explanation: {
      en: "'Kennen' is used when you know a person, place, or are familiar with something (e.g., 'Ich kenne Berlin'). 'Wissen' is used for facts, information, or that-clauses (e.g., 'Ich weiß es nicht'). They cannot be used interchangeably.",
      ar: "'Kennen' تُستخدم عندما تعرف شخصاً أو مكاناً أو على دراية بشيء (مثل 'Ich kenne Berlin'). أما 'Wissen' فتُستخدم للمعلومات والحقائق وجمل أن (مثل 'Ich weiß es nicht'). لا يمكن استخدامهما بالتبادل.",
    },
    levels: ["A1", "A2"],
  },
  {
    id: "sagen-erzaehlen",
    words: [
      { fr: "sagen", en: "to say", grammar: "verb, regular" },
      { fr: "erzählen", en: "to tell / to narrate", grammar: "verb, regular" },
    ],
    explanation: {
      en: "'Sagen' means 'to say' and takes a direct statement (e.g., 'Er sagtHallo'). 'Erzählen' means 'to tell' or 'to narrate' and requires an indirect object (e.g., 'Er erzählt mir eine Geschichte'). You say something, but you tell someone something.",
      ar: "'Sagen' تعني 'يقول' وتأخذ تصريحاً مباشراً (مثل 'Er sagt Hallo'). 'Erzählen' تعني 'يُخبر' أو 'يُروي' وتتطلب مفعولاً غير مباشر (مثل 'Er erzählt mir eine Geschichte'). تقول شيئاً، لكنك تُخبر شخصاً بشيء.",
    },
    levels: ["A2", "B1"],
  },
  {
    id: "fragen-sich-fragen",
    words: [
      { fr: "fragen", en: "to ask", grammar: "verb, regular" },
      { fr: "sich fragen", en: "to wonder / to ask oneself", grammar: "reflexive verb" },
    ],
    explanation: {
      en: "'Fragen' means 'to ask' someone directly (e.g., 'Ich frage den Lehrer'). 'Sich fragen' is reflexive and means 'to wonder' or 'to ask oneself' (e.g., 'Ich frage mich, ob...'). Same verb, different usage.",
      ar: "'Fragen' تعني 'يسأل' شخصاً بشكل مباشر (مثل 'Ich frage den Lehrer'). أما 'sich fragen' فهي فعل انعكاسي تعني 'يتساءل' أو 'يسأل نفسه' (مثل 'Ich frage mich, ob...'). نفس الفعل، لكن باستعمال مختلف.",
    },
    levels: ["A2", "B1"],
  },
  {
    id: "kaufen-kochen",
    words: [
      { fr: "kaufen", en: "to buy", grammar: "verb, regular" },
      { fr: "kochen", en: "to cook / to boil", grammar: "verb, regular" },
    ],
    explanation: {
      en: "'Kaufen' means 'to buy' or 'to purchase' (e.g., 'Ich kaufe Brot'). 'Kochen' means 'to cook' or 'to boil' (e.g., 'Ich koche Pasta'). They sound similar but have completely different meanings.",
      ar: "'Kaufen' تعني 'يشتري' (مثل 'Ich kaufe Brot'). 'Kochen' تعني 'يطبخ' أو 'يغلي' (مثل 'Ich koche Pasta'). تتشابهان في النطق لكن لهما معانٍ مختلفة تماماً.",
    },
    levels: ["A1"],
  },
  {
    id: "liegen-legen",
    words: [
      { fr: "liegen", en: "to lie (to be in a position)", grammar: "verb, irregular (state)" },
      { fr: "legen", en: "to lay / to put (somewhere)", grammar: "verb, regular (action)" },
    ],
    explanation: {
      en: "'Liegen' describes a state of being in a horizontal position (e.g., 'Das Buch liegt auf dem Tisch' = The book is lying on the table). 'Legen' describes the action of putting something down (e.g., 'Ich lege das Buch auf den Tisch' = I put the book on the table). One is a state, the other an action.",
      ar: "'Liegen' تصف حالة الوضع الأفقي (مثل 'Das Buch liegt auf dem Tisch' = الكتاب مستلقٍ على الطاولة). 'Legen' تصف فعل وضع شيء ما (مثل 'Ich lege das Buch auf den Tisch' = أضع الكتاب على الطاولة). الأولى حالة والثانية فعل.",
    },
    levels: ["A2", "B1"],
  },
  {
    id: "stellen-stehen",
    words: [
      { fr: "stellen", en: "to put / to place (vertically)", grammar: "verb, regular (action)" },
      { fr: "stehen", en: "to stand (to be in a standing position)", grammar: "verb, irregular (state)" },
    ],
    explanation: {
      en: "'Stellen' is the action of putting something in an upright position (e.g., 'Ich stelle die Flasche auf den Tisch'). 'Stehen' is the state of being upright (e.g., 'Die Flasche steht auf dem Tisch'). Similar to liegen/legen: one is action, one is state.",
      ar: "'stellen' فعل وضع شيء في وضع عمودي (مثل 'Ich stelle die Flasche auf den Tisch' = أضع الزجاجة على الطاولة). 'stehen' حالة الوضع العمودي (مثل 'Die Flasche steht auf dem Tisch' = الزجاجة واقفة على الطاولة). مشابه لـliegen/legen: أحدهما فعل والآخر حالة.",
    },
    levels: ["A2", "B1"],
  },
  {
    id: "fahren-fliegen",
    words: [
      { fr: "fahren", en: "to drive / to travel (by vehicle)", grammar: "verb, irregular" },
      { fr: "fliegen", en: "to fly", grammar: "verb, irregular" },
    ],
    explanation: {
      en: "'Fahren' means 'to drive' or 'to travel by vehicle' (e.g., 'Ich fahre mit dem Auto'). 'Fliegen' means 'to fly' (e.g., 'Ich fliege nach New York'). Both describe transportation but by different means.",
      ar: "'Fahren' تعني 'يقود' أو 'يسافر بمركبة' (مثل 'Ich fahre mit dem Auto'). 'Fliegen' تعني 'يطير' (مثل 'Ich fliege nach New York'). كلاهما يصف وسائل النقل لكن بطريقة مختلفة.",
    },
    levels: ["A1", "A2"],
  },
  {
    id: "hoeren-zuhören",
    words: [
      { fr: "hören", en: "to hear", grammar: "verb, regular (perception)" },
      { fr: "zuhören", en: "to listen (to)", grammar: "separable verb (deliberate action)" },
    ],
    explanation: {
      en: "'Hören' means 'to hear' — a passive perception of sound (e.g., 'Ich höre Musik' = I hear music). 'Zuhören' means 'to listen' — an active, deliberate action (e.g., 'Ich höre dem Lehrer zu' = I listen to the teacher). One is involuntary, the other intentional.",
      ar: "'Hören' تعني 'يسمع' — إدراك سلبي للصوت (مثل 'Ich höre Musik' = أسمع موسيقى). 'Zuhören' تعني 'يُصغي' — فعل نشط ومتعمد (مثل 'Ich höre dem Lehrer zu' = أُصغي للمعلم). الأولى لا إرادية والثانية متعمدة.",
    },
    levels: ["A2", "B1"],
  },
  {
    id: "sehen-ansehen",
    words: [
      { fr: "sehen", en: "to see", grammar: "verb, irregular (perception)" },
      { fr: "ansehen", en: "to watch / to look at", grammar: "separable verb (deliberate action)" },
    ],
    explanation: {
      en: "'Sehen' means 'to see' — often involuntary (e.g., 'Ich sehe einen Vogel' = I see a bird). 'Ansehen' means 'to watch' or 'to look at' — deliberate (e.g., 'Ich sehe mir einen Film an' = I watch a movie). Seeing is passive; watching is active.",
      ar: "'Sehen' تعني 'يرى' — غالباً غير إرادي (مثل 'Ich sehe einen Vogel' = أرى طائراً). 'Ansehen' تعني 'يشاهد' أو 'ينظر إلى' — متعمد (مثل 'Ich sehe mir einen Film an' = أشاهد فيلماً). الرؤية سلبية والمشاهدة نشطة.",
    },
    levels: ["A2", "B1"],
  },
  {
    id: "machen-tun",
    words: [
      { fr: "machen", en: "to make / to do", grammar: "verb, regular" },
      { fr: "tun", en: "to do", grammar: "verb, irregular (colloquial)" },
    ],
    explanation: {
      en: "'Machen' is the standard German verb for both 'to make' and 'to do' (e.g., 'Ich mache meine Hausaufgaben'). 'Tun' also means 'to do' but is more colloquial and less versatile (e.g., 'Was tust du?' = What are you doing?). In standard German, prefer 'machen'.",
      ar: "'Machen' هو الفعل الألماني القياسي لكل من 'يصنع' و'يفعل' (مثل 'Ich mache meine Hausaufgaben'). 'Tun' تعني أيضاً 'يفعل' لكنها أكثر عامية وأقل تعددية (مثل 'Was tust du؟' = ماذا تفعل؟). في الألمانية القياسية، يُفضل استخدام 'machen'.",
    },
    levels: ["A1", "A2"],
  },
  {
    id: "brauchen-benoetigen",
    words: [
      { fr: "brauchen", en: "to need", grammar: "verb, regular (common)" },
      { fr: "benötigen", en: "to need / to require", grammar: "verb, regular (formal)" },
    ],
    explanation: {
      en: "'Brauchen' and 'benötigen' both mean 'to need', but 'brauchen' is everyday/colloquial (e.g., 'Ich brauche Hilfe') while 'benötigen' is more formal/written (e.g., 'Wir benötigen Ihre Unterschrift'). Use 'brauchen' in speech, 'benötigen' in formal writing.",
      ar: "'Brauchen' و'benötigen' كلاهما تعني 'يحتاج'، لكن 'brauchen' هي اليومية/العامية (مثل 'Ich brauche Hilfe') بينما 'benötigen' أكثر رسمية/مكتوبة (مثل 'Wir benötigen Ihre Unterschrift'). استخدم 'brauchen' في الكلام و'benötigen' في الكتابة الرسمية.",
    },
    levels: ["A2", "B1"],
  },
  {
    id: "zeit-verschwendung",
    words: [
      { fr: "Zeit", en: "time", grammar: "noun, fem. (die Zeit)" },
      { fr: "Zeitverschwendung", en: "waste of time", grammar: "noun, fem. (compound)" },
    ],
    explanation: {
      en: "'Zeit' simply means 'time' and is used in most contexts (e.g., 'Ich habe keine Zeit'). 'Zeitverschwendung' means 'waste of time' and is a compound noun (e.g., 'Das ist Zeitverschwendung'). Learners sometimes confuse general time references with the expression for wasting time.",
      ar: "'Zeit' تعني ببساطة 'الوقت' وتُستخدم في معظم السياقات (مثل 'Ich habe keine Zeit'). 'Zeitverschwendung' تعني 'إضاعة الوقت' وهي اسم مركب (مثل 'Das ist Zeitverschwendung'). يخلط المتعلمون أحياناً بين الإشارات العامة للوقت والتعبير عن إضاعة الوقت.",
    },
    levels: ["A1", "A2"],
  },
  {
    id: "arbeitsamt-arbeitsstelle",
    words: [
      { fr: "Arbeitsamt", en: "employment office / labor office", grammar: "noun, neut. (das Arbeitsamt)" },
      { fr: "Arbeitsstelle", en: "job / position / workplace", grammar: "noun, fem. (die Arbeitsstelle)" },
    ],
    explanation: {
      en: "'Arbeitsamt' is the government employment office where you register for unemployment benefits (e.g., 'Ich gehe zum Arbeitsamt'). 'Arbeitsstelle' is an actual job or position (e.g., 'Ich habe eine neue Arbeitsstelle'). One is an office, the other is a job.",
      ar: "'Arbeitsamt' هو مكتب التوظيف الحكومي حيث تسجل للحصول على مزايا البطالة (مثل 'Ich gehe zum Arbeitsamt'). 'Arbeitsstelle' هي وظيفة فعلية أو منصب (مثل 'Ich habe eine neue Arbeitsstelle'). أحدهما مoffice والآخر وظيفة.",
    },
    levels: ["A2", "B1"],
  },
];
