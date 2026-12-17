import React, { useEffect, useState, useRef } from 'react';
import { Globe } from 'lucide-react';

declare global {
  interface Window {
    google?: {
      translate?: {
        TranslateElement?: new (
          options: { pageLanguage: string; includedLanguages: string; autoDisplay: boolean },
          elementId: string
        ) => void;
      };
    };
    googleTranslateElementInit?: () => void;
  }
}

const LANGUAGES = [
  { code: 'en', label: 'English' },
  { code: 'ta', label: 'தமிழ் (Tamil)' },
  { code: 'hi', label: 'हिन्दी (Hindi)' },
  { code: 'te', label: 'తెలుగు (Telugu)' },
  { code: 'kn', label: 'ಕನ್ನಡ (Kannada)' },
];

export const LanguageSwitcher: React.FC = () => {
  const [currentLang, setCurrentLang] = useState<string>(() => localStorage.getItem('royal_lang') || 'en');
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    window.googleTranslateElementInit = () => {
      if (window.google?.translate?.TranslateElement) {
        new window.google.translate.TranslateElement(
          {
            pageLanguage: 'en',
            includedLanguages: 'en,ta,hi,te,kn',
            autoDisplay: false,
          },
          'google_translate_element'
        );
      }
    };

    if (!document.getElementById('google-translate-script')) {
      const script = document.createElement('script');
      script.id = 'google-translate-script';
      script.src = '//translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';
      script.async = true;
      document.body.appendChild(script);
    }

    const handleClickOutside = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLanguageChange = (langCode: string) => {
    setCurrentLang(langCode);
    setOpen(false);
    localStorage.setItem('royal_lang', langCode);

    const select = document.querySelector<HTMLSelectElement>('.goog-te-combo');
    if (select) {
      select.value = langCode;
      select.dispatchEvent(new Event('change'));
    } else if (langCode === 'en') {
      document.cookie = 'googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
      window.location.reload();
    } else {
      document.cookie = `googtrans=/en/${langCode}; path=/;`;
      window.location.reload();
    }
  };

  return (
    <div ref={ref} className="relative inline-flex items-center">
      <div id="google_translate_element" className="hidden" />
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-label="Select Website Language"
        title="Change Language (EN / தமிழ் / हिन्दी / తెలుగు / ಕನ್ನಡ)"
        className="p-2 rounded-xl bg-white/5 hover:bg-[#D4AF37]/20 border border-[#D4AF37]/30 hover:border-[#F4C542] text-[#F4C542] transition-all"
      >
        <Globe className="w-4 h-4" />
      </button>

      {open && (
        <div className="absolute right-0 top-full mt-2 w-44 rounded-xl bg-[#111111] border border-[#D4AF37]/40 shadow-2xl py-1.5 z-50">
          {LANGUAGES.map((l) => (
            <button
              key={l.code}
              type="button"
              onClick={() => handleLanguageChange(l.code)}
              className={`w-full text-left px-3.5 py-2 text-xs font-semibold transition-colors ${
                currentLang === l.code
                  ? 'bg-[#D4AF37]/20 text-[#F4C542]'
                  : 'text-white/85 hover:bg-white/5 hover:text-white'
              }`}
            >
              {l.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
