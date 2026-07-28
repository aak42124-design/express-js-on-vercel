// Central phonics rules registry for all languages.
// Each language exports its rules + example words for the Phonics exercise.

import type { Level } from "./generator";

export type TargetLanguage = "french" | "arabic" | "german" | "spanish" | "english";

/** A single phonics rule: a letter combination with its special pronunciation */
export interface PhonicsRule {
  /** The letter combination (e.g. "ch", "ou", "th") */
  combo: string;
  /** IPA or plain-text pronunciation (e.g. "/ʃ/", "sh sound") */
  pronunciation: string;
  /** Short description of the rule */
  description: string;
  /** A short word where this combo is clearly audible — used for TTS instead of isolated combo */
  carrierWord: string;
}

/** An example word/sentence illustrating a phonics rule */
export interface PhonicsExample {
  /** Full text shown to the user */
  text: string;
  /** The target letter combination within text */
  combo: string;
  /** Start index of combo within text (0-based) */
  comboStart: number;
  /** End index (exclusive) of combo within text */
  comboEnd: number;
  /** Optional translation for the UI language */
  translation?: string;
  /** Minimum difficulty level for this example */
  minLevel?: Level;
  /** Fully diacritized (tashkeel) version for display — Arabic only */
  diacritics?: string;
}

/** Language-specific phonics data */
export interface LanguagePhonics {
  lang: TargetLanguage;
  rules: PhonicsRule[];
  examples: PhonicsExample[];
}

// ─── Helper ────────────────────────────────────────────────────────────────
/** Find all occurrences of combo in text, return indices */
export function findAllCombos(text: string, combo: string): { start: number; end: number }[] {
  const results: { start: number; end: number }[] = [];
  const lower = text.toLowerCase();
  const comboLower = combo.toLowerCase();
  let idx = 0;
  while (idx < lower.length) {
    const pos = lower.indexOf(comboLower, idx);
    if (pos === -1) break;
    results.push({ start: pos, end: pos + combo.length });
    idx = pos + 1;
  }
  return results;
}

// Arabic diacritics/tashkeel combining characters
const DIACRITICS_RE = /[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06DC\u06DF-\u06E4\u06E7\u06E8\u06EA-\u06ED\u08F0-\u08F2\u0617-\u061A\u064B-\u0652\u0670\u06D6-\u06DB\u06DF-\u06E4\u06E7\u06E8\u06EA-\u06ED]/g;

/** Get the combo positions in a diacritized text, given the plain-text positions */
export function getDiacriticsComboRange(
  diacriticsText: string,
  comboStart: number,
  comboEnd: number,
): { start: number; end: number } {
  let plainIdx = 0;
  let diacStart = -1;
  let diacEnd = -1;

  for (let i = 0; i < diacriticsText.length; i++) {
    if (DIACRITICS_RE.test(diacriticsText[i])) continue; // skip combining marks
    if (plainIdx === comboStart) diacStart = i;
    plainIdx++;
    if (plainIdx === comboEnd) { diacEnd = i + 1; break; }
  }

  // Fallback: if combo is at the very end
  if (diacStart >= 0 && diacEnd < 0) diacEnd = diacriticsText.length;

  return { start: diacStart >= 0 ? diacStart : comboStart, end: diacEnd >= 0 ? diacEnd : comboEnd };
}

/** Build segments from text given a combo range */
export function buildSegments(
  text: string,
  comboStart: number,
  comboEnd: number
): { before: string; combo: string; after: string } {
  return {
    before: text.slice(0, comboStart),
    combo: text.slice(comboStart, comboEnd),
    after: text.slice(comboEnd),
  };
}

// ─── Per-language imports ──────────────────────────────────────────────────
import { FRENCH_PHONICS } from "./french-phonics";
import { ENGLISH_PHONICS } from "./english-phonics";
import { GERMAN_PHONICS } from "./german-phonics";
import { SPANISH_PHONICS } from "./spanish-phonics";
import { ARABIC_PHONICS } from "./arabic-phonics";

const LANG_PHONICS: Record<TargetLanguage, LanguagePhonics> = {
  french: FRENCH_PHONICS,
  english: ENGLISH_PHONICS,
  german: GERMAN_PHONICS,
  spanish: SPANISH_PHONICS,
  arabic: ARABIC_PHONICS,
};

/** Get phonics data for a target language */
export function getLanguagePhonics(lang: TargetLanguage): LanguagePhonics {
  return LANG_PHONICS[lang] ?? FRENCH_PHONICS;
}

/** Get the TTS lang code for a target language */
export function getTtsLang(lang: TargetLanguage): "fr" | "ar" | "de" | "es" | "en" {
  const map: Record<TargetLanguage, "fr" | "ar" | "de" | "es" | "en"> = {
    french: "fr", arabic: "ar", german: "de", spanish: "es", english: "en",
  };
  return map[lang] ?? "fr";
}
