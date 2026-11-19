// @ts-nocheck
'use client';

import React, { useState, useEffect } from 'react';

const ROLES = ['Creative', 'Fullstack', 'Founder', 'Scholar'];

export const HeroSection: React.FC = () => {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % ROLES.length);
    }, 2200);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-screen w-full flex flex-col items-center justify-center text-center px-6 overflow-hidden bg-[#0A0A0A] select-none pt-24 pb-16"
    >
      {/* Cosmic Background Canvas & Glow */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute -top-[20%] left-1/2 -translate-x-1/2 w-[600px] md:w-[900px] h-[600px] md:h-[900px] rounded-full opacity-35 blur-[120px]"
          style={{
            background:
              'radial-gradient(circle, rgba(78,133,191,0.6) 0%, rgba(137,170,204,0.3) 40%, transparent 70%)',
          }}
        />
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full opacity-15"
          style={{
            backgroundImage:
              'radial-gradient(circle, #ffffff 1px, transparent 1px)',
            backgroundSize: '32px 32px',
          }}
        />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 max-w-3xl mx-auto flex flex-col items-center">
        {/* Eyebrow */}
        <p className="text-xs uppercase tracking-[0.3em] text-neutral-400 mb-8 font-mono">
          COLLECTION &lsquo;26
        </p>

        {/* Name */}
        <h1 className="text-6xl md:text-8xl lg:text-9xl font-serif italic leading-[0.9] tracking-tight text-white mb-6">
          Michael Smith
        </h1>

        {/* Cycling Role Line */}
        <div className="text-lg md:text-2xl text-neutral-300 font-light mb-6 flex items-center justify-center gap-2">
          <span>A</span>
          <span
            key={roleIndex}
            className="font-serif italic text-white text-2xl md:text-3xl px-1 font-normal transition-all duration-300 inline-block"
            style={{
              textDecoration: 'underline',
              textDecorationColor: '#89AACC',
              textUnderlineOffset: '6px',
            }}
          >
            {ROLES[roleIndex]}
          </span>
          <span>lives in Chicago.</span>
        </div>

        {/* Description */}
        <p className="text-sm md:text-base text-neutral-400 max-w-md mx-auto mb-10 leading-relaxed font-normal">
          Designing seamless digital interactions by focusing on the unique
          nuances which bring systems to life.
        </p>

        {/* CTA Buttons */}
        <div className="inline-flex flex-wrap items-center justify-center gap-4">
          <a
            href="#work"
            className="relative group rounded-full p-[1.5px] transition-transform duration-200 hover:scale-105"
          >
            <div
              className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              style={{
                background:
                  'linear-gradient(90deg, #89AACC 0%, #4E85BF 100%)',
              }}
            />
            <span className="relative z-10 inline-block bg-white hover:bg-neutral-100 text-[#0A0A0A] font-medium text-sm rounded-full px-7 py-3.5 transition-colors">
              See Works
            </span>
          </a>

          <a
            href="#contact"
            className="rounded-full text-sm font-medium px-7 py-3.5 border-2 border-white/20 hover:border-white/50 text-white bg-transparent transition-all duration-200 hover:scale-105"
          >
            Reach out...
          </a>
        </div>
      </div>

      {/* Bottom Fade */}
      <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-[#0A0A0A] to-transparent pointer-events-none" />

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 pointer-events-none opacity-60">
        <span className="text-[10px] uppercase tracking-[0.25em] text-neutral-400 font-mono">
          SCROLL
        </span>
        <div className="w-px h-8 bg-neutral-700 relative overflow-hidden">
          <div className="w-full h-1/2 bg-white animate-bounce" />
        </div>
      </div>
    </section>
  );
};
