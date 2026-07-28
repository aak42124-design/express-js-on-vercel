import { useEffect, useState, useCallback, useRef } from "react";
import { useSafeTimeout } from "../lib/useSafeTimeout";
import { ArrowLeft, Check, X, ArrowRight, RotateCcw, Zap, AlertTriangle, Info } from "lucide-react";
import { LEVEL_WORDS } from "../data/words";
import { LEVEL_SENTENCES } from "../data/sentences";
import { LEVEL_ARABIC_WORDS } from "../data/arabic-words";
import { LEVEL_ARABIC_SENTENCES } from "../data/arabic-sentences";
import { LEVEL_DE_WORDS } from "../data/german-words";
import { LEVEL_DE_SENTENCES } from "../data/german-sentences";
import { LEVEL_ES_WORDS } from "../data/spanish-words";
import { LEVEL_ES_SENTENCES } from "../data/spanish-sentences";
import { LEVEL_EN_WORDS } from "../data/english-words";
import { LEVEL_EN_SENTENCES } from "../data/english-sentences";
import { findRelevantConfusables, ConfusablePair, ConfusableWord } from "../data/confusables";
import { checkAnswer } from "../lib/normalize";
import { speak, stopSpeaking } from "../lib/speech";
import { loadAllDueItems, upsertVocab, upsertSentenceReview, logAnswer, DueItem } from "../lib/supabase";
import { playCorrect, playWrong } from "../lib/sounds";
import { useI18n } from "../lib/I18nContext";
import { useAuth } from "../lib/AuthContext";
import { getCopyWordLabel, getTypeWordPlaceholder } from "../lib/i18n";
import { localize, getTranslation } from "../lib/exercise-translations";
import ErrorInsights from "./ErrorInsights";
import BestTimeSuggestion from "./BestTimeSuggestion";

interface Props {
  onBack: () => void;
  onFinish?: (score: number, total: number) => void;
}

// ── Question types ───────────────────────────────────────────────────────────

interface ReviewQuestion {
  kind: "regular";
  item: DueItem;
  french: string;
  english: string;
  alternates?: string[];
  translations?: Record<string, string>;
}

interface ConfusableQuestion {
  kind: "confusable";
  /** The specific word the user must identify */
  targetWord: ConfusableWord;
  /** The full pair/group for comparison */
  pair: ConfusablePair;
  /** All words in the pair for display */
  allWords: ConfusableWord[];
  /** Level from the due item */
  level: string;
}

type Question = ReviewQuestion | ConfusableQuestion;

// ── Lookup maps ──────────────────────────────────────────────────────────────

function buildLookupMaps() {
  const wordMap = new Map<string, { en: string; alternates: string[]; translations?: Record<string, string> }>();
  for (const words of Object.values(LEVEL_WORDS)) {
    for (const w of words) {
      wordMap.set(w.fr, { en: w.en, alternates: [w.frBare], translations: w.translations });
    }
  }
  for (const words of Object.values(LEVEL_ARABIC_WORDS)) {
    for (const w of words) {
      wordMap.set(w.fr, { en: w.en, alternates: [w.frBare], translations: w.translations });
    }
  }
  for (const words of Object.values(LEVEL_DE_WORDS)) {
    for (const w of words) {
      wordMap.set(w.fr, { en: w.en, alternates: [w.frBare], translations: w.translations });
    }
  }
  for (const words of Object.values(LEVEL_ES_WORDS)) {
    for (const w of words) {
      wordMap.set(w.fr, { en: w.en, alternates: [w.frBare], translations: w.translations });
    }
  }
  for (const words of Object.values(LEVEL_EN_WORDS)) {
    for (const w of words) {
      wordMap.set(w.fr, { en: w.en, alternates: [w.frBare], translations: w.translations });
    }
  }

  const sentenceMap = new Map<string, { en: string; alternates: string[]; translations?: Record<string, string> }>();
  for (const sents of Object.values(LEVEL_SENTENCES)) {
    for (const s of sents) {
      sentenceMap.set(s.fr, { en: s.en, alternates: [], translations: s.translations });
    }
  }
  for (const sents of Object.values(LEVEL_ARABIC_SENTENCES)) {
    for (const s of sents) {
      sentenceMap.set(s.fr, { en: s.en, alternates: [], translations: s.translations });
    }
  }
  for (const sents of Object.values(LEVEL_DE_SENTENCES)) {
    for (const s of sents) {
      sentenceMap.set(s.fr, { en: s.en, alternates: [], translations: s.translations });
    }
  }
  for (const sents of Object.values(LEVEL_ES_SENTENCES)) {
    for (const s of sents) {
      sentenceMap.set(s.fr, { en: s.en, alternates: [], translations: s.translations });
    }
  }
  for (const sents of Object.values(LEVEL_EN_SENTENCES)) {
    for (const s of sents) {
      sentenceMap.set(s.fr, { en: s.en, alternates: [], translations: s.translations });
    }
  }

  return { wordMap, sentenceMap };
}

// ── Shuffle helper ───────────────────────────────────────────────────────────

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

// ── Build confusable questions from due items ────────────────────────────────

function buildConfusableQuestions(
  dueWords: string[],
): ConfusableQuestion[] {
  const pairs = findRelevantConfusables(dueWords);
  const questions: ConfusableQuestion[] = [];

  for (const pair of pairs) {
    // Find which level this pair belongs to (use first matching level)
    const level = pair.levels[0] ?? "A1";

    // Create a question for each word in the pair
    for (const word of pair.words) {
      questions.push({
        kind: "confusable",
        targetWord: word,
        pair,
        allWords: pair.words,
        level,
      });
    }
  }

  return shuffle(questions);
}

// ── Main component ───────────────────────────────────────────────────────────

export default function ReviewSession({ onBack, onFinish }: Props) {
  const { t, lang, dir } = useI18n();
  const { profile } = useAuth();
  const targetLang = (profile?.target_language ?? "french") as string;
  const speechLang = targetLang === "german" ? "de" : targetLang === "arabic" ? "ar" : targetLang === "spanish" ? "es" : targetLang === "english" ? "en" : "fr";
  const inputRef = useRef<HTMLInputElement>(null);

  const [loading, setLoading] = useState(true);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [current, setCurrent] = useState(0);
  const [input, setInput] = useState("");
  const [result, setResult] = useState<"correct" | "wrong" | null>(null);
  const [score, setScore] = useState(0);
  const [xp, setXp] = useState(0);
  const [done, setDone] = useState(false);
  const [animClass, setAnimClass] = useState("");
  const [showConfusableHint, setShowConfusableHint] = useState(false);
  const { safeTimeout } = useSafeTimeout();

  // Load questions
  const loadQuestions = useCallback(async () => {
    const items = await loadAllDueItems();
    const { wordMap, sentenceMap } = buildLookupMaps();
    const regularQs: ReviewQuestion[] = [];

    const dueWords: string[] = [];

    for (const item of items) {
      if (item.kind === "word") {
        dueWords.push(item.text);
        const lookup = wordMap.get(item.text);
        if (lookup) {
          regularQs.push({
            kind: "regular",
            item,
            french: item.text,
            english: lookup.en,
            alternates: lookup.alternates,
            translations: lookup.translations,
          });
        }
      } else {
        const lookup = sentenceMap.get(item.text);
        if (lookup) {
          regularQs.push({
            kind: "regular",
            item,
            french: item.text,
            english: lookup.en,
            alternates: lookup.alternates,
            translations: lookup.translations,
          });
        }
      }
    }

    // Build confusable questions
    const confusableQs = buildConfusableQuestions(dueWords);

    // Interleave: place confusable questions every 3-4 regular questions
    const allQs: Question[] = [];
    let regIdx = 0;
    let confIdx = 0;
    const confusableInterval = 4;

    while (regIdx < regularQs.length || confIdx < confusableQs.length) {
      // Add regular questions
      const nextConfusableAt = allQs.length + (confusableInterval - (allQs.length % confusableInterval));
      while (regIdx < regularQs.length && allQs.length < nextConfusableAt) {
        allQs.push(regularQs[regIdx++]);
      }
      // Add one confusable question
      if (confIdx < confusableQs.length) {
        allQs.push(confusableQs[confIdx++]);
      }
    }

    return allQs;
  }, []);

  useEffect(() => {
    loadQuestions().then((qs) => {
      setQuestions(qs);
      setLoading(false);
    });
    return () => stopSpeaking();
  }, [loadQuestions]);

  const q = questions[current];
  const questionShownAt = useRef<number>(Date.now());

  useEffect(() => {
    if (!q) return;
    setResult(null);
    setInput("");
    setAnimClass("");
    setShowConfusableHint(false);
    questionShownAt.current = Date.now();
    const timer = setTimeout(() => {
      if (q.kind === "regular") {
        speak(q.french, { lang: speechLang });
      }
      inputRef.current?.focus();
    }, 200);
    return () => clearTimeout(timer);
  }, [current, q]);

  const playAudio = useCallback(() => {
    if (q?.kind === "regular") speak(q.french, { lang: speechLang });
  }, [q]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (result !== null || !q) return;

    let correct = false;

    if (q.kind === "regular") {
      const alternates = q.alternates ?? [];
      correct = checkAnswer(input, q.french, alternates);
      setResult(correct ? "correct" : "wrong");
      if (q.item.kind === "word") {
        upsertVocab(q.french, q.item.level, correct);
      } else {
        upsertSentenceReview(q.french, q.item.level, correct);
      }
    } else {
      // Confusable question
      correct = checkAnswer(input, q.targetWord.fr, []);
      setResult(correct ? "correct" : "wrong");
    }

    logAnswer(q.kind === "regular" ? 2 : 1, correct, Date.now() - questionShownAt.current);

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
  };

  const handleNext = () => {
    if (current + 1 >= questions.length) {
      setDone(true);
      onFinish?.(score, questions.length);
    } else {
      setCurrent((c) => c + 1);
    }
  };

  // ── Loading state ────────────────────────────────────────────────────────
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: "var(--surface-0)" }} dir={dir}>
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 rounded-full border-2 border-red-600 border-t-transparent animate-spin" />
          <div className="text-sm" style={{ color: "var(--ink-400)" }}>{t("loading")}</div>
        </div>
      </div>
    );
  }

  // ── Empty state ──────────────────────────────────────────────────────────
  if (questions.length === 0) {
    return (
      <div className="min-h-screen flex flex-col" style={{ background: "var(--surface-0)" }} dir={dir}>
        <header
          className="sticky top-0 z-20"
          style={{ background: "#0D0D0D", backdropFilter: "blur(12px)", borderBottom: "1px solid rgba(255,255,255,0.07)" }}
        >
          <div className="max-w-2xl mx-auto px-4 py-3 flex items-center gap-3">
            <button onClick={onBack} className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)" }}>
              <ArrowLeft className="w-4 h-4 text-ink-300" style={{ transform: dir === "rtl" ? "scaleX(-1)" : undefined }} />
            </button>
            <span className="text-sm font-bold text-ink-100">{t("review")}</span>
          </div>
        </header>
        <main className="flex-1 flex flex-col items-center justify-center text-center px-6">
          <div className="text-5xl mb-4">🎉</div>
          <h2 className="heading-display text-2xl text-ink-50 mb-2">{t("allCaughtUp")}</h2>
          <p className="text-sm text-ink-400 mb-6">{t("nothingToReview")}</p>
          <button onClick={onBack} className="btn-primary mb-8">{t("back")}</button>
          <div className="w-full max-w-md space-y-4">
            <BestTimeSuggestion />
            <ErrorInsights />
          </div>
        </main>
      </div>
    );
  }

  const pct = questions.length > 0 ? Math.round((current / questions.length) * 100) : 0;
  const progressPct = Math.round((score / questions.length) * 100);
  const isConfusable = q?.kind === "confusable";

  // ── Done state ───────────────────────────────────────────────────────────
  if (done) {
    const perfect = score === questions.length;
    const circumference = 2 * Math.PI * 38;
    const strokeColor = perfect ? "#FFFFFF" : progressPct >= 80 ? "#10b981" : "#ef4444";

    return (
      <div className="min-h-screen flex flex-col" style={{ background: "var(--surface-0)" }} dir={dir}>
        <header
          className="sticky top-0 z-20"
          style={{ background: "#0D0D0D", backdropFilter: "blur(12px)", borderBottom: "1px solid rgba(255,255,255,0.07)" }}
        >
          <div className="max-w-2xl mx-auto px-4 py-3 flex items-center gap-3">
            <button onClick={onBack} className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)" }}>
              <ArrowLeft className="w-4 h-4 text-ink-300" style={{ transform: dir === "rtl" ? "scaleX(-1)" : undefined }} />
            </button>
            <span className="text-sm font-bold text-ink-100">{t("review")}</span>
          </div>
        </header>
        <main className="flex-1 flex flex-col items-center justify-center text-center px-6 py-10 animate-pop-in">
          <div className="relative w-32 h-32 mb-6">
            <svg className="w-full h-full -rotate-90" viewBox="0 0 84 84">
              <circle cx="42" cy="42" r="38" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="6" />
              <circle
                cx="42" cy="42" r="38" fill="none" stroke={strokeColor} strokeWidth="6"
                strokeLinecap="round" strokeDasharray={`${circumference * progressPct / 100} ${circumference}`}
                style={{ transition: "stroke-dasharray 1.2s cubic-bezier(0.16,1,0.3,1)", filter: `drop-shadow(0 0 8px ${strokeColor}88)` }}
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="heading-display text-2xl text-ink-50">{progressPct}%</span>
            </div>
          </div>

          <h2 className="heading-display text-2xl text-ink-50 mb-1">
            {perfect ? (lang === "ar" ? "ممتاز!" : "Perfect!") : (lang === "ar" ? "أحسنت!" : "Nice work!")}
          </h2>
          <p className="text-ink-400 mb-1 text-sm">
            <span className="font-bold text-ink-100 text-base">{score}</span>
            <span> / {questions.length} {lang === "ar" ? "صحيح" : "correct"}</span>
          </p>

          {xp > 0 && (
            <div className="chip chip-gold mt-2 mb-6 text-sm px-4 py-1.5">
              <Zap className="w-3.5 h-3.5" /> +{xp} XP
            </div>
          )}

          <div className="flex gap-3 mb-8">
            <button onClick={onBack} className="btn-secondary">{t("back")}</button>
            <button
              onClick={() => {
                setCurrent(0); setScore(0); setXp(0); setDone(false);
                setLoading(true);
                loadQuestions().then((qs) => { setQuestions(qs); setLoading(false); });
              }}
              className="btn-primary flex items-center gap-2"
            >
              <RotateCcw className="w-4 h-4" /> {t("reviewAgain")}
            </button>
          </div>
          <div className="w-full max-w-md space-y-4">
            <BestTimeSuggestion compact />
            <ErrorInsights />
          </div>
        </main>
      </div>
    );
  }

  // ── Active review ────────────────────────────────────────────────────────
  return (
    <div className="min-h-screen flex flex-col" style={{ background: "var(--surface-0)" }} dir={dir}>
      {/* Header */}
      <header
        className="sticky top-0 z-20"
        style={{ background: "#0D0D0D", backdropFilter: "blur(12px)", borderBottom: "1px solid rgba(255,255,255,0.07)" }}
      >
        <div className="max-w-2xl mx-auto px-4 py-3">
          <div className="flex items-center gap-3 mb-3">
            <button onClick={onBack} className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)" }}>
              <ArrowLeft className="w-4 h-4 text-ink-300" style={{ transform: dir === "rtl" ? "scaleX(-1)" : undefined }} />
            </button>
            <div className="flex-1 min-w-0 flex items-center gap-2">
              <span className="level-badge level-a1">{isConfusable ? q.level : q.item.level}</span>
              <span className="text-ink-500 text-xs truncate hidden sm:block">{t("review")}</span>
              <span className="text-ink-600 text-xs hidden sm:block">·</span>
              {isConfusable ? (
                <span className="text-xs px-2 py-0.5 rounded-full font-semibold" style={{
                  background: "rgba(168,85,247,0.12)",
                  color: "#c084fc",
                }}>
                  {lang === "ar" ? "كلمات متشابهة" : "Confusable"}
                </span>
              ) : (
                <span className="text-xs px-2 py-0.5 rounded-full font-semibold" style={{
                  background: q.item.kind === "word" ? "rgba(255,255,255,0.08)" : "rgba(234,179,8,0.12)",
                  color: q.item.kind === "word" ? "rgba(255,255,255,0.5)" : "#D4CCF7",
                }}>
                  {q.item.kind === "word" ? t("sectionWords") : t("sectionSentences")}
                </span>
              )}
            </div>
            <div className="flex items-center gap-2.5">
              <div className="flex items-center gap-1">
                <span className="text-sm font-bold text-jade-400">{score}</span>
                <span className="text-xs text-ink-500">/ {questions.length}</span>
              </div>
              {xp > 0 && (
                <div className="chip chip-gold">
                  <Zap className="w-2.5 h-2.5" /> {xp}
                </div>
              )}
            </div>
          </div>
          <div className="prog-track">
            <div className="prog-fill progress-shimmer" style={{ width: `${pct}%` }} />
          </div>
          <div className="flex justify-between mt-1">
            <span className="text-[10px] text-ink-600">
              {lang === "ar" ? `${Math.min(current + 1, questions.length)} / ${questions.length}` : `${Math.min(current + 1, questions.length)} of ${questions.length}`}
            </span>
            <span className="text-[10px] text-ink-600">{pct}%</span>
          </div>
        </div>
      </header>

      {/* Content */}
      <main className={`flex-1 flex flex-col max-w-2xl mx-auto w-full px-4 py-5 ${animClass}`}>

        {/* ── Confusable pair card ── */}
        {isConfusable && (
          <ConfusableCard
            pair={q.pair}
            targetWord={q.targetWord}
            showHint={showConfusableHint}
            onToggleHint={() => setShowConfusableHint((h) => !h)}
            lang={lang}
          />
        )}

        {/* ── Regular prompt card ── */}
        {!isConfusable && (
          <div className="glass rounded-2xl p-5 sm:p-8 mb-5 text-center">
            <div className="text-xs font-bold text-zinc-500 uppercase tracking-widest mb-3">
              {t("writeFrenchWordFor")}
            </div>
            <div className="text-2xl sm:text-3xl font-bold text-white mb-2 select-text leading-relaxed">
              {getTranslation(q.translations, lang, q.english)}
            </div>
            <button
              onClick={playAudio}
              className="mt-3 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-red-600/20 border border-red-600/40 text-red-400 hover:bg-red-600/30 transition-colors text-sm font-semibold"
            >
              {t("listen")}
            </button>
          </div>
        )}

        <p className="text-xs text-zinc-500 mb-4 text-center">
          {isConfusable
            ? (lang === "ar" ? "اكتب الكلمة الصحيحة من المجموعة" : "Type the correct word from the group above")
            : getCopyWordLabel(targetLang, lang)}
        </p>

        <form onSubmit={handleSubmit}>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            disabled={result !== null}
            placeholder={getTypeWordPlaceholder(targetLang, lang)}
            autoComplete="off" autoCorrect="off" autoCapitalize="off" spellCheck={false}
            className={`w-full text-center text-xl font-bold py-4 rounded-xl border-2 outline-none transition-all bg-[#050505] text-white
              placeholder-zinc-700 focus:border-[rgba(184,169,232,0.4)]
              ${result === "correct" ? "input-correct" : result === "wrong" ? "input-wrong" : "border-[rgba(184,169,232,0.15)]"}`}
          />

          {result !== null && (
            <div className="mt-4 animate-slide-up">
              <div className={`flex items-center gap-2 justify-center font-bold mb-3 text-sm ${
                result === "correct" ? "text-green-400" : "text-red-400"}`}>
                {result === "correct"
                  ? <><Check className="w-4 h-4" /> {t("correctPlusXp")}</>
                  : <><X className="w-4 h-4" /> {t("wrong")}</>}
              </div>

              {/* Wrong answer feedback */}
              {result === "wrong" && (
                <div className="glass rounded-xl p-3 text-center mb-3">
                  <div className="text-xs text-zinc-500 mb-1">{t("youTyped")}</div>
                  <div className="text-lg font-bold text-red-400">{input || "\u2014"}</div>
                  <div className="text-xs text-zinc-500 mt-1">{t("correctAnswer")}</div>
                  <div className="text-lg font-bold text-green-400">
                    {isConfusable ? q.targetWord.fr : q.french}
                  </div>
                </div>
              )}

              {/* Confusable explanation (after answering) */}
              {isConfusable && (
                <div
                  className="rounded-xl p-3 mb-3 text-left"
                  style={{
                    background: "rgba(168,85,247,0.06)",
                    border: "1px solid rgba(168,85,247,0.15)",
                  }}
                >
                  <div className="flex items-center gap-1.5 mb-1.5">
                    <AlertTriangle className="w-3.5 h-3.5" style={{ color: "#c084fc" }} />
                    <span className="text-[11px] font-bold uppercase tracking-wider" style={{ color: "#c084fc" }}>
                      {lang === "ar" ? "لا تخلط بينهما" : "Don't confuse"}
                    </span>
                  </div>
                  <p className="text-xs leading-relaxed" style={{ color: "rgba(255,255,255,0.5)" }}>
                    {q.pair.explanation[lang === "ar" ? "ar" : "en"]}
                  </p>
                </div>
              )}

              <button
                onClick={handleNext}
                className="w-full py-3 rounded-xl bg-red-600 text-white font-bold hover:bg-red-500 transition-colors shadow-lg shadow-red-900/40 flex items-center justify-center gap-2"
              >
                {current + 1 >= questions.length ? t("finish") : t("next")}
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}

          {result === null && (
            <button
              type="submit"
              disabled={!input.trim()}
              className="w-full mt-4 py-3 rounded-xl bg-red-600 text-white font-bold hover:bg-red-500 disabled:bg-black disabled:text-zinc-600 transition-colors"
            >
              {t("check")}
            </button>
          )}
        </form>
      </main>
    </div>
  );
}

// ── Confusable pair card ─────────────────────────────────────────────────────

function ConfusableCard({
  pair,
  targetWord,
  showHint,
  onToggleHint,
  lang,
}: {
  pair: ConfusablePair;
  targetWord: ConfusableWord;
  showHint: boolean;
  onToggleHint: () => void;
  lang: string;
}) {
  return (
    <div className="mb-5">
      {/* Target prompt */}
      <div className="glass rounded-2xl p-6 mb-3 text-center">
        <div className="text-xs font-bold text-zinc-500 uppercase tracking-widest mb-2">
          {lang === "ar" ? "أي كلمة تعني" : "Which word means"}
        </div>
        <div className="text-2xl sm:text-3xl font-bold text-white mb-1 select-text">
          {targetWord.en}
        </div>
        <div className="text-xs text-zinc-500 italic">{targetWord.grammar}</div>
      </div>

      {/* Comparison grid */}
      <div className="grid gap-2" style={{ gridTemplateColumns: `repeat(${Math.min(pair.words.length, 4)}, 1fr)` }}>
        {pair.words.map((w) => {
          const isTarget = w.fr === targetWord.fr;
          return (
            <div
              key={w.fr}
              className="rounded-xl px-3 py-2.5 text-center transition-all"
              style={{
                background: isTarget ? "rgba(168,85,247,0.1)" : "rgba(255,255,255,0.03)",
                border: isTarget ? "1px solid rgba(168,85,247,0.3)" : "1px solid rgba(255,255,255,0.06)",
              }}
            >
              <div className="text-lg font-bold" style={{ color: isTarget ? "#c084fc" : "rgba(255,255,255,0.6)" }}>
                {w.fr}
              </div>
              <div className="text-[10px] mt-0.5" style={{ color: "rgba(255,255,255,0.3)" }}>
                {w.en}
              </div>
            </div>
          );
        })}
      </div>

      {/* Hint toggle */}
      <button
        onClick={onToggleHint}
        className="mt-2.5 flex items-center gap-1.5 text-[11px] font-semibold mx-auto transition-colors"
        style={{ color: showHint ? "#c084fc" : "rgba(255,255,255,0.3)" }}
      >
        <Info className="w-3 h-3" />
        {showHint
          ? (lang === "ar" ? "إخفاء الفرق" : "Hide difference")
          : (lang === "ar" ? "ما الفرق؟" : "What's the difference?")}
      </button>

      {/* Explanation panel */}
      {showHint && (
        <div
          className="mt-2 rounded-xl p-3 animate-slide-up"
          style={{
            background: "rgba(168,85,247,0.06)",
            border: "1px solid rgba(168,85,247,0.12)",
          }}
        >
          <p className="text-xs leading-relaxed" style={{ color: "rgba(255,255,255,0.5)" }}>
            {pair.explanation[lang === "ar" ? "ar" : "en"]}
          </p>
        </div>
      )}
    </div>
  );
}
