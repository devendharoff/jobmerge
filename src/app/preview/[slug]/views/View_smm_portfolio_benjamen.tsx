'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, ArrowRight, Share2, Play, TrendingUp, Users, Eye, Sparkles } from 'lucide-react';

const CAMPAIGNS = [
  {
    brand: 'Apex Performance Apparel',
    platform: 'TikTok & Reels Organic Growth',
    reach: '84M Views',
    conversion: '+$3.8M Attributed Sales',
    desc: 'Engineered an unfiltered behind-the-design content engine turning factory prototypes into cultural hype drops.',
    image: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=1000&q=80'
  },
  {
    brand: 'Ghost Hydration Beverages',
    platform: 'Creator Seeding & Micro-Influencer Network',
    reach: '120M Impressions',
    conversion: '45,000 Retail Store Locators',
    desc: 'Mobilized a network of 400 niche creators with unscripted UGC reaction loops leading up to Target nationwide rollout.',
    image: 'https://images.unsplash.com/photo-1551698618-1dfe5d97d256?auto=format&fit=crop&w=1000&q=80'
  },
  {
    brand: 'Synthetix AI Audio',
    platform: 'YouTube Shorts & Twitter Hype',
    reach: '42M Plays',
    conversion: '180,000 Beta Signups',
    desc: 'Executed a suspense-driven demo narrative pitting human producers against AI plugins that dominated tech feeds.',
    image: 'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&w=1000&q=80'
  }
];

export default function View_smm_portfolio_benjamen() {
  return (
    <div className="min-h-screen bg-[#F5F5F5] text-[#171717] selection:bg-[#171717] selection:text-white font-sans antialiased overflow-x-hidden">
      {/* Navbar */}
      <header className="sticky top-0 z-50 bg-[#F5F5F5]/90 backdrop-blur-md border-b border-[#171717]/10 px-6 sm:px-12 py-5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="w-3 h-3 rounded-full bg-[#171717]" />
          <span className="font-bold text-sm tracking-tight uppercase">BENJAMEN SMM</span>
          <span className="text-xs text-[#171717]/50 font-mono hidden sm:inline">/ VIRAL DISTRIBUTION</span>
        </div>
        <nav className="flex items-center gap-6 text-xs font-bold uppercase tracking-wider text-[#171717]/80">
          <a href="#campaigns" className="hover:text-black transition-colors">Campaigns</a>
          <a href="#stats" className="hover:text-black transition-colors">Impact</a>
          <a
            href="#contact"
            className="px-4 py-2 rounded-full bg-[#171717] text-white hover:bg-black transition-all font-bold text-xs"
          >
            Scale Your Brand
          </a>
        </nav>
      </header>

      {/* Hero */}
      <section className="px-6 sm:px-12 pt-16 pb-24 border-b border-[#171717]/10">
        <div className="max-w-6xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white text-[#171717] text-xs font-bold uppercase tracking-wider mb-6 border border-[#171717]/10 shadow-sm">
            <Share2 className="w-3.5 h-3.5" />
            <span>Organic Growth Architect & Content Director</span>
          </div>
          <h1 className="text-5xl sm:text-7xl lg:text-8xl font-black uppercase tracking-tight leading-[0.92] mb-8">
            Attention isn't bought. <br />
            <span className="underline decoration-4 decoration-[#171717]">It’s captured.</span> <br />
            Consistently.
          </h1>
          <p className="max-w-2xl text-lg sm:text-xl text-[#171717]/75 leading-relaxed font-normal mb-12">
            I build algorithmic content distribution engines that transform overlooked products into viral sensations with millions of loyal organic buyers.
          </p>

          <div id="stats" className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-10 border-t border-[#171717]/15">
            <div className="p-6 rounded-2xl bg-white border border-[#171717]/10 shadow-sm">
              <span className="text-4xl sm:text-5xl font-black block tracking-tight mb-2">450M+</span>
              <span className="text-xs uppercase font-bold text-[#171717]/60">Verified Views Generated</span>
            </div>
            <div className="p-6 rounded-2xl bg-white border border-[#171717]/10 shadow-sm">
              <span className="text-4xl sm:text-5xl font-black block tracking-tight mb-2">3.2M+</span>
              <span className="text-xs uppercase font-bold text-[#171717]/60">Follower Community Growth</span>
            </div>
            <div className="p-6 rounded-2xl bg-white border border-[#171717]/10 shadow-sm">
              <span className="text-4xl sm:text-5xl font-black block tracking-tight mb-2">$14.2M</span>
              <span className="text-xs uppercase font-bold text-[#171717]/60">Attributed DTC Revenue</span>
            </div>
            <div className="p-6 rounded-2xl bg-white border border-[#171717]/10 shadow-sm">
              <span className="text-4xl sm:text-5xl font-black block tracking-tight mb-2">48 Hrs</span>
              <span className="text-xs uppercase font-bold text-[#171717]/60">Avg Concept-To-Viral Post</span>
            </div>
          </div>
        </div>
      </section>

      {/* Campaigns */}
      <section id="campaigns" className="px-6 sm:px-12 py-20 bg-white border-b border-[#171717]/10">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
            <div>
              <span className="text-xs font-mono text-[#171717]/60 uppercase tracking-widest block mb-2">(01) Case Studies</span>
              <h2 className="text-4xl sm:text-5xl font-black uppercase tracking-tight">Algorithmic Triumphs</h2>
            </div>
            <p className="text-sm text-[#171717]/60 font-mono mt-4 md:mt-0">Zero paid ad boosts. Pure organic hook engineering.</p>
          </div>

          <div className="space-y-12">
            {CAMPAIGNS.map((c) => (
              <div
                key={c.brand}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center p-8 sm:p-10 rounded-3xl bg-[#F5F5F5] border border-[#171717]/10 shadow-sm hover:border-[#171717] transition-all"
              >
                <div className="lg:col-span-6 aspect-[16/10] rounded-2xl overflow-hidden bg-stone-300">
                  <img src={c.image} alt={c.brand} className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
                </div>
                <div className="lg:col-span-6 flex flex-col justify-between h-full space-y-6">
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <span className="px-3 py-1 rounded-full bg-white text-xs font-mono font-bold text-black border border-black/10">
                        {c.reach}
                      </span>
                      <span className="text-xs font-bold text-emerald-600 font-mono">{c.conversion}</span>
                    </div>
                    <h3 className="text-3xl font-black tracking-tight mb-1">{c.brand}</h3>
                    <p className="text-xs font-mono text-[#171717]/60 uppercase mb-4">{c.platform}</p>
                    <p className="text-base text-[#171717]/80 leading-relaxed font-normal">{c.desc}</p>
                  </div>
                  <div className="pt-6 border-t border-[#171717]/10">
                    <a href="#contact" className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#171717] hover:underline">
                      <span>Review Content Playbook</span>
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
      <footer id="contact" className="px-6 sm:px-12 py-20 bg-[#171717] text-white text-center">
        <div className="max-w-4xl mx-auto">
          <span className="text-xs font-mono uppercase tracking-widest block mb-4 text-white/60">Ready To Own Your Industry's Feed?</span>
          <h2 className="text-4xl sm:text-6xl font-black uppercase tracking-tight mb-6">
            Let's Engineer Your Viral Breakout
          </h2>
          <p className="text-white/70 max-w-xl mx-auto mb-10 text-base font-light">
            I partner with 3 brands per quarter to personally direct their creator loops, short-form studio, and distribution pipelines.
          </p>
          <a
            href="mailto:ben@benjamensmm.com"
            className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-white text-[#171717] font-bold text-sm uppercase tracking-wider hover:bg-white/90 transition-all shadow-xl"
          >
            <span>ben@benjamensmm.com</span>
            <ArrowRight className="w-4 h-4" />
          </a>
          <div className="mt-16 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between text-xs text-white/40 font-mono">
            <span>© {new Date().getFullYear()} Benjamen SMM Studio. All rights reserved.</span>
            <span>Los Angeles • Austin • London</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
