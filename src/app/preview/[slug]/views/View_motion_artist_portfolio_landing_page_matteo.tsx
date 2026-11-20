'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ArrowUpRight, Play, Pause, ChevronRight, Menu, X as LucideX, 
  Sparkles, Check, ArrowRight, Eye, Film, Star, Layers, Zap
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
    desc: 'High-end kinetic visuals, procedural simulations, and octane/redshift renders engineered for luxury brands and tech disruptors.',
    img: 'https://cdn.jiro.build/Backer/All%20Images/services%20img%2001.webp'
  },
  {
    id: '02',
    title: 'CGI & Visual Effects',
    category: 'Film & Broadcast',
    desc: 'Photorealistic particle simulations, fluid dynamics, and complex compositing for cinematic teasers and world-class product unveils.',
    img: 'https://cdn.jiro.build/Backer/All%20Images/services%20img%2002.webp'
  },
  {
    id: '03',
    title: 'Kinetic Brand Systems',
    category: 'Brand Identity',
    desc: 'Dynamic design guidelines, micro-interactions, logo animation systems, and brand films that captivate audiences at first glance.',
    img: 'https://cdn.jiro.build/Backer/All%20Images/services%20img%2003.webp'
  },
  {
    id: '04',
    title: 'Title Sequences & Trailers',
    category: 'Entertainment',
    desc: 'Atmospheric typography, immersive audio-visual pacing, and dramatic narratives built for film festivals, series, and high-budget games.',
    img: 'https://cdn.jiro.build/Backer/All%20Images/services%20img%2004.webp'
  },
  {
    id: '05',
    title: 'Interactive WebGL Visuals',
    category: 'Creative Tech',
    desc: 'Real-time shaders, 3D browser choreography, and scroll-driven interactive experiences that push the boundaries of digital space.',
    img: 'https://cdn.jiro.build/Backer/All%20Images/services%20img%2005.webp'
  }
];

const SHOWCASE_WORKS = [
  {
    title: "AURA - 3D Chrono Visualizer",
    category: "3D Animation / Houdini",
    year: "2024",
    client: "Audemars Piguet",
    thumb: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1200&auto=format&fit=crop",
    video: "https://cdn.jiro.build/Photographer%20Portfolio/videos/Video%201.avif"
  },
  {
    title: "NEO CYBER - Holographic Identity",
    category: "VFX / Octane Render",
    year: "2024",
    client: "Sony PlayStation",
    thumb: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=1200&auto=format&fit=crop",
    video: "https://cdn.jiro.build/Photographer%20Portfolio/videos/Video%203.avif"
  },
  {
    title: "QUANTUM VELOCITY - Title Film",
    category: "Title Sequence / Cinema 4D",
    year: "2023",
    client: "Netflix Originals",
    thumb: "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?q=80&w=1200&auto=format&fit=crop",
    video: "https://cdn.jiro.build/Photographer%20Portfolio/videos/Video%204.avif"
  },
  {
    title: "SOLARIS - Electric Supercar Launch",
    category: "Commercial / Unreal Engine 5",
    year: "2023",
    client: "Porsche Motorsport",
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
  const [isPlayingReel, setIsPlayingReel] = useState(false);

  return (
    <div className="min-h-screen bg-[#01070B] text-[#F3EDED] font-sans selection:bg-[#FD4F04] selection:text-[#01070B] overflow-x-hidden">
      {/* Google Web Fonts for Authentic Big Shoulders and Geist */}
      <link 
        rel="stylesheet" 
        href="https://fonts.googleapis.com/css2?family=Big+Shoulders+Display:wght@700;800;900&family=Geist:wght@300;400;500;600;700&display=swap" 
      />

      {/* Navigation Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-[#01070B]/80 backdrop-blur-md border-b border-[#F3EDED]/10 transition-all">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-4 flex items-center justify-between">
          <a href="#hero" className="flex items-center gap-3 group cursor-pointer">
            <div className="w-8 h-8 rounded bg-[#FD4F04] flex items-center justify-center font-black text-black text-sm tracking-tighter">
              MB
            </div>
            <div className="flex flex-col">
              <span className="font-['Big_Shoulders_Display'] text-xl font-black tracking-wide uppercase leading-tight group-hover:text-[#FD4F04] transition-colors">
                Matteo Backer
              </span>
              <span className="text-[10px] tracking-widest text-[#F3EDED]/50 uppercase font-mono">
                Motion Director • 3D Artist
              </span>
            </div>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8 text-xs font-semibold tracking-widest uppercase text-[#F3EDED]/70">
            <a href="#about" className="hover:text-[#FD4F04] transition-colors">About</a>
            <a href="#works" className="hover:text-[#FD4F04] transition-colors">Selected Works</a>
            <a href="#services" className="hover:text-[#FD4F04] transition-colors">Capabilities</a>
            <a href="#process" className="hover:text-[#FD4F04] transition-colors">Process</a>
            <a href="#testimonials" className="hover:text-[#FD4F04] transition-colors">Reviews</a>
          </nav>

          {/* CTA & Mobile Toggle */}
          <div className="flex items-center gap-4">
            <a 
              href="#contact" 
              className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded bg-[#FD4F04] hover:bg-[#e04502] text-black font-bold text-xs uppercase tracking-wider transition-all transform active:scale-95 shadow-[0_0_20px_rgba(253,79,4,0.3)]"
            >
              <span>Book Project</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>

            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-[#F3EDED] hover:text-[#FD4F04] transition-colors"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <LucideX className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-[#0A0D10] border-b border-[#F3EDED]/10 px-6 py-6 space-y-4"
            >
              <a 
                href="#about" 
                onClick={() => setMobileMenuOpen(false)}
                className="block text-lg font-['Big_Shoulders_Display'] uppercase font-bold text-[#F3EDED] hover:text-[#FD4F04]"
              >
                About
              </a>
              <a 
                href="#works" 
                onClick={() => setMobileMenuOpen(false)}
                className="block text-lg font-['Big_Shoulders_Display'] uppercase font-bold text-[#F3EDED] hover:text-[#FD4F04]"
              >
                Selected Works
              </a>
              <a 
                href="#services" 
                onClick={() => setMobileMenuOpen(false)}
                className="block text-lg font-['Big_Shoulders_Display'] uppercase font-bold text-[#F3EDED] hover:text-[#FD4F04]"
              >
                Capabilities
              </a>
              <a 
                href="#process" 
                onClick={() => setMobileMenuOpen(false)}
                className="block text-lg font-['Big_Shoulders_Display'] uppercase font-bold text-[#F3EDED] hover:text-[#FD4F04]"
              >
                Process
              </a>
              <a 
                href="#contact" 
                onClick={() => setMobileMenuOpen(false)}
                className="inline-block mt-2 px-6 py-3 bg-[#FD4F04] text-black font-bold uppercase rounded text-xs tracking-wider"
              >
                Start A Project
              </a>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Hero Section */}
      <section id="hero" className="relative min-h-screen flex items-center justify-center pt-28 pb-16 px-5 sm:px-8 overflow-hidden">
        {/* Cinematic Backdrop Image */}
        <div className="absolute inset-0 z-0 opacity-40">
          <img 
            src={HERO_BG} 
            alt="Hero Cinematic Background" 
            className="w-full h-full object-cover object-center filter saturate-150 contrast-125"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#01070B] via-[#01070B]/70 to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Hero Typography */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#FD4F04]/10 border border-[#FD4F04]/30 text-[#FD4F04] text-xs font-mono uppercase tracking-wider">
              <span className="w-2 h-2 rounded-full bg-[#FD4F04] animate-ping" />
              <span>Available for Select Q1/Q2 Projects</span>
            </div>

            <h1 className="font-['Big_Shoulders_Display'] uppercase font-[900] text-5xl sm:text-7xl lg:text-8xl xl:text-9xl tracking-tight leading-[0.88] text-[#F3EDED]">
              Motion <br />
              <span className="text-[#FD4F04]">Director</span> &amp; <br />
              3D Artist
            </h1>

            <p className="max-w-xl text-base sm:text-lg text-[#F3EDED]/70 font-normal leading-relaxed">
              Crafting photorealistic CGI, kinetic typographic systems, and high-octane commercial visuals for forward-thinking brands worldwide.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-4">
              <a 
                href="#works" 
                className="px-7 py-3.5 rounded bg-[#FD4F04] hover:bg-[#e04502] text-black font-bold text-sm uppercase tracking-wider transition-all transform active:scale-95 shadow-lg shadow-[#FD4F04]/25 flex items-center gap-2"
              >
                <span>View Showreel</span>
                <Play className="w-4 h-4 fill-black" />
              </a>
              <a 
                href="#contact" 
                className="px-7 py-3.5 rounded border border-[#F3EDED]/20 hover:border-[#F3EDED] text-[#F3EDED] font-semibold text-sm uppercase tracking-wider transition-all hover:bg-white/5"
              >
                Get In Touch
              </a>
            </div>

            {/* Quick Metrics Bar */}
            <div className="grid grid-cols-3 gap-4 pt-8 border-t border-[#F3EDED]/10 max-w-lg">
              <div>
                <div className="font-['Big_Shoulders_Display'] text-3xl sm:text-4xl font-black text-[#FD4F04]">8+</div>
                <div className="text-[11px] uppercase tracking-wider text-[#F3EDED]/60">Years Directed</div>
              </div>
              <div>
                <div className="font-['Big_Shoulders_Display'] text-3xl sm:text-4xl font-black text-[#FD4F04]">140+</div>
                <div className="text-[11px] uppercase tracking-wider text-[#F3EDED]/60">Films Delivered</div>
              </div>
              <div>
                <div className="font-['Big_Shoulders_Display'] text-3xl sm:text-4xl font-black text-[#FD4F04]">12</div>
                <div className="text-[11px] uppercase tracking-wider text-[#F3EDED]/60">Global Awards</div>
              </div>
            </div>
          </div>

          {/* Hero Portrait & Interactive Preview Frame */}
          <div className="lg:col-span-5 relative flex justify-center items-end">
            <div className="relative w-full max-w-md aspect-[3/4] rounded-2xl overflow-hidden border border-[#F3EDED]/15 shadow-2xl bg-[#0A0D10] group">
              <img 
                src={MEN_PORTRAIT} 
                alt="Matteo Backer - Portrait" 
                className="w-full h-full object-cover object-center filter grayscale group-hover:grayscale-0 transition-all duration-700 transform group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#01070B] via-transparent to-transparent opacity-90" />
              
              {/* Floating Badge */}
              <div className="absolute bottom-6 left-6 right-6 p-4 rounded-xl bg-[#01070B]/90 backdrop-blur-md border border-[#F3EDED]/10 flex items-center justify-between">
                <div>
                  <div className="font-['Big_Shoulders_Display'] text-xl font-bold uppercase text-[#F3EDED]">
                    Matteo Backer
                  </div>
                  <div className="text-xs text-[#FD4F04] font-mono">
                    Based in Berlin • Global Remote
                  </div>
                </div>
                <div className="w-10 h-10 rounded-full bg-[#FD4F04]/20 border border-[#FD4F04] flex items-center justify-center text-[#FD4F04]">
                  <Film className="w-5 h-5" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Client Marquee */}
      <section className="border-y border-[#F3EDED]/10 py-6 bg-[#04090E] overflow-hidden select-none">
        <div className="max-w-7xl mx-auto px-5 flex items-center justify-between gap-8 opacity-60 text-xs font-mono uppercase tracking-widest text-[#F3EDED]/80">
          <span>// TRUSTED BY GLOBAL CLIENTS</span>
          <div className="flex items-center gap-10 overflow-hidden font-['Big_Shoulders_Display'] text-lg font-bold tracking-widest">
            <span className="hover:text-[#FD4F04] transition-colors">SONY PLAYSTATION</span>
            <span className="text-[#FD4F04]">•</span>
            <span className="hover:text-[#FD4F04] transition-colors">NETFLIX</span>
            <span className="text-[#FD4F04]">•</span>
            <span className="hover:text-[#FD4F04] transition-colors">PORSCHE MOTORSPORT</span>
            <span className="text-[#FD4F04]">•</span>
            <span className="hover:text-[#FD4F04] transition-colors">AUDEMARS PIGUET</span>
            <span className="text-[#FD4F04]">•</span>
            <span className="hover:text-[#FD4F04] transition-colors">RED BULL MEDIA</span>
          </div>
        </div>
      </section>

      {/* Selected Works Section */}
      <section id="works" className="py-24 px-5 sm:px-8 max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-14">
          <div>
            <div className="text-xs font-mono text-[#FD4F04] tracking-widest uppercase mb-2">
              // ARCHIVE 2023 - 2024
            </div>
            <h2 className="font-['Big_Shoulders_Display'] uppercase font-[900] text-4xl sm:text-6xl text-[#F3EDED] leading-tight">
              Selected Works
            </h2>
          </div>
          <p className="text-sm text-[#F3EDED]/60 max-w-md">
            A curation of commercial title sequences, CGI product unveils, and procedural 3D simulations.
          </p>
        </div>

        {/* Works Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {SHOWCASE_WORKS.map((work, idx) => (
            <motion.div
              key={work.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.15 }}
              className="group relative rounded-xl overflow-hidden bg-[#0A0D10] border border-[#F3EDED]/10 hover:border-[#FD4F04]/50 transition-all duration-300"
            >
              <div className="relative aspect-video w-full overflow-hidden bg-black">
                <img 
                  src={work.thumb} 
                  alt={work.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 filter brightness-90 group-hover:brightness-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80" />
                
                {/* Play Button Overlay */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/40">
                  <div className="w-14 h-14 rounded-full bg-[#FD4F04] text-black flex items-center justify-center shadow-lg transform group-hover:scale-110 transition-transform">
                    <Play className="w-6 h-6 fill-black ml-0.5" />
                  </div>
                </div>

                <div className="absolute top-4 left-4 px-3 py-1 rounded bg-black/60 backdrop-blur-md border border-white/10 text-[10px] font-mono uppercase text-[#F3EDED]">
                  {work.category}
                </div>
                <div className="absolute top-4 right-4 text-xs font-mono text-[#F3EDED]/60">
                  {work.year}
                </div>
              </div>

              <div className="p-6 flex items-center justify-between">
                <div>
                  <h3 className="font-['Big_Shoulders_Display'] text-2xl font-bold uppercase text-[#F3EDED] group-hover:text-[#FD4F04] transition-colors">
                    {work.title}
                  </h3>
                  <p className="text-xs text-[#F3EDED]/60 mt-1">Client: {work.client}</p>
                </div>
                <div className="w-10 h-10 rounded-full border border-[#F3EDED]/15 group-hover:border-[#FD4F04] flex items-center justify-center text-[#F3EDED] group-hover:text-[#FD4F04] transition-colors">
                  <ArrowUpRight className="w-4 h-4" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Capabilities / Services Section */}
      <section id="services" className="py-24 bg-[#04090E] border-y border-[#F3EDED]/10 px-5 sm:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="mb-14">
            <div className="text-xs font-mono text-[#FD4F04] tracking-widest uppercase mb-2">
              // DISCIPLINE &amp; EXECUTION
            </div>
            <h2 className="font-['Big_Shoulders_Display'] uppercase font-[900] text-4xl sm:text-6xl text-[#F3EDED] leading-tight">
              Capabilities
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Service Selection List */}
            <div className="lg:col-span-7 space-y-3">
              {SERVICES.map((srv, index) => {
                const isActive = activeService === index;
                return (
                  <div
                    key={srv.id}
                    onClick={() => setActiveService(index)}
                    className={`p-6 rounded-xl border cursor-pointer transition-all ${
                      isActive 
                        ? 'bg-[#0A0D10] border-[#FD4F04] shadow-lg shadow-[#FD4F04]/10' 
                        : 'bg-transparent border-[#F3EDED]/10 hover:border-[#F3EDED]/20'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-3">
                        <span className="font-mono text-xs text-[#FD4F04]">{srv.id}</span>
                        <h3 className="font-['Big_Shoulders_Display'] text-2xl font-bold uppercase text-[#F3EDED]">
                          {srv.title}
                        </h3>
                      </div>
                      <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-white/5 text-[#F3EDED]/60">
                        {srv.category}
                      </span>
                    </div>
                    <p className="text-sm text-[#F3EDED]/70 leading-relaxed pl-7">
                      {srv.desc}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* Service Live Preview Card */}
            <div className="lg:col-span-5 sticky top-28">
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
                  <p className="text-xs text-[#F3EDED]/60 mt-1 leading-relaxed">
                    Rendered in Redshift &amp; Houdini 20. Delivered in 4K ProRes 4444XQ with full layered stem comps.
                  </p>
                </div>

                <div className="pt-2 flex items-center gap-3">
                  <a 
                    href="#contact" 
                    className="flex-1 py-3 bg-[#FD4F04] hover:bg-[#e04502] text-black font-bold uppercase text-xs tracking-wider rounded text-center transition-colors"
                  >
                    Inquire For This Service
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How I Work / Process Section */}
      <section id="process" className="py-24 px-5 sm:px-8 max-w-7xl mx-auto">
        <div className="mb-14">
          <div className="text-xs font-mono text-[#FD4F04] tracking-widest uppercase mb-2">
            // METHODOLOGY
          </div>
          <h2 className="font-['Big_Shoulders_Display'] uppercase font-[900] text-4xl sm:text-6xl text-[#F3EDED] leading-tight">
            How I Work
          </h2>
          <p className="text-sm text-[#F3EDED]/60 max-w-lg mt-2">
            A battle-tested 4-phase creative pipeline that guarantees uncompromising visual quality and predictable milestone delivery.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {PROCESS_STEPS.map((step, idx) => {
            const isHovered = activeStep === idx;
            return (
              <div
                key={step.number}
                onMouseEnter={() => setActiveStep(idx)}
                onMouseLeave={() => setActiveStep(null)}
                className={`p-6 rounded-xl border transition-all duration-300 flex flex-col justify-between min-h-[260px] ${
                  isHovered 
                    ? 'bg-[#FD4F04] border-[#FD4F04] text-black shadow-xl' 
                    : 'bg-[#0A0D10] border-[#F3EDED]/10 text-[#F3EDED]'
                }`}
              >
                <div>
                  <span className={`font-['Big_Shoulders_Display'] text-5xl font-black transition-colors ${
                    isHovered ? 'text-black' : 'text-[#FD4F04]'
                  }`}>
                    {step.number}
                  </span>
                  <h3 className={`font-['Big_Shoulders_Display'] text-2xl font-black uppercase mt-4 mb-2 transition-colors ${
                    isHovered ? 'text-black' : 'text-[#F3EDED]'
                  }`}>
                    {step.title}
                  </h3>
                </div>

                <p className={`text-xs leading-relaxed transition-colors ${
                  isHovered ? 'text-black/80 font-medium' : 'text-[#F3EDED]/70'
                }`}>
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Testimonials / Reviews Section */}
      <section id="testimonials" className="py-24 bg-[#04090E] border-t border-[#F3EDED]/10 px-5 sm:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="mb-14 text-center">
            <div className="text-xs font-mono text-[#FD4F04] tracking-widest uppercase mb-2">
              // PROVEN RESULTS
            </div>
            <h2 className="font-['Big_Shoulders_Display'] uppercase font-[900] text-4xl sm:text-6xl text-[#F3EDED] leading-tight">
              Testimonials
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TESTIMONIALS.map((t, i) => (
              <div 
                key={i} 
                className="p-8 rounded-xl bg-[#0A0D10] border border-[#F3EDED]/10 flex flex-col justify-between space-y-6 hover:border-[#FD4F04]/40 transition-colors"
              >
                <div className="space-y-4">
                  <div className="flex gap-1 text-[#FD4F04]">
                    {[...Array(5)].map((_, s) => (
                      <Star key={s} className="w-4 h-4 fill-[#FD4F04]" />
                    ))}
                  </div>
                  <p className="text-sm text-[#F3EDED]/80 italic leading-relaxed">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                </div>

                <div className="flex items-center gap-4 pt-4 border-t border-[#F3EDED]/10">
                  <img 
                    src={t.avatar} 
                    alt={t.author} 
                    className="w-11 h-11 rounded-full object-cover border border-[#FD4F04]"
                  />
                  <div>
                    <h4 className="font-['Big_Shoulders_Display'] text-lg font-bold uppercase text-[#F3EDED]">
                      {t.author}
                    </h4>
                    <p className="text-xs text-[#F3EDED]/60">{t.role} • {t.company}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* High-Impact Footer & Contact */}
      <footer id="contact" className="relative pt-24 pb-12 bg-[#01070B] border-t border-[#F3EDED]/15 overflow-hidden">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center pb-20">
            <div className="lg:col-span-8 space-y-6">
              <span className="text-xs font-mono text-[#FD4F04] tracking-widest uppercase">
                // COMMISSION A PROJECT
              </span>
              <h2 className="font-['Big_Shoulders_Display'] uppercase font-[900] text-5xl sm:text-7xl lg:text-8xl text-[#F3EDED] leading-[0.9]">
                LET&apos;S CREATE SOMETHING <br />
                <span className="text-[#FD4F04]">EXTRAORDINARY</span> TOGETHER
              </h2>
              <p className="text-base text-[#F3EDED]/70 max-w-xl">
                Ready to elevate your next title sequence, commercial teaser, or brand film? Reach out directly with project scope, timeline, and references.
              </p>
              
              <div className="flex flex-wrap items-center gap-4 pt-4">
                <a 
                  href="mailto:contact@matteobacker.com"
                  className="px-8 py-4 rounded bg-[#FD4F04] hover:bg-[#e04502] text-black font-bold text-sm uppercase tracking-wider transition-all transform active:scale-95 shadow-lg shadow-[#FD4F04]/25 inline-flex items-center gap-3"
                >
                  <span>contact@matteobacker.com</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-4 p-8 rounded-2xl bg-[#0A0D10] border border-[#F3EDED]/15 space-y-4">
              <h4 className="font-['Big_Shoulders_Display'] text-2xl font-black uppercase text-[#F3EDED]">
                Direct Inquiries
              </h4>
              <div className="space-y-3 text-xs text-[#F3EDED]/70">
                <div className="flex justify-between py-1 border-b border-[#F3EDED]/10">
                  <span className="text-[#F3EDED]/40 font-mono">LOCATION</span>
                  <span>Berlin, Germany (CET)</span>
                </div>
                <div className="flex justify-between py-1 border-b border-[#F3EDED]/10">
                  <span className="text-[#F3EDED]/40 font-mono">RESPONSE TIME</span>
                  <span>Within 24 Hours</span>
                </div>
                <div className="flex justify-between py-1 border-b border-[#F3EDED]/10">
                  <span className="text-[#F3EDED]/40 font-mono">PIPELINE TOOLS</span>
                  <span>Houdini, C4D, Redshift, Nuke</span>
                </div>
                <div className="flex justify-between py-1">
                  <span className="text-[#F3EDED]/40 font-mono">AUDIO COLLAB</span>
                  <span>Available upon request</span>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="pt-8 border-t border-[#F3EDED]/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-[#F3EDED]/40">
            <div>&copy; {new Date().getFullYear()} Matteo Backer. All Rights Reserved.</div>
            <div className="flex items-center gap-6">
              <a href="https://x.com" target="_blank" rel="noreferrer" className="hover:text-[#FD4F04] transition-colors">X (Twitter)</a>
              <a href="https://instagram.com" target="_blank" rel="noreferrer" className="hover:text-[#FD4F04] transition-colors">Instagram</a>
              <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="hover:text-[#FD4F04] transition-colors">LinkedIn</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
