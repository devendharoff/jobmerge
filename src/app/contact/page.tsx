import React from 'react';
import type { Metadata } from 'next';
import ContactClient from './ContactClient';
import { SITE_NAME, SITE_URL } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'Contact Support & Help Desk',
  description:
    'Need help with your JobMerge account, ATS resume checker, or job application tools? Contact our support and engineering team at JobMerge (www.jobmerge.in).',
  alternates: {
    canonical: `${SITE_URL}/contact`,
  },
  openGraph: {
    title: 'Contact Support & Help Desk | JobMerge',
    description:
      'Have questions or need assistance? Reach out to the JobMerge customer support and engineering desk.',
    url: `${SITE_URL}/contact`,
    siteName: SITE_NAME,
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Contact Support & Help Desk | JobMerge',
    description:
      'Have questions or need assistance? Reach out to the JobMerge customer support desk.',
  },
};

export default function ContactSupportPage() {
  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: SITE_NAME,
        item: SITE_URL,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Contact Support',
        item: `${SITE_URL}/contact`,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <ContactClient />
    </>
  );
}
