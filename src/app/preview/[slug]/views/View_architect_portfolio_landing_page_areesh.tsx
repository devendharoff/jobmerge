'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, ArrowRight, Compass, Box, Layers, Maximize2, Sparkles, MapPin } from 'lucide-react';

const PROJECTS = [
  {
    title: 'The Alentejo Monolith',
    category: 'Private Residence • Rammed Earth & Glass',
    location: 'Comporta, Portugal',
    year: '2024',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
    award: 'Mies Crown Hall Americas Nominee'
  },
  {
    title: 'Kyoto Pavilion for Silence',
    category: 'Cultural Meditation Space • Charred Cedar',
    location: 'Higashiyama, Kyoto',
    year: '2023',
    image: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1200&q=80',
    award: 'Architectural Review House of the Year'
  },
  {
    title: 'Engadin Alpine Sanctuary',
    category: 'High-Altitude Residence • Local Granite & Larch',
    location: 'St. Moritz, Switzerland',
    year: '2023',
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80',
    award: 'Swiss Architecture Gold Citation'
  }
];

export default function View_architect_portfolio_landing_page_areesh() {
  return (
    <div className="min-h-screen bg-[#FBF3E8] text-[#1A1916] selection:bg-[#B5583B] selection:text-white font-sans antialiased overflow-x-hidden">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-[#FBF3E8]/90 backdrop-blur-md border-b border-[#1A1916]/10 px-6 sm:px-12 py-5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="w-2.5 h-2.5 rounded-full bg-[#B5583B]" />
          <span className="font-bold text-sm tracking-widest uppercase font-mono">AREESH ARCHITECTS</span>
          <span className="text-xs text-[#1A1916]/50 font-mono hidden sm:inline">/ SPATIAL RESEARCH</span>
        </div>
        <nav className="flex items-center gap-6 text-xs font-mono uppercase tracking-wider text-[#1A1916]/80">
          <a href="#projects" className="hover:text-[#B5583B] transition-colors">Structures</a>
          <a href="#materials" className="hover:text-[#B5583B] transition-colors">Materiality</a>
          <a
            href="#inquire"
            className="px-4 py-2 rounded-full bg-[#1A1916] text-[#FBF3E8] hover:bg-[#B5583B] transition-all font-bold"
          >
            Commission
          </a>
        </nav>
      </header>

      {/* Hero */}
      <section className="px-6 sm:px-12 pt-16 pb-24 border-b border-[#1A1916]/10">
        <div className="max-w-6xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#B5583B]/10 text-[#B5583B] text-xs font-mono uppercase tracking-widest mb-6 border border-[#B5583B]/20">
            <Compass className="w-3.5 h-3.5" />
            <span>Monolithic Permanence & Ecological Light</span>
          </div>
          <h1 className="text-5xl sm:text-7xl lg:text-8xl font-black uppercase tracking-tight leading-[0.92] mb-8 font-serif">
            Architecture of silence. <br />
            <span className="text-[#B5583B] font-light italic">Form dictated by stone.</span> <br />
            Built for centuries.
          </h1>
          <p className="max-w-2xl text-lg sm:text-xl text-[#1A1916]/70 leading-relaxed font-light mb-12">
            A bespoke architectural atelier carving monolithic spaces that harmonize natural terrain, raw mineral tactility, and pure atmospheric stillness.
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-10 border-t border-[#1A1916]/10 font-mono">
            <div>
              <p className="text-4xl font-black text-[#B5583B]">24</p>
              <p className="text-xs uppercase text-[#1A1916]/60 mt-1">Realized Structures</p>
            </div>
            <div>
              <p className="text-4xl font-black text-[#1A1916]">8</p>
              <p className="text-xs uppercase text-[#1A1916]/60 mt-1">International Biennales</p>
            </div>
            <div>
              <p className="text-4xl font-black text-[#B5583B]">100%</p>
              <p className="text-xs uppercase text-[#1A1916]/60 mt-1">Passive Thermal Mass</p>
            </div>
            <div>
              <p className="text-4xl font-black text-[#1A1916]">16 Yrs</p>
              <p className="text-xs uppercase text-[#1A1916]/60 mt-1">Atelier Heritage</p>
            </div>
          </div>
        </div>
      </section>

      {/* Selected Structures */}
      <section id="projects" className="px-6 sm:px-12 py-20 border-b border-[#1A1916]/10">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
            <div>
              <span className="text-xs font-mono text-[#B5583B] uppercase tracking-widest block mb-2">(01) Monolithic Monographs</span>
              <h2 className="text-4xl sm:text-5xl font-black uppercase tracking-tight font-serif">Built Works</h2>
            </div>
            <p className="text-sm font-mono text-[#1A1916]/60 mt-4 md:mt-0">Private residential commissions worldwide</p>
          </div>

          <div className="space-y-16">
            {PROJECTS.map((proj) => (
              <div
                key={proj.title}
                className="group rounded-3xl bg-white border border-[#1A1916]/10 overflow-hidden grid grid-cols-1 lg:grid-cols-12 gap-8 items-center p-6 sm:p-10 shadow-sm hover:border-[#B5583B] transition-all"
              >
                <div className="lg:col-span-7 aspect-[16/10] rounded-2xl overflow-hidden bg-stone-300 relative">
                  <img src={proj.image} alt={proj.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                  <div className="absolute top-4 left-4 bg-[#1A1916]/80 backdrop-blur-md px-3.5 py-1 rounded-full text-xs font-mono text-[#FBF3E8]">
                    {proj.award}
                  </div>
                </div>
                <div className="lg:col-span-5 flex flex-col justify-between h-full space-y-6">
                  <div>
                    <div className="flex items-center gap-2 text-xs font-mono text-[#B5583B] mb-2">
                      <MapPin className="w-3.5 h-3.5" />
                      <span>{proj.location} • {proj.year}</span>
                    </div>
                    <h3 className="text-3xl font-bold font-serif mb-3 tracking-tight text-[#1A1916]">{proj.title}</h3>
                    <p className="text-sm font-mono text-[#1A1916]/70 leading-relaxed mb-6">{proj.category}</p>
                  </div>
                  <div className="pt-6 border-t border-[#1A1916]/10">
                    <a href="#inquire" className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-widest text-[#B5583B] hover:text-[#1A1916]">
                      <span>View Spatial Elevation & Section</span>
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
      <footer id="inquire" className="px-6 sm:px-12 py-20 bg-[#1A1916] text-[#FBF3E8] text-center">
        <div className="max-w-4xl mx-auto">
          <span className="text-xs font-mono text-[#B5583B] uppercase tracking-widest block mb-4">Commission A Monument</span>
          <h2 className="text-4xl sm:text-6xl font-black uppercase font-serif tracking-tight mb-6">
            Begin A Spatial Dialogue
          </h2>
          <p className="text-[#FBF3E8]/70 max-w-xl mx-auto mb-10 text-base font-light">
            We accept a maximum of two private residential commissions per calendar year to preserve unmatched fidelity in craft and site research.
          </p>
          <a
            href="mailto:atelier@areesharchitecture.com"
            className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-[#B5583B] text-white font-mono font-bold text-sm uppercase tracking-wider hover:bg-[#B5583B]/90 transition-all shadow-xl"
          >
            <span>atelier@areesharchitecture.com</span>
            <ArrowRight className="w-4 h-4" />
          </a>
          <div className="mt-16 pt-8 border-t border-[#FBF3E8]/10 flex flex-col sm:flex-row items-center justify-between text-xs font-mono text-[#FBF3E8]/40">
            <span>© {new Date().getFullYear()} Areesh Spatial Atelier LLC. All rights reserved.</span>
            <span>Kyoto • Zurich • Lisbon</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
