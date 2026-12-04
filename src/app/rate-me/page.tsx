import type { Metadata } from 'next';
import FeatureSeoPage from '@/components/seo/FeatureSeoPage';
import RateMeSubpageShowcase from '@/components/showcase/RateMeSubpageShowcase';
import { SITE_NAME, SITE_URL } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'Rate Me — Instant AI Resume Score & ATS Feedback',
  description:
    'Get an instant, deterministic ATS score and actionable line-by-line feedback on your resume with JobMerge Rate Me.',
  keywords: [
    'rate my resume',
    'ATS resume score',
    'AI resume feedback',
    'resume checker',
    'jobmerge rate me',
  ],
  alternates: { canonical: `${SITE_URL}/rate-me` },
  openGraph: {
    title: 'Rate Me — Instant AI Resume Score | JobMerge',
    description:
      'Upload your resume to see your exact ATS score, keyword gaps, and impact improvements in seconds.',
    url: `${SITE_URL}/rate-me`,
    siteName: SITE_NAME,
  },
};

export default function RateMePage() {
  return (
    <FeatureSeoPage
      slug="/rate-me"
      badge="Rate Me · ATS Score"
      title="See Your Exact Resume Score Before Recruiters Do"
      subtitle="Upload any PDF or DOCX resume to get an instant deterministic ATS compatibility score, missing keyword breakdown, and bullet-level impact suggestions."
      ctaLabel="Rate My Resume Now"
      ctaHref="/?tab=ResumeScoreChecker"
      highlights={[
        {
          title: 'Deterministic ATS Score (0–100)',
          description:
            'Measures section structure, formatting parseability, action verbs, and quantifiable achievements against real ATS rules.',
        },
        {
          title: 'Job Description Keyword Gap',
          description:
            'Paste a target job posting to see which required skills and phrases are missing from your resume.',
        },
        {
          title: 'Instant Rewrite Suggestions',
          description:
            'Turn vague bullet points into measurable impact statements without leaving the workspace.',
        },
      ]}
      faqs={[
        {
          question: 'How does Rate Me calculate my resume score?',
          answer:
            'Rate Me runs deterministic checks across formatting, section completeness, measurable metrics, and role-specific keywords to give you a transparent score breakdown.',
        },
        {
          question: 'Can I fix my resume right after getting rated?',
          answer:
            'Yes — jump straight into Resume Studio with one click to apply fixes and export a clean, ATS-safe PDF or DOCX.',
        },
      ]}
    >
      <RateMeSubpageShowcase />
    </FeatureSeoPage>
  );
}
