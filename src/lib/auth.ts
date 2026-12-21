import { supabase, isSupabaseConfigured } from './supabase';

export type AppRole = 'member' | 'trainer' | 'owner';

export interface AuthUserContext {
  id: string;
  email: string;
  fullName: string;
  phone: string | null;
  role: AppRole;
  emailVerified: boolean;
}

export interface AuthResult<T = void> {
  ok: boolean;
  data?: T;
  error?: string;
  errorCode?: 'email_not_confirmed' | 'invalid_credentials';
}

/**
 * Normalizes database role strings into strict AppRole values.
 * Legacy 'admin' is treated as 'owner'.
 */
const BLOCKED_EMAIL_DOMAINS = new Set([
  'example.com', 'example.org', 'example.net', 'test.com', 'fake.com', 'fakemail.com',
  'mailinator.com', 'tempmail.com', 'temp-mail.org', '10minutemail.com', 'guerrillamail.com',
  'yopmail.com', 'trashmail.com', 'throwawaymail.com', 'sharklasers.com', 'getnada.com',
  'dispostable.com', 'maildrop.cc', 'mohmal.com', 'emailondeck.com', 'tempail.com',
  'nada.ltd', 'burnermail.io', 'inboxkitten.com', 'mintemail.com', 'mytemp.email',
]);

const COMMON_DOMAIN_TYPOS: Record<string, string> = {
  'gamil.com': 'gmail.com',
  'gmial.com': 'gmail.com',
  'gmaill.com': 'gmail.com',
  'gmai.com': 'gmail.com',
  'gmail.co': 'gmail.com',
  'gmail.con': 'gmail.com',
  'yaho.com': 'yahoo.com',
  'yahooo.com': 'yahoo.com',
  'outlok.com': 'outlook.com',
  'hotmial.com': 'hotmail.com',
};

export function validateRealEmail(email: string): string | null {
  const trimmed = email.trim().toLowerCase();
  if (!trimmed) return 'Please enter your email address.';
  // Strict RFC-safe check: no leading/trailing dots, no consecutive dots, valid TLD
  const emailRegex = /^[a-z0-9](?:[a-z0-9._%+-]*[a-z0-9])?@[a-z0-9-]+(?:\.[a-z0-9-]+)*\.[a-z]{2,}$/;
  if (!emailRegex.test(trimmed) || trimmed.includes('..') || trimmed.includes('.@') || trimmed.includes('@.')) {
    return 'Please enter a valid, real email address (no trailing dots or invalid characters).';
  }
  const [localPart, domain] = trimmed.split('@');
  if (!localPart || localPart.length < 3) {
    return 'Please enter a valid, real email address.';
  }
  if (!domain || BLOCKED_EMAIL_DOMAINS.has(domain)) {
    return 'Disposable or fake email addresses are not allowed. Please use a real email.';
  }
  if (COMMON_DOMAIN_TYPOS[domain]) {
    return `Invalid email domain "${domain}". Did you mean "${COMMON_DOMAIN_TYPOS[domain]}"?`;
  }
  return null;
}

export function normalizeRole(rawRole?: string | null): AppRole {
  if (rawRole === 'owner' || rawRole === 'admin') return 'owner';
  if (rawRole === 'trainer') return 'trainer';
  return 'member';
}

/**
 * Registers a new member via Supabase Auth.
 * Public registration NEVER assigns owner or trainer roles;
 * the database trigger `handle_new_user` enforces `member`.
 */
export async function signUpMember(params: {
  fullName: string;
  email: string;
  phone?: string;
  password: string;
}): Promise<AuthResult<{ needsVerification: boolean }>> {
  if (!isSupabaseConfigured || !supabase) {
    return { ok: false, error: 'Supabase is not configured. Please check environment variables.' };
  }

  const fullName = params.fullName.trim();
  const emailError = validateRealEmail(params.email);
  if (emailError) {
    return { ok: false, error: emailError };
  }

  const email = params.email.trim().toLowerCase();
  const phone = params.phone?.trim() || '';

  if (fullName.length < 2) {
    return { ok: false, error: 'Please enter your full name (at least 2 characters).' };
  }
  if (params.password.length < 8) {
    return { ok: false, error: 'Password must be at least 8 characters long.' };
  }

  const { data, error } = await supabase.auth.signUp({
    email,
    password: params.password,
    options: {
      emailRedirectTo: `${window.location.origin}/`,
      data: {
        full_name: fullName,
        phone,
      },
    },
  });

  if (error) {
    const msg = error.message.toLowerCase();
    if (msg.includes('already registered')) {
      return { ok: false, error: 'An account with this email already exists. Please sign in instead.' };
    }
    if (msg.includes('rate limit') || msg.includes('too many requests')) {
      return { ok: false, error: 'Too many requests. Please wait a minute before trying again.' };
    }
    return { ok: false, error: error.message };
  }

  // Supabase returns an empty identities array if email already exists when confirmation is enabled
  if (data.user && Array.isArray(data.user.identities) && data.user.identities.length === 0) {
    return { ok: false, error: 'An account with this email already exists. Please sign in or reset your password.' };
  }

  return {
    ok: true,
    data: { needsVerification: !data.session },
  };
}

/**
 * Signs in an existing user with email and password.
 * Blocks unverified emails if Supabase returns email_not_confirmed.
 */
export async function signInMember(params: {
  email: string;
  password: string;
}): Promise<AuthResult<AuthUserContext>> {
  if (!isSupabaseConfigured || !supabase) {
    return { ok: false, error: 'Supabase is not configured.' };
  }

  const emailError = validateRealEmail(params.email);
  if (emailError) {
    return { ok: false, error: emailError };
  }

  const { data, error } = await supabase.auth.signInWithPassword({
    email: params.email.trim().toLowerCase(),
    password: params.password,
  });

  if (error) {
    const msg = error.message.toLowerCase();
    if (msg.includes('email not confirmed')) {
      return {
        ok: false,
        errorCode: 'email_not_confirmed',
        error: 'Please verify your email address before signing in. Check your inbox for the verification link or enter your 6-digit code.',
      };
    }
    if (msg.includes('invalid login credentials')) {
      return {
        ok: false,
        errorCode: 'invalid_credentials',
        error: 'Invalid email or password. Please check your credentials, or create an account if you have not registered yet.',
      };
    }
    return { ok: false, error: error.message };
  }

  if (!data.user) {
    return { ok: false, error: 'Authentication failed. Please try again.' };
  }

  const ctx = await getCurrentAuthContext();
  if (!ctx) {
    return { ok: false, error: 'Unable to load user profile.' };
  }
  return { ok: true, data: ctx };
}

export async function sendPasswordReset(email: string): Promise<AuthResult> {
  if (!isSupabaseConfigured || !supabase) {
    return { ok: false, error: 'Supabase is not configured.' };
  }
  const emailError = validateRealEmail(email);
  if (emailError) {
    return { ok: false, error: emailError };
  }
  const cleanEmail = email.trim().toLowerCase();

  const { error } = await supabase.auth.resetPasswordForEmail(cleanEmail, {
    redirectTo: `${window.location.origin}/?reset=true`,
  });
  if (error) {
    if (error.message.toLowerCase().includes('rate limit') || error.message.toLowerCase().includes('too many')) {
      return { ok: false, error: 'Too many reset requests. Please wait a minute before trying again.' };
    }
    return { ok: false, error: error.message };
  }
  return { ok: true };
}

export async function updatePassword(newPassword: string): Promise<AuthResult> {
  if (!isSupabaseConfigured || !supabase) {
    return { ok: false, error: 'Supabase is not configured.' };
  }
  if (newPassword.length < 8) {
    return { ok: false, error: 'Password must be at least 8 characters long.' };
  }
  const { error } = await supabase.auth.updateUser({ password: newPassword });
  if (error) return { ok: false, error: error.message };
  return { ok: true };
}

export async function signInWithGoogle(): Promise<AuthResult> {
  if (!isSupabaseConfigured || !supabase) {
    return { ok: false, error: 'Supabase is not configured.' };
  }
  const { error } = await supabase.auth.signInWithOAuth({
    provider: 'google',
    options: {
      redirectTo: `${window.location.origin}/`,
      queryParams: {
        access_type: 'offline',
        prompt: 'select_account',
      },
    },
  });
  if (error) {
    const msg = error.message.toLowerCase();
    if (msg.includes('provider is not enabled') || msg.includes('unsupported provider')) {
      return {
        ok: false,
        error: 'Google Sign-In is not yet enabled in Supabase Dashboard (Authentication → Providers → Google).',
      };
    }
    return { ok: false, error: error.message };
  }
  return { ok: true };
}

export async function signOutMember(): Promise<void> {
  if (isSupabaseConfigured && supabase) {
    await supabase.auth.signOut();
  }
}

export async function verifyEmailOtp(email: string, token: string): Promise<AuthResult<AuthUserContext>> {
  if (!isSupabaseConfigured || !supabase) {
    return { ok: false, error: 'Supabase is not configured.' };
  }
  const cleanToken = token.trim();
  if (!/^\d{6}$/.test(cleanToken)) {
    return { ok: false, error: 'Please enter a valid 6-digit OTP code.' };
  }

  const { data, error } = await supabase.auth.verifyOtp({
    email: email.trim().toLowerCase(),
    token: cleanToken,
    type: 'signup',
  });

  if (error || !data.user) {
    return { ok: false, error: error?.message || 'Invalid or expired OTP code.' };
  }

  const ctx = await getCurrentAuthContext();
  if (!ctx) return { ok: false, error: 'Verified, but unable to load profile.' };
  return { ok: true, data: ctx };
}

export async function resendSignupOtp(email: string): Promise<AuthResult> {
  if (!isSupabaseConfigured || !supabase) {
    return { ok: false, error: 'Supabase is not configured.' };
  }
  const { error } = await supabase.auth.resend({
    type: 'signup',
    email: email.trim().toLowerCase(),
  });
  if (error) return { ok: false, error: error.message };
  return { ok: true };
}

/**
 * Fetches the current authenticated user and their authoritative role from Supabase.
 * Never trusts localStorage for role or identity.
 */
export async function getCurrentAuthContext(): Promise<AuthUserContext | null> {
  if (!isSupabaseConfigured || !supabase) return null;

  const { data: sessionData } = await supabase.auth.getSession();
  const user = sessionData.session?.user;
  if (!user) return null;

  const [{ data: roleRow, error: roleErr }, { data: profileRow, error: profileErr }] = await Promise.all([
    supabase.from('user_roles').select('role').eq('user_id', user.id).maybeSingle(),
    supabase.from('profiles').select('full_name, phone, role').eq('id', user.id).maybeSingle(),
  ]);
  if (roleErr) console.error('[Auth] user_roles query error:', roleErr);
  if (profileErr) console.error('[Auth] profiles query error:', profileErr);

  const role = normalizeRole(roleRow?.role ?? profileRow?.role);
  const fullName =
    profileRow?.full_name ||
    (user.user_metadata?.full_name as string | undefined) ||
    user.email?.split('@')[0] ||
    'Member';

  return {
    id: user.id,
    email: user.email || '',
    fullName,
    phone: profileRow?.phone || (user.user_metadata?.phone as string | undefined) || null,
    role,
    emailVerified: Boolean(user.email_confirmed_at),
  };
}
