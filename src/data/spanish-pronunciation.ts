// Spanish pronunciation patterns: phoneme breakdowns for common words.
// Uses the same WordPronunciation interface as French.

import type { WordPronunciation } from "./pronunciation";

// Multi-letter combinations that produce a single sound.
// Ordered longest-first so we match greedily.
const SPANISH_COMBINATIONS: { pattern: string; sound: string }[] = [
  { pattern: "gue", sound: "/ge/ (g + e)" },
  { pattern: "gui", sound: "/gi/ (g + i)" },
  { pattern: "qu", sound: "/k/ (k sound)" },
  { pattern: "ch", sound: "/ch/ (like 'ch' in 'church')" },
  { pattern: "ll", sound: "/j/ (like 'y' in 'yes')" },
  { pattern: "rr", sound: "/rr/ (trilled r)" },
  { pattern: "ce", sound: "/se/ (soft c)" },
  { pattern: "ci", sound: "/si/ (soft c)" },
  { pattern: "za", sound: "/sa/ (z → s in Latin America)" },
  { pattern: "ze", sound: "/se/ (z → s in Latin America)" },
  { pattern: "zi", sound: "/si/ (z → s in Latin America)" },
  { pattern: "zo", sound: "/so/ (z → s in Latin America)" },
  { pattern: "zu", sound: "/su/ (z → s in Latin America)" },
  { pattern: "ny", sound: "/ñ/ (like 'ny' in 'canyon')" },
];

// Individual letter sounds in Spanish
const LETTER_SOUNDS: Record<string, string> = {
  a: "/a/ (like 'a' in 'father')",
  e: "/e/ (like 'e' in 'bet')",
  i: "/i/ (like 'ee' in 'see')",
  o: "/o/ (like 'o' in 'more')",
  u: "/u/ (like 'oo' in 'food')",
  b: "/b/ (like 'b' in 'bat')",
  c: "/k/ (before a, o, u) or /s/ (before e, i)",
  d: "/d/ (like 'd' in 'dog')",
  f: "/f/ (like 'f' in 'fun')",
  g: "/g/ (before a, o, u) or /x/ (before e, i)",
  h: "(silent)",
  j: "/x/ (like 'h' in 'hot')",
  k: "/k/ (like 'k' in 'key')",
  l: "/l/ (like 'l' in 'love')",
  m: "/m/ (like 'm' in 'man')",
  n: "/n/ (like 'n' in 'no')",
  ñ: "/ñ/ (like 'ny' in 'canyon')",
  p: "/p/ (like 'p' in 'pat')",
  q: "/k/ (always followed by u)",
  r: "/ɾ/ (single tap)",
  rr: "/r/ (trilled)",
  s: "/s/ (like 's' in 'sun')",
  t: "/t/ (like 't' in 'top')",
  v: "/b/ (same as b in Spanish)",
  w: "/w/ (like 'w' in 'water')",
  y: "/j/ (like 'y' in 'yes')",
  z: "/s/ (Latin America) or /θ/ (Spain)",
};

function analyzeSpanishWord(word: string): WordPronunciation {
  const groups: { text: string; sound: string; start: number; end: number }[] = [];
  const silent: { text: string; start: number; end: number }[] = [];
  let i = 0;
  const lower = word.toLowerCase();

  while (i < word.length) {
    let matched = false;

    // Try combinations longest-first
    for (const combo of SPANISH_COMBINATIONS) {
      if (lower.startsWith(combo.pattern, i)) {
        groups.push({ text: word.slice(i, i + combo.pattern.length), sound: combo.sound, start: i, end: i + combo.pattern.length });
        i += combo.pattern.length;
        matched = true;
        break;
      }
    }

    if (matched) continue;

    // Individual letter
    const ch = lower[i];
    if (ch === "h") {
      silent.push({ text: word[i], start: i, end: i + 1 });
      i++;
    } else {
      const sound = LETTER_SOUNDS[ch] || `/${ch}/`;
      groups.push({ text: word[i], sound, start: i, end: i + 1 });
      i++;
    }
  }

  const explanation = groups.map((g) => `${g.text} → ${g.sound}`).join(", ");
  return { groups, silent, explanation };
}

// Common Spanish words with pronunciation breakdowns
const SPANISH_PRONUNCIATION_DB: Record<string, WordPronunciation> = {};

const COMMON_WORDS = [
  "hola", "adiós", "gracias", "por favor", "buenos", "días", "tardes", "noches",
  "cómo", "está", "bien", "mal", "agua", "pan", "leche", "café",
  "casa", "escuela", "trabajo", "amigo", "familia", "ciudad", "país",
  "perro", "gato", "libro", "mesa", "silla", "puerta", "ventana",
  "coche", "tren", "autobús", "avión", "bicicleta",
  "comida", "restaurante", "tienda", "hospital", "banco",
  "tiempo", "sol", "lluvia", "nieve", "viento",
  "grande", "pequeño", "bueno", "malo", "nuevo", "viejo",
  "uno", "dos", "tres", "cuatro", "cinco", "seis", "siete", "ocho", "nueve", "diez",
  "lunes", "martes", "miércoles", "jueves", "viernes", "sábado", "domingo",
  "enero", "febrero", "marzo", "abril", "mayo", "junio",
  "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre",
];

for (const word of COMMON_WORDS) {
  SPANISH_PRONUNCIATION_DB[word] = analyzeSpanishWord(word);
}

export function getSpanishPronunciation(word: string): WordPronunciation {
  const key = word.toLowerCase();
  if (SPANISH_PRONUNCIATION_DB[key]) return SPANISH_PRONUNCIATION_DB[key];
  return analyzeSpanishWord(word);
}

export function hasSpanishPronunciation(word: string): boolean {
  return word.toLowerCase() in SPANISH_PRONUNCIATION_DB;
}

export function getSpanishCombinations() {
  return SPANISH_COMBINATIONS;
}

export function getSpanishLetterSounds() {
  return LETTER_SOUNDS;
}
