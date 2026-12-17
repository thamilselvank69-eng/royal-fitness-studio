export type LeadStatus = 'New' | 'Contacted' | 'Trial Scheduled' | 'Visited' | 'Converted' | 'Lost';
export type LeadSource = 'Website' | 'WhatsApp' | 'Instagram' | 'Referral' | 'Walk-in';

export interface Lead {
  id: string;
  name: string;
  phone: string;
  email?: string;
  goal?: string;
  source: LeadSource;
  status: LeadStatus;
  follow_up_date?: string;
  notes?: string;
  marketing_consent?: boolean;
  created_at: string;
}

export interface MembershipRecord {
  id: string;
  member_name: string;
  member_phone: string;
  plan_name: string;
  duration_months: number;
  amount_inr: number;
  status: 'Pending' | 'Active' | 'Expired' | 'Cancelled';
  start_date?: string;
  expiry_date?: string;
  referral_code_used?: string;
  created_at: string;
}

export interface PaymentRecord {
  id: string;
  membership_id?: string;
  member_name: string;
  amount_inr: number;
  payment_method: string;
  razorpay_payment_id?: string;
  status: 'Pending' | 'Verified' | 'Failed' | 'Refunded';
  receipt_number: string;
  created_at: string;
}

export interface WorkoutExercise {
  name: string;
  sets: string;
  reps: string;
  rest: string;
  instructions?: string;
}

export interface WorkoutDay {
  day: string;
  focus: string;
  exercises: WorkoutExercise[];
}

export interface WorkoutPlan {
  id: string;
  member_name: string;
  title: string;
  goal: string;
  days: WorkoutDay[];
  trainer_notes?: string;
  updated_at: string;
}

export interface MealItem {
  slot: 'Breakfast' | 'Lunch' | 'Snacks' | 'Dinner';
  items: string;
  calories?: string;
  protein?: string;
}

export interface NutritionPlan {
  id: string;
  member_name: string;
  title: string;
  meals: MealItem[];
  trainer_notes?: string;
  updated_at: string;
}

export interface ProgressLog {
  id: string;
  recorded_at: string;
  weight_kg: number;
  height_cm?: number;
  chest_cm?: number;
  waist_cm?: number;
  arm_cm?: number;
  body_fat_pct?: number;
  photo_consent: boolean;
  notes?: string;
}

export interface Challenge {
  id: string;
  title: string;
  description: string;
  rules: string;
  duration_days: number;
  badge_name: string;
  is_active: boolean;
  participants: { member_name: string; score: number; completed: boolean }[];
}

export interface ReferralRecord {
  id: string;
  referrer_name: string;
  referred_name: string;
  referred_phone: string;
  referral_code: string;
  status: 'Pending' | 'Verified' | 'Rewarded' | 'Rejected';
  reward_description: string;
  created_at: string;
}

export interface Article {
  id: string;
  title: string;
  slug: string;
  category: 'Workout Guides' | 'Muscle Building' | 'Weight Management' | 'Nutrition' | 'Announcements';
  excerpt: string;
  content: string;
  published: boolean;
  published_at: string;
  author_name: string;
}
