// Very short sentences for progressive syllable practice.
// Used in SyllablesExercise (stages 25+).
// minStage = the earliest stage at which this sentence can appear,
// determined by the most advanced consonant/syllable it contains.
// icon = lucide-react icon name for visual context

export interface BeginnerSentence {
  sentence: string;
  translation: string;
  minStage: number;
  icon?: string;
  translations?: Record<string, string>;
}

export const FRENCH_BEGINNER_SENTENCES: BeginnerSentence[] = [
  // ── Stages 10–15: basic consonant sentences ──
  { sentence: "Le bol", translation: "The bowl", minStage: 10, icon: "soup", translations: { en: "The bowl", ar: "الوعاء", fr: "Le bol", es: "El cuenco", de: "Die Schüssel" } },
  { sentence: "Le sac", translation: "The bag", minStage: 10, icon: "shopping-bag", translations: { en: "The bag", ar: "الحقيبة", fr: "Le sac", es: "La bolsa", de: "Die Tasche" } },
  { sentence: "Le lit", translation: "The bed", minStage: 10, icon: "bed", translations: { en: "The bed", ar: "السرير", fr: "Le lit", es: "La cama", de: "Das Bett" } },
  { sentence: "Un bus", translation: "A bus", minStage: 10, icon: "bus", translations: { en: "A bus", ar: "حافلة", fr: "Un bus", es: "Un autobús", de: "Ein Bus" } },
  { sentence: "Le sel", translation: "The salt", minStage: 10, icon: "flask-conical", translations: { en: "The salt", ar: "الملح", fr: "Le sel", es: "La sal", de: "Das Salz" } },
  { sentence: "Le sol", translation: "The floor", minStage: 10, icon: "square", translations: { en: "The floor", ar: "الأرضية", fr: "Le sol", es: "El suelo", de: "Der Boden" } },
  { sentence: "Le fil", translation: "The thread", minStage: 10, icon: "scissors", translations: { en: "The thread", ar: "الخيط", fr: "Le fil", es: "El hilo", de: "Der Faden" } },
  { sentence: "Un café", translation: "A coffee", minStage: 10, icon: "coffee", translations: { en: "A coffee", ar: "قهوة", fr: "Un café", es: "Un café", de: "Ein Kaffee" } },
  { sentence: "Le pain", translation: "The bread", minStage: 10, icon: "sandwich", translations: { en: "The bread", ar: "الخبز", fr: "Le pain", es: "El pan", de: "Das Brot" } },
  { sentence: "La main", translation: "The hand", minStage: 10, icon: "hand", translations: { en: "The hand", ar: "اليد", fr: "La main", es: "La mano", de: "Die Hand" } },
  { sentence: "La rue", translation: "The street", minStage: 10, icon: "map-pin", translations: { en: "The street", ar: "الشارع", fr: "La rue", es: "La calle", de: "Die Straße" } },
  { sentence: "Un ami", translation: "A friend", minStage: 10, icon: "heart", translations: { en: "A friend", ar: "صديق", fr: "Un ami", es: "Un amigo", de: "Ein Freund" } },
  { sentence: "Le vent", translation: "The wind", minStage: 10, icon: "wind", translations: { en: "The wind", ar: "الريح", fr: "Le vent", es: "El viento", de: "Der Wind" } },
  { sentence: "La dent", translation: "The tooth", minStage: 10, icon: "smile", translations: { en: "The tooth", ar: "السن", fr: "La dent", es: "El diente", de: "Der Zahn" } },
  { sentence: "Le gant", translation: "The glove", minStage: 10, icon: "hand", translations: { en: "The glove", ar: "القفاز", fr: "Le gant", es: "El guante", de: "Der Handschuh" } },
  { sentence: "La tasse", translation: "The cup", minStage: 10, icon: "cup-soda", translations: { en: "The cup", ar: "الكوب", fr: "La tasse", es: "La taza", de: "Die Tasse" } },
  { sentence: "Un livre", translation: "A book", minStage: 10, icon: "book", translations: { en: "A book", ar: "كتاب", fr: "Un livre", es: "Un libro", de: "Ein Buch" } },
  { sentence: "La terre", translation: "The earth", minStage: 10, icon: "globe", translations: { en: "The earth", ar: "الأرض", fr: "La terre", es: "La tierra", de: "Die Erde" } },
  { sentence: "Le train", translation: "The train", minStage: 10, icon: "train-front", translations: { en: "The train", ar: "القطار", fr: "Le train", es: "El tren", de: "Der Zug" } },
  { sentence: "Le miel", translation: "The honey", minStage: 10, icon: "cookie", translations: { en: "The honey", ar: "العسل", fr: "Le miel", es: "La miel", de: "Der Honig" } },

  // ── Stages 15–20: sentences with s, t, r, v ──
  { sentence: "La maison", translation: "The house", minStage: 15, icon: "house", translations: { en: "The house", ar: "البيت", fr: "La maison", es: "La casa", de: "Das Haus" } },
  { sentence: "La chaise", translation: "The chair", minStage: 15, icon: "armchair", translations: { en: "The chair", ar: "الكرسي", fr: "La chaise", es: "La silla", de: "Der Stuhl" } },
  { sentence: "Le bol de lait", translation: "The bowl of milk", minStage: 15, icon: "milk", translations: { en: "The bowl of milk", ar: "وعاء الحليب", fr: "Le bol de lait", es: "El cuenco de leche", de: "Die Schüssel mit Milch" } },
  { sentence: "La ville", translation: "The city", minStage: 15, icon: "building", translations: { en: "The city", ar: "المدينة", fr: "La ville", es: "La ciudad", de: "Die Stadt" } },
  { sentence: "Le fort vent", translation: "The strong wind", minStage: 15, icon: "wind", translations: { en: "The strong wind", ar: "الريح القوية", fr: "Le fort vent", es: "El viento fuerte", de: "Der starke Wind" } },
  { sentence: "Le bleu bol", translation: "The blue bowl", minStage: 15, icon: "soup", translations: { en: "The blue bowl", ar: "الوعاء الأزرق", fr: "Le bleu bol", es: "El cuenco azul", de: "Die blaue Schüssel" } },
  { sentence: "Un trois", translation: "A three", minStage: 15, icon: "hash", translations: { en: "A three", ar: "ثلاثة", fr: "Un trois", es: "Un tres", de: "Ein drei" } },
  { sentence: "Un gros sac", translation: "A big bag", minStage: 15, icon: "shopping-bag", translations: { en: "A big bag", ar: "حقيبة كبيرة", fr: "Un gros sac", es: "Una bolsa grande", de: "Eine große Tasche" } },
  { sentence: "Le bon miel", translation: "The good honey", minStage: 15, icon: "cookie", translations: { en: "The good honey", ar: "العسل الجيد", fr: "Le bon miel", es: "La miel buena", de: "Der gute Honig" } },
  { sentence: "Le bon café", translation: "The good coffee", minStage: 15, icon: "coffee", translations: { en: "The good coffee", ar: "القهوة الجيدة", fr: "Le bon café", es: "El café bueno", de: "Der gute Kaffee" } },
  { sentence: "Un bon pain", translation: "A good bread", minStage: 15, icon: "sandwich", translations: { en: "A good bread", ar: "خبز جيد", fr: "Un bon pain", es: "Un pan bueno", de: "Ein gutes Brot" } },

  // ── Stages 20–25: sentences with d, v, n, l ──
  { sentence: "Je lis", translation: "I read", minStage: 20, icon: "book-open", translations: { en: "I read", ar: "أقرأ", fr: "Je lis", es: "Yo leo", de: "Ich lese" } },
  { sentence: "Je bois", translation: "I drink", minStage: 20, icon: "glass-water", translations: { en: "I drink", ar: "أشرب", fr: "Je bois", es: "Yo bebo", de: "Ich trinke" } },
  { sentence: "Mon ami", translation: "My friend", minStage: 20, icon: "heart", translations: { en: "My friend", ar: "صديقي", fr: "Mon ami", es: "Mi amigo", de: "Mein Freund" } },
  { sentence: "Ta main", translation: "Your hand", minStage: 20, icon: "hand", translations: { en: "Your hand", ar: "يدك", fr: "Ta main", es: "Tu mano", de: "Deine Hand" } },
  { sentence: "Sa robe", translation: "Her dress", minStage: 20, icon: "shirt", translations: { en: "Her dress", ar: "فستانها", fr: "Sa robe", es: "Su vestido", de: "Ihr Kleid" } },
  { sentence: "Le mien", translation: "Mine", minStage: 20, icon: "arrow-down", translations: { en: "Mine", ar: "لي", fr: "Le mien", es: "El mío", de: "Meins" } },
  { sentence: "Ma robe", translation: "My dress", minStage: 20, icon: "shirt", translations: { en: "My dress", ar: "فستاني", fr: "Ma robe", es: "Mi vestido", de: "Mein Kleid" } },
  { sentence: "La main droite", translation: "The right hand", minStage: 20, icon: "hand", translations: { en: "The right hand", ar: "اليد اليمنى", fr: "La main droite", es: "La mano derecha", de: "Die rechte Hand" } },
  { sentence: "Mon chien", translation: "My dog", minStage: 20, icon: "dog", translations: { en: "My dog", ar: "كلبي", fr: "Mon chien", es: "Mi perro", de: "Mein Hund" } },
  { sentence: "Ta chaise", translation: "Your chair", minStage: 20, icon: "armchair", translations: { en: "Your chair", ar: "كرسيك", fr: "Ta chaise", es: "Tu silla", de: "Dein Stuhl" } },

  // ── Stage 22+: sentences with ch digraph ──
  { sentence: "Le chat", translation: "The cat", minStage: 22, icon: "cat", translations: { en: "The cat", ar: "القطة", fr: "Le chat", es: "El gato", de: "Die Katze" } },
  { sentence: "Le chat dort", translation: "The cat sleeps", minStage: 22, icon: "cat", translations: { en: "The cat sleeps", ar: "القطة تنام", fr: "Le chat dort", es: "El gato duerme", de: "Die Katze schläft" } },
  { sentence: "Le chat mange", translation: "The cat eats", minStage: 22, icon: "cat", translations: { en: "The cat eats", ar: "القطة تأكل", fr: "Le chat mange", es: "El gato come", de: "Die Katze frisst" } },
  { sentence: "Le petit chat", translation: "The small cat", minStage: 22, icon: "cat", translations: { en: "The small cat", ar: "القطة الصغيرة", fr: "Le petit chat", es: "El gato pequeño", de: "Die kleine Katze" } },
  { sentence: "La petite maison", translation: "The small house", minStage: 22, icon: "house", translations: { en: "The small house", ar: "البيت الصغير", fr: "La petite maison", es: "La casa pequeña", de: "Das kleine Haus" } },
  { sentence: "Un bon café", translation: "A good coffee", minStage: 22, icon: "coffee", translations: { en: "A good coffee", ar: "قهوة جيدة", fr: "Un bon café", es: "Un café bueno", de: "Ein guter Kaffee" } },
  { sentence: "Le bon pain", translation: "The good bread", minStage: 22, icon: "sandwich", translations: { en: "The good bread", ar: "الخبز الجيد", fr: "Le bon pain", es: "El pan bueno", de: "Das gute Brot" } },
  { sentence: "La petite chaise", translation: "The small chair", minStage: 22, icon: "armchair", translations: { en: "The small chair", ar: "الكرسي الصغير", fr: "La petite chaise", es: "La silla pequeña", de: "Der kleine Stuhl" } },
  { sentence: "Le café chaud", translation: "The hot coffee", minStage: 22, icon: "coffee", translations: { en: "The hot coffee", ar: "القهوة الساخنة", fr: "Le café chaud", es: "El café caliente", de: "Der heiße Kaffee" } },
];

export const GERMAN_BEGINNER_SENTENCES: BeginnerSentence[] = [
  // ── Stages 10–15: basic consonant sentences ──
  { sentence: "Der Hund", translation: "The dog", minStage: 10, icon: "dog", translations: { en: "The dog", ar: "الكلب", fr: "Le chien", es: "El perro", de: "Der Hund" } },
  { sentence: "Ein Name", translation: "A name", minStage: 10, icon: "badge", translations: { en: "A name", ar: "اسم", fr: "Un nom", es: "Un nombre", de: "Ein Name" } },
  { sentence: "Das Haus", translation: "The house", minStage: 10, icon: "house", translations: { en: "The house", ar: "البيت", fr: "La maison", es: "La casa", de: "Das Haus" } },
  { sentence: "Der Tisch", translation: "The table", minStage: 10, icon: "table", translations: { en: "The table", ar: "الطاولة", fr: "La table", es: "La mesa", de: "Der Tisch" } },
  { sentence: "Die Tasse", translation: "The cup", minStage: 10, icon: "cup-soda", translations: { en: "The cup", ar: "الكوب", fr: "La tasse", es: "La taza", de: "Die Tasse" } },
  { sentence: "Ein Auto", translation: "A car", minStage: 10, icon: "car", translations: { en: "A car", ar: "سيارة", fr: "Une voiture", es: "Un coche", de: "Ein Auto" } },
  { sentence: "Das Buch", translation: "The book", minStage: 10, icon: "book", translations: { en: "The book", ar: "الكتاب", fr: "Le livre", es: "El libro", de: "Das Buch" } },
  { sentence: "Der Stuhl", translation: "The chair", minStage: 10, icon: "armchair", translations: { en: "The chair", ar: "الكرسي", fr: "La chaise", es: "La silla", de: "Der Stuhl" } },
  { sentence: "Die Hand", translation: "The hand", minStage: 10, icon: "hand", translations: { en: "The hand", ar: "اليد", fr: "La main", es: "La mano", de: "Die Hand" } },
  { sentence: "Das Brot", translation: "The bread", minStage: 10, icon: "sandwich", translations: { en: "The bread", ar: "الخبز", fr: "Le pain", es: "El pan", de: "Das Brot" } },
  { sentence: "Der Baum", translation: "The tree", minStage: 10, icon: "tree-pine", translations: { en: "The tree", ar: "الشجرة", fr: "L'arbre", es: "El árbol", de: "Der Baum" } },
  { sentence: "Die Milch", translation: "The milk", minStage: 10, icon: "milk", translations: { en: "The milk", ar: "الحليب", fr: "Le lait", es: "La leche", de: "Die Milch" } },
  { sentence: "Das Wasser", translation: "The water", minStage: 10, icon: "droplets", translations: { en: "The water", ar: "الماء", fr: "L'eau", es: "El agua", de: "Das Wasser" } },
  { sentence: "Die Katze", translation: "The cat", minStage: 10, icon: "cat", translations: { en: "The cat", ar: "القطة", fr: "Le chat", es: "El gato", de: "Die Katze" } },
  { sentence: "Mein Hund", translation: "My dog", minStage: 10, icon: "dog", translations: { en: "My dog", ar: "كلبي", fr: "Mon chien", es: "Mi perro", de: "Mein Hund" } },
  { sentence: "Dein Buch", translation: "Your book", minStage: 10, icon: "book", translations: { en: "Your book", ar: "كتابك", fr: "Ton livre", es: "Tu libro", de: "Dein Buch" } },
  { sentence: "Ihr Name", translation: "His/her name", minStage: 10, icon: "badge", translations: { en: "His/her name", ar: "اسمه/اسمها", fr: "Son nom", es: "Su nombre", de: "Ihr Name" } },
  { sentence: "Mein Bruder", translation: "My brother", minStage: 10, icon: "users", translations: { en: "My brother", ar: "أخي", fr: "Mon frère", es: "Mi hermano", de: "Mein Bruder" } },
  { sentence: "Meine Schwester", translation: "My sister", minStage: 10, icon: "users", translations: { en: "My sister", ar: "أختي", fr: "Ma sœur", es: "Mi hermana", de: "Meine Schwester" } },
  { sentence: "Ich lese", translation: "I read", minStage: 10, icon: "book-open", translations: { en: "I read", ar: "أقرأ", fr: "Je lis", es: "Yo leo", de: "Ich lese" } },
  { sentence: "Ich trinke", translation: "I drink", minStage: 10, icon: "glass-water", translations: { en: "I drink", ar: "أشرب", fr: "Je bois", es: "Yo bebo", de: "Ich trinke" } },

  // ── Stages 15–19: sentences with more complex consonants ──
  { sentence: "Die kleine Katze", translation: "The small cat", minStage: 15, icon: "cat", translations: { en: "The small cat", ar: "القطة الصغيرة", fr: "Le petit chat", es: "El gato pequeño", de: "Die kleine Katze" } },
  { sentence: "Der grosse Hund", translation: "The big dog", minStage: 15, icon: "dog", translations: { en: "The big dog", ar: "الكلب الكبير", fr: "Le grand chien", es: "El perro grande", de: "Der große Hund" } },
  { sentence: "Ein guter Hund", translation: "A good dog", minStage: 15, icon: "dog", translations: { en: "A good dog", ar: "كلب جيد", fr: "Un bon chien", es: "Un perro bueno", de: "Ein guter Hund" } },
  { sentence: "Das gute Brot", translation: "The good bread", minStage: 15, icon: "sandwich", translations: { en: "The good bread", ar: "الخبز الجيد", fr: "Le bon pain", es: "El pan bueno", de: "Das gute Brot" } },
  { sentence: "Die kleine Tasse", translation: "The small cup", minStage: 15, icon: "cup-soda", translations: { en: "The small cup", ar: "الكوب الصغير", fr: "La petite tasse", es: "La taza pequeña", de: "Die kleine Tasse" } },
  { sentence: "Der rote Baum", translation: "The red tree", minStage: 15, icon: "tree-pine", translations: { en: "The red tree", ar: "الشجرة الحمراء", fr: "L'arbre rouge", es: "El árbol rojo", de: "Der rote Baum" } },
  { sentence: "Das weisse Haus", translation: "The white house", minStage: 15, icon: "house", translations: { en: "The white house", ar: "البيت الأبيض", fr: "La maison blanche", es: "La casa blanca", de: "Das weiße Haus" } },
  { sentence: "Ein guter Name", translation: "A good name", minStage: 15, icon: "badge", translations: { en: "A good name", ar: "اسم جيد", fr: "Un bon nom", es: "Un buen nombre", de: "Ein guter Name" } },
  { sentence: "Das kleine Tor", translation: "The small gate", minStage: 15, icon: "door-open", translations: { en: "The small gate", ar: "البوابة الصغيرة", fr: "La petite porte", es: "La puerta pequeña", de: "Das kleine Tor" } },
  { sentence: "Der gute Salz", translation: "The good salt", minStage: 15, icon: "flask-conical", translations: { en: "The good salt", ar: "الملح الجيد", fr: "Le bon sel", es: "La buena sal", de: "Das gute Salz" } },
  { sentence: "Die Milch ist gut", translation: "The milk is good", minStage: 15, icon: "milk", translations: { en: "The milk is good", ar: "الحليب جيد", fr: "Le lait est bon", es: "La leche es buena", de: "Die Milch ist gut" } },
  { sentence: "Das Brot ist gut", translation: "The bread is good", minStage: 15, icon: "sandwich", translations: { en: "The bread is good", ar: "الخبز جيد", fr: "Le pain est bon", es: "El pan es bueno", de: "Das Brot ist gut" } },
  { sentence: "Das Wasser ist kalt", translation: "The water is cold", minStage: 15, icon: "droplets", translations: { en: "The water is cold", ar: "الماء بارد", fr: "L'eau est froide", es: "El agua es fría", de: "Das Wasser ist kalt" } },
  { sentence: "Der Hund trinkt", translation: "The dog drinks", minStage: 15, icon: "dog", translations: { en: "The dog drinks", ar: "الكلب يشرب", fr: "Le chien boit", es: "El perro bebe", de: "Der Hund trinkt" } },
  { sentence: "Der Hund schlaeft", translation: "The dog sleeps", minStage: 15, icon: "dog", translations: { en: "The dog sleeps", ar: "الكلب ينام", fr: "Le chien dort", es: "El perro duerme", de: "Der Hund schläft" } },
  { sentence: "Die Katze frisst", translation: "The cat eats", minStage: 15, icon: "cat", translations: { en: "The cat eats", ar: "القطة تأكل", fr: "Le chat mange", es: "El gato come", de: "Die Katze frisst" } },
  { sentence: "Das kleine Haus", translation: "The small house", minStage: 15, icon: "house", translations: { en: "The small house", ar: "البيت الصغير", fr: "La petite maison", es: "La casa pequeña", de: "Das kleine Haus" } },
  { sentence: "Das grosse Auto", translation: "The big car", minStage: 15, icon: "car", translations: { en: "The big car", ar: "السيارة الكبيرة", fr: "La grande voiture", es: "El coche grande", de: "Das große Auto" } },
  { sentence: "Der gute Tisch", translation: "The good table", minStage: 15, icon: "table", translations: { en: "The good table", ar: "الطاولة الجيدة", fr: "La bonne table", es: "La mesa buena", de: "Der gute Tisch" } },
  { sentence: "Die gute Milch", translation: "The good milk", minStage: 15, icon: "milk", translations: { en: "The good milk", ar: "الحليب الجيد", fr: "Le bon lait", es: "La buena leche", de: "Die gute Milch" } },
  { sentence: "Das rote Buch", translation: "The red book", minStage: 15, icon: "book", translations: { en: "The red book", ar: "الكتاب الأحمر", fr: "Le livre rouge", es: "El libro rojo", de: "Das rote Buch" } },
  { sentence: "Mein guter Hund", translation: "My good dog", minStage: 15, icon: "dog", translations: { en: "My good dog", ar: "كلبي الجيد", fr: "Mon bon chien", es: "Mi buen perro", de: "Mein guter Hund" } },

  // ── Stage 19+: sentences with consonant clusters (sch, ch, ck, etc.) ──
  { sentence: "Der weisse Schuh", translation: "The white shoe", minStage: 19, icon: "footprints", translations: { en: "The white shoe", ar: "الحذاء الأبيض", fr: "La chaussure blanche", es: "El zapato blanco", de: "Der weiße Schuh" } },
  { sentence: "Das kleine Licht", translation: "The small light", minStage: 19, icon: "lightbulb", translations: { en: "The small light", ar: "الضوء الصغير", fr: "La petite lumière", es: "La luz pequeña", de: "Das kleine Licht" } },
  { sentence: "Die gute Lampe", translation: "The good lamp", minStage: 19, icon: "lamp", translations: { en: "The good lamp", ar: "المصباح الجيد", fr: "La bonne lampe", es: "La buena lámpara", de: "Die gute Lampe" } },
  { sentence: "Der grosse Berg", translation: "The big mountain", minStage: 19, icon: "mountain", translations: { en: "The big mountain", ar: "الجبل الكبير", fr: "La grande montagne", es: "La montaña grande", de: "Der große Berg" } },
  { sentence: "Mein kleiner Bruder", translation: "My small brother", minStage: 19, icon: "users", translations: { en: "My small brother", ar: "أخي الصغير", fr: "Mon petit frère", es: "Mi hermano pequeño", de: "Mein kleiner Bruder" } },
  { sentence: "Die kleine Schwester", translation: "The small sister", minStage: 19, icon: "users", translations: { en: "The small sister", ar: "الأخت الصغيرة", fr: "La petite sœur", es: "La hermana pequeña", de: "Die kleine Schwester" } },
];

export const ENGLISH_BEGINNER_SENTENCES: BeginnerSentence[] = [
  // ── Stages 10–15: basic consonant sentences ──
  { sentence: "The bag", translation: "The bag", minStage: 10, icon: "shopping-bag", translations: { en: "The bag", ar: "الحقيبة", fr: "Le sac", es: "La bolsa", de: "Die Tasche" } },
  { sentence: "The bus", translation: "The bus", minStage: 10, icon: "bus", translations: { en: "The bus", ar: "الحافلة", fr: "Le bus", es: "El autobús", de: "Der Bus" } },
  { sentence: "The bed", translation: "The bed", minStage: 10, icon: "bed", translations: { en: "The bed", ar: "السرير", fr: "Le lit", es: "La cama", de: "Das Bett" } },
  { sentence: "A cup", translation: "A cup", minStage: 10, icon: "cup-soda", translations: { en: "A cup", ar: "كوب", fr: "Une tasse", es: "Una taza", de: "Eine Tasse" } },
  { sentence: "The dog", translation: "The dog", minStage: 10, icon: "dog", translations: { en: "The dog", ar: "الكلب", fr: "Le chien", es: "El perro", de: "Der Hund" } },
  { sentence: "The cat", translation: "The cat", minStage: 10, icon: "cat", translations: { en: "The cat", ar: "القطة", fr: "Le chat", es: "El gato", de: "Die Katze" } },
  { sentence: "My hand", translation: "My hand", minStage: 10, icon: "hand", translations: { en: "My hand", ar: "يدي", fr: "Ma main", es: "Mi mano", de: "Meine Hand" } },
  { sentence: "The lamp", translation: "The lamp", minStage: 10, icon: "lamp", translations: { en: "The lamp", ar: "المصباح", fr: "La lampe", es: "La lámpara", de: "Die Lampe" } },
  { sentence: "My book", translation: "My book", minStage: 10, icon: "book", translations: { en: "My book", ar: "كتابي", fr: "Mon livre", es: "Mi libro", de: "Mein Buch" } },
  { sentence: "The fish", translation: "The fish", minStage: 10, icon: "fish", translations: { en: "The fish", ar: "السمكة", fr: "Le poisson", es: "El pez", de: "Der Fisch" } },
  { sentence: "The star", translation: "The star", minStage: 10, icon: "star", translations: { en: "The star", ar: "النجمة", fr: "L'étoile", es: "La estrella", de: "Der Stern" } },
  { sentence: "The tree", translation: "The tree", minStage: 10, icon: "tree-pine", translations: { en: "The tree", ar: "الشجرة", fr: "L'arbre", es: "El árbol", de: "Der Baum" } },
  { sentence: "The bread", translation: "The bread", minStage: 10, icon: "sandwich", translations: { en: "The bread", ar: "الخبز", fr: "Le pain", es: "El pan", de: "Das Brot" } },
  { sentence: "The train", translation: "The train", minStage: 10, icon: "train-front", translations: { en: "The train", ar: "القطار", fr: "Le train", es: "El tren", de: "Der Zug" } },
  { sentence: "The plant", translation: "The plant", minStage: 10, icon: "flower", translations: { en: "The plant", ar: "النبات", fr: "La plante", es: "La planta", de: "Die Pflanze" } },
  { sentence: "The grass", translation: "The grass", minStage: 10, icon: "leaf", translations: { en: "The grass", ar: "العشب", fr: "L'herbe", es: "La hierba", de: "Das Gras" } },
  { sentence: "The drum", translation: "The drum", minStage: 10, icon: "music", translations: { en: "The drum", ar: "الطبولة", fr: "Le tambour", es: "El tambor", de: "Die Trommel" } },
  { sentence: "The glass", translation: "The glass", minStage: 10, icon: "glass-water", translations: { en: "The glass", ar: "الزجاجة", fr: "Le verre", es: "El vaso", de: "Das Glas" } },

  // ── Stages 15–20: sentences with more complex words ──
  { sentence: "The small cat", translation: "The small cat", minStage: 15, icon: "cat", translations: { en: "The small cat", ar: "القطة الصغيرة", fr: "Le petit chat", es: "El gato pequeño", de: "Die kleine Katze" } },
  { sentence: "The big dog", translation: "The big dog", minStage: 15, icon: "dog", translations: { en: "The big dog", ar: "الكلب الكبير", fr: "Le grand chien", es: "El perro grande", de: "Der große Hund" } },
  { sentence: "A good book", translation: "A good book", minStage: 15, icon: "book", translations: { en: "A good book", ar: "كتاب جيد", fr: "Un bon livre", es: "Un buen libro", de: "Ein gutes Buch" } },
  { sentence: "The red star", translation: "The red star", minStage: 15, icon: "star", translations: { en: "The red star", ar: "النجمة الحمراء", fr: "L'étoile rouge", es: "La estrella roja", de: "Der rote Stern" } },
  { sentence: "My big hand", translation: "My big hand", minStage: 15, icon: "hand", translations: { en: "My big hand", ar: "يدي الكبيرة", fr: "Ma grande main", es: "Mi mano grande", de: "Meine große Hand" } },
  { sentence: "The hot water", translation: "The hot water", minStage: 15, icon: "droplets", translations: { en: "The hot water", ar: "الماء الساخن", fr: "L'eau chaude", es: "El agua caliente", de: "Das heiße Wasser" } },
  { sentence: "The old map", translation: "The old map", minStage: 15, icon: "map-pin", translations: { en: "The old map", ar: "الخريطة القديمة", fr: "L'ancienne carte", es: "El mapa viejo", de: "Die alte Karte" } },
  { sentence: "The fat cat", translation: "The fat cat", minStage: 15, icon: "cat", translations: { en: "The fat cat", ar: "القطة السمينة", fr: "Le gros chat", es: "El gato gordo", de: "Die dicke Katze" } },
  { sentence: "The red hat", translation: "The red hat", minStage: 15, icon: "shirt", translations: { en: "The red hat", ar: "القبعة الحمراء", fr: "Le chapeau rouge", es: "El sombrero rojo", de: "Der rote Hut" } },
  { sentence: "My old dog", translation: "My old dog", minStage: 15, icon: "dog", translations: { en: "My old dog", ar: "كلبي القديم", fr: "Mon vieux chien", es: "Mi perro viejo", de: "Mein alter Hund" } },

  // ── Stage 19+: sentences with consonant clusters (sh, ch, th, etc.) ──
  { sentence: "The small ship", translation: "The small ship", minStage: 19, icon: "sailboat", translations: { en: "The small ship", ar: "السفينة الصغيرة", fr: "Le petit bateau", es: "El barco pequeño", de: "Das kleine Schiff" } },
  { sentence: "The thin fish", translation: "The thin fish", minStage: 19, icon: "fish", translations: { en: "The thin fish", ar: "السمكة النحيلة", fr: "Le poisson mince", es: "El pez delgado", de: "Der dünne Fisch" } },
  { sentence: "The red clock", translation: "The red clock", minStage: 19, icon: "clock", translations: { en: "The red clock", ar: "الساعة الحمراء", fr: "L'horloge rouge", es: "El reloj rojo", de: "Die rote Uhr" } },
  { sentence: "The big block", translation: "The big block", minStage: 19, icon: "square", translations: { en: "The big block", ar: "الكتلة الكبيرة", fr: "Le grand bloc", es: "El bloque grande", de: "Der große Block" } },
  { sentence: "My white ship", translation: "My white ship", minStage: 19, icon: "sailboat", translations: { en: "My white ship", ar: "سفينتي البيضاء", fr: "Mon bateau blanc", es: "Mi barco blanco", de: "Mein weißes Schiff" } },
  { sentence: "The small wheel", translation: "The small wheel", minStage: 19, icon: "car", translations: { en: "The small wheel", ar: "العجلة الصغيرة", fr: "La petite roue", es: "La rueda pequeña", de: "Das kleine Rad" } },
  { sentence: "The thin lamp", translation: "The thin lamp", minStage: 19, icon: "lamp", translations: { en: "The thin lamp", ar: "المصباح النحيف", fr: "La lampe mince", es: "La lámpara delgada", de: "Die dünne Lampe" } },
  { sentence: "My black clock", translation: "My black clock", minStage: 19, icon: "clock", translations: { en: "My black clock", ar: " ساعتي السوداء", fr: "Mon horloge noire", es: "Mi reloj negro", de: "Meine schwarze Uhr" } },
];
