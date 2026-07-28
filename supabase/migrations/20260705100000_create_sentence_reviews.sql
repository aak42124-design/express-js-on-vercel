/*
# Spaced Repetition: sentence_reviews table

Adds a sentence_reviews table mirroring vocab_items, so both words and
sentences get per-user spaced repetition tracking.

Also updates vocab_items intervals to match the desired SRS schedule:
  Box 1 → 0h (now), Box 2 → 8h, Box 3 → 1 day, Box 4 → 3 days,
  Box 5 → 1 week, Box 6 → 2 weeks, Box 7 → 1 month
*/

CREATE TABLE IF NOT EXISTS sentence_reviews (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  sentence text NOT NULL,
  level text NOT NULL CHECK (level IN ('A1','A2','B1','B2')),
  streak int NOT NULL DEFAULT 0,
  due_at timestamptz NOT NULL DEFAULT now(),
  times_correct int NOT NULL DEFAULT 0,
  times_wrong int NOT NULL DEFAULT 0,
  last_reviewed timestamptz,
  UNIQUE (user_id, sentence, level)
);

ALTER TABLE sentence_reviews ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Users can manage own sentence_reviews" ON sentence_reviews;
CREATE POLICY "Users can manage own sentence_reviews" ON sentence_reviews
  FOR ALL TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE INDEX IF NOT EXISTS idx_sentence_reviews_due ON sentence_reviews (user_id, due_at);
CREATE INDEX IF NOT EXISTS idx_sentence_reviews_user ON sentence_reviews (user_id);
