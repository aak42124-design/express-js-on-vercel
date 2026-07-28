import { createClient } from "@supabase/supabase-js";

const url = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

if (!url || !anonKey) {
  throw new Error(
    "Missing Supabase environment variables. " +
    "Set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in your Netlify environment settings."
  );
}

export const supabase = createClient(url, anonKey, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
    detectSessionInUrl: true,
  },
});

// ── Auth helper ──────────────────────────────────────────────────────────────

/** Return the current authenticated user's ID, or throw if not signed in. */
async function getUserId(): Promise<string> {
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error("Not authenticated");
  return user.id;
}

export interface ProgressRow {
  id?: string;
  user_id?: string;
  section: number;
  level: string;
  stage: number;
  completed: boolean;
  score: number;
  updated_at?: string;
}

export interface VocabRow {
  id?: string;
  user_id?: string;
  word: string;
  level: string;
  box: number;
  due_at: string;
  times_correct: number;
  times_wrong: number;
  last_reviewed: string | null;
}

export interface WrongAnswerRow {
  id?: string;
  user_id?: string;
  section: number;
  level: string;
  stage: number;
  item_key: string;
  user_answer: string | null;
  correct_answer: string;
  created_at?: string;
}

export interface UserStats {
  id?: string;
  user_id?: string;
  xp: number;
  streak_days: number;
  last_activity_date: string | null;
  updated_at?: string;
}

export interface BadgeRow {
  id?: string;
  user_id?: string;
  slug: string;
  earned_at?: string;
}

// ── Progress ──────────────────────────────────────────────────────────────────

export async function saveProgress(
  section: number,
  level: string,
  stage: number,
  score: number,
  completed: boolean
): Promise<void> {
  const userId = await getUserId();
  console.log(
    `[saveProgress] section=${section} (type=${typeof section}) ` +
    `level="${level}" (type=${typeof level}, length=${level.length}) ` +
    `stage=${stage} (type=${typeof stage}) ` +
    `score=${score} completed=${completed} user=${userId}`
  );
  if (typeof level !== "string" || level.length === 0) {
    console.error("[saveProgress] PRE-FLIGHT FAIL: level is empty or not a string:", level);
  }
  if (typeof section !== "number" || section < 1 || section > 12) {
    console.error("[saveProgress] PRE-FLIGHT FAIL: section out of range 1-12:", section);
  }
  if (typeof stage !== "number" || stage < 1 || stage > 100) {
    console.error("[saveProgress] PRE-FLIGHT FAIL: stage out of range 1-100:", stage);
  }
  const { error } = await supabase.from("progress").upsert(
    { user_id: userId, section, level, stage, score, completed, updated_at: new Date().toISOString() },
    { onConflict: "user_id,section,level,stage" }
  );
  if (error) {
    console.error("[saveProgress] FAILED:", error.message, error);
    console.error("[saveProgress] FAILED detail:", JSON.stringify({ section, level, stage, score, completed }));
    throw new Error(`saveProgress failed: ${error.message}`);
  }
  console.log("[saveProgress] OK");
}

export async function loadProgress(): Promise<ProgressRow[]> {
  const userId = await getUserId();
  const { data, error } = await supabase.from("progress").select("*").eq("user_id", userId);
  if (error) { console.error("loadProgress:", error.message); return []; }
  return data ?? [];
}

export async function recordWrongAnswer(
  section: number, level: string, stage: number,
  itemKey: string, userAnswer: string, correctAnswer: string
): Promise<void> {
  const userId = await getUserId();
  const { error } = await supabase.from("wrong_answers").insert({
    user_id: userId, section, level, stage, item_key: itemKey,
    user_answer: userAnswer, correct_answer: correctAnswer,
  });
  if (error) console.error("recordWrongAnswer:", error.message);
}

export async function loadWrongAnswers(section: number, level: string): Promise<WrongAnswerRow[]> {
  const userId = await getUserId();
  const { data, error } = await supabase
    .from("wrong_answers").select("*").eq("user_id", userId).eq("section", section).eq("level", level);
  if (error) { console.error("loadWrongAnswers:", error.message); return []; }
  return data ?? [];
}

export async function loadAllWrongAnswers(): Promise<WrongAnswerRow[]> {
  const userId = await getUserId();
  const { data, error } = await supabase
    .from("wrong_answers").select("*").eq("user_id", userId).order("created_at", { ascending: false });
  if (error) { console.error("loadAllWrongAnswers:", error.message); return []; }
  return data ?? [];
}

// ── Error patterns ───────────────────────────────────────────────────────────

export interface ErrorPatternRow {
  id?: string;
  user_id?: string;
  pattern: string;
  count: number;
  last_seen: string;
}

export async function loadErrorPatterns(): Promise<ErrorPatternRow[]> {
  const userId = await getUserId();
  const { data, error } = await supabase
    .from("wrong_answer_patterns").select("*").eq("user_id", userId).order("count", { ascending: false });
  if (error) { console.error("loadErrorPatterns:", error.message); return []; }
  return data ?? [];
}

export async function upsertErrorPattern(pattern: string): Promise<void> {
  const userId = await getUserId();
  const { data: existing } = await supabase
    .from("wrong_answer_patterns").select("id, count").eq("user_id", userId).eq("pattern", pattern).maybeSingle();

  if (existing) {
    const { error } = await supabase
      .from("wrong_answer_patterns")
      .update({ count: existing.count + 1, last_seen: new Date().toISOString() })
      .eq("id", existing.id).eq("user_id", userId);
    if (error) console.error("upsertErrorPattern update:", error.message);
  } else {
    const { error } = await supabase.from("wrong_answer_patterns").insert({
      user_id: userId, pattern, count: 1, last_seen: new Date().toISOString(),
    });
    if (error) console.error("upsertErrorPattern insert:", error.message);
  }
}

// ── Answer timing log ────────────────────────────────────────────────────────

export interface AnswerLogRow {
  id?: string;
  user_id?: string;
  section: number;
  correct: boolean;
  response_ms: number;
  created_at: string;
}

export interface HourBucket {
  hour: number;
  total: number;
  correct: number;
  avgMs: number;
  accuracy: number;
}

export interface BestTimeAnalysis {
  buckets: HourBucket[];
  bestRange: { start: number; end: number } | null;
  overallAccuracy: number;
  totalAnswers: number;
}

export async function logAnswer(
  section: number,
  correct: boolean,
  responseMs: number,
): Promise<void> {
  const userId = await getUserId();
  const { error } = await supabase.from("answer_log").insert({
    user_id: userId,
    section,
    correct,
    response_ms: Math.round(responseMs),
  });
  if (error) console.error("logAnswer:", error.message);
}

export async function getBestTimeAnalysis(): Promise<BestTimeAnalysis> {
  const userId = await getUserId();
  const { data, error } = await supabase
    .from("answer_log")
    .select("section, correct, response_ms, created_at")
    .eq("user_id", userId)
    .order("created_at", { ascending: false })
    .limit(500);

  if (error || !data || data.length === 0) {
    return { buckets: [], bestRange: null, overallAccuracy: 0, totalAnswers: 0 };
  }

  const bucketMap = new Map<number, { total: number; correct: number; totalMs: number }>();
  for (let h = 0; h < 24; h++) bucketMap.set(h, { total: 0, correct: 0, totalMs: 0 });

  for (const row of data) {
    const hour = new Date(row.created_at).getHours();
    const bucket = bucketMap.get(hour)!;
    bucket.total += 1;
    if (row.correct) bucket.correct += 1;
    bucket.totalMs += row.response_ms;
  }

  const buckets: HourBucket[] = [];
  let totalCorrect = 0;
  let totalAll = 0;

  for (let h = 0; h < 24; h++) {
    const b = bucketMap.get(h)!;
    const accuracy = b.total >= 3 ? (b.correct / b.total) * 100 : 0;
    const avgMs = b.total >= 3 ? b.totalMs / b.total : Infinity;
    buckets.push({ hour: h, total: b.total, correct: b.correct, avgMs, accuracy });
    totalCorrect += b.correct;
    totalAll += b.total;
  }

  const overallAccuracy = totalAll > 0 ? (totalCorrect / totalAll) * 100 : 0;

  let bestScore = -1;
  let bestStart = -1;

  for (let h = 0; h < 24; h++) {
    const b1 = buckets[h];
    const b2 = buckets[(h + 1) % 24];
    const combined = b1.total + b2.total;
    if (combined < 3) continue;

    const combinedCorrect = b1.correct + b2.correct;
    const combinedMs = (b1.avgMs === Infinity ? 10000 : b1.avgMs) * b1.total
                     + (b2.avgMs === Infinity ? 10000 : b2.avgMs) * b2.total;
    const avgMs = combinedMs / combined;
    const accuracy = (combinedCorrect / combined) * 100;

    const speedScore = Math.max(0, 100 - (avgMs / 200));
    const score = accuracy * 0.6 + speedScore * 0.4;

    if (score > bestScore) {
      bestScore = score;
      bestStart = h;
    }
  }

  const bestRange = bestStart >= 0
    ? { start: bestStart, end: (bestStart + 1) % 24 }
    : null;

  return { buckets, bestRange, overallAccuracy, totalAnswers: totalAll };
}

// ── Mastery report ────────────────────────────────────────────────────────────

export interface MasteryItem {
  text: string;
  kind: "word" | "sentence";
  level: string;
  accuracy: number;
  attempts: number;
  status: "stable" | "weak";
}

export interface MasteryStats {
  stableWords: MasteryItem[];
  weakWords: MasteryItem[];
  stableSentences: MasteryItem[];
  weakSentences: MasteryItem[];
  totalWords: number;
  totalSentences: number;
  stableCount: number;
  weakCount: number;
}

export async function getMasteryStats(): Promise<MasteryStats> {
  const userId = await getUserId();

  const [vocabResult, sentenceResult] = await Promise.all([
    supabase.from("vocab_items")
      .select("word, level, times_correct, times_wrong")
      .eq("user_id", userId),
    supabase.from("sentence_reviews")
      .select("sentence, level, times_correct, times_wrong")
      .eq("user_id", userId),
  ]);

  const classify = (
    rows: { word?: string; sentence?: string; level: string; times_correct: number; times_wrong: number }[],
    kind: "word" | "sentence",
  ): MasteryItem[] =>
    rows
      .filter((r) => (r.times_correct + r.times_wrong) > 0)
      .map((r) => {
        const attempts = r.times_correct + r.times_wrong;
        const accuracy = (r.times_correct / attempts) * 100;
        const text = kind === "word" ? r.word! : r.sentence!;
        return {
          text,
          kind,
          level: r.level,
          accuracy: Math.round(accuracy * 10) / 10,
          attempts,
          status: (accuracy >= 85 && attempts >= 3 ? "stable" : "weak") as "stable" | "weak",
        };
      });

  const allWords = classify(vocabResult.data ?? [], "word");
  const allSentences = classify(sentenceResult.data ?? [], "sentence");

  const stableWords = allWords.filter((i) => i.status === "stable");
  const weakWords = allWords.filter((i) => i.status === "weak");
  const stableSentences = allSentences.filter((i) => i.status === "stable");
  const weakSentences = allSentences.filter((i) => i.status === "weak");

  return {
    stableWords,
    weakWords,
    stableSentences,
    weakSentences,
    totalWords: allWords.length,
    totalSentences: allSentences.length,
    stableCount: stableWords.length + stableSentences.length,
    weakCount: weakWords.length + weakSentences.length,
  };
}

const XP_PER_CORRECT = 10;
const XP_PERFECT_BONUS = 50;

export async function loadStats(): Promise<UserStats> {
  const userId = await getUserId();
  const { data } = await supabase.from("user_stats").select("*").eq("user_id", userId).maybeSingle();
  const def = { xp: 0, streak_days: 0, last_activity_date: null };
  if (!data) return def;
  return {
    ...def,
    xp: data.xp ?? 0,
    streak_days: data.streak_days ?? 0,
    last_activity_date: data.last_activity_date ?? null,
  };
}

export async function addXP(correct: number, total: number): Promise<{ xpGained: number; newXP: number; newStreak: number }> {
  const userId = await getUserId();
  const stats = await loadStats();
  const perfect = correct === total;
  const xpGained = correct * XP_PER_CORRECT + (perfect ? XP_PERFECT_BONUS : 0);

  const today = new Date().toISOString().slice(0, 10);
  const lastDate = stats.last_activity_date;
  let streak = stats.streak_days;
  if (lastDate === null) {
    streak = 1;
  } else {
    const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
    if (lastDate === today) {
    } else if (lastDate === yesterday) {
      streak += 1;
    } else {
      streak = 1;
    }
  }

  const newXP = stats.xp + xpGained;
  const row = { user_id: userId, xp: newXP, streak_days: streak, last_activity_date: today, updated_at: new Date().toISOString() };

  const { error } = await supabase
    .from("user_stats")
    .upsert(row, { onConflict: "user_id" });
  if (error) console.error("addXP upsert:", error.message);

  return { xpGained, newXP, newStreak: streak };
}

// ── Badges ────────────────────────────────────────────────────────────────────

export const BADGE_DEFS: { slug: string; label: string; desc: string; icon: string }[] = [
  { slug: "first_stage",    label: "First Step",      desc: "Complete your first stage",            icon: "🎯" },
  { slug: "streak_3",       label: "On a Roll",        desc: "3-day streak",                         icon: "🔥" },
  { slug: "streak_7",       label: "Week Warrior",     desc: "7-day streak",                         icon: "⚡" },
  { slug: "perfect_stage",  label: "Perfectionist",   desc: "Score 20/20 on a stage",               icon: "💎" },
  { slug: "xp_100",         label: "Century",          desc: "Earn 100 XP",                          icon: "💯" },
  { slug: "xp_500",         label: "High Achiever",   desc: "Earn 500 XP",                          icon: "🏆" },
  { slug: "xp_1000",        label: "Master",           desc: "Earn 1000 XP",                         icon: "👑" },
  { slug: "all_a1",         label: "A1 Complete",      desc: "Finish all A1 stages in any section",  icon: "🌟" },
];

export async function loadBadges(): Promise<BadgeRow[]> {
  const userId = await getUserId();
  const { data, error } = await supabase.from("badges").select("*").eq("user_id", userId);
  if (error) { console.error("loadBadges:", error.message); return []; }
  return data ?? [];
}

export async function awardBadge(slug: string): Promise<boolean> {
  const userId = await getUserId();
  const { data: existing } = await supabase
    .from("badges").select("id").eq("user_id", userId).eq("slug", slug).maybeSingle();
  if (existing) return false;
  const { error } = await supabase.from("badges").insert({ user_id: userId, slug });
  if (error) { console.error("awardBadge:", error.message); return false; }
  return true;
}

export async function checkAndAwardBadges(
  progress: ProgressRow[],
  _stats: UserStats,
  newXP: number,
  newStreak: number,
  justCompleted: { score: number; total: number }
): Promise<BadgeRow[]> {
  const earned: BadgeRow[] = [];
  const existing = (await loadBadges()).map((b) => b.slug);

  const maybeAward = async (slug: string) => {
    if (!existing.includes(slug)) {
      const ok = await awardBadge(slug);
      if (ok) earned.push({ slug });
    }
  };

  const completed = progress.filter((p) => p.completed);
  if (completed.length >= 1) await maybeAward("first_stage");
  if (justCompleted.score === justCompleted.total) await maybeAward("perfect_stage");
  if (newStreak >= 3) await maybeAward("streak_3");
  if (newStreak >= 7) await maybeAward("streak_7");
  if (newXP >= 100)  await maybeAward("xp_100");
  if (newXP >= 500)  await maybeAward("xp_500");
  if (newXP >= 1000) await maybeAward("xp_1000");

  const a1Done = progress.filter((p) => p.level === "A1" && p.completed).length;
  if (a1Done >= 100) await maybeAward("all_a1");

  return earned;
}

// ── Spaced repetition ─────────────────────────────────────────────────────────

const BOX_INTERVALS_HOURS = [0, 8, 24, 72, 168, 336, 720];

export interface SentenceReviewRow {
  id?: string;
  user_id?: string;
  sentence: string;
  level: string;
  streak: number;
  due_at: string;
  times_correct: number;
  times_wrong: number;
  last_reviewed: string | null;
}

export interface DueItem {
  kind: "word" | "sentence";
  text: string;
  level: string;
  due_at: string;
  streak: number;
}

export async function upsertVocab(word: string, level: string, correct: boolean): Promise<void> {
  const userId = await getUserId();
  const { data: existing } = await supabase
    .from("vocab_items").select("*").eq("user_id", userId).eq("word", word).eq("level", level).maybeSingle();

  let box = existing?.box ?? 1;
  let timesCorrect = existing?.times_correct ?? 0;
  let timesWrong = existing?.times_wrong ?? 0;
  if (correct) { box = Math.min(box + 1, 7); timesCorrect += 1; }
  else         { box = 1;                     timesWrong += 1; }

  const dueAt = new Date(Date.now() + BOX_INTERVALS_HOURS[box - 1] * 3600000).toISOString();
  const { error } = await supabase.from("vocab_items").upsert(
    { user_id: userId, word, level, box, due_at: dueAt, times_correct: timesCorrect,
      times_wrong: timesWrong, last_reviewed: new Date().toISOString() },
    { onConflict: "user_id,word,level" }
  );
  if (error) console.error("upsertVocab:", error.message);
}

export async function loadDueVocab(level: string): Promise<VocabRow[]> {
  const userId = await getUserId();
  const { data, error } = await supabase
    .from("vocab_items").select("*").eq("user_id", userId).eq("level", level)
    .lte("due_at", new Date().toISOString());
  if (error) { console.error("loadDueVocab:", error.message); return []; }
  return data ?? [];
}

export async function loadAllVocab(level: string): Promise<VocabRow[]> {
  const userId = await getUserId();
  const { data, error } = await supabase.from("vocab_items").select("*").eq("user_id", userId).eq("level", level);
  if (error) { console.error("loadAllVocab:", error.message); return []; }
  return data ?? [];
}

// ── Sentence reviews ─────────────────────────────────────────────────────────

export async function upsertSentenceReview(sentence: string, level: string, correct: boolean): Promise<void> {
  const userId = await getUserId();
  const { data: existing } = await supabase
    .from("sentence_reviews").select("*").eq("user_id", userId).eq("sentence", sentence).eq("level", level).maybeSingle();

  let streak = existing?.streak ?? 0;
  let timesCorrect = existing?.times_correct ?? 0;
  let timesWrong = existing?.times_wrong ?? 0;
  if (correct) { streak += 1; timesCorrect += 1; }
  else         { streak = 0;  timesWrong += 1; }

  const boxLevel = Math.min(streak, 6);
  const dueAt = new Date(Date.now() + BOX_INTERVALS_HOURS[boxLevel] * 3600000).toISOString();
  const { error } = await supabase.from("sentence_reviews").upsert(
    { user_id: userId, sentence, level, streak, due_at: dueAt, times_correct: timesCorrect,
      times_wrong: timesWrong, last_reviewed: new Date().toISOString() },
    { onConflict: "user_id,sentence,level" }
  );
  if (error) console.error("upsertSentenceReview:", error.message);
}

export async function loadDueSentences(level: string): Promise<SentenceReviewRow[]> {
  const userId = await getUserId();
  const { data, error } = await supabase
    .from("sentence_reviews").select("*").eq("user_id", userId).eq("level", level)
    .lte("due_at", new Date().toISOString());
  if (error) { console.error("loadDueSentences:", error.message); return []; }
  return data ?? [];
}

export async function loadAllSentenceReviews(level: string): Promise<SentenceReviewRow[]> {
  const userId = await getUserId();
  const { data, error } = await supabase
    .from("sentence_reviews").select("*").eq("user_id", userId).eq("level", level);
  if (error) { console.error("loadAllSentenceReviews:", error.message); return []; }
  return data ?? [];
}

// ── Unified due items (for Review tab) ───────────────────────────────────────

export async function loadAllDueItems(): Promise<DueItem[]> {
  const userId = await getUserId();
  const now = new Date().toISOString();

  const [vocabResult, sentenceResult] = await Promise.all([
    supabase.from("vocab_items").select("word, level, due_at, box").eq("user_id", userId).lte("due_at", now),
    supabase.from("sentence_reviews").select("sentence, level, due_at, streak").eq("user_id", userId).lte("due_at", now),
  ]);

  const words: DueItem[] = (vocabResult.data ?? []).map((r) => ({
    kind: "word" as const, text: r.word, level: r.level, due_at: r.due_at, streak: r.box - 1,
  }));
  const sentences: DueItem[] = (sentenceResult.data ?? []).map((r) => ({
    kind: "sentence" as const, text: r.sentence, level: r.level, due_at: r.due_at, streak: r.streak,
  }));

  return [...words, ...sentences];
}

export async function countAllDueItems(): Promise<number> {
  const userId = await getUserId();
  const now = new Date().toISOString();

  const [vocabCount, sentenceCount] = await Promise.all([
    supabase.from("vocab_items").select("id", { count: "exact", head: true }).eq("user_id", userId).lte("due_at", now),
    supabase.from("sentence_reviews").select("id", { count: "exact", head: true }).eq("user_id", userId).lte("due_at", now),
  ]);

  return (vocabCount.count ?? 0) + (sentenceCount.count ?? 0);
}

// ── User profile helpers ────────────────────────────────────────────────────

export interface UserProfilePublic {
  id: string;
  username: string | null;
  display_name: string | null;
  avatar_url: string | null;
}

/** Search users by username prefix */
export async function searchUsers(query: string): Promise<UserProfilePublic[]> {
  const trimmed = query.trim().toLowerCase();
  if (trimmed.length < 2) return [];

  // Escape SQL wildcards (% and _) in the search term so they're treated
  // as literal characters, not pattern matchers.
  const escaped = trimmed.replace(/[%_]/g, (ch) => `\\${ch}`);

  const { data, error } = await supabase
    .from("user_profiles")
    .select("id, username, display_name, avatar_url")
    .ilike("username", `%${escaped}%`)
    .neq("id", (await supabase.auth.getUser()).data.user?.id ?? "")
    .limit(10);

  if (error) { console.error("searchUsers:", error.message); return []; }
  return (data ?? []).filter((u: { username: string | null }) => u.username != null);
}

/** Set or update username for current user */
export async function setUsername(username: string): Promise<boolean> {
  const userId = await getUserId();
  const clean = username.toLowerCase().trim();
  if (clean.length < 3 || clean.length > 20) return false;
  if (!/^[a-z0-9_]+$/.test(clean)) return false;

  const { error } = await supabase
    .from("user_profiles")
    .update({ username: clean, updated_at: new Date().toISOString() })
    .eq("id", userId);

  if (error) {
    console.error("setUsername:", error.message);
    return false;
  }
  return true;
}

/** Get current user's username */
export async function getUsername(): Promise<string | null> {
  const userId = await getUserId();
  const { data } = await supabase
    .from("user_profiles")
    .select("username")
    .eq("id", userId)
    .maybeSingle();
  return data?.username ?? null;
}

// ── Custom sentences (My Lessons) ───────────────────────────────────────────

export interface CustomSentence {
  id: string;
  user_id: string;
  sentence: string;
  source_text: string;
  source_lang: "en" | "ar";
  target_lang: "french" | "arabic" | "german";
  created_at: string;
}

export async function loadCustomSentences(targetLang?: string): Promise<CustomSentence[]> {
  try {
    const userId = await getUserId();
    let query = supabase
      .from("custom_sentences")
      .select("*")
      .eq("user_id", userId);
    if (targetLang) {
      query = query.eq("target_lang", targetLang);
    }
    const { data, error } = await query.order("created_at", { ascending: false });
    if (error) { console.error("loadCustomSentences:", error.message); return []; }
    return data ?? [];
  } catch (e: any) {
    console.error("loadCustomSentences:", e.message);
    return [];
  }
}

export async function addCustomSentence(
  sentence: string,
  sourceText: string,
  sourceLang: "en" | "ar",
  targetLang: "french" | "arabic" | "german" | "spanish",
): Promise<string | null> {
  try {
    const userId = await getUserId();
    const trimmedSentence = sentence.trim();
    const trimmedSource = sourceText.trim();
    if (!trimmedSentence || !trimmedSource) return "Sentence and source text cannot be empty.";
    const { error } = await supabase
      .from("custom_sentences")
      .insert({
        user_id: userId,
        sentence: trimmedSentence,
        source_text: trimmedSource,
        source_lang: sourceLang,
        target_lang: targetLang,
      });
    if (error) { console.error("addCustomSentence:", error.message, error); return error.message; }
    return null;
  } catch (e: any) {
    const msg = e?.message ?? "Unknown error";
    console.error("addCustomSentence:", msg);
    return msg;
  }
}

export async function updateCustomSentence(
  id: string,
  sentence: string,
  sourceText: string,
  sourceLang: "en" | "ar",
  targetLang: "french" | "arabic" | "german" | "spanish",
): Promise<string | null> {
  try {
    const userId = await getUserId();
    const trimmedSentence = sentence.trim();
    const trimmedSource = sourceText.trim();
    if (!trimmedSentence || !trimmedSource) return "Sentence and source text cannot be empty.";
    const { error } = await supabase
      .from("custom_sentences")
      .update({
        sentence: trimmedSentence,
        source_text: trimmedSource,
        source_lang: sourceLang,
        target_lang: targetLang,
      })
      .eq("id", id)
      .eq("user_id", userId);
    if (error) { console.error("updateCustomSentence:", error.message, error); return error.message; }
    return null;
  } catch (e: any) {
    const msg = e?.message ?? "Unknown error";
    console.error("updateCustomSentence:", msg);
    return msg;
  }
}

export async function deleteCustomSentence(id: string): Promise<string | null> {
  try {
    const userId = await getUserId();
    const { error } = await supabase
      .from("custom_sentences")
      .delete()
      .eq("id", id)
      .eq("user_id", userId);
    if (error) { console.error("deleteCustomSentence:", error.message, error); return error.message; }
    return null;
  } catch (e: any) {
    const msg = e?.message ?? "Unknown error";
    console.error("deleteCustomSentence:", msg);
    return msg;
  }
}
