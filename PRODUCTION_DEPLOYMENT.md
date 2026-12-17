# Royal Gym — Production Deployment & Verification Guide

## 1. Environment Variables
Configure these in **Cloudflare Pages** (or your hosting provider) for the frontend, and in **Supabase Edge Functions Secrets** for backend functions. Never commit `.env` or expose `SUPABASE_SERVICE_ROLE_KEY` or `RESEND_API_KEY` in frontend code.

### Frontend (`.env` / Hosting)
- `VITE_SUPABASE_URL` — Your Supabase project URL (`https://gyosnhwxvcgyacckfdzq.supabase.co`)
- `VITE_SUPABASE_ANON_KEY` — Your Supabase public anon key
- `VITE_RAZORPAY_KEY_ID` — (Optional) Razorpay public key ID

### Backend (Supabase Edge Function Secrets)
- `RESEND_API_KEY` — Resend API key for transactional emails
- `SUPABASE_URL` — Automatically provided by Supabase
- `SUPABASE_SERVICE_ROLE_KEY` — Automatically provided by Supabase

---

## 2. Database & RLS Verification
1. Migrations `001_royal_gym_platform.sql` and `002_production_platform.sql` are applied to `gyosnhwxvcgyacckfdzq`.
2. Promote your Owner account in Supabase SQL Editor:
   ```sql
   UPDATE public.profiles SET role = 'owner' WHERE email = 'your-owner-email@example.com';
   UPDATE public.user_roles SET role = 'owner' WHERE user_id = (SELECT id FROM public.profiles WHERE email = 'your-owner-email@example.com');
   ```
3. **RLS Test Checklist**:
   - Sign in as **Member A**: verify you can read/write your own `fitness_profiles`, `workout_logs`, `body_metrics`, and cannot read Member B's records.
   - Sign in as **Member A**: verify `AdminDashboardModal` displays **Owner Access Required**.
   - Sign in as **Owner**: verify `AdminDashboardModal` loads CRM leads, memberships, and analytics.

---

## 3. Supabase Auth & Resend Setup
1. In **Supabase Dashboard → Authentication → URL Configuration**, add your production domain (e.g., `https://royalgym.in/**`) to **Redirect URLs**.
2. In **Supabase Dashboard → Edge Functions → Secrets**, add `RESEND_API_KEY`.
3. Deploy the email function:
   ```powershell
   npx supabase login
   npx supabase functions deploy send-email --project-ref gyosnhwxvcgyacckfdzq
   ```

---

## 4. Build & Deploy (Cloudflare Pages / GitHub)
1. Push your repository to GitHub.
2. Connect the repository to **Cloudflare Pages**:
   - **Build command**: `npm run build`
   - **Build output directory**: `dist`
3. Add `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` in Cloudflare Pages → **Settings → Environment variables**.
