// @ts-nocheck
'use client';

import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { LoadingScreen } from './components/LoadingScreen';
import { HeroSection } from './components/HeroSection';
import { SelectedWorks } from './components/SelectedWorks';
import { JournalSection } from './components/JournalSection';
import { StatsSection } from './components/StatsSection';
import { ContactFooter } from './components/ContactFooter';

export default function PortfolioCosmicPage() {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <main className="min-h-screen bg-[#0A0A0A] text-neutral-100 selection:bg-[#4E85BF] selection:text-white">
      {isLoading && <LoadingScreen onComplete={() => setIsLoading(false)} />}
      <Navbar />
      <HeroSection />
      <SelectedWorks />
      <JournalSection />
      <StatsSection />
      <ContactFooter />
    </main>
  );
}
