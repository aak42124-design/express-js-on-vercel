-- Fix target_language column constraints:
-- 1. Allow 'german' as a valid value (was only 'french','arabic')
-- 2. Make nullable so LanguageGate can detect new users who haven't chosen yet

-- Drop the old CHECK constraint
ALTER TABLE user_profiles DROP CONSTRAINT IF EXISTS user_profiles_target_language_check;

-- Add new CHECK constraint that includes 'german'
ALTER TABLE user_profiles ADD CONSTRAINT user_profiles_target_language_check
  CHECK (target_language IN ('french','arabic','german'));

-- Make target_language nullable (remove NOT NULL DEFAULT 'french')
-- so that the LanguageGate in App.tsx can detect when a user hasn't chosen yet
ALTER TABLE user_profiles ALTER COLUMN target_language DROP NOT NULL;
ALTER TABLE user_profiles ALTER COLUMN target_language DROP DEFAULT;
