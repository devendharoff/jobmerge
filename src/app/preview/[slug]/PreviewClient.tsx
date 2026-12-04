'use client';

import React, { useEffect } from 'react';

interface PreviewClientProps {
  slug: string;
}

export default function PreviewClient({ slug }: PreviewClientProps) {
  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.self === window.top) return;
    if ((window as any).__JM_BRIDGE_INSTALLED__) return;
    const script = document.createElement('script');
    script.src = '/portfolios/portfolio-bridge.js';
    script.async = true;
    document.body.appendChild(script);
  }, [slug]);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-8 text-center bg-slate-900 text-white font-sans">
      <h1 className="text-2xl font-bold mb-2">Portfolio Template Preview</h1>
      <p className="text-slate-400 text-sm max-w-md">
        Template &ldquo;{slug}&rdquo; is not currently in the active preview list.
      </p>
    </div>
  );
}
