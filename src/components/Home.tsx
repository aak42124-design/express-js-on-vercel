import { useEffect, useRef, useState } from "react";
import {
  PenLine, ListChecks, BookOpen, GraduationCap, MessageCircle,
  Users, Mic, Layers, GitBranch, ArrowRight, Flame, Zap, Trophy,
  UserCircle, Star, Sparkles, Clock, BookMarked,
  Target, Diamond, Crown, Medal,
} from "lucide-react";
import { GameState, BADGE_DEFS } from "../App";
import { LEVELS } from "../data/generator";
import { BadgeRow } from "../lib/supabase";
import { countAllDueItems } from "../lib/supabase";
import { useI18n } from "../lib/I18nContext";
import { useAuth } from "../lib/AuthContext";
import { getXPTitle } from "../lib/i18n";

import Logo from "./Logo";
import ErrorInsights from "./ErrorInsights";
import BestTimeSuggestion from "./BestTimeSuggestion";
import MasteryReport from "./MasteryReport";

interface Props {
  sections: string[];
  descriptions: string[];
  game: GameState;
  newBadges: BadgeRow[];
  onSelectSection: (section: number) => void;
  onDismissBadges: () => void;
  onGoProfile: () => void;
  onGoReview?: () => void;
  onGoMyLessons?: () => void;
}

// Badge slug → SVG icon component mapping (replaces emoji)
const BADGE_ICONS: Record<string, typeof Target> = {
  first_stage: Target,
  streak_3: Flame,
  streak_7: Zap,
  perfect_stage: Diamond,
  xp_100: Medal,
  xp_500: Trophy,
  xp_1000: Crown,
  all_a1: Star,
};

interface SectionMeta {
  icon: typeof PenLine;
  accent: string;
  gradientFrom: string;
  gradientTo: string;
  glowColor: string;
  group: "practice" | "courses" | "hidden";
}

const SECTION_META: SectionMeta[] = [
  // 1 - Words
  { icon: PenLine,       accent: "#F0EDE8", gradientFrom: "#1A1A1A", gradientTo: "#262626", glowColor: "rgba(255,255,255,0.08)", group: "practice" },
  // 2 - Sentences
  { icon: MessageCircle, accent: "#D4CCF7", gradientFrom: "#1A1A1A", gradientTo: "#262626", glowColor: "rgba(184,169,232,0.12)", group: "practice" },
  // 3 - Syllables (merged into Phonics — section 6)
  { icon: ListChecks,    accent: "#999999", gradientFrom: "#1A1A1A", gradientTo: "#262626", glowColor: "rgba(255,255,255,0.05)", group: "hidden" },
  // 4 - Reading
  { icon: BookOpen,      accent: "#D4CCF7", gradientFrom: "#1A1A1A", gradientTo: "#262626", glowColor: "rgba(184,169,232,0.12)", group: "courses" },
  // 5 - Spoken to Written
  { icon: GraduationCap, accent: "#D4CCF7", gradientFrom: "#1A1A1A", gradientTo: "#262626", glowColor: "rgba(184,169,232,0.12)", group: "courses" },
  // 6 - Phonics
  { icon: BookOpen,      accent: "#B8A9E8", gradientFrom: "#1A1A1A", gradientTo: "#262626", glowColor: "rgba(184,169,232,0.12)", group: "courses" },
  // 7 - (removed)
  { icon: Users,         accent: "#999999", gradientFrom: "#1A1A1A", gradientTo: "#262626", glowColor: "rgba(255,255,255,0.05)", group: "hidden" },
  // 8 - Pronunciation (removed)
  { icon: Mic,           accent: "#999999", gradientFrom: "#1A1A1A", gradientTo: "#262626", glowColor: "rgba(255,255,255,0.05)", group: "hidden" },
  // 9 - Grammar (removed)
  { icon: Layers,        accent: "#999999", gradientFrom: "#1A1A1A", gradientTo: "#262626", glowColor: "rgba(255,255,255,0.05)", group: "hidden" },
  // 10 - Verbs (removed)
  { icon: GitBranch,     accent: "#999999", gradientFrom: "#1A1A1A", gradientTo: "#262626", glowColor: "rgba(255,255,255,0.05)", group: "hidden" },
];

function xpNextLevel(xp: number): number {
  if (xp < 100)  return 100;
  if (xp < 300)  return 300;
  if (xp < 600)  return 600;
  if (xp < 1000) return 1000;
  return 9999;
}

const LEVEL_COLORS: Record<string, { label: string; cls: string; hex: string }> = {
  A1: { label: "Beginner",          cls: "level-a1", hex: "#E6E6E6" },
  A2: { label: "Elementary",        cls: "level-a2", hex: "#B3B3B3" },
  B1: { label: "Intermediate",      cls: "level-b1", hex: "#999999" },
  B2: { label: "Upper-Intermediate", cls: "level-b2", hex: "#FFFFFF" },
};

/* ── Hexagon SVG background ─────────────────────────────────────── */
function HexBg({
  size = 56,
  fill = "#0A0A0A",
  stroke = "rgba(184,169,232,0.25)",
  strokeWidth = 1.5,
  glow,
  children,
}: {
  size?: number;
  fill?: string;
  stroke?: string;
  strokeWidth?: number;
  glow?: string;
  children: React.ReactNode;
}) {
  const r = size / 2;
  const ir = r - strokeWidth;
  const hex = Array.from({ length: 6 }, (_, i) => {
    const a = (Math.PI / 3) * i - Math.PI / 2;
    return `${r + ir * Math.cos(a)},${r + ir * Math.sin(a)}`;
  }).join(" ");

  return (
    <div className="relative" style={{ width: size, height: size, flexShrink: 0 }}>
      <svg
        viewBox={`0 0 ${size} ${size}`}
        className="absolute inset-0"
        style={{ width: size, height: size }}
      >
        <defs>
          <filter id={`hex-glow-${size}`}>
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        {glow && (
          <polygon
            points={hex}
            fill="none"
            stroke={glow}
            strokeWidth={2.5}
            opacity={0.35}
            filter={`url(#hex-glow-${size})`}
          />
        )}
        <polygon
          points={hex}
          fill={fill}
          stroke={stroke}
          strokeWidth={strokeWidth}
          strokeLinejoin="round"
        />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center z-10">
        {children}
      </div>
    </div>
  );
}

/* ── Percentage circle (SVG) ────────────────────────────────────── */
function PctCircle({
  pct,
  size = 56,
  stroke = "#FFFFFF",
  bgStroke = "rgba(255,255,255,0.15)",
  strokeWidth = 3.5,
  fontSize,
}: {
  pct: number;
  size?: number;
  stroke?: string;
  bgStroke?: string;
  strokeWidth?: number;
  fontSize?: number;
}) {
  const r = (size - strokeWidth * 2) / 2;
  const circ = 2 * Math.PI * r;
  const offset = circ * (1 - Math.min(pct, 100) / 100);

  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg viewBox={`0 0 ${size} ${size}`} className="absolute inset-0" style={{ transform: "rotate(-90deg)" }}>
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={bgStroke} strokeWidth={strokeWidth} />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={stroke}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circ}
          strokeDashoffset={offset}
          style={{ transition: "stroke-dashoffset 0.6s ease" }}
        />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <span
          className="heading-display font-bold"
          style={{ color: stroke, fontSize: fontSize ?? size * 0.26 }}
        >
          {pct}%
        </span>
      </div>
    </div>
  );
}

export default function Home({
  sections, descriptions, game, newBadges, onSelectSection, onDismissBadges, onGoProfile, onGoReview, onGoMyLessons,
}: Props) {
  const { t, lang, dir } = useI18n();
  const { profile } = useAuth();
  const { progress, stats, badges } = game;
  const [dueCount, setDueCount] = useState(0);
  const badgeSlugs = badges.map((b) => b.slug);
  const completedStages = progress.filter((p) => p.completed).length;
  const activeSectionCount = SECTION_META.filter((m) => m.group !== "hidden").length;
  const totalStages = LEVELS.length * 100 * activeSectionCount;
  const overallPct = Math.round((completedStages / totalStages) * 100);
  const xpPct = Math.min(100, Math.round((stats.xp / xpNextLevel(stats.xp)) * 100));

  const currentLevelLabel = (() => {
    for (const lvl of LEVELS) {
      const lvlDone = progress.filter((p) => p.level === lvl && p.completed).length;
      const lvlTotal = 100 * activeSectionCount;
      if (lvlDone < lvlTotal) return `${lvl} · ${LEVEL_COLORS[lvl].label}`;
    }
    return `${LEVELS[LEVELS.length - 1]} · ${LEVEL_COLORS[LEVELS[LEVELS.length - 1]].label}`;
  })();

  const dismissRef = useRef(onDismissBadges);
  dismissRef.current = onDismissBadges;

  useEffect(() => {
    if (newBadges.length > 0) {
      const tm = setTimeout(() => dismissRef.current(), 5000);
      return () => clearTimeout(tm);
    }
  }, [newBadges]);

  useEffect(() => {
    countAllDueItems().then(setDueCount).catch(() => {});
  }, [progress]);

  const practiceGroups = sections
    .map((name, i) => ({ name, desc: descriptions[i], meta: SECTION_META[i], idx: i }))
    .filter((s) => s.meta.group === "practice");

  const courseGroups = sections
    .map((name, i) => ({ name, desc: descriptions[i], meta: SECTION_META[i], idx: i }))
    .filter((s) => s.meta.group === "courses");

  return (
    <div className="min-h-screen" style={{ background: "var(--surface-0)" }} dir={dir}>

      {/* ── Badge toast ── */}
      {newBadges.length > 0 && (
        <div className="fixed top-5 left-1/2 -translate-x-1/2 z-50 flex flex-col gap-2">
          {newBadges.map((b) => {
            const def = BADGE_DEFS.find((d) => d.slug === b.slug);
            return (
              <div
                key={b.slug}
                className="animate-bounce-in flex items-center gap-4 rounded-2xl px-5 py-3.5"
                style={{
                  background: "rgba(13,13,13,0.95)",
                  border: "1px solid rgba(184,169,232,0.2)",
                  backdropFilter: "blur(16px)",
                  boxShadow: "0 8px 40px rgba(0,0,0,0.7), 0 0 24px rgba(184,169,232,0.08)",
                }}
              >
                <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: "linear-gradient(135deg, #1A1A1A, #222222)", border: "1px solid rgba(184,169,232,0.15)" }}>
                  {(() => { const Ic = BADGE_ICONS[b.slug]; return Ic ? <Ic className="w-5 h-5" style={{ color: "#D4CCF7" }} /> : <Star className="w-5 h-5" style={{ color: "#D4CCF7" }} />; })()}
                </div>
                <div>
                  <div className="text-[11px] font-bold uppercase tracking-widest mb-0.5" style={{ color: "#B8A9E8" }}>
                    {t("newBadge")}
                  </div>
                  <div className="font-bold text-sm" style={{ color: "#FFFFFF" }}>{def?.label}</div>
                </div>
                <button onClick={onDismissBadges} className="ml-2 text-lg" style={{ color: "#666666" }}>×</button>
              </div>
            );
          })}
        </div>
      )}

      {/* ── Hero ── */}
      <header className="relative overflow-hidden" style={{ background: "var(--surface-0)" }}>
        <div className="absolute top-0 left-0 w-80 h-80 pointer-events-none" style={{ background: "radial-gradient(circle at 0% 0%, rgba(184,169,232,0.025) 0%, transparent 60%)" }} />
        <div className="absolute top-0 right-0 w-80 h-80 pointer-events-none" style={{ background: "radial-gradient(circle at 100% 0%, rgba(184,169,232,0.025) 0%, transparent 60%)" }} />
        <div className="absolute bottom-0 left-0 right-0 h-px" style={{ background: "rgba(184,169,232,0.08)" }} />

        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 pt-8 pb-7">
          {/* Top bar */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <Logo size={28} withText={false} />
              <div>
                <div className="heading-display text-lg leading-none" style={{ color: "#F0EDE8" }}>Rixora</div>
                <div className="text-[11px] leading-none mt-0.5" style={{ color: "#666666" }}>One app. Every language.</div>
              </div>
            </div>
            <div className="flex items-center gap-1.5">
              <button
                onClick={onGoProfile}
                className="flex items-center gap-2 px-3 py-2 rounded-xl transition-all"
                style={{
                  background: "rgba(184,169,232,0.06)",
                  border: "1px solid rgba(184,169,232,0.12)",
                }}
              >
                <div className="w-7 h-7 rounded-lg flex items-center justify-center text-xs font-black" style={{ background: "linear-gradient(135deg, #B8A9E8, #9B87E8)", color: "#0D0D0D" }}>
                  {(profile?.display_name ?? "?")[0].toUpperCase()}
                </div>
                <span className="text-sm font-semibold hidden sm:block" style={{ color: "#D4D0CA" }}>
                  {profile?.display_name ?? t("profile")}
                </span>
                <UserCircle className="w-4 h-4 sm:hidden" style={{ color: "#666666" }} />
              </button>
            </div>
          </div>

          {/* ── Welcome text ── */}
          <p className="text-sm mb-1" style={{ color: "rgba(255,255,255,0.4)" }}>
            {lang === "ar" ? "أهلاً،" : "Hello,"}{" "}
            <span className="font-semibold" style={{ color: "#F0EDE8", textShadow: "0 0 12px rgba(184,169,232,0.15)" }}>{profile?.display_name ?? "Learner"}</span> 👋
          </p>

          {/* ── Progress card (prominent, with percentage circle) ── */}
          <div
            className="relative rounded-2xl overflow-hidden mt-4"
            style={{
              background: "linear-gradient(135deg, rgba(184,169,232,0.12), rgba(155,135,232,0.06), rgba(184,169,232,0.08))",
              border: "1px solid rgba(184,169,232,0.2)",
              boxShadow: "0 4px 40px rgba(184,169,232,0.08), 0 0 80px rgba(155,135,232,0.04)",
              padding: "24px 28px",
            }}
          >
            {/* Decorative glow */}
            <div
              className="absolute -top-10 -right-10 w-48 h-48 pointer-events-none"
              style={{ background: "radial-gradient(circle, rgba(184,169,232,0.1) 0%, transparent 70%)" }}
            />

            <div className="relative flex items-center justify-between gap-4">
              <div className="flex-1 min-w-0">
                <div className="label-overline mb-2" style={{ color: "#B8A9E8" }}>
                  {lang === "ar" ? "مسار التعلم" : "Learning Path"}
                </div>
                <h1 className="heading-display text-2xl sm:text-3xl mb-1" style={{ color: "#F0EDE8" }}>
                  {currentLevelLabel}
                </h1>
                <p className="text-sm" style={{ color: "rgba(255,255,255,0.4)" }}>
                  {lang === "ar"
                    ? `${completedStages} من ${totalStages} درس مكتمل`
                    : `${completedStages} of ${totalStages} lessons completed`}
                </p>
                {/* XP sub-bar */}
                <div className="mt-3 max-w-[200px]">
                  <div className="flex items-center justify-between mb-1">
                    <div className="flex items-center gap-1.5">
                      <Zap className="w-3 h-3" style={{ color: "#D4CCF7" }} />
                      <span className="text-[11px] font-semibold" style={{ color: "#D4D0CA" }}>{getXPTitle(stats.xp, lang)}</span>
                    </div>
                    <span className="text-[11px]" style={{ color: "#666666" }}>{stats.xp} / {xpNextLevel(stats.xp)}</span>
                  </div>
                  <div className="prog-track" style={{ height: "3px", background: "rgba(255,255,255,0.06)" }}>
                    <div
                      className="prog-fill"
                      style={{ width: `${xpPct}%`, background: "linear-gradient(90deg, #9B87E8, #D4CCF7)", boxShadow: "0 0 8px rgba(184,169,232,0.25)" }}
                    />
                  </div>
                </div>
              </div>
              {/* Percentage circle */}
              <PctCircle
                pct={overallPct}
                size={80}
                stroke="#FFFFFF"
                bgStroke="rgba(255,255,255,0.1)"
                strokeWidth={4}
                fontSize={18}
              />
            </div>
          </div>

          {/* ── Hexagon stat badges ── */}
          <div className="flex items-center justify-between gap-3 sm:gap-5 mt-5">
            {[
              { icon: Flame, value: stats.streak_days, label: t("streak"), accent: "#F0EDE8" },
              { icon: Zap, value: stats.xp, label: "XP", accent: "#F0EDE8" },
              { icon: Trophy, value: badges.length, label: t("badges"), accent: "#D4CCF7" },
            ].map((stat, i) => (
              <div key={i} className="flex flex-col items-center gap-1.5">
                <HexBg
                  size={54}
                  fill="#0A0A0A"
                  stroke={stat.accent === "#D4CCF7" ? "rgba(212,204,247,0.25)" : "rgba(240,237,232,0.18)"}
                  strokeWidth={1.5}
                  glow={stat.accent === "#D4CCF7" ? "rgba(184,169,232,0.2)" : undefined}
                >
                  <stat.icon className="w-5 h-5" style={{ color: stat.accent }} />
                </HexBg>
                <span className="heading-display text-sm font-bold" style={{ color: "#F0EDE8" }}>{stat.value}</span>
                <span className="text-[9px] uppercase tracking-wider" style={{ color: "rgba(255,255,255,0.4)" }}>{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </header>

      {/* ── Main content ── */}
      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-6 space-y-8">

        {/* ── Practice sections ── */}
        <section>
          <div className="flex items-center gap-3 mb-4">
            <Sparkles className="w-4 h-4" style={{ color: "#B8A9E8" }} />
            <div className="label-overline">{lang === "ar" ? "تدريب يومي" : "Daily Practice"}</div>
            <div className="flex-1 h-px" style={{ background: "rgba(184,169,232,0.1)" }} />
            <span className="text-[11px]" style={{ color: "rgba(255,255,255,0.4)" }}>{practiceGroups.length + 1} {lang === "ar" ? "أقسام" : "sections"}</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {practiceGroups.map(({ name, desc, meta, idx }) => {
              const Icon = meta.icon;
              const secDone = progress.filter((p) => p.section === idx + 1 && p.completed).length;
              const secTotal = LEVELS.length * 100;
              const pct = Math.round((secDone / secTotal) * 100);
              return (
                <button
                  key={idx}
                  onClick={() => onSelectSection(idx + 1)}
                  className="home-card home-practice-card text-start"
                >
                  <div className="flex items-center gap-3">
                    <div
                      className="flex-shrink-0 flex items-center justify-center"
                      style={{
                        width: "36px",
                        height: "36px",
                        borderRadius: "10px",
                        background: "rgba(184,169,232,0.1)",
                      }}
                    >
                      <Icon className="w-4 h-4" strokeWidth={2.2} style={{ color: "#B8A9E8" }} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <h3 className="text-sm font-bold truncate" style={{ color: "#F0EDE8" }}>
                          {name}
                        </h3>
                        <span className="text-[11px] font-semibold ml-2 flex-shrink-0" style={{ color: "#B8A9E8" }}>
                          {pct}%
                        </span>
                      </div>
                    </div>
                  </div>
                  <p className="text-[11px] leading-snug truncate" style={{ color: "rgba(255,255,255,0.35)" }}>
                    {desc}
                  </p>
                  <div style={{ height: "2px", borderRadius: "2px", background: "rgba(184,169,232,0.1)" }}>
                    <div
                      style={{
                        width: `${pct}%`,
                        height: "100%",
                        borderRadius: "2px",
                        background: "linear-gradient(90deg, rgba(184,169,232,0.4), #B8A9E8)",
                      }}
                    />
                  </div>
                </button>
              );
            })}

            {/* ── My Lessons card ── */}
            <button
              onClick={() => onGoMyLessons?.()}
              className="home-card home-practice-card text-start"
            >
              <div className="flex items-center gap-3">
                <div
                  className="flex-shrink-0 flex items-center justify-center"
                  style={{
                    width: "36px",
                    height: "36px",
                    borderRadius: "10px",
                    background: "rgba(184,169,232,0.1)",
                  }}
                >
                  <BookMarked className="w-4 h-4" strokeWidth={2.2} style={{ color: "#B8A9E8" }} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-bold truncate" style={{ color: "#F0EDE8" }}>
                      {lang === "ar" ? "دروسي" : "My Lessons"}
                    </h3>
                  </div>
                </div>
              </div>
              <p className="text-[11px] leading-snug truncate" style={{ color: "rgba(255,255,255,0.35)" }}>
                {lang === "ar" ? "أضف جملك الخاصة وتدرب على كتابتها" : "Add your own sentences and practise typing them"}
              </p>
              <div style={{ height: "2px", borderRadius: "2px", background: "rgba(184,169,232,0.1)" }} />
            </button>
          </div>
        </section>

        {/* ── Course sections ── */}
        <section>
          <div className="flex items-center gap-3 mb-4">
            <BookOpen className="w-4 h-4" style={{ color: "#B8A9E8" }} />
            <div className="label-overline">{lang === "ar" ? "دورات متعمقة" : "In-depth Courses"}</div>
            <div className="flex-1 h-px" style={{ background: "rgba(184,169,232,0.1)" }} />
            <span className="chip chip-brand">{lang === "ar" ? "فرنسية فقط" : "French only"}</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {courseGroups.map(({ name, desc, meta, idx }) => {
              const Icon = meta.icon;
              const secDone = progress.filter((p) => p.section === idx + 1 && p.completed).length;
              const secTotal = LEVELS.length * 100;
              const pct = Math.round((secDone / secTotal) * 100);
              return (
                <button
                  key={idx}
                  onClick={() => onSelectSection(idx + 1)}
                  className="home-card home-course-card text-start"
                >
                  <div className="flex items-center gap-3">
                    <div
                      className="flex-shrink-0 flex items-center justify-center"
                      style={{
                        width: "32px",
                        height: "32px",
                        borderRadius: "8px",
                        background: "rgba(184,169,232,0.07)",
                      }}
                    >
                      <Icon className="w-3.5 h-3.5" strokeWidth={2.2} style={{ color: "#B8A9E8" }} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <h3 className="text-[13px] font-bold truncate" style={{ color: "#F0EDE8" }}>
                          {name}
                        </h3>
                        <span className="text-[10px] font-semibold ml-2 flex-shrink-0" style={{ color: "#B8A9E8" }}>
                          {pct}%
                        </span>
                      </div>
                    </div>
                  </div>
                  <p className="text-[10px] leading-snug truncate" style={{ color: "rgba(255,255,255,0.3)" }}>
                    {desc}
                  </p>
                  <div style={{ height: "2px", borderRadius: "2px", background: "rgba(184,169,232,0.06)" }}>
                    <div
                      style={{
                        width: `${pct}%`,
                        height: "100%",
                        borderRadius: "2px",
                        background: "linear-gradient(90deg, rgba(184,169,232,0.3), #B8A9E8)",
                      }}
                    />
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* ── Review section ── */}
        <section>
          <button
            onClick={() => onGoReview?.()}
            className="w-full text-start relative overflow-hidden"
            style={{
              background: dueCount > 0
                ? "linear-gradient(135deg, rgba(184,169,232,0.08), rgba(184,169,232,0.02))"
                : "#0A0A0A",
              border: dueCount > 0
                ? "1px solid rgba(184,169,232,0.2)"
                : "1px solid rgba(184,169,232,0.1)",
              borderRadius: "16px",
              padding: "16px",
              cursor: "pointer",
              transition: "all 0.3s cubic-bezier(0.16,1,0.3,1)",
              boxShadow: dueCount > 0 ? "0 0 24px rgba(184,169,232,0.06)" : "none",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = dueCount > 0 ? "rgba(184,169,232,0.4)" : "rgba(184,169,232,0.2)";
              e.currentTarget.style.boxShadow = dueCount > 0 ? "0 0 40px rgba(184,169,232,0.1)" : "0 0 24px rgba(184,169,232,0.04)";
              e.currentTarget.style.transform = "translateY(-2px)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = dueCount > 0 ? "rgba(184,169,232,0.2)" : "rgba(184,169,232,0.1)";
              e.currentTarget.style.boxShadow = dueCount > 0 ? "0 0 24px rgba(184,169,232,0.06)" : "none";
              e.currentTarget.style.transform = "translateY(0)";
            }}
          >
            <div className="flex items-center gap-4">
              <div
                style={{
                  width: "44px", height: "44px", borderRadius: "14px",
                  background: "linear-gradient(135deg, #151515, #1e1e1e)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  boxShadow: dueCount > 0 ? "0 0 24px rgba(184,169,232,0.15)" : "0 0 20px rgba(184,169,232,0.06)",
                  flexShrink: 0,
                }}
              >
                <Clock className="w-5 h-5" style={{ color: dueCount > 0 ? "#B8A9E8" : "#F0EDE8" }} />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2.5">
                  <div className="text-sm font-bold" style={{ color: "#F0EDE8" }}>{t("review")}</div>
                  {dueCount > 0 && (
                    <span
                      className="text-[11px] font-bold px-2 py-0.5 rounded-full"
                      style={{
                        background: "rgba(184,169,232,0.15)",
                        color: "#D4CCF7",
                        border: "1px solid rgba(184,169,232,0.25)",
                      }}
                    >
                      {dueCount}
                    </span>
                  )}
                </div>
                <div className="text-xs" style={{ color: "rgba(255,255,255,0.4)" }}>
                  {dueCount > 0
                    ? (lang === "ar" ? `${dueCount} عنصر جاهز للمراجعة` : `${dueCount} item${dueCount === 1 ? "" : "s"} ready to review`)
                    : (lang === "ar" ? "لا توجد عناصر للمراجعة" : "Nothing due right now")}
                </div>
              </div>
              <span className="text-xs font-bold flex items-center gap-1" style={{ color: dueCount > 0 ? "#D4CCF7" : "rgba(255,255,255,0.3)" }}>
                {dueCount > 0 ? (lang === "ar" ? "ابدأ" : "Start") : (lang === "ar" ? "تابع" : "Keep going")}
                <ArrowRight className="w-3 h-3" />
              </span>
            </div>
          </button>
        </section>

        {/* ── CEFR levels ── */}
        <section>
          <div className="flex items-center gap-3 mb-4">
            <div className="label-overline">CEFR Levels</div>
            <div className="flex-1 h-px" style={{ background: "rgba(184,169,232,0.1)" }} />
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {LEVELS.map((level) => {
              const lvlDone = progress.filter((p) => p.level === level && p.completed).length;
              const lvlTotal = 100 * activeSectionCount;
              const lvlPct = Math.round((lvlDone / lvlTotal) * 100);
              const meta = LEVEL_COLORS[level];
              return (
                <div
                  key={level}
                  className="relative overflow-hidden"
                  style={{
                    background: "#0A0A0A",
                    border: "1px solid rgba(184,169,232,0.1)",
                    borderRadius: "14px",
                    padding: "14px 12px",
                    textAlign: "center",
                  }}
                >
                  <div
                    className="absolute top-0 left-0 right-0 h-0.5"
                    style={{
                      background: `linear-gradient(90deg, transparent, ${meta.hex}, transparent)`,
                      opacity: 0.5,
                    }}
                  />
                  <div className={`level-badge ${meta.cls} mb-1.5 inline-block`}>{level}</div>
                  <div className="text-[11px] mb-2.5" style={{ color: "rgba(255,255,255,0.4)" }}>{meta.label}</div>
                  <div className="prog-track mb-1" style={{ background: "rgba(255,255,255,0.05)" }}>
                    <div className="prog-fill" style={{ width: `${lvlPct}%`, background: `linear-gradient(90deg, ${meta.hex}aa, ${meta.hex})` }} />
                  </div>
                  <div className="heading-display text-lg" style={{ color: meta.hex }}>{lvlPct}%</div>
                </div>
              );
            })}
          </div>
        </section>

        {/* ── Best study time ── */}
        <section>
          <BestTimeSuggestion />
        </section>

        {/* ── Weekly progress report ── */}
        <section>
          <MasteryReport />
        </section>

        {/* ── Error pattern insights ── */}
        <section>
          <ErrorInsights maxPatterns={3} />
        </section>

        {/* ── Badges ── */}
        <section>
          <div className="flex items-center gap-3 mb-4">
            <Trophy className="w-4 h-4" style={{ color: "#B8A9E8" }} />
            <div className="label-overline">{t("badges")}</div>
            <div className="flex-1 h-px" style={{ background: "rgba(184,169,232,0.1)" }} />
            <span className="text-[11px]" style={{ color: "rgba(255,255,255,0.4)" }}>{badges.length} / {BADGE_DEFS.length}</span>
          </div>
          {badges.length === 0 && (
            <p className="text-sm" style={{ color: "rgba(255,255,255,0.4)" }}>{t("noBadges")}</p>
          )}
          <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 gap-3">
            {BADGE_DEFS.map((def) => {
              const earned = badgeSlugs.includes(def.slug);
              const BadgeIcon = BADGE_ICONS[def.slug] ?? Star;
              return (
                <div
                  key={def.slug}
                  title={`${def.label}: ${def.desc}`}
                  className={`flex flex-col items-center gap-1.5 p-2.5 rounded-xl transition-all cursor-default duration-300 ${
                    earned
                      ? "hover:scale-105"
                      : "opacity-25"
                  }`}
                  style={earned ? {
                    background: "#0A0A0A",
                    border: "1px solid rgba(184,169,232,0.12)",
                    boxShadow: "0 0 16px rgba(184,169,232,0.04)",
                  } : {
                    border: "1px solid rgba(255,255,255,0.04)",
                  }}
                >
                  <div className="flex items-center justify-center w-8 h-8 rounded-lg" style={{
                    background: earned ? "rgba(184,169,232,0.08)" : "rgba(255,255,255,0.03)",
                  }}>
                    <BadgeIcon
                      className="w-4.5 h-4.5"
                      style={{ color: earned ? "#D4CCF7" : "rgba(255,255,255,0.15)" }}
                      strokeWidth={2}
                    />
                  </div>
                  <span className="text-[9px] font-bold text-center leading-tight" style={{ color: earned ? "#F0EDE8" : "rgba(255,255,255,0.2)" }}>
                    {def.label}
                  </span>
                  {earned && <Star className="w-2.5 h-2.5" style={{ color: "#B8A9E8" }} fill="#B8A9E8" />}
                </div>
              );
            })}
          </div>
        </section>
      </main>
    </div>
  );
}
