'use client';

import React from 'react';

export default function View_video_editor_portfolio_website_kinetix() {
  return (
    <div className="w-full h-screen overflow-hidden flex flex-col bg-black">
      <iframe
        src="/portfolios/video-editor-portfolio-website-kinetix/index.html"
        title="video-editor-portfolio-website-kinetix"
        className="w-full h-full border-0 flex-1"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
      />
    </div>
  );
}
