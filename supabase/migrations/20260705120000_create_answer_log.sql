/*
# Answer timing log

Records every answer (correct or wrong) with timestamp and response time
so we can analyze the user's best time of day for studying.

## answer_log
- `id` (uuid, pk)
- `user_id` (uuid, FK -> auth.users)
- `section` (int) — which section (1=words, 2=sentences, etc.)
- `correct` (boolean)
- `response_ms` (int) — milliseconds from question shown to answer submitted
- `created_at` (timestamptz) — when the answer was submitted
*/

CREATE TABLE IF NOT EXISTS answer_log (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  section int NOT NULL,
  correct boolean NOT NULL,
  response_ms int NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE answer_log ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Users can manage own answer_log" ON answer_log;
CREATE POLICY "Users can manage own answer_log" ON answer_log
  FOR ALL TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE INDEX IF NOT EXISTS idx_answer_log_user_time ON answer_log (user_id, created_at);
CREATE INDEX IF NOT EXISTS idx_answer_log_user_section ON answer_log (user_id, section);
