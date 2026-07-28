// Complete German syllable rows: every consonant × every vowel sound.
// Each row = one consonant/cluster paired with core German vowels + umlauts.
// Only real, pronounceable German syllable combinations are included.
// Stage assignments create a progressive phonics curriculum (stages 1–24).

export interface SyllableRow {
  consonant: string;
  syllables: string[];
  stage?: number;
}

const VOWELS = ["a", "e", "i", "o", "u"] as const;
const UMLAUTS = ["ä", "ö", "ü"] as const;
const DIPHTHONGS = ["ei", "ie", "au", "eu", "äu"] as const;

function row(c: string, vowels: readonly string[], stage: number): SyllableRow {
  return { consonant: c, syllables: vowels.map((v) => c + v), stage };
}

// ── Single consonants (stages 1–18) ──────────────────────────────────────

export const GERMAN_SYLLABLE_ROWS: SyllableRow[] = [
  // Stage 1: b
  row("b", [...VOWELS, ...UMLAUTS], 1),
  // Stage 2: c (only in loanwords/ch sounds)
  row("c", [...VOWELS], 2),
  // Stage 3: d
  row("d", [...VOWELS, ...UMLAUTS], 3),
  // Stage 4: f
  row("f", [...VOWELS, ...UMLAUTS], 4),
  // Stage 5: g
  row("g", [...VOWELS, ...UMLAUTS], 5),
  // Stage 6: h
  row("h", [...VOWELS, ...UMLAUTS], 6),
  // Stage 7: j — [j] as in "Ja"
  row("j", [...VOWELS], 7),
  // Stage 8: k
  row("k", [...VOWELS, ...UMLAUTS], 8),
  // Stage 9: l
  row("l", [...VOWELS, ...UMLAUTS], 9),
  // Stage 10: m
  row("m", [...VOWELS, ...UMLAUTS], 10),
  // Stage 11: n
  row("n", [...VOWELS, ...UMLAUTS], 11),
  // Stage 12: p
  row("p", [...VOWELS, ...UMLAUTS], 12),
  // Stage 13: r
  row("r", [...VOWELS, ...UMLAUTS], 13),
  // Stage 14: s — before vowel = [z], before consonant = [s]
  row("s", [...VOWELS, ...UMLAUTS], 14),
  // Stage 15: t
  row("t", [...VOWELS, ...UMLAUTS], 15),
  // Stage 16: v — [f] in German
  row("v", [...VOWELS], 16),
  // Stage 17: w — [v] as in "Wasser"
  row("w", [...VOWELS, ...UMLAUTS], 17),
  // Stage 18: z — [ts] as in "Zeit"
  row("z", [...VOWELS, ...UMLAUTS], 18),

  // ── Consonant clusters (stages 19–24) ──────────────────────────────────

  // Stage 19: SCH — [ʃ] as in "Schule"
  row("sch", [...VOWELS, ...UMLAUTS], 19),
  // Stage 20: CH — [ç] after front vowels, [x] after back vowels
  row("ch", [...VOWELS, ...UMLAUTS], 20),
  // Stage 21: CK — [k] as in "Clock"
  row("ck", [...VOWELS], 21),
  // Stage 22: PF — [pf] as in "Pfund"
  row("pf", [...VOWELS], 22),
  // Stage 23: TH — [t] as in "Tier" (h is silent)
  row("th", [...VOWELS], 23),
  // Stage 24: SP — [ʃp] as in "Spiel"
  row("sp", [...VOWELS], 24),
  // Stage 24: ST — [ʃt] as in "Stuhl"
  row("st", [...VOWELS], 24),
];

// ── Extended vowels (diphthongs) for common consonants ────────────────────
// Stages 25–27: diphthong combinations

const EXTENDED_CONSONANTS = [
  "b", "d", "f", "g", "h", "k", "l", "m", "n", "p", "r", "s", "t", "w", "z",
  "sch", "ch",
] as const;

const EXTENDED_VOWELS: { vowels: readonly string[]; key: string; stage: number }[] = [
  { vowels: DIPHTHONGS, key: "diphthong", stage: 25 },
];

// Additional rows for diphthong combinations
export const GERMAN_EXTENDED_ROWS: SyllableRow[] = EXTENDED_CONSONANTS.flatMap((c) =>
  EXTENDED_VOWELS.map(({ vowels, key, stage }) => ({
    consonant: `${c}+${key}`,
    syllables: vowels.map((v) => c + v),
    stage,
  }))
);

// ── All rows combined ─────────────────────────────────────────────────────

export const ALL_GERMAN_SYLLABLES: SyllableRow[] = [
  ...GERMAN_SYLLABLE_ROWS,
  ...GERMAN_EXTENDED_ROWS,
];

// Number of syllable introduction stages (stages where new syllable rows appear)
export const SYLLABLE_INTRO_STAGES = 25;
