import { useEffect, useState } from "react";
import { BookOpen, AlertTriangle, CheckCircle2 } from "lucide-react";
import { getMasteryStats, MasteryStats, MasteryItem } from "../lib/supabase";
import { useI18n } from "../lib/I18nContext";

function AccuracyBadge({ accuracy }: { accuracy: number }) {
  const color =
    accuracy >= 90 ? "#22c55e" :
    accuracy >= 75 ? "#eab308" :
    "#ef4444";
  return (
    <span
      className="text-xs font-mono px-1.5 py-0.5 rounded"
      style={{ background: `${color}20`, color }}
    >
      {accuracy}%
    </span>
  );
}

function ItemList({ items, lang }: { items: MasteryItem[]; lang: string }) {
  if (items.length === 0) return null;
  const sorted = [...items].sort((a, b) => a.accuracy - b.accuracy);
  const display = sorted.slice(0, 5);

  return (
    <div className="space-y-1.5 mt-2">
      {display.map((item) => (
        <div
          key={item.text}
          className="flex items-center justify-between text-xs gap-2"
        >
          <span
            className="truncate flex-1 min-w-0"
            style={{ color: "rgba(255,255,255,0.7)" }}
            dir="auto"
          >
            {item.text}
          </span>
          <div className="flex items-center gap-2 flex-shrink-0">
            <AccuracyBadge accuracy={item.accuracy} />
            <span style={{ color: "rgba(255,255,255,0.35)" }}>
              {item.attempts}x
            </span>
          </div>
        </div>
      ))}
      {sorted.length > 5 && (
        <div className="text-xs" style={{ color: "rgba(255,255,255,0.3)" }}>
          {lang === "ar" ? `+${sorted.length - 5} أخرى` : `+${sorted.length - 5} more`}
        </div>
      )}
    </div>
  );
}

export default function MasteryReport() {
  const { lang } = useI18n();
  const [stats, setStats] = useState<MasteryStats | null>(null);

  useEffect(() => {
    getMasteryStats().then(setStats).catch(() => {});
  }, []);

  if (!stats || (stats.totalWords === 0 && stats.totalSentences === 0)) {
    return null;
  }

  const total = stats.stableCount + stats.weakCount;
  const stablePercent = total > 0 ? Math.round((stats.stableCount / total) * 100) : 0;

  return (
    <div
      className="rounded-xl p-4"
      style={{
        background: "rgba(168,85,247,0.06)",
        border: "1px solid rgba(168,85,247,0.12)",
      }}
    >
      {/* Header */}
      <div className="flex items-center gap-2 mb-3">
        <BookOpen className="w-4 h-4" style={{ color: "#c084fc" }} />
        <span className="text-sm font-semibold" style={{ color: "#c084fc" }}>
          {lang === "ar" ? "ملخص التقدم الأسبوعي" : "Weekly Progress Report"}
        </span>
      </div>

      {/* Overview bars */}
      <div className="mb-4">
        <div className="flex justify-between text-xs mb-1.5" style={{ color: "rgba(255,255,255,0.5)" }}>
          <span>{stats.stableCount} {lang === "ar" ? "مستقر" : "stable"}</span>
          <span>{stats.weakCount} {lang === "ar" ? "يحتاج تقوية" : "need practice"}</span>
        </div>
        <div className="h-2 rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.08)" }}>
          <div
            className="h-full rounded-full transition-all"
            style={{
              width: `${stablePercent}%`,
              background: "linear-gradient(90deg, #22c55e, #4ade80)",
            }}
          />
        </div>
        <div className="text-xs text-center mt-1" style={{ color: "rgba(255,255,255,0.35)" }}>
          {stablePercent}% {lang === "ar" ? "مستقر (85%+ دقة)" : "stable (85%+ accuracy)"}
        </div>
      </div>

      {/* Words section */}
      {stats.totalWords > 0 && (
        <div className="mb-3">
          <div className="flex items-center gap-1.5 text-xs font-medium mb-1" style={{ color: "rgba(255,255,255,0.6)" }}>
            {lang === "ar" ? "الكلمات" : "Words"}
            <span style={{ color: "rgba(255,255,255,0.3)" }}>
              ({stats.stableWords.length}/{stats.totalWords})
            </span>
          </div>
          {stats.weakWords.length > 0 && (
            <div>
              <div className="flex items-center gap-1 text-xs mb-1" style={{ color: "#ef4444" }}>
                <AlertTriangle className="w-3 h-3" />
                {lang === "ar" ? "تحتاج مراجعة:" : "Needs review:"}
              </div>
              <ItemList items={stats.weakWords} lang={lang} />
            </div>
          )}
          {stats.weakWords.length === 0 && stats.stableWords.length > 0 && (
            <div className="flex items-center gap-1 text-xs" style={{ color: "#22c55e" }}>
              <CheckCircle2 className="w-3 h-3" />
              {lang === "ar" ? "جميع الكلمات مستقرة!" : "All words are stable!"}
            </div>
          )}
        </div>
      )}

      {/* Sentences section */}
      {stats.totalSentences > 0 && (
        <div>
          <div className="flex items-center gap-1.5 text-xs font-medium mb-1" style={{ color: "rgba(255,255,255,0.6)" }}>
            {lang === "ar" ? "الجمل" : "Sentences"}
            <span style={{ color: "rgba(255,255,255,0.3)" }}>
              ({stats.stableSentences.length}/{stats.totalSentences})
            </span>
          </div>
          {stats.weakSentences.length > 0 && (
            <div>
              <div className="flex items-center gap-1 text-xs mb-1" style={{ color: "#ef4444" }}>
                <AlertTriangle className="w-3 h-3" />
                {lang === "ar" ? "تحتاج مراجعة:" : "Needs review:"}
              </div>
              <ItemList items={stats.weakSentences} lang={lang} />
            </div>
          )}
          {stats.weakSentences.length === 0 && stats.stableSentences.length > 0 && (
            <div className="flex items-center gap-1 text-xs" style={{ color: "#22c55e" }}>
              <CheckCircle2 className="w-3 h-3" />
              {lang === "ar" ? "جميع الجمل مستقرة!" : "All sentences are stable!"}
            </div>
          )}
        </div>
      )}

      {/* Honest disclaimer */}
      <div className="mt-3 text-xs" style={{ color: "rgba(255,255,255,0.25)" }}>
        {lang === "ar"
          ? "85%+ دقة مع 3+ محاولات = مستقر. أرقام حقيقية، لا تضليل."
          : "85%+ accuracy with 3+ attempts = stable. Real numbers, no inflation."}
      </div>
    </div>
  );
}
