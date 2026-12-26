/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { MotionConfig, motion, useScroll, useSpring } from 'motion/react';
import { BrandStorySection } from './components/BrandStorySection';
import { DownloadSection } from './components/DownloadSection';
import { FaqSection } from './components/FaqSection';
import { FeaturesSection } from './components/FeaturesSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { HowItWorksSection } from './components/HowItWorksSection';
import { LegalModal } from './components/LegalModal';
import { Navbar } from './components/Navbar';
import { Preloader } from './components/Preloader';
import { ShowcaseSection } from './components/ShowcaseSection';
import { StudyOsHighlightsSection } from './components/StudyOsHighlightsSection';
import { LegalModalType } from './config/foxusContent';
import { ReleaseProvider } from './context/ReleaseContext';
import { LanguageProvider } from './i18n/LanguageContext';

function AppContent() {
  const [activeLegalModal, setActiveLegalModal] = useState<LegalModalType>(null);
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <div className="min-h-screen bg-[#07100C] text-[#F5F7F4] flex flex-col">
      <Preloader />

      {/* Subtle fixed metallic green scroll-progress hairline */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX: smoothProgress }}
        className="fixed inset-x-0 top-0 z-[60] h-[2px] origin-left bg-gradient-to-r from-[#5AD162] via-[#E9FFE6] to-[#8DEB75] shadow-[0_0_12px_rgba(141,235,117,0.65)] pointer-events-none"
      />

      <Navbar />

      <main className="flex-1">
        <HeroSection />
        <ShowcaseSection />
        <StudyOsHighlightsSection />
        <FeaturesSection />
        <HowItWorksSection />
        <BrandStorySection />
        <DownloadSection />
        <FaqSection />
      </main>

      <Footer onOpenLegalModal={(type) => setActiveLegalModal(type)} />
      <LegalModal
        activeModal={activeLegalModal}
        onClose={() => setActiveLegalModal(null)}
      />
    </div>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <LanguageProvider>
        <ReleaseProvider>
          <AppContent />
        </ReleaseProvider>
      </LanguageProvider>
    </MotionConfig>
  );
}
