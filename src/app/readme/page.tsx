import type { Metadata } from 'next';
import FeatureSeoPage from '@/components/seo/FeatureSeoPage';
import ReadmeSubpageShowcase from '@/components/showcase/ReadmeSubpageShowcase';
import { SITE_NAME, SITE_URL } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'GitHub Profile README Generator & Markdown Studio',
  description:
    'Create standout GitHub profile README.md files with live preview, tech stack badges, stats widgets, and developer templates using JobMerge README Studio.',
  keywords: [
    'GitHub README generator',
    'GitHub profile README templates',
    'README.md builder',
    'developer README studio',
    'job search GitHub profile',
    'jobmerge readme',
  ],
  alternates: { canonical: `${SITE_URL}/readme` },
  openGraph: {
    title: 'GitHub Profile README Studio | JobMerge',
    description: 'Build recruiter-ready GitHub profile README.md files in minutes with live preview and themes.',
    url: `${SITE_URL}/readme`,
    siteName: SITE_NAME,
  },
};

export default function ReadmeSeoPage() {
  return (
    <FeatureSeoPage
      slug="/readme"
      badge="GitHub README Studio"
      title="Generate Recruiter-Ready GitHub Profile README Files"
      subtitle="Turn your GitHub profile into a visual developer landing page. Pick a template, customize your tech stack, bio, and project highlights, and copy clean Markdown."
      ctaLabel="Open README Studio"
      ctaHref="/?tab=ReadmeStudio"
      highlights={[
        {
          title: 'Curated README Templates & Themes',
          description: 'Start from clean minimalist, bento, or developer-showcase README layouts built for hiring managers.',
        },
        {
          title: 'Live Markdown & Badge Preview',
          description: 'Preview your GitHub profile README in real time with tech stack icons, stats cards, and social links.',
        },
        {
          title: 'Instant Export to GitHub',
          description: 'Copy production-ready README.md Markdown in one click and paste it straight into your GitHub profile repository.',
        },
      ]}
      faqs={[
        {
          question: 'Why does a GitHub README matter in a tech job search?',
          answer: 'Technical recruiters and engineering managers frequently check GitHub profiles. A structured README highlights your best repositories, skills, and portfolio links immediately.',
        },
        {
          question: 'Do I need to write Markdown from scratch?',
          answer: 'No. JobMerge README Studio generates clean, valid Markdown automatically from your inputs and selected theme.',
        },
      ]}
    >
      <ReadmeSubpageShowcase />
    </FeatureSeoPage>
  );
}
