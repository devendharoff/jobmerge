import { permanentRedirect } from 'next/navigation';

interface Props {
  params: Promise<{ slug: string }>;
}

export default async function PortfolioAliasPreviewRedirect({ params }: Props) {
  const { slug } = await params;
  permanentRedirect(`/preview/${slug}`);
}
