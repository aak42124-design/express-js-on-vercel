/*
# Extend custom_sentences with source/target language fields

## Summary
Adds source_text, source_lang, target_lang columns to custom_sentences
so users can write a sentence in their native language and either
auto-translate or manually enter the target-language sentence.

## Changes
- source_text (text, NOT NULL) — sentence in user's native language
- source_lang (text, NOT NULL, DEFAULT 'en') — 'en' or 'ar'
- target_lang (text, NOT NULL, DEFAULT 'french') — 'french', 'arabic', 'german'
- Existing `sentence` column stays as-is (the translated/practised text)

## Migration strategy
- Backfill existing rows: set source_text = sentence, source_lang = 'en', target_lang = 'french'
- NOT NULL constraints applied after backfill
*/

-- 1. Add new columns (nullable first for backfill)
ALTER TABLE custom_sentences ADD COLUMN IF NOT EXISTS source_text text;
ALTER TABLE custom_sentences ADD COLUMN IF NOT EXISTS source_lang text DEFAULT 'en';
ALTER TABLE custom_sentences ADD COLUMN IF NOT EXISTS target_lang text DEFAULT 'french';

-- 2. Backfill existing rows
UPDATE custom_sentences
SET source_text = sentence, source_lang = 'en', target_lang = 'french'
WHERE source_text IS NULL;

-- 3. Apply NOT NULL constraints
ALTER TABLE custom_sentences ALTER COLUMN source_text SET NOT NULL;
ALTER TABLE custom_sentences ALTER COLUMN source_lang SET NOT NULL;
ALTER TABLE custom_sentences ALTER COLUMN target_lang SET NOT NULL;

-- 4. Add check constraints
ALTER TABLE custom_sentences DROP CONSTRAINT IF EXISTS custom_sentences_source_lang_check;
ALTER TABLE custom_sentences ADD CONSTRAINT custom_sentences_source_lang_check
  CHECK (source_lang IN ('en', 'ar'));

ALTER TABLE custom_sentences DROP CONSTRAINT IF EXISTS custom_sentences_target_lang_check;
ALTER TABLE custom_sentences ADD CONSTRAINT custom_sentences_target_lang_check
  CHECK (target_lang IN ('french', 'arabic', 'german'));
