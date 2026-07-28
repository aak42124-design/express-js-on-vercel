/*
# Definitive fix for progress.level CHECK constraint

## Problem
The original migration created:
  CHECK (level IN ('A1','A2','B1','B2'))

A prior fix (20260705000000) attempted to relax this to:
  CHECK (length(level) > 0)

But the error "violates check constraint 'progress_level_check'" still occurs,
meaning the old IN(...) constraint is still active — either the prior migration
didn't run, or the constraint name didn't match.

The app saves level values: 'A1','A2','B1','B2' (lessons), 'VH' (verb hub),
'PL' (placement). All are non-empty text strings.

## Fix
Definitively drop ALL check constraints on progress.level using a cursor
(scan pg_constraint), then add the correct one.
*/

-- Drop every CHECK constraint that references progress.level
DO $$
DECLARE
  rec RECORD;
BEGIN
  FOR rec IN
    SELECT conname
    FROM pg_constraint
    WHERE conrelid = 'progress'::regclass
      AND contype = 'c'
      AND pg_get_constraintdef(oid) LIKE '%level%'
  LOOP
    EXECUTE format('ALTER TABLE progress DROP CONSTRAINT IF EXISTS %I', rec.conname);
    RAISE NOTICE 'Dropped constraint: %', rec.conname;
  END LOOP;
END $$;

-- Add the correct constraint: any non-empty text is valid
ALTER TABLE progress
  ADD CONSTRAINT progress_level_check CHECK (length(level) > 0);
