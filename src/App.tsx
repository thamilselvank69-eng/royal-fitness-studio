import { useState, useEffect, lazy, Suspense } from 'react';
import { Navbar } from './components/Navbar/Navbar';
import { Hero } from './components/Hero/Hero';
import { TrustProofBar } from './components/About/TrustProofBar';
import { GymStoryAndFounder } from './components/Story/GymStoryAndFounder';
import { Programs } from './components/Programs/Programs';
import { EquipmentShowcase } from './components/Equipment/EquipmentShowcase';
import { RoyalLegacyCommunity } from './components/Achievements/RoyalLegacyCommunity';
import { Testimonials } from './components/Testimonials/Testimonials';
import { Membership } from './components/Membership/Membership';
import { Contact } from './components/Contact/Contact';
import { Footer } from './components/Footer/Footer';
import { WhatsAppFloatingButton } from './components/WhatsAppButton/WhatsAppFloatingButton';
import { AmbientGoldBackground } from './components/UI/AmbientGoldBackground';
const FitTrackModal = lazy(() => import('./components/UI/FitTrackModal').then(m => ({ default: m.FitTrackModal })));
const ExerciseLibraryModal = lazy(() => import('./components/UI/ExerciseLibraryModal').then(m => ({ default: m.ExerciseLibraryModal })));
const AdminDashboardModal = lazy(() => import('./components/Platform/AdminDashboardModal').then(m => ({ default: m.AdminDashboardModal })));
const MemberPortalModal = lazy(() => import('./components/Platform/MemberPortalModal').then(m => ({ default: m.MemberPortalModal })));
const LegalPrivacyModal = lazy(() => import('./components/Platform/LegalPrivacyModal').then(m => ({ default: m.LegalPrivacyModal })));

export function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [isFitTrackOpen, setIsFitTrackOpen] = useState(false);
  const [isExercisesOpen, setIsExercisesOpen] = useState(false);
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [isMemberOpen, setIsMemberOpen] = useState(false);
  const [isLegalOpen, setIsLegalOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const sections = [
        'home',
        'proof',
        'story',
        'programs',
        'equipment',
        'legacy-community',
        'gallery',
        'reviews',
        'membership',
        'contact'
      ];
      const scrollPos = window.scrollY + 200;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="relative min-h-screen w-full max-w-[100vw] overflow-x-hidden bg-[#070707] text-white selection:bg-[#D4AF37] selection:text-black">
      {/* 0. Eye-Catching Animated Ambient Gold Particle & Constellation Background */}
      <AmbientGoldBackground />

      {/* Premium Sticky Navigation */}
      <Navbar
        activeSection={activeSection}
        onOpenFitTrack={() => setIsFitTrackOpen(true)}
        onOpenExercises={() => setIsExercisesOpen(true)}
        onOpenMemberPortal={() => setIsMemberOpen(true)}
        onOpenAdmin={() => setIsAdminOpen(true)}
      />

      {/* Main Luxury Website Flow */}
      <main className="relative z-10 w-full overflow-x-hidden">
        {/* 1. High Impact Hero with Founder, 14-Year Tagline & Floating Badges */}
        <Hero onOpenFitTrack={() => setIsFitTrackOpen(true)} />

        {/* 2. Trust Proof Bar: 2012, 14 Years, 2500 Sq Ft AC, 24/7 */}
        <TrustProofBar />

        {/* 3. The Gym Story, 2012-2016 Video Documentary & Founder D. Parthasarathy */}
        <GymStoryAndFounder />

        {/* 4. Programs: Bodybuilding, Fitness, Cardio, Gain, Loss, CrossFit */}
        <Programs />

        {/* 7. Equipment Showcase: Alpine Biomechanics, Free Weights, Cardio */}
        <EquipmentShowcase />

        {/* 8. Unified Royal Legacy & Community (Trophies + Brotherhood + Coaching Support) */}
        <RoyalLegacyCommunity />

        {/* 10. Testimonials & Direct Google Review Form Integration */}
        <Testimonials />

        {/* 11. Membership Packages (1-Month, 6-Month, 1-Year BOGO) & Women Shift */}
        <Membership />

        {/* 12. Location, Fast Google Maps & Click-to-Call */}
        <Contact />
      </main>

      {/* Luxury Full-Width Footer */}
      <Footer
        onOpenAdmin={() => setIsAdminOpen(true)}
        onOpenMemberPortal={() => setIsMemberOpen(true)}
        onOpenLegal={() => setIsLegalOpen(true)}
      />

      {/* Floating Lead Generation WhatsApp Button */}
      <WhatsAppFloatingButton />

      {/* Lazy-loaded Modals */}
      <Suspense fallback={null}>
        {isFitTrackOpen && (
          <FitTrackModal
            isOpen={isFitTrackOpen}
            onClose={() => setIsFitTrackOpen(false)}
          />
        )}

        {isExercisesOpen && (
          <ExerciseLibraryModal
            isOpen={isExercisesOpen}
            onClose={() => setIsExercisesOpen(false)}
          />
        )}

        {isAdminOpen && (
          <AdminDashboardModal
            isOpen={isAdminOpen}
            onClose={() => setIsAdminOpen(false)}
          />
        )}

        {isMemberOpen && (
          <MemberPortalModal
            isOpen={isMemberOpen}
            onClose={() => setIsMemberOpen(false)}
          />
        )}

        {isLegalOpen && (
          <LegalPrivacyModal
            isOpen={isLegalOpen}
            onClose={() => setIsLegalOpen(false)}
          />
        )}
      </Suspense>
    </div>
  );
}

export default App;
