import { useEffect, useState, useCallback, useRef, useMemo, type ComponentType } from "react";
import { useSafeTimeout } from "../lib/useSafeTimeout";
import {
  Check, X, ArrowRight, Type, BookOpen, MessageSquare, Volume2,
  Soup, Bus, Bed, ShoppingBag, FlaskConical, Scissors,
  Coffee, Heart, Milk, User, CupSoda, MapPin, Sandwich,
  Hand, Smile, Wind, Apple, Brain, Shirt, Zap, Dumbbell,
  Palette, Leaf, Hash, Ruler, Circle, Coins, Feather,
  Sailboat, Table, Tv, Armchair, Cat, Utensils, GlassWater,
  Moon, Footprints, Flame, Cookie, Car, DoorOpen, Badge,
  Dog, Droplets, Home, TreePine, Keyboard, Lamp, Banana,
  Mail, Film, Sun, Star, Building, Anchor, Stethoscope,
  Mountain, Trees, Music, Lightbulb, CookingPot,
  Flower, GraduationCap, Users, Globe, TrainFront,
} from "lucide-react";
import { Level, TargetLanguage } from "../data/generator";
import { saveProgress, logAnswer } from "../lib/supabase";
import { speak, stopSpeaking } from "../lib/speech";
import { playCorrect, playWrong } from "../lib/sounds";
import { useI18n } from "../lib/I18nContext";
import { getTranslation } from "../lib/exercise-translations";
import LessonShell, { LessonComplete } from "./LessonShell";
import CharacterTypingArea from "./CharacterTypingArea";
import {
  ALL_FRENCH_SYLLABLES,
  SyllableRow,
} from "../data/french-syllables";
import {
  ALL_GERMAN_SYLLABLES,
} from "../data/german-syllables";
import {
  ALL_ENGLISH_SYLLABLES,
} from "../data/english-syllables";
import {
  FRENCH_BEGINNER_WORDS,
  GERMAN_BEGINNER_WORDS,
  ENGLISH_BEGINNER_WORDS,
} from "../data/beginner-words";
import {
  FRENCH_BEGINNER_SENTENCES,
  GERMAN_BEGINNER_SENTENCES,
  ENGLISH_BEGINNER_SENTENCES,
} from "../data/beginner-sentences";

// ── Icon mapping: icon name string → lucide-react component ─────────────
const ICON_MAP: Record<string, ComponentType<{ className?: string }>> = {
  Soup, Bus, Bed, ShoppingBag, FlaskConical, Scissors,
  Coffee, Heart, Milk, User, CupSoda, MapPin, Sandwich,
  Hand, Smile, Wind, Apple, Brain, Shirt, Zap, Dumbbell,
  Palette, Leaf, Hash, Ruler, Circle, Coins, Feather,
  Sailboat, Table, Tv, Armchair, Cat, Utensils, GlassWater,
  Moon, Footprints, Flame, Cookie, Car, DoorOpen, Badge,
  Dog, Droplets, Home, TreePine, Keyboard, Lamp, Banana,
  Mail, Film, Sun, Star, Building, Anchor, Stethoscope,
  Mountain, Trees, Music, Lightbulb, CookingPot,
  Flower, GraduationCap, Users, Globe, TrainFront,
};

function WordIcon({ name, className, style }: { name: string; className?: string; style?: React.CSSProperties }) {
  const Icon = ICON_MAP[name];
  if (!Icon) return null;
  return <Icon className={className} style={style} />;
}

const SECTION = 3;
const QUESTIONS_PER_STAGE = 20;

// Deterministic PRNG (same as generator.ts)
function mulberry32(seed: number): () => number {
  let a = seed | 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function shuffle<T>(arr: T[], rng: () => number): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

// ── Similar syllable generator ─────────────────────────────────────────
// Given a target syllable, pick 2 phonetically similar distractors from
// the available syllable pool. Similarity is based on sharing either the
// same consonant or same vowel but not both.

function getSimilarSyllables(
  target: string,
  allRows: SyllableRow[],
  availableRows: SyllableRow[],
  rng: () => number
): string[] {
  // Find the consonant prefix and vowel suffix of the target
  let targetConsonant = "";
  let targetVowel = "";
  for (const row of allRows) {
    if (row.syllables.includes(target)) {
      targetConsonant = row.consonant;
      targetVowel = target.slice(row.consonant.length);
      break;
    }
  }

  // Collect all available syllables (flattened)
  const allSyllables = availableRows.flatMap((r) => r.syllables);

  // Same consonant, different vowel (e.g., "pa" → "pe", "pi")
  const sameConsonant = allSyllables.filter((s) => {
    if (s === target) return false;
    for (const row of availableRows) {
      if (row.consonant === targetConsonant && row.syllables.includes(s)) {
        return true;
      }
    }
    return false;
  });

  // Same vowel, different consonant (e.g., "pa" → "ba", "ta")
  const sameVowel = allSyllables.filter((s) => {
    if (s === target) return false;
    for (const row of availableRows) {
      if (row.syllables.includes(s)) {
        const vowelPart = s.slice(row.consonant.length);
        if (vowelPart === targetVowel && row.consonant !== targetConsonant) {
          return true;
        }
      }
    }
    return false;
  });

  // Combine and pick 2 unique distractors, preferring same-consonant matches
  const candidates = [...shuffle(sameConsonant, rng), ...shuffle(sameVowel, rng)];
  const seen = new Set<string>([target]);
  const distractors: string[] = [];
  for (const s of candidates) {
    if (!seen.has(s) && distractors.length < 2) {
      distractors.push(s);
      seen.add(s);
    }
  }

  // Fallback: if not enough similar syllables, fill from any available
  if (distractors.length < 2) {
    const extras = shuffle(allSyllables, rng);
    for (const s of extras) {
      if (!seen.has(s) && distractors.length < 2) {
        distractors.push(s);
        seen.add(s);
      }
    }
  }

  return distractors;
}

type Question =
  | { kind: "syllable"; row: SyllableRow }
  | { kind: "word"; text: string; translation: string; translations?: Record<string, string>; icon?: string }
  | { kind: "sentence"; text: string; translation: string; translations?: Record<string, string>; icon?: string }
  | { kind: "listening"; target: string; options: string[] };

function generateQuestions(
  targetLang: TargetLanguage,
  stage: number
): Question[] {
  const allSyllableRows =
    targetLang === "german" ? ALL_GERMAN_SYLLABLES : targetLang === "english" ? ALL_ENGLISH_SYLLABLES : ALL_FRENCH_SYLLABLES;
  const allWords =
    targetLang === "german" ? GERMAN_BEGINNER_WORDS : targetLang === "english" ? ENGLISH_BEGINNER_WORDS : FRENCH_BEGINNER_WORDS;
  const allSentences =
    targetLang === "german"
      ? GERMAN_BEGINNER_SENTENCES
      : targetLang === "english"
      ? ENGLISH_BEGINNER_SENTENCES
      : FRENCH_BEGINNER_SENTENCES;

  const rng = mulberry32(stage * 31337 + SECTION * 1000);

  // ── Syllable rows available at this stage ──────────────────────────────
  const availableSyllableRows = allSyllableRows.filter(
    (r) => (r.stage ?? 999) <= stage
  );
  const newSyllableRows = allSyllableRows.filter(
    (r) => (r.stage ?? 999) === stage
  );

  // ── Words available at this stage ──────────────────────────────────────
  const availableWords = allWords.filter((w) => w.minStage <= stage);

  // ── Sentences available at this stage ──────────────────────────────────
  const availableSentences = allSentences.filter((s) => s.minStage <= stage);

  // ── Build question pool ────────────────────────────────────────────────
  // Ratio: ~30% syllables, ~25% words, ~20% sentences, ~25% listening
  const pool: Question[] = [];

  // Newly introduced syllable rows get priority
  const newRowsShuffled = shuffle(newSyllableRows, rng);
  const otherRows = availableSyllableRows.filter(
    (r) => (r.stage ?? 999) !== stage
  );
  const otherRowsShuffled = shuffle(otherRows, rng);

  const syllableCount = Math.min(6, availableSyllableRows.length);
  const wordCount = availableWords.length > 0 ? Math.min(5, availableWords.length) : 0;
  const listeningCount = Math.min(5, availableSyllableRows.length);
  const sentenceCount =
    availableSentences.length > 0
      ? QUESTIONS_PER_STAGE - syllableCount - wordCount - listeningCount
      : 0;

  // Pick syllable rows
  const syllablePool: SyllableRow[] = [];
  for (const row of newRowsShuffled) {
    if (syllablePool.length < syllableCount) syllablePool.push(row);
  }
  for (const row of otherRowsShuffled) {
    if (syllablePool.length < syllableCount) syllablePool.push(row);
  }
  pool.push(
    ...syllablePool.map((r) => ({ kind: "syllable" as const, row: r }))
  );

  // Pick words
  if (wordCount > 0) {
    const shuffledWords = shuffle(availableWords, rng);
    pool.push(
      ...shuffledWords.slice(0, wordCount).map((w) => ({
        kind: "word" as const,
        text: w.word,
        translation: w.translation,
        translations: w.translations,
        icon: w.icon,
      }))
    );
  }

  // Pick listening questions — pick random syllables from available rows
  if (listeningCount > 0) {
    const allAvailableSyllables = availableSyllableRows.flatMap((r) =>
      r.syllables.map((s) => ({ syllable: s, row: r }))
    );
    const shuffledSyllables = shuffle(allAvailableSyllables, rng);
    const picked = shuffledSyllables.slice(0, listeningCount);
    for (const { syllable } of picked) {
      const options = getSimilarSyllables(
        syllable,
        allSyllableRows,
        availableSyllableRows,
        rng
      );
      // Shuffle options and ensure target is included
      const allOptions = shuffle([syllable, ...options], rng);
      pool.push({
        kind: "listening",
        target: syllable,
        options: allOptions,
      });
    }
  }

  // Pick sentences
  if (sentenceCount > 0) {
    const shuffledSentences = shuffle(availableSentences, rng);
    pool.push(
      ...shuffledSentences.slice(0, sentenceCount).map((s) => ({
        kind: "sentence" as const,
        text: s.sentence,
        translation: s.translation,
        translations: s.translations,
        icon: s.icon,
      }))
    );
  }

  // Backfill with more syllables if pool is short
  while (pool.length < QUESTIONS_PER_STAGE && availableSyllableRows.length > 0) {
    const extraRow =
      availableSyllableRows[Math.floor(rng() * availableSyllableRows.length)];
    pool.push({ kind: "syllable", row: extraRow });
  }

  return shuffle(pool, rng);
}

// Get a human-readable label for what this stage introduces
function getStageIntroLabel(
  targetLang: TargetLanguage,
  stage: number,
  lang: string
): string {
  const allRows =
    targetLang === "german" ? ALL_GERMAN_SYLLABLES : targetLang === "english" ? ALL_ENGLISH_SYLLABLES : ALL_FRENCH_SYLLABLES;
  const newRows = allRows.filter((r) => (r.stage ?? 999) === stage);

  if (newRows.length === 0) {
    return lang === "ar" ? "تمارين" : "Practice";
  }

  const consonants = newRows.map((r) => r.consonant).join(", ");
  const prefix = lang === "ar" ? "تقديم" : "Introducing";
  return `${prefix} ${consonants}`;
}

interface Props {
  level: Level;
  stage: number;
  targetLang?: TargetLanguage;
  onBack: () => void;
  onFinish: (score: number, total: number) => void;
}

export default function SyllablesExercise({
  level,
  stage,
  targetLang = "french",
  onBack,
  onFinish,
}: Props) {
  const { t, lang } = useI18n();

  const questions = useMemo(
    () => generateQuestions(targetLang, stage),
    [targetLang, stage]
  );
  const [current, setCurrent] = useState(0);
  const [result, setResult] = useState<"correct" | "wrong" | null>(null);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [xp, setXp] = useState(0);
  const [done, setDone] = useState(false);
  const [animClass, setAnimClass] = useState("");
  const questionShownAt = useRef<number>(Date.now());
  const { safeTimeout } = useSafeTimeout();

  const q = questions[current];

  // Reset state on question change
  useEffect(() => {
    if (!q) return;
    setResult(null);
    setSelectedOption(null);
    setAnimClass("");
    questionShownAt.current = Date.now();
  }, [current, q]);

  // Auto-play audio for listening questions
  useEffect(() => {
    if (!q || q.kind !== "listening") return;
    const timer = setTimeout(() => {
      speak(q.target, {
        lang: targetLang === "german" ? "de" : targetLang === "spanish" ? "es" : targetLang === "english" ? "en" : "fr",
      });
    }, 300);
    return () => clearTimeout(timer);
  }, [current, q, targetLang]);

  // Cleanup on unmount
  useEffect(() => () => stopSpeaking(), []);

  const rowText = useMemo(() => {
    if (!q) return "";
    if (q.kind === "syllable") return q.row.syllables.join(" ");
    if (q.kind === "listening") return q.target;
    return q.text;
  }, [q]);

  // ── Handle typing completion (for syllable/word/sentence kinds) ──────
  const handleTypingComplete = useCallback(
    (typingResult: {
      accuracy: number;
      wpm: number;
      allCorrect: boolean;
    }) => {
      if (!q || q.kind === "listening") return;
      const correct = typingResult.allCorrect;
      setResult(correct ? "correct" : "wrong");
      logAnswer(SECTION, correct, Date.now() - questionShownAt.current);
      if (correct) {
        setScore((s) => s + 1);
        setXp((x) => x + 10);
        setAnimClass("animate-flash-green");
        playCorrect();
      } else {
        setAnimClass("animate-shake");
        playWrong();
      }
      safeTimeout(() => setAnimClass(""), 600);
    },
    [q]
  );

  // ── Handle listening option selection ────────────────────────────────
  const handleOptionSelect = useCallback(
    (option: string) => {
      if (!q || q.kind !== "listening" || result !== null) return;
      setSelectedOption(option);
      const correct = option === q.target;
      setResult(correct ? "correct" : "wrong");
      logAnswer(SECTION, correct, Date.now() - questionShownAt.current);
      if (correct) {
        setScore((s) => s + 1);
        setXp((x) => x + 10);
        setAnimClass("animate-flash-green");
        playCorrect();
      } else {
        setAnimClass("animate-shake");
        playWrong();
      }
      safeTimeout(() => setAnimClass(""), 600);
    },
    [q, result]
  );

  // ── Replay audio for listening questions ─────────────────────────────
  const replayAudio = useCallback(() => {
    if (!q || q.kind !== "listening") return;
    stopSpeaking();
    speak(q.target, {
      lang: targetLang === "german" ? "de" : targetLang === "spanish" ? "es" : targetLang === "english" ? "en" : "fr",
    });
  }, [q, targetLang]);

  // ── Navigate to next question ────────────────────────────────────────
  const handleNext = useCallback(async () => {
    if (current + 1 >= questions.length) {
      await saveProgress(SECTION, level, stage, score, true);
      setDone(true);
    } else {
      setCurrent((c) => c + 1);
    }
  }, [current, questions.length, level, stage, score]);

  // Enter key to advance
  useEffect(() => {
    if (result === null) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Enter") {
        e.preventDefault();
        handleNext();
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [result, handleNext]);

  const stageIntroLabel = getStageIntroLabel(targetLang, stage, lang);

  if (questions.length === 0) {
    return (
      <LessonShell
        section={SECTION}
        level={level}
        stage={stage}
        current={0}
        total={QUESTIONS_PER_STAGE}
        score={0}
        xp={0}
        onBack={onBack}
      >
        <div className="flex-1 flex items-center justify-center">
          <div className="w-8 h-8 border-2 border-white/30 border-t-white rounded-full animate-spin" />
        </div>
      </LessonShell>
    );
  }

  if (done) {
    return (
      <LessonShell
        section={SECTION}
        level={level}
        stage={stage}
        current={questions.length}
        total={questions.length}
        score={score}
        xp={xp}
        onBack={onBack}
      >
        <LessonComplete
          score={score}
          total={questions.length}
          xpGained={xp}
          onBack={onBack}
          onNext={() => onFinish(score, questions.length)}
        />
      </LessonShell>
    );
  }

  const getKindIcon = (kind: Question["kind"]) => {
    switch (kind) {
      case "syllable":
        return <Type className="w-4 h-4" />;
      case "word":
        return <BookOpen className="w-4 h-4" />;
      case "sentence":
        return <MessageSquare className="w-4 h-4" />;
      case "listening":
        return <Volume2 className="w-4 h-4" />;
    }
  };

  const getKindLabel = (kind: Question["kind"]) => {
    if (kind === "syllable")
      return lang === "ar" ? "حرف الساكن" : "Consonant";
    if (kind === "word") return lang === "ar" ? "كلمة" : "Word";
    if (kind === "listening")
      return lang === "ar" ? "استماع" : "Listening";
    return lang === "ar" ? "جملة" : "Sentence";
  };

  return (
    <LessonShell
      section={SECTION}
      level={level}
      stage={stage}
      current={current}
      total={questions.length}
      score={score}
      xp={xp}
      onBack={onBack}
    >
      <div className={`flex-1 flex flex-col ${animClass}`}>
        {/* Curriculum progression header */}
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <div
              className="text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full"
              style={{
                background: "rgba(184,169,232,0.08)",
                border: "1px solid rgba(184,169,232,0.15)",
                color: "#D4CCF7",
              }}
            >
              {stageIntroLabel}
            </div>
            {/* Progression indicator */}
            <div className="hidden sm:flex items-center gap-1 text-[9px] text-white/20">
              <span
                className={
                  q.kind === "syllable" ? "text-white/60 font-bold" : ""
                }
              >
                {lang === "ar" ? "مقاطع" : "Syllables"}
              </span>
              <span>→</span>
              <span
                className={
                  q.kind === "word" ? "text-white/60 font-bold" : ""
                }
              >
                {lang === "ar" ? "كلمات" : "Words"}
              </span>
              <span>→</span>
              <span
                className={
                  q.kind === "sentence" ? "text-white/60 font-bold" : ""
                }
              >
                {lang === "ar" ? "جمل" : "Sentences"}
              </span>
              <span>→</span>
              <span
                className={
                  q.kind === "listening" ? "text-white/60 font-bold" : ""
                }
              >
                {lang === "ar" ? "استماع" : "Ear"}
              </span>
            </div>
          </div>
          <div className="text-xs text-white/30 font-medium">
            {current + 1}/{questions.length}
          </div>
        </div>

        {/* Question header */}
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-2">
            <span className="text-white/30">{getKindIcon(q.kind)}</span>
            <div className="text-xs font-bold text-white/30 uppercase tracking-widest">
              {getKindLabel(q.kind)}
            </div>
          </div>

          {q.kind === "syllable" && (
            <div
              className="px-4 py-1.5 rounded-full text-lg font-bold tracking-wider"
              style={{
                background: "rgba(184,169,232,0.1)",
                border: "1px solid rgba(184,169,232,0.2)",
                color: "#D4CCF7",
              }}
            >
              {q.row.consonant}
            </div>
          )}

          {q.kind === "word" && (
            <div className="text-right">
              <div
                className="text-sm font-semibold"
                style={{ color: "#D4CCF7" }}
              >
                {getTranslation(q.translations, lang, q.translation)}
              </div>
            </div>
          )}

          {q.kind === "sentence" && (
            <div className="text-right">
              <div
                className="text-xs font-medium"
                style={{ color: "rgba(212,204,247,0.6)" }}
              >
                {getTranslation(q.translations, lang, q.translation)}
              </div>
            </div>
          )}

          {q.kind === "listening" && (
            <button
              onClick={replayAudio}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold transition-all"
              style={{
                background: "rgba(184,169,232,0.1)",
                border: "1px solid rgba(184,169,232,0.2)",
                color: "#D4CCF7",
              }}
            >
              <Volume2 className="w-3.5 h-3.5" />
              {lang === "ar" ? "أعد" : "Replay"}
            </button>
          )}
        </div>

        {/* Word/Sentence illustration icon */}
        {q.kind !== "syllable" && q.kind !== "listening" && q.icon && (
          <div className="flex justify-center mb-4">
            <div
              className="flex items-center justify-center rounded-2xl"
              style={{
                width: "72px",
                height: "72px",
                background: "linear-gradient(135deg, rgba(184,169,232,0.06), rgba(184,169,232,0.02))",
                border: "1px solid rgba(184,169,232,0.12)",
                boxShadow: "0 0 24px rgba(184,169,232,0.06), inset 0 1px 0 rgba(184,169,232,0.08)",
              }}
            >
              <WordIcon
                name={q.icon}
                className="w-8 h-8"
                style={{ color: "rgba(184,169,232,0.5)" }}
              />
            </div>
          </div>
        )}

        {/* Listening drill — large speaker icon + multiple choice */}
        {q.kind === "listening" && (
          <div className="flex flex-col items-center gap-6 mb-4">
            {/* Large animated speaker icon */}
            <button
              onClick={replayAudio}
              className="relative flex items-center justify-center rounded-full transition-all active:scale-95"
              style={{
                width: "96px",
                height: "96px",
                background: "linear-gradient(135deg, rgba(184,169,232,0.12), rgba(184,169,232,0.04))",
                border: "1.5px solid rgba(184,169,232,0.25)",
                boxShadow: "0 0 40px rgba(184,169,232,0.1), inset 0 1px 0 rgba(184,169,232,0.15)",
              }}
            >
              <Volume2 className="w-10 h-10" style={{ color: "#D4CCF7" }} />
              {/* Pulse rings */}
              {result === null && (
                <>
                  <div
                    className="absolute inset-0 rounded-full"
                    style={{
                      border: "1px solid rgba(184,169,232,0.15)",
                      animation: "ping 2s cubic-bezier(0, 0, 0.2, 1) infinite",
                    }}
                  />
                  <div
                    className="absolute inset-0 rounded-full"
                    style={{
                      border: "1px solid rgba(184,169,232,0.1)",
                      animation: "ping 2s cubic-bezier(0, 0, 0.2, 1) infinite 0.5s",
                    }}
                  />
                </>
              )}
            </button>

            {/* Instruction text */}
            <div className="text-xs text-white/30 font-medium">
              {lang === "ar"
                ? "اختر المقطع السليم الذي سمعته"
                : "Choose the syllable you heard"}
            </div>

            {/* Multiple choice options */}
            <div className="flex flex-wrap justify-center gap-3 w-full">
              {q.options.map((option) => {
                const isSelected = selectedOption === option;
                const isCorrect = option === q.target;
                const showCorrect = result !== null && isCorrect;
                const showWrong = result === "wrong" && isSelected && !isCorrect;

                return (
                  <button
                    key={option}
                    onClick={() => handleOptionSelect(option)}
                    disabled={result !== null}
                    className="px-6 py-3 rounded-xl text-lg font-bold tracking-wider transition-all"
                    style={{
                      minWidth: "80px",
                      background: showCorrect
                        ? "rgba(34,197,94,0.15)"
                        : showWrong
                          ? "rgba(239,68,68,0.15)"
                          : isSelected
                            ? "rgba(184,169,232,0.15)"
                            : "rgba(184,169,232,0.05)",
                      border: `1.5px solid ${
                        showCorrect
                          ? "rgba(34,197,94,0.4)"
                          : showWrong
                            ? "rgba(239,68,68,0.4)"
                            : isSelected
                              ? "rgba(184,169,232,0.35)"
                              : "rgba(184,169,232,0.15)"
                      }`,
                      color: showCorrect
                        ? "#4ade80"
                        : showWrong
                          ? "#f87171"
                          : "#D4CCF7",
                      boxShadow: showCorrect
                        ? "0 0 20px rgba(34,197,94,0.15)"
                        : showWrong
                          ? "0 0 20px rgba(239,68,68,0.15)"
                          : "none",
                      cursor: result !== null ? "default" : "pointer",
                    }}
                  >
                    {option}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Typing area (for syllable/word/sentence kinds) */}
        {q.kind !== "listening" && (
          <CharacterTypingArea
            key={rowText}
            text={rowText}
            translation={
              q.kind === "syllable"
                ? q.row.consonant
                : getTranslation(q.translations, lang, q.translation)
            }
            targetLang={targetLang}
            onComplete={handleTypingComplete}
          />
        )}

        {/* Result feedback */}
        {result !== null && (
          <div className="mt-5 animate-slide-up">
            <div
              className={`flex items-center gap-2 justify-center font-bold mb-3 text-sm ${
                result === "correct" ? "text-green-400" : "text-red-400"
              }`}
            >
              {result === "correct" ? (
                <>
                  <Check className="w-4 h-4" /> {t("correctPlusXp")}
                </>
              ) : (
                <>
                  <X className="w-4 h-4" /> {t("wrong")}
                </>
              )}
            </div>
            {result === "wrong" && (
              <div
                className="rounded-xl p-3 text-center mb-3"
                style={{
                  background: "rgba(184,169,232,0.06)",
                  border: "1px solid rgba(184,169,232,0.12)",
                }}
              >
                <div className="text-xs text-white/30 mb-1">
                  {q.kind === "listening"
                    ? (lang === "ar" ? "الصواب" : "Correct answer")
                    : t("correctAnswer")}
                </div>
                <div
                  dir="auto"
                  className="text-lg font-bold text-green-400"
                  style={{ unicodeBidi: "isolate" }}
                >
                  {rowText}
                </div>
              </div>
            )}
            <button
              onClick={handleNext}
              className="w-full py-3 rounded-xl bg-white text-black font-bold hover:bg-white/90 transition-colors shadow-lg flex items-center justify-center gap-2"
            >
              {current + 1 >= questions.length ? t("finish") : t("next")}
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </LessonShell>
  );
}
