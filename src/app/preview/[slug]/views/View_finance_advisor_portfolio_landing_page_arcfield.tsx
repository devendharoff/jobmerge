'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, ArrowRight, Shield, TrendingUp, PieChart, CheckCircle2, ChevronRight, Lock } from 'lucide-react';

const SERVICES = [
  {
    num: '01',
    title: 'Executive Equity & Stock Option Planning',
    desc: 'Structuring IPO lockups, 83(b) elections, ISO/NSO exercises, and concentrated stock diversification for tech founders.',
    tags: ['Tech Executives', 'Tax Optimization', '83(b) Filings']
  },
  {
    num: '02',
    title: 'Discretionary Multi-Asset Portfolio Management',
    desc: 'Direct indexing, systematic tax-loss harvesting, and institutional alternative asset allocations tailored to generational preservation.',
    tags: ['Direct Indexing', 'Alternatives', 'Fixed Income']
  },
  {
    num: '03',
    title: 'Family Office Governance & Succession',
    desc: 'Intergenerational wealth transfer, dynasty trusts, philanthropic endowments, and multi-entity cross-border governance.',
    tags: ['Dynasty Trusts', 'Philanthropy', 'Governance']
  }
];

const ADVISORS = [
  {
    name: 'Julian Arcfield, CFP®',
    role: 'Principal & Senior Wealth Strategist',
    img: 'https://cdn.jiro.build/Arcfield/image/av1.png'
  },
  {
    name: 'Dr. Clara Thorne',
    role: 'Chief Investment Officer & Quant Lead',
    img: 'https://cdn.jiro.build/Arcfield/image/av2.png'
  },
  {
    name: 'Harrison Sterling',
    role: 'Head of Tax & Estate Structuring',
    img: 'https://cdn.jiro.build/Arcfield/image/av3.png'
  }
];

export default function View_finance_advisor_portfolio_landing_page_arcfield() {
  const [activeService, setActiveService] = useState(0);

  return (
    <div className="min-h-screen bg-[#F6F4F9] text-[#1D1630] selection:bg-[#6C4DF5] selection:text-white font-sans antialiased overflow-x-hidden">
      {/* Top Navbar */}
      <header className="sticky top-0 z-50 bg-[#F6F4F9]/90 backdrop-blur-md border-b border-[#ECE7F3] px-6 sm:px-12 py-5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-[#6C4DF5] text-white flex items-center justify-center font-bold text-sm">
            A
          </div>
          <span className="font-bold text-base tracking-tight text-[#1D1630]">ARCFIELD PARTNERS</span>
        </div>
        <nav className="flex items-center gap-6 text-xs font-semibold uppercase tracking-wider text-[#4E4760]">
          <a href="#services" className="hover:text-[#6C4DF5] transition-colors">Services</a>
          <a href="#team" className="hover:text-[#6C4DF5] transition-colors">Advisors</a>
          <a href="#metrics" className="hover:text-[#6C4DF5] transition-colors">Track Record</a>
          <a
            href="#contact"
            className="px-4 py-2 rounded-full bg-[#1D1630] text-white hover:bg-[#6C4DF5] transition-colors text-xs font-bold"
          >
            Client Portal
          </a>
        </nav>
      </header>

      {/* Hero */}
      <section className="px-6 sm:px-12 pt-16 pb-24 border-b border-[#ECE7F3]">
        <div className="max-w-6xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#F3EFFB] text-[#6C4DF5] text-xs font-bold uppercase tracking-wider mb-6 border border-[#ECE7F3]">
            <Lock className="w-3.5 h-3.5" />
            <span>Fiduciary Wealth Counsel & Alternative Assets</span>
          </div>
          <h1 className="text-5xl sm:text-7xl lg:text-8xl font-bold tracking-tight leading-[0.98] mb-8 text-[#1D1630]">
            Protect what you built. <br />
            <span className="text-[#6C4DF5]">Compound what remains.</span>
          </h1>
          <p className="max-w-2xl text-lg sm:text-xl text-[#4E4760] leading-relaxed mb-12">
            Discretionary portfolio steering, equity monetization, and tax architecture for technology executives, founders, and private family offices.
          </p>

          <div id="metrics" className="grid grid-cols-2 lg:grid-cols-4 gap-6 p-8 rounded-3xl bg-white border border-[#ECE7F3] shadow-sm">
            <div>
              <span className="text-3xl sm:text-4xl font-extrabold text-[#6C4DF5] block mb-1">$140M+</span>
              <span className="text-xs uppercase font-medium text-[#4E4760]">AUM Under Discretionary Advisory</span>
            </div>
            <div>
              <span className="text-3xl sm:text-4xl font-extrabold text-[#1D1630] block mb-1">100%</span>
              <span className="text-xs uppercase font-medium text-[#4E4760]">Pure Fiduciary Fee-Only Standard</span>
            </div>
            <div>
              <span className="text-3xl sm:text-4xl font-extrabold text-[#6C4DF5] block mb-1">99.2%</span>
              <span className="text-xs uppercase font-medium text-[#4E4760]">Client Multi-Year Retention</span>
            </div>
            <div>
              <span className="text-3xl sm:text-4xl font-extrabold text-[#1D1630] block mb-1">18 Yrs</span>
              <span className="text-xs uppercase font-medium text-[#4E4760]">Average Senior Partner Experience</span>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="px-6 sm:px-12 py-20 bg-white border-b border-[#ECE7F3]">
        <div className="max-w-6xl mx-auto">
          <div className="mb-14">
            <span className="text-xs font-mono text-[#6C4DF5] uppercase tracking-widest block mb-2">(01) Core Mandates</span>
            <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-[#1D1630]">Comprehensive Wealth Architecture</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {SERVICES.map((srv) => (
              <div
                key={srv.num}
                className="p-8 rounded-2xl bg-[#F6F4F9] border border-[#ECE7F3] flex flex-col justify-between hover:border-[#6C4DF5] transition-all"
              >
                <div>
                  <span className="text-xs font-mono font-bold text-[#6C4DF5] block mb-4">{srv.num}</span>
                  <h3 className="text-2xl font-bold text-[#1D1630] mb-3 leading-snug">{srv.title}</h3>
                  <p className="text-sm text-[#4E4760] leading-relaxed mb-6 font-normal">{srv.desc}</p>
                </div>
                <div className="pt-6 border-t border-[#ECE7F3] flex flex-wrap gap-2">
                  {srv.tags.map((t) => (
                    <span key={t} className="px-2.5 py-1 rounded-full bg-white text-[#6C4DF5] text-xs font-medium border border-[#ECE7F3]">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership Team */}
      <section id="team" className="px-6 sm:px-12 py-20 border-b border-[#ECE7F3]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-xs font-mono text-[#6C4DF5] uppercase tracking-widest block mb-2">(02) Senior Partners</span>
            <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-[#1D1630]">Principals You Can Trust</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {ADVISORS.map((adv) => (
              <div key={adv.name} className="p-6 rounded-2xl bg-white border border-[#ECE7F3] shadow-sm text-center">
                <img
                  src={adv.img}
                  alt={adv.name}
                  className="w-24 h-24 rounded-full mx-auto object-cover mb-4 border-2 border-[#6C4DF5]/20"
                />
                <h4 className="text-lg font-bold text-[#1D1630]">{adv.name}</h4>
                <p className="text-xs text-[#4E4760] mt-1">{adv.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="px-6 sm:px-12 py-20 bg-[#1D1630] text-white text-center">
        <div className="max-w-4xl mx-auto">
          <span className="text-xs font-mono text-[#92F0CF] uppercase tracking-widest block mb-4">Confidential Engagement</span>
          <h2 className="text-4xl sm:text-6xl font-bold tracking-tight mb-6">
            Schedule A Private Capital Briefing
          </h2>
          <p className="text-white/70 max-w-xl mx-auto mb-10 text-base font-light">
            We operate under a strict fiduciary mandate with non-disclosure protections. Request a direct dialogue with our managing partners.
          </p>
          <a
            href="mailto:inquiries@arcfieldpartners.com"
            className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-[#6C4DF5] text-white font-bold text-sm uppercase tracking-wider hover:bg-[#6C4DF5]/90 transition-all shadow-xl"
          >
            <span>inquiries@arcfieldpartners.com</span>
            <ArrowRight className="w-4 h-4" />
          </a>
          <div className="mt-16 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between text-xs text-white/40">
            <span>© {new Date().getFullYear()} Arcfield Partners Capital Advisory LLC. Member FINRA/SIPC.</span>
            <span>Boston • San Francisco • London</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
