import React from 'react';
import { Users, Heart, Sparkles, CheckCircle2 } from 'lucide-react';
import { createWhatsAppUrl, WHATSAPP_INTENTS } from '../../data/business';

export const Community: React.FC = () => {
  return (
    <section id="community" className="py-12 md:py-14 bg-[#0A0A0A] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-md bg-[#181818] border border-[#D4AF37]/30 text-xs font-bold uppercase tracking-widest text-[#F4C542] mb-3">
            <Users className="w-3.5 h-3.5" />
            <span>REAL ATHLETES & MEMBERS</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-black text-white uppercase tracking-tight font-heading mb-4">
            STRONGER <span className="text-gold-gradient">TOGETHER.</span>
          </h2>

          <p className="text-base sm:text-lg text-[#B8B8B8] leading-relaxed max-w-2xl mx-auto">
            Fitness is not just about lifting weights. It is about building discipline, supporting each other and growing together.
          </p>
        </div>

        {/* Community Visual Storytelling Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Gym Team & Coaches Group Photo */}
          <div className="lg:col-span-6">
            <div className="relative group rounded-2xl overflow-hidden border border-white/10 hover:border-[#D4AF37]/50 transition-all duration-300 shadow-2xl bg-[#141414]">
              <img
                src="/images/royal-gym/gym-team.jpg"
                alt="Royal Unisex Gym Team & Community"
                className="w-full h-[380px] object-cover object-center transform duration-500 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4">
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#F4C542]">
                  Authentic Teamwork
                </span>
                <h4 className="text-lg font-bold text-white uppercase font-heading">
                  Coaching & Guidance You Can Rely On
                </h4>
              </div>
            </div>
          </div>

          {/* Member Unity Lineup Photo & Community Creed */}
          <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
            <div className="relative group rounded-2xl overflow-hidden border border-white/10 hover:border-[#D4AF37]/50 transition-all duration-300 shadow-2xl bg-[#141414]">
              <img
                src="/images/royal-gym/member-lineup.jpg"
                alt="Members Lineup at Royal Unisex Gym"
                className="w-full h-[220px] object-cover object-center transform duration-500 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              <div className="absolute bottom-3 left-4">
                <span className="text-xs font-bold text-white uppercase tracking-wider">
                  Every Age & Goal Welcome
                </span>
              </div>
            </div>

            {/* Principles of the Royal Community */}
            <div className="bg-[#121212] border border-[#D4AF37]/20 rounded-2xl p-6">
              <h4 className="text-sm font-bold text-white uppercase font-heading tracking-wider mb-3 flex items-center">
                <Sparkles className="w-4 h-4 text-[#F4C542] mr-2" />
                The Royal Brotherhood & Sisterhood Creed
              </h4>
              <ul className="space-y-2.5">
                {[
                  "No ego lifting — we emphasize clean form, injury prevention, and sustainable progress.",
                  "Supportive environment for women and beginners embarking on their first fitness journey.",
                  "Guidance on technique and equipment use to help you stay confident each session."
                ].map((item, i) => (
                  <li key={i} className="flex items-start space-x-2 text-xs text-[#B8B8B8]">
                    <CheckCircle2 className="w-4 h-4 text-[#F4C542] flex-shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

        </div>

        {/* Warm Invitation Banner */}
        <div className="mt-12 text-center p-8 rounded-2xl bg-[#141414] border border-[#D4AF37]/30">
          <p className="text-base sm:text-lg font-bold text-white uppercase font-heading mb-2">
            Ready to train alongside people who genuinely push you forward?
          </p>
          <p className="text-xs sm:text-sm text-[#B8B8B8] max-w-xl mx-auto mb-6">
            Visit us in Kalanjipatty, Vedasandur. Walk in, tour the floor, and experience our community firsthand.
          </p>
          <a
            href={createWhatsAppUrl(WHATSAPP_INTENTS.generalEnquiry)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center px-6 py-3 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#F4C542] text-black font-extrabold text-xs uppercase tracking-wider shadow-lg shadow-[#D4AF37]/20 hover:shadow-[#F4C542]/40 transition-all"
          >
            <Heart className="w-3.5 h-3.5 mr-2" />
            <span>JOIN OUR COMMUNITY</span>
          </a>
        </div>

      </div>
    </section>
  );
};
