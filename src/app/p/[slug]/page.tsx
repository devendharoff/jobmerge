import type { Metadata } from 'next';
import PublicPortfolioClient from './PublicPortfolioClient';

export const metadata: Metadata = {
  title: 'Portfolio Preview | JobMerge',
  description: 'Live customized portfolio built on JobMerge.',
};

export default async function PublicPortfolioPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <PublicPortfolioClient slug={slug} />;
}
