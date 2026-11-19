'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, ArrowRight, Heart, Sun, Compass, Sparkles, Check, Calendar } from 'lucide-react';

const SESSIONS = [
  {
    title: 'Somatic Alignment & Restorative Flow',
    duration: '75 Minutes • 1-on-1',
    description: 'Neuromuscular recalibration combining deep myofascial release, pranayama breathwork, and intuitive restorative sequences.',
    rate: '$160 / session',
    tags: ['Breathwork', 'Nervous System', 'Mobility']
  },
  {
    title: 'Dynamic Ashtanga & Vinyasa Precision',
    duration: '90 Minutes • Private Studio',
    description: 'Disciplined flow cultivating functional strength, joint stability, and meditative heat through anatomical alignment.',
    rate: '$190 / session',
    tags: ['Core Strength', 'Inversions', 'Biomechanics']
  },
  {
    title: 'Executive Breath & Stress Mastery',
    duration: '45 Minutes • Virtual or In-Person',
    description: 'Targeted vagal nerve stimulation and cognitive decompression routines tailored for high-output founders and executives.',
    rate: '$140 / session',
    tags: ['Stress Reset', 'Vagus Nerve', 'Meditation']
  }
];

const RETREATS = [
  {
    location: 'Ubud, Bali • Sacred Valley',
    date: 'October 12 – 18, 2025',
    title: 'The Silent Awakening: 7 Days of Deep Prana',
    spots: '4 Spots Remaining',
    image: 'https://images.unsplash.com/photo-1545205597-3d9d02c29597?auto=format&fit=crop&w=1000&q=80'
  },
  {
    location: 'Nosara, Costa Rica • Pacific Coast',
    date: 'January 22 – 28, 2026',
    title: 'Oceanic Cadence: Surf, Movement & Breath',
    spots: '6 Spots Remaining',
    image: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=1000&q=80'
  }
];

export default function View_personal_yoga_trainer_portfolio_patrick() {
  return (
    <div className="min-h-screen bg-[#0D201A] text-[#E1E9E7] selection:bg-[#E1E5A5] selection:text-[#0D201A] font-sans antialiased overflow-x-hidden">
      {/* Navbar */}
      <header className="sticky top-0 z-50 bg-[#0D201A]/90 backdrop-blur-md border-b border-[#E1E9E7]/10 px-6 sm:px-12 py-5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="w-3 h-3 rounded-full bg-[#E1E5A5]" />
          <span className="font-bold text-sm tracking-widest uppercase">Patrick Yoga</span>
          <span className="text-xs text-[#E1E9E7]/50 font-mono hidden sm:inline">/ Somatic Guide</span>
        </div>
        <nav className="flex items-center gap-6 text-xs uppercase tracking-wider text-[#E1E9E7]/80">
          <a href="#practices" className="hover:text-[#E1E5A5] transition-colors">Practices</a>
          <a href="#retreats" className="hover:text-[#E1E5A5] transition-colors">Retreats</a>
          <a
            href="#book"
            className="px-4 py-2 rounded-full bg-[#E1E5A5] text-[#0D201A] hover:bg-white transition-all font-bold text-xs"
          >
            Reserve Space
          </a>
        </nav>
      </header>

      {/* Hero */}
      <section className="px-6 sm:px-12 pt-16 pb-24 border-b border-[#E1E9E7]/10">
        <div className="max-w-6xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#E1E9E7]/10 text-[#E1E5A5] text-xs font-medium uppercase tracking-wider mb-6">
            <Sun className="w-3.5 h-3.5" />
            <span>500-HR E-RYT • Functional Movement & Pranayama</span>
          </div>
          <h1 className="text-5xl sm:text-7xl lg:text-8xl font-light tracking-tight leading-[0.96] mb-8 font-serif">
            Return to breath. <br />
            <span className="text-[#E1E5A5] font-normal italic">Restore the nervous system.</span> <br />
            Move with intention.
          </h1>
          <p className="max-w-2xl text-lg sm:text-xl text-[#E1E9E7]/70 leading-relaxed font-light mb-12">
            Private somatic instruction, retreat immersions, and breathwork coaching for leaders seeking genuine physical restoration and clarity.
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-10 border-t border-[#E1E9E7]/10 font-mono">
            <div>
              <p className="text-3xl font-bold text-[#E1E5A5]">1,200+</p>
              <p className="text-xs uppercase text-[#E1E9E7]/60 mt-1">Sessions Guided</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-white">12 Yrs</p>
              <p className="text-xs uppercase text-[#E1E9E7]/60 mt-1">Dedicated Practice</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-[#E1E5A5]">18</p>
              <p className="text-xs uppercase text-[#E1E9E7]/60 mt-1">Global Retreats</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-white">500-HR</p>
              <p className="text-xs uppercase text-[#E1E9E7]/60 mt-1">Alliance Certified</p>
            </div>
          </div>
        </div>
      </section>

      {/* Practices */}
      <section id="practices" className="px-6 sm:px-12 py-20 border-b border-[#E1E9E7]/10">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
            <div>
              <span className="text-xs font-mono text-[#E1E5A5] uppercase tracking-widest block mb-2">(01) Private Instruction</span>
              <h2 className="text-4xl sm:text-5xl font-light font-serif tracking-tight">Curated Movement Modalities</h2>
            </div>
            <p className="text-sm text-[#E1E9E7]/60 max-w-sm mt-4 md:mt-0 font-light">
              Tailored one-on-one sessions held at your private residence, studio, or worldwide via video stream.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {SESSIONS.map((sess) => (
              <div
                key={sess.title}
                className="p-8 rounded-3xl bg-[#142822] border border-[#E1E9E7]/10 flex flex-col justify-between hover:border-[#E1E5A5] transition-all"
              >
                <div>
                  <span className="text-xs font-mono text-[#E1E5A5] block mb-3">{sess.duration}</span>
                  <h3 className="text-2xl font-serif mb-3 leading-snug">{sess.title}</h3>
                  <p className="text-sm text-[#E1E9E7]/70 leading-relaxed font-light mb-6">{sess.description}</p>
                </div>
                <div>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {sess.tags.map((t) => (
                      <span key={t} className="px-2.5 py-1 rounded-full bg-[#0D201A] text-xs text-[#E1E5A5] border border-[#E1E9E7]/10">
                        {t}
                      </span>
                    ))}
                  </div>
                  <div className="pt-6 border-t border-[#E1E9E7]/10 flex items-center justify-between">
                    <span className="font-mono text-sm font-bold text-white">{sess.rate}</span>
                    <a href="#book" className="text-xs font-bold uppercase tracking-wider text-[#E1E5A5] hover:text-white flex items-center gap-1">
                      <span>Reserve</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Retreats */}
      <section id="retreats" className="px-6 sm:px-12 py-20 bg-[#10241E] border-b border-[#E1E9E7]/10">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-xs font-mono text-[#E1E5A5] uppercase tracking-widest block mb-2">(02) Immersive Journeys</span>
            <h2 className="text-4xl sm:text-5xl font-light font-serif tracking-tight">Worldwide Sanctuaries</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {RETREATS.map((ret) => (
              <div key={ret.title} className="rounded-3xl overflow-hidden bg-[#0D201A] border border-[#E1E9E7]/10 group">
                <div className="aspect-[16/10] overflow-hidden relative">
                  <img src={ret.image} alt={ret.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                  <div className="absolute top-4 left-4 bg-[#0D201A]/80 backdrop-blur-md px-3 py-1 rounded-full text-xs font-mono text-[#E1E5A5]">
                    {ret.spots}
                  </div>
                </div>
                <div className="p-8">
                  <div className="flex items-center justify-between text-xs font-mono text-[#E1E9E7]/60 mb-2">
                    <span>{ret.location}</span>
                    <span>{ret.date}</span>
                  </div>
                  <h3 className="text-2xl font-serif mb-4">{ret.title}</h3>
                  <a href="#book" className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#E1E5A5]">
                    <span>Inquire About Joining</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="book" className="px-6 sm:px-12 py-20 bg-[#081511] text-center">
        <div className="max-w-4xl mx-auto">
          <span className="text-xs font-mono text-[#E1E5A5] uppercase tracking-widest block mb-4">Start Your Practice</span>
          <h2 className="text-4xl sm:text-6xl font-light font-serif tracking-tight mb-6">
            Begin With A Gentle Consultation
          </h2>
          <p className="text-[#E1E9E7]/70 max-w-xl mx-auto mb-10 text-base font-light">
            Share your movement goals, injury history, and schedule preferences. We will curate a dedicated rhythm that honors your body.
          </p>
          <a
            href="mailto:patrick@movementflow.com"
            className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-[#E1E5A5] text-[#0D201A] font-bold text-sm uppercase tracking-wider hover:bg-white transition-all shadow-xl"
          >
            <span>patrick@movementflow.com</span>
            <ArrowRight className="w-4 h-4" />
          </a>
          <div className="mt-16 pt-8 border-t border-[#E1E9E7]/10 flex flex-col sm:flex-row items-center justify-between text-xs font-mono text-[#E1E9E7]/40">
            <span>© {new Date().getFullYear()} Patrick Somatics & Yoga. All rights reserved.</span>
            <span>London • Zurich • Bali</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
