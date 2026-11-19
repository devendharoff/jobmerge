// @ts-nocheck
'use client';

import React, { useState, useEffect } from 'react';

const WORDS = ['Design', 'Create', 'Inspire'];

export const LoadingScreen: React.FC<{ onComplete: () => void }> = ({
  onComplete,
}) => {
  const [count, setCount] = useState(0);
  const [wordIndex, setWordIndex] = useState(0);
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    let startTimestamp: number | null = null;
    const duration = 1800; // ms

    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      const current = Math.floor(progress * 100);
      setCount(current);

      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        setTimeout(() => {
          setIsDone(true);
          setTimeout(onComplete, 400);
        }, 300);
      }
    };

    requestAnimationFrame(step);

    const wordInterval = setInterval(() => {
      setWordIndex((prev) => (prev + 1) % WORDS.length);
    }, 600);

    return () => clearInterval(wordInterval);
  }, [onComplete]);

  return (
    <aside
      aria-label="Loading portfolio"
      className={`fixed inset-0 z-[9999] bg-[#0A0A0A] text-white flex flex-col justify-between p-8 md:p-14 select-none transition-opacity duration-500 ${
        isDone ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      {/* Top Left */}
      <div className="text-xs uppercase tracking-[0.3em] text-neutral-500 font-mono">
        Portfolio &bull; Michael Smith
      </div>

      {/* Center Word */}
      <div className="flex items-center justify-center">
        <h2 className="text-4xl md:text-7xl font-serif italic text-white/90 tracking-tight transition-all duration-300 transform">
          {WORDS[wordIndex]}
        </h2>
      </div>

      {/* Bottom Counter */}
      <div className="flex justify-between items-end">
        <span className="text-xs text-neutral-500 font-mono uppercase tracking-widest">
          Loading Experience
        </span>
        <div className="text-6xl md:text-9xl font-serif text-white font-light tabular-nums leading-none">
          {String(count).padStart(3, '0')}
        </div>
      </div>

      {/* Bottom Progress Bar */}
      <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-white/10">
        <div
          className="h-full transition-all duration-75 origin-left"
          style={{
            width: `${count}%`,
            background: 'linear-gradient(90deg, #89AACC 0%, #4E85BF 100%)',
            boxShadow: '0 0 12px rgba(137, 170, 204, 0.5)',
          }}
        />
      </div>
    </aside>
  );
};
