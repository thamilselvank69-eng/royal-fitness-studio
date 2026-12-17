import React from 'react';
import { ShieldCheck, HeartHandshake, Dumbbell, Award, ArrowRight } from 'lucide-react';
import { BUSINESS_CONFIG, createWhatsAppUrl, WHATSAPP_INTENTS } from '../../data/business';

export const About: React.FC = () => {
  const highlights = [
    {
      icon: <ShieldCheck className="w-5 h-5 text-[#F4C542]" />,
      title: "Fitness for Everyone",
      desc: "Inclusive unisex training space with respectful guidance for beginners to advanced athletes.",
    },
    {
      icon: <HeartHandshake className="w-5 h-5 text-[#F4C542]" />,
      title: "Supportive Community",
      desc: "A brotherhood and sisterhood of dedication where members encourage each other every single rep.",
    },
    {
      icon: <Dumbbell className="w-5 h-5 text-[#F4C542]" />,
      title: "Strength & Discipline",
      desc: "Rooted in timeless lifting fundamentals, proper biomechanical form, and consistent habits.",
    },
  ];

  return (
    <section id="about" className="relative py-12 md:py-14 bg-[#070707] overflow-hidden">
      {/* Background Subtle Ambience */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-[#D4AF37]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Authentic Gym Signboard Photograph */}
          <div className="lg:col-span-5 relative">
            <div className="relative group rounded-2xl overflow-hidden border border-[#D4AF37]/30 shadow-2xl bg-[#111111]">
              <img
                src="/images/royal-gym/exterior-signboard.jpg"
                alt="Royal Unisex Gym Original Signboard Vedasandur"
                className="w-full h-auto object-cover transform duration-500 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              
              {/* Overlay Badge */}
              <div className="absolute bottom-4 left-4 right-4 p-4 rounded-xl bg-[#181818]/90 backdrop-blur-md border border-[#D4AF37]/30">
                <div className="flex items-center space-x-2 text-[#F4C542] text-xs font-bold uppercase tracking-wider mb-1">
                  <Award className="w-4 h-4" />
                  <span>VEDASANDUR'S TRUSTED FITNESS HUB</span>
                </div>
                <p className="text-xs text-white/90">
                  Established in 2013 opposite Government Boys School, Kalanjipatty.
                </p>
              </div>
            </div>

            {/* Decorative Corner Accents */}
            <div className="absolute -top-3 -left-3 w-8 h-8 border-t-2 border-l-2 border-[#F4C542] rounded-tl-lg pointer-events-none" />
            <div className="absolute -bottom-3 -right-3 w-8 h-8 border-b-2 border-r-2 border-[#D4AF37] rounded-br-lg pointer-events-none" />
          </div>

          {/* Right Column: Editorial Narrative & Values */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-md bg-[#181818] border border-[#D4AF37]/30 text-xs font-bold uppercase tracking-widest text-[#F4C542] mb-4">
              <span>ABOUT ROYAL UNISEX GYM</span>
            </div>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white uppercase tracking-tight font-heading leading-tight mb-6">
              MORE THAN A GYM. <br />
              <span className="text-gold-gradient">
                A COMMUNITY OF STRONGER PEOPLE.
              </span>
            </h2>

            <p className="text-[#B8B8B8] text-base sm:text-lg leading-relaxed mb-6 font-normal">
              At Royal Unisex Gym, we believe fitness is built through discipline, consistency, and determination. Since our establishment in 2013, we have welcomed people of all backgrounds and fitness goals, providing a motivating, safe, and positive environment to achieve a healthier lifestyle.
            </p>

            <p className="text-[#B8B8B8] text-sm sm:text-base leading-relaxed mb-8">
              Whether you seek muscle hypertrophy, cardiovascular stamina, sustainable weight management, or functional conditioning, our training floor is equipped to empower your daily effort under supportive guidance.
            </p>

            {/* Three Value Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
              {highlights.map((item, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-xl bg-[#111111] border border-white/10 hover:border-[#D4AF37]/40 transition-colors"
                >
                  <div className="p-2 w-fit rounded-lg bg-[#181818] border border-[#D4AF37]/20 mb-3">
                    {item.icon}
                  </div>
                  <h4 className="text-sm font-bold text-white uppercase tracking-wide mb-1 font-heading">
                    {item.title}
                  </h4>
                  <p className="text-xs text-[#B8B8B8] leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>

            {/* CTA */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center space-y-3 sm:space-y-0 sm:space-x-4">
              <a
                href={createWhatsAppUrl(WHATSAPP_INTENTS.generalEnquiry)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#F4C542] text-black font-extrabold text-xs tracking-wider uppercase shadow-lg shadow-[#D4AF37]/20 hover:shadow-[#F4C542]/40 transition-all transform hover:-translate-y-0.5"
              >
                <span>CONNECT WITH US</span>
                <ArrowRight className="w-4 h-4 ml-2" />
              </a>

              <a
                href={`tel:${BUSINESS_CONFIG.contact.phoneInternational}`}
                className="inline-flex items-center justify-center px-6 py-3.5 rounded-xl bg-[#181818] hover:bg-[#202020] text-white border border-white/15 hover:border-[#D4AF37]/50 font-bold text-xs tracking-wider uppercase transition-colors"
              >
                <span>CALL: {BUSINESS_CONFIG.contact.phone}</span>
              </a>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
