import { useEffect, useState, useCallback, useRef } from "react";
import { useSafeTimeout } from "../lib/useSafeTimeout";
import { Volume2, Check, X, ArrowRight } from "lucide-react";
import { Level, TargetLanguage, getSentenceQuestionsMasteryAware, SentenceQuestion, MasteryInfo } from "../data/generator";
import { speak, stopSpeaking } from "../lib/speech";
import { saveProgress, recordWrongAnswer, upsertSentenceReview, logAnswer, loadAllSentenceReviews } from "../lib/supabase";
import { playCorrect, playWrong } from "../lib/sounds";
import { useI18n } from "../lib/I18nContext";
import { getTargetSentenceLabel } from "../lib/i18n";
import { localize, getTranslation } from "../lib/exercise-translations";
import { highlightWord } from "../data/pronunciation";
import LessonShell, { LessonComplete } from "./LessonShell";
import CharacterTypingArea from "./CharacterTypingArea";

const MAX_RECENTLY_SHOWN = 60;

function loadRecentlyShown(targetLang: string): Set<string> {
  try {
    const key = `sentences_recently_shown_${targetLang}`;
    const raw = sessionStorage.getItem(key);
    if (!raw) return new Set();
    return new Set(JSON.parse(raw));
  } catch {
    return new Set();
  }
}

function saveRecentlyShown(set: Set<string>, targetLang: string): void {
  try {
    const key = `sentences_recently_shown_${targetLang}`;
    const arr = Array.from(set);
    sessionStorage.setItem(key, JSON.stringify(arr));
  } catch {
    // ignore
  }
}

interface Props {
  level: Level;
  stage: number;
  targetLang?: TargetLanguage;
  onBack: () => void;
  onFinish: (score: number, total: number) => void;
}

export default function SentencesExercise({ level, stage, targetLang = "french", onBack, onFinish }: Props) {
  const { t, lang } = useI18n();
  const section = 2;

  console.log("[SentencesExercise] targetLang =", targetLang, "level =", level, "stage =", stage);

  const [questions, setQuestions] = useState<SentenceQuestion[]>([]);
  const [current, setCurrent] = useState(0);
  const recentlyShownRef = useRef<Set<string>>(loadRecentlyShown(targetLang));

  // Load SRS data and generate mastery-aware questions
  useEffect(() => {
    loadAllSentenceReviews(level).then((rows) => {
      const masteryMap = new Map<string, MasteryInfo>();
      for (const row of rows) {
        const total = (row.times_correct ?? 0) + (row.times_wrong ?? 0);
        if (total > 0) {
          const accuracy = (row.times_correct ?? 0) / total * 100;
          masteryMap.set(row.sentence, {
            accuracy,
            attempts: total,
            mastered: accuracy >= 85 && total >= 3,
          });
        }
      }
      const qs = getSentenceQuestionsMasteryAware(level, stage, 20, masteryMap, targetLang, recentlyShownRef.current);
      setQuestions(qs);
      for (const q of qs) {
        recentlyShownRef.current.add(q.french);
      }
      if (recentlyShownRef.current.size > MAX_RECENTLY_SHOWN) {
        const arr = Array.from(recentlyShownRef.current);
        recentlyShownRef.current = new Set(arr.slice(arr.length - MAX_RECENTLY_SHOWN));
      }
      saveRecentlyShown(recentlyShownRef.current, targetLang);
    }).catch(() => {
      const qs = getSentenceQuestionsMasteryAware(level, stage, 20, null, targetLang, recentlyShownRef.current);
      setQuestions(qs);
      for (const q of qs) {
        recentlyShownRef.current.add(q.french);
      }
      if (recentlyShownRef.current.size > MAX_RECENTLY_SHOWN) {
        const arr = Array.from(recentlyShownRef.current);
        recentlyShownRef.current = new Set(arr.slice(arr.length - MAX_RECENTLY_SHOWN));
      }
      saveRecentlyShown(recentlyShownRef.current, targetLang);
    });
  }, [level, stage, targetLang]);
  const [result, setResult] = useState<"correct" | "wrong" | null>(null);
  const [score, setScore] = useState(0);
  const [xp, setXp] = useState(0);
  const [done, setDone] = useState(false);
  const [animClass, setAnimClass] = useState("");
  const questionShownAt = useRef<number>(Date.now());
  const { safeTimeout } = useSafeTimeout();

  const q = questions[current];

  useEffect(() => {
    if (!q) return;
    setResult(null);
    setAnimClass("");
    questionShownAt.current = Date.now();
    const timer = setTimeout(() => {
      speak(q.french, { lang: targetLang === "german" ? "de" : targetLang === "arabic" ? "ar" : targetLang === "spanish" ? "es" : targetLang === "english" ? "en" : "fr" });
    }, 200);
    return () => clearTimeout(timer);
  }, [current, q]);

  useEffect(() => () => stopSpeaking(), []);

  const playAudio = useCallback(() => q ? speak(q.french, { lang: targetLang === "german" ? "de" : targetLang === "arabic" ? "ar" : targetLang === "spanish" ? "es" : targetLang === "english" ? "en" : "fr" }) : undefined, [q, targetLang]);

  // Build pronunciation map for the sentence
  const getPronunciationType = useCallback(
    (index: number): "normal" | "combo" | "silent" | "nasal" => {
      if (!q) return "normal";
      const sentence = q.french;
      // Find which word this character belongs to
      let charCount = 0;
      const tokens = sentence.match(/[^\s]+|\s+/g) ?? [];
      for (const token of tokens) {
        if (/^\s+$/.test(token)) {
          charCount += token.length;
          continue;
        }
        // This is a word token
        const wordStart = charCount;
        const wordEnd = charCount + token.length;
        if (index >= wordStart && index < wordEnd) {
          // Character is within this word
          const wordIndex = index - wordStart;
          const segments = highlightWord(token);
          let segStart = 0;
          for (const seg of segments) {
            const segEnd = segStart + seg.text.length;
            if (wordIndex >= segStart && wordIndex < segEnd) {
              return seg.type;
            }
            segStart = segEnd;
          }
        }
        charCount += token.length;
      }
      return "normal";
    },
    [q]
  );

  const handleTypingComplete = useCallback(
    (typingResult: { accuracy: number; wpm: number; allCorrect: boolean }) => {
      if (!q) return;
      const correct = typingResult.allCorrect;
      setResult(correct ? "correct" : "wrong");
      upsertSentenceReview(q.french, level, correct);
      logAnswer(section, correct, Date.now() - questionShownAt.current);
      if (correct) {
        setScore((s) => s + 1);
        setXp((x) => x + 10);
        setAnimClass("animate-flash-green");
        playCorrect();
      } else {
        setAnimClass("animate-shake");
        playWrong();
        recordWrongAnswer(section, level, stage, q.french, "", q.french);
      }
      safeTimeout(() => setAnimClass(""), 600);
    },
    [q, level, stage, section]
  );

  const handleNext = useCallback(async () => {
    if (current + 1 >= questions.length) {
      await saveProgress(section, level, stage, score, true);
      setDone(true);
    } else {
      setCurrent((c) => c + 1);
    }
  }, [current, questions.length, section, level, stage, score]);

  // Enter key to advance after result shown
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

  if (questions.length === 0) {
    return (
      <LessonShell section={section} level={level} stage={stage}
        current={0} total={20} score={0} xp={0} onBack={onBack}>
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
      <div className={`flex-1 flex flex-col ${animClass}`}>

        {/* Sentence card with audio */}
        <div className="flex items-center justify-between mb-5">
          <div className="text-xs font-bold text-white/30 uppercase tracking-widest">{getTargetSentenceLabel(targetLang, lang)}</div>
          <button
            onClick={playAudio}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[rgba(184,169,232,0.08)] border border-[rgba(184,169,232,0.18)] text-[#B8A9E8]/70 hover:bg-[rgba(184,169,232,0.15)] hover:text-[#B8A9E8] transition-colors text-sm font-semibold"
          >
            <Volume2 className="w-4 h-4" /> {t("listen")}
          </button>
        </div>

        {/* Character-by-character typing area */}
        <CharacterTypingArea
          key={q.french}
          text={q.french}
          translation={getTranslation(q.translations, lang, q.english)}
          secondaryTranslation={lang !== "en" ? q.english : undefined}
          secondaryDir="ltr"
          targetLang={targetLang}
          getPronunciationType={getPronunciationType}
          onComplete={handleTypingComplete}
        />

        {/* Result feedback */}
        {result !== null && (
          <div className="mt-5 animate-slide-up">
            <div className={`flex items-center gap-2 justify-center font-bold mb-3 text-sm ${
              result === "correct" ? "text-green-400" : "text-red-400"}`}>
              {result === "correct"
                ? <><Check className="w-4 h-4" /> {t("correctPlusXp")}</>
                : <><X className="w-4 h-4" /> {t("wrong")}</>}
            </div>
            {result === "wrong" && (
              <div className="rounded-xl p-3 text-center mb-3" style={{ background: "rgba(184,169,232,0.06)", border: "1px solid rgba(184,169,232,0.12)" }}>
                <div className="text-xs text-white/30 mb-1">{t("correctAnswer")}</div>
                <div dir="auto" className="text-lg font-bold text-green-400" style={{ unicodeBidi: "isolate" }}>{q.french}</div>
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
