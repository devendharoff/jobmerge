import type { Metadata } from 'next';
import FeatureSeoPage from '@/components/seo/FeatureSeoPage';
import ResumeSubpageShowcase from '@/components/showcase/ResumeSubpageShowcase';
import { SITE_NAME, SITE_URL } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'AI Resume Builder & ATS Resume Score Checker',
  description:
    'Check your ATS resume score, fix missing job keywords, and tailor your resume for Workday, Greenhouse, and Lever with JobMerge Resume Studio.',
  keywords: [
    'AI resume builder',
    'ATS resume scanner',
    'resume score checker',
    'resume optimizer for job search',
    'ATS friendly resume templates',
    'student resume builder',
    'jobmerge resume',
  ],
  alternates: { canonical: `${SITE_URL}/resume` },
  openGraph: {
    title: 'AI Resume Builder & ATS Score Checker | JobMerge',
    description: 'Beat applicant tracking systems with deterministic ATS scoring and AI resume tailoring.',
    url: `${SITE_URL}/resume`,
    siteName: SITE_NAME,
  },
};

export default function ResumeSeoPage() {
  return (
    <FeatureSeoPage
      slug="/resume"
      badge="Resume & ATS Scanner"
      title="Pass Every ATS Filter With AI Resume Scoring & Tailoring"
      subtitle="Upload your resume to get an instant deterministic ATS score, spot missing job-description keywords, and export clean, parser-safe resumes."
      ctaLabel="Check Resume Score"
      ctaHref="/?tab=ResumeScoreChecker"
      highlights={[
        {
          title: 'Deterministic ATS Parsing',
          description: 'Evaluates section structure, keyword density, measurable impact, and formatting compatibility with Workday, Greenhouse, and Lever.',
        },
        {
          title: 'One-Click Job Tailoring',
          description: 'Align your bullet points and skills to any target job description without fabricating experience.',
        },
        {
          title: 'Recruiter-Approved Templates',
          description: 'Export clean DOCX and PDF resumes designed for both automated parsers and human hiring managers.',
        },
      ]}
      faqs={[
        {
          question: 'How does the JobMerge ATS Resume Scanner score my resume?',
          answer: 'It analyzes parseability, keyword alignment against target roles, action-verb strength, and quantifiable metrics to produce an actionable score.',
        },
        {
          question: 'Is my resume data kept private?',
          answer: 'Yes. JobMerge never sells or shares your resume or personal details with third-party advertisers or data brokers.',
        },
      ]}
    >
      <ResumeSubpageShowcase />
    </FeatureSeoPage>
  );
}
