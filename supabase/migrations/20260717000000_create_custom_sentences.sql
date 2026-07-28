/*
# Add custom_sentences table for "My Lessons" feature

## Summary
Allows authenticated users to create, read, update, and delete their own
sentences for personalized typing practice. Each sentence belongs to one user.

## Table: custom_sentences
- id (uuid, pk)
- user_id (uuid, FK → auth.users, CASCADE delete)
- sentence (text, NOT NULL) — the sentence to practise
- created_at (timestamptz)

## Security
- RLS enabled
- Per-user policies: auth.uid() = user_id for all CRUD operations
- No ghost anon policies
*/

CREATE TABLE IF NOT EXISTS custom_sentences (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  sentence text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE custom_sentences ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "select_own_sentences" ON custom_sentences;
CREATE POLICY "select_own_sentences" ON custom_sentences FOR SELECT
  TO authenticated USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "insert_own_sentences" ON custom_sentences;
CREATE POLICY "insert_own_sentences" ON custom_sentences FOR INSERT
  TO authenticated WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "update_own_sentences" ON custom_sentences;
CREATE POLICY "update_own_sentences" ON custom_sentences FOR UPDATE
  TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "delete_own_sentences" ON custom_sentences;
CREATE POLICY "delete_own_sentences" ON custom_sentences FOR DELETE
  TO authenticated USING (auth.uid() = user_id);
