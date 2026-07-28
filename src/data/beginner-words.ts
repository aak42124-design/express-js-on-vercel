// Short real words composed of early syllables for progressive syllable practice.
// Used in SyllablesExercise (stages 20+).
// minStage = the earliest stage at which this word can appear,
// determined by the most advanced consonant/syllable it contains.
// icon = lucide-react icon name (used when available, emoji fallback otherwise)

export interface BeginnerWord {
  word: string;
  translation: string;
  minStage: number;
  icon?: string;
  translations?: Record<string, string>;
}

export const FRENCH_BEGINNER_WORDS: BeginnerWord[] = [
  // ── Stages 1–5: basic consonants b, c, d, f, g ──
  { word: "bol", translation: "bowl", minStage: 1, icon: "soup", translations: { en: "bowl", ar: "وعاء", fr: "bol", es: "cuenco", de: "Schüssel" } },
  { word: "bus", translation: "bus", minStage: 1, icon: "bus", translations: { en: "bus", ar: "حافلة", fr: "bus", es: "autobús", de: "Bus" } },
  { word: "lit", translation: "bed", minStage: 1, icon: "bed", translations: { en: "bed", ar: "سرير", fr: "lit", es: "cama", de: "Bett" } },
  { word: "sac", translation: "bag", minStage: 1, icon: "shopping-bag", translations: { en: "bag", ar: "حقيبة", fr: "sac", es: "bolsa", de: "Tasche" } },
  { word: "sel", translation: "salt", minStage: 1, icon: "flask-conical", translations: { en: "salt", ar: "ملح", fr: "sel", es: "sal", de: "Salz" } },
  { word: "sol", translation: "floor", minStage: 1, icon: "square", translations: { en: "floor", ar: "أرضية", fr: "sol", es: "suelo", de: "Boden" } },
  { word: "fil", translation: "thread", minStage: 1, icon: "scissors", translations: { en: "thread", ar: "خيط", fr: "fil", es: "hilo", de: "Faden" } },
  { word: "café", translation: "coffee", minStage: 2, icon: "coffee", translations: { en: "coffee", ar: "قهوة", fr: "café", es: "café", de: "Kaffee" } },
  { word: "salé", translation: "salty", minStage: 2, icon: "droplets", translations: { en: "salty", ar: "مالح", fr: "salé", es: "salado", de: "salzig" } },
  { word: "lire", translation: "to read", minStage: 2, icon: "book-open", translations: { en: "to read", ar: "يقرأ", fr: "lire", es: "leer", de: "lesen" } },
  { word: "ami", translation: "friend", minStage: 2, icon: "heart", translations: { en: "friend", ar: "صديق", fr: "ami", es: "amigo", de: "Freund" } },
  { word: "lait", translation: "milk", minStage: 2, icon: "milk", translations: { en: "milk", ar: "حليب", fr: "lait", es: "leche", de: "Milch" } },

  // ── Stages 6–10: h, j, k, l, m ──
  { word: "papa", translation: "dad", minStage: 6, icon: "user", translations: { en: "dad", ar: "أب", fr: "papa", es: "papá", de: "Vater" } },
  { word: "mami", translation: "grandma", minStage: 6, icon: "heart", translations: { en: "grandma", ar: "جدة", fr: "mami", es: "abuela", de: "Oma" } },
  { word: "maman", translation: "mom", minStage: 6, icon: "heart", translations: { en: "mom", ar: "أم", fr: "maman", es: "mamá", de: "Mama" } },

  // ── Stages 11–15: n, p, q, r, s, t ──
  { word: "tasse", translation: "cup", minStage: 11, icon: "cup-soda", translations: { en: "cup", ar: "كوب", fr: "tasse", es: "taza", de: "Tasse" } },
  { word: "rue", translation: "street", minStage: 11, icon: "map-pin", translations: { en: "street", ar: "شارع", fr: "rue", es: "calle", de: "Straße" } },
  { word: "pain", translation: "bread", minStage: 11, icon: "sandwich", translations: { en: "bread", ar: "خبز", fr: "pain", es: "pan", de: "Brot" } },
  { word: "main", translation: "hand", minStage: 11, icon: "hand", translations: { en: "hand", ar: "يد", fr: "main", es: "mano", de: "Hand" } },
  { word: "bain", translation: "bath", minStage: 11, icon: "bath", translations: { en: "bath", ar: "حمام", fr: "bain", es: "baño", de: "Bad" } },
  { word: "dent", translation: "tooth", minStage: 11, icon: "smile", translations: { en: "tooth", ar: "سن", fr: "dent", es: "diente", de: "Zahn" } },
  { word: "vent", translation: "wind", minStage: 11, icon: "wind", translations: { en: "wind", ar: "ريح", fr: "vent", es: "viento", de: "Wind" } },
  { word: "gant", translation: "glove", minStage: 11, icon: "hand", translations: { en: "glove", ar: "قفاز", fr: "gant", es: "guante", de: "Handschuh" } },
  { word: "pomme", translation: "apple", minStage: 12, icon: "apple", translations: { en: "apple", ar: "تفاحة", fr: "pomme", es: "manzana", de: "Apfel" } },
  { word: "tête", translation: "head", minStage: 12, icon: "brain", translations: { en: "head", ar: "رأس", fr: "tête", es: "cabeza", de: "Kopf" } },
  { word: "robe", translation: "dress", minStage: 12, icon: "shirt", translations: { en: "dress", ar: "فستان", fr: "robe", es: "vestido", de: "Kleid" } },
  { word: "vite", translation: "fast", minStage: 12, icon: "zap", translations: { en: "fast", ar: "سريع", fr: "vite", es: "rápido", de: "schnell" } },
  { word: "fort", translation: "strong", minStage: 12, icon: "dumbbell", translations: { en: "strong", ar: "قوي", fr: "fort", es: "fuerte", de: "stark" } },
  { word: "gris", translation: "gray", minStage: 12, icon: "palette", translations: { en: "gray", ar: "رمادي", fr: "gris", es: "gris", de: "grau" } },
  { word: "vert", translation: "green", minStage: 12, icon: "leaf", translations: { en: "green", ar: "أخضر", fr: "vert", es: "verde", de: "grün" } },
  { word: "trois", translation: "three", minStage: 12, icon: "hash", translations: { en: "three", ar: "ثلاثة", fr: "trois", es: "tres", de: "drei" } },
  { word: "court", translation: "short", minStage: 12, icon: "ruler", translations: { en: "short", ar: "قصير", fr: "court", es: "corto", de: "kurz" } },
  { word: "plein", translation: "full", minStage: 12, icon: "circle", translations: { en: "full", ar: "ممتلئ", fr: "plein", es: "lleno", de: "voll" } },
  { word: "cher", translation: "expensive", minStage: 12, icon: "coins", translations: { en: "expensive", ar: "غالي", fr: "cher", es: "caro", de: "teuer" } },
  { word: "doux", translation: "soft", minStage: 12, icon: "feather", translations: { en: "soft", ar: "ناعم", fr: "doux", es: "suave", de: "weich" } },

  // ── Stages 16–21: v, w, x, y, z ──
  { word: "voile", translation: "sail", minStage: 16, icon: "sailboat", translations: { en: "sail", ar: "شراع", fr: "voile", es: "vela", de: "Segel" } },
  { word: "table", translation: "table", minStage: 16, icon: "table", translations: { en: "table", ar: "طاولة", fr: "table", es: "mesa", de: "Tisch" } },
  { word: "livre", translation: "book", minStage: 16, icon: "book", translations: { en: "book", ar: "كتاب", fr: "livre", es: "libro", de: "Buch" } },
  { word: "télé", translation: "TV", minStage: 16, icon: "tv", translations: { en: "TV", ar: "تلفزيون", fr: "télé", es: "televisión", de: "Fernseher" } },

  // ── Stage 22+: digraphs (ch, gn, ph, qu) ──
  { word: "chaise", translation: "chair", minStage: 22, icon: "armchair", translations: { en: "chair", ar: "كرسي", fr: "chaise", es: "silla", de: "Stuhl" } },
  { word: "chat", translation: "cat", minStage: 22, icon: "cat", translations: { en: "cat", ar: "قطة", fr: "chat", es: "gato", de: "Katze" } },
  { word: "chapeau", translation: "hat", minStage: 22, icon: "hat", translations: { en: "hat", ar: "قبعة", fr: "chapeau", es: "sombrero", de: "Hut" } },
  { word: "mange", translation: "eat", minStage: 22, icon: "utensils", translations: { en: "eat", ar: "يأكل", fr: "mange", es: "comer", de: "essen" } },
  { word: "boire", translation: "to drink", minStage: 22, icon: "glass-water", translations: { en: "to drink", ar: "يشرب", fr: "boire", es: "beber", de: "trinken" } },
  { word: "dormir", translation: "to sleep", minStage: 22, icon: "moon", translations: { en: "to sleep", ar: "ينام", fr: "dormir", es: "dormir", de: "schlafen" } },
  { word: "marcher", translation: "to walk", minStage: 22, icon: "footprints", translations: { en: "to walk", ar: "يمشي", fr: "marcher", es: "caminar", de: "gehen" } },

  // ── Stage 26+: extended vowels (ou, oi, eu, nasal) ──
  { word: "bleu", translation: "blue", minStage: 26, icon: "palette", translations: { en: "blue", ar: "أزرق", fr: "bleu", es: "azul", de: "blau" } },
  { word: "feu", translation: "fire", minStage: 26, icon: "flame", translations: { en: "fire", ar: "نار", fr: "feu", es: "fuego", de: "Feuer" } },
  { word: "rond", translation: "round", minStage: 26, icon: "circle", translations: { en: "round", ar: "دائري", fr: "rond", es: "redondo", de: "rund" } },
  { word: "miel", translation: "honey", minStage: 26, icon: "cookie", translations: { en: "honey", ar: "عسل", fr: "miel", es: "miel", de: "Honig" } },
];

export const GERMAN_BEGINNER_WORDS: BeginnerWord[] = [
  // ── Stages 1–5: basic consonants b, c, d, f, g ──
  { word: "Auto", translation: "car", minStage: 1, icon: "car", translations: { en: "car", ar: "سيارة", fr: "voiture", es: "coche", de: "Auto" } },
  { word: "Tor", translation: "gate", minStage: 1, icon: "door-open", translations: { en: "gate", ar: "بوابة", fr: "porte", es: "puerta", de: "Tor" } },
  { word: "Name", translation: "name", minStage: 1, icon: "badge", translations: { en: "name", ar: "اسم", fr: "nom", es: "nombre", de: "Name" } },
  { word: "Hund", translation: "dog", minStage: 1, icon: "dog", translations: { en: "dog", ar: "كلب", fr: "chien", es: "perro", de: "Hund" } },
  { word: "Hand", translation: "hand", minStage: 1, icon: "hand", translations: { en: "hand", ar: "يد", fr: "main", es: "mano", de: "Hand" } },
  { word: "Mund", translation: "mouth", minStage: 1, icon: "smile", translations: { en: "mouth", ar: "فم", fr: "bouche", es: "boca", de: "Mund" } },
  { word: "Blut", translation: "blood", minStage: 1, icon: "droplets", translations: { en: "blood", ar: "دم", fr: "sang", es: "sangre", de: "Blut" } },
  { word: "Salz", translation: "salt", minStage: 1, icon: "flask-conical", translations: { en: "salt", ar: "ملح", fr: "sel", es: "sal", de: "Salz" } },
  { word: "Haus", translation: "house", minStage: 1, icon: "house", translations: { en: "house", ar: "بيت", fr: "maison", es: "casa", de: "Haus" } },
  { word: "Baum", translation: "tree", minStage: 1, icon: "tree-pine", translations: { en: "tree", ar: "شجرة", fr: "arbre", es: "árbol", de: "Baum" } },

  // ── Stages 6–10: h, j, k, l, m ──
  { word: "Mama", translation: "mom", minStage: 6, icon: "heart", translations: { en: "mom", ar: "أم", fr: "maman", es: "mamá", de: "Mama" } },
  { word: "Papa", translation: "dad", minStage: 6, icon: "user", translations: { en: "dad", ar: "أب", fr: "papa", es: "papá", de: "Papa" } },
  { word: "Taste", translation: "key", minStage: 6, icon: "keyboard", translations: { en: "key", ar: "مفتاح", fr: "touche", es: "tecla", de: "Taste" } },
  { word: "Tasse", translation: "cup", minStage: 6, icon: "cup-soda", translations: { en: "cup", ar: "كوب", fr: "tasse", es: "taza", de: "Tasse" } },
  { word: "Lampe", translation: "lamp", minStage: 6, icon: "lamp", translations: { en: "lamp", ar: "مصباح", fr: "lampe", es: "lámpara", de: "Lampe" } },
  { word: "Tomate", translation: "tomato", minStage: 6, icon: "apple", translations: { en: "tomato", ar: "طماطم", fr: "tomate", es: "tomate", de: "Tomate" } },
  { word: "Banane", translation: "banana", minStage: 6, icon: "banana", translations: { en: "banana", ar: "موزة", fr: "banane", es: "plátano", de: "Banane" } },

  // ── Stages 11–15: n, p, r, s, t ──
  { word: "Brot", translation: "bread", minStage: 11, icon: "sandwich", translations: { en: "bread", ar: "خبز", fr: "pain", es: "pan", de: "Brot" } },
  { word: "Brille", translation: "glasses", minStage: 11, icon: "glasses", translations: { en: "glasses", ar: "نظارات", fr: "lunettes", es: "gafas", de: "Brille" } },
  { word: "Brief", translation: "letter", minStage: 11, icon: "mail", translations: { en: "letter", ar: "رسالة", fr: "lettre", es: "carta", de: "Brief" } },
  { word: "Kino", translation: "cinema", minStage: 11, icon: "film", translations: { en: "cinema", ar: "سينما", fr: "cinéma", es: "cine", de: "Kino" } },
  { word: "Birne", translation: "pear", minStage: 11, icon: "apple", translations: { en: "pear", ar: "كمثرى", fr: "poire", es: "pera", de: "Birne" } },
  { word: "Sonne", translation: "sun", minStage: 11, icon: "sun", translations: { en: "sun", ar: "شمس", fr: "soleil", es: "sol", de: "Sonne" } },
  { word: "Sterne", translation: "stars", minStage: 11, icon: "star", translations: { en: "stars", ar: "نجوم", fr: "étoiles", es: "estrellas", de: "Sterne" } },
  { word: "Kleid", translation: "dress", minStage: 11, icon: "shirt", translations: { en: "dress", ar: "فستان", fr: "robe", es: "vestido", de: "Kleid" } },
  { word: "Hose", translation: "pants", minStage: 11, icon: "shirt", translations: { en: "pants", ar: "بنطلون", fr: "pantalon", es: "pantalones", de: "Hose" } },
  { word: "Turm", translation: "tower", minStage: 11, icon: "building", translations: { en: "tower", ar: "برج", fr: "tour", es: "torre", de: "Turm" } },
  { word: "Hafen", translation: "harbor", minStage: 11, icon: "anchor", translations: { en: "harbor", ar: "ميناء", fr: "port", es: "puerto", de: "Hafen" } },
  { word: "Kopf", translation: "head", minStage: 11, icon: "brain", translations: { en: "head", ar: "رأس", fr: "tête", es: "cabeza", de: "Kopf" } },
  { word: "Fuss", translation: "foot", minStage: 11, icon: "footprints", translations: { en: "foot", ar: "قدم", fr: "pied", es: "pie", de: "Fuß" } },
  { word: "Arzt", translation: "doctor", minStage: 11, icon: "stethoscope", translations: { en: "doctor", ar: "طبيب", fr: "médecin", es: "doctor", de: "Arzt" } },
  { word: "Berg", translation: "mountain", minStage: 11, icon: "mountain", translations: { en: "mountain", ar: "جبل", fr: "montagne", es: "montaña", de: "Berg" } },
  { word: "Dorf", translation: "village", minStage: 11, icon: "home", translations: { en: "village", ar: "قرية", fr: "village", es: "pueblo", de: "Dorf" } },
  { word: "Wald", translation: "forest", minStage: 11, icon: "trees", translations: { en: "forest", ar: "غابة", fr: "forêt", es: "bosque", de: "Wald" } },
  { word: "Zahl", translation: "number", minStage: 11, icon: "hash", translations: { en: "number", ar: "رقم", fr: "nombre", es: "número", de: "Zahl" } },
  { word: "Musik", translation: "music", minStage: 11, icon: "music", translations: { en: "music", ar: "موسيقى", fr: "musique", es: "música", de: "Musik" } },

  // ── Stage 17+: w consonant ──
  { word: "Wasser", translation: "water", minStage: 17, icon: "droplets", translations: { en: "water", ar: "ماء", fr: "eau", es: "agua", de: "Wasser" } },

  // ── Stage 19+: consonant clusters (sch, ch, ck, pf, th, sp, st) ──
  { word: "Milch", translation: "milk", minStage: 19, icon: "milk", translations: { en: "milk", ar: "حليب", fr: "lait", es: "leche", de: "Milch" } },
  { word: "Tisch", translation: "table", minStage: 19, icon: "table", translations: { en: "table", ar: "طاولة", fr: "table", es: "mesa", de: "Tisch" } },
  { word: "Buch", translation: "book", minStage: 19, icon: "book", translations: { en: "book", ar: "كتاب", fr: "livre", es: "libro", de: "Buch" } },
  { word: "Stuhl", translation: "chair", minStage: 19, icon: "armchair", translations: { en: "chair", ar: "كرسي", fr: "chaise", es: "silla", de: "Stuhl" } },
  { word: "Schuh", translation: "shoe", minStage: 19, icon: "footprints", translations: { en: "shoe", ar: "حذاء", fr: "chaussure", es: "zapato", de: "Schuh" } },
  { word: "Licht", translation: "light", minStage: 19, icon: "lightbulb", translations: { en: "light", ar: "ضوء", fr: "lumière", es: "luz", de: "Licht" } },
  { word: "Kuche", translation: "kitchen", minStage: 19, icon: "cooking-pot", translations: { en: "kitchen", ar: "مطبخ", fr: "cuisine", es: "cocina", de: "Küche" } },
  { word: "Garten", translation: "garden", minStage: 19, icon: "flower", translations: { en: "garden", ar: "حديقة", fr: "jardin", es: "jardín", de: "Garten" } },
  { word: "Schule", translation: "school", minStage: 19, icon: "graduation-cap", translations: { en: "school", ar: "مدرسة", fr: "école", es: "escuela", de: "Schule" } },
  { word: "Bruder", translation: "brother", minStage: 19, icon: "users", translations: { en: "brother", ar: "أخ", fr: "frère", es: "hermano", de: "Bruder" } },
  { word: "Schwester", translation: "sister", minStage: 19, icon: "users", translations: { en: "sister", ar: "أخت", fr: "sœur", es: "hermana", de: "Schwester" } },
  { word: "Blume", translation: "flower", minStage: 19, icon: "flower", translations: { en: "flower", ar: "زهرة", fr: "fleur", es: "flor", de: "Blume" } },
];

export const ENGLISH_BEGINNER_WORDS: BeginnerWord[] = [
  // ── Stages 1–5: basic consonants b, c, d, f, g ──
  { word: "bag", translation: "bag", minStage: 1, icon: "shopping-bag", translations: { en: "bag", ar: "حقيبة", fr: "sac", es: "bolsa", de: "Tasche" } },
  { word: "bus", translation: "bus", minStage: 1, icon: "bus", translations: { en: "bus", ar: "حافلة", fr: "bus", es: "autobús", de: "Bus" } },
  { word: "bed", translation: "bed", minStage: 1, icon: "bed", translations: { en: "bed", ar: "سرير", fr: "lit", es: "cama", de: "Bett" } },
  { word: "cup", translation: "cup", minStage: 1, icon: "cup-soda", translations: { en: "cup", ar: "كوب", fr: "tasse", es: "taza", de: "Tasse" } },
  { word: "dog", translation: "dog", minStage: 1, icon: "dog", translations: { en: "dog", ar: "كلب", fr: "chien", es: "perro", de: "Hund" } },
  { word: "cat", translation: "cat", minStage: 1, icon: "cat", translations: { en: "cat", ar: "قطة", fr: "chat", es: "gato", de: "Katze" } },
  { word: "fan", translation: "fan", minStage: 1, icon: "wind", translations: { en: "fan", ar: "مروحة", fr: "ventilateur", es: "ventilador", de: "Ventilator" } },
  { word: "hat", translation: "hat", minStage: 1, icon: "shirt", translations: { en: "hat", ar: "قبعة", fr: "chapeau", es: "sombrero", de: "Hut" } },
  { word: "map", translation: "map", minStage: 1, icon: "map-pin", translations: { en: "map", ar: "خريطة", fr: "carte", es: "mapa", de: "Karte" } },
  { word: "pen", translation: "pen", minStage: 1, icon: "pen-line", translations: { en: "pen", ar: "قلم", fr: "stylo", es: "bolígrafo", de: "Stift" } },

  // ── Stages 6–10: h, j, k, l, m ──
  { word: "hand", translation: "hand", minStage: 6, icon: "hand", translations: { en: "hand", ar: "يد", fr: "main", es: "mano", de: "Hand" } },
  { word: "lamp", translation: "lamp", minStage: 6, icon: "lamp", translations: { en: "lamp", ar: "مصباح", fr: "lampe", es: "lámpara", de: "Lampe" } },
  { word: "milk", translation: "milk", minStage: 6, icon: "milk", translations: { en: "milk", ar: "حليب", fr: "lait", es: "leche", de: "Milch" } },
  { word: "book", translation: "book", minStage: 6, icon: "book", translations: { en: "book", ar: "كتاب", fr: "livre", es: "libro", de: "Buch" } },
  { word: "cook", translation: "cook", minStage: 6, icon: "cooking-pot", translations: { en: "cook", ar: "يطبخ", fr: "cuisiner", es: "cocinar", de: "kochen" } },
  { word: "kick", translation: "kick", minStage: 6, icon: "footprints", translations: { en: "kick", ar: "يركل", fr: "donner un coup de pied", es: "patear", de: "treten" } },

  // ── Stages 11–15: n, p, r, s, t ──
  { word: "bread", translation: "bread", minStage: 11, icon: "sandwich", translations: { en: "bread", ar: "خبز", fr: "pain", es: "pan", de: "Brot" } },
  { word: "train", translation: "train", minStage: 11, icon: "train-front", translations: { en: "train", ar: "قطار", fr: "train", es: "tren", de: "Zug" } },
  { word: "plant", translation: "plant", minStage: 11, icon: "flower", translations: { en: "plant", ar: "نبات", fr: "plante", es: "planta", de: "Pflanze" } },
  { word: "star", translation: "star", minStage: 11, icon: "star", translations: { en: "star", ar: "نجمة", fr: "étoile", es: "estrella", de: "Stern" } },
  { word: "tree", translation: "tree", minStage: 11, icon: "tree-pine", translations: { en: "tree", ar: "شجرة", fr: "arbre", es: "árbol", de: "Baum" } },
  { word: "fish", translation: "fish", minStage: 11, icon: "fish", translations: { en: "fish", ar: "سمكة", fr: "poisson", es: "pez", de: "Fisch" } },
  { word: "glass", translation: "glass", minStage: 11, icon: "glass-water", translations: { en: "glass", ar: "زجاجة", fr: "verre", es: "vaso", de: "Glas" } },
  { word: "grass", translation: "grass", minStage: 11, icon: "leaf", translations: { en: "grass", ar: "عشب", fr: "herbe", es: "hierba", de: "Gras" } },
  { word: "drum", translation: "drum", minStage: 11, icon: "music", translations: { en: "drum", ar: "طبولة", fr: "tambour", es: "tambor", de: "Trommel" } },
  { word: "swim", translation: "swim", minStage: 11, icon: "droplets", translations: { en: "swim", ar: "يسبح", fr: "nager", es: "nadar", de: "schwimmen" } },

  // ── Stage 17+: w consonant ──
  { word: "water", translation: "water", minStage: 17, icon: "droplets", translations: { en: "water", ar: "ماء", fr: "eau", es: "agua", de: "Wasser" } },

  // ── Stage 19+: consonant clusters (sh, ch, th, wh, ck) ──
  { word: "ship", translation: "ship", minStage: 19, icon: "sailboat", translations: { en: "ship", ar: "سفينة", fr: "bateau", es: "barco", de: "Schiff" } },
  { word: "shop", translation: "shop", minStage: 19, icon: "shopping-bag", translations: { en: "shop", ar: "محل", fr: "magasin", es: "tienda", de: "Geschäft" } },
  { word: "chat", translation: "chat", minStage: 19, icon: "message-square", translations: { en: "chat", ar: "محادثة", fr: "discuter", es: "charlar", de: "plaudern" } },
  { word: "check", translation: "check", minStage: 19, icon: "check", translations: { en: "check", ar: "تحقق", fr: "vérifier", es: "verificar", de: "überprüfen" } },
  { word: "thin", translation: "thin", minStage: 19, icon: "ruler", translations: { en: "thin", ar: "نحيف", fr: "mince", es: "delgado", de: "dünn" } },
  { word: "think", translation: "think", minStage: 19, icon: "brain", translations: { en: "think", ar: "يفكر", fr: "penser", es: "pensar", de: "denken" } },
  { word: "wheel", translation: "wheel", minStage: 19, icon: "car", translations: { en: "wheel", ar: "عجلة", fr: "roue", es: "rueda", de: "Rad" } },
  { word: "whistle", translation: "whistle", minStage: 19, icon: "music", translations: { en: "whistle", ar: "صفير", fr: "sifflet", es: "silbato", de: "Pfeife" } },
  { word: "block", translation: "block", minStage: 19, icon: "square", translations: { en: "block", ar: "كتلة", fr: "bloc", es: "bloque", de: "Block" } },
  { word: "clock", translation: "clock", minStage: 19, icon: "clock", translations: { en: "clock", ar: "ساعة", fr: "horloge", es: "reloj", de: "Uhr" } },
];
