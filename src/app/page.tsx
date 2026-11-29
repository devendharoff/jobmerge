import type { Metadata } from 'next';
import HomeClient from '@/components/HomeClient';
import {
  SITE_NAME,
  SITE_URL,
  buildOrganizationJsonLd,
  buildSoftwareApplicationJsonLd,
  buildWebSiteJsonLd,
  buildFaqJsonLd,
} from '@/lib/seo';
import { HOMEPAGE_FAQS } from '@/components/home/PublicMarketingHome';

export const metadata: Metadata = {
  title: 'JobMerge — AI Career Platform for Students, Freshers & Job Seekers',
  description:
    'Find verified jobs across 50+ platforms, build ATS-friendly resumes with deterministic scoring, launch developer portfolios, and automate job applications with JobMerge.',
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    title: 'JobMerge — AI Career Platform for Students, Freshers & Job Seekers',
    description:
      'Search curated jobs across 50+ platforms, build ATS-friendly resumes, launch developer portfolios, and streamline job applications with JobMerge.',
    url: SITE_URL,
    siteName: SITE_NAME,
    images: [
      {
        url: '/jobmerge-logo.png',
        width: 1200,
        height: 630,
        alt: 'JobMerge — AI Career Platform for Students & Job Seekers',
      },
    ],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'JobMerge — AI Career Platform for Students, Freshers & Job Seekers',
    description:
      'Find jobs across 50+ platforms, build ATS-friendly resumes, launch developer portfolios, and automate applications with JobMerge.',
    images: ['/jobmerge-logo.png'],
  },
};

export default function HomePage() {
  const structuredData = [
    buildOrganizationJsonLd(),
    buildWebSiteJsonLd(),
    buildSoftwareApplicationJsonLd(),
    buildFaqJsonLd(HOMEPAGE_FAQS),
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <HomeClient />
    </>
  );
}
