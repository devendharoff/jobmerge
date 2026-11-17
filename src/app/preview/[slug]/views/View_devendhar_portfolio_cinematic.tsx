'use client';

import React, { useState } from 'react';
import WelcomeScreen from '@/src/components/templates/devendhar-portfolio-cinematic/WelcomeScreen';
import FrontendDeveloperSection from '@/src/components/templates/devendhar-portfolio-cinematic/FrontendDeveloperSection';
import Showcase from '@/src/components/templates/devendhar-portfolio-cinematic/Showcase';
import SkillsSection from '@/src/components/templates/devendhar-portfolio-cinematic/SkillsSection';
import ContactSection from '@/src/components/templates/devendhar-portfolio-cinematic/ContactSection';
import { ArrowUpRight, Menu, X } from 'lucide-react';

const logos = ["DEVENDER", "FULL-STACK", "UI/UX DESIGN", "AI & AUTOMATION", "SAAS PLATFORMS", "NEXT.JS"];

export default function View_devendhar_portfolio_cinematic() {
  const [showWelcome, setShowWelcome] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="relative w-full min-h-screen bg-black text-white font-sans overflow-x-hidden selection:bg-orange-500 selection:text-black">
      {showWelcome && <WelcomeScreen />}

      {/* Top Fixed Header */}
      <header className="fixed top-0 left-0 w-full z-40 bg-black/70 backdrop-blur-md border-b border-white/10 px-6 md:px-16 py-4 flex items-center justify-between">
        <a href="#frontend" className="font-mono font-bold text-base tracking-widest text-white flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-orange-500 animate-ping" />
          <span>DEVENDER.DEV</span>
        </a>

        <nav className="hidden md:flex items-center gap-8 text-xs font-mono tracking-widest uppercase text-white/70">
          <a href="#frontend" className="hover:text-orange-400 transition-colors">Hero</a>
          <a href="#showcase" className="hover:text-orange-400 transition-colors">Showcase</a>
          <a href="#skills" className="hover:text-orange-400 transition-colors">Skills</a>
          <a href="#contact" className="hover:text-orange-400 transition-colors">Contact</a>
        </nav>

        <a
          href="#contact"
          className="hidden md:inline-flex items-center gap-2 px-4 py-2 rounded-full border border-orange-500 text-orange-400 text-xs font-mono tracking-wider hover:bg-orange-500 hover:text-black transition-all"
        >
          <span>Get in Touch</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </a>

        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden text-white p-1"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </header>

      {mobileMenuOpen && (
        <div className="fixed top-16 left-0 w-full bg-black/95 border-b border-white/10 z-40 p-6 flex flex-col gap-4 font-mono text-sm uppercase">
          <a href="#frontend" onClick={() => setMobileMenuOpen(false)}>Hero</a>
          <a href="#showcase" onClick={() => setMobileMenuOpen(false)}>Showcase</a>
          <a href="#skills" onClick={() => setMobileMenuOpen(false)}>Skills</a>
          <a href="#contact" onClick={() => setMobileMenuOpen(false)}>Contact</a>
        </div>
      )}

      {/* Sections Flow */}
      <main className="pt-16">
        <FrontendDeveloperSection />

        {/* Marquee Banner */}
        <section className="w-full py-6 bg-zinc-950 border-y border-white/10 overflow-hidden whitespace-nowrap">
          <div className="flex gap-12 animate-[marquee_20s_linear_infinite]">
            {[...logos, ...logos, ...logos].map((l, i) => (
              <span key={i} className="text-xs font-mono font-bold tracking-[0.3em] text-white/50 uppercase">
                ✦ {l}
              </span>
            ))}
          </div>
        </section>

        <div id="showcase">
          <Showcase />
        </div>

        <div id="skills">
          <SkillsSection />
        </div>

        <div id="contact">
          <ContactSection />
        </div>
      </main>
    </div>
  );
}
