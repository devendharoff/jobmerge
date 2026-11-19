'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, ArrowRight, Code2, Cpu, Sparkles, Terminal, CheckCircle2, Zap } from 'lucide-react';

const PROJECTS = [
  {
    title: 'Kinetic AI - Next-Gen Video Platform',
    category: 'Framer • Webflow • GSAP',
    year: '2024',
    image: 'https://cdn.jiro.build/Jahid/Random/Portfolio/Michal%20bolt/All%20Images/portfolio-project-img-01.png',
    impact: '100% Lighthouse • 4-day build'
  },
  {
    title: 'Solana Genesis Staking Protocol',
    category: 'Webflow • Web3 Modals • REST API',
    year: '2024',
    image: 'https://cdn.jiro.build/Jahid/Random/Portfolio/Michal%20bolt/All%20Images/portfolio-project-img-02.png',
    impact: '$42M TVL Secured'
  },
  {
    title: 'Verge Modular Workstations',
    category: 'E-commerce • Shopify Plus • Liquid',
    year: '2023',
    image: 'https://cdn.jiro.build/Jahid/Random/Portfolio/Michal%20bolt/All%20Images/portfolio-project-img-03.png',
    impact: '+240% Checkout Velocity'
  },
  {
    title: 'Hyperion Venture Studio',
    category: 'Framer • Custom Shaders • CMS',
    year: '2023',
    image: 'https://cdn.jiro.build/Jahid/Random/Portfolio/Michal%20bolt/All%20Images/portfolio-project-img-04.png',
    impact: 'Awwwards Site of the Day'
  }
];

const SKILLS = [
  { name: 'Framer Pro', level: 'Expert', desc: 'Custom React components, complex scroll variants, CMS architecture' },
  { name: 'Webflow Enterprise', level: 'Master', desc: 'Client-first framework, Finsweet attributes, GSAP scroll triggers' },
  { name: 'Full-Stack Integrations', level: 'Advanced', desc: 'Supabase, Airtable, Make.com, Stripe Billing, Auth0' }
];

export default function View_no_code_developer_portfolio_bolt() {
  return (
    <div className="min-h-screen bg-[#141414] text-[#F2EDEA] selection:bg-[#F72E0F] selection:text-white font-sans antialiased overflow-x-hidden">
      {/* Navbar */}
      <header className="sticky top-0 z-50 bg-[#141414]/90 backdrop-blur-md border-b border-white/10 px-6 sm:px-12 py-5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="w-3 h-3 rounded-full bg-[#F72E0F] animate-pulse" />
          <span className="font-mono text-sm uppercase tracking-widest font-bold">MICHAL BOLT</span>
          <span className="text-xs text-[#F2EDEA]/50 font-mono hidden sm:inline">// NO-CODE ARCHITECT</span>
        </div>
        <nav className="flex items-center gap-6 text-xs font-mono uppercase tracking-wider text-[#F2EDEA]/70">
          <a href="#work" className="hover:text-[#F72E0F] transition-colors">Projects</a>
          <a href="#skills" className="hover:text-[#F72E0F] transition-colors">Stack</a>
          <a
            href="#contact"
            className="px-4 py-2 rounded-full bg-[#F72E0F] text-white hover:bg-[#F72E0F]/90 transition-all font-bold"
          >
            Hire Me
          </a>
        </nav>
      </header>

      {/* Hero */}
      <section className="px-6 sm:px-12 pt-16 pb-24 border-b border-white/10">
        <div className="max-w-6xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 text-[#F72E0F] text-xs font-mono uppercase tracking-widest mb-6 border border-white/10">
            <Zap className="w-3.5 h-3.5" />
            <span>Building Production Apps 10x Faster With Zero-Code Slop</span>
          </div>
          <h1 className="text-5xl sm:text-7xl lg:text-8xl font-black uppercase tracking-tight leading-[0.92] mb-8">
            High-Speed Web. <br />
            <span className="text-[#F72E0F]">Zero Excuses.</span> <br />
            Flawless Motion.
          </h1>
          <p className="max-w-2xl text-lg sm:text-xl text-[#F2EDEA]/70 leading-relaxed font-light mb-12">
            I build blazing fast, award-winning web platforms for high-growth startups using Framer, Webflow, and custom React bridges.
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-8 border-t border-white/10 font-mono">
            <div>
              <p className="text-3xl font-black text-[#F72E0F]">80+</p>
              <p className="text-xs uppercase text-[#F2EDEA]/60 mt-1">Shipped Sites</p>
            </div>
            <div>
              <p className="text-3xl font-black text-white">4.8 Days</p>
              <p className="text-xs uppercase text-[#F2EDEA]/60 mt-1">Avg Turnaround</p>
            </div>
            <div>
              <p className="text-3xl font-black text-[#F72E0F]">100/100</p>
              <p className="text-xs uppercase text-[#F2EDEA]/60 mt-1">Core Web Vitals</p>
            </div>
            <div>
              <p className="text-3xl font-black text-white">12</p>
              <p className="text-xs uppercase text-[#F2EDEA]/60 mt-1">Awwwards & FWA</p>
            </div>
          </div>
        </div>
      </section>

      {/* Selected Projects */}
      <section id="work" className="px-6 sm:px-12 py-20 border-b border-white/10">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
            <div>
              <span className="text-xs font-mono text-[#F72E0F] uppercase tracking-widest block mb-2">(01) Featured Builds</span>
              <h2 className="text-4xl sm:text-5xl font-black uppercase tracking-tight">Recent Deployments</h2>
            </div>
            <p className="text-sm font-mono text-[#F2EDEA]/50 mt-4 md:mt-0">Production URLs available on request</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {PROJECTS.map((proj) => (
              <div
                key={proj.title}
                className="group rounded-3xl bg-[#1c1c1c] border border-white/10 overflow-hidden flex flex-col justify-between hover:border-[#F72E0F] transition-all"
              >
                <div className="aspect-[16/10] overflow-hidden bg-black relative">
                  <img
                    src={proj.image}
                    alt={proj.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute top-4 right-4 bg-black/70 backdrop-blur-md px-3 py-1 rounded-full text-xs font-mono text-[#F72E0F]">
                    {proj.impact}
                  </div>
                </div>
                <div className="p-8">
                  <div className="flex items-center justify-between text-xs font-mono text-[#F2EDEA]/60 mb-2">
                    <span>{proj.category}</span>
                    <span>{proj.year}</span>
                  </div>
                  <h3 className="text-2xl font-bold mb-4 tracking-tight group-hover:text-[#F72E0F] transition-colors">
                    {proj.title}
                  </h3>
                  <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs font-mono text-[#F72E0F]">
                    <span>View Architecture</span>
                    <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stack & Workflow */}
      <section id="skills" className="px-6 sm:px-12 py-20 bg-[#181818] border-b border-white/10">
        <div className="max-w-6xl mx-auto">
          <div className="mb-14">
            <span className="text-xs font-mono text-[#F72E0F] uppercase tracking-widest block mb-2">(02) Technical Capabilities</span>
            <h2 className="text-4xl sm:text-5xl font-black uppercase tracking-tight">The Modern No-Code Engine</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {SKILLS.map((s) => (
              <div key={s.name} className="p-8 rounded-3xl bg-[#141414] border border-white/10 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-mono font-bold text-[#F72E0F]">{s.level}</span>
                    <Code2 className="w-5 h-5 text-white/40" />
                  </div>
                  <h3 className="text-2xl font-bold mb-3 tracking-tight">{s.name}</h3>
                  <p className="text-sm text-[#F2EDEA]/70 leading-relaxed font-light">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Footer */}
      <footer id="contact" className="px-6 sm:px-12 py-20 bg-[#0d0d0d] text-center">
        <div className="max-w-4xl mx-auto">
          <span className="text-xs font-mono text-[#F72E0F] uppercase tracking-widest block mb-4">// READY TO LAUNCH?</span>
          <h2 className="text-4xl sm:text-6xl font-black uppercase tracking-tight mb-6">
            Let's Ship Your Next Project In Under A Week
          </h2>
          <p className="text-[#F2EDEA]/70 max-w-xl mx-auto mb-10 text-base font-light">
            Skip the bloated 3-month agency timelines. Get direct access to a senior developer who turns designs into live high-performance sites.
          </p>
          <a
            href="mailto:bolt@michalbolt.dev"
            className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-[#F72E0F] text-white font-mono font-bold text-sm uppercase tracking-wider hover:bg-[#F72E0F]/90 transition-all shadow-xl"
          >
            <span>bolt@michalbolt.dev</span>
            <ArrowRight className="w-4 h-4" />
          </a>
          <div className="mt-16 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between text-xs font-mono text-[#F2EDEA]/40">
            <span>© {new Date().getFullYear()} Michal Bolt. All rights reserved.</span>
            <span>Berlin • Remote Worldwide</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
