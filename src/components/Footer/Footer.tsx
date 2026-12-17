import React from 'react';
import { MapPin, Phone, Clock, ArrowUpRight, Award } from 'lucide-react';
import { BUSINESS_CONFIG } from '../../data/business';

interface FooterProps {
  onOpenAdmin?: () => void;
  onOpenMemberPortal?: () => void;
  onOpenLegal?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenAdmin, onOpenMemberPortal, onOpenLegal }) => {
  const currentYear = 2026;

  return (
    <footer className="bg-[#050505] border-t border-[#D4AF37]/25 pt-16 pb-12 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-12 border-b border-white/10">
          
          {/* Brand Identity & Mission */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center space-x-3">
              <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-black border border-[#D4AF37]/50 p-1">
                <img
                  src={BUSINESS_CONFIG.logoUrl}
                  alt="Royal Fitness Studio Official Logo"
                  className="w-full h-full object-contain"
                />
              </div>

              <div>
                <span className="text-xl font-black tracking-wider uppercase font-heading text-white">
                  ROYAL <span className="text-[#F4C542]">FITNESS STUDIO</span>
                </span>
                <p className="text-[10px] tracking-widest text-[#D4AF37] font-semibold uppercase -mt-0.5">
                  MALE & FEMALE <span className="text-red-500 font-bold">AC GYM</span> • ESTD {BUSINESS_CONFIG.establishedYear}
                </p>
              </div>
            </div>

            <p className="text-xs text-[#B8B8B8] leading-relaxed max-w-sm">
              {BUSINESS_CONFIG.tagline}
            </p>
            <p className="text-xs text-[#B8B8B8] leading-relaxed max-w-sm">
              {BUSINESS_CONFIG.subTagline}
            </p>

            <div className="pt-2 flex items-center space-x-3 text-xs text-[#D4AF37]">
              <Award className="w-4 h-4 text-[#F4C542]" />
              <span>4.6/5.0 Google Rating • Over 13 Years of Community Strength</span>
            </div>
          </div>

          {/* Quick Nav Links */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-black uppercase tracking-widest text-white font-heading">
              EXPLORE
            </h4>
            <ul className="space-y-2 text-xs text-[#B8B8B8]">
              {['Home', 'About', 'Programs', 'Equipment', 'Achievements', 'Gallery', 'Reviews', 'Contact'].map((item) => (
                <li key={item}>
                  <a
                    href={`#${item.toLowerCase()}`}
                    className="hover:text-[#F4C542] transition-colors"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Opening Hours & Location */}
          <div className="lg:col-span-4 space-y-4">
            <h4 className="text-xs font-black uppercase tracking-widest text-white font-heading">
              VISIT OUR GYM
            </h4>
            
            <div className="text-xs text-[#B8B8B8] space-y-2">
              <p className="flex items-start space-x-2">
                <MapPin className="w-4 h-4 text-[#F4C542] flex-shrink-0 mt-0.5" />
                <span>{BUSINESS_CONFIG.address.fullFormatted}</span>
              </p>

              <p className="flex items-center space-x-2">
                <Phone className="w-4 h-4 text-[#F4C542] flex-shrink-0" />
                <a href={`tel:${BUSINESS_CONFIG.contact.phoneInternational}`} className="text-white hover:text-[#F4C542]">
                  {BUSINESS_CONFIG.contact.phoneFormatted}
                </a>
              </p>

              <p className="flex items-start space-x-2 pt-1">
                <Clock className="w-4 h-4 text-[#F4C542] flex-shrink-0 mt-0.5" />
                <span>
                  Mon – Sat: 5:00 AM – 11:00 PM <br />
                  <span className="text-red-400 font-semibold">Sunday: CLOSED</span>
                </span>
              </p>
            </div>

            <div className="pt-2">
              <a
                href={BUSINESS_CONFIG.contact.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-1.5 text-xs font-bold text-[#F4C542] hover:text-white uppercase tracking-wider transition-colors"
              >
                <span>GET DIRECTIONS ON MAPS</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

        </div>

        {/* Legal & Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-[11px] text-[#7E7E7E] space-y-4 sm:space-y-0">
          <p>© {currentYear} {BUSINESS_CONFIG.name}. All rights reserved. Established {BUSINESS_CONFIG.establishedYear}.</p>
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6">
            {onOpenMemberPortal && (
              <button type="button" onClick={onOpenMemberPortal} className="hover:text-[#F4C542] transition-colors">
                Member Portal
              </button>
            )}
            {onOpenAdmin && (
              <button type="button" onClick={onOpenAdmin} className="hover:text-[#F4C542] transition-colors">
                Owner CRM
              </button>
            )}
            {onOpenLegal && (
              <>
                <button type="button" onClick={onOpenLegal} className="hover:text-[#F4C542] transition-colors">
                  Privacy Policy
                </button>
                <button type="button" onClick={onOpenLegal} className="hover:text-[#F4C542] transition-colors">
                  Terms &amp; Conditions
                </button>
              </>
            )}
            <span className="text-[#D4AF37]">Vedasandur, Tamil Nadu</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
