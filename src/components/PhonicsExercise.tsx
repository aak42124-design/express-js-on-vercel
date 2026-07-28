import { useEffect, useState, useCallback } from "react";
import { Volume2, ChevronRight, Check, X, Ear, Target, PenLine } from "lucide-react";
import { Level, TargetLanguage } from "../data/generator";
import {
  getLanguagePhonics, getTtsLang, buildSegments, getDiacriticsComboRange,
  PhonicsExample, PhonicsRule, LanguagePhonics,
} from "../data/phonics-rules";
import { speak, stopSpeaking, initVoices } from "../lib/speech";
import { supabase, saveProgress } from "../lib/supabase";
import { playCorrect, playWrong } from "../lib/sounds";
import { useI18n } from "../lib/I18nContext";
import LessonShell, { LessonComplete } from "./LessonShell";
import CharacterTypingArea from "./CharacterTypingArea";

// ─── Constants ─────────────────────────────────────────────────────────────
const SECTION = 6;
const QUESTIONS_PER_STAGE = 20;
const LEVEL_ORDER: Level[] = ["A1", "A2", "B1", "B2"];
const MCQ_OPTION_COUNT = 4;

// ─── SRP key for spaced repetition ────────────────────────────────────────
const SRS_KEY_PREFIX = "phonics_srs_";

interface SrsEntry {
  combo: string;
  text: string;
  lang: string;
  lastSeen: number;       // timestamp
  timesCorrect: number;
  timesWrong: number;
}

function loadSrs(lang: string): SrsEntry[] {
  try {
    const raw = localStorage.getItem(SRS_KEY_PREFIX + lang);
    return raw ? JSON.parse(raw) : [];
  } catch { return []; }
}

function saveSrs(entries: SrsEntry[], lang: string): void {
  try {
    localStorage.setItem(SRS_KEY_PREFIX + lang, JSON.stringify(entries));
  } catch { /* ignore */ }
}

function updateSrs(entries: SrsEntry[], combo: string, text: string, lang: string, correct: boolean): SrsEntry[] {
  const existing = entries.find((e) => e.combo === combo && e.text === text && e.lang === lang);
  if (existing) {
    existing.lastSeen = Date.now();
    if (correct) existing.timesCorrect++;
    else existing.timesWrong++;
    return entries;
  }
  return [...entries, { combo, text, lang, lastSeen: Date.now(), timesCorrect: correct ? 1 : 0, timesWrong: correct ? 0 : 1 }];
}

function isOverdue(entry: SrsEntry): boolean {
  const daysSince = (Date.now() - entry.lastSeen) / (1000 * 60 * 60 * 24);
  const accuracy = entry.timesCorrect / Math.max(1, entry.timesCorrect + entry.timesWrong);
  if (accuracy < 0.5) return daysSince >= 1;
  if (accuracy < 0.8) return daysSince >= 3;
  return daysSince >= 7;
}

// ─── Utilities ─────────────────────────────────────────────────────────────
function shuffle<T>(arr: T[], rng: () => number): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function mulberry32(seed: number) {
  return function () {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// ─── Question selection with spaced repetition ─────────────────────────────
function pickQuestions(targetLang: TargetLanguage, level: Level, stage: number): PhonicsExample[] {
  const phonics = getLanguagePhonics(targetLang);
  const levelIdx = LEVEL_ORDER.indexOf(level);
  const allowedLevels = LEVEL_ORDER.slice(0, levelIdx + 1);
  const filtered = phonics.examples.filter((ex) => !ex.minLevel || allowedLevels.includes(ex.minLevel));
  const pool = filtered.length > 0 ? filtered : phonics.examples;

  const srs = loadSrs(targetLang);
  const now = Date.now();

  // Score each example: overdue gets high priority, unseen gets highest
  const scored = pool.map((ex) => {
    const entry = srs.find((e) => e.combo === ex.combo && e.text === ex.text && e.lang === targetLang);
    if (!entry) return { ex, priority: 1000 }; // unseen = highest
    if (isOverdue(entry)) return { ex, priority: 500 + (now - entry.lastSeen) / 1000000 };
    return { ex, priority: 0 }; // recently seen = lowest
  });

  scored.sort((a, b) => b.priority - a.priority);

  // Take top candidates, but ensure combo variety
  const picked: PhonicsExample[] = [];
  const seenCombos = new Set<string>();
  for (const { ex } of scored) {
    if (picked.length >= QUESTIONS_PER_STAGE) break;
    // Allow at most 2 per combo
    const comboCount = picked.filter((p) => p.combo === ex.combo).length;
    if (comboCount < 2) {
      picked.push(ex);
      seenCombos.add(ex.combo);
    }
  }

  // Fill remaining if not enough
  if (picked.length < QUESTIONS_PER_STAGE) {
    const remaining = pool.filter((ex) => !picked.some((p) => p.text === ex.text && p.combo === ex.combo));
    const seed = (levelIdx + 1) * 100000 + SECTION * 1000 + stage;
    const rng = mulberry32(seed);
    const shuffled = shuffle(remaining, rng);
    let i = 0;
    while (picked.length < QUESTIONS_PER_STAGE && i < shuffled.length) {
      picked.push(shuffled[i]);
      i++;
    }
  }

  return picked.slice(0, QUESTIONS_PER_STAGE);
}

// ─── Distractor generation ─────────────────────────────────────────────────
function getDistractors(
  target: PhonicsExample,
  phonics: LanguagePhonics,
  targetLang: TargetLanguage,
  count: number
): PhonicsExample[] {
  // Find other rules that have different combos
  const otherRules = phonics.rules.filter((r) => r.combo !== target.combo);
  const seed = target.text.charCodeAt(0) * 1000 + target.combo.charCodeAt(0);
  const rng = mulberry32(seed);
  const shuffledRules = shuffle(otherRules, rng);

  const distractors: PhonicsExample[] = [];
  for (const rule of shuffledRules) {
    if (distractors.length >= count) break;
    const candidates = phonics.examples.filter(
      (ex) => ex.combo === rule.combo && ex.text !== target.text
    );
    if (candidates.length > 0) {
      const pick = candidates[Math.floor(rng() * candidates.length)];
      distractors.push(pick);
    }
  }
  return distractors;
}

// ─── Get combo info ────────────────────────────────────────────────────────
function getComboInfo(ex: PhonicsExample, targetLang: TargetLanguage): PhonicsRule {
  const phonics = getLanguagePhonics(targetLang);
  return phonics.rules.find((r) => r.combo === ex.combo)
    ?? { combo: ex.combo, pronunciation: "", description: "", carrierWord: ex.combo };
}

// ─── Color palette for each combo ──────────────────────────────────────────
const COMBO_COLORS: Record<string, string> = {
  ch: "#F87171", ou: "#FB923C", oi: "#FBBF24", on: "#A3E635",
  an: "#34D399", en: "#2DD4BF", in: "#22D3EE", eau: "#60A5FA",
  au: "#818CF8", eu: "#A78BFA", ill: "#C084FC", gn: "#F472B6",
  qu: "#FB7185", ph: "#E879F9",
  sh: "#F87171", th: "#FB923C", wh: "#FBBF24", ck: "#A3E635",
  ng: "#34D399", igh: "#2DD4BF", ough: "#22D3EE", tion: "#60A5FA",
  sion: "#818CF8", tch: "#A78BFA", dge: "#C084FC", ai: "#F472B6",
  ea: "#FB7185", oo: "#E879F9",
  ll: "#F87171", rr: "#FB923C", ñ: "#FBBF24", gu: "#A3E635",
  ce: "#34D399", ci: "#2DD4BF", ge: "#22D3EE", gi: "#60A5FA",
  j: "#818CF8", h: "#A78BFA",
  sch: "#F87171", st: "#FBBF24", sp: "#A3E635",
  v: "#2DD4BF", w: "#22D3EE", z: "#60A5FA",
  ß: "#818CF8", ei: "#A78BFA", äu: "#C084FC", ie: "#F472B6",
  ث: "#F87171", ذ: "#FB923C", ش: "#FBBF24", غ: "#A3E635",
  خ: "#34D399", ع: "#2DD4BF", ح: "#22D3EE", ص: "#60A5FA",
  ض: "#818CF8", ط: "#A78BFA", ظ: "#C084FC", ق: "#F472B6",
};

function getComboColor(combo: string): string {
  return COMBO_COLORS[combo] || "#B8A9E8";
}

// ─── Phonics audio: Edge Function + blob cache ─────────────────────────────
const PHONICS_AUDIO_URL = "https://gevinvwypvauvhbmbgvl.supabase.co/functions/v1/phonics-audio";
const audioBlobCache = new Map<string, string>();   // key → objectURL
const audioLoading = new Map<string, Promise<string | null>>(); // key → promise
const audioFailed = new Set<string>();
let currentComboAudio: HTMLAudioElement | null = null; // track active playback

async function fetchPhonicsAudio(lang: TargetLanguage, combo: string): Promise<string | null> {
  const key = `${lang}/${combo}`;

  // Already cached in memory
  const cached = audioBlobCache.get(key);
  if (cached) return cached;

  // Already failed
  if (audioFailed.has(key)) return null;

  // Already loading (deduplicate concurrent requests)
  const inflight = audioLoading.get(key);
  if (inflight) return inflight;

  const promise = (async () => {
    try {
      const { data: { session } } = await supabase.auth.getSession();
      const token = session?.access_token;
      if (!token) {
        console.error("[phonics-audio] No auth token — user not signed in");
        audioFailed.add(key);
        return null;
      }

      const res = await fetch(PHONICS_AUDIO_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
          apikey: supabase.supabaseKey,
        },
        body: JSON.stringify({ lang, combo }),
      });
      if (!res.ok) {
        const errBody = await res.text().catch(() => "");
        console.error(`[phonics-audio] FAILED ${lang}/${combo}: ${res.status}`, errBody);
        audioFailed.add(key);
        return null;
      }
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      audioBlobCache.set(key, url);
      console.log(`[phonics-audio] OK ${lang}/${combo}: ${blob.size} bytes`);
      return url;
    } catch (e) {
      console.error(`[phonics-audio] ERROR ${lang}/${combo}:`, e);
      audioFailed.add(key);
      return null;
    }
  })();

  audioLoading.set(key, promise);
  return promise;
}

/**
 * Speak a combo sound.
 * - mode="carrier": speak the full carrier word (used in MCQ phase)
 * - mode="isolated": speak just the combo's isolated phonetic sound (used in listen phase)
 */
function speakCombo(
  combo: string,
  targetLang: TargetLanguage,
  ttsLang: string,
  opts?: { rate?: number; mode?: "carrier" | "isolated" },
) {
  const rate = opts?.rate ?? 0.8;
  const mode = opts?.mode ?? "carrier";

  // Stop any previous combo audio
  if (currentComboAudio) {
    currentComboAudio.pause();
    currentComboAudio = null;
  }

  // In isolated mode, send the combo text directly to cloud TTS with the
  // target language. The multilingual model pronounces short French combos
  // like "ou" /u/ and "oi" /wa/ correctly. The UI highlights the combo portion.
  if (mode === "isolated") {
    const comboSpeakable = getComboSpeakable(combo, targetLang);
    console.log(`[speakCombo] isolated ${targetLang}/${combo} → cloud TTS "${comboSpeakable}"`);
    speak(comboSpeakable, { lang: ttsLang, rate });
    return;
  }

  // Carrier mode: send combo text directly to cloud TTS with the target language.
  const comboSpeakable = getComboSpeakable(combo, targetLang);
  console.log(`[speakCombo] carrier ${targetLang}/${combo} → cloud TTS "${comboSpeakable}"`);
  speak(comboSpeakable, { lang: ttsLang, rate });
}

// ─── Phase types ───────────────────────────────────────────────────────────
type Phase = "listen" | "mcq" | "write" | "done";

type ListenStep = "full" | "before" | "combo" | "after";
const LISTEN_STEPS: ListenStep[] = ["full", "before", "combo", "after"];

// ─── Phonetic approximation for isolated combo sounds ──────────────────────
// For each language, we send the actual combo letters to the native TTS voice.
// The voice already knows the correct pronunciation — e.g. French TTS pronounces
// "oi" as /wa/, "ou" as /u/, "ch" as /ʃ/. No English approximations needed.
const COMBO_ISOLATED: Record<string, Record<string, string>> = {
  french: {
    ch: "chat", ou: "ou", oi: "oie", on: "on", an: "dans", en: "temps",
    in: "vin", eau: "beau", au: "auto", eu: "feu", ill: "fille", gn: "montagne",
    qu: "qui", ph: "photo",
  },
  english: {
    th: "the", sh: "she", ch: "child", ph: "phone", wh: "what", ck: "back",
    ng: "sing", igh: "night", ough: "through", tion: "nation", sion: "vision",
    tch: "match", dge: "bridge", ai: "rain", ea: "eat", oo: "food",
  },
  german: {
    sch: "schon", ch: "ich", ei: "ein", ie: "die", eu: "heute", äu: "Häuser",
    ß: "groß", ph: "Photo", th: "Theater", qu: "Qual", st: "Stuhl", sp: "Spiel",
  },
  spanish: {
    ll: "calle", rr: "perro", ñ: "año", ch: "leche", gu: "guerra",
    qu: "que", ce: "cerveza", ci: "cinco", ge: "gente", gi: "giro", j: "jugar", h: "hola",
  },
  arabic: {
    ع: "عين", ح: "حب", خ: "خروف", غ: "غزال", ق: "قلب",
    ث: "ثلاثة", ذ: "ذهب", ض: "ضوء", ط: "طير", ظ: "ظرف",
    ص: "صديق", ش: "شمس",
  },
};

function getComboSpeakable(combo: string, lang: TargetLanguage): string {
  return COMBO_ISOLATED[lang]?.[combo] ?? combo;
}

// ─── Component ─────────────────────────────────────────────────────────────
interface Props {
  level: Level;
  stage: number;
  targetLang?: TargetLanguage;
  onBack: () => void;
  onFinish: (score: number, total: number) => void;
}

export default function PhonicsExercise({ level, stage, targetLang = "french", onBack, onFinish }: Props) {
  const { t, lang } = useI18n();
  const ttsLang = getTtsLang(targetLang) as "fr" | "ar" | "de" | "es" | "en";

  const [questions, setQuestions] = useState<PhonicsExample[]>([]);
  const [currentQ, setCurrentQ] = useState(0);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);

  // Phase tracking
  const [phase, setPhase] = useState<Phase>("listen");
  const [listenStep, setListenStep] = useState<ListenStep>("full");
  const listenStepIdx = LISTEN_STEPS.indexOf(listenStep);

  // MCQ state
  const [mcqOptions, setMcqOptions] = useState<PhonicsExample[]>([]);
  const [mcqSelected, setMcqSelected] = useState<number | null>(null);
  const [mcqResult, setMcqResult] = useState<"correct" | "wrong" | null>(null);

  // Writing state
  const [writeResult, setWriteResult] = useState<{ accuracy: number; allCorrect: boolean } | null>(null);

  const total = questions.length;
  const q = questions[currentQ];

  // ─── Init ──────────────────────────────────────────────────────────────
  useEffect(() => {
    initVoices().then(() => setQuestions(pickQuestions(targetLang, level, stage)));
    return () => stopSpeaking();
  }, [targetLang, level, stage]);

  // ─── Cleanup blob URLs on unmount ──────────────────────────────────────
  useEffect(() => {
    return () => {
      for (const url of audioBlobCache.values()) {
        URL.revokeObjectURL(url);
      }
      audioBlobCache.clear();
      audioLoading.clear();
      audioFailed.clear();
    };
  }, []);

  // ─── Auto-speak on listen step change ──────────────────────────────────
  useEffect(() => {
    if (!q || phase !== "listen") return;
    const segments = buildSegments(q.text, q.comboStart, q.comboEnd);
    const comboInfo = getComboInfo(q, targetLang);
    const timer = setTimeout(() => {
      if (listenStep === "full") {
        speak(q.text, { lang: ttsLang, rate: 0.85 });
      } else if (listenStep === "before" && segments.before) {
        speak(segments.before, { lang: ttsLang, rate: 0.85 });
      } else if (listenStep === "combo") {
        speakCombo(q.combo, targetLang, ttsLang, { rate: 0.75, mode: "isolated" });
      } else if (listenStep === "after" && segments.after) {
        speak(segments.after, { lang: ttsLang, rate: 0.85 });
      }
    }, 300);
    return () => clearTimeout(timer);
  }, [q, phase, listenStep, ttsLang, targetLang]);

  // ─── Auto-speak carrier word for MCQ ──────────────────────────────────
  useEffect(() => {
    if (!q || phase !== "mcq" || mcqOptions.length === 0) return;
    const comboInfo = getComboInfo(q, targetLang);
    const timer = setTimeout(() => {
                speakCombo(q.combo, targetLang, ttsLang, { rate: 0.8, mode: "carrier" });
    }, 400);
    return () => clearTimeout(timer);
  }, [q, phase, mcqOptions, ttsLang, targetLang]);

  // ─── Auto-speak word for writing phase ────────────────────────────────
  useEffect(() => {
    if (!q || phase !== "write") return;
    const timer = setTimeout(() => {
      speak(q.text, { lang: ttsLang, rate: 0.85 });
    }, 400);
    return () => clearTimeout(timer);
  }, [q, phase, ttsLang]);

  // ─── Setup MCQ options when entering MCQ phase ────────────────────────
  useEffect(() => {
    if (!q || phase !== "mcq" || mcqOptions.length > 0) return;
    const phonics = getLanguagePhonics(targetLang);
    const distractors = getDistractors(q, phonics, targetLang, MCQ_OPTION_COUNT - 1);
    const options = shuffle([q, ...distractors], mulberry32(q.text.charCodeAt(0)));
    setMcqOptions(options);
    setMcqSelected(null);
    setMcqResult(null);
  }, [q, phase, mcqOptions.length, targetLang]);

  // ─── Actions ──────────────────────────────────────────────────────────

  const advanceListenStep = useCallback(() => {
    const idx = LISTEN_STEPS.indexOf(listenStep);
    if (idx < LISTEN_STEPS.length - 1) {
      setListenStep(LISTEN_STEPS[idx + 1]);
    } else {
      // Listen phase complete → move to MCQ
      setScore((s) => s + 1);
      setPhase("mcq");
    }
  }, [listenStep]);

  const handleMcqSelect = useCallback((idx: number) => {
    if (mcqResult) return; // already answered
    setMcqSelected(idx);
    const correct = mcqOptions[idx]?.text === q?.text;
    setMcqResult(correct ? "correct" : "wrong");
    if (correct) {
      playCorrect();
      setScore((s) => s + 1);
    } else {
      playWrong();
    }
    // Update SRS
    if (q) {
      const srs = loadSrs(targetLang);
      saveSrs(updateSrs(srs, q.combo, q.text, targetLang, correct), targetLang);
    }
  }, [mcqOptions, mcqResult, q, targetLang]);

  const advanceFromMcq = useCallback(() => {
    setPhase("write");
  }, []);

  const handleWritingComplete = useCallback((result: { accuracy: number; allCorrect: boolean }) => {
    setWriteResult(result);
    if (result.allCorrect) {
      playCorrect();
      setScore((s) => s + 1);
    } else {
      playWrong();
    }
    // Update SRS
    if (q) {
      const srs = loadSrs(targetLang);
      saveSrs(updateSrs(srs, q.combo, q.text, targetLang, result.allCorrect), targetLang);
    }
  }, [q, targetLang]);

  const advanceFromWrite = useCallback(() => {
    if (currentQ + 1 >= total) {
      setDone(true);
      const normalizedScore = Math.round((score / (total * 3)) * 20);
      saveProgress(SECTION, level, stage, normalizedScore, true).catch(() => {});
    } else {
      setCurrentQ((c) => c + 1);
      setPhase("listen");
      setListenStep("full");
      setMcqOptions([]);
      setMcqSelected(null);
      setMcqResult(null);
      setWriteResult(null);
    }
  }, [currentQ, total, score, level, stage]);

  const playAudio = useCallback(() => {
    if (!q) return;
    speak(q.text, { lang: ttsLang, rate: 0.85 });
  }, [q, ttsLang]);

  // ─── Keyboard ─────────────────────────────────────────────────────────
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key !== "Enter" || done || !q) return;
      e.preventDefault();
      if (phase === "listen") advanceListenStep();
      else if (phase === "mcq" && mcqResult) advanceFromMcq();
      else if (phase === "write" && writeResult) advanceFromWrite();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [phase, listenStep, mcqResult, writeResult, done, q, advanceListenStep, advanceFromMcq, advanceFromWrite]);

  // ─── Loading ──────────────────────────────────────────────────────────
  if (!q) {
    return (
      <LessonShell section={SECTION} level={level} stage={stage} current={0} total={0} score={0} onBack={onBack}>
        <div className="flex items-center justify-center h-64">
          <div className="w-8 h-8 border-2 border-[#B8A9E8] border-t-transparent rounded-full animate-spin" />
        </div>
      </LessonShell>
    );
  }

  // ─── Done ─────────────────────────────────────────────────────────────
  if (done) {
    return (
      <LessonShell section={SECTION} level={level} stage={stage} current={total} total={total} score={score} onBack={onBack}>
        <LessonComplete
          score={score}
          total={total * 3}
          onBack={onBack}
          onNext={() => onFinish(score, total * 3)}
        />
      </LessonShell>
    );
  }

  const segments = buildSegments(q.text, q.comboStart, q.comboEnd);
  const comboInfo = getComboInfo(q, targetLang);

  // ─── Phase indicator (3 phases) ──────────────────────────────────────
  const phases: { key: Phase; icon: typeof Ear; label: string }[] = [
    { key: "listen", icon: Ear, label: t("phonicsListenPhase") },
    { key: "mcq", icon: Target, label: t("phonicsMcqPhase") },
    { key: "write", icon: PenLine, label: t("phonicsWritePhase") },
  ];
  const phaseIdx = phases.findIndex((p) => p.key === phase);

  return (
    <LessonShell
      section={SECTION}
      level={level}
      stage={stage}
      current={currentQ}
      total={total}
      score={score}
      onBack={onBack}
    >
      <div className="flex flex-col items-center gap-5 px-4 animate-fade-in">

        {/* ── Phase indicator ──────────────────────────────────────── */}
        <div className="flex items-center gap-2 w-full max-w-sm">
          {phases.map((p, i) => {
            const Icon = p.icon;
            const isActive = i === phaseIdx;
            const isDone = i < phaseIdx;
            return (
              <div key={p.key} className="flex items-center gap-1.5 flex-1">
                <div
                  className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium transition-all duration-300 w-full justify-center"
                  style={{
                    background: isActive
                      ? "linear-gradient(135deg, rgba(184,169,232,0.2), rgba(155,135,232,0.2))"
                      : isDone ? "rgba(74,222,128,0.12)" : "rgba(255,255,255,0.03)",
                    border: isActive
                      ? "1px solid rgba(184,169,232,0.4)"
                      : isDone ? "1px solid rgba(74,222,128,0.25)" : "1px solid rgba(255,255,255,0.06)",
                    color: isActive ? "#D4CCF7" : isDone ? "#4ADE80" : "rgba(255,255,255,0.25)",
                  }}
                >
                  {isDone ? <Check className="w-3.5 h-3.5" /> : <Icon className="w-3.5 h-3.5" />}
                  <span className="hidden sm:inline">{p.label}</span>
                </div>
                {i < phases.length - 1 && (
                  <div className="w-3 h-px flex-shrink-0" style={{ background: isDone ? "rgba(74,222,128,0.3)" : "rgba(255,255,255,0.06)" }} />
                )}
              </div>
            );
          })}
        </div>

        {/* ── Rule info pill ───────────────────────────────────────── */}
        <div
          className="flex items-center gap-3 px-4 py-2 rounded-full text-sm"
          style={{ background: "rgba(184,169,232,0.08)", border: "1px solid rgba(184,169,232,0.15)" }}
        >
          <span className="font-bold text-[#D4CCF7]">{t("phonicsCombo")}: </span>
          <span className="text-[#B8A9E8] text-lg font-bold tracking-wide">{q.combo}</span>
          <span className="text-white/25">→</span>
          <span className="text-white/50">{comboInfo.pronunciation}</span>
        </div>

        {/* ── Current combo reference ────────────────────────────────── */}
        <div className="w-full max-w-sm flex justify-center">
          {(() => {
            const color = getComboColor(q.combo);
            return (
              <div
                className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all duration-200"
                style={{
                  background: `${color}18`,
                  border: `1px solid ${color}40`,
                  color,
                }}
              >
                <span className="font-bold text-sm">{q.combo}</span>
                <span className="opacity-60">{comboInfo.pronunciation}</span>
                <span className="opacity-40 text-[10px]">—</span>
                <span className="opacity-50 text-[10px]">{comboInfo.description}</span>
              </div>
            );
          })()}
        </div>

        {/* ═══════════════════════════════════════════════════════════════
            PHASE 1: LISTEN — 4-step pronunciation breakdown
        ═══════════════════════════════════════════════════════════════ */}
        {phase === "listen" && (
          <>
            {/* Word display */}
            <div dir="auto" className="flex items-center justify-center gap-1 text-5xl font-bold tracking-wide my-3" style={{ unicodeBidi: "isolate" }}>
              {(() => {
                const displayText = q.diacritics || q.text;
                const seg = q.diacritics
                  ? (() => { const r = getDiacriticsComboRange(q.diacritics, q.comboStart, q.comboEnd); return { before: q.diacritics.slice(0, r.start), combo: q.diacritics.slice(r.start, r.end), after: q.diacritics.slice(r.end) }; })()
                  : segments;
                return (
                  <>
                    <span
                      className="text-white/40 transition-all duration-500"
                      style={{
                        opacity: listenStep === "full" || listenStep === "after" ? 1 : 0.3,
                        textShadow: listenStep === "full" ? "0 0 20px rgba(184,169,232,0.3)" : "none",
                      }}
                    >{seg.before}</span>
                    <span
                      className="transition-all duration-500"
                      style={{
                        color: listenStep === "combo" ? "#D4CCF7" : listenStep === "full" ? "#B8A9E8" : "rgba(184,169,232,0.35)",
                        textShadow: listenStep === "combo" ? "0 0 30px rgba(184,169,232,0.5)" : "none",
                        transform: listenStep === "combo" ? "scale(1.1)" : "scale(1)",
                      }}
                    >{seg.combo}</span>
                    <span
                      className="text-white/40 transition-all duration-500"
                      style={{
                        opacity: listenStep === "full" || listenStep === "before" ? 1 : 0.3,
                        textShadow: listenStep === "full" ? "0 0 20px rgba(184,169,232,0.3)" : "none",
                      }}
                    >{seg.after}</span>
                  </>
                );
              })()}
            </div>

            {/* Listen sub-step indicator */}
            <div className="flex items-center gap-1.5">
              {LISTEN_STEPS.map((s, i) => {
                const label = s === "full" ? t("phonicsHearFull")
                  : s === "before" ? t("phonicsStepBefore")
                  : s === "combo" ? t("phonicsStepCombo")
                  : t("phonicsStepAfter");
                const isActive = i === listenStepIdx;
                const isDone = i < listenStepIdx;
                return (
                  <div key={s} className="flex items-center gap-1.5">
                    <button
                      onClick={() => setListenStep(s)}
                      className="flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-medium transition-all cursor-pointer hover:opacity-80 active:scale-95"
                      style={{
                        background: isActive ? "rgba(184,169,232,0.18)" : isDone ? "rgba(74,222,128,0.12)" : "rgba(255,255,255,0.03)",
                        border: isActive ? "1px solid rgba(184,169,232,0.35)" : isDone ? "1px solid rgba(74,222,128,0.2)" : "1px solid rgba(255,255,255,0.05)",
                        color: isActive ? "#D4CCF7" : isDone ? "#4ADE80" : "rgba(255,255,255,0.2)",
                      }}
                    >
                      {isDone && <Check className="w-2.5 h-2.5" />}
                      <span>{label}</span>
                    </button>
                    {i < LISTEN_STEPS.length - 1 && <div className="w-3 h-px" style={{ background: isDone ? "rgba(74,222,128,0.25)" : "rgba(255,255,255,0.06)" }} />}
                  </div>
                );
              })}
            </div>

            {/* Audio + Next */}
            <button
              onClick={playAudio}
              className="w-14 h-14 rounded-full flex items-center justify-center transition-all hover:scale-105"
              style={{ background: "rgba(184,169,232,0.12)", border: "1px solid rgba(184,169,232,0.25)" }}
            >
              <Volume2 className="w-6 h-6 text-[#B8A9E8]" />
            </button>

            <button
              onClick={advanceListenStep}
              className="w-full py-3 rounded-xl font-bold text-sm transition-all active:scale-[0.98] flex items-center justify-center gap-2"
              style={{ background: "linear-gradient(135deg, #B8A9E8, #9B87E8)", color: "#050505", boxShadow: "0 4px 20px rgba(184,169,232,0.25)" }}
            >
              {listenStep === "full" && t("phonicsHearFull")}
              {listenStep === "before" && t("phonicsStepBefore")}
              {listenStep === "combo" && t("phonicsStepCombo")}
              {listenStep === "after" && t("phonicsStepAfter")}
              <ChevronRight className="w-4 h-4" />
            </button>
          </>
        )}

        {/* ═══════════════════════════════════════════════════════════════
            PHASE 2: MCQ — pick the word with this sound
        ═══════════════════════════════════════════════════════════════ */}
        {phase === "mcq" && (
          <>
            <p className="text-sm text-white/50 text-center">{t("phonicsPickCorrect")}</p>

            {/* Audio replay */}
            <button
              onClick={() => {
      speakCombo(q.combo, targetLang, ttsLang, { rate: 0.8, mode: "carrier" });
              }}
              className="w-14 h-14 rounded-full flex items-center justify-center transition-all hover:scale-105"
              style={{ background: "rgba(184,169,232,0.12)", border: "1px solid rgba(184,169,232,0.25)" }}
            >
              <Volume2 className="w-6 h-6 text-[#B8A9E8]" />
            </button>

            {/* Options */}
            <div className="grid grid-cols-2 gap-3 w-full max-w-sm">
              {mcqOptions.map((opt, idx) => {
                const isSelected = mcqSelected === idx;
                const isCorrectOption = opt.text === q.text;
                const showCorrect = mcqResult && isCorrectOption;
                const showWrong = mcqResult && isSelected && !isCorrectOption;
                return (
                  <button
                    key={idx}
                    onClick={() => handleMcqSelect(idx)}
                    disabled={!!mcqResult}
                    dir="auto"
                    className="py-4 rounded-xl text-lg font-bold transition-all active:scale-[0.97]"
                    style={{
                      background: showCorrect
                        ? "rgba(74,222,128,0.15)"
                        : showWrong
                        ? "rgba(239,68,68,0.15)"
                        : isSelected
                        ? "rgba(184,169,232,0.15)"
                        : "rgba(255,255,255,0.04)",
                      border: showCorrect
                        ? "2px solid rgba(74,222,128,0.5)"
                        : showWrong
                        ? "2px solid rgba(239,68,68,0.5)"
                        : "1px solid rgba(255,255,255,0.08)",
                      color: showCorrect ? "#4ADE80" : showWrong ? "#EF4444" : "rgba(255,255,255,0.8)",
                    }}
                  >
                    {opt.diacritics || opt.text}
                  </button>
                );
              })}
            </div>

            {/* Result + next */}
            {mcqResult && (
              <div className="flex flex-col items-center gap-3 w-full animate-slide-up">
                <div
                  className="flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium"
                  style={{
                    background: mcqResult === "correct" ? "rgba(74,222,128,0.12)" : "rgba(239,68,68,0.12)",
                    border: `1px solid ${mcqResult === "correct" ? "rgba(74,222,128,0.3)" : "rgba(239,68,68,0.3)"}`,
                    color: mcqResult === "correct" ? "#4ADE80" : "#EF4444",
                  }}
                >
                  {mcqResult === "correct" ? <Check className="w-4 h-4" /> : <X className="w-4 h-4" />}
                  {mcqResult === "correct" ? t("phonicsCorrect") : t("phonicsWrong")}
                </div>
                <button
                  onClick={advanceFromMcq}
                  className="w-full py-3 rounded-xl font-bold text-sm transition-all active:scale-[0.98] flex items-center justify-center gap-2"
                  style={{ background: "linear-gradient(135deg, #B8A9E8, #9B87E8)", color: "#050505", boxShadow: "0 4px 20px rgba(184,169,232,0.25)" }}
                >
                  {t("phonicsWritePhase")}
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </>
        )}

        {/* ═══════════════════════════════════════════════════════════════
            PHASE 3: WRITE — dictation
        ═══════════════════════════════════════════════════════════════ */}
        {phase === "write" && (
          <>
            <p className="text-sm text-white/50 text-center">{t("phonicsTypeWhatYouHear")}</p>

            {/* Audio replay */}
            <button
              onClick={() => speak(q.text, { lang: ttsLang, rate: 0.85 })}
              className="w-14 h-14 rounded-full flex items-center justify-center transition-all hover:scale-105"
              style={{ background: "rgba(184,169,232,0.12)", border: "1px solid rgba(184,169,232,0.25)" }}
            >
              <Volume2 className="w-6 h-6 text-[#B8A9E8]" />
            </button>

            {/* Typing area */}
            <div className="w-full max-w-sm">
              <CharacterTypingArea
                text={q.text}
                translation=""
                targetLang={targetLang === "french" ? "french" : targetLang === "german" ? "german" : targetLang === "spanish" ? "spanish" : targetLang === "english" ? "english" : "french"}
                onComplete={handleWritingComplete}
              />
            </div>

            {/* Result + next */}
            {writeResult && (
              <div className="flex flex-col items-center gap-3 w-full animate-slide-up">
                <div
                  className="flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium"
                  style={{
                    background: writeResult.allCorrect ? "rgba(74,222,128,0.12)" : "rgba(239,68,68,0.12)",
                    border: `1px solid ${writeResult.allCorrect ? "rgba(74,222,128,0.3)" : "rgba(239,68,68,0.3)"}`,
                    color: writeResult.allCorrect ? "#4ADE80" : "#EF4444",
                  }}
                >
                  {writeResult.allCorrect ? <Check className="w-4 h-4" /> : <X className="w-4 h-4" />}
                  {writeResult.allCorrect ? t("phonicsCorrect") : t("phonicsWrong")}
                  {!writeResult.allCorrect && (
                    <span className="ml-2 text-white/40">— {q.text}</span>
                  )}
                </div>
                <button
                  onClick={advanceFromWrite}
                  className="w-full py-3 rounded-xl font-bold text-sm transition-all active:scale-[0.98] flex items-center justify-center gap-2"
                  style={{ background: "linear-gradient(135deg, #B8A9E8, #9B87E8)", color: "#050505", boxShadow: "0 4px 20px rgba(184,169,232,0.25)" }}
                >
                  {currentQ + 1 >= total ? t("finish") : t("next")}
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </>
        )}

        {/* ── Question counter ────────────────────────────────────── */}
        <span className="text-xs text-white/25 mt-1">
          {currentQ + 1} / {total}
        </span>
      </div>
    </LessonShell>
  );
}
