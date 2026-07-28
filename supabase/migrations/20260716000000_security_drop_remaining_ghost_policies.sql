/*
# Security fix: drop remaining ghost anon_* policies on user_stats and badges

## Problem
Migration 20260706020000 dropped ghost anon_* policies for progress, vocab_items,
and wrong_answers, but OMITS user_stats and badges. Those tables still have
permissive anon_* policies with USING(true) that allow any authenticated user
to read/write/delete ALL other users' stats and badges.

Postgres RLS evaluates policies as OR — the ghost policies override the
per-user policies.

## Impact
- Any authenticated user can SELECT all rows in user_stats and badges
- Any authenticated user can INSERT/UPDATE/DELETE rows with arbitrary user_id
- This exposes: XP, coins, streak data, and earned badges for every user

## Fix
Drop all remaining ghost anon_* policies on user_stats and badges.
*/

-- user_stats table
DROP POLICY IF EXISTS "anon_select_stats" ON user_stats;
DROP POLICY IF EXISTS "anon_insert_stats" ON user_stats;
DROP POLICY IF EXISTS "anon_update_stats" ON user_stats;
DROP POLICY IF EXISTS "anon_delete_stats" ON user_stats;

-- badges table
DROP POLICY IF EXISTS "anon_select_badges" ON badges;
DROP POLICY IF EXISTS "anon_insert_badges" ON badges;
DROP POLICY IF EXISTS "anon_delete_badges" ON badges;

-- Verify: list all remaining policies across all tables
DO $$
DECLARE
  rec RECORD;
BEGIN
  FOR rec IN
    SELECT schemaname, tablename, policyname, permissive, roles, cmd, qual, with_check
    FROM pg_policies
    WHERE schemaname = 'public'
      AND tablename IN ('progress','vocab_items','wrong_answers','user_stats','badges','user_profiles','sentence_reviews','wrong_answer_patterns','answer_log')
    ORDER BY tablename, policyname
  LOOP
    IF rec.qual = 'true'::text OR (rec.with_check = 'true'::text AND rec.with_check IS NOT NULL) THEN
      RAISE WARNING 'SECURITY: Remaining overly permissive policy on %: % (roles=%, cmd=%, using=%, check=%)',
        rec.tablename, rec.policyname, rec.roles, rec.cmd, rec.qual, rec.with_check;
    END IF;
    RAISE NOTICE 'Table: % | Policy: % | Roles: % | Cmd: % | Using: % | Check: %',
      rec.tablename, rec.policyname, rec.roles, rec.cmd, rec.qual, rec.with_check;
  END LOOP;
END $$;
