# Royal Gym — Authentication & Security Audit (`AUTH_SECURITY_AUDIT.md`)

**Date:** 2026-12-20  
**Project:** Royal Fitness Studio (`gyosnhwxvcgyacckfdzq`)  
**Scope:** Full React/Vite frontend, Supabase Auth, PostgreSQL schema/migrations (`001`–`004`), Storage, and Edge Functions (`ai-coach`, `send-email`).

---

## 1. Executive Summary

Royal Fitness Studio already uses **Supabase Auth** (`@supabase/supabase-js`) and has **PostgreSQL Row Level Security (RLS)** enabled across all 34 `public` tables. However, the audit identified **3 Critical**, **3 High**, and **2 Medium** security gaps that must be closed to guarantee strict Member A vs. Member B data isolation.

---

## 2. Existing Architecture Inventory

- **Frontend Auth Layer:** `src/lib/auth.ts`, `src/lib/supabase.ts`
- **Member Portal:** `src/components/Platform/MemberPortalModal.tsx`
- **Owner/Admin Portal:** `src/components/Platform/AdminDashboardModal.tsx`
- **FitTrack AI Studio:** `src/components/UI/FitTrackModal.tsx`, `public/fittrack/`
- **Data Access Layers:** `src/lib/platformStore.ts`, `src/lib/supabasePlatform.ts`
- **SQL Migrations:**
  - `supabase/migrations/001_royal_gym_platform.sql`
  - `supabase/migrations/002_production_platform.sql`
  - `supabase/migrations/003_daily_progress_and_monthly_reports.sql`
  - Applied live: `004_security_and_rls_hardening`
- **Edge Functions:**
  - `supabase/functions/ai-coach/index.ts`
  - `supabase/functions/send-email/index.ts`

---

## 3. Audit Findings

### Critical

1. **Privilege Escalation via `public.profiles` UPDATE Policy (`001_royal_gym_platform.sql` & `002_production_platform.sql`)**
   - **Finding:** Policy `"Users update own profile"` uses `USING (auth.uid() = id OR public.is_admin())` with **no `WITH CHECK`** clause and no column-level guard. Meanwhile `public.is_owner()` and `public.is_trainer()` check `public.profiles.role` in addition to `public.user_roles.role`.
   - **Impact:** An authenticated member could call `supabase.from('profiles').update({ role: 'owner' }).eq('id', auth.uid())` and gain full Owner access across every member's private data.
   - **Remediation:** Move all role checks strictly to `public.user_roles`, add a `BEFORE UPDATE` trigger on `public.profiles` blocking non-owners from changing `id`, `role`, or `assigned_trainer`, and add `WITH CHECK` on the UPDATE policy.

2. **Cross-Account State Leakage via `localStorage` (`src/lib/platformStore.ts` & `MemberPortalModal.tsx`)**
   - **Finding:** `progress_logs` (`fetchProgressLogs`, `addProgressLog`) and `referrals` (`fetchReferrals`, `createReferral`) in `platformStore.ts` read/write directly to shared browser `localStorage` keys instead of Supabase scoped by `auth.uid()`. Furthermore, `MemberPortalModal.tsx` does not clear member state arrays (`memberships`, `payments`, `workouts`, `nutrition`, `progress`, `referrals`) on logout or account switch.
   - **Impact:** If Member A logs out and Member B logs in on the same device, Member B sees Member A's body measurements, progress history, and referrals.
   - **Remediation:** Wire `progress_logs` and `referrals` to live Supabase tables scoped by `auth.uid()`, and clear all member state immediately on logout/account change.

3. **Unauthenticated Edge Functions (`ai-coach` & `send-email`)**
   - **Finding:** Neither `supabase/functions/ai-coach/index.ts` nor `supabase/functions/send-email/index.ts` verifies the caller's Supabase JWT. `send-email` also uses `SUPABASE_SERVICE_ROLE_KEY` and interpolates user variables directly into HTML email bodies without escaping.
   - **Impact:** Anyone can invoke `ai-coach` (API abuse) or `send-email` (arbitrary email spamming / HTML injection).
   - **Remediation:** Require a valid `Authorization: Bearer <JWT>` header verified with `supabase.auth.getUser()`, restrict `send-email` to authenticated owner/trainer or self-events, and HTML-escape all template variables.

### High

4. **Missing Explicit `WITH CHECK` Clauses & Ownership Guards on `FOR ALL` Policies**
   - **Finding:** Several `FOR ALL` policies in `001`/`002`/`003` lack explicit `WITH CHECK` verifying `(select auth.uid()) = user_id`, and `is_admin()`/`is_owner()` use `auth.uid()` without scalar subquery caching.
   - **Remediation:** Add explicit `USING` and `WITH CHECK` clauses on all private member tables in migration `005_rls_privacy_hardening_and_storage.sql`.

5. **Missing Private Storage Buckets & Ownership Policies**
   - **Finding:** No Supabase Storage buckets exist yet for `profile-photos` or `progress-photos`.
   - **Remediation:** Create private buckets (`public = false`) with MIME/size limits and strict `storage.objects` policies enforcing `(storage.foldername(name))[1] = (select auth.uid())::text`.

6. **FitTrack Studio `localStorage` Session Bypass (`FitTrackModal.tsx`)**
   - **Finding:** `FitTrackModal.tsx` still allows entering a name/email stored in `localStorage` (`royal_member_name`) independently of Supabase Auth.
   - **Remediation:** Prefer authenticated Supabase session identity and clear `royal_member_*` keys on sign-out.

### Medium

7. **Email Confirmation & Rate-Limit UX**
   - **Finding:** Live testing showed Supabase currently has **Confirm email = OFF** (sign-up returns `session=true` immediately). Rate-limit errors (`429` / `over_email_send_rate_limit`) should show a clear cooldown message in `auth.ts`.
   - **Remediation:** Add rate-limit message handling in `src/lib/auth.ts`. **Manual Dashboard Action Required:** Enable **Confirm email** in Supabase Dashboard → Authentication → Providers → Email.

8. **Member Data Filtering in `MemberPortalModal.tsx`**
   - **Finding:** `myMemberships`, `myPayments`, `myWorkouts`, `myNutrition` filter client-side by `member_name` string instead of `user_id` / `member_id` UUID (in addition to RLS).
   - **Remediation:** Rely on authenticated `user_id` / `member_id` filtering alongside RLS enforcement.

---

## 4. Non-Destructive Action Plan

All fixes are **additive and non-destructive** (no tables dropped, no existing user records deleted):
1. Apply `supabase/migrations/005_rls_privacy_hardening_and_storage.sql` (in Supabase SQL Editor once approved, since the MCP plugin OAuth requires reconnection).
2. Harden `supabase/functions/ai-coach/index.ts` and `supabase/functions/send-email/index.ts`.
3. Update `src/lib/auth.ts`, `src/lib/platformStore.ts`, and `src/components/Platform/MemberPortalModal.tsx`.
4. Run live Member A vs. Member B isolation & unauthorized-access tests and record results in `SECURITY_TEST_REPORT.md`.
