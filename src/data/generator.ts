// Deterministic content generator: produces 100 stages × 20 questions per section per level.
// Supports French, Arabic, and German target languages.

import { LEVEL_WORDS, VocabWord } from "./words";
import { LEVEL_SENTENCES, SentencePair } from "./sentences";
import { LEVEL_TEXTS, ReadingText } from "./reading";
import { LEVEL_REPLIES } from "./conversations";
import { LEVEL_ARABIC_WORDS } from "./arabic-words";
import { LEVEL_ARABIC_SENTENCES } from "./arabic-sentences";
import { LEVEL_ARABIC_TEXTS } from "./arabic-reading";
import { LEVEL_DE_WORDS } from "./german-words";
import { LEVEL_DE_SENTENCES } from "./german-sentences";
import { LEVEL_DE_TEXTS } from "./german-reading";
import { LEVEL_DE_REPLIES } from "./german-conversations";
import { LEVEL_ES_WORDS } from "./spanish-words";
import { LEVEL_ES_SENTENCES } from "./spanish-sentences";
import { LEVEL_ES_TEXTS } from "./spanish-reading";
import { LEVEL_ES_REPLIES } from "./spanish-conversations";
import { LEVEL_EN_WORDS } from "./english-words";
import { LEVEL_EN_SENTENCES } from "./english-sentences";
import { LEVEL_EN_TEXTS } from "./english-reading";
import { LEVEL_EN_REPLIES } from "./english-conversations";

export type { VocabWord, ReadingText, SentencePair };
export type Level = "A1" | "A2" | "B1" | "B2";
export type TargetLanguage = "french" | "arabic" | "german" | "spanish" | "english";

// Mulberry32 seeded PRNG
function mulberry32(seed: number) {
  return function () {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function seedFor(level: Level, section: number, stage: number): number {
  const levelNum = { A1: 1, A2: 2, B1: 3, B2: 4 }[level];
  return levelNum * 100000 + section * 1000 + stage;
}

function shuffle<T>(arr: T[], rng: () => number): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function expand<T>(base: T[], count: number): T[] {
  const result: T[] = [];
  let i = 0;
  while (result.length < count) { result.push(base[i % base.length]); i++; }
  return result;
}

function getWords(lang: TargetLanguage, level: Level): VocabWord[] {
  console.log("[generator] getWords lang =", lang, "level =", level);
  if (lang === "german") {
    const words = LEVEL_DE_WORDS[level] ?? [];
    console.log("[generator] German words count:", words.length, "first:", words[0]?.fr);
    return words;
  }
  if (lang === "arabic") return LEVEL_ARABIC_WORDS[level] ?? [];
  if (lang === "spanish") return LEVEL_ES_WORDS[level] ?? [];
  if (lang === "english") return LEVEL_EN_WORDS[level] ?? [];
  return LEVEL_WORDS[level] ?? [];
}

function getSentences(lang: TargetLanguage, level: Level): SentencePair[] {
  if (lang === "german") return LEVEL_DE_SENTENCES[level] ?? [];
  if (lang === "arabic") return LEVEL_ARABIC_SENTENCES[level];
  if (lang === "spanish") return LEVEL_ES_SENTENCES[level] ?? [];
  if (lang === "english") return LEVEL_EN_SENTENCES[level] ?? [];
  return LEVEL_SENTENCES[level];
}

function getTexts(lang: TargetLanguage, level: Level): ReadingText[] {
  if (lang === "german") return LEVEL_DE_TEXTS[level] ?? [];
  if (lang === "arabic") return LEVEL_ARABIC_TEXTS[level];
  if (lang === "spanish") return LEVEL_ES_TEXTS[level] ?? [];
  if (lang === "english") return LEVEL_EN_TEXTS[level] ?? [];
  return LEVEL_TEXTS[level];
}

// Section 1 & 2: Writing practice — one word (with article/form) at a time.
export interface WritingQuestion {
  word: string;
  wordBare: string;
  translation: string;
  arabic: string;
  /** Translations keyed by UI language code: { en, ar, fr, es, de } */
  translations?: Record<string, string>;
}

export function getWritingQuestions(
  level: Level, section: number, stage: number, count = 20,
  lang: TargetLanguage = "french",
  recentlyShown: Set<string> = new Set()
): WritingQuestion[] {
  const rng = mulberry32(seedFor(level, section, stage));
  const pool = getWords(lang, level);

  if (recentlyShown.size === 0) {
    const shuffled = shuffle(pool, rng).slice(0, count);
    return shuffled.map((w) => ({ word: w.fr, wordBare: w.frBare, translation: w.en, arabic: w.ar, translations: w.translations }));
  }

  const unseen = pool.filter((w) => !recentlyShown.has(w.fr));
  const seen = pool.filter((w) => recentlyShown.has(w.fr));

  if (unseen.length >= count) {
    const shuffled = shuffle(unseen, rng).slice(0, count);
    return shuffled.map((w) => ({ word: w.fr, wordBare: w.frBare, translation: w.en, arabic: w.ar, translations: w.translations }));
  }

  const result: WritingQuestion[] = shuffle(unseen, rng).map((w) => ({ word: w.fr, wordBare: w.frBare, translation: w.en, arabic: w.ar, translations: w.translations }));
  const remaining = shuffle(seen, rng);
  for (const w of remaining) {
    if (result.length >= count) break;
    result.push({ word: w.fr, wordBare: w.frBare, translation: w.en, arabic: w.ar, translations: w.translations });
  }
  return result;
}

/** Words that need practice, keyed by word text -> { accuracy, attempts } */
export interface MasteryInfo {
  accuracy: number;
  attempts: number;
  mastered: boolean;
}

/**
 * Mastery-aware writing questions: deprioritizes mastered items,
 * avoids repeating the same item twice in a row or within the same short session.
 */
export function getWritingQuestionsMasteryAware(
  level: Level, section: number, stage: number, count = 20,
  masteryMap: Map<string, MasteryInfo> | null,
  lang: TargetLanguage = "french",
  recentlyShown: Set<string> = new Set()
): WritingQuestion[] {
  const pool = getWords(lang, level);
  if (!masteryMap || masteryMap.size === 0 || pool.length <= count) {
    return getWritingQuestions(level, section, stage, count, lang, recentlyShown);
  }

  const rng = mulberry32(seedFor(level, section, stage));

  // Hard separation: unseen words are ALWAYS preferred over recently-shown ones
  const unseen = pool.filter((w) => !recentlyShown.has(w.fr));
  const seen = pool.filter((w) => recentlyShown.has(w.fr));

  // Score by mastery only (no recency mixed in): lower = needs more practice
  const scoreWord = (w: VocabWord): { word: VocabWord; score: number } => {
    const info = masteryMap.get(w.fr);
    if (!info) return { word: w, score: 0 }; // never practiced = top priority
    if (info.mastered) return { word: w, score: 100 + info.accuracy }; // mastered = deprioritized
    return { word: w, score: Math.max(0, 100 - info.accuracy) + (info.attempts < 3 ? 10 : 0) };
  };

  // Fill from unseen first (mastery-sorted), then seen as fallback
  const result: WritingQuestion[] = [];
  const used = new Set<string>();

  const unseenScored = unseen.map(scoreWord);
  unseenScored.sort((a, b) => {
    const diff = a.score - b.score;
    if (Math.abs(diff) > 20) return diff;
    return rng() - 0.5;
  });

  for (const { word } of unseenScored) {
    if (result.length >= count) break;
    if (used.has(word.fr)) continue;
    used.add(word.fr);
    result.push({ word: word.fr, wordBare: word.frBare, translation: word.en, arabic: word.ar, translations: word.translations });
  }

  if (result.length < count) {
    const seenScored = seen.map(scoreWord);
    seenScored.sort((a, b) => {
      const diff = a.score - b.score;
      if (Math.abs(diff) > 20) return diff;
      return rng() - 0.5;
    });
    for (const { word } of seenScored) {
      if (result.length >= count) break;
      if (used.has(word.fr)) continue;
      used.add(word.fr);
      result.push({ word: word.fr, wordBare: word.frBare, translation: word.en, arabic: word.ar, translations: word.translations });
    }
  }

  return result;
}

// Section 3: Multiple choice
export interface MultipleChoiceQuestion {
  english: string;
  correct: string;
  options: string[];
}

export function getMultipleChoiceQuestions(
  level: Level, stage: number, count = 20,
  lang: TargetLanguage = "french"
): MultipleChoiceQuestion[] {
  const rng = mulberry32(seedFor(level, 3, stage));
  const base = getSentences(lang, level);
  const shuffled = shuffle(expand(base, count * 3), rng).slice(0, count);
  return shuffled.map((q) => {
    const distractors = shuffle(base, rng).filter((s) => s.fr !== q.fr).slice(0, 3).map((s) => s.fr);
    const options = shuffle([q.fr, ...distractors], rng);
    return { english: q.en, correct: q.fr, options };
  });
}

// Section 4: Reading & pronunciation
export function getReadingText(level: Level, stage: number, lang: TargetLanguage = "french"): ReadingText {
  const texts = getTexts(lang, level);
  return texts[(stage - 1) % texts.length];
}

// Section 5: Vocabulary learning
export function getVocabQuestions(level: Level, stage: number, count = 20, lang: TargetLanguage = "french"): VocabWord[] {
  const rng = mulberry32(seedFor(level, 5, stage));
  return shuffle(expand(getWords(lang, level), count * 3), rng).slice(0, count);
}

// Section 2: Sentences copy exercise — full sentences from sentences.ts and conversations.ts
export interface SentenceQuestion {
  french: string;
  english: string;
  arabic: string;
  alternates?: string[];
  /** Translations keyed by UI language code: { en, ar, fr, es, de } */
  translations?: Record<string, string>;
}

export function getSentenceQuestions(
  level: Level, stage: number, count = 20,
  lang: TargetLanguage = "french",
  recentlyShown: Set<string> = new Set()
): SentenceQuestion[] {
  const rng = mulberry32(seedFor(level, 2, stage));
  const sentencePool = getSentences(lang, level);
  const replyPool = lang === "arabic" ? [] : (lang === "german" ? (LEVEL_DE_REPLIES[level] ?? []) : lang === "spanish" ? (LEVEL_ES_REPLIES[level] ?? []) : lang === "english" ? (LEVEL_EN_REPLIES[level] ?? []) : (LEVEL_REPLIES[level] ?? []));

  const combined: SentenceQuestion[] = [
    ...sentencePool.map((s) => ({ french: s.fr, english: s.en, arabic: s.ar, translations: s.translations })),
    ...replyPool.map((r) => ({
      french: r.reply,
      english: r.replyEn,
      arabic: r.replyAr,
      alternates: r.alternates,
      translations: r.translations,
    })),
  ];

  if (recentlyShown.size === 0) {
    return shuffle(combined, rng).slice(0, count);
  }

  const unseen = combined.filter((q) => !recentlyShown.has(q.french));
  const seen = combined.filter((q) => recentlyShown.has(q.french));

  if (unseen.length >= count) {
    return shuffle(unseen, rng).slice(0, count);
  }

  const result: SentenceQuestion[] = shuffle(unseen, rng);
  const remaining = shuffle(seen, rng);
  for (const q of remaining) {
    if (result.length >= count) break;
    result.push(q);
  }
  return result.slice(0, count);
}

/**
 * Mastery-aware sentence questions: deprioritizes mastered items,
 * ensures variety and avoids showing the same items repeatedly.
 */
export function getSentenceQuestionsMasteryAware(
  level: Level, stage: number, count = 20,
  masteryMap: Map<string, MasteryInfo> | null,
  lang: TargetLanguage = "french",
  recentlyShown: Set<string> = new Set()
): SentenceQuestion[] {
  const sentencePool = getSentences(lang, level);
  const replyPool = lang === "arabic" ? [] : (lang === "german" ? (LEVEL_DE_REPLIES[level] ?? []) : lang === "spanish" ? (LEVEL_ES_REPLIES[level] ?? []) : lang === "english" ? (LEVEL_EN_REPLIES[level] ?? []) : (LEVEL_REPLIES[level] ?? []));

  const combined: SentenceQuestion[] = [
    ...sentencePool.map((s) => ({ french: s.fr, english: s.en, arabic: s.ar, translations: s.translations })),
    ...replyPool.map((r) => ({
      french: r.reply,
      english: r.replyEn,
      arabic: r.replyAr,
      alternates: r.alternates,
      translations: r.translations,
    })),
  ];

  if (!masteryMap || masteryMap.size === 0 || combined.length <= count) {
    return getSentenceQuestions(level, stage, count, lang, recentlyShown);
  }

  const rng = mulberry32(seedFor(level, 2, stage));

  // Hard separation: unseen sentences are ALWAYS preferred over recently-shown ones
  const unseen = combined.filter((q) => !recentlyShown.has(q.french));
  const seen = combined.filter((q) => recentlyShown.has(q.french));

  // Score by mastery only (no recency mixed in)
  const scoreItem = (q: SentenceQuestion): { q: SentenceQuestion; score: number } => {
    const info = masteryMap.get(q.french);
    if (!info) return { q, score: 0 };
    if (info.mastered) return { q, score: 100 + info.accuracy };
    return { q, score: Math.max(0, 100 - info.accuracy) + (info.attempts < 3 ? 10 : 0) };
  };

  // Fill from unseen first, then seen as fallback
  const result: SentenceQuestion[] = [];
  const used = new Set<string>();

  const unseenScored = unseen.map(scoreItem);
  unseenScored.sort((a, b) => {
    const diff = a.score - b.score;
    if (Math.abs(diff) > 20) return diff;
    return rng() - 0.5;
  });

  for (const { q } of unseenScored) {
    if (result.length >= count) break;
    if (used.has(q.french)) continue;
    used.add(q.french);
    result.push(q);
  }

  if (result.length < count) {
    const seenScored = seen.map(scoreItem);
    seenScored.sort((a, b) => {
      const diff = a.score - b.score;
      if (Math.abs(diff) > 20) return diff;
      return rng() - 0.5;
    });
    for (const { q } of seenScored) {
      if (result.length >= count) break;
      if (used.has(q.french)) continue;
      used.add(q.french);
      result.push(q);
    }
  }

  return result;
}

// Example sentences for a vocabulary word
export function getExampleSentences(word: VocabWord, level: Level): { fr: string; en: string }[] {
  const w = word.fr;
  const e = word.en;

  const a1: { fr: (x: string) => string; en: (x: string, e: string) => string }[] = [
    { fr: (x) => `J'aime ${x}.`,            en: (_x, e) => `I like ${e}.` },
    { fr: (x) => `Où est ${x} ?`,            en: (_x, e) => `Where is ${e}?` },
    { fr: (x) => `Je vois ${x}.`,            en: (_x, e) => `I see ${e}.` },
    { fr: (x) => `C'est ${x}.`,              en: (_x, e) => `This is ${e}.` },
    { fr: (x) => `J'ai besoin de ${x}.`,     en: (_x, e) => `I need ${e}.` },
    { fr: (x) => `Je cherche ${x}.`,         en: (_x, e) => `I am looking for ${e}.` },
    { fr: (x) => `Je veux ${x}.`,            en: (_x, e) => `I want ${e}.` },
  ];

  const a2: { fr: (x: string) => string; en: (x: string, e: string) => string }[] = [
    ...a1,
    { fr: (x) => `Je viens de voir ${x}.`,          en: (_x, e) => `I just saw ${e}.` },
    { fr: (x) => `Il y a ${x} sur la table.`,       en: (_x, e) => `There is ${e} on the table.` },
    { fr: (x) => `Tu te souviens de ${x} ?`,        en: (_x, e) => `Do you remember ${e}?` },
    { fr: (x) => `Elle a acheté ${x}.`,             en: (_x, e) => `She bought ${e}.` },
    { fr: (x) => `On parle de ${x}.`,               en: (_x, e) => `We are talking about ${e}.` },
    { fr: (x) => `J'aimerais ${x}.`,                en: (_x, e) => `I would like ${e}.` },
  ];

  const b1: { fr: (x: string) => string; en: (x: string, e: string) => string }[] = [
    ...a2,
    { fr: (x) => `Il a dû acheter ${x}.`,               en: (_x, e) => `He had to buy ${e}.` },
    { fr: (x) => `Je pense souvent à ${x}.`,            en: (_x, e) => `I often think about ${e}.` },
    { fr: (x) => `Elle se passionne pour ${x}.`,        en: (_x, e) => `She is passionate about ${e}.` },
    { fr: (x) => `On ne peut pas ignorer ${x}.`,        en: (_x, e) => `We cannot ignore ${e}.` },
    { fr: (x) => `Il a réussi grâce à ${x}.`,           en: (_x, e) => `He succeeded thanks to ${e}.` },
    { fr: (x) => `C'est à cause de ${x}.`,              en: (_x, e) => `It is because of ${e}.` },
  ];

  const b2: { fr: (x: string) => string; en: (x: string, e: string) => string }[] = [
    ...b1,
    { fr: (x) => `Il serait judicieux de considérer ${x}.`,   en: (_x, e) => `It would be wise to consider ${e}.` },
    { fr: (x) => `Tout le monde reconnaît l'importance de ${x}.`, en: (_x, e) => `Everyone recognizes the importance of ${e}.` },
    { fr: (x) => `Il ne faut pas sous-estimer ${x}.`,         en: (_x, e) => `We must not underestimate ${e}.` },
    { fr: (x) => `${x} suscite un débat passionnant.`,        en: (_x, e) => `${e} sparks a fascinating debate.` },
    { fr: (x) => `Il est essentiel de ne pas négliger ${x}.`, en: (_x, e) => `It is essential not to neglect ${e}.` },
    { fr: (x) => `Les experts s'accordent sur ${x}.`,         en: (_x, e) => `Experts agree on ${e}.` },
  ];

  const pool = level === "B2" ? b2 : level === "B1" ? b1 : level === "A2" ? a2 : a1;
  const rng = mulberry32(w.charCodeAt(0) * 31 + w.length * 7 + level.charCodeAt(0));
  return shuffle(pool, rng).slice(0, 2).map((t) => ({ fr: t.fr(w), en: t.en(w, e) }));
}

export const LEVELS: Level[] = ["A1", "A2", "B1", "B2"];
export const STAGES_PER_LEVEL = 100;
export const QUESTIONS_PER_STAGE = 20;
