import React, { useEffect, useMemo, useState } from 'react';
import {
  Dumbbell,
  Sparkles,
  Plus,
  Trash2,
  Play,
  Calendar,
  Search,
  CheckCircle2,
  X,
} from 'lucide-react';
import { BodyModel3D } from './BodyModel3D';
import type { OpenGymExercise } from './ExerciseLibraryModal';

interface PlannedExercise {
  id: string;
  name: string;
  target: string;
  equipment: string;
  sets: number;
  reps: string;
  rest: string;
}

type DayKey = 'Mon' | 'Tue' | 'Wed' | 'Thu' | 'Fri' | 'Sat';
type WeeklyPlan = Record<DayKey, PlannedExercise[]>;

const DAYS: DayKey[] = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

const SPLIT_TEMPLATES: Record<
  string,
  { label: string; days: Record<DayKey, string[]> }
> = {
  ppl: {
    label: 'Push / Pull / Legs (6-Day)',
    days: {
      Mon: ['pectorals', 'front delts', 'triceps'],
      Tue: ['lats', 'upper back', 'biceps'],
      Wed: ['quads', 'hamstrings', 'calves'],
      Thu: ['pectorals', 'side delts', 'triceps'],
      Fri: ['lats', 'traps', 'biceps'],
      Sat: ['glutes', 'quads', 'abs'],
    },
  },
  upper_lower: {
    label: 'Upper / Lower (4-Day)',
    days: {
      Mon: ['pectorals', 'lats', 'front delts', 'biceps'],
      Tue: ['quads', 'hamstrings', 'glutes', 'calves'],
      Wed: ['abs'],
      Thu: ['upper back', 'side delts', 'triceps'],
      Fri: ['quads', 'hamstrings', 'calves'],
      Sat: ['abs'],
    },
  },
  full_body: {
    label: 'Full Body (3-Day)',
    days: {
      Mon: ['pectorals', 'lats', 'quads', 'abs'],
      Tue: [],
      Wed: ['front delts', 'hamstrings', 'biceps', 'triceps'],
      Thu: [],
      Fri: ['upper back', 'glutes', 'calves', 'abs'],
      Sat: [],
    },
  },
};

const LEVEL_PRESETS = {
  beginner: { sets: 3, reps: '10–12', rest: '90s' },
  intermediate: { sets: 4, reps: '8–10', rest: '75s' },
  advanced: { sets: 4, reps: '6–8', rest: '60s' },
};

const EMPTY_PLAN: WeeklyPlan = {
  Mon: [],
  Tue: [],
  Wed: [],
  Thu: [],
  Fri: [],
  Sat: [],
};

export const WorkoutPlannerView: React.FC = () => {
  const [exercises, setExercises] = useState<OpenGymExercise[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeDay, setActiveDay] = useState<DayKey>('Mon');
  const [split, setSplit] = useState<string>('ppl');
  const [level, setLevel] = useState<keyof typeof LEVEL_PRESETS>('intermediate');
  const [bodyPart, setBodyPart] = useState('all');
  const [targetMuscle, setTargetMuscle] = useState<string | null>(null);
  const [equipmentFilter, setEquipmentFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [previewEx, setPreviewEx] = useState<OpenGymExercise | null>(null);

  const [plan, setPlan] = useState<WeeklyPlan>(() => {
    try {
      const saved = localStorage.getItem('royal_workout_plan_v1');
      return saved ? { ...EMPTY_PLAN, ...JSON.parse(saved) } : EMPTY_PLAN;
    } catch {
      return EMPTY_PLAN;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('royal_workout_plan_v1', JSON.stringify(plan));
    } catch {
      // ignore storage quota errors
    }
  }, [plan]);

  useEffect(() => {
    fetch('/opengym-exercises.json')
      .then((r) => r.json())
      .then((data: OpenGymExercise[]) => {
        setExercises(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const equipments = useMemo(() => {
    const set = new Set(exercises.map((e) => e.equipment).filter(Boolean));
    return ['all', ...Array.from(set).sort()];
  }, [exercises]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return exercises
      .filter((ex) => {
        if (targetMuscle && (ex.target || '').toLowerCase() !== targetMuscle) return false;
        if (bodyPart !== 'all' && ex.bodyPart !== bodyPart) return false;
        if (equipmentFilter !== 'all' && ex.equipment !== equipmentFilter) return false;
        if (!q) return true;
        return (
          ex.name.toLowerCase().includes(q) ||
          (ex.target || '').toLowerCase().includes(q) ||
          (ex.equipment || '').toLowerCase().includes(q)
        );
      })
      .slice(0, 30);
  }, [exercises, search, bodyPart, targetMuscle, equipmentFilter]);

  const addExercise = (ex: OpenGymExercise) => {
    const preset = LEVEL_PRESETS[level];
    setPlan((prev) => {
      if (prev[activeDay].some((item) => item.id === ex.id)) return prev;
      return {
        ...prev,
        [activeDay]: [
          ...prev[activeDay],
          {
            id: ex.id,
            name: ex.name,
            target: ex.target || ex.bodyPart,
            equipment: ex.equipment,
            sets: preset.sets,
            reps: preset.reps,
            rest: preset.rest,
          },
        ],
      };
    });
  };

  const removeExercise = (day: DayKey, id: string) => {
    setPlan((prev) => ({
      ...prev,
      [day]: prev[day].filter((item) => item.id !== id),
    }));
  };

  const autoBuildPlan = () => {
    if (exercises.length === 0) return;
    const tpl = SPLIT_TEMPLATES[split] || SPLIT_TEMPLATES.ppl;
    const preset = LEVEL_PRESETS[level];
    const next: WeeklyPlan = { Mon: [], Tue: [], Wed: [], Thu: [], Fri: [], Sat: [] };

    for (const day of DAYS) {
      const targets = tpl.days[day] || [];
      const dayList: PlannedExercise[] = [];
      for (const t of targets) {
        const pool = exercises.filter(
          (ex) =>
            (ex.target || '').toLowerCase() === t &&
            (equipmentFilter === 'all' || ex.equipment === equipmentFilter)
        );
        const picks = pool.slice(0, 2);
        for (const p of picks) {
          if (!dayList.some((d) => d.id === p.id)) {
            dayList.push({
              id: p.id,
              name: p.name,
              target: p.target || p.bodyPart,
              equipment: p.equipment,
              sets: preset.sets,
              reps: preset.reps,
              rest: preset.rest,
            });
          }
        }
      }
      next[day] = dayList;
    }
    setPlan(next);
  };

  return (
    <div className="flex flex-col w-full h-full bg-[#0b0b0b] text-white overflow-hidden">
      {/* Top Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6 py-3 border-b border-[#D4AF37]/20 bg-[#111]">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-xl bg-[#D4AF37]/15 border border-[#D4AF37]/40 text-[#F4C542]">
            <Dumbbell className="w-4 h-4" />
          </div>
          <div>
            <h2 className="text-sm sm:text-base font-bold text-white">
              Pro Workout Planner
            </h2>
            <p className="text-[11px] text-zinc-400">
              Powered by {exercises.length.toLocaleString()} exercises &amp; 3D Anatomical Body Map
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <select
            value={split}
            onChange={(e) => setSplit(e.target.value)}
            className="px-2.5 py-1.5 rounded-lg bg-black/70 border border-white/15 text-xs text-white focus:border-[#D4AF37] outline-none"
          >
            {Object.entries(SPLIT_TEMPLATES).map(([k, v]) => (
              <option key={k} value={k}>
                {v.label}
              </option>
            ))}
          </select>

          <select
            value={level}
            onChange={(e) => setLevel(e.target.value as keyof typeof LEVEL_PRESETS)}
            className="px-2.5 py-1.5 rounded-lg bg-black/70 border border-white/15 text-xs text-white capitalize focus:border-[#D4AF37] outline-none"
          >
            <option value="beginner">Beginner (3×10–12)</option>
            <option value="intermediate">Intermediate (4×8–10)</option>
            <option value="advanced">Advanced (4×6–8)</option>
          </select>

          <button
            type="button"
            onClick={autoBuildPlan}
            disabled={loading}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-gradient-to-r from-[#D4AF37] to-[#F4C542] text-black text-xs font-bold shadow hover:brightness-110 transition disabled:opacity-50"
          >
            <Sparkles className="w-3.5 h-3.5" />
            Auto-Build Weekly Plan
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-y-auto overscroll-contain scroll-smooth p-4 sm:p-5">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* Left: 3D Anatomical Body Map */}
          <div className="lg:col-span-4 xl:col-span-4 lg:sticky lg:top-0 space-y-3">
            <BodyModel3D
              selectedBodyPart={bodyPart}
              onSelectBodyPart={(bp, tm) => {
                setBodyPart(bp);
                setTargetMuscle(tm ?? null);
              }}
            />
          </div>

          {/* Right: Weekly Plan + Exercise Picker */}
          <div className="lg:col-span-8 xl:col-span-8 space-y-5">
            {/* Day Tabs */}
            <div className="rounded-2xl border border-[#D4AF37]/25 bg-[#121212] p-4 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#F4C542]">
                  <Calendar className="w-4 h-4" />
                  <span>Weekly Schedule ({activeDay})</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {DAYS.map((d) => (
                    <button
                      key={d}
                      type="button"
                      onClick={() => setActiveDay(d)}
                      className={`px-3 py-1 rounded-lg text-xs font-bold transition ${
                        activeDay === d
                          ? 'bg-[#D4AF37] text-black'
                          : 'bg-white/5 text-zinc-300 hover:bg-white/10'
                      }`}
                    >
                      {d} ({plan[d].length})
                    </button>
                  ))}
                </div>
              </div>

              {plan[activeDay].length === 0 ? (
                <div className="py-6 text-center text-xs text-zinc-400 border border-dashed border-white/10 rounded-xl">
                  No exercises for {activeDay} yet. Tap any muscle on the body map below or click{' '}
                  <strong className="text-[#F4C542]">Auto-Build Weekly Plan</strong>.
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {plan[activeDay].map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center gap-3 p-2.5 rounded-xl bg-black/60 border border-white/10"
                    >
                      <img
                        src={`/exercise-media/still/${item.id}.webp`}
                        alt={item.name}
                        className="w-12 h-12 rounded-lg object-cover bg-black shrink-0"
                      />
                      <div className="min-w-0 flex-1">
                        <div className="text-xs font-semibold text-white capitalize truncate">
                          {item.name}
                        </div>
                        <div className="text-[11px] text-[#F4C542] capitalize">
                          {item.sets} sets × {item.reps} • Rest {item.rest}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeExercise(activeDay, item.id)}
                        className="p-1.5 rounded-lg text-zinc-400 hover:text-red-400 hover:bg-white/5"
                        title="Remove"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Exercise Picker */}
            <div className="space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <div className="relative">
                  <Search className="w-4 h-4 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search 6,554 exercises..."
                    className="w-full pl-9 pr-3 py-2 rounded-lg bg-black/70 border border-white/10 text-xs text-white placeholder:text-zinc-500 focus:border-[#D4AF37] outline-none"
                  />
                </div>
                <select
                  value={equipmentFilter}
                  onChange={(e) => setEquipmentFilter(e.target.value)}
                  className="px-3 py-2 rounded-lg bg-black/70 border border-white/10 text-xs text-white capitalize focus:border-[#D4AF37] outline-none"
                >
                  {equipments.map((eq) => (
                    <option key={eq} value={eq}>
                      {eq === 'all' ? 'All Equipment' : eq}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                {filtered.map((ex) => {
                  const isAdded = plan[activeDay].some((p) => p.id === ex.id);
                  return (
                    <div
                      key={ex.id}
                      className="rounded-xl border border-white/10 bg-[#141414] overflow-hidden flex flex-col"
                    >
                      <div
                        onClick={() => setPreviewEx(ex)}
                        className="relative aspect-square bg-black cursor-pointer group"
                      >
                        <img
                          src={`/exercise-media/still/${ex.id}.webp`}
                          alt={ex.name}
                          loading="lazy"
                          className="w-full h-full object-cover group-hover:scale-105 transition"
                        />
                        <div className="absolute bottom-2 right-2 p-1.5 rounded-full bg-black/80 text-[#F4C542]">
                          <Play className="w-3 h-3" />
                        </div>
                      </div>
                      <div className="p-2.5 flex-1 flex flex-col justify-between gap-2">
                        <div className="text-xs font-semibold text-white capitalize line-clamp-2">
                          {ex.name}
                        </div>
                        <button
                          type="button"
                          onClick={() => addExercise(ex)}
                          disabled={isAdded}
                          className={`w-full inline-flex items-center justify-center gap-1 py-1.5 rounded-lg text-[11px] font-bold transition ${
                            isAdded
                              ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                              : 'bg-[#D4AF37]/15 hover:bg-[#D4AF37] text-[#F4C542] hover:text-black border border-[#D4AF37]/40'
                          }`}
                        >
                          {isAdded ? (
                            <>
                              <CheckCircle2 className="w-3 h-3" /> Added
                            </>
                          ) : (
                            <>
                              <Plus className="w-3 h-3" /> Add to {activeDay}
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Video Preview Modal */}
      {previewEx && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4"
          onClick={() => setPreviewEx(null)}
        >
          <div
            className="w-full max-w-lg rounded-2xl border border-[#D4AF37]/40 bg-[#111] p-4 space-y-3"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold capitalize text-white">{previewEx.name}</h3>
              <button
                type="button"
                onClick={() => setPreviewEx(null)}
                className="p-1 rounded-lg text-zinc-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <video
              src={`/exercise-media/clip/${previewEx.id}.mp4`}
              poster={`/exercise-media/still/${previewEx.id}.webp`}
              autoPlay
              loop
              muted
              playsInline
              controls
              className="w-full aspect-square rounded-xl bg-black object-cover"
            />
          </div>
        </div>
      )}
    </div>
  );
};
