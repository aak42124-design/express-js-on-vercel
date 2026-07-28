-- Add avatar cosmetics columns to user_stats
ALTER TABLE user_stats
  ADD COLUMN IF NOT EXISTS owned_items   JSONB DEFAULT '[]'::jsonb,
  ADD COLUMN IF NOT EXISTS equipped_items JSONB DEFAULT '[]'::jsonb;
