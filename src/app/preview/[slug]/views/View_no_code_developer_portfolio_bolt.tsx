'use client';

import React from 'react';

export default function View_no_code_developer_portfolio_bolt() {
  return (
    <div className="w-full h-screen overflow-hidden flex flex-col bg-black">
      <iframe
        src="/portfolios/no-code-developer-portfolio-bolt/index.html"
        title="no-code-developer-portfolio-bolt"
        className="w-full h-full border-0 flex-1"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
      />
    </div>
  );
}
