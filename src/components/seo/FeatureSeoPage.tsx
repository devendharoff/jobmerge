import React from 'react';
import Link from 'next/link';
import { SITE_NAME, SITE_URL } from '@/lib/seo';

export interface SeoHighlight {
  title: string;
  description: string;
}

export interface SeoFaq {
  question: string;
  answer: string;
}

interface FeatureSeoPageProps {
  slug: string;
  badge: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  ctaHref: string;
  highlights: SeoHighlight[];
  faqs: SeoFaq[];
  children?: React.ReactNode;
}

const NAV_LINKS = [
  { href: '/job-search', label: 'Job Search' },
  { href: '/portfolios', label: 'Portfolio Library' },
  { href: '/resume', label: 'Resume & ATS' },
  { href: '/readme', label: 'README Studio' },
  { href: '/auto-apply', label: 'Auto Apply' },
];

export default function FeatureSeoPage({
  slug,
  badge,
  title,
  subtitle,
  ctaLabel,
  ctaHref,
  highlights,
  faqs,
  children,
}: FeatureSeoPageProps) {
  const pageUrl = `${SITE_URL}${slug}`;

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: SITE_NAME,
        item: SITE_URL,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: badge,
        item: pageUrl,
      },
    ],
  };

  const faqJsonLd = {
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

  return (
    <div className="min-h-screen bg-[#f8f9fa] text-slate-900 flex flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify([breadcrumbJsonLd, faqJsonLd]) }}
      />

      <header className="sticky top-0 z-30 bg-white/90 backdrop-blur border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-2.5 font-extrabold text-lg tracking-tight text-slate-900">
            <img src="/jobmerge-icon.svg" alt="JobMerge Logo" className="h-7 w-7 object-contain" />
            <span>JobMerge</span>
          </Link>

          <nav aria-label="Primary Features" className="hidden md:flex items-center gap-5 text-sm font-medium text-slate-600">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={
                  item.href === slug
                    ? 'text-indigo-600 font-semibold'
                    : 'hover:text-slate-900 transition-colors'
                }
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <Link
            href={ctaHref}
            className="px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs sm:text-sm font-semibold hover:bg-indigo-700 transition-colors"
          >
            {ctaLabel}
          </Link>
        </div>
      </header>

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-12 sm:py-16 space-y-16">
        <section className="max-w-3xl space-y-5">
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-indigo-50 text-indigo-700 border border-indigo-100">
            {badge}
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 leading-tight font-display">
            {title}
          </h1>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">{subtitle}</p>
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Link
              href={ctaHref}
              className="px-6 py-3 rounded-xl bg-indigo-600 text-white text-sm font-semibold hover:bg-indigo-700 transition-colors shadow-sm"
            >
              {ctaLabel}
            </Link>
            <Link
              href="/"
              className="px-6 py-3 rounded-xl bg-white border border-slate-200 text-slate-700 text-sm font-semibold hover:border-slate-300 transition-colors"
            >
              Open Full JobMerge Workspace
            </Link>
          </div>
        </section>

        <section aria-label="Key Capabilities" className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {highlights.map((item) => (
            <article
              key={item.title}
              className="bg-white rounded-2xl border border-slate-200 p-6 space-y-2 shadow-2xs"
            >
              <h2 className="text-lg font-bold text-slate-900">{item.title}</h2>
              <p className="text-sm text-slate-600 leading-relaxed">{item.description}</p>
            </article>
          ))}
        </section>

        {children}

        <section aria-label="Frequently Asked Questions" className="space-y-6">
          <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">
            Frequently Asked Questions
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {faqs.map((faq) => (
              <div
                key={faq.question}
                className="bg-white rounded-2xl border border-slate-200 p-6 space-y-2"
              >
                <h3 className="text-base font-bold text-slate-900">{faq.question}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>&copy; {new Date().getFullYear()} JobMerge (www.jobmerge.in). All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-4">
            {NAV_LINKS.map((item) => (
              <Link key={item.href} href={item.href} className="hover:text-slate-900">
                {item.label}
              </Link>
            ))}
            <Link href="/contact" className="hover:text-slate-900">Contact</Link>
            <Link href="/privacy" className="hover:text-slate-900">Privacy</Link>
            <Link href="/terms" className="hover:text-slate-900">Terms</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
