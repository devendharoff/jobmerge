'use client';

import React from 'react';

export default function View_devendhar_portfolio_minimal() {
  return (
    <div className="w-full h-screen bg-[#07090E] overflow-hidden flex flex-col">
      <iframe
        src="/portfolios/devendhar-portfolio-minimal/index.html"
        title="Devender Gopagoni - Minimalist Editorial Portfolio"
        className="w-full h-full border-0 flex-1"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
      />
    </div>
  );
}
