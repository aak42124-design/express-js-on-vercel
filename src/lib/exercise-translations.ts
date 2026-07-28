import type { UILang } from "./i18n";

export const TRANSLATIONS: Record<string, string> = {
  // Food & drink
  "apple": "تفاحة", "book": "كتاب", "cat": "قطة", "dog": "كلب", "house": "منزل",
  "water": "ماء", "food": "طعام", "bread": "خبز", "milk": "حليب", "coffee": "قهوة",
  "tea": "شاي", "sugar": "سكر", "salt": "ملح", "meat": "لحم", "fish": "سمك",
  "chicken": "دجاج", "rice": "أرز", "egg": "بيضة", "cheese": "جبنة", "butter": "زبدة",
  "fruit": "فاكهة", "vegetable": "خضار", "cake": "كعكة", "chocolate": "شوكولاتة",
  "ice cream": "آيس كريم", "juice": "عصير", "wine": "نبيذ", "beer": "بيرة",
  "soup": "حساء", "salad": "سلطة", "pizza": "بيتزا", "sandwich": "ساندويتش",
  "breakfast": "فطور", "lunch": "غداء", "dinner": "عشاء", "restaurant": "مطعم",
  "menu": "قائمة طعام", "bill": "فاتورة", "waiter": "نادل", "order": "طلب",
  "delicious": "لذيذ", "hungry": "جائع", "thirsty": "عطشان", "tasty": "لذيذ",

  // People & family
  "mother": "أم", "father": "أب", "brother": "أخ", "sister": "أخت",
  "son": "ابن", "daughter": "ابنة", "friend": "صديق", "teacher": "معلم",
  "student": "طالب", "doctor": "طبيب", "man": "رجل", "woman": "امرأة",
  "child": "طفل", "baby": "رضيع", "family": "عائلة", "people": "ناس",
  "person": "شخص", "neighbor": "جار", "colleague": "زميل", "couple": "زوجان",

  // Body & health
  "head": "رأس", "hand": "يد", "eye": "عين", "ear": "أذن", "mouth": "فم",
  "nose": "أنف", "tooth": "سن", "foot": "قدم", "leg": "ساق", "arm": "ذراع",
  "heart": "قلب", "stomach": "معدة", "back": "ظهر", "shoulder": "كتف",
  "finger": "إصبع", "face": "وجه", "hair": "شعر", "skin": "جلد",
  "medicine": "دواء", "hospital": "مستشفى", "pharmacy": "صيدلية",
  "pain": "ألم", "sick": "مريض", "healthy": "صحي", "tired": "متعب",
  "nurse": "ممرضة", "appointment": "موعد",

  // House & home
  "room": "غرفة", "kitchen": "مطبخ", "bathroom": "حمام", "bedroom": "غرفة نوم",
  "garden": "حديقة", "window": "نافذة", "door": "باب", "table": "طاولة",
  "chair": "كرسي", "bed": "سرير", "key": "مفتاح", "apartement": "شقة",
  "furniture": "أثاث", "wall": "جدار", "floor": "أرضية", "ceiling": "سقف",
  "light": "ضوء", "mirror": "مرآة", "curtain": "ستارة", "carpet": "سجادة",

  // Clothing
  "shirt": "قميص", "pants": "بنطال", "shoes": "حذاء", "hat": "قبعة",
  "coat": "معطف", "dress": "فستان", "skirt": "تنورة", "sock": "جوارب",
  "jacket": "سترة", "scarf": "وشاح", "glove": "قفاز", "umbrella": "مظلّة",
  "bag": "حقيبة", "suit": "بدلة", "belt": "حزام", "pocket": "جيب",

  // Travel & transport
  "car": "سيارة", "bus": "حافلة", "train": "قطار", "airplane": "طائرة",
  "ticket": "تذكرة", "station": "محطة", "airport": "مطار", "hotel": "فندق",
  "street": "شارع", "city": "مدينة", "country": "بلد", "map": "خريطة",
  "passport": "جواز سفر", "luggage": "أمتعة", "taxi": "تاكسي", "subway": "مترو",
  "bridge": "جسر", "river": "نهر", "mountain": "جبل", "sea": "بحر",
  "beach": "شاطئ", "park": "حديقة عامة", "square": "ساحة",

  // Time & weather
  "time": "وقت", "day": "يوم", "night": "ليل", "morning": "صباح",
  "afternoon": "بعد الظهر", "evening": "مساء", "week": "أسبوع", "month": "شهر",
  "year": "سنة", "today": "اليوم", "tomorrow": "غداً", "yesterday": "أمس",
  "weather": "طقس", "sun": "شمس", "rain": "مطر", "snow": "ثلج",
  "wind": "ريح", "cloud": "غيمة", "hot": "حار", "cold": "بارد",
  "spring": "ربيع", "summer": "صيف", "autumn": "خريف", "winter": "شتاء",

  // School & work
  "school": "مدرسة", "class": "صف", "lesson": "درس", "homework": "واجب",
  "exam": "امتحان", "note": "ملاحظة", "paper": "ورقة", "pen": "قلم",
  "pencil": "قلم رصاص", "desk": "مكتب", "library": "مكتبة", "university": "جامعة",
  "work": "عمل", "office": "مكتب", "job": "وظيفة", "salary": "راتب",
  "meeting": "اجتماع", "project": "مشروع", "boss": "مدير",

  // Numbers & abstract
  "money": "فلوس", "price": "سعر", "number": "رقم", "name": "اسم",
  "language": "لغة", "word": "كلمة", "question": "سؤال", "answer": "إجابة",
  "problem": "مشكلة", "idea": "فكرة", "reason": "سبب", "example": "مثال",
  "story": "قصة", "news": "أخبار", "movie": "فيلم", "music": "موسيقى",
  "song": "أغنية", "newspaper": "جريدة", "magazine": "مجلة",
  "letter": "رسالة", "phone": "هاتف", "computer": "حاسوب", "internet": "إنترنت",
  "photo": "صورة", "video": "فيديو", "game": "لعبة", "sport": "رياضة",
  "football": "كرة قدم", "tennis": "تنس", "swimming": "سباحة", "race": "سباق",

  // Common verbs (English meanings)
  "to eat": "الأكل", "to drink": "الشرب", "to sleep": "النوم", "to walk": "المشي",
  "to run": "الركض", "to read": "القراءة", "to write": "الكتابة", "to speak": "التحدث",
  "to listen": "الاستماع", "to see": "الرؤية", "to look": "النظر", "to hear": "السماع",
  "to think": "التفكير", "to know": "المعرفة", "to want": "الرغبة", "to need": "الحاجة",
  "to like": "الإعجاب", "to love": "الحب", "to go": "المجيء", "to come": "القدوم",
  "to buy": "الشراء", "to sell": "البيع", "to give": "الإعطاء", "to take": "الأخذ",
  "to open": "الفتح", "to close": "الإغلاق", "to start": "البدء", "to finish": "الإنهاء",
  "to wait": "الانتظار", "to ask": "السؤال", "to answer": "الإجابة", "to work": "العمل",
  "to study": "الدراسة", "to learn": "التعلم", "to teach": "التعليم", "to play": "اللعب",
  "to live": "العيش", "to stay": "البقاء", "to leave": "المغادرة", "to arrive": "الوصول",
  "to try": "المحاولة", "to help": "المساعدة", "to understand": "الفهم", "to forget": "النسيان",
  "to remember": "التذكر", "to believe": "الإيمان", "to hope": "الأمل", "to be": "الوجود",
  "to have": "الامتلاك", "to be able": "القدرة", "to must": "الواجب", "to be going to": "النية",

  // Common sentences/phrases (English prompts from grammar/verb exercises)
  "I speak": "أنا أتحدث", "I eat": "أنا آكل", "I drink": "أنا أشرب",
  "I go": "أنا أذهب", "I come": "أنا آتي", "I want": "أنا أريد",
  "I need": "أناحتاج", "I like": "أنا أحب", "I think": "أنا أفكر",
  "I know": "أنا أعرف", "I have": "أنا أملك", "I can": "أنا أستطيع",
  "I must": "أنا يجب أن", "I will": "أنا سوف", "I am": "أنا",
  "you are": "أنت", "he is": "هو", "she is": "هي", "we are": "نحن",
  "they are": "هم", "it is": "هو", "there is": "هناك",

  // Time expressions
  "every day": "كل يوم", "every week": "كل أسبوع", "every month": "كل شهر",
  "this morning": "هذا الصباح", "this evening": "هذا المساء", "tonight": "الليلة",
  "right now": "الآن", "a long time": "وقت طويل", "a little time": "وقت قصير",
  "never": "أبداً", "always": "دائماً", "sometimes": "أحياناً", "often": "غالباً",
  "usually": "عادةً", "already": "بالفعل", "still": "لا يزال", "soon": "قريباً",

  // Places
  "at home": "في المنزل", "at school": "في المدرسة", "at work": "في العمل",
  "at the restaurant": "في المطعم", "at the hospital": "في المستشفى",
  "at the hotel": "في الفندق", "at the airport": "في المطار",
  "at the store": "في المتجر", "at the bank": "في البنك",
  "at the market": "في السوق", "at the park": "في الحديقة",
  "at the library": "في المكتبة", "at the cinema": "في السينما",
  "at the museum": "في المتحف", "at the beach": "في الشاطئ",

  // Common grammar terms
  "article": "أداة تعريف", "noun": "اسم", "verb": "فعل", "adjective": "صفة",
  "adverb": "ظرف", "pronoun": "ضمير", "preposition": "حرف جر",
  "conjunction": "حرف عطف", "interjection": "أداة تعجب",
  "masculine": "مذكر", "feminine": "مؤنث", "singular": "مفرد", "plural": "جمع",
  "definite": "معرفة", "indefinite": "نكرة",

  // Common French-specific
  "the (masculine)": "ال (مذكر)", "the (feminine)": "ال (مؤنث)",
  "a (masculine)": "واحد (مذكر)", "a (feminine)": "واحدة (مؤنث)",

  // Common verb conjugation prompts
  "I go to school every day": "أنا أذهب إلى المدرسة كل يوم",
  "She speaks French very well": "هي تتحدث الفرنسية بشكل جيد جداً",
  "He eats breakfast at 7": "هو يأكل الفطور في الساعة السابعة",
  "We live in Paris": "نحن نعيش في باريس",
  "They work every morning": "هم يعملون كل صباح",
  "I want to learn French": "أنا أريد تعلم الفرنسية",
  "Can you help me?": "هل يمكنك مساعدتي؟",
  "Where is the station?": "أين المحطة؟",
  "I need a doctor": "أناحتاج طبيباً",
  "The weather is nice today": "الطقس لطيف اليوم",
};

export function localize(text: string | undefined, lang: UILang): string {
  if (!text) return "";
  if (lang === "en") return text;
  return TRANSLATIONS[text] ?? text;
}

/**
 * Get translation from a translations map with fallback chain.
 * Priority: translations[uiLang] → translations["en"] → translations["ar"] → fallback
 */
export function getTranslation(
  translations: Record<string, string> | undefined,
  uiLang: string,
  fallback?: string
): string {
  if (!translations) return fallback ?? "";
  return translations[uiLang] ?? translations["en"] ?? translations["ar"] ?? fallback ?? "";
}
