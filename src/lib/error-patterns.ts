/**
 * Error pattern analysis for French language learning.
 *
 * Classifies wrong answers into repeatable mistake categories by comparing
 * the user's answer against the correct answer. Each classifier returns a
 * pattern key + a human-readable detail string, or null if it doesn't match.
 */

import { CONFUSABLE_PAIRS } from "../data/confusables";

// ── Types ────────────────────────────────────────────────────────────────────

export interface ErrorPattern {
  /** Machine-readable key (e.g. "gender_article") */
  key: string;
  /** Human-readable detail (e.g. "Used 'le' instead of 'une' for 'pomme'") */
  detail: string;
}

export interface PatternSummary {
  key: string;
  count: number;
  lastSeen: string;
  /** Most common detail for this pattern */
  topDetail: string;
}

// ── Helpers ──────────────────────────────────────────────────────────────────

function strip(s: string): string {
  return s
    .toLowerCase()
    .trim()
    .replace(/\s+/g, " ")
    .replace(/[.,!?;:…]+$/g, "")
    .replace(/[''ʼ]/g, "'");
}

const MASCULINE_ARTICLES = ["un", "le"];
const FEMININE_ARTICLES = ["une", "la"];
const ELIDED_ARTICLES = ["l'"];

const SILENT_LETTER_ENDINGS: [RegExp, string][] = [
  [/ent$/, "-ent (verb ending, silent)"],
  [/er$/, "-er (infinitive, silent -r)"],
  [/ez$/, "-ez (vous form, silent -z)"],
  [/eux$/, "-eux (plural, silent -x)"],
  [/aux$/, "-aux (plural, silent -x)"],
  [/eille$/, "-eille (silent -ille)"],
  [/aient$/, "-aient (imparfait, silent -ent)"],
  [/oir$/, "-oir (silent -r)"],
  [/eur$/, "-eur (silent final -r sometimes)"],
];

const NEGATION_PATTERNS = [
  /ne\s+/,
  /n'/,
  /\bpas\b/,
  /\bplus\b/,
  /\brien\b/,
  /\bjamais\b/,
  /\bpersonne\b/,
];

const COMMON_VERB_ENDINGS = [
  "e", "es", "ons", "ez", "ent",     // -ER present
  "is", "is", "it", "issons", "issez", "issent",  // -IR present
  "s", "s", "", "ons", "ez", "ent",  // -RE present
  "é", "é", "é", "é", "é", "é",     // passé composé (avoir + past participle)
  "ais", "ais", "ait", "ions", "iez", "aient",  // imparfait
  "ai", "as", "a", "ons", "ez", "ont",  // avoir
  "suis", "es", "est", "sommes", "êtes", "sont",  // être
];

// ── Classifiers ──────────────────────────────────────────────────────────────
// Each returns an ErrorPattern or null if it doesn't apply.

function classifyGenderArticle(userAnswer: string, correctAnswer: string): ErrorPattern | null {
  const user = strip(userAnswer);
  const correct = strip(correctAnswer);

  // Both must start with an article
  const userArticle = user.split(" ")[0];
  const correctArticle = correct.split(" ")[0];

  if (!userArticle || !correctArticle) return null;
  if (userArticle === correctArticle) return null;

  const userHasArticle = [...MASCULINE_ARTICLES, ...FEMININE_ARTICLES, ...ELIDED_ARTICLES].includes(userArticle);
  const correctHasArticle = [...MASCULINE_ARTICLES, ...FEMININE_ARTICLES, ...ELIDED_ARTICLES].includes(correctArticle);

  if (!userHasArticle || !correctHasArticle) return null;

  // Both must have articles, but different ones
  const noun = correct.split(" ").slice(1).join(" ");
  if (!noun) return null;

  // Check if it's a gender swap (masculine ↔ feminine)
  const userIsM = MASCULINE_ARTICLES.includes(userArticle) || ELIDED_ARTICLES.includes(userArticle);
  const userIsF = FEMININE_ARTICLES.includes(userArticle);
  const correctIsM = MASCULINE_ARTICLES.includes(correctArticle) || ELIDED_ARTICLES.includes(correctArticle);
  const correctIsF = FEMININE_ARTICLES.includes(correctArticle);

  if ((userIsM && correctIsF) || (userIsF && correctIsM)) {
    return {
      key: "gender_article",
      detail: `Used '${userArticle}' instead of '${correctArticle}' for '${noun}'`,
    };
  }

  return null;
}

function classifyMissingArticle(userAnswer: string, correctAnswer: string): ErrorPattern | null {
  const user = strip(userAnswer);
  const correct = strip(correctAnswer);

  const correctArticle = correct.split(" ")[0];
  const hasArticle = [...MASCULINE_ARTICLES, ...FEMININE_ARTICLES, ...ELIDED_ARTICLES].includes(correctArticle);

  if (!hasArticle) return null;

  const userWords = user.split(" ");
  const correctWords = correct.split(" ");

  // User omitted the article
  if (userWords.length < correctWords.length && correct.startsWith(user)) {
    return {
      key: "missing_article",
      detail: `Missing article '${correctArticle}' before '${correctWords.slice(1).join(" ")}'`,
    };
  }

  // User added an article where there shouldn't be one
  const userArticle = userWords[0];
  if (userWords.length > correctWords.length && user.startsWith(correct.replace(correctArticle, "").trim())) {
    return {
      key: "extra_article",
      detail: `Extra article '${userArticle}' — correct is '${correct}'`,
    };
  }

  return null;
}

function classifySilentLetter(userAnswer: string, correctAnswer: string): ErrorPattern | null {
  const user = strip(userAnswer);
  const correct = strip(correctAnswer);

  if (user === correct) return null;

  // Check if the difference is a silent letter ending
  for (const [pattern, desc] of SILENT_LETTER_ENDINGS) {
    const correctMatch = correct.match(pattern);
    const userMatch = user.match(pattern);
    if (correctMatch && !userMatch) {
      // User might have omitted the silent ending
      if (correct.startsWith(user) || user.startsWith(correct.replace(pattern, ""))) {
        return { key: "silent_letter", detail: `Missing ${desc}` };
      }
    }
    if (!correctMatch && userMatch) {
      // User added a silent ending
      if (user.startsWith(correct) || correct.startsWith(user.replace(pattern, ""))) {
        return { key: "silent_letter", detail: `Extra ${desc}` };
      }
    }
  }

  // Check for common silent letter confusions
  const silentPairs: [string, string, string][] = [
    ["er", "é", "silent -er vs past participle -é"],
    ["ez", "é", "silent -ez vs past participle -é"],
    ["ent", "e", "silent -ent vs -e"],
    ["eux", "e", "plural -eux vs singular -e"],
    ["aux", "au", "plural -aux vs singular -au"],
  ];

  for (const [wrong, right, desc] of silentPairs) {
    if (user.endsWith(wrong) && correct.endsWith(right)) {
      return { key: "silent_letter", detail: desc };
    }
    if (user.endsWith(right) && correct.endsWith(wrong)) {
      return { key: "silent_letter", detail: desc };
    }
  }

  return null;
}

function classifyVerbConjugation(userAnswer: string, correctAnswer: string, section: number): ErrorPattern | null {
  // Only applies to verb sections (10) or when the answer looks like a verb form
  if (section !== 10 && section !== 9) return null;

  const user = strip(userAnswer);
  const correct = strip(correctAnswer);

  if (user === correct) return null;

  // Check if the correct answer is a verb conjugation
  const isVerbForm = COMMON_VERB_ENDINGS.some((ending) => correct.endsWith(ending));
  if (!isVerbForm) return null;

  // If user's answer ends differently, it's likely a conjugation error
  const userEnding = user.slice(-3);
  const correctEnding = correct.slice(-3);

  if (userEnding !== correctEnding) {
    return {
      key: "verb_conjugation",
      detail: `Expected form ending '-${correctEnding}' but wrote '-${userEnding}'`,
    };
  }

  return { key: "verb_conjugation", detail: `Wrong conjugation: '${user}' instead of '${correct}'` };
}

function classifyNegation(userAnswer: string, correctAnswer: string): ErrorPattern | null {
  const user = strip(userAnswer);
  const correct = strip(correctAnswer);

  const correctHasNegation = NEGATION_PATTERNS.some((p) => p.test(correct));
  if (!correctHasNegation) return null;

  const userHasNegation = NEGATION_PATTERNS.some((p) => p.test(user));
  if (userHasNegation) return null;

  return {
    key: "negation",
    detail: "Missing negation (ne...pas / n'...pas)",
  };
}

function classifyAccentError(userAnswer: string, correctAnswer: string): ErrorPattern | null {
  const user = strip(userAnswer);
  const correct = strip(correctAnswer);

  if (user === correct) return null;

  // Strip accents from both and compare
  const stripAccentsLocal = (s: string): string => {
    const map: Record<string, string> = {
      à: "a", â: "a", á: "a", ä: "a",
      è: "e", é: "e", ê: "e", ë: "e",
      î: "i", ï: "i", ì: "i", í: "i",
      ô: "o", ö: "o", ò: "o", ó: "o",
      ù: "u", û: "u", ü: "u", ú: "u",
      ç: "c", œ: "oe", æ: "ae", ñ: "n",
    };
    return s.split("").map((c) => map[c] ?? c).join("");
  };

  if (stripAccentsLocal(user) === stripAccentsLocal(correct)) {
    // Find which accent is wrong
    const userChars = user.split("");
    const correctChars = correct.split("");
    for (let i = 0; i < Math.min(userChars.length, correctChars.length); i++) {
      if (userChars[i] !== correctChars[i]) {
        return {
          key: "accent_error",
          detail: `Expected '${correctChars[i]}' at position ${i + 1} but wrote '${userChars[i]}'`,
        };
      }
    }
    return { key: "accent_error", detail: "Accent difference" };
  }

  return null;
}

function classifySpelling(userAnswer: string, correctAnswer: string): ErrorPattern | null {
  const user = strip(userAnswer);
  const correct = strip(correctAnswer);

  if (user === correct) return null;

  // Simple Levenshtein distance
  const levenshtein = (a: string, b: string): number => {
    const m = a.length, n = b.length;
    const dp: number[][] = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0));
    for (let i = 0; i <= m; i++) dp[i][0] = i;
    for (let j = 0; j <= n; j++) dp[0][j] = j;
    for (let i = 1; i <= m; i++) {
      for (let j = 1; j <= n; j++) {
        dp[i][j] = a[i - 1] === b[j - 1]
          ? dp[i - 1][j - 1]
          : 1 + Math.min(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1]);
      }
    }
    return dp[m][n];
  };

  const dist = levenshtein(user, correct);
  const maxLen = Math.max(user.length, correct.length);
  if (maxLen === 0) return null;

  // Only classify as spelling if it's close (within 40% edit distance)
  if (dist <= Math.ceil(maxLen * 0.4)) {
    return { key: "spelling", detail: `Misspelled: '${user}' instead of '${correct}'` };
  }

  return null;
}

function classifyPunctuation(userAnswer: string, correctAnswer: string): ErrorPattern | null {
  const user = strip(userAnswer);
  const correct = strip(correctAnswer);

  // If the only difference is trailing punctuation
  const userRaw = userAnswer.trim().toLowerCase();
  const correctRaw = correctAnswer.trim().toLowerCase();

  if (user === correct && userRaw !== correctRaw) {
    return { key: "punctuation", detail: "Wrong or missing punctuation" };
  }

  return null;
}

function classifyConfusablePair(userAnswer: string, correctAnswer: string): ErrorPattern | null {
  const user = strip(userAnswer);
  const correct = strip(correctAnswer);

  if (user === correct) return null;

  // Check if both user answer and correct answer are in the same confusable pair
  for (const pair of CONFUSABLE_PAIRS) {
    const pairWords = pair.words.map((w) => strip(w.fr));
    const userInPair = pairWords.includes(user);
    const correctInPair = pairWords.includes(correct);

    if (userInPair && correctInPair) {
      const userWord = pair.words.find((w) => strip(w.fr) === user);
      const correctWord = pair.words.find((w) => strip(w.fr) === correct);
      return {
        key: "confusable_pair",
        detail: `Confused '${userWord?.fr ?? user}' (${userWord?.en ?? ""}) with '${correctWord?.fr ?? correct}' (${correctWord?.en ?? ""})`,
      };
    }
  }

  return null;
}

// ── Main classifier ──────────────────────────────────────────────────────────

/**
 * Classify a single wrong answer into an error pattern.
 * Tries classifiers in priority order; returns the first match.
 */
export function classifyError(
  userAnswer: string,
  correctAnswer: string,
  section: number,
): ErrorPattern | null {
  // Priority-ordered classifiers
  const classifiers: (() => ErrorPattern | null)[] = [
    () => classifyConfusablePair(userAnswer, correctAnswer),
    () => classifyGenderArticle(userAnswer, correctAnswer),
    () => classifyMissingArticle(userAnswer, correctAnswer),
    () => classifyVerbConjugation(userAnswer, correctAnswer, section),
    () => classifyNegation(userAnswer, correctAnswer),
    () => classifySilentLetter(userAnswer, correctAnswer),
    () => classifyAccentError(userAnswer, correctAnswer),
    () => classifyPunctuation(userAnswer, correctAnswer),
    () => classifySpelling(userAnswer, correctAnswer),
  ];

  for (const classify of classifiers) {
    const result = classify();
    if (result) return result;
  }

  return { key: "other", detail: "Uncategorized mistake" };
}

// ── Pattern aggregation ──────────────────────────────────────────────────────

/** Aggregate a list of raw classifications into sorted summaries. */
export function aggregatePatterns(
  patterns: ErrorPattern[],
  minCount = 2,
): PatternSummary[] {
  const map = new Map<string, { count: number; details: Map<string, number>; lastSeen: string }>();

  for (const p of patterns) {
    const existing = map.get(p.key);
    if (existing) {
      existing.count += 1;
      existing.details.set(p.detail, (existing.details.get(p.detail) ?? 0) + 1);
    } else {
      const details = new Map<string, number>();
      details.set(p.detail, 1);
      map.set(p.key, { count: 1, details, lastSeen: new Date().toISOString() });
    }
  }

  const summaries: PatternSummary[] = [];
  for (const [key, data] of map) {
    if (data.count < minCount) continue;
    // Find the most common detail
    let topDetail = "";
    let topCount = 0;
    for (const [detail, count] of data.details) {
      if (count > topCount) { topDetail = detail; topCount = count; }
    }
    summaries.push({ key, count: data.count, lastSeen: data.lastSeen, topDetail });
  }

  summaries.sort((a, b) => b.count - a.count);
  return summaries;
}
