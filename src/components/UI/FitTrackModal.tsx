import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink, HelpCircle, Calculator, Target, Box, MessageSquareHeart, ChevronDown, ChevronUp, Sparkles, Lock, Phone, Mail, User, Bot, Home, Dumbbell, Utensils, Calendar, CheckSquare, TrendingUp, Accessibility } from 'lucide-react';
import { BUSINESS_CONFIG } from '../../data/business';
import { validateRealEmail } from '../../lib/auth';
import { RoyalAICoachDrawer } from './RoyalAICoachDrawer';
import { ExerciseLibraryModal } from './ExerciseLibraryModal';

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
  const [isLoaded, setIsLoaded] = useState(false);
  const [showGuide, setShowGuide] = useState(false);
  const [isCoachOpen, setIsCoachOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'3d-body' | 'studio'>('studio');
  const [activeNav, setActiveNav] = useState<string>('Home');
  const [memberUser, setMemberUser] = useState<string>(() => localStorage.getItem('royal_member_name') || '');
  const [loginName, setLoginName] = useState('');
  const [loginContact, setLoginContact] = useState('');
  const [loginError, setLoginError] = useState('');

  useEffect(() => {
    if (isOpen) {
      setIsLoaded(false);
      setMemberUser(localStorage.getItem('royal_member_name') || '');
    }
  }, [isOpen]);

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

  const handleStudioLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');
    const contact = loginContact.trim();
    const isPhone = /^[0-9+\-\s]{8,15}$/.test(contact);
    const isEmail = contact.includes('@');
    if (!loginName.trim() || loginName.trim().length < 2) {
      setLoginError('Please enter your real full name (at least 2 characters).');
      return;
    }
    if (isEmail) {
      const emailErr = validateRealEmail(contact);
      if (emailErr) {
        setLoginError(emailErr);
        return;
      }
    } else if (!isPhone) {
      setLoginError('Please enter a valid Email or Phone Number.');
      return;
    }
    localStorage.setItem('royal_member_name', loginName.trim());
    localStorage.setItem('royal_member_contact', contact);
    if (isPhone) localStorage.setItem('royal_member_phone', contact);
    setMemberUser(loginName.trim());
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#070707]"
        >
          <motion.div
            initial={{ scale: 0.97, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.97, opacity: 0 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
            className="relative w-full h-full bg-[#070707] flex flex-col overflow-hidden"
          >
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
                <button
                  type="button"
                  onClick={() => setIsCoachOpen(true)}
                  className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-bold uppercase bg-[#F4C542] text-black hover:brightness-110 transition-all shadow-sm"
                  title="Open Royal Advanced AI Coach"
                >
                  <Bot className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">AI Coach</span>
                </button>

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

                <a
                  href="/fittrack/index.html"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-lg bg-white/5 hover:bg-[#D4AF37]/20 text-[#B8B8B8] hover:text-[#F4C542] border border-white/10 hover:border-[#D4AF37]/40 transition-colors"
                  title="Open in New Tab"
                >
                  <ExternalLink className="w-4 h-4" />
                </a>
                <motion.button
                  whileTap={{ scale: 0.95 }}
                  type="button"
                  onClick={onClose}
                  className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/30 text-xs font-bold uppercase transition-colors"
                  title="Close Studio"
                >
                  <X className="w-4 h-4" />
                  <span className="hidden sm:inline">Close</span>
                </motion.button>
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

            {/* Embedded Application Frame or Member Login Gate */}
            <div className="relative flex-1 flex flex-col min-h-0 w-full bg-[#070707] overflow-hidden">
              {!memberUser ? (
                <div className="w-full h-full flex items-center justify-center p-4 bg-[radial-gradient(ellipse_at_top,rgba(212,175,55,0.12),transparent_65%)]">
                  <form
                    onSubmit={handleStudioLogin}
                    className="w-full max-w-md p-6 sm:p-8 rounded-2xl bg-[#111111] border border-[#D4AF37]/40 shadow-2xl space-y-4"
                  >
                    <div className="text-center space-y-1.5">
                      <div className="w-12 h-12 mx-auto rounded-full bg-[#D4AF37]/15 border border-[#D4AF37]/40 flex items-center justify-center text-[#F4C542]">
                        <Lock className="w-5 h-5" />
                      </div>
                      <h3 className="text-lg sm:text-xl font-black text-white font-heading uppercase">
                        Member Access Required
                      </h3>
                      <p className="text-xs text-[#B8B8B8]">
                        Sign in with your <strong className="text-[#F4C542]">Email or Phone Number</strong> to unlock the 3D Body &amp; AI Workout Studio.
                      </p>
                    </div>

                    {loginError && (
                      <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-xs text-red-300">
                        {loginError}
                      </div>
                    )}

                    <div>
                      <label className="block text-[11px] font-bold text-[#B8B8B8] uppercase mb-1">Full Name</label>
                      <div className="relative">
                        <User className="w-4 h-4 text-[#B8B8B8] absolute left-3 top-3" />
                        <input
                          type="text"
                          required
                          value={loginName}
                          onChange={(e) => setLoginName(e.target.value)}
                          placeholder="Enter your name"
                          className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-[#070707] border border-white/10 focus:border-[#D4AF37] text-sm text-white outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold text-[#B8B8B8] uppercase mb-1">Email or Phone Number</label>
                      <div className="relative">
                        <Mail className="w-4 h-4 text-[#B8B8B8] absolute left-3 top-3" />
                        <input
                          type="text"
                          required
                          value={loginContact}
                          onChange={(e) => setLoginContact(e.target.value)}
                          placeholder="e.g., 9876543210 or name@email.com"
                          className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-[#070707] border border-white/10 focus:border-[#D4AF37] text-sm text-white outline-none"
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="w-full py-3 rounded-xl bg-gradient-to-r from-[#D4AF37] via-[#F4C542] to-[#FFB000] text-black font-black text-xs uppercase tracking-wider shadow-lg hover:brightness-110 transition-all flex items-center justify-center space-x-2"
                    >
                      <Phone className="w-3.5 h-3.5" />
                      <span>Continue to AI Studio</span>
                    </button>
                  </form>
                </div>
              ) : (
                <>
                  <AnimatePresence>
                    {activeTab === 'studio' && !isLoaded && (
                      <motion.div
                        initial={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.4 }}
                        className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-[#070707]"
                      >
                        <div className="relative flex items-center justify-center mb-4">
                          <motion.div
                            animate={{ scale: [1, 1.35, 1], opacity: [0.5, 0.15, 0.5] }}
                            transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
                            className="absolute w-24 h-24 rounded-full border border-[#F4C542]/50"
                          />
                          <img
                            src={BUSINESS_CONFIG.logoUrl}
                            alt="Royal Fitness Studio"
                            className="relative w-16 h-16 object-cover rounded-full border-2 border-[#D4AF37] bg-white p-0.5 shadow-[0_0_25px_rgba(244,197,66,0.4)]"
                          />
                        </div>
                        <span className="font-heading text-sm font-black text-[#F4C542] tracking-[0.25em] uppercase">
                          {BUSINESS_CONFIG.name}
                        </span>
                        <span className="text-[11px] text-[#B8B8B8] mt-1">
                          Welcome, {memberUser} • Initializing 3D Body &amp; AI Studio...
                        </span>
                      </motion.div>
                    )}
                  </AnimatePresence>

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
                                setActiveTab('studio');
                              }}
                              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-[13px] font-semibold tracking-wide transition-all text-left ${
                                isActive
                                  ? 'bg-gradient-to-r from-[#D4AF37]/25 via-[#D4AF37]/10 to-transparent text-[#F4C542] border border-[#D4AF37]/50 shadow-[0_0_18px_rgba(212,175,55,0.15)]'
                                  : 'text-zinc-300 hover:text-white hover:bg-white/5 border border-transparent'
                              }`}
                            >
                              <Icon className={`w-[17px] h-[17px] shrink-0 ${isActive ? 'text-[#F4C542]' : 'text-zinc-400'}`} />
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
                        src="/fittrack/index.html"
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
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
