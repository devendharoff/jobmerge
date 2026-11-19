'use client';

import React, { useState, useEffect } from 'react';
import { 
  ArrowRight, 
  Sparkles, 
  Check, 
  Activity, 
  Heart, 
  ShieldCheck, 
  Clock, 
  ChevronDown, 
  Menu, 
  X,
  Dna
} from 'lucide-react';

export default function View_longevity_wellness_landing_page_olea() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [activeFaq, setActiveFaq] = useState<number | null>(0);

  useEffect(() => {
    const linkId = 'olea-fonts';
    if (!document.getElementById(linkId)) {
      const link = document.createElement('link');
      link.id = linkId;
      link.rel = 'stylesheet';
      link.href = 'https://fonts.googleapis.com/css2?family=Hanken+Grotesk:wght@300;400;500;600;700&display=swap';
      document.head.appendChild(link);
    }
  }, []);

  const programs = [
    {
      title: 'Cellular Epigenetic Audit',
      desc: '120+ deep blood biomarkers, telomere length assessment, and DNA methylation biological age analysis.',
      tag: 'Diagnostics',
      image: 'https://cdn.jiro.build/Olea/All%20Images/metabolic.jpg'
    },
    {
      title: 'Metabolic Optimization',
      desc: 'Precision continuous glucose tracking, mitochondrial density protocols, and targeted peptide nutrition.',
      tag: 'Metabolism',
      image: 'https://cdn.jiro.build/Olea/All%20Images/bowl.jpg'
    },
    {
      title: 'Longevity Physician Care',
      desc: '1-on-1 ongoing stewardship with world-class longevity MDs to proactively intercept cardiovascular and neuro decline.',
      tag: 'Clinical Care',
      image: 'https://cdn.jiro.build/Olea/All%20Images/specialist.jpg'
    }
  ];

  return (
    <div className="min-h-screen bg-[#F3F2EE] text-[#1C1F1A] font-['Hanken_Grotesk',sans-serif] selection:bg-[#CEE29B] selection:text-[#1C1F1A] antialiased">
      {/* Top Header */}
      <header className="sticky top-0 z-40 bg-[#F3F2EE]/90 backdrop-blur-md border-b border-[#E3E2DD] px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-2xl font-bold tracking-tight text-[#1C1F1A] flex items-center">
              OLEA<span className="text-[#F2A33A] ml-0.5">·</span>
            </span>
            <span className="hidden sm:inline-block px-2.5 py-0.5 rounded-full text-[11px] font-mono text-[#2D3B2E] bg-[#CEE29B]/30 border border-[#CEE29B]">
              Longevity & Preventative Health
            </span>
          </div>

          <nav className="hidden md:flex items-center gap-8 text-xs uppercase font-medium tracking-wider text-[#6B6E68]">
            <a href="#about" className="hover:text-[#1C1F1A] transition-colors">Philosophy</a>
            <a href="#programs" className="hover:text-[#1C1F1A] transition-colors">Protocols</a>
            <a href="#clinical" className="hover:text-[#1C1F1A] transition-colors">Physicians</a>
            <a href="#membership" className="hover:text-[#1C1F1A] transition-colors">Membership</a>
          </nav>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setModalOpen(true)}
              className="px-5 py-2.5 rounded-full bg-[#1C1F1A] hover:bg-[#2D3B2E] text-white text-xs font-semibold uppercase tracking-wider transition-colors shadow-sm active:scale-95"
            >
              Book Diagnostic Intake
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-[#1C1F1A]"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden pt-4 pb-2 space-y-3 border-t border-[#E3E2DD] mt-3 text-xs uppercase font-semibold tracking-wider">
            <a href="#about" onClick={() => setMobileMenuOpen(false)} className="block py-1 text-[#1C1F1A]">Philosophy</a>
            <a href="#programs" onClick={() => setMobileMenuOpen(false)} className="block py-1 text-[#1C1F1A]">Protocols</a>
            <a href="#clinical" onClick={() => setMobileMenuOpen(false)} className="block py-1 text-[#1C1F1A]">Physicians</a>
            <a href="#membership" onClick={() => setMobileMenuOpen(false)} className="block py-1 text-[#1C1F1A]">Membership</a>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section className="pt-16 sm:pt-24 pb-20 px-6 max-w-7xl mx-auto">
        <div className="max-w-4xl space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#CEE29B]/40 text-[#2D3B2E] text-xs font-semibold uppercase tracking-wider">
            <Dna className="w-3.5 h-3.5" />
            <span>Precision Longevity Medicine</span>
          </div>

          <h1 className="text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-[#1C1F1A] leading-[1.08]">
            Live better for longer through{' '}
            <span className="text-[#2D3B2E] italic font-serif">proactive cellular medicine.</span>
          </h1>

          <p className="text-lg sm:text-xl text-[#6B6E68] max-w-2xl font-normal leading-relaxed pt-2">
            Modern healthcare waits for disease to arrive before acting. Olea analyzes deep epigenetic biomarkers to optimize healthspan decades before symptoms appear.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-4">
            <button
              onClick={() => setModalOpen(true)}
              className="px-7 py-3.5 rounded-full bg-[#1C1F1A] hover:bg-[#2D3B2E] text-white font-semibold text-xs uppercase tracking-wider flex items-center gap-2 transition-all shadow-md active:scale-95"
            >
              <span>Explore Membership</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <a
              href="#programs"
              className="px-6 py-3.5 rounded-full border border-[#1C1F1A]/20 text-[#1C1F1A] hover:border-[#1C1F1A] font-semibold text-xs uppercase tracking-wider transition-colors"
            >
              View Clinical Protocols
            </a>
          </div>
        </div>
      </section>

      {/* Program Cards */}
      <section id="programs" className="py-20 px-6 max-w-7xl mx-auto border-t border-[#E3E2DD]">
        <div className="mb-14">
          <span className="text-xs uppercase font-bold tracking-widest text-[#F2A33A] block mb-1">
            [ CLINICAL PROTOCOLS ]
          </span>
          <h2 className="text-3xl sm:text-5xl font-bold text-[#1C1F1A] tracking-tight">
            Comprehensive Biomarker Optimization
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {programs.map((p, idx) => (
            <div 
              key={idx}
              className="group bg-white rounded-3xl overflow-hidden border border-[#E3E2DD] shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col justify-between"
            >
              <div className="relative aspect-[4/3] bg-zinc-200 overflow-hidden">
                <img
                  src={p.image}
                  alt={p.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-[#1C1F1A]/80 text-white text-[11px] font-medium backdrop-blur-sm">
                  {p.tag}
                </div>
              </div>

              <div className="p-8 space-y-4">
                <h3 className="text-2xl font-bold text-[#1C1F1A]">{p.title}</h3>
                <p className="text-xs text-[#6B6E68] leading-relaxed font-normal">{p.desc}</p>
                <div className="pt-4 border-t border-[#E3E2DD] flex items-center justify-between text-xs font-semibold text-[#2D3B2E]">
                  <span>Protocol Details</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer / CTA */}
      <footer className="bg-[#1C1F1A] text-white py-20 px-6">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <span className="text-xs uppercase font-mono tracking-widest text-[#CEE29B]">
            HEALTHSPAN EXTENSION
          </span>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight">
            Invest in your biological future today.
          </h2>
          <p className="text-sm text-[#E3E2DD]/70 max-w-xl mx-auto">
            Book an initial diagnostic intake with an Olea physician to map your personalized longevity blueprint.
          </p>
          <div className="pt-4">
            <button
              onClick={() => setModalOpen(true)}
              className="px-8 py-3.5 rounded-full bg-[#CEE29B] text-[#1C1F1A] font-bold text-xs uppercase tracking-wider hover:bg-[#b8d47b] transition-colors shadow-lg"
            >
              Begin Clinical Intake
            </button>
          </div>
        </div>
      </footer>

      {/* Intake Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
          <div className="relative w-full max-w-md p-8 rounded-3xl bg-white text-[#1C1F1A] shadow-2xl">
            <button
              onClick={() => setModalOpen(false)}
              className="absolute top-5 right-5 text-zinc-400 hover:text-black font-bold text-lg"
            >
              ✕
            </button>
            <span className="text-xs font-bold uppercase tracking-widest text-[#F2A33A] block mb-1">
              CLINICAL INTAKE
            </span>
            <h3 className="text-2xl font-bold tracking-tight mb-2">
              Book Longevity Intake
            </h3>
            <p className="text-xs text-[#6B6E68] mb-6">
              Our clinical care coordinators will match you with a dedicated longevity physician.
            </p>
            <form onSubmit={(e) => { e.preventDefault(); alert('Intake scheduled! An Olea coordinator will contact you.'); setModalOpen(false); }} className="space-y-4">
              <div>
                <label className="text-xs font-semibold block mb-1">Full Name</label>
                <input required placeholder="Dr. Julian Vance" className="w-full px-4 py-2.5 rounded-xl border border-[#E3E2DD] text-sm focus:outline-none focus:border-[#1C1F1A]" />
              </div>
              <div>
                <label className="text-xs font-semibold block mb-1">Contact Email</label>
                <input type="email" required placeholder="julian@vance.com" className="w-full px-4 py-2.5 rounded-xl border border-[#E3E2DD] text-sm focus:outline-none focus:border-[#1C1F1A]" />
              </div>
              <button
                type="submit"
                className="w-full py-3.5 rounded-xl bg-[#1C1F1A] text-white font-bold text-xs uppercase tracking-wider hover:bg-[#2D3B2E] transition-colors mt-2"
              >
                Schedule Diagnostic →
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
