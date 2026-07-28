export interface PhonemeGroup {
  text: string;
  sound: string;
  start: number;
  end: number;
}

export interface SilentLetter {
  text: string;
  start: number;
  end: number;
}

export interface WordPronunciation {
  groups: PhonemeGroup[];
  silent: SilentLetter[];
  explanation: string;
}

// Multi-letter combinations that produce a single sound.
// Ordered longest-first so we match greedily.
const COMBINATIONS: { pattern: string; sound: string }[] = [
  { pattern: "eaux", sound: "/o/ (like 'oh')" },
  { pattern: "eau", sound: "/o/ (like 'oh')" },
  { pattern: "aux", sound: "/o/ (like 'oh')" },
  { pattern: "ail", sound: "/aj/ (like 'eye')" },
  { pattern: "eil", sound: "/ɛj/ (like 'ay')" },
  { pattern: "euil", sound: "/œj/ (like 'uh-y')" },
  { pattern: "ouil", sound: "/uj/ (like 'oo-y')" },
  { pattern: "ill", sound: "/ij/ (like 'y' in 'yes')" },
  { pattern: "ain", sound: "/ɛ̃/ (nasal 'an')" },
  { pattern: "ein", sound: "/ɛ̃/ (nasal 'an')" },
  { pattern: "oin", sound: "/wɛ̃/ (nasal 'wan')" },
  { pattern: "aim", sound: "/ɛ̃/ (nasal 'an')" },
  { pattern: "ien", sound: "/jɛ̃/ (nasal 'yan')" },
  { pattern: "an", sound: "/ɑ̃/ (nasal 'ahn')" },
  { pattern: "am", sound: "/ɑ̃/ (nasal 'ahn')" },
  { pattern: "en", sound: "/ɑ̃/ (nasal 'ahn')" },
  { pattern: "em", sound: "/ɑ̃/ (nasal 'ahn')" },
  { pattern: "on", sound: "/ɔ̃/ (nasal 'ohn')" },
  { pattern: "om", sound: "/ɔ̃/ (nasal 'ohn')" },
  { pattern: "in", sound: "/ɛ̃/ (nasal 'an')" },
  { pattern: "im", sound: "/ɛ̃/ (nasal 'an')" },
  { pattern: "un", sound: "/œ̃/ (nasal 'uhn')" },
  { pattern: "um", sound: "/œ̃/ (nasal 'uhn')" },
  { pattern: "ou", sound: "/u/ (like 'food')" },
  { pattern: "oi", sound: "/wa/ (like 'wa' in 'water')" },
  { pattern: "oy", sound: "/waj/ (like 'wa-y')" },
  { pattern: "ai", sound: "/ɛ/ (like 'bed')" },
  { pattern: "ei", sound: "/ɛ/ (like 'bed')" },
  { pattern: "au", sound: "/o/ (like 'oh')" },
  { pattern: "eu", sound: "/ø/ or /œ/ (rounded 'uh')" },
  { pattern: "oe", sound: "/œ/ (like 'uh' rounded)" },
  { pattern: "ch", sound: "/ʃ/ (like 'shoe')" },
  { pattern: "ph", sound: "/f/ (like 'phone')" },
  { pattern: "th", sound: "/t/ (like 'tea')" },
  { pattern: "gn", sound: "/ɲ/ (like 'canyon')" },
  { pattern: "qu", sound: "/k/ (like 'kite')" },
  { pattern: "gu", sound: "/g/ (like 'go')" },
  { pattern: "ss", sound: "/s/ (like 'sun')" },
  { pattern: "ti", sound: "/sj/ (like 'see' before vowel)" },
  { pattern: "ay", sound: "/ɛ/ (like 'bed')" },
  { pattern: "ey", sound: "/ɛ/ (like 'bed')" },
  { pattern: "uy", sound: "/ɥi/ (like 'wee')" },
  { pattern: "er", sound: "/e/ (like 'play') — at end of word" },
  { pattern: "ez", sound: "/e/ (like 'play')" },
  { pattern: "ed", sound: "/e/ (like 'play') — at end of word" },
];

const SILENT_FINAL = new Set(["e", "s", "t", "d", "x", "z", "p", "g", "c"]);

export function analyzeWord(word: string): WordPronunciation {
  const lower = word.toLowerCase();
  const groups: PhonemeGroup[] = [];
  const silent: SilentLetter[] = [];
  let i = 0;
  const consumed: boolean[] = new Array(lower.length).fill(false);

  while (i < lower.length) {
    let matched = false;
    for (const combo of COMBINATIONS) {
      const idx = lower.indexOf(combo.pattern, i);
      if (idx === i) {
        groups.push({
          text: lower.slice(idx, idx + combo.pattern.length),
          sound: combo.sound,
          start: idx,
          end: idx + combo.pattern.length,
        });
        for (let j = idx; j < idx + combo.pattern.length; j++) consumed[j] = true;
        i += combo.pattern.length;
        matched = true;
        break;
      }
    }
    if (!matched) i++;
  }

  if (lower.length > 1) {
    const last = lower[lower.length - 1];
    const secondLast = lower[lower.length - 2];
    if (last === "e" && !isVowel(secondLast) && !isNasalPreceded(secondLast, lower)) {
      const alreadyInGroup = groups.some(g => g.end === lower.length);
      if (!alreadyInGroup) {
        silent.push({ text: last, start: lower.length - 1, end: lower.length });
      }
    } else if (SILENT_FINAL.has(last) && last !== "e") {
      const isPartOfGroup = groups.some(
        (g) => g.end === lower.length && g.text.includes(last)
      );
      if (!isPartOfGroup) {
        silent.push({ text: last, start: lower.length - 1, end: lower.length });
      }
    }
    if (lower.endsWith("ent") && lower.length > 4) {
      const alreadySilent = silent.some(s => s.start === lower.length - 3);
      if (!alreadySilent) {
        silent.push({ text: "ent", start: lower.length - 3, end: lower.length });
      }
    }
  }

  const parts: string[] = [];
  if (groups.length > 0) {
    parts.push(groups.map((g) => `"${g.text}" → ${g.sound}`).join("; "));
  }
  if (silent.length > 0) {
    parts.push(`silent: ${silent.map((s) => `"${s.text}"`).join(", ")}`);
  }
  const explanation = parts.join(". ") || "pronounced as written";

  return { groups, silent, explanation };
}

function isNasalPreceded(ch: string, word: string): boolean {
  return false;
}

function isVowel(ch: string): boolean {
  return "aeiouy".includes(ch);
}

export interface HighlightSegment {
  text: string;
  type: "normal" | "combo" | "silent" | "nasal";
  sound?: string;
}

export function highlightWord(word: string): HighlightSegment[] {
  const analysis = analyzeWord(word);
  const lower = word.toLowerCase();
  const segments: HighlightSegment[] = [];
  const marks: { type: "combo" | "silent" | "nasal"; start: number; end: number; sound?: string }[] = [
    ...analysis.groups.map((g) => ({
      type: g.sound.includes("nasal") ? "nasal" as const : "combo" as const,
      start: g.start,
      end: g.end,
      sound: g.sound,
    })),
    ...analysis.silent.map((s) => ({
      type: "silent" as const,
      start: s.start,
      end: s.end,
    })),
  ];
  marks.sort((a, b) => a.start - b.start);

  let pos = 0;
  for (const m of marks) {
    if (m.start > pos) {
      segments.push({ text: lower.slice(pos, m.start), type: "normal" });
    }
    segments.push({
      text: lower.slice(m.start, m.end),
      type: m.type,
      sound: m.sound,
    });
    pos = m.end;
  }
  if (pos < lower.length) {
    segments.push({ text: lower.slice(pos), type: "normal" });
  }
  return segments;
}

export interface WordBreakdown {
  word: string;
  segments: HighlightSegment[];
  explanation: string;
}

export function wordBreakdown(word: string): WordBreakdown {
  const cleaned = word.replace(/[.,;:!?«»""'()–—]/g, "");
  if (!cleaned) return { word, segments: [{ text: word, type: "normal" }], explanation: "" };
  return {
    word: cleaned,
    segments: highlightWord(cleaned),
    explanation: analyzeWord(cleaned).explanation,
  };
}

export interface TimedPhoneme {
  text: string;
  type: "normal" | "combo" | "silent" | "nasal";
  sound?: string;
  duration: number;
}

export function wordToTimedPhonemes(word: string, baseDuration: number = 500): TimedPhoneme[] {
  const segments = highlightWord(word);
  const totalChars = segments.reduce((sum, s) => sum + s.text.length, 0);
  return segments.map((s) => ({
    ...s,
    duration: Math.max(80, (s.text.length / totalChars) * baseDuration),
  }));
}

export function splitSentence(text: string): string[] {
  return text.match(/[^\s]+|\s+/g) ?? [];
}

export function isWordToken(t: string): boolean {
  return /\w/.test(t) && !/^\s+$/.test(t);
}

export function cleanToken(t: string): string {
  return t.replace(/[.,;:!?«»""'()–—]/g, "");
}
