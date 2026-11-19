// @ts-nocheck
'use client';

import React from 'react';

const MARQUEE_IMAGES = [
  'https://motionsites.ai/assets/hero-space-voyage-preview-eECLH3Yc.gif',
  'https://motionsites.ai/assets/hero-portfolio-cosmic-preview-BpvWJ3Nc.gif',
  'https://motionsites.ai/assets/hero-velorah-preview-CJNTtbpd.gif',
  'https://motionsites.ai/assets/hero-asme-preview-B_nGDnTP.gif',
  'https://motionsites.ai/assets/hero-transform-data-preview-Cx5OU29N.gif',
  'https://motionsites.ai/assets/hero-aethera-preview-DknSlcTa.gif',
  'https://motionsites.ai/assets/hero-orbit-web3-preview-BXt4OttD.gif',
  'https://motionsites.ai/assets/hero-nexora-preview-cx5HmUgo.gif',
];

export const MarqueeSection: React.FC = () => {
  const images = [...MARQUEE_IMAGES, ...MARQUEE_IMAGES];

  return (
    <section className="w-full overflow-hidden mt-16 md:mt-20 mb-16 select-none">
      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes vortexMarquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-vortex-marquee {
          display: flex;
          width: max-content;
          animation: vortexMarquee 30s linear infinite;
        }
        .animate-vortex-marquee:hover {
          animation-play-state: paused;
        }
        @media (max-width: 768px) {
          .animate-vortex-marquee {
            animation-duration: 12s;
          }
        }
      ` }} />

      <div className="animate-vortex-marquee flex items-center">
        {images.map((src, idx) => (
          <div
            key={idx}
            className="flex-shrink-0 mx-3 rounded-2xl overflow-hidden shadow-lg border border-slate-100 bg-slate-900"
          >
            <img
              src={src}
              alt={`Vortex Project Showcase ${idx + 1}`}
              className="h-[280px] md:h-[500px] w-auto object-cover rounded-2xl transition-transform duration-500 hover:scale-[1.02]"
              loading="lazy"
            />
          </div>
        ))}
      </div>
    </section>
  );
};
