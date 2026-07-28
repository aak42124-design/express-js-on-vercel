-- Add coins column to user_stats (was referenced in code but never created)
ALTER TABLE user_stats
  ADD COLUMN IF NOT EXISTS coins int NOT NULL DEFAULT 0;
