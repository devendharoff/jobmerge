"use client";

import React from 'react';
import Link from 'next/link';
import { motion } from 'motion/react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { SITE_NAME, SITE_URL } from '@/lib/seo';
import UniversalHeader from '@/components/layout/UniversalHeader';
import UniversalFooter from '@/components/layout/UniversalFooter';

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

      {/* Universal Header */}
      <UniversalHeader />

      <main className="relative flex-1 overflow-hidden">
        {/* Soft ambient indigo glow matching landing hero */}
        <div
          className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[780px] h-[360px] rounded-full bg-indigo-100/60 blur-3xl"
          aria-hidden="true"
        />

        <div className="relative max-w-6xl w-full mx-auto px-4 sm:px-6 py-14 sm:py-20 space-y-16">
          {/* Editorial Hero Section */}
          <motion.section
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-3xl space-y-5"
          >
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-[11px] font-bold uppercase tracking-[0.14em] bg-indigo-50/90 text-[#4f46e5] border border-indigo-200/80">
              <Sparkles className="w-3.5 h-3.5 text-[#4f46e5]" />
              <span>{badge}</span>
            </span>

            <h1
              className="text-4xl sm:text-5xl lg:text-6xl font-normal tracking-tight text-slate-900 leading-[1.06]"
              style={{ fontFamily: '"Source Serif 4", ui-serif, Georgia, serif' }}
            >
              {title}
            </h1>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-medium">
              {subtitle}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                href={ctaHref}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#4f46e5] hover:bg-[#4338ca] text-white text-sm font-bold shadow-lg shadow-indigo-500/20 hover:shadow-indigo-500/30 transition-all"
              >
                <span>{ctaLabel}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/"
                className="inline-flex items-center px-6 py-3.5 rounded-xl bg-white border border-slate-200 text-slate-700 text-sm font-semibold hover:border-indigo-200 hover:text-[#4f46e5] transition-colors"
              >
                Back to Home
              </Link>
            </div>
          </motion.section>

          {/* Key Capabilities */}
          <section aria-label="Key Capabilities" className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {highlights.map((item, idx) => (
              <motion.article
                key={item.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="bg-white rounded-2xl border border-slate-200/80 p-6 space-y-2.5 shadow-xs hover:shadow-md hover:border-indigo-200/80 transition-all"
              >
                <div className="w-8 h-8 rounded-lg bg-indigo-50 border border-indigo-100 text-[#4f46e5] font-bold text-xs flex items-center justify-center">
                  0{idx + 1}
                </div>
                <h2 className="text-lg font-bold text-slate-900">{item.title}</h2>
                <p className="text-sm text-slate-600 leading-relaxed">{item.description}</p>
              </motion.article>
            ))}
          </section>

          {children}

          {/* Frequently Asked Questions */}
          <motion.section
            aria-label="Frequently Asked Questions"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-6"
          >
            <h2
              className="text-2xl sm:text-3xl font-normal text-slate-900 tracking-tight"
              style={{ fontFamily: '"Source Serif 4", ui-serif, Georgia, serif' }}
            >
              Frequently Asked <em className="italic text-[#4f46e5]">Questions</em>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {faqs.map((faq) => (
                <div
                  key={faq.question}
                  className="bg-white rounded-2xl border border-slate-200/80 p-6 space-y-2 hover:border-indigo-200/80 transition-colors"
                >
                  <h3 className="text-base font-bold text-slate-900">{faq.question}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{faq.answer}</p>
                </div>
              ))}
            </div>
          </motion.section>
        </div>
      </main>

      {/* Universal Footer */}
      <UniversalFooter />
    </div>
  );
}
