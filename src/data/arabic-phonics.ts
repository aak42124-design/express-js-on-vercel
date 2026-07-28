import type { LanguagePhonics } from "./phonics-rules";

export const ARABIC_PHONICS: LanguagePhonics = {
  lang: "arabic",
  rules: [
    { combo: "ع",    pronunciation: "/ʕ/",   description: "Deep 'a' from throat", carrierWord: "عَيْن" },
    { combo: "ح",    pronunciation: "/ħ/",   description: "Breathy 'h' from throat", carrierWord: "حُبّ" },
    { combo: "خ",    pronunciation: "/χ/",   description: "Guttural 'kh'", carrierWord: "خَرُوف" },
    { combo: "غ",    pronunciation: "/ɣ/",   description: "Guttural 'gh'", carrierWord: "غَزَال" },
    { combo: "ق",    pronunciation: "/q/",   description: "Deep 'k' from throat", carrierWord: "قَلْب" },
    { combo: "ث",    pronunciation: "/θ/",   description: "Like English 'th' in three", carrierWord: "ثَلَاثَة" },
    { combo: "ذ",    pronunciation: "/ð/",   description: "Like English 'th' in this", carrierWord: "ذَهَب" },
    { combo: "ض",    pronunciation: "/dˤ/",  description: "Emphatic 'd'", carrierWord: "ضَوْء" },
    { combo: "ط",    pronunciation: "/tˤ/",  description: "Emphatic 't'", carrierWord: "طَيْر" },
    { combo: "ظ",    pronunciation: "/ðˤ/",  description: "Emphatic 'dh'", carrierWord: "ظِلّ" },
    { combo: "ص",    pronunciation: "/sˤ/",  description: "Emphatic 's'", carrierWord: "صَدِيق" },
    { combo: "ش",    pronunciation: "/ʃ/",   description: "Like English 'sh'", carrierWord: "شَمْس" },
  ],
  examples: [
    // ع - Ayn — A1: full diacritics
    { text: "عين",          combo: "ع", comboStart: 0, comboEnd: 1, minLevel: "A1", diacritics: "عَيْن" },
    { text: "عربية",        combo: "ع", comboStart: 0, comboEnd: 1, minLevel: "A1", diacritics: "عَرَبِيَّة" },
    { text: "علم",          combo: "ع", comboStart: 0, comboEnd: 1, minLevel: "A1", diacritics: "عِلْم" },
    { text: "عمرو",         combo: "ع", comboStart: 0, comboEnd: 1, minLevel: "A2", diacritics: "عَمْرُو" },
    { text: "عالم",         combo: "ع", comboStart: 0, comboEnd: 1, minLevel: "A1", diacritics: "عَالَم" },
    { text: "عمل",          combo: "ع", comboStart: 0, comboEnd: 1, minLevel: "A1", diacritics: "عَمَل" },
    { text: "عسل",          combo: "ع", comboStart: 0, comboEnd: 1, minLevel: "A2", diacritics: "عَسَل" },
    { text: "عدم",          combo: "ع", comboStart: 0, comboEnd: 1, minLevel: "A2", diacritics: "عَدَم" },
    { text: "عميق",         combo: "ع", comboStart: 0, comboEnd: 1, minLevel: "B1", diacritics: "عَمِيق" },
    { text: "عبور",         combo: "ع", comboStart: 0, comboEnd: 1, minLevel: "A2", diacritics: "عُبُور" },
    { text: "عيون",         combo: "ع", comboStart: 0, comboEnd: 1, minLevel: "A2", diacritics: "عُيُون" },
    // ح - Ha
    { text: "حب",           combo: "ح", comboStart: 0, comboEnd: 1, minLevel: "A1", diacritics: "حُبّ" },
    { text: "حمر",          combo: "ح", comboStart: 0, comboEnd: 1, minLevel: "A1", diacritics: "حُمْر" },
    { text: "حال",          combo: "ح", comboStart: 0, comboEnd: 1, minLevel: "A1", diacritics: "حَال" },
    { text: "حلم",          combo: "ح", comboStart: 0, comboEnd: 1, minLevel: "A2", diacritics: "حُلْم" },
    { text: "حجر",          combo: "ح", comboStart: 0, comboEnd: 1, minLevel: "A2", diacritics: "حَجَر" },
    { text: "حمار",         combo: "ح", comboStart: 0, comboEnd: 1, minLevel: "A1", diacritics: "حِمَار" },
    { text: "حديقة",        combo: "ح", comboStart: 0, comboEnd: 1, minLevel: "A2", diacritics: "حَدِيقَة" },
    { text: "حاسوب",        combo: "ح", comboStart: 0, comboEnd: 1, minLevel: "A2", diacritics: "حَاسُوب" },
    { text: "حقيقة",        combo: "ح", comboStart: 0, comboEnd: 1, minLevel: "B1", diacritics: "حَقِيقَة" },
    { text: "حساب",         combo: "ح", comboStart: 0, comboEnd: 1, minLevel: "B1", diacritics: "حِسَاب" },
    // خ - Kha
    { text: "خروف",         combo: "خ", comboStart: 0, comboEnd: 1, minLevel: "A1", diacritics: "خَرُوف" },
    { text: "خير",          combo: "خ", comboStart: 0, comboEnd: 1, minLevel: "A1", diacritics: "خَيْر" },
    { text: "مخ",           combo: "خ", comboStart: 1, comboEnd: 2, minLevel: "A2", diacritics: "مِخّ" },
    { text: "خيمة",         combo: "خ", comboStart: 0, comboEnd: 1, minLevel: "A2", diacritics: "خَيْمَة" },
    { text: "خروج",         combo: "خ", comboStart: 0, comboEnd: 1, minLevel: "A2", diacritics: "خُرُوج" },
    { text: "خاتم",         combo: "خ", comboStart: 0, comboEnd: 1, minLevel: "A2", diacritics: "خَاتَم" },
    { text: "خبر",          combo: "خ", comboStart: 0, comboEnd: 1, minLevel: "A1", diacritics: "خَبَر" },
    { text: "خزانة",        combo: "خ", comboStart: 0, comboEnd: 1, minLevel: "B1", diacritics: "خِزَانَة" },
    { text: "خطر",          combo: "خ", comboStart: 0, comboEnd: 1, minLevel: "A2", diacritics: "خَطَر" },
    { text: "خجولة",        combo: "خ", comboStart: 0, comboEnd: 1, minLevel: "B2", diacritics: "خَجُولَة" },
    // غ - Ghayn
    { text: "غزال",         combo: "غ", comboStart: 0, comboEnd: 1, minLevel: "A1", diacritics: "غَزَال" },
    { text: "غدا",          combo: "غ", comboStart: 0, comboEnd: 1, minLevel: "A2", diacritics: "غَدًا" },
    { text: "لغة",          combo: "غ", comboStart: 1, comboEnd: 2, minLevel: "A1", diacritics: "لُغَة" },
    { text: "غيم",          combo: "غ", comboStart: 0, comboEnd: 1, minLevel: "A2", diacritics: "غَيْم" },
    { text: "غريب",         combo: "غ", comboStart: 0, comboEnd: 1, minLevel: "A2", diacritics: "غَرِيب" },
    { text: "غطاء",         combo: "غ", comboStart: 0, comboEnd: 1, minLevel: "B1", diacritics: "غِطَاء" },
    { text: "غناء",         combo: "غ", comboStart: 0, comboEnd: 1, minLevel: "B1", diacritics: "غِنَاء" },
    { text: "غزير",         combo: "غ", comboStart: 0, comboEnd: 1, minLevel: "B2", diacritics: "غَزِير" },
    { text: "غسق",          combo: "غ", comboStart: 0, comboEnd: 1, minLevel: "B1", diacritics: "غَسَق" },
    { text: "غفلة",         combo: "غ", comboStart: 0, comboEnd: 1, minLevel: "B1", diacritics: "غَفْلَة" },
    // ق - Qaf
    { text: "قلب",          combo: "ق", comboStart: 0, comboEnd: 1, minLevel: "A1", diacritics: "قَلْب" },
    { text: "قمر",          combo: "ق", comboStart: 0, comboEnd: 1, minLevel: "A1", diacritics: "قَمَر" },
    { text: "قلم",          combo: "ق", comboStart: 0, comboEnd: 1, minLevel: "A1", diacritics: "قَلَم" },
    { text: "قرية",         combo: "ق", comboStart: 0, comboEnd: 1, minLevel: "A2", diacritics: "قَرْيَة" },
    { text: "قبول",         combo: "ق", comboStart: 0, comboEnd: 1, minLevel: "A2", diacritics: "قَبُول" },
    { text: "قطة",          combo: "ق", comboStart: 0, comboEnd: 1, minLevel: "A1", diacritics: "قِطَّة" },
    { text: "قناة",         combo: "ق", comboStart: 0, comboEnd: 1, minLevel: "A2", diacritics: "قَنَاة" },
    { text: "قصة",          combo: "ق", comboStart: 0, comboEnd: 1, minLevel: "A2", diacritics: "قِصَّة" },
    { text: "قرآن",         combo: "ق", comboStart: 0, comboEnd: 1, minLevel: "B1", diacritics: "قُرْآن" },
    { text: "قفص",          combo: "ق", comboStart: 0, comboEnd: 1, minLevel: "B2", diacritics: "قَفْص" },
    // ث - Tha
    { text: "ثلاثة",        combo: "ث", comboStart: 0, comboEnd: 1, minLevel: "A1", diacritics: "ثَلَاثَة" },
    { text: "ثوب",          combo: "ث", comboStart: 0, comboEnd: 1, minLevel: "A2", diacritics: "ثَوْب" },
    { text: "مثلي",         combo: "ث", comboStart: 1, comboEnd: 2, minLevel: "A2", diacritics: "مِثْلِي" },
    { text: "ثلاجة",        combo: "ث", comboStart: 0, comboEnd: 1, minLevel: "A2", diacritics: "ثَلَاجَة" },
    { text: "ثري",          combo: "ث", comboStart: 0, comboEnd: 1, minLevel: "B1", diacritics: "ثَرِيّ" },
    { text: "ثعبان",        combo: "ث", comboStart: 0, comboEnd: 1, minLevel: "B1", diacritics: "ثُعْبَان" },
    { text: "ثروة",         combo: "ث", comboStart: 0, comboEnd: 1, minLevel: "B1", diacritics: "ثَرْوَة" },
    { text: "ثابت",         combo: "ث", comboStart: 0, comboEnd: 1, minLevel: "A2", diacritics: "ثَابِت" },
    { text: "أثر",          combo: "ث", comboStart: 1, comboEnd: 2, minLevel: "B1", diacritics: "أَثَر" },
    // ذ - Thal
    { text: "ذهب",          combo: "ذ", comboStart: 0, comboEnd: 1, minLevel: "A1", diacritics: "ذَهَب" },
    { text: "ذكر",          combo: "ذ", comboStart: 0, comboEnd: 1, minLevel: "A2", diacritics: "ذِكْر" },
    { text: "ذكرى",         combo: "ذ", comboStart: 0, comboEnd: 1, minLevel: "A2", diacritics: "ذِكْرَى" },
    { text: "ذكاء",         combo: "ذ", comboStart: 0, comboEnd: 1, minLevel: "B1", diacritics: "ذَكَاء" },
    { text: "ذهبية",        combo: "ذ", comboStart: 0, comboEnd: 1, minLevel: "A2", diacritics: "ذَهَبِيَّة" },
    { text: "ذقن",          combo: "ذ", comboStart: 0, comboEnd: 1, minLevel: "B1", diacritics: "ذَقَن" },
    { text: "ذي",           combo: "ذ", comboStart: 0, comboEnd: 1, minLevel: "B2", diacritics: "ذِي" },
    { text: "ذكر",          combo: "ذ", comboStart: 0, comboEnd: 1, minLevel: "A2", diacritics: "ذَكَر" },
    { text: "ذكي",          combo: "ذ", comboStart: 0, comboEnd: 1, minLevel: "B1", diacritics: "ذَكِيّ" },
    { text: "ذيل",          combo: "ذ", comboStart: 0, comboEnd: 1, minLevel: "A2", diacritics: "ذَيْل" },
    // ض - Dad
    { text: "ضوء",          combo: "ض", comboStart: 0, comboEnd: 1, minLevel: "A2", diacritics: "ضَوْء" },
    { text: "ضرب",          combo: "ض", comboStart: 0, comboEnd: 1, minLevel: "A2", diacritics: "ضَرْب" },
    { text: "ضحك",          combo: "ض", comboStart: 0, comboEnd: 1, minLevel: "A2", diacritics: "ضَحِك" },
    { text: "ضربة",         combo: "ض", comboStart: 0, comboEnd: 1, minLevel: "A2", diacritics: "ضَرْبَة" },
    { text: "ضيف",          combo: "ض", comboStart: 0, comboEnd: 1, minLevel: "A2", diacritics: "ضَيْف" },
    { text: "ضحية",         combo: "ض", comboStart: 0, comboEnd: 1, minLevel: "B1", diacritics: "ضَحِيَّة" },
    { text: "ضروري",        combo: "ض", comboStart: 0, comboEnd: 1, minLevel: "B1", diacritics: "ضَرُورِيّ" },
    { text: "ضيق",          combo: "ض", comboStart: 0, comboEnd: 1, minLevel: "B1", diacritics: "ضَيِّق" },
    { text: "ضربة",         combo: "ض", comboStart: 0, comboEnd: 1, minLevel: "A2", diacritics: "ضَرْبَة" },
    { text: "ضوء",          combo: "ض", comboStart: 0, comboEnd: 1, minLevel: "A2", diacritics: "ضَوْء" },
    // ط - Ta (emphatic)
    { text: "طير",          combo: "ط", comboStart: 0, comboEnd: 1, minLevel: "A1", diacritics: "طَيْر" },
    { text: "طالب",         combo: "ط", comboStart: 0, comboEnd: 1, minLevel: "A1", diacritics: "طَالِب" },
    { text: "طعام",         combo: "ط", comboStart: 0, comboEnd: 1, minLevel: "A1", diacritics: "طَعَام" },
    { text: "طيارة",        combo: "ط", comboStart: 0, comboEnd: 1, minLevel: "A2", diacritics: "طَيَّارَة" },
    { text: "طبيب",         combo: "ط", comboStart: 0, comboEnd: 1, minLevel: "A1", diacritics: "طَبِيب" },
    { text: "طريق",         combo: "ط", comboStart: 0, comboEnd: 1, minLevel: "A1", diacritics: "طَرِيق" },
    { text: "طبخ",          combo: "ط", comboStart: 0, comboEnd: 1, minLevel: "A2", diacritics: "طَبْخ" },
    { text: "طاولة",        combo: "ط", comboStart: 0, comboEnd: 1, minLevel: "A1", diacritics: "طَاوِلَة" },
    { text: "طموح",         combo: "ط", comboStart: 0, comboEnd: 1, minLevel: "B1", diacritics: "طَمُوح" },
    { text: "طرف",          combo: "ط", comboStart: 0, comboEnd: 1, minLevel: "A2", diacritics: "طَرْف" },
    // ظ - Dha (emphatic)
    { text: "ظرف",          combo: "ظ", comboStart: 0, comboEnd: 1, minLevel: "B1", diacritics: "ظِرْف" },
    { text: "ظلام",         combo: "ظ", comboStart: 0, comboEnd: 1, minLevel: "B1", diacritics: "ظَلَام" },
    { text: "ظهر",          combo: "ظ", comboStart: 0, comboEnd: 1, minLevel: "A2", diacritics: "ظَهْر" },
    { text: "ظريف",         combo: "ظ", comboStart: 0, comboEnd: 1, minLevel: "B1", diacritics: "ظَرِيف" },
    { text: "ظفر",          combo: "ظ", comboStart: 0, comboEnd: 1, minLevel: "B1", diacritics: "ظُفْر" },
    { text: "ظاهر",         combo: "ظ", comboStart: 0, comboEnd: 1, minLevel: "B1", diacritics: "ظَاهِر" },
    { text: "ظلم",          combo: "ظ", comboStart: 0, comboEnd: 1, minLevel: "B1", diacritics: "ظُلْم" },
    { text: "ظبي",          combo: "ظ", comboStart: 0, comboEnd: 1, minLevel: "B2", diacritics: "ظَبِيّ" },
    { text: "ظن",           combo: "ظ", comboStart: 0, comboEnd: 1, minLevel: "B1", diacritics: "ظَنّ" },
    { text: "ظلال",         combo: "ظ", comboStart: 0, comboEnd: 1, minLevel: "B2", diacritics: "ظِلَال" },
    // ص - Sad (emphatic)
    { text: "صديق",         combo: "ص", comboStart: 0, comboEnd: 1, minLevel: "A1", diacritics: "صَدِيق" },
    { text: "صباح",         combo: "ص", comboStart: 0, comboEnd: 1, minLevel: "A1", diacritics: "صَبَاح" },
    { text: "صفحة",         combo: "ص", comboStart: 0, comboEnd: 1, minLevel: "A2", diacritics: "صَفْحَة" },
    { text: "صندوق",        combo: "ص", comboStart: 0, comboEnd: 1, minLevel: "A2", diacritics: "صُنْدُوق" },
    { text: "صلاح",         combo: "ص", comboStart: 0, comboEnd: 1, minLevel: "A2", diacritics: "صَلَاح" },
    { text: "صوت",          combo: "ص", comboStart: 0, comboEnd: 1, minLevel: "A1", diacritics: "صَوْت" },
    { text: "صورة",         combo: "ص", comboStart: 0, comboEnd: 1, minLevel: "A1", diacritics: "صُورَة" },
    { text: "صاحب",         combo: "ص", comboStart: 0, comboEnd: 1, minLevel: "A2", diacritics: "صَاحِب" },
    { text: "صحيفة",        combo: "ص", comboStart: 0, comboEnd: 1, minLevel: "B1", diacritics: "صَحِيفَة" },
    { text: "صغير",         combo: "ص", comboStart: 0, comboEnd: 1, minLevel: "A2", diacritics: "صَغِير" },
    // ش - Shin
    { text: "شمس",          combo: "ش", comboStart: 0, comboEnd: 1, minLevel: "A1", diacritics: "شَمْس" },
    { text: "شجر",          combo: "ش", comboStart: 0, comboEnd: 1, minLevel: "A1", diacritics: "شَجَر" },
    { text: "مشي",          combo: "ش", comboStart: 1, comboEnd: 2, minLevel: "A1", diacritics: "مَشَى" },
    { text: "شاي",          combo: "ش", comboStart: 0, comboEnd: 1, minLevel: "A1", diacritics: "شَاي" },
    { text: "شباك",         combo: "ش", comboStart: 0, comboEnd: 1, minLevel: "A2", diacritics: "شُبَّاك" },
    { text: "شيء",          combo: "ش", comboStart: 0, comboEnd: 1, minLevel: "A1", diacritics: "شَيْء" },
    { text: "شعب",          combo: "ش", comboStart: 0, comboEnd: 1, minLevel: "A2", diacritics: "شَعْب" },
    { text: "شرح",          combo: "ش", comboStart: 0, comboEnd: 1, minLevel: "A2", diacritics: "شَرْح" },
    { text: "شرق",          combo: "ش", comboStart: 0, comboEnd: 1, minLevel: "A2", diacritics: "شَرْق" },
    { text: "شجاع",         combo: "ش", comboStart: 0, comboEnd: 1, minLevel: "B1", diacritics: "شُجَاع" },
    { text: "شهر",          combo: "ش", comboStart: 0, comboEnd: 1, minLevel: "A2", diacritics: "شَهْر" },

    // ع (5 new)
    { text: "عسل",          combo: "ع", comboStart: 0, comboEnd: 1, minLevel: "A2", diacritics: "عَسَل" },
    { text: "عدم",          combo: "ع", comboStart: 0, comboEnd: 1, minLevel: "A2", diacritics: "عَدَم" },
    { text: "عميق",         combo: "ع", comboStart: 0, comboEnd: 1, minLevel: "B1", diacritics: "عَمِيق" },
    { text: "عبور",         combo: "ع", comboStart: 0, comboEnd: 1, minLevel: "A2", diacritics: "عُبُور" },
    { text: "عيون",         combo: "ع", comboStart: 0, comboEnd: 1, minLevel: "A2", diacritics: "عُيُون" },

    // ح (5 new)
    { text: "حلم",          combo: "ح", comboStart: 0, comboEnd: 1, minLevel: "A2", diacritics: "حُلْم" },
    { text: "حجر",          combo: "ح", comboStart: 0, comboEnd: 1, minLevel: "A2", diacritics: "حَجَر" },
    { text: "حمار",         combo: "ح", comboStart: 0, comboEnd: 1, minLevel: "A1", diacritics: "حِمَار" },
    { text: "حديقة",        combo: "ح", comboStart: 0, comboEnd: 1, minLevel: "A2", diacritics: "حَدِيقَة" },
    { text: "حقيقة",        combo: "ح", comboStart: 0, comboEnd: 1, minLevel: "B1", diacritics: "حَقِيقَة" },

    // خ (5 new)
    { text: "خيمة",         combo: "خ", comboStart: 0, comboEnd: 1, minLevel: "A2", diacritics: "خَيْمَة" },
    { text: "خروج",         combo: "خ", comboStart: 0, comboEnd: 1, minLevel: "A2", diacritics: "خُرُوج" },
    { text: "خاتم",         combo: "خ", comboStart: 0, comboEnd: 1, minLevel: "A2", diacritics: "خَاتَم" },
    { text: "خزانة",        combo: "خ", comboStart: 0, comboEnd: 1, minLevel: "B1", diacritics: "خِزَانَة" },
    { text: "خجولة",        combo: "خ", comboStart: 0, comboEnd: 1, minLevel: "B2", diacritics: "خَجُولَة" },

    // غ (5 new)
    { text: "غدا",          combo: "غ", comboStart: 0, comboEnd: 1, minLevel: "A2", diacritics: "غَدًا" },
    { text: "غريب",         combo: "غ", comboStart: 0, comboEnd: 1, minLevel: "A2", diacritics: "غَرِيب" },
    { text: "غطاء",         combo: "غ", comboStart: 0, comboEnd: 1, minLevel: "B1", diacritics: "غِطَاء" },
    { text: "غناء",         combo: "غ", comboStart: 0, comboEnd: 1, minLevel: "B1", diacritics: "غِنَاء" },
    { text: "غزير",         combo: "غ", comboStart: 0, comboEnd: 1, minLevel: "B2", diacritics: "غَزِير" },

    // ق (5 new)
    { text: "قرية",         combo: "ق", comboStart: 0, comboEnd: 1, minLevel: "A2", diacritics: "قَرْيَة" },
    { text: "قبول",         combo: "ق", comboStart: 0, comboEnd: 1, minLevel: "A2", diacritics: "قَبُول" },
    { text: "قصة",          combo: "ق", comboStart: 0, comboEnd: 1, minLevel: "A2", diacritics: "قِصَّة" },
    { text: "قرآن",         combo: "ق", comboStart: 0, comboEnd: 1, minLevel: "B1", diacritics: "قُرْآن" },
    { text: "قفص",          combo: "ق", comboStart: 0, comboEnd: 1, minLevel: "B2", diacritics: "قَفْص" },

    // ث (5 new)
    { text: "ثوب",          combo: "ث", comboStart: 0, comboEnd: 1, minLevel: "A2", diacritics: "ثَوْب" },
    { text: "مثلي",         combo: "ث", comboStart: 1, comboEnd: 2, minLevel: "A2", diacritics: "مِثْلِي" },
    { text: "ثلاجة",        combo: "ث", comboStart: 0, comboEnd: 1, minLevel: "A2", diacritics: "ثَلَاجَة" },
    { text: "ثعبان",        combo: "ث", comboStart: 0, comboEnd: 1, minLevel: "B1", diacritics: "ثُعْبَان" },
    { text: "ثروة",         combo: "ث", comboStart: 0, comboEnd: 1, minLevel: "B1", diacritics: "ثَرْوَة" },

    // ذ (5 new)
    { text: "ذكر",          combo: "ذ", comboStart: 0, comboEnd: 1, minLevel: "A2", diacritics: "ذِكْر" },
    { text: "ذكرى",         combo: "ذ", comboStart: 0, comboEnd: 1, minLevel: "A2", diacritics: "ذِكْرَى" },
    { text: "ذكاء",         combo: "ذ", comboStart: 0, comboEnd: 1, minLevel: "B1", diacritics: "ذَكَاء" },
    { text: "ذهبية",        combo: "ذ", comboStart: 0, comboEnd: 1, minLevel: "A2", diacritics: "ذَهَبِيَّة" },
    { text: "ذكي",          combo: "ذ", comboStart: 0, comboEnd: 1, minLevel: "B1", diacritics: "ذَكِيّ" },

    // ض (5 new)
    { text: "ضرب",          combo: "ض", comboStart: 0, comboEnd: 1, minLevel: "A2", diacritics: "ضَرْب" },
    { text: "ضحك",          combo: "ض", comboStart: 0, comboEnd: 1, minLevel: "A2", diacritics: "ضَحِك" },
    { text: "ضيف",          combo: "ض", comboStart: 0, comboEnd: 1, minLevel: "A2", diacritics: "ضَيْف" },
    { text: "ضحية",         combo: "ض", comboStart: 0, comboEnd: 1, minLevel: "B1", diacritics: "ضَحِيَّة" },
    { text: "ضروري",        combo: "ض", comboStart: 0, comboEnd: 1, minLevel: "B1", diacritics: "ضَرُورِيّ" },

    // ط (5 new)
    { text: "طعام",         combo: "ط", comboStart: 0, comboEnd: 1, minLevel: "A1", diacritics: "طَعَام" },
    { text: "طيارة",        combo: "ط", comboStart: 0, comboEnd: 1, minLevel: "A2", diacritics: "طَيَّارَة" },
    { text: "طبيب",         combo: "ط", comboStart: 0, comboEnd: 1, minLevel: "A1", diacritics: "طَبِيب" },
    { text: "طريق",         combo: "ط", comboStart: 0, comboEnd: 1, minLevel: "A1", diacritics: "طَرِيق" },
    { text: "طموح",         combo: "ط", comboStart: 0, comboEnd: 1, minLevel: "B1", diacritics: "طَمُوح" },

    // ظ (5 new)
    { text: "ظلام",         combo: "ظ", comboStart: 0, comboEnd: 1, minLevel: "B1", diacritics: "ظَلَام" },
    { text: "ظهر",          combo: "ظ", comboStart: 0, comboEnd: 1, minLevel: "A2", diacritics: "ظَهْر" },
    { text: "ظريف",         combo: "ظ", comboStart: 0, comboEnd: 1, minLevel: "B1", diacritics: "ظَرِيف" },
    { text: "ظاهر",         combo: "ظ", comboStart: 0, comboEnd: 1, minLevel: "B1", diacritics: "ظَاهِر" },
    { text: "ظلم",          combo: "ظ", comboStart: 0, comboEnd: 1, minLevel: "B1", diacritics: "ظُلْم" },

    // ص (5 new)
    { text: "صفحة",         combo: "ص", comboStart: 0, comboEnd: 1, minLevel: "A2", diacritics: "صَفْحَة" },
    { text: "صندوق",        combo: "ص", comboStart: 0, comboEnd: 1, minLevel: "A2", diacritics: "صُنْدُوق" },
    { text: "صوت",          combo: "ص", comboStart: 0, comboEnd: 1, minLevel: "A1", diacritics: "صَوْت" },
    { text: "صورة",         combo: "ص", comboStart: 0, comboEnd: 1, minLevel: "A1", diacritics: "صُورَة" },
    { text: "صغير",         combo: "ص", comboStart: 0, comboEnd: 1, minLevel: "A2", diacritics: "صَغِير" },

    // ش (5 new)
    { text: "شباك",         combo: "ش", comboStart: 0, comboEnd: 1, minLevel: "A2", diacritics: "شُبَّاك" },
    { text: "شيء",          combo: "ش", comboStart: 0, comboEnd: 1, minLevel: "A1", diacritics: "شَيْء" },
    { text: "شعب",          combo: "ش", comboStart: 0, comboEnd: 1, minLevel: "A2", diacritics: "شَعْب" },
    { text: "شرح",          combo: "ش", comboStart: 0, comboEnd: 1, minLevel: "A2", diacritics: "شَرْح" },
    { text: "شجاع",         combo: "ش", comboStart: 0, comboEnd: 1, minLevel: "B1", diacritics: "شُجَاع" },

    // B2 — ع
    { text: "عبث",          combo: "ع", comboStart: 0, comboEnd: 1, minLevel: "B2", diacritics: "عَبْث" },
    { text: "عوج",          combo: "ع", comboStart: 0, comboEnd: 1, minLevel: "B2", diacritics: "عَوْج" },
    { text: "عفو",          combo: "ع", comboStart: 0, comboEnd: 1, minLevel: "B2", diacritics: "عَفْو" },
    // B2 — ح
    { text: "حنين",         combo: "ح", comboStart: 0, comboEnd: 1, minLevel: "B2", diacritics: "حَنِين" },
    // B2 — خ
    { text: "خرير",         combo: "خ", comboStart: 0, comboEnd: 1, minLevel: "B2", diacritics: "خَرِير" },
    // B2 — غ
    { text: "غربة",         combo: "غ", comboStart: 0, comboEnd: 1, minLevel: "B2", diacritics: "غُرْبَة" },
    // B2 — ق
    { text: "قسوة",         combo: "ق", comboStart: 0, comboEnd: 1, minLevel: "B2", diacritics: "قَسْوَة" },
    // B2 — ث
    { text: "ثورة",         combo: "ث", comboStart: 0, comboEnd: 1, minLevel: "B2", diacritics: "ثَوْرَة" },
    // B2 — ض
    { text: "ضغط",          combo: "ض", comboStart: 0, comboEnd: 1, minLevel: "B2", diacritics: "ضَغْط" },
    // B2 — ط
    { text: "طغيان",        combo: "ط", comboStart: 0, comboEnd: 1, minLevel: "B2", diacritics: "طَغْيَان" },
    // B2 — ظ
    { text: "ظمأ",          combo: "ظ", comboStart: 0, comboEnd: 1, minLevel: "B2", diacritics: "ظَمَأ" },
    // B2 — ص
    { text: "صرامة",        combo: "ص", comboStart: 0, comboEnd: 1, minLevel: "B2", diacritics: "صَرَامَة" },
    // B2 — ش
    { text: "شفاعة",        combo: "ش", comboStart: 0, comboEnd: 1, minLevel: "B2", diacritics: "شَفَاعَة" },

    // B1 — ح
    { text: "حكيم",         combo: "ح", comboStart: 0, comboEnd: 1, minLevel: "B1", diacritics: "حَكِيم" },
    // B1 — خ
    { text: "خلافة",        combo: "خ", comboStart: 0, comboEnd: 1, minLevel: "B1", diacritics: "خِلافة" },
    // B1 — غ
    { text: "غضب",          combo: "غ", comboStart: 0, comboEnd: 1, minLevel: "B1", diacritics: "غَضَب" },
    // B1 — ق
    { text: "قدر",          combo: "ق", comboStart: 0, comboEnd: 1, minLevel: "B1", diacritics: "قَدَر" },
    // B1 — ث
    { text: "ثمن",          combo: "ث", comboStart: 0, comboEnd: 1, minLevel: "B1", diacritics: "ثَمَن" },
    // B1 — ض
    { text: "ضيعة",         combo: "ض", comboStart: 0, comboEnd: 1, minLevel: "B1", diacritics: "ضَيْعَة" },
    // B1 — ص
    { text: "صحي",          combo: "ص", comboStart: 0, comboEnd: 1, minLevel: "B1", diacritics: "صَحِيّ" },
    // B1 — ش
    { text: "شعر",          combo: "ش", comboStart: 0, comboEnd: 1, minLevel: "B1", diacritics: "شَعْر" },
    { text: "شريعة",        combo: "ش", comboStart: 0, comboEnd: 1, minLevel: "B1", diacritics: "شَرِيعَة" },
    // B1 — ذ
    { text: "ذكور",         combo: "ذ", comboStart: 0, comboEnd: 1, minLevel: "B1", diacritics: "ذُكُور" },

    // A2 — ع
    { text: "عقل",          combo: "ع", comboStart: 0, comboEnd: 1, minLevel: "A2", diacritics: "عَقْل" },
    // A2 — ح
    { text: "حكاية",        combo: "ح", comboStart: 0, comboEnd: 1, minLevel: "A2", diacritics: "حِكَايَة" },
    // A2 — خ
    { text: "خدمة",         combo: "خ", comboStart: 0, comboEnd: 1, minLevel: "A2", diacritics: "خِدْمة" },
    // A2 — ق
    { text: "قوي",          combo: "ق", comboStart: 0, comboEnd: 1, minLevel: "A2", diacritics: "قَوِيّ" },
    // A2 — غ
    { text: "غرس",          combo: "غ", comboStart: 0, comboEnd: 1, minLevel: "A2", diacritics: "غَرَس" },

    // A1 — ع
    { text: "عدد",          combo: "ع", comboStart: 0, comboEnd: 1, minLevel: "A1", diacritics: "عَدَد" },
    // A1 — ح
    { text: "حرف",          combo: "ح", comboStart: 0, comboEnd: 1, minLevel: "A1", diacritics: "حَرْف" },

    // NEW B1 examples
    // ع
    { text: "عميق",         combo: "ع", comboStart: 0, comboEnd: 1, minLevel: "B1", diacritics: "عَمِيق" },
    { text: "عبور",         combo: "ع", comboStart: 0, comboEnd: 1, minLevel: "B1", diacritics: "عُبُور" },
    { text: "عيون",         combo: "ع", comboStart: 0, comboEnd: 1, minLevel: "B1", diacritics: "عُيُون" },
    // ح
    { text: "حقيقة",        combo: "ح", comboStart: 0, comboEnd: 1, minLevel: "B1", diacritics: "حَقِيقَة" },
    { text: "حساب",         combo: "ح", comboStart: 0, comboEnd: 1, minLevel: "B1", diacritics: "حِسَاب" },
    // خ
    { text: "خزانة",        combo: "خ", comboStart: 0, comboEnd: 1, minLevel: "B1", diacritics: "خِزَانَة" },
    { text: "خطر",          combo: "خ", comboStart: 0, comboEnd: 1, minLevel: "B1", diacritics: "خَطَر" },
    // غ
    { text: "غطاء",         combo: "غ", comboStart: 0, comboEnd: 1, minLevel: "B1", diacritics: "غِطَاء" },
    { text: "غناء",         combo: "غ", comboStart: 0, comboEnd: 1, minLevel: "B1", diacritics: "غِنَاء" },
    // ق
    { text: "قرآن",         combo: "ق", comboStart: 0, comboEnd: 1, minLevel: "B1", diacritics: "قُرْآن" },
    { text: "قدرة",         combo: "ق", comboStart: 0, comboEnd: 1, minLevel: "B1", diacritics: "قُدْرَة" },
    // ث
    { text: "ثروة",         combo: "ث", comboStart: 0, comboEnd: 1, minLevel: "B1", diacritics: "ثَرْوَة" },
    { text: "ثعبان",        combo: "ث", comboStart: 0, comboEnd: 1, minLevel: "B1", diacritics: "ثُعْبَان" },
    // ذ
    { text: "ذكاء",         combo: "ذ", comboStart: 0, comboEnd: 1, minLevel: "B1", diacritics: "ذَكَاء" },
    { text: "ذكي",          combo: "ذ", comboStart: 0, comboEnd: 1, minLevel: "B1", diacritics: "ذَكِيّ" },
    // ض
    { text: "ضحية",         combo: "ض", comboStart: 0, comboEnd: 1, minLevel: "B1", diacritics: "ضَحِيَّة" },
    { text: "ضروري",        combo: "ض", comboStart: 0, comboEnd: 1, minLevel: "B1", diacritics: "ضَرُورِيّ" },
    // ط
    { text: "طموح",         combo: "ط", comboStart: 0, comboEnd: 1, minLevel: "B1", diacritics: "طَمُوح" },
    { text: "طبيعي",        combo: "ط", comboStart: 0, comboEnd: 1, minLevel: "B1", diacritics: "طَبِيعِيّ" },
    // ظ
    { text: "ظريف",         combo: "ظ", comboStart: 0, comboEnd: 1, minLevel: "B1", diacritics: "ظَرِيف" },
    { text: "ظاهر",         combo: "ظ", comboStart: 0, comboEnd: 1, minLevel: "B1", diacritics: "ظَاهِر" },
    // ص
    { text: "صحي",          combo: "ص", comboStart: 0, comboEnd: 1, minLevel: "B1", diacritics: "صَحِيّ" },
    { text: "صعب",          combo: "ص", comboStart: 0, comboEnd: 1, minLevel: "B1", diacritics: "صَعْب" },
    // ش
    { text: "شعر",          combo: "ش", comboStart: 0, comboEnd: 1, minLevel: "B1", diacritics: "شَعْر" },
    { text: "شريعة",        combo: "ش", comboStart: 0, comboEnd: 1, minLevel: "B1", diacritics: "شَرِيعَة" },

    // NEW B2 examples
    // ع
    { text: "عبث",          combo: "ع", comboStart: 0, comboEnd: 1, minLevel: "B2", diacritics: "عَبْث" },
    { text: "عفوية",        combo: "ع", comboStart: 0, comboEnd: 1, minLevel: "B2", diacritics: "عَفْوِيَّة" },
    // ح
    { text: "حنين",         combo: "ح", comboStart: 0, comboEnd: 1, minLevel: "B2", diacritics: "حَنِين" },
    { text: "حكمة",         combo: "ح", comboStart: 0, comboEnd: 1, minLevel: "B2", diacritics: "حِكْمَة" },
    // خ
    { text: "خرير",         combo: "خ", comboStart: 0, comboEnd: 1, minLevel: "B2", diacritics: "خَرِير" },
    { text: "خجل",          combo: "خ", comboStart: 0, comboEnd: 1, minLevel: "B2", diacritics: "خَجَل" },
    // غ
    { text: "غربة",         combo: "غ", comboStart: 0, comboEnd: 1, minLevel: "B2", diacritics: "غُرْبَة" },
    { text: "غفلة",         combo: "غ", comboStart: 0, comboEnd: 1, minLevel: "B2", diacritics: "غَفْلَة" },
    // ق
    { text: "قسوة",         combo: "ق", comboStart: 0, comboEnd: 1, minLevel: "B2", diacritics: "قَسْوَة" },
    { text: "قمة",          combo: "ق", comboStart: 0, comboEnd: 1, minLevel: "B2", diacritics: "قُمَّة" },
    // ث
    { text: "ثورة",         combo: "ث", comboStart: 0, comboEnd: 1, minLevel: "B2", diacritics: "ثَوْرَة" },
    { text: "ثبات",         combo: "ث", comboStart: 0, comboEnd: 1, minLevel: "B2", diacritics: "ثَبَات" },
    // ذ
    { text: "ذي",           combo: "ذ", comboStart: 0, comboEnd: 1, minLevel: "B2", diacritics: "ذِي" },
    { text: "ذهبية",        combo: "ذ", comboStart: 0, comboEnd: 1, minLevel: "B2", diacritics: "ذَهَبِيّ" },
    // ض
    { text: "ضغط",          combo: "ض", comboStart: 0, comboEnd: 1, minLevel: "B2", diacritics: "ضَغْط" },
    { text: "ضيق",          combo: "ض", comboStart: 0, comboEnd: 1, minLevel: "B2", diacritics: "ضَيِّق" },
    // ط
    { text: "طغيان",        combo: "ط", comboStart: 0, comboEnd: 1, minLevel: "B2", diacritics: "طَغْيَان" },
    { text: "طبيعة",        combo: "ط", comboStart: 0, comboEnd: 1, minLevel: "B2", diacritics: "طَبِيعَة" },
    // ظ
    { text: "ظمأ",          combo: "ظ", comboStart: 0, comboEnd: 1, minLevel: "B2", diacritics: "ظَمَأ" },
    { text: "ظلال",         combo: "ظ", comboStart: 0, comboEnd: 1, minLevel: "B2", diacritics: "ظِلَال" },
    // ص
    { text: "صرامة",        combo: "ص", comboStart: 0, comboEnd: 1, minLevel: "B2", diacritics: "صَرَامَة" },
    { text: "صعوبة",        combo: "ص", comboStart: 0, comboEnd: 1, minLevel: "B2", diacritics: "صُعُوبَة" },
    // ش
    { text: "شفاعة",        combo: "ش", comboStart: 0, comboEnd: 1, minLevel: "B2", diacritics: "شَفَاعَة" },
    { text: "شعور",         combo: "ش", comboStart: 0, comboEnd: 1, minLevel: "B2", diacritics: "شُعُور" },
  ],
};
