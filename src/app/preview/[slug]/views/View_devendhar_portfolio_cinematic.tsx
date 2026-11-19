'use client';

import React, { useState, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import WelcomeScreen from '@/src/components/templates/devendhar-portfolio-cinematic/WelcomeScreen';
import FrontendDeveloperSection from '@/src/components/templates/devendhar-portfolio-cinematic/FrontendDeveloperSection';
import Showcase from '@/src/components/templates/devendhar-portfolio-cinematic/Showcase';
import SkillsSection from '@/src/components/templates/devendhar-portfolio-cinematic/SkillsSection';
import ContactSection from '@/src/components/templates/devendhar-portfolio-cinematic/ContactSection';
import { ArrowUpRight, Menu, X } from 'lucide-react';

const logos = ["DEVENDER", "FULL-STACK", "UI/UX DESIGN", "AI & AUTOMATION", "SAAS PLATFORMS", "NEXT.JS"];

export default function View_devendhar_portfolio_cinematic() {
  const [showWelcome, setShowWelcome] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [displayed, setDisplayed] = useState("");
  const [colorMode, setColorMode] = useState(0);

  const text = "DEVENDER";
  const colors = [
    "bg-gradient-to-b from-white via-gray-200 via-gray-500 to-black text-transparent bg-clip-text",
    "text-white",
    "bg-gradient-to-b from-black via-gray-500 via-gray-200 to-white text-transparent bg-clip-text",
  ];

  useEffect(() => {
    const timer = setTimeout(() => setShowWelcome(false), 3500);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    setDisplayed("");
    let i = 0;
    const interval = setInterval(() => {
      setDisplayed(text.slice(0, i + 1));
      i++;
      if (i >= text.length) clearInterval(interval);
    }, 180);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative w-full min-h-screen bg-black text-white font-sans overflow-x-hidden selection:bg-orange-500 selection:text-black">
      <AnimatePresence>
        {showWelcome && <WelcomeScreen />}
      </AnimatePresence>

      {/* Top Fixed Header */}
      <header className="fixed top-0 left-0 w-full z-40 bg-black/70 backdrop-blur-md border-b border-white/10 px-6 md:px-16 py-4 flex items-center justify-between">
        <a href="#Home" className="font-mono font-bold text-base tracking-widest text-white flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-orange-500 animate-ping" />
          <span>DEVENDER.DEV</span>
        </a>

        <nav className="hidden md:flex items-center gap-8 text-xs font-mono tracking-widest uppercase text-white/70">
          <a href="#Home" className="hover:text-orange-400 transition-colors">Home</a>
          <a href="#about" className="hover:text-orange-400 transition-colors">About</a>
          <a href="#showcase" className="hover:text-orange-400 transition-colors">Projects</a>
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
          <a href="#Home" onClick={() => setMobileMenuOpen(false)}>Home</a>
          <a href="#about" onClick={() => setMobileMenuOpen(false)}>About</a>
          <a href="#showcase" onClick={() => setMobileMenuOpen(false)}>Projects</a>
          <a href="#skills" onClick={() => setMobileMenuOpen(false)}>Skills</a>
          <a href="#contact" onClick={() => setMobileMenuOpen(false)}>Contact</a>
        </div>
      )}

      {/* Main Sections Flow */}
      <main>
        {/* Cinematic Hero Section */}
        <section
          id="Home"
          className="relative w-full h-screen min-h-[640px] overflow-hidden bg-black flex flex-col justify-between"
        >
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <img
              src="/portfolios/devendhar-portfolio-cinematic/hero-eye.png"
              alt="Hero Backdrop"
              className="h-[85%] w-[85%] object-contain object-center opacity-70"
            />
          </div>

          <div className="relative z-10 w-full h-full flex flex-col justify-between px-6 md:px-12 pt-28 pb-10">
            <h1
              onClick={() => setColorMode((prev) => (prev + 1) % colors.length)}
              className={`font-mono font-black uppercase leading-[0.85] tracking-[-0.03em] text-[18vw] md:text-[13vw] lg:text-[11rem] cursor-pointer transition-all duration-300 ${colors[colorMode]}`}
            >
              {displayed || "\u00A0"}
            </h1>

            <p className="md:absolute md:top-32 md:right-12 mt-4 md:mt-0 text-right text-2xl md:text-3xl lg:text-4xl leading-[1.1] max-w-md font-bold tracking-wide text-transparent bg-clip-text bg-[length:200%_auto] bg-gradient-to-r from-white via-white/60 to-white animate-pulse">
              Building<br />Products That<br />Solve Business<br />Problems.
            </p>

            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mt-auto">
              <p className="text-sm sm:text-base lg:text-lg leading-relaxed max-w-md font-medium tracking-wide text-white/80">
                Full-Stack Developer &amp; UI/UX Product Builder <br />
                <em className="not-italic text-white font-semibold">
                  Transforming ideas into production-ready web &amp; AI apps.
                </em>
              </p>

              <a
                href="#showcase"
                className="inline-flex items-center gap-3 border border-white/20 text-white px-6 py-3 text-xs tracking-[0.25em] uppercase font-semibold hover:bg-white hover:text-black transition-all duration-300 rounded-full"
              >
                <span>EXPLORE WORK</span>
                <ArrowUpRight size={16} />
              </a>
            </div>
          </div>
        </section>

        {/* Marquee Banner */}
        <div className="w-full py-5 bg-zinc-950 border-y border-white/10 overflow-hidden whitespace-nowrap">
          <div className="flex gap-16 animate-[marquee_20s_linear_infinite]">
            {[...logos, ...logos, ...logos].map((l, i) => (
              <span key={i} className="text-xs font-mono font-bold tracking-[0.3em] text-white/40 uppercase">
                ✦ {l}
              </span>
            ))}
          </div>
        </div>

        <section id="about">
          <FrontendDeveloperSection />
        </section>

        <section id="showcase">
          <Showcase />
        </section>

        <section id="skills">
          <SkillsSection />
        </section>

        <section id="contact">
          <ContactSection />
        </section>
      </main>

      <style jsx>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-33.333%); }
        }
      `}</style>
    </div>
  );
}
