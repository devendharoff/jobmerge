'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, ArrowRight, Home, Building2, Key, Shield, MapPin, Phone } from 'lucide-react';

const PROPERTIES = [
  {
    title: 'The Bel-Air Glass Pavilion',
    location: 'Bel-Air, Los Angeles',
    price: '$28,500,000',
    specs: '6 Beds • 9 Baths • 11,400 Sq Ft',
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80',
    status: 'Private Exclusive'
  },
  {
    title: 'TriBeCa Cast-Iron Penthouse',
    location: 'Franklin Street, Manhattan',
    price: '$19,250,000',
    specs: '4 Beds • 5.5 Baths • 6,200 Sq Ft Terrace',
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80',
    status: 'Active Offering'
  },
  {
    title: 'Pacific Coast Oceanfront Compound',
    location: 'Malibu Colony, California',
    price: '$34,000,000',
    specs: '5 Beds • 7 Baths • Private Beach Access',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
    status: 'Off-Market Pocket'
  }
];

export default function View_real_estate_agent_personal_website_anderson() {
  return (
    <div className="min-h-screen bg-[#0A0A0A] text-[#F7F6F3] selection:bg-[#FA6E43] selection:text-white font-sans antialiased overflow-x-hidden">
      {/* Navbar */}
      <header className="sticky top-0 z-50 bg-[#0A0A0A]/90 backdrop-blur-md border-b border-white/10 px-6 sm:px-12 py-5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="w-2.5 h-2.5 rounded-full bg-[#FA6E43]" />
          <span className="font-bold text-sm tracking-widest uppercase">ANDERSON ESTATES</span>
          <span className="text-xs text-[#D9D7D2]/50 font-mono hidden sm:inline">/ PRIME RESIDENTIAL</span>
        </div>
        <nav className="flex items-center gap-6 text-xs font-mono uppercase tracking-wider text-[#D9D7D2]/80">
          <a href="#portfolio" className="hover:text-[#FA6E43] transition-colors">Portfolios</a>
          <a href="#stats" className="hover:text-[#FA6E43] transition-colors">Track Record</a>
          <a
            href="#contact"
            className="px-4 py-2 rounded-full bg-[#FA6E43] text-white hover:bg-[#FA6E43]/90 transition-all font-bold"
          >
            Private Inquiries
          </a>
        </nav>
      </header>

      {/* Hero */}
      <section className="px-6 sm:px-12 pt-16 pb-24 border-b border-white/10">
        <div className="max-w-6xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 text-[#FA6E43] text-xs font-mono uppercase tracking-widest mb-6 border border-white/10">
            <Building2 className="w-3.5 h-3.5" />
            <span>Discretionary Representation For High-Net-Worth Buyers & Sellers</span>
          </div>
          <h1 className="text-5xl sm:text-7xl lg:text-8xl font-black uppercase tracking-tight leading-[0.92] mb-8 font-serif">
            Iconic Spaces. <br />
            <span className="text-[#FA6E43] font-sans font-black italic">Unrivaled Discretion.</span> <br />
            Global Reach.
          </h1>
          <p className="max-w-2xl text-lg sm:text-xl text-[#D9D7D2]/70 leading-relaxed font-light mb-12">
            Representing the world’s most discerning collectors, family offices, and executives in procuring landmark residential real estate.
          </p>

          <div id="stats" className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-10 border-t border-white/10 font-mono">
            <div>
              <p className="text-3xl font-black text-[#FA6E43]">$240M+</p>
              <p className="text-xs uppercase text-[#D9D7D2]/60 mt-1">Closed Volume</p>
            </div>
            <div>
              <p className="text-3xl font-black text-white">14 Days</p>
              <p className="text-xs uppercase text-[#D9D7D2]/60 mt-1">Avg Days On Market</p>
            </div>
            <div>
              <p className="text-3xl font-black text-[#FA6E43]">68%</p>
              <p className="text-xs uppercase text-[#D9D7D2]/60 mt-1">Off-Market Deals</p>
            </div>
            <div>
              <p className="text-3xl font-black text-white">#1</p>
              <p className="text-xs uppercase text-[#D9D7D2]/60 mt-1">Boutique Luxury Rank</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Properties */}
      <section id="portfolio" className="px-6 sm:px-12 py-20 border-b border-white/10">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
            <div>
              <span className="text-xs font-mono text-[#FA6E43] uppercase tracking-widest block mb-2">(01) Curated Offerings</span>
              <h2 className="text-4xl sm:text-5xl font-black uppercase tracking-tight">Active & Off-Market Portfolios</h2>
            </div>
            <p className="text-sm font-mono text-[#D9D7D2]/50 mt-4 md:mt-0">Private showings coordinated upon vetting</p>
          </div>

          <div className="space-y-12">
            {PROPERTIES.map((prop) => (
              <div
                key={prop.title}
                className="group rounded-3xl bg-[#141414] border border-white/10 overflow-hidden grid grid-cols-1 lg:grid-cols-12 gap-8 items-center p-6 sm:p-8 hover:border-[#FA6E43] transition-all"
              >
                <div className="lg:col-span-7 aspect-[16/10] rounded-2xl overflow-hidden bg-black relative">
                  <img
                    src={prop.image}
                    alt={prop.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute top-4 left-4 bg-black/80 backdrop-blur-md px-3.5 py-1 rounded-full text-xs font-mono text-[#FA6E43]">
                    {prop.status}
                  </div>
                </div>
                <div className="lg:col-span-5 flex flex-col justify-between h-full space-y-6">
                  <div>
                    <div className="flex items-center gap-2 text-xs font-mono text-[#FA6E43] mb-2">
                      <MapPin className="w-3.5 h-3.5" />
                      <span>{prop.location}</span>
                    </div>
                    <h3 className="text-3xl font-bold font-serif mb-2 tracking-tight text-white">{prop.title}</h3>
                    <p className="text-sm font-mono text-[#D9D7D2]/60 mb-6">{prop.specs}</p>
                    <p className="text-4xl font-black text-white font-mono">{prop.price}</p>
                  </div>
                  <div className="pt-6 border-t border-white/10">
                    <a
                      href="#contact"
                      className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-widest text-[#FA6E43] hover:text-white transition-colors"
                    >
                      <span>Request Dossier & Floorplans</span>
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
      <footer id="contact" className="px-6 sm:px-12 py-20 bg-[#050505] text-center">
        <div className="max-w-4xl mx-auto">
          <span className="text-xs font-mono text-[#FA6E43] uppercase tracking-widest block mb-4">Confidential Advisory</span>
          <h2 className="text-4xl sm:text-6xl font-black uppercase font-serif tracking-tight mb-6">
            Inquire About Private Acquisitions
          </h2>
          <p className="text-[#D9D7D2]/70 max-w-xl mx-auto mb-10 text-base font-light">
            Whether preparing a legacy asset for confidential disposition or seeking non-public pocket listings, our advisory team is at your service.
          </p>
          <a
            href="mailto:concierge@andersonestates.com"
            className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-[#FA6E43] text-white font-mono font-bold text-sm uppercase tracking-wider hover:bg-[#FA6E43]/90 transition-all shadow-xl"
          >
            <span>concierge@andersonestates.com</span>
            <ArrowRight className="w-4 h-4" />
          </a>
          <div className="mt-16 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between text-xs font-mono text-[#D9D7D2]/40">
            <span>© {new Date().getFullYear()} Anderson Estates Advisory LLC. All rights reserved.</span>
            <span>Los Angeles • New York • Miami • Aspen</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
