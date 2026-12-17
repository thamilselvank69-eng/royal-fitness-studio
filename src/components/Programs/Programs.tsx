import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, Dumbbell, Activity, Flame, Scale, Zap, Trophy } from 'lucide-react';
import { PROGRAMS_DATA, type ProgramItem } from '../../data/programs';
import { createWhatsAppUrl, WHATSAPP_INTENTS } from '../../data/business';

export const Programs = () => {
  const [selectedProgram, setSelectedProgram] = useState<ProgramItem | null>(null);

  const getProgramIcon = (id: string) => {
    switch (id) {
      case 'bodybuilding':
        return <Dumbbell className="w-5 h-5 text-[#F4C542]" />;
      case 'fitness':
        return <Activity className="w-5 h-5 text-[#F4C542]" />;
      case 'cardio':
        return <Flame className="w-5 h-5 text-[#F4C542]" />;
      case 'weight-gain':
        return <Trophy className="w-5 h-5 text-[#F4C542]" />;
      case 'weight-loss':
        return <Scale className="w-5 h-5 text-[#F4C542]" />;
      case 'cross-fit':
        return <Zap className="w-5 h-5 text-[#F4C542]" />;
      default:
        return <Dumbbell className="w-5 h-5 text-[#F4C542]" />;
    }
  };

  return (
    <section id="programs" className="py-14 sm:py-16 bg-[#0A0A0A]/75 backdrop-blur-sm relative border-t border-[#D4AF37]/20">
      {/* Decorative Gold Accent Lines */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#D4AF37]/30 to-transparent" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-10"
        >
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-[#181818] border border-[#D4AF37]/30 text-xs font-bold uppercase tracking-widest text-[#F4C542] mb-3">
            <span>TRAINING DISCIPLINES</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-white uppercase tracking-tight font-heading mb-4">
            CRAFTED FOR YOUR <br className="hidden sm:block" />
            <span className="text-gold-gradient">SPECIFIC GOALS.</span>
          </h2>
          <p className="text-[#B8B8B8] text-sm sm:text-base leading-relaxed">
            As displayed on our physical gym signboard, we offer structured training across six verified categories tailored for personal progress, stamina, and strength.
          </p>
        </motion.div>

        {/* Asymmetrical Editorial Card Grid with Stagger Animation */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {PROGRAMS_DATA.map((program, index) => (
            <motion.div
              key={program.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -6 }}
              className="group relative rounded-3xl bg-[#141414] border border-white/10 hover:border-[#F4C542]/60 transition-all duration-300 overflow-hidden flex flex-col justify-between shadow-xl hover:shadow-2xl hover:shadow-black"
            >
              {/* Image Container with Compact Aspect Ratio */}
              <div className="relative h-36 overflow-hidden">
                <img
                  src={program.image}
                  alt={program.title}
                  className="w-full h-full object-cover object-center transform duration-700 group-hover:scale-108 filter brightness-90 group-hover:brightness-100"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#141414] via-[#141414]/40 to-transparent" />

                {/* Top Number & Category */}
                <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                  <span className="px-2.5 py-1 rounded-md bg-black/80 backdrop-blur-md border border-white/10 text-[11px] font-black text-[#F4C542] font-heading">
                    {program.number}
                  </span>
                  <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10">
                    {getProgramIcon(program.id)}
                  </div>
                </div>

                <div className="absolute bottom-3 left-4">
                  <span className="text-[10px] uppercase font-bold tracking-widest text-[#D4AF37]">
                    {program.category}
                  </span>
                  <h3 className="text-xl font-black text-white uppercase tracking-wide font-heading">
                    {program.title}
                  </h3>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-4 flex-1 flex flex-col justify-between">
                <div>
                  {/* Highlights */}
                  <ul className="space-y-1.5 mb-4">
                    {program.features.slice(0, 2).map((feat, i) => (
                      <li key={i} className="flex items-start space-x-2 text-xs text-white/90">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#F4C542] flex-shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Action Row */}
                <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => setSelectedProgram(program)}
                    className="text-xs font-bold text-white hover:text-[#F4C542] uppercase tracking-wider transition-colors"
                  >
                    View Details
                  </button>

                  <a
                    href={createWhatsAppUrl(WHATSAPP_INTENTS.programEnquiry(program.title))}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center space-x-1 px-3.5 py-1.5 rounded-lg bg-[#1F1F1F] hover:bg-[#D4AF37] text-white hover:text-black border border-[#D4AF37]/30 text-xs font-bold uppercase tracking-wider transition-all"
                  >
                    <span>Enquire</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>

      {/* Program Details Modal */}
      {selectedProgram && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="relative max-w-lg w-full bg-[#141414] border border-[#D4AF37]/45 rounded-3xl overflow-hidden shadow-2xl p-6 sm:p-8"
          >
            <div className="flex items-start justify-between mb-4">
              <div>
                <span className="text-[11px] font-bold text-[#F4C542] uppercase tracking-widest">
                  {selectedProgram.number} • {selectedProgram.category}
                </span>
                <h3 className="text-2xl font-black text-white uppercase font-heading">
                  {selectedProgram.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProgram(null)}
                className="p-1.5 rounded-lg bg-white/10 text-white hover:text-[#F4C542]"
              >
                ✕
              </button>
            </div>

            <img
              src={selectedProgram.image}
              alt={selectedProgram.title}
              className="w-full h-48 object-cover rounded-2xl mb-4 border border-white/10"
            />

            <p className="text-sm text-[#B8B8B8] leading-relaxed mb-4">
              {selectedProgram.description}
            </p>

            <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-2">
              Key Components:
            </h4>
            <ul className="space-y-2 mb-6">
              {selectedProgram.features.map((feat, i) => (
                <li key={i} className="flex items-center space-x-2 text-xs text-white/90">
                  <CheckCircle2 className="w-4 h-4 text-[#F4C542] flex-shrink-0" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>

            <div className="flex space-x-3">
              <a
                href={createWhatsAppUrl(WHATSAPP_INTENTS.programEnquiry(selectedProgram.title))}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 py-3 text-center rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#F4C542] text-black font-extrabold text-xs uppercase tracking-wider"
              >
                Enquire for {selectedProgram.title}
              </a>
              <button
                type="button"
                onClick={() => setSelectedProgram(null)}
                className="px-4 py-3 rounded-xl bg-white/10 text-white text-xs font-bold uppercase tracking-wider"
              >
                Close
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </section>
  );
};
