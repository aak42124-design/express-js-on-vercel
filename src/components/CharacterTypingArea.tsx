import React, { useEffect, useRef, useState, useCallback, useMemo } from "react";
import GermanCharKeyboard from "./GermanCharKeyboard";

type PronunciationType = "normal" | "combo" | "silent" | "nasal";

interface Props {
  text: string;
  translation: string;
  secondaryTranslation?: string;
  secondaryDir?: "ltr" | "rtl";
  targetLang?: "french" | "arabic" | "german" | "spanish" | "english";
  getPronunciationType?: (index: number) => PronunciationType;
  onProgress?: (progress: number) => void;
  onComplete: (result: { accuracy: number; wpm: number; allCorrect: boolean }) => void;
}

// Normalize a single character for comparison (case-insensitive, accent-forgiving)
const FRENCH_ACCENT_MAP: Record<string, string> = {
  à: "a", â: "a", á: "a",
  è: "e", é: "e", ê: "e", ë: "e",
  î: "i", ï: "i", ì: "i", í: "i",
  ô: "o", ò: "o", ó: "o",
  ù: "u", û: "u", ú: "u",
  ç: "c",
  œ: "oe", æ: "ae",
  ñ: "n",
};

const GERMAN_ACCENT_MAP: Record<string, string> = {
  ä: "ae", ö: "oe", ü: "ue",
  ß: "ss",
  Ä: "ae", Ö: "oe", Ü: "ue",
};

function normChar(c: string, targetLang: string): string {
  const lower = c.toLowerCase();
  if (targetLang === "german") {
    return GERMAN_ACCENT_MAP[lower] ?? lower;
  }
  return FRENCH_ACCENT_MAP[lower] ?? lower;
}

// Arabic Unicode ranges: letters (0600–06FF), supplemental (0750–077F, 08A0–08FF, FB50–FDFF, FE70–FEFF)
const ARABIC_CHAR_RE = /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]/;

function isArabicChar(c: string): boolean {
  return ARABIC_CHAR_RE.test(c);
}

/**
 * Group text into runs of Arabic vs non-Arabic characters.
 * Used for non-Arabic target languages where inline Arabic appears.
 * Arabic characters MUST be kept together so the browser can apply
 * cursive joining (initial/medial/final forms).
 */
function groupText(text: string): { text: string; isArabic: boolean; start: number; end: number }[] {
  const groups: { text: string; isArabic: boolean; start: number; end: number }[] = [];
  let current = "";
  let currentIsArabic: boolean | null = null;
  let startIdx = 0;

  for (let i = 0; i < text.length; i++) {
    const char = text[i];
    const charIsArabic = isArabicChar(char);
    if (currentIsArabic !== null && charIsArabic !== currentIsArabic) {
      groups.push({ text: current, isArabic: currentIsArabic, start: startIdx, end: startIdx + current.length });
      current = "";
      startIdx = i;
    }
    current += char;
    currentIsArabic = charIsArabic;
  }
  if (current) {
    groups.push({ text: current, isArabic: currentIsArabic ?? false, start: startIdx, end: startIdx + current.length });
  }
  return groups;
}

// Check if two characters match (case-insensitive, accent-forgiving)
function charsMatch(typed: string, expected: string, targetLang: string): boolean {
  if (typed === expected) return true; // exact match first (fast path)
  return normChar(typed, targetLang) === normChar(expected, targetLang);
}

/** Trigger short haptic vibration on wrong input (if available) */
function hapticWrong(): void {
  try {
    if (navigator.vibrate) {
      navigator.vibrate(30);
    }
  } catch {
    // Ignore — not supported
  }
}

// ─── Single character renderer ───────────────────────────────────────────────
function CharSpan({
  char, state, index, dimColor,
}: {
  char: string;
  state: "correct" | "wrong" | "current" | "future";
  index: number;
  dimColor: string;
}) {
  if (char === " ") {
    return (
      <span key={`s${index}`} className="inline-block" style={{ width: "0.55em" }}>
        {state === "current" ? (
          <span className="inline-block w-[2px] h-[1.1em] bg-[#B8A9E8] align-middle animate-blink-cursor" style={{ boxShadow: "0 0 8px rgba(184,169,232,0.6)" }} />
        ) : (
          "\u00A0"
        )}
      </span>
    );
  }

  switch (state) {
    case "correct":
      return <span key={`c${index}`} className="text-white transition-colors duration-150">{char}</span>;
    case "wrong":
      return <span key={`w${index}`} className="text-[#ff4444] underline decoration-[#ff4444] decoration-2 underline-offset-4 transition-colors duration-150">{char}</span>;
    case "current":
      return (
        <span key={`r${index}`} className="text-white/80 transition-colors duration-150">
          <span className="inline-block w-[2px] h-[1.1em] bg-[#B8A9E8] align-middle animate-blink-cursor -ml-[1px]" style={{ boxShadow: "0 0 8px rgba(184,169,232,0.6)" }} />
          <span>{char}</span>
        </span>
      );
    default:
      return <span key={`f${index}`} className="transition-colors duration-150" style={{ color: dimColor }}>{char}</span>;
  }
}

// ─── Cursor-end sentinel ─────────────────────────────────────────────────────
const CursorEnd = () => (
  <span className="inline-block w-[2px] h-[1.1em] bg-[#B8A9E8] align-middle animate-blink-cursor" style={{ boxShadow: "0 0 8px rgba(184,169,232,0.6)" }} />
);

export default function CharacterTypingArea({ text, translation, secondaryTranslation, secondaryDir = "ltr", targetLang = "french", getPronunciationType, onProgress, onComplete }: Props) {
  const [typed, setTyped] = useState("");
  const [startTime, setStartTime] = useState<number | null>(null);
  const [elapsed, setElapsed] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const completedRef = useRef(false);

  const normText = useMemo(() => text.normalize("NFC"), [text]);
  const isArabicLang = targetLang === "arabic";
  const isComplete = typed.length >= normText.length;
  const totalKeystrokes = typed.length;
  const correctKeystrokes = useMemo(
    () => typed.split("").filter((c, i) => charsMatch(c, normText[i], targetLang)).length,
    [typed, normText, targetLang]
  );
  const accuracy = totalKeystrokes > 0 ? (correctKeystrokes / totalKeystrokes) * 100 : 100;
  const progress = Math.min(100, (typed.length / normText.length) * 100);
  const wpm = elapsed > 0 ? (typed.length / 5) / (elapsed / 60) : 0;
  const showTranslation = progress >= 50;
  const dimColor = "rgba(184,169,232,0.15)";

  useEffect(() => {
    onProgress?.(progress);
  }, [progress, onProgress]);

  useEffect(() => {
    if (startTime !== null && timerRef.current === null) {
      timerRef.current = setInterval(() => {
        setElapsed((Date.now() - startTime) / 1000);
      }, 100);
    }
    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [startTime]);

  useEffect(() => {
    if (isComplete && !completedRef.current) {
      completedRef.current = true;
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
      const finalWpm = elapsed > 0 ? (typed.length / 5) / (elapsed / 60) : 0;
      const allCorrect = typed.split("").every((c, i) => charsMatch(c, normText[i], targetLang));
      onComplete({ accuracy, wpm: finalWpm, allCorrect });
    }
  }, [isComplete, typed, normText, accuracy, elapsed, onComplete, targetLang]);

  useEffect(() => {
    const t = setTimeout(() => inputRef.current?.focus(), 100);
    return () => clearTimeout(t);
  }, []);

  const focusInput = useCallback(() => {
    inputRef.current?.focus();
  }, []);

  const handleGermanInsert = useCallback((char: string) => {
    const input = inputRef.current;
    if (!input || isComplete) return;
    const newValue = (input.value + char).slice(0, normText.length);
    input.value = newValue;
    // Trigger input event to update state
    const event = new Event("input", { bubbles: true });
    input.dispatchEvent(event);
    focusInput();
  }, [isComplete, normText.length, focusInput]);

  const handleInput = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      if (isComplete) {
        e.currentTarget.value = "";
        return;
      }
      const value = e.currentTarget.value;
      const newValue = value.slice(0, normText.length);

      // Check if the last typed character is wrong
      if (newValue.length > typed.length) {
        const lastIdx = newValue.length - 1;
        if (!charsMatch(newValue[lastIdx], normText[lastIdx], targetLang)) {
          hapticWrong();
        }
      }

      setTyped(newValue);
      setStartTime((prev) => prev ?? Date.now());
    },
    [isComplete, normText.length, typed, targetLang]
  );

  const getCharState = useCallback(
    (index: number): "correct" | "wrong" | "current" | "future" => {
      if (index < typed.length) {
        return charsMatch(typed[index], normText[index], targetLang) ? "correct" : "wrong";
      }
      if (index === typed.length) return "current";
      return "future";
    },
    [typed, normText, targetLang]
  );

  return (
    <div
      className="w-full cursor-text"
      style={{
        background: "#050505",
        position: "relative",
        touchAction: "manipulation",
        border: "1px solid rgba(184,169,232,0.18)",
        borderRadius: "16px",
        boxShadow: "0 0 40px rgba(184,169,232,0.08), inset 0 1px 0 rgba(184,169,232,0.12)",
      }}
      onClick={focusInput}
      onTouchStart={focusInput}
      role="textbox"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter") {
          e.preventDefault();
          inputRef.current?.focus();
        }
      }}
    >
      <input
        ref={inputRef}
        type="text"
        inputMode="text"
        dir="auto"
        onChange={handleInput}
        autoComplete="off"
        autoCorrect="off"
        autoCapitalize="off"
        spellCheck={false}
        aria-label="Typing input"
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          opacity: 0.01,
          cursor: "text",
          zIndex: 10,
        }}
      />

      {/* ── Text display ──────────────────────────────────────────────── */}
      <div
        className="text-center leading-relaxed tracking-wide flex flex-wrap justify-center gap-y-1 text-3xl sm:text-4xl font-bold px-4 py-10"
        style={{ fontFeatureSettings: '"liga" 1, "calt" 1', WebkitFontFeatureSettings: '"liga" 1, "calt" 1' }}
      >
        {isArabicLang ? (
          /* ── Arabic: all characters in one RTL span ────────────────
           * The entire text (including spaces and punctuation) lives in
           * a single dir="rtl" element so the Unicode bidirectional
           * algorithm handles word order, character order, and cursive
           * joining correctly.  No groupText, no isolation.            */
          <span dir="rtl" style={{ unicodeBidi: "isolate" }}>
            {normText.split("").map((char, i) => (
              <CharSpan key={i} char={char} state={getCharState(i)} index={i} dimColor={dimColor} />
            ))}
            {isComplete && <CursorEnd />}
          </span>
        ) : (
          /* ── Non-Arabic: groupText for inline Arabic within LTR ─── */
          groupText(normText).map((group, gi) => {
            const children: React.ReactNode[] = [];
            let groupHasCursor = false;

            for (let li = 0; li < group.text.length; li++) {
              const char = group.text[li];
              const charIndex = group.start + li;
              const state = getCharState(charIndex);

              if (char === " ") {
                children.push(
                  <span key={`s${charIndex}`} className="inline-block" style={{ width: "0.55em" }}>
                    {state === "current" ? (
                      <span className="inline-block w-[2px] h-[1.1em] bg-[#B8A9E8] align-middle animate-blink-cursor" style={{ boxShadow: "0 0 8px rgba(184,169,232,0.6)" }} />
                    ) : (
                      "\u00A0"
                    )}
                  </span>
                );
              } else if (state === "correct") {
                children.push(
                  <span key={`c${charIndex}`} className="text-white transition-colors duration-150">{char}</span>
                );
              } else if (state === "wrong") {
                children.push(
                  <span key={`w${charIndex}`} className="text-[#ff4444] underline decoration-[#ff4444] decoration-2 underline-offset-4 transition-colors duration-150">{char}</span>
                );
              } else if (state === "current") {
                groupHasCursor = true;
                children.push(
                  <span key={`r${charIndex}`} className="text-white/80 transition-colors duration-150">
                    <span className="inline-block w-[2px] h-[1.1em] bg-[#B8A9E8] align-middle animate-blink-cursor -ml-[1px]" style={{ boxShadow: "0 0 8px rgba(184,169,232,0.6)" }} />
                    <span>{char}</span>
                  </span>
                );
              } else {
                children.push(
                  <span key={`f${charIndex}`} className="transition-colors duration-150" style={{ color: dimColor }}>{char}</span>
                );
              }
            }

            // Cursor at group boundary (between groups or at end)
            if (!groupHasCursor && typed.length >= group.start && typed.length <= group.end) {
              const isRtl = group.isArabic;
              children.push(
                <span key={`bcursor-${gi}`} className="inline-block w-[2px] h-[1.1em] bg-[#B8A9E8] align-middle animate-blink-cursor" style={{
                  boxShadow: "0 0 8px rgba(184,169,232,0.6)",
                  ...(isRtl ? { marginRight: "-1px" } : { marginLeft: "-1px" }),
                }} />
              );
            }

            return (
              <span
                key={`g${gi}`}
                dir={group.isArabic ? "rtl" : "ltr"}
                style={group.isArabic ? { unicodeBidi: "isolate" } : undefined}
              >
                {children}
              </span>
            );
          })
        )}
        {isArabicLang && isComplete && false /* already rendered above */}
        {!isArabicLang && isComplete && <CursorEnd />}
      </div>

      {/* Translation — fades in at 50% */}
      <div
        className="text-center text-sm pb-4 transition-all duration-500"
        style={{
          opacity: showTranslation ? 0.35 : 0,
          transform: showTranslation ? "translateY(0)" : "translateY(4px)",
          color: "#fff",
        }}
      >
        {translation}
        {secondaryTranslation && (
          <div className="text-xs mt-1 text-white/60" style={{ direction: secondaryDir, unicodeBidi: "isolate" }}>
            {secondaryTranslation}
          </div>
        )}
      </div>

      {/* Stats */}
      <div className="flex items-center justify-center gap-4 sm:gap-8 pb-4 sm:pb-8 text-xs">
        <div className="flex flex-col items-center gap-0.5">
          <span className="font-semibold uppercase tracking-widest text-[10px]" style={{ color: "rgba(184,169,232,0.4)" }}>
            WPM
          </span>
          <span className="font-bold text-sm tabular-nums" style={{ color: "rgba(184,169,232,0.6)" }}>
            {Math.round(wpm)}
          </span>
        </div>
        <div className="flex flex-col items-center gap-0.5">
          <span className="font-semibold uppercase tracking-widest text-[10px]" style={{ color: "rgba(184,169,232,0.4)" }}>
            Accuracy
          </span>
          <span className="font-bold text-sm tabular-nums" style={{ color: "rgba(184,169,232,0.6)" }}>
            {Math.round(accuracy)}%
          </span>
        </div>
      </div>

      {/* Hint */}
      {!startTime && typed.length === 0 && (
        <p className="text-center text-[11px] mt-1 animate-pulse" style={{ color: "rgba(184,169,232,0.35)" }}>
          Start typing…
        </p>
      )}

      {/* German special character keyboard */}
      {targetLang === "german" && (
        <GermanCharKeyboard onInsert={handleGermanInsert} />
      )}
    </div>
  );
}
