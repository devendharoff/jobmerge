// @ts-nocheck
import React from 'react';
import { FadeIn } from './FadeIn';
import { ServiceItem } from '../types';

const servicesData: ServiceItem[] = [
  {
    number: '01',
    title: 'Corporate & Business Websites',
    description:
      'High-impact digital presence for corporate enterprises and growing businesses featuring sleek visual identities, modern section design, contact forms, and comprehensive SEO optimization.',
  },
  {
    number: '02',
    title: 'SaaS & Web Applications',
    description:
      'Scalable full-stack SaaS platforms built with Next.js, React, Node.js, and PostgreSQL/Supabase. Features secure authentication, real-time database syncing, and responsive admin dashboards.',
  },
  {
    number: '03',
    title: 'AI & Automation Systems',
    description:
      'OpenAI API integrations, intelligent AI chatbots, WhatsApp automation, AI workflow pipelines, and CRM synchronization engineered to eliminate repetitive tasks and scale productivity.',
  },
  {
    number: '04',
    title: 'Portfolio & Brand Websites',
    description:
      'Tailor-made portfolio platforms for creators, founders, and agency partners looking to establish an unforgettable digital presence through micro-animations and typography.',
  },
  {
    number: '05',
    title: 'Landing Pages & UI/UX Systems',
    description:
      'High-converting landing pages built with clean UI components, responsive layout systems, performance optimization, and seamless user interaction design.',
  },
];

const whatIBuildBadges = [
  'Corporate Websites',
  'Business Websites',
  'Portfolio Websites',
  'Landing Pages',
  'SaaS Applications',
];

export const ServicesSection: React.FC = () => {
  return (
    <section
      id="services"
      className="bg-[#FFFFFF] text-[#0C0C0C] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] px-5 sm:px-8 md:px-10 py-20 sm:py-24 md:py-32 relative z-0 select-none"
    >
      <div className="max-w-5xl mx-auto w-full">
        {/* Heading */}
        <FadeIn delay={0} y={40} className="w-full text-center">
          <h2 className="font-black uppercase text-[#0C0C0C] text-[clamp(2.5rem,10vw,140px)] leading-none tracking-tight mb-6">
            What I Build
          </h2>
          <p className="text-gray-600 text-sm sm:text-base md:text-lg font-medium max-w-2xl mx-auto mb-10 uppercase tracking-wider">
            Transforming complex business needs into elegant digital solutions
          </p>
        </FadeIn>

        {/* Badges for What I Build */}
        <FadeIn delay={0.1} y={20} className="flex flex-wrap justify-center gap-3 mb-16 sm:mb-20">
          {whatIBuildBadges.map((badge) => (
            <span
              key={badge}
              className="text-xs sm:text-sm font-bold uppercase tracking-wider px-5 py-2.5 rounded-full bg-[#0C0C0C] text-[#D7E2EA] shadow-md hover:scale-105 transition-transform"
            >
              {badge}
            </span>
          ))}
        </FadeIn>

        {/* Services List */}
        <div className="divide-y divide-[#0C0C0C]/15 border-t border-b border-[#0C0C0C]/15">
          {servicesData.map((service, i) => (
            <FadeIn key={service.number} delay={i * 0.1} y={30}>
              <div className="py-8 sm:py-10 md:py-12 flex flex-col md:flex-row md:items-center justify-between gap-6 md:gap-12 group transition-colors">
                {/* Left: Number */}
                <span className="font-black text-[clamp(2.5rem,8vw,120px)] text-[#0C0C0C] leading-none shrink-0 tracking-tighter">
                  {service.number}
                </span>

                {/* Right: Stacked Title + Description */}
                <div className="flex flex-col gap-2 md:gap-3 flex-1">
                  <h3 className="font-bold uppercase text-[#0C0C0C] text-[clamp(1.1rem,2.2vw,2rem)] tracking-wide">
                    {service.title}
                  </h3>
                  <p className="font-light leading-relaxed text-[#0C0C0C] text-[clamp(0.85rem,1.5vw,1.15rem)] opacity-70 max-w-2xl">
                    {service.description}
                  </p>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
};
