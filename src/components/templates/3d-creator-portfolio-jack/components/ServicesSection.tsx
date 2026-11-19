// @ts-nocheck
'use client';

import React from 'react';

const SERVICES = [
  {
    num: '01',
    name: '3D Modeling',
    desc: 'Creation of detailed objects, characters, or environments tailored to specific client needs, ideal for games, products, and visualizations.',
  },
  {
    num: '02',
    name: 'Rendering',
    desc: 'High-quality, photorealistic renders that showcase designs with custom lighting, textures, and materials to bring concepts to life.',
  },
  {
    num: '03',
    name: 'Motion Design',
    desc: 'Dynamic animations and motion graphics that add energy and storytelling to brands, products, and digital experiences.',
  },
  {
    num: '04',
    name: 'Branding',
    desc: 'Crafting cohesive visual identities — from logos to full brand systems — that communicate a clear and memorable presence.',
  },
  {
    num: '05',
    name: 'Web Design',
    desc: 'Designing clean, modern, and conversion-focused websites with attention to layout, typography, and user experience.',
  },
];

export const ServicesSection: React.FC = () => {
  return (
    <section
      id="services"
      className="w-full bg-white text-[#0C0C0C] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] px-5 sm:px-8 md:px-12 py-20 sm:py-24 md:py-32 select-none relative z-10"
    >
      <div className="max-w-6xl mx-auto">
        {/* Heading */}
        <h2 className="font-black uppercase tracking-tight text-5xl sm:text-7xl md:text-8xl lg:text-9xl text-center mb-16 sm:mb-20 md:mb-28">
          Services
        </h2>

        {/* Vertical Services Stack */}
        <div className="flex flex-col">
          {SERVICES.map((s, idx) => (
            <div
              key={s.num}
              className={`flex flex-col md:flex-row items-start md:items-center justify-between py-8 sm:py-10 md:py-12 ${
                idx > 0 ? 'border-t border-[#0C0C0C]/15' : ''
              }`}
            >
              {/* Giant Number */}
              <div className="font-black text-6xl sm:text-7xl md:text-8xl lg:text-9xl text-[#0C0C0C] tracking-tighter md:w-1/3 leading-none mb-4 md:mb-0">
                {s.num}
              </div>

              {/* Title & Desc */}
              <div className="md:w-2/3">
                <h3 className="font-bold uppercase text-2xl sm:text-3xl md:text-4xl text-[#0C0C0C] mb-2 tracking-wide">
                  {s.name}
                </h3>
                <p className="font-light text-[#0C0C0C]/70 text-sm sm:text-base md:text-lg leading-relaxed max-w-xl">
                  {s.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
