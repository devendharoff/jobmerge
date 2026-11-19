'use client';

import React, { useState, useEffect } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { HeroSection } from '@/src/components/templates/devendhar-portfolio-animated/HeroSection';
import { AboutSection } from '@/src/components/templates/devendhar-portfolio-animated/AboutSection';
import { ServicesSection } from '@/src/components/templates/devendhar-portfolio-animated/ServicesSection';
import { ProjectsSection } from '@/src/components/templates/devendhar-portfolio-animated/ProjectsSection';
import { MarqueeSection } from '@/src/components/templates/devendhar-portfolio-animated/MarqueeSection';
import { FooterSection } from '@/src/components/templates/devendhar-portfolio-animated/FooterSection';
import { ContactModal } from '@/src/components/templates/devendhar-portfolio-animated/ContactModal';

export default function View_devendhar_portfolio_animated() {
  const [isContactOpen, setIsContactOpen] = useState(false);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      smoothWheel: true,
      smoothTouch: true,
    });

    const raf = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(raf);

    return () => {
      lenis.destroy();
      gsap.ticker.remove(raf);
    };
  }, []);

  return (
    <div className="bg-[#0C0C0C] min-h-screen text-[#D7E2EA] font-sans overflow-x-clip selection:bg-[#B600A8]/30 selection:text-white">
      <HeroSection onOpenContact={() => setIsContactOpen(true)} />
      <AboutSection onOpenContact={() => setIsContactOpen(true)} />
      <ServicesSection />
      <ProjectsSection />
      <MarqueeSection />
      <FooterSection onOpenContact={() => setIsContactOpen(true)} />
      <ContactModal isOpen={isContactOpen} onClose={() => setIsContactOpen(false)} />
    </div>
  );
}
