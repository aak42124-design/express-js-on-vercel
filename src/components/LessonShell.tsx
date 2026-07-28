import { ReactNode, useEffect, useState } from "react";
import { ArrowLeft, Zap } from "lucide-react";
import { Level } from "../data/generator";
import { useI18n } from "../lib/I18nContext";
import { getSectionNames } from "../lib/i18n";

interface Props {
  section: number;
  level: Level;
  stage: number;
  current: number;
  total: number;
  score: number;
  xp?: number;
  onBack: () => void;
  children: ReactNode;
}

const LEVEL_CLASSES: Record<string, string> = {
  A1: "level-a1",
  A2: "level-a2",
  B1: "level-b1",
  B2: "level-b2",
};

export default function LessonShell({
  section, level, stage, current, total, score, xp = 0, onBack, children,
}: Props) {
  const { t, lang, dir } = useI18n();
  const sectionName = getSectionNames(lang)[section - 1];
  const pct = total > 0 ? Math.min(100, (current / total) * 100) : 0;
  const [showXpPop, setShowXpPop] = useState(false);
  const [lastXp, setLastXp] = useState(xp);

  useEffect(() => {
    if (xp > lastXp) {
      setShowXpPop(true);
      const tm = setTimeout(() => setShowXpPop(false), 800);
      setLastXp(xp);
      return () => clearTimeout(tm);
    }
  }, [xp, lastXp]);

  return (
    <div className="min-h-screen flex flex-col relative" style={{ background: "var(--surface-0)" }} dir={dir}>
      {/* Very subtle purple ambient glows */}
      <div className="absolute top-0 left-0 w-72 h-72 pointer-events-none" style={{ background: "radial-gradient(circle at 0% 0%, rgba(184,169,232,0.02) 0%, transparent 60%)" }} />
      <div className="absolute top-0 right-0 w-72 h-72 pointer-events-none" style={{ background: "radial-gradient(circle at 100% 0%, rgba(184,169,232,0.02) 0%, transparent 60%)" }} />

      {/* ── Header ── */}
      <header
        className="sticky top-0 z-20 relative"
        style={{
          background: "rgba(5,5,5,0.92)",
          backdropFilter: "blur(16px)",
          borderBottom: "1px solid rgba(184,169,232,0.06)",
        }}
      >
        <div className="max-w-2xl mx-auto px-4 py-3">
          <div className="flex items-center gap-3 mb-3">
            <button
              onClick={onBack}
              className="w-8 h-8 rounded-lg flex items-center justify-center transition-all"
              style={{ background: "rgba(184,169,232,0.06)", border: "1px solid rgba(184,169,232,0.1)" }}
              aria-label={t("back")}
            >
              <ArrowLeft
                className="w-4 h-4 text-ink-300"
                style={{ transform: dir === "rtl" ? "scaleX(-1)" : undefined }}
              />
            </button>

            <div className="flex-1 min-w-0 flex items-center gap-2">
              <span className={`level-badge ${LEVEL_CLASSES[level] ?? ""}`}>{level}</span>
              <span className="text-ink-500 text-xs truncate hidden sm:block">{sectionName}</span>
              <span className="text-ink-600 text-xs hidden sm:block">·</span>
              <span className="text-ink-500 text-xs hidden sm:block">
                {t("stage")} {stage}
              </span>
            </div>

            <div className="flex items-center gap-2.5 relative">
              <div className="flex items-center gap-1">
                <span className="text-sm font-bold text-jade-400">{score}</span>
                <span className="text-xs text-ink-500">/ {total}</span>
              </div>
              {xp > 0 && (
                <div className="chip chip-gold">
                  <Zap className="w-2.5 h-2.5" /> {xp}
                </div>
              )}
              {showXpPop && (
                <div className="absolute -top-9 right-0 text-gold-400 font-bold text-sm animate-xp-gain pointer-events-none whitespace-nowrap">
                  +10 XP
                </div>
              )}
            </div>
          </div>

          {/* Progress bar */}
          <div className="prog-track" style={{ background: "rgba(184,169,232,0.06)" }}>
            <div className="prog-fill progress-shimmer" style={{ width: `${pct}%` }} />
          </div>
          <div className="flex justify-between mt-1">
            <span className="text-[10px] text-ink-600">
              {lang === "ar"
                ? `${Math.min(current + 1, total)} / ${total}`
                : `${Math.min(current + 1, total)} of ${total}`}
            </span>
            <span className="text-[10px] text-ink-600">{Math.round(pct)}%</span>
          </div>
        </div>
      </header>

      {/* ── Content ── */}
      <main className="flex-1 flex flex-col max-w-2xl mx-auto w-full px-4 py-5">
        {children}
      </main>
    </div>
  );
}

export function LessonComplete({
  score, total, xpGained, onBack, onNext,
}: {
  score: number; total: number; xpGained?: number; onBack: () => void; onNext?: () => void;
}) {
  const { t, lang } = useI18n();
  const pct = Math.round((score / total) * 100);
  const perfect = score === total;

  const headline = perfect
    ? lang === "ar" ? "ممتاز! ✨" : "Perfect! ✨"
    : pct >= 80
    ? lang === "ar" ? "رائع جداً!" : "Excellent work!"
    : pct >= 60
    ? lang === "ar" ? "أحسنت!" : "Good effort!"
    : lang === "ar" ? "واصل التدريب!" : "Keep practising!";

  const strokeColor = perfect ? "#FFFFFF" : pct >= 80 ? "#10b981" : "#ef4444";
  const circumference = 2 * Math.PI * 38;

  return (
    <div className="flex-1 flex flex-col items-center justify-center text-center py-10 animate-pop-in">
      {/* Circular score */}
      <div className="relative w-32 h-32 mb-6">
        <svg className="w-full h-full -rotate-90" viewBox="0 0 84 84">
          <circle cx="42" cy="42" r="38" fill="none" stroke="rgba(184,169,232,0.08)" strokeWidth="6" />
          <circle
            cx="42" cy="42" r="38"
            fill="none"
            stroke={strokeColor}
            strokeWidth="6"
            strokeLinecap="round"
            strokeDasharray={`${circumference * pct / 100} ${circumference}`}
            style={{ transition: "stroke-dasharray 1.2s cubic-bezier(0.16,1,0.3,1)", filter: `drop-shadow(0 0 8px ${strokeColor}88)` }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="heading-display text-2xl text-ink-50">{pct}%</span>
        </div>
      </div>

      <h2 className="heading-display text-2xl text-ink-50 mb-1">{headline}</h2>
      <p className="text-ink-400 mb-1 text-sm">
        <span className="font-bold text-ink-100 text-base">{score}</span>
        <span> / {total} {lang === "ar" ? "صحيح" : "correct"}</span>
      </p>

      {xpGained !== undefined && xpGained > 0 && (
        <div className="chip chip-gold mt-2 mb-5 text-sm px-4 py-1.5">
          <Zap className="w-3.5 h-3.5" /> +{xpGained} XP {lang === "ar" ? "كسبت" : "earned"}
        </div>
      )}

      {!perfect && (
        <div
          className="text-xs text-ink-400 mb-6 px-5 py-3 rounded-xl max-w-xs leading-relaxed"
          style={{ background: "#111111", border: "1px solid rgba(184,169,232,0.1)" }}
        >
          {lang === "ar"
            ? "أنت بحاجة إلى تحقيق 20/20 لفتح المرحلة التالية."
            : "Score 20/20 to unlock the next stage and earn maximum XP."}
        </div>
      )}

      <div className="flex gap-3 mt-2">
        <button onClick={onBack} className="btn-secondary">
          {t("back")}
        </button>
        {onNext && (
          <button onClick={onNext} className="btn-primary">
            {perfect
              ? (lang === "ar" ? "المرحلة التالية" : "Next stage")
              : t("tryAgain")}
          </button>
        )}
      </div>
    </div>
  );
}
