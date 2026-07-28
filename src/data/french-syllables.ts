// Complete French syllable rows: every consonant × every vowel sound.
// Each row = one consonant/digraph paired with core French vowels.
// Only real, pronounceable French syllable combinations are included.
// Stage assignments create a progressive phonics curriculum (stages 1–31).

export interface SyllableRow {
  consonant: string;
  syllables: string[];
  stage?: number;
}

const VOWELS = ["a", "e", "i", "o", "u"] as const;
const VOWELS_E = ["é", "è", "ê"] as const;
const VOWELS_OU = ["ou"] as const;
const VOWELS_OI = ["oi"] as const;
const VOWELS_EU = ["eu"] as const;
const VOWELS_NASAL = ["an", "en", "in", "on", "un"] as const;

function row(c: string, vowels: readonly string[], stage: number): SyllableRow {
  return { consonant: c, syllables: vowels.map((v) => c + v), stage };
}

// ── Single consonants (stages 1–10) ──────────────────────────────────────

export const FRENCH_SYLLABLE_ROWS: SyllableRow[] = [
  // Stage 1: b
  row("b", [...VOWELS, ...VOWELS_E, ...VOWELS_EU], 1),
  // Stage 2: c
  row("c", [...VOWELS, ...VOWELS_E], 2),
  // Stage 3: d
  row("d", [...VOWELS, ...VOWELS_E, ...VOWELS_EU], 3),
  // Stage 4: f
  row("f", [...VOWELS, ...VOWELS_E, ...VOWELS_EU], 4),
  // Stage 5: g
  row("g", [...VOWELS, ...VOWELS_E], 5),
  // Stage 6: h
  row("h", [...VOWELS, ...VOWELS_E], 6),
  // Stage 7: j
  row("j", [...VOWELS, ...VOWELS_E, ...VOWELS_EU], 7),
  // Stage 8: k
  row("k", [...VOWELS, ...VOWELS_E], 8),
  // Stage 9: l
  row("l", [...VOWELS, ...VOWELS_E, ...VOWELS_EU], 9),
  // Stage 10: m
  row("m", [...VOWELS, ...VOWELS_E, ...VOWELS_EU], 10),
  // Stage 11: n
  row("n", [...VOWELS, ...VOWELS_E, ...VOWELS_EU], 11),
  // Stage 12: p
  row("p", [...VOWELS, ...VOWELS_E, ...VOWELS_EU], 12),
  // Stage 13: q (only "qu" digraph useful, but qa/qi/qo exist in loanwords)
  row("q", ["u"], 13),
  // Stage 14: r
  row("r", [...VOWELS, ...VOWELS_E, ...VOWELS_EU], 14),
  // Stage 15: s
  row("s", [...VOWELS, ...VOWELS_E, ...VOWELS_EU], 15),
  // Stage 16: t
  row("t", [...VOWELS, ...VOWELS_E, ...VOWELS_EU], 16),
  // Stage 17: v
  row("v", [...VOWELS, ...VOWELS_E, ...VOWELS_EU], 17),
  // Stage 18: w (rare in French, loanwords)
  row("w", [...VOWELS], 18),
  // Stage 19: x (rare in French onset)
  row("x", [...VOWELS], 19),
  // Stage 20: y
  row("y", [...VOWELS], 20),
  // Stage 21: z
  row("z", [...VOWELS], 21),

  // ── Consonant digraphs (stages 22–25) ──────────────────────────────────

  // Stage 22: CH — [ʃ] as in "chat"
  row("ch", [...VOWELS, ...VOWELS_E, ...VOWELS_EU], 22),
  // Stage 23: GN — [ɲ] as in "agneau"
  row("gn", [...VOWELS, ...VOWELS_E], 23),
  // Stage 24: PH — [f] as in "photo"
  row("ph", [...VOWELS, ...VOWELS_E, ...VOWELS_EU], 24),
  // Stage 25: QU — [k] as in "qui"
  row("qu", [...VOWELS, ...VOWELS_E], 25),
];

// ── Extended vowels (ou, oi, eu, nasal) for common consonants ─────────────
// Stages 26–31: extended vowel combinations

const EXTENDED_CONSONANTS = [
  "b", "c", "d", "f", "g", "j", "l", "m", "n", "p", "r", "s", "t", "v", "ch", "ph",
] as const;

const EXTENDED_VOWELS: { vowels: readonly string[]; key: string; stage: number }[] = [
  { vowels: VOWELS_OU, key: "ou", stage: 26 },
  { vowels: VOWELS_OI, key: "oi", stage: 27 },
  { vowels: VOWELS_EU, key: "eu", stage: 28 },
  { vowels: VOWELS_NASAL, key: "nasal", stage: 29 },
];

// Additional rows for extended vowel combinations
export const FRENCH_EXTENDED_ROWS: SyllableRow[] = EXTENDED_CONSONANTS.flatMap((c) =>
  EXTENDED_VOWELS.map(({ vowels, key, stage }) => ({
    consonant: `${c}+${key}`,
    syllables: vowels.map((v) => c + v),
    stage,
  }))
);

// ── All rows combined ─────────────────────────────────────────────────────

export const ALL_FRENCH_SYLLABLES: SyllableRow[] = [
  ...FRENCH_SYLLABLE_ROWS,
  ...FRENCH_EXTENDED_ROWS,
];

// Number of syllable introduction stages (stages where new syllable rows appear)
export const SYLLABLE_INTRO_STAGES = 29;
