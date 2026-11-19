'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, ArrowRight, Sparkles, Layers, Zap, Heart, Check, Mail } from 'lucide-react';

const CASE_STUDIES = [
  {
    title: 'Aura Health AI',
    client: 'Series A Clinical Platform',
    role: 'Brand Identity & Design System',
    metrics: '+340% Conversions',
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1000&q=80',
    tags: ['Visual Identity', 'Design System', '3D Motion']
  },
  {
    title: 'Solstice Capital',
    client: 'Climate Tech Fund',
    role: 'Editorial Web & Pitch Assets',
    metrics: '$85M Closed',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=80',
    tags: ['Brand Strategy', 'Web Design', 'Typography']
  },
  {
    title: 'Kinto Mobility',
    client: 'Next-Gen Urban Transit',
    role: 'Mobile UI & Marketing Web',
    metrics: '1.2M Downloads',
    image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=1000&q=80',
    tags: ['Product Design', 'Marketing UI', 'Campaign Assets']
  }
];

const CLIENT_TESTIMONIALS = [
  {
    quote: "Miles transformed our unpolished MVP into an institutional-grade brand that commanded immediate respect with tier-1 venture partners.",
    author: "Elena Rostova",
    title: "Founder & CEO, Aura Health",
    avatar: 'https://cdn.jiro.build/Miles/Image/te1.png'
  },
  {
    quote: "The rare designer who genuinely understands unit economics and growth funnel conversion just as deeply as Swiss typographic hierarchy.",
    author: "Marcus Vance",
    title: "Managing Partner, Solstice Capital",
    avatar: 'https://cdn.jiro.build/Miles/Image/te2.png'
  }
];

export default function View_brand_marketing_designer_landing_page_miles() {
  return (
    <div className="min-h-screen bg-[#efdfd1] text-[#312c2c] selection:bg-[#e83f20] selection:text-white font-sans antialiased overflow-x-hidden">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-[#efdfd1]/90 backdrop-blur-md border-b border-[#312c2c]/10 px-6 sm:px-12 py-5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="w-3 h-3 rounded-full bg-[#e83f20]" />
          <span className="font-bold text-sm tracking-tight uppercase">Miles Studio</span>
          <span className="text-xs text-[#312c2c]/60 font-mono hidden sm:inline">/ Brand & Marketing Systems</span>
        </div>
        <nav className="flex items-center gap-6 text-xs font-semibold uppercase tracking-wider text-[#312c2c]/80">
          <a href="#work" className="hover:text-[#e83f20] transition-colors">Work</a>
          <a href="#about" className="hover:text-[#e83f20] transition-colors">Philosophy</a>
          <a href="#testimonials" className="hover:text-[#e83f20] transition-colors">Testimonials</a>
          <a
            href="#contact"
            className="px-4 py-2 rounded-full bg-[#312c2c] text-white hover:bg-[#e83f20] transition-colors font-bold text-xs"
          >
            Let's Talk
          </a>
        </nav>
      </header>

      {/* Hero */}
      <section className="px-6 sm:px-12 pt-16 pb-24 border-b border-[#312c2c]/10">
        <div className="max-w-6xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/70 text-[#e83f20] text-xs font-bold uppercase tracking-wider mb-6 border border-[#312c2c]/10">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Independent Brand Director & Marketing Designer</span>
          </div>
          <h1 className="text-5xl sm:text-7xl lg:text-8xl font-black tracking-tight leading-[0.95] mb-8 text-[#312c2c]">
            I design brands <br />
            that convert visitors <br />
            into <span className="text-[#e83f20] italic font-serif">true believers.</span>
          </h1>
          <p className="max-w-2xl text-lg sm:text-xl text-[#312c2c]/75 leading-relaxed font-light mb-10">
            Partnering directly with founders and marketing leaders to design sharp visual identities, high-conversion landing systems, and bespoke digital artifacts.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <a
              href="#work"
              className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-[#e83f20] text-white font-bold text-sm tracking-wider uppercase hover:bg-[#e83f20]/90 transition-all shadow-lg"
            >
              <span>Explore Selected Work</span>
              <ArrowDownIcon className="w-4 h-4" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-7 py-4 rounded-full bg-white/80 border border-[#312c2c]/15 text-[#312c2c] font-bold text-sm tracking-wider uppercase hover:bg-white transition-all"
            >
              <span>Book Discovery Call</span>
            </a>
          </div>
        </div>
      </section>

      {/* Selected Work */}
      <section id="work" className="px-6 sm:px-12 py-20 border-b border-[#312c2c]/10">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
            <div>
              <span className="text-xs font-mono text-[#e83f20] uppercase tracking-widest block mb-2">(01) Case Studies</span>
              <h2 className="text-4xl sm:text-5xl font-black uppercase tracking-tight">Recent Outcomes</h2>
            </div>
            <p className="text-sm text-[#312c2c]/70 font-mono mt-4 md:mt-0">Every project engineered for scale</p>
          </div>

          <div className="space-y-16">
            {CASE_STUDIES.map((study, idx) => (
              <div
                key={study.title}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center p-8 sm:p-10 rounded-3xl bg-white border border-[#312c2c]/10 shadow-sm"
              >
                <div className="lg:col-span-7 aspect-[16/10] rounded-2xl overflow-hidden bg-stone-200">
                  <img
                    src={study.image}
                    alt={study.title}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <div className="lg:col-span-5 flex flex-col justify-between h-full space-y-6">
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xs font-mono font-bold text-[#e83f20] uppercase">{study.client}</span>
                      <span className="text-xs font-mono px-2.5 py-1 rounded-full bg-[#efdfd1] text-[#312c2c] font-bold">
                        {study.metrics}
                      </span>
                    </div>
                    <h3 className="text-3xl font-black tracking-tight mb-2">{study.title}</h3>
                    <p className="text-sm text-[#312c2c]/70 mb-6">{study.role}</p>
                    <div className="flex flex-wrap gap-2">
                      {study.tags.map((t) => (
                        <span key={t} className="px-3 py-1 rounded-full bg-[#efdfd1]/80 text-[#312c2c] text-xs font-medium">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="pt-6 border-t border-[#312c2c]/10">
                    <a
                      href="#contact"
                      className="inline-flex items-center gap-2 text-sm font-bold text-[#e83f20] hover:text-[#312c2c] transition-colors"
                    >
                      <span>Read Case Study</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="px-6 sm:px-12 py-20 bg-white border-b border-[#312c2c]/10">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-xs font-mono text-[#e83f20] uppercase tracking-widest block mb-2">(02) Founder Feedback</span>
            <h2 className="text-4xl sm:text-5xl font-black uppercase tracking-tight">Trusted By Fast-Growing Teams</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {CLIENT_TESTIMONIALS.map((item) => (
              <div key={item.author} className="p-8 sm:p-10 rounded-3xl bg-[#efdfd1]/40 border border-[#312c2c]/10 flex flex-col justify-between">
                <p className="text-lg text-[#312c2c] font-serif italic leading-relaxed mb-8">
                  "{item.quote}"
                </p>
                <div className="flex items-center gap-4 pt-6 border-t border-[#312c2c]/10">
                  <img src={item.avatar} alt={item.author} className="w-12 h-12 rounded-full object-cover border border-[#312c2c]/20" />
                  <div>
                    <h4 className="font-bold text-sm text-[#312c2c]">{item.author}</h4>
                    <p className="text-xs text-[#312c2c]/60">{item.title}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="px-6 sm:px-12 py-20 bg-[#312c2c] text-[#efdfd1] text-center">
        <div className="max-w-4xl mx-auto">
          <span className="text-xs font-mono text-[#e83f20] uppercase tracking-widest block mb-4">Ready To Elevate Your Brand?</span>
          <h2 className="text-4xl sm:text-6xl font-black uppercase tracking-tight mb-6">
            Let's Build Something Unforgettable
          </h2>
          <p className="text-[#efdfd1]/70 max-w-xl mx-auto mb-10 text-base font-light">
            Accepting select projects for the upcoming quarter. Drop a line to discuss scope, timelines, and deliverables.
          </p>
          <a
            href="mailto:hello@miles.design"
            className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-[#e83f20] text-white font-bold text-sm uppercase tracking-wider hover:bg-[#e83f20]/90 transition-all shadow-xl"
          >
            <Mail className="w-4 h-4" />
            <span>hello@miles.design</span>
          </a>
          <div className="mt-16 pt-8 border-t border-[#efdfd1]/10 flex flex-col sm:flex-row items-center justify-between text-xs text-[#efdfd1]/40 font-mono">
            <span>© {new Date().getFullYear()} Miles Design Studio. All rights reserved.</span>
            <span>San Francisco • Remote Worldwide</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

function ArrowDownIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
    </svg>
  );
}
