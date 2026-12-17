// Verified Indian Food Composition (IFCT / NIN) & Exercise Science (ISSN / NSCA) Reference Dataset

export interface FoodReference {
  name: string;
  per100g: { kcal: number; protein: number; carbs: number; fat: number; fibre: number };
  category: 'protein' | 'carb' | 'fat';
}

export const IFCT_FOOD_DATASET: FoodReference[] = [
  { name: 'Chicken Breast (Grilled/Boiled)', per100g: { kcal: 165, protein: 31, carbs: 0, fat: 3.6, fibre: 0 }, category: 'protein' },
  { name: 'Whole Egg (Boiled)', per100g: { kcal: 155, protein: 13, carbs: 1.1, fat: 11, fibre: 0 }, category: 'protein' },
  { name: 'Paneer (Low-Fat / Home-style)', per100g: { kcal: 265, protein: 18.3, carbs: 1.2, fat: 20.8, fibre: 0 }, category: 'protein' },
  { name: 'Soya Chunks (Dry)', per100g: { kcal: 345, protein: 52, carbs: 33, fat: 0.5, fibre: 13 }, category: 'protein' },
  { name: 'Moong Dal (Cooked)', per100g: { kcal: 105, protein: 7, carbs: 19, fat: 0.4, fibre: 7.6 }, category: 'protein' },
  { name: 'Brown Rice (Cooked)', per100g: { kcal: 111, protein: 2.6, carbs: 23, fat: 0.9, fibre: 1.8 }, category: 'carb' },
  { name: 'Whole Wheat Chapati', per100g: { kcal: 297, protein: 9.8, carbs: 56, fat: 3.7, fibre: 8.5 }, category: 'carb' },
  { name: 'Ragi (Finger Millet)', per100g: { kcal: 328, protein: 7.3, carbs: 72, fat: 1.3, fibre: 11.5 }, category: 'carb' },
  { name: 'Rolled Oats', per100g: { kcal: 389, protein: 16.9, carbs: 66.3, fat: 6.9, fibre: 10.6 }, category: 'carb' },
  { name: 'Roasted Peanuts', per100g: { kcal: 567, protein: 25.8, carbs: 16.1, fat: 49.2, fibre: 8.5 }, category: 'fat' },
];
