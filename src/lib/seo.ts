export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.jobmerge.in';
export const SITE_NAME = 'JobMerge';
export const SITE_TAGLINE = 'AI Career Platform for Students, Freshers & Job Seekers';

export function buildOrganizationJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: SITE_NAME,
    url: SITE_URL,
    logo: `${SITE_URL}/jobmerge-icon.png`,
    sameAs: [
      SITE_URL,
    ],
  };
}

export function buildWebSiteJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE_NAME,
    alternateName: ['JobMerge.in', 'JobMerge Career Platform', 'JobMerge AI'],
    url: SITE_URL,
    potentialAction: {
      '@type': 'SearchAction',
      target: `${SITE_URL}/job-search?q={search_term_string}`,
      'query-input': 'required name=search_term_string',
    },
  };
}

export function buildSoftwareApplicationJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: `${SITE_NAME} — AI Career Platform for Students, Freshers & Job Seekers`,
    applicationCategory: 'BusinessApplication',
    applicationSubCategory: 'Career Development & Job Application Platform',
    operatingSystem: 'Web, Google Chrome',
    url: SITE_URL,
    description:
      'AI career platform helping students, freshers, and job seekers discover verified roles across 50+ job boards, build ATS-friendly resumes, launch developer portfolios, and streamline applications.',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'INR',
    },
    knowsAbout: [
      'AI Career Guidance',
      'Job Aggregation',
      'Applicant Tracking Systems (ATS)',
      'ATS Resume Optimization',
      'Developer Portfolio Templates',
      'Designer Portfolio Websites',
      'GitHub Profile README Generator',
      'Automated Job Application Assistance',
      'Career Roadmaps',
    ],
    featureList: [
      'Job Search Aggregator across 50+ hiring platforms with match scoring',
      'Deterministic ATS Resume Builder and Score Checker',
      'Curated Developer and Designer Portfolio Template Library',
      'GitHub Profile README Generator and Theme Studio',
      'Auto Apply Form Autofill and Application Tracker',
    ],
  };
}

export function buildFaqJsonLd(faqs: { question: string; answer: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}
