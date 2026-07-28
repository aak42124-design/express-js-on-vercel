/*
# French Learning Program — Progress Tracking Schema

## Overview
Single-tenant (no auth) schema to track a learner's progress across 5 sections,
4 levels (A1–B2), 100 stages per level, and 20 questions per stage. Stores
spaced-repetition state for vocabulary and records of incorrectly answered items
so they can be repeated more often.

## New Tables

### progress
- `id` (uuid, pk)
- `section` (int 1–5) — which of the 5 learning sections
- `level` (text) — one of 'A1','A2','B1','B2'
- `stage` (int 1–100)
- `completed` (bool) — whether the stage was finished
- `score` (int) — number correct out of 20
- `updated_at` (timestamptz)
- Unique on (section, level, stage)

### vocab_items
- `id` (uuid, pk)
- `word` (text) — the French word
- `level` (text)
- `box` (int) — Leitner box number (1 = new, higher = more confident)
- `due_at` (timestamptz) — when the word should next be reviewed
- `times_correct` (int)
- `times_wrong` (int)
- `last_reviewed` (timestamptz)
- Unique on (word, level)

### wrong_answers
- `id` (uuid, pk)
- `section` (int)
- `level` (text)
- `stage` (int)
- `item_key` (text) — a stable key identifying the question (word/sentence)
- `user_answer` (text)
- `correct_answer` (text)
- `created_at` (timestamptz)

## Security
- RLS enabled on all tables.
- Single-tenant no-auth app: anon + authenticated full CRUD (data is intentionally shared).
*/

CREATE TABLE IF NOT EXISTS progress (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  section int NOT NULL CHECK (section BETWEEN 1 AND 5),
  level text NOT NULL CHECK (level IN ('A1','A2','B1','B2')),
  stage int NOT NULL CHECK (stage BETWEEN 1 AND 100),
  completed boolean NOT NULL DEFAULT false,
  score int NOT NULL DEFAULT 0,
  updated_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (section, level, stage)
);

ALTER TABLE progress ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "anon_select_progress" ON progress;
CREATE POLICY "anon_select_progress" ON progress FOR SELECT
  TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "anon_insert_progress" ON progress;
CREATE POLICY "anon_insert_progress" ON progress FOR INSERT
  TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "anon_update_progress" ON progress;
CREATE POLICY "anon_update_progress" ON progress FOR UPDATE
  TO anon, authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "anon_delete_progress" ON progress;
CREATE POLICY "anon_delete_progress" ON progress FOR DELETE
  TO anon, authenticated USING (true);


CREATE TABLE IF NOT EXISTS vocab_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  word text NOT NULL,
  level text NOT NULL CHECK (level IN ('A1','A2','B1','B2')),
  box int NOT NULL DEFAULT 1 CHECK (box BETWEEN 1 AND 7),
  due_at timestamptz NOT NULL DEFAULT now(),
  times_correct int NOT NULL DEFAULT 0,
  times_wrong int NOT NULL DEFAULT 0,
  last_reviewed timestamptz,
  UNIQUE (word, level)
);

ALTER TABLE vocab_items ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "anon_select_vocab" ON vocab_items;
CREATE POLICY "anon_select_vocab" ON vocab_items FOR SELECT
  TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "anon_insert_vocab" ON vocab_items;
CREATE POLICY "anon_insert_vocab" ON vocab_items FOR INSERT
  TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "anon_update_vocab" ON vocab_items;
CREATE POLICY "anon_update_vocab" ON vocab_items FOR UPDATE
  TO anon, authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "anon_delete_vocab" ON vocab_items;
CREATE POLICY "anon_delete_vocab" ON vocab_items FOR DELETE
  TO anon, authenticated USING (true);


CREATE TABLE IF NOT EXISTS wrong_answers (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  section int NOT NULL,
  level text NOT NULL,
  stage int NOT NULL,
  item_key text NOT NULL,
  user_answer text,
  correct_answer text,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE wrong_answers ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "anon_select_wrong" ON wrong_answers;
CREATE POLICY "anon_select_wrong" ON wrong_answers FOR SELECT
  TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "anon_insert_wrong" ON wrong_answers;
CREATE POLICY "anon_insert_wrong" ON wrong_answers FOR INSERT
  TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "anon_delete_wrong" ON wrong_answers;
CREATE POLICY "anon_delete_wrong" ON wrong_answers FOR DELETE
  TO anon, authenticated USING (true);

CREATE INDEX IF NOT EXISTS idx_progress_lookup ON progress (section, level, stage);
CREATE INDEX IF NOT EXISTS idx_vocab_due ON vocab_items (due_at);
CREATE INDEX IF NOT EXISTS idx_wrong_lookup ON wrong_answers (section, level, stage);