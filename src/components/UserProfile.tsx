import { useState } from "react";
import {
  ArrowLeft, User, Mail, Globe, Zap, Flame,
  Check, ChevronDown, LogOut, Camera,
  Volume2, Trophy, Sparkles, Target, TrendingUp,
} from "lucide-react";
import { useAuth } from "../lib/AuthContext";
import { useI18n } from "../lib/I18nContext";
import { BADGE_DEFS, getMasteryStats, MasteryStats } from "../lib/supabase";
import { isCloudTtsAvailable } from "../lib/tts-cloud";
import { getXPTitle } from "../lib/i18n";
import { useEffect } from "react";
import type { GameState } from "../App";

interface Props {
  game: GameState;
  onBack: () => void;
}

const LANGUAGE_OPTIONS: { value: "french" | "arabic" | "german" | "spanish" | "english"; labelEn: string; labelAr: string; flag: string }[] = [
  { value: "french", labelEn: "French", labelAr: "الفرنسية", flag: "🇫🇷" },
  { value: "arabic", labelEn: "Arabic", labelAr: "العربية", flag: "🇸🇦" },
  { value: "german", labelEn: "German", labelAr: "الألمانية", flag: "🇩🇪" },
  { value: "spanish", labelEn: "Spanish", labelAr: "الإسبانية", flag: "🇪🇸" },
  { value: "english", labelEn: "English", labelAr: "الإنجليزية", flag: "🇬🇧" },
];

const UI_LANG_OPTIONS = [
  { value: "en", label: "English" },
  { value: "ar", label: "العربية" },
  { value: "pt", label: "Português" },
  { value: "es", label: "Español" },
  { value: "tr", label: "Türkçe" },
  { value: "ru", label: "Русский" },
  { value: "de", label: "Deutsch" },
];

const COMPANION_MESSAGES = [
  "Every word you learn opens a new door.",
  "Consistency beats perfection — keep going.",
  "You're building something beautiful, one word at a time.",
  "The best time to practice was yesterday. The second best time is now.",
  "Mistakes are proof that you are trying.",
];

function xpNext(xp: number) {
  if (xp < 100)  return 100;
  if (xp < 300)  return 300;
  if (xp < 600)  return 600;
  if (xp < 1000) return 1000;
  return 1000;
}

function getCompanionMessage(): string {
  const idx = Math.floor(Date.now() / 86400000) % COMPANION_MESSAGES.length;
  return COMPANION_MESSAGES[idx];
}

export default function UserProfile({ game, onBack }: Props) {
  const { user, profile, updateProfile, signOut } = useAuth();
  const { t, lang, dir } = useI18n();

  const [displayName, setDisplayName] = useState(profile?.display_name ?? "");
  const [targetLang, setTargetLang] = useState<"french" | "arabic" | "german" | "spanish" | "english">(profile?.target_language ?? "french");
  const [uiLang, setUiLang] = useState<"en" | "ar" | "pt" | "es" | "tr" | "ru" | "de">(profile?.ui_language ?? "en");
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);
  const [showLangDrop, setShowLangDrop] = useState(false);
  const [showUiDrop, setShowUiDrop] = useState(false);
  const [mastery, setMastery] = useState<MasteryStats | null>(null);

  const { stats, badges } = game;
  const xp = stats.xp;
  const nextXP = xpNext(xp);
  const pct = Math.round((xp / nextXP) * 100);

  useEffect(() => {
    getMasteryStats().then(setMastery).catch(() => {});
  }, []);

  const handleSave = async () => {
    setSaving(true);
    setSaveError(null);
    const cleanName = displayName.trim().slice(0, 60) || null;
    console.log("[UserProfile] Saving profile:", { targetLang, uiLang, cleanName });
    const err = await updateProfile({
      display_name: cleanName,
      target_language: targetLang,
      ui_language: uiLang,
    });
    setSaving(false);
    if (err) {
      console.error("[UserProfile] Save failed:", err);
      setSaveError(`Save failed: ${err}`);
    } else {
      console.log("[UserProfile] Save succeeded. target_language =", targetLang);
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
    }
  };

  const joined = user?.created_at
    ? new Date(user.created_at).toLocaleDateString(lang === "ar" ? "ar-SA" : "en-GB", { year: "numeric", month: "long" })
    : "—";

  return (
    <div className="min-h-screen bg-black" dir={dir}>
      {/* Header */}
      <header className="bg-black border-b border-zinc-800 sticky top-0 z-10">
        <div className="max-w-2xl mx-auto px-4 py-4 flex items-center gap-3">
          <button onClick={onBack} className="p-2 rounded-lg hover:bg-zinc-900 text-zinc-400 hover:text-zinc-200 transition-colors">
            <ArrowLeft className="w-5 h-5" style={{ transform: dir === "rtl" ? "scaleX(-1)" : undefined }} />
          </button>
          <h1 className="text-lg font-black text-zinc-100 flex-1">{t("profile")}</h1>
          <button onClick={signOut}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-black text-zinc-400 hover:text-red-400 text-sm font-semibold transition-colors">
            <LogOut className="w-4 h-4" />
            {t("logout")}
          </button>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-4 py-6 space-y-6">

        {/* ── Hero Section ── */}
        <section className="relative overflow-hidden rounded-2xl p-6 sm:p-8"
          style={{
            background: "linear-gradient(135deg, rgba(255,255,255,0.04) 0%, rgba(255,255,255,0.01) 100%)",
            border: "1px solid rgba(255,255,255,0.08)",
          }}
        >
          {/* Radial glow */}
          <div className="absolute inset-0 pointer-events-none"
            style={{ background: "radial-gradient(ellipse 60% 50% at 30% 20%, rgba(255,255,255,0.05) 0%, transparent 70%)" }}
          />
          <div className="absolute bottom-0 left-0 right-0 h-px" style={{ background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.08), transparent)" }} />

          <div className="relative flex items-start gap-5">
            {/* Avatar */}
            <div className="relative flex-shrink-0">
              <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full flex items-center justify-center text-3xl sm:text-4xl font-black text-white"
                style={{
                  background: "linear-gradient(135deg, #B8A9E8, #9B87E8, #7C6DD8)",
                  boxShadow: "0 0 32px rgba(184,169,232,0.25), inset 0 1px 0 rgba(255,255,255,0.15)",
                }}
              >
                {(profile?.display_name ?? user?.email ?? "?")[0].toUpperCase()}
              </div>
              <div className="absolute -bottom-0.5 -right-0.5 w-7 h-7 rounded-full flex items-center justify-center"
                style={{ background: "#0D0D0D", border: "2px solid rgba(184,169,232,0.2)" }}
              >
                <Camera className="w-3.5 h-3.5" style={{ color: "#B8A9E8" }} />
              </div>
            </div>

            {/* Name + info */}
            <div className="flex-1 min-w-0">
              <div className="text-xl sm:text-2xl font-black text-white leading-tight">
                {profile?.display_name || user?.email?.split("@")[0] || "—"}
              </div>
              <div className="flex items-center gap-1.5 text-zinc-500 text-sm mt-1">
                <Mail className="w-3.5 h-3.5" />
                <span className="truncate">{user?.email}</span>
              </div>
              <div className="flex items-center gap-3 mt-2">
                <div className="text-xs text-zinc-600">{t("memberSince")} {joined}</div>
                <div className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider"
                  style={{ background: "rgba(255,255,255,0.08)", color: "#B3B3B3", border: "1px solid rgba(255,255,255,0.1)" }}
                >
                  {getXPTitle(xp, lang)}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── Motivational Companion ── */}
        <section
          className="relative overflow-hidden rounded-2xl p-5"
          style={{
            background: "linear-gradient(135deg, rgba(184,169,232,0.06) 0%, rgba(184,169,232,0.02) 100%)",
            border: "1px solid rgba(184,169,232,0.15)",
          }}
        >
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl flex-shrink-0"
              style={{ background: "linear-gradient(135deg, rgba(184,169,232,0.15), rgba(184,169,232,0.05))", boxShadow: "0 0 20px rgba(184,169,232,0.15)" }}
            >
              🦊
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <Sparkles className="w-3.5 h-3.5" style={{ color: "#B8A9E8" }} />
                <span className="text-[11px] font-bold uppercase tracking-wider" style={{ color: "#B8A9E8" }}>
                  {lang === "ar" ? "رفيقك" : "Your Companion"}
                </span>
              </div>
              <p className="text-sm leading-relaxed" style={{ color: "rgba(255,255,255,0.6)" }}>
                {getCompanionMessage()}
              </p>
            </div>
          </div>
        </section>

        {/* ── Stats Grid ── */}
        <section className="rounded-2xl p-5"
          style={{
            background: "rgba(13,13,13,0.8)",
            border: "1px solid rgba(255,255,255,0.08)",
          }}
        >
          <div className="text-xs font-bold uppercase tracking-wider mb-4" style={{ color: "rgba(255,255,255,0.35)" }}>
            {t("yourProgress")}
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-5">
            {[
              { icon: Flame, value: stats.streak_days, label: t("streak") },
              { icon: Zap, value: xp.toLocaleString(), label: t("totalXP") },
              { icon: Trophy, value: badges.length, label: t("badges") },
            ].map((stat, i) => (
              <div
                key={i}
                className="relative group rounded-2xl p-4 text-center transition-all duration-300 hover:scale-105"
                style={{
                  background: "rgba(184,169,232,0.04)",
                  border: "1px solid rgba(184,169,232,0.1)",
                  boxShadow: "0 0 16px rgba(184,169,232,0.04)",
                }}
              >
                <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                  style={{ background: "radial-gradient(circle at center, rgba(184,169,232,0.1) 0%, transparent 70%)" }}
                />
                <div
                  className="relative w-10 h-10 mx-auto rounded-xl flex items-center justify-center mb-2"
                  style={{ background: "rgba(184,169,232,0.1)" }}
                >
                  <stat.icon className="w-5 h-5" style={{ color: "#D4CCF7" }} />
                </div>
                <div className="relative text-2xl font-black text-white">
                  {stat.value}
                </div>
                <div className="relative text-[10px] font-bold uppercase tracking-wider mt-0.5" style={{ color: "rgba(255,255,255,0.4)" }}>
                  {stat.label}
                </div>
              </div>
            ))}
          </div>

          {/* XP bar */}
          <div>
            <div className="flex justify-between text-xs mb-1.5">
              <span className="flex items-center gap-1.5" style={{ color: "rgba(255,255,255,0.5)" }}>
                <Target className="w-3.5 h-3.5" style={{ color: "#D4CCF7" }} />
                {getXPTitle(xp, lang)}
              </span>
              <span style={{ color: "rgba(255,255,255,0.3)" }}>{xp} / {nextXP} XP</span>
            </div>
            <div className="h-2.5 rounded-full overflow-hidden" style={{ background: "rgba(184,169,232,0.06)" }}>
              <div
                className="h-full rounded-full transition-all duration-700"
                style={{
                  width: `${Math.min(pct, 100)}%`,
                  background: "linear-gradient(90deg, #9B87E8, #D4CCF7)",
                  boxShadow: "0 0 12px rgba(184,169,232,0.3)",
                }}
              />
            </div>
          </div>
        </section>

        {/* ── Mastery Overview ── */}
        {mastery && (mastery.totalWords > 0 || mastery.totalSentences > 0) && (
          <section className="rounded-2xl p-5"
            style={{
              background: "rgba(13,13,13,0.8)",
              border: "1px solid rgba(255,255,255,0.08)",
            }}
          >
            <div className="flex items-center gap-2 mb-4">
              <TrendingUp className="w-4 h-4" style={{ color: "#D4CCF7" }} />
              <span className="text-xs font-bold uppercase tracking-wider" style={{ color: "rgba(255,255,255,0.35)" }}>
                {lang === "ar" ? "ملخص الإتقان" : "Mastery Overview"}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {/* Words mastered */}
              <div className="rounded-xl p-3.5" style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)" }}>
                <div className="text-xs mb-2" style={{ color: "rgba(255,255,255,0.4)" }}>
                  {lang === "ar" ? "الكلمات" : "Words"}
                </div>
                <div className="flex items-baseline gap-1.5">
                  <span className="text-xl font-black text-white">{mastery.stableWords.length}</span>
                  <span className="text-xs" style={{ color: "rgba(255,255,255,0.3)" }}>/ {mastery.totalWords}</span>
                </div>
                <div className="mt-2 h-1.5 rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.06)" }}>
                  <div className="h-full rounded-full" style={{
                    width: `${mastery.totalWords > 0 ? (mastery.stableWords.length / mastery.totalWords) * 100 : 0}%`,
                    background: "linear-gradient(90deg, #22c55e, #4ade80)",
                  }} />
                </div>
                <div className="text-[10px] mt-1.5 font-semibold" style={{ color: "#4ADE80" }}>
                  {mastery.weakWords.length > 0
                    ? `${mastery.weakWords.length} ${lang === "ar" ? "تحتاج مراجعة" : "need practice"}`
                    : (lang === "ar" ? "all mastered!" : "all mastered!")}
                </div>
              </div>

              {/* Sentences mastered */}
              <div className="rounded-xl p-3.5" style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)" }}>
                <div className="text-xs mb-2" style={{ color: "rgba(255,255,255,0.4)" }}>
                  {lang === "ar" ? "الجمل" : "Sentences"}
                </div>
                <div className="flex items-baseline gap-1.5">
                  <span className="text-xl font-black text-white">{mastery.stableSentences.length}</span>
                  <span className="text-xs" style={{ color: "rgba(255,255,255,0.3)" }}>/ {mastery.totalSentences}</span>
                </div>
                <div className="mt-2 h-1.5 rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.06)" }}>
                  <div className="h-full rounded-full" style={{
                    width: `${mastery.totalSentences > 0 ? (mastery.stableSentences.length / mastery.totalSentences) * 100 : 0}%`,
                    background: "linear-gradient(90deg, #38BDF8, #7DD3FC)",
                  }} />
                </div>
                <div className="text-[10px] mt-1.5 font-semibold" style={{ color: "#7DD3FC" }}>
                  {mastery.weakSentences.length > 0
                    ? `${mastery.weakSentences.length} ${lang === "ar" ? "تحتاج مراجعة" : "need practice"}`
                    : (lang === "ar" ? "all mastered!" : "all mastered!")}
                </div>
              </div>
            </div>
          </section>
        )}

        {/* ── Badges ── */}
        {badges.length > 0 && (
          <section className="rounded-2xl p-5"
            style={{
              background: "rgba(13,13,13,0.8)",
              border: "1px solid rgba(255,255,255,0.08)",
            }}
          >
            <div className="flex items-center justify-between mb-4">
              <div className="text-xs font-bold uppercase tracking-wider" style={{ color: "rgba(255,255,255,0.35)" }}>
                {t("badges")}
              </div>
              <span className="text-[11px] text-zinc-600">{badges.length} / {BADGE_DEFS.length}</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {badges.map((b) => {
                const def = BADGE_DEFS.find((d) => d.slug === b.slug);
                if (!def) return null;
                return (
                  <div key={b.slug} title={def.desc}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-full transition-all duration-200 hover:scale-105"
                    style={{
                      background: "rgba(255,255,255,0.06)",
                      border: "1px solid rgba(255,255,255,0.1)",
                      boxShadow: "0 0 12px rgba(255,255,255,0.04)",
                    }}
                  >
                    <span>{def.icon}</span>
                    <span className="text-xs font-semibold" style={{ color: "rgba(255,255,255,0.7)" }}>{def.label}</span>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* ── Preferences ── */}
        <section className="rounded-2xl p-5"
          style={{
            background: "rgba(13,13,13,0.8)",
            border: "1px solid rgba(255,255,255,0.08)",
          }}
        >
          <div className="text-xs font-bold uppercase tracking-wider mb-4" style={{ color: "rgba(255,255,255,0.35)" }}>
            {t("preferences")}
          </div>

          {/* Display name */}
          <div className="mb-4">
            <label className="text-xs font-bold uppercase tracking-wider mb-1.5 block" style={{ color: "rgba(255,255,255,0.4)" }}>
              {t("displayName")}
            </label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-600" />
              <input
                type="text" value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                placeholder="Your name"
                autoComplete="off" autoCorrect="off" autoCapitalize="off" spellCheck={false}
                maxLength={60}
                className="w-full rounded-xl py-3 pl-10 pr-4 text-zinc-100 placeholder-zinc-600 focus:outline-none transition-colors text-sm"
                style={{
                  background: "rgba(255,255,255,0.04)",
                  border: "1px solid rgba(255,255,255,0.08)",
                }}
                onFocus={(e) => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.2)"; }}
                onBlur={(e) => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)"; }}
              />
            </div>
          </div>

          {/* Target language */}
          <div className="mb-4">
            <label className="text-xs font-bold uppercase tracking-wider mb-1.5 flex items-center gap-1.5 block" style={{ color: "rgba(255,255,255,0.4)" }}>
              <Globe className="w-3.5 h-3.5" /> {t("learningLanguage")}
            </label>
            <div className="relative">
              <button
                onClick={() => { setShowLangDrop((s) => !s); setShowUiDrop(false); }}
                className="w-full flex items-center justify-between rounded-xl py-3 px-4 text-sm text-zinc-200 transition-colors"
                style={{
                  background: "rgba(255,255,255,0.04)",
                  border: "1px solid rgba(255,255,255,0.08)",
                }}
              >
                <span>{LANGUAGE_OPTIONS.find((l) => l.value === targetLang)?.flag} {(() => { const opt = LANGUAGE_OPTIONS.find((l) => l.value === targetLang); return opt ? (lang === "ar" ? opt.labelAr : opt.labelEn) : ""; })()}</span>
                <ChevronDown className={`w-4 h-4 text-zinc-500 transition-transform ${showLangDrop ? "rotate-180" : ""}`} />
              </button>
              {showLangDrop && (
                <div className="absolute top-full mt-1 w-full rounded-xl overflow-hidden z-20 shadow-xl"
                  style={{ background: "#0D0D0D", border: "1px solid rgba(255,255,255,0.12)" }}
                >
                  {LANGUAGE_OPTIONS.map((opt) => (
                    <button key={opt.value} onClick={() => { setTargetLang(opt.value as "french" | "arabic" | "german"); setShowLangDrop(false); }}
                      className={`w-full flex items-center gap-2 px-4 py-3 text-sm hover:bg-white/5 transition-colors ${targetLang === opt.value ? "text-red-400" : "text-zinc-300"}`}>
                      <span>{opt.flag}</span>
                      {lang === "ar" ? opt.labelAr : opt.labelEn}
                      {targetLang === opt.value && <Check className="w-4 h-4 ml-auto" />}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* UI language */}
          <div className="mb-2">
            <label className="text-xs font-bold uppercase tracking-wider mb-1.5 block" style={{ color: "rgba(255,255,255,0.4)" }}>
              {t("uiLanguage")}
            </label>
            <div className="relative">
              <button
                onClick={() => { setShowUiDrop((s) => !s); setShowLangDrop(false); }}
                className="w-full flex items-center justify-between rounded-xl py-3 px-4 text-sm text-zinc-200 transition-colors"
                style={{
                  background: "rgba(255,255,255,0.04)",
                  border: "1px solid rgba(255,255,255,0.08)",
                }}
              >
                <span>{UI_LANG_OPTIONS.find((l) => l.value === uiLang)?.label}</span>
                <ChevronDown className={`w-4 h-4 text-zinc-500 transition-transform ${showUiDrop ? "rotate-180" : ""}`} />
              </button>
              {showUiDrop && (
                <div className="absolute top-full mt-1 w-full rounded-xl overflow-hidden z-20 shadow-xl"
                  style={{ background: "#0D0D0D", border: "1px solid rgba(255,255,255,0.12)" }}
                >
                  {UI_LANG_OPTIONS.map((opt) => (
                    <button key={opt.value} onClick={() => { setUiLang(opt.value as "en" | "ar" | "pt" | "es" | "tr" | "ru" | "de"); setShowUiDrop(false); }}
                      className={`w-full flex items-center gap-2 px-4 py-3 text-sm hover:bg-white/5 transition-colors ${uiLang === opt.value ? "text-red-400" : "text-zinc-300"}`}>
                      {opt.label}
                      {uiLang === opt.value && <Check className="w-4 h-4 ml-auto" />}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </section>

        {/* ── Audio Settings ── */}
        <section className="rounded-2xl p-5"
          style={{
            background: "rgba(13,13,13,0.8)",
            border: "1px solid rgba(255,255,255,0.08)",
          }}
        >
          <div className="text-xs font-bold uppercase tracking-wider mb-4 flex items-center gap-2" style={{ color: "rgba(255,255,255,0.35)" }}>
            <Volume2 className="w-3.5 h-3.5" /> {t("audioSettings")}
          </div>

          <div>
            <div className="flex items-center gap-2 mb-1.5">
              <div className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${isCloudTtsAvailable() ? "bg-green-500/20 text-green-400" : "bg-zinc-700 text-zinc-400"}`}>
                {isCloudTtsAvailable() ? t("voiceCloud") : t("voiceLocal")}
              </div>
            </div>
            <p className="text-xs" style={{ color: "rgba(255,255,255,0.3)" }}>{t("elevenLabsKeyHint")}</p>
          </div>
        </section>

        {/* Save error */}
        {saveError && (
          <div className="mb-3 text-sm text-red-400 bg-red-400/10 border border-red-400/20 rounded-xl px-4 py-3 text-center">
            {saveError}
          </div>
        )}

        {/* Save button */}
        <button
          onClick={handleSave} disabled={saving}
          className="w-full py-3.5 rounded-xl bg-white text-black font-bold hover:bg-white/90 disabled:bg-zinc-800 disabled:text-zinc-600 transition-all duration-200 flex items-center justify-center gap-2 hover:shadow-lg hover:shadow-white/10"
        >
          {saving ? (
            <span className="w-5 h-5 border-2 border-black/30 border-t-black rounded-full animate-spin" />
          ) : saved ? (
            <><Check className="w-4 h-4" /> {t("saved")}</>
          ) : (
            t("save")
          )}
        </button>
      </main>
    </div>
  );
}
