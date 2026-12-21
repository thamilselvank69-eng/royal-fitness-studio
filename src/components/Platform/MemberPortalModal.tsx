import React, { useState, useEffect } from 'react';
import {
  X, User, Dumbbell, Apple, Activity, Gift, LogOut, Copy, Check, Plus, ShieldCheck,
  Eye, EyeOff, Loader2, MailCheck, KeyRound
} from 'lucide-react';
import {
  fetchMemberships, fetchPayments, fetchWorkoutPlans, fetchNutritionPlans,
  fetchProgressLogs, addProgressLog, fetchReferrals, createReferral
} from '../../lib/platformStore';
import { supabase, isSupabaseConfigured } from '../../lib/supabase';
import {
  signInMember,
  signInWithGoogle,
  signUpMember,
  sendPasswordReset,
  updatePassword,
  verifyEmailOtp,
  resendSignupOtp,
  signOutMember,
  getCurrentAuthContext,
  type AuthUserContext,
} from '../../lib/auth';
import { createWhatsAppUrl } from '../../data/business';
import type {
  MembershipRecord, PaymentRecord, WorkoutPlan, NutritionPlan, ProgressLog, ReferralRecord
} from '../../types/platform';

interface MemberPortalModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const MemberPortalModal: React.FC<MemberPortalModalProps> = ({ isOpen, onClose }) => {
  const [memberName, setMemberName] = useState<string>('');
  const [memberPhone, setMemberPhone] = useState<string>('');
  const [, setAuthContext] = useState<AuthUserContext | null>(null);
  const [authMode, setAuthMode] = useState<'signin' | 'signup' | 'forgot' | 'verify-otp' | 'reset-password'>('signin');
  const [emailInput, setEmailInput] = useState('');
  const [passwordInput, setPasswordInput] = useState('');
  const [confirmPasswordInput, setConfirmPasswordInput] = useState('');
  const [otpInput, setOtpInput] = useState('');
  const [loginNameInput, setLoginNameInput] = useState('');
  const [loginPhoneInput, setLoginPhoneInput] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [canResendVerification, setCanResendVerification] = useState(false);
  const [authError, setAuthError] = useState('');
  const [authSuccess, setAuthSuccess] = useState('');

  const [tab, setTab] = useState<'overview' | 'plans' | 'progress' | 'referrals'>('overview');
  const [memberships, setMemberships] = useState<MembershipRecord[]>([]);
  const [payments, setPayments] = useState<PaymentRecord[]>([]);
  const [workouts, setWorkouts] = useState<WorkoutPlan[]>([]);
  const [nutrition, setNutrition] = useState<NutritionPlan[]>([]);
  const [progress, setProgress] = useState<ProgressLog[]>([]);
  const [referrals, setReferrals] = useState<ReferralRecord[]>([]);

  // Progress form
  const [weightKg, setWeightKg] = useState('');
  const [waistCm, setWaistCm] = useState('');
  const [chestCm, setChestCm] = useState('');
  const [armCm, setArmCm] = useState('');
  const [photoConsent, setPhotoConsent] = useState(false);

  // Referral form
  const [refFriendName, setRefFriendName] = useState('');
  const [refFriendPhone, setRefFriendPhone] = useState('');
  const [copiedCode, setCopiedCode] = useState(false);

  const referralCode = memberName
    ? `ROYAL-${memberName.replace(/[^A-Za-z0-9]/g, '').slice(0, 5).toUpperCase()}`
    : 'ROYAL-MEMBER';

  const loadMemberData = async () => {
    const [m, p, w, n] = await Promise.all([
      fetchMemberships(),
      fetchPayments(),
      fetchWorkoutPlans(),
      fetchNutritionPlans(),
    ]);
    setMemberships(m);
    setPayments(p);
    setWorkouts(w);
    setNutrition(n);
    setProgress(fetchProgressLogs());
    setReferrals(fetchReferrals());
  };

  useEffect(() => {
    if (!isOpen) return;
    let mounted = true;
    const params = new URLSearchParams(window.location.search);
    if (params.get('reset') === 'true') {
      setAuthMode('reset-password');
      setAuthError('');
      setAuthSuccess('Please enter your new password below.');
    }

    void (async () => {
      const ctx = await getCurrentAuthContext();
      if (!mounted) return;
      if (ctx && params.get('reset') !== 'true') {
        setAuthContext(ctx);
        setMemberName(ctx.fullName);
        setMemberPhone(ctx.phone || '');
        await loadMemberData();
      }
    })();

    const authListener = supabase?.auth.onAuthStateChange((event) => {
      if (!mounted) return;
      if (event === 'PASSWORD_RECOVERY') {
        setAuthMode('reset-password');
        setMemberName('');
        setAuthError('');
        setAuthSuccess('Password recovery verified. Enter your new password below.');
      } else if (event === 'SIGNED_OUT') {
        clearMemberState();
      }
    });

    return () => {
      mounted = false;
      authListener?.data.subscription.unsubscribe();
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const handleResendVerification = async () => {
    if (!emailInput.trim()) {
      setAuthError('Please enter your email address first.');
      return;
    }
    setIsSubmitting(true);
    setAuthError('');
    setAuthSuccess('');
    const res = await resendSignupOtp(emailInput);
    setIsSubmitting(false);
    if (!res.ok) {
      setAuthError(res.error || 'Failed to resend verification email.');
      return;
    }
    setAuthSuccess('Verification email & 6-digit code sent! Please check your inbox.');
    setCanResendVerification(false);
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;
    setAuthError('');
    setAuthSuccess('');
    setCanResendVerification(false);

    if (!isSupabaseConfigured) {
      setAuthError('Supabase authentication is not configured in this environment.');
      return;
    }

    setIsSubmitting(true);
    try {
      if (authMode === 'forgot') {
        const res = await sendPasswordReset(emailInput);
        if (!res.ok) {
          setAuthError(res.error || 'Failed to send password reset email.');
          return;
        }
        setAuthSuccess('Password reset link sent! Please check your email inbox.');
        return;
      }

      if (authMode === 'reset-password') {
        if (passwordInput !== confirmPasswordInput) {
          setAuthError('Passwords do not match.');
          return;
        }
        const res = await updatePassword(passwordInput);
        if (!res.ok) {
          setAuthError(res.error || 'Failed to update password.');
          return;
        }
        if (window.location.search.includes('reset=true')) {
          window.history.replaceState({}, '', window.location.pathname);
        }
        setPasswordInput('');
        setConfirmPasswordInput('');
        setAuthMode('signin');
        setAuthSuccess('Password updated successfully! You can now sign in with your new password.');
        return;
      }

      if (authMode === 'verify-otp') {
        const res = await verifyEmailOtp(emailInput, otpInput);
        if (!res.ok || !res.data) {
          setAuthError(res.error || 'Invalid or expired verification code.');
          return;
        }
        setAuthContext(res.data);
        setMemberName(res.data.fullName);
        setMemberPhone(res.data.phone || '');
        setOtpInput('');
        await loadMemberData();
        return;
      }

      if (authMode === 'signup') {
        if (passwordInput !== confirmPasswordInput) {
          setAuthError('Passwords do not match. Please re-enter your password.');
          return;
        }
        const res = await signUpMember({
          fullName: loginNameInput,
          email: emailInput,
          phone: loginPhoneInput,
          password: passwordInput,
        });
        if (!res.ok) {
          setAuthError(res.error || 'Registration failed.');
          return;
        }
        if (res.data?.needsVerification) {
          setAuthSuccess('Account created! Check your email for the verification link or enter the 6-digit code below.');
          setAuthMode('verify-otp');
          return;
        }
        const ctx = await getCurrentAuthContext();
        if (ctx) {
          setAuthContext(ctx);
          setMemberName(ctx.fullName);
          setMemberPhone(ctx.phone || '');
          await loadMemberData();
        }
        return;
      }

      const res = await signInMember({
        email: emailInput,
        password: passwordInput,
      });
      if (!res.ok || !res.data) {
        setAuthError(res.error || 'Invalid login credentials.');
        if (res.errorCode === 'email_not_confirmed') {
          setCanResendVerification(true);
        }
        return;
      }
      setAuthContext(res.data);
      setMemberName(res.data.fullName);
      setMemberPhone(res.data.phone || '');
      await loadMemberData();
    } finally {
      setIsSubmitting(false);
    }
  };

  const clearMemberState = () => {
    setAuthContext(null);
    setMemberName('');
    setMemberPhone('');
    setMemberships([]);
    setPayments([]);
    setWorkouts([]);
    setNutrition([]);
    setProgress([]);
    setReferrals([]);
    setWeightKg('');
    setChestCm('');
    setWaistCm('');
    setArmCm('');
    setPhotoConsent(false);
    setRefFriendName('');
    setRefFriendPhone('');
    try {
      localStorage.removeItem('royal_member_name');
      localStorage.removeItem('royal_member_contact');
      localStorage.removeItem('royal_member_phone');
    } catch {
      // ignore storage errors
    }
  };

  const handleLogout = async () => {
    await signOutMember();
    clearMemberState();
  };

  const myMemberships = memberships.filter(
    (m) => m.member_name.toLowerCase() === memberName.toLowerCase() || m.member_phone === memberPhone
  );
  const myPayments = payments.filter((p) => p.member_name.toLowerCase() === memberName.toLowerCase());
  const myWorkouts = workouts.filter((w) => w.member_name.toLowerCase() === memberName.toLowerCase());
  const myNutrition = nutrition.filter((n) => n.member_name.toLowerCase() === memberName.toLowerCase());

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-md p-1.5 sm:p-4">
      <div className="relative w-full max-w-4xl max-h-[95vh] sm:max-h-[90vh] bg-[#0B0B0B] border border-[#D4AF37]/40 rounded-2xl overflow-hidden shadow-2xl flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-3.5 bg-[#121212] border-b border-[#D4AF37]/30">
          <div className="flex items-center space-x-2">
            <User className="w-5 h-5 text-[#F4C542]" />
            <span className="font-heading text-base font-black text-[#F4C542] uppercase tracking-wider">
              ROYAL MEMBER PORTAL
            </span>
          </div>
          <div className="flex items-center space-x-2">
            {memberName && (
              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex items-center space-x-1 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-xs text-[#B8B8B8] hover:text-white"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Logout</span>
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              className="p-1.5 rounded-lg bg-red-500/10 text-red-400 border border-red-500/30"
              aria-label="Close Member Portal"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-5">
          {!memberName ? (
            <form onSubmit={handleLogin} className="max-w-md mx-auto space-y-4 py-6">
              <div className="text-center mb-4">
                <h3 className="text-xl font-black text-white font-heading uppercase">
                  {authMode === 'signup'
                    ? 'Create Member Account'
                    : authMode === 'forgot'
                    ? 'Reset Password'
                    : authMode === 'verify-otp'
                    ? 'Verify Your Email'
                    : authMode === 'reset-password'
                    ? 'Set New Password'
                    : 'Member Sign In'}
                </h3>
                <p className="text-xs text-[#B8B8B8] mt-1">
                  Access your membership, workout &amp; diet plans, progress charts, and referral rewards.
                </p>
              </div>

              {/* Mode Switcher */}
              {authMode !== 'reset-password' && authMode !== 'verify-otp' && (
                <div className="grid grid-cols-3 gap-2 p-1 rounded-xl bg-[#141414] border border-white/10">
                  {[
                    { id: 'signin', label: 'Sign In' },
                    { id: 'signup', label: 'Create Account' },
                    { id: 'forgot', label: 'Forgot Password' },
                  ].map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => {
                        setAuthMode(m.id as typeof authMode);
                        setAuthError('');
                        setAuthSuccess('');
                        setCanResendVerification(false);
                      }}
                      className={`py-2 rounded-lg text-[11px] font-bold uppercase transition-colors ${
                        authMode === m.id ? 'bg-[#F4C542] text-black' : 'text-[#B8B8B8] hover:text-white'
                      }`}
                    >
                      {m.label}
                    </button>
                  ))}
                </div>
              )}

              {authError && (
                <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-xs text-red-300 space-y-2">
                  <p>{authError}</p>
                  {canResendVerification && (
                    <div className="flex flex-wrap gap-3 pt-1">
                      <button
                        type="button"
                        onClick={handleResendVerification}
                        disabled={isSubmitting}
                        className="text-[#F4C542] hover:underline font-bold"
                      >
                        Resend Verification Email
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setAuthMode('verify-otp');
                          setAuthError('');
                        }}
                        className="text-emerald-300 hover:underline font-bold"
                      >
                        Enter 6-Digit Code →
                      </button>
                    </div>
                  )}
                </div>
              )}
              {authSuccess && (
                <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-xs text-emerald-300">
                  {authSuccess}
                </div>
              )}

              {authMode === 'signup' && (
                <>
                  <input
                    type="text"
                    required
                    autoComplete="name"
                    placeholder="Your Full Name"
                    value={loginNameInput}
                    onChange={(e) => setLoginNameInput(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-[#141414] border border-white/10 text-sm text-white focus:outline-none focus:border-[#F4C542]/60"
                  />
                  <input
                    type="tel"
                    autoComplete="tel"
                    placeholder="Mobile Number (optional)"
                    value={loginPhoneInput}
                    onChange={(e) => setLoginPhoneInput(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-[#141414] border border-white/10 text-sm text-white focus:outline-none focus:border-[#F4C542]/60"
                  />
                </>
              )}

              {authMode !== 'reset-password' && (
                <input
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="Email Address"
                  value={emailInput}
                  onChange={(e) => setEmailInput(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-[#141414] border border-white/10 text-sm text-white focus:outline-none focus:border-[#F4C542]/60"
                />
              )}

              {authMode === 'verify-otp' && (
                <div className="space-y-2">
                  <div className="relative">
                    <MailCheck className="w-4 h-4 text-[#F4C542] absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      required
                      inputMode="numeric"
                      maxLength={6}
                      placeholder="6-digit verification code"
                      value={otpInput}
                      onChange={(e) => setOtpInput(e.target.value.replace(/\D/g, ''))}
                      className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#141414] border border-white/10 text-sm text-white tracking-widest focus:outline-none focus:border-[#F4C542]/60"
                    />
                  </div>
                  <div className="flex items-center justify-between text-[11px]">
                    <button
                      type="button"
                      onClick={handleResendVerification}
                      disabled={isSubmitting}
                      className="text-[#F4C542] hover:underline font-semibold"
                    >
                      Resend verification code
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setAuthMode('signin');
                        setAuthError('');
                        setAuthSuccess('');
                      }}
                      className="text-[#B8B8B8] hover:text-white"
                    >
                      Back to Sign In
                    </button>
                  </div>
                </div>
              )}

              {(authMode === 'signin' || authMode === 'signup' || authMode === 'reset-password') && (
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    minLength={8}
                    autoComplete={authMode === 'signin' ? 'current-password' : 'new-password'}
                    placeholder={authMode === 'reset-password' ? 'New Password (min 8 characters)' : 'Password (min 8 characters)'}
                    value={passwordInput}
                    onChange={(e) => setPasswordInput(e.target.value)}
                    className="w-full px-4 pr-11 py-3 rounded-xl bg-[#141414] border border-white/10 text-sm text-white focus:outline-none focus:border-[#F4C542]/60"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#B8B8B8] hover:text-white p-1"
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              )}

              {(authMode === 'signup' || authMode === 'reset-password') && (
                <div className="relative">
                  <input
                    type={showConfirmPassword ? 'text' : 'password'}
                    required
                    minLength={8}
                    autoComplete="new-password"
                    placeholder="Confirm Password"
                    value={confirmPasswordInput}
                    onChange={(e) => setConfirmPasswordInput(e.target.value)}
                    className="w-full px-4 pr-11 py-3 rounded-xl bg-[#141414] border border-white/10 text-sm text-white focus:outline-none focus:border-[#F4C542]/60"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword((prev) => !prev)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#B8B8B8] hover:text-white p-1"
                    aria-label={showConfirmPassword ? 'Hide confirm password' : 'Show confirm password'}
                  >
                    {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#F4C542] text-black font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {isSubmitting && <Loader2 className="w-4 h-4 animate-spin" />}
                {authMode === 'reset-password' && !isSubmitting && <KeyRound className="w-4 h-4" />}
                <span>
                  {isSubmitting
                    ? 'Please wait...'
                    : authMode === 'signup'
                    ? 'Create Account & Enter'
                    : authMode === 'forgot'
                    ? 'Send Reset Link'
                    : authMode === 'verify-otp'
                    ? 'Verify & Enter Portal'
                    : authMode === 'reset-password'
                    ? 'Update Password'
                    : 'Enter Member Portal'}
                </span>
              </button>

              {(authMode === 'signin' || authMode === 'signup') && (
                <>
                  <div className="relative py-1">
                    <div className="absolute inset-0 flex items-center">
                      <div className="w-full border-t border-white/10" />
                    </div>
                    <div className="relative flex justify-center text-[10px] uppercase tracking-wider">
                      <span className="bg-[#0B0B0B] px-2.5 text-zinc-500">or continue with</span>
                    </div>
                  </div>
                  <button
                    type="button"
                    disabled={isSubmitting}
                    onClick={async () => {
                      setAuthError('');
                      setAuthSuccess('');
                      setIsSubmitting(true);
                      const res = await signInWithGoogle();
                      if (!res.ok) {
                        setAuthError(res.error || 'Google sign-in failed.');
                        setIsSubmitting(false);
                      }
                    }}
                    className="w-full py-2.5 px-4 rounded-xl bg-white text-zinc-900 font-bold text-xs flex items-center justify-center gap-2.5 hover:bg-zinc-100 transition-colors disabled:opacity-60 shadow-sm"
                  >
                    <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                      <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                    </svg>
                    <span>Continue with Google</span>
                  </button>
                </>
              )}

              <div className="text-center pt-2">
                <a
                  href={createWhatsAppUrl(`Hello Royal Fitness Studio, I just signed in to the Member Portal (${emailInput || loginPhoneInput || 'New Member'}).`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[11px] text-[#25D366] hover:underline font-semibold"
                >
                  Notify Owner on WhatsApp →
                </a>
              </div>
            </form>
          ) : (
            <div className="space-y-5">
              {/* Member Tabs */}
              <div className="flex flex-wrap gap-2 border-b border-white/10 pb-3">
                {[
                  { id: 'overview', label: 'Profile & Membership', icon: ShieldCheck },
                  { id: 'plans', label: 'Workout & Diet Plans', icon: Dumbbell },
                  { id: 'progress', label: 'Progress Tracker', icon: Activity },
                  { id: 'referrals', label: 'Refer & Earn', icon: Gift },
                ].map((t) => {
                  const Icon = t.icon;
                  return (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setTab(t.id as typeof tab)}
                      className={`inline-flex items-center space-x-1.5 px-3.5 py-2 rounded-lg text-xs font-bold uppercase ${
                        tab === t.id ? 'bg-[#F4C542] text-black' : 'bg-white/5 text-[#B8B8B8] hover:text-white'
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5" />
                      <span>{t.label}</span>
                    </button>
                  );
                })}
              </div>

              {tab === 'overview' && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 rounded-xl bg-[#141414] border border-white/10 space-y-2">
                    <div className="text-xs font-bold text-[#F4C542] uppercase">Member Profile</div>
                    <div className="text-base font-black text-white">{memberName}</div>
                    {memberPhone && <div className="text-xs text-[#B8B8B8]">Phone: {memberPhone}</div>}
                    <div className="text-xs text-[#B8B8B8]">Assigned Trainer: <strong className="text-white">D. Parthasarathy</strong></div>
                  </div>

                  <div className="p-4 rounded-xl bg-[#141414] border border-white/10 space-y-2">
                    <div className="text-xs font-bold text-[#F4C542] uppercase">Membership &amp; Payments</div>
                    {myMemberships.length === 0 ? (
                      <p className="text-xs text-[#B8B8B8]">No active membership found for {memberName}.</p>
                    ) : (
                      myMemberships.map((m) => (
                        <div key={m.id} className="text-xs text-white">
                          <strong>{m.plan_name}</strong> — <span className="text-[#F4C542]">{m.status}</span>
                          {m.expiry_date && <span className="text-[#B8B8B8]"> (Expires: {m.expiry_date})</span>}
                        </div>
                      ))
                    )}
                    {myPayments.length > 0 && (
                      <div className="pt-2 border-t border-white/5 text-[11px] text-[#B8B8B8]">
                        Last Receipt: {myPayments[0].receipt_number} (₹{myPayments[0].amount_inr} • {myPayments[0].status})
                      </div>
                    )}
                  </div>
                </div>
              )}

              {tab === 'plans' && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 rounded-xl bg-[#141414] border border-white/10 space-y-3">
                    <h4 className="text-xs font-bold text-[#F4C542] uppercase flex items-center">
                      <Dumbbell className="w-4 h-4 mr-1.5" /> Assigned Workout Plans
                    </h4>
                    {myWorkouts.length === 0 ? (
                      <p className="text-xs text-[#B8B8B8]">No workout plan assigned yet. Ask your trainer at the gym floor.</p>
                    ) : (
                      myWorkouts.map((w) => (
                        <div key={w.id} className="p-3 rounded-lg bg-[#0B0B0B] border border-white/5">
                          <div className="text-sm font-bold text-white">{w.title}</div>
                          <div className="text-xs text-[#B8B8B8] mt-1">{w.trainer_notes}</div>
                        </div>
                      ))
                    )}
                  </div>

                  <div className="p-4 rounded-xl bg-[#141414] border border-white/10 space-y-3">
                    <h4 className="text-xs font-bold text-[#F4C542] uppercase flex items-center">
                      <Apple className="w-4 h-4 mr-1.5" /> Assigned Nutrition Plans
                    </h4>
                    {myNutrition.length === 0 ? (
                      <p className="text-xs text-[#B8B8B8]">No nutrition plan assigned yet.</p>
                    ) : (
                      myNutrition.map((n) => (
                        <div key={n.id} className="p-3 rounded-lg bg-[#0B0B0B] border border-white/5">
                          <div className="text-sm font-bold text-white">{n.title}</div>
                          <div className="text-xs text-[#B8B8B8] mt-1">{n.trainer_notes}</div>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}

              {tab === 'progress' && (
                <div className="space-y-4">
                  <div className="p-4 rounded-xl bg-[#141414] border border-white/10 space-y-3">
                    <h4 className="text-xs font-bold text-[#F4C542] uppercase">Record Body Measurements</h4>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                      <input
                        type="number"
                        placeholder="Weight (kg)"
                        value={weightKg}
                        onChange={(e) => setWeightKg(e.target.value)}
                        className="px-3 py-2 rounded-lg bg-[#0B0B0B] border border-white/10 text-xs text-white"
                      />
                      <input
                        type="number"
                        placeholder="Chest (cm)"
                        value={chestCm}
                        onChange={(e) => setChestCm(e.target.value)}
                        className="px-3 py-2 rounded-lg bg-[#0B0B0B] border border-white/10 text-xs text-white"
                      />
                      <input
                        type="number"
                        placeholder="Waist (cm)"
                        value={waistCm}
                        onChange={(e) => setWaistCm(e.target.value)}
                        className="px-3 py-2 rounded-lg bg-[#0B0B0B] border border-white/10 text-xs text-white"
                      />
                      <input
                        type="number"
                        placeholder="Arm (cm)"
                        value={armCm}
                        onChange={(e) => setArmCm(e.target.value)}
                        className="px-3 py-2 rounded-lg bg-[#0B0B0B] border border-white/10 text-xs text-white"
                      />
                    </div>
                    <label className="flex items-center space-x-2 text-[11px] text-[#B8B8B8]">
                      <input
                        type="checkbox"
                        checked={photoConsent}
                        onChange={(e) => setPhotoConsent(e.target.checked)}
                        className="accent-[#F4C542]"
                      />
                      <span>I give explicit consent to store my private fitness measurements &amp; progress data.</span>
                    </label>
                    <button
                      type="button"
                      onClick={() => {
                        if (!weightKg) return;
                        addProgressLog({
                          recorded_at: new Date().toISOString().slice(0, 10),
                          weight_kg: Number(weightKg),
                          chest_cm: chestCm ? Number(chestCm) : undefined,
                          waist_cm: waistCm ? Number(waistCm) : undefined,
                          arm_cm: armCm ? Number(armCm) : undefined,
                          photo_consent: photoConsent,
                        });
                        setWeightKg('');
                        setChestCm('');
                        setWaistCm('');
                        setArmCm('');
                        void loadMemberData();
                      }}
                      className="inline-flex items-center space-x-1.5 px-4 py-2 rounded-lg bg-[#F4C542] text-black text-xs font-bold uppercase"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Log Progress</span>
                    </button>
                  </div>

                  {progress.length === 0 ? (
                    <p className="text-xs text-[#B8B8B8]">No progress logs recorded yet.</p>
                  ) : (
                    <div className="space-y-2">
                      {progress.map((log) => (
                        <div key={log.id} className="p-3 rounded-xl bg-[#141414] border border-white/10 flex justify-between text-xs">
                          <span className="text-[#F4C542] font-bold">{log.recorded_at}</span>
                          <span className="text-white">
                            Weight: <strong>{log.weight_kg} kg</strong>
                            {log.waist_cm ? ` • Waist: ${log.waist_cm} cm` : ''}
                            {log.chest_cm ? ` • Chest: ${log.chest_cm} cm` : ''}
                            {log.arm_cm ? ` • Arm: ${log.arm_cm} cm` : ''}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {tab === 'referrals' && (
                <div className="space-y-4">
                  <div className="p-4 rounded-xl bg-[#141414] border border-[#D4AF37]/30 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <div className="text-xs text-[#B8B8B8] uppercase font-bold">Your Unique Referral Code</div>
                      <div className="text-lg font-black text-[#F4C542] tracking-widest mt-0.5">{referralCode}</div>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        void navigator.clipboard.writeText(referralCode);
                        setCopiedCode(true);
                        setTimeout(() => setCopiedCode(false), 2000);
                      }}
                      className="inline-flex items-center space-x-1.5 px-4 py-2 rounded-lg bg-[#D4AF37]/20 text-[#F4C542] border border-[#D4AF37]/40 text-xs font-bold"
                    >
                      {copiedCode ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copiedCode ? 'Copied' : 'Copy Code'}</span>
                    </button>
                  </div>

                  <div className="p-4 rounded-xl bg-[#141414] border border-white/10 space-y-3">
                    <h4 className="text-xs font-bold text-white uppercase">Refer a Friend</h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <input
                        type="text"
                        placeholder="Friend's Name"
                        value={refFriendName}
                        onChange={(e) => setRefFriendName(e.target.value)}
                        className="px-3 py-2 rounded-lg bg-[#0B0B0B] border border-white/10 text-xs text-white"
                      />
                      <input
                        type="tel"
                        placeholder="Friend's Mobile Number"
                        value={refFriendPhone}
                        onChange={(e) => setRefFriendPhone(e.target.value)}
                        className="px-3 py-2 rounded-lg bg-[#0B0B0B] border border-white/10 text-xs text-white"
                      />
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        if (!refFriendName.trim() || !refFriendPhone.trim()) return;
                        createReferral({
                          referrer_name: memberName,
                          referred_name: refFriendName.trim(),
                          referred_phone: refFriendPhone.trim(),
                          referral_code: referralCode,
                          reward_description: '15 Days Free Extension (upon admin verification)',
                        });
                        setRefFriendName('');
                        setRefFriendPhone('');
                        void loadMemberData();
                      }}
                      className="px-4 py-2 rounded-lg bg-[#F4C542] text-black text-xs font-bold uppercase"
                    >
                      Submit Referral
                    </button>
                  </div>

                  {referrals.length > 0 && (
                    <div className="space-y-2">
                      {referrals.map((r) => (
                        <div key={r.id} className="p-3 rounded-xl bg-[#141414] border border-white/10 flex justify-between text-xs">
                          <span className="text-white">{r.referred_name} ({r.referred_phone})</span>
                          <span className="text-[#F4C542] font-bold">{r.status}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
