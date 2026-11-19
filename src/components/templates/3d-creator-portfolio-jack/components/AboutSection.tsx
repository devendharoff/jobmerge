// @ts-nocheck
'use client';

import React from 'react';
import { ContactButton } from './ContactButton';

export const AboutSection: React.FC = () => {
  return (
    <section
      id="about"
      className="relative min-h-screen w-full bg-[#0C0C0C] flex flex-col items-center justify-center px-5 sm:px-8 md:px-10 py-24 text-center overflow-hidden select-none"
    >
      {/* 4 Corner 3D Floating Assets */}
      <img
        src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/moon_icon.11395d36.png"
        alt="3D Moon"
        className="pointer-events-none absolute top-[4%] left-[2%] md:left-[4%] w-[100px] sm:w-[150px] md:w-[200px] object-contain drop-shadow-2xl animate-pulse"
        loading="lazy"
      />
      <img
        src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/lego_icon-1.703bb594.png"
        alt="3D Lego"
        className="pointer-events-none absolute top-[4%] right-[2%] md:right-[4%] w-[100px] sm:w-[150px] md:w-[200px] object-contain drop-shadow-2xl"
        loading="lazy"
      />
      <img
        src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/p59_1.4659672e.png"
        alt="3D Object"
        className="pointer-events-none absolute bottom-[6%] left-[3%] md:left-[8%] w-[90px] sm:w-[130px] md:w-[170px] object-contain drop-shadow-2xl"
        loading="lazy"
      />
      <img
        src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/Group_134-1.2e04f3ce.png"
        alt="3D Group"
        className="pointer-events-none absolute bottom-[6%] right-[3%] md:right-[8%] w-[110px] sm:w-[160px] md:w-[210px] object-contain drop-shadow-2xl"
        loading="lazy"
      />

      {/* Heading */}
      <h2
        className="font-black uppercase tracking-tight leading-none text-5xl sm:text-7xl md:text-8xl lg:text-9xl mb-12"
        style={{
          background: 'linear-gradient(180deg, #646973 0%, #BBCCD7 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
        }}
      >
        About me
      </h2>

      {/* Paragraph text */}
      <p className="max-w-[580px] text-[#D7E2EA] font-medium leading-relaxed text-base sm:text-lg md:text-xl mb-16 px-4">
        With more than five years of experience in design, i focus on branding,
        web design, and user experience, i truly enjoy working with businesses
        that aim to stand out and present their best image. Let&apos;s build
        something incredible together!
      </p>

      {/* CTA Button */}
      <ContactButton />
    </section>
  );
};
