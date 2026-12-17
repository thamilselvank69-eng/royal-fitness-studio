-- ============================================================================
-- ROYAL FITNESS STUDIO (ROYAL UNISEX GYM) — SUPABASE PLATFORM MIGRATION 001
-- Reversible, RLS-protected schema for CRM, Member Portal, Workouts,
-- Nutrition, Progress Tracking, Challenges, Referrals, Payments & Blog.
-- ============================================================================

-- 1. PROFILES (Extends Supabase auth.users)
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name TEXT NOT NULL,
  phone TEXT,
  email TEXT,
  role TEXT NOT NULL DEFAULT 'member' CHECK (role IN ('member', 'trainer', 'admin')),
  gender TEXT CHECK (gender IN ('male', 'female', 'other')),
  assigned_trainer TEXT DEFAULT 'D. Parthasarathi',
  referral_code TEXT UNIQUE,
  referred_by TEXT,
  marketing_consent BOOLEAN DEFAULT FALSE,
  progress_photo_consent BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 2. LEADS & ENQUIRIES (CRM)
CREATE TABLE IF NOT EXISTS public.leads (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  phone TEXT NOT NULL,
  email TEXT,
  goal TEXT,
  source TEXT NOT NULL DEFAULT 'Website' CHECK (source IN ('Website', 'WhatsApp', 'Instagram', 'Referral', 'Walk-in')),
  status TEXT NOT NULL DEFAULT 'New' CHECK (status IN ('New', 'Contacted', 'Trial Scheduled', 'Visited', 'Converted', 'Lost')),
  follow_up_date DATE,
  notes TEXT,
  marketing_consent BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 3. MEMBERSHIPS
CREATE TABLE IF NOT EXISTS public.memberships (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
  member_name TEXT NOT NULL,
  member_phone TEXT NOT NULL,
  plan_name TEXT NOT NULL,
  duration_months INTEGER NOT NULL DEFAULT 1,
  amount_inr INTEGER NOT NULL,
  status TEXT NOT NULL DEFAULT 'Pending' CHECK (status IN ('Pending', 'Active', 'Expired', 'Cancelled')),
  start_date DATE,
  expiry_date DATE,
  referral_code_used TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 4. PAYMENTS (Never store card numbers; backend-verified Razorpay references only)
CREATE TABLE IF NOT EXISTS public.payments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  membership_id UUID REFERENCES public.memberships(id) ON DELETE SET NULL,
  user_id UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  amount_inr INTEGER NOT NULL,
  currency TEXT NOT NULL DEFAULT 'INR',
  payment_method TEXT DEFAULT 'UPI / Razorpay',
  razorpay_order_id TEXT,
  razorpay_payment_id TEXT,
  status TEXT NOT NULL DEFAULT 'Pending' CHECK (status IN ('Pending', 'Verified', 'Failed', 'Refunded')),
  receipt_number TEXT UNIQUE,
  verified_by UUID REFERENCES public.profiles(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 5. ATTENDANCE
CREATE TABLE IF NOT EXISTS public.attendance (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  check_in_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  batch TEXT DEFAULT 'General'
);

-- 6. WORKOUT PLANS
CREATE TABLE IF NOT EXISTS public.workout_plans (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  member_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  goal TEXT,
  days_json JSONB NOT NULL DEFAULT '[]'::jsonb,
  trainer_notes TEXT,
  created_by UUID REFERENCES public.profiles(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 7. NUTRITION PLANS
CREATE TABLE IF NOT EXISTS public.nutrition_plans (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  member_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  meals_json JSONB NOT NULL DEFAULT '[]'::jsonb,
  trainer_notes TEXT,
  created_by UUID REFERENCES public.profiles(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 8. FITNESS PROGRESS LOGS
CREATE TABLE IF NOT EXISTS public.progress_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  recorded_at DATE NOT NULL DEFAULT CURRENT_DATE,
  weight_kg NUMERIC(5,2),
  height_cm NUMERIC(5,2),
  chest_cm NUMERIC(5,2),
  waist_cm NUMERIC(5,2),
  arm_cm NUMERIC(5,2),
  body_fat_pct NUMERIC(4,1),
  photo_url TEXT,
  photo_consent BOOLEAN NOT NULL DEFAULT FALSE,
  notes TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 9. CHALLENGES & PARTICIPANTS
CREATE TABLE IF NOT EXISTS public.challenges (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  rules TEXT,
  duration_days INTEGER NOT NULL DEFAULT 30,
  badge_name TEXT NOT NULL,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.challenge_participants (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  challenge_id UUID NOT NULL REFERENCES public.challenges(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  score INTEGER NOT NULL DEFAULT 0,
  completed BOOLEAN NOT NULL DEFAULT FALSE,
  joined_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (challenge_id, user_id)
);

-- 10. REFERRALS
CREATE TABLE IF NOT EXISTS public.referrals (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  referrer_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  referred_name TEXT NOT NULL,
  referred_phone TEXT NOT NULL,
  referral_code TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'Pending' CHECK (status IN ('Pending', 'Verified', 'Rewarded', 'Rejected')),
  reward_description TEXT DEFAULT '15 Days Free Extension',
  verified_by UUID REFERENCES public.profiles(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 11. FITNESS BLOG & RESOURCE CENTRE
CREATE TABLE IF NOT EXISTS public.articles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  category TEXT NOT NULL DEFAULT 'Workout Guides',
  excerpt TEXT NOT NULL,
  content TEXT NOT NULL,
  published BOOLEAN NOT NULL DEFAULT TRUE,
  published_at TIMESTAMPTZ DEFAULT NOW(),
  author_name TEXT DEFAULT 'D. Parthasarathi',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- INDEXES
CREATE INDEX IF NOT EXISTS idx_leads_status ON public.leads(status);
CREATE INDEX IF NOT EXISTS idx_leads_created_at ON public.leads(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_memberships_user_id ON public.memberships(user_id);
CREATE INDEX IF NOT EXISTS idx_progress_user_id ON public.progress_logs(user_id, recorded_at DESC);
CREATE INDEX IF NOT EXISTS idx_articles_published ON public.articles(published, published_at DESC);

-- ROW LEVEL SECURITY (RLS)
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.leads ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.memberships ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.payments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.attendance ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.workout_plans ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.nutrition_plans ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.progress_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.challenges ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.challenge_participants ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.referrals ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.articles ENABLE ROW LEVEL SECURITY;

-- Helper function: check if current user is admin
CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS BOOLEAN AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.profiles
    WHERE id = auth.uid() AND role = 'admin'
  );
$$ LANGUAGE sql SECURITY DEFINER;

-- Policies: Profiles
CREATE POLICY "Users view own profile" ON public.profiles FOR SELECT USING (auth.uid() = id OR public.is_admin());
CREATE POLICY "Users update own profile" ON public.profiles FOR UPDATE USING (auth.uid() = id OR public.is_admin());

-- Policies: Leads (Public can insert enquiry; only Admin can read/update/delete)
CREATE POLICY "Public insert leads" ON public.leads FOR INSERT WITH CHECK (true);
CREATE POLICY "Admin manage leads" ON public.leads FOR ALL USING (public.is_admin());

-- Policies: Memberships & Payments (Own records or Admin)
CREATE POLICY "Own memberships" ON public.memberships FOR SELECT USING (auth.uid() = user_id OR public.is_admin());
CREATE POLICY "Admin manage memberships" ON public.memberships FOR ALL USING (public.is_admin());
CREATE POLICY "Own payments" ON public.payments FOR SELECT USING (auth.uid() = user_id OR public.is_admin());
CREATE POLICY "Admin manage payments" ON public.payments FOR ALL USING (public.is_admin());

-- Policies: Attendance, Workouts, Nutrition, Progress (Own records or Admin)
CREATE POLICY "Own attendance" ON public.attendance FOR SELECT USING (auth.uid() = user_id OR public.is_admin());
CREATE POLICY "Own workouts" ON public.workout_plans FOR SELECT USING (auth.uid() = member_id OR public.is_admin());
CREATE POLICY "Admin manage workouts" ON public.workout_plans FOR ALL USING (public.is_admin());
CREATE POLICY "Own nutrition" ON public.nutrition_plans FOR SELECT USING (auth.uid() = member_id OR public.is_admin());
CREATE POLICY "Admin manage nutrition" ON public.nutrition_plans FOR ALL USING (public.is_admin());
CREATE POLICY "Own progress" ON public.progress_logs FOR ALL USING (auth.uid() = user_id OR public.is_admin());

-- Policies: Challenges & Articles (Public read active/published; Admin manage)
CREATE POLICY "Public read active challenges" ON public.challenges FOR SELECT USING (is_active = true OR public.is_admin());
CREATE POLICY "Admin manage challenges" ON public.challenges FOR ALL USING (public.is_admin());
CREATE POLICY "Participants read/join" ON public.challenge_participants FOR SELECT USING (true);
CREATE POLICY "Members join challenges" ON public.challenge_participants FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Public read published articles" ON public.articles FOR SELECT USING (published = true OR public.is_admin());
CREATE POLICY "Admin manage articles" ON public.articles FOR ALL USING (public.is_admin());

-- Policies: Referrals
CREATE POLICY "Own referrals" ON public.referrals FOR SELECT USING (auth.uid() = referrer_id OR public.is_admin());
CREATE POLICY "Admin manage referrals" ON public.referrals FOR ALL USING (public.is_admin());
