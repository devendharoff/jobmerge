import type { Metadata } from 'next';
import HomeClient from '@/components/HomeClient';
import {
  SITE_NAME,
  SITE_URL,
  buildOrganizationJsonLd,
  buildSoftwareApplicationJsonLd,
  buildWebSiteJsonLd,
} from '@/lib/seo';

export const metadata: Metadata = {
  title: 'JobMerge — AI Career Platform for Students, Freshers & Job Seekers',
  description:
    'Find jobs, build ATS-friendly resumes, create professional portfolios and simplify job applications with JobMerge, your AI-powered career platform.',
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    title: 'JobMerge — AI Career Platform for Students, Freshers & Job Seekers',
    description:
      'Find jobs, build ATS-friendly resumes, create professional portfolios and simplify job applications with JobMerge, your AI-powered career platform.',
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
      'Find jobs, build ATS-friendly resumes, create professional portfolios and simplify job applications with JobMerge, your AI-powered career platform.',
    images: ['/jobmerge-logo.png'],
  },
};

export default function HomePage() {
  const structuredData = [
    buildOrganizationJsonLd(),
    buildWebSiteJsonLd(),
    buildSoftwareApplicationJsonLd(),
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <h1 className="sr-only">Build Your Career. Find Opportunities, Get Hired.</h1>
      <HomeClient />
    </>
  );
}
