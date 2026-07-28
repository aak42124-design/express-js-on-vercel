import { ArrowLeft, Lock } from "lucide-react";
import { ProgressRow } from "../lib/supabase";
import { Level, LEVELS, STAGES_PER_LEVEL } from "../data/generator";
import { useI18n } from "../lib/I18nContext";
import { getSectionNames } from "../lib/i18n";

interface Props {
  section: number;
  level: Level;
  progress: ProgressRow[];
  onBack: () => void;
  onSelectLevel: (level: Level) => void;
  onSelectStage: (stage: number) => void;
}

const NODE_SIZE = 60;
const ZIGZAG_OFFSET = 28;
const VERTICAL_GAP = 30;

export default function StageMap({ section, level, progress, onBack, onSelectLevel, onSelectStage }: Props) {
  const { lang, dir } = useI18n();
  const sectionName = getSectionNames(lang)[section - 1];

  const stageProgress = (n: number) =>
    progress.find((p) => p.section === section && p.level === level && p.stage === n);

  const isUnlocked = (n: number) => {
    if (n === 1) return true;
    const prev = stageProgress(n - 1);
    return (prev?.completed && prev.score === 20) ?? false;
  };

  const completedCount = progress.filter((p) => p.section === section && p.level === level && p.completed).length;
  const levelPct = Math.round((completedCount / STAGES_PER_LEVEL) * 100);

  const getLevelCompletion = (lvl: Level) =>
    progress.filter((p) => p.section === section && p.level === lvl && p.completed).length / STAGES_PER_LEVEL;

  const stages = Array.from({ length: STAGES_PER_LEVEL }, (_, i) => i + 1);

  /* Zigzag positions: center is 0, alternating +ZIGZAG_OFFSET / -ZIGZAG_OFFSET */
  const getX = (index: number) => {
    if (index % 2 === 0) return 0;
    return index % 4 === 1 ? ZIGZAG_OFFSET : -ZIGZAG_OFFSET;
  };

  const getY = (index: number) => index * (NODE_SIZE + VERTICAL_GAP);

  const totalHeight = getY(STAGES_PER_LEVEL - 1) + NODE_SIZE + 40;

  return (
    <div
      className="min-h-screen"
      style={{ background: "var(--surface-0)" }}
      dir={dir}
    >
      {/* Sticky header */}
      <header
        className="sticky top-0 z-20"
        style={{
          background: "rgba(5,5,5,0.94)",
          backdropFilter: "blur(24px)",
          WebkitBackdropFilter: "blur(24px)",
          borderBottom: "1px solid rgba(184,169,232,0.06)",
        }}
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6 pt-4 pb-3">
          {/* Top row: back + title + progress ring */}
          <div className="flex items-center gap-3 sm:gap-4 mb-3">
            <button
              onClick={onBack}
              className="w-9 h-9 rounded-xl flex items-center justify-center transition-all flex-shrink-0"
              style={{ background: "rgba(184,169,232,0.06)", border: "1px solid rgba(184,169,232,0.12)" }}
            >
              <ArrowLeft
                className="w-4 h-4"
                style={{ color: "#B8A9E8", transform: dir === "rtl" ? "scaleX(-1)" : undefined }}
              />
            </button>
            <div className="flex-1 min-w-0">
              <div className="text-[10px] font-bold uppercase tracking-widest mb-0.5" style={{ color: "rgba(184,169,232,0.5)" }}>
                {lang === "ar" ? `القسم ${section}` : `Section ${section}`}
              </div>
              <h1 className="text-lg sm:text-xl font-extrabold truncate tracking-tight" style={{ color: "#FFFFFF" }}>{sectionName}</h1>
            </div>

            {/* Circular progress ring */}
            <div className="relative flex items-center justify-center flex-shrink-0" style={{ width: 48, height: 48 }}>
              <svg width={48} height={48} viewBox="0 0 48 48" className="absolute inset-0">
                <circle cx={24} cy={24} r={20} fill="none" stroke="rgba(184,169,232,0.1)" strokeWidth={3} />
                <circle
                  cx={24} cy={24} r={20}
                  fill="none" stroke="#B8A9E8" strokeWidth={3} strokeLinecap="round"
                  strokeDasharray={2 * Math.PI * 20}
                  strokeDashoffset={2 * Math.PI * 20 * (1 - levelPct / 100)}
                  transform="rotate(-90 24 24)"
                  style={{ transition: "stroke-dashoffset 0.8s cubic-bezier(0.16,1,0.3,1)" }}
                />
              </svg>
              <div className="flex flex-col items-center leading-none">
                <span className="text-[11px] font-extrabold" style={{ color: "#FFFFFF" }}>{levelPct}%</span>
                <span className="text-[8px] font-semibold mt-0.5" style={{ color: "rgba(184,169,232,0.5)" }}>{completedCount}/{STAGES_PER_LEVEL}</span>
              </div>
            </div>
          </div>

          {/* Subtle divider */}
          <div className="mb-3" style={{ height: 1, background: "linear-gradient(90deg, transparent, rgba(184,169,232,0.12), transparent)" }} />

          {/* CEFR stepper */}
          <div className="flex items-center justify-center px-1 sm:px-2">
            {LEVELS.map((lvl, i) => {
              const isActive = lvl === level;
              const lvlCompletion = getLevelCompletion(lvl);
              const lvlComplete = lvlCompletion >= 1;
              const circleSize = isActive ? 38 : 30;

              return (
                <div key={lvl} className="flex items-center">
                  {i > 0 && (
                    <div className="relative flex-shrink-0" style={{ width: "38px", height: "3px" }}>
                      <div className="absolute inset-0 rounded-full" style={{ background: "rgba(184,169,232,0.06)" }} />
                      {(() => {
                        const completion = getLevelCompletion(LEVELS[i - 1]);
                        if (completion > 0) {
                          const isFull = completion >= 1;
                          return (
                            <div
                              className="absolute inset-y-0 left-0 rounded-full"
                              style={{
                                width: `${Math.min(completion * 100, 100)}%`,
                                background: isFull ? "#B8A9E8" : `rgba(184,169,232,${0.3 + completion * 0.5})`,
                                transition: "width 0.6s cubic-bezier(0.16,1,0.3,1), background 0.3s ease",
                              }}
                            />
                          );
                        }
                        return null;
                      })()}
                    </div>
                  )}

                  <button onClick={() => onSelectLevel(lvl)} className="flex flex-col items-center gap-1 relative">
                    <div
                      className="flex items-center justify-center rounded-full transition-all duration-300"
                      style={{
                        width: `${circleSize}px`,
                        height: `${circleSize}px`,
                        background: isActive ? "#B8A9E8" : lvlComplete ? "rgba(184,169,232,0.15)" : "rgba(184,169,232,0.03)",
                        border: isActive ? "2px solid rgba(240,237,232,0.5)" : lvlComplete ? "1.5px solid rgba(184,169,232,0.3)" : "1px solid rgba(184,169,232,0.08)",
                        boxShadow: isActive ? "0 0 28px rgba(184,169,232,0.3), 0 0 56px rgba(184,169,232,0.1)" : lvlComplete ? "0 0 12px rgba(184,169,232,0.1)" : "none",
                      }}
                    >
                      {lvlComplete ? (
                        <svg width="14" height="14" viewBox="0 0 14 14">
                          <path d="M3 7L6 10L11 4" fill="none" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      ) : (
                        <span className="font-bold" style={{ fontSize: isActive ? "12px" : "10px", color: isActive ? "#FFFFFF" : "#B8A9E8" }}>{lvl}</span>
                      )}
                    </div>
                    <span className="text-[9px] font-semibold uppercase tracking-wider" style={{ color: isActive ? "#FFFFFF" : lvlComplete ? "#B8A9E8" : "rgba(184,169,232,0.35)" }}>{lvl}</span>
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </header>

      {/* ── Zigzag stage map ── */}
      <main className="max-w-5xl mx-auto px-4 sm:px-6 pt-6 pb-8">
        <div
          className="relative mx-auto overflow-y-auto overflow-x-hidden"
          style={{ maxWidth: "400px", maxHeight: "calc(100vh - 220px)" }}
        >
          <div className="relative" style={{ height: totalHeight, width: "100%" }}>
            {/* Center reference line (invisible, used for offset math) */}
            <div className="absolute left-1/2 top-0 bottom-0" style={{ width: 0 }} />

            {/* Background stars layer */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                zIndex: 0,
                backgroundImage: "radial-gradient(circle, rgba(184,169,232,0.045) 1px, transparent 1px)",
                backgroundSize: "36px 36px",
              }}
            />

            {/* Twinkling stars */}
            {(() => {
              const stars = Array.from({ length: 60 }, (_, i) => {
                const seed = i * 7919;
                const x = ((seed * 13) % 380) + 10;
                const y = ((seed * 17 + 31) % (totalHeight - 20)) + 10;
                const size = (seed % 2) + 1;
                const baseOpacity = 0.1 + (((seed * 3) % 20) / 100);
                const shouldTwinkle = i % 5 === 0;
                const duration = 4 + (seed % 5);
                return { x, y, size, baseOpacity, shouldTwinkle, duration };
              });
              return (
                <div className="absolute inset-0 pointer-events-none" style={{ zIndex: 0 }}>
                  {stars.map((s, i) => (
                    <div
                      key={`star-${i}`}
                      className="absolute rounded-full"
                      style={{
                        left: `${(s.x / 400) * 100}%`,
                        top: s.y,
                        width: s.size,
                        height: s.size,
                        background: "#FFFFFF",
                        opacity: s.baseOpacity,
                        ...(s.shouldTwinkle
                          ? {
                              "--star-base-opacity": s.baseOpacity,
                              animation: `starTwinkle ${s.duration}s ease-in-out infinite`,
                              animationDelay: `${(i * 0.7) % s.duration}s`,
                            } as React.CSSProperties
                          : {}),
                      }}
                    />
                  ))}
                </div>
              );
            })()}

            {/* Connecting lines */}
            {stages.map((n, i) => {
              if (i === 0) return null;
              const x1 = 50 + getX(i - 1) / 3.5;
              const y1 = getY(i - 1) + NODE_SIZE / 2;
              const x2 = 50 + getX(i) / 3.5;
              const y2 = getY(i) + NODE_SIZE / 2;

              const prevCompleted = stageProgress(n - 1)?.completed ?? false;
              const prevUnlocked = isUnlocked(n - 1);

              return (
                <div
                  key={`line-${n}`}
                  className="absolute"
                  style={{
                    left: `${Math.min(x1, x2)}%`,
                    top: y1,
                    width: `${Math.abs(x2 - x1)}%`,
                    height: y2 - y1,
                    pointerEvents: "none",
                  }}
                >
                  <svg
                    className="absolute inset-0"
                    width="100%"
                    height="100%"
                    preserveAspectRatio="none"
                  >
                    <line
                      x1={`${((x1 - Math.min(x1, x2)) / Math.abs(x2 - x1)) * 100}%`}
                      y1="0"
                      x2={`${((x2 - Math.min(x1, x2)) / Math.abs(x2 - x1)) * 100}%`}
                      y2="100%"
                      stroke={
                        prevUnlocked
                          ? prevCompleted
                            ? "rgba(184,169,232,0.4)"
                            : "rgba(184,169,232,0.2)"
                          : "rgba(184,169,232,0.08)"
                      }
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>
              );
            })}

            {/* Stage nodes */}
            {stages.map((n, i) => {
              const prog = stageProgress(n);
              const unlocked = isUnlocked(n);
              const completed = prog?.completed ?? false;
              const isCurrent = unlocked && !completed;

              const offsetX = getX(i);
              const y = getY(i);

              let bg: string;
              let border: string;
              let shadow: string;
              let content: React.ReactNode;

              if (!unlocked) {
                bg = "radial-gradient(circle at 50% 35%, #1a1a1a, #0a0a0a)";
                border = "rgba(184,169,232,0.15)";
                shadow = "0 3px 8px rgba(0,0,0,0.5), 0 1px 3px rgba(0,0,0,0.4)";
                content = <Lock className="w-5 h-5" style={{ color: "rgba(255,255,255,0.6)" }} />;
              } else if (isCurrent) {
                bg = "radial-gradient(circle at 50% 30%, #c4b5fd, #7c3aed)";
                border = "rgba(167,139,250,0.7)";
                shadow = "0 3px 10px rgba(124,58,237,0.4), 0 1px 4px rgba(0,0,0,0.3), 0 0 16px rgba(167,139,250,0.4), 0 0 32px rgba(167,139,250,0.2), 0 0 56px rgba(167,139,250,0.08)";
                content = <span className="text-white font-bold text-base">{n}</span>;
              } else {
                bg = "radial-gradient(circle at 50% 30%, #ede9fe, #a78bfa)";
                border = "rgba(196,181,253,0.55)";
                shadow = "0 3px 8px rgba(167,139,250,0.2), 0 1px 3px rgba(0,0,0,0.2), 0 0 10px rgba(196,181,253,0.1)";
                content = (
                  <svg width="20" height="20" viewBox="0 0 20 20">
                    <path d="M4 10L8 14L16 6" fill="none" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                );
              }

              return (
                <div
                  key={n}
                  className="absolute"
                  style={{
                    left: `calc(50% + ${offsetX}px - ${NODE_SIZE / 2}px)`,
                    top: y,
                    width: NODE_SIZE,
                    height: NODE_SIZE,
                  }}
                >
                   <button
                    onClick={() => unlocked && onSelectStage(n)}
                    className="w-full h-full rounded-full flex items-center justify-center transition-all duration-200"
                    style={{
                      background: bg,
                      border: `2px solid ${border}`,
                      cursor: unlocked ? "pointer" : "default",
                      boxShadow: shadow,
                      animation: isCurrent ? "stageActivePulse 3s ease-in-out infinite" : "none",
                    }}
                  >
                    {content}
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* Legend */}
        <div className="mt-6 sm:mt-8 flex flex-wrap gap-2 justify-center">
          {[
            { label: lang === "ar" ? "مغلق" : "Locked", dot: "#0a0a0a", border: "rgba(184,169,232,0.12)" },
            { label: lang === "ar" ? "متاح" : "Available", dot: "#a78bfa", border: "rgba(167,139,250,0.2)" },
            { label: lang === "ar" ? "مكتمل" : "Completed", dot: "#c4b5fd", border: "rgba(196,181,253,0.25)" },
          ].map(({ label, dot, border }) => (
            <div
              key={label}
              className="flex items-center gap-1.5 px-2.5 py-1 rounded-full"
              style={{ background: "rgba(184,169,232,0.03)", border: `1px solid ${border}` }}
            >
              <span
                className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                style={{ background: dot }}
              />
              <span className="text-[10px] font-semibold" style={{ color: "rgba(255,255,255,0.5)" }}>{label}</span>
            </div>
          ))}
        </div>

        <p className="mt-3 text-[11px] sm:text-xs flex items-center gap-1.5 justify-center" style={{ color: "rgba(184,169,232,0.35)" }}>
          <Lock className="w-3 h-3 flex-shrink-0" />
          {lang === "ar" ? "يجب تحقيق 20/20 لفتح المرحلة التالية." : "Score 20/20 on a stage to unlock the next one."}
        </p>
      </main>
    </div>
  );
}
