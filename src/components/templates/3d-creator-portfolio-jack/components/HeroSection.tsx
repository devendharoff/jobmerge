// @ts-nocheck
'use client';

import React, { useState, useRef, useEffect } from 'react';
import { Navbar } from './Navbar';
import { ContactButton } from './ContactButton';

export const HeroSection: React.FC = () => {
  const portraitRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!portraitRef.current) return;
      const rect = portraitRef.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const dx = (e.clientX - centerX) / 18;
      const dy = (e.clientY - centerY) / 18;
      setMousePos({ x: Math.max(-25, Math.min(25, dx)), y: Math.max(-25, Math.min(25, dy)) });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <section className="relative min-h-screen w-full flex flex-col justify-between overflow-x-clip bg-[#0C0C0C] px-4 md:px-8 select-none">
      {/* Top Navbar */}
      <Navbar />

      {/* Massive Heading */}
      <div className="w-full text-center overflow-hidden my-auto py-4">
        <h1
          className="font-black uppercase tracking-tight leading-none whitespace-nowrap select-none text-[14vw] sm:text-[15vw] md:text-[16vw] lg:text-[17.5vw]"
          style={{
            background: 'linear-gradient(180deg, #646973 0%, #BBCCD7 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}
        >
          Hi, i&apos;m jack
        </h1>
      </div>

      {/* Hero 3D Portrait */}
      <div
        ref={portraitRef}
        className="absolute left-1/2 -translate-x-1/2 z-10 pointer-events-none w-[280px] sm:w-[360px] md:w-[440px] lg:w-[500px] bottom-0"
        style={{
          transform: `translate(calc(-50% + ${mousePos.x}px), ${mousePos.y}px)`,
          transition: 'transform 0.2s ease-out',
        }}
      >
        <img
          src="https://shrug-person-78902957.figma.site/_components/v2/d24c01ad3a56fc65e942a1f501eb73db42d7cf9a/Rectangle_40443.81459862.png"
          alt="Jack 3D Creator Portrait"
          className="w-full h-auto object-contain drop-shadow-2xl"
          loading="eager"
        />
      </div>

      {/* Bottom Bar */}
      <div className="relative z-20 flex justify-between items-end pb-7 sm:pb-8 md:pb-10 pt-6">
        {/* Left tagline */}
        <p className="text-[#D7E2EA] font-light uppercase tracking-wide leading-snug max-w-[160px] sm:max-w-[220px] md:max-w-[260px] text-xs sm:text-sm md:text-base">
          a 3d creator driven by crafting striking and unforgettable projects
        </p>

        {/* Right CTA */}
        <ContactButton />
      </div>
    </section>
  );
};
