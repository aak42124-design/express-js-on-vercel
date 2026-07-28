/*
# Fix per-user data isolation

## Problems fixed
1. `user_stats` had no UNIQUE constraint on `user_id`, allowing multiple
   stats rows per user. `maybeSingle()` would return an arbitrary one.
2. Frontend queries relied entirely on RLS without explicit user_id
   filtering — if RLS was misconfigured, all data was shared.

## Changes
- Add UNIQUE constraint on `user_stats.user_id` (one stats row per user)
- Clean up any duplicate stats rows (keep newest per user)
- Add index on `user_stats.user_id` for faster lookups
*/

-- Add UNIQUE constraint on user_stats.user_id (one stats row per user)
DO $$ BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_constraint
    WHERE conname = 'user_stats_user_id_key'
  ) THEN
    -- First, deduplicate: keep only the newest row per user_id
    DELETE FROM user_stats
    WHERE id NOT IN (
      SELECT DISTINCT ON (user_id) id
      FROM user_stats
      WHERE user_id IS NOT NULL
      ORDER BY user_id, updated_at DESC NULLS LAST
    );

    ALTER TABLE user_stats ADD CONSTRAINT user_stats_user_id_key
      UNIQUE (user_id);
  END IF;
END $$;

-- Add index for fast user_id lookups
CREATE INDEX IF NOT EXISTS idx_user_stats_user_id ON user_stats (user_id);
