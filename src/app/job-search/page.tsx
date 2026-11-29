import type { Metadata } from 'next';
import FeatureSeoPage from '@/components/seo/FeatureSeoPage';
import { SITE_NAME, SITE_URL } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'AI Job Search Aggregator Across 50+ Boards',
  description:
    'Search software engineering, design, product, and analytics roles across 50+ job boards in real time on JobMerge with AI match scoring and verified listings.',
  keywords: ['job search', 'AI job search', 'job aggregator', 'remote jobs', 'software engineer jobs', 'student jobs', 'jobmerge'],
  alternates: { canonical: `${SITE_URL}/job-search` },
  openGraph: {
    title: 'AI Job Search Aggregator | JobMerge',
    description: 'Find relevant roles faster with JobMerge real-time job aggregation and AI match scoring.',
    url: `${SITE_URL}/job-search`,
    siteName: SITE_NAME,
  },
};

export default function JobSearchSeoPage() {
  return (
    <FeatureSeoPage
      slug="/job-search"
      badge="AI Job Search"
      title="Search 50+ Job Boards in One Fast, AI-Matched Feed"
      subtitle="JobMerge aggregates live software, design, data, and product roles from top hiring platforms, filters out stale listings, and ranks every opening against your resume."
      ctaLabel="Start Job Search"
      ctaHref="/?tab=FindJobs"
      highlights={[
        {
          title: '50+ Sources, Zero Tab Overload',
          description: 'Browse LinkedIn, Indeed, Glassdoor, startup boards, and direct company career pages in a single unified feed.',
        },
        {
          title: 'AI Resume Match Scoring',
          description: 'See how closely your skills and experience align with each job description before you spend time applying.',
        },
        {
          title: 'Granular Filters & Salary Insights',
          description: 'Filter by remote/hybrid, experience level, posting recency, salary range, and Easy Apply availability.',
        },
      ]}
      faqs={[
        {
          question: 'How does JobMerge AI Job Search work?',
          answer: 'JobMerge continuously indexes open roles across major job boards and company career pages, deduplicates listings, and ranks them based on your profile and resume keywords.',
        },
        {
          question: 'Is JobMerge free for job seekers?',
          answer: 'Yes. You can search jobs, filter listings, and preview portfolio and resume tools for free on jobmerge.in.',
        },
      ]}
    />
  );
}
