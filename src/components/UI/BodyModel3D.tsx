import React, { useEffect, useState } from 'react';
import { Sparkles } from 'lucide-react';
// @ts-ignore JSX module from openGym-body-map-3d-representation
import BodyMap from './body-map/frontend/src/components/BodyMap.jsx';

interface BodyModel3DProps {
  selectedBodyPart: string;
  selectedMuscle?: string | null;
  onSelectBodyPart: (bodyPart: string, targetMuscle?: string | null) => void;
}

const SLUG_TO_BODY_PART: Record<string, string> = {
  chest: 'chest',
  abs: 'waist',
  obliques: 'waist',
  'front-delts': 'shoulders',
  'side-delts': 'shoulders',
  'rear-delts': 'shoulders',
  shoulders: 'shoulders',
  biceps: 'upper arms',
  triceps: 'upper arms',
  forearm: 'lower arms',
  lats: 'back',
  trapezius: 'back',
  'upper-back': 'back',
  'lower-back': 'back',
  quadriceps: 'upper legs',
  hamstring: 'upper legs',
  gluteal: 'upper legs',
  adductors: 'upper legs',
  'hip-flexors': 'upper legs',
  calves: 'lower legs',
  tibialis: 'lower legs',
  serratus: 'chest',
  neck: 'neck',
};

const SLUG_TO_TARGET: Record<string, string> = {
  biceps: 'biceps',
  triceps: 'triceps',
  forearm: 'forearms',
  quadriceps: 'quads',
  hamstring: 'hamstrings',
  gluteal: 'glutes',
  adductors: 'adductors',
  calves: 'calves',
  tibialis: 'shins',
  serratus: 'serratus anterior',
  'hip-flexors': 'hip flexors',
  abs: 'abs',
  obliques: 'obliques',
  'front-delts': 'front delts',
  'side-delts': 'side delts',
  'rear-delts': 'rear delts',
  lats: 'lats',
  trapezius: 'traps',
  'upper-back': 'upper back',
  'lower-back': 'spine',
  chest: 'pectorals',
};

export const BodyModel3D: React.FC<BodyModel3DProps> = ({
  selectedBodyPart,
  selectedMuscle,
  onSelectBodyPart,
}) => {
  const [bodyType, setBodyType] = useState<'male' | 'female'>('male');
  const [selectedSlug, setSelectedSlug] = useState<string | null>(null);

  useEffect(() => {
    if (!selectedMuscle) {
      if (selectedBodyPart === 'all') setSelectedSlug(null);
      return;
    }
    const targetLower = selectedMuscle.toLowerCase();
    const matchedSlug =
      Object.entries(SLUG_TO_TARGET).find(([, t]) => t.toLowerCase() === targetLower)?.[0] ||
      Object.entries(SLUG_TO_BODY_PART).find(([, bp]) => bp.toLowerCase() === targetLower)?.[0] ||
      targetLower;
    setSelectedSlug(matchedSlug);
  }, [selectedMuscle, selectedBodyPart]);

  const handleMuscleClick = (slug: string) => {
    if (selectedSlug === slug) {
      setSelectedSlug(null);
      onSelectBodyPart('all', null);
    } else {
      setSelectedSlug(slug);
      onSelectBodyPart(SLUG_TO_BODY_PART[slug] || 'all', SLUG_TO_TARGET[slug] || null);
    }
  };

  return (
    <div className="flex flex-col items-center justify-between rounded-2xl border border-[#D4AF37]/30 bg-gradient-to-b from-[#14110a] via-[#0b0b0b] to-[#080808] p-3.5 shadow-[0_0_40px_rgba(212,175,55,0.08)]">
      {/* Top Bar */}
      <div className="w-full flex items-center justify-between gap-2 mb-2">
        <div className="flex items-center gap-1.5">
          <Sparkles className="w-4 h-4 text-[#D4AF37]" />
          <span className="text-xs font-bold uppercase tracking-wider text-[#F4C542]">
            Anatomical Body Map
          </span>
        </div>
        <div className="flex items-center rounded-lg bg-black/60 border border-white/10 p-0.5 text-[11px] font-semibold">
          <button
            type="button"
            onClick={() => setBodyType('male')}
            className={`px-2 py-0.5 rounded-md transition ${
              bodyType === 'male' ? 'bg-[#D4AF37] text-black' : 'text-zinc-400 hover:text-white'
            }`}
          >
            Male
          </button>
          <button
            type="button"
            onClick={() => setBodyType('female')}
            className={`px-2 py-0.5 rounded-md transition ${
              bodyType === 'female' ? 'bg-[#D4AF37] text-black' : 'text-zinc-400 hover:text-white'
            }`}
          >
            Female
          </button>
        </div>
      </div>

      {/* Front & Back Anatomical Body Map */}
      <div className="w-full py-2">
        <BodyMap
          body={bodyType}
          selected={selectedSlug}
          onMuscle={handleMuscleClick}
          className="royal-bodymap"
        />
      </div>

      {/* Status & Quick Pills */}
      <div className="w-full space-y-2 mt-2">
        <div className="text-center text-xs text-zinc-300 min-h-[18px]">
          {selectedSlug ? (
            <span>
              Selected:{' '}
              <strong className="text-[#F4C542] capitalize">
                {selectedSlug.replace(/-/g, ' ')}
              </strong>
            </span>
          ) : (
            <span className="text-zinc-400">Tap any muscle (Front or Back)</span>
          )}
        </div>

        <div className="flex flex-wrap justify-center gap-1.5">
          <button
            type="button"
            onClick={() => {
              setSelectedSlug(null);
              onSelectBodyPart('all', null);
            }}
            className={`px-2.5 py-1 rounded-full text-[11px] font-semibold border transition ${
              selectedBodyPart === 'all'
                ? 'bg-[#D4AF37] text-black border-[#D4AF37]'
                : 'bg-white/5 text-zinc-300 border-white/10 hover:border-[#D4AF37]/50'
            }`}
          >
            All Muscles
          </button>
          <button
            type="button"
            onClick={() => {
              setSelectedSlug(null);
              onSelectBodyPart(selectedBodyPart === 'cardio' ? 'all' : 'cardio', null);
            }}
            className={`px-2.5 py-1 rounded-full text-[11px] font-semibold border transition ${
              selectedBodyPart === 'cardio'
                ? 'bg-[#D4AF37] text-black border-[#D4AF37]'
                : 'bg-white/5 text-zinc-300 border-white/10 hover:border-[#D4AF37]/50'
            }`}
          >
            Cardio
          </button>
        </div>
      </div>
    </div>
  );
};
