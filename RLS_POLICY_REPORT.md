# Royal Gym — RLS Policy & Storage Report (`RLS_POLICY_REPORT.md`)

**Date:** 2026-12-20  
**Project:** Royal Fitness Studio (`gyosnhwxvcgyacckfdzq`)  
**Migration:** `supabase/migrations/005_rls_privacy_hardening_and_storage.sql`

---

## 1. RBAC Helper Functions (Source of Truth = `public.user_roles`)

| Function | Logic | Execution Grants |
| :--- | :--- | :--- |
| `public.is_owner()` | Checks `EXISTS (SELECT 1 FROM public.user_roles WHERE user_id = (select auth.uid()) AND role = 'owner')` | `authenticated` only (revoked from `PUBLIC`, `anon`) |
| `public.is_admin()` | Delegates to `public.is_owner()` | `authenticated` only |
| `public.is_trainer()` | Checks `public.user_roles` for `role = 'trainer'` | `authenticated` only |
| `public.is_assigned_trainer(target_member_id)` | Checks `public.trainer_assignments` where `trainer_id = (select auth.uid()) AND member_id = target_member_id AND active = TRUE` | `authenticated` only |
| `public.protect_profile_privileged_fields()` | `BEFORE UPDATE` trigger on `public.profiles` preventing non-owners from modifying `id`, `role`, or `assigned_trainer` | Revoked from `PUBLIC`, `anon`, `authenticated` |

---

## 2. Table Ownership & Policy Matrix (After Migration `005`)

| Table | Ownership Column | SELECT | INSERT | UPDATE | DELETE |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `public.profiles` | `id` | Own, assigned trainer, owner | Trigger `handle_new_user()` | Own or owner (`USING` + `WITH CHECK` + trigger locks `role`/`id`) | Service role / cascade |
| `public.user_roles` | `user_id` | Own or owner | Owner only | Owner only | Owner only |
| `public.fitness_profiles` | `user_id` | Own, assigned trainer, owner | Own or owner | Own or owner | Owner only |
| `public.health_screenings` | `user_id` | Own, assigned trainer, owner | Own or owner | Own or owner | Owner only |
| `public.body_metrics` | `user_id` | Own, assigned trainer, owner | Own or owner | Own or owner | Own or owner |
| `public.progress_logs` | `user_id` | Own, assigned trainer, owner | Own or owner | Own or owner | Own or owner |
| `public.workout_logs` | `user_id` | Own, assigned trainer, owner | Own or owner | Own or owner | Own or owner |
| `public.daily_nutrition_logs` | `user_id` | Own, assigned trainer, owner | Own or owner | Own or owner | Own or owner |
| `public.daily_progress` | `user_id` | Own, assigned trainer, owner | Own or owner | Own or owner | Own or owner |
| `public.monthly_reports` | `user_id` | Own, assigned trainer, owner | Own or owner | Own or owner | Owner only |
| `public.memberships` | `user_id` | Own or owner | Owner only | Owner only | Owner only |
| `public.payments` | `user_id` | Own or owner | Owner only | Owner only | Owner only |
| `public.referrals` | `referrer_id` | Own or owner | Own only (`referrer_id = auth.uid()`) | Owner only | Owner only |
| `public.notifications` | `user_id` | Own or owner | Owner only | Own or owner | Own or owner |
| `public.meal_items` | via `meal_plans.member_id` | Own, assigned trainer, owner | Own, assigned trainer, owner | Own, assigned trainer, owner | Own, assigned trainer, owner |
| `public.workout_days` | via `workout_plans.member_id` | Own, assigned trainer, owner | Own, assigned trainer, owner | Own, assigned trainer, owner | Own, assigned trainer, owner |
| `public.workout_exercises` | via `workout_days` → `workout_plans.member_id` | Own, assigned trainer, owner | Own, assigned trainer, owner | Own, assigned trainer, owner | Own, assigned trainer, owner |

---

## 3. Private Storage Buckets & Policies

| Bucket | Public | Size Limit | Allowed MIME Types | Path Convention | Access Rule |
| :--- | :---: | :---: | :--- | :--- | :--- |
| `progress-photos` | `false` | 5 MB | `image/jpeg`, `image/png`, `image/webp` | `{auth.uid()}/{filename}` | Select/Delete: owner folder or `is_owner()`. Insert/Update: own folder only. |
| `profile-photos` | `false` | 2 MB | `image/jpeg`, `image/png`, `image/webp` | `{auth.uid()}/{filename}` | Select: own folder, `is_owner()`, or `is_trainer()`. Insert/Update: own folder only. |
