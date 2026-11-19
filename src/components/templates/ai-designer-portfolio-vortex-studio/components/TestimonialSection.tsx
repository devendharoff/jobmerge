// @ts-nocheck
'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Quote } from 'lucide-react';
import { useInViewAnimation } from '../hooks/useInViewAnimation';

export const TestimonialSection: React.FC = () => {
  const { ref, inView } = useInViewAnimation<HTMLElement>();
  const imageRef = useRef<HTMLImageElement>(null);
  const [offsetY, setOffsetY] = useState(0);

  useEffect(() => {
    let animFrame: number;

    const handleScroll = () => {
      if (!imageRef.current) return;
      const rect = imageRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;

      if (rect.top < windowHeight && rect.bottom > 0) {
        const progress = (windowHeight - rect.top) / (windowHeight + rect.height);
        const offset = (progress - 0.5) * 60; // Max offset
        setOffsetY(offset);
      }
    };

    const onScroll = () => {
      cancelAnimationFrame(animFrame);
      animFrame = requestAnimationFrame(handleScroll);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(animFrame);
    };
  }, []);

  return (
    <section
      ref={ref}
      className="w-full py-16 px-6 flex flex-col items-center justify-center text-center"
    >
      <div className="max-w-2xl mx-auto flex flex-col items-center">
        {/* Quote Icon */}
        <div
          className={`mb-6 transition-all duration-700 ${
            inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
          style={{ transitionDelay: '100ms' }}
        >
          <Quote className="w-6 h-6 text-[#051A24]" />
        </div>

        {/* Large Quote */}
        <blockquote
          className={`text-[32px] md:text-[40px] lg:text-[44px] leading-[1.1] text-[#0D212C] tracking-tight font-normal mb-6 transition-all duration-700 ${
            inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
          style={{ transitionDelay: '200ms' }}
        >
          &lsquo;I left <span className="font-serif italic font-medium">Apple</span> to build the
          studio I always wanted to work with&rsquo;
        </blockquote>

        {/* Author */}
        <p
          className={`italic text-sm text-[#273C46] mb-10 transition-all duration-700 ${
            inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
          style={{ transitionDelay: '300ms' }}
        >
          Viktor Oddy
        </p>

        {/* Company Logos */}
        <div
          className={`flex items-center justify-center gap-10 md:gap-14 mb-14 text-slate-900 font-medium transition-all duration-700 ${
            inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
          style={{ transitionDelay: '400ms' }}
        >
          <span className="text-[24px] tracking-tight w-[80px] text-center">Apple</span>
          <span className="text-[24px] tracking-wider w-[83px] text-center font-bold">IDEO</span>
          <span className="text-[24px] tracking-tight w-[110px] text-center font-semibold">Polygon</span>
        </div>

        {/* Parallax Image */}
        <div
          className={`w-full max-w-xs overflow-hidden rounded-2xl shadow-lg border border-slate-100 transition-all duration-700 ${
            inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
          style={{ transitionDelay: '500ms' }}
        >
          <img
            ref={imageRef}
            src="https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260330_103804_7aa5494f-4d5b-432e-9dc7-20715275f143.png&w=1280&q=85"
            alt="Chris Halaska"
            className="w-full h-auto object-cover rounded-2xl transition-transform ease-out duration-300"
            style={{
              transform: `translateY(${offsetY}px) scale(1.05)`,
            }}
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
};
