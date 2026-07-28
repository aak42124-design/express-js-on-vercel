/*
# Error pattern tracking

Adds user_id to wrong_answers (was missing from original schema) and creates
a wrong_answer_patterns table to persistently track recurring mistake categories.

Pattern categories tracked:
  gender_article    — wrong un/une/le/la/l' for a noun
  missing_article   — typed bare word but correct has article (or vice versa)
  silent_letter     — included/excluded silent French letters
  verb_conjugation  — wrong verb form (tense, pronoun, ending)
  negation          — missing or wrong ne...pas / n'...pas
  accent_error      — wrong accent on a vowel (only if strict checking was on)
  spelling          — general misspelling
  word_order        — words in wrong order (sentences)
  punctuation       — wrong/missing punctuation
  other             — uncategorized
*/

-- 1. Add user_id to wrong_answers if missing
DO $$ BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'wrong_answers' AND column_name = 'user_id'
  ) THEN
    ALTER TABLE wrong_answers ADD COLUMN user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE;
    CREATE INDEX IF NOT EXISTS idx_wrong_user ON wrong_answers (user_id);
  END IF;
END $$;

-- 2. Create wrong_answer_patterns table
CREATE TABLE IF NOT EXISTS wrong_answer_patterns (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  pattern text NOT NULL,
  count int NOT NULL DEFAULT 1,
  last_seen timestamptz NOT NULL DEFAULT now(),
  UNIQUE (user_id, pattern)
);

ALTER TABLE wrong_answer_patterns ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Users can manage own patterns" ON wrong_answer_patterns;
CREATE POLICY "Users can manage own patterns" ON wrong_answer_patterns
  FOR ALL TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE INDEX IF NOT EXISTS idx_patterns_user ON wrong_answer_patterns (user_id);
CREATE INDEX IF NOT EXISTS idx_patterns_count ON wrong_answer_patterns (user_id, count DESC);
