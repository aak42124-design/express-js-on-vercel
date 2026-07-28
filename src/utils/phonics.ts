// ============================================
// Multi-Language Phonics TTS Engine
// All audio routed through Supabase Edge Functions — no API keys in frontend.
// ============================================

import { supabase } from "../lib/supabase";

const EDGE_FUNCTION_URL = "https://gevinvwypvauvhbmbgvl.supabase.co/functions/v1";

// ============================================
// PHONICS MAPS PER LANGUAGE
// ============================================

const PHONICS_MAPS: Record<string, Record<string, string>> = {
  fr: {
    oi: "wah", ch: "shh", an: "ahn", en: "ahn", on: "ohn",
    in: "ain", im: "aim", un: "uhn", er: "ay", ez: "ay",
    et: "ay", ed: "ay", eu: "uh", ou: "oo", au: "oh",
    eau: "oh", ai: "ay", ei: "ay", gn: "nyuh", ph: "ff",
    th: "t", qu: "k", gu: "g", ll: "yuh", sc: "s", ss: "s",
    oin: "wahn", ien: "yain", eil: "ay", ail: "eye", tion: "seeohn",
  },
  en: {
    sh: "shh", ch: "chuh", th: "thuh", ph: "fuh", wh: "wuh",
    ck: "kuh", ng: "nguh", qu: "kwuh", ai: "ay", ay: "ay",
    ee: "ee", ea: "ee", oa: "oh", ow: "ow", ou: "ow",
    oi: "oy", oy: "oy", aw: "aw", au: "aw", oo: "oo",
    igh: "eye", ear: "eer", air: "air", ure: "yoor", ar: "ar",
    or: "or", ir: "er", ur: "er", er: "er", ew: "oo",
    ie: "ee", y: "ee", kn: "nuh", wr: "ruh", gh: "guh",
    sc: "skuh", tion: "shun", sion: "zhun", ture: "cher",
  },
  es: {
    ch: "che", ll: "yuh", rr: "rruh", qu: "kuh", gu: "guh",
    gue: "geh", gui: "gee", ce: "seh", ci: "see",
    ge: "heh", gi: "hee", ja: "hah", je: "heh", ji: "hee",
    jo: "hoh", ju: "hoo", ñ: "nyuh", x: "ksuh", z: "thuh", h: "silent",
  },
  de: {
    ch: "chuh", sch: "shuh", tsch: "chuh", st: "shtuh", sp: "shpuh",
    ck: "kuh", ng: "nguh", pf: "pfuh", qu: "kvuh", th: "tuh",
    ph: "fuh", v: "fuh", w: "vuh", z: "tsuh", ß: "ssuh",
    ä: "eh", ö: "uh", ü: "ee", ei: "eye", ai: "eye",
    eu: "oy", äu: "oy", ie: "ee",
  },
  ar: {
    ث: "thuh", ذ: "thuh", ش: "shuh", غ: "ghuh", خ: "khuh",
    ع: "ain", ح: "huh", ص: "suh", ض: "duh", ط: "tuh",
    ظ: "thuh", ق: "kuh", ء: "uh", ى: "ah", ة: "huh", ال: "al",
  },
};

let currentAudio: HTMLAudioElement | null = null;

// ============================================
// DETECT CURRENT LANGUAGE
// ============================================

function getCurrentLanguage(): string {
  const pathMatch = window.location.pathname.match(/^\/([a-z]{2})\//);
  if (pathMatch) return pathMatch[1];
  const saved = localStorage.getItem("language");
  if (saved) return saved;
  const htmlLang = document.documentElement.lang;
  if (htmlLang) return htmlLang.substring(0, 2);
  return "fr";
}

// ============================================
// CORE AUDIO PLAYER — Edge Function only
// ============================================

async function playAudio(text: string, lang: string) {
  if (currentAudio) {
    currentAudio.pause();
    currentAudio.currentTime = 0;
    currentAudio = null;
  }

  try {
    const { data: { session } } = await supabase.auth.getSession();
    const token = session?.access_token;
    if (!token) {
      console.error("[phonics-utils] No auth token");
      return;
    }

    const res = await fetch(`${EDGE_FUNCTION_URL}/tts`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ text, lang }),
    });

    if (!res.ok) {
      console.error(`[phonics-utils] TTS failed: ${res.status}`);
      return;
    }

    const blob = await res.blob();
    const url = URL.createObjectURL(blob);
    currentAudio = new Audio(url);
    await currentAudio.play();
  } catch (error) {
    console.error("[phonics-utils] Audio error:", error);
  }
}

// ============================================
// PUBLIC FUNCTIONS
// ============================================

export function speakWord(word: string, lang?: string) {
  const currentLang = lang || getCurrentLanguage();
  playAudio(word, currentLang);
}

export function speakPart(text: string, lang?: string) {
  if (!text) return;
  const currentLang = lang || getCurrentLanguage();
  playAudio(text, currentLang);
}

export function speakCombination(combo: string, lang?: string) {
  const currentLang = lang || getCurrentLanguage();
  const map = PHONICS_MAPS[currentLang] || PHONICS_MAPS["fr"];
  const phonetic = map[combo] || combo;
  playAudio(phonetic, currentLang);
}

export function stopSpeech() {
  if (currentAudio) {
    currentAudio.pause();
    currentAudio.currentTime = 0;
    currentAudio = null;
  }
}
