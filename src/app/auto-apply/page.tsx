import type { Metadata } from 'next';
import FeatureSeoPage from '@/components/seo/FeatureSeoPage';
import AutoPlaySubpageShowcase from '@/components/showcase/AutoPlaySubpageShowcase';
import { SITE_NAME, SITE_URL } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'AI Job Auto Apply & Chrome Extension Automation',
  description:
    'Automate repetitive job applications with JobMerge Auto Apply. Connect the JobMerge Chrome Extension to autofill forms and apply faster with your tailored resume.',
  keywords: [
    'auto apply jobs',
    'AI job auto apply',
    'job application automation',
    'auto apply Chrome extension',
    'fast job search apply',
    'student job applications',
    'jobmerge auto apply',
  ],
  alternates: { canonical: `${SITE_URL}/auto-apply` },
  openGraph: {
    title: 'AI Job Auto Apply | JobMerge',
    description: 'Save hours every week by automating repetitive job application forms with JobMerge Auto Apply.',
    url: `${SITE_URL}/auto-apply`,
    siteName: SITE_NAME,
  },
};

export default function AutoApplySeoPage() {
  return (
    <FeatureSeoPage
      slug="/auto-apply"
      badge="Auto Apply Automation"
      title="Apply to Matching Jobs Faster With JobMerge Auto Apply"
      subtitle="Stop re-typing your work history into endless application forms. Pair your JobMerge profile with our Chrome Extension to autofill applications and track submissions."
      ctaLabel="Launch Auto Apply"
      ctaHref="/?tab=AutoApply"
      highlights={[
        {
          title: 'Smart Form Autofill',
          description: 'Populate candidate details, links, portfolio URL, and tailored resume fields across supported job portals.',
        },
        {
          title: 'JobMerge Chrome Extension Sync',
          description: 'Connect the JobMerge extension to your workspace so your latest resume and profile stay in sync.',
        },
        {
          title: 'Application Tracking',
          description: 'Keep a clear log of every role you applied to alongside match scores and saved opportunities.',
        },
      ]}
      faqs={[
        {
          question: 'How do I use JobMerge Auto Apply?',
          answer: 'Complete your candidate profile and resume in JobMerge, install the JobMerge Chrome Extension, and run Auto Apply on matching roles from your dashboard.',
        },
        {
          question: 'Does Auto Apply use my tailored resume and portfolio?',
          answer: 'Yes. Your connected JobMerge profile supplies your latest resume, GitHub, and portfolio links automatically.',
        },
      ]}
    >
      <AutoPlaySubpageShowcase />
    </FeatureSeoPage>
  );
}
