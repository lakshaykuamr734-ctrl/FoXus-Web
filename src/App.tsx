/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { BrandStorySection } from './components/BrandStorySection';
import { DownloadSection } from './components/DownloadSection';
import { FaqSection } from './components/FaqSection';
import { FeaturesSection } from './components/FeaturesSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { HowItWorksSection } from './components/HowItWorksSection';
import { LegalModal } from './components/LegalModal';
import { Navbar } from './components/Navbar';
import { ShowcaseSection } from './components/ShowcaseSection';
import { LegalModalType } from './config/foxusContent';

export default function App() {
  const [activeLegalModal, setActiveLegalModal] = useState<LegalModalType>(null);

  return (
    <div className="min-h-screen bg-[#07100C] text-[#F5F7F4] flex flex-col">
      <Navbar />

      <main className="flex-1">
        <HeroSection />
        <ShowcaseSection />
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
