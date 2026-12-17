import { Award, ShieldCheck, Play, MessageCircle, Phone, Clock, Users, Flame } from 'lucide-react';
import { BUSINESS_CONFIG, createWhatsAppUrl, WHATSAPP_INTENTS } from '../../data/business';

export const GymStoryAndFounder = () => {
  const storyMilestones = [
    {
      year: "2012",
      title: "The Genesis in Vedasandur",
      desc: "Founded by D. Parthasarathy with a bold vision to bring world-class biomechanics, discipline, and certified training to Kalanjipatty, opposite Government Boys School."
    },
    {
      year: "2012 – 2016",
      title: "Pioneering AC & Biomechanics Excellence",
      desc: "Became the first full-facility AC gym in the region, introducing Alpine imported machines, Olympic barbells, and systematic posture alignment for athletes."
    },
    {
      year: "14+ Years",
      title: "Thousands of Real Transformations",
      desc: "Successfully trained over 3,500+ men and women in Vedasandur, turning weight loss, bodybuilding, and fitness goals into long-term lifestyle habits."
    },
    {
      year: "Present & Future",
      title: "24/7 Access & Zero-Gravity Recovery",
      desc: "Expanding with round-the-clock 24/7 fitness freedom, 80-point zero-gravity massage therapy, and dedicated 10AM - 4PM women’s batches."
    }
  ];

  return (
    <section id="story" className="py-12 md:py-14 bg-[#0A0A0A]/70 backdrop-blur-sm relative border-t border-[#D4AF37]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-md bg-[#181818] border border-[#D4AF37]/30 text-xs font-bold uppercase tracking-widest text-[#F4C542] mb-3">
            <Award className="w-3.5 h-3.5" />
            <span>ESTABLISHED SINCE 2012 • 14 YEARS OF EXCELLENCE</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-black text-white uppercase tracking-tight font-heading mb-4">
            OUR ROYAL STORY & <br />
            <span className="text-gold-gradient">LEADERSHIP VISION.</span>
          </h2>

          <p className="text-sm sm:text-base text-[#B8B8B8] leading-relaxed">
            The journey of Vedasandur's No. 1 fitness landmark led by Founder & Managing Director <strong className="text-white">D. Parthasarathy</strong>. Transforming bodies, inspiring discipline, and elevating community health for over 14 continuous years.
          </p>
        </div>

        {/* Video / Transformation Story Presentation Frame */}
        <div className="mb-20 rounded-3xl bg-[#121212] border border-[#D4AF37]/40 p-6 sm:p-10 shadow-2xl relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Cinematic Video Teaser Placeholder */}
            <div className="lg:col-span-7 relative group">
              <div className="relative rounded-2xl overflow-hidden border border-[#D4AF37]/40 bg-black aspect-video flex items-center justify-center shadow-2xl">
                <img
                  src="/images/royal-gym/gym-event-interior.jpg"
                  alt="Royal Unisex Gym 20-minute Workout and Transformation Documentary"
                  className="w-full h-full object-cover filter brightness-75 group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />

                {/* Big Animated Play Button */}
                <div className="relative z-10 flex flex-col items-center">
                  <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-gradient-to-tr from-[#D4AF37] to-[#F4C542] flex items-center justify-center shadow-[0_0_35px_rgba(244,197,66,0.6)] cursor-pointer transform group-hover:scale-110 active:scale-95 transition-all">
                    <Play className="w-8 h-8 text-black fill-black ml-1" />
                  </div>
                  <span className="mt-3 text-xs font-black uppercase tracking-widest text-white drop-shadow-md">
                    20-MINUTE GYM TRANSFORMATION STORY CLIP
                  </span>
                  <span className="text-[10px] text-[#F4C542] font-semibold mt-0.5">
                    (Official Footage Uploading Soon)
                  </span>
                </div>

                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-[11px] text-white/90">
                  <span className="bg-black/70 px-2.5 py-1 rounded border border-white/10 font-bold">
                    HD 1080p • Authentic Gym Floor
                  </span>
                  <span className="text-[#F4C542] font-bold">
                    Vedasandur Landmark
                  </span>
                </div>
              </div>
            </div>

            {/* Transformation Story Stats */}
            <div className="lg:col-span-5 space-y-5">
              <div className="inline-flex items-center space-x-2 text-xs text-[#F4C542] font-bold uppercase tracking-wider">
                <Flame className="w-4 h-4" />
                <span>THOUSANDS OF LIVES TRANSFORMED</span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-black text-white uppercase font-heading">
                A Legacy Forged by Discipline
              </h3>

              <p className="text-xs sm:text-sm text-[#B8B8B8] leading-relaxed">
                From 2012 to 2016 and across 14 solid years, Royal Unisex Gym has successfully trained thousands of members. Lifters gained healthy muscle mass, shed stubborn fat, and reversed lifestyle risks through certified guidance and nutritious fuel.
              </p>

              <div className="grid grid-cols-2 gap-3 pt-1">
                <div className="p-3 rounded-xl bg-[#181818] border border-white/5">
                  <div className="text-xl font-black text-[#F4C542]">3,500+</div>
                  <div className="text-[11px] text-[#B8B8B8] uppercase font-bold">Members Trained</div>
                </div>
                <div className="p-3 rounded-xl bg-[#181818] border border-white/5">
                  <div className="text-xl font-black text-[#22c55e]">100%</div>
                  <div className="text-[11px] text-[#B8B8B8] uppercase font-bold">AC Clean Environment</div>
                </div>
                <div className="p-3 rounded-xl bg-[#181818] border border-white/5">
                  <div className="text-xl font-black text-[#F4C542]">14 Years</div>
                  <div className="text-[11px] text-[#B8B8B8] uppercase font-bold">Unbroken Legacy</div>
                </div>
                <div className="p-3 rounded-xl bg-[#181818] border border-white/5">
                  <div className="text-xl font-black text-[#38bdf8]">24/7</div>
                  <div className="text-[11px] text-[#B8B8B8] uppercase font-bold">Round The Clock</div>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* Milestone Timeline */}
        <div className="mb-20">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 relative">
            {storyMilestones.map((item, idx) => (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-[#121212] border border-white/10 hover:border-[#D4AF37]/50 transition-all group"
              >
                <div className="text-2xl font-black text-[#F4C542] font-heading mb-2">
                  {item.year}
                </div>
                <h4 className="text-sm font-bold text-white uppercase font-heading mb-2">
                  {item.title}
                </h4>
                <p className="text-xs text-[#B8B8B8] leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Founder & Managing Director Profile Card */}
        <div className="rounded-3xl bg-gradient-to-br from-[#181612] via-[#121212] to-[#0D0D0D] border-2 border-[#D4AF37]/50 p-8 sm:p-12 shadow-2xl relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            {/* Founder Photo — D. Parthasarathy */}
            <div className="lg:col-span-5 relative flex justify-center">
              {/* Decorative gold ring behind the card */}
              <div className="absolute -inset-3 rounded-3xl bg-gradient-to-br from-[#D4AF37]/20 via-transparent to-[#FFB000]/10 blur-xl pointer-events-none" />

              <div className="relative w-full max-w-[280px] sm:max-w-[300px]">
                {/* Gold corner accents */}
                <span className="absolute top-0 left-0 w-5 h-5 border-t-2 border-l-2 border-[#F4C542] rounded-tl-xl z-10" />
                <span className="absolute top-0 right-0 w-5 h-5 border-t-2 border-r-2 border-[#F4C542] rounded-tr-xl z-10" />
                <span className="absolute bottom-0 left-0 w-5 h-5 border-b-2 border-l-2 border-[#F4C542] rounded-bl-xl z-10" />
                <span className="absolute bottom-0 right-0 w-5 h-5 border-b-2 border-r-2 border-[#F4C542] rounded-br-xl z-10" />

                <div className="relative rounded-2xl overflow-hidden border border-[#D4AF37]/50 shadow-[0_0_30px_rgba(212,175,55,0.2)] bg-[#0a0a0a]">
                  <img
                    src="/images/royal-gym/founder-parthasarathi.jpg"
                    alt="D. Parthasarathy — Founder & Managing Director, Royal Fitness Studio Vedasandur"
                    className="w-full h-[310px] sm:h-[340px] object-cover object-[50%_18%]"
                    loading="lazy"
                  />
                  {/* Subtle cinematic bottom fade */}
                  <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/95 via-black/75 to-transparent" />

                  {/* Name card pinned at bottom */}
                  <div className="absolute bottom-0 left-0 right-0 px-4 py-2.5">
                    <span className="text-[8px] font-bold uppercase tracking-[0.2em] text-[#F4C542] block">
                      FOUNDER &amp; MANAGING DIRECTOR
                    </span>
                    <h4 className="text-base sm:text-lg font-black text-white uppercase font-heading leading-tight">
                      {BUSINESS_CONFIG.founder.name}
                    </h4>
                    <p className="text-[10px] text-zinc-300 font-medium">
                      {BUSINESS_CONFIG.founder.experience} • Royal Fitness Studio
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Founder Message & Credentials */}
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-[#181818] border border-[#D4AF37]/30 text-xs font-bold text-[#F4C542] uppercase tracking-wider">
                <ShieldCheck className="w-4 h-4" />
                <span>DIRECTOR'S PERSONAL COMMITMENT</span>
              </div>

              <h3 className="text-2xl sm:text-4xl font-black text-white uppercase font-heading leading-tight">
                "NO SHORTCUTS. ONLY <br />
                <span className="text-gold-gradient">SCIENCE, DISCIPLINE & CARE."</span>
              </h3>

              <p className="text-xs sm:text-sm text-[#D0D0D0] leading-relaxed italic border-l-2 border-[#F4C542] pl-4">
                "{BUSINESS_CONFIG.founder.message}"
              </p>

              <div className="space-y-2 text-xs text-[#B8B8B8]">
                <p className="flex items-center">
                  <Award className="w-4 h-4 text-[#F4C542] mr-2 flex-shrink-0" />
                  <span>14 Years dedicated to Vedasandur's health and competitive bodybuilding.</span>
                </p>
                <p className="flex items-center">
                  <Users className="w-4 h-4 text-[#F4C542] mr-2 flex-shrink-0" />
                  <span>Personally oversees biomechanics form, injury prevention, and diet allocations.</span>
                </p>
                <p className="flex items-center">
                  <Clock className="w-4 h-4 text-[#F4C542] mr-2 flex-shrink-0" />
                  <span>Available directly on call & WhatsApp for member inquiries and guidance.</span>
                </p>
              </div>

              <div className="pt-3 flex flex-wrap gap-3">
                <a
                  href={`tel:${BUSINESS_CONFIG.contact.phoneInternational}`}
                  className="px-5 py-3 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#F4C542] text-black font-extrabold text-xs uppercase tracking-wider flex items-center space-x-2 shadow-lg shadow-[#D4AF37]/30 hover:brightness-110 transition-all"
                >
                  <Phone className="w-4 h-4" />
                  <span>CALL D. Parthasarathy DIRECTLY</span>
                </a>

                <a
                  href={createWhatsAppUrl(WHATSAPP_INTENTS.callOwner)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-3 rounded-xl bg-[#1F1F1F] hover:bg-[#2A2A2A] text-white border border-[#D4AF37]/40 font-bold text-xs uppercase tracking-wider flex items-center space-x-2 transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-[#F4C542]" />
                  <span>ASK DOUBTS ON WHATSAPP</span>
                </a>
              </div>

            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
