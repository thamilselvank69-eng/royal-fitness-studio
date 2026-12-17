import { motion } from 'framer-motion';
import { Wind, Dumbbell, Flame, ShieldCheck, Sparkles, HeartPulse, Clock, Lock, CheckCircle2, ArrowRight } from 'lucide-react';
import { createWhatsAppUrl, WHATSAPP_INTENTS } from '../../data/business';

export const FacilitiesAndRecovery = () => {
  const facilityHighlights = [
    {
      title: "2,500 Sq Ft Fully Air-Conditioned Floor",
      desc: "Vedasandur's largest luxury workout space with central AC, high oxygen air displacement, and zero sweat congestion.",
      icon: <Wind className="w-5 h-5 text-[#F4C542]" />,
      badge: "Pure AC Comfort"
    },
    {
      title: "Alpine & Latest Biomechanics Machines",
      desc: "Imported state-of-the-art guided resistance machines calibrated to human skeletal arcs for zero joint pain.",
      icon: <Dumbbell className="w-5 h-5 text-[#F4C542]" />,
      badge: "Latest Version"
    },
    {
      title: "Separate Cardiac Centering Zone",
      desc: "Dedicated high-performance cardiovascular suite featuring motorized commercial treadmills and low-impact cycles.",
      icon: <HeartPulse className="w-5 h-5 text-[#F4C542]" />,
      badge: "Endurance & Heart"
    },
    {
      title: "CrossFit & Functional Conditioning Zone",
      desc: "Olympic barbells, battle ropes, slam balls, kettlebells, and functional agility rigs for explosive power.",
      icon: <Flame className="w-5 h-5 text-[#F4C542]" />,
      badge: "Functional Power"
    },
    {
      title: "Separate Rest, Dressing & Restroom Facilities",
      desc: "Independent, private, spotless dressing rooms and dedicated hygienic restrooms for both men and women.",
      icon: <Lock className="w-5 h-5 text-[#F4C542]" />,
      badge: "100% Privacy"
    },
    {
      title: "Biometrics & 24/7 Security Access",
      desc: "Safe biometric entry with round-the-clock CCTV surveillance guaranteeing full peace of mind for every member.",
      icon: <ShieldCheck className="w-5 h-5 text-[#F4C542]" />,
      badge: "Safe Unisex Space"
    }
  ];

  const recoveryFeatures = [
    "80 Full-Body Massage Pressure Points",
    "Zero-Gravity Spinal Decompression Angles",
    "Targeted Calf Massage Nodes for Lactic Drainage",
    "Acupressure Foot Reflexology Rollers",
    "Whole Body Blood Circulation Acceleration",
    "Post-Workout Muscle Soreness (DOMS) Eraser"
  ];

  return (
    <section id="facilities" className="py-10 md:py-12 sm:py-12 md:py-16 bg-[#070707]/75 backdrop-blur-sm relative border-t border-[#D4AF37]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-14 sm:mb-16"
        >
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-[#181818] border border-[#D4AF37]/30 text-xs font-bold uppercase tracking-widest text-[#F4C542] mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>2,500 SQ FT AC LUXURY INFRASTRUCTURE</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-black text-white uppercase tracking-tight font-heading mb-4">
            WORLD-CLASS TRAINING & <br />
            <span className="text-gold-gradient">ZERO-GRAVITY RECOVERY.</span>
          </h2>

          <p className="text-sm sm:text-base text-[#B8B8B8] leading-relaxed">
            Since 2012, Royal Unisex Gym has invested in imported Alpine biomechanics, separate private dressing facilities, and advanced therapeutic massage machines for optimal human performance.
          </p>
        </motion.div>

        {/* 6 Core Facilities Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {facilityHighlights.map((facility, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              whileHover={{ y: -5 }}
              className="p-6 rounded-3xl bg-[#121212] border border-white/10 hover:border-[#F4C542]/50 transition-all duration-300 flex flex-col justify-between group shadow-xl hover:shadow-2xl hover:shadow-black"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="p-3 rounded-2xl bg-[#1C1C1C] border border-[#D4AF37]/30 group-hover:scale-110 transition-transform">
                    {facility.icon}
                  </div>
                  <span className="text-[10px] font-black uppercase tracking-wider text-[#F4C542] px-2.5 py-1 rounded bg-black/60 border border-white/5">
                    {facility.badge}
                  </span>
                </div>

                <h3 className="text-base sm:text-lg font-black text-white uppercase font-heading mb-2">
                  {facility.title}
                </h3>

                <p className="text-xs text-[#B8B8B8] leading-relaxed mb-4">
                  {facility.desc}
                </p>
              </div>

              <div className="pt-3 border-t border-white/5 flex items-center text-[11px] font-bold text-[#F4C542] group-hover:text-white uppercase tracking-wider">
                <span>Certified Standard</span>
                <ArrowRight className="w-3.5 h-3.5 ml-1.5 transform group-hover:translate-x-1 transition-transform" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Recovery Feature Showcase: Massage Chair Integration */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.7 }}
          className="rounded-3xl bg-gradient-to-r from-[#141414] via-[#1A1812] to-[#141414] border border-[#D4AF37]/45 p-6 sm:p-10 lg:p-12 shadow-2xl relative overflow-hidden"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left: Authentic Massage Chair Image */}
            <div className="lg:col-span-5 relative group">
              <div className="rounded-2xl overflow-hidden border border-[#D4AF37]/50 shadow-2xl bg-black">
                <img
                  src="/images/royal-gym/massage-chair.jpg"
                  alt="Royal Unisex Gym Zero Gravity Full Body Massage Machine"
                  className="w-full h-72 sm:h-80 object-cover transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <span className="absolute bottom-4 left-4 text-xs font-black uppercase tracking-wider text-[#F4C542] bg-black/75 px-3 py-1 rounded-md border border-white/10">
                  Authentic Facility in Vedasandur
                </span>
              </div>
            </div>

            {/* Right: Therapeutic Recovery Breakdown */}
            <div className="lg:col-span-7 space-y-4 sm:space-y-5">
              <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#181818] border border-[#D4AF37]/30 text-xs font-bold text-[#F4C542] uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5" />
                <span>EXCLUSIVE WELLNESS & RELAXATION</span>
              </div>

              <h3 className="text-2xl sm:text-4xl font-black text-white uppercase font-heading leading-tight">
                80-POINT ZERO-GRAVITY <br />
                <span className="text-gold-gradient">FULL BODY MASSAGE SYSTEM.</span>
              </h3>

              <p className="text-xs sm:text-sm text-[#B8B8B8] leading-relaxed">
                Work out hard and recover faster. Our specialized therapeutic massage technology cradles your body into zero gravity to decompress the spinal column, relieve calf tightness, and accelerate full body blood circulation after intense lifting sessions.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3 pt-1">
                {recoveryFeatures.map((feat, i) => (
                  <div key={i} className="flex items-center space-x-2 text-xs text-white">
                    <CheckCircle2 className="w-4 h-4 text-[#F4C542] flex-shrink-0" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>

              <div className="pt-3 flex flex-col sm:flex-row items-stretch sm:items-center space-y-3 sm:space-y-0 sm:space-x-4">
                <a
                  href={createWhatsAppUrl(WHATSAPP_INTENTS.massageEnquiry)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#F4C542] text-black font-extrabold text-xs uppercase tracking-wider shadow-lg shadow-[#D4AF37]/30 hover:brightness-110 transition-all transform hover:-translate-y-0.5 active:translate-y-0"
                >
                  <span>EXPERIENCE MASSAGE RELAXATION</span>
                  <ArrowRight className="w-4 h-4 ml-2" />
                </a>

                <span className="text-[11px] text-[#B8B8B8] flex items-center justify-center sm:justify-start">
                  <Clock className="w-3.5 h-3.5 text-[#F4C542] mr-1.5" />
                  Available 24/7 for all gym members
                </span>
              </div>
            </div>

          </div>
        </motion.div>

      </div>
    </section>
  );
};
