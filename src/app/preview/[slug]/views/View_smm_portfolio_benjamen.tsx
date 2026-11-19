'use client';

import React from 'react';

export default function View_smm_portfolio_benjamen() {
  return (
    <div className="w-full h-screen overflow-hidden flex flex-col bg-black">
      <iframe
        src="/portfolios/smm-portfolio-benjamen/index.html"
        title="smm-portfolio-benjamen"
        className="w-full h-full border-0 flex-1"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
      />
    </div>
  );
}
