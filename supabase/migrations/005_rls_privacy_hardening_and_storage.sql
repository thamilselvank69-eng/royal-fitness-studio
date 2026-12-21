-- ============================================================================
-- ROYAL GYM — MIGRATION 005: RLS PRIVACY HARDENING, RBAC LOCK & STORAGE
-- Non-destructive, additive security migration.
-- Fixes:
--   1. Prevents privilege escalation via profiles.role self-update.
--   2. Makes RBAC helper functions trust ONLY public.user_roles (never profiles.role).
--   3. Enforces strict (select auth.uid()) ownership with USING + WITH CHECK
--      on every private member table.
--   4. Creates private Storage buckets (progress-photos, profile-photos) with
--      per-user folder ownership policies.
-- ============================================================================

-- ----------------------------------------------------------------------------
-- 1. HARDEN RBAC HELPER FUNCTIONS (Source of truth = public.user_roles ONLY)
-- ----------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.is_owner()
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.user_roles
    WHERE user_id = (select auth.uid())
      AND role = 'owner'
  );
$$;

CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT public.is_owner();
$$;

CREATE OR REPLACE FUNCTION public.is_trainer()
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.user_roles
    WHERE user_id = (select auth.uid())
      AND role = 'trainer'
  );
$$;

CREATE OR REPLACE FUNCTION public.is_assigned_trainer(target_member_id UUID)
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.trainer_assignments
    WHERE trainer_id = (select auth.uid())
      AND member_id = target_member_id
      AND active = TRUE
  );
$$;

-- Restrict helper execution to authenticated users only
REVOKE ALL ON FUNCTION public.is_owner() FROM PUBLIC, anon;
REVOKE ALL ON FUNCTION public.is_admin() FROM PUBLIC, anon;
REVOKE ALL ON FUNCTION public.is_trainer() FROM PUBLIC, anon;
REVOKE ALL ON FUNCTION public.is_assigned_trainer(UUID) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.is_owner() TO authenticated;
GRANT EXECUTE ON FUNCTION public.is_admin() TO authenticated;
GRANT EXECUTE ON FUNCTION public.is_trainer() TO authenticated;
GRANT EXECUTE ON FUNCTION public.is_assigned_trainer(UUID) TO authenticated;

-- Backfill user_roles from existing profiles ONLY where missing (preserves existing data)
INSERT INTO public.user_roles (user_id, role)
SELECT id, CASE WHEN role IN ('owner', 'admin') THEN 'owner' WHEN role = 'trainer' THEN 'trainer' ELSE 'member' END
FROM public.profiles
ON CONFLICT (user_id) DO NOTHING;

-- ----------------------------------------------------------------------------
-- 2. PREVENT SELF-ESCALATION ON public.profiles (Trigger + Strict Policies)
-- ----------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.protect_profile_privileged_fields()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  IF NOT public.is_owner() AND current_setting('role', true) <> 'service_role' THEN
    IF NEW.id IS DISTINCT FROM OLD.id THEN
      RAISE EXCEPTION 'Cannot change profile user ID';
    END IF;
    IF NEW.role IS DISTINCT FROM OLD.role THEN
      RAISE EXCEPTION 'Cannot change account role';
    END IF;
    IF NEW.assigned_trainer IS DISTINCT FROM OLD.assigned_trainer THEN
      RAISE EXCEPTION 'Cannot change assigned trainer';
    END IF;
  END IF;
  NEW.updated_at := NOW();
  RETURN NEW;
END;
$$;

REVOKE ALL ON FUNCTION public.protect_profile_privileged_fields() FROM PUBLIC, anon, authenticated;

DROP TRIGGER IF EXISTS trg_protect_profile_privileged_fields ON public.profiles;
CREATE TRIGGER trg_protect_profile_privileged_fields
  BEFORE UPDATE ON public.profiles
  FOR EACH ROW
  EXECUTE FUNCTION public.protect_profile_privileged_fields();

-- Tighten profiles policies
DROP POLICY IF EXISTS "Users view own profile" ON public.profiles;
DROP POLICY IF EXISTS "Users update own profile" ON public.profiles;

CREATE POLICY "Profiles select own or assigned or owner"
  ON public.profiles FOR SELECT
  TO authenticated
  USING (
    (select auth.uid()) = id
    OR public.is_assigned_trainer(id)
    OR public.is_owner()
  );

CREATE POLICY "Profiles update own or owner"
  ON public.profiles FOR UPDATE
  TO authenticated
  USING ((select auth.uid()) = id OR public.is_owner())
  WITH CHECK ((select auth.uid()) = id OR public.is_owner());

-- ----------------------------------------------------------------------------
-- 3. STRICT OWNERSHIP POLICIES WITH USING + WITH CHECK
-- ----------------------------------------------------------------------------
-- user_roles: only owners can insert/update/delete; users can only read own role
DROP POLICY IF EXISTS "Read own role" ON public.user_roles;
DROP POLICY IF EXISTS "Owner manage roles" ON public.user_roles;
CREATE POLICY "User roles select own or owner"
  ON public.user_roles FOR SELECT
  TO authenticated
  USING ((select auth.uid()) = user_id OR public.is_owner());
CREATE POLICY "User roles manage owner only"
  ON public.user_roles FOR ALL
  TO authenticated
  USING (public.is_owner())
  WITH CHECK (public.is_owner());

-- progress_logs
DROP POLICY IF EXISTS "Own progress" ON public.progress_logs;
CREATE POLICY "Progress logs select own or assigned or owner"
  ON public.progress_logs FOR SELECT
  TO authenticated
  USING ((select auth.uid()) = user_id OR public.is_assigned_trainer(user_id) OR public.is_owner());
CREATE POLICY "Progress logs insert own or owner"
  ON public.progress_logs FOR INSERT
  TO authenticated
  WITH CHECK ((select auth.uid()) = user_id OR public.is_owner());
CREATE POLICY "Progress logs update own or owner"
  ON public.progress_logs FOR UPDATE
  TO authenticated
  USING ((select auth.uid()) = user_id OR public.is_owner())
  WITH CHECK ((select auth.uid()) = user_id OR public.is_owner());
CREATE POLICY "Progress logs delete own or owner"
  ON public.progress_logs FOR DELETE
  TO authenticated
  USING ((select auth.uid()) = user_id OR public.is_owner());

-- fitness_profiles
DROP POLICY IF EXISTS "Own or trainer or owner fitness_profiles" ON public.fitness_profiles;
CREATE POLICY "Fitness profiles select own or assigned or owner"
  ON public.fitness_profiles FOR SELECT
  TO authenticated
  USING ((select auth.uid()) = user_id OR public.is_assigned_trainer(user_id) OR public.is_owner());
CREATE POLICY "Fitness profiles insert own or owner"
  ON public.fitness_profiles FOR INSERT
  TO authenticated
  WITH CHECK ((select auth.uid()) = user_id OR public.is_owner());
CREATE POLICY "Fitness profiles update own or owner"
  ON public.fitness_profiles FOR UPDATE
  TO authenticated
  USING ((select auth.uid()) = user_id OR public.is_owner())
  WITH CHECK ((select auth.uid()) = user_id OR public.is_owner());
CREATE POLICY "Fitness profiles delete owner only"
  ON public.fitness_profiles FOR DELETE
  TO authenticated
  USING (public.is_owner());

-- health_screenings
DROP POLICY IF EXISTS "Own or trainer or owner health_screenings" ON public.health_screenings;
CREATE POLICY "Health screenings select own or assigned or owner"
  ON public.health_screenings FOR SELECT
  TO authenticated
  USING ((select auth.uid()) = user_id OR public.is_assigned_trainer(user_id) OR public.is_owner());
CREATE POLICY "Health screenings insert own or owner"
  ON public.health_screenings FOR INSERT
  TO authenticated
  WITH CHECK ((select auth.uid()) = user_id OR public.is_owner());
CREATE POLICY "Health screenings update own or owner"
  ON public.health_screenings FOR UPDATE
  TO authenticated
  USING ((select auth.uid()) = user_id OR public.is_owner())
  WITH CHECK ((select auth.uid()) = user_id OR public.is_owner());
CREATE POLICY "Health screenings delete owner only"
  ON public.health_screenings FOR DELETE
  TO authenticated
  USING (public.is_owner());

-- body_metrics
DROP POLICY IF EXISTS "Own or trainer or owner body_metrics" ON public.body_metrics;
CREATE POLICY "Body metrics select own or assigned or owner"
  ON public.body_metrics FOR SELECT
  TO authenticated
  USING ((select auth.uid()) = user_id OR public.is_assigned_trainer(user_id) OR public.is_owner());
CREATE POLICY "Body metrics insert own or owner"
  ON public.body_metrics FOR INSERT
  TO authenticated
  WITH CHECK ((select auth.uid()) = user_id OR public.is_owner());
CREATE POLICY "Body metrics update own or owner"
  ON public.body_metrics FOR UPDATE
  TO authenticated
  USING ((select auth.uid()) = user_id OR public.is_owner())
  WITH CHECK ((select auth.uid()) = user_id OR public.is_owner());
CREATE POLICY "Body metrics delete own or owner"
  ON public.body_metrics FOR DELETE
  TO authenticated
  USING ((select auth.uid()) = user_id OR public.is_owner());

-- workout_logs
DROP POLICY IF EXISTS "Own or trainer or owner workout_logs" ON public.workout_logs;
CREATE POLICY "Workout logs select own or assigned or owner"
  ON public.workout_logs FOR SELECT
  TO authenticated
  USING ((select auth.uid()) = user_id OR public.is_assigned_trainer(user_id) OR public.is_owner());
CREATE POLICY "Workout logs insert own or owner"
  ON public.workout_logs FOR INSERT
  TO authenticated
  WITH CHECK ((select auth.uid()) = user_id OR public.is_owner());
CREATE POLICY "Workout logs update own or owner"
  ON public.workout_logs FOR UPDATE
  TO authenticated
  USING ((select auth.uid()) = user_id OR public.is_owner())
  WITH CHECK ((select auth.uid()) = user_id OR public.is_owner());
CREATE POLICY "Workout logs delete own or owner"
  ON public.workout_logs FOR DELETE
  TO authenticated
  USING ((select auth.uid()) = user_id OR public.is_owner());

-- daily_nutrition_logs
DROP POLICY IF EXISTS "Own or trainer or owner nutrition_logs" ON public.daily_nutrition_logs;
CREATE POLICY "Nutrition logs select own or assigned or owner"
  ON public.daily_nutrition_logs FOR SELECT
  TO authenticated
  USING ((select auth.uid()) = user_id OR public.is_assigned_trainer(user_id) OR public.is_owner());
CREATE POLICY "Nutrition logs insert own or owner"
  ON public.daily_nutrition_logs FOR INSERT
  TO authenticated
  WITH CHECK ((select auth.uid()) = user_id OR public.is_owner());
CREATE POLICY "Nutrition logs update own or owner"
  ON public.daily_nutrition_logs FOR UPDATE
  TO authenticated
  USING ((select auth.uid()) = user_id OR public.is_owner())
  WITH CHECK ((select auth.uid()) = user_id OR public.is_owner());
CREATE POLICY "Nutrition logs delete own or owner"
  ON public.daily_nutrition_logs FOR DELETE
  TO authenticated
  USING ((select auth.uid()) = user_id OR public.is_owner());

-- daily_progress & monthly_reports (ensure DELETE/UPDATE strictly own or owner)
DROP POLICY IF EXISTS "Own or trainer or owner daily_progress" ON public.daily_progress;
CREATE POLICY "Daily progress select own or assigned or owner"
  ON public.daily_progress FOR SELECT
  TO authenticated
  USING ((select auth.uid()) = user_id OR public.is_assigned_trainer(user_id) OR public.is_owner());
CREATE POLICY "Daily progress insert own or owner"
  ON public.daily_progress FOR INSERT
  TO authenticated
  WITH CHECK ((select auth.uid()) = user_id OR public.is_owner());
CREATE POLICY "Daily progress update own or owner"
  ON public.daily_progress FOR UPDATE
  TO authenticated
  USING ((select auth.uid()) = user_id OR public.is_owner())
  WITH CHECK ((select auth.uid()) = user_id OR public.is_owner());
CREATE POLICY "Daily progress delete own or owner"
  ON public.daily_progress FOR DELETE
  TO authenticated
  USING ((select auth.uid()) = user_id OR public.is_owner());

DROP POLICY IF EXISTS "Own or trainer or owner monthly_reports" ON public.monthly_reports;
CREATE POLICY "Monthly reports select own or assigned or owner"
  ON public.monthly_reports FOR SELECT
  TO authenticated
  USING ((select auth.uid()) = user_id OR public.is_assigned_trainer(user_id) OR public.is_owner());
CREATE POLICY "Monthly reports insert own or owner"
  ON public.monthly_reports FOR INSERT
  TO authenticated
  WITH CHECK ((select auth.uid()) = user_id OR public.is_owner());
CREATE POLICY "Monthly reports update own or owner"
  ON public.monthly_reports FOR UPDATE
  TO authenticated
  USING ((select auth.uid()) = user_id OR public.is_owner())
  WITH CHECK ((select auth.uid()) = user_id OR public.is_owner());
CREATE POLICY "Monthly reports delete owner only"
  ON public.monthly_reports FOR DELETE
  TO authenticated
  USING (public.is_owner());

-- referrals: allow authenticated members to insert their own referrals & read own referrals
DROP POLICY IF EXISTS "Own referrals" ON public.referrals;
CREATE POLICY "Referrals select own or owner"
  ON public.referrals FOR SELECT
  TO authenticated
  USING ((select auth.uid()) = referrer_id OR public.is_owner());
CREATE POLICY "Referrals insert own"
  ON public.referrals FOR INSERT
  TO authenticated
  WITH CHECK ((select auth.uid()) = referrer_id);

-- notifications
DROP POLICY IF EXISTS "Own notifications" ON public.notifications;
CREATE POLICY "Notifications select own or owner"
  ON public.notifications FOR SELECT
  TO authenticated
  USING ((select auth.uid()) = user_id OR public.is_owner());
CREATE POLICY "Notifications update own read status"
  ON public.notifications FOR UPDATE
  TO authenticated
  USING ((select auth.uid()) = user_id OR public.is_owner())
  WITH CHECK ((select auth.uid()) = user_id OR public.is_owner());
CREATE POLICY "Notifications insert owner only"
  ON public.notifications FOR INSERT
  TO authenticated
  WITH CHECK (public.is_owner());
CREATE POLICY "Notifications delete own or owner"
  ON public.notifications FOR DELETE
  TO authenticated
  USING ((select auth.uid()) = user_id OR public.is_owner());

-- memberships & payments: add explicit WITH CHECK on owner manage policies
DROP POLICY IF EXISTS "Own memberships" ON public.memberships;
DROP POLICY IF EXISTS "Admin manage memberships" ON public.memberships;
CREATE POLICY "Memberships select own or owner"
  ON public.memberships FOR SELECT
  TO authenticated
  USING ((select auth.uid()) = user_id OR public.is_owner());
CREATE POLICY "Memberships manage owner only"
  ON public.memberships FOR ALL
  TO authenticated
  USING (public.is_owner())
  WITH CHECK (public.is_owner());

DROP POLICY IF EXISTS "Own payments" ON public.payments;
DROP POLICY IF EXISTS "Admin manage payments" ON public.payments;
CREATE POLICY "Payments select own or owner"
  ON public.payments FOR SELECT
  TO authenticated
  USING ((select auth.uid()) = user_id OR public.is_owner());
CREATE POLICY "Payments manage owner only"
  ON public.payments FOR ALL
  TO authenticated
  USING (public.is_owner())
  WITH CHECK (public.is_owner());

-- ----------------------------------------------------------------------------
-- 4. PRIVATE SUPABASE STORAGE BUCKETS & OWNERSHIP POLICIES
-- Path convention: {auth.uid()}/{filename}
-- ----------------------------------------------------------------------------
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES
  ('progress-photos', 'progress-photos', false, 5242880, ARRAY['image/jpeg', 'image/png', 'image/webp']),
  ('profile-photos', 'profile-photos', false, 2097152, ARRAY['image/jpeg', 'image/png', 'image/webp'])
ON CONFLICT (id) DO UPDATE
SET public = false,
    file_size_limit = EXCLUDED.file_size_limit,
    allowed_mime_types = EXCLUDED.allowed_mime_types;

DROP POLICY IF EXISTS "Progress photos own select" ON storage.objects;
DROP POLICY IF EXISTS "Progress photos own insert" ON storage.objects;
DROP POLICY IF EXISTS "Progress photos own update" ON storage.objects;
DROP POLICY IF EXISTS "Progress photos own delete" ON storage.objects;

CREATE POLICY "Progress photos own select"
  ON storage.objects FOR SELECT
  TO authenticated
  USING (
    bucket_id = 'progress-photos'
    AND (
      (storage.foldername(name))[1] = (select auth.uid())::text
      OR public.is_owner()
    )
  );

CREATE POLICY "Progress photos own insert"
  ON storage.objects FOR INSERT
  TO authenticated
  WITH CHECK (
    bucket_id = 'progress-photos'
    AND (storage.foldername(name))[1] = (select auth.uid())::text
  );

CREATE POLICY "Progress photos own update"
  ON storage.objects FOR UPDATE
  TO authenticated
  USING (
    bucket_id = 'progress-photos'
    AND (storage.foldername(name))[1] = (select auth.uid())::text
  )
  WITH CHECK (
    bucket_id = 'progress-photos'
    AND (storage.foldername(name))[1] = (select auth.uid())::text
  );

CREATE POLICY "Progress photos own delete"
  ON storage.objects FOR DELETE
  TO authenticated
  USING (
    bucket_id = 'progress-photos'
    AND (
      (storage.foldername(name))[1] = (select auth.uid())::text
      OR public.is_owner()
    )
  );

DROP POLICY IF EXISTS "Profile photos own select" ON storage.objects;
DROP POLICY IF EXISTS "Profile photos own insert" ON storage.objects;
DROP POLICY IF EXISTS "Profile photos own update" ON storage.objects;
DROP POLICY IF EXISTS "Profile photos own delete" ON storage.objects;

CREATE POLICY "Profile photos own select"
  ON storage.objects FOR SELECT
  TO authenticated
  USING (
    bucket_id = 'profile-photos'
    AND (
      (storage.foldername(name))[1] = (select auth.uid())::text
      OR public.is_owner()
      OR public.is_trainer()
    )
  );

CREATE POLICY "Profile photos own insert"
  ON storage.objects FOR INSERT
  TO authenticated
  WITH CHECK (
    bucket_id = 'profile-photos'
    AND (storage.foldername(name))[1] = (select auth.uid())::text
  );

CREATE POLICY "Profile photos own update"
  ON storage.objects FOR UPDATE
  TO authenticated
  USING (
    bucket_id = 'profile-photos'
    AND (storage.foldername(name))[1] = (select auth.uid())::text
  )
  WITH CHECK (
    bucket_id = 'profile-photos'
    AND (storage.foldername(name))[1] = (select auth.uid())::text
  );

CREATE POLICY "Profile photos own delete"
  ON storage.objects FOR DELETE
  TO authenticated
  USING (
    bucket_id = 'profile-photos'
    AND (
      (storage.foldername(name))[1] = (select auth.uid())::text
      OR public.is_owner()
    )
  );
