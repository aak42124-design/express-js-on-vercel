/*
# Fix progress.level CHECK constraint for placement test & verb hub

## Problem
The `progress` table has `CHECK (level IN ('A1','A2','B1','B2'))` from the
original migration. The placement test saves with `level = 'PL'` and the
Verb Hub uses `level = 'VH'`. The upsert silently fails because the CHECK
constraint rejects these values, so the placement result is never persisted
and the test reappears every login.

## Fix
Relax the CHECK constraint to allow any text value for level.
*/

ALTER TABLE progress DROP CONSTRAINT IF EXISTS progress_level_check;
ALTER TABLE progress ADD CONSTRAINT progress_level_check CHECK (length(level) > 0);
