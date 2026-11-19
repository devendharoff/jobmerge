'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, ArrowUpRight, ArrowRight, Camera, Film, Eye, Aperture, Sparkles } from 'lucide-react';

const FILMS = [
  {
    title: 'Solitude in the Lofoten Fjords',
    genre: 'Documentary Short • 35mm Anamorphic',
    client: 'National Geographic Expeditions',
    year: '2024',
    video: 'https://videos.pexels.com/video-files/8036697/8036697-sd_506_960_25fps.mp4',
    poster: 'https://images.pexels.com/videos/8036697/pexels-photo-8036697.jpeg?auto=compress&w=640'
  },
  {
    title: 'Chronicles of Haute Horlogerie',
    genre: 'Luxury Commercial • Macro Cinema',
    client: 'Audemars Piguet',
    year: '2024',
    video: 'https://videos.pexels.com/video-files/4872863/4872863-hd_1280_720_25fps.mp4',
    poster: 'https://images.pexels.com/videos/4872863/pexels-photo-4872863.jpeg?auto=compress&w=640'
  },
  {
    title: 'Velocità: The Imola Circuit',
    genre: 'Motorsport Cinema • High-Speed Tracking',
    client: 'Scuderia Heritage',
    year: '2023',
    video: 'https://videos.pexels.com/video-files/9569673/9569673-sd_960_506_25fps.mp4',
    poster: 'https://images.pexels.com/videos/9569673/pexels-photo-9569673.jpeg?auto=compress&w=640'
  }
];

export default function View_videography_portfolio_landing_page_brooks() {
  const [activeFilm, setActiveFilm] = useState(0);

  return (
    <div className="min-h-screen bg-[#070707] text-[#ECECEC] selection:bg-[#FF8A00] selection:text-black font-sans antialiased overflow-x-hidden">
      {/* Top Nav */}
      <header className="sticky top-0 z-50 bg-[#070707]/90 backdrop-blur-md border-b border-white/10 px-6 sm:px-12 py-5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="w-2.5 h-2.5 rounded-full bg-[#FF8A00]" />
          <span className="font-mono text-sm tracking-widest uppercase font-black text-white">BROOKS.FILMS</span>
          <span className="text-xs text-[#ECECEC]/40 font-mono hidden sm:inline">// DIRECTOR OF PHOTOGRAPHY</span>
        </div>
        <nav className="flex items-center gap-6 text-xs font-mono uppercase tracking-wider text-[#ECECEC]/70">
          <a href="#films" className="hover:text-[#FF8A00] transition-colors">Films</a>
          <a href="#gear" className="hover:text-[#FF8A00] transition-colors">Rig & Glass</a>
          <a
            href="#contact"
            className="px-4 py-2 rounded-full bg-[#FF8A00] text-black hover:bg-white transition-all font-bold"
          >
            Direct Inquiries
          </a>
        </nav>
      </header>

      {/* Hero */}
      <section className="px-6 sm:px-12 pt-16 pb-24 border-b border-white/10">
        <div className="max-w-6xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 text-[#FF8A00] text-xs font-mono uppercase tracking-widest mb-6 border border-white/10">
            <Aperture className="w-3.5 h-3.5" />
            <span>ARRI Alexa Mini LF • Cooke Anamorphic /i Prime Package</span>
          </div>
          <h1 className="text-5xl sm:text-7xl lg:text-8xl font-black uppercase tracking-tight leading-[0.92] mb-8 text-white">
            Cinematic grain. <br />
            <span className="text-[#FF8A00]">Atmospheric truth.</span> <br />
            Living light.
          </h1>
          <p className="max-w-2xl text-lg sm:text-xl text-[#ECECEC]/70 leading-relaxed font-light mb-12">
            Directing and lensing narrative feature films, high-concept commercial narratives, and visceral documentaries across six continents.
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-10 border-t border-white/10 font-mono">
            <div>
              <p className="text-3xl font-black text-[#FF8A00]">14</p>
              <p className="text-xs uppercase text-[#ECECEC]/50 mt-1">Festival Selections</p>
            </div>
            <div>
              <p className="text-3xl font-black text-white">32</p>
              <p className="text-xs uppercase text-[#ECECEC]/50 mt-1">Countries Filmed</p>
            </div>
            <div>
              <p className="text-3xl font-black text-[#FF8A00]">2.39:1</p>
              <p className="text-xs uppercase text-[#ECECEC]/50 mt-1">Native Aspect Scope</p>
            </div>
            <div>
              <p className="text-3xl font-black text-white">Cannes</p>
              <p className="text-xs uppercase text-[#ECECEC]/50 mt-1">Lions Shortlist</p>
            </div>
          </div>
        </div>
      </section>

      {/* Film Slate */}
      <section id="films" className="px-6 sm:px-12 py-20 border-b border-white/10">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
            <div>
              <span className="text-xs font-mono text-[#FF8A00] uppercase tracking-widest block mb-2">(01) Directorial Slate</span>
              <h2 className="text-4xl sm:text-5xl font-black uppercase tracking-tight text-white">Selected Works In Motion</h2>
            </div>
            <p className="text-sm font-mono text-[#ECECEC]/50 mt-4 md:mt-0">Select a film to stream screening preview</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 space-y-4">
              {FILMS.map((film, idx) => (
                <div
                  key={film.title}
                  onClick={() => setActiveFilm(idx)}
                  className={`p-6 rounded-2xl cursor-pointer transition-all border ${
                    activeFilm === idx
                      ? 'bg-[#181818] border-[#FF8A00] text-white shadow-2xl'
                      : 'bg-[#101010] border-white/10 hover:border-white/20 text-[#ECECEC]/70'
                  }`}
                >
                  <div className="flex items-center justify-between text-xs font-mono text-[#FF8A00] mb-2">
                    <span>{film.client}</span>
                    <span className="text-white/40">{film.year}</span>
                  </div>
                  <h3 className="text-2xl font-bold tracking-tight mb-1 text-white">{film.title}</h3>
                  <p className="text-xs font-mono text-[#ECECEC]/60 mb-4">{film.genre}</p>
                  <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase text-[#FF8A00]">
                    <Play className="w-3.5 h-3.5 fill-current" />
                    <span>Watch Master Reel</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="lg:col-span-7 sticky top-28">
              <div className="relative aspect-[21/9] rounded-3xl overflow-hidden bg-black border border-white/15 shadow-2xl">
                <video
                  key={FILMS[activeFilm].video}
                  src={FILMS[activeFilm].video}
                  poster={FILMS[activeFilm].poster}
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20 p-8 flex flex-col justify-end">
                  <div className="bg-[#070707]/80 backdrop-blur-md p-6 rounded-2xl border border-white/10 max-w-lg">
                    <span className="text-xs font-mono text-[#FF8A00] uppercase block mb-1">
                      {FILMS[activeFilm].client} • {FILMS[activeFilm].year}
                    </span>
                    <h4 className="text-xl font-bold text-white">{FILMS[activeFilm].title}</h4>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="px-6 sm:px-12 py-20 bg-[#040404] text-center">
        <div className="max-w-4xl mx-auto">
          <span className="text-xs font-mono text-[#FF8A00] uppercase tracking-widest block mb-4">// COMMISSION A SHOOT</span>
          <h2 className="text-4xl sm:text-6xl font-black uppercase tracking-tight text-white mb-6">
            Let's Capture Light Together
          </h2>
          <p className="text-[#ECECEC]/70 max-w-xl mx-auto mb-10 text-base font-light">
            Booking director & DP availability for international commercial campaigns, music films, and cinema features.
          </p>
          <a
            href="mailto:brooks@brooksfilms.com"
            className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-[#FF8A00] text-black font-mono font-bold text-sm uppercase tracking-wider hover:bg-white transition-all shadow-xl"
          >
            <span>brooks@brooksfilms.com</span>
            <ArrowRight className="w-4 h-4" />
          </a>
          <div className="mt-16 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between text-xs font-mono text-white/40">
            <span>© {new Date().getFullYear()} Brooks Cinematic Films LLC. All rights reserved.</span>
            <span>Vancouver • London • Reyjavik</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
