import React from 'react';
import { Trophy, Award, Flame, Users, ArrowRight } from 'lucide-react';
import { createWhatsAppUrl, WHATSAPP_INTENTS } from '../../data/business';

export const RoyalLegacy: React.FC = () => {
  return (
    <section id="achievements" className="relative py-12 md:py-14 bg-[#080808] overflow-hidden">
      {/* Dark Gold Radial Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#D4AF37]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-md bg-[#181818] border border-[#D4AF37]/30 text-xs font-bold uppercase tracking-widest text-[#F4C542] mb-3">
            <Trophy className="w-3.5 h-3.5" />
            <span>HONORING HARD WORK</span>
          </div>

          <h2 className="text-3xl sm:text-5xl md:text-6xl font-black text-white uppercase tracking-tight font-heading mb-4">
            THE ROYAL <span className="text-gold-gradient">LEGACY.</span>
          </h2>

          <p className="text-base sm:text-lg text-[#F4C542] font-semibold uppercase tracking-wider mb-4">
            CELEBRATING DISCIPLINE. RECOGNIZING DEDICATION.
          </p>

          <p className="text-sm sm:text-base text-[#B8B8B8] leading-relaxed max-w-2xl mx-auto">
            Every trophy represents effort. Every achievement represents consistency. Every member contributes to the Royal community.
          </p>
        </div>

        {/* Feature Grid: Centerpiece Trophy Photograph */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-12">
          
          {/* Main Trophy Celebration Photo */}
          <div className="lg:col-span-7">
            <div className="relative group rounded-2xl overflow-hidden border border-[#D4AF37]/40 shadow-2xl bg-[#111111]">
              <img
                src="/images/royal-gym/trophy-community.jpg"
                alt="Royal Gym Trophy and Dedication Celebration"
                className="w-full h-auto object-cover transform duration-700 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              
              <div className="absolute bottom-6 left-6 right-6">
                <div className="flex items-center space-x-2 text-[#F4C542] text-xs font-bold uppercase tracking-wider mb-1">
                  <Award className="w-4 h-4" />
                  <span>COMMUNITY TRIUMPH</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-black text-white uppercase font-heading">
                  Dedication Honored on the Floor
                </h3>
                <p className="text-xs text-[#B8B8B8] mt-1 max-w-lg">
                  Authentic trophy celebration honoring the unyielding drive of members and athletes within the gym.
                </p>
              </div>
            </div>
          </div>

          {/* Supporting Lineup & Narrative */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
            <div className="rounded-2xl overflow-hidden border border-white/10 group bg-[#111111]">
              <div className="relative h-56 overflow-hidden">
                <img
                  src="/images/royal-gym/member-lineup.jpg"
                  alt="Royal Gym Member Unity Lineup"
                  className="w-full h-full object-cover transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <span className="absolute bottom-3 left-4 text-xs font-bold uppercase tracking-wider text-white">
                  Brotherhood & Consistency
                </span>
              </div>
            </div>

            {/* Achievement Pillars */}
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-[#121212] border border-[#D4AF37]/20">
                <Flame className="w-5 h-5 text-[#F4C542] mb-2" />
                <h4 className="text-sm font-bold text-white uppercase font-heading">
                  Pure Grit
                </h4>
                <p className="text-[11px] text-[#B8B8B8] mt-1">
                  Built through early mornings and evening sessions across a decade.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-[#121212] border border-[#D4AF37]/20">
                <Users className="w-5 h-5 text-[#F4C542] mb-2" />
                <h4 className="text-sm font-bold text-white uppercase font-heading">
                  Shared Victory
                </h4>
                <p className="text-[11px] text-[#B8B8B8] mt-1">
                  A culture that applauds every personal record and bodily milestone.
                </p>
              </div>
            </div>

            <div className="pt-2">
              <a
                href={createWhatsAppUrl(WHATSAPP_INTENTS.joinNow)}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center space-x-2 py-4 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#F4C542] text-black font-extrabold text-xs uppercase tracking-wider shadow-lg shadow-[#D4AF37]/25 hover:shadow-[#F4C542]/40 transition-all"
              >
                <span>BE PART OF THE ROYAL LEGACY</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
