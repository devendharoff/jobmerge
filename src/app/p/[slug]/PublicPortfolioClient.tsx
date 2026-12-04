'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';

interface PublicPortfolioData {
  username_slug: string;
  template_slug: string;
  title: string;
  text_slots: Record<string, string>;
  media_overrides: Record<string, string>;
  link_overrides?: Record<string, string>;
}

export default function PublicPortfolioClient({ slug }: { slug: string }) {
  const [data, setData] = useState<PublicPortfolioData | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const iframeRef = useRef<HTMLIFrameElement | null>(null);

  useEffect(() => {
    let active = true;
    fetch(`/api/portfolios/user?slug=${encodeURIComponent(slug)}`, { cache: 'no-store' })
      .then((res) => res.json())
      .then((json) => {
        if (!active) return;
        if (json?.success && json.data) {
          setData(json.data);
        } else {
          setError(json?.error || 'Portfolio not found.');
        }
      })
      .catch(() => {
        if (active) setError('Could not load portfolio.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [slug]);

  useEffect(() => {
    if (!data) return;
    const handleMessage = (event: MessageEvent) => {
      if (event.data?.type === 'BRIDGE_READY') {
        iframeRef.current?.contentWindow?.postMessage(
          {
            type: 'HYDRATE_PORTFOLIO',
            textSlots: data.text_slots || {},
            mediaOverrides: data.media_overrides || {},
            linkOverrides: data.link_overrides || {},
          },
          '*'
        );
      }
    };
    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, [data]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0a0d14] text-slate-200 flex items-center justify-center text-sm font-semibold">
        Loading portfolio...
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="min-h-screen bg-[#0a0d14] text-slate-200 flex flex-col items-center justify-center gap-4 p-6 text-center">
        <h1 className="text-xl font-bold">Portfolio Not Found</h1>
        <p className="text-sm text-slate-400">{error || 'This portfolio link may have been removed or unpublished.'}</p>
        <Link
          href="/portfolios"
          className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold"
        >
          Browse JobMerge Portfolios
        </Link>
      </div>
    );
  }

  return (
    <div className="w-full h-screen bg-black overflow-hidden flex flex-col">
      <iframe
        ref={iframeRef}
        src={`/portfolios/${data.template_slug}/index.html`}
        title={data.title || data.username_slug}
        className="w-full h-full border-0 flex-1"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
      />
    </div>
  );
}
