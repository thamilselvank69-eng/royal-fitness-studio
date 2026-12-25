// Verified Evidence-Based Fitness & Indian Nutrition Reference Dataset
// Sources:
//   - IFCT 2017 / NIN (National Institute of Nutrition, Hyderabad) — Indian Food Composition
//   - ISSN (International Society of Sports Nutrition) — Protein, Creatine & Nutrient Timing Position Stands
//   - ACSM (American College of Sports Medicine) — Resistance Training & Cardio Guidelines
//   - NSCA — Strength, Rest Intervals & Progressive Overload Guidelines

export interface FoodReference {
  name: string;
  per100g: { kcal: number; protein: number; carbs: number; fat: number; fibre: number };
  category: 'protein' | 'carb' | 'fat';
  dietType: 'veg' | 'non_veg' | 'eggetarian' | 'vegan';
}

export interface KnowledgeArticle {
  id: string;
  topic: string;
  source: string;
  keywords: string[];
  answer: (ctx: {
    name: string;
    weight: number;
    targetWeight: number;
    height: number;
    age: number;
    gender: string;
    goal: string;
    bmi: number;
    bmr: number;
    tdee: number;
    calories: number;
    proteinG: number;
    carbsG: number;
    fatG: number;
    waterL: string;
  }) => string;
}

export const IFCT_FOOD_DATASET: FoodReference[] = [
  // Protein-rich Indian staples
  { name: 'Chicken Breast (Grilled/Boiled)', per100g: { kcal: 165, protein: 31, carbs: 0, fat: 3.6, fibre: 0 }, category: 'protein', dietType: 'non_veg' },
  { name: 'Rohu / Seer Fish Curry (Lean Fish)', per100g: { kcal: 140, protein: 22, carbs: 2, fat: 5, fibre: 0 }, category: 'protein', dietType: 'non_veg' },
  { name: 'Whole Egg (Boiled)', per100g: { kcal: 155, protein: 13, carbs: 1.1, fat: 11, fibre: 0 }, category: 'protein', dietType: 'eggetarian' },
  { name: 'Egg Whites (Boiled)', per100g: { kcal: 52, protein: 11, carbs: 0.7, fat: 0.2, fibre: 0 }, category: 'protein', dietType: 'eggetarian' },
  { name: 'Soya Chunks (Dry)', per100g: { kcal: 345, protein: 52, carbs: 33, fat: 0.5, fibre: 13 }, category: 'protein', dietType: 'vegan' },
  { name: 'Paneer (Low-Fat / Home-style)', per100g: { kcal: 265, protein: 18.3, carbs: 1.2, fat: 20.8, fibre: 0 }, category: 'protein', dietType: 'veg' },
  { name: 'Tofu (Firm)', per100g: { kcal: 144, protein: 15.8, carbs: 2.8, fat: 8.7, fibre: 2.3 }, category: 'protein', dietType: 'vegan' },
  { name: 'Greek Yogurt / Hung Curd', per100g: { kcal: 97, protein: 9.5, carbs: 3.6, fat: 5, fibre: 0 }, category: 'protein', dietType: 'veg' },
  { name: 'Moong Dal (Cooked)', per100g: { kcal: 105, protein: 7, carbs: 19, fat: 0.4, fibre: 7.6 }, category: 'protein', dietType: 'vegan' },
  { name: 'Toor Dal / Sambar Dal (Cooked)', per100g: { kcal: 116, protein: 6.8, carbs: 20.1, fat: 0.6, fibre: 5.5 }, category: 'protein', dietType: 'vegan' },
  { name: 'Chickpeas / Chana (Boiled)', per100g: { kcal: 164, protein: 8.9, carbs: 27.4, fat: 2.6, fibre: 7.6 }, category: 'protein', dietType: 'vegan' },
  { name: 'Rajma / Kidney Beans (Boiled)', per100g: { kcal: 127, protein: 8.7, carbs: 22.8, fat: 0.5, fibre: 6.4 }, category: 'protein', dietType: 'vegan' },
  { name: 'Roasted Chana (Pottukadalai)', per100g: { kcal: 369, protein: 22.5, carbs: 58, fat: 5.3, fibre: 10 }, category: 'protein', dietType: 'vegan' },
  { name: 'Green Moong Sprouts', per100g: { kcal: 30, protein: 3.0, carbs: 5.9, fat: 0.2, fibre: 1.8 }, category: 'protein', dietType: 'vegan' },
  { name: 'Toned Milk', per100g: { kcal: 58, protein: 3.0, carbs: 4.7, fat: 3.0, fibre: 0 }, category: 'protein', dietType: 'veg' },
  // Carbohydrate-rich Indian staples
  { name: 'Steamed Idli', per100g: { kcal: 146, protein: 4.2, carbs: 30, fat: 0.4, fibre: 1.5 }, category: 'carb', dietType: 'vegan' },
  { name: 'Plain Dosa (Minimal Oil)', per100g: { kcal: 168, protein: 4.5, carbs: 29, fat: 3.7, fibre: 1.8 }, category: 'carb', dietType: 'vegan' },
  { name: 'Ragi (Finger Millet)', per100g: { kcal: 328, protein: 7.3, carbs: 72, fat: 1.3, fibre: 11.5 }, category: 'carb', dietType: 'vegan' },
  { name: 'Rolled Oats', per100g: { kcal: 389, protein: 16.9, carbs: 66.3, fat: 6.9, fibre: 10.6 }, category: 'carb', dietType: 'vegan' },
  { name: 'Brown Rice (Cooked)', per100g: { kcal: 111, protein: 2.6, carbs: 23, fat: 0.9, fibre: 1.8 }, category: 'carb', dietType: 'vegan' },
  { name: 'White Rice (Cooked)', per100g: { kcal: 130, protein: 2.7, carbs: 28, fat: 0.3, fibre: 0.4 }, category: 'carb', dietType: 'vegan' },
  { name: 'Whole Wheat Chapati', per100g: { kcal: 297, protein: 9.8, carbs: 56, fat: 3.7, fibre: 8.5 }, category: 'carb', dietType: 'vegan' },
  { name: 'Sweet Potato (Boiled)', per100g: { kcal: 76, protein: 1.4, carbs: 17.7, fat: 0.1, fibre: 2.5 }, category: 'carb', dietType: 'vegan' },
  { name: 'Banana (Ripe)', per100g: { kcal: 89, protein: 1.1, carbs: 22.8, fat: 0.3, fibre: 2.6 }, category: 'carb', dietType: 'vegan' },
  // Healthy Fats & Seeds
  { name: 'Roasted Peanuts', per100g: { kcal: 567, protein: 25.8, carbs: 16.1, fat: 49.2, fibre: 8.5 }, category: 'fat', dietType: 'vegan' },
  { name: 'Almonds (Soaked/Raw)', per100g: { kcal: 579, protein: 21.2, carbs: 21.6, fat: 49.9, fibre: 12.5 }, category: 'fat', dietType: 'vegan' },
  { name: 'Flax / Chia Seeds', per100g: { kcal: 486, protein: 16.5, carbs: 42.1, fat: 30.7, fibre: 34.4 }, category: 'fat', dietType: 'vegan' },
];

export const FITNESS_KNOWLEDGE_BASE: KnowledgeArticle[] = [
  {
    id: 'calories-macros',
    topic: 'Calories, BMR, TDEE & Macros (Mifflin-St Jeor)',
    source: 'Mifflin–St Jeor (1990) & ISSN',
    keywords: ['calorie', 'calories', 'kcal', 'bmr', 'tdee', 'macro', 'macros', 'bmi', 'target', 'how much eat', 'maintenance'],
    answer: (c) =>
      `Personalized Energy Targets for ${c.name} (Mifflin–St Jeor):\n• BMI: ${c.bmi} | Height: ${c.height} cm | Weight: ${c.weight} kg (Goal: ${c.goal})\n• BMR: ${c.bmr} kcal/day | TDEE: ${c.tdee} kcal/day\n• Daily Target: ${c.calories} kcal/day\n  - Protein: ${c.proteinG} g/day (${(c.proteinG / Math.max(1, c.weight)).toFixed(1)} g/kg)\n  - Carbs: ${c.carbsG} g/day\n  - Fats: ${c.fatG} g/day\n  - Water: ${c.waterL} L/day\nTrack your weekly average weight (2–3 weeks) rather than daily water fluctuations.`,
  },
  {
    id: 'indian-diet-protein',
    topic: 'Indian High-Protein Diet & Meal Timing',
    source: 'IFCT 2017 / NIN & ISSN Protein Stand',
    keywords: ['diet', 'food', 'protein', 'meal', 'indian', 'veg', 'vegetarian', 'nonveg', 'chicken', 'egg', 'paneer', 'soya', 'dal', 'idli', 'dosa', 'rice', 'chapati', 'breakfast', 'lunch', 'dinner'],
    answer: (c) => {
      const top = IFCT_FOOD_DATASET.filter((f) => f.category === 'protein').slice(0, 7)
        .map((f) => `• ${f.name}: ${f.per100g.protein}g P | ${f.per100g.kcal} kcal / 100g`).join('\n');
      return `Indian High-Protein Guide for ${c.name} (Target: ${c.proteinG}g/day):\n${top}\n\nMeal Timing (ISSN):\n• Spread protein over 3–5 meals (25–35g per meal).\n• Pre-workout (45–60 min): Banana/oats/idli + black coffee.\n• Post-workout (within 2 hrs): 25–35g protein + carbs to refill glycogen.`;
    },
  },
  {
    id: 'muscle-gain',
    topic: 'Muscle Hypertrophy & Progressive Overload',
    source: 'ACSM & NSCA Hypertrophy Guidelines',
    keywords: ['muscle', 'gain', 'bulk', 'hypertrophy', 'size', 'bicep', 'chest', 'back', 'shoulder', 'leg', 'split', 'workout', 'exercise', 'sets', 'reps'],
    answer: (c) =>
      `Science-Based Muscle Gain Plan for ${c.name}:\n• Surplus: ${c.calories} kcal/day (~+10% above TDEE) with ${c.proteinG}g protein/day.\n• Volume: 10–20 hard sets per muscle group per week (within 1–3 reps of failure).\n• Split: 4-Day Upper/Lower or 6-Day Push/Pull/Legs (train each muscle 2x/week).\n• Rep Range: 6–12 reps for compounds, 10–15 reps for isolations.\n• Rest: 90–180s for Squat/Bench/Deadlift/Rows; 60–90s for accessories.\n• Progressive Overload: Once you hit the top of your rep range cleanly, add 2.5–5% weight next session.`,
  },
  {
    id: 'fat-loss',
    topic: 'Safe Fat Loss & Belly Fat Reduction',
    source: 'ISSN Body Composition & ACSM Guidelines',
    keywords: ['fat', 'lose', 'loss', 'weight loss', 'belly', 'cut', 'cutting', 'lean', 'shred', 'reduce', 'stomach', 'cardio', 'steps', 'hiit', 'walking'],
    answer: (c) =>
      `Evidence-Based Fat Loss Protocol for ${c.name}:\n• Safe Deficit: Aim for 0.5–0.75 kg/week loss (~15–20% below TDEE → ~${Math.max(1200, Math.round(c.tdee * 0.82))} kcal/day).\n• Protect Muscle: Keep protein high at ${Math.round(c.weight * 2.0)}g/day + lift weights 3–4x/week.\n• Spot Reduction Myth: You cannot target only belly fat; consistent deficit + steps reduces overall & visceral fat.\n• NEAT & Cardio: 8,000–10,000 steps/day + 2–3x/week 20-min incline walk or cycling.\n• Adherence: Fill half your plate with fiber-rich vegetables and drink ${c.waterL} L water/day.`,
  },
  {
    id: 'supplements',
    topic: 'Evidence-Based Supplements (Creatine, Whey, Caffeine)',
    source: 'ISSN Supplement Position Stands',
    keywords: ['supplement', 'creatine', 'whey', 'protein powder', 'bcaa', 'preworkout', 'pre-workout', 'caffeine', 'multivitamin', 'omega', 'fish oil', 'mass gainer'],
    answer: (c) =>
      `ISSN Tier-1 Evidence-Based Supplements:\n• Creatine Monohydrate: 3–5g daily (no loading needed). Safe for healthy adults; boosts strength & lean mass. Drink ${c.waterL} L water/day.\n• Whey Protein: Convenient food to hit ${c.proteinG}g/day if whole food falls short.\n• Caffeine: 3–6 mg/kg ~30–60 min pre-workout (avoid within 6 hrs of sleep).\n• Vitamin D3 & Omega-3: Helpful if sunlight or fatty fish intake is low.\n• Skip/Optional: BCAAs are unnecessary if daily protein is already sufficient. Always consult a doctor if you have kidney or medical conditions.`,
  },
  {
    id: 'pcod-women',
    topic: "Women's Health, PCOD/PCOS & Strength Training",
    source: 'Endocrine & ACSM Women Training Guidelines',
    keywords: ['pcod', 'pcos', 'women', 'female', 'period', 'hormone', 'thyroid', 'ladies', 'pregnancy', 'toning'],
    answer: () =>
      `Women's & PCOD/PCOS Fitness Guidance:\n• Strength Training: 3–4x/week resistance training improves insulin sensitivity and hormone balance (it will NOT make you bulky).\n• Nutrition: Prioritize low-GI Indian carbs (ragi, oats, millets, dal) + 25–30g protein per meal + fiber + healthy fats (flax/chia seeds, almonds).\n• Daily Activity: 8,000–10,000 steps/day + 7–9 hrs sleep to lower cortisol.\n• Safe Space: Royal Fitness Studio offers a dedicated Women's Safe AC Batch (10:00 AM – 4:00 PM).`,
  },
  {
    id: 'recovery-sleep-injury',
    topic: 'Recovery, Soreness (DOMS), Sleep & Joint Safety',
    source: 'NSCA & Sleep Research Guidelines',
    keywords: ['recovery', 'sore', 'soreness', 'doms', 'pain', 'injury', 'hurt', 'knee', 'back', 'shoulder', 'sleep', 'rest', 'massage', 'stretch', 'warmup', 'warm-up'],
    answer: (c) =>
      `Recovery & Injury-Prevention Protocol:\n• Mild soreness (DOMS) 24–48 hrs after training is normal; SHARP joint pain means STOP immediately.\n• Warm-up (8 min): Light cardio + dynamic mobility + 1–2 ramp-up sets (50–70% weight).\n• Sleep: 7–9 hours/night — peak muscle repair & growth hormone release happen during deep sleep.\n• Hydration: ~${c.waterL} L/day (more if sweating heavily).\n• Active Recovery: Easy walk + light stretching + Royal Fitness Studio's Zero-Gravity Full Body & Calf Massage.`,
  },
  {
    id: 'plateau-beginner',
    topic: 'Breaking Plateaus & Beginner Guidance',
    source: 'ACSM Progression Model',
    keywords: ['plateau', 'stuck', 'not losing', 'not gaining', 'beginner', 'start', 'first day', 'new', 'how to start', 'motivation', 'consistency', 'abs', 'six pack'],
    answer: (c) =>
      `How to Start Strong & Break Plateaus (${c.name}):\n• Beginners: Master exercise form first using RoyalGym's 6,554+ Video Library, leaving 2–3 reps in reserve.\n• Plateau Check: (1) Weigh daily, compare weekly averages over 2–3 weeks. (2) Track cooking oils, snacks, and liquid calories. (3) Hit ${c.proteinG}g protein & 7+ hrs sleep. (4) Adjust calories by only ±100 kcal if stuck for 2+ weeks.\n• Abs/Core: Train abs 2–3x/week with weighted resistance + achieve a sustainable body-fat % through diet consistency.`,
  },
];

export function retrieveRelevantKnowledge(question: string): KnowledgeArticle[] {
  const q = question.toLowerCase();
  const scored = FITNESS_KNOWLEDGE_BASE.map((article) => {
    let score = 0;
    for (const kw of article.keywords) {
      if (q.includes(kw)) score += kw.includes(' ') ? 3 : 2;
    }
    return { article, score };
  })
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score);

  return scored.slice(0, 2).map((x) => x.article);
}
