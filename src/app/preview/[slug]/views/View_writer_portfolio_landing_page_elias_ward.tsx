'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Plus, Minus, ArrowRight, BookOpen, Feather, Award, Mail } from 'lucide-react';

const SELECTED_WORKS = [
  {
    title: 'The Quiet Hour',
    genre: 'Novel — Fiction',
    year: '2024',
    publisher: 'Grove Atlantic',
    description: 'A haunting psychological exploration of solitude, memory, and an estranged lighthouse keeper on the storm-battered coast of Sintra.',
    awards: 'Booker International Shortlist',
    video: 'https://videos.pexels.com/video-files/8036700/8036700-sd_960_506_25fps.mp4',
    poster: 'https://images.pexels.com/videos/8036700/pexels-photo-8036700.jpeg?auto=compress&w=640'
  },
  {
    title: 'Echoes of the Tagus',
    genre: 'Essays & Cultural Criticism',
    year: '2023',
    publisher: 'Farrar, Straus and Giroux',
    description: 'Meditations on European urban transformation, architectural silence, and the changing cadence of Atlantic port cities.',
    awards: 'National Book Critics Circle Finalist',
    video: 'https://videos.pexels.com/video-files/5921007/5921007-sd_506_960_25fps.mp4',
    poster: 'https://images.pexels.com/videos/5921007/pexels-photo-5921007.jpeg?auto=compress&w=640'
  },
  {
    title: 'The Anatomy of Longing',
    genre: 'Poetics & Micro-prose',
    year: '2022',
    publisher: 'Penguin Classics Special Editions',
    description: 'A bilingual cycle of prose fragments translating untranslatable Portuguese saudade into contemporary lyrical form.',
    awards: 'European Poetry Prize Winner',
    video: 'https://videos.pexels.com/video-files/6580026/6580026-sd_506_960_25fps.mp4',
    poster: 'https://images.pexels.com/videos/6580026/pexels-photo-6580026.jpeg?auto=compress&w=640'
  }
];

const SERVICES = [
  {
    num: '01',
    title: 'Literary & Commercial Fiction',
    desc: 'Full-length novels, novella development, narrative architecture, and ghostwriting for visionary storytellers.',
    rate: 'From $12,000 / manuscript'
  },
  {
    num: '02',
    title: 'High-Impact Brand Prose',
    desc: 'Manifestos, founder origin essays, luxury brand books, and cultural anthems that refuse to sound like marketing.',
    rate: 'From $4,500 / assignment'
  },
  {
    num: '03',
    title: 'Editorial Directorship & Curation',
    desc: 'Shaping monographs, literary journals, longform journalism series, and bespoke print publications.',
    rate: 'From $6,000 / month'
  }
];

const FAQS = [
  {
    q: 'How do you approach ghostwriting and confidential manuscripts?',
    a: 'Every project operates under rigorous NDAs. The author voice is distilled through extensive oral history interviews and linguistic indexing to guarantee authentic cadence.'
  },
  {
    q: 'What is your availability for commercial brand manifestos?',
    a: 'I take on a strictly limited cadence of two commercial brand clients per quarter to ensure undivided focus alongside active novel projects.'
  },
  {
    q: 'Can you provide rights clearance and international translation support?',
    a: 'Yes, literary representations are co-managed with global agencies across London, New York, and Paris with full translation licensing.'
  }
];

export default function View_writer_portfolio_landing_page_elias_ward() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [activeWork, setActiveWork] = useState(0);

  return (
    <div className="min-h-screen bg-[#0F0E0C] text-[#F3EEE5] selection:bg-[#E5383B] selection:text-white font-sans antialiased overflow-x-hidden">
      {/* Top Bar */}
      <header className="sticky top-0 z-50 bg-[#0F0E0C]/90 backdrop-blur-md border-b border-[#F3EEE5]/10 px-6 sm:px-12 py-5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="w-2.5 h-2.5 rounded-full bg-[#E5383B] animate-pulse" />
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#F3EEE5]/80">Elias Ward</span>
          <span className="hidden sm:inline text-xs text-[#F3EEE5]/40 font-mono">/ Lisbon, PT</span>
        </div>
        <nav className="flex items-center gap-6 text-xs font-mono tracking-widest uppercase text-[#F3EEE5]/70">
          <a href="#work" className="hover:text-[#E5383B] transition-colors">Works</a>
          <a href="#about" className="hover:text-[#E5383B] transition-colors">About</a>
          <a href="#services" className="hover:text-[#E5383B] transition-colors">Services</a>
          <a href="#contact" className="px-3.5 py-1.5 rounded-full bg-[#E5383B] text-white hover:bg-[#E5383B]/90 transition-colors">
            Inquire
          </a>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="relative px-6 sm:px-12 pt-16 pb-24 border-b border-[#F3EEE5]/10">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.25em] text-[#E5383B] mb-6">
            <Feather className="w-4 h-4" />
            <span>Novelist, Essayist & Brand Stylist</span>
          </div>
          <h1 className="text-5xl sm:text-7xl lg:text-8xl font-black uppercase tracking-tight leading-[0.92] mb-8 font-serif">
            Words that stay. <br />
            <span className="text-[#F3EEE5]/40 italic font-light lowercase">Stories that endure.</span>
          </h1>
          <p className="max-w-2xl text-lg sm:text-xl text-[#F3EEE5]/70 leading-relaxed font-light mb-12">
            Author of three critically acclaimed books and voice of discerning luxury, architectural, and literary publications across Europe and North America.
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-8 border-t border-[#F3EEE5]/10">
            <div>
              <p className="text-3xl font-black font-serif text-[#E5383B]">03</p>
              <p className="text-xs font-mono uppercase text-[#F3EEE5]/60 mt-1">Published Titles</p>
            </div>
            <div>
              <p className="text-3xl font-black font-serif text-[#E5383B]">14</p>
              <p className="text-xs font-mono uppercase text-[#F3EEE5]/60 mt-1">Literary Awards</p>
            </div>
            <div>
              <p className="text-3xl font-black font-serif text-[#E5383B]">120K+</p>
              <p className="text-xs font-mono uppercase text-[#F3EEE5]/60 mt-1">Copies Read</p>
            </div>
            <div>
              <p className="text-3xl font-black font-serif text-[#E5383B]">9</p>
              <p className="text-xs font-mono uppercase text-[#F3EEE5]/60 mt-1">Languages Translated</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Video Work */}
      <section id="work" className="px-6 sm:px-12 py-20 border-b border-[#F3EEE5]/10">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
            <div>
              <span className="text-xs font-mono text-[#E5383B] uppercase tracking-widest block mb-2">(01) Selected Publications</span>
              <h2 className="text-4xl sm:text-5xl font-black uppercase font-serif tracking-tight">Canonical Works</h2>
            </div>
            <p className="text-sm font-mono text-[#F3EEE5]/50 mt-4 md:mt-0">Click any title to review trailer & synopsis</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 space-y-4">
              {SELECTED_WORKS.map((work, idx) => (
                <div
                  key={work.title}
                  onClick={() => setActiveWork(idx)}
                  className={`p-6 rounded-2xl cursor-pointer transition-all border ${
                    activeWork === idx
                      ? 'bg-[#1b1a17] border-[#E5383B] text-white shadow-xl'
                      : 'bg-[#12110e] border-[#F3EEE5]/10 hover:border-[#F3EEE5]/30 text-[#F3EEE5]/70'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-mono text-[#E5383B]">{work.year}</span>
                    <span className="text-xs font-mono text-[#F3EEE5]/50 uppercase">{work.publisher}</span>
                  </div>
                  <h3 className="text-2xl font-bold font-serif mb-1">{work.title}</h3>
                  <p className="text-xs text-[#F3EEE5]/60 mb-3">{work.genre}</p>
                  <p className="text-sm text-[#F3EEE5]/80 leading-relaxed font-light">{work.description}</p>
                  <div className="mt-4 pt-3 border-t border-[#F3EEE5]/10 flex items-center justify-between text-xs font-mono text-[#E5383B]">
                    <span>{work.awards}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </div>
                </div>
              ))}
            </div>

            <div className="lg:col-span-7 sticky top-28">
              <div className="relative aspect-[16/10] rounded-3xl overflow-hidden bg-black border border-[#F3EEE5]/15 shadow-2xl">
                <video
                  key={SELECTED_WORKS[activeWork].video}
                  src={SELECTED_WORKS[activeWork].video}
                  poster={SELECTED_WORKS[activeWork].poster}
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20 p-8 flex flex-col justify-end">
                  <div className="bg-[#0F0E0C]/80 backdrop-blur-md p-6 rounded-2xl border border-white/10 max-w-lg">
                    <p className="text-xs font-mono text-[#E5383B] uppercase tracking-widest mb-1">
                      {SELECTED_WORKS[activeWork].publisher} • {SELECTED_WORKS[activeWork].year}
                    </p>
                    <h4 className="text-2xl font-bold font-serif text-white">{SELECTED_WORKS[activeWork].title}</h4>
                    <p className="text-xs text-white/70 mt-1">{SELECTED_WORKS[activeWork].description}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services / Commissioning */}
      <section id="services" className="px-6 sm:px-12 py-20 bg-[#141310] border-b border-[#F3EEE5]/10">
        <div className="max-w-6xl mx-auto">
          <div className="mb-14">
            <span className="text-xs font-mono text-[#E5383B] uppercase tracking-widest block mb-2">(02) Commissioning & Advisory</span>
            <h2 className="text-4xl sm:text-5xl font-black uppercase font-serif tracking-tight">Writing For Visionaries</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {SERVICES.map((srv) => (
              <div key={srv.num} className="p-8 rounded-3xl bg-[#0F0E0C] border border-[#F3EEE5]/10 flex flex-col justify-between">
                <div>
                  <span className="text-sm font-mono text-[#E5383B] font-bold block mb-4">{srv.num}</span>
                  <h3 className="text-2xl font-bold font-serif mb-3 leading-snug">{srv.title}</h3>
                  <p className="text-sm text-[#F3EEE5]/70 leading-relaxed font-light mb-6">{srv.desc}</p>
                </div>
                <div className="pt-6 border-t border-[#F3EEE5]/10">
                  <span className="text-xs font-mono text-[#F3EEE5]/60 block mb-1">Engagement</span>
                  <span className="text-base font-bold font-mono text-[#E5383B]">{srv.rate}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="px-6 sm:px-12 py-20 border-b border-[#F3EEE5]/10">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-xs font-mono text-[#E5383B] uppercase tracking-widest block mb-2">(03) Details & Inquiries</span>
            <h2 className="text-3xl sm:text-4xl font-black uppercase font-serif">Frequently Asked Questions</h2>
          </div>
          <div className="space-y-4">
            {FAQS.map((faq, idx) => (
              <div key={faq.q} className="border border-[#F3EEE5]/10 rounded-2xl overflow-hidden bg-[#12110e]">
                <button
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                  className="w-full p-6 text-left flex items-center justify-between text-base font-medium font-serif"
                >
                  <span>{faq.q}</span>
                  {openFaq === idx ? <Minus className="w-5 h-5 text-[#E5383B]" /> : <Plus className="w-5 h-5 text-[#F3EEE5]/50" />}
                </button>
                <AnimatePresence>
                  {openFaq === idx && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="px-6 pb-6 text-sm text-[#F3EEE5]/70 leading-relaxed font-light"
                    >
                      {faq.a}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Footer */}
      <footer id="contact" className="px-6 sm:px-12 py-20 bg-[#0A0908] text-center">
        <div className="max-w-4xl mx-auto">
          <span className="text-xs font-mono text-[#E5383B] uppercase tracking-[0.25em] block mb-4">Let's craft prose that lasts</span>
          <h2 className="text-4xl sm:text-6xl font-black uppercase font-serif tracking-tight mb-8">
            Begin A Literary Commission
          </h2>
          <p className="text-[#F3EEE5]/70 max-w-xl mx-auto mb-10 text-base font-light">
            Whether for international book rights, confidential ghostwriting, or cultural brand prose, direct inquiries receive response within 48 hours.
          </p>
          <a
            href="mailto:elias@wardliterary.com"
            className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-[#E5383B] text-white font-mono text-sm uppercase tracking-widest font-bold hover:bg-[#E5383B]/90 transition-transform hover:scale-105"
          >
            <Mail className="w-4 h-4" />
            <span>elias@wardliterary.com</span>
          </a>
          <div className="mt-16 pt-8 border-t border-[#F3EEE5]/10 flex flex-col sm:flex-row items-center justify-between text-xs font-mono text-[#F3EEE5]/40">
            <span>© {new Date().getFullYear()} Elias Ward Literary. All rights reserved.</span>
            <span>Lisbon • London • New York</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
