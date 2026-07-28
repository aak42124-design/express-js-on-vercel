// Complete Spanish syllable rows: every consonant × every vowel sound.
// Each row = one consonant/digraph paired with core Spanish vowels.
// Only real, pronounceable Spanish syllable combinations are included.
// Stage assignments create a progressive phonics curriculum (stages 1–21).

import type { SyllableRow } from "./french-syllables";

const VOWELS = ["a", "e", "i", "o", "u"] as const;

function row(c: string, vowels: readonly string[], stage: number): SyllableRow {
  return { consonant: c, syllables: vowels.map((v) => c + v), stage };
}

// ── Single consonants (stages 1–7) ──────────────────────────────────────

export const SPANISH_SYLLABLE_ROWS: SyllableRow[] = [
  // Stage 1: b
  row("b", [...VOWELS], 1),
  // Stage 2: c
  row("c", [...VOWELS], 2),
  // Stage 3: d
  row("d", [...VOWELS], 3),
  // Stage 4: f
  row("f", [...VOWELS], 4),
  // Stage 5: g
  row("g", [...VOWELS], 5),
  // Stage 6: h (silent in Spanish)
  row("h", [...VOWELS], 6),
  // Stage 7: j
  row("j", [...VOWELS], 7),
  // Stage 8: k
  row("k", [...VOWELS], 8),
  // Stage 9: l
  row("l", [...VOWELS], 9),
  // Stage 10: m
  row("m", [...VOWELS], 10),
  // Stage 11: n
  row("n", [...VOWELS], 11),
  // Stage 12: p
  row("p", [...VOWELS], 12),
  // Stage 13: q (qu)
  row("qu", ["e", "i"], 13),
  // Stage 14: r
  row("r", [...VOWELS], 14),
  // Stage 15: rr
  row("rr", [...VOWELS], 15),
  // Stage 16: s
  row("s", [...VOWELS], 16),
  // Stage 17: t
  row("t", [...VOWELS], 17),
  // Stage 18: v
  row("v", [...VOWELS], 18),
  // Stage 19: w
  row("w", [...VOWELS], 19),
  // Stage 20: y
  row("y", [...VOWELS], 20),
  // Stage 21: z
  row("z", [...VOWELS], 21),
];

// ── Spanish digraphs (stages 22–31) ──────────────────────────────────────

const DIGRAPH_VOWELS = [...VOWELS] as readonly string[];

export const SPANISH_DIGRAPH_ROWS: SyllableRow[] = [
  // Stage 22: ch
  row("ch", DIGRAPH_VOWELS, 22),
  // Stage 23: ll
  row("ll", DIGRAPH_VOWELS, 23),
  // Stage 24: ñ
  row("ñ", DIGRAPH_VOWELS, 24),
];

// ── Syllable stage labels ─────────────────────────────────────────────────

export const SPANISH_SYLLABLE_STAGES: Record<number, string> = {
  1: "b + vowel",
  2: "c + vowel",
  3: "d + vowel",
  4: "f + vowel",
  5: "g + vowel",
  6: "h + vowel (silent h)",
  7: "j + vowel",
  8: "k + vowel",
  9: "l + vowel",
  10: "m + vowel",
  11: "n + vowel",
  12: "p + vowel",
  13: "qu + vowel",
  14: "r + vowel",
  15: "rr + vowel",
  16: "s + vowel",
  17: "t + vowel",
  18: "v + vowel",
  19: "w + vowel",
  20: "y + vowel",
  21: "z + vowel",
  22: "ch + vowel",
  23: "ll + vowel",
  24: "ñ + vowel",
};
