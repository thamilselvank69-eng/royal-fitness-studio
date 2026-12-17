// ============================================================================
// ROYAL GYM — SCIENTIFIC FITNESS & DETERMINISTIC NUTRITION ENGINE
// ============================================================================

export type Sex = 'male' | 'female' | 'other';
export type ActivityLevel = 'sedentary' | 'light' | 'moderate' | 'active' | 'very_active';
export type FitnessGoal =
  | 'weight_loss'
  | 'muscle_gain'
  | 'strength'
  | 'endurance'
  | 'pcod_hormone'
  | 'general_fitness';

export interface FitnessInput {
  weightKg: number;
  heightCm: number;
  age: number;
  sex: Sex;
  activityLevel: ActivityLevel;
  goal: FitnessGoal;
  isPregnant?: boolean;
  hasMedicalCondition?: boolean;
}

export interface FitnessCalculationResult {
  valid: boolean;
  error?: string;
  bmi: number;
  bmiCategory: string;
  bmr: number;
  tdee: number;
  dailyCalorieTarget: number;
  proteinTargetG: number;
  carbsTargetG: number;
  fatsTargetG: number;
  calculationVersion: string;
  requiresProfessionalReview: boolean;
  safetyNotes: string[];
  disclaimer: string;
}

const ACTIVITY_FACTORS: Record<ActivityLevel, number> = {
  sedentary: 1.2,
  light: 1.375,
  moderate: 1.55,
  active: 1.725,
  very_active: 1.9,
};

export function calculateBMI(weightKg: number, heightCm: number): { bmi: number; category: string } {
  if (weightKg <= 0 || heightCm <= 0) {
    return { bmi: 0, category: 'Invalid' };
  }
  const heightM = heightCm / 100;
  const bmi = +(weightKg / (heightM * heightM)).toFixed(1);
  let category = 'Normal Weight';
  if (bmi < 18.5) category = 'Underweight';
  else if (bmi <= 24.9) category = 'Normal Weight';
  else if (bmi <= 29.9) category = 'Overweight';
  else category = 'Obese';
  return { bmi, category };
}

export function calculateFitnessMetrics(input: FitnessInput): FitnessCalculationResult {
  const { weightKg, heightCm, age, sex, activityLevel, goal, isPregnant, hasMedicalCondition } = input;

  if (!Number.isFinite(weightKg) || weightKg < 20 || weightKg > 300) {
    return {
      valid: false,
      error: 'Weight must be between 20 kg and 300 kg.',
      bmi: 0,
      bmiCategory: 'Invalid',
      bmr: 0,
      tdee: 0,
      dailyCalorieTarget: 0,
      proteinTargetG: 0,
      carbsTargetG: 0,
      fatsTargetG: 0,
      calculationVersion: 'mifflin_st_jeor_v1',
      requiresProfessionalReview: true,
      safetyNotes: [],
      disclaimer: '',
    };
  }

  if (!Number.isFinite(heightCm) || heightCm < 80 || heightCm > 250) {
    return {
      valid: false,
      error: 'Height must be between 80 cm and 250 cm.',
      bmi: 0,
      bmiCategory: 'Invalid',
      bmr: 0,
      tdee: 0,
      dailyCalorieTarget: 0,
      proteinTargetG: 0,
      carbsTargetG: 0,
      fatsTargetG: 0,
      calculationVersion: 'mifflin_st_jeor_v1',
      requiresProfessionalReview: true,
      safetyNotes: [],
      disclaimer: '',
    };
  }

  if (!Number.isFinite(age) || age < 10 || age > 110) {
    return {
      valid: false,
      error: 'Age must be between 10 and 110 years.',
      bmi: 0,
      bmiCategory: 'Invalid',
      bmr: 0,
      tdee: 0,
      dailyCalorieTarget: 0,
      proteinTargetG: 0,
      carbsTargetG: 0,
      fatsTargetG: 0,
      calculationVersion: 'mifflin_st_jeor_v1',
      requiresProfessionalReview: true,
      safetyNotes: [],
      disclaimer: '',
    };
  }

  const safetyNotes: string[] = [];
  let requiresProfessionalReview = false;

  if (age < 18) {
    requiresProfessionalReview = true;
    safetyNotes.push('Minor (<18 years): Calorie restriction is not recommended without pediatric/clinical supervision.');
  }
  if (isPregnant) {
    requiresProfessionalReview = true;
    safetyNotes.push('Pregnancy: Consult a qualified physician or prenatal nutritionist before following calorie targets.');
  }
  if (hasMedicalCondition) {
    requiresProfessionalReview = true;
    safetyNotes.push('Medical condition reported: Trainer/physician clearance required.');
  }

  const { bmi, category: bmiCategory } = calculateBMI(weightKg, heightCm);

  // Mifflin-St Jeor Equation
  const sexOffset = sex === 'female' ? -161 : 5;
  const bmr = Math.round(10 * weightKg + 6.25 * heightCm - 5 * age + sexOffset);
  const tdee = Math.round(bmr * (ACTIVITY_FACTORS[activityLevel] || 1.55));

  // Conservative goal-dependent calorie adjustment
  let dailyCalorieTarget = tdee;
  if (!requiresProfessionalReview) {
    if (goal === 'weight_loss' || goal === 'pcod_hormone') {
      dailyCalorieTarget = Math.max(1200, tdee - 400);
    } else if (goal === 'muscle_gain') {
      dailyCalorieTarget = tdee + 300;
    } else if (goal === 'strength') {
      dailyCalorieTarget = tdee + 150;
    }
  }

  // Evidence-based protein target (g/kg)
  const proteinPerKg =
    goal === 'muscle_gain' || goal === 'strength'
      ? 1.8
      : goal === 'weight_loss' || goal === 'pcod_hormone'
      ? 1.6
      : 1.4;
  const proteinTargetG = Math.round(weightKg * proteinPerKg);
  const proteinKcal = proteinTargetG * 4;

  // Healthy fats: ~25% of daily calories
  const fatsKcal = Math.round(dailyCalorieTarget * 0.25);
  const fatsTargetG = Math.round(fatsKcal / 9);

  // Remaining calories allocated to carbohydrates
  const remainingKcal = Math.max(0, dailyCalorieTarget - proteinKcal - fatsKcal);
  const carbsTargetG = Math.round(remainingKcal / 4);

  return {
    valid: true,
    bmi,
    bmiCategory,
    bmr,
    tdee,
    dailyCalorieTarget,
    proteinTargetG,
    carbsTargetG,
    fatsTargetG,
    calculationVersion: 'mifflin_st_jeor_v1',
    requiresProfessionalReview,
    safetyNotes,
    disclaimer:
      'Values are evidence-based estimates (Mifflin-St Jeor), not medical diagnoses. BMI does not directly measure body fat.',
  };
}

/**
 * Estimates calories burned using MET formula:
 * Calories = MET * weight(kg) * duration(hours)
 */
export function estimateWorkoutCaloriesMET(
  metValue: number,
  weightKg: number,
  durationMinutes: number
): number {
  if (metValue <= 0 || weightKg <= 0 || durationMinutes <= 0) return 0;
  return Math.round(metValue * weightKg * (durationMinutes / 60));
}

// ============================================================================
// VERIFIED PER-100G FOOD DATABASE (Deterministic Nutrition Calculations)
// ============================================================================
export interface VerifiedFoodItem {
  id: string;
  name: string;
  dietType: 'veg' | 'non_veg' | 'eggetarian' | 'vegan';
  state: 'raw' | 'cooked';
  caloriesPer100g: number;
  proteinPer100g: number;
  carbsPer100g: number;
  fatsPer100g: number;
}

export const VERIFIED_FOOD_DB: VerifiedFoodItem[] = [
  { id: 'chicken_breast_cooked', name: 'Chicken Breast (Cooked, Skinless)', dietType: 'non_veg', state: 'cooked', caloriesPer100g: 165, proteinPer100g: 31.0, carbsPer100g: 0, fatsPer100g: 3.6 },
  { id: 'egg_boiled', name: 'Whole Egg (Boiled)', dietType: 'eggetarian', state: 'cooked', caloriesPer100g: 155, proteinPer100g: 13.0, carbsPer100g: 1.1, fatsPer100g: 11.0 },
  { id: 'paneer_raw', name: 'Paneer (Low-Fat / Standard)', dietType: 'veg', state: 'raw', caloriesPer100g: 265, proteinPer100g: 18.3, carbsPer100g: 1.2, fatsPer100g: 20.8 },
  { id: 'rice_cooked', name: 'White/Parboiled Rice (Cooked)', dietType: 'vegan', state: 'cooked', caloriesPer100g: 130, proteinPer100g: 2.7, carbsPer100g: 28.2, fatsPer100g: 0.3 },
  { id: 'oats_raw', name: 'Rolled Oats (Raw)', dietType: 'vegan', state: 'raw', caloriesPer100g: 389, proteinPer100g: 16.9, carbsPer100g: 66.3, fatsPer100g: 6.9 },
  { id: 'moong_dal_cooked', name: 'Moong Dal (Cooked)', dietType: 'vegan', state: 'cooked', caloriesPer100g: 105, proteinPer100g: 7.0, carbsPer100g: 19.0, fatsPer100g: 0.4 },
  { id: 'roti_whole_wheat', name: 'Whole Wheat Roti / Chapati (Cooked)', dietType: 'vegan', state: 'cooked', caloriesPer100g: 297, proteinPer100g: 9.8, carbsPer100g: 55.8, fatsPer100g: 3.7 },
  { id: 'soya_chunks_raw', name: 'Soya Chunks (Dry/Raw)', dietType: 'vegan', state: 'raw', caloriesPer100g: 345, proteinPer100g: 52.0, carbsPer100g: 33.0, fatsPer100g: 0.5 },
];

export function calculateFoodMacros(foodId: string, grams: number) {
  const item = VERIFIED_FOOD_DB.find((f) => f.id === foodId);
  if (!item || grams <= 0) return null;
  const factor = grams / 100;
  return {
    name: item.name,
    state: item.state,
    grams,
    calories: +(item.caloriesPer100g * factor).toFixed(1),
    proteinG: +(item.proteinPer100g * factor).toFixed(1),
    carbsG: +(item.carbsPer100g * factor).toFixed(1),
    fatsG: +(item.fatsPer100g * factor).toFixed(1),
  };
}
