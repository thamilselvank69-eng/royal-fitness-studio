import { Star, Calendar, Wind, Clock } from 'lucide-react';

export const TrustProofBar = () => {
  const proofs = [
    {
      icon: <Star className="w-6 h-6 text-[#F4C542] fill-[#F4C542]" />,
      value: "4.6 / 5.0 RATING",
      label: "GOOGLE VERIFIED",
      sublabel: "180+ Real Member Reviews",
    },
    {
      icon: <Calendar className="w-6 h-6 text-[#F4C542]" />,
      value: "ESTABLISHED 2012",
      label: "14 YEARS EXPERIENCE",
      sublabel: "By D. Parthasarathy",
    },
    {
      icon: <Wind className="w-6 h-6 text-[#F4C542]" />,
      value: "2,500 SQ FT AC",
      label: "CENTRAL COOLING",
      sublabel: "Alpine Biomechanics",
    },
    {
      icon: <Clock className="w-6 h-6 text-[#F4C542]" />,
      value: "OPEN 24/7",
      label: "ROUND THE CLOCK",
      sublabel: "Women Batch: 10AM – 4PM",
    },
  ];

  return (
    <section id="proof" className="relative z-20 bg-[#111111]/70 backdrop-blur-md border-y border-[#D4AF37]/25 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 divide-y sm:divide-y-0 sm:divide-x divide-white/10">
          {proofs.map((item, index) => (
            <div
              key={index}
              className={`flex items-center space-x-4 ${index !== 0 ? 'pt-5 sm:pt-0 sm:pl-6 lg:pl-8' : ''
                }`}
            >
              <div className="flex-shrink-0 p-3 rounded-xl bg-[#181818] border border-[#D4AF37]/30 shadow-md">
                {item.icon}
              </div>
              <div>
                <p className="text-lg lg:text-xl font-black text-white tracking-tight uppercase font-heading">
                  {item.value}
                </p>
                <p className="text-xs font-bold text-[#F4C542] tracking-wider uppercase">
                  {item.label}
                </p>
                <p className="text-[11px] text-[#B8B8B8] mt-0.5">
                  {item.sublabel}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
