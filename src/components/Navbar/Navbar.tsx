import { useState, useEffect } from 'react';
import { Menu, X, Phone, ArrowUpRight, ShieldCheck, Sparkles, MessageCircle, Dumbbell } from 'lucide-react';
import { BUSINESS_CONFIG, createWhatsAppUrl, WHATSAPP_INTENTS } from '../../data/business';
import { LanguageSwitcher } from '../UI/LanguageSwitcher';

interface NavbarProps {
  activeSection: string;
  onOpenFitTrack?: () => void;
  onOpenExercises?: () => void;
  onOpenMemberPortal?: () => void;
  onOpenAdmin?: () => void;
}

export const Navbar = ({ activeSection, onOpenFitTrack, onOpenExercises, onOpenMemberPortal, onOpenAdmin }: NavbarProps) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Story', href: '#story' },
    { name: 'Programs', href: '#programs' },
    { name: 'Legacy', href: '#legacy-community' },
    { name: 'Packages', href: '#membership' },
    { name: 'Reviews', href: '#reviews' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? 'bg-[#070707]/95 backdrop-blur-xl border-b border-[#D4AF37]/25 py-3 shadow-2xl shadow-black/90'
            : 'bg-gradient-to-b from-black/90 via-black/50 to-transparent py-4 sm:py-5'
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-3">
            {/* Brand Logo & Wordmark */}
            <a
              href="#home"
              className="group flex items-center space-x-2.5 shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
            >
              <div className="relative flex items-center justify-center w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white border-2 border-[#D4AF37] shadow-[0_0_16px_rgba(212,175,55,0.4)] group-hover:border-[#F4C542] transition-all overflow-hidden shrink-0">
                {/* Official Crest Logo */}
                <img
                  src={BUSINESS_CONFIG.logoUrl}
                  alt="Royal Fitness Studio Official Logo"
                  className="w-full h-full object-cover scale-105 transform group-hover:scale-110 transition-transform"
                />
              </div>

              <div className="flex flex-col whitespace-nowrap">
                <span className="text-sm sm:text-base font-black tracking-wider text-white font-heading uppercase flex items-center">
                  ROYAL <span className="ml-1 text-[#F4C542]">FITNESS STUDIO</span>
                </span>
                <span className="text-[9px] tracking-[0.16em] text-[#D4AF37] font-bold uppercase -mt-0.5 flex items-center">
                  MALE & FEMALE <span className="text-red-500 font-black ml-1">AC GYM</span> • ESTD 2012
                  <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#22c55e] ml-1.5 animate-pulse" title="24/7 Open"></span>
                </span>
              </div>
            </a>

            {/* Desktop Navigation Links */}
            <nav className="hidden xl:flex items-center space-x-0.5">
              {navLinks.map((link) => {
                const isActive = activeSection === link.href.substring(1);
                return (
                  <a
                    key={link.name}
                    href={link.href}
                    className={`relative px-2.5 py-1.5 text-[11px] font-semibold tracking-wide uppercase whitespace-nowrap transition-colors duration-200 rounded-lg ${
                      isActive
                        ? 'text-[#F4C542] bg-white/5'
                        : 'text-[#B8B8B8] hover:text-white hover:bg-white/5'
                    }`}
                  >
                    {link.name}
                    {isActive && (
                      <span className="absolute bottom-0 left-2 right-2 h-0.5 bg-gradient-to-r from-transparent via-[#F4C542] to-transparent" />
                    )}
                  </a>
                );
              })}
            </nav>

            {/* Right Action Buttons */}
            <div className="hidden sm:flex items-center gap-1.5 shrink-0">
              <LanguageSwitcher />
              {(onOpenMemberPortal || onOpenAdmin) && (
                <div className="flex items-center rounded-xl bg-white/5 border border-white/10 p-0.5">
                  {onOpenMemberPortal && (
                    <button
                      type="button"
                      onClick={onOpenMemberPortal}
                      className="px-2.5 py-1.5 text-[10px] font-bold uppercase tracking-wider text-white hover:text-[#F4C542] hover:bg-white/10 rounded-lg whitespace-nowrap transition-all"
                      title="Member Login & Progress Portal"
                    >
                      Portal
                    </button>
                  )}
                  {onOpenAdmin && (
                    <button
                      type="button"
                      onClick={onOpenAdmin}
                      className="px-2.5 py-1.5 text-[10px] font-bold uppercase tracking-wider text-[#F4C542] hover:text-white hover:bg-[#D4AF37]/20 rounded-lg whitespace-nowrap transition-all"
                      title="Owner Portal & Member Performance"
                    >
                      Owner
                    </button>
                  )}
                </div>
              )}
              {onOpenExercises && (
                <button
                  type="button"
                  onClick={onOpenExercises}
                  className="flex items-center space-x-1 px-2.5 py-2 text-[10px] font-bold uppercase tracking-wider text-zinc-200 hover:text-[#F4C542] bg-white/5 hover:bg-[#D4AF37]/15 border border-white/15 hover:border-[#D4AF37]/40 rounded-xl whitespace-nowrap transition-all"
                  title="Browse 6,554+ Exercises & Video Demos"
                >
                  <Dumbbell className="w-3.5 h-3.5 text-[#D4AF37]" />
                  <span>Exercises</span>
                </button>
              )}
              {/* FitTrack AI 3D Studio Button */}
              {onOpenFitTrack ? (
                <button
                  type="button"
                  onClick={onOpenFitTrack}
                  className="flex items-center space-x-1 px-2.5 py-2 text-[10px] font-bold uppercase tracking-wider text-[#F4C542] hover:text-white bg-[#D4AF37]/10 hover:bg-[#D4AF37]/25 border border-[#D4AF37]/40 rounded-xl whitespace-nowrap transition-all"
                  title="Launch 3D Body & Workout Studio"
                >
                  <Sparkles className="w-3.5 h-3.5 text-[#F4C542]" />
                  <span>FitTrack AI</span>
                </button>
              ) : (
                <a
                  href="/fittrack/index.html"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-1 px-2.5 py-2 text-[10px] font-bold uppercase tracking-wider text-[#F4C542] hover:text-white bg-[#D4AF37]/10 hover:bg-[#D4AF37]/25 border border-[#D4AF37]/40 rounded-xl whitespace-nowrap transition-all"
                >
                  <Sparkles className="w-3.5 h-3.5 text-[#F4C542]" />
                  <span>FitTrack AI</span>
                </a>
              )}

              <a
                href={`tel:${BUSINESS_CONFIG.contact.phoneInternational}`}
                className="p-2 text-white hover:text-[#F4C542] bg-white/5 border border-white/10 hover:border-[#D4AF37]/50 rounded-xl transition-all"
                title={`Call ${BUSINESS_CONFIG.contact.phone}`}
                aria-label={`Call ${BUSINESS_CONFIG.contact.phone}`}
              >
                <Phone className="w-3.5 h-3.5 text-[#F4C542]" />
              </a>

              <a
                href={createWhatsAppUrl(WHATSAPP_INTENTS.buy1Get1Offer)}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-2 rounded-xl bg-gradient-to-r from-[#D4AF37] via-[#F4C542] to-[#FFB000] text-black font-black text-[10px] tracking-wider uppercase shadow-lg shadow-[#D4AF37]/25 hover:brightness-110 transition-all flex items-center space-x-1 whitespace-nowrap"
              >
                <Sparkles className="w-3 h-3 fill-black" />
                <span>1+1 FREE</span>
                <ArrowUpRight className="w-3 h-3" />
              </a>
            </div>

            {/* Mobile Hamburger Button */}
            <div className="flex xl:hidden items-center space-x-2">
              <a
                href={`tel:${BUSINESS_CONFIG.contact.phoneInternational}`}
                className="p-2 rounded-lg bg-[#F4C542] text-black font-bold text-xs"
                title="Call Now"
              >
                <Phone className="w-4 h-4" />
              </a>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 rounded-lg bg-white/5 text-white hover:text-[#F4C542] border border-white/10 focus:outline-none"
                aria-label="Toggle menu"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Animated Slide-in Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 xl:hidden">
          <div
            className="fixed inset-0 bg-black/85 backdrop-blur-md transition-opacity"
            onClick={() => setMobileMenuOpen(false)}
          />

          <div className="fixed inset-y-0 right-0 max-w-xs w-full bg-[#0E0E0E] border-l border-[#D4AF37]/30 shadow-2xl p-6 flex flex-col justify-between z-50 overflow-y-auto">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-white/10">
                <span className="text-lg font-black tracking-wider text-white uppercase font-heading">
                  ROYAL <span className="text-[#F4C542]">GYM</span>
                </span>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-1.5 rounded-lg text-white/70 hover:text-white bg-white/5"
                  aria-label="Close menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="py-2.5 flex items-center justify-between gap-2 text-[11px] text-[#D4AF37] font-semibold">
                <span className="flex items-center space-x-2">
                  <ShieldCheck className="w-4 h-4 text-[#F4C542] shrink-0" />
                  <span>2,500 Sq Ft AC • No. 1 in Vedasandur</span>
                </span>
                <LanguageSwitcher />
              </div>

              <nav className="mt-4 flex flex-col space-y-1.5">
                {/* Member Portal & Owner Portal in Mobile Navigation */}
                {(onOpenMemberPortal || onOpenAdmin) && (
                  <div className="grid grid-cols-2 gap-2 pb-1">
                    {onOpenMemberPortal && (
                      <button
                        type="button"
                        onClick={() => {
                          setMobileMenuOpen(false);
                          onOpenMemberPortal();
                        }}
                        className="px-3 py-3 rounded-xl text-xs font-bold tracking-wider uppercase text-white bg-white/5 hover:bg-white/10 border border-white/15 flex items-center justify-center space-x-1.5 shadow-sm"
                      >
                        <span>Member Portal</span>
                      </button>
                    )}
                    {onOpenAdmin && (
                      <button
                        type="button"
                        onClick={() => {
                          setMobileMenuOpen(false);
                          onOpenAdmin();
                        }}
                        className="px-3 py-3 rounded-xl text-xs font-bold tracking-wider uppercase text-[#F4C542] bg-[#D4AF37]/10 hover:bg-[#D4AF37]/20 border border-[#D4AF37]/35 flex items-center justify-center space-x-1.5 shadow-sm"
                      >
                        <span>Owner Portal</span>
                      </button>
                    )}
                  </div>
                )}

                {/* FitTrack AI Studio in Mobile Navigation */}
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    if (onOpenFitTrack) onOpenFitTrack();
                    else window.open('/fittrack/index.html', '_blank');
                  }}
                  className="px-4 py-3 rounded-xl text-xs font-bold tracking-wider uppercase text-[#F4C542] bg-[#D4AF37]/15 border border-[#D4AF37]/40 flex items-center justify-between shadow-sm"
                >
                  <span className="flex items-center space-x-2">
                    <Sparkles className="w-4 h-4 text-[#F4C542] animate-pulse" />
                    <span>FitTrack AI (3D Studio)</span>
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-[#F4C542]" />
                </button>

                {/* RoyalGym Exercise Library in Mobile Navigation */}
                {onOpenExercises && (
                  <button
                    type="button"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      onOpenExercises();
                    }}
                    className="px-4 py-3 rounded-xl text-xs font-bold tracking-wider uppercase text-white bg-white/5 hover:bg-[#D4AF37]/15 border border-white/15 hover:border-[#D4AF37]/40 flex items-center justify-between shadow-sm"
                  >
                    <span className="flex items-center space-x-2">
                      <Dumbbell className="w-4 h-4 text-[#D4AF37]" />
                      <span>Exercise Library (3D Body)</span>
                    </span>
                    <ArrowUpRight className="w-4 h-4 text-[#D4AF37]" />
                  </button>
                )}

                {navLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="px-4 py-3 rounded-xl text-xs font-bold tracking-wider uppercase text-white/90 hover:text-[#F4C542] hover:bg-white/5 transition-colors flex items-center justify-between"
                  >
                    <span>{link.name}</span>
                    <ArrowUpRight className="w-4 h-4 text-white/30" />
                  </a>
                ))}
              </nav>
            </div>

            <div className="pt-6 border-t border-white/10 space-y-3">
              <a
                href={`tel:${BUSINESS_CONFIG.contact.phoneInternational}`}
                className="w-full flex items-center justify-center space-x-2 py-3 rounded-xl bg-white/5 border border-[#D4AF37]/40 text-white font-bold text-xs uppercase tracking-wider"
              >
                <Phone className="w-4 h-4 text-[#F4C542]" />
                <span>CALL FOUNDER: {BUSINESS_CONFIG.contact.phone}</span>
              </a>

              <a
                href={createWhatsAppUrl(WHATSAPP_INTENTS.buy1Get1Offer)}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center space-x-2 py-3.5 rounded-xl bg-gradient-to-r from-[#D4AF37] via-[#F4C542] to-[#FFB000] text-black font-black text-xs uppercase tracking-wider shadow-lg shadow-[#D4AF37]/30"
              >
                <MessageCircle className="w-4 h-4 fill-black" />
                <span>CLAIM 1+1 FREE ON WHATSAPP</span>
              </a>

              <p className="text-[10px] text-center text-[#B8B8B8] pt-1">
                Open 24/7 • Women Shift: 10AM - 4PM
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
