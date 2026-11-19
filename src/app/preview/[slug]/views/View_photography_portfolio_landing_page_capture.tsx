'use client';

import React from 'react';

export default function View_photography_portfolio_landing_page_capture() {
  return (
    <div className="w-full h-screen overflow-hidden flex flex-col bg-black">
      <iframe
        src="/portfolios/photography-portfolio-landing-page-capture/index.html"
        title="photography-portfolio-landing-page-capture"
        className="w-full h-full border-0 flex-1"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
      />
    </div>
  );
}
