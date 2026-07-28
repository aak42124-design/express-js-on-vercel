// English pronunciation highlighting rules.
// Mirrors the structure of German pronunciation.ts but with English phoneme patterns.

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

const ENGLISH_COMBINATIONS: { pattern: string; sound: string }[] = [
  { pattern: "igh", sound: "/aɪ/ (like 'high')" },
  { pattern: "ough", sound: "/oʊ/ (like 'though')" },
  { pattern: "tion", sound: "/ʃən/ (like 'nation')" },
  { pattern: "sion", sound: "/ʒən/ (like 'vision')" },
  { pattern: "ight", sound: "/aɪt/ (like 'light')" },
  { pattern: "ould", sound: "/ʊd/ (like 'would')" },
  { pattern: "ough", sound: "/ʌf/ (like 'enough')" },
  { pattern: "ch", sound: "/tʃ/ (like 'chat')" },
  { pattern: "sh", sound: "/ʃ/ (like 'ship')" },
  { pattern: "th", sound: "/θ/ or /ð/ (like 'think')" },
  { pattern: "wh", sound: "/w/ (like 'what')" },
  { pattern: "ck", sound: "/k/ (like 'back')" },
  { pattern: "ng", sound: "/ŋ/ (like 'sing')" },
  { pattern: "ph", sound: "/f/ (like 'phone')" },
  { pattern: "gh", sound: "/f/ (like 'laugh')" },
  { pattern: "ai", sound: "/eɪ/ (like 'rain')" },
  { pattern: "ay", sound: "/eɪ/ (like 'day')" },
  { pattern: "ea", sound: "/iː/ (like 'read')" },
  { pattern: "ee", sound: "/iː/ (like 'tree')" },
  { pattern: "oa", sound: "/oʊ/ (like 'boat')" },
  { pattern: "ou", sound: "/aʊ/ (like 'house')" },
  { pattern: "ow", sound: "/oʊ/ or /aʊ/ (like 'know')" },
  { pattern: "oo", sound: "/uː/ (like 'food')" },
  { pattern: "au", sound: "/ɔː/ (like 'caught')" },
  { pattern: "aw", sound: "/ɔː/ (like 'saw')" },
  { pattern: "oi", sound: "/ɔɪ/ (like 'coin')" },
  { pattern: "oy", sound: "/ɔɪ/ (like 'boy')" },
  { pattern: "qu", sound: "/kw/ (like 'queen')" },
  { pattern: "wr", sound: "/r/ (w is silent in 'write')" },
  { pattern: "kn", sound: "/n/ (k is silent in 'knee')" },
  { pattern: "gn", sound: "/n/ (g is silent in 'gnat')" },
  { pattern: "mb", sound: "/m/ (b is silent in 'lamb')" },
  { pattern: "mn", sound: "/m/ (n is silent in 'column')" },
  { pattern: "ed", sound: "/d/ or /t/ or /ɪd/" },
];

function isEnglishVowel(ch: string): boolean {
  return "aeiouy".includes(ch.toLowerCase());
}

export function analyzeEnglishWord(word: string): WordPronunciation {
  const lower = word.toLowerCase();
  const groups: PhonemeGroup[] = [];
  const silent: SilentLetter[] = [];
  let i = 0;

  while (i < lower.length) {
    let matched = false;
    for (const combo of ENGLISH_COMBINATIONS) {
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

  if (lower.length > 3 && lower.endsWith("e") && !lower.endsWith("le")) {
    const secondLast = lower[lower.length - 2];
    if (!isEnglishVowel(secondLast)) {
      const alreadyInGroup = groups.some(g => g.end === lower.length);
      if (!alreadyInGroup) {
        silent.push({ text: "e", start: lower.length - 1, end: lower.length });
      }
    }
  }

  if (lower.startsWith("kn")) {
    const alreadyInGroup = groups.some(g => g.start === 0 && g.end === 2);
    if (!alreadyInGroup) {
      silent.push({ text: "k", start: 0, end: 1 });
    }
  }

  if (lower.startsWith("wr")) {
    const alreadyInGroup = groups.some(g => g.start === 0 && g.end === 2);
    if (!alreadyInGroup) {
      silent.push({ text: "w", start: 0, end: 1 });
    }
  }

  if (lower.startsWith("gn")) {
    const alreadyInGroup = groups.some(g => g.start === 0 && g.end === 2);
    if (!alreadyInGroup) {
      silent.push({ text: "g", start: 0, end: 1 });
    }
  }

  if (lower.endsWith("mb") && lower.length > 2) {
    const alreadyInGroup = groups.some(g => g.end === lower.length);
    if (!alreadyInGroup) {
      silent.push({ text: "b", start: lower.length - 1, end: lower.length });
    }
  }

  if (lower.endsWith("lk") || lower.endsWith("lm") || lower.endsWith("ln")) {
    const lPos = lower.length - 2;
    if (lPos >= 0 && lower[lPos] === "l") {
      const alreadyInGroup = groups.some(g => g.start <= lPos && g.end > lPos);
      if (!alreadyInGroup) {
        silent.push({ text: "l", start: lPos, end: lPos + 1 });
      }
    }
  }

  if (lower.startsWith("h") && lower.length > 2) {
    const nextChar = lower[1];
    if (nextChar === "o" || nextChar === "e") {
      const alreadyInGroup = groups.some(g => g.start === 0);
      if (!alreadyInGroup) {
        silent.push({ text: "h", start: 0, end: 1 });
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

export interface HighlightSegment {
  text: string;
  type: "normal" | "combo" | "silent" | "nasal";
  sound?: string;
}

export function highlightEnglishWord(word: string): HighlightSegment[] {
  const analysis = analyzeEnglishWord(word);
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
