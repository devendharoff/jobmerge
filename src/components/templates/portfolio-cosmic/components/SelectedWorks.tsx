// @ts-nocheck
'use client';

import React from 'react';
import { ArrowUpRight } from 'lucide-react';

interface Project {
  title: string;
  category: string;
  image: string;
  cols: string;
}

const PROJECTS: Project[] = [
  {
    title: 'Automotive Motion',
    category: '3D Simulation & CGI',
    image:
      'https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&w=1200&q=80',
    cols: 'md:col-span-7',
  },
  {
    title: 'Urban Architecture',
    category: 'Spatial Design',
    image:
      'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=80',
    cols: 'md:col-span-5',
  },
  {
    title: 'Human Perspective',
    category: 'Editorial Photography',
    image:
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80',
    cols: 'md:col-span-5',
  },
  {
    title: 'Brand Identity',
    category: 'Digital Systems',
    image:
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
    cols: 'md:col-span-7',
  },
];

export const SelectedWorks: React.FC = () => {
  return (
    <section id="work" className="w-full bg-[#0A0A0A] py-16 md:py-24 px-6 md:px-10 lg:px-16">
      <div className="max-w-[1200px] mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span className="w-8 h-px bg-white/20" />
              <span className="text-xs uppercase tracking-[0.3em] text-neutral-400 font-mono">
                Selected Work
              </span>
            </div>
            <h2 className="text-3xl md:text-5xl font-light text-white tracking-tight">
              Featured <span className="font-serif italic">projects</span>
            </h2>
            <p className="text-neutral-400 text-sm md:text-base mt-2 max-w-md">
              A selection of projects I&rsquo;ve worked on, from concept to launch.
            </p>
          </div>

          <a
            href="#work"
            className="mt-6 md:mt-0 inline-flex items-center gap-2 text-xs md:text-sm text-white/80 hover:text-white border border-white/15 hover:border-white/40 rounded-full px-5 py-2.5 transition-all"
          >
            <span>View all work</span>
            <ArrowUpRight className="w-4 h-4 text-[#89AACC]" />
          </a>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-6">
          {PROJECTS.map((proj) => (
            <div
              key={proj.title}
              className={`group relative rounded-3xl overflow-hidden border border-white/10 bg-[#141414] aspect-[4/3] md:aspect-[16/10] ${proj.cols}`}
            >
              {/* Image */}
              <img
                src={proj.image}
                alt={proj.title}
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                loading="lazy"
              />

              {/* Halftone / Dark overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none" />

              {/* Card Label info */}
              <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between z-10">
                <div>
                  <span className="text-[11px] font-mono uppercase tracking-widest text-[#89AACC]">
                    {proj.category}
                  </span>
                  <h3 className="text-xl md:text-2xl font-serif italic text-white font-medium mt-1">
                    {proj.title}
                  </h3>
                </div>

                <div className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white group-hover:bg-white group-hover:text-black transition-all">
                  <ArrowUpRight className="w-5 h-5" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
