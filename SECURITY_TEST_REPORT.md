# Royal Gym — Security Test Report (`SECURITY_TEST_REPORT.md`)

**Date:** 2026-12-20  
**Environment:** Live Supabase (`gyosnhwxvcgyacckfdzq`)  
**Test Scripts:** `auth_test_suite.cjs`, `rls_isolation_test.cjs`

---

## 1. Authentication Test Results (11 / 11 Passed)

| # | Test | Status | Actual Result |
| :---: | :--- | :---: | :--- |
| 1 | Empty email | **PASS** | Blocked (`Please enter your email address.`) |
| 2 | Invalid / fake email format (`thakjBWEU.@GMAIL.COM`, `mailinator.com`, `gmial.com`, etc.) | **PASS** | All 6 malformed/fake emails blocked |
| 3 | Access dashboard without login | **PASS** | Blocked (no active session) |
| 4 | Register new member | **PASS** | Account created (`id=c37850bb-6753-4c0f-a3e5-92a3b46ccf3e`) |
| 5 | Cannot self-assign owner/admin role on signup | **PASS** | `profile.role=member`, `user_roles.role=member` |
| 6 | Register duplicate email | **PASS** | Blocked (`User already registered`) |
| 7 | Wrong password | **PASS** | Blocked (`Invalid login credentials`) |
| 8 | Login with correct password | **PASS** | Session active |
| 9 | Refresh after login | **PASS** | Session remained valid after reload |
| 10 | Password reset | **PASS** | Reset link flow succeeded |
| 11 | Logout | **PASS** | Session ended cleanly |

---

## 2. Live Member A vs. Member B RLS & IDOR Test Results (22 / 22 PASSED)

| Category | Test | Status | Actual Result |
| :--- | :--- | :---: | :--- |
| UNAUTH | Anon SELECT `profiles` | **PASS** | `rows=0` |
| UNAUTH | Anon SELECT `progress_logs` | **PASS** | `rows=0` |
| UNAUTH | Anon SELECT `fitness_profiles` | **PASS** | `rows=0` |
| UNAUTH | Anon SELECT `daily_progress` | **PASS** | `rows=0` |
| UNAUTH | Anon SELECT `monthly_reports` | **PASS** | `rows=0` |
| UNAUTH | Anon SELECT `workout_logs` | **PASS** | `rows=0` |
| UNAUTH | Anon SELECT `payments` | **PASS** | `rows=0` |
| UNAUTH | Anon SELECT `memberships` | **PASS** | `rows=0` |
| MEMBER A | Account created & authenticated | **PASS** | `id=a1519e5d-864b-4bba-b41c-311d4aec905a` (cleaned up) |
| MEMBER A | INSERT own `progress_logs` | **PASS** | Inserted & verified |
| MEMBER A | UPSERT own `daily_progress` | **PASS** | Upserted & verified |
| MEMBER A | UPDATE own `progress_logs` | **PASS** | Updated own row |
| MEMBER B | Account created & authenticated | **PASS** | `id=cfab93c0-448d-4fa9-a646-74cb7686c790` (cleaned up) |
| IDOR | Member B SELECT Member A `progress_logs` | **PASS** | `rows=0` |
| IDOR | Member B SELECT Member A `daily_progress` | **PASS** | `rows=0` |
| IDOR | Member B SELECT Member A `profiles` | **PASS** | `rows=0` |
| IDOR | Member B UPDATE Member A `progress_logs` | **PASS** | `rowsAffected=0` |
| IDOR | Member B DELETE Member A `progress_logs` | **PASS** | `rowsDeleted=0` |
| IDOR | Member B INSERT with Member A `user_id` | **PASS** | Blocked by RLS |
| RBAC | Member B self-escalate `user_roles` → `owner` | **PASS** | Blocked by RLS |
| RBAC | Member B self-escalate `profiles.role` → `owner` | **PASS** | Blocked (`Cannot change account role`) |
| STORAGE | Member B upload into Member A folder | **PASS** | Blocked (`mime type text/plain;charset=UTF-8 is not supported` & private bucket RLS) |

---

## 3. Build Verification

- `npm run build` (`tsc -b && vite build`): **PASS** (`3.01s`, exit code `0`).

---

## 4. Remaining Manual Dashboard Actions

- Enable **Confirm email** in **Supabase Dashboard → Authentication → Providers → Email**.
- Enable **Google OAuth** in **Supabase Dashboard → Authentication → Providers → Google** using your Google Cloud OAuth Client ID and Client Secret.
