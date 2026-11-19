// @ts-nocheck
'use client';

import React from 'react';
import { ArrowUpRight } from 'lucide-react';

interface JournalEntry {
  title: string;
  date: string;
  readTime: string;
  image: string;
}

const ENTRIES: JournalEntry[] = [
  {
    title: 'The Evolution of Design Engineering in the AI Age',
    date: 'Oct 2026',
    readTime: '4 min read',
    image:
      'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=300&q=80',
  },
  {
    title: 'Micro-interactions That Elevate Ordinary Software',
    date: 'Aug 2026',
    readTime: '6 min read',
    image:
      'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=300&q=80',
  },
  {
    title: 'Spatial Audio and Haptic Feedback in Interfaces',
    date: 'Jun 2026',
    readTime: '5 min read',
    image:
      'https://images.unsplash.com/photo-1508739773434-c26b3d09e071?auto=format&fit=crop&w=300&q=80',
  },
  {
    title: 'Principles for Sustainable Design Systems at Scale',
    date: 'Apr 2026',
    readTime: '8 min read',
    image:
      'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=300&q=80',
  },
];

export const JournalSection: React.FC = () => {
  return (
    <section id="journal" className="w-full bg-[#0A0A0A] py-16 md:py-24 px-6 md:px-10 lg:px-16">
      <div className="max-w-[1200px] mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span className="w-8 h-px bg-white/20" />
              <span className="text-xs uppercase tracking-[0.3em] text-neutral-400 font-mono">
                Journal
              </span>
            </div>
            <h2 className="text-3xl md:text-5xl font-light text-white tracking-tight">
              Recent <span className="font-serif italic">thoughts</span>
            </h2>
            <p className="text-neutral-400 text-sm md:text-base mt-2 max-w-md">
              Essays and insights on interface craftsmanship and creative coding.
            </p>
          </div>
        </div>

        {/* Horizontal Pills */}
        <div className="flex flex-col gap-4">
          {ENTRIES.map((entry) => (
            <div
              key={entry.title}
              className="group flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-4 md:p-5 rounded-[28px] sm:rounded-full bg-[#141414]/70 hover:bg-[#1a1a1a] border border-white/10 hover:border-white/25 transition-all duration-300 cursor-pointer"
            >
              <div className="flex items-center gap-4">
                <img
                  src={entry.image}
                  alt={entry.title}
                  className="w-12 h-12 rounded-full object-cover border border-white/10"
                  loading="lazy"
                />
                <div>
                  <h3 className="text-sm sm:text-base font-medium text-white group-hover:text-[#89AACC] transition-colors">
                    {entry.title}
                  </h3>
                  <div className="flex items-center gap-2 text-xs text-neutral-400 font-mono mt-0.5">
                    <span>{entry.date}</span>
                    <span>&bull;</span>
                    <span>{entry.readTime}</span>
                  </div>
                </div>
              </div>

              <div className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center text-neutral-400 group-hover:text-white group-hover:border-white/30 transition-all self-end sm:self-center mr-2">
                <ArrowUpRight className="w-4 h-4" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
