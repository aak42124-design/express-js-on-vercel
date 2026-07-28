// German pronunciation highlighting rules.
// Mirrors the structure of French pronunciation.ts but with German phoneme patterns.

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

// Multi-letter combinations that produce a single sound in German.
// Ordered longest-first for greedy matching.
const GERMAN_COMBINATIONS: { pattern: string; sound: string }[] = [
  // Three-letter combos
  { pattern: "sch", sound: "/ʃ/ (like 'shoe')" },
  { pattern: "chs", sound: "/ks/ (like 'books')" },
  { pattern: "eig", sound: "/aɪ̯/ (like 'eye')" },
  { pattern: "euch", sound: "/ɔʏ̯/ (like 'boy')" },
  { pattern: "ieu", sound: "/i̯eː/" },
  // Two-letter combos
  { pattern: "ch", sound: "/ç/ or /x/ (like 'Bach')" },
  { pattern: "pf", sound: "/pf/ (like 'cupful')" },
  { pattern: "tz", sound: "/ts/ (like 'cats')" },
  { pattern: "ei", sound: "/aɪ̯/ (like 'eye')" },
  { pattern: "ai", sound: "/aɪ̯/ (like 'eye')" },
  { pattern: "au", sound: "/aʊ̯/ (like 'cow')" },
  { pattern: "eu", sound: "/ɔʏ̯/ (like 'boy')" },
  { pattern: "äu", sound: "/ɔʏ̯/ (like 'boy')" },
  { pattern: "ie", sound: "/iː/ (long 'ee')" },
  { pattern: "ee", sound: "/iː/ (long 'ee')" },
  { pattern: "ah", sound: "/aː/ (long 'ah')" },
  { pattern: "eh", sound: "/eː/ (long 'ay')" },
  { pattern: "oh", sound: "/oː/ (long 'oh')" },
  { pattern: "uh", sound: "/uː/ (long 'oo')" },
  { pattern: "ö", sound: "/øː/ (rounded 'e')" },
  { pattern: "ä", sound: "/ɛː/ (like 'bed')" },
  { pattern: "qu", sound: "/kv/ (like 'queen')" },
  { pattern: "sp", sound: "/ʃp/ (like 'speak')" },
  { pattern: "st", sound: "/ʃt/ (like 'stop')" },
  { pattern: "ig", sound: "/ɪç/ (like 'ig' at end)" },
  { pattern: "ung", sound: "/ʊŋ/ (like 'ung')" },
  { pattern: "tion", sound: "/tsi̯oːn/ (like 'tion')" },
  { pattern: "ss", sound: "/s/ (like 'miss')" },
  { pattern: "ß", sound: "/s/ (sharp 's')" },
];

// German does NOT have silent final letters like French.
// But "e" at the end of words is often schwa /ə/ (unstressed)
// and "-en" endings are often reduced.

function isGermanVowel(ch: string): boolean {
  return "aeiouyäöü".includes(ch.toLowerCase());
}

export function analyzeGermanWord(word: string): WordPronunciation {
  const lower = word.toLowerCase();
  const groups: PhonemeGroup[] = [];
  const silent: SilentLetter[] = [];
  let i = 0;

  while (i < lower.length) {
    let matched = false;
    for (const combo of GERMAN_COMBINATIONS) {
      if (lower.indexOf(combo.pattern, i) === i) {
        groups.push({
          text: lower.slice(i, i + combo.pattern.length),
          sound: combo.sound,
          start: i,
          end: i + combo.pattern.length,
        });
        i += combo.pattern.length;
        matched = true;
        break;
      }
    }
    if (!matched) i++;
  }

  // German final "-e" is schwa (unstressed)
  if (lower.length > 2 && lower.endsWith("e")) {
    const secondLast = lower[lower.length - 2];
    if (!isGermanVowel(secondLast) || secondLast === "e") {
      const alreadyInGroup = groups.some(g => g.end === lower.length);
      if (!alreadyInGroup) {
        silent.push({ text: "e", start: lower.length - 1, end: lower.length });
      }
    }
  }

  // German final "-en" is often reduced
  if (lower.endsWith("en") && lower.length > 3) {
    const alreadyInGroup = groups.some(g => g.end === lower.length);
    if (!alreadyInGroup) {
      silent.push({ text: "en", start: lower.length - 2, end: lower.length });
    }
  }

  const parts: string[] = [];
  if (groups.length > 0) {
    parts.push(groups.map((g) => `"${g.text}" → ${g.sound}`).join("; "));
  }
  if (silent.length > 0) {
    parts.push(`unstressed: ${silent.map((s) => `"${s.text}"`).join(", ")}`);
  }
  const explanation = parts.join(". ") || "pronounced as written";

  return { groups, silent, explanation };
}

export interface HighlightSegment {
  text: string;
  type: "normal" | "combo" | "silent" | "nasal";
  sound?: string;
}

export function highlightGermanWord(word: string): HighlightSegment[] {
  const analysis = analyzeGermanWord(word);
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

export function germanWordBreakdown(word: string): WordBreakdown {
  const cleaned = word.replace(/[.,;:!?«»""'()–—]/g, "");
  if (!cleaned) return { word, segments: [{ text: word, type: "normal" }], explanation: "" };
  return {
    word: cleaned,
    segments: highlightGermanWord(cleaned),
    explanation: analyzeGermanWord(cleaned).explanation,
  };
}
