// @ts-nocheck
'use client';

import React, { useState, useEffect } from 'react';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { useInViewAnimation } from '../hooks/useInViewAnimation';

interface Testimonial {
  name: string;
  role: string;
  text: string;
  avatar: string;
}

const TESTIMONIALS: Testimonial[] = [
  {
    name: 'Marcus Anderson',
    role: 'CEO, Data.storage',
    text: 'With very little guidance team delivered designs that were consistently spot on. Our conversion rates improved immediately upon launch.',
    avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=150',
  },
  {
    name: 'alexwu',
    role: 'Founder, Nexgate',
    text: 'Viktor led the creation of our best fundraising deck to date! We closed our Series A within 3 weeks of showing the prototype.',
    avatar: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=150',
  },
  {
    name: 'James Mitchell',
    role: 'VP Product, LaunchPad',
    text: 'Working with Viktor transformed our product vision. The attention to micro-interactions and typographic polish is unmatched.',
    avatar: 'https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&cs=tinysrgb&w=150',
  },
  {
    name: 'Rachel Foster',
    role: 'Co-founder, Nexus Labs',
    text: 'The design quality exceeded our expectations across the board. The team is hyper-responsive and feels like an internal core department.',
    avatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=150',
  },
  {
    name: 'David Zhang',
    role: 'Head of Design, Paradigm Labs',
    text: 'Incredible work from start to finish. Rare combination of high-concept vision and pixel-level engineering rigor.',
    avatar: 'https://images.pexels.com/photos/91227/pexels-photo-91227.jpeg?auto=compress&cs=tinysrgb&w=150',
  },
];

export const TestimonialCarousel: React.FC = () => {
  const { ref, inView } = useInViewAnimation<HTMLElement>();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 3500);
    return () => clearInterval(interval);
  }, [isPaused]);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? TESTIMONIALS.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  return (
    <section ref={ref} className="w-full py-20 overflow-hidden">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header Row */}
        <div
          className={`flex flex-col md:flex-row justify-between items-start md:items-end mb-10 transition-all duration-700 ${
            inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          <div>
            <h2 className="text-[32px] md:text-[40px] lg:text-[44px] leading-[1.1] text-[#0D212C] tracking-tight">
              What <span className="font-serif italic font-medium">builders</span> say
            </h2>
          </div>

          <div className="flex items-center gap-6 mt-4 md:mt-0">
            <div className="flex items-center gap-1.5">
              <div className="flex text-black">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-black text-black" />
                ))}
              </div>
              <span className="text-xs font-mono text-[#051A24] font-semibold ml-1">
                Clutch 5/5
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={handlePrev}
                aria-label="Previous testimonial"
                className="w-10 h-10 rounded-full border border-[#0D212C]/20 flex items-center justify-center text-[#0D212C] hover:bg-slate-100 transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={handleNext}
                aria-label="Next testimonial"
                className="w-10 h-10 rounded-full border border-[#0D212C]/20 flex items-center justify-center text-[#0D212C] hover:bg-slate-100 transition-colors"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Carousel Deck */}
        <div
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          className="relative w-full"
        >
          <div
            className="flex gap-6 transition-transform duration-700 ease-[cubic-bezier(0.4,0,0.2,1)]"
            style={{
              transform: `translateX(-${currentIndex * 320}px)`,
            }}
          >
            {TESTIMONIALS.map((item, idx) => (
              <div
                key={idx}
                className="w-[320px] md:w-[427px] flex-shrink-0 bg-white rounded-[32px] md:rounded-[40px] border border-slate-100 px-6 md:pl-10 md:pr-12 py-8 flex flex-col justify-between shadow-[0_4px_20px_rgba(0,0,0,0.06)]"
              >
                <div>
                  <Quote className="w-6 h-6 text-[#051A24]/30 mb-4" />
                  <p className="text-[#0D212C] text-sm md:text-base leading-relaxed mb-6 font-normal">
                    &ldquo;{item.text}&rdquo;
                  </p>
                </div>

                <div className="flex items-center gap-3.5 pt-4 border-t border-slate-100">
                  <img
                    src={item.avatar}
                    alt={item.name}
                    className="w-11 h-11 rounded-full object-cover border border-slate-200"
                    loading="lazy"
                  />
                  <div>
                    <h4 className="font-semibold text-sm text-[#051A24] leading-snug">
                      {item.name}
                    </h4>
                    <p className="text-xs text-[#051A24]/60 font-mono">
                      &rarr; {item.role}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
