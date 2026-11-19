'use client';

import React from 'react';

export default function View_inacio_nakiti_portfolio() {
  return (
    <div className="w-full h-screen bg-[#0E0E10] overflow-hidden flex flex-col">
      <iframe
        src="/portfolios/inacio-nakiti-portfolio/index.html"
        title="Inacio Nakiti - Frontend Engineer & Shopify Plus Specialist"
        className="w-full h-full border-0 flex-1"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
      />
    </div>
  );
}
