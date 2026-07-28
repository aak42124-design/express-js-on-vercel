/*
# Add authentication support, user profiles, and per-user data isolation

## Summary
This migration upgrades the existing single-tenant learning schema to a
fully multi-user, auth-scoped schema using Supabase Auth (auth.users).

## New Tables
1. `user_profiles` — stores each user's display name, avatar URL,
   selected target language (what they are learning: 'french' | 'arabic'),
   and selected UI language ('en' | 'ar').

## Modified Tables
All existing tables (`progress`, `user_stats`, `vocab_items`,
`wrong_answers`, `badges`) gain a `user_id` column defaulting to
`auth.uid()` so every row is automatically owned by the authenticated user.
Unique constraints are updated to be user-scoped.

## Security Changes
- RLS is re-enabled on all tables.
- All policies are replaced with per-user authenticated-only policies.
- Each user can only read/write/delete their own rows.

## Important Notes
1. Existing rows will have NULL user_id and will become invisible to
   authenticated users — this is correct behaviour for a fresh multi-user
   deployment since there was no auth before.
2. The `DEFAULT auth.uid()` on user_id means the frontend never needs to
   pass user_id explicitly in inserts.
3. user_profiles.id is the auth.users.id UUID (not a separate key).
*/

-- ── user_profiles ──────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS user_profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  display_name text,
  avatar_url text,
  target_language text NOT NULL DEFAULT 'french' CHECK (target_language IN ('french','arabic')),
  ui_language text NOT NULL DEFAULT 'en' CHECK (ui_language IN ('en','ar')),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE user_profiles ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "select_own_profile" ON user_profiles;
CREATE POLICY "select_own_profile" ON user_profiles FOR SELECT
  TO authenticated USING (auth.uid() = id);

DROP POLICY IF EXISTS "insert_own_profile" ON user_profiles;
CREATE POLICY "insert_own_profile" ON user_profiles FOR INSERT
  TO authenticated WITH CHECK (auth.uid() = id);

DROP POLICY IF EXISTS "update_own_profile" ON user_profiles;
CREATE POLICY "update_own_profile" ON user_profiles FOR UPDATE
  TO authenticated USING (auth.uid() = id) WITH CHECK (auth.uid() = id);

DROP POLICY IF EXISTS "delete_own_profile" ON user_profiles;
CREATE POLICY "delete_own_profile" ON user_profiles FOR DELETE
  TO authenticated USING (auth.uid() = id);

-- ── progress: add user_id ──────────────────────────────────────────────────
DO $$ BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'progress' AND column_name = 'user_id'
  ) THEN
    ALTER TABLE progress ADD COLUMN user_id uuid DEFAULT auth.uid() REFERENCES auth.users(id) ON DELETE CASCADE;
  END IF;
END $$;

ALTER TABLE progress ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "select_own_progress" ON progress;
CREATE POLICY "select_own_progress" ON progress FOR SELECT
  TO authenticated USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "insert_own_progress" ON progress;
CREATE POLICY "insert_own_progress" ON progress FOR INSERT
  TO authenticated WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "update_own_progress" ON progress;
CREATE POLICY "update_own_progress" ON progress FOR UPDATE
  TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "delete_own_progress" ON progress;
CREATE POLICY "delete_own_progress" ON progress FOR DELETE
  TO authenticated USING (auth.uid() = user_id);

-- Drop old unique constraint and add user-scoped one
ALTER TABLE progress DROP CONSTRAINT IF EXISTS progress_section_level_stage_key;
DO $$ BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_constraint
    WHERE conname = 'progress_user_section_level_stage_key'
  ) THEN
    ALTER TABLE progress ADD CONSTRAINT progress_user_section_level_stage_key
      UNIQUE (user_id, section, level, stage);
  END IF;
END $$;

-- ── user_stats: add user_id ────────────────────────────────────────────────
DO $$ BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'user_stats' AND column_name = 'user_id'
  ) THEN
    ALTER TABLE user_stats ADD COLUMN user_id uuid DEFAULT auth.uid() REFERENCES auth.users(id) ON DELETE CASCADE;
  END IF;
END $$;

ALTER TABLE user_stats ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "select_own_stats" ON user_stats;
CREATE POLICY "select_own_stats" ON user_stats FOR SELECT
  TO authenticated USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "insert_own_stats" ON user_stats;
CREATE POLICY "insert_own_stats" ON user_stats FOR INSERT
  TO authenticated WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "update_own_stats" ON user_stats;
CREATE POLICY "update_own_stats" ON user_stats FOR UPDATE
  TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "delete_own_stats" ON user_stats;
CREATE POLICY "delete_own_stats" ON user_stats FOR DELETE
  TO authenticated USING (auth.uid() = user_id);

-- ── vocab_items: add user_id ───────────────────────────────────────────────
DO $$ BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'vocab_items' AND column_name = 'user_id'
  ) THEN
    ALTER TABLE vocab_items ADD COLUMN user_id uuid DEFAULT auth.uid() REFERENCES auth.users(id) ON DELETE CASCADE;
  END IF;
END $$;

ALTER TABLE vocab_items ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "select_own_vocab" ON vocab_items;
CREATE POLICY "select_own_vocab" ON vocab_items FOR SELECT
  TO authenticated USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "insert_own_vocab" ON vocab_items;
CREATE POLICY "insert_own_vocab" ON vocab_items FOR INSERT
  TO authenticated WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "update_own_vocab" ON vocab_items;
CREATE POLICY "update_own_vocab" ON vocab_items FOR UPDATE
  TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "delete_own_vocab" ON vocab_items;
CREATE POLICY "delete_own_vocab" ON vocab_items FOR DELETE
  TO authenticated USING (auth.uid() = user_id);

ALTER TABLE vocab_items DROP CONSTRAINT IF EXISTS vocab_items_word_level_key;
DO $$ BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_constraint
    WHERE conname = 'vocab_items_user_word_level_key'
  ) THEN
    ALTER TABLE vocab_items ADD CONSTRAINT vocab_items_user_word_level_key
      UNIQUE (user_id, word, level);
  END IF;
END $$;

-- ── wrong_answers: add user_id ─────────────────────────────────────────────
DO $$ BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'wrong_answers' AND column_name = 'user_id'
  ) THEN
    ALTER TABLE wrong_answers ADD COLUMN user_id uuid DEFAULT auth.uid() REFERENCES auth.users(id) ON DELETE CASCADE;
  END IF;
END $$;

ALTER TABLE wrong_answers ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "select_own_wrong" ON wrong_answers;
CREATE POLICY "select_own_wrong" ON wrong_answers FOR SELECT
  TO authenticated USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "insert_own_wrong" ON wrong_answers;
CREATE POLICY "insert_own_wrong" ON wrong_answers FOR INSERT
  TO authenticated WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "update_own_wrong" ON wrong_answers;
CREATE POLICY "update_own_wrong" ON wrong_answers FOR UPDATE
  TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "delete_own_wrong" ON wrong_answers;
CREATE POLICY "delete_own_wrong" ON wrong_answers FOR DELETE
  TO authenticated USING (auth.uid() = user_id);

-- ── badges: add user_id ────────────────────────────────────────────────────
DO $$ BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'badges' AND column_name = 'user_id'
  ) THEN
    ALTER TABLE badges ADD COLUMN user_id uuid DEFAULT auth.uid() REFERENCES auth.users(id) ON DELETE CASCADE;
  END IF;
END $$;

ALTER TABLE badges ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "select_own_badges" ON badges;
CREATE POLICY "select_own_badges" ON badges FOR SELECT
  TO authenticated USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "insert_own_badges" ON badges;
CREATE POLICY "insert_own_badges" ON badges FOR INSERT
  TO authenticated WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "update_own_badges" ON badges;
CREATE POLICY "update_own_badges" ON badges FOR UPDATE
  TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "delete_own_badges" ON badges;
CREATE POLICY "delete_own_badges" ON badges FOR DELETE
  TO authenticated USING (auth.uid() = user_id);

ALTER TABLE badges DROP CONSTRAINT IF EXISTS badges_slug_key;
DO $$ BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_constraint WHERE conname = 'badges_user_slug_key'
  ) THEN
    ALTER TABLE badges ADD CONSTRAINT badges_user_slug_key UNIQUE (user_id, slug);
  END IF;
END $$;
