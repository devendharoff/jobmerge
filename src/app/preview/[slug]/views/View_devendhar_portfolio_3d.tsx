'use client';

import React, { useEffect } from 'react';
import Navbar from '@/src/components/templates/devendhar-portfolio-3d/Navbar';
import Portfolio from '@/src/components/templates/devendhar-portfolio-3d/Portfolio';
import Hero from '@/src/components/templates/devendhar-portfolio-3d/Hero';
import Projects from '@/src/components/templates/devendhar-portfolio-3d/Projects';
import Services from '@/src/components/templates/devendhar-portfolio-3d/Services';
import Testimonials from '@/src/components/templates/devendhar-portfolio-3d/Testimonials';
import Contact from '@/src/components/templates/devendhar-portfolio-3d/Contact';
import Footer from '@/src/components/templates/devendhar-portfolio-3d/Footer';

export default function View_devendhar_portfolio_3d() {
  return (
    <div className="relative min-h-screen bg-zinc-950 text-white overflow-x-hidden selection:bg-cyan-500 selection:text-black">
      <Navbar />
      <div className="relative z-10 w-full bg-transparent">
        <Portfolio />
        <Hero />
        <Projects />
        <Services />
        <Testimonials />
        <Contact />
        <Footer />
      </div>
    </div>
  );
}
