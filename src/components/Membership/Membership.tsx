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
        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10">
          <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-[#181818] border border-[#D4AF37]/30 text-[10px] sm:text-xs font-bold uppercase tracking-widest text-[#F4C542] mb-2">
            <Gift className="w-3.5 h-3.5 text-[#F4C542]" />
            <span>MEMBERSHIP PACKAGES</span>
          </div>

          <h2 className="text-2xl sm:text-4xl font-black text-white uppercase tracking-tight font-heading mb-2">
            CHOOSE YOUR <span className="text-gold-gradient">PLAN.</span>
          </h2>

          <p className="text-xs sm:text-sm text-[#B8B8B8]">
            Same 24/7 AC gym, Alpine machines &amp; trainers in every plan. Buy 1 Year, get 1 Year FREE.
          </p>
        </div>

        {/* 3 Plans Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 items-stretch mb-10 sm:mb-12">
          {plans.map((plan) => (
            <div
              key={plan.id}
              className={`relative rounded-2xl p-5 sm:p-6 flex flex-col justify-between transition-all duration-300 ${
                plan.isPopular
                  ? 'bg-gradient-to-b from-[#262010] via-[#161410] to-[#101010] border-2 border-[#F4C542] shadow-[0_0_35px_rgba(244,197,66,0.2)] md:-translate-y-1.5'
                  : 'bg-[#121212] border border-white/10 hover:border-[#D4AF37]/40 shadow-lg'
              }`}
            >
              {/* Highlight Ribbon for 1+1 Free */}
              {plan.isPopular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-[88%] max-w-xs py-1 rounded-full bg-gradient-to-r from-[#D4AF37] via-[#F4C542] to-[#FFB000] text-black text-[9px] sm:text-[10px] font-black uppercase tracking-wider shadow-lg flex items-center justify-center space-x-1 text-center">
                  <Sparkles className="w-3 h-3 fill-black flex-shrink-0" />
                  <span className="truncate">BUY 1 YEAR GET 1 YEAR FREE</span>
                </div>
              )}

              <div>
                <h3 className="text-lg sm:text-xl font-black text-white uppercase font-heading">
                  {plan.name}
                </h3>
                <p className="text-[11px] text-[#F4C542] font-semibold mb-2">
                  {plan.duration}
                </p>

                <ul className="space-y-1.5 mb-4">
                  {plan.features.map((feat, i) => (
                    <li key={i} className="flex items-start space-x-2 text-xs text-white/90">
                      <Check className="w-3.5 h-3.5 text-[#F4C542] mt-0.5 flex-shrink-0" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action Buttons */}
              <div className="space-y-2 pt-3 border-t border-white/10">
                <a
                  href={createWhatsAppUrl(plan.isPopular ? WHATSAPP_INTENTS.buy1Get1Offer : WHATSAPP_INTENTS.membershipEnquiry)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-full py-2.5 rounded-xl font-black text-[11px] uppercase tracking-wider flex items-center justify-center space-x-1.5 transition-all ${
                    plan.isPopular
                      ? 'bg-gradient-to-r from-[#D4AF37] via-[#F4C542] to-[#FFB000] text-black shadow-lg shadow-[#D4AF37]/30 hover:brightness-110'
                      : 'bg-white/10 hover:bg-[#D4AF37] text-white hover:text-black'
                  }`}
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>{plan.isPopular ? 'CLAIM 1+1 ON WHATSAPP' : 'GET PRICE ON WHATSAPP'}</span>
                </a>

                <a
                  href={`tel:${BUSINESS_CONFIG.contact.phoneInternational}`}
                  className="w-full py-1.5 rounded-xl text-center block text-[10px] font-bold text-[#B8B8B8] hover:text-[#F4C542] uppercase tracking-wider transition-colors"
                >
                  CALL FOR PRICE →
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
