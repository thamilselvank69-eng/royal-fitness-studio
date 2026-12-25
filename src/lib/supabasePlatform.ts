import { supabase, isSupabaseConfigured } from './supabase';
import { estimateWorkoutCaloriesMET } from './fitnessEngine';

export interface FitnessProfileRow {
  user_id: string;
  age: number | null;
  sex: 'male' | 'female' | 'other' | null;
  height_cm: number | null;
  weight_kg: number | null;
  activity_level: 'sedentary' | 'light' | 'moderate' | 'active' | 'very_active';
  fitness_goal: 'weight_loss' | 'muscle_gain' | 'strength' | 'endurance' | 'pcod_hormone' | 'general_fitness';
  experience_level: 'beginner' | 'intermediate' | 'advanced';
  training_days_per_week: number;
  session_duration_mins: number;
  dietary_preference: 'veg' | 'non_veg' | 'eggetarian' | 'vegan';
  bmi: number | null;
  bmr: number | null;
  tdee: number | null;
  daily_calorie_target: number | null;
  protein_target_g: number | null;
  carbs_target_g: number | null;
  fats_target_g: number | null;
  calculation_version: string;
  requires_professional_review: boolean;
  fittrack_state?: Record<string, unknown> | null;
}

export interface WorkoutLogRow {
  id: string;
  user_id: string;
  exercise_id: string | null;
  exercise_name: string;
  workout_date: string;
  sets_completed: number;
  reps_completed: number;
  weight_kg: number;
  duration_minutes: number;
  rpe: number | null;
  estimated_calories_kcal: number;
  status: 'completed' | 'partial' | 'skipped';
  notes: string | null;
  created_at: string;
}

export async function fetchFitnessProfile(userId: string): Promise<FitnessProfileRow | null> {
  if (!isSupabaseConfigured || !supabase) return null;
  const { data, error } = await supabase
    .from('fitness_profiles')
    .select('*')
    .eq('user_id', userId)
    .maybeSingle();
  if (error || !data) return null;
  return data as FitnessProfileRow;
}

export async function upsertFitnessProfile(profile: FitnessProfileRow): Promise<{ ok: boolean; error?: string }> {
  if (!isSupabaseConfigured || !supabase) return { ok: false, error: 'Supabase not configured' };
  const { error } = await supabase
    .from('fitness_profiles')
    .upsert({ ...profile, updated_at: new Date().toISOString() }, { onConflict: 'user_id' });
  if (error) return { ok: false, error: error.message };
  return { ok: true };
}

export async function fetchWorkoutLogs(userId: string, limit = 30): Promise<WorkoutLogRow[]> {
  if (!isSupabaseConfigured || !supabase) return [];
  const { data, error } = await supabase
    .from('workout_logs')
    .select('*')
    .eq('user_id', userId)
    .order('workout_date', { ascending: false })
    .limit(limit);
  if (error || !data) return [];
  return data as WorkoutLogRow[];
}

export async function logWorkout(input: {
  userId: string;
  exerciseId?: string | null;
  exerciseName: string;
  setsCompleted: number;
  repsCompleted: number;
  weightKg: number;
  durationMinutes: number;
  rpe?: number | null;
  userWeightKg?: number;
  metValue?: number;
  notes?: string;
}): Promise<{ ok: boolean; data?: WorkoutLogRow; error?: string }> {
  if (!isSupabaseConfigured || !supabase) return { ok: false, error: 'Supabase not configured' };

  const estimatedCalories = estimateWorkoutCaloriesMET(
    input.metValue ?? 5.0,
    input.userWeightKg ?? 70,
    input.durationMinutes
  );

  const { data, error } = await supabase
    .from('workout_logs')
    .insert({
      user_id: input.userId,
      exercise_id: input.exerciseId ?? null,
      exercise_name: input.exerciseName.trim(),
      sets_completed: input.setsCompleted,
      reps_completed: input.repsCompleted,
      weight_kg: input.weightKg,
      duration_minutes: input.durationMinutes,
      rpe: input.rpe ?? null,
      estimated_calories_kcal: estimatedCalories,
      status: 'completed',
      notes: input.notes?.trim() || null,
    })
    .select()
    .single();

  if (error) return { ok: false, error: error.message };
  return { ok: true, data: data as WorkoutLogRow };
}

export async function assignTrainerToMember(
  memberId: string,
  trainerId: string,
  assignedBy: string
): Promise<{ ok: boolean; error?: string }> {
  if (!isSupabaseConfigured || !supabase) return { ok: false, error: 'Supabase not configured' };
  const { error } = await supabase.from('trainer_assignments').upsert(
    {
      member_id: memberId,
      trainer_id: trainerId,
      assigned_by: assignedBy,
      active: true,
    },
    { onConflict: 'member_id,trainer_id' }
  );
  if (error) return { ok: false, error: error.message };
  return { ok: true };
}

// ============================================================================
// DAILY PROGRESS, MONTHLY REPORTS & NOTIFICATIONS
// ============================================================================
export interface DailyProgressRow {
  id?: string;
  user_id: string;
  log_date: string;
  body_weight?: number | null;
  body_fat_percentage?: number | null;
  waist_measurement?: number | null;
  chest_measurement?: number | null;
  arm_measurement?: number | null;
  workout_completed: boolean;
  workout_duration: number;
  calories_consumed: number;
  protein_consumed: number;
  carbohydrates_consumed: number;
  fat_consumed: number;
  water_intake: number;
  notes?: string | null;
}

export interface MonthlyReportRow {
  id: string;
  user_id: string;
  report_month: string;
  starting_weight: number | null;
  latest_weight: number | null;
  weight_change: number | null;
  total_workout_days: number;
  workout_completion_pct: number;
  avg_daily_calories: number;
  avg_protein_g: number;
  calculation_version: string;
  finalized_at: string;
}

export async function upsertDailyProgress(
  entry: DailyProgressRow
): Promise<{ ok: boolean; error?: string }> {
  if (!isSupabaseConfigured || !supabase) return { ok: false, error: 'Supabase not configured' };
  const { error } = await supabase
    .from('daily_progress')
    .upsert({ ...entry, updated_at: new Date().toISOString() }, { onConflict: 'user_id,log_date' });
  if (error) return { ok: false, error: error.message };
  return { ok: true };
}

export async function fetchDailyProgress(userId: string, limit = 60): Promise<DailyProgressRow[]> {
  if (!isSupabaseConfigured || !supabase) return [];
  const { data, error } = await supabase
    .from('daily_progress')
    .select('*')
    .eq('user_id', userId)
    .order('log_date', { ascending: false })
    .limit(limit);
  if (error || !data) return [];
  return data as DailyProgressRow[];
}

export async function generateMonthlyReport(
  userId: string,
  reportMonth: string // YYYY-MM
): Promise<{ ok: boolean; data?: MonthlyReportRow; error?: string }> {
  if (!isSupabaseConfigured || !supabase) return { ok: false, error: 'Supabase not configured' };
  const startDate = `${reportMonth}-01`;
  const [year, month] = reportMonth.split('-').map(Number);
  const endDate = new Date(year, month, 0).toISOString().slice(0, 10);

  const { data: logs, error: fetchErr } = await supabase
    .from('daily_progress')
    .select('*')
    .eq('user_id', userId)
    .gte('log_date', startDate)
    .lte('log_date', endDate)
    .order('log_date', { ascending: true });

  if (fetchErr) return { ok: false, error: fetchErr.message };
  const rows = (logs || []) as DailyProgressRow[];
  const weights = rows.map((r) => r.body_weight).filter((w): w is number => typeof w === 'number');
  const startingWeight = weights.length ? weights[0] : null;
  const latestWeight = weights.length ? weights[weights.length - 1] : null;
  const weightChange =
    startingWeight !== null && latestWeight !== null
      ? +(latestWeight - startingWeight).toFixed(2)
      : null;

  const totalWorkoutDays = rows.filter((r) => r.workout_completed).length;
  const daysInMonth = new Date(year, month, 0).getDate();
  const workoutCompletionPct = +((totalWorkoutDays / daysInMonth) * 100).toFixed(1);
  const avgDailyCalories = rows.length
    ? Math.round(rows.reduce((s, r) => s + (r.calories_consumed || 0), 0) / rows.length)
    : 0;
  const avgProteinG = rows.length
    ? +(rows.reduce((s, r) => s + (r.protein_consumed || 0), 0) / rows.length).toFixed(1)
    : 0;

  const { data: saved, error: saveErr } = await supabase
    .from('monthly_reports')
    .upsert(
      {
        user_id: userId,
        report_month: reportMonth,
        starting_weight: startingWeight,
        latest_weight: latestWeight,
        weight_change: weightChange,
        total_workout_days: totalWorkoutDays,
        workout_completion_pct: workoutCompletionPct,
        avg_daily_calories: avgDailyCalories,
        avg_protein_g: avgProteinG,
        calculation_version: 'monthly_v1',
        finalized_at: new Date().toISOString(),
      },
      { onConflict: 'user_id,report_month' }
    )
    .select()
    .single();

  if (saveErr) return { ok: false, error: saveErr.message };
  return { ok: true, data: saved as MonthlyReportRow };
}

export async function fetchNotifications(userId: string) {
  if (!isSupabaseConfigured || !supabase) return [];
  const { data, error } = await supabase
    .from('notifications')
    .select('*')
    .eq('user_id', userId)
    .order('created_at', { ascending: false })
    .limit(20);
  if (error || !data) return [];
  return data;
}

export async function markNotificationRead(notificationId: string): Promise<void> {
  if (!isSupabaseConfigured || !supabase) return;
  await supabase.from('notifications').update({ read: true }).eq('id', notificationId);
}
