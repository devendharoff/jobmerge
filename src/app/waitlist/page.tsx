import React from 'react';
import type { Metadata } from 'next';
import WaitlistClient from '@/components/waitlist/WaitlistClient';
import { SITE_NAME, SITE_URL } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'Join the JobMerge 2.0 Waitlist | AI Job Search & Auto-Apply',
  description:
    'Claim your exclusive early access spot for JobMerge 2.0. Unify 50+ job platforms, pass ATS resume checks, deploy instant developer portfolios, and automate job applications with our autonomous AI Chrome bot.',
  keywords: [
    'JobMerge waitlist',
    'AI job search waitlist',
    'Auto apply early access',
    'ATS resume scanner',
    'developer portfolio templates',
    'job aggregation radar',
    'job application bot'
  ],
  alternates: {
    canonical: '/waitlist',
  },
  openGraph: {
    title: 'JobMerge 2.0 Beta Waitlist · Land Your Dream Job on Autopilot',
    description:
      'Be the first to experience JobMerge 2.0. Unified 50+ job platforms, autonomous 1-click ATS auto-apply, and 50+ designer/developer portfolio templates.',
    url: `${SITE_URL}/waitlist`,
    siteName: SITE_NAME,
    images: [
      {
        url: '/jobmerge-logo.png',
        width: 1200,
        height: 630,
        alt: 'JobMerge 2.0 Waitlist Preview',
      },
    ],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'JobMerge 2.0 Beta Waitlist',
    description:
      'Autonomous AI job search and 1-click ATS auto-apply. Join 14,800+ candidates for early beta access.',
    images: ['/jobmerge-logo.png'],
  },
};

export default function WaitlistPage() {
  const waitlistJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: 'JobMerge 2.0 Beta Waitlist',
    url: `${SITE_URL}/waitlist`,
    description:
      'Early access registration for JobMerge 2.0 autonomous job search, portfolio library, and auto-apply extension.',
    publisher: {
      '@type': 'Organization',
      name: SITE_NAME,
      url: SITE_URL,
      logo: `${SITE_URL}/jobmerge-icon.png`,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(waitlistJsonLd) }}
      />
      <WaitlistClient />
    </>
  );
}
