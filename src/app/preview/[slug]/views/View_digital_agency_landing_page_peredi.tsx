'use client';

import React, { useState, useEffect } from 'react';
import { 
  ArrowRight, 
  ArrowUpRight, 
  Sparkles, 
  Check, 
  Layers, 
  Target, 
  Menu, 
  X,
  Globe
} from 'lucide-react';

export default function View_digital_agency_landing_page_peredi() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    const linkId = 'peredi-fonts';
    if (!document.getElementById(linkId)) {
      const link = document.createElement('link');
      link.id = linkId;
      link.rel = 'stylesheet';
      link.href = 'https://fonts.googleapis.com/css2?family=Oswald:wght@300;400;500;600;700&display=swap';
      document.head.appendChild(link);
    }
  }, []);

  const projects = [
    {
      title: 'AETHEL ARCHITECTURE',
      category: 'Digital Flagship · 3D Experience',
      image: 'https://cdn.jiro.build/Peredi/image/1.png',
      year: '2025'
    },
    {
      title: 'MONOLITH WATCHWORKS',
      category: 'E-commerce Architecture · WebGL',
      image: 'https://cdn.jiro.build/Peredi/image/2.png',
      year: '2024'
    }
  ];

  return (
    <div className="min-h-screen bg-[#0b0c0a] text-[#F5F5F5] font-['Oswald',sans-serif] selection:bg-[#E2C385] selection:text-black antialiased overflow-x-hidden">
      {/* Background Moss Texture */}
      <div 
        className="fixed inset-0 bg-cover bg-center opacity-15 pointer-events-none -z-10"
        style={{ backgroundImage: 'url(https://cdn.jiro.build/Peredi/image/moss-background.jpg)' }}
      />

      {/* Header */}
      <header className="sticky top-0 z-40 bg-[#0b0c0a]/90 backdrop-blur-md border-b border-white/[0.08] px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-3xl font-bold tracking-wider text-white uppercase">
              PEREDI<span className="text-[#E2C385]">.</span>
            </span>
            <span className="hidden sm:inline-block px-2.5 py-0.5 rounded-full text-[10px] font-mono uppercase tracking-widest bg-[#E2C385]/10 text-[#E2C385] border border-[#E2C385]/30">
              Digital Flagship Studio
            </span>
          </div>

          <nav className="hidden md:flex items-center gap-8 text-xs uppercase tracking-widest text-zinc-400">
            <a href="#work" className="hover:text-[#E2C385] transition-colors">Selected Projects</a>
            <a href="#about" className="hover:text-[#E2C385] transition-colors">Philosophy</a>
            <a href="#contact" className="hover:text-[#E2C385] transition-colors">Initiate</a>
          </nav>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setModalOpen(true)}
              className="px-5 py-2.5 rounded-full bg-[#E2C385] hover:bg-[#edd49d] text-black text-xs font-bold uppercase tracking-widest transition-all shadow-md active:scale-95"
            >
              Start Commission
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
          <div className="md:hidden pt-4 pb-2 space-y-3 border-t border-white/[0.08] mt-3 text-xs uppercase tracking-widest">
            <a href="#work" onClick={() => setMobileMenuOpen(false)} className="block py-1 text-zinc-300">Selected Projects</a>
            <a href="#about" onClick={() => setMobileMenuOpen(false)} className="block py-1 text-zinc-300">Philosophy</a>
            <a href="#contact" onClick={() => setMobileMenuOpen(false)} className="block py-1 text-zinc-300">Initiate</a>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section className="pt-20 sm:pt-32 pb-24 px-6 max-w-7xl mx-auto">
        <div className="max-w-4xl space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E2C385]/10 border border-[#E2C385]/20 text-[#E2C385] text-xs font-mono uppercase tracking-widest">
            <span>HIGH-RETENTION DIGITAL ARCHITECTURE</span>
          </div>

          <h1 className="text-5xl sm:text-7xl md:text-8xl font-black uppercase tracking-tight text-white leading-[0.92]">
            MONOLITHIC DIGITAL EXPERIENCES FOR <br />
            <span className="text-[#E2C385]">VISIONARY ENTERPRISES.</span>
          </h1>

          <p className="text-base sm:text-xl text-zinc-400 max-w-2xl font-light leading-relaxed pt-2">
            Peredi builds world-class web applications, 3D interactive showrooms, and digital flagships for brands seeking dominance in the modern attention economy.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-4">
            <button
              onClick={() => setModalOpen(true)}
              className="px-8 py-4 rounded-full bg-[#E2C385] hover:bg-[#edd49d] text-black font-bold text-xs uppercase tracking-widest flex items-center gap-2 transition-all shadow-lg active:scale-95"
            >
              <span>Commission The Studio</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Projects Showcase */}
      <section id="work" className="py-20 px-6 max-w-7xl mx-auto border-t border-white/[0.08]">
        <div className="mb-14">
          <span className="text-xs uppercase font-mono tracking-widest text-[#E2C385] block mb-1">
            [ ARCHIVE ]
          </span>
          <h2 className="text-4xl sm:text-6xl font-bold uppercase tracking-tight text-white">
            SELECTED DIGITAL COMMISSIONS
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {projects.map((p, idx) => (
            <div key={idx} className="group space-y-4">
              <div className="relative aspect-[16/10] rounded-3xl overflow-hidden bg-zinc-900 border border-white/10">
                <img
                  src={p.image}
                  alt={p.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-black/80 text-white text-xs font-mono backdrop-blur-sm">
                  {p.year}
                </div>
              </div>
              <div className="flex items-center justify-between pt-2">
                <div>
                  <span className="text-xs font-mono uppercase text-[#E2C385]">{p.category}</span>
                  <h3 className="text-2xl font-bold uppercase text-white group-hover:text-[#E2C385] transition-colors">
                    {p.title}
                  </h3>
                </div>
                <ArrowUpRight className="w-5 h-5 text-zinc-500 group-hover:text-[#E2C385] transition-colors" />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer / CTA */}
      <footer className="bg-black text-white py-20 px-6 border-t border-white/[0.08] text-center">
        <div className="max-w-3xl mx-auto space-y-6">
          <span className="text-xs font-mono uppercase tracking-widest text-[#E2C385]">
            READY TO STAND OUT?
          </span>
          <h2 className="text-4xl sm:text-6xl font-black uppercase tracking-tight">
            LET’S BUILD YOUR DIGITAL FLAGSHIP
          </h2>
          <div className="pt-4">
            <button
              onClick={() => setModalOpen(true)}
              className="px-8 py-4 rounded-full bg-[#E2C385] text-black font-bold uppercase text-xs tracking-widest hover:bg-[#edd49d] transition-colors shadow-lg"
            >
              Initiate Project Brief →
            </button>
          </div>
        </div>
      </footer>

      {/* Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in">
          <div className="relative w-full max-w-md p-8 rounded-3xl bg-[#111] border border-[#E2C385]/30 text-white shadow-2xl">
            <button
              onClick={() => setModalOpen(false)}
              className="absolute top-5 right-5 text-zinc-400 hover:text-white font-bold text-lg"
            >
              ✕
            </button>
            <span className="text-xs font-mono uppercase tracking-widest text-[#E2C385] block mb-1">
              STUDIO INTAKE
            </span>
            <h3 className="text-2xl font-bold uppercase tracking-wider mb-2">
              Book Peredi Studio
            </h3>
            <form onSubmit={(e) => { e.preventDefault(); alert('Brief submitted to Peredi Studio.'); setModalOpen(false); }} className="space-y-4">
              <div>
                <label className="text-xs font-mono uppercase text-zinc-400 block mb-1">Client Name</label>
                <input required placeholder="Victor Vance" className="w-full px-4 py-2.5 rounded-xl bg-black border border-white/20 text-sm focus:outline-none focus:border-[#E2C385]" />
              </div>
              <div>
                <label className="text-xs font-mono uppercase text-zinc-400 block mb-1">Email</label>
                <input type="email" required placeholder="victor@brand.com" className="w-full px-4 py-2.5 rounded-xl bg-black border border-white/20 text-sm focus:outline-none focus:border-[#E2C385]" />
              </div>
              <button
                type="submit"
                className="w-full py-3.5 rounded-xl bg-[#E2C385] text-black font-bold text-xs uppercase tracking-widest hover:bg-[#edd49d] transition-colors mt-2"
              >
                Submit Project Brief →
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
