# Royal Gym — Deployment Security Checklist (`DEPLOYMENT_SECURITY_CHECKLIST.md`)

**Status:** **READY FOR PRODUCTION** once items 2 & 3 (Auth provider toggles in Dashboard) are completed. All database/RLS/Edge Function items are deployed and verified **22 / 22 PASS**.

---

## Pre-Deployment Checklist

- [x] **1. Apply Migration `005` (CRITICAL)**
  - Applied `supabase/migrations/005_rls_privacy_hardening_and_storage.sql` to `gyosnhwxvcgyacckfdzq` via Supabase CLI.
  - Re-ran Member A vs. Member B security test: **22 / 22 PASS** (`profiles.role` self-escalation blocked with `Cannot change account role`).
- [ ] **2. Enable Email Confirmation (HIGH — Manual Dashboard Toggle)**
  - **Supabase Dashboard → Authentication → Providers → Email → Confirm email = ON**.
- [ ] **3. Enable Google OAuth (HIGH — Requires your Google Cloud OAuth Credentials)**
  - **Supabase Dashboard → Authentication → Providers → Google → ON** with Google Cloud OAuth Client ID and Client Secret.
  - Authorized redirect URI: `https://gyosnhwxvcgyacckfdzq.supabase.co/auth/v1/callback`.
- [x] **4. Redeploy Hardened Edge Functions (HIGH)**
  - Deployed `ai-coach` and `send-email` to `gyosnhwxvcgyacckfdzq` via Supabase CLI.
- [x] **5. Clean Up Test Users**
  - Deleted all 5 automated test accounts from `auth.users` (`c37850bb...`, `2d34a4e6...`, `e1cd0bce...`, `a1519e5d...`, `cfab93c0...`).
- [x] **6. Secrets Protection**
  - `.env`, `.env.*.local`, and `supabase/.temp` are listed in `.gitignore`.
  - No `service_role` key is present anywhere in frontend source code.
- [x] **7. Frontend Auth State Isolation**
  - `MemberPortalModal.tsx` clears all member-specific state and `royal_member_*` `localStorage` keys on logout/`SIGNED_OUT`.
- [x] **8. Production Build**
  - `npm run build` (`tsc -b && vite build`) passes cleanly with exit code `0`.
- [ ] **9. Final Production Verification**
  - Serve production build via `npm run preview` (or deploy over HTTPS) and run final Lighthouse & manual Member A / Member B checks.
