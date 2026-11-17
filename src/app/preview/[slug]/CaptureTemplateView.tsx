'use client';

import React from 'react';
import HeaderHero from '@/src/components/templates/photography-portfolio-landing-page-capture/HeaderHero';
import AboutLogos from '@/src/components/templates/photography-portfolio-landing-page-capture/AboutLogos';
import SelectedWorks from '@/src/components/templates/photography-portfolio-landing-page-capture/SelectedWorks';
import Services from '@/src/components/templates/photography-portfolio-landing-page-capture/Services';
import WhyPolaroid from '@/src/components/templates/photography-portfolio-landing-page-capture/WhyPolaroid';
import FAQ from '@/src/components/templates/photography-portfolio-landing-page-capture/FAQ';
import Testimonials from '@/src/components/templates/photography-portfolio-landing-page-capture/Testimonials';
import InteractiveGrid from '@/src/components/templates/photography-portfolio-landing-page-capture/InteractiveGrid';
import ContactBooking from '@/src/components/templates/photography-portfolio-landing-page-capture/ContactBooking';
import MarqueeStatement from '@/src/components/templates/photography-portfolio-landing-page-capture/MarqueeStatement';
import Footer from '@/src/components/templates/photography-portfolio-landing-page-capture/Footer';

export default function CaptureTemplateView() {
  return (
    <main className="min-h-screen bg-white text-slate-900 selection:bg-black selection:text-white">
      <HeaderHero />
      <AboutLogos />
      <SelectedWorks />
      <Services />
      <WhyPolaroid />
      <FAQ />
      <Testimonials />
      <InteractiveGrid />
      <ContactBooking />
      <MarqueeStatement />
      <Footer />
    </main>
  );
}
