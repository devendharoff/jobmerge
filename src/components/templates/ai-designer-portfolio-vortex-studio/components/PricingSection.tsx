// @ts-nocheck
'use client';

import React from 'react';
import { Button } from './Button';
import { useInViewAnimation } from '../hooks/useInViewAnimation';

export const PricingSection: React.FC = () => {
  const { ref, inView } = useInViewAnimation<HTMLElement>();

  return (
    <section ref={ref} className="w-full py-16 px-6">
      <div className="max-w-5xl mx-auto md:flex md:justify-end">
        <div className="w-full md:max-w-4xl grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Card 1: Dark Monthly Partnership */}
          <div
            className={`bg-[#051A24] rounded-[40px] pl-10 pr-10 md:pr-24 pt-8 pb-10 text-[#F6FCFF] flex flex-col justify-between transition-all duration-700 ${
              inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
            style={{
              transitionDelay: '100ms',
              boxShadow:
                'inset 0 1px 2px 0 rgba(255,255,255,0.15), 0 10px 30px rgba(5,26,36,0.15)',
            }}
          >
            <div>
              <h3 className="text-[22px] font-medium tracking-tight mb-4 text-[#F6FCFF]">
                Monthly Partnership
              </h3>
              <p className="text-[#E0EBF0] text-sm md:text-base leading-relaxed mb-8">
                A dedicated creative design team.
                <br />
                You work directly with Viktor.
              </p>
            </div>

            <div>
              <div className="mb-6">
                <span className="text-3xl font-semibold text-[#F6FCFF]">$5,000</span>
                <span className="block text-xs uppercase tracking-wider text-[#E0EBF0]/70 mt-1 font-mono">
                  Monthly
                </span>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <Button
                  variant="primary"
                  href="https://halaskastudio.com/./book"
                  className="bg-white !text-[#051A24] hover:!bg-slate-100"
                >
                  Start a chat
                </Button>
                <Button
                  variant="secondary"
                  href="https://halaskastudio.com/./book"
                  className="!bg-transparent !text-[#F6FCFF] border border-[#F6FCFF]/30 hover:!bg-white/10"
                >
                  How it works
                </Button>
              </div>
            </div>
          </div>

          {/* Card 2: Light Custom Project */}
          <div
            className={`bg-white rounded-[40px] pl-10 pr-10 md:pr-24 pt-8 pb-10 text-[#0D212C] border border-slate-100 flex flex-col justify-between transition-all duration-700 ${
              inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
            style={{
              transitionDelay: '200ms',
              boxShadow: '0 4px 20px rgba(0,0,0,0.06)',
            }}
          >
            <div>
              <h3 className="text-[22px] font-medium tracking-tight mb-4 text-[#0D212C]">
                Custom Project
              </h3>
              <p className="text-[#051A24]/75 text-sm md:text-base leading-relaxed mb-8">
                Fixed scope, fixed timeline.
                <br />
                Same team, same standards.
              </p>
            </div>

            <div>
              <div className="mb-6">
                <span className="text-3xl font-semibold text-[#0D212C]">$5,000</span>
                <span className="block text-xs uppercase tracking-wider text-[#051A24]/50 mt-1 font-mono">
                  Minimum
                </span>
              </div>

              <div>
                <Button
                  variant="tertiary"
                  href="https://halaskastudio.com/./book"
                  className="border border-slate-200"
                >
                  Start a chat
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
