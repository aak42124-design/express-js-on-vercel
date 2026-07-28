/*
  Create the custom_sentences table in one shot.
  Run this in the Supabase SQL Editor if the table doesn't exist yet:
    https://supabase.com/dashboard/project/_/sql/new
*/

-- 1. Table
CREATE TABLE IF NOT EXISTS custom_sentences (
  id         uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id    uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  sentence   text NOT NULL,
  source_text text NOT NULL,
  source_lang text NOT NULL DEFAULT 'en',
  target_lang text NOT NULL DEFAULT 'french',
  created_at timestamptz NOT NULL DEFAULT now()
);

-- 2. Check constraints
ALTER TABLE custom_sentences
  DROP CONSTRAINT IF EXISTS custom_sentences_source_lang_check;
ALTER TABLE custom_sentences
  ADD CONSTRAINT custom_sentences_source_lang_check CHECK (source_lang IN ('en', 'ar'));

ALTER TABLE custom_sentences
  DROP CONSTRAINT IF EXISTS custom_sentences_target_lang_check;
ALTER TABLE custom_sentences
  ADD CONSTRAINT custom_sentences_target_lang_check CHECK (target_lang IN ('french', 'arabic', 'german'));

-- 3. Row-Level Security
ALTER TABLE custom_sentences ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "select_own_sentences"  ON custom_sentences;
CREATE POLICY "select_own_sentences" ON custom_sentences FOR SELECT
  TO authenticated USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "insert_own_sentences"  ON custom_sentences;
CREATE POLICY "insert_own_sentences" ON custom_sentences FOR INSERT
  TO authenticated WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "update_own_sentences"  ON custom_sentences;
CREATE POLICY "update_own_sentences" ON custom_sentences FOR UPDATE
  TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "delete_own_sentences"  ON custom_sentences;
CREATE POLICY "delete_own_sentences" ON custom_sentences FOR DELETE
  TO authenticated USING (auth.uid() = user_id);
