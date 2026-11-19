// @ts-nocheck
'use client';

import React from 'react';

const ROW1_IMAGES = [
  'https://motionsites.ai/assets/hero-space-voyage-preview-eECLH3Yc.gif',
  'https://motionsites.ai/assets/hero-codenest-preview-Cgppc2qV.gif',
  'https://motionsites.ai/assets/hero-vex-ventures-preview-BczMFIiw.gif',
  'https://motionsites.ai/assets/hero-stellar-ai-v2-preview-DjvxjG3C.gif',
  'https://motionsites.ai/assets/hero-asme-preview-B_nGDnTP.gif',
  'https://motionsites.ai/assets/hero-transform-data-preview-Cx5OU29N.gif',
  'https://motionsites.ai/assets/hero-vitara-preview-Cjz2QYyU.gif',
  'https://motionsites.ai/assets/hero-terra-preview-BFjrCr7T.gif',
  'https://motionsites.ai/assets/hero-skyelite-preview-DHaZIgUv.gif',
  'https://motionsites.ai/assets/hero-aethera-preview-DknSlcTa.gif',
  'https://motionsites.ai/assets/hero-designpro-preview-D8c5_een.gif',
];

const ROW2_IMAGES = [
  'https://motionsites.ai/assets/hero-stellar-ai-preview-D3HL6bw1.gif',
  'https://motionsites.ai/assets/hero-xportfolio-preview-D4A8maiC.gif',
  'https://motionsites.ai/assets/hero-orbit-web3-preview-BXt4OttD.gif',
  'https://motionsites.ai/assets/hero-nexora-preview-cx5HmUgo.gif',
  'https://motionsites.ai/assets/hero-evr-ventures-preview-DZxeVFEX.gif',
  'https://motionsites.ai/assets/hero-planet-orbit-preview-DWAP8Z1P.gif',
  'https://motionsites.ai/assets/hero-new-era-preview-CocuDUm9.gif',
  'https://motionsites.ai/assets/hero-wealth-preview-B70idl_u.gif',
  'https://motionsites.ai/assets/hero-luminex-preview-CxOP7ce6.gif',
  'https://motionsites.ai/assets/hero-celestia-preview-0yO3jXO8.gif',
];

export const MarqueeSection: React.FC = () => {
  const row1 = [...ROW1_IMAGES, ...ROW1_IMAGES];
  const row2 = [...ROW2_IMAGES, ...ROW2_IMAGES];

  return (
    <section className="w-full bg-[#0C0C0C] pt-24 sm:pt-32 md:pt-40 pb-16 overflow-hidden select-none">
      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes jackMarqueeRight {
          0% { transform: translateX(-50%); }
          100% { transform: translateX(0); }
        }
        @keyframes jackMarqueeLeft {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-jack-row1 {
          display: flex;
          width: max-content;
          animation: jackMarqueeRight 40s linear infinite;
        }
        .animate-jack-row2 {
          display: flex;
          width: max-content;
          animation: jackMarqueeLeft 35s linear infinite;
        }
        .animate-jack-row1:hover, .animate-jack-row2:hover {
          animation-play-state: paused;
        }
      ` }} />

      {/* Row 1 - Moves Right */}
      <div className="mb-4 overflow-hidden">
        <div className="animate-jack-row1 flex gap-3">
          {row1.map((src, i) => (
            <div
              key={i}
              className="w-[320px] sm:w-[420px] h-[200px] sm:h-[270px] rounded-2xl overflow-hidden flex-shrink-0 bg-neutral-900 border border-neutral-800 shadow-xl"
            >
              <img
                src={src}
                alt={`Jack 3D Project ${i + 1}`}
                className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                loading="lazy"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Row 2 - Moves Left */}
      <div className="overflow-hidden">
        <div className="animate-jack-row2 flex gap-3">
          {row2.map((src, i) => (
            <div
              key={i}
              className="w-[320px] sm:w-[420px] h-[200px] sm:h-[270px] rounded-2xl overflow-hidden flex-shrink-0 bg-neutral-900 border border-neutral-800 shadow-xl"
            >
              <img
                src={src}
                alt={`Jack 3D Project Showcase ${i + 1}`}
                className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                loading="lazy"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
