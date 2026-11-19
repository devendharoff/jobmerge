'use client';

import React from 'react';

export default function View_devendhar_portfolio_cinematic() {
  return (
    <div className="w-full h-screen bg-black overflow-hidden flex flex-col">
      <iframe
        src="/portfolios/devendhar-portfolio-cinematic/index.html"
        title="Devender Gopagoni - Cinematic 3D Portfolio"
        className="w-full h-full border-0 flex-1"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
      />
    </div>
  );
}
