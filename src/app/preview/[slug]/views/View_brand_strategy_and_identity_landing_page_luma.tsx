'use client';

import React, { useState, useEffect } from 'react';
import { 
  ArrowRight, 
  ArrowUpRight, 
  Sparkles, 
  Check, 
  Globe, 
  Layers, 
  Target, 
  Award, 
  Menu, 
  X,
  Mail
} from 'lucide-react';

export default function View_brand_strategy_and_identity_landing_page_luma() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    const linkId = 'luma-fonts';
    if (!document.getElementById(linkId)) {
      const link = document.createElement('link');
      link.id = linkId;
      link.rel = 'stylesheet';
      link.href = 'https://fonts.googleapis.com/css2?family=Arimo:wght@700&family=Inter:wght@400;500;600;700&display=swap';
      document.head.appendChild(link);
    }
  }, []);

  const projects = [
    {
      title: 'AURA NUTRITION',
      category: 'Brand Strategy · Visual Identity',
      year: '2025',
      image: 'https://cdn.jiro.build/Luma%20Agency/All%20Images/work-1.webp',
      deliverables: 'Naming, Design System, Packaging, E-commerce Guidelines'
    },
    {
      title: 'NORDIC MOBILITY',
      category: 'Brand Identity · Digital Product',
      year: '2024',
      image: 'https://cdn.jiro.build/Luma%20Agency/All%20Images/work-2.webp',
      deliverables: 'Positioning, Custom Typography, Design Tokens, Marketing System'
    },
    {
      title: 'VELVET APOTHECARY',
      category: 'Luxury Packaging · Art Direction',
      year: '2024',
      image: 'https://cdn.jiro.build/Luma%20Agency/All%20Images/work-3.webp',
      deliverables: 'Bespoke Bottle Modeling, Foil-Stamp Guidelines, Editorial Campaign'
    },
    {
      title: 'KINETIC ARCHITECTURE',
      category: 'Monograph · Web Identity',
      year: '2024',
      image: 'https://cdn.jiro.build/Luma%20Agency/All%20Images/work-4.webp',
      deliverables: 'Editorial Layout, Spatial Signage, Portfolio Experience'
    }
  ];

  const services = [
    {
      num: '01',
      title: 'Strategic Brand Positioning',
      desc: 'Market differentiation, customer archetypes, category definition, and value architecture that anchors premium pricing.'
    },
    {
      num: '02',
      title: 'Comprehensive Identity Systems',
      desc: 'Bespoke logotypes, custom typography hierarchies, color theory, and responsive brand guidelines that scale gracefully.'
    },
    {
      num: '03',
      title: 'Tactile Packaging & Print',
      desc: 'Sustainable luxury packaging, structural paper specifications, foil stamp finishes, and unboxing rituals.'
    },
    {
      num: '04',
      title: 'Digital Experience & Web',
      desc: 'High-performance Next.js web flagships engineered to bring brand narratives into living interactive reality.'
    }
  ];

  return (
    <div className="min-h-screen bg-[#F7F7F5] text-[#1E1E1E] font-['Inter',system-ui,sans-serif] selection:bg-[#E8302C] selection:text-white antialiased">
      {/* Navigation */}
      <header className="sticky top-0 z-40 bg-[#F7F7F5]/90 backdrop-blur-md border-b border-[#E4E4E2] px-6 py-5">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="font-['Arimo',sans-serif] text-2xl font-black tracking-tight text-[#1E1E1E] flex items-center">
              LUMA<span className="text-[#E8302C] ml-0.5">.</span>
            </span>
            <span className="hidden sm:inline-block px-2.5 py-0.5 rounded-full text-[11px] font-mono text-[#555555] bg-black/[0.04] border border-[#E4E4E2]">
              Brand Strategy & Identity
            </span>
          </div>

          <nav className="hidden md:flex items-center gap-8 text-xs font-semibold tracking-wider uppercase text-[#555555]">
            <a href="#work" className="hover:text-[#1E1E1E] transition-colors">Case Studies</a>
            <a href="#services" className="hover:text-[#1E1E1E] transition-colors">Services</a>
            <a href="#about" className="hover:text-[#1E1E1E] transition-colors">About Studio</a>
            <a href="#contact" className="hover:text-[#1E1E1E] transition-colors">Inquiries</a>
          </nav>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setModalOpen(true)}
              className="px-5 py-2.5 rounded-full bg-[#1E1E1E] hover:bg-[#E8302C] text-white text-xs font-bold uppercase tracking-wider transition-colors shadow-sm active:scale-95"
            >
              Start A Project
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-[#1E1E1E]"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden pt-4 pb-2 space-y-3 border-t border-[#E4E4E2] mt-3 text-xs uppercase font-bold tracking-wider">
            <a href="#work" onClick={() => setMobileMenuOpen(false)} className="block py-1 text-[#1E1E1E]">Case Studies</a>
            <a href="#services" onClick={() => setMobileMenuOpen(false)} className="block py-1 text-[#1E1E1E]">Services</a>
            <a href="#about" onClick={() => setMobileMenuOpen(false)} className="block py-1 text-[#1E1E1E]">About Studio</a>
            <a href="#contact" onClick={() => setMobileMenuOpen(false)} className="block py-1 text-[#1E1E1E]">Inquiries</a>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section className="pt-16 sm:pt-28 pb-20 px-6 max-w-7xl mx-auto">
        <div className="max-w-4xl space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E8302C]/10 text-[#E8302C] text-xs font-bold uppercase tracking-wider">
            <span>Independent Strategic Design Practice</span>
          </div>

          <h1 className="text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-[#1E1E1E] leading-[1.05]">
            We shape enduring brand identities for companies{' '}
            <span className="text-[#E8302C] italic font-serif">shaping the future.</span>
          </h1>

          <p className="text-lg sm:text-xl text-[#555555] max-w-2xl font-normal leading-relaxed pt-2">
            Luma is an international brand studio headquartered in Zurich & London. We partner with ambitious founders to build strategic clarity, iconic design systems, and category leadership.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-4">
            <button
              onClick={() => setModalOpen(true)}
              className="px-7 py-3.5 rounded-full bg-[#1E1E1E] hover:bg-[#E8302C] text-white font-bold text-xs uppercase tracking-wider flex items-center gap-2 transition-all shadow-md active:scale-95"
            >
              <span>Commission The Studio</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <a
              href="#work"
              className="px-6 py-3.5 rounded-full border border-[#1E1E1E]/20 text-[#1E1E1E] hover:border-[#1E1E1E] font-bold text-xs uppercase tracking-wider transition-colors"
            >
              Browse 2024–2025 Archives
            </a>
          </div>
        </div>
      </section>

      {/* Featured Works Showcase */}
      <section id="work" className="py-20 px-6 max-w-7xl mx-auto border-t border-[#E4E4E2]">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-14">
          <div>
            <span className="text-xs uppercase font-bold tracking-widest text-[#E8302C] block mb-1">
              [ SELECTED WORK ]
            </span>
            <h2 className="text-3xl sm:text-5xl font-bold text-[#1E1E1E] tracking-tight">
              Recent Case Studies
            </h2>
          </div>
          <span className="text-xs font-mono text-[#555555]">
            4 OF 28 COMMISSIONS
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {projects.map((p, idx) => (
            <div 
              key={idx}
              className="group flex flex-col justify-between space-y-5"
            >
              <div className="relative aspect-[16/11] rounded-2xl overflow-hidden bg-zinc-200 border border-[#E4E4E2]">
                <img
                  src={p.image}
                  alt={p.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-white/90 text-[#1E1E1E] text-xs font-mono font-bold shadow-sm backdrop-blur-sm">
                  {p.year}
                </div>
              </div>

              <div>
                <span className="text-xs font-mono uppercase text-[#E8302C] font-semibold block mb-1">
                  {p.category}
                </span>
                <h3 className="text-2xl font-bold text-[#1E1E1E] group-hover:text-[#E8302C] transition-colors flex items-center justify-between">
                  <span>{p.title}</span>
                  <ArrowUpRight className="w-5 h-5 text-[#555555] group-hover:text-[#E8302C] group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </h3>
                <p className="text-xs text-[#555555] mt-1">
                  Deliverables: {p.deliverables}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 px-6 bg-white border-y border-[#E4E4E2]">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-2xl mb-16">
            <span className="text-xs uppercase font-bold tracking-widest text-[#E8302C] block mb-1">
              [ CAPABILITIES ]
            </span>
            <h2 className="text-3xl sm:text-5xl font-bold text-[#1E1E1E] tracking-tight">
              Strategic & Creative Scope
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((s, idx) => (
              <div 
                key={idx}
                className="p-8 rounded-2xl bg-[#F7F7F5] border border-[#E4E4E2] flex flex-col justify-between space-y-6 hover:border-[#1E1E1E]/40 transition-colors"
              >
                <div>
                  <span className="text-xs font-mono text-[#E8302C] block mb-3">{s.num} //</span>
                  <h3 className="text-lg font-bold text-[#1E1E1E] mb-2">{s.title}</h3>
                  <p className="text-xs text-[#555555] leading-relaxed font-normal">{s.desc}</p>
                </div>
                <div className="pt-4 border-t border-[#E4E4E2] text-[10px] font-mono text-[#555555] uppercase">
                  ENTERPRISE IDENTITY SYSTEM
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Studio Philosophy */}
      <section id="about" className="py-24 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <span className="text-xs uppercase font-bold tracking-widest text-[#E8302C] block">
              [ PHILOSOPHY ]
            </span>
            <h2 className="text-3xl sm:text-5xl font-bold text-[#1E1E1E] tracking-tight">
              Design is a business weapon, not an ornament.
            </h2>
            <p className="text-base text-[#555555] leading-relaxed">
              In a crowded market, aesthetic mediocrity is the most expensive mistake a company can make. We strip away superficial trends to uncover the core commercial truth of your enterprise, translating it into visual identities that command premium respect.
            </p>
            <div className="grid grid-cols-2 gap-6 pt-4 border-t border-[#E4E4E2]">
              <div>
                <strong className="block text-3xl font-bold text-[#1E1E1E]">14+</strong>
                <span className="text-xs text-[#555555]">Years Studio Practice</span>
              </div>
              <div>
                <strong className="block text-3xl font-bold text-[#1E1E1E]">$2.4B+</strong>
                <span className="text-xs text-[#555555]">Client Enterprise Value</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 p-8 sm:p-12 rounded-3xl bg-[#1E1E1E] text-white space-y-6">
            <span className="text-xs font-mono uppercase text-[#E8302C]">Luma Commitment</span>
            <h3 className="text-2xl sm:text-3xl font-bold leading-snug">
              "We take on only 8 partner engagements each year to ensure uncompromising partner-level immersion."
            </h3>
            <p className="text-xs text-[#A3A3A3] leading-relaxed">
              Every deliverable is crafted directly by our founding partners. No delegation to juniors, no generic templates.
            </p>
          </div>
        </div>
      </section>

      {/* Contact / Inquiries */}
      <section id="contact" className="py-20 px-6 bg-[#1E1E1E] text-white text-center">
        <div className="max-w-3xl mx-auto space-y-6">
          <span className="text-xs font-mono uppercase tracking-widest text-[#E8302C]">
            COMMISSION INQUIRIES
          </span>
          <h2 className="text-4xl sm:text-6xl font-bold tracking-tight">
            Have a project in mind? Let's converse.
          </h2>
          <p className="text-sm text-[#A3A3A3] max-w-xl mx-auto">
            We are currently scheduling exploratory partner calls for Q1 & Q2 brand identity engagements.
          </p>
          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={() => setModalOpen(true)}
              className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-[#E8302C] hover:bg-[#ff3b37] text-white font-bold text-xs uppercase tracking-wider transition-colors shadow-lg"
            >
              Schedule Studio Consultation
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-10 px-6 border-t border-[#E4E4E2] text-xs text-[#555555] max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>© 2026 Luma Strategic Brand Practice. Zurich & London. All rights reserved.</div>
        <div className="flex items-center gap-6">
          <a href="#work" className="hover:text-[#1E1E1E]">Work</a>
          <a href="#services" className="hover:text-[#1E1E1E]">Services</a>
          <a href="#contact" className="hover:text-[#1E1E1E]">Contact</a>
        </div>
      </footer>

      {/* Project Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
          <div className="relative w-full max-w-md p-8 rounded-3xl bg-white text-[#1E1E1E] shadow-2xl">
            <button
              onClick={() => setModalOpen(false)}
              className="absolute top-5 right-5 text-zinc-400 hover:text-black font-bold text-lg"
            >
              ✕
            </button>
            <span className="text-xs font-bold uppercase tracking-widest text-[#E8302C] block mb-1">
              STUDIO ENGAGEMENT
            </span>
            <h3 className="text-2xl font-bold tracking-tight mb-2">
              Initiate Project Brief
            </h3>
            <p className="text-xs text-[#555555] mb-6">
              Share details regarding your brand, timeline, and scope.
            </p>
            <form onSubmit={(e) => { e.preventDefault(); alert('Inquiry received. A founding partner will reach out within 24 hours.'); setModalOpen(false); }} className="space-y-4">
              <div>
                <label className="text-xs font-bold uppercase block mb-1">Your Name</label>
                <input required placeholder="Evelyn Cross" className="w-full px-4 py-2.5 rounded-xl border border-[#E4E4E2] text-sm focus:outline-none focus:border-[#E8302C]" />
              </div>
              <div>
                <label className="text-xs font-bold uppercase block mb-1">Company / Brand</label>
                <input required placeholder="Aura Nutrition" className="w-full px-4 py-2.5 rounded-xl border border-[#E4E4E2] text-sm focus:outline-none focus:border-[#E8302C]" />
              </div>
              <div>
                <label className="text-xs font-bold uppercase block mb-1">Work Email</label>
                <input type="email" required placeholder="evelyn@auranutrition.com" className="w-full px-4 py-2.5 rounded-xl border border-[#E4E4E2] text-sm focus:outline-none focus:border-[#E8302C]" />
              </div>
              <button
                type="submit"
                className="w-full py-3.5 rounded-xl bg-[#1E1E1E] text-white font-bold text-xs uppercase tracking-wider hover:bg-[#E8302C] transition-colors mt-2"
              >
                Send Studio Inquiry →
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
