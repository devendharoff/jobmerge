'use client';

import React, { useState, useEffect } from 'react';
import { 
  ArrowRight, 
  ArrowUpRight, 
  Check, 
  Sparkles, 
  Menu, 
  X,
  Copy,
  PenTool
} from 'lucide-react';

export default function View_copywriter_portfolio_landing_page_rodney() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    const linkId = 'rodney-fonts';
    if (!document.getElementById(linkId)) {
      const link = document.createElement('link');
      link.id = linkId;
      link.rel = 'stylesheet';
      link.href = 'https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500;600;700&family=Oswald:wght@500;600;700&display=swap';
      document.head.appendChild(link);
    }
  }, []);

  const copySamples = [
    {
      title: 'THE $12M SAAS ONBOARDING REDESIGN',
      client: 'Vortex Analytics',
      metric: '+48% Activation Rate',
      excerpt: 'Software is complex. Your copy shouldn’t be. We trimmed 400 words of onboarding jargon into 4 punchy steps that users actually finished.'
    },
    {
      title: 'D2C LUXURY WATCH EMAIL SEQUENCE',
      client: 'Helios Horology',
      metric: '$840K First-Week Revenue',
      excerpt: 'We didn’t talk about gear teeth or quartz crystals. We spoke to the man who wants an heirloom on his wrist that his son will fight over.'
    },
    {
      title: 'FINTECH LANDING PAGE REDESIGN',
      client: 'Kudo Capital',
      metric: '3.4x Demo Bookings',
      excerpt: 'Turning corporate compliance jargon into clear, unapologetic financial confidence.'
    }
  ];

  return (
    <div className="min-h-screen bg-[#161F1C] text-[#F8F8EF] font-['Inter_Tight',sans-serif] selection:bg-[#BAEB7E] selection:text-[#161F1C] antialiased">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-[#161F1C]/90 backdrop-blur-md border-b border-white/10 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="font-['Oswald',sans-serif] text-2xl uppercase tracking-wider text-white">
              RODNEY<span className="text-[#BAEB7E]">.</span>
            </span>
            <span className="hidden sm:inline-block px-2.5 py-0.5 rounded-full text-[11px] font-mono text-[#161F1C] bg-[#BAEB7E] font-bold">
              Direct-Response & Brand Copywriter
            </span>
          </div>

          <nav className="hidden md:flex items-center gap-8 text-xs uppercase font-bold tracking-widest text-[#BAEB7E]">
            <a href="#work" className="hover:text-white transition-colors">Case Studies</a>
            <a href="#about" className="hover:text-white transition-colors">Philosophy</a>
            <a href="#hire" className="hover:text-white transition-colors">Hire Me</a>
          </nav>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setModalOpen(true)}
              className="px-5 py-2.5 rounded-full bg-[#BAEB7E] hover:bg-[#a6d86a] text-[#161F1C] text-xs font-bold uppercase tracking-widest transition-all shadow-md active:scale-95"
            >
              Inquire Project
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-white"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden pt-4 pb-2 space-y-3 border-t border-white/10 mt-3 text-xs uppercase font-bold tracking-widest">
            <a href="#work" onClick={() => setMobileMenuOpen(false)} className="block py-1 text-white">Case Studies</a>
            <a href="#about" onClick={() => setMobileMenuOpen(false)} className="block py-1 text-white">Philosophy</a>
            <a href="#hire" onClick={() => setMobileMenuOpen(false)} className="block py-1 text-white">Hire Me</a>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section className="pt-20 sm:pt-32 pb-24 px-6 max-w-7xl mx-auto">
        <div className="max-w-4xl space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#BAEB7E]/10 border border-[#BAEB7E]/20 text-[#BAEB7E] text-xs font-mono uppercase tracking-widest">
            <PenTool className="w-3.5 h-3.5" />
            <span>Senior Copywriter for High-Growth Brands</span>
          </div>

          <h1 className="font-['Oswald',sans-serif] text-5xl sm:text-7xl md:text-8xl font-black uppercase tracking-tight text-white leading-[0.92]">
            WORDS THAT READ LIKE POETRY. <br />
            <span className="text-[#BAEB7E]">AND SELL LIKE HELL.</span>
          </h1>

          <p className="text-base sm:text-xl text-[#F8F8EF]/80 max-w-2xl font-light leading-relaxed pt-2">
            Most brand copy sounds like a boardroom committee threw up on a Google Doc. I write magnetic landing pages, launch emails, and sales narratives that turn passive scrollers into paying evangelists.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-4">
            <button
              onClick={() => setModalOpen(true)}
              className="px-8 py-4 rounded-full bg-[#BAEB7E] hover:bg-[#a6d86a] text-[#161F1C] font-bold text-xs uppercase tracking-widest flex items-center gap-2 transition-all shadow-lg active:scale-95"
            >
              <span>Work With Rodney</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Case Studies */}
      <section id="work" className="py-20 px-6 max-w-7xl mx-auto border-t border-white/10">
        <div className="mb-14">
          <span className="text-xs uppercase font-mono tracking-widest text-[#BAEB7E] block mb-1">
            [ VERIFIED CONVERSIONS ]
          </span>
          <h2 className="font-['Oswald',sans-serif] text-4xl sm:text-6xl font-bold uppercase tracking-tight text-white">
            SELECTED COPY CRITIQUES & WINS
          </h2>
        </div>

        <div className="space-y-6">
          {copySamples.map((sample, idx) => (
            <div 
              key={idx}
              className="p-8 sm:p-10 rounded-3xl bg-[#1d2724] border border-white/10 hover:border-[#BAEB7E]/50 transition-all flex flex-col md:flex-row md:items-center justify-between gap-6"
            >
              <div className="space-y-3 max-w-2xl">
                <span className="text-xs font-mono uppercase text-[#BAEB7E]">Client: {sample.client}</span>
                <h3 className="font-['Oswald',sans-serif] text-2xl sm:text-3xl font-bold text-white uppercase">
                  {sample.title}
                </h3>
                <p className="text-sm text-[#F8F8EF]/80 leading-relaxed font-light">
                  "{sample.excerpt}"
                </p>
              </div>

              <div className="text-right shrink-0">
                <span className="font-['Oswald',sans-serif] text-3xl sm:text-4xl font-bold text-[#BAEB7E] block">
                  {sample.metric}
                </span>
                <span className="text-xs text-zinc-400 font-mono uppercase">VERIFIED RESULT</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer id="hire" className="py-20 px-6 border-t border-white/10 text-center bg-[#111816]">
        <div className="max-w-3xl mx-auto space-y-6">
          <h2 className="font-['Oswald',sans-serif] text-4xl sm:text-6xl font-black uppercase text-white">
            READY TO SELL OUT YOUR NEXT LAUNCH?
          </h2>
          <p className="text-sm text-zinc-400 max-w-xl mx-auto">
            Book a 20-minute copy diagnostic session. We will roast your current landing page and map 3 immediate conversion unlocks.
          </p>
          <button
            onClick={() => setModalOpen(true)}
            className="px-8 py-3.5 rounded-full bg-[#BAEB7E] text-[#161F1C] font-bold text-xs uppercase tracking-widest hover:bg-[#a6d86a] transition-colors"
          >
            Claim Copy Audit →
          </button>
        </div>
      </footer>

      {/* Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in">
          <div className="relative w-full max-w-md p-8 rounded-3xl bg-[#1d2724] text-white border border-[#BAEB7E]/30 shadow-2xl">
            <button
              onClick={() => setModalOpen(false)}
              className="absolute top-5 right-5 text-zinc-400 hover:text-white font-bold text-lg"
            >
              ✕
            </button>
            <span className="text-xs font-mono uppercase tracking-widest text-[#BAEB7E] block mb-1">
              COPY INTAKE
            </span>
            <h3 className="font-['Oswald',sans-serif] text-2xl font-bold uppercase tracking-wider mb-2">
              Book Rodney
            </h3>
            <form onSubmit={(e) => { e.preventDefault(); alert('Copy inquiry received! Rodney will review your page.'); setModalOpen(false); }} className="space-y-4">
              <div>
                <label className="text-xs font-mono uppercase block mb-1">Name</label>
                <input required placeholder="Your Name" className="w-full px-4 py-2.5 rounded-xl bg-black/40 border border-white/20 text-sm focus:outline-none focus:border-[#BAEB7E]" />
              </div>
              <div>
                <label className="text-xs font-mono uppercase block mb-1">Website URL to Audit</label>
                <input required type="url" placeholder="https://yourbrand.com" className="w-full px-4 py-2.5 rounded-xl bg-black/40 border border-white/20 text-sm focus:outline-none focus:border-[#BAEB7E]" />
              </div>
              <button
                type="submit"
                className="w-full py-3.5 rounded-xl bg-[#BAEB7E] text-[#161F1C] font-bold text-xs uppercase tracking-widest hover:bg-[#a6d86a] transition-colors mt-2"
              >
                Request Copy Audit →
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
