'use client';

import React, { useState, useEffect } from 'react';
import { 
  ArrowRight, 
  Sparkles, 
  Shield, 
  Scale, 
  Award, 
  Briefcase, 
  Check, 
  Menu, 
  X,
  Phone
} from 'lucide-react';

export default function View_lawyer_portfolio_landing_page_alex() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    const linkId = 'alex-fonts';
    if (!document.getElementById(linkId)) {
      const link = document.createElement('link');
      link.id = linkId;
      link.rel = 'stylesheet';
      link.href = 'https://fonts.googleapis.com/css2?family=Antonio:wght@600;700&family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,400;1,600&family=Inter+Tight:wght@400;500;600&display=swap';
      document.head.appendChild(link);
    }
  }, []);

  const practiceAreas = [
    {
      title: 'Venture Capital & M&A',
      desc: 'Cross-border acquisitions, Series A–D financing rounds, cap table structuring, and founder equity protection.',
      cases: '$2.8B+ Deal Volume Advised'
    },
    {
      title: 'Intellectual Property Defense',
      desc: 'Patent portfolio strategy, trade secret enforcement, software licensing, and aggressive federal copyright litigation.',
      cases: '98% Favorable Resolution'
    },
    {
      title: 'Corporate Governance & SEC',
      desc: 'Board advisory, regulatory compliance, executive compensation packages, and crisis management counsel.',
      cases: 'Fortune 500 & Unicorn Roster'
    }
  ];

  return (
    <div className="min-h-screen bg-[#080808] text-[#FBFBFB] font-['Inter_Tight',sans-serif] selection:bg-[#D3AF37] selection:text-black antialiased overflow-x-hidden">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-[#080808]/90 backdrop-blur-md border-b border-white/10 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="font-['Cormorant_Garamond',serif] text-2xl font-bold tracking-wider text-white uppercase flex items-center">
              ALEXANDER<span className="text-[#D3AF37] ml-1">VANCE</span>
            </span>
            <span className="hidden sm:inline-block px-2.5 py-0.5 rounded-full text-[10px] font-mono uppercase tracking-widest bg-[#D3AF37]/15 text-[#D3AF37] border border-[#D3AF37]/30">
              Corporate & Litigation Counsel
            </span>
          </div>

          <nav className="hidden md:flex items-center gap-8 text-xs font-mono uppercase tracking-widest text-zinc-400">
            <a href="#practices" className="hover:text-[#D3AF37] transition-colors">Practice Areas</a>
            <a href="#about" className="hover:text-[#D3AF37] transition-colors">Background</a>
            <a href="#results" className="hover:text-[#D3AF37] transition-colors">Track Record</a>
          </nav>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setModalOpen(true)}
              className="px-5 py-2.5 rounded-full bg-[#D3AF37] hover:bg-[#bfa034] text-black text-xs font-bold uppercase tracking-widest font-mono transition-all shadow-md active:scale-95"
            >
              Retain Counsel
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-zinc-400 hover:text-white"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden pt-4 pb-2 space-y-3 border-t border-white/10 mt-3 text-xs font-mono uppercase tracking-widest">
            <a href="#practices" onClick={() => setMobileMenuOpen(false)} className="block py-1 text-zinc-300">Practice Areas</a>
            <a href="#about" onClick={() => setMobileMenuOpen(false)} className="block py-1 text-zinc-300">Background</a>
            <a href="#results" onClick={() => setMobileMenuOpen(false)} className="block py-1 text-zinc-300">Track Record</a>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section className="pt-20 sm:pt-32 pb-24 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#D3AF37]/10 border border-[#D3AF37]/30 text-[#D3AF37] text-xs font-mono uppercase tracking-widest">
              <Scale className="w-3.5 h-3.5" />
              <span>Senior Corporate & M&A Legal Counsel</span>
            </div>

            <h1 className="font-['Cormorant_Garamond',serif] text-5xl sm:text-7xl md:text-8xl font-bold uppercase tracking-tight text-white leading-[0.95]">
              STEADFAST DEFENSE. <br />
              <span className="text-[#D3AF37] italic">UNCOMPROMISING VICTORY.</span>
            </h1>

            <p className="text-base sm:text-lg text-zinc-300 max-w-xl font-light leading-relaxed">
              When high-stakes commercial transactions or aggressive corporate litigation threaten your enterprise, Alexander Vance delivers strategic counsel forged over two decades of courtroom dominance.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-4">
              <button
                onClick={() => setModalOpen(true)}
                className="px-8 py-4 rounded-full bg-[#D3AF37] hover:bg-[#bfa034] text-black font-bold text-xs uppercase tracking-widest font-mono flex items-center gap-2 transition-all shadow-lg active:scale-95"
              >
                <span>Schedule Confidential Briefing</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 relative flex justify-center">
            <div className="relative w-full max-w-[360px] aspect-[4/5] rounded-3xl overflow-hidden border border-[#D3AF37]/40 shadow-2xl bg-zinc-900">
              <img
                src="https://cdn.jiro.build/Alex/All%20Images/alex%20person%20img%2001.webp"
                alt="Alexander Vance Attorney"
                className="w-full h-full object-cover object-top"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80" />
              <div className="absolute bottom-6 left-6 right-6">
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#D3AF37] block mb-1">
                  MANAGING COUNSEL
                </span>
                <h3 className="font-['Cormorant_Garamond',serif] text-2xl font-bold uppercase tracking-wider text-white">
                  ALEXANDER VANCE, J.D.
                </h3>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Practice Areas */}
      <section id="practices" className="py-20 px-6 max-w-7xl mx-auto border-t border-white/10">
        <div className="mb-14">
          <span className="text-xs uppercase font-mono tracking-widest text-[#D3AF37] block mb-1">
            [ PRACTICE SCOPE ]
          </span>
          <h2 className="font-['Cormorant_Garamond',serif] text-4xl sm:text-6xl font-bold uppercase tracking-tight text-white">
            CORE LEGAL DISCIPLINES
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {practiceAreas.map((p, idx) => (
            <div 
              key={idx}
              className="p-8 rounded-3xl bg-zinc-900/60 border border-white/10 hover:border-[#D3AF37]/50 transition-all space-y-4"
            >
              <span className="text-xs font-mono text-[#D3AF37] block font-bold">0{idx + 1} //</span>
              <h3 className="font-['Cormorant_Garamond',serif] text-2xl font-bold text-white uppercase">
                {p.title}
              </h3>
              <p className="text-xs text-zinc-400 leading-relaxed font-light">
                {p.desc}
              </p>
              <div className="pt-4 border-t border-white/10 text-xs font-mono text-[#D3AF37]">
                {p.cases}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 px-6 border-t border-white/10 text-center bg-black">
        <div className="max-w-2xl mx-auto space-y-6">
          <h2 className="font-['Cormorant_Garamond',serif] text-4xl sm:text-6xl font-bold uppercase text-white">
            CONFIDENTIAL PRIVILEGED CONSULTATION
          </h2>
          <p className="text-sm text-zinc-400">
            Retain specialized legal representation for enterprise mergers, dispute resolution, or founder advisory.
          </p>
          <button
            onClick={() => setModalOpen(true)}
            className="px-8 py-3.5 rounded-full bg-[#D3AF37] text-black font-bold text-xs uppercase tracking-widest font-mono hover:bg-[#bfa034] transition-colors"
          >
            Retain Counsel →
          </button>
        </div>
      </footer>

      {/* Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in">
          <div className="relative w-full max-w-md p-8 rounded-3xl bg-[#111] border border-[#D3AF37]/40 text-white shadow-2xl">
            <button
              onClick={() => setModalOpen(false)}
              className="absolute top-5 right-5 text-zinc-400 hover:text-white font-mono text-sm"
            >
              ✕ [ESC]
            </button>
            <span className="text-xs font-mono uppercase tracking-widest text-[#D3AF37] block mb-1">
              ATTORNEY-CLIENT INTAKE
            </span>
            <h3 className="font-['Cormorant_Garamond',serif] text-2xl font-bold uppercase tracking-wider mb-2">
              Confidential Inquiry
            </h3>
            <form onSubmit={(e) => { e.preventDefault(); alert('Confidential inquiry sent to Alexander Vance’s chambers.'); setModalOpen(false); }} className="space-y-4">
              <div>
                <label className="text-[11px] font-mono uppercase text-zinc-400 block mb-1">Client Name</label>
                <input required placeholder="Thomas H. Sterling" className="w-full px-4 py-2.5 rounded-xl bg-black border border-white/20 text-xs focus:outline-none focus:border-[#D3AF37]" />
              </div>
              <div>
                <label className="text-[11px] font-mono uppercase text-zinc-400 block mb-1">Corporate Entity</label>
                <input required placeholder="Sterling Holdings LLC" className="w-full px-4 py-2.5 rounded-xl bg-black border border-white/20 text-xs focus:outline-none focus:border-[#D3AF37]" />
              </div>
              <div>
                <label className="text-[11px] font-mono uppercase text-zinc-400 block mb-1">Contact Email</label>
                <input required type="email" placeholder="thomas@sterlingholdings.com" className="w-full px-4 py-2.5 rounded-xl bg-black border border-white/20 text-xs focus:outline-none focus:border-[#D3AF37]" />
              </div>
              <button
                type="submit"
                className="w-full py-3.5 rounded-xl bg-[#D3AF37] text-black font-bold text-xs uppercase tracking-widest font-mono hover:bg-[#bfa034] transition-colors mt-2"
              >
                Submit Privileged Intake →
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
