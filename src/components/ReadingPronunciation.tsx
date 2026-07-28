import { useEffect, useState, useCallback } from "react";
import { useSafeTimeout } from "../lib/useSafeTimeout";
import { Volume2, Play, ArrowRight, BookOpen, Check, X, ChevronDown, Mic, List } from "lucide-react";
import { Level, TargetLanguage, getReadingText } from "../data/generator";
import { speak, stopSpeaking, initVoices } from "../lib/speech";
import { highlightWord, wordBreakdown } from "../data/pronunciation";
import { saveProgress } from "../lib/supabase";
import { playCorrect, playWrong } from "../lib/sounds";
import LessonShell, { LessonComplete } from "./LessonShell";
import { KaraokeTextReader, WordKaraokeCard } from "./KaraokeReader";
import CharacterTypingArea from "./CharacterTypingArea";
import { useI18n } from "../lib/I18nContext";
import { getCopyTextLabel } from "../lib/i18n";
import { getTranslation } from "../lib/exercise-translations";

interface Props {
  level: Level;
  stage: number;
  targetLang?: TargetLanguage;
  onBack: () => void;
  onFinish: (score: number, total: number) => void;
}

function splitSentences(text: string): string[] {
  return text
    .split(/(?<=[.!?])\s+/)
    .map((s) => s.trim())
    .filter((s) => s.length > 0);
}

function tokenizeForHighlight(text: string): string[] {
  return text.match(/[^\s]+|\s+/g) ?? [];
}

function isWordToken(t: string) {
  return /\w/.test(t) && !/^\s+$/.test(t);
}

function cleanToken(t: string) {
  return t.replace(/[.,;:!?«»""'()–—]/g, "");
}

type ReadMode = "karaoke" | "words" | "listen";

export default function ReadingPronunciation({ level, stage, targetLang = "french", onBack, onFinish }: Props) {
  const { t, lang } = useI18n();

  console.log("[ReadingPronunciation] targetLang =", targetLang, "level =", level, "stage =", stage);

  const [text] = useState(() => getReadingText(level, stage, targetLang));
  const [sentences] = useState(() => splitSentences(text.text));
  const [readMode, setReadMode] = useState<ReadMode>("karaoke");

  const [showTranslation, setShowTranslation] = useState(false);

  const [selectedWord, setSelectedWord] = useState<{
    word: string; explanation: string;
  } | null>(null);
  const [activeToken, setActiveToken] = useState<string | null>(null);

  const [wordsResult, setWordsResult] = useState<"correct" | "wrong" | null>(null);

  const [listenIdx, setListenIdx] = useState(0);
  const [listenResult, setListenResult] = useState<"correct" | "wrong" | null>(null);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);
  const [animClass, setAnimClass] = useState("");
  const { safeTimeout } = useSafeTimeout();

  const total = sentences.length;
  const currentSentence = sentences[listenIdx];

  useEffect(() => {
    let cancelled = false;
    setListenResult(null);
    initVoices().then(() => {
      if (!cancelled) speak(currentSentence, { rate: 0.85, lang: targetLang === "german" ? "de" : targetLang === "arabic" ? "ar" : targetLang === "spanish" ? "es" : targetLang === "english" ? "en" : "fr" });
    });
    return () => { cancelled = true; };
  }, [listenIdx, currentSentence, targetLang]);

  useEffect(() => () => stopSpeaking(), []);

  const handleWordClick = useCallback((token: string) => {
    const cleaned = cleanToken(token);
    if (!cleaned) return;
    const analysis = wordBreakdown(cleaned);
    setSelectedWord({ word: cleaned, explanation: analysis.explanation });
    setActiveToken(cleaned);
  }, []);

  const handleListenNext = async () => {
    if (listenIdx + 1 >= sentences.length) {
      await saveProgress(4, level, stage, score, score === total);
      setDone(true);
    } else {
      setListenIdx((i) => i + 1);
    }
  };

  const tokens = tokenizeForHighlight(text.text);

  if (done) {
    return (
      <LessonShell section={4} level={level} stage={stage}
        current={total} total={total} score={score} onBack={onBack}>
        <LessonComplete score={score} total={total} onBack={onBack}
          onNext={() => onFinish(score, total)} />
      </LessonShell>
    );
  }

  return (
    <LessonShell section={4} level={level} stage={stage}
      current={listenIdx} total={total} score={score} onBack={onBack}>
      <div className="flex-1 flex flex-col gap-5">

        {/* ── Mode Tabs ─────────────────────────────────────── */}
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setReadMode("karaoke")}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              readMode === "karaoke"
                ? "bg-red-600 text-white shadow-red-glow-sm"
                : "bg-black text-zinc-400 hover:bg-zinc-900 border border-zinc-800"
            }`}
          >
            <Play className="w-3.5 h-3.5" /> {t("karaoke")}
          </button>
          <button
            onClick={() => setReadMode("words")}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              readMode === "words"
                ? "bg-red-600 text-white shadow-red-glow-sm"
                : "bg-black text-zinc-400 hover:bg-zinc-900 border border-zinc-800"
            }`}
          >
            <List className="w-3.5 h-3.5" /> {t("wordByWord")}
          </button>
          <button
            onClick={() => setReadMode("listen")}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              readMode === "listen"
                ? "bg-red-600 text-white shadow-red-glow-sm"
                : "bg-black text-zinc-400 hover:bg-zinc-900 border border-zinc-800"
            }`}
          >
            <Mic className="w-3.5 h-3.5" /> {t("dictation")}
          </button>
        </div>

        {/* ── KARAOKE MODE ──────────────────────────────────── */}
        {readMode === "karaoke" && (
          <KaraokeTextReader text={text.text} title={text.title} />
        )}

        {/* ── WORD BY WORD MODE ─────────────────────────────── */}
        {readMode === "words" && (
          <div className="glass rounded-2xl p-5">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-red-500" />
                <h2 className="text-lg font-black text-zinc-100">{text.title}</h2>
              </div>
              <button
                onClick={() => setShowTranslation((s) => !s)}
                className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-black text-zinc-400 text-xs font-bold hover:bg-zinc-900 border border-zinc-800 transition-colors"
              >
                {showTranslation ? t("hide") : t("translate")} <ChevronDown className={`w-3 h-3 transition-transform ${showTranslation ? "rotate-180" : ""}`} />
              </button>
            </div>

            <p dir="ltr" className="leading-loose text-base text-zinc-200 select-text cursor-text text-ltr-isolate">
              {tokens.map((token, i) => {
                if (!isWordToken(token)) return <span key={i}>{token}</span>;
                const cleaned = cleanToken(token);
                const isActive = activeToken === cleaned;
                return (
                  <button
                    key={i}
                    type="button"
                    onClick={() => handleWordClick(token)}
                    className={`rounded px-0.5 transition-colors font-normal text-left ${
                      isActive
                        ? "bg-red-500/25 text-red-300"
                        : "hover:bg-zinc-700/50 text-zinc-200"
                    }`}
                    title="Click for pronunciation breakdown"
                  >
                    {token}
                  </button>
                );
              })}
            </p>

            {showTranslation && (
              <div className="mt-4 pt-4 border-t border-zinc-700/50 animate-fade-in">
                <div className="text-[10px] font-bold text-zinc-600 uppercase tracking-wider mb-1">{t("translation") || "Translation"}</div>
                <p className="text-zinc-400 text-sm leading-relaxed select-text">{getTranslation(text.translations, lang, text.translation)}</p>
                {lang !== "en" && text.translation && (
                  <>
                    <div className="text-[10px] font-bold text-zinc-600 uppercase tracking-wider mb-1 mt-3">{t("englishTranslation") || "English Translation"}</div>
                    <p className="text-zinc-400 text-sm leading-relaxed select-text">{text.translation}</p>
                  </>
                )}
              </div>
            )}

            {selectedWord && (
              <div className="mt-4">
                <WordKaraokeCard word={selectedWord.word} />
              </div>
            )}

            {/* ── Copy writing practice ── */}
            <div className="mt-5 pt-5 border-t border-zinc-700/50">
              <p className="text-xs text-zinc-500 mb-3">
                {getCopyTextLabel(targetLang, lang)}
              </p>
              <CharacterTypingArea
                key={`${text.text}-${wordsResult}`}
                text={text.text}
                translation={showTranslation ? getTranslation(text.translations, lang, text.translation) : ""}
                secondaryTranslation={showTranslation && lang !== "en" ? text.translation : ""}
                secondaryDir="ltr"
                targetLang={targetLang}
                onComplete={(typingResult) => {
                  const correct = typingResult.allCorrect;
                  setWordsResult(correct ? "correct" : "wrong");
                  if (correct) { playCorrect(); } else { playWrong(); }
                }}
              />

              {wordsResult !== null && (
                <div className="mt-4 animate-slide-up">
                  <div className={`flex items-center gap-2 justify-center font-bold mb-3 text-sm ${
                    wordsResult === "correct" ? "text-green-400" : "text-red-400"}`}>
                    {wordsResult === "correct"
                      ? <><Check className="w-4 h-4" /> {t("correct")}</>
                      : <><X className="w-4 h-4" /> {t("wrong")}</>}
                  </div>
                  {wordsResult === "wrong" && (
                    <div className="glass rounded-xl p-3 text-center mb-3">
                      <div className="text-xs text-zinc-500 mb-1">{t("correctAnswer")}</div>
                      <div dir="ltr" className="text-lg font-bold text-green-400 text-ltr-isolate">{text.text}</div>
                    </div>
                  )}
                  <button
                    type="button"
                    onClick={() => { setWordsResult(null); }}
                    className="w-full py-3 rounded-xl bg-red-600 text-white font-bold hover:bg-red-500 transition-colors flex items-center justify-center gap-2"
                  >
                    {t("tryAgainBtn")} <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>
          </div>
        )}

        {/* ── LISTENING / DICTATION MODE ────────────────────── */}
        {readMode === "listen" && (
          <div className="flex flex-col gap-5">
            <div className="flex items-center gap-3">
              <button
                onClick={() => speak(currentSentence, { rate: 0.85, lang: targetLang === "german" ? "de" : targetLang === "arabic" ? "ar" : targetLang === "spanish" ? "es" : targetLang === "english" ? "en" : "fr" })}
                className="w-14 h-14 rounded-full bg-red-600 flex items-center justify-center hover:bg-red-500 transition-colors shadow-red-glow-sm flex-shrink-0"
              >
                <Volume2 className="w-6 h-6 text-white" />
              </button>
              <div>
                <div className="text-[10px] font-bold text-zinc-600 uppercase tracking-wider">
                  {t("dictationSentenceOf")} {listenIdx + 1} / {total}
                </div>
                <div className="text-xs text-zinc-500">{t("listenDictationInstructions")}</div>
              </div>
            </div>

            <CharacterTypingArea
              key={`${currentSentence}-${listenResult}`}
              text={currentSentence}
              translation=""
              targetLang={targetLang}
              onComplete={(typingResult) => {
                const correct = typingResult.allCorrect;
                setListenResult(correct ? "correct" : "wrong");
                if (correct) { setScore((s) => s + 1); playCorrect(); setAnimClass("animate-flash-green"); }
                else { playWrong(); setAnimClass("animate-shake"); }
                safeTimeout(() => setAnimClass(""), 600);
              }}
            />

            {listenResult !== null && (
              <div className="mt-2 animate-slide-up">
                <div className={`flex items-center gap-2 font-bold mb-3 text-sm ${listenResult === "correct" ? "text-green-400" : "text-red-400"}`}>
                  {listenResult === "correct"
                    ? <><Check className="w-4 h-4" /> {t("correct")}</>
                    : <><X className="w-4 h-4" /> {t("wrong")}</>}
                </div>
                {listenResult === "wrong" && (
                  <div className="glass rounded-xl p-4 mb-3">
                    <div className="text-[10px] text-zinc-600 uppercase tracking-wider mb-1">{t("correctSentence")}</div>
                    <p dir="ltr" className="text-base font-semibold text-green-300 select-text text-ltr-isolate">{currentSentence}</p>
                  </div>
                )}
                <button
                  type="button"
                  onClick={handleListenNext}
                  className="w-full py-3 rounded-xl bg-white text-black font-bold hover:bg-white/90 transition-colors shadow-lg flex items-center justify-center gap-2"
                >
                  {listenIdx + 1 >= sentences.length ? t("finish") : t("nextSentence")}
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        )}

      </div>
    </LessonShell>
  );
}
