import React, { useState } from 'react';
import { Image as ImageIcon, ZoomIn, X, ChevronRight, ChevronLeft } from 'lucide-react';
import { GALLERY_ITEMS } from '../../data/gallery';

export const Gallery: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [activeLightboxIndex, setActiveLightboxIndex] = useState<number | null>(null);

  const categories = ['All', 'Gym Interior', 'Equipment', 'Cardio', 'Community', 'Achievements'];

  const filteredItems = activeCategory === 'All'
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter((item) => item.category === activeCategory);

  const openLightbox = (index: number) => {
    setActiveLightboxIndex(index);
  };

  const closeLightbox = () => {
    setActiveLightboxIndex(null);
  };

  const nextLightbox = () => {
    if (activeLightboxIndex !== null) {
      setActiveLightboxIndex((activeLightboxIndex + 1) % filteredItems.length);
    }
  };

  const prevLightbox = () => {
    if (activeLightboxIndex !== null) {
      setActiveLightboxIndex((activeLightboxIndex - 1 + filteredItems.length) % filteredItems.length);
    }
  };

  return (
    <section id="gallery" className="py-12 md:py-14 bg-[#070707]/75 backdrop-blur-sm relative border-t border-[#D4AF37]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-md bg-[#181818] border border-[#D4AF37]/30 text-xs font-bold uppercase tracking-widest text-[#F4C542] mb-3">
            <ImageIcon className="w-3.5 h-3.5" />
            <span>IMMERSIVE VISUALS</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-black text-white uppercase tracking-tight font-heading mb-4">
            AUTHENTIC <span className="text-gold-gradient">ATMOSPHERE.</span>
          </h2>

          <p className="text-sm sm:text-base text-[#B8B8B8] leading-relaxed">
            Every photograph is 100% genuine from Royal Unisex Gym in Vedasandur. Explore our workout floor, free weights, cardio suites, and real member achievements.
          </p>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2 mt-8">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all duration-300 ${
                  activeCategory === cat
                    ? 'bg-[#F4C542] text-black shadow-lg shadow-[#D4AF37]/25'
                    : 'bg-[#141414] text-[#B8B8B8] hover:text-white border border-white/10 hover:border-[#D4AF37]/30'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Asymmetrical Masonry Grid */}
        <div className="grid grid-cols-12 gap-4 sm:gap-6">
          {filteredItems.map((item, idx) => (
            <div
              key={item.id}
              onClick={() => openLightbox(idx)}
              className={`${item.span} relative group rounded-2xl overflow-hidden border border-white/10 hover:border-[#F4C542]/60 cursor-pointer bg-[#111111] shadow-xl transition-all duration-300`}
            >
              <div className="relative h-64 sm:h-72 md:h-80 w-full overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover object-center transform duration-700 group-hover:scale-105 filter brightness-95 group-hover:brightness-105"
                  loading="lazy"
                />

                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#070707] via-transparent to-transparent opacity-70 group-hover:opacity-90 transition-opacity" />

                {/* Category Pill */}
                <div className="absolute top-3 left-3">
                  <span className="px-2.5 py-1 rounded bg-black/75 backdrop-blur-md border border-white/10 text-[10px] font-bold uppercase tracking-widest text-[#F4C542]">
                    {item.category}
                  </span>
                </div>

                {/* Hover Zoom Icon */}
                <div className="absolute top-3 right-3 p-2 rounded-full bg-black/60 text-white/70 group-hover:text-[#F4C542] opacity-0 group-hover:opacity-100 transition-opacity">
                  <ZoomIn className="w-4 h-4" />
                </div>

                {/* Caption & Title */}
                <div className="absolute bottom-4 left-4 right-4">
                  <h3 className="text-base sm:text-lg font-black text-white uppercase font-heading group-hover:text-[#F4C542] transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs text-[#B8B8B8] mt-1 line-clamp-2">
                    {item.caption}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Lightbox Modal */}
      {activeLightboxIndex !== null && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/95 backdrop-blur-xl">
          <button
            type="button"
            onClick={closeLightbox}
            className="absolute top-6 right-6 p-2 rounded-full bg-white/10 text-white hover:text-[#F4C542] transition-colors z-50"
            aria-label="Close Lightbox"
          >
            <X className="w-6 h-6" />
          </button>

          {/* Navigation Controls */}
          <button
            type="button"
            onClick={prevLightbox}
            className="absolute left-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/10 hover:bg-[#D4AF37] text-white hover:text-black transition-colors z-50"
            aria-label="Previous image"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <button
            type="button"
            onClick={nextLightbox}
            className="absolute right-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/10 hover:bg-[#D4AF37] text-white hover:text-black transition-colors z-50"
            aria-label="Next image"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Image Display */}
          <div className="max-w-4xl w-full max-h-[85vh] flex flex-col items-center">
            <div className="relative rounded-2xl overflow-hidden border border-[#D4AF37]/40 shadow-2xl bg-black">
              <img
                src={filteredItems[activeLightboxIndex].image}
                alt={filteredItems[activeLightboxIndex].title}
                className="max-h-[70vh] w-auto max-w-full object-contain"
              />
            </div>
            
            <div className="mt-4 text-center max-w-xl">
              <span className="text-[10px] font-bold text-[#F4C542] uppercase tracking-widest">
                {filteredItems[activeLightboxIndex].category} • {activeLightboxIndex + 1} of {filteredItems.length}
              </span>
              <h4 className="text-xl font-bold text-white uppercase font-heading mt-1">
                {filteredItems[activeLightboxIndex].title}
              </h4>
              <p className="text-xs text-[#B8B8B8] mt-1">
                {filteredItems[activeLightboxIndex].caption}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
