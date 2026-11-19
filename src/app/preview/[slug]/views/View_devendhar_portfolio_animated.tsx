'use client';

import React from 'react';

export default function View_devendhar_portfolio_animated() {
  return (
    <div className="w-full h-screen bg-[#0C0C0C] overflow-hidden flex flex-col">
      <iframe
        src="/portfolios/devendhar-portfolio-animated/index.html"
        title="Devender Gopagoni - Animated Portfolio"
        className="w-full h-full border-0 flex-1"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
      />
    </div>
  );
}
