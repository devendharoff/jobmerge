'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, ArrowUpRight, ArrowRight, Film, Scissors, Volume2, Sparkles, Sliders } from 'lucide-react';

const REELS = [
  {
    title: 'Red Bull Drift Formula - Shinjuku Nights',
    genre: 'High-Octane Commercial / Speed Ramping',
    year: '2024',
    runtime: '01:30',
    video: 'https://videos.pexels.com/video-files/9047462/9047462-sd_540_960_24fps.mp4',
    poster: 'https://images.pexels.com/videos/9047462/pexels-photo-9047462.jpeg?auto=compress&w=640'
  },
  {
    title: 'Nike Apex: The 24-Hour Marathoner',
    genre: 'Documentary Anthem / Match Cutting',
    year: '2024',
    runtime: '02:15',
    video: 'https://videos.pexels.com/video-files/9758362/9758362-sd_960_506_25fps.mp4',
    poster: 'https://images.pexels.com/videos/9758362/pexels-photo-9758362.jpeg?auto=compress&w=640'
  },
  {
    title: 'Cyberpunk Soundscapes - Boiler Room Tokyo',
    genre: 'Live Concert Visuals / Beat Syncing',
    year: '2023',
    runtime: '03:40',
    video: 'https://videos.pexels.com/video-files/5281641/5281641-sd_960_540_30fps.mp4',
    poster: 'https://images.pexels.com/videos/5281641/pexels-photo-5281641.jpeg?auto=compress&w=640'
  }
];

export default function View_video_editor_portfolio_website_kinetix() {
  const [activeReel, setActiveReel] = useState(0);

  return (
    <div className="min-h-screen bg-[#090A0C] text-[#EDEDED] selection:bg-[#E2F13C] selection:text-black font-sans antialiased overflow-x-hidden">
      {/* Top Bar */}
      <header className="sticky top-0 z-50 bg-[#090A0C]/90 backdrop-blur-md border-b border-white/10 px-6 sm:px-12 py-5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="w-2.5 h-2.5 rounded-full bg-[#E2F13C] animate-ping" />
          <span className="font-mono text-sm tracking-widest uppercase font-black text-white">KINETIX.EDIT</span>
          <span className="text-xs text-[#EDEDED]/40 font-mono hidden sm:inline">// 24FPS POST-SUITE</span>
        </div>
        <nav className="flex items-center gap-6 text-xs font-mono uppercase tracking-wider text-[#EDEDED]/70">
          <a href="#reels" className="hover:text-[#E2F13C] transition-colors">Showreels</a>
          <a href="#post" className="hover:text-[#E2F13C] transition-colors">Workflow</a>
          <a
            href="#contact"
            className="px-4 py-2 rounded-full bg-[#E2F13C] text-black hover:bg-white transition-all font-bold"
          >
            Book Suite
          </a>
        </nav>
      </header>

      {/* Hero */}
      <section className="px-6 sm:px-12 pt-16 pb-24 border-b border-white/10">
        <div className="max-w-6xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 text-[#E2F13C] text-xs font-mono uppercase tracking-widest mb-6 border border-white/10">
            <Scissors className="w-3.5 h-3.5" />
            <span>Commercial Video Editor & Narrative Colorist</span>
          </div>
          <h1 className="text-5xl sm:text-7xl lg:text-8xl font-black uppercase tracking-tight leading-[0.92] mb-8 text-white">
            Rhythm. Impact. <br />
            <span className="text-[#E2F13C]">Frame-accurate</span> <br />
            adrenaline.
          </h1>
          <p className="max-w-2xl text-lg sm:text-xl text-[#EDEDED]/70 leading-relaxed font-light mb-12">
            Cutting global brand anthems, festival music reels, and viral digital commercials that glue eyes to the screen from frame zero.
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-10 border-t border-white/10 font-mono">
            <div>
              <p className="text-3xl font-black text-[#E2F13C]">180+</p>
              <p className="text-xs uppercase text-[#EDEDED]/50 mt-1">Commercial Cuts</p>
            </div>
            <div>
              <p className="text-3xl font-black text-white">90M+</p>
              <p className="text-xs uppercase text-[#EDEDED]/50 mt-1">Total Broadcast Views</p>
            </div>
            <div>
              <p className="text-3xl font-black text-[#E2F13C]">DaVinci</p>
              <p className="text-xs uppercase text-[#EDEDED]/50 mt-1">Studio Certified</p>
            </div>
            <div>
              <p className="text-3xl font-black text-white">3 Days</p>
              <p className="text-xs uppercase text-[#EDEDED]/50 mt-1">First Assembly Speed</p>
            </div>
          </div>
        </div>
      </section>

      {/* Reel Showcase */}
      <section id="reels" className="px-6 sm:px-12 py-20 border-b border-white/10">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
            <div>
              <span className="text-xs font-mono text-[#E2F13C] uppercase tracking-widest block mb-2">(01) Selected Assemblies</span>
              <h2 className="text-4xl sm:text-5xl font-black uppercase tracking-tight text-white">Featured Commercial Cuts</h2>
            </div>
            <p className="text-sm font-mono text-[#EDEDED]/50 mt-4 md:mt-0">Click cut to play master preview</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 space-y-4">
              {REELS.map((reel, idx) => (
                <div
                  key={reel.title}
                  onClick={() => setActiveReel(idx)}
                  className={`p-6 rounded-2xl cursor-pointer transition-all border ${
                    activeReel === idx
                      ? 'bg-[#181a1f] border-[#E2F13C] text-white shadow-xl'
                      : 'bg-[#101216] border-white/10 hover:border-white/20 text-[#EDEDED]/70'
                  }`}
                >
                  <div className="flex items-center justify-between text-xs font-mono text-[#E2F13C] mb-2">
                    <span>{reel.runtime}</span>
                    <span className="text-white/40">{reel.year}</span>
                  </div>
                  <h3 className="text-2xl font-bold tracking-tight mb-1 text-white">{reel.title}</h3>
                  <p className="text-xs font-mono text-[#EDEDED]/60 mb-4">{reel.genre}</p>
                  <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase text-[#E2F13C]">
                    <Play className="w-3 h-3 fill-current" />
                    <span>Watch Cut</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="lg:col-span-7 sticky top-28">
              <div className="relative aspect-video rounded-3xl overflow-hidden bg-black border border-white/15 shadow-2xl">
                <video
                  key={REELS[activeReel].video}
                  src={REELS[activeReel].video}
                  poster={REELS[activeReel].poster}
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20 p-8 flex flex-col justify-end">
                  <div className="bg-[#090A0C]/80 backdrop-blur-md p-6 rounded-2xl border border-white/10 max-w-lg">
                    <span className="text-xs font-mono text-[#E2F13C] uppercase block mb-1">
                      {REELS[activeReel].genre} • {REELS[activeReel].runtime}
                    </span>
                    <h4 className="text-xl font-bold text-white">{REELS[activeReel].title}</h4>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="px-6 sm:px-12 py-20 bg-[#050607] text-center">
        <div className="max-w-4xl mx-auto">
          <span className="text-xs font-mono text-[#E2F13C] uppercase tracking-widest block mb-4">// LOCK IN YOUR POST DATES</span>
          <h2 className="text-4xl sm:text-6xl font-black uppercase tracking-tight text-white mb-6">
            Let's Cut Something Extraordinary
          </h2>
          <p className="text-[#EDEDED]/70 max-w-xl mx-auto mb-10 text-base font-light">
            Bookings open for upcoming commercial campaigns, brand documentaries, and episodic series.
          </p>
          <a
            href="mailto:edit@kinetixpost.com"
            className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-[#E2F13C] text-black font-mono font-bold text-sm uppercase tracking-wider hover:bg-white transition-all shadow-xl"
          >
            <span>edit@kinetixpost.com</span>
            <ArrowRight className="w-4 h-4" />
          </a>
          <div className="mt-16 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between text-xs font-mono text-white/40">
            <span>© {new Date().getFullYear()} Kinetix Post Studio LLC. All rights reserved.</span>
            <span>London • Los Angeles • Berlin</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
