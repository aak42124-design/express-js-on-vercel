/*
# Fix: Add unique constraint on user_id in user_stats

## Problem
All coin-mutating functions (devAddCoins, addXP, purchaseItem) use
`upsert(row, { onConflict: "user_id" })`, but `user_id` has no unique
or exclusion constraint. PostgreSQL requires one for the ON CONFLICT
clause, so every upsert silently fails with:
  "there is no unique or exclusion constraint matching the ON CONFLICT
   specification"

This means the debug "Add coins" button, lesson coin rewards, and shop
purchases all fail to persist coin balance changes to the database.

## Fix
1. Deduplicate any rows that share the same user_id (should not exist
   in practice, but guards against edge cases from the missing constraint)
2. Add a UNIQUE constraint on user_id so upsert works correctly
*/

-- Step 1: Remove duplicate rows keeping only the most recent per user_id
DELETE FROM user_stats AS a
USING (
  SELECT user_id, MAX(updated_at) AS max_updated
  FROM user_stats
  GROUP BY user_id
  HAVING COUNT(*) > 1
) AS b
WHERE a.user_id = b.user_id
  AND a.updated_at < b.max_updated;

-- Step 2: Add unique constraint on user_id
ALTER TABLE user_stats ADD CONSTRAINT user_stats_user_id_key UNIQUE (user_id);
