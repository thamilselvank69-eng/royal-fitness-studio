# Royal Gym — Authentication Implementation Report (`AUTH_IMPLEMENTATION_REPORT.md`)

**Date:** 2026-12-20  
**Project:** Royal Fitness Studio (`gyosnhwxvcgyacckfdzq`)

---

## 1. Files Created / Modified

| File | Change Summary |
| :--- | :--- |
| `src/lib/auth.ts` | Hardened `validateRealEmail()` (strict local-part check, blocks trailing/leading/consecutive dots, disposable domains, and common typos); wired into `signUpMember`, `signInMember`, and `sendPasswordReset`; added rate-limit error messaging (`429` / `over_email_send_rate_limit`); enhanced `signInWithGoogle()` with `prompt: 'select_account'` and clear error handling; added query error logging in `getCurrentAuthContext()`. |
| `src/components/Platform/MemberPortalModal.tsx` | Added **Continue with Google** OAuth button (with official SVG icon) to Sign In and Create Account views; added `clearMemberState()` to wipe all member arrays (`memberships`, `payments`, `workouts`, `nutrition`, `progress`, `referrals`), measurement inputs, and `royal_member_*` `localStorage` keys on logout and `SIGNED_OUT`. |
| `src/components/Platform/AdminDashboardModal.tsx` | Upgraded Owner Portal sign-in form with **Continue with Google** button and clean status display (removed confusing `(role: member)` suffix). |
| `src/components/UI/FitTrackModal.tsx` | Enforced `validateRealEmail()` on studio login input and ensured consistent dark-gold UI styling. |
| `supabase/functions/ai-coach/index.ts` | Added mandatory Supabase JWT authentication (`Authorization: Bearer <JWT>` verified via `supabase.auth.getUser()`). Rejects unauthenticated callers with HTTP `401`. |
| `supabase/functions/send-email/index.ts` | Added mandatory Supabase JWT authentication, RBAC check (`owner`/`trainer` or self-only `welcome`/`password_changed`), and HTML escaping (`escapeHtml()`) on all template variables to prevent HTML injection. |
| `supabase/migrations/005_rls_privacy_hardening_and_storage.sql` | Non-destructive migration that closes the live `profiles.role` self-escalation bug, moves RBAC source of truth strictly to `public.user_roles`, adds explicit `USING` + `WITH CHECK` policies with `(select auth.uid())`, and creates private Storage buckets (`progress-photos`, `profile-photos`) with per-user folder policies. |

---

## 2. Authentication Flow

- **Identity Provider:** Supabase Auth (`auth.users`) — no plaintext passwords or custom auth tables.
- **Registration (`signUpMember`):** Validates full name, strict email format/domain, and minimum 8-char password. Database trigger `handle_new_user()` always assigns `role = 'member'` in both `public.profiles` and `public.user_roles`.
- **Login (`signInMember` & `signInWithGoogle`):** Uses Supabase email/password or Google OAuth (`select_account`). Handles `email_not_confirmed`, `invalid_credentials`, and rate limits cleanly.
- **Password Reset (`sendPasswordReset` / `updatePassword`):** Uses Supabase Auth recovery link redirecting to `/?reset=true`, handled inside `MemberPortalModal.tsx`.
- **Session Management & Account Switching:** Persisted via Supabase client; `SIGNED_OUT` and manual logout immediately invoke `clearMemberState()` so the next account never sees previous state.

---

## 3. Manual Actions Required in Supabase Dashboard

1. **Apply Migration `005`:** Open **Supabase Dashboard → SQL Editor**, paste the contents of `supabase/migrations/005_rls_privacy_hardening_and_storage.sql`, and click **Run** to close the live `profiles.role` self-escalation vulnerability and create the private Storage buckets.
2. **Enable Email Confirmation:** **Authentication → Providers → Email → Confirm email = ON** (prevents sign-in with non-existent `@gmail.com` addresses).
3. **Enable Google OAuth:** **Authentication → Providers → Google → ON** with your Google Cloud OAuth Client ID and Client Secret (`https://gyosnhwxvcgyacckfdzq.supabase.co/auth/v1/callback`).
4. **Reset Test Role:** Delete test accounts (`2d34a4e6-62f8-4c19-bfa5-a6462b1c7665`, `e1cd0bce-f0c6-4920-a559-2fb89bf2f30c`, `c37850bb-6753-4c0f-a3e5-92a3b46ccf3e`) from **Authentication → Users** (and verify `profiles.role` of any non-owner account is `'member'`).
5. **Redeploy Edge Functions:** Redeploy `ai-coach` and `send-email` with JWT verification enabled.
