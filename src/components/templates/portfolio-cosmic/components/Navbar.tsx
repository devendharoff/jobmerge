// @ts-nocheck
'use client';

import React, { useState, useEffect } from 'react';

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [activeTab, setActiveTab] = useState('Home');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 80);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex justify-center pt-4 md:pt-6 px-4 pointer-events-none">
      <nav
        aria-label="Main Navigation"
        className={`pointer-events-auto inline-flex items-center rounded-full backdrop-blur-md border border-white/10 bg-[#141414]/90 px-2 py-1.5 transition-all duration-300 ${
          scrolled ? 'shadow-xl shadow-black/40 border-white/20' : ''
        }`}
      >
        {/* Logo */}
        <a
          href="#home"
          className="relative group p-0.5 rounded-full flex items-center justify-center transition-transform hover:scale-110"
        >
          <div
            className="w-8 h-8 rounded-full p-[1.5px] transition-all duration-500"
            style={{
              background:
                'linear-gradient(90deg, #89AACC 0%, #4E85BF 100%)',
            }}
          >
            <div className="w-full h-full bg-[#0A0A0A] rounded-full flex items-center justify-center text-white/90 font-serif italic text-xs font-semibold">
              JA
            </div>
          </div>
        </a>

        {/* Divider */}
        <div className="w-px h-4 bg-white/15 mx-2 hidden sm:block" />

        {/* Nav Links */}
        <div className="flex items-center gap-1">
          {['Home', 'Work', 'Journal'].map((tab) => {
            const isActive = activeTab === tab;
            return (
              <a
                key={tab}
                href={`#${tab.toLowerCase()}`}
                onClick={() => setActiveTab(tab)}
                className={`text-xs sm:text-sm rounded-full px-3 sm:px-4 py-1.5 transition-all duration-200 cursor-pointer ${
                  isActive
                    ? 'text-white bg-white/15 font-medium'
                    : 'text-neutral-400 hover:text-white hover:bg-white/10'
                }`}
              >
                {tab}
              </a>
            );
          })}
        </div>

        {/* Divider */}
        <div className="w-px h-4 bg-white/15 mx-2" />

        {/* Say Hi Button */}
        <a
          href="#contact"
          className="relative group rounded-full p-[1.5px] text-xs sm:text-sm font-medium transition-transform duration-200 hover:scale-105"
        >
          <div
            className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            style={{
              background:
                'linear-gradient(90deg, #89AACC 0%, #4E85BF 100%)',
            }}
          />
          <span className="relative z-10 flex items-center gap-1 bg-[#141414] hover:bg-neutral-900 text-white rounded-full px-3 sm:px-4 py-1.5 transition-colors">
            Say hi <span className="text-[#89AACC]">&nearr;</span>
          </span>
        </a>
      </nav>
    </header>
  );
};
