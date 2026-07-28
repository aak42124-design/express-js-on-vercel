import { useEffect, useState, useCallback } from "react";
import { initVoices } from "./lib/speech";
import {
  loadProgress, loadStats, loadBadges,
  addXP, checkAndAwardBadges,
  ProgressRow, UserStats, BadgeRow, BADGE_DEFS,
} from "./lib/supabase";
import { AuthProvider, useAuth } from "./lib/AuthContext";
import { I18nProvider } from "./lib/I18nContext";
import { getSectionNames, getSectionDescriptions, UILang } from "./lib/i18n";
import { Level, LEVELS, STAGES_PER_LEVEL, TargetLanguage } from "./data/generator";
import AuthPage from "./components/AuthPage";
import Home from "./components/Home";
import StageMap from "./components/StageMap";
import WordsExercise from "./components/WordsExercise";
import SentencesExercise from "./components/SentencesExercise";
import ReadingPronunciation from "./components/ReadingPronunciation";
import WrittenExercise from "./components/WrittenExercise";
import SyllablesExercise from "./components/SyllablesExercise";
import PhonicsExercise from "./components/PhonicsExercise";
import TermsOfService from "./components/TermsOfService";
import PrivacyPolicy from "./components/PrivacyPolicy";
import UserProfile from "./components/UserProfile";
import ReviewSession from "./components/ReviewSession";
import MyLessons from "./components/MyLessons";
import DevTools from "./components/DevTools";
import Logo from "./components/Logo";
import ResetPassword from "./components/ResetPassword";

export type View =
  | { name: "home" }
  | { name: "stages"; section: number; level: Level }
  | { name: "lesson"; section: number; level: Level; stage: number }
  | { name: "profile" }
  | { name: "review" }
  | { name: "mylessons" }
  | { name: "devtools" }
  | { name: "terms" }
  | { name: "privacy" };

export interface GameState {
  progress: ProgressRow[];
  stats: UserStats;
  badges: BadgeRow[];
}

export { BADGE_DEFS };

function AppInner() {
  const { loading: authLoading, session, profile, isPasswordRecovery } = useAuth();
  const [view, setView] = useState<View>({ name: "home" });
  const [game, setGame] = useState<GameState>({
    progress: [],
    stats: { xp: 0, streak_days: 0, last_activity_date: null },
    badges: [],
  });
  const [dataLoading, setDataLoading] = useState(true);
  const [activeLesson, setActiveLesson] = useState<{ section: number; level: Level } | null>(null);
  const [newBadges, setNewBadges] = useState<BadgeRow[]>([]);

  const uiLang: UILang = (profile?.ui_language ?? "en") as UILang;
  const targetLang: TargetLanguage | null = (profile?.target_language ?? null) as TargetLanguage | null;

  console.log("[AppInner] profile.target_language =", profile?.target_language, "→ targetLang =", targetLang);

  const refresh = useCallback(async () => {
    const [progress, stats, badges] = await Promise.all([loadProgress(), loadStats(), loadBadges()]);
    setGame({ progress, stats, badges });
  }, []);

  useEffect(() => {
    if (authLoading) return;
    if (!session) { setDataLoading(false); return; }
    (async () => {
      try {
        await initVoices();
        await refresh();
      } catch (err) {
        console.error("[AppInner] data loading error:", err);
      } finally {
        setDataLoading(false);
      }
    })();
  }, [authLoading, session, refresh]);

  // Reset to home when user logs out
  useEffect(() => {
    if (!session) setView({ name: "home" });
  }, [session]);

  // Dev-only keyboard shortcut: Ctrl+Shift+D opens dev tools
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.ctrlKey && e.shiftKey && e.code === "KeyD") {
        e.preventDefault();
        setView((v) => (v.name === "devtools" ? { name: "home" } : { name: "devtools" }));
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  const goHome = () => setView({ name: "home" });
  const goProfile = () => setView({ name: "profile" });

  const selectSection = (section: number) =>
    setView({ name: "stages", section, level: "A1" });

  const selectLevel = (section: number, level: Level) =>
    setView({ name: "stages", section, level });

  const startLesson = (section: number, level: Level, stage: number) => {
    setActiveLesson({ section, level });
    setView({ name: "lesson", section, level, stage });
  };

  const finishLesson = async (score: number, total: number) => {
    const { newXP, newStreak } = await addXP(score, total);
    void newXP;
    void newStreak;
    const freshProgress = await loadProgress();
    const freshStats = await loadStats();
    const earned = await checkAndAwardBadges(freshProgress, freshStats, newXP, newStreak, { score, total });
    setNewBadges(earned);
    const freshBadges = await loadBadges();
    setGame({ progress: freshProgress, stats: freshStats, badges: freshBadges });

    if (activeLesson) {
      setView({ name: "stages", section: activeLesson.section, level: activeLesson.level });
    } else {
      setView({ name: "home" });
    }
  };

  if (authLoading || dataLoading) {
    return (
        <div className="min-h-screen flex items-center justify-center bg-black">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 rounded-full border-2 border-[#f5f5f0] border-t-transparent animate-spin" />
          <div className="text-zinc-500 text-sm tracking-wide">Loading…</div>
        </div>
      </div>
    );
  }

  if (isPasswordRecovery) {
    return <ResetPassword onDone={() => window.location.reload()} />;
  }

  if (view.name === "terms") {
    return <TermsOfService onBack={() => setView({ name: "home" })} />;
  }

  if (view.name === "privacy") {
    return <PrivacyPolicy onBack={() => setView({ name: "home" })} />;
  }

  if (!session) return <AuthPage onGoTerms={() => setView({ name: "terms" })} onGoPrivacy={() => setView({ name: "privacy" })} />;

  // Language-selection gate: show until user picks a target language
  if (!targetLang) {
    return <LanguageGate uiLang={uiLang} />;
  }

  const sectionNames = getSectionNames(uiLang);
  const sectionDescs = getSectionDescriptions(uiLang);

  if (view.name === "profile") {
    return <UserProfile game={game} onBack={goHome} />;
  }

  if (view.name === "home") {
    return (
      <Home
        sections={sectionNames}
        descriptions={sectionDescs}
        game={game}
        newBadges={newBadges}
        onSelectSection={selectSection}
        onDismissBadges={() => setNewBadges([])}
        onGoProfile={goProfile}
        onGoReview={() => setView({ name: "review" })}
        onGoMyLessons={() => setView({ name: "mylessons" })}
      />
    );
  }

  if (view.name === "stages") {
    return (
      <StageMap
        section={view.section}
        level={view.level}
        progress={game.progress}
        onBack={goHome}
        onSelectLevel={(lvl) => selectLevel(view.section, lvl)}
        onSelectStage={(stage) => startLesson(view.section, view.level, stage)}
      />
    );
  }

  if (view.name === "review") {
    return <ReviewSession onBack={goHome} onFinish={(score, total) => finishLesson(score, total)} />;
  }

  if (view.name === "mylessons") {
    return <MyLessons onBack={goHome} />;
  }

  if (view.name === "devtools") {
    return (
      <DevTools
        stats={game.stats}
        onBack={goHome}
        onUpdateStats={(s) => setGame((g) => ({ ...g, stats: s }))}
      />
    );
  }

  const lessonProps = {
    level: view.level,
    stage: view.stage,
    targetLang: targetLang!,
    onBack: () => setView({ name: "stages", section: view.section, level: view.level }),
    onFinish: (score: number, total: number) => finishLesson(score, total),
  };

  console.log("[AppInner] Starting lesson: section =", view.section, "targetLang =", targetLang, "level =", view.level);

  switch (view.section) {
    case 1: return <WordsExercise {...lessonProps} />;
    case 2: return <SentencesExercise {...lessonProps} />;
    case 3: return <PhonicsExercise {...lessonProps} />; // Syllables merged into Phonics
    case 4: return <ReadingPronunciation {...lessonProps} />;
    case 5: return <WrittenExercise {...lessonProps} />;
    case 6: return <PhonicsExercise {...lessonProps} />;
    default: return null;
  }
}

export default function App() {
  return (
    <AuthProvider>
      <AppWithI18n />
    </AuthProvider>
  );
}

function AppWithI18n() {
  const { profile } = useAuth();
  const uiLang: UILang = (profile?.ui_language ?? "en") as UILang;
  return (
    <I18nProvider lang={uiLang}>
      <AppInner />
    </I18nProvider>
  );
}

function LanguageGate({ uiLang }: { uiLang: UILang }) {
  const { updateProfile } = useAuth();
  const [selected, setSelected] = useState<"french" | "german" | "spanish" | "english" | null>(null);
  const [saving, setSaving] = useState(false);

  const labels = uiLang === "ar"
    ? { title: "ماذا تريد أن تتعلم؟", sub: "اختر اللغة التي تريد إتقانها.", fr: "الفرنسية", de: "الألمانية", es: "الإسبانية", en: "الإنجليزية", btn: "ابدأ التعلم" }
    : { title: "What do you want to learn?", sub: "Pick the language you want to master.", fr: "French", de: "German", es: "Spanish", en: "English", btn: "Start learning" };

  const handleConfirm = async () => {
    if (!selected) return;
    setSaving(true);
    console.log("[LanguageGate] Saving target_language:", selected);
    const err = await updateProfile({ target_language: selected });
    if (err) {
      console.error("[LanguageGate] Save failed:", err);
    } else {
      console.log("[LanguageGate] Save succeeded:", selected);
    }
    setSaving(false);
  };

  return (
    <div className="min-h-dvh bg-black flex flex-col items-center justify-center px-6">
      <div className="w-full max-w-[380px] text-center">
        <Logo size={56} withText={false} className="mx-auto mb-6" />
        <h2 className="text-2xl font-bold text-white mb-2">{labels.title}</h2>
        <p className="text-sm text-white/40 mb-8">{labels.sub}</p>

        <div className="flex gap-3 mb-6">
          <button
            onClick={() => setSelected("french")}
            className={`flex-1 py-4 rounded-xl text-lg font-semibold transition-all ${
              selected === "french"
                ? "text-black shadow-lg shadow-gold-500/20"
                : "bg-white/[0.06] text-white/60 border border-white/[0.08] hover:bg-white/[0.1]"
            }`}
            style={selected === "french" ? { background: "linear-gradient(135deg, #B8A9E8, #9B87E8)" } : undefined}
          >
            {labels.fr}
          </button>
          <button
            onClick={() => setSelected("german")}
            className={`flex-1 py-4 rounded-xl text-lg font-semibold transition-all ${
              selected === "german"
                ? "text-black shadow-lg shadow-gold-500/20"
                : "bg-white/[0.06] text-white/60 border border-white/[0.08] hover:bg-white/[0.1]"
            }`}
            style={selected === "german" ? { background: "linear-gradient(135deg, #B8A9E8, #9B87E8)" } : undefined}
          >
            {labels.de}
          </button>
          <button
            onClick={() => setSelected("spanish")}
            className={`flex-1 py-4 rounded-xl text-lg font-semibold transition-all ${
              selected === "spanish"
                ? "text-black shadow-lg shadow-gold-500/20"
                : "bg-white/[0.06] text-white/60 border border-white/[0.08] hover:bg-white/[0.1]"
            }`}
            style={selected === "spanish" ? { background: "linear-gradient(135deg, #B8A9E8, #9B87E8)" } : undefined}
          >
            {labels.es}
          </button>
          <button
            onClick={() => setSelected("english")}
            className={`flex-1 py-4 rounded-xl text-lg font-semibold transition-all ${
              selected === "english"
                ? "text-black shadow-lg shadow-gold-500/20"
                : "bg-white/[0.06] text-white/60 border border-white/[0.08] hover:bg-white/[0.1]"
            }`}
            style={selected === "english" ? { background: "linear-gradient(135deg, #B8A9E8, #9B87E8)" } : undefined}
          >
            {labels.en}
          </button>
        </div>

        <button
          onClick={handleConfirm}
          disabled={!selected || saving}
          className="w-full py-3 rounded-xl font-bold text-black transition-all disabled:opacity-40 disabled:cursor-not-allowed"
          style={{ background: "linear-gradient(135deg, #B8A9E8, #9B87E8)" }}
        >
          {saving ? "…" : labels.btn}
        </button>
      </div>
    </div>
  );
}

export { LEVELS, STAGES_PER_LEVEL };
