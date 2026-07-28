import { useEffect, useState } from "react";
import { TrendingUp, X } from "lucide-react";
import { loadAllWrongAnswers, loadErrorPatterns, upsertErrorPattern, WrongAnswerRow, ErrorPatternRow } from "../lib/supabase";
import { classifyError, aggregatePatterns, PatternSummary } from "../lib/error-patterns";
import { useI18n } from "../lib/I18nContext";

const PATTERN_LABELS: Record<string, { en: string; ar: string }> = {
  gender_article:    { en: "Gender & Articles",     ar: "الجنس والأدوات" },
  missing_article:   { en: "Missing Articles",      ar: "أدوات مفقودة" },
  extra_article:     { en: "Extra Articles",        ar: "أدوات زائدة" },
  verb_conjugation:  { en: "Verb Conjugation",      ar: "تصريف الأفعال" },
  negation:          { en: "Negation",              ar: "النفي" },
  silent_letter:     { en: "Silent Letters",        ar: "حروف صامتة" },
  accent_error:      { en: "Accent Marks",          ar: "علامات التشكيل" },
  punctuation:       { en: "Punctuation",           ar: "الترقيم" },
  spelling:          { en: "Spelling",              ar: "الإملاء" },
  confusable_pair:   { en: "Confusable Words",      ar: "كلمات متشابهة" },
  other:             { en: "Other Mistakes",        ar: "أخطاء أخرى" },
};

const PATTERN_ICONS: Record<string, string> = {
  gender_article:    "📝",
  missing_article:   "➕",
  extra_article:     "➖",
  verb_conjugation:  "🔄",
  negation:          "🚫",
  silent_letter:     "🤫",
  accent_error:      "🎯",
  punctuation:       "❓",
  spelling:          "✏️",
  confusable_pair:   "🔀",
  other:             "💡",
};

interface Props {
  /** Restrict analysis to specific section (optional) */
  section?: number;
  /** Max patterns to show */
  maxPatterns?: number;
  /** Called when patterns are loaded */
  onPatternsLoaded?: (patterns: PatternSummary[]) => void;
}

export default function ErrorInsights({ section, maxPatterns = 5, onPatternsLoaded }: Props) {
  const { lang } = useI18n();
  const [loading, setLoading] = useState(true);
  const [patterns, setPatterns] = useState<PatternSummary[]>([]);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    let cancelled = false;

    (async () => {
      const [allWrong, persisted] = await Promise.all([
        loadAllWrongAnswers(),
        loadErrorPatterns().catch(() => [] as ErrorPatternRow[]),
      ]);

      if (cancelled) return;

      // Filter by section if specified
      const wrongs: WrongAnswerRow[] = section
        ? allWrong.filter((w) => w.section === section)
        : allWrong;

      // Classify each wrong answer
      const classified = wrongs
        .map((w) => classifyError(w.user_answer ?? "", w.correct_answer, w.section))
        .filter((p): p is NonNullable<typeof p> => p !== null);

      // Merge with persisted patterns
      const persistedMap = new Map<string, number>();
      for (const p of persisted) {
        persistedMap.set(p.pattern, p.count);
      }

      // Aggregate
      const fresh = aggregatePatterns(classified, 2);

      // Merge persisted counts (add persisted where not in fresh)
      const merged = [...fresh];
      for (const [pattern, count] of persistedMap) {
        const existing = merged.find((m) => m.key === pattern);
        if (!existing && count >= 2) {
          merged.push({ key: pattern, count, lastSeen: new Date().toISOString(), topDetail: "" });
        } else if (existing) {
          existing.count = Math.max(existing.count, count);
        }
      }

      merged.sort((a, b) => b.count - a.count);
      const sliced = merged.slice(0, maxPatterns);

      // Persist any new patterns we found
      for (const p of fresh.slice(0, 3)) {
        if (!persistedMap.has(p.key)) {
          upsertErrorPattern(p.key).catch(() => {});
        }
      }

      if (!cancelled) {
        setPatterns(sliced);
        setLoading(false);
        onPatternsLoaded?.(sliced);
      }
    })();

    return () => { cancelled = true; };
  }, [section, maxPatterns]);

  if (loading || patterns.length === 0 || dismissed) return null;

  return (
    <div className="space-y-2.5">
      <div className="flex items-center gap-2 mb-1">
        <TrendingUp className="w-4 h-4 text-gold-400" />
        <span className="text-xs font-bold uppercase tracking-widest" style={{ color: "rgba(255,255,255,0.5)" }}>
          {lang === "ar" ? "أنماط الأخطاء" : "Error Patterns"}
        </span>
        <div className="flex-1 h-px bg-white/6" />
        <button
          onClick={() => setDismissed(true)}
          className="p-1 rounded hover:bg-white/5 transition-colors"
          aria-label="Dismiss"
        >
          <X className="w-3 h-3" style={{ color: "rgba(255,255,255,0.3)" }} />
        </button>
      </div>

      {patterns.map((p) => {
        const label = PATTERN_LABELS[p.key]?.[lang] ?? PATTERN_LABELS[p.key]?.en ?? p.key;
        const icon = PATTERN_ICONS[p.key] ?? "💡";
        const insightMessage = getInsightMessage(p.key, p.count, lang);

        return (
          <div
            key={p.key}
            className="rounded-xl px-4 py-3 flex items-start gap-3"
            style={{
              background: "rgba(255,255,255,0.03)",
              border: "1px solid rgba(255,255,255,0.06)",
            }}
          >
            <span className="text-lg mt-0.5 flex-shrink-0">{icon}</span>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-0.5">
                <span className="text-sm font-bold text-ink-100">{label}</span>
                <span
                  className="text-[10px] font-bold px-1.5 py-0.5 rounded-full"
                  style={{
                    background: p.count >= 5 ? "rgba(239,68,68,0.15)" : "rgba(234,179,8,0.12)",
                    color: p.count >= 5 ? "#f87171" : "#D4CCF7",
                  }}
                >
                  {p.count}x
                </span>
              </div>
              <p className="text-xs leading-relaxed" style={{ color: "rgba(255,255,255,0.45)" }}>
                {insightMessage}
              </p>
              {p.topDetail && (
                <p className="text-[11px] mt-1 font-mono" style={{ color: "rgba(255,255,255,0.25)" }}>
                  {p.topDetail}
                </p>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}

function getInsightMessage(key: string, count: number, lang: string): string {
  const msgs: Record<string, { en: string; ar: string }> = {
    gender_article: {
      en: `You often mix up gender articles (un/une/le/la). Try learning each noun with its article as a unit.`,
      ar: `تخلط كثيراً بين أدوات الجنس (un/une/le/la). حاول تعلم كل اسم مع أداته كوحدة واحدة.`,
    },
    missing_article: {
      en: `You tend to forget articles before nouns. In French, most nouns need un/une/le/la.`,
      ar: `تنسى الأدوات أمام الأسماء كثيراً. في الفرنسية، معظم الأسماء تحتاج un/une/le/la.`,
    },
    extra_article: {
      en: `You sometimes add articles where they're not needed. Check if the noun already has one.`,
      ar: `تضيف أدوات أحياناً حيث لا تحتاج. تحقق ما إذا كان الاسم يحتوي على أداة بالفعل.`,
    },
    verb_conjugation: {
      en: `Verb conjugation is tripping you up. Focus on the present tense endings first (-e, -es, -ons, -ez, -ent).`,
      ar: `تصريف الأفعال يسبب لك صعوبة. ركز على نهايات الزمن الحالي أولاً.`,
    },
    negation: {
      en: `You're forgetting negation (ne...pas). Remember: ne goes before the verb, pas after it.`,
      ar: `تنسى النفي (ne...pas). تذكر: ne قبل الفعل و pas بعده.`,
    },
    silent_letter: {
      en: `Watch out for silent letters! French has many letters you write but don't pronounce (especially at word endings).`,
      ar: `انتبه للحروف الصامتة! لدى الفرنسية العديد من الحروف التي تكتب لكن لا تنطق.`,
    },
    accent_error: {
      en: `Your accents are slightly off. Pay attention to é vs e, è vs e, and â vs a — they can change meaning.`,
      ar: `تشكيلاتك غير دقيقة. انتبه للاختلافات بين é و e، è و e، و â و a.`,
    },
    punctuation: {
      en: `Don't forget French punctuation! Sentences typically end with a period, question mark, or exclamation mark.`,
      ar: `لا تنسَ ترقيم الفرنسية! تنتهي الجمل عادة بنقطة أو علامة استفهام أو تعجب.`,
    },
    spelling: {
      en: `Some words are tricky to spell. Try breaking them into syllables or looking for word families you know.`,
      ar: `بعض الكلمات صعبة الإملاء. حاول تقسيمها إلى مقاطع أو ابحث عن عائلات كلمات تعرفها.`,
    },
    confusable_pair: {
      en: `You're mixing up similar-looking or similar-sounding words. Focus on the key differences (spelling, accents, or meaning).`,
      ar: `تخلط بين كلمات تبدو متشابهة أو تشبه في الصوت. ركز على الفروقات الرئيسية (الإملاء أو التشكيل أو المعنى).`,
    },
    other: {
      en: `Keep practising! Every mistake is a step toward mastery.`,
      ar: `واصل التدريب! كل خطوة خطوة نحو الإتقان.`,
    },
  };

  const langKey = lang === "ar" ? "ar" : "en";
  const entry = (msgs as Record<string, { en: string; ar: string }>)[key];
  const msg = entry?.[langKey as "en" | "ar"] ?? entry?.en ?? msgs.other[langKey];

  if (count >= 10) {
    return lang === "ar"
      ? `⚠️ ${msg.replace(".", "!")}`
      : `⚠️ ${msg.replace(".", "!")} (repeated ${count} times)`;
  }
  if (count >= 5) {
    return lang === "ar"
      ? `${msg}`
      : `${msg} (seen ${count} times)`;
  }
  return msg;
}
