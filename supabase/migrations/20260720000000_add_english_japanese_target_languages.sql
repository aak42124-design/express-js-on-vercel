-- Add 'english' and 'japanese' to target_language CHECK constraints
-- on both user_profiles and custom_sentences tables.

-- ═══════════════════════════════════════════════════════════════════════════
-- 1. user_profiles.target_language
-- ═══════════════════════════════════════════════════════════════════════════

ALTER TABLE public.user_profiles
  DROP CONSTRAINT IF EXISTS user_profiles_target_language_check;

ALTER TABLE public.user_profiles
  ADD CONSTRAINT user_profiles_target_language_check
  CHECK (target_language IN (
    'french', 'arabic', 'german', 'spanish', 'english', 'japanese'
  ));

-- ═══════════════════════════════════════════════════════════════════════════
-- 2. custom_sentences.target_lang
-- ═══════════════════════════════════════════════════════════════════════════

ALTER TABLE public.custom_sentences
  DROP CONSTRAINT IF EXISTS custom_sentences_target_lang_check;

ALTER TABLE public.custom_sentences
  ADD CONSTRAINT custom_sentences_target_lang_check
  CHECK (target_lang IN (
    'french', 'arabic', 'german', 'spanish', 'english', 'japanese'
  ));
