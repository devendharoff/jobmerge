// @ts-nocheck
'use client';

import React from 'react';
import { ArrowUpRight } from 'lucide-react';

export const ContactFooter: React.FC = () => {
  return (
    <footer
      id="contact"
      className="relative w-full bg-[#0A0A0A] pt-20 pb-12 overflow-hidden text-center text-white"
    >
      {/* Background ambient glow */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[350px] opacity-25 blur-[120px] pointer-events-none"
        style={{
          background:
            'radial-gradient(circle, #4E85BF 0%, #89AACC 40%, transparent 70%)',
        }}
      />

      {/* Marquee Banner */}
      <div className="w-full overflow-hidden mb-16 select-none opacity-40 hover:opacity-75 transition-opacity">
        <style dangerouslySetInnerHTML={{ __html: `
          @keyframes cosmicMarquee {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
          .animate-cosmic-marquee {
            display: flex;
            width: max-content;
            animation: cosmicMarquee 25s linear infinite;
          }
        ` }} />
        <div className="animate-cosmic-marquee text-4xl md:text-6xl font-serif tracking-widest uppercase font-light text-white/50">
          {[...Array(8)].map((_, i) => (
            <span key={i} className="mx-6">
              BUILDING THE FUTURE &bull;
            </span>
          ))}
        </div>
      </div>

      {/* Contact CTA */}
      <div className="relative z-10 max-w-xl mx-auto px-6 mb-20">
        <h2 className="text-3xl md:text-5xl font-serif italic text-white mb-6">
          Let&rsquo;s start something cosmic.
        </h2>
        <p className="text-neutral-400 text-sm md:text-base mb-8">
          Currently taking on select design &amp; full-stack projects for Q1/Q2.
        </p>

        <a
          href="mailto:hello@michaelsmith.com"
          className="relative inline-flex group rounded-full p-[1.5px] transition-transform duration-300 hover:scale-105"
        >
          <div
            className="absolute inset-0 rounded-full"
            style={{
              background:
                'linear-gradient(90deg, #89AACC 0%, #4E85BF 100%)',
            }}
          />
          <span className="relative z-10 inline-flex items-center gap-2 bg-[#0A0A0A] group-hover:bg-[#141414] text-white rounded-full px-8 py-4 font-medium text-sm md:text-base transition-colors">
            <span>hello@michaelsmith.com</span>
            <ArrowUpRight className="w-4 h-4 text-[#89AACC]" />
          </span>
        </a>
      </div>

      {/* Footer Bottom Bar */}
      <div className="max-w-[1200px] mx-auto px-6 border-t border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-6 text-xs text-neutral-500 font-mono">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-neutral-300">Available for projects</span>
        </div>

        <div className="flex items-center gap-6">
          <a
            href="https://twitter.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors"
          >
            Twitter
          </a>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors"
          >
            LinkedIn
          </a>
          <a
            href="https://dribbble.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors"
          >
            Dribbble
          </a>
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors"
          >
            GitHub
          </a>
        </div>
      </div>
    </footer>
  );
};
