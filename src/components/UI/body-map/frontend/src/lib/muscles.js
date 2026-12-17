export const INERT = ['head', 'hair', 'hands', 'knees', 'ankles', 'feet'];

export const MUSCLES = [
  'chest',
  'abs',
  'obliques',
  'front-delts',
  'side-delts',
  'rear-delts',
  'biceps',
  'triceps',
  'forearm',
  'lats',
  'trapezius',
  'upper-back',
  'lower-back',
  'quadriceps',
  'hamstring',
  'gluteal',
  'adductors',
  'calves',
  'tibialis',
  'serratus',
  'hip-flexors',
  'neck',
];

export const MUSCLE_NAME = {
  chest: 'Chest',
  abs: 'Abs',
  obliques: 'Obliques',
  'front-delts': 'Front Delts',
  'side-delts': 'Side Delts',
  'rear-delts': 'Rear Delts',
  biceps: 'Biceps',
  triceps: 'Triceps',
  forearm: 'Forearms',
  lats: 'Lats',
  trapezius: 'Traps',
  'upper-back': 'Upper Back',
  'lower-back': 'Lower Back',
  quadriceps: 'Quads',
  hamstring: 'Hamstrings',
  gluteal: 'Glutes',
  adductors: 'Adductors',
  calves: 'Calves',
  tibialis: 'Shins',
  serratus: 'Serratus',
  'hip-flexors': 'Hip Flexors',
  neck: 'Neck',
};

export function levelsOf(load = {}) {
  const out = {};
  for (const m of MUSCLES) out[m] = load[m] ? 3 : 0;
  return out;
}
