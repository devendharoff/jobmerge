// @ts-nocheck
'use client';

import React from 'react';

const STATS = [
  { value: '20+', label: 'Years Experience' },
  { value: '95+', label: 'Projects Done' },
  { value: '200%', label: 'Satisfied Clients' },
];

export const StatsSection: React.FC = () => {
  return (
    <section className="w-full bg-[#0A0A0A] py-16 md:py-24 border-y border-white/10 px-6">
      <div className="max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-6 text-center">
        {STATS.map((s) => (
          <div key={s.label} className="flex flex-col items-center">
            <span className="text-5xl md:text-7xl font-serif italic text-white tracking-tight">
              {s.value}
            </span>
            <span className="text-xs uppercase tracking-[0.25em] text-neutral-400 font-mono mt-3">
              {s.label}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
};
