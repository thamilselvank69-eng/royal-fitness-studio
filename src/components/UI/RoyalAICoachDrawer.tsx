import React, { useState } from 'react';
import { X, Send, Sparkles, Bot, User } from 'lucide-react';
import { IFCT_FOOD_DATASET } from '../../data/fitnessDataset';

interface RoyalAICoachDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

interface ChatMessage {
  role: 'assistant' | 'user';
  text: string;
}

function getMemberContext() {
  try {
    const raw = localStorage.getItem('fittrack-ai-v1');
    const parsed = raw ? JSON.parse(raw) : {};
    const profile = parsed.profile || {};
    return {
      name: localStorage.getItem('royal_member_name') || profile.name || 'Member',
      weight: profile.weightKg || 70,
      targetWeight: profile.targetWeightKg || 70,
      height: profile.heightCm || 170,
      goal: parsed.goal || 'maintain',
    };
  } catch {
    return { name: 'Member', weight: 70, targetWeight: 70, height: 170, goal: 'maintain' };
  }
}

function generateAdvancedCoachReply(question: string): string {
  const q = question.toLowerCase();
  const ctx = getMemberContext();
  const bmi = +(ctx.weight / Math.pow(ctx.height / 100, 2)).toFixed(1);
  const proteinCut = Math.round(ctx.weight * 2.0);
  const proteinBulk = Math.round(ctx.weight * 1.8);

  if (q.includes('diet') || q.includes('food') || q.includes('protein') || q.includes('meal')) {
    const topProteins = IFCT_FOOD_DATASET.filter((f) => f.category === 'protein')
      .map((f) => `${f.name}: ${f.per100g.protein}g P / ${f.per100g.kcal} kcal per 100g`)
      .join('\n• ');
    return `Hi ${ctx.name}! Based on your weight (${ctx.weight} kg, BMI ${bmi}) & IFCT/NIN Indian Food Composition data:\n• Daily Protein Target: ${ctx.goal === 'lose' ? proteinCut : proteinBulk}g/day.\n• Verified Indian Protein Sources:\n• ${topProteins}\n• Timing: Pre-workout (45–60 min) carbs + Post-workout (within 2 hrs) 30g+ protein.`;
  }

  if (q.includes('workout') || q.includes('split') || q.includes('muscle') || q.includes('gain')) {
    return `For optimal muscle & strength (${ctx.name}, ${ctx.weight} kg):\n• Split: 4-Day Upper/Lower or 3-Day Full Body.\n• Progressive Overload: Track weights weekly; once you hit the top of your rep range (e.g., 12 reps), increase weight by 2.5–5%.\n• Rest: 90–120s on compound lifts (Squat, Bench, Deadlift, Rows), 60s on isolation.\n• Tip: Use Royal Fitness Studio's Alpine biomechanics machines for controlled hypertrophy.`;
  }

  if (q.includes('fat') || q.includes('lose') || q.includes('weight loss') || q.includes('belly')) {
    return `Science-based Fat Loss Plan for ${ctx.name}:\n• Calorie Deficit: Aim for ~15–20% below maintenance (safe rate: 0.5–0.75 kg/week).\n• Protein: Keep protein high at ~${proteinCut}g/day (2.0g/kg) to protect muscle.\n• Steps & Cardio: 8,000–10,000 daily steps + 2–3x/week 20-min incline treadmill or cycling.\n• Sleep: 7–8 hours/night to keep cortisol and cravings low.`;
  }

  if (q.includes('pcod') || q.includes('pcos') || q.includes('women')) {
    return `Women's & PCOD/PCOS Fitness Guidance:\n• Focus on low-GI Indian carbs (ragi, oats, brown rice, millets) + 25–30g protein per meal.\n• Combine 3x/week strength training with 20–30 min brisk walking.\n• You can train comfortably during Royal Fitness Studio's dedicated Women's Safe AC Batch (10:00 AM – 4:00 PM).`;
  }

  if (q.includes('recovery') || q.includes('sore') || q.includes('massage') || q.includes('rest')) {
    return `Recovery Protocol:\n• Muscles grow during rest, not just lifting. Take 1–2 full rest days per week.\n• Hydration: Drink ~${(ctx.weight * 0.035).toFixed(1)} L water daily.\n• Use Royal Fitness Studio's Zero-Gravity Full Body Massage & Calf Recovery Zone after heavy leg or back days.`;
  }

  return `Hi ${ctx.name}! Your current stats: ${ctx.weight} kg, ${ctx.height} cm (BMI ${bmi}).\nAsk me specifically about:\n1. "Indian high-protein diet plan"\n2. "Best workout split for muscle gain"\n3. "How to lose fat safely"\n4. "Women / PCOD fitness"\n5. "Recovery & massage"`;
}

export const RoyalAICoachDrawer: React.FC<RoyalAICoachDrawerProps> = ({ isOpen, onClose }) => {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: 'assistant',
      text: 'Welcome to Royal Advanced AI Coach! I read your profile, BMI, and goals to give instant, science-based Indian diet, workout, and recovery advice.',
    },
  ]);

  if (!isOpen) return null;

  const sendMessage = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    const reply = generateAdvancedCoachReply(trimmed);
    setMessages((prev) => [...prev, { role: 'user', text: trimmed }, { role: 'assistant', text: reply }]);
    setInput('');
  };

  return (
    <div className="fixed inset-y-0 right-0 z-[110] w-full max-w-md bg-[#0B0B0B] border-l border-[#D4AF37]/40 shadow-2xl flex flex-col">
      <div className="flex items-center justify-between px-4 py-3.5 bg-[#121212] border-b border-[#D4AF37]/30">
        <div className="flex items-center space-x-2">
          <Sparkles className="w-4 h-4 text-[#F4C542] animate-pulse" />
          <span className="font-heading text-sm font-black text-[#F4C542] uppercase tracking-wider">
            Royal Advanced AI Coach
          </span>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-[#B8B8B8] hover:text-white"
          aria-label="Close AI Coach"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {messages.map((m, i) => (
          <div
            key={i}
            className={`flex items-start space-x-2.5 ${m.role === 'user' ? 'flex-row-reverse space-x-reverse' : ''}`}
          >
            <div
              className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 ${
                m.role === 'assistant' ? 'bg-[#D4AF37]/20 text-[#F4C542]' : 'bg-white/10 text-white'
              }`}
            >
              {m.role === 'assistant' ? <Bot className="w-4 h-4" /> : <User className="w-4 h-4" />}
            </div>
            <div
              className={`p-3 rounded-2xl text-xs leading-relaxed whitespace-pre-line max-w-[82%] ${
                m.role === 'assistant'
                  ? 'bg-[#151515] border border-[#D4AF37]/25 text-[#E5E5E5]'
                  : 'bg-[#F4C542] text-black font-semibold'
              }`}
            >
              {m.text}
            </div>
          </div>
        ))}
      </div>

      <div className="p-3 border-t border-white/10 bg-[#111111] space-y-2">
        <div className="flex flex-wrap gap-1.5">
          {['Indian protein diet', 'Muscle gain split', 'Fat loss plan', 'PCOD fitness'].map((chip) => (
            <button
              key={chip}
              type="button"
              onClick={() => sendMessage(chip)}
              className="px-2.5 py-1 rounded-full bg-white/5 hover:bg-[#D4AF37]/20 border border-white/10 hover:border-[#D4AF37]/40 text-[10px] text-[#D0D0D0] hover:text-[#F4C542]"
            >
              {chip}
            </button>
          ))}
        </div>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            sendMessage(input);
          }}
          className="flex gap-2"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about diet, workout, fat loss..."
            className="flex-1 px-3 py-2.5 rounded-xl bg-[#070707] border border-white/10 focus:border-[#D4AF37] text-xs text-white outline-none"
          />
          <button
            type="submit"
            className="px-3.5 py-2.5 rounded-xl bg-[#F4C542] text-black font-bold"
            aria-label="Send message"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
};
