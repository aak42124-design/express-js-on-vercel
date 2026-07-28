/*
# Security fix: drop all ghost anon_* policies from original migration

## Problem
Migration 1 (20260627191005) created permissive policies for the `anon` role
with USING(true) / WITH CHECK(true) on progress, vocab_items, and wrong_answers.
Migration 3 (20260628114409) added proper per-user policies but NEVER dropped the
old anon_* policies. Postgres applies policies as OR — so the old permissive
policies still allow any authenticated user to bypass user_id filtering.

## Impact
Without this fix, any authenticated user can read/write/update/delete ANY other
user's progress, vocab_items, and wrong_answers by manipulating the request.

## Fix
Drop all 11 ghost anon_* policies. Then re-verify every table has only
per-user policies (auth.uid() = user_id).
*/

-- progress table
DROP POLICY IF EXISTS "anon_select_progress" ON progress;
DROP POLICY IF EXISTS "anon_insert_progress" ON progress;
DROP POLICY IF EXISTS "anon_update_progress" ON progress;
DROP POLICY IF EXISTS "anon_delete_progress" ON progress;

-- vocab_items table
DROP POLICY IF EXISTS "anon_select_vocab" ON vocab_items;
DROP POLICY IF EXISTS "anon_insert_vocab" ON vocab_items;
DROP POLICY IF EXISTS "anon_update_vocab" ON vocab_items;
DROP POLICY IF EXISTS "anon_delete_vocab" ON vocab_items;

-- wrong_answers table
DROP POLICY IF EXISTS "anon_select_wrong" ON wrong_answers;
DROP POLICY IF EXISTS "anon_insert_wrong" ON wrong_answers;
DROP POLICY IF EXISTS "anon_delete_wrong" ON wrong_answers;

-- Verify: list remaining policies on all tables (for migration log)
DO $$
DECLARE
  rec RECORD;
BEGIN
  FOR rec IN
    schemaname, tablename, policyname, permissive, roles, cmd, qual, with_check
    FROM pg_policies
    WHERE schemaname = 'public'
      AND tablename IN ('progress','vocab_items','wrong_answers','user_stats','badges','user_profiles','sentence_reviews','wrong_answer_patterns','answer_log')
    ORDER BY tablename, policyname
  LOOP
    RAISE NOTICE 'Table: % | Policy: % | Roles: % | Cmd: % | Using: % | Check: %',
      rec.tablename, rec.policyname, rec.roles, rec.cmd, rec.qual, rec.with_check;
  END LOOP;
END $$;
