-- ============================================================================
-- ROYAL GYM — MIGRATION 003: DAILY PROGRESS & MONTHLY REPORTS
-- Adds daily_progress (unique per user_id + log_date) and monthly_reports
-- (unique per user_id + report_month) with strict RLS policies.
-- ============================================================================

CREATE TABLE IF NOT EXISTS public.daily_progress (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  log_date DATE NOT NULL DEFAULT CURRENT_DATE,
  body_weight NUMERIC(5,2) CHECK (body_weight IS NULL OR (body_weight >= 20 AND body_weight <= 300)),
  body_fat_percentage NUMERIC(4,1) CHECK (body_fat_percentage IS NULL OR (body_fat_percentage >= 2 AND body_fat_percentage <= 70)),
  waist_measurement NUMERIC(5,2),
  chest_measurement NUMERIC(5,2),
  arm_measurement NUMERIC(5,2),
  workout_completed BOOLEAN NOT NULL DEFAULT FALSE,
  workout_duration INTEGER DEFAULT 0 CHECK (workout_duration >= 0),
  calories_consumed INTEGER DEFAULT 0 CHECK (calories_consumed >= 0),
  protein_consumed NUMERIC(6,1) DEFAULT 0 CHECK (protein_consumed >= 0),
  carbohydrates_consumed NUMERIC(6,1) DEFAULT 0 CHECK (carbohydrates_consumed >= 0),
  fat_consumed NUMERIC(6,1) DEFAULT 0 CHECK (fat_consumed >= 0),
  water_intake NUMERIC(4,2) DEFAULT 0 CHECK (water_intake >= 0),
  notes TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (user_id, log_date)
);

CREATE TABLE IF NOT EXISTS public.monthly_reports (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  report_month TEXT NOT NULL, -- Format: YYYY-MM
  starting_weight NUMERIC(5,2),
  latest_weight NUMERIC(5,2),
  weight_change NUMERIC(5,2),
  total_workout_days INTEGER NOT NULL DEFAULT 0,
  workout_completion_pct NUMERIC(5,1) NOT NULL DEFAULT 0,
  avg_daily_calories INTEGER NOT NULL DEFAULT 0,
  avg_protein_g NUMERIC(6,1) NOT NULL DEFAULT 0,
  calculation_version TEXT NOT NULL DEFAULT 'monthly_v1',
  finalized_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (user_id, report_month)
);

CREATE INDEX IF NOT EXISTS idx_daily_progress_user_date ON public.daily_progress(user_id, log_date DESC);
CREATE INDEX IF NOT EXISTS idx_monthly_reports_user_month ON public.monthly_reports(user_id, report_month DESC);

ALTER TABLE public.daily_progress ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.monthly_reports ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Own or trainer or owner daily_progress" ON public.daily_progress FOR ALL
  USING (auth.uid() = user_id OR public.is_assigned_trainer(user_id) OR public.is_owner())
  WITH CHECK (auth.uid() = user_id OR public.is_owner());

CREATE POLICY "Own or trainer or owner monthly_reports" ON public.monthly_reports FOR ALL
  USING (auth.uid() = user_id OR public.is_assigned_trainer(user_id) OR public.is_owner())
  WITH CHECK (auth.uid() = user_id OR public.is_owner());
