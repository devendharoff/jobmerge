import React from 'react';
import type { Metadata } from 'next';
import PreviewClient from './PreviewClient';
import { PORTFOLIO_TEMPLATES } from '@/data/portfoliosData';
import { SITE_NAME, SITE_URL } from '@/lib/seo';

interface PreviewPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PreviewPageProps): Promise<Metadata> {
  const { slug } = await params;
  const template = PORTFOLIO_TEMPLATES.find((t) => t.slug === slug);
  const title = template ? `${template.name} — Interactive Preview` : 'Portfolio Preview';
  const description =
    template?.description ||
    'Interactive live preview of JobMerge portfolio templates for software engineers, designers, and creators.';

  return {
    title,
    description,
    alternates: {
      canonical: `${SITE_URL}/preview/${slug}`,
    },
    robots: {
      index: false, // Per constraint 5: avoid thin preview indexation, preserving /portfolios as canonical index hub
      follow: true,
    },
    openGraph: {
      title: `${title} | ${SITE_NAME}`,
      description,
      url: `${SITE_URL}/preview/${slug}`,
      siteName: SITE_NAME,
      type: 'website',
    },
  };
}

export default async function PreviewPage({ params }: PreviewPageProps) {
  const { slug } = await params;
  return <PreviewClient slug={slug} />;
}
