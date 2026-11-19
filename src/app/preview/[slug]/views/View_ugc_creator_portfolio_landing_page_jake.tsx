'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, ArrowRight, Video, Flame, Star, Zap, Check, Play } from 'lucide-react';

const REELS = [
  {
    brand: 'Oasis Electrolytes',
    hook: '"Stop drinking plain water if you feel tired by 2pm..."',
    roas: '5.2x Paid ROAS',
    views: '4.8M Views',
    image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=80'
  },
  {
    brand: 'Nova Minimalist Backpacks',
    hook: '"The airport security hack no travel brand wants you to know..."',
    roas: '4.6x Paid ROAS',
    views: '3.1M Views',
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=80'
  },
  {
    brand: 'PureGlow Skincare Bar',
    hook: '"My dermatologist literally gasped when she looked under the blacklight..."',
    roas: '6.1x Paid ROAS',
    views: '7.9M Views',
    image: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=800&q=80'
  }
];

const PACKAGES = [
  {
    title: '3x Direct-Response Video Hooks',
    price: '$950',
    turnaround: '3-Day Delivery',
    includes: ['3 Unique 3-second hooks', 'Full 30-45s body copy & CTA', 'Raw 4K footage + edited cuts', 'Commercial sound licensing']
  },
  {
    title: 'Monthly Growth Creator Retainer',
    price: '$2,800',
    popular: true,
    turnaround: 'Ongoing Weekly Drops',
    includes: ['10 Finished TikTok/Reels ads per month', 'Hook testing matrix (30 variants)', 'Spark ad whitelisting rights', 'Scripting & competitor research', 'Bi-weekly analytics sync']
  },
  {
    title: 'Product Launch Blitz Bundle',
    price: '$1,800',
    turnaround: '5-Day Delivery',
    includes: ['6 High-performing creative angles', 'Problem/solution + unboxing styles', 'Scriptwriting & prop sourcing', 'Full raw B-roll library']
  }
];

export default function View_ugc_creator_portfolio_landing_page_jake() {
  return (
    <div className="min-h-screen bg-[#FDF8F5] text-[#111111] selection:bg-[#FF5400] selection:text-white font-sans antialiased overflow-x-hidden">
      {/* Navbar */}
      <header className="sticky top-0 z-50 bg-[#FDF8F5]/90 backdrop-blur-md border-b border-[#111111]/10 px-6 sm:px-12 py-5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="w-3 h-3 rounded-full bg-[#FF5400]" />
          <span className="font-black text-sm tracking-tight uppercase">JAKE UGC</span>
          <span className="text-xs text-[#111111]/50 font-mono hidden sm:inline">/ PERFORMANCE CREATOR</span>
        </div>
        <nav className="flex items-center gap-6 text-xs font-bold uppercase tracking-wider text-[#111111]/80">
          <a href="#reels" className="hover:text-[#FF5400] transition-colors">Examples</a>
          <a href="#pricing" className="hover:text-[#FF5400] transition-colors">Packages</a>
          <a
            href="#contact"
            className="px-4 py-2 rounded-full bg-[#FF5400] text-white hover:bg-[#FF5400]/90 transition-all font-bold text-xs"
          >
            Get High ROAS
          </a>
        </nav>
      </header>

      {/* Hero */}
      <section className="px-6 sm:px-12 pt-16 pb-24 border-b border-[#111111]/10">
        <div className="max-w-6xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#FFD9C7] text-[#FF5400] text-xs font-bold uppercase tracking-wider mb-6 border border-[#FF5400]/20">
            <Flame className="w-3.5 h-3.5" />
            <span>High-Converting Video Ads For TikTok & Meta</span>
          </div>
          <h1 className="text-5xl sm:text-7xl lg:text-8xl font-black uppercase tracking-tight leading-[0.92] mb-8">
            Stop making ads. <br />
            <span className="text-[#FF5400]">Make videos</span> <br />
            people actually finish.
          </h1>
          <p className="max-w-2xl text-lg sm:text-xl text-[#111111]/70 leading-relaxed font-normal mb-12">
            I craft scroll-stopping UGC ads that look native, evoke primal curiosity, and reliably slash customer acquisition costs for consumer brands.
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-10 border-t border-[#111111]/10 font-mono">
            <div>
              <p className="text-4xl font-black text-[#FF5400]">220+</p>
              <p className="text-xs uppercase text-[#111111]/60 mt-1">Paid Ads Produced</p>
            </div>
            <div>
              <p className="text-4xl font-black text-[#111111]">4.8x</p>
              <p className="text-xs uppercase text-[#111111]/60 mt-1">Average ROAS Boost</p>
            </div>
            <div>
              <p className="text-4xl font-black text-[#FF5400]">14.5%</p>
              <p className="text-xs uppercase text-[#111111]/60 mt-1">3s Hook Retain Rate</p>
            </div>
            <div>
              <p className="text-4xl font-black text-[#111111]">3 Days</p>
              <p className="text-xs uppercase text-[#111111]/60 mt-1">Lighting Fast Turnaround</p>
            </div>
          </div>
        </div>
      </section>

      {/* Reel Showcase */}
      <section id="reels" className="px-6 sm:px-12 py-20 bg-white border-b border-[#111111]/10">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
            <div>
              <span className="text-xs font-mono text-[#FF5400] uppercase tracking-widest block mb-2">(01) Winning Ads</span>
              <h2 className="text-4xl sm:text-5xl font-black uppercase tracking-tight">Recent High-Converting Creatives</h2>
            </div>
            <p className="text-sm text-[#111111]/60 font-mono mt-4 md:mt-0">Raw scripts and breakdown decks included</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {REELS.map((reel) => (
              <div key={reel.brand} className="group rounded-3xl bg-[#FDF8F5] border border-[#111111]/10 overflow-hidden flex flex-col justify-between">
                <div className="aspect-[9/14] bg-stone-200 relative overflow-hidden">
                  <img src={reel.image} alt={reel.brand} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                  <div className="absolute top-4 left-4 bg-black/80 backdrop-blur-md px-3 py-1 rounded-full text-xs font-mono text-[#FF5400] font-bold">
                    {reel.roas}
                  </div>
                  <div className="absolute bottom-4 right-4 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-xs font-mono text-black font-bold">
                    {reel.views}
                  </div>
                </div>
                <div className="p-6">
                  <span className="text-xs font-mono font-bold text-[#FF5400] uppercase block mb-1">{reel.brand}</span>
                  <p className="text-base font-bold text-[#111111] italic leading-snug mb-4">
                    {reel.hook}
                  </p>
                  <a href="#contact" className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#FF5400] hover:text-[#111111]">
                    <span>Watch Full Ad Cut</span>
                    <Play className="w-3 h-3 fill-current" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Packages */}
      <section id="pricing" className="px-6 sm:px-12 py-20 bg-[#FDF8F5] border-b border-[#111111]/10">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-xs font-mono text-[#FF5400] uppercase tracking-widest block mb-2">(02) Rates & Packages</span>
            <h2 className="text-4xl sm:text-5xl font-black uppercase tracking-tight">Predictable Creative Pricing</h2>
            <p className="text-sm text-[#111111]/60 mt-2">Zero hidden licensing royalties. Full commercial ad rights.</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
            {PACKAGES.map((pkg) => (
              <div
                key={pkg.title}
                className={`p-8 rounded-3xl flex flex-col justify-between transition-all ${
                  pkg.popular
                    ? 'bg-[#111111] text-white shadow-2xl scale-[1.03] border-2 border-[#FF5400]'
                    : 'bg-white text-[#111111] border border-[#111111]/10'
                }`}
              >
                <div>
                  {pkg.popular && (
                    <span className="inline-block px-3 py-1 rounded-full bg-[#FF5400] text-white text-[11px] font-bold uppercase tracking-wider mb-4">
                      Best For Scale
                    </span>
                  )}
                  <h3 className="text-2xl font-black tracking-tight mb-1">{pkg.title}</h3>
                  <span className={`text-xs block mb-4 font-mono ${pkg.popular ? 'text-white/70' : 'text-[#111111]/60'}`}>
                    {pkg.turnaround}
                  </span>
                  <div className="flex items-baseline gap-1 mb-6">
                    <span className="text-5xl font-black tracking-tight font-mono">{pkg.price}</span>
                  </div>
                  <div className={`space-y-3 pt-6 border-t ${pkg.popular ? 'border-white/10' : 'border-[#111111]/10'}`}>
                    {pkg.includes.map((inc) => (
                      <div key={inc} className="flex items-center gap-2.5 text-xs font-medium">
                        <Check className={`w-4 h-4 shrink-0 ${pkg.popular ? 'text-[#FF5400]' : 'text-[#FF5400]'}`} />
                        <span>{inc}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="pt-8">
                  <a
                    href="#contact"
                    className={`block w-full py-3.5 rounded-xl text-center text-xs font-bold uppercase tracking-wider transition-all ${
                      pkg.popular
                        ? 'bg-[#FF5400] text-white hover:bg-[#FF5400]/90 shadow-lg'
                        : 'bg-[#111111] text-white hover:bg-[#111111]/90'
                    }`}
                  >
                    Book This Package
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="px-6 sm:px-12 py-20 bg-[#111111] text-white text-center">
        <div className="max-w-4xl mx-auto">
          <span className="text-xs font-mono text-[#FF5400] uppercase tracking-widest block mb-4">Let's Crush Your Ad Targets</span>
          <h2 className="text-4xl sm:text-6xl font-black uppercase tracking-tight mb-6">
            Send Me Your Product & We'll Film This Week
          </h2>
          <p className="text-white/70 max-w-xl mx-auto mb-10 text-base font-light">
            Average production pipeline from sample delivery to final high-resolution ad cut is only 72 hours.
          </p>
          <a
            href="mailto:jake@jakeugc.com"
            className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-[#FF5400] text-white font-mono font-bold text-sm uppercase tracking-wider hover:bg-[#FF5400]/90 transition-all shadow-xl"
          >
            <span>jake@jakeugc.com</span>
            <ArrowRight className="w-4 h-4" />
          </a>
          <div className="mt-16 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between text-xs font-mono text-white/40">
            <span>© {new Date().getFullYear()} Jake UGC Ads. All rights reserved.</span>
            <span>Miami • Los Angeles</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
