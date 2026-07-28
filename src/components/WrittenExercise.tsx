import { useState, useEffect, useCallback, useRef } from "react";
import { useSafeTimeout } from "../lib/useSafeTimeout";
import { Volume2, Check, X, Lightbulb, ArrowRight } from "lucide-react";
import { Level, TargetLanguage } from "../data/generator";
import { ALL_CONVERSIONS, ConversionPair } from "../data/spoken-to-written";
import { A1_DE_CONVERSIONS } from "../data/german-spoken-to-written";
import { speak, stopSpeaking } from "../lib/speech";
import { saveProgress, logAnswer } from "../lib/supabase";
import { playCorrect, playWrong } from "../lib/sounds";
import { checkAnswer } from "../lib/normalize";
import { useI18n } from "../lib/I18nContext";
import LessonShell, { LessonComplete } from "./LessonShell";

const SECTION = 5;
const QUESTIONS = 20;

interface Props {
  level: Level;
  stage: number;
  targetLang?: TargetLanguage;
  onBack: () => void;
  onFinish: (score: number, total: number) => void;
}

function mulberry32(seed: number) {
  return () => {
    let t = (seed += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function shuffle<T>(arr: T[], rng: () => number): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function generateQuestions(level: Level, stage: number, targetLang: TargetLanguage): ConversionPair[] {
  const pool = targetLang === "german" ? (A1_DE_CONVERSIONS ?? []) : ALL_CONVERSIONS[level];
  const rng = mulberry32(level.charCodeAt(0) * 100000 + stage * 1000 + 5000);
  return shuffle(pool, rng).slice(0, QUESTIONS);
}

const MAX_RECENTLY = 60;

function loadRecentlyShown(targetLang: string): Set<string> {
  try {
    const key = `written_recently_shown_${targetLang}`;
    const raw = sessionStorage.getItem(key);
    return raw ? new Set(JSON.parse(raw)) : new Set();
  } catch {
    return new Set();
  }
}

function saveRecentlyShown(set: Set<string>, targetLang: string) {
  try {
    const key = `written_recently_shown_${targetLang}`;
    const arr = [...set].slice(-MAX_RECENTLY);
    sessionStorage.setItem(key, JSON.stringify(arr));
  } catch { /* */ }
}

export default function WrittenExercise({ level, stage, targetLang = "french", onBack, onFinish }: Props) {
  const { t, lang } = useI18n();
  const section = SECTION;

  const [questions, setQuestions] = useState<ConversionPair[]>([]);
  const [current, setCurrent] = useState(0);
  const recentlyShownRef = useRef<Set<string>>(loadRecentlyShown(targetLang));

  const [userInput, setUserInput] = useState("");
  const [result, setResult] = useState<"correct" | "wrong" | null>(null);
  const [score, setScore] = useState(0);
  const [xp, setXp] = useState(0);
  const [done, setDone] = useState(false);
  const [animClass, setAnimClass] = useState("");
  const [showHint, setShowHint] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const { safeTimeout } = useSafeTimeout();

  const q = questions[current];

  // Generate questions
  useEffect(() => {
    const qs = generateQuestions(level, stage, targetLang);
    // Filter out recently shown
    const filtered = qs.filter((c) => !recentlyShownRef.current.has(c.spoken));
    const final = filtered.length >= 10 ? filtered.slice(0, QUESTIONS) : qs.slice(0, QUESTIONS);

    // Update recently shown
    final.forEach((c) => recentlyShownRef.current.add(c.spoken));
    saveRecentlyShown(recentlyShownRef.current, targetLang);

    setQuestions(final);
  }, [level, stage]);

  // Focus input on new question
  useEffect(() => {
    if (q && !result) {
      setTimeout(() => inputRef.current?.focus(), 150);
    }
  }, [current, result, q]);

  // Auto-play spoken version
  useEffect(() => {
    if (q && !done) {
      const tm = setTimeout(() => speak(q.spoken, { lang: targetLang === "german" ? "de" : targetLang === "arabic" ? "ar" : targetLang === "spanish" ? "es" : targetLang === "english" ? "en" : "fr" }), 300);
      return () => { clearTimeout(tm); stopSpeaking(); };
    }
  }, [current, q, done]);

  const handleSubmit = useCallback(() => {
    if (!q || result) return;
    const trimmed = userInput.trim();
    if (!trimmed) return;

    const allAccepted = [q.written, ...(q.alternates || [])];
    const correct = checkAnswer(trimmed, q.written, q.alternates);

    setResult(correct ? "correct" : "wrong");
    if (correct) {
      setScore((s) => s + 1);
      setXp((x) => x + 10);
      playCorrect();
    } else {
      playWrong();
    }
    logAnswer(section, correct, 0).catch(() => {});
  }, [userInput, q, result, section]);

  const handleNext = useCallback(() => {
    if (current + 1 >= questions.length) {
      saveProgress(section, level, stage, score, true).catch(() => {});
      setDone(true);
    } else {
      setCurrent((c) => c + 1);
      setUserInput("");
      setResult(null);
      setShowHint(false);
      setAnimClass("animate-slide-in");
      safeTimeout(() => setAnimClass(""), 400);
    }
  }, [current, questions.length, section, level, stage, score]);

  // Enter to submit or advance
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Enter") {
        if (result) handleNext();
        else handleSubmit();
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [result, handleNext, handleSubmit]);

  if (questions.length === 0) {
    return (
      <LessonShell section={section} level={level} stage={stage}
        current={0} total={QUESTIONS} score={0} xp={0} onBack={onBack}>
        <div className="flex-1 flex items-center justify-center">
          <div className="w-8 h-8 border-2 border-white/30 border-t-white rounded-full animate-spin" />
        </div>
      </LessonShell>
    );
  }

  if (done) {
    return (
      <LessonShell section={section} level={level} stage={stage}
        current={questions.length} total={questions.length} score={score} xp={xp} onBack={onBack}>
        <LessonComplete
          score={score} total={questions.length} xpGained={xp}
          onBack={onBack}
          onNext={() => onFinish(score, questions.length)}
        />
      </LessonShell>
    );
  }

  return (
    <LessonShell section={section} level={level} stage={stage}
      current={current} total={questions.length} score={score} xp={xp} onBack={onBack}>
      <div className={`flex-1 flex flex-col px-4 py-4 max-w-lg mx-auto w-full ${animClass}`}>
        {/* Spoken version display */}
        <div className="mb-6">
          <p className="text-ink-400 text-xs uppercase tracking-widest mb-2">
            {lang === "ar" ? "الكلام اليومي" : "Spoken (casual)"}
          </p>
          <div
            className="px-5 py-4 rounded-2xl"
            style={{ background: "#050505", border: "1px solid rgba(184,169,232,0.18)" }}
          >
            <div className="flex items-start gap-3">
              <button
                onClick={() => { stopSpeaking(); speak(q.spoken, { lang: targetLang === "german" ? "de" : targetLang === "arabic" ? "ar" : targetLang === "spanish" ? "es" : targetLang === "english" ? "en" : "fr" }); }}
                className="mt-1 text-ink-400 hover:text-ink-200 transition-colors flex-shrink-0"
              >
                <Volume2 className="w-5 h-5" />
              </button>
              <div>
                <p className="text-ink-100 text-lg leading-relaxed">{q.spoken}</p>
                <p className="text-ink-400 text-sm mt-1 italic">{q.spoken}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Arrow */}
        <div className="flex justify-center mb-4">
          <div
            className="w-10 h-10 rounded-full flex items-center justify-center"
            style={{ background: "rgba(184,169,232,0.1)", border: "1px solid rgba(184,169,232,0.2)" }}
          >
            <ArrowRight className="w-5 h-5 text-ink-300" />
          </div>
        </div>

        {/* Written version - user input */}
        <div className="mb-4">
          <p className="text-ink-400 text-xs uppercase tracking-widest mb-2">
            {lang === "ar" ? "الكتابة الرسمية" : "Written (formal)"}
          </p>

          {showHint && (
            <div
              className="px-4 py-2 rounded-xl text-sm text-amber-200/80 mb-2"
              style={{ background: "rgba(245,158,11,0.1)", border: "1px solid rgba(245,158,11,0.2)" }}
            >
              <Lightbulb className="w-3.5 h-3.5 inline mr-1.5" />
              {q.written}
            </div>
          )}

          <div className="flex gap-2">
            <input
              ref={inputRef}
              type="text"
              value={userInput}
              onChange={(e) => setUserInput(e.target.value)}
              onKeyDown={(e) => { if (e.key === "Enter") { result ? handleNext() : handleSubmit(); } }}
              placeholder={lang === "ar" ? "اكتب النسخة الرسمية..." : "Type the formal written version..."}
              className="flex-1 bg-[#050505] text-ink-100 placeholder-ink-500 rounded-xl px-4 py-3 text-sm outline-none focus:ring-1 focus:ring-[rgba(184,169,232,0.3)] transition-all border border-[rgba(184,169,232,0.15)] focus:border-[rgba(184,169,232,0.4)]"
              autoComplete="off"
              spellCheck={false}
              disabled={!!result}
            />
            {!result && (
              <button
                onClick={handleSubmit}
                disabled={!userInput.trim()}
                className="btn-primary px-4 py-3 disabled:opacity-30 disabled:cursor-not-allowed"
              >
                <Check className="w-4 h-4" />
              </button>
            )}
          </div>

          {!result && (
            <div className="flex gap-2 mt-2">
              <button
                onClick={() => setShowHint(!showHint)}
                className="btn-secondary text-xs px-3 py-2 flex items-center gap-1"
              >
                <Lightbulb className="w-3 h-3" />
                {showHint
                  ? (lang === "ar" ? "إخفاء التلميح" : "Hide answer")
                  : (lang === "ar" ? "إظهار الإجابة" : "Show answer")}
              </button>
            </div>
          )}
        </div>

        {/* Result feedback */}
        {result && (
          <div className="space-y-3 animate-pop-in">
            <div
              className={`flex items-start gap-2 px-4 py-3 rounded-xl text-sm ${
                result === "correct"
                  ? "bg-emerald-900/30 text-emerald-200 border border-emerald-700/30"
                  : "bg-red-900/30 text-red-200 border border-red-700/30"
              }`}
            >
              {result === "correct" ? (
                <Check className="w-4 h-4 flex-shrink-0 mt-0.5" />
              ) : (
                <X className="w-4 h-4 flex-shrink-0 mt-0.5" />
              )}
              <div>
                {result === "correct" ? (
                  <span>{lang === "ar" ? "صحيح!" : "Correct!"}</span>
                ) : (
                  <div>
                    <span className="block mb-1">
                      {lang === "ar" ? "الإجابة الصحيحة:" : "Correct answer:"}{" "}
                      <strong className="text-ink-100">{q.written}</strong>
                    </span>
                  </div>
                )}
              </div>
            </div>

            {/* Explanation */}
            <div
              className="px-4 py-3 rounded-xl text-sm text-ink-300"
              style={{ background: "rgba(184,169,232,0.06)", border: "1px solid rgba(184,169,232,0.1)" }}
            >
              <p className="text-ink-400 text-xs font-semibold mb-1 uppercase tracking-wider">
                {lang === "ar" ? "لماذا؟" : "Why?"}
              </p>
              <p className="text-ink-200 leading-relaxed">{q.explanation}</p>
            </div>

            <button onClick={handleNext} className="btn-primary w-full flex items-center justify-center gap-2">
              {current + 1 >= questions.length
                ? (lang === "ar" ? "إنهاء" : "Finish")
                : (lang === "ar" ? "التالي" : "Next")}
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </LessonShell>
  );
}
