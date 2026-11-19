// @ts-nocheck
'use client';

import React from 'react';
import { Button } from './Button';
import { ArrowUpRight } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer id="contact" className="w-full max-w-[1200px] mx-auto px-6 py-16">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-10 border-t border-slate-200/80 pt-12">
        {/* Left Side: CTA */}
        <div>
          <Button variant="primary" href="mailto:viktor@vortexstudio.com">
            Start a chat
          </Button>
        </div>

        {/* Right Side: Links */}
        <div className="flex flex-row gap-16 md:gap-24">
          <div className="flex flex-col gap-3">
            <span className="text-xs uppercase tracking-wider text-[#051A24]/40 font-mono mb-1">
              Index
            </span>
            <a
              href="#projects"
              className="text-base text-[#051A24] hover:opacity-60 transition-opacity font-medium"
            >
              Services
            </a>
            <a
              href="#projects"
              className="text-base text-[#051A24] hover:opacity-60 transition-opacity font-medium"
            >
              Work
            </a>
            <a
              href="#about"
              className="text-base text-[#051A24] hover:opacity-60 transition-opacity font-medium"
            >
              About
            </a>
          </div>

          <div className="flex flex-col gap-3">
            <span className="text-xs uppercase tracking-wider text-[#051A24]/40 font-mono mb-1">
              Social
            </span>
            <a
              href="https://x.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-base text-[#051A24] hover:opacity-60 transition-opacity font-medium"
            >
              x.com
              <ArrowUpRight className="w-3.5 h-3.5 text-[#051A24]/60" />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-base text-[#051A24] hover:opacity-60 transition-opacity font-medium"
            >
              LinkedIn
              <ArrowUpRight className="w-3.5 h-3.5 text-[#051A24]/60" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
