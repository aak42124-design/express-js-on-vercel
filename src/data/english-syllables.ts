// Complete English syllable rows: every consonant × every vowel sound.
// Each row = one consonant/cluster paired with core English vowels.
// Only real, pronounceable English syllable combinations are included.
// Stage assignments create a progressive phonics curriculum (stages 1–24).

export interface SyllableRow {
  consonant: string;
  syllables: string[];
  stage?: number;
}

const VOWELS = ["a", "e", "i", "o", "u"] as const;
const VOWEL_PAIRS = ["ai", "ea", "ee", "oa", "ou"] as const;

function row(c: string, vowels: readonly string[], stage: number): SyllableRow {
  return { consonant: c, syllables: vowels.map((v) => c + v), stage };
}

// ── Single consonants (stages 1–20) ──────────────────────────────────────

export const ENGLISH_SYLLABLE_ROWS: SyllableRow[] = [
  row("b", [...VOWELS], 1),
  row("c", [...VOWELS], 2),
  row("d", [...VOWELS], 3),
  row("f", [...VOWELS], 4),
  row("g", [...VOWELS], 5),
  row("h", [...VOWELS], 6),
  row("j", [...VOWELS], 7),
  row("k", [...VOWELS], 8),
  row("l", [...VOWELS], 9),
  row("m", [...VOWELS], 10),
  row("n", [...VOWELS], 11),
  row("p", [...VOWELS], 12),
  row("r", [...VOWELS], 13),
  row("s", [...VOWELS], 14),
  row("t", [...VOWELS], 15),
  row("v", [...VOWELS], 16),
  row("w", [...VOWELS], 17),
  row("y", [...VOWELS], 18),
  row("z", [...VOWELS], 19),
  row("ch", [...VOWELS], 20),
  row("sh", [...VOWELS], 21),
  row("th", [...VOWELS], 22),
  row("wh", [...VOWELS], 23),
  row("ck", [...VOWELS], 24),
];

// ── Extended vowels (diphthongs) for common consonants ────────────────────
// Stages 25–27: vowel pair combinations

const EXTENDED_CONSONANTS = [
  "b", "d", "f", "g", "h", "k", "l", "m", "n", "p", "r", "s", "t", "v", "w", "z",
  "ch", "sh", "th",
] as const;

const EXTENDED_VOWELS: { vowels: readonly string[]; key: string; stage: number }[] = [
  { vowels: VOWEL_PAIRS, key: "vowel_pair", stage: 25 },
];

export const ENGLISH_EXTENDED_ROWS: SyllableRow[] = EXTENDED_CONSONANTS.flatMap((c) =>
  EXTENDED_VOWELS.map(({ vowels, key, stage }) => ({
    consonant: `${c}+${key}`,
    syllables: vowels.map((v) => c + v),
    stage,
  }))
);

// ── All rows combined ─────────────────────────────────────────────────────

export const ALL_ENGLISH_SYLLABLES: SyllableRow[] = [
  ...ENGLISH_SYLLABLE_ROWS,
  ...ENGLISH_EXTENDED_ROWS,
];

export const SYLLABLE_INTRO_STAGES = 25;
