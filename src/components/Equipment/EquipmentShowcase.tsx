import React, { useState } from 'react';
import { Check, ArrowRight } from 'lucide-react';
import { createWhatsAppUrl, WHATSAPP_INTENTS } from '../../data/business';

export const EquipmentShowcase: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'all' | 'strength' | 'cardio' | 'environment'>('all');

  const equipmentList = [
    {
      id: 'strength-1',
      type: 'strength',
      title: 'Free Weights & Dumbbells',
      category: 'Strength Equipment',
      image: '/images/royal-gym/strength-equipment.jpg',
      specs: [
        'Hex and chrome dumbbells in progressive increments',
        'Olympic weight plates & standard barbell bars',
        'Sturdy flat, incline, and decline adjustable benches',
        'Dedicated plate racks for organized workflow'
      ],
      description: 'The foundation of resistance training. Built for progressive overload, bench presses, shoulder presses, squats, and arm isolation.'
    },
    {
      id: 'cardio-1',
      type: 'cardio',
      title: 'Commercial Motorized Treadmills',
      category: 'Cardio Equipment',
      image: '/images/royal-gym/treadmill-cardio.jpg',
      specs: [
        'Heavy-duty commercial motorized treadmills',
        'Shock-absorbing cushioned running decks',
        'Adjustable incline and speed settings',
        'Positioned along large mirrors for stride checks'
      ],
      description: 'Premium cardio machines engineered for calorie burn, cardiovascular capacity, and steady-state stamina conditioning.'
    },
    {
      id: 'cardio-2',
      type: 'cardio',
      title: 'Aerobic & Cycling Stations',
      category: 'Cardio Equipment',
      image: '/images/royal-gym/cardio-machines.jpg',
      specs: [
        'Smooth magnetic resistance stationary bikes',
        'Ergonomic seating for low-impact joint care',
        'Interval and endurance training capabilities',
        'Clean, accessible layout on the cardio lane'
      ],
      description: 'Ideal for warm-ups, endurance building, and fat-loss conditioning with minimal knee stress.'
    },
    {
      id: 'env-1',
      type: 'environment',
      title: 'Spacious Training Environment',
      category: 'Gym Environment',
      image: '/images/royal-gym/gym-interior-hero.jpg',
      specs: [
        'High natural ventilation with signature yellow rafters',
        'High-density anti-slip gym flooring',
        'Full-length mirror walls across major lifting zones',
        'Organized layout separating cardio and iron stations'
      ],
      description: 'An expansive open floor plan designed to keep lifters motivated, focused, and free from congested clutter.'
    }
  ];

  const filtered = activeTab === 'all' 
    ? equipmentList 
    : equipmentList.filter(item => item.type === activeTab);

  return (
    <section id="equipment" className="py-14 sm:py-16 bg-[#070707]/75 backdrop-blur-sm relative border-t border-[#D4AF37]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8">
          <div>
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-md bg-[#181818] border border-[#D4AF37]/30 text-xs font-bold uppercase tracking-widest text-[#F4C542] mb-3">
              <span>AUTHENTIC GYM FLOOR</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-black text-white uppercase tracking-tight font-heading">
              PRECISION <span className="text-gold-gradient">EQUIPMENT.</span>
            </h2>
          </div>

          {/* Filter Pills */}
          <div className="mt-6 md:mt-0 flex flex-wrap gap-2">
            {[
              { id: 'all', label: 'All Equipment' },
              { id: 'strength', label: 'Strength' },
              { id: 'cardio', label: 'Cardio' },
              { id: 'environment', label: 'Environment' },
            ].map(tab => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id as any)}
                className={`px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-all ${
                  activeTab === tab.id
                    ? 'bg-[#F4C542] text-black shadow-lg shadow-[#D4AF37]/30'
                    : 'bg-[#181818] text-[#B8B8B8] hover:text-white border border-white/10'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Equipment Presentation Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {filtered.map((item) => (
            <div
              key={item.id}
              className="rounded-2xl bg-gradient-to-br from-[#141414] to-[#0D0D0D] border border-white/10 hover:border-[#F4C542]/60 hover:shadow-lg hover:shadow-[#D4AF37]/10 transition-all duration-300 overflow-hidden flex flex-col sm:flex-row sm:h-40 group"
            >
              {/* Image Side */}
              <div className="sm:w-44 shrink-0 relative h-36 sm:h-full overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t sm:bg-gradient-to-r from-transparent to-[#111111]/70" />
                <span className="absolute top-3 left-3 px-2.5 py-1 rounded bg-black/80 backdrop-blur-md text-[10px] font-bold uppercase tracking-widest text-[#F4C542] border border-white/10">
                  {item.category}
                </span>
              </div>

              {/* Text Side */}
              <div className="flex-1 p-4 flex flex-col justify-between">
                <div>
                  <h3 className="text-sm sm:text-base font-black text-white uppercase font-heading mb-1.5 tracking-wide">
                    {item.title}
                  </h3>

                  <ul className="space-y-1">
                    {item.specs.slice(0, 2).map((spec, i) => (
                      <li key={i} className="flex items-start space-x-2 text-[11px] text-white/85">
                        <Check className="w-3.5 h-3.5 text-[#F4C542] flex-shrink-0 mt-0.5" />
                        <span className="line-clamp-1">{spec}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href={createWhatsAppUrl(WHATSAPP_INTENTS.joinNow)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center text-xs font-bold text-[#F4C542] group-hover:text-white uppercase tracking-wider transition-colors"
                >
                  <span>Experience Equipment</span>
                  <ArrowRight className="w-3.5 h-3.5 ml-1.5 transform group-hover:translate-x-1 transition-transform" />
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Note on Authenticity */}
        <div className="mt-8 p-4 rounded-xl bg-[#141414] border border-[#D4AF37]/20 flex items-center justify-between flex-wrap gap-4">
          <p className="text-xs text-[#B8B8B8]">
            <strong className="text-white">Real Equipment Assurance:</strong> All photos reflect the actual gear installed on the training floor of Royal Unisex Gym in Vedasandur.
          </p>
          <a
            href={createWhatsAppUrl(WHATSAPP_INTENTS.generalEnquiry)}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-bold text-[#F4C542] hover:underline uppercase tracking-wider"
          >
            Ask About Specific Machines →
          </a>
        </div>

      </div>
    </section>
  );
};
