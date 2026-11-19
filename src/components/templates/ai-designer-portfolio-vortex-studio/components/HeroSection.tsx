// @ts-nocheck
'use client';

import React from 'react';
import { Button } from './Button';
import { useInViewAnimation } from '../hooks/useInViewAnimation';

export const HeroSection: React.FC = () => {
  const { ref, inView } = useInViewAnimation<HTMLElement>();

  return (
    <header
      ref={ref}
      className="w-full flex flex-col items-center justify-center pt-12 md:pt-16 px-6 text-center"
    >
      <div className="max-w-[440px] mx-auto flex flex-col items-center">
        {/* Logo */}
        <h1
          className={`font-serif text-[32px] md:text-[40px] lg:text-[44px] font-semibold text-[#051A24] tracking-tight mb-4 transition-all duration-700 ${
            inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
          style={{ transitionDelay: '100ms' }}
        >
          Viktor Oddy
        </h1>

        {/* Tagline */}
        <p
          className={`font-mono text-xs md:text-sm text-[#051A24] mb-2 tracking-wide transition-all duration-700 ${
            inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
          style={{ transitionDelay: '200ms' }}
        >
          The creative studio of Viktor Oddy
        </p>

        {/* Main Heading */}
        <h2
          className={`text-[32px] md:text-[40px] lg:text-[44px] leading-[1.1] text-[#0D212C] tracking-tight whitespace-nowrap mt-2 mb-4 transition-all duration-700 ${
            inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
          style={{ transitionDelay: '300ms' }}
        >
          Build the <span className="font-serif italic font-medium">next wave</span>,
          <br />
          the <span className="font-serif italic font-medium">bold way.</span>
        </h2>

        {/* Description Paragraphs */}
        <div
          className={`flex flex-col gap-6 text-sm md:text-base text-[#051A24] leading-relaxed mt-5 md:mt-6 text-left transition-all duration-700 ${
            inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
          style={{ transitionDelay: '400ms' }}
        >
          <p>
            I spent seven years at Apple crafting products used by over a billion
            people. I founded Vortex Studio to bring that same level of thinking to
            innovators shaping what comes next.
          </p>
          <p>
            The studio is deliberately small. I guide the creative vision on
            every project, backed by a veteran design crew that moves fast without
            cutting corners.
          </p>
          <p className="font-medium text-[#0D212C]">
            Projects start at $5,000 per month.
          </p>
        </div>

        {/* CTA Buttons */}
        <div
          className={`flex flex-col sm:flex-row gap-3 md:gap-4 mt-6 md:mt-8 w-full justify-center transition-all duration-700 ${
            inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
          style={{ transitionDelay: '500ms' }}
        >
          <Button variant="primary" href="#contact">
            Start a chat
          </Button>
          <Button variant="secondary" href="#projects">
            View projects
          </Button>
        </div>
      </div>
    </header>
  );
};
