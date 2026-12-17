import React, { useState } from 'react';
import { X, ShieldCheck } from 'lucide-react';
import { BUSINESS_CONFIG } from '../../data/business';

interface LegalPrivacyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const LegalPrivacyModal: React.FC<LegalPrivacyModalProps> = ({ isOpen, onClose }) => {
  const [tab, setTab] = useState<'privacy' | 'terms' | 'cancellation'>('privacy');

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-md p-3 sm:p-4">
      <div className="relative w-full max-w-2xl max-h-[85vh] bg-[#0E0E0E] border border-[#D4AF37]/40 rounded-2xl overflow-hidden shadow-2xl flex flex-col">
        <div className="flex items-center justify-between px-5 py-3.5 bg-[#141414] border-b border-white/10">
          <div className="flex items-center space-x-2">
            <ShieldCheck className="w-5 h-5 text-[#F4C542]" />
            <span className="font-heading text-sm sm:text-base font-black text-white uppercase">
              Privacy, Terms &amp; Policies
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg bg-white/5 text-[#B8B8B8] hover:text-white"
            aria-label="Close Policies"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex space-x-2 px-5 py-2.5 bg-[#111111] border-b border-white/10">
          {[
            { id: 'privacy', label: 'Privacy Policy' },
            { id: 'terms', label: 'Terms & Conditions' },
            { id: 'cancellation', label: 'Membership & Cancellation' },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id as typeof tab)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase ${
                tab === t.id ? 'bg-[#F4C542] text-black' : 'bg-white/5 text-[#B8B8B8]'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="p-5 overflow-y-auto text-xs text-[#D0D0D0] leading-relaxed space-y-3">
          {tab === 'privacy' && (
            <>
              <p>
                <strong>{BUSINESS_CONFIG.name}</strong> respects your privacy. Contact details, enquiry goals, and optional fitness progress measurements are collected solely to provide gym membership services, training guidance, and requested follow-ups.
              </p>
              <p>
                <strong>Explicit Consent:</strong> Marketing communications and progress photographs/measurements are only recorded with your explicit consent.
              </p>
              <p>
                <strong>Data Access &amp; Deletion:</strong> You may request access to or deletion of your personal data at any time by contacting Founder D. Parthasarathy at {BUSINESS_CONFIG.contact.phone}.
              </p>
            </>
          )}
          {tab === 'terms' && (
            <>
              <p>
                All members must follow gym safety guidelines, use equipment responsibly, and respect the dedicated women&apos;s batch hours (10:00 AM – 4:00 PM).
              </p>
              <p>
                Workout and nutrition plans provided through the platform are for general fitness education and do not constitute medical advice.
              </p>
            </>
          )}
          {tab === 'cancellation' && (
            <>
              <p>
                Memberships (1-Month, 6-Month, 1-Year + 1-Year Free) are activated upon payment verification. Renewal reminders are sent prior to expiry.
              </p>
              <p>
                For membership freeze, transfer, or cancellation requests, please contact management directly at the Vedasandur front desk or call {BUSINESS_CONFIG.contact.phone}.
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
