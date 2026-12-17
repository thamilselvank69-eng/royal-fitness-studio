import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ChevronDown, Sparkles, MessageCircle, Phone, Gift, Wind, Dumbbell } from 'lucide-react';
import { BUSINESS_CONFIG, createWhatsAppUrl, WHATSAPP_INTENTS } from '../../data/business';

interface HeroProps {
  onOpenFitTrack?: () => void;
}

export const Hero = ({ onOpenFitTrack }: HeroProps) => {
  const [activeHeroBg, setActiveHeroBg] = useState(0);

  // Gym & workout backgrounds featuring real lifting discipline
  const heroBackgrounds = [
    {
      image: '/images/royal-gym/strength-equipment.jpg',
      label: 'Olympic Iron & Heavy Biomechanics',
      category: 'STRENGTH & HYPERTROPHY',
      subtitle: 'Precision free weights, dumbbells & Alpine biomechanics engineered for maximum muscle growth.'
    },
    {
      image: '/images/royal-gym/gym-interior-hero.jpg',
      label: '2,500 Sq Ft Luxury AC Arena',
      category: 'MALE & FEMALE AC FITNESS',
      subtitle: 'Vedasandur’s largest workout floor with central air-conditioning and clean ventilation.'
    },
    {
      image: '/images/royal-gym/treadmill-cardio.jpg',
      label: 'Commercial Cardiac Centering',
      category: 'FAT BURN & ENDURANCE',
      subtitle: 'High-speed motorized treadmills, aerobic cycling & HIIT conditioning for total vitality.'
    },
    {
      image: '/images/royal-gym/trophy-community.jpg',
      label: '14-Year Legacy of Champions',
      category: 'ESTABLISHED 2012',
      subtitle: 'Over 3,500+ successful body transformations guided by Founder D. Parthasarathy.'
    }
  ];

  useEffect(() => {
    const bgInterval = setInterval(() => {
      setActiveHeroBg((prev) => (prev + 1) % heroBackgrounds.length);
    }, 6500);

    return () => {
      clearInterval(bgInterval);
    };
  }, [heroBackgrounds.length]);

  return (
    <section
      id="home"
      className="relative min-h-[100svh] flex items-center justify-center pt-24 sm:pt-28 pb-16 sm:pb-20 overflow-hidden bg-[#070707]"
    >
      {/* Background Image Carousel with Smooth Dissolve & Slow Cinematic Pan */}
      <div className="absolute inset-0 z-0">
        <AnimatePresence mode="sync">
          <motion.div
            key={activeHeroBg}
            initial={{ opacity: 0, scale: 1.08 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.4, ease: "easeInOut" }}
            className="absolute inset-0"
          >
            <img
              src={heroBackgrounds[activeHeroBg].image}
              alt={heroBackgrounds[activeHeroBg].label}
              className="w-full h-full object-cover object-center filter brightness-[0.45] contrast-[1.25]"
              loading={activeHeroBg === 0 ? 'eager' : 'lazy'}
            />
          </motion.div>
        </AnimatePresence>

        {/* Cinematic Multi-Layered Vignettes & Golden Gradients */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#070707] via-[#070707]/85 to-transparent lg:w-3/5" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#070707] via-[#070707]/50 to-black/80" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_25%,rgba(244,197,66,0.25),transparent_60%)] pointer-events-none" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_80%,rgba(212,175,55,0.18),transparent_50%)] pointer-events-none" />

        {/* Ambient Geometric Grid */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(212,175,55,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(212,175,55,0.03)_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Left Column: Brand Power & Motivational Statement */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="lg:col-span-7"
          >
            {/* Top Location & Facility Badges (No Duplicate Gym Name/Logo) */}
            <div className="flex flex-wrap items-center gap-2 mb-4 sm:mb-5">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-[#161616]/95 border border-[#D4AF37]/50 backdrop-blur-md shadow-lg shadow-black/80"
              >
                <span className="w-2 h-2 rounded-full bg-[#F4C542] animate-pulse" />
                <span className="text-[11px] sm:text-xs font-black tracking-[0.2em] uppercase text-[#F4C542]">
                  VEDASANDUR&apos;S NO. 1 FITNESS LANDMARK • ESTD 2012
                </span>
              </motion.div>

              <div className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-[11px] sm:text-xs font-bold uppercase tracking-wider backdrop-blur-md">
                <Wind className="w-3.5 h-3.5 text-emerald-400" />
                <span>2,500 SQ FT AC ARENA</span>
              </div>
            </div>

            {/* Main Editorial Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black text-white uppercase tracking-tight font-heading leading-[0.95] mb-5 drop-shadow-2xl"
            >
              BUILD YOUR <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FFF1C5] via-[#F4C542] to-[#D4AF37] drop-shadow-[0_4px_30px_rgba(244,197,66,0.4)]">
                STRENGTH.
              </span>
              <br />
              <span className="text-white text-3xl sm:text-5xl md:text-6xl lg:text-7xl block mt-1">
                OWN YOUR ROYAL <br />
                <span className="relative inline-block text-gold-gradient font-black">
                  TRANSFORMATION.
                  <span className="absolute -bottom-1 left-0 right-0 h-1 bg-gradient-to-r from-[#F4C542] via-[#D4AF37] to-transparent rounded-full" />
                </span>
              </span>
            </motion.h1>

            {/* Subtitle with Founder & 14 Years Experience */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-sm sm:text-base md:text-lg text-[#D0D0D0] font-normal leading-relaxed mb-8 max-w-xl"
            >
              Welcome to <strong className="text-[#F4C542] font-black">{BUSINESS_CONFIG.name} ({BUSINESS_CONFIG.subName})</strong>. Directed by Founder <strong className="text-white font-bold">D. Parthasarathy</strong> (14+ Years Experience). Enjoy imported Alpine biomechanics, separate men/women dressing & restrooms, zero-gravity massage, and free scientific diet charts in Vedasandur.
            </motion.p>

            {/* High-Impact CTA Row */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center space-y-3.5 sm:space-y-0 sm:space-x-4 mb-7"
            >
              <a
                href={createWhatsAppUrl(WHATSAPP_INTENTS.buy1Get1Offer)}
                target="_blank"
                rel="noopener noreferrer"
                className="relative group overflow-hidden inline-flex items-center justify-center px-7 sm:px-8 py-3.5 sm:py-4 rounded-xl bg-gradient-to-r from-[#D4AF37] via-[#F4C542] to-[#FFB000] text-black font-black text-xs sm:text-sm tracking-widest uppercase shadow-[0_0_35px_rgba(244,197,66,0.45)] hover:shadow-[0_0_55px_rgba(244,197,66,0.65)] transition-all duration-300 transform hover:-translate-y-1 active:translate-y-0"
              >
                <span className="relative z-10 flex items-center">
                  <Gift className="w-4 h-4 mr-2" />
                  <span>CLAIM 1 YEAR + 1 YEAR FREE OFFER</span>
                  <ArrowRight className="w-4 h-4 ml-2 transition-transform duration-300 group-hover:translate-x-1" />
                </span>
                <div className="absolute inset-0 bg-white/20 transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
              </a>

              {onOpenFitTrack ? (
                <button
                  type="button"
                  onClick={onOpenFitTrack}
                  className="inline-flex items-center justify-center px-6 py-3.5 sm:py-4 rounded-xl bg-[#D4AF37]/15 hover:bg-[#D4AF37]/25 text-[#F4C542] border border-[#D4AF37]/50 hover:border-[#F4C542] backdrop-blur-md font-bold text-xs sm:text-sm tracking-wider uppercase transition-all duration-300 shadow-xl"
                >
                  <Sparkles className="w-4 h-4 mr-2 text-[#F4C542] animate-pulse" />
                  <span>3D BODY STUDIO (AI)</span>
                </button>
              ) : (
                <a
                  href="/fittrack/index.html"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center px-6 py-3.5 sm:py-4 rounded-xl bg-[#D4AF37]/15 hover:bg-[#D4AF37]/25 text-[#F4C542] border border-[#D4AF37]/50 hover:border-[#F4C542] backdrop-blur-md font-bold text-xs sm:text-sm tracking-wider uppercase transition-all duration-300 shadow-xl"
                >
                  <Sparkles className="w-4 h-4 mr-2 text-[#F4C542] animate-pulse" />
                  <span>3D BODY STUDIO (AI)</span>
                </a>
              )}
            </motion.div>

            {/* Quick Contact Line for Direct Doubts */}
            <div className="flex flex-wrap items-center gap-3 sm:gap-4 text-xs mb-8">
              <a
                href={`tel:${BUSINESS_CONFIG.contact.phoneInternational}`}
                className="inline-flex items-center space-x-1.5 text-white/90 hover:text-[#F4C542] font-semibold transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-[#F4C542]" />
                <span>Call Owner: {BUSINESS_CONFIG.contact.phone}</span>
              </a>
              <span className="text-white/20">•</span>
              <a
                href={createWhatsAppUrl(WHATSAPP_INTENTS.freeTrial)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-1.5 text-[#22c55e] hover:underline font-semibold"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>Book 1-Day Free Trial on WhatsApp</span>
              </a>
            </div>

            {/* 4 Feature Badges */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-6 border-t border-white/10 max-w-2xl">
              <div className="p-3 rounded-xl bg-[#121212]/90 border border-white/5 backdrop-blur-sm">
                <div className="text-[#F4C542] font-black text-base sm:text-lg">SINCE 2012</div>
                <p className="text-[10px] font-bold text-white uppercase mt-0.5">14 Years Legacy</p>
                <p className="text-[9px] text-[#B8B8B8]">Vedasandur Landmark</p>
              </div>

              <div className="p-3 rounded-xl bg-[#121212]/90 border border-white/5 backdrop-blur-sm">
                <div className="text-white font-black text-base sm:text-lg">2,500 SQ FT</div>
                <p className="text-[10px] font-bold text-white uppercase mt-0.5">Full AC Floor</p>
                <p className="text-[9px] text-[#B8B8B8]">Zero Congestion</p>
              </div>

              <div className="p-3 rounded-xl bg-[#121212]/90 border border-white/5 backdrop-blur-sm">
                <div className="text-pink-400 font-black text-base sm:text-lg">10AM – 4PM</div>
                <p className="text-[10px] font-bold text-white uppercase mt-0.5">Women Exclusive</p>
                <p className="text-[9px] text-[#B8B8B8]">100% Safe Privacy</p>
              </div>

              <div className="p-3 rounded-xl bg-[#121212]/90 border border-white/5 backdrop-blur-sm">
                <div className="text-[#22c55e] font-black text-base sm:text-lg">24/7 OPEN</div>
                <p className="text-[10px] font-bold text-white uppercase mt-0.5">Unrestricted</p>
                <p className="text-[9px] text-[#B8B8B8]">Biometric Access</p>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Visual Frame featuring Official Logo & Scene Switcher */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="lg:col-span-5 relative mt-6 lg:mt-0"
          >
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Main Visual Display Frame */}
              <div className="relative rounded-3xl overflow-hidden border-2 border-[#D4AF37]/50 shadow-[0_0_50px_rgba(0,0,0,0.9)] bg-[#111111] group">
                <div className="relative h-80 sm:h-[430px] w-full overflow-hidden">
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={activeHeroBg}
                      src={heroBackgrounds[activeHeroBg].image}
                      alt={heroBackgrounds[activeHeroBg].label}
                      initial={{ opacity: 0, scale: 1.05 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.7 }}
                      className="w-full h-full object-cover object-center filter brightness-95"
                    />
                  </AnimatePresence>
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/35 to-transparent" />

                  {/* Visual Scene Switcher Indicators */}
                  <div className="absolute top-4 right-4 flex items-center space-x-1.5 bg-black/60 backdrop-blur-md px-2.5 py-1 rounded-full border border-white/10">
                    {heroBackgrounds.map((_, i) => (
                      <button
                        key={i}
                        type="button"
                        onClick={() => setActiveHeroBg(i)}
                        className="min-w-[24px] min-h-[24px] flex items-center justify-center"
                        aria-label={`Show slide ${i + 1}`}
                      >
                        <span
                          className={`h-2 rounded-full transition-all ${
                            activeHeroBg === i ? 'w-6 bg-[#F4C542]' : 'w-2 bg-white/40'
                          }`}
                        />
                      </button>
                    ))}
                  </div>

                  {/* Bottom Feature Card Details */}
                  <div className="absolute bottom-4 left-4 right-4 p-3.5 sm:p-4 rounded-2xl bg-[#141414]/95 backdrop-blur-md border border-[#D4AF37]/35 shadow-2xl">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-[10px] font-black text-[#F4C542] uppercase tracking-widest flex items-center">
                        <Dumbbell className="w-3.5 h-3.5 mr-1 text-[#F4C542]" />
                        {heroBackgrounds[activeHeroBg].category}
                      </span>
                      <span className="text-[10px] text-[#22c55e] font-bold">Open 24/7</span>
                    </div>
                    <p className="text-xs text-white font-medium leading-relaxed">
                      {heroBackgrounds[activeHeroBg].subtitle}
                    </p>
                  </div>
                </div>
              </div>

              {/* Floating Top Badge */}
              <motion.div
                animate={{ y: [0, 5, 0] }}
                transition={{ repeat: Infinity, duration: 4.5, ease: "easeInOut" }}
                className="absolute -top-3 right-2 sm:-right-6 p-2 sm:p-2.5 rounded-2xl bg-[#181818]/95 border border-pink-500/40 backdrop-blur-xl shadow-2xl flex items-center space-x-2 text-[10px] sm:text-[11px] text-pink-300 font-bold"
              >
                <Sparkles className="w-3.5 h-3.5 text-[#F4C542]" />
                <span>ESTD 2012 • UNISEX GYM</span>
              </motion.div>

            </div>
          </motion.div>

        </div>
      </div>

      {/* Subtle Animated Bottom Scroll Pill */}
      <a
        href="#story"
        className="absolute bottom-3 left-1/2 transform -translate-x-1/2 z-10 flex flex-col items-center text-white/50 hover:text-[#F4C542] transition-colors group"
        aria-label="Explore Royal Fitness Studio"
      >
        <span className="text-[9px] uppercase font-bold tracking-[0.3em] mb-1 opacity-70 group-hover:opacity-100">
          EXPLORE ROYAL FITNESS STUDIO
        </span>
        <ChevronDown className="w-4 h-4 animate-bounce text-[#F4C542]" />
      </a>
    </section>
  );
};
