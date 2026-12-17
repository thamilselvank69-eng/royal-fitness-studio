-- ============================================================================
-- ROYAL GYM — PRODUCTION PLATFORM MIGRATION 002
-- Extends 001_royal_gym_platform.sql without dropping or duplicating tables.
-- Adds: RBAC (owner/trainer/member), Fitness Profiles, Exercise Library,
-- Workout Logs, Nutrition Engine, Email Logs, Audit Logs, and strict RLS.
-- ============================================================================

-- 1. UPDATE PROFILES ROLE CONSTRAINT (preserve 'admin' for backward compat, add 'owner')
ALTER TABLE public.profiles DROP CONSTRAINT IF EXISTS profiles_role_check;
ALTER TABLE public.profiles
  ADD CONSTRAINT profiles_role_check CHECK (role IN ('member', 'trainer', 'owner', 'admin'));

-- 2. PROTECTED USER ROLES & TRAINER ASSIGNMENTS
CREATE TABLE IF NOT EXISTS public.user_roles (
  user_id UUID PRIMARY KEY REFERENCES public.profiles(id) ON DELETE CASCADE,
  role TEXT NOT NULL DEFAULT 'member' CHECK (role IN ('member', 'trainer', 'owner')),
  assigned_by UUID REFERENCES public.profiles(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.trainer_assignments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  member_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  trainer_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  assigned_by UUID REFERENCES public.profiles(id),
  active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (member_id, trainer_id)
);

-- 3. FITNESS PROFILES, HEALTH SCREENINGS & BODY METRICS
CREATE TABLE IF NOT EXISTS public.fitness_profiles (
  user_id UUID PRIMARY KEY REFERENCES public.profiles(id) ON DELETE CASCADE,
  age INTEGER CHECK (age IS NULL OR (age >= 10 AND age <= 110)),
  sex TEXT CHECK (sex IN ('male', 'female', 'other')),
  height_cm NUMERIC(5,2) CHECK (height_cm IS NULL OR (height_cm >= 80 AND height_cm <= 250)),
  weight_kg NUMERIC(5,2) CHECK (weight_kg IS NULL OR (weight_kg >= 20 AND weight_kg <= 300)),
  activity_level TEXT NOT NULL DEFAULT 'moderate'
    CHECK (activity_level IN ('sedentary', 'light', 'moderate', 'active', 'very_active')),
  fitness_goal TEXT NOT NULL DEFAULT 'general_fitness'
    CHECK (fitness_goal IN ('weight_loss', 'muscle_gain', 'strength', 'endurance', 'pcod_hormone', 'general_fitness')),
  experience_level TEXT NOT NULL DEFAULT 'beginner'
    CHECK (experience_level IN ('beginner', 'intermediate', 'advanced')),
  training_days_per_week INTEGER NOT NULL DEFAULT 4 CHECK (training_days_per_week BETWEEN 1 AND 7),
  session_duration_mins INTEGER NOT NULL DEFAULT 60 CHECK (session_duration_mins BETWEEN 15 AND 180),
  dietary_preference TEXT NOT NULL DEFAULT 'non_veg'
    CHECK (dietary_preference IN ('veg', 'non_veg', 'eggetarian', 'vegan')),
  allergies TEXT[] DEFAULT '{}',
  limitations TEXT[] DEFAULT '{}',
  bmi NUMERIC(4,1),
  bmr INTEGER,
  tdee INTEGER,
  daily_calorie_target INTEGER,
  protein_target_g INTEGER,
  carbs_target_g INTEGER,
  fats_target_g INTEGER,
  calculation_version TEXT DEFAULT 'mifflin_st_jeor_v1',
  requires_professional_review BOOLEAN NOT NULL DEFAULT FALSE,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.health_screenings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  is_minor BOOLEAN NOT NULL DEFAULT FALSE,
  is_pregnant BOOLEAN NOT NULL DEFAULT FALSE,
  has_cardiac_condition BOOLEAN NOT NULL DEFAULT FALSE,
  has_joint_injury BOOLEAN NOT NULL DEFAULT FALSE,
  medical_notes TEXT,
  cleared_by UUID REFERENCES public.profiles(id),
  cleared_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.body_metrics (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  recorded_at DATE NOT NULL DEFAULT CURRENT_DATE,
  weight_kg NUMERIC(5,2) NOT NULL CHECK (weight_kg >= 20 AND weight_kg <= 300),
  waist_cm NUMERIC(5,2),
  chest_cm NUMERIC(5,2),
  arm_cm NUMERIC(5,2),
  body_fat_pct NUMERIC(4,1),
  notes TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 4. EXERCISE LIBRARY (6,500+ exercises) & ALTERNATIVES
CREATE TABLE IF NOT EXISTS public.exercise_library (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  primary_muscle TEXT NOT NULL,
  secondary_muscles TEXT[] DEFAULT '{}',
  equipment TEXT NOT NULL DEFAULT 'Bodyweight',
  difficulty TEXT NOT NULL DEFAULT 'beginner' CHECK (difficulty IN ('beginner', 'intermediate', 'advanced')),
  movement_pattern TEXT,
  exercise_type TEXT DEFAULT 'strength',
  instructions TEXT,
  video_url TEXT,
  contraindications TEXT[] DEFAULT '{}',
  met_value NUMERIC(4,2) DEFAULT 5.0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.exercise_alternatives (
  exercise_id TEXT NOT NULL REFERENCES public.exercise_library(id) ON DELETE CASCADE,
  alternative_id TEXT NOT NULL REFERENCES public.exercise_library(id) ON DELETE CASCADE,
  reason TEXT,
  PRIMARY KEY (exercise_id, alternative_id)
);

-- 5. WORKOUT DAYS, EXERCISES, LOGS & REVIEWS
CREATE TABLE IF NOT EXISTS public.workout_days (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  plan_id UUID NOT NULL REFERENCES public.workout_plans(id) ON DELETE CASCADE,
  day_number INTEGER NOT NULL CHECK (day_number BETWEEN 1 AND 7),
  day_name TEXT NOT NULL,
  focus_area TEXT
);

CREATE TABLE IF NOT EXISTS public.workout_exercises (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  day_id UUID NOT NULL REFERENCES public.workout_days(id) ON DELETE CASCADE,
  exercise_id TEXT REFERENCES public.exercise_library(id) ON DELETE SET NULL,
  exercise_name TEXT NOT NULL,
  sets INTEGER NOT NULL DEFAULT 3 CHECK (sets BETWEEN 1 AND 15),
  reps TEXT NOT NULL DEFAULT '10-12',
  rest_seconds INTEGER NOT NULL DEFAULT 60,
  sort_order INTEGER NOT NULL DEFAULT 1,
  notes TEXT
);

CREATE TABLE IF NOT EXISTS public.workout_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  exercise_id TEXT,
  exercise_name TEXT NOT NULL,
  workout_date DATE NOT NULL DEFAULT CURRENT_DATE,
  sets_completed INTEGER NOT NULL DEFAULT 1 CHECK (sets_completed >= 0),
  reps_completed INTEGER NOT NULL DEFAULT 0 CHECK (reps_completed >= 0),
  weight_kg NUMERIC(6,2) DEFAULT 0,
  duration_minutes INTEGER DEFAULT 0,
  rpe INTEGER CHECK (rpe IS NULL OR (rpe BETWEEN 1 AND 10)),
  estimated_calories_kcal INTEGER DEFAULT 0,
  status TEXT NOT NULL DEFAULT 'completed' CHECK (status IN ('completed', 'partial', 'skipped')),
  notes TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.workout_plan_reviews (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  plan_id UUID NOT NULL REFERENCES public.workout_plans(id) ON DELETE CASCADE,
  reviewer_id UUID NOT NULL REFERENCES public.profiles(id),
  status TEXT NOT NULL CHECK (status IN ('approved', 'changes_requested', 'rejected')),
  comments TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 6. NUTRITION SYSTEM (Verified per-100g food library & deterministic logs)
CREATE TABLE IF NOT EXISTS public.food_library (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  category TEXT NOT NULL,
  diet_type TEXT NOT NULL CHECK (diet_type IN ('veg', 'non_veg', 'eggetarian', 'vegan')),
  state TEXT NOT NULL DEFAULT 'cooked' CHECK (state IN ('raw', 'cooked')),
  calories_per_100g NUMERIC(6,1) NOT NULL,
  protein_per_100g NUMERIC(5,1) NOT NULL,
  carbs_per_100g NUMERIC(5,1) NOT NULL,
  fats_per_100g NUMERIC(5,1) NOT NULL,
  fiber_per_100g NUMERIC(5,1) DEFAULT 0,
  allergens TEXT[] DEFAULT '{}',
  is_indian_staple BOOLEAN NOT NULL DEFAULT TRUE
);

CREATE TABLE IF NOT EXISTS public.meal_plans (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  member_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  daily_calories INTEGER NOT NULL,
  protein_g INTEGER NOT NULL,
  carbs_g INTEGER NOT NULL,
  fats_g INTEGER NOT NULL,
  status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('draft', 'pending_review', 'active', 'archived')),
  created_by UUID REFERENCES public.profiles(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.meal_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  meal_plan_id UUID NOT NULL REFERENCES public.meal_plans(id) ON DELETE CASCADE,
  meal_slot TEXT NOT NULL CHECK (meal_slot IN ('breakfast', 'mid_morning', 'lunch', 'pre_workout', 'dinner')),
  food_id TEXT REFERENCES public.food_library(id) ON DELETE SET NULL,
  food_name TEXT NOT NULL,
  grams NUMERIC(6,1) NOT NULL CHECK (grams > 0),
  calories NUMERIC(6,1) NOT NULL,
  protein_g NUMERIC(5,1) NOT NULL,
  carbs_g NUMERIC(5,1) NOT NULL,
  fats_g NUMERIC(5,1) NOT NULL
);

CREATE TABLE IF NOT EXISTS public.daily_nutrition_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  log_date DATE NOT NULL DEFAULT CURRENT_DATE,
  meal_slot TEXT NOT NULL,
  food_name TEXT NOT NULL,
  grams NUMERIC(6,1) NOT NULL,
  calories NUMERIC(6,1) NOT NULL,
  protein_g NUMERIC(5,1) NOT NULL,
  carbs_g NUMERIC(5,1) NOT NULL,
  fats_g NUMERIC(5,1) NOT NULL,
  completed BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.nutrition_plan_reviews (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  meal_plan_id UUID NOT NULL REFERENCES public.meal_plans(id) ON DELETE CASCADE,
  reviewer_id UUID NOT NULL REFERENCES public.profiles(id),
  status TEXT NOT NULL CHECK (status IN ('approved', 'changes_requested', 'rejected')),
  comments TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 7. SYSTEM MANAGEMENT: NOTIFICATIONS, EMAIL LOGS, AUDIT LOGS, SETTINGS
CREATE TABLE IF NOT EXISTS public.notifications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  message TEXT NOT NULL,
  read BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.email_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  recipient_email TEXT NOT NULL,
  template_name TEXT NOT NULL,
  idempotency_key TEXT UNIQUE,
  status TEXT NOT NULL DEFAULT 'queued' CHECK (status IN ('queued', 'sent', 'failed', 'skipped_duplicate')),
  provider_message_id TEXT,
  error_message TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.audit_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  actor_id UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  action TEXT NOT NULL,
  entity_type TEXT NOT NULL,
  entity_id TEXT,
  metadata JSONB DEFAULT '{}'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.application_settings (
  key TEXT PRIMARY KEY,
  value JSONB NOT NULL,
  updated_by UUID REFERENCES public.profiles(id),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 8. PERFORMANCE INDEXES
CREATE INDEX IF NOT EXISTS idx_exercise_muscle ON public.exercise_library(primary_muscle);
CREATE INDEX IF NOT EXISTS idx_exercise_equipment ON public.exercise_library(equipment);
CREATE INDEX IF NOT EXISTS idx_exercise_difficulty ON public.exercise_library(difficulty);
CREATE INDEX IF NOT EXISTS idx_workout_logs_user_date ON public.workout_logs(user_id, workout_date DESC);
CREATE INDEX IF NOT EXISTS idx_body_metrics_user_date ON public.body_metrics(user_id, recorded_at DESC);
CREATE INDEX IF NOT EXISTS idx_nutrition_logs_user_date ON public.daily_nutrition_logs(user_id, log_date DESC);
CREATE INDEX IF NOT EXISTS idx_trainer_assignments_trainer ON public.trainer_assignments(trainer_id) WHERE active = TRUE;
CREATE INDEX IF NOT EXISTS idx_email_logs_user_template ON public.email_logs(user_id, template_name);

-- 9. SECURITY HELPER FUNCTIONS (RBAC)
CREATE OR REPLACE FUNCTION public.is_owner()
RETURNS BOOLEAN AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.user_roles
    WHERE user_id = auth.uid() AND role = 'owner'
  ) OR EXISTS (
    SELECT 1 FROM public.profiles
    WHERE id = auth.uid() AND role IN ('owner', 'admin')
  );
$$ LANGUAGE sql SECURITY DEFINER SET search_path = public;

CREATE OR REPLACE FUNCTION public.is_trainer()
RETURNS BOOLEAN AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.user_roles
    WHERE user_id = auth.uid() AND role = 'trainer'
  ) OR EXISTS (
    SELECT 1 FROM public.profiles
    WHERE id = auth.uid() AND role = 'trainer'
  );
$$ LANGUAGE sql SECURITY DEFINER SET search_path = public;

CREATE OR REPLACE FUNCTION public.is_assigned_trainer(target_member_id UUID)
RETURNS BOOLEAN AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.trainer_assignments
    WHERE trainer_id = auth.uid() AND member_id = target_member_id AND active = TRUE
  );
$$ LANGUAGE sql SECURITY DEFINER SET search_path = public;

-- 10. AUTO-CREATE PROFILE ON SUPABASE AUTH SIGNUP (Never trust client role)
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
DECLARE
  v_full_name TEXT;
  v_phone TEXT;
  v_ref_code TEXT;
BEGIN
  v_full_name := COALESCE(NULLIF(TRIM(NEW.raw_user_meta_data->>'full_name'), ''), split_part(NEW.email, '@', 1));
  v_phone := NULLIF(TRIM(NEW.raw_user_meta_data->>'phone'), '');
  v_ref_code := 'ROYAL-' || UPPER(SUBSTRING(REPLACE(NEW.id::TEXT, '-', '') FROM 1 FOR 6));

  INSERT INTO public.profiles (id, full_name, phone, email, role, referral_code)
  VALUES (NEW.id, v_full_name, v_phone, NEW.email, 'member', v_ref_code)
  ON CONFLICT (id) DO NOTHING;

  INSERT INTO public.user_roles (user_id, role)
  VALUES (NEW.id, 'member')
  ON CONFLICT (user_id) DO NOTHING;

  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER SET search_path = public;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- 11. ENABLE RLS ON ALL NEW TABLES
ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.trainer_assignments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.fitness_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.health_screenings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.body_metrics ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.exercise_library ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.exercise_alternatives ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.workout_days ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.workout_exercises ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.workout_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.workout_plan_reviews ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.food_library ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.meal_plans ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.meal_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.daily_nutrition_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.nutrition_plan_reviews ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.notifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.email_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.audit_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.application_settings ENABLE ROW LEVEL SECURITY;

-- 12. RLS POLICIES
-- user_roles: users can read own role; only owners can manage roles
CREATE POLICY "Read own role" ON public.user_roles FOR SELECT USING (auth.uid() = user_id OR public.is_owner());
CREATE POLICY "Owner manage roles" ON public.user_roles FOR ALL USING (public.is_owner());

-- trainer_assignments
CREATE POLICY "Read own assignments" ON public.trainer_assignments FOR SELECT
  USING (auth.uid() = member_id OR auth.uid() = trainer_id OR public.is_owner());
CREATE POLICY "Owner manage assignments" ON public.trainer_assignments FOR ALL USING (public.is_owner());

-- fitness_profiles, health_screenings, body_metrics
CREATE POLICY "Own or trainer or owner fitness_profiles" ON public.fitness_profiles FOR ALL
  USING (auth.uid() = user_id OR public.is_assigned_trainer(user_id) OR public.is_owner());
CREATE POLICY "Own or trainer or owner health_screenings" ON public.health_screenings FOR ALL
  USING (auth.uid() = user_id OR public.is_assigned_trainer(user_id) OR public.is_owner());
CREATE POLICY "Own or trainer or owner body_metrics" ON public.body_metrics FOR ALL
  USING (auth.uid() = user_id OR public.is_assigned_trainer(user_id) OR public.is_owner());

-- exercise_library & food_library (public read, owner write)
CREATE POLICY "Public read exercises" ON public.exercise_library FOR SELECT USING (true);
CREATE POLICY "Owner manage exercises" ON public.exercise_library FOR ALL USING (public.is_owner());
CREATE POLICY "Public read exercise alternatives" ON public.exercise_alternatives FOR SELECT USING (true);
CREATE POLICY "Owner manage exercise alternatives" ON public.exercise_alternatives FOR ALL USING (public.is_owner());
CREATE POLICY "Public read foods" ON public.food_library FOR SELECT USING (true);
CREATE POLICY "Owner manage foods" ON public.food_library FOR ALL USING (public.is_owner());

-- workout_logs & daily_nutrition_logs
CREATE POLICY "Own or trainer or owner workout_logs" ON public.workout_logs FOR ALL
  USING (auth.uid() = user_id OR public.is_assigned_trainer(user_id) OR public.is_owner());
CREATE POLICY "Own or trainer or owner nutrition_logs" ON public.daily_nutrition_logs FOR ALL
  USING (auth.uid() = user_id OR public.is_assigned_trainer(user_id) OR public.is_owner());

-- meal_plans & meal_items
CREATE POLICY "Read own or assigned meal_plans" ON public.meal_plans FOR SELECT
  USING (auth.uid() = member_id OR public.is_assigned_trainer(member_id) OR public.is_owner());
CREATE POLICY "Owner or trainer manage meal_plans" ON public.meal_plans FOR ALL
  USING (public.is_owner() OR public.is_assigned_trainer(member_id));

-- notifications (own read/update)
CREATE POLICY "Own notifications" ON public.notifications FOR ALL USING (auth.uid() = user_id OR public.is_owner());

-- email_logs, audit_logs, application_settings (owner only)
CREATE POLICY "Owner read email_logs" ON public.email_logs FOR SELECT USING (public.is_owner());
CREATE POLICY "Owner read audit_logs" ON public.audit_logs FOR SELECT USING (public.is_owner());
CREATE POLICY "Owner manage settings" ON public.application_settings FOR ALL USING (public.is_owner());
