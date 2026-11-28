export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://jobmerge.in';
export const SITE_NAME = 'JobMerge';
export const SITE_TAGLINE = 'AI Job Search, Portfolio Library, Resume Builder, README Studio & Auto Apply';

export function buildOrganizationJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: SITE_NAME,
    url: SITE_URL,
    logo: `${SITE_URL}/jobmerge-icon.png`,
    sameAs: [SITE_URL],
  };
}

export function buildWebSiteJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE_NAME,
    alternateName: ['JobMerge.in', 'JobMerge AI Job Search'],
    url: SITE_URL,
    potentialAction: {
      '@type': 'SearchAction',
      target: `${SITE_URL}/?keywords={search_term_string}`,
      'query-input': 'required name=search_term_string',
    },
  };
}

export function buildSoftwareApplicationJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: `${SITE_NAME} — AI Job Search, Portfolio Library, Resume & Auto Apply`,
    applicationCategory: 'BusinessApplication',
    applicationSubCategory: 'Job Search & Career Automation Platform',
    operatingSystem: 'Web, Google Chrome',
    url: SITE_URL,
    description:
      'All-in-one AI job search platform featuring real-time aggregation across 50+ hiring platforms, a curated developer and designer portfolio library, ATS resume builder & scanner, GitHub profile README studio, and smart auto-apply.',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'INR',
    },
    knowsAbout: [
      'AI Job Search',
      'Job Aggregation',
      'Applicant Tracking Systems (ATS)',
      'ATS Resume Optimization',
      'Developer Portfolio Templates',
      'Designer Portfolio Websites',
      'GitHub Profile README.md Generator',
      'Automated Job Application',
      'Career Roadmap & Salary Insights',
    ],
    featureList: [
      'AI Job Search Aggregator across 50+ job boards with match scoring',
      'Curated Developer & Designer Portfolio Library with live preview',
      'ATS Resume Builder & Deterministic Parser Score Checker',
      'GitHub Profile README Generator & Theme Studio',
      'Chrome Extension Auto Apply Automation & Form Autofill',
    ],
  };
}
