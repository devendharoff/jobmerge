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

// Lenis smooth scroll
import Lenis from 'lenis';

// GSAP + ScrollTrigger
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// AOS
import AOS from 'aos';
import 'aos/dist/aos.css';

gsap.registerPlugin(ScrollTrigger);

export default function View_devendhar_portfolio_3d() {
  useEffect(() => {
    // 1. Initialize Lenis Smooth Scrolling
    const lenis = new Lenis({
      duration: 1.2,
      smoothWheel: true,
      smoothTouch: true,
      touchMultiplier: 2,
    });
    (window as any).lenis = lenis;

    // 2. Synchronize Lenis scrolling with ScrollTrigger
    lenis.on('scroll', ScrollTrigger.update);

    const rafHandler = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(rafHandler);
    gsap.ticker.lagSmoothing(0);

    // 3. Initialize AOS (Animate on Scroll)
    AOS.init({
      duration: 800,
      once: true,
      easing: 'ease-out-cubic',
    });

    // Refresh ScrollTrigger and AOS after content renders
    setTimeout(() => {
      ScrollTrigger.refresh();
      AOS.refresh();
    }, 500);

    // Clean up
    return () => {
      lenis.destroy();
      gsap.ticker.remove(rafHandler);
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []);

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
