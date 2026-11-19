// @ts-nocheck
'use client';

import React from 'react';

interface ProjectData {
  num: string;
  category: string;
  title: string;
  col1_img1: string;
  col1_img2: string;
  col2_img: string;
}

const PROJECTS: ProjectData[] = [
  {
    num: '01',
    category: 'Client',
    title: 'Nextlevel Studio',
    col1_img1:
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055344_5eff02e0-87a5-41ce-b64f-eb08da8f33db.png&w=1280&q=85',
    col1_img2:
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055431_11d841fd-8b41-46a5-82e4-b04f2407a7d8.png&w=1280&q=85',
    col2_img:
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055451_e317bf2d-28d4-48cc-86b0-6f72f25b6327.png&w=1280&q=85',
  },
  {
    num: '02',
    category: 'Personal',
    title: 'Aura Brand Identity',
    col1_img1:
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055654_911201c5-36d9-4bc6-bac7-331adfce159f.png&w=1280&q=85',
    col1_img2:
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055723_5ceda0b8-d9c2-4665-b2e3-83ba19ba76d1.png&w=1280&q=85',
    col2_img:
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055753_adc5dcbd-a8e6-49c0-b43a-9b030d835cea.png&w=1280&q=85',
  },
  {
    num: '03',
    category: 'Client',
    title: 'Solaris Digital',
    col1_img1:
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055759_963cfb0b-4bd1-4b0f-9d0a-09bd6cf95b2f.png&w=1280&q=85',
    col1_img2:
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_060108_438f781a-9846-4dcc-89ab-c4e6cb830f5b.png&w=1280&q=85',
    col2_img:
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055818_9d062121-ad7e-46b9-999a-1a6a692ef1ee.png&w=1280&q=85',
  },
];

export const ProjectsSection: React.FC = () => {
  return (
    <section
      id="projects"
      className="w-full bg-[#0C0C0C] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] -mt-10 sm:-mt-12 md:-mt-14 px-5 sm:px-8 md:px-12 py-20 sm:py-24 md:py-32 select-none relative z-20"
    >
      <div className="max-w-6xl mx-auto">
        {/* Heading */}
        <h2
          className="font-black uppercase tracking-tight text-5xl sm:text-7xl md:text-8xl lg:text-9xl text-center mb-16 sm:mb-20 md:mb-28"
          style={{
            background: 'linear-gradient(180deg, #646973 0%, #BBCCD7 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}
        >
          Project
        </h2>

        {/* Project Cards Stack */}
        <div className="flex flex-col gap-12 md:gap-16">
          {PROJECTS.map((proj) => (
            <div
              key={proj.title}
              className="w-full rounded-[30px] sm:rounded-[45px] md:rounded-[55px] border-2 border-[#D7E2EA] bg-[#0C0C0C] p-4 sm:p-6 md:p-8 flex flex-col gap-6 shadow-2xl"
            >
              {/* Top Row: Meta info */}
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#D7E2EA]/20 pb-4">
                <div className="flex items-center gap-4">
                  <span className="font-black text-4xl sm:text-5xl md:text-6xl text-white">
                    {proj.num}
                  </span>
                  <div>
                    <span className="text-xs uppercase font-mono text-[#D7E2EA]/60 block tracking-wider">
                      {proj.category}
                    </span>
                    <h3 className="font-bold text-xl sm:text-2xl md:text-3xl text-white uppercase tracking-wide">
                      {proj.title}
                    </h3>
                  </div>
                </div>

                <a
                  href="#contact"
                  className="rounded-full border-2 border-[#D7E2EA] text-[#D7E2EA] hover:bg-[#D7E2EA]/10 uppercase tracking-widest px-6 sm:px-8 py-2.5 sm:py-3 text-xs sm:text-sm font-semibold transition-colors"
                >
                  Live Project
                </a>
              </div>

              {/* Bottom Row: 2-Column Image Grid */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
                {/* Left Col (40% width) - 2 stacked */}
                <div className="md:col-span-5 flex flex-col gap-4">
                  <div className="h-[200px] sm:h-[240px] rounded-[24px] sm:rounded-[36px] overflow-hidden bg-neutral-900 border border-neutral-800">
                    <img
                      src={proj.col1_img1}
                      alt={`${proj.title} detail 1`}
                      className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                      loading="lazy"
                    />
                  </div>
                  <div className="h-[220px] sm:h-[280px] rounded-[24px] sm:rounded-[36px] overflow-hidden bg-neutral-900 border border-neutral-800">
                    <img
                      src={proj.col1_img2}
                      alt={`${proj.title} detail 2`}
                      className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                      loading="lazy"
                    />
                  </div>
                </div>

                {/* Right Col (60% width) - 1 tall */}
                <div className="md:col-span-7 h-[300px] md:h-auto rounded-[24px] sm:rounded-[36px] overflow-hidden bg-neutral-900 border border-neutral-800">
                  <img
                    src={proj.col2_img}
                    alt={`${proj.title} hero`}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                    loading="lazy"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
