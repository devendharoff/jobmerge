'use client';

import React, { useState, useEffect } from 'react';
import { 
  ArrowRight, 
  ArrowUpRight, 
  Play, 
  Pause, 
  Sparkles, 
  Star, 
  Layers, 
  Compass, 
  Film, 
  Check, 
  ChevronDown, 
  Menu, 
  X,
  Send
} from 'lucide-react';

export default function View_motion_artist_portfolio_landing_page_matteo() {
  const [activeFilter, setActiveFilter] = useState('all');
  const [modalOpen, setModalOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    // Inject fonts
    const linkId = 'matteo-fonts';
    if (!document.getElementById(linkId)) {
      const link = document.createElement('link');
      link.id = linkId;
      link.rel = 'stylesheet';
      link.href = 'https://fonts.googleapis.com/css2?family=Big+Shoulders+Display:wght@700;800;900&family=Geist:wght@300;400;500;600;700&display=swap';
      document.head.appendChild(link);
    }
  }, []);

  const featuredWorks = [
    {
      title: 'CYBERPUNK DYSTOPIA',
      client: 'Sony Music Global',
      category: '3D Motion & CGI',
      year: '2024',
      image: 'https://cdn.jiro.build/Backer/All%20Images/services%20img%2001.webp',
      awards: 'FWA of the Day · Awwwards Site of the Day'
    },
    {
      title: 'LUMINA KINETICS',
      client: 'Nike Innovation Lab',
      category: 'Kinetic Typography',
      year: '2024',
      image: 'https://cdn.jiro.build/Backer/All%20Images/services%20img%2002.webp',
      awards: 'Behance Best in Motion'
    },
    {
      title: 'NEO-TOKYO DRIFT',
      client: 'Red Bull Racing',
      category: 'VFX Simulation',
      year: '2023',
      image: 'https://cdn.jiro.build/Backer/All%20Images/services%20img%2003.webp',
      awards: 'Clio Entertainment Bronze'
    },
    {
      title: 'CHRONO OBSIDIAN',
      client: 'Audemars Piguet',
      category: 'Product CGI',
      year: '2023',
      image: 'https://cdn.jiro.build/Backer/All%20Images/services%20img%2004.webp',
      awards: 'Cannes Lions Shortlist'
    }
  ];

  const services = [
    {
      num: '01',
      title: '3D CGI & ENVIRONMENT DESIGN',
      desc: 'Photorealistic world-building, procedural environments, and cinematic camera choreography in Cinema4D and Octane.'
    },
    {
      num: '02',
      title: 'KINETIC TYPOGRAPHY & BRAND MOTION',
      desc: 'High-impact motion identities that translate static branding guidelines into living, breathing digital ecosystems.'
    },
    {
      num: '03',
      title: 'COMMERCIAL ART DIRECTION & VFX',
      desc: 'Full-pipeline direction from initial storyboard moodboards to final color grade and audio synchronization.'
    },
    {
      num: '04',
      title: 'INTERACTIVE WEBGL & SHADER MOTION',
      desc: 'Real-time 3D asset optimization and custom GLSL vertex shaders tailored for high-framerate web performance.'
    }
  ];

  const testimonials = [
    {
      name: 'Elena Rostova',
      role: 'Creative Director, Sony Music',
      quote: 'Matteo brought an electric visceral aesthetic to our flagship album launch. The motion direction was nothing short of legendary.',
      avatar: 'https://cdn.jiro.build/Jahid/Extra/Img/avater%2001.png'
    },
    {
      name: 'Kenji Takahashi',
      role: 'Design Lead, Nike Tokyo',
      quote: 'His kinetic typography systems pushed our campaign into stratosphere. Effortless communication, unmatched taste, and flawless technical execution.',
      avatar: 'https://cdn.jiro.build/Jahid/Extra/Img/avater%2002.png'
    }
  ];

  return (
    <div className="min-h-screen bg-[#01070B] text-[#F3EDED] font-['Geist',Inter,sans-serif] selection:bg-[#FC6003] selection:text-black antialiased overflow-x-hidden">
      {/* Top Banner Navigation */}
      <header className="sticky top-0 z-40 bg-[#01070B]/90 backdrop-blur-md border-b border-white/[0.08] px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="font-['Big_Shoulders_Display',sans-serif] text-3xl font-black tracking-wider text-white uppercase">
              MATTEO<span className="text-[#FC6003]">.</span>BACKER
            </span>
            <span className="hidden sm:inline-block px-2.5 py-0.5 rounded-full text-[10px] font-mono uppercase tracking-widest bg-[#FC6003]/10 text-[#FC6003] border border-[#FC6003]/20">
              Motion Director & CGI Artist
            </span>
          </div>

          <nav className="hidden md:flex items-center gap-8 text-xs font-mono uppercase tracking-widest text-zinc-400">
            <a href="#work" className="hover:text-[#FC6003] transition-colors">Selected Work</a>
            <a href="#about" className="hover:text-[#FC6003] transition-colors">Philosophy</a>
            <a href="#services" className="hover:text-[#FC6003] transition-colors">Disciplines</a>
            <a href="#contact" className="hover:text-[#FC6003] transition-colors">Transmission</a>
          </nav>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setModalOpen(true)}
              className="px-5 py-2.5 rounded-full bg-[#FC6003] hover:bg-[#ff711e] text-black text-xs font-bold uppercase tracking-widest transition-all shadow-[0_0_20px_rgba(252,96,3,0.3)] active:scale-95"
            >
              Start Project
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
          <div className="md:hidden pt-4 pb-2 space-y-3 border-t border-white/[0.08] mt-3 text-xs font-mono uppercase tracking-widest">
            <a href="#work" onClick={() => setMobileMenuOpen(false)} className="block py-1 text-zinc-300">Selected Work</a>
            <a href="#about" onClick={() => setMobileMenuOpen(false)} className="block py-1 text-zinc-300">Philosophy</a>
            <a href="#services" onClick={() => setMobileMenuOpen(false)} className="block py-1 text-zinc-300">Disciplines</a>
            <a href="#contact" onClick={() => setMobileMenuOpen(false)} className="block py-1 text-zinc-300">Transmission</a>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section className="relative min-h-[85vh] flex items-center justify-center px-6 py-20 overflow-hidden border-b border-white/[0.08]">
        {/* Background Graphic */}
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-30 pointer-events-none"
          style={{ backgroundImage: 'url(https://cdn.jiro.build/Backer/All%20Images/header%20bg%20backer.webp)' }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#01070B] via-transparent to-[#01070B]/80 pointer-events-none" />

        <div className="max-w-7xl mx-auto w-full relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-8 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FC6003]/10 border border-[#FC6003]/30 text-[#FC6003] text-xs font-mono uppercase tracking-widest">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Available for Select Global Commissions 2025–2026</span>
            </div>

            <h1 className="font-['Big_Shoulders_Display',sans-serif] text-6xl sm:text-8xl md:text-9xl font-black uppercase tracking-tight text-white leading-[0.88]">
              CRAFTING VISCERAL <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FC6003] via-[#ff7c33] to-white">
                MOTION & CGI.
              </span>
            </h1>

            <p className="text-base sm:text-xl text-zinc-400 max-w-2xl font-light leading-relaxed">
              Operating at the bleeding edge of 3D motion design, procedural simulation, and cinematic direction for visionary brands, artists, and culture makers worldwide.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-4">
              <button
                onClick={() => setModalOpen(true)}
                className="px-8 py-4 rounded-full bg-[#FC6003] hover:bg-[#ff711e] text-black font-bold text-xs uppercase tracking-widest font-mono flex items-center gap-2 transition-all shadow-[0_0_30px_rgba(252,96,3,0.35)] active:scale-95"
              >
                <span>Initiate Commission</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <a
                href="#work"
                className="px-7 py-4 rounded-full border border-white/20 hover:border-white text-white font-mono text-xs uppercase tracking-widest transition-colors"
              >
                Watch 2025 Showreel
              </a>
            </div>
          </div>

          <div className="lg:col-span-4 relative flex justify-center">
            <div className="relative w-full max-w-[340px] aspect-[4/5] rounded-3xl overflow-hidden border border-white/10 shadow-2xl bg-[#0a0e12]">
              <img
                src="https://cdn.jiro.build/Backer/All%20Images/men%20img.webp"
                alt="Matteo Backer Portrait"
                className="w-full h-full object-cover object-top"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#01070B] via-transparent to-transparent opacity-90" />
              <div className="absolute bottom-6 left-6 right-6">
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#FC6003] block mb-1">
                  DIRECTOR PORTRAIT
                </span>
                <h3 className="font-['Big_Shoulders_Display',sans-serif] text-2xl font-bold uppercase tracking-wider text-white">
                  MATTEO BACKER
                </h3>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Works Showcase */}
      <section id="work" className="py-24 px-6 max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-16 pb-6 border-b border-white/[0.08]">
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-[#FC6003] block mb-2">
              [ 01 // SELECTED COMMISSIONS ]
            </span>
            <h2 className="font-['Big_Shoulders_Display',sans-serif] text-4xl sm:text-6xl font-black uppercase tracking-tight text-white">
              FEATURED PRODUCTIONS
            </h2>
          </div>
          <div className="text-xs font-mono text-zinc-500 uppercase tracking-widest">
            CINEMA4D · OCTANE · UNREAL · AFTER EFFECTS
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {featuredWorks.map((work, idx) => (
            <div
              key={idx}
              className="group relative rounded-3xl bg-[#0a0e13] border border-white/[0.08] hover:border-[#FC6003]/50 overflow-hidden transition-all duration-500 flex flex-col justify-between"
            >
              <div className="relative aspect-[16/10] bg-black overflow-hidden">
                <img
                  src={work.image}
                  alt={work.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-90 group-hover:opacity-100"
                />
                <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-black/70 border border-white/10 text-[10px] font-mono uppercase tracking-widest text-white backdrop-blur-sm">
                  {work.year}
                </div>
              </div>

              <div className="p-8 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono uppercase tracking-widest text-[#FC6003]">
                    {work.category}
                  </span>
                  <span className="text-xs font-mono text-zinc-500">
                    Client: {work.client}
                  </span>
                </div>

                <h3 className="font-['Big_Shoulders_Display',sans-serif] text-3xl font-black uppercase tracking-wider text-white group-hover:text-[#FC6003] transition-colors">
                  {work.title}
                </h3>

                <div className="pt-4 border-t border-white/[0.06] flex items-center justify-between text-xs font-mono text-zinc-400">
                  <span>{work.awards}</span>
                  <ArrowUpRight className="w-4 h-4 text-[#FC6003] group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Disciplines & Services */}
      <section id="services" className="py-24 px-6 bg-[#060b10] border-t border-white/[0.08]">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-2xl mb-16">
            <span className="text-xs font-mono uppercase tracking-widest text-[#FC6003] block mb-2">
              [ 02 // TECHNICAL DISCIPLINE ]
            </span>
            <h2 className="font-['Big_Shoulders_Display',sans-serif] text-4xl sm:text-6xl font-black uppercase tracking-tight text-white">
              CORE CAPABILITIES
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((s, idx) => (
              <div 
                key={idx}
                className="p-8 rounded-2xl bg-[#0a0f15] border border-white/[0.06] hover:border-[#FC6003]/40 transition-all flex flex-col justify-between space-y-6"
              >
                <div>
                  <span className="text-xs font-mono text-[#FC6003] block mb-4">{s.num} //</span>
                  <h3 className="font-['Big_Shoulders_Display',sans-serif] text-2xl font-bold uppercase tracking-wider text-white mb-3">
                    {s.title}
                  </h3>
                  <p className="text-xs text-zinc-400 leading-relaxed font-light">
                    {s.desc}
                  </p>
                </div>

                <div className="pt-4 border-t border-white/[0.04] text-[10px] font-mono text-zinc-500 uppercase">
                  ENTERPRISE GRADE // ULTRA 4K
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="max-w-2xl mb-16">
          <span className="text-xs font-mono uppercase tracking-widest text-[#FC6003] block mb-2">
            [ 03 // INDUSTRY REPUTATION ]
          </span>
          <h2 className="font-['Big_Shoulders_Display',sans-serif] text-4xl sm:text-6xl font-black uppercase tracking-tight text-white">
            CLIENT ENDORSEMENTS
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {testimonials.map((t, idx) => (
            <div 
              key={idx}
              className="p-8 rounded-3xl bg-[#080d12] border border-white/[0.08] space-y-6"
            >
              <div className="flex items-center gap-1 text-[#FC6003]">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
              </div>
              <p className="text-base text-zinc-300 font-light leading-relaxed italic">
                "{t.quote}"
              </p>
              <div className="flex items-center gap-3 pt-4 border-t border-white/[0.06]">
                <img
                  src={t.avatar}
                  alt={t.name}
                  className="w-10 h-10 rounded-full object-cover border border-white/10"
                />
                <div>
                  <h4 className="font-bold text-sm text-white">{t.name}</h4>
                  <span className="text-xs font-mono text-zinc-500">{t.role}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Final Transmission CTA */}
      <section id="contact" className="py-24 px-6 bg-gradient-to-t from-black to-[#060b10] border-t border-white/[0.08] text-center">
        <div className="max-w-3xl mx-auto space-y-6">
          <span className="text-xs font-mono uppercase tracking-widest text-[#FC6003] block">
            [ 04 // TRANSMISSION CHANNELS ]
          </span>
          <h2 className="font-['Big_Shoulders_Display',sans-serif] text-5xl sm:text-7xl md:text-8xl font-black uppercase tracking-tight text-white">
            HAVE A VISIONARY PROJECT?
          </h2>
          <p className="text-zinc-400 text-base max-w-xl mx-auto font-light">
            We are actively booking 3D motion direction, brand identities, and commercial campaigns for Q1/Q2.
          </p>
          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={() => setModalOpen(true)}
              className="w-full sm:w-auto px-10 py-4 rounded-full bg-[#FC6003] hover:bg-[#ff711e] text-black font-black uppercase tracking-widest font-mono text-xs transition-all shadow-[0_0_35px_rgba(252,96,3,0.4)]"
            >
              Initiate Project Brief
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-white/[0.08] text-xs font-mono text-zinc-500 max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
        <div>© 2026 Matteo Backer. All Rights Reserved. Motion Director & 3D Artist.</div>
        <div className="flex items-center gap-6">
          <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Instagram</a>
          <a href="https://behance.net" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Behance</a>
          <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Twitter / X</a>
        </div>
      </footer>

      {/* Brief Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in">
          <div className="relative w-full max-w-md p-8 rounded-3xl bg-[#0a0f15] border border-[#FC6003]/30 text-white shadow-2xl">
            <button
              onClick={() => setModalOpen(false)}
              className="absolute top-5 right-5 text-zinc-400 hover:text-white font-mono text-sm"
            >
              ✕ [ESC]
            </button>
            <span className="text-xs font-mono uppercase tracking-widest text-[#FC6003] block mb-1">
              TRANSMISSION INTAKE
            </span>
            <h3 className="font-['Big_Shoulders_Display',sans-serif] text-3xl font-black uppercase tracking-wider mb-2">
              Book Matteo Backer
            </h3>
            <p className="text-xs text-zinc-400 mb-6">
              Detail your brand, timeline, and creative scope.
            </p>
            <form onSubmit={(e) => { e.preventDefault(); alert('Brief submitted! Matteo will review your scope within 24 hours.'); setModalOpen(false); }} className="space-y-4">
              <div>
                <label className="text-[11px] font-mono uppercase text-zinc-400 block mb-1">Client / Agency Name</label>
                <input required placeholder="Acme Studios" className="w-full px-4 py-3 rounded-xl bg-black/60 border border-white/10 text-xs focus:border-[#FC6003] focus:outline-none" />
              </div>
              <div>
                <label className="text-[11px] font-mono uppercase text-zinc-400 block mb-1">Contact Email</label>
                <input type="email" required placeholder="director@acme.com" className="w-full px-4 py-3 rounded-xl bg-black/60 border border-white/10 text-xs focus:border-[#FC6003] focus:outline-none" />
              </div>
              <div>
                <label className="text-[11px] font-mono uppercase text-zinc-400 block mb-1">Project Discipline</label>
                <select className="w-full px-4 py-3 rounded-xl bg-black/60 border border-white/10 text-xs focus:border-[#FC6003] focus:outline-none text-zinc-300">
                  <option>3D CGI & Environment Design</option>
                  <option>Kinetic Typography & Motion Identity</option>
                  <option>Commercial Art Direction & VFX</option>
                  <option>Interactive WebGL Motion</option>
                </select>
              </div>
              <button
                type="submit"
                className="w-full py-3.5 rounded-xl bg-[#FC6003] text-black font-black font-mono text-xs uppercase tracking-widest hover:bg-[#ff711e] transition-colors mt-2"
              >
                Send Commission Brief →
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
