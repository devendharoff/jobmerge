'use client';

import React from 'react';
import Navbar from '@/src/components/templates/video-portfolio/Navbar';
import HeroSection from '@/src/components/templates/video-portfolio/HeroSection';
import FeaturedWork from '@/src/components/templates/video-portfolio/FeaturedWork';
import Projects from '@/src/components/templates/video-portfolio/Projects';
import HorizontalScroll from '@/src/components/templates/video-portfolio/HorizontalScroll';
import Contact from '@/src/components/templates/video-portfolio/Contact';
import SiteFooter from '@/src/components/templates/video-portfolio/SiteFooter';
import SmoothScroll from '@/src/components/templates/video-portfolio/SmoothScroll';

export default function View_video_portfolio() {
  return (
    <SmoothScroll>
      <div className="relative min-h-screen bg-black text-white font-sans overflow-x-hidden selection:bg-yellow-500 selection:text-black">
        <Navbar />
        <HeroSection />
        <FeaturedWork />
        <Projects />
        <HorizontalScroll />
        <Contact />
        <SiteFooter />
      </div>
    </SmoothScroll>
  );
}
