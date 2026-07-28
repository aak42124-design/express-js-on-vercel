/*
# Nuclear fix: drop ALL check constraints on progress, recreate correctly

## Why this migration exists
Multiple prior fixes tried to relax the level CHECK constraint by name
'progress_level_check', but the error persists. This means either:
1. The constraint has a different name in the actual database
2. Multiple constraints exist and we only dropped one
3. The prior migrations never actually ran

## Strategy
Drop EVERY check constraint on the progress table (by scanning pg_constraint),
then recreate the correct ones for section, level, and stage.
*/

-- 1. Drop ALL check constraints on progress (any name, any column)
DO $$
DECLARE
  rec RECORD;
BEGIN
  FOR rec IN
    SELECT oid, conname, pg_get_constraintdef(oid) AS def
    FROM pg_constraint
    WHERE conrelid = 'progress'::regclass
      AND contype = 'c'
  LOOP
    EXECUTE format('ALTER TABLE progress DROP CONSTRAINT %I', rec.conname);
    RAISE NOTICE 'Dropped constraint "%" on progress: %', rec.conname, rec.def;
  END LOOP;
END $$;

-- 2. Recreate the correct constraints
-- section: 1-12 (covers regular sections 1-10, verb hub 11, placement 12)
ALTER TABLE progress
  ADD CONSTRAINT progress_section_check CHECK (section BETWEEN 1 AND 12);

-- level: any non-empty text (covers 'A1','A2','B1','B2','VH','PL')
ALTER TABLE progress
  ADD CONSTRAINT progress_level_check CHECK (length(level) > 0);

-- stage: 1-100 (STAGES_PER_LEVEL = 100, verb hub levels 1-100)
ALTER TABLE progress
  ADD CONSTRAINT progress_stage_check CHECK (stage BETWEEN 1 AND 100);
