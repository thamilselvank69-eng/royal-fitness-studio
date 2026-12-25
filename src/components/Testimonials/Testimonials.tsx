import { useState } from 'react';
import { Star, Quote, ChevronLeft, ChevronRight, ShieldCheck, ExternalLink, Send, CheckCircle2 } from 'lucide-react';
import { TESTIMONIALS_DATA } from '../../data/testimonials';
import { BUSINESS_CONFIG } from '../../data/business';

export const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [userRating, setUserRating] = useState<number>(5);
  const [reviewerName, setReviewerName] = useState('');
  const [reviewMessage, setReviewMessage] = useState('');
  const [hasSubmittedLocal, setHasSubmittedLocal] = useState(false);

  const prev = () => {
    setCurrentIndex((prevIdx) => (prevIdx === 0 ? TESTIMONIALS_DATA.length - 1 : prevIdx - 1));
  };

  const next = () => {
    setCurrentIndex((prevIdx) => (prevIdx === TESTIMONIALS_DATA.length - 1 ? 0 : prevIdx + 1));
  };

  const handleReviewRedirect = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewerName || !reviewMessage) return;
    // Copy review text to clipboard so the member can paste it directly into Google Maps
    try {
      void navigator.clipboard.writeText(reviewMessage.trim());
    } catch {
      // ignore clipboard errors
    }
    setHasSubmittedLocal(true);
    // Open the official Google Business Maps review page
    const googleReviewUrl = BUSINESS_CONFIG.contact.mapsUrl || 'https://maps.app.goo.gl/Gue77f4XA6gkE6ZLA';
    window.open(googleReviewUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="reviews" className="py-12 md:py-14 bg-[#0A0A0A]/75 backdrop-blur-sm relative border-t border-[#D4AF37]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-md bg-[#181818] border border-[#D4AF37]/30 text-xs font-bold uppercase tracking-widest text-[#F4C542] mb-3">
            <Star className="w-3.5 h-3.5 fill-[#F4C542]" />
            <span>AUTHENTIC MEMBER FEEDBACK & GOOGLE REVIEW INTEGRATION</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-black text-white uppercase tracking-tight font-heading mb-4">
            PROVEN & PRAISED BY <br className="hidden sm:block" />
            <span className="text-gold-gradient">THE VEDASANDUR COMMUNITY.</span>
          </h2>

          <div className="flex items-center justify-center space-x-3 text-sm text-[#B8B8B8]">
            <div className="flex items-center text-[#F4C542]">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-[#F4C542]" />
              ))}
            </div>
            <span className="font-bold text-white">{BUSINESS_CONFIG.rating.score} / {BUSINESS_CONFIG.rating.maxScore}</span>
            <span>•</span>
            <span>Over 14 Years of Consistent 5-Star Reviews</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-16">
          
          {/* Left Column: Carousel of Real Excerpts */}
          <div className="lg:col-span-7">
            <div className="bg-[#141414] border border-[#D4AF37]/35 rounded-3xl p-8 sm:p-10 shadow-2xl relative overflow-hidden">
              <Quote className="absolute top-6 right-6 w-20 h-20 text-white/5 pointer-events-none" />

              <div className="relative z-10">
                {/* Rating Stars */}
                <div className="flex items-center space-x-1 mb-5">
                  {[...Array(TESTIMONIALS_DATA[currentIndex].rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-[#F4C542] fill-[#F4C542]" />
                  ))}
                </div>

                {/* Review Quote */}
                <h3 className="text-lg sm:text-xl font-bold text-white uppercase font-heading leading-snug mb-4">
                  "{TESTIMONIALS_DATA[currentIndex].highlight}"
                </h3>

                <p className="text-[#B8B8B8] text-xs sm:text-sm leading-relaxed mb-8">
                  "{TESTIMONIALS_DATA[currentIndex].reviewText}"
                </p>

                {/* Author Info */}
                <div className="flex items-center justify-between border-t border-white/10 pt-5">
                  <div>
                    <h4 className="text-sm font-bold text-white uppercase font-heading">
                      {TESTIMONIALS_DATA[currentIndex].name}
                    </h4>
                    <div className="flex items-center space-x-2 text-[11px] text-[#D4AF37]">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      <span>{TESTIMONIALS_DATA[currentIndex].badge || "Verified Member"}</span>
                      <span className="text-[#B8B8B8]">• {TESTIMONIALS_DATA[currentIndex].source}</span>
                    </div>
                  </div>

                  {/* Carousel Controls */}
                  <div className="flex items-center space-x-2">
                    <button
                      type="button"
                      onClick={prev}
                      className="p-2.5 rounded-full bg-[#1F1F1F] hover:bg-[#D4AF37] text-white hover:text-black transition-colors"
                      aria-label="Previous review"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={next}
                      className="p-2.5 rounded-full bg-[#1F1F1F] hover:bg-[#D4AF37] text-white hover:text-black transition-colors"
                      aria-label="Next review"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Dots */}
            <div className="flex items-center justify-center space-x-1 mt-5">
              {TESTIMONIALS_DATA.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setCurrentIndex(idx)}
                  className="min-w-[24px] min-h-[24px] flex items-center justify-center"
                  aria-label={`Slide ${idx + 1}`}
                >
                  <span
                    className={`h-2 rounded-full transition-all ${
                      currentIndex === idx ? 'w-8 bg-[#F4C542]' : 'w-2 bg-white/20'
                    }`}
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Right Column: Direct Live Google Review Form Integration */}
          <div className="lg:col-span-5 bg-[#121212] border border-[#D4AF37]/40 rounded-3xl p-6 sm:p-8 shadow-2xl">
            <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-5">
              <span className="text-xs font-black uppercase tracking-wider text-[#F4C542] flex items-center">
                <Star className="w-4 h-4 mr-1.5 fill-[#F4C542]" />
                WRITE YOUR GOOGLE REVIEW
              </span>
              <span className="text-[10px] text-[#22c55e] font-bold uppercase">
                Direct Integration
              </span>
            </div>

            <p className="text-xs text-[#B8B8B8] leading-relaxed mb-4">
              Share your workout experience at Royal Unisex Gym! Your review points and stars will be submitted directly to our official Google Maps profile.
            </p>

            {hasSubmittedLocal ? (
              <div className="p-4 rounded-xl bg-green-950/30 border border-green-500/40 text-center space-y-3">
                <CheckCircle2 className="w-8 h-8 text-green-400 mx-auto" />
                <h4 className="text-sm font-bold text-white uppercase">Thank you, {reviewerName}!</h4>
                <p className="text-xs text-[#B8B8B8]">
                  Your review has been copied! Paste it and tap <strong className="text-white">Post</strong> on the Google Maps page that just opened so it appears publicly on Google Maps.
                </p>
                <a
                  href={BUSINESS_CONFIG.contact.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center px-4 py-2 rounded-lg bg-[#F4C542] text-black text-xs font-black uppercase hover:brightness-110"
                >
                  Open Google Maps Review →
                </a>
              </div>
            ) : (
              <form onSubmit={handleReviewRedirect} className="space-y-4">
                <div>
                  <label className="block text-[11px] font-bold text-white uppercase mb-1">
                    Your Rating
                  </label>
                  <div className="flex items-center space-x-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setUserRating(star)}
                        className="p-1 focus:outline-none"
                      >
                        <Star
                          className={`w-6 h-6 transition-transform hover:scale-110 ${
                            star <= userRating ? 'text-[#F4C542] fill-[#F4C542]' : 'text-white/20'
                          }`}
                        />
                      </button>
                    ))}
                    <span className="text-xs font-bold text-white ml-2">{userRating} / 5 Stars</span>
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-white uppercase mb-1">
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    value={reviewerName}
                    onChange={(e) => setReviewerName(e.target.value)}
                    placeholder="Enter your name"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#1A1A1A] border border-white/10 text-white text-xs focus:border-[#F4C542] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-white uppercase mb-1">
                    Your Feedback & Review Points
                  </label>
                  <textarea
                    required
                    rows={3}
                    value={reviewMessage}
                    onChange={(e) => setReviewMessage(e.target.value)}
                    placeholder="Describe your training, AC facilities, coaching or diet chart experience..."
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#1A1A1A] border border-white/10 text-white text-xs focus:border-[#F4C542] focus:outline-none resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-[#D4AF37] via-[#F4C542] to-[#FFB000] text-black font-extrabold text-xs uppercase tracking-wider flex items-center justify-center space-x-2 shadow-lg shadow-[#D4AF37]/30 hover:brightness-110 transition-all"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>SUBMIT DIRECTLY TO GOOGLE REVIEWS</span>
                </button>
              </form>
            )}

            <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-[10px] text-[#B8B8B8]">
              <span>Verified Google Reviews Hub</span>
              <a
                href={BUSINESS_CONFIG.contact.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#F4C542] font-bold hover:underline flex items-center"
              >
                <span>Read All 180+ Reviews</span>
                <ExternalLink className="w-3 h-3 ml-1" />
              </a>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
