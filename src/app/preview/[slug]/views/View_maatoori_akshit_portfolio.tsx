'use client';

import React from 'react';

export default function View_maatoori_akshit_portfolio() {
  return (
    <div className="w-full h-screen bg-[#0A0A0A] overflow-hidden flex flex-col">
      <iframe
        src="/portfolios/maatoori-akshit-portfolio/index.html"
        title="Maatoori Akshit - Video Editor Portfolio"
        className="w-full h-full border-0 flex-1"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
      />
    </div>
  );
}
