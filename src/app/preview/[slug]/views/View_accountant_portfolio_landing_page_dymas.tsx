'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Plus, Minus, Check, ArrowRight, ShieldCheck, DollarSign, TrendingUp, Calculator } from 'lucide-react';

const STATS = [
  { value: '290+', label: 'Businesses & Executives Served' },
  { value: '15+', label: 'Years Chartered Accounting Exp.' },
  { value: '98%', label: 'Audit Clear & Client Retention' },
  { value: '$25M+', label: 'Verified Tax Savings Achieved' }
];

const SERVICES = [
  {
    code: '01',
    title: 'Corporate Tax Strategy & Defense',
    description: 'Proactive tax structuring, R&D credit optimization, and audit-proof corporate filing designed to retain maximum capital.',
    deliverables: ['Year-Round Tax Modeling', 'Entity Structuring & Filings', 'Direct IRS / Revenue Representation']
  },
  {
    code: '02',
    title: 'Fractional CFO & Capital Advisory',
    description: 'High-level financial steering, cash burn analysis, unit economics optimization, and runway forecasting for growth companies.',
    deliverables: ['Monthly Board Financial Packets', 'Investor Reporting & Valuation', 'Cash Flow & Scenario Models']
  },
  {
    code: '03',
    title: 'Automated Accounting & Multi-Currency',
    description: 'Modern reconciliation engines with real-time analytics dashboards replacing slow end-of-month manual spreadsheets.',
    deliverables: ['Real-Time P&L & Balance Sheets', 'Automated AP/AR Workflows', 'Cross-Border VAT/GST Compliance']
  }
];

const PLANS = [
  {
    name: 'Strategic Tax Sprint',
    period: 'One-Time Audit & Strategy',
    price: '$500',
    description: 'Comprehensive audit of your prior 2 years filings to identify missed deductions and establish proactive tax models.',
    features: ['Historical filing inspection', 'Entity categorization review', '3-year deduction roadmap', '30-minute executive briefing']
  },
  {
    name: 'Active Fractional CFO',
    period: 'Monthly Retainer',
    price: '$1,800',
    popular: true,
    description: 'End-to-end accounting command for fast-growing startups and agencies needing strategic financial clarity.',
    features: ['Weekly reconciliation & review', 'Monthly board-ready financials', 'Full tax preparation & filing', 'Unlimited Slack & phone access', 'Dedicated CPA team']
  },
  {
    name: 'Enterprise Scale',
    period: 'Custom Corporate Advisory',
    price: '$4,200',
    description: 'For multi-entity groups and international commerce brands requiring complex audit management and corporate governance.',
    features: ['Multi-jurisdiction tax planning', 'M&A and due-diligence support', 'Daily automated reporting', 'Custom financial software stack', 'Executive CFO representation']
  }
];

export default function View_accountant_portfolio_landing_page_dymas() {
  const [selectedPlan, setSelectedPlan] = useState(1);
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-[#F6F6F6] text-[#080424] selection:bg-[#1202E7] selection:text-white font-sans antialiased overflow-x-hidden">
      {/* Navbar */}
      <header className="sticky top-0 z-50 bg-[#F6F6F6]/90 backdrop-blur-md border-b border-[#080424]/10 px-6 sm:px-12 py-5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-[#1202E7] text-white flex items-center justify-center font-black text-lg">
            D
          </div>
          <div>
            <span className="font-bold text-sm tracking-tight block">DYMAS ADVISORY</span>
            <span className="text-[11px] text-[#080424]/60 font-mono">Certified Public Accountant</span>
          </div>
        </div>
        <nav className="flex items-center gap-6 text-xs font-semibold tracking-wider uppercase text-[#080424]/70">
          <a href="#stats" className="hover:text-[#1202E7] transition-colors">Performance</a>
          <a href="#services" className="hover:text-[#1202E7] transition-colors">Services</a>
          <a href="#pricing" className="hover:text-[#1202E7] transition-colors">Pricing</a>
          <a
            href="#contact"
            className="px-4 py-2 rounded-lg bg-[#1202E7] text-white hover:bg-[#1202E7]/90 transition-all font-bold"
          >
            Book Free Audit
          </a>
        </nav>
      </header>

      {/* Hero */}
      <section className="px-6 sm:px-12 pt-16 pb-20 border-b border-[#080424]/10">
        <div className="max-w-6xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#1202E7]/10 text-[#1202E7] text-xs font-bold uppercase tracking-wider mb-6">
            <ShieldCheck className="w-4 h-4" />
            <span>Chartered CPA & Strategic Wealth Counsel</span>
          </div>
          <h1 className="text-5xl sm:text-7xl lg:text-8xl font-black uppercase tracking-tight leading-[0.95] mb-8 text-[#080424]">
            Clear numbers. <br />
            <span className="text-[#1202E7]">Smarter decisions.</span> <br />
            Built for growth.
          </h1>
          <p className="max-w-2xl text-lg sm:text-xl text-[#080424]/70 leading-relaxed font-normal mb-12">
            Eliminating tax bleed, streamlining global finances, and equipping ambitious founders with rigorous balance-sheet certainty.
          </p>

          {/* Stats Bar */}
          <div id="stats" className="grid grid-cols-2 lg:grid-cols-4 gap-6 pt-10 border-t border-[#080424]/15">
            {STATS.map((stat) => (
              <div key={stat.label} className="p-6 rounded-2xl bg-white border border-[#080424]/10 shadow-sm">
                <span className="text-4xl sm:text-5xl font-black text-[#1202E7] block tracking-tight mb-2">
                  {stat.value}
                </span>
                <span className="text-xs font-medium text-[#080424]/70 uppercase tracking-wide leading-relaxed block">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="px-6 sm:px-12 py-20 bg-white border-b border-[#080424]/10">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
            <div>
              <span className="text-xs font-mono text-[#1202E7] uppercase tracking-widest block mb-2">(01) Core Competencies</span>
              <h2 className="text-4xl sm:text-5xl font-black uppercase tracking-tight">Institutional Financial Rigor</h2>
            </div>
            <p className="text-sm text-[#080424]/60 max-w-sm mt-4 md:mt-0">
              Transforming accounting from a compliance chore into an aggressive competitive advantage.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {SERVICES.map((srv) => (
              <div
                key={srv.code}
                className="p-8 rounded-2xl bg-[#F6F6F6] border border-[#080424]/10 flex flex-col justify-between hover:border-[#1202E7] transition-all group"
              >
                <div>
                  <span className="text-xs font-mono font-bold text-[#1202E7] block mb-4">{srv.code}</span>
                  <h3 className="text-2xl font-bold mb-3 tracking-tight group-hover:text-[#1202E7] transition-colors">
                    {srv.title}
                  </h3>
                  <p className="text-sm text-[#080424]/70 leading-relaxed mb-6 font-normal">
                    {srv.description}
                  </p>
                </div>
                <div className="pt-6 border-t border-[#080424]/10 space-y-2.5">
                  {srv.deliverables.map((del) => (
                    <div key={del} className="flex items-center gap-2 text-xs font-medium text-[#080424]/80">
                      <Check className="w-3.5 h-3.5 text-[#1202E7] shrink-0" />
                      <span>{del}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Plans */}
      <section id="pricing" className="px-6 sm:px-12 py-20 bg-[#F6F6F6] border-b border-[#080424]/10">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-xs font-mono text-[#1202E7] uppercase tracking-widest block mb-2">(02) Transparent Engagements</span>
            <h2 className="text-4xl sm:text-5xl font-black uppercase tracking-tight">Fixed-Price CPA Packages</h2>
            <p className="text-sm text-[#080424]/60 mt-3">Zero surprise billing. Direct partner involvement.</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
            {PLANS.map((plan, idx) => (
              <div
                key={plan.name}
                className={`p-8 rounded-3xl flex flex-col justify-between transition-all ${
                  plan.popular
                    ? 'bg-[#1202E7] text-white shadow-2xl scale-[1.03] border-2 border-[#1202E7]'
                    : 'bg-white text-[#080424] border border-[#080424]/10'
                }`}
              >
                <div>
                  {plan.popular && (
                    <span className="inline-block px-3 py-1 rounded-full bg-white text-[#1202E7] text-[11px] font-bold uppercase tracking-wider mb-4">
                      Most Selected
                    </span>
                  )}
                  <h3 className="text-2xl font-bold tracking-tight mb-1">{plan.name}</h3>
                  <span className={`text-xs block mb-4 ${plan.popular ? 'text-white/80' : 'text-[#080424]/60'}`}>
                    {plan.period}
                  </span>
                  <div className="flex items-baseline gap-1 mb-4">
                    <span className="text-5xl font-black tracking-tight">{plan.price}</span>
                  </div>
                  <p className={`text-sm leading-relaxed mb-6 font-normal ${plan.popular ? 'text-white/90' : 'text-[#080424]/70'}`}>
                    {plan.description}
                  </p>
                  <div className={`space-y-3 pt-6 border-t ${plan.popular ? 'border-white/20' : 'border-[#080424]/10'}`}>
                    {plan.features.map((feat) => (
                      <div key={feat} className="flex items-center gap-2.5 text-xs font-medium">
                        <Check className={`w-4 h-4 shrink-0 ${plan.popular ? 'text-white' : 'text-[#1202E7]'}`} />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="pt-8">
                  <a
                    href="#contact"
                    className={`block w-full py-3.5 rounded-xl text-center text-xs font-bold uppercase tracking-wider transition-all ${
                      plan.popular
                        ? 'bg-white text-[#1202E7] hover:bg-white/90 shadow-lg'
                        : 'bg-[#1202E7] text-white hover:bg-[#1202E7]/90'
                    }`}
                  >
                    Select Plan
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Footer */}
      <footer id="contact" className="px-6 sm:px-12 py-20 bg-[#080424] text-white text-center">
        <div className="max-w-4xl mx-auto">
          <span className="text-xs font-mono text-[#1202E7] bg-white/10 px-3.5 py-1.5 rounded-full uppercase tracking-widest inline-block mb-6">
            Confidential Consultation
          </span>
          <h2 className="text-4xl sm:text-6xl font-black uppercase tracking-tight mb-6">
            Ready To Maximize Your Bottom Line?
          </h2>
          <p className="text-white/70 max-w-xl mx-auto mb-10 text-base font-light">
            Schedule a complimentary 20-minute tax diagnostic. We review your current corporate structure and highlight immediate deduction gains.
          </p>
          <a
            href="mailto:contact@dymasadvisory.com"
            className="inline-flex items-center gap-3 px-8 py-4 rounded-xl bg-[#1202E7] text-white font-bold text-sm uppercase tracking-wider hover:bg-[#1202E7]/90 transition-all shadow-xl"
          >
            <span>contact@dymasadvisory.com</span>
            <ArrowRight className="w-4 h-4" />
          </a>
          <div className="mt-16 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between text-xs text-white/40">
            <span>© {new Date().getFullYear()} Dymas Chartered Advisory LLC. All rights reserved.</span>
            <span>New York • Zurich • London</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
