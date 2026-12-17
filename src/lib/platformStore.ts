import { supabase, isSupabaseConfigured } from './supabase';
import type {
  Lead,
  LeadStatus,
  MembershipRecord,
  PaymentRecord,
  WorkoutPlan,
  NutritionPlan,
  ProgressLog,
  Challenge,
  ReferralRecord,
  Article,
} from '../types/platform';

const STORAGE_KEYS = {
  leads: 'royal_gym_leads_v1',
  memberships: 'royal_gym_memberships_v1',
  payments: 'royal_gym_payments_v1',
  workouts: 'royal_gym_workouts_v1',
  nutrition: 'royal_gym_nutrition_v1',
  progress: 'royal_gym_progress_v1',
  challenges: 'royal_gym_challenges_v1',
  referrals: 'royal_gym_referrals_v1',
  articles: 'royal_gym_articles_v1',
};

function readLocal<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function writeLocal<T>(key: string, data: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch {
    // ignore storage quota errors
  }
}

// ============================================================================
// LEADS (CRM)
// ============================================================================
export async function fetchLeads(): Promise<Lead[]> {
  if (isSupabaseConfigured && supabase) {
    const { data, error } = await supabase
      .from('leads')
      .select('*')
      .order('created_at', { ascending: false });
    if (!error && data) return data as Lead[];
  }
  return readLocal<Lead[]>(STORAGE_KEYS.leads, []);
}

export async function createLead(
  input: Omit<Lead, 'id' | 'created_at' | 'status'>
): Promise<Lead> {
  const newLead: Lead = {
    ...input,
    id: crypto.randomUUID(),
    status: 'New',
    created_at: new Date().toISOString(),
  };

  if (isSupabaseConfigured && supabase) {
    const { data, error } = await supabase
      .from('leads')
      .insert({
        name: newLead.name,
        phone: newLead.phone,
        email: newLead.email,
        goal: newLead.goal,
        source: newLead.source,
        status: newLead.status,
        marketing_consent: newLead.marketing_consent ?? false,
      })
      .select()
      .single();
    if (!error && data) return data as Lead;
  }

  const existing = readLocal<Lead[]>(STORAGE_KEYS.leads, []);
  writeLocal(STORAGE_KEYS.leads, [newLead, ...existing]);
  return newLead;
}

export async function updateLead(
  id: string,
  patch: Partial<Pick<Lead, 'status' | 'follow_up_date' | 'notes'>>
): Promise<void> {
  if (isSupabaseConfigured && supabase) {
    await supabase.from('leads').update(patch).eq('id', id);
  }
  const existing = readLocal<Lead[]>(STORAGE_KEYS.leads, []);
  writeLocal(
    STORAGE_KEYS.leads,
    existing.map((l) => (l.id === id ? { ...l, ...patch } : l))
  );
}

export function exportLeadsToCSV(leads: Lead[]): void {
  const headers = ['Name', 'Phone', 'Email', 'Goal', 'Source', 'Status', 'Follow-up Date', 'Notes', 'Created At'];
  const rows = leads.map((l) => [
    l.name,
    l.phone,
    l.email || '',
    l.goal || '',
    l.source,
    l.status,
    l.follow_up_date || '',
    (l.notes || '').replace(/"/g, '""'),
    l.created_at,
  ]);
  const csv = [headers, ...rows]
    .map((r) => r.map((cell) => `"${String(cell)}"`).join(','))
    .join('\n');

  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `royal-gym-leads-${new Date().toISOString().slice(0, 10)}.csv`;
  a.click();
  URL.revokeObjectURL(url);
}

// ============================================================================
// MEMBERSHIPS & PAYMENTS
// ============================================================================
export async function fetchMemberships(): Promise<MembershipRecord[]> {
  if (isSupabaseConfigured && supabase) {
    const { data, error } = await supabase
      .from('memberships')
      .select('*')
      .order('created_at', { ascending: false });
    if (!error && data) return data as MembershipRecord[];
  }
  return readLocal<MembershipRecord[]>(STORAGE_KEYS.memberships, []);
}

export async function createMembershipApplication(
  input: Omit<MembershipRecord, 'id' | 'created_at' | 'status'>
): Promise<MembershipRecord> {
  const record: MembershipRecord = {
    ...input,
    id: crypto.randomUUID(),
    status: 'Pending',
    created_at: new Date().toISOString(),
  };

  if (isSupabaseConfigured && supabase) {
    const { data, error } = await supabase
      .from('memberships')
      .insert(record)
      .select()
      .single();
    if (!error && data) return data as MembershipRecord;
  }

  const existing = readLocal<MembershipRecord[]>(STORAGE_KEYS.memberships, []);
  writeLocal(STORAGE_KEYS.memberships, [record, ...existing]);
  return record;
}

export async function activateMembership(id: string, durationMonths: number): Promise<void> {
  const start = new Date();
  const expiry = new Date(start);
  expiry.setMonth(expiry.getMonth() + durationMonths);

  const patch = {
    status: 'Active' as const,
    start_date: start.toISOString().slice(0, 10),
    expiry_date: expiry.toISOString().slice(0, 10),
  };

  if (isSupabaseConfigured && supabase) {
    await supabase.from('memberships').update(patch).eq('id', id);
  }
  const existing = readLocal<MembershipRecord[]>(STORAGE_KEYS.memberships, []);
  writeLocal(
    STORAGE_KEYS.memberships,
    existing.map((m) => (m.id === id ? { ...m, ...patch } : m))
  );
}

export async function fetchPayments(): Promise<PaymentRecord[]> {
  if (supabase) {
    const { data, error } = await supabase
      .from('payments')
      .select('*')
      .order('created_at', { ascending: false });
    if (!error && data) return data as PaymentRecord[];
  }
  return readLocal<PaymentRecord[]>(STORAGE_KEYS.payments, []);
}

export async function recordPayment(
  input: Omit<PaymentRecord, 'id' | 'created_at' | 'receipt_number'>
): Promise<PaymentRecord> {
  const receipt_number = `RFS-${Date.now().toString().slice(-6)}`;
  const payment: PaymentRecord = {
    ...input,
    id: crypto.randomUUID(),
    receipt_number,
    created_at: new Date().toISOString(),
  };

  if (supabase) {
    const { data: userData } = await supabase.auth.getUser();
    const { data, error } = await supabase
      .from('payments')
      .insert([{
        membership_id: input.membership_id,
        user_id: userData?.user?.id ?? null,
        amount_inr: input.amount_inr,
        currency: 'INR',
        payment_method: input.payment_method,
        status: input.status,
        receipt_number,
      }])
      .select()
      .single();
    if (!error && data) return data as PaymentRecord;
  }

  const existing = readLocal<PaymentRecord[]>(STORAGE_KEYS.payments, []);
  writeLocal(STORAGE_KEYS.payments, [payment, ...existing]);
  return payment;
}

export async function verifyPayment(id: string): Promise<void> {
  if (supabase) {
    const { data: userData } = await supabase.auth.getUser();
    await supabase
      .from('payments')
      .update({ status: 'Verified', verified_by: userData?.user?.id ?? null })
      .eq('id', id);
    return;
  }
  const existing = readLocal<PaymentRecord[]>(STORAGE_KEYS.payments, []);
  writeLocal(
    STORAGE_KEYS.payments,
    existing.map((p) => (p.id === id ? { ...p, status: 'Verified' } : p))
  );
}

// ============================================================================
// WORKOUT & NUTRITION PLANS
// ============================================================================
export async function fetchWorkoutPlans(): Promise<WorkoutPlan[]> {
  if (supabase) {
    const { data, error } = await supabase
      .from('workout_plans')
      .select('*')
      .order('updated_at', { ascending: false });
    if (!error && data) {
      return data.map((row: Record<string, unknown>) => ({
        id: String(row.id),
        title: String(row.title ?? ''),
        goal: String(row.goal ?? ''),
        member_name: String(row.trainer_notes ?? ''),
        days: Array.isArray(row.days_json) ? row.days_json : [],
        trainer_notes: String(row.trainer_notes ?? ''),
        updated_at: String(row.updated_at ?? row.created_at ?? new Date().toISOString()),
      })) as WorkoutPlan[];
    }
  }
  return readLocal<WorkoutPlan[]>(STORAGE_KEYS.workouts, []);
}

export async function saveWorkoutPlan(plan: Omit<WorkoutPlan, 'id' | 'updated_at'>): Promise<WorkoutPlan> {
  const now = new Date().toISOString();
  if (supabase) {
    const { data: userData } = await supabase.auth.getUser();
    const { data, error } = await supabase
      .from('workout_plans')
      .insert([{
        title: plan.title,
        goal: plan.goal,
        days_json: plan.days ?? [],
        trainer_notes: plan.trainer_notes ?? plan.member_name ?? '',
        created_by: userData?.user?.id ?? null,
        member_id: userData?.user?.id ?? null,
      }])
      .select()
      .single();
    if (!error && data) {
      return {
        ...plan,
        id: String(data.id),
        updated_at: String(data.updated_at ?? now),
      };
    }
  }

  const newPlan: WorkoutPlan = {
    ...plan,
    id: crypto.randomUUID(),
    updated_at: now,
  };
  const existing = readLocal<WorkoutPlan[]>(STORAGE_KEYS.workouts, []);
  writeLocal(STORAGE_KEYS.workouts, [newPlan, ...existing]);
  return newPlan;
}

export async function deleteWorkoutPlan(id: string): Promise<void> {
  if (supabase) {
    await supabase.from('workout_plans').delete().eq('id', id);
    return;
  }
  writeLocal(
    STORAGE_KEYS.workouts,
    readLocal<WorkoutPlan[]>(STORAGE_KEYS.workouts, []).filter((p) => p.id !== id)
  );
}

export async function fetchNutritionPlans(): Promise<NutritionPlan[]> {
  if (supabase) {
    const { data, error } = await supabase
      .from('nutrition_plans')
      .select('*')
      .order('updated_at', { ascending: false });
    if (!error && data) {
      return data.map((row: Record<string, unknown>) => ({
        id: String(row.id),
        title: String(row.title ?? ''),
        member_name: String(row.trainer_notes ?? ''),
        meals: Array.isArray(row.meals_json) ? row.meals_json : [],
        trainer_notes: String(row.trainer_notes ?? ''),
        updated_at: String(row.updated_at ?? row.created_at ?? new Date().toISOString()),
      })) as NutritionPlan[];
    }
  }
  return readLocal<NutritionPlan[]>(STORAGE_KEYS.nutrition, []);
}

export async function saveNutritionPlan(plan: Omit<NutritionPlan, 'id' | 'updated_at'>): Promise<NutritionPlan> {
  const now = new Date().toISOString();
  if (supabase) {
    const { data: userData } = await supabase.auth.getUser();
    const { data, error } = await supabase
      .from('nutrition_plans')
      .insert([{
        title: plan.title,
        meals_json: plan.meals ?? [],
        trainer_notes: plan.trainer_notes ?? plan.member_name ?? '',
        created_by: userData?.user?.id ?? null,
        member_id: userData?.user?.id ?? null,
      }])
      .select()
      .single();
    if (!error && data) {
      return {
        ...plan,
        id: String(data.id),
        updated_at: String(data.updated_at ?? now),
      };
    }
  }

  const newPlan: NutritionPlan = {
    ...plan,
    id: crypto.randomUUID(),
    updated_at: now,
  };
  const existing = readLocal<NutritionPlan[]>(STORAGE_KEYS.nutrition, []);
  writeLocal(STORAGE_KEYS.nutrition, [newPlan, ...existing]);
  return newPlan;
}

export async function deleteNutritionPlan(id: string): Promise<void> {
  if (supabase) {
    await supabase.from('nutrition_plans').delete().eq('id', id);
    return;
  }
  writeLocal(
    STORAGE_KEYS.nutrition,
    readLocal<NutritionPlan[]>(STORAGE_KEYS.nutrition, []).filter((p) => p.id !== id)
  );
}

// ============================================================================
// PROGRESS LOGS
// ============================================================================
export function fetchProgressLogs(): ProgressLog[] {
  return readLocal<ProgressLog[]>(STORAGE_KEYS.progress, []);
}

export function addProgressLog(log: Omit<ProgressLog, 'id'>): ProgressLog {
  const entry: ProgressLog = { ...log, id: crypto.randomUUID() };
  const existing = fetchProgressLogs();
  writeLocal(STORAGE_KEYS.progress, [entry, ...existing]);
  return entry;
}

// ============================================================================
// CHALLENGES & LEADERBOARD
// ============================================================================
export async function fetchChallenges(): Promise<Challenge[]> {
  if (supabase) {
    const { data, error } = await supabase
      .from('challenges')
      .select('*, challenge_participants(user_id, score, completed)')
      .order('created_at', { ascending: false });
    if (!error && data) {
      return data.map((row: Record<string, unknown>) => {
        const parts = Array.isArray(row.challenge_participants) ? row.challenge_participants : [];
        return {
          id: String(row.id),
          title: String(row.title ?? ''),
          description: String(row.description ?? ''),
          rules: String(row.rules ?? ''),
          duration_days: Number(row.duration_days ?? 30),
          badge_name: String(row.badge_name ?? 'Finisher'),
          is_active: Boolean(row.is_active ?? true),
          participants: parts.map((p: Record<string, unknown>, idx: number) => ({
            member_name: `Member ${idx + 1}`,
            score: Number(p.score ?? 0),
            completed: Boolean(p.completed ?? false),
          })),
        };
      }) as Challenge[];
    }
  }
  return readLocal<Challenge[]>(STORAGE_KEYS.challenges, []);
}

export async function createChallenge(
  input: Omit<Challenge, 'id' | 'participants' | 'is_active'>
): Promise<Challenge> {
  if (supabase) {
    const { data, error } = await supabase
      .from('challenges')
      .insert([{
        title: input.title,
        description: input.description,
        rules: input.rules,
        duration_days: input.duration_days,
        badge_name: input.badge_name,
        is_active: true,
      }])
      .select()
      .single();
    if (!error && data) {
      return {
        ...input,
        id: String(data.id),
        is_active: true,
        participants: [],
      };
    }
  }

  const challenge: Challenge = {
    ...input,
    id: crypto.randomUUID(),
    is_active: true,
    participants: [],
  };
  const existing = readLocal<Challenge[]>(STORAGE_KEYS.challenges, []);
  writeLocal(STORAGE_KEYS.challenges, [challenge, ...existing]);
  return challenge;
}

export async function joinChallenge(challengeId: string, memberName: string): Promise<void> {
  if (supabase) {
    const { data: userData } = await supabase.auth.getUser();
    if (userData?.user?.id) {
      await supabase
        .from('challenge_participants')
        .insert([{ challenge_id: challengeId, user_id: userData.user.id, score: 0, completed: false }]);
      return;
    }
  }
  const existing = readLocal<Challenge[]>(STORAGE_KEYS.challenges, []);
  writeLocal(
    STORAGE_KEYS.challenges,
    existing.map((c) => {
      if (c.id !== challengeId) return c;
      if (c.participants.some((p) => p.member_name.toLowerCase() === memberName.toLowerCase())) {
        return c;
      }
      return {
        ...c,
        participants: [...c.participants, { member_name: memberName, score: 0, completed: false }],
      };
    })
  );
}

// ============================================================================
// REFERRALS
// ============================================================================
export function fetchReferrals(): ReferralRecord[] {
  return readLocal<ReferralRecord[]>(STORAGE_KEYS.referrals, []);
}

export function createReferral(
  input: Omit<ReferralRecord, 'id' | 'created_at' | 'status'>
): ReferralRecord {
  const ref: ReferralRecord = {
    ...input,
    id: crypto.randomUUID(),
    status: 'Pending',
    created_at: new Date().toISOString(),
  };
  writeLocal(STORAGE_KEYS.referrals, [ref, ...fetchReferrals()]);
  return ref;
}

export function updateReferralStatus(id: string, status: ReferralRecord['status']): void {
  writeLocal(
    STORAGE_KEYS.referrals,
    fetchReferrals().map((r) => (r.id === id ? { ...r, status } : r))
  );
}

// ============================================================================
// BLOG & RESOURCE CENTRE
// ============================================================================
export function fetchArticles(onlyPublished = false): Article[] {
  const list = readLocal<Article[]>(STORAGE_KEYS.articles, []);
  return onlyPublished ? list.filter((a) => a.published) : list;
}

export function saveArticle(
  input: Omit<Article, 'id' | 'slug' | 'published_at'>
): Article {
  const article: Article = {
    ...input,
    id: crypto.randomUUID(),
    slug: input.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, ''),
    published_at: new Date().toISOString(),
  };
  writeLocal(STORAGE_KEYS.articles, [article, ...fetchArticles(false)]);
  return article;
}

export function deleteArticle(id: string): void {
  writeLocal(
    STORAGE_KEYS.articles,
    fetchArticles(false).filter((a) => a.id !== id)
  );
}

export type { LeadStatus };
