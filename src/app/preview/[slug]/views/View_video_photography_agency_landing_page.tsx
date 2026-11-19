'use client';

import React, { useState, useEffect } from 'react';
import { 
  ArrowRight, 
  ArrowUpRight, 
  Sparkles, 
  Camera, 
  Film, 
  Menu, 
  X
} from 'lucide-react';

export default function View_video_photography_agency_landing_page() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    const linkId = 'photo-fonts';
    if (!document.getElementById(linkId)) {
      const link = document.createElement('link');
      link.id = linkId;
      link.rel = 'stylesheet';
      link.href = 'https://fonts.googleapis.com/css2?family=Parkinsans:wght@400;500;600;700&display=swap';
      document.head.appendChild(link);
    }
  }, []);

  const gallery = [
    {
      title: 'VOGUE SCANDINAVIA',
      category: 'Editorial Fashion',
      image: 'https://cdn.jiro.build/Photographer%20Portfolio/Images/image%201.png',
      location: 'Stockholm'
    },
    {
      title: 'PORSCHE TAYCAN REEL',
      category: 'Automotive Cinema',
      image: 'https://cdn.jiro.build/Photographer%20Portfolio/Images/image%202.png',
      location: 'Stuttgart'
    },
    {
      title: 'MONCLER GRENOBLE',
      category: 'Alpine Campaign',
      image: 'https://cdn.jiro.build/Photographer%20Portfolio/Images/image%203.png',
      location: 'Zermatt'
    },
    {
      title: 'ACNE STUDIOS FW25',
      category: 'Runway & Lookbook',
      image: 'https://cdn.jiro.build/Photographer%20Portfolio/Images/image%204.png',
      location: 'Paris'
    }
  ];

  return (
    <div className="min-h-screen bg-black text-white font-['Parkinsans',sans-serif] selection:bg-[#FF3333] selection:text-white antialiased overflow-x-hidden">
      {/* Navigation */}
      <header className="sticky top-0 z-40 bg-black/90 backdrop-blur-md border-b border-white/10 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-2xl font-bold tracking-tight text-white uppercase flex items-center">
              APEX<span className="text-[#FF3333] ml-1">STUDIO</span>
            </span>
            <span className="hidden sm:inline-block px-2.5 py-0.5 rounded-full text-[10px] font-mono uppercase tracking-widest bg-[#FF3333]/15 text-[#FF3333] border border-[#FF3333]/30">
              Commercial Photo & Film
            </span>
          </div>

          <nav className="hidden md:flex items-center gap-8 text-xs uppercase tracking-widest text-zinc-400">
            <a href="#work" className="hover:text-[#FF3333] transition-colors">Campaigns</a>
            <a href="#services" className="hover:text-[#FF3333] transition-colors">Production</a>
            <a href="#contact" className="hover:text-[#FF3333] transition-colors">Contact</a>
          </nav>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setModalOpen(true)}
              className="px-5 py-2 rounded-full bg-[#FF3333] hover:bg-[#ff4d4d] text-white text-xs font-bold uppercase tracking-widest transition-all shadow-md active:scale-95"
            >
              Book Production
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-zinc-400 hover:text-white"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden pt-4 pb-2 space-y-3 border-t border-white/10 mt-3 text-xs uppercase tracking-widest">
            <a href="#work" onClick={() => setMobileMenuOpen(false)} className="block py-1 text-zinc-300">Campaigns</a>
            <a href="#services" onClick={() => setMobileMenuOpen(false)} className="block py-1 text-zinc-300">Production</a>
            <a href="#contact" onClick={() => setMobileMenuOpen(false)} className="block py-1 text-zinc-300">Contact</a>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section className="pt-20 sm:pt-32 pb-24 px-6 max-w-7xl mx-auto">
        <div className="max-w-4xl space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FF3333]/15 border border-[#FF3333]/30 text-[#FF3333] text-xs font-mono uppercase tracking-widest">
            <span>COMMERCIAL CAMPAIGNS & CINEMA</span>
          </div>

          <h1 className="text-5xl sm:text-7xl md:text-8xl font-black uppercase tracking-tight text-white leading-[0.92]">
            CINEMATIC VISION FOR <br />
            <span className="text-[#FF3333]">ICONIC GLOBAL BRANDS.</span>
          </h1>

          <p className="text-base sm:text-xl text-zinc-400 max-w-2xl font-light leading-relaxed pt-2">
            Full-service photo and video production house shooting worldwide for luxury fashion, automotive, and commercial brand advertising.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-4">
            <button
              onClick={() => setModalOpen(true)}
              className="px-8 py-4 rounded-full bg-[#FF3333] hover:bg-[#ff4d4d] text-white font-bold text-xs uppercase tracking-widest flex items-center gap-2 transition-all shadow-lg active:scale-95"
            >
              <span>Request Production Deck</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Photo Gallery Grid */}
      <section id="work" className="py-20 px-6 max-w-7xl mx-auto border-t border-white/10">
        <div className="mb-14 flex items-center justify-between">
          <h2 className="text-3xl sm:text-5xl font-bold uppercase tracking-tight text-white">
            SELECTED CAMPAIGNS
          </h2>
          <span className="text-xs font-mono text-zinc-500 uppercase">
            PARIS · MILAN · NEW YORK
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {gallery.map((item, idx) => (
            <div key={idx} className="group relative rounded-3xl overflow-hidden bg-zinc-900 border border-white/10">
              <div className="aspect-[4/3] w-full overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent flex flex-col justify-end p-8">
                <span className="text-xs font-mono uppercase text-[#FF3333] mb-1">{item.category}</span>
                <div className="flex items-center justify-between">
                  <h3 className="text-2xl font-bold uppercase text-white">{item.title}</h3>
                  <span className="text-xs font-mono text-zinc-400">{item.location}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="py-16 px-6 border-t border-white/10 text-center bg-black">
        <div className="max-w-2xl mx-auto space-y-6">
          <h2 className="text-3xl sm:text-5xl font-black uppercase text-white">
            READY TO SHOOT?
          </h2>
          <p className="text-zinc-400 text-sm">
            Inquire about shoot availability in Europe, North America, and Asia.
          </p>
          <button
            onClick={() => setModalOpen(true)}
            className="px-8 py-3.5 rounded-full bg-[#FF3333] text-white font-bold text-xs uppercase tracking-widest hover:bg-[#ff4d4d] transition-colors"
          >
            Inquire Production →
          </button>
        </div>
      </footer>

      {/* Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in">
          <div className="relative w-full max-w-md p-8 rounded-3xl bg-[#111] border border-[#FF3333]/30 text-white shadow-2xl">
            <button
              onClick={() => setModalOpen(false)}
              className="absolute top-5 right-5 text-zinc-400 hover:text-white font-bold text-lg"
            >
              ✕
            </button>
            <span className="text-xs font-mono uppercase tracking-widest text-[#FF3333] block mb-1">
              PRODUCTION REQUEST
            </span>
            <h3 className="text-2xl font-bold uppercase tracking-wider mb-2">
              Book Shoot
            </h3>
            <form onSubmit={(e) => { e.preventDefault(); alert('Shoot inquiry submitted.'); setModalOpen(false); }} className="space-y-4">
              <div>
                <label className="text-xs font-mono uppercase text-zinc-400 block mb-1">Brand / Producer</label>
                <input required placeholder="Balenciaga Producer" className="w-full px-4 py-2.5 rounded-xl bg-black border border-white/20 text-sm focus:outline-none focus:border-[#FF3333]" />
              </div>
              <div>
                <label className="text-xs font-mono uppercase text-zinc-400 block mb-1">Shoot Location & Dates</label>
                <input required placeholder="Paris FW / May 2026" className="w-full px-4 py-2.5 rounded-xl bg-black border border-white/20 text-sm focus:outline-none focus:border-[#FF3333]" />
              </div>
              <button
                type="submit"
                className="w-full py-3.5 rounded-xl bg-[#FF3333] text-white font-bold text-xs uppercase tracking-widest hover:bg-[#ff4d4d] transition-colors mt-2"
              >
                Send Request →
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
