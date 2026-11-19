// @ts-nocheck
'use client';

import React, { useState, useRef, useCallback } from 'react';

const SPAWN_IMAGES = [
  'https://motionsites.ai/assets/hero-space-voyage-preview-eECLH3Yc.gif',
  'https://motionsites.ai/assets/hero-portfolio-cosmic-preview-BpvWJ3Nc.gif',
  'https://motionsites.ai/assets/hero-velorah-preview-CJNTtbpd.gif',
  'https://motionsites.ai/assets/hero-asme-preview-B_nGDnTP.gif',
  'https://motionsites.ai/assets/hero-transform-data-preview-Cx5OU29N.gif',
  'https://motionsites.ai/assets/hero-aethera-preview-DknSlcTa.gif',
];

interface FloatingTrailItem {
  id: number;
  x: number;
  y: number;
  rotation: number;
  image: string;
}

export const PartnerSection: React.FC = () => {
  const [trail, setTrail] = useState<FloatingTrailItem[]>([]);
  const lastSpawnTime = useRef(0);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const now = Date.now();
    if (now - lastSpawnTime.current < 90) return;
    lastSpawnTime.current = now;

    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const newItem: FloatingTrailItem = {
      id: now + Math.random(),
      x,
      y,
      rotation: (Math.random() - 0.5) * 20,
      image: SPAWN_IMAGES[Math.floor(Math.random() * SPAWN_IMAGES.length)],
    };

    setTrail((prev) => [...prev.slice(-12), newItem]);

    setTimeout(() => {
      setTrail((prev) => prev.filter((item) => item.id !== newItem.id));
    }, 1100);
  }, []);

  return (
    <section className="w-full py-16 px-6">
      <div
        ref={containerRef}
        onMouseMove={handleMouseMove}
        className="relative max-w-7xl mx-auto py-32 md:py-48 rounded-[40px] bg-white border border-slate-100 flex flex-col items-center justify-center text-center overflow-hidden shadow-[0_4px_30px_rgba(0,0,0,0.06)] select-none"
      >
        {/* Floating Interactive GIFs */}
        {trail.map((item) => (
          <div
            key={item.id}
            className="pointer-events-none absolute z-10 w-32 md:w-44 h-24 md:h-32 rounded-xl overflow-hidden shadow-2xl border-2 border-white/60 animate-fade-out"
            style={{
              left: `${item.x}px`,
              top: `${item.y}px`,
              transform: `translate(-50%, -50%) rotate(${item.rotation}deg)`,
              animation: 'fadeAndScale 1000ms forwards ease-out',
            }}
          >
            <img
              src={item.image}
              alt="Cursor trail"
              className="w-full h-full object-cover"
            />
          </div>
        ))}

        <style dangerouslySetInnerHTML={{ __html: `
          @keyframes fadeAndScale {
            0% { opacity: 0.95; transform: translate(-50%, -50%) scale(0.9); }
            100% { opacity: 0; transform: translate(-50%, -50%) scale(0.6); }
          }
        ` }} />

        {/* Heading */}
        <h2 className="relative z-20 font-serif text-[48px] md:text-[64px] lg:text-[80px] leading-tight text-[#0D212C] font-semibold mb-12 tracking-tight">
          Partner with us
        </h2>

        {/* CTA Button with avatar */}
        <a
          href="#contact"
          className="relative z-20 inline-flex items-center gap-4 bg-[#051A24] text-white rounded-full pl-3 pr-8 py-2.5 transition-transform duration-300 hover:scale-105 active:scale-95 cursor-pointer"
          style={{
            boxShadow:
              '0 1px 2px 0 rgba(5,26,36,0.1), 0 4px 4px 0 rgba(5,26,36,0.09), 0 9px 6px 0 rgba(5,26,36,0.05), 0 17px 7px 0 rgba(5,26,36,0.01), 0 26px 7px 0 rgba(5,26,36,0), inset 0 2px 8px 0 rgba(255,255,255,0.4)',
          }}
        >
          <img
            src="https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=150"
            alt="Viktor Oddy"
            className="w-10 h-10 rounded-full object-cover border border-white/20"
          />
          <span className="font-medium text-sm md:text-base">
            Start chat with Viktor
          </span>
        </a>
      </div>
    </section>
  );
};
