import { useEffect, useState } from "react";
import { Clock, TrendingUp, Zap } from "lucide-react";
import { getBestTimeAnalysis, BestTimeAnalysis } from "../lib/supabase";
import { useI18n } from "../lib/I18nContext";

interface Props {
  compact?: boolean;
}

function formatHour(h: number, lang: string): string {
  if (lang === "ar") {
    if (h === 0 || h === 24) return "12ص";
    if (h === 12) return "12م";
    return h > 12 ? `${h - 12}م` : `${h}ص`;
  }
  if (h === 0 || h === 24) return "12 AM";
  if (h === 12) return "12 PM";
  return h > 12 ? `${h - 12} PM` : `${h} AM`;
}

function formatHourShort(h: number): string {
  if (h === 0 || h === 24) return "12a";
  if (h === 12) return "12p";
  return h > 12 ? `${h - 12}p` : `${h}a`;
}

export default function BestTimeSuggestion({ compact = false }: Props) {
  const { lang } = useI18n();
  const [analysis, setAnalysis] = useState<BestTimeAnalysis | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getBestTimeAnalysis().then((a) => {
      setAnalysis(a);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, []);

  if (loading || !analysis || analysis.totalAnswers < 5 || !analysis.bestRange) {
    return null;
  }

  const now = new Date().getHours();
  const bestRange = analysis.bestRange;
  const isBestTimeNow =
    bestRange.start <= bestRange.end
      ? now >= bestRange.start && now <= bestRange.end
      : now >= bestRange.start || now <= bestRange.end;

  // Find top 3 active hours
  const topHours = [...analysis.buckets]
    .filter((b) => b.total >= 2)
    .sort((a, b) => (b.accuracy * 0.6 + Math.max(0, 100 - b.avgMs / 200) * 0.4) - (a.accuracy * 0.6 + Math.max(0, 100 - a.avgMs / 200) * 0.4))
    .slice(0, 3);

  // Compact mode for sidebar/header
  if (compact) {
    return (
      <div
        className="rounded-xl px-4 py-3 flex items-center gap-3"
        style={{
          background: isBestTimeNow
            ? "rgba(34,197,94,0.08)"
            : "rgba(168,85,247,0.06)",
          border: isBestTimeNow
            ? "1px solid rgba(34,197,94,0.2)"
            : "1px solid rgba(168,85,247,0.12)",
        }}
      >
        <Clock className="w-4 h-4 flex-shrink-0" style={{ color: isBestTimeNow ? "#22c55e" : "#c084fc" }} />
        <div className="flex-1 min-w-0">
          {isBestTimeNow ? (
            <span className="text-xs font-semibold" style={{ color: "#22c55e" }}>
              {lang === "ar" ? "⏰ حان وقت مراجعتك المثالي!" : "⏰ It's your best study time!"}
            </span>
          ) : (
            <span className="text-xs" style={{ color: "rgba(255,255,255,0.45)" }}>
              {lang === "ar"
                ? `وقتك المثالية: ${formatHour(bestRange.start, lang)} – ${formatHour((bestRange.end + 23) % 24, lang)}`
                : `Best time: ${formatHour(bestRange.start, lang)} – ${formatHour((bestRange.end + 23) % 24, lang)}`}
            </span>
          )}
        </div>
      </div>
    );
  }

  // Full card mode
  return (
    <div
      className="rounded-2xl p-5"
      style={{
        background: isBestTimeNow
          ? "linear-gradient(135deg, rgba(34,197,94,0.08), rgba(34,197,94,0.02))"
          : "rgba(255,255,255,0.03)",
        border: isBestTimeNow
          ? "1px solid rgba(34,197,94,0.2)"
          : "1px solid rgba(255,255,255,0.06)",
      }}
    >
      <div className="flex items-center gap-2.5 mb-3">
        <Clock className="w-4 h-4" style={{ color: isBestTimeNow ? "#22c55e" : "#c084fc" }} />
        <span className="text-xs font-bold uppercase tracking-widest" style={{ color: "rgba(255,255,255,0.5)" }}>
          {lang === "ar" ? "وقتك المثالي" : "Your Best Time"}
        </span>
        {isBestTimeNow && (
          <span
            className="text-[10px] font-bold px-2 py-0.5 rounded-full animate-pulse"
            style={{ background: "rgba(34,197,94,0.15)", color: "#22c55e" }}
          >
            {lang === "ar" ? "الآن!" : "NOW!"}
          </span>
        )}
      </div>

      {isBestTimeNow ? (
        <p className="text-sm font-semibold mb-3" style={{ color: "#22c55e" }}>
          {lang === "ar"
            ? "أنت في قمة أدائك! مراجعة الآن تعني استيعاباً أفضل."
            : "You're at your sharpest! Reviewing now means better retention."}
        </p>
      ) : (
        <p className="text-xs mb-3" style={{ color: "rgba(255,255,255,0.45)" }}>
          {lang === "ar"
            ? `أداؤك أفضل في الفترة ${formatHour(bestRange.start, lang)} – ${formatHour((bestRange.end + 23) % 24, lang)}. حاول المراجعة في هذا الوقت.`
            : `You perform best between ${formatHour(bestRange.start, lang)} and ${formatHour((bestRange.end + 23) % 24, lang)}. Try reviewing during that window.`}
        </p>
      )}

      {/* Mini hour chart */}
      <div className="flex items-end gap-px h-12 mb-3">
        {analysis.buckets.map((b) => {
          const maxTotal = Math.max(...analysis.buckets.map((x) => x.total), 1);
          const height = b.total > 0 ? Math.max(4, (b.total / maxTotal) * 100) : 0;
          const isInRange =
            bestRange.start <= bestRange.end
              ? b.hour >= bestRange.start && b.hour <= bestRange.end
              : b.hour >= bestRange.start || b.hour <= bestRange.end;
          const isNow = b.hour === now;

          return (
            <div
              key={b.hour}
              className="flex-1 rounded-t-sm transition-all"
              style={{
                height: `${height}%`,
                background: isNow
                  ? "#22c55e"
                  : isInRange
                  ? "rgba(168,85,247,0.5)"
                  : b.total > 0
                  ? "rgba(255,255,255,0.12)"
                  : "rgba(255,255,255,0.03)",
                opacity: b.total === 0 ? 0.3 : 1,
              }}
              title={`${formatHour(b.hour, lang)}: ${b.total} answers, ${Math.round(b.accuracy)}% accuracy`}
            />
          );
        })}
      </div>

      {/* Hour labels */}
      <div className="flex justify-between mb-3">
        {[0, 6, 12, 18, 23].map((h) => (
          <span key={h} className="text-[9px]" style={{ color: "rgba(255,255,255,0.25)" }}>
            {formatHourShort(h)}
          </span>
        ))}
      </div>

      {/* Stats */}
      <div className="flex gap-4 text-[11px]" style={{ color: "rgba(255,255,255,0.4)" }}>
        <div className="flex items-center gap-1">
          <TrendingUp className="w-3 h-3" />
          <span>{Math.round(analysis.overallAccuracy)}% {lang === "ar" ? "دقة" : "accuracy"}</span>
        </div>
        <div className="flex items-center gap-1">
          <Zap className="w-3 h-3" />
          <span>{analysis.totalAnswers} {lang === "ar" ? "إجابة" : "answers"}</span>
        </div>
      </div>

      {/* Top hours detail */}
      {topHours.length > 0 && !isBestTimeNow && (
        <div className="mt-3 pt-3" style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}>
          <div className="text-[10px] font-semibold mb-1.5" style={{ color: "rgba(255,255,255,0.35)" }}>
            {lang === "ar" ? "أفضل أوقاتك:" : "Your peak hours:"}
          </div>
          <div className="flex gap-2 flex-wrap">
            {topHours.map((b) => (
              <span
                key={b.hour}
                className="text-[10px] px-2 py-0.5 rounded-full"
                style={{
                  background: "rgba(168,85,247,0.1)",
                  color: "#c084fc",
                  border: "1px solid rgba(168,85,247,0.15)",
                }}
              >
                {formatHour(b.hour, lang)} ({Math.round(b.accuracy)}%)
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
