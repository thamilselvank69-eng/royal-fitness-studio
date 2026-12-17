import { motion } from 'framer-motion';
import { Trophy, Award, Flame, Users, CheckCircle2, ArrowRight } from 'lucide-react';
import { createWhatsAppUrl, WHATSAPP_INTENTS } from '../../data/business';

export const RoyalLegacyCommunity = () => {
  return (
    <section id="legacy-community" className="relative py-10 md:py-12 sm:py-12 md:py-16 bg-[#080808]/75 backdrop-blur-sm overflow-hidden border-t border-[#D4AF37]/20">
      {/* Subtle ambient lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-[#D4AF37]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header with Stagger Reveal */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-center max-w-3xl mx-auto mb-14 sm:mb-16"
        >
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-[#181818] border border-[#D4AF37]/35 text-xs font-bold uppercase tracking-widest text-[#F4C542] mb-3 shadow-md">
            <Trophy className="w-3.5 h-3.5 text-[#F4C542]" />
            <span>HONORING DISCIPLINE • REAL BROTHERHOOD</span>
          </div>

          <h2 className="text-3xl sm:text-5xl md:text-6xl font-black text-white uppercase tracking-tight font-heading mb-4">
            THE ROYAL LEGACY & <br />
            <span className="text-gold-gradient">UNITED COMMUNITY.</span>
          </h2>

          <p className="text-sm sm:text-base text-[#B8B8B8] leading-relaxed max-w-2xl mx-auto">
            Every trophy represents years of consistency. Every workout brings our members closer together. At Royal Unisex Gym, you train with champions who genuinely inspire you to rise.
          </p>
        </motion.div>

        {/* Master Asymmetric Layout: Combines Trophy Triumph & Brotherhood Lineup */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-12">
          
          {/* Main Trophy Celebration Photo with Glass Overlay */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="lg:col-span-7 flex flex-col justify-between"
          >
            <div className="relative group rounded-3xl overflow-hidden border border-[#D4AF37]/45 shadow-2xl bg-[#111111] h-full flex flex-col justify-end min-h-[380px] sm:min-h-[460px]">
              <img
                src="/images/royal-gym/trophy-community.jpg"
                alt="Royal Gym Trophy and Dedication Celebration in Vedasandur"
                className="absolute inset-0 w-full h-full object-cover transform duration-700 group-hover:scale-105 filter brightness-95"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
              
              <div className="relative z-10 p-6 sm:p-8">
                <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-md bg-black/75 backdrop-blur-md border border-[#D4AF37]/40 text-[#F4C542] text-xs font-bold uppercase tracking-wider mb-2">
                  <Award className="w-4 h-4" />
                  <span>COMMUNITY TRIUMPH & AWARDS</span>
                </div>
                <h3 className="text-xl sm:text-3xl font-black text-white uppercase font-heading">
                  Dedication Honored on the Floor
                </h3>
                <p className="text-xs sm:text-sm text-[#D0D0D0] mt-1.5 max-w-lg leading-relaxed">
                  Real trophies, real champions, real discipline. We celebrate every personal record, fat-loss milestone, and bodybuilding achievement.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Member Lineup, Team Photo & Pillars */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.15 }}
            className="lg:col-span-5 flex flex-col justify-between space-y-5"
          >
            {/* Member Lineup Photo */}
            <div className="rounded-3xl overflow-hidden border border-white/10 group bg-[#111111] relative h-56 sm:h-64 shadow-xl">
              <img
                src="/images/royal-gym/member-lineup.jpg"
                alt="Royal Gym Members Lineup"
                className="w-full h-full object-cover transform duration-500 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#F4C542] block">
                    100% INCLUSIVE
                  </span>
                  <span className="text-xs sm:text-sm font-bold uppercase tracking-wider text-white">
                    Every Age & Background Welcome
                  </span>
                </div>
                <span className="text-[10px] bg-black/60 px-2.5 py-1 rounded-full border border-white/10 text-white font-medium">
                  Since 2012
                </span>
              </div>
            </div>

            {/* Core Values Cards */}
            <div className="grid grid-cols-2 gap-3.5">
              <div className="p-4 rounded-2xl bg-[#121212] border border-[#D4AF37]/25 hover:border-[#D4AF37]/50 transition-colors">
                <Flame className="w-5 h-5 text-[#F4C542] mb-1.5" />
                <h4 className="text-xs sm:text-sm font-bold text-white uppercase font-heading">
                  Pure Grit & Effort
                </h4>
                <p className="text-[11px] text-[#B8B8B8] mt-1 leading-snug">
                  Zero ego lifting. Safe biomechanics for continuous gains.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-[#121212] border border-[#D4AF37]/25 hover:border-[#D4AF37]/50 transition-colors">
                <Users className="w-5 h-5 text-[#F4C542] mb-1.5" />
                <h4 className="text-xs sm:text-sm font-bold text-white uppercase font-heading">
                  Mutual Support
                </h4>
                <p className="text-[11px] text-[#B8B8B8] mt-1 leading-snug">
                  Dedicated, respectful training space for men, women and beginners.
                </p>
              </div>
            </div>

            {/* Creed Bullet Points */}
            <div className="p-4 rounded-2xl bg-[#141414] border border-white/10">
              <ul className="space-y-2">
                {[
                  "Safe guidance on every machine to prevent injuries.",
                  "Personalized encouragement from coaches and seniors.",
                  "10AM - 4PM dedicated quiet shift for women's privacy."
                ].map((item, i) => (
                  <li key={i} className="flex items-start space-x-2 text-[11px] sm:text-xs text-[#C8C8C8]">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#F4C542] flex-shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Direct CTA */}
            <a
              href={createWhatsAppUrl(WHATSAPP_INTENTS.joinNow)}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center space-x-2 py-3.5 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#F4C542] text-black font-extrabold text-xs uppercase tracking-wider shadow-lg shadow-[#D4AF37]/25 hover:shadow-[#F4C542]/40 transition-all transform hover:-translate-y-0.5"
            >
              <span>JOIN THE ROYAL COMMUNITY</span>
              <ArrowRight className="w-4 h-4" />
            </a>

          </motion.div>

        </div>

      </div>
    </section>
  );
};
