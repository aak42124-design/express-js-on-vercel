-- Add 'spanish' to the target_language CHECK constraint on custom_sentences
-- Run this in the Supabase SQL Editor

-- First, drop the existing CHECK constraint
ALTER TABLE public.custom_sentences
  DROP CONSTRAINT IF EXISTS custom_sentences_target_lang_check;

-- Add the new CHECK constraint with 'spanish' included
ALTER TABLE public.custom_sentences
  ADD CONSTRAINT custom_sentences_target_lang_check
  CHECK (target_lang IN ('french', 'arabic', 'german', 'spanish'));

-- Also update the profiles table CHECK constraint if it exists
DO $$
BEGIN
  IF EXISTS (
    SELECT 1 FROM pg_constraint
    WHERE conname = 'profiles_target_language_check'
  ) THEN
    ALTER TABLE public.profiles
      DROP CONSTRAINT profiles_target_language_check;
    ALTER TABLE public.profiles
      ADD CONSTRAINT profiles_target_language_check
      CHECK (target_language IN ('french', 'arabic', 'german', 'spanish'));
  END IF;
END $$;
