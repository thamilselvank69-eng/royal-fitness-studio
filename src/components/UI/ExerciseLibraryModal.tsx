import React, { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Search, ChevronLeft, ChevronRight, Play, Target, Layers, Crown } from 'lucide-react';
import { BodyModel3D } from './BodyModel3D';

export interface OpenGymExercise {
  id: string;
  name: string;
  bodyPart: string;
  equipment: string;
  target: string;
  secondaryMuscles?: string[];
  category?: string;
  description?: string;
  instructions?: string[];
}

interface ExerciseLibraryModalProps {
  isOpen: boolean;
  onClose: () => void;
  embedded?: boolean;
  initialSearch?: string;
}

const PAGE_SIZE = 24;
let cachedExercises: OpenGymExercise[] | null = null;
let cachedFullMap: Map<string, OpenGymExercise> | null = null;
let fullFetchPromise: Promise<Map<string, OpenGymExercise>> | null = null;

async function fetchJsonWithCache<T>(url: string): Promise<T> {
  if (typeof caches !== 'undefined') {
    try {
      const cache = await caches.open('royal-gym-exercises-v1');
      const hit = await cache.match(url);
      if (hit) return (await hit.json()) as T;
      const res = await fetch(url);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      await cache.put(url, res.clone());
      return (await res.json()) as T;
    } catch {
      // Fallback to normal fetch if Cache API is unavailable
    }
  }
  const res = await fetch(url);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return (await res.json()) as T;
}

function loadFullExerciseMap(): Promise<Map<string, OpenGymExercise>> {
  if (cachedFullMap) return Promise.resolve(cachedFullMap);
  if (!fullFetchPromise) {
    fullFetchPromise = fetchJsonWithCache<OpenGymExercise[]>('/opengym-exercises.json')
      .then((list) => {
        const map = new Map<string, OpenGymExercise>();
        for (const item of list) {
          if (item?.id) map.set(item.id, item);
        }
        cachedFullMap = map;
        return map;
      })
      .catch(() => {
        fullFetchPromise = null;
        return new Map<string, OpenGymExercise>();
      });
  }
  return fullFetchPromise;
}

export const ExerciseLibraryModal: React.FC<ExerciseLibraryModalProps> = ({ isOpen, onClose, embedded = false, initialSearch = '' }) => {
  const [exercises, setExercises] = useState<OpenGymExercise[]>(cachedExercises || []);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [search, setSearch] = useState(initialSearch);

  useEffect(() => {
    if (initialSearch) {
      setSearch(initialSearch);
      setBodyPart('all');
      setEquipment('all');
      setPage(1);
    }
  }, [initialSearch]);

  useEffect(() => {
    if (!initialSearch || exercises.length === 0) return;
    const cleaned = initialSearch.trim().toLowerCase().replace(/\([^)]*\)/g, '').replace(/[/\\_-]+/g, ' ').replace(/\s+/g, ' ').trim();
    const match = exercises.find((ex) => (ex.name || '').toLowerCase().replace(/[-_]/g, ' ').includes(cleaned));
    if (match?.target) {
      setTargetMuscle(match.target.toLowerCase());
    }
  }, [initialSearch, exercises]);
  const [bodyPart, setBodyPart] = useState('all');
  const [targetMuscle, setTargetMuscle] = useState<string | null>(null);
  const [equipment, setEquipment] = useState('all');
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState<OpenGymExercise | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    if (cachedExercises && cachedExercises.length > 48) {
      setExercises(cachedExercises);
      return;
    }
    let cancelled = false;
    setError('');

    // Tier 1: Load top 48 exercises (5.1 KB) immediately so UI renders in milliseconds even on slow 4G
    if (exercises.length === 0) {
      setLoading(true);
      fetchJsonWithCache<OpenGymExercise[]>('/opengym-exercises-top.json')
        .then((top) => {
          if (cancelled || cachedExercises) return;
          if (Array.isArray(top) && top.length > 0) {
            setExercises(top);
            setLoading(false);
          }
        })
        .catch(() => {
          // Tier 2 will still populate the list or surface the error
        });
    }

    // Tier 2: Load compact lite index for all 6,554 exercises (660 KB, cached in browser Cache API)
    fetchJsonWithCache<OpenGymExercise[]>('/opengym-exercises-lite.json')
      .then((data) => {
        if (cancelled) return;
        cachedExercises = data;
        setExercises(data);
        setLoading(false);
      })
      .catch((err) => {
        if (cancelled) return;
        if (exercises.length === 0) {
          setError(`Failed to load exercises: ${err.message}`);
        }
        setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [isOpen]);

  // Tier 3: Enrich selected exercise with full description & instructions on demand
  useEffect(() => {
    if (!selected || selected.instructions?.length) return;
    let cancelled = false;
    void loadFullExerciseMap().then((map) => {
      if (cancelled) return;
      const full = map.get(selected.id);
      if (full) {
        setSelected((prev) => (prev && prev.id === full.id ? { ...prev, ...full } : prev));
      }
    });
    return () => {
      cancelled = true;
    };
  }, [selected?.id]);

  const bodyParts = useMemo(() => {
    const set = new Set(exercises.map((e) => e.bodyPart).filter(Boolean));
    return ['all', ...Array.from(set).sort()];
  }, [exercises]);

  const equipments = useMemo(() => {
    const set = new Set(exercises.map((e) => e.equipment).filter(Boolean));
    return ['all', ...Array.from(set).sort()];
  }, [exercises]);

  const filtered = useMemo(() => {
    const raw = search.trim().toLowerCase();
    const cleaned = raw.replace(/\([^)]*\)/g, '').replace(/[/\\_-]+/g, ' ').replace(/\s+/g, ' ').trim();

    const baseList = exercises.filter((ex) => {
      if (targetMuscle && (ex.target || '').toLowerCase() !== targetMuscle) return false;
      if (bodyPart !== 'all' && ex.bodyPart !== bodyPart) return false;
      if (equipment !== 'all' && ex.equipment !== equipment) return false;
      return true;
    });

    if (!cleaned) return baseList;

    const exactMatches = baseList.filter((ex) => {
      const nameNorm = (ex.name || '').toLowerCase().replace(/[-_]/g, ' ');
      const targetNorm = (ex.target || '').toLowerCase().replace(/[-_]/g, ' ');
      const equipNorm = (ex.equipment || '').toLowerCase().replace(/[-_]/g, ' ');
      return nameNorm.includes(cleaned) || targetNorm.includes(cleaned) || equipNorm.includes(cleaned);
    });

    if (exactMatches.length > 0) return exactMatches;

    // Fallback: match significant keywords (e.g., "Inverted Row (table/bar)" -> "row", "inverted")
    const words = cleaned.split(' ').filter((w) => w.length >= 3);
    if (words.length === 0) return exactMatches;

    return baseList.filter((ex) => {
      const haystack = `${ex.name || ''} ${ex.target || ''} ${ex.bodyPart || ''}`.toLowerCase();
      return words.some((w) => haystack.includes(w));
    });
  }, [exercises, search, bodyPart, targetMuscle, equipment]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const visible = filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  if (!isOpen) return null;

  if (embedded) {
    return (
      <div className="flex flex-col w-full h-full bg-[#0b0b0b] text-white overflow-hidden">
        {/* Filters */}
        {!selected && (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 px-5 py-3 border-b border-white/10 bg-[#111]">
            <div className="relative">
              <Search className="w-4 h-4 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search exercise, muscle, equipment..."
                className="w-full pl-9 pr-3 py-2 rounded-lg bg-black/70 border border-white/10 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-[#D4AF37]"
              />
            </div>
            <select
              aria-label="Filter by body part"
              value={bodyPart}
              onChange={(e) => {
                setBodyPart(e.target.value);
                setTargetMuscle(null);
              }}
              className="px-3 py-2 rounded-lg bg-black/70 border border-white/10 text-sm text-white capitalize focus:outline-none focus:border-[#D4AF37]"
            >
              {bodyParts.map((bp) => (
                <option key={bp} value={bp}>
                  {bp === 'all' ? 'All Body Parts' : bp}
                </option>
              ))}
            </select>
            <select
              aria-label="Filter by equipment"
              value={equipment}
              onChange={(e) => setEquipment(e.target.value)}
              className="px-3 py-2 rounded-lg bg-black/70 border border-white/10 text-sm text-white capitalize focus:outline-none focus:border-[#D4AF37]"
            >
              {equipments.map((eq) => (
                <option key={eq} value={eq}>
                  {eq === 'all' ? 'All Equipment' : eq}
                </option>
              ))}
            </select>
          </div>
        )}
        <div className="flex-1 overflow-y-auto overscroll-contain scroll-smooth p-4 sm:p-5">
          {!loading && !error && !selected && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
              <div className="lg:col-span-5 xl:col-span-4 lg:sticky lg:top-0">
                <BodyModel3D
                  selectedBodyPart={bodyPart}
                  selectedMuscle={targetMuscle}
                  onSelectBodyPart={(bp, tm) => {
                    setBodyPart(bp);
                    setTargetMuscle(tm ?? null);
                  }}
                />
              </div>
              <div className="lg:col-span-7 xl:col-span-8 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5 gap-3">
                {visible.map((ex) => (
                  <button
                    key={ex.id}
                    onClick={() => setSelected(ex)}
                    className="group text-left rounded-xl border border-white/10 bg-gradient-to-b from-[#171717] to-[#0f0f0f] hover:border-[#D4AF37]/70 hover:shadow-[0_0_20px_rgba(212,175,55,0.16)] transition-all duration-200 overflow-hidden flex flex-col"
                  >
                    <div className="relative aspect-square w-full bg-black overflow-hidden">
                      <img
                        src={`/exercise-media/still/${ex.id}.webp`}
                        alt={ex.name}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                      />
                      <div className="absolute bottom-2 right-2 p-1.5 rounded-full bg-black/80 border border-[#D4AF37]/40 text-[#F4C542]">
                        <Play className="w-3 h-3" />
                      </div>
                    </div>
                    <div className="p-2.5 space-y-1.5 flex-1 flex flex-col justify-between">
                      <h3 className="text-xs font-semibold text-white group-hover:text-[#F4C542] transition capitalize line-clamp-2">
                        {ex.name}
                      </h3>
                      <div className="flex flex-wrap gap-1 text-[10px] text-zinc-300 capitalize">
                        <span className="px-1.5 py-0.5 rounded bg-[#D4AF37]/10 border border-[#D4AF37]/25 text-[#F4C542]">
                          {ex.target}
                        </span>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}
          {!loading && !error && selected && (
            <div className="max-w-4xl mx-auto space-y-6">
              <button
                onClick={() => setSelected(null)}
                className="inline-flex items-center gap-2 text-sm text-[#D4AF37] hover:underline"
              >
                <ChevronLeft className="w-4 h-4" />
                Back to all exercises
              </button>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
                <div className="rounded-xl overflow-hidden border border-white/10 bg-black">
                  <video
                    key={selected.id}
                    src={`/exercise-media/clip/${selected.id}.mp4`}
                    poster={`/exercise-media/still/${selected.id}.webp`}
                    autoPlay
                    loop
                    muted
                    playsInline
                    controls
                    className="w-full aspect-square object-cover"
                  />
                </div>
                <div className="space-y-4">
                  <h3 className="text-2xl font-bold capitalize text-white">{selected.name}</h3>
                  {selected.description && <p className="text-sm text-zinc-300">{selected.description}</p>}
                  {selected.instructions && selected.instructions.length > 0 && (
                    <ol className="space-y-2 text-sm text-zinc-300 list-decimal list-inside">
                      {selected.instructions.map((step, idx) => (
                        <li key={idx}>{step}</li>
                      ))}
                    </ol>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  useEffect(() => {
    setPage(1);
  }, [search, bodyPart, equipment]);

  if (embedded) {
    return (
      <div className="flex flex-col w-full h-full bg-[#0b0b0b] text-white overflow-hidden">
        {/* Filters */}
        {!selected && (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 px-5 py-3 border-b border-white/10 bg-[#111]">
            <div className="relative">
              <Search className="w-4 h-4 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search exercise, muscle, equipment..."
                className="w-full pl-9 pr-3 py-2 rounded-lg bg-black/70 border border-white/10 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-[#D4AF37]"
              />
            </div>
            <select
              aria-label="Filter by body part"
              value={bodyPart}
              onChange={(e) => {
                setBodyPart(e.target.value);
                setTargetMuscle(null);
              }}
              className="px-3 py-2 rounded-lg bg-black/70 border border-white/10 text-sm text-white capitalize focus:outline-none focus:border-[#D4AF37]"
            >
              {bodyParts.map((bp) => (
                <option key={bp} value={bp}>
                  {bp === 'all' ? 'All Body Parts' : bp}
                </option>
              ))}
            </select>
            <select
              aria-label="Filter by equipment"
              value={equipment}
              onChange={(e) => setEquipment(e.target.value)}
              className="px-3 py-2 rounded-lg bg-black/70 border border-white/10 text-sm text-white capitalize focus:outline-none focus:border-[#D4AF37]"
            >
              {equipments.map((eq) => (
                <option key={eq} value={eq}>
                  {eq === 'all' ? 'All Equipment' : eq}
                </option>
              ))}
            </select>
          </div>
        )}
        <div className="flex-1 overflow-y-auto overscroll-contain scroll-smooth p-4 sm:p-5">
          {!loading && !error && !selected && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
              <div className="lg:col-span-5 xl:col-span-4 lg:sticky lg:top-0">
                <BodyModel3D
                  selectedBodyPart={bodyPart}
                  selectedMuscle={targetMuscle}
                  onSelectBodyPart={(bp, tm) => {
                    setBodyPart(bp);
                    setTargetMuscle(tm ?? null);
                  }}
                />
              </div>
              <div className="lg:col-span-7 xl:col-span-8 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5 gap-3">
                {visible.map((ex) => (
                  <button
                    key={ex.id}
                    onClick={() => setSelected(ex)}
                    className="group text-left rounded-xl border border-white/10 bg-gradient-to-b from-[#171717] to-[#0f0f0f] hover:border-[#D4AF37]/70 hover:shadow-[0_0_20px_rgba(212,175,55,0.16)] transition-all duration-200 overflow-hidden flex flex-col"
                  >
                    <div className="relative aspect-square w-full bg-black overflow-hidden">
                      <img
                        src={`/exercise-media/still/${ex.id}.webp`}
                        alt={ex.name}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                      />
                      <div className="absolute bottom-2 right-2 p-1.5 rounded-full bg-black/80 border border-[#D4AF37]/40 text-[#F4C542]">
                        <Play className="w-3 h-3" />
                      </div>
                    </div>
                    <div className="p-2.5 space-y-1.5 flex-1 flex flex-col justify-between">
                      <h3 className="text-xs font-semibold text-white group-hover:text-[#F4C542] transition capitalize line-clamp-2">
                        {ex.name}
                      </h3>
                      <div className="flex flex-wrap gap-1 text-[10px] text-zinc-300 capitalize">
                        <span className="px-1.5 py-0.5 rounded bg-[#D4AF37]/10 border border-[#D4AF37]/25 text-[#F4C542]">
                          {ex.target}
                        </span>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}
          {!loading && !error && selected && (
            <div className="max-w-4xl mx-auto space-y-6">
              <button
                onClick={() => setSelected(null)}
                className="inline-flex items-center gap-2 text-sm text-[#D4AF37] hover:underline"
              >
                <ChevronLeft className="w-4 h-4" />
                Back to all exercises
              </button>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
                <div className="rounded-xl overflow-hidden border border-white/10 bg-black">
                  <video
                    key={selected.id}
                    src={`/exercise-media/clip/${selected.id}.mp4`}
                    poster={`/exercise-media/still/${selected.id}.webp`}
                    autoPlay
                    loop
                    muted
                    playsInline
                    controls
                    className="w-full aspect-square object-cover"
                  />
                </div>
                <div className="space-y-4">
                  <h3 className="text-2xl font-bold capitalize text-white">{selected.name}</h3>
                  {selected.description && <p className="text-sm text-zinc-300">{selected.description}</p>}
                  {selected.instructions && selected.instructions.length > 0 && (
                    <ol className="space-y-2 text-sm text-zinc-300 list-decimal list-inside">
                      {selected.instructions.map((step, idx) => (
                        <li key={idx}>{step}</li>
                      ))}
                    </ol>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-md p-0"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.96, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.96, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex flex-col w-full h-full bg-[#0b0b0b] text-white shadow-2xl overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-5 py-4 border-b border-[#D4AF37]/20 bg-gradient-to-r from-black via-[#141108] to-black">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-gradient-to-br from-[#F4C542]/25 to-[#D4AF37]/10 border border-[#D4AF37]/40 text-[#F4C542] shadow-[0_0_15px_rgba(212,175,55,0.2)]">
                  <Crown className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-lg sm:text-xl font-bold tracking-wide bg-gradient-to-r from-white via-[#F4C542] to-[#D4AF37] bg-clip-text text-transparent">
                    RoyalGym Exercise Library
                  </h2>
                  <p className="text-xs text-zinc-400">
                    {exercises.length > 0
                      ? `${filtered.length.toLocaleString()} of ${exercises.length.toLocaleString()} exercises • Select a muscle on the 3D body`
                      : 'Loading exercise catalogue...'}
                  </p>
                </div>
              </div>
              <button
                onClick={onClose}
                className="p-2 rounded-lg text-zinc-400 hover:text-white hover:bg-white/10 transition"
                aria-label="Close Exercise Library"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Filters */}
            {!selected && (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 px-5 py-3 border-b border-white/10 bg-[#111]">
                <div className="relative">
                  <Search className="w-4 h-4 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search exercise, muscle, equipment..."
                    className="w-full pl-9 pr-3 py-2 rounded-lg bg-black/70 border border-white/10 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-[#D4AF37]"
                  />
                </div>
                <select
                  value={bodyPart}
                  onChange={(e) => {
                    setBodyPart(e.target.value);
                    setTargetMuscle(null);
                  }}
                  className="px-3 py-2 rounded-lg bg-black/70 border border-white/10 text-sm text-white capitalize focus:outline-none focus:border-[#D4AF37]"
                >
                  {bodyParts.map((bp) => (
                    <option key={bp} value={bp}>
                      {bp === 'all' ? 'All Body Parts' : bp}
                    </option>
                  ))}
                </select>
                <select
                  value={equipment}
                  onChange={(e) => setEquipment(e.target.value)}
                  className="px-3 py-2 rounded-lg bg-black/70 border border-white/10 text-sm text-white capitalize focus:outline-none focus:border-[#D4AF37]"
                >
                  {equipments.map((eq) => (
                    <option key={eq} value={eq}>
                      {eq === 'all' ? 'All Equipment' : eq}
                    </option>
                  ))}
                </select>
              </div>
            )}

            {/* Body */}
            <div className="flex-1 overflow-y-auto overscroll-contain scroll-smooth p-4 sm:p-5">
              {loading && (
                <div className="flex items-center justify-center h-full text-zinc-400 text-sm">
                  Loading 6,554 exercises...
                </div>
              )}

              {error && (
                <div className="flex items-center justify-center h-full text-red-400 text-sm">
                  {error}
                </div>
              )}

              {!loading && !error && selected && (
                <div className="max-w-4xl mx-auto space-y-6">
                  <button
                    onClick={() => setSelected(null)}
                    className="inline-flex items-center gap-2 text-sm text-[#D4AF37] hover:underline"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    Back to all exercises
                  </button>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
                    <div className="rounded-xl overflow-hidden border border-white/10 bg-black">
                      <video
                        key={selected.id}
                        src={`/exercise-media/clip/${selected.id}.mp4`}
                        poster={`/exercise-media/still/${selected.id}.webp`}
                        autoPlay
                        loop
                        muted
                        playsInline
                        controls
                        className="w-full aspect-square object-cover"
                      />
                    </div>

                    <div className="space-y-4">
                      <div>
                        <span className="inline-block px-2.5 py-0.5 rounded-full text-xs font-medium bg-[#D4AF37]/15 text-[#D4AF37] border border-[#D4AF37]/30 capitalize mb-2">
                          {selected.category || selected.bodyPart}
                        </span>
                        <h3 className="text-2xl font-bold capitalize text-white">
                          {selected.name}
                        </h3>
                      </div>

                      {selected.description && (
                        <p className="text-sm text-zinc-300 leading-relaxed">
                          {selected.description}
                        </p>
                      )}

                      <div className="grid grid-cols-2 gap-3 text-xs">
                        <div className="p-3 rounded-lg bg-white/5 border border-white/10">
                          <div className="flex items-center gap-1.5 text-zinc-400 mb-1">
                            <Target className="w-3.5 h-3.5 text-[#D4AF37]" />
                            Target Muscle
                          </div>
                          <div className="font-semibold capitalize text-white">{selected.target}</div>
                        </div>
                        <div className="p-3 rounded-lg bg-white/5 border border-white/10">
                          <div className="flex items-center gap-1.5 text-zinc-400 mb-1">
                            <Layers className="w-3.5 h-3.5 text-[#D4AF37]" />
                            Equipment
                          </div>
                          <div className="font-semibold capitalize text-white">{selected.equipment}</div>
                        </div>
                      </div>

                      {selected.secondaryMuscles && selected.secondaryMuscles.length > 0 && (
                        <div className="text-xs text-zinc-400">
                          <span className="text-zinc-300 font-medium">Secondary Muscles: </span>
                          <span className="capitalize">{selected.secondaryMuscles.join(', ')}</span>
                        </div>
                      )}

                      {selected.instructions && selected.instructions.length > 0 && (
                        <div className="space-y-2 pt-2">
                          <h4 className="text-sm font-semibold text-[#D4AF37]">Instructions</h4>
                          <ol className="space-y-2 text-sm text-zinc-300 list-decimal list-inside">
                            {selected.instructions.map((step, idx) => (
                              <li key={idx} className="leading-relaxed">
                                {step}
                              </li>
                            ))}
                          </ol>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {!loading && !error && !selected && (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
                  {/* Left: Interactive Anatomical Body Map */}
                  <div className="lg:col-span-5 xl:col-span-4 lg:sticky lg:top-0">
                    <BodyModel3D
                      selectedBodyPart={bodyPart}
                      onSelectBodyPart={(bp, tm) => {
                        setBodyPart(bp);
                        setTargetMuscle(tm ?? null);
                      }}
                    />
                  </div>

                  {/* Right: Compact Exercise Cards Grid */}
                  <div className="lg:col-span-7 xl:col-span-8 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5 gap-3">
                    {visible.map((ex) => (
                      <button
                        key={ex.id}
                        onClick={() => setSelected(ex)}
                        className="group text-left rounded-xl border border-white/10 bg-gradient-to-b from-[#171717] to-[#0f0f0f] hover:border-[#D4AF37]/70 hover:shadow-[0_0_20px_rgba(212,175,55,0.16)] transition-all duration-200 overflow-hidden flex flex-col"
                      >
                        <div className="relative aspect-square w-full bg-black overflow-hidden">
                          <img
                            src={`/exercise-media/still/${ex.id}.webp`}
                            alt={ex.name}
                            loading="lazy"
                            className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition" />
                          <div className="absolute bottom-2 right-2 p-1.5 rounded-full bg-black/80 border border-[#D4AF37]/40 text-[#F4C542] opacity-85 group-hover:opacity-100 group-hover:scale-110 transition">
                            <Play className="w-3 h-3" />
                          </div>
                        </div>
                        <div className="p-2.5 space-y-1.5 flex-1 flex flex-col justify-between">
                          <h3 className="text-xs font-semibold text-white group-hover:text-[#F4C542] transition capitalize line-clamp-2">
                            {ex.name}
                          </h3>
                          <div className="flex flex-wrap gap-1 text-[10px] text-zinc-300 capitalize">
                            <span className="px-1.5 py-0.5 rounded bg-[#D4AF37]/10 border border-[#D4AF37]/25 text-[#F4C542]">
                              {ex.target}
                            </span>
                            <span className="px-1.5 py-0.5 rounded bg-white/5 border border-white/10">
                              {ex.equipment}
                            </span>
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Pagination */}
            {!loading && !error && !selected && filtered.length > 0 && (
              <div className="flex items-center justify-between px-5 py-3 border-t border-white/10 bg-black/60 text-xs text-zinc-400">
                <span>
                  Page {currentPage} of {totalPages}
                </span>
                <div className="flex items-center gap-2">
                  <button
                    disabled={currentPage <= 1}
                    onClick={() => setPage((p) => Math.max(1, p - 1))}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-white/10 bg-white/5 text-white disabled:opacity-40 hover:border-[#D4AF37]/50"
                  >
                    <ChevronLeft className="w-4 h-4" /> Prev
                  </button>
                  <button
                    disabled={currentPage >= totalPages}
                    onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-white/10 bg-white/5 text-white disabled:opacity-40 hover:border-[#D4AF37]/50"
                  >
                    Next <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
