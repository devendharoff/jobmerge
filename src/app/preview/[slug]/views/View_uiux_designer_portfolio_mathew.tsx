'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, ArrowRight, Layout, Smartphone, Layers, Eye, Shield, Sparkles, Terminal } from 'lucide-react';

const PROJECTS = [
  {
    title: 'Horizon Quantitative Capital Terminal',
    scope: 'Complex Data Visualization & Trading UX',
    year: '2024',
    metrics: '<12ms Latency Visuals • 45,000 MAU',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1000&q=80',
    tags: ['Fintech', 'Design Systems', 'Data Viz']
  },
  {
    title: 'Cerebro Autonomous Agent Orchestration',
    scope: 'Enterprise AI Workflow Canvas & Node Graph',
    year: '2024',
    metrics: 'Series B ($28M) Design Lead',
    image: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=1000&q=80',
    tags: ['AI/ML UX', 'Node Architecture', 'Canvas UI']
  },
  {
    title: 'Aetheria Health iOS & Watch Ecosystem',
    scope: 'Biometric Tracking & Native Mobile Interface',
    year: '2023',
    metrics: 'Apple Design Award Nominee',
    image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1000&q=80',
    tags: ['iOS Native', 'Haptics', 'Design Tokens']
  }
];

export default function View_uiux_designer_portfolio_mathew() {
  return (
    <div className="min-h-screen bg-[#0B0B0D] text-[#EFEFEF] selection:bg-white selection:text-black font-sans antialiased overflow-x-hidden">
      {/* Navbar */}
      <header className="sticky top-0 z-50 bg-[#0B0B0D]/90 backdrop-blur-md border-b border-white/10 px-6 sm:px-12 py-5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="w-2.5 h-2.5 rounded-full bg-white" />
          <span className="font-mono text-sm tracking-widest uppercase font-bold text-white">MATHEW.STUDIO</span>
          <span className="text-xs text-[#A5A5A5] font-mono hidden sm:inline">// STAFF PRODUCT DESIGNER</span>
        </div>
        <nav className="flex items-center gap-6 text-xs font-mono uppercase tracking-wider text-[#A5A5A5]">
          <a href="#work" className="hover:text-white transition-colors">Case Studies</a>
          <a href="#philosophy" className="hover:text-white transition-colors">Principles</a>
          <a
            href="#contact"
            className="px-4 py-2 rounded-full bg-white text-black hover:bg-white/90 transition-all font-bold"
          >
            Start Project
          </a>
        </nav>
      </header>

      {/* Hero */}
      <section className="px-6 sm:px-12 pt-16 pb-24 border-b border-white/10">
        <div className="max-w-6xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 text-[#A5A5A5] text-xs font-mono uppercase tracking-widest mb-6 border border-white/10">
            <Layout className="w-3.5 h-3.5 text-white" />
            <span>Architecture Over Decoration • 8+ Years Scaling Global Products</span>
          </div>
          <h1 className="text-5xl sm:text-7xl lg:text-8xl font-black uppercase tracking-tight leading-[0.92] mb-8 text-white">
            Designing clarity <br />
            into complex systems. <br />
            <span className="text-[#A5A5A5]">Pixel-perfect reality.</span>
          </h1>
          <p className="max-w-2xl text-lg sm:text-xl text-[#A5A5A5] leading-relaxed font-light mb-12">
            Staff-level UI/UX and design systems engineer transforming intricate developer tools, AI workflows, and financial engines into effortless software.
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-10 border-t border-white/10 font-mono">
            <div>
              <p className="text-3xl font-black text-white">40+</p>
              <p className="text-xs uppercase text-[#A5A5A5] mt-1">Shipped Products</p>
            </div>
            <div>
              <p className="text-3xl font-black text-white">3M+</p>
              <p className="text-xs uppercase text-[#A5A5A5] mt-1">Daily End Users</p>
            </div>
            <div>
              <p className="text-3xl font-black text-white">4</p>
              <p className="text-xs uppercase text-[#A5A5A5] mt-1">Venture Unicorns</p>
            </div>
            <div>
              <p className="text-3xl font-black text-white">99.8%</p>
              <p className="text-xs uppercase text-[#A5A5A5] mt-1">Design Token Parity</p>
            </div>
          </div>
        </div>
      </section>

      {/* Case Studies */}
      <section id="work" className="px-6 sm:px-12 py-20 border-b border-white/10">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
            <div>
              <span className="text-xs font-mono text-[#A5A5A5] uppercase tracking-widest block mb-2">(01) Selected Systems</span>
              <h2 className="text-4xl sm:text-5xl font-black uppercase tracking-tight text-white">Deep-Dive Case Studies</h2>
            </div>
            <p className="text-sm font-mono text-[#A5A5A5] mt-4 md:mt-0">Figma tokens and interactive prototypes provided</p>
          </div>

          <div className="space-y-16">
            {PROJECTS.map((p) => (
              <div
                key={p.title}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center p-8 sm:p-10 rounded-3xl bg-[#141418] border border-white/10 hover:border-white/30 transition-all group"
              >
                <div className="lg:col-span-7 aspect-[16/10] rounded-2xl overflow-hidden bg-black">
                  <img src={p.image} alt={p.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                </div>
                <div className="lg:col-span-5 flex flex-col justify-between h-full space-y-6">
                  <div>
                    <div className="flex items-center justify-between text-xs font-mono text-[#A5A5A5] mb-3">
                      <span>{p.year}</span>
                      <span className="px-2.5 py-1 rounded-full bg-white/10 text-white font-bold">{p.metrics}</span>
                    </div>
                    <h3 className="text-3xl font-bold tracking-tight text-white mb-2 leading-snug">{p.title}</h3>
                    <p className="text-sm text-[#A5A5A5] mb-6">{p.scope}</p>
                    <div className="flex flex-wrap gap-2">
                      {p.tags.map((t) => (
                        <span key={t} className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-white/80">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="pt-6 border-t border-white/10">
                    <a href="#contact" className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-widest text-white hover:text-white/70">
                      <span>Explore Component Hierarchy</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="px-6 sm:px-12 py-20 bg-[#070709] text-center">
        <div className="max-w-4xl mx-auto">
          <span className="text-xs font-mono uppercase tracking-widest block mb-4 text-[#A5A5A5]">// DIRECT COLLABORATION</span>
          <h2 className="text-4xl sm:text-6xl font-black uppercase tracking-tight text-white mb-6">
            Let's Architect Your Next Core Interface
          </h2>
          <p className="text-[#A5A5A5] max-w-xl mx-auto mb-10 text-base font-light">
            Available for select staff design advisory, design system ground-ups, and high-stakes product overhauls.
          </p>
          <a
            href="mailto:mathew@mathew.studio"
            className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-white text-black font-mono font-bold text-sm uppercase tracking-wider hover:bg-white/90 transition-all shadow-xl"
          >
            <span>mathew@mathew.studio</span>
            <ArrowRight className="w-4 h-4" />
          </a>
          <div className="mt-16 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between text-xs font-mono text-white/40">
            <span>© {new Date().getFullYear()} Mathew Studio. All rights reserved.</span>
            <span>San Francisco • New York • Stockholm</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
