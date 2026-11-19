'use client';

import React from 'react';

export default function View_honey_growth_portfolio() {
  return (
    <div className="w-full h-screen bg-black overflow-hidden flex flex-col">
      <iframe
        src="/portfolios/honey-creative-agency/index.html"
        title="Honey - Hyper-Nimble Design & Growth Studio"
        className="w-full h-full border-0 flex-1"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
      />
    </div>
  );
}
