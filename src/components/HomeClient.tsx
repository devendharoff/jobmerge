'use client';

import React, { useState, useEffect } from 'react';
import dynamic from 'next/dynamic';
import { useUser } from '@clerk/nextjs';
import PublicMarketingHome from './home/PublicMarketingHome';

const App = dynamic(() => import('../App'), {
  ssr: false,
  loading: () => <PublicMarketingHome />,
});

export default function HomeClient() {
  const [shouldMountApp, setShouldMountApp] = useState(false);
  const { isSignedIn } = useUser();

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const params = new URLSearchParams(window.location.search);
    const hasInteractiveParams =
      params.has('tab') ||
      params.has('career') ||
      params.has('portfolios') ||
      params.has('admin') ||
      params.has('keywords') ||
      window.location.hash.includes('admin');

    if (hasInteractiveParams || isSignedIn) {
      setShouldMountApp(true);
    }
  }, [isSignedIn]);

  if (shouldMountApp) {
    return <App />;
  }

  return (
    <PublicMarketingHome
      onOpenApp={() => setShouldMountApp(true)}
      onSignIn={() => setShouldMountApp(true)}
      onSignUp={() => setShouldMountApp(true)}
    />
  );
}
