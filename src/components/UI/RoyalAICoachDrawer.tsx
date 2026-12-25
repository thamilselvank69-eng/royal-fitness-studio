import React, { useState } from 'react';
import { X, Send, Sparkles, Bot, User, Loader2 } from 'lucide-react';
import { IFCT_FOOD_DATASET, retrieveRelevantKnowledge } from '../../data/fitnessDataset';

interface RoyalAICoachDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

interface ChatMessage {
  role: 'assistant' | 'user';
  text: string;
  source?: string;
}

function getMemberContext() {
  try {
    const raw = localStorage.getItem('fittrack-ai-v1');
    const parsed = raw ? JSON.parse(raw) : {};
    const profile = parsed.profile || {};
    const weight = Number(profile.weightKg) || 70;
    const height = Number(profile.heightCm) || 170;
    const age = Number(profile.age) || 25;
    const gender = profile.gender === 'female' ? 'female' : 'male';
    const goal = typeof parsed.goal === 'string' ? parsed.goal : (parsed.goal?.type || 'maintain');
    const targetWeight = Number(profile.targetWeightKg) || weight;
    const activity = profile.activity || 'light';

    const bmi = +(weight / Math.pow(height / 100, 2)).toFixed(1);
    // Mifflin-St Jeor BMR
    const bmr = Math.round(10 * weight + 6.25 * height - 5 * age + (gender === 'male' ? 5 : -161));
    const multMap: Record<string, number> = { sedentary: 1.2, light: 1.375, moderate: 1.55, active: 1.725, very: 1.9, very_active: 1.9 };
    const tdee = Math.round(bmr * (multMap[activity] || 1.375));
    const calories = goal === 'lose' ? Math.max(1200, Math.round(tdee * 0.82)) : goal === 'gain' ? Math.round(tdee * 1.1) : tdee;
    const proteinG = Math.round(weight * (goal === 'lose' ? 2.0 : 1.8));
    const fatG = Math.round((calories * 0.25) / 9);
    const carbsG = Math.max(50, Math.round((calories - proteinG * 4 - fatG * 9) / 4));
    const waterL = (weight * 0.035).toFixed(1);

    return {
      name: localStorage.getItem('royal_member_name') || profile.name || 'Member',
      weight,
      targetWeight,
      height,
      age,
      gender,
      goal,
      bmi,
      bmr,
      tdee,
      calories,
      proteinG,
      carbsG,
      fatG,
      waterL,
    };
  } catch {
    return {
      name: 'Member',
      weight: 70,
      targetWeight: 70,
      height: 170,
      age: 25,
      gender: 'male',
      goal: 'maintain',
      bmi: 24.2,
      bmr: 1649,
      tdee: 2267,
      calories: 2267,
      proteinG: 126,
      carbsG: 299,
      fatG: 63,
      waterL: '2.5',
    };
  }
}

function generateLocalGroundedReply(question: string, ctx: ReturnType<typeof getMemberContext>): { text: string; source: string } {
  const matched = retrieveRelevantKnowledge(question);
  if (matched.length > 0) {
    const combined = matched.map((a) => a.answer(ctx)).join('\n\n');
    const sources = matched.map((a) => a.source).join(' • ');
    return { text: combined, source: sources };
  }

  // Fallback: check specific food names in IFCT dataset
  const q = question.toLowerCase();
  const foodMatches = IFCT_FOOD_DATASET.filter((f) =>
    f.name.toLowerCase().split(/[\s/(),]+/).some((w) => w.length >= 4 && q.includes(w))
  ).slice(0, 4);

  if (foodMatches.length > 0) {
    const lines = foodMatches
      .map(
        (f) =>
          `• ${f.name} (per 100g): ${f.per100g.kcal} kcal | Protein ${f.per100g.protein}g | Carbs ${f.per100g.carbs}g | Fat ${f.per100g.fat}g | Fibre ${f.per100g.fibre}g`
      )
      .join('\n');
    return {
      text: `Nutrition Lookup (IFCT 2017 / NIN India):\n${lines}\n\nYour daily target: ${ctx.calories} kcal • ${ctx.proteinG}g Protein.`,
      source: 'IFCT 2017 / NIN India',
    };
  }

  return {
    text: `Hi ${ctx.name}! Your live profile metrics:\n• BMI: ${ctx.bmi} | BMR: ${ctx.bmr} kcal | TDEE: ${ctx.tdee} kcal\n• Target: ${ctx.calories} kcal (${ctx.proteinG}g P / ${ctx.carbsG}g C / ${ctx.fatG}g F)\n• Water: ${ctx.waterL} L/day\n\nAsk me anything about:\n• Indian high-protein meals & food macros\n• Muscle gain splits & progressive overload\n• Safe fat loss & cardio\n• Creatine, whey & supplements\n• PCOD/PCOS & women's fitness\n• Recovery, soreness, sleep & injury prevention`,
    source: 'Mifflin–St Jeor • ISSN • ACSM • IFCT',
  };
}

export const RoyalAICoachDrawer: React.FC<RoyalAICoachDrawerProps> = ({ isOpen, onClose }) => {
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: 'assistant',
      text: 'Welcome to Royal Advanced AI Coach! Powered by verified IFCT/NIN Indian nutrition data, ISSN sports nutrition stands, ACSM/NSCA training science, and your live FitTrack profile.',
      source: 'IFCT 2017 • ISSN • ACSM • NSCA',
    },
  ]);

  if (!isOpen) return null;

  const sendMessage = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || loading) return;
    setInput('');
    setMessages((prev) => [...prev, { role: 'user', text: trimmed }]);
    setLoading(true);

    // Local-RAG-first (zero API cost on Supabase Free Plan, instant offline-ready answers)
    const ctx = getMemberContext();
    const localGrounded = generateLocalGroundedReply(trimmed, ctx);
    setMessages((prev) => [...prev, { role: 'assistant', text: localGrounded.text, source: localGrounded.source }]);
    setLoading(false);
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
                  ? 'bg-[#151515] border border-[#D4AF37]/30 text-[#F4F4F5]'
                  : 'bg-[#F4C542] text-black font-semibold'
              }`}
            >
              {m.text}
              {m.source && (
                <div className="mt-2 pt-1.5 border-t border-white/10 text-[9px] text-[#F4C542]/80 font-semibold uppercase tracking-wider">
                  Source: {m.source}
                </div>
              )}
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex items-center space-x-2 text-xs text-[#F4C542] pl-9">
            <Loader2 className="w-3.5 h-3.5 animate-spin" />
            <span>Analyzing verified sports science data...</span>
          </div>
        )}
      </div>

      <div className="p-3 border-t border-white/10 bg-[#111111] space-y-2">
        <div className="flex flex-wrap gap-1.5">
          {['My calories & macros', 'Indian protein diet', 'Muscle gain split', 'Fat loss plan', 'Creatine & whey', 'PCOD fitness', 'Recovery & sleep'].map((chip) => (
            <button
              key={chip}
              type="button"
              onClick={() => void sendMessage(chip)}
              className="px-2.5 py-1 rounded-full bg-white/5 hover:bg-[#D4AF37]/20 border border-[#D4AF37]/25 hover:border-[#D4AF37]/50 text-[10px] text-zinc-100 hover:text-[#F4C542]"
            >
              {chip}
            </button>
          ))}
        </div>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            void sendMessage(input);
          }}
          className="flex gap-2"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about diet, foods, workouts, supplements..."
            className="flex-1 px-3 py-2.5 rounded-xl bg-[#070707] border border-[#D4AF37]/30 focus:border-[#F4C542] text-xs text-white outline-none"
          />
          <button
            type="submit"
            disabled={loading}
            className="px-3.5 py-2.5 rounded-xl bg-[#F4C542] text-black font-bold disabled:opacity-50"
            aria-label="Send message"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
};
