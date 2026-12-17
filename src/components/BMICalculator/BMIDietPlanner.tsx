import { useState } from 'react';
import { Calculator, ArrowRight, CheckCircle2, Apple, Dumbbell, Heart, Sparkles, MessageCircle, PhoneCall } from 'lucide-react';
import { BUSINESS_CONFIG, createWhatsAppUrl, WHATSAPP_INTENTS } from '../../data/business';

interface DietPlan {
  category: string;
  bmiRange: string;
  status: string;
  badgeColor: string;
  recommendation: string;
  calorieTarget: string;
  macronutrients: {
    protein: string;
    carbs: string;
    fats: string;
  };
  dailyMealSchedule: {
    time: string;
    meal: string;
    items: string;
    benefit: string;
  }[];
  workoutSchedule4Weeks: {
    week: string;
    focus: string;
    routine: string;
  }[];
  specialAdvice: string;
}

interface BMIDietPlannerProps {
  onOpenFitTrack?: () => void;
}

export const BMIDietPlanner = ({ onOpenFitTrack }: BMIDietPlannerProps) => {
  const [height, setHeight] = useState<string>('170');
  const [weight, setWeight] = useState<string>('70');
  const [age, setAge] = useState<string>('26');
  const [gender, setGender] = useState<'men' | 'women' | 'senior' | 'children'>('men');
  const [userGoal, setUserGoal] = useState<'weight-loss' | 'muscle-gain' | 'fitness-pcod' | 'strength'>('fitness-pcod');
  const [activeTab, setActiveTab] = useState<'diet' | 'workout'>('diet');

  const hNum = parseFloat(height) || 170;
  const wNum = parseFloat(weight) || 70;
  const heightInMeters = hNum / 100;
  const bmiValue = +(wNum / (heightInMeters * heightInMeters)).toFixed(1);

  const getBMICategory = (bmi: number, goal: string, group: string): DietPlan => {
    // Specialized PCOD / Women
    if (group === 'women' && goal === 'fitness-pcod') {
      return {
        category: 'Women PCOD / PCOS Balanced Hormone & Fat Loss',
        bmiRange: `BMI ${bmi} (${bmi < 18.5 ? 'Underweight' : bmi <= 24.9 ? 'Normal Weight' : bmi <= 29.9 ? 'Overweight' : 'Obese Category'})`,
        status: bmi <= 24.9 ? 'Hormone Optimization & Lean Toning' : 'Insulin Resistance Management & Calorie Deficit',
        badgeColor: 'border-pink-500/50 bg-pink-500/10 text-pink-400',
        recommendation: 'Low glycemic index meals rich in fiber, spearmint infusion, zinc, and lean proteins combined with steady-state cardio and resistance training in our AC Women’s shift (10AM - 4PM).',
        calorieTarget: '1,500 - 1,700 kcal / day',
        macronutrients: { protein: '95g (25%)', carbs: '140g Low GI (35%)', fats: '60g Healthy Fats (40%)' },
        dailyMealSchedule: [
          { time: '6:30 AM (Wake Up)', meal: 'Metabolic Detox', items: 'Warm cinnamon water + 5 soaked almonds + 1 walnut', benefit: 'Stabilizes morning insulin spike' },
          { time: '8:30 AM (Breakfast)', meal: 'High-Protein Fuel', items: '2 Boiled eggs (or Paneer Moong Chilla) + vegetable sambar + green tea', benefit: 'Controls cravings and sustains energy' },
          { time: '11:30 AM (Mid-Morning)', meal: 'PCOD Hormone Balancer', items: 'Spearmint tea or tender coconut water with 1 tbsp soaked chia seeds', benefit: 'Lowers androgen levels & reduces bloating' },
          { time: '1:30 PM (Lunch)', meal: 'Balanced Royal Plate', items: '1 cup brown rice or 2 multigrain rotis + dal/grilled chicken breast + huge cucumber & carrot salad', benefit: 'Sustained macronutrient distribution' },
          { time: '5:00 PM (Pre-Workout)', meal: 'Clean Energy', items: 'Roasted makhana or 1 medium apple with a pinch of cinnamon powder', benefit: 'Pre-workout glycogen without heavy stomach' },
          { time: '8:00 PM (Dinner)', meal: 'Light Digestive Repair', items: 'Grilled fish/tofu or vegetable lentil soup with steamed broccoli & paneer', benefit: 'Nighttime hormone repair and anti-inflammatory recovery' },
        ],
        workoutSchedule4Weeks: [
          { week: 'Week 1', focus: 'Biomechanics Adapt & Gentle Mobility', routine: 'Treadmill incline walk (20m) + Bodyweight squats, glute bridges & core conditioning.' },
          { week: 'Week 2', focus: 'Low-Impact Resistance & Alpine Machines', routine: 'Seated chest press, lat pull downs, leg press with controlled slow tempo (3 sets of 12).' },
          { week: 'Week 3', focus: 'Metabolic Circuit & Cardiac Centering', routine: 'Cycling intervals + kettlebell deadlifts, dumbbell lunges + post-workout recovery chair.' },
          { week: 'Week 4', focus: 'Toning Progression & Body Scan Review', routine: 'Full-body circuit with progressive tension + body composition review with D. Parthasarathy.' },
        ],
        specialAdvice: 'Take advantage of our 10:00 AM to 4:00 PM dedicated Women’s Safe AC Shift. Enjoy complete privacy, biometric entry, and separate dressing rooms.'
      };
    }

    // Underweight / Lean Mass Gain
    if (bmi < 18.5 || goal === 'muscle-gain') {
      return {
        category: 'Lean Bulking & Hypertrophy Mass Gain',
        bmiRange: `BMI ${bmi} (${bmi < 18.5 ? 'Lean / Underweight' : 'Muscle Building Target'})`,
        status: 'Progressive Overload & Caloric Surplus',
        badgeColor: 'border-blue-500/50 bg-blue-500/10 text-blue-400',
        recommendation: 'Clean caloric surplus with complex carbohydrates, quality dairy/eggs/poultry, and heavy compound biomechanical lifting in our 2,500 sq ft arena.',
        calorieTarget: '2,600 - 3,100 kcal / day',
        macronutrients: { protein: '140g - 170g (30%)', carbs: '350g (50%)', fats: '75g (20%)' },
        dailyMealSchedule: [
          { time: '6:30 AM (Wake Up)', meal: 'Power Morning', items: '1 Banana shake with peanut butter, oats, 250ml milk + 6 soaked almonds', benefit: 'Instant dense calorie loading' },
          { time: '8:30 AM (Breakfast)', meal: 'Muscle Breakfast', items: '3-4 whole boiled eggs (or 100g spiced paneer toast) + 3 idlis with sambar', benefit: 'High bioavailability protein & clean carbs' },
          { time: '11:30 AM (Mid-Morning)', meal: 'Anabolic Snack', items: 'Handful of roasted peanuts / cashews + 1 seasonal fruit (guava/apple)', benefit: 'Maintains positive nitrogen balance' },
          { time: '1:30 PM (Lunch)', meal: 'King Mass Plate', items: '2 cups parboiled rice + 150g chicken breast or paneer curry + thick dal & curd', benefit: 'Dense muscle glycogen replenishment' },
          { time: '5:00 PM (Pre-Workout)', meal: 'Energy Ignition', items: '2 whole wheat bread slices with peanut butter + black coffee', benefit: 'Maximum muscular endurance on the gym floor' },
          { time: '8:30 PM (Dinner)', meal: 'Hypertrophy Repair', items: '3 chapatis with ghee + egg curry or soya chunks dry fry + fresh salad', benefit: 'Nighttime protein synthesis and muscle recovery' },
        ],
        workoutSchedule4Weeks: [
          { week: 'Week 1', focus: 'Form Mastery & Compound Foundational Sets', routine: 'Squats, Bench Press, Barbell Rows (3 sets x 8-10 reps) using our Olympic bars.' },
          { week: 'Week 2', focus: 'Progressive Weight Loading & Biomechanics', routine: 'Incline dumbbell press, leg press, cable lat pull downs with increasing load.' },
          { week: 'Week 3', focus: 'High-Volume Hypertrophy & Drop Sets', routine: 'Targeted shoulder military press, bicep curls, tricep pushdowns to failure.' },
          { week: 'Week 4', focus: 'Peak Strength Test & 1-Month Gain Audit', routine: 'Strength benchmark check + calf and full body massage session for tissue repair.' },
        ],
        specialAdvice: 'Drink 3.5 to 4 liters of clean water daily. Ensure 7-8 hours of sleep for optimum growth hormone release.'
      };
    }

    // Overweight / Obese / Fat Loss
    if (bmi >= 25.0 || goal === 'weight-loss') {
      return {
        category: 'Accelerated Fat Loss & Metabolic Re-Conditioning',
        bmiRange: `BMI ${bmi} (${bmi >= 30 ? 'Obesity Stage' : 'Overweight Stage'})`,
        status: 'Structured Calorie Deficit & Cardiac Centering',
        badgeColor: 'border-amber-500/50 bg-amber-500/10 text-amber-400',
        recommendation: 'Targeted caloric deficit with 1.6g protein per kg, eliminating refined sugars, combined with our motorized cardio suites and zero-gravity recovery.',
        calorieTarget: '1,650 - 1,900 kcal / day',
        macronutrients: { protein: '130g (35%)', carbs: '150g Low Carb (35%)', fats: '50g (30%)' },
        dailyMealSchedule: [
          { time: '6:30 AM (Wake Up)', meal: 'Metabolic Kickstart', items: '1 Glass lukewarm water with lemon juice and crushed ginger', benefit: 'Activates gastrointestinal motility' },
          { time: '8:30 AM (Breakfast)', meal: 'Lean Protein Starter', items: 'Egg white omelet (3 whites + 1 whole) with spinach + 1 multi-millet roti', benefit: 'Keeps ghrelin (hunger hormone) suppressed' },
          { time: '11:30 AM (Mid-Morning)', meal: 'Antioxidant Shield', items: 'Green tea without sugar + 1 small bowl of sprouted green gram (moong)', benefit: 'Thermal fat oxidation and clean fiber' },
          { time: '1:30 PM (Lunch)', meal: 'Deficit Fuel Plate', items: '1 small cup red rice + large bowl of vegetable sambar/rasam + 120g grilled chicken/soya', benefit: 'Maintains lean tissue while burning stored fat' },
          { time: '5:00 PM (Pre-Workout)', meal: 'Clean Stamina', items: '1 cup black coffee or green tea + 1 boiled egg or small apple', benefit: 'Increases fatty acid mobilization during cardio' },
          { time: '8:00 PM (Dinner)', meal: 'Low Carb Recovery', items: 'Large bowl of vegetable & paneer soup + stir-fried beans, cabbage and mushrooms', benefit: 'Zero night-time glucose conversion to adipose tissue' },
        ],
        workoutSchedule4Weeks: [
          { week: 'Week 1', focus: 'Cardio Base Building & Joint Priming', routine: 'Treadmill brisk walking at 5.5 km/h (20m) + stationary cycle (15m) + core planks.' },
          { week: 'Week 2', focus: 'CrossFit Mechanics & Calorie Torching', routine: 'Kettlebell swings, battle ropes, medicine ball slams + Alpine cable circuits.' },
          { week: 'Week 3', focus: 'Compound High-Rep Density Circuits', routine: 'Leg press, lat pull downs, chest press (4 sets of 15 reps, minimal rest).' },
          { week: 'Week 4', focus: 'Inch-Loss Benchmark & Body Re-Scan', routine: 'Full-body HIIT session + full body 80-point zero gravity massage relaxation.' },
        ],
        specialAdvice: 'Avoid sugar, bakery goods, and late-night snacking. Walk 8,000 to 10,000 steps daily in addition to your Royal Gym workout.'
      };
    }

    // Normal / Optimal Fitness & Conditioning
    return {
      category: 'Athletic Conditioning & Royal Longevity',
      bmiRange: `BMI ${bmi} (Normal Healthy Range: 18.5 - 24.9)`,
      status: 'Functional Peak Performance & Aesthetic Muscle Tone',
      badgeColor: 'border-emerald-500/50 bg-emerald-500/10 text-emerald-400',
      recommendation: 'Maintenance isocaloric nutrition focusing on anti-inflammatory superfoods, functional CrossFit conditioning, and cardiovascular resilience.',
      calorieTarget: '2,100 - 2,400 kcal / day',
      macronutrients: { protein: '120g (25%)', carbs: '240g (50%)', fats: '60g (25%)' },
      dailyMealSchedule: [
        { time: '7:00 AM (Wake Up)', meal: 'Hydration & Minerals', items: 'Copper-vessel water + soaked chia seeds & 4 almonds', benefit: 'Cellular hydration and gut microbiome support' },
        { time: '8:30 AM (Breakfast)', meal: 'Balanced Royal Morning', items: '2 Dosas with vegetable chutney & 2 boiled eggs or sprouted salad bowl', benefit: 'Sustained cognitive and physical alertness' },
        { time: '11:30 AM (Mid-Morning)', meal: 'Fruit & Fiber', items: 'Seasonal fresh fruit (orange/papaya/pomegranate) + buttermilk', benefit: 'Electrolyte balance and natural vitamins' },
        { time: '1:30 PM (Lunch)', meal: 'Athletic Plate', items: '1.5 cups rice/millet + curd + greens poriyal + fish/chicken curry or rajma', benefit: 'Comprehensive amino acid profile' },
        { time: '5:00 PM (Pre-Workout)', meal: 'Pre-Training Carb', items: '1 banana + roasted chana or handful of dry fruits', benefit: 'Immediate ATP muscle replenishment' },
        { time: '8:30 PM (Dinner)', meal: 'Clean Nutrient Close', items: '2 multigrain chapatis + grilled paneer/tofu or dal tadka with cucumber slices', benefit: 'Deep restorative REM recovery' },
      ],
      workoutSchedule4Weeks: [
        { week: 'Week 1', focus: 'Full-Body Athletic Conditioning', routine: 'Compound squats, pull-ups, barbell push press & treadmill sprints.' },
        { week: 'Week 2', focus: 'CrossFit Agility & Core Dynamics', routine: 'Rowing, box jumps, tyre flips & functional endurance drills.' },
        { week: 'Week 3', focus: 'Hypertrophy Sculpting & Cable Isolations', routine: 'Precision isolation on Alpine cables for arms, delts and calves.' },
        { week: 'Week 4', focus: 'Peak Stamina Audit & Relax Therapy', routine: 'Zero-gravity calf and full body massage session + program adjustment.' },
      ],
      specialAdvice: 'Take advantage of 24/7 round-the-clock gym access anytime that suits your busy daily routine.'
    };
  };

  const currentPlan = getBMICategory(bmiValue, userGoal, gender);

  return (
    <section id="bmi-calculator" className="py-12 md:py-14 bg-[#0A0A0A]/75 backdrop-blur-sm relative border-t border-[#D4AF37]/20">
      {/* Background Decorative Lighting */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[700px] bg-[#D4AF37]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-[#181818] border border-[#D4AF37]/40 text-xs font-bold uppercase tracking-widest text-[#F4C542] mb-3">
            <Calculator className="w-4 h-4 text-[#F4C542]" />
            <span>FREE MEMBER BODY & NUTRITION ENGINE</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-black text-white uppercase tracking-tight font-heading mb-4">
            AI-POWERED <span className="text-gold-gradient">BMI & 1-MONTH DIET</span> PLANNER.
          </h2>

          <p className="text-sm sm:text-base text-[#B8B8B8] leading-relaxed">
            Enter your exact height and weight below. Receive an instant scientific BMI diagnosis, customized 1-month daily nutrition plan, and targeted workout chart calibrated by Founder <strong className="text-white">D. Parthasarathy</strong> (14+ Years Experience).
          </p>
        </div>

        {/* Two-Column Interactive Tool */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

          {/* Left Column: Calculator Controls */}
          <div className="lg:col-span-5 bg-[#121212] border border-[#D4AF37]/35 rounded-3xl p-6 sm:p-8 shadow-2xl">
            <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-6">
              <span className="text-xs font-black uppercase tracking-wider text-[#F4C542] flex items-center">
                <Sparkles className="w-4 h-4 mr-1.5" />
                ENTER YOUR MEASUREMENTS
              </span>
              <span className="text-[10px] bg-green-500/20 text-green-400 px-2 py-0.5 rounded font-bold uppercase">
                100% Free Access
              </span>
            </div>

            {/* Target Audience Selector */}
            <div className="mb-5">
              <label className="block text-xs font-bold text-white uppercase tracking-wider mb-2">
                1. Select Member Profile
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {[
                  { id: 'men', label: 'Men' },
                  { id: 'women', label: 'Women (PCOD Friendly)' },
                  { id: 'senior', label: 'Senior (45+)' },
                  { id: 'children', label: 'Teens / Youth' },
                ].map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setGender(item.id as any)}
                    className={`py-2 px-2 rounded-xl text-[11px] font-bold uppercase tracking-wider transition-all text-center ${gender === item.id
                        ? 'bg-[#F4C542] text-black shadow-lg shadow-[#D4AF37]/30'
                        : 'bg-[#181818] text-[#B8B8B8] hover:text-white border border-white/10'
                      }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Target Goal Selector */}
            <div className="mb-6">
              <label className="block text-xs font-bold text-white uppercase tracking-wider mb-2">
                2. Your Fitness Objective
              </label>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { id: 'fitness-pcod', label: 'Fat Loss & PCOD Tone' },
                  { id: 'muscle-gain', label: 'Muscle & Weight Gain' },
                  { id: 'weight-loss', label: 'Accelerated Fat Loss' },
                  { id: 'strength', label: 'Strength & Stamina' },
                ].map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setUserGoal(item.id as any)}
                    className={`py-2 px-3 rounded-xl text-xs font-bold uppercase tracking-wider transition-all text-left ${userGoal === item.id
                        ? 'bg-[#1E1B15] text-[#F4C542] border border-[#F4C542]'
                        : 'bg-[#181818] text-[#B8B8B8] hover:text-white border border-white/10'
                      }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Sliders and Inputs */}
            <div className="space-y-4 mb-6">
              {/* Height */}
              <div className="overflow-hidden">
                <div className="flex justify-between items-center mb-1 text-xs">
                  <span className="font-bold text-white uppercase">Height</span>
                  <span className="text-[#F4C542] font-black text-sm">{height} cm <span className="text-white/60 text-[10px]">({(hNum / 30.48).toFixed(1)} ft)</span></span>
                </div>
                <input
                  type="range"
                  min="130"
                  max="220"
                  value={height}
                  onChange={(e) => setHeight(e.target.value)}
                  className="w-full h-2 bg-[#222] rounded-lg appearance-none cursor-pointer accent-[#F4C542]"
                />
              </div>

              {/* Weight */}
              <div className="overflow-hidden">
                <div className="flex justify-between items-center mb-1 text-xs">
                  <span className="font-bold text-white uppercase">Body Weight</span>
                  <span className="text-[#F4C542] font-black text-sm">{weight} kg <span className="text-white/60 text-[10px]">({(wNum * 2.20462).toFixed(0)} lbs)</span></span>
                </div>
                <input
                  type="range"
                  min="35"
                  max="160"
                  value={weight}
                  onChange={(e) => setWeight(e.target.value)}
                  className="w-full h-2 bg-[#222] rounded-lg appearance-none cursor-pointer accent-[#F4C542]"
                />
              </div>

              {/* Age */}
              <div className="overflow-hidden">
                <div className="flex justify-between items-center mb-1 text-xs">
                  <span className="font-bold text-white uppercase">Age</span>
                  <span className="text-[#F4C542] font-black text-sm">{age} Years</span>
                </div>
                <input
                  type="range"
                  min="14"
                  max="80"
                  value={age}
                  onChange={(e) => setAge(e.target.value)}
                  className="w-full h-2 bg-[#222] rounded-lg appearance-none cursor-pointer accent-[#F4C542]"
                />
              </div>
            </div>

            {/* Instant BMI Gauge Metric */}
            <div className="p-4 rounded-2xl bg-gradient-to-br from-[#181818] to-[#141414] border border-[#D4AF37]/30 text-center mb-6">
              <span className="text-[10px] font-bold uppercase tracking-widest text-[#B8B8B8] block">
                Calculated Body Mass Index (BMI)
              </span>
              <div className="text-4xl font-black text-white font-heading mt-1">
                {bmiValue} <span className="text-xs text-[#F4C542] font-sans font-bold">kg/m²</span>
              </div>
              <div className="inline-block mt-2 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider border bg-black/40 text-[#F4C542] border-[#D4AF37]/40">
                {currentPlan.bmiRange}
              </div>
            </div>

            {/* WhatsApp CTA Action */}
            <div className="space-y-3">
              <a
                href={createWhatsAppUrl(WHATSAPP_INTENTS.dietPlanEnquiry(currentPlan.category))}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 px-4 rounded-xl bg-gradient-to-r from-[#D4AF37] via-[#F4C542] to-[#FFB000] text-black font-extrabold text-xs uppercase tracking-wider flex items-center justify-center space-x-2 shadow-lg shadow-[#D4AF37]/30 hover:brightness-110 transition-all"
              >
                <MessageCircle className="w-4 h-4" />
                <span>SEND THIS DIET CHART TO MY WHATSAPP</span>
              </a>

              <a
                href={`tel:${BUSINESS_CONFIG.contact.phoneInternational}`}
                className="w-full py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center space-x-2 border border-white/10 transition-colors"
              >
                <PhoneCall className="w-3.5 h-3.5 text-[#F4C542]" />
                <span>TALK TO FOUNDER D. Parthasarathy</span>
              </a>
            </div>
          </div>

          {/* Right Column: Dynamic Tailored 1-Month Plan Output */}
          <div className="lg:col-span-7 bg-[#141414] border border-[#D4AF37]/35 rounded-3xl p-6 sm:p-8 shadow-2xl flex flex-col justify-between">
            <div>
              {/* Profile Card Summary */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-white/10 gap-3">
                <div>
                  <div className="flex items-center space-x-2">
                    <span className={`px-2.5 py-1 rounded-md text-[10px] font-black uppercase tracking-wider border ${currentPlan.badgeColor}`}>
                      {currentPlan.status}
                    </span>
                    <span className="text-[10px] text-[#B8B8B8] uppercase">14-Year Scientific Protocol</span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-black text-white uppercase font-heading mt-1">
                    {currentPlan.category}
                  </h3>
                </div>

                {/* Calorie Pill */}
                <div className="text-left sm:text-right">
                  <span className="text-[10px] font-bold uppercase text-[#B8B8B8] block">Daily Target</span>
                  <span className="text-sm font-black text-[#F4C542]">{currentPlan.calorieTarget}</span>
                </div>
              </div>

              {/* Macro Bar Overview */}
              <div className="grid grid-cols-3 gap-3 my-5">
                <div className="p-2.5 rounded-xl bg-[#1A1A1A] border border-white/5 text-center">
                  <span className="text-[10px] uppercase text-[#B8B8B8] block">Protein</span>
                  <span className="text-xs font-bold text-white">{currentPlan.macronutrients.protein}</span>
                </div>
                <div className="p-2.5 rounded-xl bg-[#1A1A1A] border border-white/5 text-center">
                  <span className="text-[10px] uppercase text-[#B8B8B8] block">Carbs</span>
                  <span className="text-xs font-bold text-white">{currentPlan.macronutrients.carbs}</span>
                </div>
                <div className="p-2.5 rounded-xl bg-[#1A1A1A] border border-white/5 text-center">
                  <span className="text-[10px] uppercase text-[#B8B8B8] block">Healthy Fats</span>
                  <span className="text-xs font-bold text-white">{currentPlan.macronutrients.fats}</span>
                </div>
              </div>

              {/* Tab Selector: Daily Diet vs 4-Week Gym Regimen */}
              <div className="flex items-center space-x-2 border-b border-white/10 pb-3 mb-4">
                <button
                  type="button"
                  onClick={() => setActiveTab('diet')}
                  className={`px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider flex items-center space-x-1.5 transition-all ${activeTab === 'diet'
                      ? 'bg-[#F4C542] text-black shadow-md'
                      : 'bg-white/5 text-[#B8B8B8] hover:text-white'
                    }`}
                >
                  <Apple className="w-3.5 h-3.5" />
                  <span>1-Day Master Meal Plan</span>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveTab('workout')}
                  className={`px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider flex items-center space-x-1.5 transition-all ${activeTab === 'workout'
                      ? 'bg-[#F4C542] text-black shadow-md'
                      : 'bg-white/5 text-[#B8B8B8] hover:text-white'
                    }`}
                >
                  <Dumbbell className="w-3.5 h-3.5" />
                  <span>4-Week Gym Regimen</span>
                </button>
              </div>

              {/* Dynamic Content */}
              {activeTab === 'diet' ? (
                <div className="space-y-3 max-h-[380px] overflow-y-auto pr-1">
                  {currentPlan.dailyMealSchedule.map((meal, idx) => (
                    <div
                      key={idx}
                      className="p-3.5 rounded-xl bg-[#111111] border border-white/5 hover:border-[#D4AF37]/30 transition-colors"
                    >
                      <div className="flex items-center justify-between text-xs mb-1">
                        <span className="font-bold text-[#F4C542] uppercase">{meal.time}</span>
                        <span className="text-[10px] px-2 py-0.5 rounded bg-white/5 text-white/80 font-medium">{meal.meal}</span>
                      </div>
                      <p className="text-xs text-white font-medium mb-1">
                        {meal.items}
                      </p>
                      <p className="text-[11px] text-[#B8B8B8] flex items-center">
                        <CheckCircle2 className="w-3 h-3 text-green-400 mr-1 flex-shrink-0" />
                        <span>{meal.benefit}</span>
                      </p>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="space-y-3 max-h-[380px] overflow-y-auto pr-1">
                  {currentPlan.workoutSchedule4Weeks.map((wk, idx) => (
                    <div
                      key={idx}
                      className="p-4 rounded-xl bg-[#111111] border border-white/5 hover:border-[#D4AF37]/30 transition-colors"
                    >
                      <div className="flex items-center justify-between text-xs mb-1">
                        <span className="font-bold text-[#F4C542] uppercase">{wk.week}</span>
                        <span className="text-[11px] font-semibold text-white">{wk.focus}</span>
                      </div>
                      <p className="text-xs text-[#B8B8B8] leading-relaxed mt-1">
                        {wk.routine}
                      </p>
                    </div>
                  ))}
                </div>
              )}

              {/* Special Advice Box */}
              <div className="mt-5 p-3.5 rounded-xl bg-[#1E1B15] border border-[#F4C542]/30 flex items-start space-x-2.5">
                <Heart className="w-4 h-4 text-[#F4C542] flex-shrink-0 mt-0.5" />
                <p className="text-xs text-[#E0E0E0] leading-relaxed">
                  <strong className="text-[#F4C542]">Vedasandur Royal Guarantee: </strong>
                  {currentPlan.specialAdvice}
                </p>
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 mt-4">
              <div className="flex items-center space-x-2">
                {onOpenFitTrack ? (
                  <button
                    type="button"
                    onClick={onOpenFitTrack}
                    className="inline-flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-[#D4AF37]/15 hover:bg-[#D4AF37]/25 text-[#F4C542] border border-[#D4AF37]/50 font-bold text-xs uppercase tracking-wider transition-all"
                  >
                    <Sparkles className="w-4 h-4 text-[#F4C542] animate-pulse" />
                    <span>LAUNCH 3D BODY & WORKOUT STUDIO</span>
                  </button>
                ) : (
                  <a
                    href="/fittrack/index.html"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-[#D4AF37]/15 hover:bg-[#D4AF37]/25 text-[#F4C542] border border-[#D4AF37]/50 font-bold text-xs uppercase tracking-wider transition-all"
                  >
                    <Sparkles className="w-4 h-4 text-[#F4C542] animate-pulse" />
                    <span>LAUNCH 3D BODY & WORKOUT STUDIO</span>
                  </a>
                )}
              </div>

              <a
                href={createWhatsAppUrl(WHATSAPP_INTENTS.freeTrial)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-1.5 px-5 py-2.5 rounded-xl bg-[#F4C542] text-black font-extrabold text-xs uppercase tracking-wider shadow-md hover:brightness-110 transition-all"
              >
                <span>BOOK FREE TRIAL SESSION</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
