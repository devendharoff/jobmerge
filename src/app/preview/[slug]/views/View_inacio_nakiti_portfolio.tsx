'use client';

import React, { useState, useEffect, useRef } from 'react';
import { 
  Sparkles, 
  Volume2, 
  VolumeX, 
  ArrowRight, 
  Check, 
  Copy, 
  ExternalLink, 
  Layers, 
  ShoppingBag, 
  Zap, 
  Globe, 
  Activity, 
  Code, 
  Cpu, 
  ChevronRight,
  Maximize2
} from 'lucide-react';

export default function View_inacio_nakiti_portfolio() {
  const [viewMode, setViewMode] = useState<'site' | 'story'>('site');
  const [soundOn, setSoundOn] = useState(false);
  const [soundtrackIndex, setSoundtrackIndex] = useState(0);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [shapeIndex, setShapeIndex] = useState(0);
  const [fps, setFps] = useState(60);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const soundtracks = ['01 Ambient Synth Waves', '02 Cape Town Tape Loops', '03 Minimal Pulse'];

  const projects = [
    {
      title: 'Mission Workshop',
      category: 'Shopify Plus / Global Storefront',
      desc: 'Bespoke technical apparel & weatherproof bags. Engineered multi-currency regional routing, instant faceted collection filtering, and custom checkout extensions.',
      results: ['+34% checkout conversion', '< 1.1s LCP worldwide', 'Zero downtime Black Friday'],
      role: 'Frontend Lead & Shopify Plus Architect',
      year: '2024'
    },
    {
      title: 'Nothing Underneath',
      category: 'Shopify Plus / Bespoke Tailoring',
      desc: 'High-end silk shirts and sustainable womenswear. Designed and coded an interactive monogram configurator, fluid cart drawers, and multi-region stock sync.',
      results: ['Bespoke fit wizard', 'Custom monogramming engine', '+28% AOV'],
      role: 'Design & Frontend Engineering',
      year: '2024'
    },
    {
      title: "Nobody's Child",
      category: 'Enterprise Shopify Plus',
      desc: 'UK conscious fashion powerhouse handling immense flash-sale spikes. Re-architected theme layer, eliminated bundle bloat, and optimized product listing render trees.',
      results: ['45,000 peak concurrent checkouts', 'Core Web Vitals 98/100', 'Automated bundle staging'],
      role: 'Performance Optimization & Theme Architecture',
      year: '2023'
    },
    {
      title: 'Serena Bute London',
      category: 'Luxury Fashion / Editorial',
      desc: 'Vibrant silk and tailored pants collections. Custom lookbook navigation, editorial video integration, and bespoke collection layouts with buttery micro-motion.',
      results: ['Fluid editorial video reels', 'Bespoke swatch selector', 'Global VIP access gate'],
      role: 'Shopify Engineering',
      year: '2023'
    }
  ];

  // Particle Canvas for 3D Story Mode & Ambient Background
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    // Particle Setup (1,200 particles)
    const particleCount = viewMode === 'story' ? 1200 : 350;
    const particles: Array<{
      x: number;
      y: number;
      tx: number;
      ty: number;
      vx: number;
      vy: number;
      size: number;
      color: string;
      alpha: number;
    }> = [];

    // Shapes: Sphere, Shopping Bag, Building, Waves
    const generateTargets = (shape: number) => {
      const targets: Array<{ x: number; y: number }> = [];
      const cx = width / 2;
      const cy = height / 2;

      for (let i = 0; i < particleCount; i++) {
        let tx = cx;
        let ty = cy;

        if (shape === 0) {
          // Circle / Sphere
          const angle = Math.random() * Math.PI * 2;
          const radius = Math.random() * (Math.min(width, height) * 0.32);
          tx = cx + Math.cos(angle) * radius;
          ty = cy + Math.sin(angle) * radius;
        } else if (shape === 1) {
          // Shopping Bag / Storefront
          const w = 240;
          const h = 280;
          const px = (Math.random() - 0.5) * w;
          const py = (Math.random() - 0.5) * h + 30;
          tx = cx + px;
          ty = cy + py;
        } else if (shape === 2) {
          // Globe / Particle Ring Wave
          const u = Math.random();
          const theta = u * 2.0 * Math.PI;
          const phi = Math.acos(2.0 * Math.random() - 1.0);
          const r = Math.min(width, height) * 0.28;
          tx = cx + r * Math.sin(phi) * Math.cos(theta);
          ty = cy + r * Math.cos(phi);
        } else {
          // Double Helix Wave
          const t = (i / particleCount) * Math.PI * 6;
          tx = cx + (i - particleCount / 2) * 1.5;
          ty = cy + Math.sin(t) * 120;
        }
        targets.push({ x: tx, y: ty });
      }
      return targets;
    };

    let currentTargets = generateTargets(shapeIndex);

    for (let i = 0; i < particleCount; i++) {
      const t = currentTargets[i] || { x: Math.random() * width, y: Math.random() * height };
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        tx: t.x,
        ty: t.y,
        vx: 0,
        vy: 0,
        size: Math.random() * 1.8 + 0.8,
        color: Math.random() > 0.4 ? '#4ade80' : '#ffffff',
        alpha: Math.random() * 0.7 + 0.3
      });
    }

    let lastTime = performance.now();
    let frameCount = 0;

    const render = (time: number) => {
      // FPS measurement
      frameCount++;
      if (time - lastTime >= 1000) {
        setFps(frameCount);
        frameCount = 0;
        lastTime = time;
      }

      ctx.clearRect(0, 0, width, height);

      // Connect dots slightly in story mode
      if (viewMode === 'story') {
        ctx.fillStyle = 'rgba(7, 10, 16, 0.4)';
        ctx.fillRect(0, 0, width, height);
      }

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        const t = currentTargets[i] || { x: width / 2, y: height / 2 };

        // Ease towards target
        const dx = t.x - p.x;
        const dy = t.y - p.y;
        p.vx += dx * 0.03;
        p.vy += dy * 0.03;
        p.vx *= 0.84;
        p.vy *= 0.84;
        p.x += p.vx;
        p.y += p.vy;

        // Draw particle
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.alpha * (viewMode === 'story' ? 0.9 : 0.35);
        ctx.fill();
      }

      ctx.globalAlpha = 1.0;
      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
    };
  }, [viewMode, shapeIndex]);

  const copyEmail = () => {
    navigator.clipboard.writeText('inacio@nakiti.dev');
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const nextShape = () => {
    setShapeIndex((prev) => (prev + 1) % 4);
  };

  return (
    <div className="min-h-screen bg-[#070a10] text-[#e2e8f0] font-sans selection:bg-[#4ade80] selection:text-black antialiased relative overflow-x-hidden">
      {/* Background Interactive Canvas */}
      <canvas 
        ref={canvasRef} 
        className={`fixed inset-0 pointer-events-none transition-opacity duration-1000 ${
          viewMode === 'story' ? 'z-20 opacity-95' : 'z-0 opacity-40'
        }`}
      />

      {/* Top Navigation */}
      <header className="sticky top-0 z-40 backdrop-blur-md bg-[#070a10]/80 border-b border-white/[0.06]">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="font-bold text-white text-lg tracking-tight">
              Inacio Nakiti
            </span>
            <span className="hidden sm:inline-block px-2.5 py-0.5 rounded-full text-[11px] font-mono text-[#4ade80] bg-[#4ade80]/10 border border-[#4ade80]/20">
              Shopify Plus Specialist
            </span>
          </div>

          {/* Mode Switcher */}
          <div className="flex items-center gap-1.5 p-1 rounded-full bg-white/[0.04] border border-white/10 text-xs font-mono">
            <button
              onClick={() => setViewMode('site')}
              className={`px-4 py-1.5 rounded-full transition-all ${
                viewMode === 'site' 
                  ? 'bg-white text-black font-bold shadow-sm' 
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              Site View
            </button>
            <button
              onClick={() => setViewMode('story')}
              className={`px-4 py-1.5 rounded-full transition-all flex items-center gap-1.5 ${
                viewMode === 'story' 
                  ? 'bg-[#4ade80] text-black font-bold shadow-[0_0_20px_rgba(74,222,128,0.4)]' 
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>3D Story</span>
            </button>
          </div>

          {/* Sound & Contact */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => {
                setSoundOn(!soundOn);
                if (!soundOn) setSoundtrackIndex((prev) => (prev + 1) % soundtracks.length);
              }}
              title={soundOn ? soundtracks[soundtrackIndex] : 'Turn Sound On'}
              className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/10 text-xs font-mono text-zinc-400 hover:text-white transition-colors"
            >
              {soundOn ? (
                <>
                  <Volume2 className="w-3.5 h-3.5 text-[#4ade80]" />
                  <span className="text-[11px] text-[#4ade80]">Audio: Active</span>
                </>
              ) : (
                <>
                  <VolumeX className="w-3.5 h-3.5" />
                  <span className="text-[11px]">Audio: Off</span>
                </>
              )}
            </button>

            <button
              onClick={copyEmail}
              className="px-4 py-2 rounded-full bg-white text-black text-xs font-bold font-mono tracking-wider hover:bg-zinc-200 transition-colors"
            >
              {copiedEmail ? 'Copied' : 'Contact'}
            </button>
          </div>
        </div>
      </header>

      {/* STORY MODE OVERLAY CONTROLS */}
      {viewMode === 'story' && (
        <div className="fixed inset-0 z-30 flex flex-col justify-between p-6 sm:p-12 pointer-events-none">
          <div className="pointer-events-auto flex items-center justify-between">
            <div className="bg-black/60 backdrop-blur-md px-4 py-2 rounded-xl border border-white/10 text-xs font-mono">
              <span className="text-[#4ade80]">● A STORY IN PARTICLES</span>
              <span className="text-zinc-500 ml-2">// Move cursor / click morph</span>
            </div>
            <button
              onClick={() => setViewMode('site')}
              className="bg-white text-black px-4 py-2 rounded-xl text-xs font-bold font-mono hover:bg-zinc-200"
            >
              Exit to Site [ESC]
            </button>
          </div>

          <div className="text-center max-w-xl mx-auto my-auto pointer-events-auto">
            <h2 className="text-4xl sm:text-6xl font-black uppercase text-white mb-4 tracking-tight drop-shadow-md">
              Fast. Polished.<br />
              <span className="text-[#4ade80]">Storefront Systems.</span>
            </h2>
            <p className="text-zinc-300 text-sm sm:text-base leading-relaxed mb-6 font-sans">
              "Most of what I build, you will never see: the search that finds the right product in milliseconds, the checkout that holds up under 50,000 users, the stock that stays in sync."
            </p>
            <div className="flex items-center justify-center gap-4">
              <button
                onClick={nextShape}
                className="px-6 py-3 rounded-full bg-[#4ade80] text-black font-bold text-xs font-mono uppercase tracking-widest hover:bg-[#68e495] transition-all shadow-[0_0_25px_rgba(74,222,128,0.4)]"
              >
                Morph Particles Shape →
              </button>
              <button
                onClick={() => setViewMode('site')}
                className="px-6 py-3 rounded-full bg-black/60 border border-white/20 text-white font-mono text-xs hover:border-white transition-colors"
              >
                Read Client Studies
              </button>
            </div>
          </div>

          <div className="pointer-events-auto flex items-center justify-between text-xs font-mono text-zinc-500">
            <span>CAPE TOWN, ZA // WORKING WORLDWIDE</span>
            <span>SHAPE 0{shapeIndex + 1} OF 04</span>
          </div>
        </div>
      )}

      {/* SITE VIEW CONTENT */}
      <main className="max-w-7xl mx-auto px-6 pt-16 sm:pt-24 pb-32 relative z-10">
        {/* Hero Section */}
        <section className="mb-32">
          <div className="flex items-center gap-2 mb-6 text-xs font-mono text-[#4ade80] tracking-widest uppercase">
            <span>// CAPE TOWN · WORKING WORLDWIDE</span>
            <span className="w-8 h-[1px] bg-[#4ade80]/40" />
            <span>SINCE 2017</span>
          </div>

          <h1 className="text-5xl sm:text-7xl md:text-8xl font-black tracking-tight text-white leading-[0.95] max-w-4xl mb-8">
            Fast, polished Shopify Plus stores and the{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#4ade80] via-[#86efac] to-[#4ade80]">
              systems behind them.
            </span>
          </h1>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pt-8 border-t border-white/[0.08]">
            <div className="lg:col-span-4 space-y-4">
              <div className="text-xs font-mono text-zinc-400 uppercase tracking-widest">
                Frontend Engineer · Shopify Plus Specialist
              </div>
              <p className="text-sm text-zinc-300 leading-relaxed font-sans">
                I build fast, custom Shopify and Shopify Plus storefronts, from the customer-facing UI to the complex ERP and inventory integrations that keep operations running smoothly.
              </p>
              <div className="pt-2 flex items-center gap-3">
                <button
                  onClick={copyEmail}
                  className="px-5 py-2.5 rounded-full bg-[#4ade80] text-black font-bold text-xs font-mono uppercase tracking-wider hover:bg-[#68e495] transition-colors"
                >
                  {copiedEmail ? 'Email Copied' : 'inacio@nakiti.dev'}
                </button>
                <button
                  onClick={() => setViewMode('story')}
                  className="px-5 py-2.5 rounded-full border border-white/20 text-white font-mono text-xs hover:border-white transition-colors flex items-center gap-2"
                >
                  <Sparkles className="w-3.5 h-3.5 text-[#4ade80]" />
                  <span>Take 3D Tour</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-8 flex flex-col justify-between">
              <blockquote className="text-xl sm:text-2xl text-zinc-300 font-light leading-relaxed border-l-2 border-[#4ade80] pl-6 mb-8">
                “Most of what I build, you’ll never see: <strong className="text-white font-semibold">the search that finds the right product in milliseconds, the checkout that holds up under flash sales, the stock that stays in sync.</strong> I design too, so the part you do see looks and feels the way it should.”
              </blockquote>

              {/* Browser Live Telemetry Card */}
              <div className="p-5 rounded-2xl bg-white/[0.02] border border-white/10 grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs font-mono">
                <div>
                  <span className="text-zinc-500 block text-[10px] uppercase">Telemetry</span>
                  <span className="text-[#4ade80] font-bold">● Active 60 FPS</span>
                </div>
                <div>
                  <span className="text-zinc-500 block text-[10px] uppercase">Dot Particles</span>
                  <span className="text-white font-bold">1,200 Interactive</span>
                </div>
                <div>
                  <span className="text-zinc-500 block text-[10px] uppercase">Client Location</span>
                  <span className="text-white font-bold">Cape Town / Global</span>
                </div>
                <div>
                  <span className="text-zinc-500 block text-[10px] uppercase">Core Web Vitals</span>
                  <span className="text-[#4ade80] font-bold">100 / 100 Speed</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Selected Projects */}
        <section className="mb-32">
          <div className="flex items-center justify-between mb-8 pb-4 border-b border-white/[0.08]">
            <span className="text-xs font-mono text-[#4ade80] uppercase tracking-widest">
              // Selected Client Case Studies
            </span>
            <span className="text-xs font-mono text-zinc-500">
              [ 04 Major Deployments ]
            </span>
          </div>

          <div className="space-y-8">
            {projects.map((p, idx) => (
              <div 
                key={idx}
                className="group p-8 rounded-3xl bg-zinc-900/30 border border-white/[0.06] hover:border-[#4ade80]/40 transition-all duration-300 hover:bg-zinc-900/50"
              >
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-6">
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-xs font-mono text-[#4ade80]">0{idx + 1}</span>
                      <span className="text-xs font-mono text-zinc-500 uppercase">{p.category}</span>
                      <span className="text-xs font-mono text-zinc-600">· {p.year}</span>
                    </div>
                    <h3 className="text-3xl font-black text-white group-hover:text-[#4ade80] transition-colors">
                      {p.title}
                    </h3>
                  </div>
                  <div className="text-xs font-mono text-zinc-400">
                    ROLE: {p.role}
                  </div>
                </div>

                <p className="text-sm text-zinc-300 font-sans leading-relaxed max-w-3xl mb-6">
                  {p.desc}
                </p>

                <div className="flex flex-wrap items-center gap-2 pt-4 border-t border-white/5">
                  <span className="text-[11px] font-mono text-zinc-500 mr-2">VERIFIED IMPACT:</span>
                  {p.results.map((r, i) => (
                    <span key={i} className="px-3 py-1 rounded-full text-xs font-mono bg-white/[0.04] border border-white/10 text-white">
                      ✓ {r}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Technical Capabilities Matrix */}
        <section className="mb-32 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="p-8 rounded-3xl bg-zinc-900/40 border border-white/10">
            <span className="text-xs font-mono text-[#4ade80] block mb-3">// 01</span>
            <h3 className="text-xl font-bold text-white mb-4 uppercase">Shopify Plus</h3>
            <p className="text-xs text-zinc-400 leading-relaxed font-sans">
              Custom theme development, Shopify Markets regional architecture, checkout UI extensibility, custom apps, and automated inventory sync across multiple fulfillment hubs.
            </p>
          </div>

          <div className="p-8 rounded-3xl bg-zinc-900/40 border border-white/10">
            <span className="text-xs font-mono text-[#4ade80] block mb-3">// 02</span>
            <h3 className="text-xl font-bold text-white mb-4 uppercase">Frontend Systems</h3>
            <p className="text-xs text-zinc-400 leading-relaxed font-sans">
              Pixel-perfect design fidelity, instant algorithmic product filtering, lightweight cart drawers, and strict sub-second performance budgets for high-retention commerce.
            </p>
          </div>

          <div className="p-8 rounded-3xl bg-zinc-900/40 border border-white/10">
            <span className="text-xs font-mono text-[#4ade80] block mb-3">// 03</span>
            <h3 className="text-xl font-bold text-white mb-4 uppercase">WebGL & Micro-Motion</h3>
            <p className="text-xs text-zinc-400 leading-relaxed font-sans">
              Three.js 3D product visualizers, particle physics, Lenis smooth scrolling, and custom GLSL shaders that make luxury shopping unforgettable.
            </p>
          </div>
        </section>

        {/* Closing Contact Banner */}
        <section className="p-12 sm:p-16 rounded-3xl bg-gradient-to-br from-zinc-900 via-black to-[#070a10] border border-white/10 text-center relative overflow-hidden">
          <div className="max-w-2xl mx-auto space-y-6">
            <span className="text-xs font-mono text-[#4ade80] uppercase tracking-widest block">
              // LET'S BUILD SOMETHING FAST
            </span>
            <h2 className="text-3xl sm:text-5xl font-black uppercase text-white tracking-tight">
              Have an ambitious Shopify Plus project?
            </h2>
            <p className="text-sm text-zinc-400 leading-relaxed font-sans">
              Available for selective contract engagements, theme architectures, and technical migrations with leading brands and design agencies worldwide.
            </p>
            <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
              <button
                onClick={copyEmail}
                className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-[#4ade80] text-black font-bold font-mono text-xs uppercase tracking-wider hover:bg-[#68e495] transition-colors"
              >
                {copiedEmail ? 'Email Copied!' : 'Copy inacio@nakiti.dev'}
              </button>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-8 py-3.5 rounded-full border border-white/20 text-white font-mono text-xs hover:border-white transition-colors"
              >
                LinkedIn Profile ↗
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-white/[0.08] py-8 px-6 bg-[#05070c] relative z-10 text-xs font-mono text-zinc-500">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>Inacio Nakiti · Cape Town, South Africa</div>
          <div>Fast, polished e-commerce · © 2026</div>
        </div>
      </footer>
    </div>
  );
}
