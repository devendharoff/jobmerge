'use client';

import React, { useState, useEffect } from 'react';
import { 
  ArrowRight, 
  Sparkles, 
  Check, 
  Star, 
  Award, 
  Clock, 
  ChevronDown, 
  Menu, 
  X,
  Compass
} from 'lucide-react';

export default function View_life_coach_landing_page_kane() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    const linkId = 'kane-fonts';
    if (!document.getElementById(linkId)) {
      const link = document.createElement('link');
      link.id = linkId;
      link.rel = 'stylesheet';
      link.href = 'https://fonts.googleapis.com/css2?family=Caveat:wght@600;700&family=Inter+Tight:wght@400;500;600;700&family=Passion+One:wght@700;900&display=swap';
      document.head.appendChild(link);
    }
  }, []);

  const pillars = [
    {
      num: '01',
      title: 'RADICAL CLARITY',
      desc: 'Strip away external expectations to uncover what you truly want out of your business, health, and intimate relationships.'
    },
    {
      num: '02',
      title: 'MINDSET ARCHITECTURE',
      desc: 'Dismantle subconscious self-sabotage and rebuild high-leverage mental models that thrive under extreme pressure.'
    },
    {
      num: '03',
      title: 'RELENTLESS EXECUTION',
      desc: 'Eliminate hesitation. Transform vision into daily compound actions that create unstoppable professional momentum.'
    }
  ];

  return (
    <div className="min-h-screen bg-[#F6F0D5] text-[#30302D] font-['Inter_Tight',sans-serif] selection:bg-[#F0DF21] selection:text-[#30302D] antialiased">
      {/* Navigation */}
      <header className="sticky top-0 z-40 bg-[#F6F0D5]/90 backdrop-blur-md border-b border-[#605B3E]/15 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="font-['Passion_One',Impact,sans-serif] text-3xl uppercase tracking-wider text-[#30302D]">
              KANE<span className="text-[#F0DF21]">.</span>
            </span>
            <span className="hidden sm:inline-block px-2.5 py-0.5 rounded-full text-[11px] font-mono text-[#605B3E] bg-[#F0DF21]/20 border border-[#F0DF21]">
              Executive Life Strategist
            </span>
          </div>

          <nav className="hidden md:flex items-center gap-8 text-xs uppercase font-bold tracking-widest text-[#605B3E]">
            <a href="#about" className="hover:text-[#30302D] transition-colors">Philosophy</a>
            <a href="#pillars" className="hover:text-[#30302D] transition-colors">The 3 Pillars</a>
            <a href="#coaching" className="hover:text-[#30302D] transition-colors">Mentorship</a>
          </nav>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setModalOpen(true)}
              className="px-5 py-2.5 rounded-full bg-[#30302D] hover:bg-black text-[#F6F0D5] text-xs font-bold uppercase tracking-widest transition-all shadow-md active:scale-95"
            >
              Book Strategy Call
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-[#30302D]"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden pt-4 pb-2 space-y-3 border-t border-[#605B3E]/15 mt-3 text-xs uppercase font-bold tracking-widest">
            <a href="#about" onClick={() => setMobileMenuOpen(false)} className="block py-1 text-[#30302D]">Philosophy</a>
            <a href="#pillars" onClick={() => setMobileMenuOpen(false)} className="block py-1 text-[#30302D]">The 3 Pillars</a>
            <a href="#coaching" onClick={() => setMobileMenuOpen(false)} className="block py-1 text-[#30302D]">Mentorship</a>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section className="pt-16 sm:pt-24 pb-20 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <span className="font-['Caveat',cursive] text-2xl text-[#605B3E] font-bold block -mb-2">
              Stop surviving your success. Start living it.
            </span>

            <h1 className="font-['Passion_One',Impact,sans-serif] text-5xl sm:text-7xl md:text-8xl uppercase tracking-tight text-[#30302D] leading-[0.92]">
              HIGH-STAKES CLARITY FOR FOUNDERS & LEADERS.
            </h1>

            <p className="text-base sm:text-lg text-[#605B3E] max-w-xl font-normal leading-relaxed">
              You built the business. You made the money. Now you’re feeling the weight of the golden handcuffs. Coach Kane guides executives through intense psychological realignment.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-4">
              <button
                onClick={() => setModalOpen(true)}
                className="px-8 py-4 rounded-full bg-[#30302D] hover:bg-black text-white font-bold text-xs uppercase tracking-widest flex items-center gap-2 transition-all shadow-lg active:scale-95"
              >
                <span>Apply for 1-on-1 Mentorship</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 relative flex justify-center">
            <div className="relative w-full max-w-[360px] aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl bg-[#30302D] border-4 border-[#F0DF21]">
              <img
                src="https://cdn.jiro.build/Kane/All%20Images/author%2001.png"
                alt="Coach Kane"
                className="w-full h-full object-cover object-top"
              />
              <div className="absolute bottom-4 left-4 right-4 bg-[#30302D]/90 p-4 rounded-2xl backdrop-blur-sm text-white">
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#F0DF21] font-bold block mb-1">
                  EXECUTIVE LIFE STRATEGIST
                </span>
                <h3 className="font-['Passion_One',sans-serif] text-2xl uppercase tracking-wide">
                  COACH KANE
                </h3>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3 Pillars */}
      <section id="pillars" className="py-20 px-6 max-w-7xl mx-auto border-t border-[#605B3E]/15">
        <div className="max-w-2xl mb-14">
          <span className="text-xs uppercase font-bold tracking-widest text-[#605B3E] block mb-1">
            [ METHODOLOGY ]
          </span>
          <h2 className="font-['Passion_One',Impact,sans-serif] text-4xl sm:text-6xl uppercase tracking-tight text-[#30302D]">
            THE THREE PILLARS OF MASTERY
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {pillars.map((p, idx) => (
            <div 
              key={idx}
              className="p-8 rounded-3xl bg-white border border-[#605B3E]/15 shadow-sm space-y-4 hover:border-[#F0DF21] transition-all"
            >
              <span className="font-['Passion_One',sans-serif] text-4xl text-[#F0DF21] block">
                {p.num}
              </span>
              <h3 className="font-['Passion_One',sans-serif] text-2xl uppercase tracking-wide text-[#30302D]">
                {p.title}
              </h3>
              <p className="text-xs text-[#605B3E] leading-relaxed">
                {p.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer / CTA */}
      <footer className="bg-[#30302D] text-white py-20 px-6 text-center">
        <div className="max-w-3xl mx-auto space-y-6">
          <span className="font-['Caveat',cursive] text-2xl text-[#F0DF21]">
            Ready for your breakthrough?
          </span>
          <h2 className="font-['Passion_One',Impact,sans-serif] text-4xl sm:text-6xl uppercase tracking-tight">
            CLAIM YOUR 45-MINUTE BREAKTHROUGH INTENSIVE
          </h2>
          <div className="pt-4">
            <button
              onClick={() => setModalOpen(true)}
              className="px-8 py-4 rounded-full bg-[#F0DF21] text-[#30302D] font-black uppercase text-xs tracking-widest hover:bg-[#ffe838] transition-colors shadow-lg"
            >
              Book Intensive Session →
            </button>
          </div>
        </div>
      </footer>

      {/* Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
          <div className="relative w-full max-w-md p-8 rounded-3xl bg-white text-[#30302D] shadow-2xl">
            <button
              onClick={() => setModalOpen(false)}
              className="absolute top-5 right-5 text-zinc-400 hover:text-black font-bold text-lg"
            >
              ✕
            </button>
            <span className="text-xs font-bold uppercase tracking-widest text-[#605B3E] block mb-1">
              CONFIDENTIAL INTAKE
            </span>
            <h3 className="font-['Passion_One',sans-serif] text-2xl uppercase tracking-wider mb-2">
              Apply For Mentorship
            </h3>
            <form onSubmit={(e) => { e.preventDefault(); alert('Application received. Kane’s team will review your dossier.'); setModalOpen(false); }} className="space-y-4">
              <div>
                <label className="text-xs font-bold uppercase block mb-1">Your Name</label>
                <input required placeholder="Julian Ross" className="w-full px-4 py-2.5 rounded-xl border border-[#605B3E]/30 text-sm focus:outline-none focus:border-[#30302D]" />
              </div>
              <div>
                <label className="text-xs font-bold uppercase block mb-1">Your Role / Company</label>
                <input required placeholder="Managing Partner, Nexus Capital" className="w-full px-4 py-2.5 rounded-xl border border-[#605B3E]/30 text-sm focus:outline-none focus:border-[#30302D]" />
              </div>
              <button
                type="submit"
                className="w-full py-3.5 rounded-xl bg-[#30302D] text-white font-bold text-xs uppercase tracking-widest hover:bg-black transition-colors mt-2"
              >
                Submit Application →
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
