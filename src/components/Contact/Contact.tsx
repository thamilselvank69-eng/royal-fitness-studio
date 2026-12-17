import React, { useState } from 'react';
import { MapPin, Phone, Clock, MessageSquare, Navigation, ArrowUpRight, Send, CheckCircle2 } from 'lucide-react';
import { BUSINESS_CONFIG, createWhatsAppUrl, WHATSAPP_INTENTS } from '../../data/business';
import { createLead } from '../../lib/platformStore';

export const Contact: React.FC = () => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [goal, setGoal] = useState('Weight Loss & Toning');
  const [consent, setConsent] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleEnquirySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;
    setSubmitting(true);
    try {
      await createLead({
        name: name.trim(),
        phone: phone.trim(),
        goal,
        source: 'Website',
        marketing_consent: consent,
      });
      setSubmitted(true);
      setName('');
      setPhone('');
    } finally {
      setSubmitting(false);
    }
  };
  return (
    <section id="contact" className="py-12 md:py-14 bg-[#0A0A0A]/80 backdrop-blur-sm relative border-t border-[#D4AF37]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-md bg-[#181818] border border-[#D4AF37]/30 text-xs font-bold uppercase tracking-widest text-[#F4C542] mb-3">
            <MapPin className="w-3.5 h-3.5" />
            <span>VISIT & CONNECT</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-black text-white uppercase tracking-tight font-heading mb-4">
            FIND US IN <span className="text-gold-gradient">VEDASANDUR.</span>
          </h2>

          <p className="text-sm sm:text-base text-[#B8B8B8] leading-relaxed">
            Conveniently located opposite Government Boys School along Vadamadurai Road, Kalanjipatty. Drop in, call our team, or message on WhatsApp.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Business Details & Action Panel */}
          <div className="lg:col-span-5 bg-[#141414] border border-[#D4AF37]/30 rounded-3xl p-8 flex flex-col justify-between shadow-2xl">
            <div>
              <div className="pb-6 border-b border-white/10 mb-6">
                <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#D4AF37]">
                  OFFICIAL GYM HEADQUARTERS
                </span>
                <h3 className="text-2xl font-black text-white uppercase font-heading mt-1">
                  {BUSINESS_CONFIG.name}
                </h3>
                <p className="text-xs text-[#B8B8B8] mt-1">
                  Premier Unisex Training Centre • Established {BUSINESS_CONFIG.establishedYear}
                </p>
              </div>

              {/* Contact Details List */}
              <div className="space-y-6">
                
                {/* Address */}
                <div className="flex items-start space-x-4">
                  <div className="p-2.5 rounded-xl bg-[#1C1C1C] border border-white/10 text-[#F4C542]">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-white uppercase tracking-wider">
                      Location & Landmark
                    </h4>
                    <p className="text-xs text-[#B8B8B8] mt-1 leading-relaxed">
                      {BUSINESS_CONFIG.address.fullFormatted}
                    </p>
                  </div>
                </div>

                {/* Contact Phone */}
                <div className="flex items-start space-x-4">
                  <div className="p-2.5 rounded-xl bg-[#1C1C1C] border border-white/10 text-[#F4C542]">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-white uppercase tracking-wider">
                      Phone Number
                    </h4>
                    <a
                      href={`tel:${BUSINESS_CONFIG.contact.phoneInternational}`}
                      className="text-sm font-extrabold text-[#F4C542] hover:underline mt-1 block"
                    >
                      {BUSINESS_CONFIG.contact.phoneFormatted}
                    </a>
                    <span className="text-[11px] text-[#B8B8B8]">
                      Direct gym reception & coach enquiries
                    </span>
                  </div>
                </div>

                {/* Operating Hours */}
                <div className="flex items-start space-x-4">
                  <div className="p-2.5 rounded-xl bg-[#1C1C1C] border border-white/10 text-[#F4C542]">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-white uppercase tracking-wider">
                      Opening Hours
                    </h4>
                    <p className="text-xs text-white font-semibold mt-1">
                      {BUSINESS_CONFIG.hours.general}
                    </p>
                    <p className="text-xs text-pink-400 font-semibold mt-0.5">
                      Women Shift: {BUSINESS_CONFIG.hours.womenExclusive}
                    </p>
                  </div>
                </div>

              </div>
            </div>

            {/* Direct CTA Buttons */}
            <div className="pt-8 border-t border-white/10 space-y-3">
              <a
                href={BUSINESS_CONFIG.contact.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 px-4 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#F4C542] text-black font-extrabold text-xs uppercase tracking-wider flex items-center justify-center space-x-2 shadow-lg shadow-[#D4AF37]/25 hover:brightness-110 transition-all"
              >
                <Navigation className="w-4 h-4" />
                <span>GET GOOGLE MAPS DIRECTIONS</span>
              </a>

              <div className="grid grid-cols-2 gap-3">
                <a
                  href={`tel:${BUSINESS_CONFIG.contact.phoneInternational}`}
                  className="py-3 px-3 rounded-xl bg-[#1F1F1F] hover:bg-[#2A2A2A] text-white border border-white/10 font-bold text-xs uppercase tracking-wider flex items-center justify-center space-x-1.5 transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-[#F4C542]" />
                  <span>CALL NOW</span>
                </a>

                <a
                  href={createWhatsAppUrl(WHATSAPP_INTENTS.generalEnquiry)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-3 px-3 rounded-xl bg-[#25D366]/15 hover:bg-[#25D366]/25 text-[#25D366] border border-[#25D366]/30 font-bold text-xs uppercase tracking-wider flex items-center justify-center space-x-1.5 transition-colors"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>WHATSAPP</span>
                </a>
              </div>
            </div>

          </div>

          {/* Interactive Google Maps Frame */}
          <div className="lg:col-span-7 rounded-3xl overflow-hidden border border-[#D4AF37]/30 shadow-2xl relative min-h-[420px] bg-[#141414]">
            <iframe
              title="Royal Unisex Gym Vedasandur Google Maps Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15674.331668615024!2d77.9400000!3d10.5300000!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba9ff73a977539f%3A0xbce5c4b14dca2161!2sGovt+Boys+School%2C+Kalanjipatty%2C+Vedasandur!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg) contrast(110%)' }}
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full min-h-[460px]"
            />

            {/* Map Floating Card */}
            <div className="absolute top-4 left-4 p-3 rounded-xl bg-black/90 backdrop-blur-md border border-[#D4AF37]/40 shadow-xl max-w-xs">
              <p className="text-xs font-black text-[#F4C542] uppercase font-heading">
                ROYAL UNISEX GYM
              </p>
              <p className="text-[11px] text-[#B8B8B8] mt-0.5">
                Opposite Government Boys School, Kalanjipatty
              </p>
              <a
                href={BUSINESS_CONFIG.contact.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center text-[10px] text-white hover:text-[#F4C542] uppercase font-bold mt-2"
              >
                <span>Open in Google Maps App</span>
                <ArrowUpRight className="w-3 h-3 ml-1" />
              </a>
            </div>
          </div>

        </div>

        {/* Direct Website Enquiry Form (Synced to Supabase CRM) */}
        <div className="mt-10 bg-[#141414] border border-[#D4AF37]/30 rounded-3xl p-6 sm:p-8 shadow-2xl">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
            <div>
              <span className="text-[10px] font-black uppercase tracking-[0.25em] text-[#F4C542]">
                INSTANT CALLBACK &amp; FREE TRIAL
              </span>
              <h3 className="text-xl sm:text-2xl font-black text-white uppercase font-heading mt-1">
                BOOK YOUR FREE TRIAL OR ENQUIRY
              </h3>
            </div>
            {submitted && (
              <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-xl bg-emerald-500/15 border border-emerald-500/40 text-emerald-300 text-xs font-bold">
                <CheckCircle2 className="w-4 h-4" />
                <span>Enquiry saved! Our team will contact you shortly.</span>
              </div>
            )}
          </div>

          <form onSubmit={handleEnquirySubmit} className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
            <div>
              <label className="block text-[11px] font-bold text-[#B8B8B8] uppercase mb-1.5">Your Name</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your name"
                className="w-full px-4 py-3 rounded-xl bg-[#0B0B0B] border border-white/10 focus:border-[#D4AF37] text-sm text-white outline-none"
              />
            </div>
            <div>
              <label className="block text-[11px] font-bold text-[#B8B8B8] uppercase mb-1.5">Mobile Number</label>
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="e.g., 9876543210"
                className="w-full px-4 py-3 rounded-xl bg-[#0B0B0B] border border-white/10 focus:border-[#D4AF37] text-sm text-white outline-none"
              />
            </div>
            <div>
              <label htmlFor="contact-fitness-goal" className="block text-[11px] font-bold text-[#B8B8B8] uppercase mb-1.5">Fitness Goal</label>
              <select
                id="contact-fitness-goal"
                aria-label="Fitness Goal"
                value={goal}
                onChange={(e) => setGoal(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-[#0B0B0B] border border-white/10 focus:border-[#D4AF37] text-sm text-white outline-none"
              >
                <option value="Weight Loss & Toning">Weight Loss &amp; Toning</option>
                <option value="Muscle Gain & Bodybuilding">Muscle Gain &amp; Bodybuilding</option>
                <option value="Women's Safe Batch (10AM-4PM)">Women&apos;s Safe Batch (10AM-4PM)</option>
                <option value="1+1 Year Free Membership">1+1 Year Free Membership</option>
                <option value="General Fitness & Cardio">General Fitness &amp; Cardio</option>
              </select>
            </div>
            <button
              type="submit"
              disabled={submitting}
              className="w-full py-3.5 px-5 rounded-xl bg-gradient-to-r from-[#D4AF37] via-[#F4C542] to-[#FFB000] text-black font-black text-xs uppercase tracking-wider flex items-center justify-center space-x-2 hover:brightness-110 transition-all disabled:opacity-50"
            >
              <Send className="w-4 h-4" />
              <span>{submitting ? 'SAVING...' : 'SUBMIT ENQUIRY'}</span>
            </button>

            <label className="md:col-span-4 flex items-center space-x-2 text-[11px] text-[#B8B8B8] mt-1">
              <input
                type="checkbox"
                checked={consent}
                onChange={(e) => setConsent(e.target.checked)}
                className="accent-[#F4C542]"
              />
              <span>I consent to Royal Fitness Studio contacting me via phone or WhatsApp regarding my enquiry.</span>
            </label>
          </form>
        </div>

      </div>
    </section>
  );
};
