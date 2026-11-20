'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ArrowUpRight, Play, ChevronRight, Menu, X as LucideX, 
  Sparkles, Check, ArrowRight, Eye, Film, Star, Layers, Zap,
  Volume2, VolumeX, Maximize2
} from 'lucide-react';

// --- AUTHENTIC DATA & ASSETS ---
const HERO_BG = "https://cdn.jiro.build/Backer/All%20Images/header%20bg%20backer.webp";
const MEN_PORTRAIT = "https://cdn.jiro.build/Backer/All%20Images/men%20img.webp";
const ABOUT_IMG = "https://cdn.jiro.build/Backer/All%20Images/about%20img.png";
const FOOTER_IMG = "https://cdn.jiro.build/Backer/All%20Images/footer%20img.png";
const BOTTOM_NAME_SVG = "https://cdn.jiro.build/Backer/All%20SVG/bottom%20name%20svg.svg";

const SERVICES = [
  {
    id: '01',
    title: '3D Motion Design',
    category: 'Commercial & Advertising',
    desc: 'High-end kinetic visuals, procedural simulations, and Octane/Redshift renders engineered for luxury brands and tech disruptors.',
    software: 'Houdini 20 • Redshift • Cinema 4D',
    img: 'https://cdn.jiro.build/Backer/All%20Images/services%20img%2001.webp'
  },
  {
    id: '02',
    title: 'CGI & Visual Effects',
    category: 'Film & Broadcast',
    desc: 'Photorealistic particle simulations, fluid dynamics, and complex compositing for cinematic teasers and world-class product unveils.',
    software: 'Nuke • Unreal Engine 5 • Houdini',
    img: 'https://cdn.jiro.build/Backer/All%20Images/services%20img%2002.webp'
  },
  {
    id: '03',
    title: 'Kinetic Brand Systems',
    category: 'Brand Identity',
    desc: 'Dynamic design guidelines, micro-interactions, logo animation systems, and brand films that captivate audiences at first glance.',
    software: 'After Effects • C4D • Figma',
    img: 'https://cdn.jiro.build/Backer/All%20Images/services%20img%2003.webp'
  },
  {
    id: '04',
    title: 'Title Sequences & Trailers',
    category: 'Entertainment',
    desc: 'Atmospheric typography, immersive audio-visual pacing, and dramatic narratives built for film festivals, series, and high-budget games.',
    software: 'DaVinci Resolve • Premiere • C4D',
    img: 'https://cdn.jiro.build/Backer/All%20Images/services%20img%2004.webp'
  },
  {
    id: '05',
    title: 'Interactive WebGL Visuals',
    category: 'Creative Tech',
    desc: 'Real-time shaders, 3D browser choreography, and scroll-driven interactive experiences that push the boundaries of digital space.',
    software: 'Three.js • GLSL Shaders • Blender',
    img: 'https://cdn.jiro.build/Backer/All%20Images/services%20img%2005.webp'
  }
];

const SHOWCASE_WORKS = [
  {
    title: "AURA — 3D Chrono Visualizer",
    category: "3D Animation / Houdini",
    year: "2024",
    client: "Audemars Piguet",
    aspect: "Horizontal 16:9",
    thumb: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1200&auto=format&fit=crop",
    video: "https://cdn.jiro.build/Photographer%20Portfolio/videos/Video%201.avif"
  },
  {
    title: "NEO CYBER — Holographic Identity",
    category: "VFX / Octane Render",
    year: "2024",
    client: "Sony PlayStation",
    aspect: "Horizontal 16:9",
    thumb: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=1200&auto=format&fit=crop",
    video: "https://cdn.jiro.build/Photographer%20Portfolio/videos/Video%203.avif"
  },
  {
    title: "QUANTUM VELOCITY — Title Film",
    category: "Title Sequence / Cinema 4D",
    year: "2023",
    client: "Netflix Originals",
    aspect: "Horizontal 16:9",
    thumb: "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?q=80&w=1200&auto=format&fit=crop",
    video: "https://cdn.jiro.build/Photographer%20Portfolio/videos/Video%204.avif"
  },
  {
    title: "SOLARIS — Electric Supercar Launch",
    category: "Commercial / Unreal Engine 5",
    year: "2023",
    client: "Porsche Motorsport",
    aspect: "Horizontal 16:9",
    thumb: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1200&auto=format&fit=crop",
    video: "https://cdn.jiro.build/Photographer%20Portfolio/videos/Video%206.avif"
  }
];

const PROCESS_STEPS = [
  {
    number: "01.",
    title: "DISCOVERY",
    description: "I explore your vision, architectural parameters, and sonic tone in depth to establish a singular artistic direction."
  },
  {
    number: "02.",
    title: "STYLEFRAMES",
    description: "I construct cinematic 4K moodboards, lighting studies, and texture passes before committing to 3D pipeline builds."
  },
  {
    number: "03.",
    title: "ANIMATION & VFX",
    description: "I engineer keyframe pacing, particle physics, camera dynamics, and fluid simulations to infuse emotion into every frame."
  },
  {
    number: "04.",
    title: "COMPOSITING & MASTER",
    description: "Final color grade, sound integration, lens flare aberration passes, and multi-format ProRes 4444XQ mastering."
  }
];

const TESTIMONIALS = [
  {
    quote: "Matteo transformed our abstract technical vision into an emotionally transcendent launch film. The 3D simulations captivated over 12 million viewers within 48 hours.",
    author: "Elena Rostova",
    role: "Global Creative Director",
    company: "Apex Hyperdrive",
    avatar: "https://cdn.jiro.build/Jahid/Extra/Img/avater%2001.png"
  },
  {
    quote: "Working with Matteo felt like hiring an entire boutique VFX studio. His punctuality, technical mastery in Houdini, and impeccable taste made the project effortless.",
    author: "Marcus Lindqvist",
    role: "Head of Brand Experience",
    company: "Polestar Nordic",
    avatar: "https://cdn.jiro.build/Jahid/Extra/Img/avater%2002.png"
  },
  {
    quote: "A rare motion director who understands that animation must serve story, rhythm, and business conversion simultaneously. Incredible artistry.",
    author: "Sophia Laurent",
    role: "Executive Producer",
    company: "Midnight Studios Paris",
    avatar: "https://cdn.jiro.build/Jahid/Extra/Img/avater%2003.png"
  }
];

export default function View_motion_artist_portfolio_landing_page_matteo() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeService, setActiveService] = useState(0);
  const [activeStep, setActiveStep] = useState<number | null>(null);
  const [activeVideoModal, setActiveVideoModal] = useState<typeof SHOWCASE_WORKS[0] | null>(null);

  // Close modal on escape
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveVideoModal(null);
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div className="min-h-screen bg-[#01070B] text-[#F3EDED] font-sans selection:bg-[#FD4F04] selection:text-[#01070B] overflow-x-hidden antialiased">
      {/* Google Web Fonts for Authentic Big Shoulders and Geist */}
      <link 
        rel="stylesheet" 
        href="https://fonts.googleapis.com/css2?family=Big+Shoulders+Display:wght@700;800;900&family=Geist:wght@300;400;500;600;700&display=swap" 
      />

      {/* ===================================================================== */}
      {/* 1. TOP NAVIGATION BAR */}
      {/* ===================================================================== */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-[#01070B]/90 backdrop-blur-md border-b border-[#F3EDED]/10 transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 sm:h-20 flex items-center justify-between">
          {/* Logo & Identity */}
          <a href="#hero" className="flex items-center gap-3.5 group cursor-pointer select-none">
            <div className="w-9 h-9 rounded-lg bg-[#FD4F04] flex items-center justify-center font-black text-black text-sm tracking-tighter shadow-sm group-hover:scale-105 transition-transform">
              MB
            </div>
            <div className="flex flex-col">
              <span className="font-['Big_Shoulders_Display'] text-xl sm:text-2xl font-black tracking-wide uppercase leading-tight group-hover:text-[#FD4F04] transition-colors">
                Matteo Backer
              </span>
              <span className="text-[10px] sm:text-[11px] tracking-[0.2em] text-[#F3EDED]/50 uppercase font-mono leading-none mt-0.5">
                Motion Director • 3D Artist
              </span>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-8 text-xs font-semibold tracking-[0.18em] uppercase text-[#F3EDED]/70">
            <a href="#about" className="hover:text-[#FD4F04] transition-colors py-2">About</a>
            <a href="#works" className="hover:text-[#FD4F04] transition-colors py-2">Selected Works</a>
            <a href="#services" className="hover:text-[#FD4F04] transition-colors py-2">Capabilities</a>
            <a href="#process" className="hover:text-[#FD4F04] transition-colors py-2">Process</a>
            <a href="#testimonials" className="hover:text-[#FD4F04] transition-colors py-2">Reviews</a>
          </nav>

          {/* Desktop CTA & Mobile Toggle */}
          <div className="flex items-center gap-3.5">
            <a 
              href="#contact" 
              className="hidden sm:inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-2.5 rounded-lg bg-[#FD4F04] hover:bg-[#e04502] text-black font-bold text-xs uppercase tracking-wider transition-all transform active:scale-95 shadow-[0_0_20px_rgba(253,79,4,0.25)]"
            >
              <span>Book Project</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>

            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden min-h-[44px] min-w-[44px] flex items-center justify-center rounded-lg border border-[#F3EDED]/15 bg-white/5 text-[#F3EDED] hover:text-[#FD4F04] active:scale-95 transition-all"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <LucideX className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu (Full Safe-Area Coverage) */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-[#0A0D10] border-b border-[#F3EDED]/15 px-6 py-6 space-y-4 shadow-2xl"
            >
              <div className="flex flex-col space-y-3">
                <a 
                  href="#about" 
                  onClick={() => setMobileMenuOpen(false)}
                  className="min-h-[44px] flex items-center text-lg font-['Big_Shoulders_Display'] uppercase font-bold tracking-wide text-[#F3EDED] hover:text-[#FD4F04] transition-colors"
                >
                  About Studio
                </a>
                <a 
                  href="#works" 
                  onClick={() => setMobileMenuOpen(false)}
                  className="min-h-[44px] flex items-center text-lg font-['Big_Shoulders_Display'] uppercase font-bold tracking-wide text-[#F3EDED] hover:text-[#FD4F04] transition-colors"
                >
                  Selected Works
                </a>
                <a 
                  href="#services" 
                  onClick={() => setMobileMenuOpen(false)}
                  className="min-h-[44px] flex items-center text-lg font-['Big_Shoulders_Display'] uppercase font-bold tracking-wide text-[#F3EDED] hover:text-[#FD4F04] transition-colors"
                >
                  Capabilities &amp; Tech
                </a>
                <a 
                  href="#process" 
                  onClick={() => setMobileMenuOpen(false)}
                  className="min-h-[44px] flex items-center text-lg font-['Big_Shoulders_Display'] uppercase font-bold tracking-wide text-[#F3EDED] hover:text-[#FD4F04] transition-colors"
                >
                  Production Process
                </a>
                <a 
                  href="#testimonials" 
                  onClick={() => setMobileMenuOpen(false)}
                  className="min-h-[44px] flex items-center text-lg font-['Big_Shoulders_Display'] uppercase font-bold tracking-wide text-[#F3EDED] hover:text-[#FD4F04] transition-colors"
                >
                  Client Reviews
                </a>
              </div>

              <div className="pt-4 border-t border-[#F3EDED]/10">
                <a 
                  href="#contact" 
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full min-h-[48px] flex items-center justify-center gap-2 rounded-lg bg-[#FD4F04] text-black font-bold uppercase text-xs tracking-wider shadow-lg active:scale-98"
                >
                  <span>Start A Project</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* ===================================================================== */}
      {/* 2. HERO SECTION (Responsive Typography & Fixed Optical Center) */}
      {/* ===================================================================== */}
      <section id="hero" className="relative min-h-[90vh] sm:min-h-screen flex items-center justify-center pt-24 sm:pt-28 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden">
        {/* Cinematic Backdrop Image with Smooth Vignette */}
        <div className="absolute inset-0 z-0 opacity-40">
          <img 
            src={HERO_BG} 
            alt="Hero Cinematic Background" 
            className="w-full h-full object-cover object-center filter saturate-150 contrast-125"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#01070B] via-[#01070B]/75 to-[#01070B]/40" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-10 sm:gap-12 lg:gap-8 items-center">
          {/* Hero Typography & CTAs */}
          <div className="lg:col-span-7 space-y-6 sm:space-y-7">
            {/* Live Availability Pill */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#FD4F04]/10 border border-[#FD4F04]/30 text-[#FD4F04] text-[11px] sm:text-xs font-mono uppercase tracking-[0.16em]">
              <span className="w-2 h-2 rounded-full bg-[#FD4F04] animate-ping shrink-0" />
              <span>Available for Select Q1/Q2 Commissions</span>
            </div>

            {/* Fluid Responsive Display H1 */}
            <h1 className="font-['Big_Shoulders_Display'] uppercase font-[900] text-5xl sm:text-7xl md:text-8xl lg:text-[88px] xl:text-[96px] tracking-tight leading-[0.92] text-[#F3EDED]">
              Motion <br />
              <span className="text-[#FD4F04]">Director</span> &amp; <br />
              3D Artist
            </h1>

            {/* Sub-headline text with constrained reading width */}
            <p className="max-w-xl text-sm sm:text-base lg:text-lg text-[#F3EDED]/75 font-normal leading-relaxed">
              Crafting photorealistic CGI, kinetic typographic systems, and high-octane commercial visuals for forward-thinking brands worldwide.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3.5 sm:gap-4 pt-2">
              <button 
                onClick={() => setActiveVideoModal(SHOWCASE_WORKS[0])}
                className="min-h-[48px] px-7 py-3 rounded-lg bg-[#FD4F04] hover:bg-[#e04502] text-black font-bold text-xs sm:text-sm uppercase tracking-wider transition-all transform active:scale-95 shadow-lg shadow-[#FD4F04]/25 flex items-center justify-center gap-2.5 cursor-pointer"
              >
                <span>Play Showreel</span>
                <Play className="w-4 h-4 fill-black" />
              </button>
              <a 
                href="#contact" 
                className="min-h-[48px] px-7 py-3 rounded-lg border border-[#F3EDED]/25 hover:border-[#F3EDED] text-[#F3EDED] font-semibold text-xs sm:text-sm uppercase tracking-wider transition-all hover:bg-white/5 flex items-center justify-center"
              >
                Get In Touch
              </a>
            </div>

            {/* Key Metrics Bar */}
            <div className="grid grid-cols-3 gap-4 pt-6 sm:pt-8 border-t border-[#F3EDED]/10 max-w-lg">
              <div>
                <div className="font-['Big_Shoulders_Display'] text-3xl sm:text-4xl lg:text-5xl font-black text-[#FD4F04] leading-none">8+</div>
                <div className="text-[10px] sm:text-xs uppercase tracking-wider text-[#F3EDED]/60 mt-1">Years Directed</div>
              </div>
              <div>
                <div className="font-['Big_Shoulders_Display'] text-3xl sm:text-4xl lg:text-5xl font-black text-[#FD4F04] leading-none">140+</div>
                <div className="text-[10px] sm:text-xs uppercase tracking-wider text-[#F3EDED]/60 mt-1">Films Delivered</div>
              </div>
              <div>
                <div className="font-['Big_Shoulders_Display'] text-3xl sm:text-4xl lg:text-5xl font-black text-[#FD4F04] leading-none">12</div>
                <div className="text-[10px] sm:text-xs uppercase tracking-wider text-[#F3EDED]/60 mt-1">Global Awards</div>
              </div>
            </div>
          </div>

          {/* Hero Portrait with Optical Calibration */}
          <div className="lg:col-span-5 relative flex justify-center items-end">
            <div className="relative w-full max-w-sm sm:max-w-md aspect-[3/4] rounded-2xl overflow-hidden border border-[#F3EDED]/15 shadow-2xl bg-[#0A0D10] group">
              <img 
                src={MEN_PORTRAIT} 
                alt="Matteo Backer — Portrait" 
                className="w-full h-full object-cover object-center filter grayscale group-hover:grayscale-0 transition-all duration-700 transform group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#01070B] via-transparent to-transparent opacity-90" />
              
              {/* Floating Profile Badge */}
              <div className="absolute bottom-4 sm:bottom-6 left-4 sm:left-6 right-4 sm:right-6 p-4 rounded-xl bg-[#01070B]/90 backdrop-blur-md border border-[#F3EDED]/15 flex items-center justify-between shadow-lg">
                <div>
                  <div className="font-['Big_Shoulders_Display'] text-xl font-bold uppercase text-[#F3EDED]">
                    Matteo Backer
                  </div>
                  <div className="text-xs text-[#FD4F04] font-mono mt-0.5">
                    Berlin, DE • Global Remote
                  </div>
                </div>
                <div className="w-10 h-10 rounded-full bg-[#FD4F04]/20 border border-[#FD4F04] flex items-center justify-center text-[#FD4F04] shrink-0">
                  <Film className="w-5 h-5" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* 3. CLIENT MARQUEE (Continuous Responsive Animation) */}
      {/* ===================================================================== */}
      <section className="border-y border-[#F3EDED]/10 py-5 sm:py-6 bg-[#04090E] overflow-hidden select-none">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#FD4F04] shrink-0">
            // TRUSTED BY GLOBAL BRANDS
          </span>
          <div className="flex items-center gap-6 sm:gap-10 overflow-x-auto no-scrollbar font-['Big_Shoulders_Display'] text-base sm:text-xl font-bold tracking-widest text-[#F3EDED]/70 whitespace-nowrap">
            <span className="hover:text-[#FD4F04] transition-colors">SONY PLAYSTATION</span>
            <span className="text-[#FD4F04]">•</span>
            <span className="hover:text-[#FD4F04] transition-colors">NETFLIX ORIGINALS</span>
            <span className="text-[#FD4F04]">•</span>
            <span className="hover:text-[#FD4F04] transition-colors">PORSCHE MOTORSPORT</span>
            <span className="text-[#FD4F04]">•</span>
            <span className="hover:text-[#FD4F04] transition-colors">AUDEMARS PIGUET</span>
            <span className="text-[#FD4F04]">•</span>
            <span className="hover:text-[#FD4F04] transition-colors">RED BULL MEDIA</span>
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* 4. SELECTED WORKS (Responsive Bento Grid with Video Preview Trigger) */}
      {/* ===================================================================== */}
      <section id="works" className="py-20 sm:py-28 lg:py-32 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12 sm:mb-16">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FD4F04]/10 border border-[#FD4F04]/25 text-[#FD4F04] text-[11px] font-mono uppercase tracking-[0.2em] mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-[#FD4F04]" />
              <span>Archive 2023 — 2024</span>
            </div>
            <h2 className="font-['Big_Shoulders_Display'] uppercase font-[900] text-3xl sm:text-5xl lg:text-6xl tracking-tight leading-[0.95] text-[#F3EDED]">
              Selected Works
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[#F3EDED]/65 max-w-md leading-relaxed">
            A curation of commercial title sequences, CGI product unveils, and procedural 3D simulations engineered for maximum impact.
          </p>
        </div>

        {/* Works Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {SHOWCASE_WORKS.map((work, idx) => (
            <motion.div
              key={work.title}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.12 }}
              onClick={() => setActiveVideoModal(work)}
              className="group relative rounded-xl overflow-hidden bg-[#0A0D10] border border-[#F3EDED]/10 hover:border-[#FD4F04]/50 transition-all duration-300 cursor-pointer shadow-lg hover:shadow-2xl"
            >
              {/* Image / Video Frame */}
              <div className="relative aspect-video w-full overflow-hidden bg-black">
                <img 
                  src={work.thumb} 
                  alt={work.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 filter brightness-90 group-hover:brightness-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0D10] via-black/30 to-transparent opacity-80" />
                
                {/* Play Button Overlay */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/40">
                  <div className="w-14 h-14 rounded-full bg-[#FD4F04] text-black flex items-center justify-center shadow-lg transform group-hover:scale-110 transition-transform">
                    <Play className="w-6 h-6 fill-black ml-0.5" />
                  </div>
                </div>

                {/* Badges */}
                <div className="absolute top-3.5 left-3.5 px-2.5 py-1 rounded bg-black/70 backdrop-blur-md border border-white/10 text-[10px] font-mono uppercase text-[#F3EDED]">
                  {work.category}
                </div>
                <div className="absolute top-3.5 right-3.5 text-xs font-mono text-[#F3EDED]/70 bg-black/70 px-2 py-0.5 rounded border border-white/10">
                  {work.year}
                </div>
              </div>

              {/* Title & Metadata */}
              <div className="p-5 sm:p-6 flex items-center justify-between gap-4">
                <div>
                  <h3 className="font-['Big_Shoulders_Display'] text-xl sm:text-2xl font-bold uppercase text-[#F3EDED] group-hover:text-[#FD4F04] transition-colors leading-tight">
                    {work.title}
                  </h3>
                  <p className="text-xs text-[#F3EDED]/60 mt-1">
                    Client: <span className="text-[#F3EDED]/90 font-medium">{work.client}</span>
                  </p>
                </div>
                <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-[#F3EDED]/20 group-hover:border-[#FD4F04] flex items-center justify-center text-[#F3EDED] group-hover:text-[#FD4F04] transition-colors shrink-0">
                  <ArrowUpRight className="w-4 h-4" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ===================================================================== */}
      {/* 5. CAPABILITIES & PIPELINE (Optimized Desktop + Mobile Layouts) */}
      {/* ===================================================================== */}
      <section id="services" className="py-20 sm:py-28 lg:py-32 bg-[#04090E] border-y border-[#F3EDED]/10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <div className="mb-12 sm:mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FD4F04]/10 border border-[#FD4F04]/25 text-[#FD4F04] text-[11px] font-mono uppercase tracking-[0.2em] mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-[#FD4F04]" />
              <span>Discipline &amp; Execution</span>
            </div>
            <h2 className="font-['Big_Shoulders_Display'] uppercase font-[900] text-3xl sm:text-5xl lg:text-6xl tracking-tight leading-[0.95] text-[#F3EDED]">
              Capabilities
            </h2>
            <p className="text-xs sm:text-sm text-[#F3EDED]/65 max-w-lg mt-2 leading-relaxed">
              From commercial 3D particle choreography to real-time WebGL interactive graphics.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Interactive Capability List */}
            <div className="lg:col-span-7 space-y-3.5">
              {SERVICES.map((srv, index) => {
                const isActive = activeService === index;
                return (
                  <div
                    key={srv.id}
                    onClick={() => setActiveService(index)}
                    className={`p-5 sm:p-6 rounded-xl border cursor-pointer transition-all ${
                      isActive 
                        ? 'bg-[#0A0D10] border-[#FD4F04] shadow-lg shadow-[#FD4F04]/10 ring-1 ring-[#FD4F04]/30' 
                        : 'bg-transparent border-[#F3EDED]/10 hover:border-[#F3EDED]/25'
                    }`}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                      <div className="flex items-center gap-3">
                        <span className="font-mono text-xs text-[#FD4F04] font-bold">{srv.id}</span>
                        <h3 className="font-['Big_Shoulders_Display'] text-xl sm:text-2xl font-bold uppercase text-[#F3EDED]">
                          {srv.title}
                        </h3>
                      </div>
                      <span className="text-[10px] font-mono uppercase px-2.5 py-0.5 rounded bg-white/5 text-[#F3EDED]/65 self-start sm:self-auto border border-white/5">
                        {srv.category}
                      </span>
                    </div>

                    <p className="text-xs sm:text-sm text-[#F3EDED]/70 leading-relaxed sm:pl-7">
                      {srv.desc}
                    </p>

                    <div className="mt-3 sm:pl-7 flex items-center gap-2 text-[11px] font-mono text-[#FD4F04]/80">
                      <span>Stack:</span>
                      <span className="text-[#F3EDED]/60">{srv.software}</span>
                    </div>

                    {/* Mobile Inline Visual (Visible only on mobile when selected) */}
                    {isActive && (
                      <div className="mt-4 lg:hidden rounded-lg overflow-hidden border border-[#FD4F04]/40 aspect-video">
                        <img 
                          src={srv.img} 
                          alt={srv.title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Desktop Sticky Live Preview Card */}
            <div className="hidden lg:block lg:col-span-5 sticky top-28">
              <div className="rounded-xl overflow-hidden border border-[#F3EDED]/15 bg-[#0A0D10] shadow-2xl p-6 space-y-4">
                <div className="relative aspect-video rounded-lg overflow-hidden bg-black">
                  <img 
                    src={SERVICES[activeService].img} 
                    alt={SERVICES[activeService].title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-3 text-xs font-mono text-[#FD4F04] uppercase">
                    Pipeline Pass #{SERVICES[activeService].id}
                  </div>
                </div>

                <div>
                  <h4 className="font-['Big_Shoulders_Display'] text-2xl font-black uppercase text-[#F3EDED]">
                    {SERVICES[activeService].title}
                  </h4>
                  <p className="text-xs text-[#F3EDED]/65 mt-1 leading-relaxed">
                    Rendered in Redshift &amp; Houdini 20. Delivered in 4K ProRes 4444XQ with layered EXR passes.
                  </p>
                </div>

                <div className="pt-2">
                  <a 
                    href="#contact" 
                    className="w-full min-h-[44px] flex items-center justify-center gap-2 py-3 bg-[#FD4F04] hover:bg-[#e04502] text-black font-bold uppercase text-xs tracking-wider rounded-lg text-center transition-colors shadow-md"
                  >
                    <span>Inquire For This Capability</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* 6. HOW I WORK (Synchronized Step Cards & Uniform Heights) */}
      {/* ===================================================================== */}
      <section id="process" className="py-20 sm:py-28 lg:py-32 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FD4F04]/10 border border-[#FD4F04]/25 text-[#FD4F04] text-[11px] font-mono uppercase tracking-[0.2em] mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-[#FD4F04]" />
            <span>Methodology</span>
          </div>
          <h2 className="font-['Big_Shoulders_Display'] uppercase font-[900] text-3xl sm:text-5xl lg:text-6xl tracking-tight leading-[0.95] text-[#F3EDED]">
            How I Work
          </h2>
          <p className="text-xs sm:text-sm text-[#F3EDED]/65 max-w-lg mt-2 leading-relaxed">
            A battle-tested 4-phase creative pipeline that guarantees uncompromising visual quality and predictable milestone delivery.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {PROCESS_STEPS.map((step, idx) => {
            const isHovered = activeStep === idx;
            return (
              <div
                key={step.number}
                onMouseEnter={() => setActiveStep(idx)}
                onMouseLeave={() => setActiveStep(null)}
                className={`p-6 sm:p-7 rounded-xl border transition-all duration-300 flex flex-col justify-between min-h-[240px] sm:min-h-[280px] ${
                  isHovered 
                    ? 'bg-[#FD4F04] border-[#FD4F04] text-black shadow-xl ring-1 ring-[#FD4F04]' 
                    : 'bg-[#0A0D10] border-[#F3EDED]/10 text-[#F3EDED]'
                }`}
              >
                <div>
                  <span className={`font-['Big_Shoulders_Display'] text-4xl sm:text-5xl font-black leading-none transition-colors ${
                    isHovered ? 'text-black' : 'text-[#FD4F04]'
                  }`}>
                    {step.number}
                  </span>
                  <h3 className={`font-['Big_Shoulders_Display'] text-xl sm:text-2xl font-black uppercase mt-4 mb-2 transition-colors ${
                    isHovered ? 'text-black' : 'text-[#F3EDED]'
                  }`}>
                    {step.title}
                  </h3>
                </div>

                <p className={`text-xs sm:text-sm leading-relaxed transition-colors ${
                  isHovered ? 'text-black/85 font-medium' : 'text-[#F3EDED]/70'
                }`}>
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* ===================================================================== */}
      {/* 7. TESTIMONIALS (Aligned Avatars & Star Ratings) */}
      {/* ===================================================================== */}
      <section id="testimonials" className="py-20 sm:py-28 lg:py-32 bg-[#04090E] border-t border-[#F3EDED]/10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12 sm:mb-16 text-center max-w-2xl mx-auto">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FD4F04]/10 border border-[#FD4F04]/25 text-[#FD4F04] text-[11px] font-mono uppercase tracking-[0.2em] mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-[#FD4F04]" />
              <span>Proven Results</span>
            </div>
            <h2 className="font-['Big_Shoulders_Display'] uppercase font-[900] text-3xl sm:text-5xl lg:text-6xl tracking-tight leading-[0.95] text-[#F3EDED]">
              Testimonials
            </h2>
            <p className="text-xs sm:text-sm text-[#F3EDED]/65 mt-2">
              Feedback from creative directors, producers, and executive brand leaders.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {TESTIMONIALS.map((t, i) => (
              <div 
                key={i} 
                className="p-6 sm:p-8 rounded-xl bg-[#0A0D10] border border-[#F3EDED]/10 flex flex-col justify-between space-y-6 hover:border-[#FD4F04]/40 transition-colors shadow-lg"
              >
                <div className="space-y-4">
                  <div className="flex gap-1 text-[#FD4F04]">
                    {[...Array(5)].map((_, s) => (
                      <Star key={s} className="w-4 h-4 fill-[#FD4F04]" />
                    ))}
                  </div>
                  <p className="text-xs sm:text-sm text-[#F3EDED]/80 italic leading-relaxed">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                </div>

                <div className="flex items-center gap-3.5 pt-4 border-t border-[#F3EDED]/10">
                  <img 
                    src={t.avatar} 
                    alt={t.author} 
                    className="w-11 h-11 rounded-full object-cover border border-[#FD4F04] shrink-0"
                  />
                  <div>
                    <h4 className="font-['Big_Shoulders_Display'] text-base sm:text-lg font-bold uppercase text-[#F3EDED] leading-tight">
                      {t.author}
                    </h4>
                    <p className="text-[11px] text-[#F3EDED]/60 mt-0.5">{t.role} • {t.company}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* 8. HIGH-IMPACT FOOTER & CONTACT (Accessible Touch Targets) */}
      {/* ===================================================================== */}
      <footer id="contact" className="relative pt-20 sm:pt-28 pb-12 bg-[#01070B] border-t border-[#F3EDED]/15 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center pb-16 sm:pb-20">
            {/* Direct CTA */}
            <div className="lg:col-span-8 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FD4F04]/10 border border-[#FD4F04]/25 text-[#FD4F04] text-[11px] font-mono uppercase tracking-[0.2em]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#FD4F04]" />
                <span>Commission A Project</span>
              </div>

              <h2 className="font-['Big_Shoulders_Display'] uppercase font-[900] text-4xl sm:text-6xl md:text-7xl lg:text-8xl text-[#F3EDED] leading-[0.92]">
                LET&apos;S CREATE SOMETHING <br />
                <span className="text-[#FD4F04]">EXTRAORDINARY</span> TOGETHER
              </h2>

              <p className="text-sm sm:text-base text-[#F3EDED]/70 max-w-xl leading-relaxed">
                Ready to elevate your next title sequence, commercial teaser, or brand film? Reach out directly with project scope, timeline, and references.
              </p>
              
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a 
                  href="mailto:contact@matteobacker.com"
                  className="min-h-[48px] px-8 py-3.5 rounded-lg bg-[#FD4F04] hover:bg-[#e04502] text-black font-bold text-xs sm:text-sm uppercase tracking-wider transition-all transform active:scale-95 shadow-lg shadow-[#FD4F04]/25 inline-flex items-center gap-3"
                >
                  <span>contact@matteobacker.com</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Direct Inquiries Sidebar */}
            <div className="lg:col-span-4 p-6 sm:p-8 rounded-2xl bg-[#0A0D10] border border-[#F3EDED]/15 space-y-4 shadow-xl">
              <h4 className="font-['Big_Shoulders_Display'] text-2xl font-black uppercase text-[#F3EDED]">
                Direct Inquiries
              </h4>
              <div className="space-y-3 text-xs text-[#F3EDED]/75">
                <div className="flex justify-between py-1.5 border-b border-[#F3EDED]/10">
                  <span className="text-[#F3EDED]/40 font-mono">LOCATION</span>
                  <span>Berlin, Germany (CET)</span>
                </div>
                <div className="flex justify-between py-1.5 border-b border-[#F3EDED]/10">
                  <span className="text-[#F3EDED]/40 font-mono">RESPONSE TIME</span>
                  <span>Within 24 Hours</span>
                </div>
                <div className="flex justify-between py-1.5 border-b border-[#F3EDED]/10">
                  <span className="text-[#F3EDED]/40 font-mono">PIPELINE TOOLS</span>
                  <span>Houdini, C4D, Redshift, Nuke</span>
                </div>
                <div className="flex justify-between py-1.5">
                  <span className="text-[#F3EDED]/40 font-mono">AUDIO COLLAB</span>
                  <span>Available Upon Request</span>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="pt-8 border-t border-[#F3EDED]/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-[#F3EDED]/40">
            <div>&copy; {new Date().getFullYear()} Matteo Backer. All Rights Reserved.</div>
            <div className="flex items-center gap-6">
              <a href="https://x.com" target="_blank" rel="noreferrer" className="hover:text-[#FD4F04] transition-colors py-1">X (Twitter)</a>
              <a href="https://instagram.com" target="_blank" rel="noreferrer" className="hover:text-[#FD4F04] transition-colors py-1">Instagram</a>
              <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="hover:text-[#FD4F04] transition-colors py-1">LinkedIn</a>
            </div>
          </div>
        </div>
      </footer>

      {/* ===================================================================== */}
      {/* 9. INTERACTIVE VIDEO SHOWREEL LIGHTBOX MODAL */}
      {/* ===================================================================== */}
      <AnimatePresence>
        {activeVideoModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveVideoModal(null)}
            className="fixed inset-0 z-50 bg-black/90 backdrop-blur-xl flex items-center justify-center p-4 sm:p-8"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl bg-[#0A0D10] border border-[#FD4F04]/50 rounded-2xl overflow-hidden shadow-2xl space-y-4 p-4 sm:p-6"
            >
              <div className="flex items-center justify-between border-b border-[#F3EDED]/10 pb-3">
                <div>
                  <h3 className="font-['Big_Shoulders_Display'] text-2xl font-bold uppercase text-[#F3EDED]">
                    {activeVideoModal.title}
                  </h3>
                  <p className="text-xs font-mono text-[#FD4F04]">
                    {activeVideoModal.category} • Client: {activeVideoModal.client}
                  </p>
                </div>
                <button
                  onClick={() => setActiveVideoModal(null)}
                  className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-lg bg-white/5 hover:bg-[#FD4F04] hover:text-black transition-colors"
                  aria-label="Close modal"
                >
                  <LucideX className="w-5 h-5" />
                </button>
              </div>

              {/* Video Player Display */}
              <div className="relative aspect-video rounded-xl overflow-hidden bg-black flex items-center justify-center border border-white/5">
                <img 
                  src={activeVideoModal.thumb} 
                  alt={activeVideoModal.title}
                  className="w-full h-full object-cover filter brightness-95"
                />
                <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                  <div className="px-6 py-3 rounded-full bg-[#FD4F04] text-black font-bold text-xs uppercase tracking-widest flex items-center gap-2 shadow-xl">
                    <Play className="w-4 h-4 fill-black" />
                    <span>Streaming 4K Master...</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between text-xs text-[#F3EDED]/60 font-mono pt-1">
                <span>Format: Apple ProRes 4444XQ</span>
                <span>Aspect: {activeVideoModal.aspect}</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
