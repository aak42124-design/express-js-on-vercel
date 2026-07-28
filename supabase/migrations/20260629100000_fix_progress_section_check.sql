/*
# Fix progress.section CHECK constraint for placement test

## Problem
The `progress` table has `CHECK (section BETWEEN 1 AND 5)` from the original
migration. The placement test saves with `section = 12` (PLACEMENT_SECTION)
and the Verb Hub uses `section = 11` (VERB_HUB_SECTION). The upsert silently
fails because the CHECK constraint rejects these values, so the placement
result is never persisted and the test reappears every login.

## Fix
Relax the CHECK constraint to allow sections 1–12.
*/

ALTER TABLE progress DROP CONSTRAINT IF EXISTS progress_section_check;
ALTER TABLE progress ADD CONSTRAINT progress_section_check CHECK (section BETWEEN 1 AND 12);
