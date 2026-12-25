-- ============================================================================
-- ROYAL GYM — MIGRATION 006: FULL FITTRACK STATE PERSISTENCE
-- Non-destructive, additive column on public.fitness_profiles so each
-- authenticated user's complete FitTrack state (profile, goals, BMI history,
-- daily tracker logs, measurements, selected muscles, challenge start date)
-- persists across logouts, refreshes, and devices under existing strict RLS.
-- ============================================================================

ALTER TABLE public.fitness_profiles
  ADD COLUMN IF NOT EXISTS fittrack_state JSONB DEFAULT NULL;
