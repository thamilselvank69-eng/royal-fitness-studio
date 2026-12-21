import React, { useEffect, useState } from 'react';
import {
  X, Users, TrendingUp, CreditCard, Dumbbell, Apple, Trophy, Gift, FileText,
  Download, Search, MessageCircle, CheckCircle2, Plus, Trash2, ShieldAlert
} from 'lucide-react';
import {
  fetchLeads, updateLead, exportLeadsToCSV,
  fetchMemberships, activateMembership,
  fetchPayments, verifyPayment,
  fetchWorkoutPlans, saveWorkoutPlan, deleteWorkoutPlan,
  fetchNutritionPlans, saveNutritionPlan, deleteNutritionPlan,
  fetchChallenges, createChallenge,
  fetchReferrals, updateReferralStatus,
  fetchArticles, saveArticle, deleteArticle,
} from '../../lib/platformStore';
import { isSupabaseConfigured } from '../../lib/supabase';
import { getCurrentAuthContext, signInMember, signInWithGoogle, signOutMember, type AuthUserContext } from '../../lib/auth';
import { createWhatsAppUrl } from '../../data/business';
import type {
  Lead, LeadStatus, MembershipRecord, PaymentRecord,
  WorkoutPlan, NutritionPlan, Challenge, ReferralRecord, Article
} from '../../types/platform';

interface AdminDashboardModalProps {
  isOpen: boolean;
  onClose: () => void;
}

type AdminTab = 'crm' | 'memberships' | 'plans' | 'community' | 'blog';

const LEAD_STATUSES: LeadStatus[] = ['New', 'Contacted', 'Trial Scheduled', 'Visited', 'Converted', 'Lost'];

export const AdminDashboardModal: React.FC<AdminDashboardModalProps> = ({ isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState<AdminTab>('crm');
  const [authContext, setAuthContext] = useState<AuthUserContext | null>(null);
  const [authChecking, setAuthChecking] = useState(true);
  const [ownerEmail, setOwnerEmail] = useState('');
  const [ownerPassword, setOwnerPassword] = useState('');
  const [loginLoading, setLoginLoading] = useState(false);
  const [loginError, setLoginError] = useState('');
  const [leads, setLeads] = useState<Lead[]>([]);
  const [memberships, setMemberships] = useState<MembershipRecord[]>([]);
  const [payments, setPayments] = useState<PaymentRecord[]>([]);
  const [workouts, setWorkouts] = useState<WorkoutPlan[]>([]);
  const [nutrition, setNutrition] = useState<NutritionPlan[]>([]);
  const [challenges, setChallenges] = useState<Challenge[]>([]);
  const [referrals, setReferrals] = useState<ReferralRecord[]>([]);
  const [articles, setArticles] = useState<Article[]>([]);

  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('ALL');

  // Quick-create states
  const [newWorkoutMember, setNewWorkoutMember] = useState('');
  const [newWorkoutTitle, setNewWorkoutTitle] = useState('');
  const [newWorkoutNotes, setNewWorkoutNotes] = useState('');

  const [newDietMember, setNewDietMember] = useState('');
  const [newDietTitle, setNewDietTitle] = useState('');
  const [newDietNotes, setNewDietNotes] = useState('');

  const [newChallengeTitle, setNewChallengeTitle] = useState('');
  const [newChallengeDesc, setNewChallengeDesc] = useState('');
  const [newChallengeBadge, setNewChallengeBadge] = useState('Royal Finisher');

  const [newArticleTitle, setNewArticleTitle] = useState('');
  const [newArticleCat, setNewArticleCat] = useState<Article['category']>('Workout Guides');
  const [newArticleExcerpt, setNewArticleExcerpt] = useState('');
  const [newArticleContent, setNewArticleContent] = useState('');

  const loadAll = async () => {
    const [l, m, p, w, n, c] = await Promise.all([
      fetchLeads(),
      fetchMemberships(),
      fetchPayments(),
      fetchWorkoutPlans(),
      fetchNutritionPlans(),
      fetchChallenges(),
    ]);
    setLeads(l);
    setMemberships(m);
    setPayments(p);
    setWorkouts(w);
    setNutrition(n);
    setChallenges(c);
    setReferrals(fetchReferrals());
    setArticles(fetchArticles(false));
  };

  useEffect(() => {
    if (!isOpen) return;
    let mounted = true;
    setAuthChecking(true);
    void (async () => {
      const ctx = await getCurrentAuthContext();
      if (!mounted) return;
      setAuthContext(ctx);
      setAuthChecking(false);
      if (ctx?.role === 'owner') {
        await loadAll();
      }
    })();
    return () => {
      mounted = false;
    };
  }, [isOpen]);

  if (!isOpen) return null;

  if (authChecking) {
    return (
      <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4">
        <div className="bg-[#0B0B0B] border border-white/10 rounded-2xl p-8 text-center text-white text-sm">
          Verifying owner authorization...
        </div>
      </div>
    );
  }

  const handleOwnerLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');
    setLoginLoading(true);
    const res = await signInMember({ email: ownerEmail.trim(), password: ownerPassword });
    if (!res.ok) {
      setLoginError(res.error || 'Invalid email or password.');
      setLoginLoading(false);
      return;
    }
    const ctx = await getCurrentAuthContext();
    setAuthContext(ctx);
    setLoginLoading(false);
    if (ctx?.role !== 'owner') {
      setLoginError('This account does not have Owner privileges.');
    }
  };

  if (authContext?.role !== 'owner') {
    return (
      <div className="fixed inset-0 z-[100] bg-black/85 backdrop-blur-sm flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-[#0B0B0B] border border-[#D4AF37]/40 rounded-2xl p-6 space-y-4 shadow-2xl">
          <div className="text-center space-y-2">
            <ShieldAlert className="w-10 h-10 text-[#F4C542] mx-auto" />
            <h3 className="text-lg font-black text-white uppercase">Owner Portal Sign In</h3>
            <p className="text-xs text-[#B8B8B8]">
              Sign in with your authorized Royal Gym Owner account to access analytics, members, and payments.
            </p>
          </div>

          <form onSubmit={handleOwnerLogin} className="space-y-3">
            <input
              type="email"
              required
              value={ownerEmail}
              onChange={(e) => setOwnerEmail(e.target.value)}
              placeholder="Owner Email"
              className="w-full px-3.5 py-2.5 rounded-xl bg-black border border-white/15 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-[#D4AF37]"
            />
            <input
              type="password"
              required
              value={ownerPassword}
              onChange={(e) => setOwnerPassword(e.target.value)}
              placeholder="Password"
              className="w-full px-3.5 py-2.5 rounded-xl bg-black border border-white/15 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-[#D4AF37]"
            />
            {loginError && (
              <p className="text-xs text-red-400 bg-red-500/10 border border-red-500/20 rounded-lg px-3 py-2">
                {loginError}
              </p>
            )}
            <div className="flex items-center gap-2 pt-1">
              <button
                type="submit"
                disabled={loginLoading}
                className="flex-1 py-2.5 rounded-xl bg-[#F4C542] text-black font-black text-xs uppercase tracking-wider hover:brightness-110 disabled:opacity-50"
              >
                {loginLoading ? 'Signing in...' : 'Sign In as Owner'}
              </button>
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2.5 rounded-xl bg-white/5 border border-white/15 text-white font-bold text-xs uppercase hover:bg-white/10"
              >
                Close
              </button>
            </div>
            <div className="relative py-2">
              <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-white/10" /></div>
              <div className="relative flex justify-center text-[10px] uppercase"><span className="bg-[#0B0B0B] px-2 text-zinc-500">or</span></div>
            </div>
            <button
              type="button"
              onClick={async () => {
                setLoginError('');
                const res = await signInWithGoogle();
                if (!res.ok) setLoginError(res.error || 'Google sign-in failed.');
              }}
              className="w-full py-2.5 px-4 rounded-xl bg-white text-zinc-900 font-bold text-xs flex items-center justify-center gap-2.5 hover:bg-zinc-100 transition-colors shadow-sm"
            >
              <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
              </svg>
              <span>Continue with Google</span>
            </button>
          </form>

          {authContext && (
            <div className="pt-2 border-t border-white/10 text-center">
              <p className="text-[11px] text-zinc-400 mb-2">
                Signed in as <span className="text-white">{authContext.email}</span>
              </p>
              <button
                type="button"
                onClick={async () => {
                  await signOutMember();
                  setAuthContext(null);
                  setLoginError('');
                }}
                className="text-xs text-[#F4C542] underline hover:text-white"
              >
                Sign out and switch account
              </button>
            </div>
          )}
        </div>
      </div>
    );
  }

  const filteredLeads = leads.filter((l) => {
    const matchesSearch =
      l.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      l.phone.includes(searchQuery) ||
      (l.goal || '').toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'ALL' || l.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const verifiedRevenue = payments
    .filter((p) => p.status === 'Verified')
    .reduce((sum, p) => sum + p.amount_inr, 0);

  const activeMembersCount = memberships.filter((m) => m.status === 'Active').length;
  const convertedLeadsCount = leads.filter((l) => l.status === 'Converted').length;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-md p-1.5 sm:p-4">
      <div className="relative w-full max-w-6xl h-[95vh] sm:h-[92vh] bg-[#0B0B0B] border border-[#D4AF37]/40 rounded-2xl overflow-hidden shadow-2xl flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-3.5 bg-[#121212] border-b border-[#D4AF37]/30">
          <div>
            <div className="flex items-center space-x-2">
              <span className="font-heading text-base sm:text-lg font-black text-[#F4C542] tracking-wider uppercase">
                ROYAL OWNER CRM &amp; GYM MANAGEMENT
              </span>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#D4AF37]/15 text-[#F4C542] border border-[#D4AF37]/30 font-bold uppercase">
                {isSupabaseConfigured ? 'Supabase Live' : 'Local Mode'}
              </span>
            </div>
            {!isSupabaseConfigured && (
              <p className="text-[10px] text-amber-400/90 flex items-center mt-0.5">
                <ShieldAlert className="w-3 h-3 mr-1" />
                Supabase env vars not set — storing records locally in browser. Add VITE_SUPABASE_URL &amp; VITE_SUPABASE_ANON_KEY for cloud sync.
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/30"
            aria-label="Close Admin Dashboard"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Real Database KPIs */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 px-5 py-3 bg-[#0E0E0E] border-b border-white/10">
          <div className="p-3 rounded-xl bg-[#151515] border border-white/5">
            <div className="text-[10px] text-[#B8B8B8] uppercase font-bold">Total Enquiries</div>
            <div className="text-xl font-black text-white mt-0.5">{leads.length}</div>
          </div>
          <div className="p-3 rounded-xl bg-[#151515] border border-white/5">
            <div className="text-[10px] text-[#B8B8B8] uppercase font-bold">Converted Leads</div>
            <div className="text-xl font-black text-[#F4C542] mt-0.5">{convertedLeadsCount}</div>
          </div>
          <div className="p-3 rounded-xl bg-[#151515] border border-white/5">
            <div className="text-[10px] text-[#B8B8B8] uppercase font-bold">Active Memberships</div>
            <div className="text-xl font-black text-emerald-400 mt-0.5">{activeMembersCount}</div>
          </div>
          <div className="p-3 rounded-xl bg-[#151515] border border-white/5">
            <div className="text-[10px] text-[#B8B8B8] uppercase font-bold">Verified Revenue</div>
            <div className="text-xl font-black text-white mt-0.5">₹{verifiedRevenue.toLocaleString('en-IN')}</div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex items-center space-x-2 px-5 py-2.5 bg-[#111111] border-b border-white/10 overflow-x-auto">
          {[
            { id: 'crm', label: 'Leads & CRM', icon: Users },
            { id: 'memberships', label: 'Memberships & Payments', icon: CreditCard },
            { id: 'plans', label: 'Workouts & Diet', icon: Dumbbell },
            { id: 'community', label: 'Challenges & Referrals', icon: Trophy },
            { id: 'blog', label: 'Blog & Articles', icon: FileText },
          ].map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id as AdminTab)}
                className={`flex items-center space-x-1.5 px-3.5 py-2 rounded-lg text-xs font-bold uppercase tracking-wider whitespace-nowrap transition-all ${
                  activeTab === tab.id
                    ? 'bg-[#F4C542] text-black'
                    : 'bg-white/5 text-[#B8B8B8] hover:text-white'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-5 space-y-5">
          {/* TAB 1: CRM */}
          {activeTab === 'crm' && (
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row gap-3 justify-between">
                <div className="flex flex-1 gap-2">
                  <div className="relative flex-1 max-w-sm">
                    <Search className="w-4 h-4 text-[#B8B8B8] absolute left-3 top-2.5" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search name, phone, goal..."
                      className="w-full pl-9 pr-3 py-2 rounded-xl bg-[#161616] border border-white/10 text-xs text-white focus:border-[#D4AF37] outline-none"
                    />
                  </div>
                  <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    className="px-3 py-2 rounded-xl bg-[#161616] border border-white/10 text-xs text-white focus:border-[#D4AF37] outline-none"
                  >
                    <option value="ALL">All Statuses</option>
                    {LEAD_STATUSES.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>
                <button
                  type="button"
                  onClick={() => exportLeadsToCSV(filteredLeads)}
                  className="inline-flex items-center space-x-1.5 px-4 py-2 rounded-xl bg-[#D4AF37]/15 hover:bg-[#D4AF37]/25 text-[#F4C542] border border-[#D4AF37]/40 text-xs font-bold uppercase"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Export CSV</span>
                </button>
              </div>

              {filteredLeads.length === 0 ? (
                <div className="p-8 text-center rounded-2xl bg-[#141414] border border-white/5 text-xs text-[#B8B8B8]">
                  No enquiries recorded yet. Enquiries submitted from the website Contact / Free Trial form appear here automatically.
                </div>
              ) : (
                <div className="space-y-3">
                  {filteredLeads.map((lead) => (
                    <div key={lead.id} className="p-4 rounded-xl bg-[#141414] border border-white/10 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                      <div>
                        <div className="flex items-center space-x-2">
                          <span className="font-bold text-white text-sm">{lead.name}</span>
                          <span className="text-[10px] px-2 py-0.5 rounded bg-white/10 text-[#F4C542] font-semibold">
                            {lead.source}
                          </span>
                        </div>
                        <div className="text-xs text-[#B8B8B8] mt-1">
                          Phone: <strong className="text-white">{lead.phone}</strong> • Goal: {lead.goal || 'General Fitness'}
                        </div>
                        <div className="text-[10px] text-white/40 mt-0.5">
                          Submitted: {new Date(lead.created_at).toLocaleString()}
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        <select
                          value={lead.status}
                          onChange={async (e) => {
                            await updateLead(lead.id, { status: e.target.value as LeadStatus });
                            void loadAll();
                          }}
                          className="px-2.5 py-1.5 rounded-lg bg-[#0B0B0B] border border-[#D4AF37]/40 text-xs text-[#F4C542] font-bold"
                        >
                          {LEAD_STATUSES.map((s) => (
                            <option key={s} value={s}>{s}</option>
                          ))}
                        </select>

                        <input
                          type="date"
                          value={lead.follow_up_date || ''}
                          onChange={async (e) => {
                            await updateLead(lead.id, { follow_up_date: e.target.value });
                            void loadAll();
                          }}
                          className="px-2.5 py-1.5 rounded-lg bg-[#0B0B0B] border border-white/10 text-xs text-white"
                          title="Follow-up Date"
                        />

                        <a
                          href={createWhatsAppUrl(`Hi ${lead.name}, following up from Royal Fitness Studio Vedasandur regarding your ${lead.goal || 'fitness'} enquiry!`)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center space-x-1 px-3 py-1.5 rounded-lg bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 text-xs font-bold"
                        >
                          <MessageCircle className="w-3.5 h-3.5" />
                          <span>WhatsApp</span>
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* TAB 2: MEMBERSHIPS & PAYMENTS */}
          {activeTab === 'memberships' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
              <div className="space-y-3">
                <h3 className="text-sm font-bold text-[#F4C542] uppercase tracking-wider flex items-center">
                  <TrendingUp className="w-4 h-4 mr-2" /> Membership Applications
                </h3>
                {memberships.length === 0 ? (
                  <p className="p-6 rounded-xl bg-[#141414] border border-white/5 text-xs text-[#B8B8B8]">
                    No membership applications yet.
                  </p>
                ) : (
                  memberships.map((m) => (
                    <div key={m.id} className="p-4 rounded-xl bg-[#141414] border border-white/10 flex items-center justify-between">
                      <div>
                        <div className="font-bold text-white text-sm">{m.member_name}</div>
                        <div className="text-xs text-[#B8B8B8]">
                          {m.plan_name} • ₹{m.amount_inr} • {m.member_phone}
                        </div>
                        <div className="text-[10px] text-[#F4C542] mt-0.5">
                          Status: {m.status} {m.expiry_date ? `(Expires: ${m.expiry_date})` : ''}
                        </div>
                      </div>
                      {m.status === 'Pending' && (
                        <button
                          type="button"
                          onClick={async () => {
                            await activateMembership(m.id, m.duration_months);
                            void loadAll();
                          }}
                          className="px-3 py-1.5 rounded-lg bg-[#F4C542] text-black text-xs font-bold uppercase"
                        >
                          Activate
                        </button>
                      )}
                    </div>
                  ))
                )}
              </div>

              <div className="space-y-3">
                <h3 className="text-sm font-bold text-[#F4C542] uppercase tracking-wider flex items-center">
                  <CreditCard className="w-4 h-4 mr-2" /> Payment Records
                </h3>
                {payments.length === 0 ? (
                  <p className="p-6 rounded-xl bg-[#141414] border border-white/5 text-xs text-[#B8B8B8]">
                    No payment records yet.
                  </p>
                ) : (
                  payments.map((p) => (
                    <div key={p.id} className="p-4 rounded-xl bg-[#141414] border border-white/10 flex items-center justify-between">
                      <div>
                        <div className="font-bold text-white text-sm">{p.member_name} — ₹{p.amount_inr}</div>
                        <div className="text-xs text-[#B8B8B8]">
                          Receipt: {p.receipt_number} • {p.payment_method}
                        </div>
                        <div className="text-[10px] text-emerald-400 mt-0.5">Status: {p.status}</div>
                      </div>
                      {p.status === 'Pending' && (
                        <button
                          type="button"
                          onClick={async () => {
                            await verifyPayment(p.id);
                            void loadAll();
                          }}
                          className="inline-flex items-center space-x-1 px-3 py-1.5 rounded-lg bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 text-xs font-bold"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>Verify</span>
                        </button>
                      )}
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          {/* TAB 3: WORKOUT & NUTRITION PLANS */}
          {activeTab === 'plans' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="space-y-4 p-4 rounded-2xl bg-[#141414] border border-white/10">
                <h3 className="text-sm font-bold text-[#F4C542] uppercase flex items-center">
                  <Dumbbell className="w-4 h-4 mr-2" /> Assign Workout Plan
                </h3>
                <input
                  type="text"
                  placeholder="Member Name"
                  value={newWorkoutMember}
                  onChange={(e) => setNewWorkoutMember(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-[#0B0B0B] border border-white/10 text-xs text-white"
                />
                <input
                  type="text"
                  placeholder="Plan Title (e.g., 4-Day Hypertrophy Split)"
                  value={newWorkoutTitle}
                  onChange={(e) => setNewWorkoutTitle(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-[#0B0B0B] border border-white/10 text-xs text-white"
                />
                <textarea
                  placeholder="Trainer Notes & Exercises (Day 1: Chest/Triceps, Day 2: Back/Biceps...)"
                  value={newWorkoutNotes}
                  onChange={(e) => setNewWorkoutNotes(e.target.value)}
                  rows={3}
                  className="w-full px-3 py-2 rounded-xl bg-[#0B0B0B] border border-white/10 text-xs text-white"
                />
                <button
                  type="button"
                  onClick={() => {
                    if (!newWorkoutMember.trim() || !newWorkoutTitle.trim()) return;
                    saveWorkoutPlan({
                      member_name: newWorkoutMember.trim(),
                      title: newWorkoutTitle.trim(),
                      goal: 'Strength & Conditioning',
                      days: [{ day: 'Day 1', focus: 'Full Body / Custom', exercises: [{ name: 'Compound Lift', sets: '3', reps: '10-12', rest: '60s' }] }],
                      trainer_notes: newWorkoutNotes.trim(),
                    });
                    setNewWorkoutMember('');
                    setNewWorkoutTitle('');
                    setNewWorkoutNotes('');
                    void loadAll();
                  }}
                  className="inline-flex items-center space-x-1.5 px-4 py-2 rounded-xl bg-[#F4C542] text-black text-xs font-bold uppercase"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Save Workout Plan</span>
                </button>

                <div className="space-y-2 pt-2">
                  {workouts.map((w) => (
                    <div key={w.id} className="p-3 rounded-xl bg-[#0B0B0B] border border-white/5 flex justify-between items-center">
                      <div>
                        <div className="text-xs font-bold text-white">{w.title}</div>
                        <div className="text-[11px] text-[#B8B8B8]">Member: {w.member_name}</div>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          deleteWorkoutPlan(w.id);
                          void loadAll();
                        }}
                        className="text-red-400 hover:text-red-300 p-1"
                        aria-label="Delete workout plan"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-4 p-4 rounded-2xl bg-[#141414] border border-white/10">
                <h3 className="text-sm font-bold text-[#F4C542] uppercase flex items-center">
                  <Apple className="w-4 h-4 mr-2" /> Assign Nutrition Plan
                </h3>
                <input
                  type="text"
                  placeholder="Member Name"
                  value={newDietMember}
                  onChange={(e) => setNewDietMember(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-[#0B0B0B] border border-white/10 text-xs text-white"
                />
                <input
                  type="text"
                  placeholder="Diet Title (e.g., High-Protein Fat Loss)"
                  value={newDietTitle}
                  onChange={(e) => setNewDietTitle(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-[#0B0B0B] border border-white/10 text-xs text-white"
                />
                <textarea
                  placeholder="Meal Notes (Breakfast, Lunch, Snacks, Dinner)"
                  value={newDietNotes}
                  onChange={(e) => setNewDietNotes(e.target.value)}
                  rows={3}
                  className="w-full px-3 py-2 rounded-xl bg-[#0B0B0B] border border-white/10 text-xs text-white"
                />
                <button
                  type="button"
                  onClick={() => {
                    if (!newDietMember.trim() || !newDietTitle.trim()) return;
                    saveNutritionPlan({
                      member_name: newDietMember.trim(),
                      title: newDietTitle.trim(),
                      meals: [
                        { slot: 'Breakfast', items: 'Oats / Eggs / Sprouts', calories: '400 kcal', protein: '25g' },
                        { slot: 'Lunch', items: 'Brown Rice / Chicken or Paneer / Salad', calories: '550 kcal', protein: '35g' },
                        { slot: 'Snacks', items: 'Roasted Makhana / Fruits', calories: '200 kcal', protein: '8g' },
                        { slot: 'Dinner', items: '2 Rotis / Dal / Steamed Veggies', calories: '450 kcal', protein: '22g' },
                      ],
                      trainer_notes: newDietNotes.trim(),
                    });
                    setNewDietMember('');
                    setNewDietTitle('');
                    setNewDietNotes('');
                    void loadAll();
                  }}
                  className="inline-flex items-center space-x-1.5 px-4 py-2 rounded-xl bg-[#F4C542] text-black text-xs font-bold uppercase"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Save Diet Plan</span>
                </button>

                <div className="space-y-2 pt-2">
                  {nutrition.map((n) => (
                    <div key={n.id} className="p-3 rounded-xl bg-[#0B0B0B] border border-white/5 flex justify-between items-center">
                      <div>
                        <div className="text-xs font-bold text-white">{n.title}</div>
                        <div className="text-[11px] text-[#B8B8B8]">Member: {n.member_name}</div>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          deleteNutritionPlan(n.id);
                          void loadAll();
                        }}
                        className="text-red-400 hover:text-red-300 p-1"
                        aria-label="Delete nutrition plan"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: CHALLENGES & REFERRALS */}
          {activeTab === 'community' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="space-y-4 p-4 rounded-2xl bg-[#141414] border border-white/10">
                <h3 className="text-sm font-bold text-[#F4C542] uppercase flex items-center">
                  <Trophy className="w-4 h-4 mr-2" /> Create Fitness Challenge
                </h3>
                <input
                  type="text"
                  placeholder="Challenge Title (e.g., 30-Day Consistency Challenge)"
                  value={newChallengeTitle}
                  onChange={(e) => setNewChallengeTitle(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-[#0B0B0B] border border-white/10 text-xs text-white"
                />
                <input
                  type="text"
                  placeholder="Badge Name (e.g., Iron Warrior)"
                  value={newChallengeBadge}
                  onChange={(e) => setNewChallengeBadge(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-[#0B0B0B] border border-white/10 text-xs text-white"
                />
                <textarea
                  placeholder="Rules & Description"
                  value={newChallengeDesc}
                  onChange={(e) => setNewChallengeDesc(e.target.value)}
                  rows={2}
                  className="w-full px-3 py-2 rounded-xl bg-[#0B0B0B] border border-white/10 text-xs text-white"
                />
                <button
                  type="button"
                  onClick={() => {
                    if (!newChallengeTitle.trim()) return;
                    createChallenge({
                      title: newChallengeTitle.trim(),
                      description: newChallengeDesc.trim() || 'Complete daily check-ins for 30 days.',
                      rules: 'Check in at the gym floor daily.',
                      duration_days: 30,
                      badge_name: newChallengeBadge.trim() || 'Royal Finisher',
                    });
                    setNewChallengeTitle('');
                    setNewChallengeDesc('');
                    void loadAll();
                  }}
                  className="inline-flex items-center space-x-1.5 px-4 py-2 rounded-xl bg-[#F4C542] text-black text-xs font-bold uppercase"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Launch Challenge</span>
                </button>
                <div className="text-xs text-[#B8B8B8]">Active Challenges: {challenges.length}</div>
              </div>

              <div className="space-y-3 p-4 rounded-2xl bg-[#141414] border border-white/10">
                <h3 className="text-sm font-bold text-[#F4C542] uppercase flex items-center">
                  <Gift className="w-4 h-4 mr-2" /> Referral Verification
                </h3>
                {referrals.length === 0 ? (
                  <p className="text-xs text-[#B8B8B8]">No referrals submitted yet.</p>
                ) : (
                  referrals.map((r) => (
                    <div key={r.id} className="p-3 rounded-xl bg-[#0B0B0B] border border-white/5 flex justify-between items-center">
                      <div>
                        <div className="text-xs font-bold text-white">
                          {r.referred_name} ({r.referred_phone})
                        </div>
                        <div className="text-[11px] text-[#B8B8B8]">
                          Code: {r.referral_code} • Status: {r.status}
                        </div>
                      </div>
                      {r.status === 'Pending' && (
                        <button
                          type="button"
                          onClick={() => {
                            updateReferralStatus(r.id, 'Verified');
                            void loadAll();
                          }}
                          className="px-3 py-1 rounded-lg bg-emerald-500/20 text-emerald-300 text-xs font-bold"
                        >
                          Verify
                        </button>
                      )}
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          {/* TAB 5: BLOG & ARTICLES */}
          {activeTab === 'blog' && (
            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-[#141414] border border-white/10 space-y-3">
                <h3 className="text-sm font-bold text-[#F4C542] uppercase">Publish Fitness Article</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="text"
                    placeholder="Article Title"
                    value={newArticleTitle}
                    onChange={(e) => setNewArticleTitle(e.target.value)}
                    className="px-3 py-2 rounded-xl bg-[#0B0B0B] border border-white/10 text-xs text-white"
                  />
                  <select
                    value={newArticleCat}
                    onChange={(e) => setNewArticleCat(e.target.value as Article['category'])}
                    className="px-3 py-2 rounded-xl bg-[#0B0B0B] border border-white/10 text-xs text-white"
                  >
                    <option value="Workout Guides">Workout Guides</option>
                    <option value="Muscle Building">Muscle Building</option>
                    <option value="Weight Management">Weight Management</option>
                    <option value="Nutrition">Nutrition</option>
                    <option value="Announcements">Announcements</option>
                  </select>
                </div>
                <input
                  type="text"
                  placeholder="Short Summary / Excerpt"
                  value={newArticleExcerpt}
                  onChange={(e) => setNewArticleExcerpt(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-[#0B0B0B] border border-white/10 text-xs text-white"
                />
                <textarea
                  placeholder="Full Article Content"
                  value={newArticleContent}
                  onChange={(e) => setNewArticleContent(e.target.value)}
                  rows={3}
                  className="w-full px-3 py-2 rounded-xl bg-[#0B0B0B] border border-white/10 text-xs text-white"
                />
                <button
                  type="button"
                  onClick={() => {
                    if (!newArticleTitle.trim() || !newArticleContent.trim()) return;
                    saveArticle({
                      title: newArticleTitle.trim(),
                      category: newArticleCat,
                      excerpt: newArticleExcerpt.trim() || newArticleContent.slice(0, 100),
                      content: newArticleContent.trim(),
                      published: true,
                      author_name: 'D. Parthasarathy',
                    });
                    setNewArticleTitle('');
                    setNewArticleExcerpt('');
                    setNewArticleContent('');
                    void loadAll();
                  }}
                  className="inline-flex items-center space-x-1.5 px-4 py-2 rounded-xl bg-[#F4C542] text-black text-xs font-bold uppercase"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Publish Article</span>
                </button>
              </div>

              <div className="space-y-2">
                {articles.map((a) => (
                  <div key={a.id} className="p-3 rounded-xl bg-[#141414] border border-white/10 flex justify-between items-center">
                    <div>
                      <div className="text-xs font-bold text-white">{a.title}</div>
                      <div className="text-[11px] text-[#B8B8B8]">{a.category} • {new Date(a.published_at).toLocaleDateString()}</div>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        deleteArticle(a.id);
                        void loadAll();
                      }}
                      className="text-red-400 hover:text-red-300 p-1"
                      aria-label="Delete article"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
