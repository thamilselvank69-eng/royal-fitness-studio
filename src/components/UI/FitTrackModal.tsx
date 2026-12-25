import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink, HelpCircle, Calculator, Target, Box, MessageSquareHeart, ChevronDown, ChevronUp, Sparkles, Lock, LogOut, Loader2, Bot, Home, Dumbbell, Utensils, Calendar, CheckSquare, TrendingUp, Accessibility } from 'lucide-react';
import { BUSINESS_CONFIG } from '../../data/business';
import { supabase } from '../../lib/supabase';
import { getCurrentAuthContext, signInWithGoogle, signOutMember, type AuthUserContext } from '../../lib/auth';
import {
  fetchFitnessProfile,
  upsertFitnessProfile,
  type FitnessProfileRow,
} from '../../lib/supabasePlatform';
import { RoyalAICoachDrawer } from './RoyalAICoachDrawer';
import { ExerciseLibraryModal } from './ExerciseLibraryModal';

const FITTRACK_KEY = 'fittrack-ai-v1';
const FITTRACK_UID_KEY = 'fittrack-ai-active-uid';

function buildFreshFitTrackState() {
  const today = new Date();
  const yyyy = today.getFullYear();
  const mm = String(today.getMonth() + 1).padStart(2, '0');
  const dd = String(today.getDate()).padStart(2, '0');
  return {
    theme: 'dark',
    profile: null,
    goal: null,
    selectedMuscles: [],
    logs: {},
    challengeStart: `${yyyy}-${mm}-${dd}`,
    kcalOffset: 0,
  };
}

function saveFitTrackForUser(uid: string) {
  try {
    const current = localStorage.getItem(FITTRACK_KEY);
    if (current) {
      localStorage.setItem(`${FITTRACK_KEY}:${uid}`, current);
    }
  } catch {
    // ignore storage quota errors
  }
}

function activateFitTrackForUser(uid: string) {
  try {
    const prevUid = localStorage.getItem(FITTRACK_UID_KEY);
    if (prevUid && prevUid !== uid) {
      saveFitTrackForUser(prevUid);
    }

    const userSaved = localStorage.getItem(`${FITTRACK_KEY}:${uid}`);
    if (userSaved) {
      localStorage.setItem(FITTRACK_KEY, userSaved);
    } else {
      // Brand new user: always start at Day 1 with an empty profile
      const fresh = JSON.stringify(buildFreshFitTrackState());
      localStorage.setItem(`${FITTRACK_KEY}:${uid}`, fresh);
      localStorage.setItem(FITTRACK_KEY, fresh);
    }
    localStorage.setItem(FITTRACK_UID_KEY, uid);
  } catch {
    // ignore storage errors
  }
}

function clearActiveFitTrackSession() {
  try {
    const activeUid = localStorage.getItem(FITTRACK_UID_KEY);
    if (activeUid) {
      saveFitTrackForUser(activeUid);
    }
    localStorage.removeItem(FITTRACK_KEY);
    localStorage.removeItem(FITTRACK_UID_KEY);
    localStorage.removeItem('royal_member_name');
    localStorage.removeItem('royal_member_contact');
    localStorage.removeItem('royal_member_phone');
  } catch {
    // ignore storage errors
  }
}

interface FitTrackModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultTab?: string;
}

const STUDIO_STEPS = [
  {
    step: '01',
    title: 'Calculate BMI',
    desc: 'Open BMI Calculator & enter height, weight & age.',
    icon: Calculator,
  },
  {
    step: '02',
    title: 'Choose Goal',
    desc: 'Pick Fat Loss, Muscle Gain, or Maintenance in Fitness Goals.',
    icon: Target,
  },
  {
    step: '03',
    title: '3D Body & Plans',
    desc: 'Explore 3D Body Model, Workout Planner & Diet Planner.',
    icon: Box,
  },
  {
    step: '04',
    title: 'Track & AI Coach',
    desc: 'Log daily check-ins & ask the AI Fitness Assistant.',
    icon: MessageSquareHeart,
  },
];

export const FitTrackModal: React.FC<FitTrackModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [, setIsLoaded] = useState(false);
  const [showGuide, setShowGuide] = useState(false);
  const [isCoachOpen, setIsCoachOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'3d-body' | 'studio'>('studio');
  const [activeNav, setActiveNav] = useState<string>('Home');
  const [authContext, setAuthContext] = useState<AuthUserContext | null>(() => {
    const cachedUid = localStorage.getItem(FITTRACK_UID_KEY);
    if (!cachedUid) return null;
    return {
      id: cachedUid,
      email: '',
      fullName: localStorage.getItem('royal_member_name') || 'Member',
      phone: null,
      role: 'member',
      emailVerified: true,
    };
  });
  const [authChecking, setAuthChecking] = useState(() => !localStorage.getItem(FITTRACK_UID_KEY));
  const [loginLoading, setLoginLoading] = useState(false);
  const [loginError, setLoginError] = useState('');

  const syncCurrentFitTrackToSupabase = useCallback(async (uid: string) => {
    try {
      const raw = localStorage.getItem(FITTRACK_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw) as {
        isDemo?: boolean;
        profile?: {
          name?: string;
          age?: number;
          gender?: string;
          heightCm?: number;
          weightKg?: number;
          activity?: string;
          experience?: string;
          diet?: string;
          workoutMinutes?: number;
        } | null;
        goal?: { type?: string; daysPerWeek?: number } | null;
      };
      // Never sync fake demo data to Supabase
      if (!parsed?.profile || parsed.isDemo || parsed.profile.name?.includes('(demo)')) return;

      const p = parsed.profile;
      const h = Math.min(250, Math.max(80, Number(p.heightCm) || 170));
      const w = Math.min(300, Math.max(20, Number(p.weightKg) || 70));
      const bmi = h > 0 ? +Math.min(99.9, w / Math.pow(h / 100, 2)).toFixed(1) : null;
      const actMap: Record<string, FitnessProfileRow['activity_level']> = {
        sedentary: 'sedentary',
        light: 'light',
        moderate: 'moderate',
        active: 'active',
        very_active: 'very_active',
        very: 'very_active',
      };
      const goalMap: Record<string, FitnessProfileRow['fitness_goal']> = {
        lose: 'weight_loss',
        gain: 'muscle_gain',
        maintain: 'general_fitness',
        recomp: 'muscle_gain',
        strength: 'strength',
        endurance: 'endurance',
      };
      const dietMap: Record<string, FitnessProfileRow['dietary_preference']> = {
        veg: 'veg',
        non_veg: 'non_veg',
        nonveg: 'non_veg',
        eggetarian: 'eggetarian',
        egg: 'eggetarian',
        vegan: 'vegan',
      };
      const sexVal: FitnessProfileRow['sex'] =
        p.gender === 'female' ? 'female' : p.gender === 'male' ? 'male' : 'other';
      const expVal: FitnessProfileRow['experience_level'] =
        p.experience === 'advanced'
          ? 'advanced'
          : p.experience === 'intermediate'
          ? 'intermediate'
          : 'beginner';

      const cleanState = { ...parsed, theme: 'dark', isDemo: false };

      const res = await upsertFitnessProfile({
        user_id: uid,
        age: p.age ? Math.min(110, Math.max(10, Math.round(Number(p.age)))) : null,
        sex: sexVal,
        height_cm: h,
        weight_kg: w,
        activity_level: actMap[p.activity || 'light'] || 'moderate',
        fitness_goal: goalMap[parsed.goal?.type || 'maintain'] || 'general_fitness',
        experience_level: expVal,
        training_days_per_week: Math.min(7, Math.max(1, Number(parsed.goal?.daysPerWeek) || 4)),
        session_duration_mins: Math.min(180, Math.max(15, Number(p.workoutMinutes) || 45)),
        dietary_preference: dietMap[p.diet || 'veg'] || 'veg',
        bmi,
        bmr: null,
        tdee: null,
        daily_calorie_target: null,
        protein_target_g: null,
        carbs_target_g: null,
        fats_target_g: null,
        calculation_version: 'fittrack_sync_v2',
        requires_professional_review: false,
        fittrack_state: cleanState as Record<string, unknown>,
      });
      if (!res.ok) {
        console.error('[FitTrack] Supabase sync failed:', res.error);
      }
    } catch (err) {
      console.error('[FitTrack] sync error:', err);
    }
  }, []);

  const syncUserSession = useCallback(async (mountedRef: { current: boolean }, silent = false) => {
    if (!silent) setAuthChecking(true);
    const ctx = await getCurrentAuthContext();
    if (!mountedRef.current) return;
    if (ctx) {
      activateFitTrackForUser(ctx.id);
      if (!silent) {
        // Hydrate authoritative Supabase fitness_profiles row on initial load
        const remoteProfile = await fetchFitnessProfile(ctx.id);
        if (remoteProfile && mountedRef.current) {
          try {
            const remoteFitTrack = remoteProfile.fittrack_state as Record<string, unknown> | null | undefined;
            if (remoteFitTrack && typeof remoteFitTrack === 'object' && !remoteFitTrack.isDemo) {
              const hydrated = {
                ...buildFreshFitTrackState(),
                ...remoteFitTrack,
                isDemo: false,
              };
              const json = JSON.stringify(hydrated);
              localStorage.setItem(FITTRACK_KEY, json);
              localStorage.setItem(`${FITTRACK_KEY}:${ctx.id}`, json);
            } else {
              const existingRaw = localStorage.getItem(FITTRACK_KEY);
              const existing = existingRaw ? JSON.parse(existingRaw) : buildFreshFitTrackState();
              if (!existing.profile || existing.isDemo) {
                const hydrated = {
                  ...existing,
                  isDemo: false,
                  profile: {
                    name: ctx.fullName || '',
                    age: remoteProfile.age ?? 25,
                    gender: remoteProfile.sex === 'female' ? 'female' : 'male',
                    heightCm: Number(remoteProfile.height_cm) || 170,
                    weightKg: Number(remoteProfile.weight_kg) || 70,
                    targetWeightKg: Number(remoteProfile.weight_kg) || 70,
                    activity: remoteProfile.activity_level || 'light',
                    experience: remoteProfile.experience_level || 'beginner',
                    diet: remoteProfile.dietary_preference === 'non_veg' ? 'nonveg' : (remoteProfile.dietary_preference || 'veg'),
                    allergies: [],
                    equipment: ['bodyweight'],
                    workoutMinutes: remoteProfile.session_duration_mins || 45,
                    injuries: '',
                  },
                };
                const json = JSON.stringify(hydrated);
                localStorage.setItem(FITTRACK_KEY, json);
                localStorage.setItem(`${FITTRACK_KEY}:${ctx.id}`, json);
              }
            }
          } catch {
            // ignore parse errors
          }
        }
      }
      setAuthContext((prev) => (prev?.id === ctx.id ? prev : ctx));
      setIsLoaded(false);
    } else {
      clearActiveFitTrackSession();
      setAuthContext(null);
    }
    setAuthChecking(false);
  }, []);

  // Persist real profile & tracker changes inside FitTrack iframe to Supabase promptly
  useEffect(() => {
    if (!isOpen || !authContext) return;
    let lastHash = localStorage.getItem(FITTRACK_KEY) || '';
    const flush = () => {
      const current = localStorage.getItem(FITTRACK_KEY) || '';
      if (current && current !== lastHash) {
        lastHash = current;
        saveFitTrackForUser(authContext.id);
        void syncCurrentFitTrackToSupabase(authContext.id);
      }
    };
    const timer = window.setInterval(flush, 15000);
    window.addEventListener('pagehide', flush);
    return () => {
      window.clearInterval(timer);
      window.removeEventListener('pagehide', flush);
      flush();
    };
  }, [isOpen, authContext, syncCurrentFitTrackToSupabase]);

  useEffect(() => {
    if (!isOpen) return;
    const mountedRef = { current: true };
    void syncUserSession(mountedRef);

    const authListener = supabase?.auth.onAuthStateChange((event) => {
      if (!mountedRef.current) return;
      if (event === 'SIGNED_OUT') {
        clearActiveFitTrackSession();
        setAuthContext(null);
        setAuthChecking(false);
      } else if (event === 'SIGNED_IN') {
        void syncUserSession(mountedRef, true);
      }
    });

    return () => {
      mountedRef.current = false;
      const activeUid = localStorage.getItem(FITTRACK_UID_KEY);
      if (activeUid) saveFitTrackForUser(activeUid);
      authListener?.data.subscription.unsubscribe();
    };
  }, [isOpen, syncUserSession]);

  const [exerciseSearch, setExerciseSearch] = useState<string>('');

  useEffect(() => {
    const onMsg = (e: MessageEvent) => {
      if (e.data?.type === 'OPEN_3D_BODY_MAP') {
        setExerciseSearch('');
        setActiveTab('3d-body');
        setActiveNav('3D Body Model');
      } else if (e.data?.type === 'ROYAL_OPEN_EXERCISE' && typeof e.data.name === 'string') {
        setExerciseSearch(e.data.name);
        setActiveTab('3d-body');
        setActiveNav('3D Body Model');
      }
    };
    window.addEventListener('message', onMsg);
    return () => window.removeEventListener('message', onMsg);
  }, []);

  const handleStudioGoogleLogin = async () => {
    setLoginError('');
    setLoginLoading(true);
    const res = await signInWithGoogle();
    if (!res.ok) {
      setLoginError(res.error || 'Google sign-in failed.');
      setLoginLoading(false);
    }
  };

  const handleStudioLogout = async () => {
    if (authContext) {
      await syncCurrentFitTrackToSupabase(authContext.id);
    }
    clearActiveFitTrackSession();
    await signOutMember();
    setAuthContext(null);
    setIsLoaded(false);
  };

  if (!isOpen && !authContext) return null;

  return (
    <div
      className={`fixed inset-0 z-[100] items-center justify-center bg-[#070707] ${
        isOpen ? 'flex' : 'hidden'
      }`}
    >
      <div className="relative w-full h-full bg-[#070707] flex flex-col overflow-hidden">
            {/* Single Clean Brand Header with Animated Gold Accent */}
            <div className="relative flex items-center justify-between gap-2 px-3 sm:px-6 py-2.5 bg-[#0E0E0E] border-b border-[#D4AF37]/30 overflow-hidden">
              {/* Subtle animated gold shimmer line along bottom border */}
              <motion.div
                animate={{ x: ['-100%', '100%'] }}
                transition={{ repeat: Infinity, duration: 4, ease: 'linear' }}
                className="absolute bottom-0 left-0 w-1/3 h-[2px] bg-gradient-to-r from-transparent via-[#F4C542] to-transparent pointer-events-none"
              />

              <div className="flex items-center space-x-3">
                <motion.div
                  whileHover={{ scale: 1.08, rotate: 3 }}
                  className="w-9 h-9 rounded-full bg-white border-2 border-[#D4AF37] shadow-[0_0_16px_rgba(212,175,55,0.45)] flex items-center justify-center overflow-hidden shrink-0"
                >
                  <img
                    src={BUSINESS_CONFIG.logoUrl}
                    alt="Royal Fitness Studio Logo"
                    className="w-full h-full object-cover scale-105"
                  />
                </motion.div>
                <div className="flex items-center min-w-0">
                  <span className="sm:hidden font-heading text-sm font-black text-[#F4C542] tracking-wider uppercase whitespace-nowrap">
                    FitTrack AI
                  </span>
                  <span className="hidden sm:inline font-heading text-base font-black text-[#F4C542] tracking-wider uppercase whitespace-nowrap truncate">
                    {BUSINESS_CONFIG.name} • AI STUDIO
                  </span>
                  <Sparkles className="w-3.5 h-3.5 text-[#F4C542] animate-pulse hidden sm:inline" />
                </div>
              </div>

              <div className="flex items-center space-x-2">
                <motion.button
                  whileTap={{ scale: 0.95 }}
                  type="button"
                  onClick={() => setShowGuide(!showGuide)}
                  className={`inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-bold uppercase border transition-colors ${
                    showGuide
                      ? 'bg-[#D4AF37]/20 text-[#F4C542] border-[#D4AF37]/50'
                      : 'bg-white/5 text-[#B8B8B8] border-white/10 hover:text-white'
                  }`}
                  title="Toggle Step-by-Step Guide"
                >
                  <HelpCircle className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">How to Use</span>
                  {showGuide ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                </motion.button>

                {authContext && (
                  <button
                    type="button"
                    onClick={handleStudioLogout}
                    className="inline-flex items-center space-x-1 px-2.5 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-[#B8B8B8] hover:text-white border border-white/10 text-xs font-bold uppercase transition-colors"
                    title="Sign Out of FitTrack AI"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">Logout</span>
                  </button>
                )}
                <a
                  href="/fittrack/index.html"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-lg bg-white/5 hover:bg-[#D4AF37]/20 text-[#B8B8B8] hover:text-[#F4C542] border border-white/10 hover:border-[#D4AF37]/40 transition-colors"
                  title="Open in New Tab"
                >
                  <ExternalLink className="w-4 h-4" />
                </a>
                <button
                  type="button"
                  onClick={() => {
                    if (authContext) {
                      saveFitTrackForUser(authContext.id);
                      void syncCurrentFitTrackToSupabase(authContext.id);
                    }
                    onClose();
                  }}
                  className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/30 text-xs font-bold uppercase transition-colors"
                  title="Close Studio"
                >
                  <X className="w-4 h-4" />
                  <span className="hidden sm:inline">Close</span>
                </button>
              </div>
            </div>

            {/* Animated Step-by-Step 1-by-1 User Guide Bar */}
            <AnimatePresence initial={false}>
              {showGuide && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: 'easeInOut' }}
                  className="overflow-hidden bg-gradient-to-r from-[#11100C] via-[#18140B] to-[#11100C] border-b border-[#D4AF37]/25"
                >
                  <div className="px-4 sm:px-6 py-3 grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3">
                    {STUDIO_STEPS.map((item, idx) => {
                      const Icon = item.icon;
                      return (
                        <motion.div
                          key={item.step}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.3, delay: idx * 0.08 }}
                          whileHover={{ y: -2, borderColor: 'rgba(244, 197, 66, 0.65)' }}
                          className="flex items-start space-x-2.5 p-2.5 rounded-xl bg-black/55 border border-[#D4AF37]/20 transition-colors"
                        >
                          <div className="w-7 h-7 rounded-lg bg-[#D4AF37]/15 border border-[#D4AF37]/40 flex items-center justify-center shrink-0 text-[#F4C542]">
                            <Icon className="w-3.5 h-3.5" />
                          </div>
                          <div className="min-w-0">
                            <div className="flex items-center space-x-1.5">
                              <span className="text-[10px] font-black text-[#F4C542] tracking-wider">
                                STEP {item.step}
                              </span>
                              <span className="text-xs font-bold text-white truncate">
                                {item.title}
                              </span>
                            </div>
                            <p className="text-[10px] sm:text-[11px] text-[#B8B8B8] leading-snug mt-0.5">
                              {item.desc}
                            </p>
                          </div>
                        </motion.div>
                      );
                    })}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Embedded Application Frame or Google Sign-In Gate */}
            <div className="relative flex-1 flex flex-col min-h-0 w-full bg-[#070707] overflow-hidden">
              {authChecking ? (
                <div className="w-full h-full flex items-center justify-center p-4 bg-[#070707]">
                  <div className="flex flex-col items-center gap-3 text-center">
                    <Loader2 className="w-7 h-7 animate-spin text-[#F4C542]" />
                    <p className="text-xs text-[#B8B8B8]">Verifying your private FitTrack session...</p>
                  </div>
                </div>
              ) : !authContext ? (
                <div className="w-full h-full flex items-center justify-center p-4 bg-[radial-gradient(ellipse_at_top,rgba(212,175,55,0.12),transparent_65%)]">
                  <div className="w-full max-w-md p-6 sm:p-8 rounded-2xl bg-[#111111] border border-[#D4AF37]/40 shadow-2xl space-y-5">
                    <div className="text-center space-y-2">
                      <div className="w-12 h-12 mx-auto rounded-full bg-[#D4AF37]/15 border border-[#D4AF37]/40 flex items-center justify-center text-[#F4C542]">
                        <Lock className="w-5 h-5" />
                      </div>
                      <h3 className="text-lg sm:text-xl font-black text-white font-heading uppercase">
                        Private FitTrack AI Access
                      </h3>
                      <p className="text-xs text-[#B8B8B8] leading-relaxed">
                        Sign in with your verified <strong className="text-[#F4C542]">Google account</strong>. New members start fresh on <strong className="text-white">Day 1</strong> with an empty profile, kept strictly private to your account.
                      </p>
                    </div>

                    {loginError && (
                      <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-xs text-red-300 text-center">
                        {loginError}
                      </div>
                    )}

                    <button
                      type="button"
                      disabled={loginLoading}
                      onClick={handleStudioGoogleLogin}
                      className="w-full py-3.5 px-5 rounded-xl bg-white text-zinc-900 font-bold text-sm flex items-center justify-center gap-3 hover:bg-zinc-100 transition-colors disabled:opacity-60 shadow-lg"
                    >
                      {loginLoading ? (
                        <Loader2 className="w-4 h-4 animate-spin text-zinc-700" />
                      ) : (
                        <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                          <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                          <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                          <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                          <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                        </svg>
                      )}
                      <span>{loginLoading ? 'Redirecting to Google...' : 'Continue with Google'}</span>
                    </button>

                    <p className="text-[11px] text-center text-zinc-500">
                      Only you can access your profile, BMI, workouts, diet plan &amp; progress.
                    </p>
                  </div>
                </div>
              ) : (
                <>
                  <div className="flex-1 flex min-h-0 overflow-hidden">
                    {/* Left Sidebar shown on 3D Body Model view */}
                    {activeTab === '3d-body' && (
                      <aside
                        className="hidden md:flex flex-col w-60 shrink-0 border-r border-[#D4AF37]/25 bg-gradient-to-b from-[#12100b] via-[#0a0a0a] to-[#070707] p-3.5 gap-1.5 overflow-y-auto shadow-[inset_-1px_0_0_rgba(212,175,55,0.1)]"
                        style={{ fontFamily: "'Plus Jakarta Sans', 'Inter', system-ui, sans-serif" }}
                      >
                        <div className="px-2.5 py-2 mb-1 rounded-xl bg-gradient-to-r from-[#D4AF37]/15 to-transparent border border-[#D4AF37]/25 flex items-center justify-between">
                          <span className="text-[10px] font-black uppercase tracking-[0.2em] text-[#F4C542]">
                            FitTrack AI
                          </span>
                          <span className="w-1.5 h-1.5 rounded-full bg-[#22c55e] animate-pulse" />
                        </div>
                        {[
                          { label: 'Home', icon: Home },
                          { label: 'BMI Calculator', icon: Calculator },
                          { label: 'Fitness Goals', icon: Target },
                          { label: '3D Body Model', icon: Accessibility },
                          { label: 'Workout Planner', icon: Dumbbell },
                          { label: 'Diet Planner', icon: Utensils },
                          { label: '30-Day Challenge', icon: Calendar },
                          { label: 'Daily Tracker', icon: CheckSquare },
                          { label: 'Progress Reports', icon: TrendingUp },
                          { label: 'AI Fitness Assistant', icon: Bot },
                        ].map((item) => {
                          const Icon = item.icon;
                          const isActive = activeNav === item.label;
                          return (
                            <button
                              key={item.label}
                              type="button"
                              onClick={() => {
                                setActiveNav(item.label);
                                if (item.label === '3D Body Model') {
                                  setActiveTab('3d-body');
                                  return;
                                }
                                if (item.label === 'AI Fitness Assistant') {
                                  setIsCoachOpen(true);
                                }
                                setActiveTab('studio');
                              }}
                              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-[13px] font-semibold tracking-wide transition-all text-left ${
                                isActive
                                  ? 'bg-gradient-to-r from-[#D4AF37]/25 via-[#D4AF37]/10 to-transparent text-[#F4C542] border border-[#D4AF37]/50 shadow-[0_0_18px_rgba(212,175,55,0.15)]'
                                  : 'text-zinc-100 hover:text-[#F4C542] hover:bg-white/10 border border-transparent'
                              }`}
                            >
                              <Icon className={`w-[17px] h-[17px] shrink-0 ${isActive ? 'text-[#F4C542]' : 'text-zinc-200'}`} />
                              <span className="truncate">{item.label}</span>
                            </button>
                          );
                        })}
                      </aside>
                    )}

                    {/* Right: Active Session Content */}
                    <div className="flex-1 flex flex-col min-h-0 overflow-hidden">
                      {activeTab === 'studio' && (
                        <div className="md:hidden flex items-center justify-between gap-2 px-3.5 py-2.5 border-b border-[#D4AF37]/20 bg-gradient-to-r from-[#14110a] via-[#0e0e0e] to-[#14110a]">
                          <div className="flex items-center gap-2 min-w-0">
                            <span className="w-2 h-2 rounded-full bg-[#F4C542] animate-pulse shrink-0" />
                            <span className="text-[11px] font-black text-[#F4C542] uppercase tracking-[0.15em] truncate">
                              FitTrack AI Studio
                            </span>
                          </div>
                          <div className="flex items-center gap-1.5 shrink-0">
                            <button
                              type="button"
                              onClick={() => {
                                setActiveNav('3D Body Model');
                                setActiveTab('3d-body');
                              }}
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#F4C542] text-black text-[11px] font-black uppercase tracking-wider shadow-[0_0_15px_rgba(212,175,55,0.3)] hover:brightness-110 transition-all"
                            >
                              <Accessibility className="w-3.5 h-3.5" />
                              <span>3D Body &amp; Videos</span>
                            </button>
                          </div>
                        </div>
                      )}
                      {activeTab === '3d-body' && (
                        <>
                          <div className="md:hidden flex items-center justify-between px-4 py-2 border-b border-white/10 bg-[#111]">
                            <button
                              type="button"
                              onClick={() => {
                                setActiveTab('studio');
                                setActiveNav('Home');
                              }}
                              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#D4AF37]/15 border border-[#D4AF37]/40 text-xs font-bold text-[#F4C542]"
                            >
                              ← Back to FitTrack Menu
                            </button>
                          </div>
                          <div className="flex-1 overflow-hidden">
                            <ExerciseLibraryModal isOpen={true} onClose={onClose} embedded initialSearch={exerciseSearch} />
                          </div>
                        </>
                      )}
                      <iframe
                        key={authContext.id}
                        src={`/fittrack/index.html?uid=${encodeURIComponent(authContext.id)}`}
                        title="Royal FitTrack AI Interactive Suite"
                        onLoad={() => setIsLoaded(true)}
                        className={`w-full h-full border-0 ${activeTab === '3d-body' ? 'hidden' : ''}`}
                      />
                    </div>
                  </div>
                </>
              )}
            </div>

            <RoyalAICoachDrawer isOpen={isCoachOpen} onClose={() => setIsCoachOpen(false)} />
      </div>
    </div>
  );
};
