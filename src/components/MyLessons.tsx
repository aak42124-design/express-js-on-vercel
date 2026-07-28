import { useState, useEffect, useCallback, useRef } from "react";
import { useSafeTimeout } from "../lib/useSafeTimeout";
import {
  ArrowLeft, Plus, Pencil, Trash2, Check, X, RotateCcw,
  Clock, Target, Shuffle, Loader2, Languages, PenLine, Sparkles,
  Volume2, ArrowRight,
} from "lucide-react";
import {
  loadCustomSentences, addCustomSentence,
  updateCustomSentence, deleteCustomSentence, logAnswer,
} from "../lib/supabase";
import type { CustomSentence } from "../lib/supabase";
import { playCorrect, playWrong } from "../lib/sounds";
import { useI18n } from "../lib/I18nContext";
import { useAuth } from "../lib/AuthContext";
import { translateText } from "../lib/translate";
import { speak, stopSpeaking } from "../lib/speech";
import CharacterTypingArea from "./CharacterTypingArea";
import Logo from "./Logo";

type TargetLang = "french" | "arabic" | "german" | "spanish" | "english";
type AddMode = "auto" | "manual";

const TARGET_OPTIONS: { value: TargetLang; label: string; flag: string }[] = [
  { value: "french", label: "French",  flag: "🇫🇷" },
  { value: "arabic", label: "Arabic",  flag: "🇸🇦" },
  { value: "german", label: "German",  flag: "🇩🇪" },
  { value: "spanish", label: "Spanish",  flag: "🇪🇸" },
  { value: "english", label: "English",  flag: "🇬🇧" },
];

const LANG_LABEL: Record<TargetLang, string> = {
  french: "French",
  arabic: "Arabic",
  german: "German",
  spanish: "Spanish",
  english: "English",
};

// ── Tabs ──────────────────────────────────────────────────────────────────

type Tab = "sentences" | "practice";

function TabBar({
  active, onChange, sentenceCount, lang,
}: {
  active: Tab; onChange: (t: Tab) => void; sentenceCount: number; lang: string;
}) {
  const tabs: { id: Tab; label: string }[] = [
    { id: "sentences", label: lang === "ar" ? "جمل" : "Sentences" },
    { id: "practice", label: lang === "ar" ? "تدريب" : "Practice" },
  ];
  return (
    <div className="flex gap-1 p-1 rounded-xl" style={{ background: "rgba(184,169,232,0.06)", border: "1px solid rgba(184,169,232,0.08)" }}>
      {tabs.map((t) => (
        <button
          key={t.id}
          onClick={() => onChange(t.id)}
          className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium transition-all"
          style={{
            background: active === t.id ? "rgba(184,169,232,0.14)" : "transparent",
            color: active === t.id ? "#E0DAF8" : "#6B6680",
            border: active === t.id ? "1px solid rgba(184,169,232,0.2)" : "1px solid transparent",
          }}
        >
          {t.label}
          {t.id === "sentences" && (
            <span
              className="text-[10px] font-bold px-1.5 py-0.5 rounded-full"
              style={{
                background: active === t.id ? "rgba(184,169,232,0.18)" : "rgba(184,169,232,0.08)",
                color: active === t.id ? "#D4CCF7" : "#6B6680",
              }}
            >
              {sentenceCount}
            </span>
          )}
        </button>
      ))}
    </div>
  );
}

// ── Add / Edit form ───────────────────────────────────────────────────────

function SentenceForm({
  initial,
  targetLang,
  onSave,
  onCancel,
}: {
  initial?: {
    sentence: string;
    source_text: string;
    source_lang: "en" | "ar";
    target_lang: TargetLang;
  };
  targetLang: TargetLang;
  onSave: (data: {
    sentence: string;
    source_text: string;
    source_lang: "en" | "ar";
    target_lang: TargetLang;
  }) => Promise<string | null>;
  onCancel: () => void;
}) {
  const { lang } = useI18n();
  const isEdit = !!initial;

  const [sourceText, setSourceText] = useState(initial?.source_text ?? "");
  const [mode, setMode] = useState<AddMode>("auto");
  const [translatedText, setTranslatedText] = useState(initial?.sentence ?? "");
  const [translating, setTranslating] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const sourceRef = useRef<HTMLInputElement>(null);
  const translatedRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setTimeout(() => sourceRef.current?.focus(), 100);
  }, []);

  const handleTranslate = async () => {
    const text = sourceText.trim();
    if (!text) return;
    setTranslating(true);
    setError(null);
    const result = await translateText(text, lang, targetLang);
    setTranslating(false);
    if (result) {
      setTranslatedText(result);
      setTimeout(() => translatedRef.current?.focus(), 100);
    } else {
      setError(lang === "ar" ? "فشلت الترجمة. حاول مرة أخرى أو أدخل الترجمة يدوياً." : "Translation failed. Try again or enter the translation manually.");
    }
  };

  const handleSave = async () => {
    const src = sourceText.trim();
    const tgt = translatedText.trim();
    if (!src || !tgt) return;
    setSaving(true);
    setError(null);
    const err = await onSave({
      sentence: tgt,
      source_text: src,
      source_lang: lang,
      target_lang: targetLang,
    });
    setSaving(false);
    if (err) {
      setError(err);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSave();
    }
    if (e.key === "Escape") onCancel();
  };

  return (
    <div
      className="rounded-2xl p-4 space-y-4"
      style={{ background: "rgba(184,169,232,0.04)", border: "1px solid rgba(184,169,232,0.12)" }}
    >
      {/* Source text */}
      <div>
        <label className="text-xs text-ink-400 uppercase tracking-wider font-semibold mb-1.5 block">
          {lang === "ar" ? "أدخل جملتك هنا" : "Enter a sentence in your language"}
        </label>
        <input
          ref={sourceRef}
          type="text"
          dir="auto"
          value={sourceText}
          onChange={(e) => setSourceText(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={lang === "ar" ? "اكتب الجملة هنا..." : "Type a sentence in your language..."}
          className="w-full bg-[#050505] text-ink-100 placeholder-ink-500 rounded-xl px-4 py-3 text-sm outline-none border border-[rgba(184,169,232,0.15)] focus:border-[rgba(184,169,232,0.4)] focus:ring-1 focus:ring-[rgba(184,169,232,0.3)] transition-all"
          maxLength={200}
          autoComplete="off"
          spellCheck={false}
        />
      </div>

      {/* Mode toggle */}
      <div>
        <label className="text-xs text-ink-400 uppercase tracking-wider font-semibold mb-1.5 block">
          {lang === "ar" ? "طريقة الإدخال" : "Input method"}
        </label>
        <div className="flex gap-2">
          <button
            onClick={() => setMode("auto")}
            className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-sm font-medium transition-all"
            style={{
              background: mode === "auto" ? "rgba(184,169,232,0.14)" : "#080808",
              border: mode === "auto" ? "1px solid rgba(184,169,232,0.3)" : "1px solid rgba(184,169,232,0.08)",
              color: mode === "auto" ? "#E0DAF8" : "#6B6680",
            }}
          >
            <Sparkles className="w-3.5 h-3.5" />
            {lang === "ar" ? "ترجمة تلقائية" : "Auto-translate"}
          </button>
          <button
            onClick={() => setMode("manual")}
            className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-sm font-medium transition-all"
            style={{
              background: mode === "manual" ? "rgba(184,169,232,0.14)" : "#080808",
              border: mode === "manual" ? "1px solid rgba(184,169,232,0.3)" : "1px solid rgba(184,169,232,0.08)",
              color: mode === "manual" ? "#E0DAF8" : "#6B6680",
            }}
          >
            <PenLine className="w-3.5 h-3.5" />
            {lang === "ar" ? "إدخال يدوي" : "Manual entry"}
          </button>
        </div>
      </div>

      {/* Translated / target sentence */}
      <div>
        <div className="flex items-center justify-between mb-1.5">
          <label className="text-xs text-ink-400 uppercase tracking-wider font-semibold">
            {lang === "ar" ? `ترجمة ${LANG_LABEL[targetLang]}` : `${LANG_LABEL[targetLang]} Translation`}
          </label>
          {mode === "auto" && (
            <button
              onClick={handleTranslate}
              disabled={!sourceText.trim() || translating}
              className="flex items-center gap-1 text-xs font-medium px-2.5 py-1 rounded-lg transition-all disabled:opacity-30"
              style={{ background: "rgba(184,169,232,0.1)", color: "#D4CCF7", border: "1px solid rgba(184,169,232,0.2)" }}
            >
              {translating ? (
                <Loader2 className="w-3 h-3 animate-spin" />
              ) : (
                <Languages className="w-3 h-3" />
              )}
              {translating
                ? (lang === "ar" ? "جاري الترجمة..." : "Translating...")
                : (lang === "ar" ? "ترجم" : "Translate")}
            </button>
          )}
        </div>
        <input
          ref={translatedRef}
          type="text"
          dir="auto"
          value={translatedText}
          onChange={(e) => setTranslatedText(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={
            mode === "auto"
              ? (lang === "ar" ? "اضغط \"ترجم\" أو اكتب يدوياً..." : "Tap \"Translate\" or type manually...")
              : (lang === "ar" ? `اكتب الترجمة بال${LANG_LABEL[targetLang]}...` : `Type the ${LANG_LABEL[targetLang]} sentence...`)
          }
          className="w-full bg-[#050505] text-ink-100 placeholder-ink-500 rounded-xl px-4 py-3 text-sm outline-none border border-[rgba(184,169,232,0.15)] focus:border-[rgba(184,169,232,0.4)] focus:ring-1 focus:ring-[rgba(184,169,232,0.3)] transition-all"
          maxLength={200}
          autoComplete="off"
          spellCheck={false}
        />
        {error && (
          <p className="text-xs text-red-400 mt-1.5">{error}</p>
        )}
      </div>

      {/* Actions */}
      <div className="flex gap-2 pt-1">
        <button
          onClick={handleSave}
          disabled={!sourceText.trim() || !translatedText.trim() || saving}
          className="btn-primary flex-1 flex items-center justify-center gap-2 py-2.5 disabled:opacity-30"
        >
          {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Check className="w-4 h-4" />}
          {isEdit
            ? (lang === "ar" ? "حفظ التعديلات" : "Save changes")
            : (lang === "ar" ? "حفظ" : "Save")}
        </button>
        <button onClick={onCancel} className="btn-secondary px-4 py-2.5">
          {lang === "ar" ? "إلغاء" : "Cancel"}
        </button>
      </div>
    </div>
  );
}

// ── Sentences tab ─────────────────────────────────────────────────────────

function SentencesTab({
  sentences,
  targetLang,
  onAdd,
  onEdit,
  onDelete,
}: {
  sentences: CustomSentence[];
  targetLang: TargetLang;
  onAdd: (data: { sentence: string; source_text: string; source_lang: "en" | "ar"; target_lang: TargetLang }) => Promise<string | null>;
  onEdit: (id: string, data: { sentence: string; source_text: string; source_lang: "en" | "ar"; target_lang: TargetLang }) => Promise<string | null>;
  onDelete: (id: string) => Promise<void>;
}) {
  const { lang } = useI18n();
  const [adding, setAdding] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  return (
    <div className="space-y-3">
      {/* Add button */}
      {!adding && !editingId && (
        <button
          onClick={() => setAdding(true)}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all"
          style={{ background: "rgba(184,169,232,0.06)", border: "1px dashed rgba(184,169,232,0.2)" }}
        >
          <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: "rgba(184,169,232,0.12)" }}>
            <Plus className="w-4 h-4 text-ink-300" />
          </div>
          <span className="text-sm text-ink-300">
            {lang === "ar" ? "إضافة جملة جديدة" : "Add a new sentence"}
          </span>
        </button>
      )}

      {/* Add form */}
      {adding && (
        <SentenceForm
          targetLang={targetLang}
          onSave={async (data) => { const err = await onAdd(data); if (!err) setAdding(false); return err; }}
          onCancel={() => setAdding(false)}
        />
      )}

      {/* Sentence list */}
      {sentences.length === 0 && !adding ? (
        <div className="flex flex-col items-center justify-center py-16 text-center">
          <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-4" style={{ background: "rgba(184,169,232,0.08)", border: "1px solid rgba(184,169,232,0.12)" }}>
            <Plus className="w-6 h-6 text-ink-400" />
          </div>
          <p className="text-ink-300 text-sm mb-1">
            {lang === "ar" ? "لا توجد جمل بعد" : "No sentences yet"}
          </p>
          <p className="text-ink-500 text-xs max-w-xs">
            {lang === "ar"
              ? "أضف جملك الخاصة وتدرب على كتابتها."
              : "Add your own sentences and practise typing them."}
          </p>
        </div>
      ) : (
        <div className="space-y-2">
          {sentences.map((s) => {
            const meta = TARGET_OPTIONS.find((o) => o.value === s.target_lang) ?? TARGET_OPTIONS[0];
            return (
              <div key={s.id}>
                {editingId === s.id ? (
                  <SentenceForm
                    initial={{ sentence: s.sentence, source_text: s.source_text, source_lang: s.source_lang, target_lang: s.target_lang }}
                    targetLang={targetLang}
                    onSave={async (data) => { const err = await onEdit(s.id, data); if (!err) setEditingId(null); return err; }}
                    onCancel={() => setEditingId(null)}
                  />
                ) : (
                  <div
                    className="group px-4 py-3 rounded-xl transition-all"
                    style={{ background: "#080808", border: "1px solid rgba(184,169,232,0.08)" }}
                  >
                    {/* Source text */}
                    <p className="text-sm text-ink-400 leading-relaxed mb-1">{s.source_text}</p>
                    {/* Target sentence */}
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-sm">→</span>
                      <span className="text-sm text-ink-100 font-medium leading-relaxed flex-1">{s.sentence}</span>
                      <span
                        className="text-[10px] font-bold px-2 py-0.5 rounded-full flex-shrink-0"
                        style={{ background: "rgba(184,169,232,0.1)", color: "#D4CCF7", border: "1px solid rgba(184,169,232,0.15)" }}
                      >
                        {meta.flag} {meta.label}
                      </span>
                    </div>
                    {/* Actions */}
                    <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity mt-1">
                      <button
                        onClick={() => setEditingId(s.id)}
                        className="p-1.5 rounded-lg text-ink-500 hover:text-ink-200 hover:bg-white/[0.04] transition-all"
                      >
                        <Pencil className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => onDelete(s.id)}
                        className="p-1.5 rounded-lg text-ink-500 hover:text-red-400 hover:bg-white/[0.04] transition-all"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

// ── Practice tab ──────────────────────────────────────────────────────────

function PracticeTab({ sentences, onStart }: { sentences: CustomSentence[]; onStart: () => void }) {
  const { lang } = useI18n();
  const empty = sentences.length === 0;
  return (
    <div className="space-y-4">
      <div className="px-5 py-4 rounded-2xl text-center" style={{ background: "#050505", border: "1px solid rgba(184,169,232,0.12)" }}>
        <p className="text-ink-300 text-sm mb-1">
          {empty
            ? (lang === "ar" ? "أضف جمل أولاً في تبويب \"الجمل\" أعلاه" : "Add some sentences in the \"Sentences\" tab first")
            : (lang === "ar"
              ? `لديك ${sentences.length} جملة. اضغط \"ابدأ\" لتمارس الكتابة.`
              : `You have ${sentences.length} sentence${sentences.length === 1 ? "" : "s"}. Tap start to practise typing them.`)}
        </p>
        {!empty && (
          <p className="text-ink-500 text-xs">
            {lang === "ar" ? "يتم اختيار حتى 10 جمل، كل جملة تتكرر مرتين" : "Up to 10 sentences, each repeated twice"}
          </p>
        )}
      </div>
      <button onClick={onStart} disabled={empty} className="btn-primary w-full flex items-center justify-center gap-2 py-3 disabled:opacity-30 disabled:cursor-not-allowed">
        <Shuffle className="w-4 h-4" />
        {lang === "ar" ? "ابدأ التدريب" : "Start Practice"}
      </button>
    </div>
  );
}

// ── Exercise (inline) ─────────────────────────────────────────────────────

type ExerciseQuestion = { id: string; sentence: string; source_text: string };

function InlineExercise({
  questions, targetLang, onFinish, onExit,
}: {
  questions: ExerciseQuestion[]; targetLang: TargetLang; onFinish: (score: number, total: number, wpm: number) => void; onExit: () => void;
}) {
  const { lang } = useI18n();
  const [current, setCurrent] = useState(0);
  const [result, setResult] = useState<"correct" | "wrong" | null>(null);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);
  const [finalWpm, setFinalWpm] = useState(0);
  const [animClass, setAnimClass] = useState("");
  const { safeTimeout } = useSafeTimeout();

  const q = questions[current];
  const total = questions.length;

  useEffect(() => {
    setResult(null);
    setAnimClass("");
    if (!q) return;
    const timer = setTimeout(() => {
      speak(q.sentence, { lang: targetLang === "german" ? "de" : targetLang === "arabic" ? "ar" : targetLang === "spanish" ? "es" : targetLang === "english" ? "en" : "fr" });
    }, 200);
    return () => clearTimeout(timer);
  }, [current, q, targetLang]);

  useEffect(() => () => stopSpeaking(), []);

  const playAudio = useCallback(() => {
    if (!q) return;
    speak(q.sentence, { lang: targetLang === "german" ? "de" : targetLang === "arabic" ? "ar" : targetLang === "spanish" ? "es" : targetLang === "english" ? "en" : "fr" });
  }, [q, targetLang]);

  const handleTypingComplete = useCallback(
    (typingResult: { accuracy: number; wpm: number; allCorrect: boolean }) => {
      if (!q) return;
      const correct = typingResult.allCorrect;
      setResult(correct ? "correct" : "wrong");
      setFinalWpm(typingResult.wpm);
      logAnswer(0, correct, 0).catch(() => {});
      if (correct) {
        setScore((s) => s + 1);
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

  const handleNext = useCallback(() => {
    if (current + 1 >= total) {
      setDone(true);
      onFinish(score, total, finalWpm);
    } else {
      setCurrent((c) => c + 1);
      setResult(null);
    }
  }, [current, total, score, finalWpm, onFinish]);

  useEffect(() => {
    if (result === null) return;
    const h = (e: KeyboardEvent) => { if (e.key === "Enter") { e.preventDefault(); handleNext(); } };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, [result, handleNext]);

  if (done) return null;

  return (
    <div className={`flex flex-col ${animClass}`}>

      {/* Header: exit + score */}
      <div className="flex items-center justify-between mb-5">
        <button onClick={onExit} className="btn-secondary text-xs px-3 py-1.5 flex items-center gap-1">
          <X className="w-3 h-3" />{lang === "ar" ? "خروج" : "Exit"}
        </button>
        <div className="flex items-center gap-2.5">
          <div className="flex items-center gap-1">
            <span className="text-sm font-bold text-jade-400">{score}</span>
            <span className="text-xs text-ink-500">/ {total}</span>
          </div>
        </div>
      </div>

      {/* Progress bar */}
      <div className="mb-5">
        <div className="prog-track" style={{ background: "rgba(184,169,232,0.06)" }}>
          <div className="prog-fill progress-shimmer" style={{ width: `${(current / total) * 100}%` }} />
        </div>
        <div className="flex justify-between mt-1">
          <span className="text-[10px] text-ink-600">{Math.min(current + 1, total)} / {total}</span>
          <span className="text-[10px] text-ink-600">{Math.round((current / total) * 100)}%</span>
        </div>
      </div>

      {/* Sentence label + Listen button — same as main exercise */}
      <div className="flex items-center justify-between mb-5">
        <div className="text-xs font-bold text-white/30 uppercase tracking-widest">
          {targetLang === "french" ? (lang === "ar" ? "الجملة بالفرنسية" : "French sentence")
            : targetLang === "arabic" ? (lang === "ar" ? "الجملة بالعربية" : "Arabic sentence")
            : targetLang === "spanish" ? (lang === "ar" ? "الجملة بالإسبانية" : "Spanish sentence")
            : (lang === "ar" ? "الجملة بالألمانية" : "German sentence")}
        </div>
        <button
          onClick={playAudio}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[rgba(184,169,232,0.08)] border border-[rgba(184,169,232,0.18)] text-[#B8A9E8]/70 hover:bg-[rgba(184,169,232,0.15)] hover:text-[#B8A9E8] transition-colors text-sm font-semibold"
        >
          <Volume2 className="w-4 h-4" /> {lang === "ar" ? "استمع" : "Listen"}
        </button>
      </div>

      {/* Character-by-character typing area */}
      <CharacterTypingArea
        key={q.sentence}
        text={q.sentence}
        translation={q.source_text}
        targetLang={targetLang}
        onComplete={handleTypingComplete}
      />

      {/* Result feedback — identical to main exercise */}
      {result !== null && (
        <div className="mt-5 animate-slide-up">
          <div className={`flex items-center gap-2 justify-center font-bold mb-3 text-sm ${
            result === "correct" ? "text-green-400" : "text-red-400"}`}>
            {result === "correct"
              ? <><Check className="w-4 h-4" /> {lang === "ar" ? "صحيح! +١٠ نقطة" : "Correct! +10 XP"}</>
              : <><X className="w-4 h-4" /> {lang === "ar" ? "ليس صحيحاً تماماً." : "Not quite."}</>}
          </div>
          {result === "wrong" && (
            <div className="rounded-xl p-3 text-center mb-3" style={{ background: "rgba(184,169,232,0.06)", border: "1px solid rgba(184,169,232,0.12)" }}>
              <div className="text-xs text-white/30 mb-1">{lang === "ar" ? "الإجابة الصحيحة" : "Correct answer"}</div>
              <div dir="auto" className="text-lg font-bold text-green-400" style={{ unicodeBidi: "isolate" }}>{q.sentence}</div>
            </div>
          )}
          <button
            onClick={handleNext}
            className="w-full py-3 rounded-xl bg-white text-black font-bold hover:bg-white/90 transition-colors shadow-lg flex items-center justify-center gap-2"
          >
            {current + 1 >= total
              ? (lang === "ar" ? "إنهاء" : "Finish")
              : (lang === "ar" ? "التالي" : "Next")}
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
}

// ── Results (inline) ──────────────────────────────────────────────────────

function InlineResults({
  score, total, wpm, onRestart, onExit,
}: {
  score: number; total: number; wpm: number; onRestart: () => void; onExit: () => void;
}) {
  const { lang } = useI18n();
  const pct = Math.round((score / total) * 100);
  const perfect = score === total;
  const headline = perfect ? (lang === "ar" ? "ممتاز! ✨" : "Perfect! ✨")
    : pct >= 80 ? (lang === "ar" ? "رائع جداً!" : "Excellent work!")
    : pct >= 60 ? (lang === "ar" ? "أحسنت!" : "Good effort!")
    : (lang === "ar" ? "واصل التدريب!" : "Keep practising!");
  const strokeColor = perfect ? "#FFFFFF" : pct >= 80 ? "#10b981" : "#ef4444";
  const circumference = 2 * Math.PI * 38;

  return (
    <div className="flex flex-col items-center text-center py-6 animate-pop-in">
      <div className="relative w-28 h-28 mb-4">
        <svg className="w-full h-full -rotate-90" viewBox="0 0 84 84">
          <circle cx="42" cy="42" r="38" fill="none" stroke="rgba(184,169,232,0.08)" strokeWidth="6" />
          <circle cx="42" cy="42" r="38" fill="none" stroke={strokeColor} strokeWidth="6" strokeLinecap="round"
            strokeDasharray={`${circumference * pct / 100} ${circumference}`}
            style={{ transition: "stroke-dasharray 1.2s cubic-bezier(0.16,1,0.3,1)", filter: `drop-shadow(0 0 8px ${strokeColor}88)` }} />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="heading-display text-xl text-ink-50">{pct}%</span>
        </div>
      </div>
      <h3 className="heading-display text-lg text-ink-50 mb-1">{headline}</h3>
      <p className="text-ink-400 mb-4 text-sm">
        <span className="font-bold text-ink-100">{score}</span> / {total} {lang === "ar" ? "صحيح" : "correct"}
      </p>
      <div className="flex gap-2 mb-5">
        <div className="chip flex items-center gap-1.5 px-3 py-1.5 text-xs" style={{ background: "rgba(184,169,232,0.1)", border: "1px solid rgba(184,169,232,0.25)" }}>
          <Target className="w-3 h-3 text-ink-400" /><span className="text-ink-200">{pct}% {lang === "ar" ? "دقة" : "accuracy"}</span>
        </div>
        <div className="chip flex items-center gap-1.5 px-3 py-1.5 text-xs" style={{ background: "rgba(184,169,232,0.1)", border: "1px solid rgba(184,169,232,0.25)" }}>
          <Clock className="w-3 h-3 text-ink-400" /><span className="text-ink-200">{wpm} WPM</span>
        </div>
      </div>
      <div className="flex gap-3 w-full max-w-xs">
        <button onClick={onExit} className="btn-secondary flex-1">{lang === "ar" ? "العودة" : "Back"}</button>
        <button onClick={onRestart} className="btn-primary flex-1 flex items-center justify-center gap-2">
          <RotateCcw className="w-4 h-4" />{lang === "ar" ? "أعد التدريب" : "Again"}
        </button>
      </div>
    </div>
  );
}

// ── Main component ─────────────────────────────────────────────────────────

export default function MyLessons({ onBack }: { onBack: () => void }) {
  const { lang } = useI18n();
  const { profile } = useAuth();
  const targetLang: TargetLang = (profile?.target_language ?? "french") as TargetLang;
  const [sentences, setSentences] = useState<CustomSentence[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<Tab>("sentences");
  const [exerciseQuestions, setExerciseQuestions] = useState<ExerciseQuestion[]>([]);
  const [exercisePhase, setExercisePhase] = useState<"idle" | "active" | "done">("idle");
  const [finalScore, setFinalScore] = useState(0);
  const [finalTotal, setFinalTotal] = useState(0);
  const [finalWpm, setFinalWpm] = useState(0);

  const load = useCallback(async () => {
    const data = await loadCustomSentences(targetLang);
    setSentences(data);
    setLoading(false);
  }, [targetLang]);

  useEffect(() => { load(); }, [load]);

  const handleAdd = async (data: { sentence: string; source_text: string; source_lang: "en" | "ar"; target_lang: TargetLang }) => {
    const err = await addCustomSentence(data.sentence, data.source_text, data.source_lang, data.target_lang);
    if (!err) await load();
    return err;
  };

  const handleEdit = async (id: string, data: { sentence: string; source_text: string; source_lang: "en" | "ar"; target_lang: TargetLang }) => {
    const err = await updateCustomSentence(id, data.sentence, data.source_text, data.source_lang, data.target_lang);
    if (!err) await load();
    return err;
  };

  const handleDelete = async (id: string) => {
    const err = await deleteCustomSentence(id);
    if (!err) await load();
  };

  const startPractice = () => {
    if (sentences.length === 0) return;
    const shuffled = [...sentences].sort(() => Math.random() - 0.5);
    const picked = shuffled.slice(0, 10);
    const doubled = picked.flatMap((s) => [
      { id: s.id, sentence: s.sentence, source_text: s.source_text },
      { id: s.id, sentence: s.sentence, source_text: s.source_text },
    ]);
    const final = doubled.sort(() => Math.random() - 0.5);
    setExerciseQuestions(final);
    setExercisePhase("active");
  };

  const handleExerciseFinish = (score: number, total: number, wpm: number) => {
    setFinalScore(score);
    setFinalTotal(total);
    setFinalWpm(wpm);
    setExercisePhase("done");
  };

  const handleExitExercise = () => {
    setExercisePhase("idle");
    setExerciseQuestions([]);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: "var(--surface-0)" }}>
        <div className="w-8 h-8 border-2 border-white/30 border-t-white rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col" style={{ background: "var(--surface-0)" }}>
      <header className="sticky top-0 z-20" style={{ background: "rgba(5,5,5,0.92)", backdropFilter: "blur(16px)", borderBottom: "1px solid rgba(184,169,232,0.06)" }}>
        <div className="max-w-2xl mx-auto px-4 py-3 space-y-3">
          <div className="flex items-center gap-3">
            <button onClick={onBack} className="w-8 h-8 rounded-lg flex items-center justify-center transition-all" style={{ background: "rgba(184,169,232,0.06)", border: "1px solid rgba(184,169,232,0.1)" }}>
              <ArrowLeft className="w-4 h-4 text-ink-300" />
            </button>
            <Logo size={22} withText={false} />
            <h1 className="heading-display text-lg text-ink-50 flex-1">{lang === "ar" ? "دروسي" : "My Lessons"}</h1>
          </div>
          {exercisePhase === "idle" && <TabBar active={activeTab} onChange={setActiveTab} sentenceCount={sentences.length} lang={lang} />}
        </div>
      </header>

      <main className="flex-1 max-w-2xl mx-auto w-full px-4 py-5">
        {exercisePhase === "active" && <InlineExercise questions={exerciseQuestions} targetLang={targetLang} onFinish={handleExerciseFinish} onExit={handleExitExercise} />}
        {exercisePhase === "done" && <InlineResults score={finalScore} total={finalTotal} wpm={finalWpm} onRestart={startPractice} onExit={handleExitExercise} />}
        {exercisePhase === "idle" && activeTab === "sentences" && <SentencesTab sentences={sentences} targetLang={targetLang} onAdd={handleAdd} onEdit={handleEdit} onDelete={handleDelete} />}
        {exercisePhase === "idle" && activeTab === "practice" && <PracticeTab sentences={sentences} onStart={startPractice} />}
      </main>
    </div>
  );
}
