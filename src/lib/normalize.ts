/**
 * Smart answer normalization for French language input.
 * Accepts answers that differ only in:
 *  - case (bonjour / Bonjour)
 *  - leading/trailing whitespace
 *  - extra internal spaces
 *  - French accents (e→é, a→à etc.) when the learner omits them
 *  - trailing punctuation (. ! ?)
 *  - French apostrophes (j'ai vs j'ai)
 */

// Map accented chars → unaccented equivalents
const ACCENT_MAP: Record<string, string> = {
  à: "a", â: "a", á: "a", ä: "a",
  è: "e", é: "e", ê: "e", ë: "e",
  î: "i", ï: "i", ì: "i", í: "i",
  ô: "o", ö: "o", ò: "o", ó: "o",
  ù: "u", û: "u", ü: "u", ú: "u",
  ç: "c",
  œ: "oe", æ: "ae",
  ñ: "n",
};

function stripAccents(s: string): string {
  return s
    .split("")
    .map((c) => ACCENT_MAP[c] ?? c)
    .join("");
}

function normalizeCore(s: string): string {
  return s
    .toLowerCase()
    .trim()
    .replace(/\s+/g, " ")                 // collapse spaces
    .replace(/[.,!?;:…]+$/g, "")          // strip trailing punctuation
    .replace(/[''ʼ]/g, "'")               // normalize apostrophes
    .replace(/[«»"" ]/g, '"');            // normalize quotes
}

/** Loose check: strip accents from both sides */
function normalizeLoose(s: string): string {
  return stripAccents(normalizeCore(s));
}

/**
 * Check whether a user answer matches the expected answer.
 *
 * Strategy (in order):
 * 1. Exact match after normalizeCore → correct
 * 2. Loose match after stripAccents → correct (forgiven accents)
 * 3. Otherwise → wrong
 *
 * The caller can pass `strict = true` to require exact accent match.
 */
export function checkAnswer(
  userInput: string,
  correctAnswer: string,
  alternates: string[] = [],
  strict = false
): boolean {
  const user = normalizeCore(userInput);
  const answers = [correctAnswer, ...alternates];

  // Step 1: exact normalized match
  if (answers.some((a) => normalizeCore(a) === user)) return true;

  // Step 2 (unless strict): accent-forgiving match
  if (!strict) {
    const userLoose = normalizeLoose(userInput);
    if (answers.some((a) => normalizeLoose(a) === userLoose)) return true;
  }

  return false;
}

/** Exported for display — just normalizeCore */
export function normalizeDisplay(s: string): string {
  return normalizeCore(s);
}
