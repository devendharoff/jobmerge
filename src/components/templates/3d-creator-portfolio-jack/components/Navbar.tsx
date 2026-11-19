// @ts-nocheck
'use client';

import React from 'react';

export const Navbar: React.FC = () => {
  return (
    <nav className="w-full flex items-center justify-between px-6 md:px-10 pt-6 md:pt-8 text-[#D7E2EA] font-medium uppercase tracking-wider text-sm md:text-lg lg:text-[1.3rem] select-none">
      <a
        href="#about"
        className="hover:opacity-70 transition-opacity duration-200"
      >
        About
      </a>
      <a
        href="#services"
        className="hover:opacity-70 transition-opacity duration-200"
      >
        Services
      </a>
      <a
        href="#projects"
        className="hover:opacity-70 transition-opacity duration-200"
      >
        Projects
      </a>
      <a
        href="#contact"
        className="hover:opacity-70 transition-opacity duration-200"
      >
        Contact
      </a>
    </nav>
  );
};
