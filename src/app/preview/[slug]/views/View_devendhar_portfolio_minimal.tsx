'use client';

import React from 'react';

export default function View_devendhar_portfolio_minimal() {
  return (
    <div className="w-full min-h-screen bg-[#07090E] flex flex-col">
      <iframe
        src="/portfolios/devendhar-portfolio-minimal/index.html"
        title="Devender Gopagoni - Minimalist Editorial Portfolio"
        className="w-full flex-1 border-0 min-h-screen"
        style={{ minHeight: '100vh', width: '100%' }}
      />
    </div>
  );
}
