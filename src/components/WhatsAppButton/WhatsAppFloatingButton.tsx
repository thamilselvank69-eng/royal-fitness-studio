import React, { useState } from 'react';
import { MessageCircle, X, Send, Sparkles } from 'lucide-react';
import { createWhatsAppUrl, WHATSAPP_INTENTS } from '../../data/business';

export const WhatsAppFloatingButton: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  const quickMessages = [
    {
      title: "Join Royal Gym",
      desc: "Instant membership sign-up enquiry",
      text: WHATSAPP_INTENTS.joinNow,
    },
    {
      title: "Pricing Enquiry",
      desc: "Monthly, quarterly and annual fees",
      text: WHATSAPP_INTENTS.membershipEnquiry,
    },
    {
      title: "Visit & Floor Tour",
      desc: "Schedule a visit to Kalanjipatty",
      text: "Hello Royal Unisex Gym, I would like to schedule a visit to your gym floor in Vedasandur.",
    },
  ];

  return (
    <div className="fixed bottom-4 sm:bottom-6 right-4 sm:right-6 z-40 flex flex-col items-end max-w-[calc(100vw-2rem)]">
      {/* Popover Card */}
      {isOpen && (
        <div className="mb-3 w-[calc(100vw-2.5rem)] max-w-sm rounded-2xl bg-[#141414] border border-[#D4AF37]/40 shadow-2xl p-4 sm:p-5 text-white animate-in">
          <div className="flex items-center justify-between pb-3 border-b border-white/10">
            <div className="flex items-center space-x-2">
              <div className="w-2.5 h-2.5 rounded-full bg-[#25D366] animate-pulse" />
              <div>
                <h4 className="text-xs font-black uppercase tracking-wider text-white font-heading">
                  ROYAL UNISEX GYM
                </h4>
                <p className="text-[10px] text-[#B8B8B8]">
                  Typically replies within minutes
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="p-1 rounded-lg text-white/60 hover:text-white hover:bg-white/10"
              aria-label="Close WhatsApp card"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <p className="text-xs text-[#B8B8B8] my-3 leading-relaxed">
            Welcome to Royal Unisex Gym! Click a pre-filled option below to connect directly with our gym team on WhatsApp:
          </p>

          <div className="space-y-2 mb-3">
            {quickMessages.map((item, i) => (
              <a
                key={i}
                href={createWhatsAppUrl(item.text)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setIsOpen(false)}
                className="p-2.5 rounded-xl bg-[#1C1C1C] hover:bg-[#25D366]/20 border border-white/10 hover:border-[#25D366]/40 flex items-center justify-between transition-colors group block"
              >
                <div>
                  <p className="text-xs font-bold text-white group-hover:text-[#25D366] transition-colors">
                    {item.title}
                  </p>
                  <p className="text-[10px] text-[#B8B8B8]">
                    {item.desc}
                  </p>
                </div>
                <Send className="w-3.5 h-3.5 text-[#B8B8B8] group-hover:text-[#25D366] transition-colors" />
              </a>
            ))}
          </div>

          <div className="pt-2 border-t border-white/10 flex items-center justify-between text-[10px] text-[#B8B8B8]">
            <span className="flex items-center">
              <Sparkles className="w-3 h-3 text-[#F4C542] mr-1" />
              Direct Official WhatsApp Line
            </span>
            <span className="font-semibold text-white">+91 93639 45559</span>
          </div>
        </div>
      )}

      {/* Main Floating Trigger Button */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="relative group p-4 rounded-full bg-[#25D366] text-white shadow-2xl hover:scale-110 active:scale-95 transition-all duration-300 flex items-center justify-center border-2 border-white/20 focus:outline-none focus:ring-4 focus:ring-[#25D366]/40"
        aria-label="Chat on WhatsApp"
      >
        <span className="absolute -top-1 -right-1 w-3.5 h-3.5 rounded-full bg-[#F4C542] border-2 border-[#070707]" />
        {isOpen ? (
          <X className="w-6 h-6 text-black" />
        ) : (
          <MessageCircle className="w-7 h-7 text-black fill-current" />
        )}
      </button>
    </div>
  );
};
