import { Check, MessageCircle, Sparkles, Gift, Clock, ShieldCheck } from 'lucide-react';
import { BUSINESS_CONFIG, createWhatsAppUrl, WHATSAPP_INTENTS } from '../../data/business';

export const Membership = () => {
  const plans = [
    {
      id: 'monthly',
      name: '1-MONTH MEMBERSHIP',
      duration: 'Standard 30 Days Access',
      badge: 'Flexibility & Trial',
      description: 'Full 24/7 AC floor, Alpine machines & trainer support for 30 days.',
      features: [
        '30 Days full 24/7 AC gym & massage access',
        'Personalized 1-month diet & BMI plan'
      ],
      isPopular: false,
      offerText: 'FREE Details on Call & WhatsApp'
    },
    {
      id: 'quarterly',
      name: '6-MONTH MEMBERSHIP',
      duration: '180 Days Body Transformation',
      badge: 'Transformation Choice',
      description: 'Full 24/7 AC floor, Alpine machines & trainer support for 180 days.',
      features: [
        '180 Days full 24/7 AC gym & massage access',
        'Biometric progress scans & diet updates every 4 weeks'
      ],
      isPopular: false,
      offerText: 'Special Package Offer on WhatsApp'
    },
    {
      id: 'annual',
      name: '1-YEAR ROYAL VIP PASS',
      duration: 'SPECIAL 1 YEAR + 1 YEAR FREE',
      badge: '🔥 BUY 1 YEAR GET 1 YEAR FREE!',
      description: 'Pay for 1 Year and get 1 Full Year FREE (24 Months total).',
      features: [
        '24 Months (2 Full Years) 24/7 AC gym & massage access',
        'VIP locker, 1-on-1 coaching & shareable family option'
      ],
      isPopular: true,
      offerText: 'LIMITED BOGO SLOTS AVAILABLE!'
    }
  ];

  const shiftTimings = [
    {
      shift: "Men's Morning Strength Shift",
      time: "4:00 AM – 10:00 AM",
      desc: "Early sunrise conditioning, heavy compound lifting, and aerobic endurance."
    },
    {
      shift: "Women's Safe & Exclusive AC Shift",
      time: "10:00 AM – 4:00 PM",
      desc: "100% private, respectful, female-focused environment for zero-hesitation workouts & PCOD care."
    },
    {
      shift: "Men's Evening Power Shift",
      time: "4:00 PM – 11:00 PM",
      desc: "High-energy evening workouts, muscle hypertrophy, CrossFit, and zero-gravity recovery."
    },
    {
      shift: "Night Owl & Early Bird 24/7 Shift",
      time: "11:00 PM – 4:00 AM",
      desc: "Biometric card/fingerprint entry for shift workers and round-the-clock athletes."
    }
  ];

  return (
    <section id="membership" className="py-12 md:py-14 bg-[#070707]/75 backdrop-blur-sm relative border-t border-[#D4AF37]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-[#181818] border border-[#D4AF37]/30 text-xs font-bold uppercase tracking-widest text-[#F4C542] mb-3">
            <Gift className="w-4 h-4 text-[#F4C542]" />
            <span>TRANSPARENT PACKAGES & SPECIAL BONUSES</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-black text-white uppercase tracking-tight font-heading mb-4">
            MEMBERSHIP PACKAGES & <br />
            <span className="text-gold-gradient">EXCLUSIVE 1+1 FREE OFFER.</span>
          </h2>

          <p className="text-sm sm:text-base text-[#B8B8B8] leading-relaxed">
            Choose your 1-Month, 6-Month, or 1-Year VIP package. Honest rates with no hidden fees. Buy 1 Year and get another 1 Year free! Call or WhatsApp Founder D. Parthasarathy directly.
          </p>
        </div>

        {/* 3 Plans Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch mb-20">
          {plans.map((plan) => (
            <div
              key={plan.id}
              className={`relative rounded-3xl p-8 flex flex-col justify-between transition-all duration-300 ${
                plan.isPopular
                  ? 'bg-gradient-to-b from-[#262010] via-[#161410] to-[#101010] border-2 border-[#F4C542] shadow-[0_0_50px_rgba(244,197,66,0.25)] md:-translate-y-3'
                  : 'bg-[#121212] border border-white/10 hover:border-[#D4AF37]/40 shadow-xl'
              }`}
            >
              {/* Highlight Ribbon for 1+1 Free */}
              {plan.isPopular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-[90%] max-w-sm py-1.5 rounded-full bg-gradient-to-r from-[#D4AF37] via-[#F4C542] to-[#FFB000] text-black text-[10px] sm:text-[11px] font-black uppercase tracking-widest shadow-xl flex items-center justify-center space-x-1 text-center">
                  <Sparkles className="w-3.5 h-3.5 fill-black flex-shrink-0" />
                  <span className="truncate">MEGA OFFER: BUY 1 YEAR GET 1 YEAR FREE!</span>
                </div>
              )}

              <div>
                <span className="text-[11px] font-bold tracking-widest uppercase text-[#D4AF37] block mb-1">
                  {plan.badge}
                </span>

                <h3 className="text-xl sm:text-2xl font-black text-white uppercase font-heading mb-1">
                  {plan.name}
                </h3>

                <p className="text-xs text-[#F4C542] font-semibold mb-3">
                  {plan.duration}
                </p>

                <p className="text-xs text-[#B8B8B8] leading-relaxed mb-6">
                  {plan.description}
                </p>

                {/* Price Display */}
                <div className="p-4 rounded-2xl bg-[#080808] border border-[#D4AF37]/25 mb-6 text-center">
                  <span className="text-xs font-black text-[#F4C542] uppercase tracking-wider block">
                    CONTACT FOR MEMBERSHIP PRICE
                  </span>
                  <span className="text-[11px] text-[#22c55e] font-bold mt-1 block">
                    {plan.offerText}
                  </span>
                </div>

                {/* Features List */}
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feat, i) => (
                    <li key={i} className="flex items-start space-x-2.5 text-xs text-white/90">
                      <div className="p-0.5 rounded-full bg-[#F4C542]/20 mt-0.5 flex-shrink-0">
                        <Check className="w-3.5 h-3.5 text-[#F4C542]" />
                      </div>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action Buttons */}
              <div className="space-y-2.5 pt-4 border-t border-white/10">
                <a
                  href={createWhatsAppUrl(plan.isPopular ? WHATSAPP_INTENTS.buy1Get1Offer : WHATSAPP_INTENTS.membershipEnquiry)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-full py-3.5 rounded-xl font-black text-xs uppercase tracking-wider flex items-center justify-center space-x-2 transition-all ${
                    plan.isPopular
                      ? 'bg-gradient-to-r from-[#D4AF37] via-[#F4C542] to-[#FFB000] text-black shadow-lg shadow-[#D4AF37]/40 hover:brightness-110'
                      : 'bg-white/10 hover:bg-[#D4AF37] text-white hover:text-black'
                  }`}
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>{plan.isPopular ? 'CLAIM 1+1 FREE ON WHATSAPP' : 'GET DETAILS ON WHATSAPP'}</span>
                </a>

                <a
                  href={`tel:${BUSINESS_CONFIG.contact.phoneInternational}`}
                  className="w-full py-2.5 rounded-xl text-center block text-[11px] font-bold text-[#B8B8B8] hover:text-[#F4C542] uppercase tracking-wider transition-colors"
                >
                  CALL FOR MEMBERSHIP PRICE →
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Dedicated Shift Timing & Women Privacy Section */}
        <div className="rounded-3xl bg-[#121212] border border-[#D4AF37]/35 p-8 sm:p-12 shadow-2xl">
          <div className="flex flex-col md:flex-row md:items-center justify-between pb-6 border-b border-white/10 gap-4 mb-8">
            <div>
              <div className="inline-flex items-center space-x-2 text-xs font-bold uppercase tracking-wider text-[#F4C542] mb-1">
                <Clock className="w-4 h-4" />
                <span>24/7 UNINTERRUPTED FITNESS ACCESS • DEDICATED TIME SLOTS</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-black text-white uppercase font-heading">
                Gym Timings & Women's Safe Exclusive Shift
              </h3>
            </div>

            <div className="flex items-center space-x-3">
              <a
                href={createWhatsAppUrl(WHATSAPP_INTENTS.womenShiftEnquiry)}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2.5 rounded-xl bg-pink-500/20 text-pink-300 border border-pink-500/40 text-xs font-bold uppercase tracking-wider hover:bg-pink-500/30 transition-colors"
              >
                Women's Shift Enquiry
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {shiftTimings.map((shift, idx) => (
              <div
                key={idx}
                className={`p-5 rounded-2xl border transition-all ${
                  idx === 1
                    ? 'bg-pink-950/20 border-pink-500/40 shadow-lg'
                    : 'bg-[#181818] border-white/10'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#B8B8B8]">Shift {idx + 1}</span>
                  {idx === 1 && (
                    <span className="text-[9px] font-black uppercase tracking-widest text-pink-400 bg-pink-500/20 px-2 py-0.5 rounded">
                      100% Women Safe
                    </span>
                  )}
                </div>

                <h4 className="text-sm font-black text-white uppercase font-heading mb-1">
                  {shift.shift}
                </h4>

                <div className="text-base font-black text-[#F4C542] mb-2 font-heading">
                  {shift.time}
                </div>

                <p className="text-xs text-[#B8B8B8] leading-relaxed">
                  {shift.desc}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-8 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between text-xs text-[#B8B8B8] gap-4">
            <p className="flex items-center text-center sm:text-left">
              <ShieldCheck className="w-4 h-4 text-[#22c55e] mr-2 flex-shrink-0" />
              <span>Full Biometric access, 24/7 CCTV protection, and separate hygienic dressing rooms ensure complete security for all members.</span>
            </p>

            <a
              href={`tel:${BUSINESS_CONFIG.contact.phoneInternational}`}
              className="font-bold text-[#F4C542] hover:underline uppercase flex-shrink-0"
            >
              Direct Owner Call: {BUSINESS_CONFIG.contact.phone}
            </a>
          </div>
        </div>

      </div>
    </section>
  );
};
