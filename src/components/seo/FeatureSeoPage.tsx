"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { motion } from 'motion/react';
import { ArrowRight, Plus, Sparkles } from 'lucide-react';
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
  const [openFaq, setOpenFaq] = useState<number | null>(0);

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
    <div className="min-h-screen bg-[#EBEAE6] text-black flex flex-col selection:bg-[#FF5400]/15 selection:text-[#FF5400]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify([breadcrumbJsonLd, faqJsonLd]) }}
      />

      {/* Universal Header */}
      <UniversalHeader />

      <main className="relative flex-1 overflow-hidden">
        {/* Soft blush/orange ambient glow matching Hero */}
        <div
          className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[820px] h-[360px] rounded-full bg-[#F9E2E1] blur-3xl opacity-80"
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
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-[11px] font-bold uppercase tracking-[0.14em] bg-white text-black border border-[#FF5400]/30">
              <Sparkles className="w-3.5 h-3.5 text-[#FF5400]" />
              <span>{badge}</span>
            </span>

            <h1
              className="text-4xl sm:text-5xl lg:text-6xl font-normal tracking-tight text-black leading-[1.06]"
              style={{ fontFamily: '"Source Serif 4", ui-serif, Georgia, serif' }}
            >
              {title}
            </h1>

            <p className="text-base sm:text-lg text-[#5c5652] leading-relaxed font-medium">
              {subtitle}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                href={ctaHref}
                className="group inline-flex items-center gap-2.5 pl-6 pr-2.5 py-2.5 rounded-full bg-black hover:bg-[#FF5400] text-white text-sm font-bold shadow-lg transition-all"
              >
                <span>{ctaLabel}</span>
                <span className="w-7 h-7 rounded-full bg-[#FF5400] group-hover:bg-black text-white flex items-center justify-center transition-colors">
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </Link>
              <Link
                href="/"
                className="inline-flex items-center px-6 py-3 rounded-full bg-white border border-black/10 text-black text-sm font-semibold hover:border-[#FF5400] hover:text-[#FF5400] transition-colors"
              >
                Back to Home
              </Link>
            </div>
          </motion.section>

          {/* Key Capabilities with two26-style clip-path reveal */}
          <section aria-label="Key Capabilities" className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {highlights.map((item, idx) => (
              <motion.article
                key={item.title}
                initial={{ opacity: 0, clipPath: 'inset(10% 0% 10% 0% round 24px)', y: 16 }}
                whileInView={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0% round 24px)', y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="bg-white rounded-3xl border border-black/10 p-6 space-y-3 shadow-xs hover:shadow-md hover:border-[#FF5400]/60 transition-all"
              >
                <div className="w-8 h-8 rounded-full bg-[#F9E2E1] border border-[#FF5400]/25 text-[#FF5400] font-bold text-xs flex items-center justify-center">
                  0{idx + 1}
                </div>
                <h2 className="text-lg font-bold text-black">{item.title}</h2>
                <p className="text-sm text-[#5c5652] leading-relaxed">{item.description}</p>
              </motion.article>
            ))}
          </section>

          {children}

          {/* Two26-Style Chat-Bubble FAQ Accordion */}
          <motion.section
            aria-label="Frequently Asked Questions"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
          >
            <div className="lg:col-span-5 space-y-3">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-black/10 text-[11px] font-bold uppercase tracking-[0.14em] text-black">
                <span className="w-2 h-2 rounded-full bg-[#FF5400]" />
                FAQ
              </span>
              <h2
                className="text-3xl sm:text-4xl font-normal text-black tracking-tight"
                style={{ fontFamily: '"Source Serif 4", ui-serif, Georgia, serif' }}
              >
                Frequently Asked <em className="italic text-[#FF5400]">Questions</em>
              </h2>
              <p className="text-sm text-[#5c5652]">
                Everything you need to know about how JobMerge handles your workflow.
              </p>
            </div>

            <div className="lg:col-span-7 space-y-3">
              {faqs.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={faq.question} className="space-y-2">
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className={`w-full text-left px-5 py-4 rounded-full bg-white border transition-all flex items-center justify-between gap-4 cursor-pointer ${
                        isOpen
                          ? 'border-[#FF5400] shadow-sm'
                          : 'border-black/10 hover:border-[#FF5400]/50'
                      }`}
                    >
                      <span className="text-sm sm:text-base font-bold text-black">
                        {faq.question}
                      </span>
                      <span
                        className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 transition-transform duration-200 ${
                          isOpen
                            ? 'bg-[#FF5400] text-white rotate-45'
                            : 'bg-[#EBEAE6] text-black'
                        }`}
                      >
                        <Plus className="w-4 h-4" />
                      </span>
                    </button>

                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: -6 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.22 }}
                        className="bg-white border border-[#FF5400]/30 rounded-3xl rounded-tl-md px-5 py-4 text-sm text-[#5c5652] leading-relaxed shadow-xs"
                      >
                        {faq.answer}
                      </motion.div>
                    )}
                  </div>
                );
              })}
            </div>
          </motion.section>
        </div>
      </main>

      {/* Universal Footer */}
      <UniversalFooter />
    </div>
  );
}
