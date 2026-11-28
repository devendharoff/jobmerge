import React from 'react';
import type { Metadata } from 'next';
import { ClerkProvider } from '@clerk/nextjs';
import './globals.css';
import { SITE_NAME, SITE_URL } from '@/lib/seo';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'JobMerge — AI Job Search, Portfolio Library, Resume Builder, README Studio & Auto Apply',
    template: `%s | ${SITE_NAME}`,
  },
  description:
    'JobMerge (jobmerge.in) is your all-in-one job search workspace: explore 50+ job boards, launch from our curated portfolio library, optimize your resume for ATS, generate standout GitHub README files, and automate applications with Auto Apply.',
  keywords: [
    'job search',
    'jobmerge',
    'jobmerge.in',
    'AI job search',
    'job aggregator',
    'developer portfolio',
    'portfolio library',
    'portfolio templates',
    'resume builder',
    'ATS resume scanner',
    'resume score checker',
    'GitHub README generator',
    'README templates',
    'auto apply jobs',
    'job auto apply Chrome extension',
  ],
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: SITE_URL,
    siteName: SITE_NAME,
    title: 'JobMerge — AI Job Search, Portfolio Library, Resume & Auto Apply',
    description:
      'Search jobs across 50+ platforms, browse ready-to-deploy portfolio templates, pass ATS resume checks, build GitHub READMEs, and auto-apply faster.',
    images: [
      {
        url: '/jobmerge-logo.png',
        width: 1200,
        height: 630,
        alt: 'JobMerge — AI Job Search, Portfolio Library, Resume Builder & Auto Apply',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'JobMerge — AI Job Search, Portfolio Library, Resume & Auto Apply',
    description:
      'All-in-one job search platform: curated portfolio library, ATS resume scanner, GitHub README studio, and Chrome auto-apply.',
    images: ['/jobmerge-logo.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: '/jobmerge-icon.svg',
    apple: '/jobmerge-icon.png',
  },
};

const clerkPublishableKey = 
  process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY || 
  process.env.CLERK_PUBLISHABLE_KEY || 
  process.env.VITE_CLERK_PUBLISHABLE_KEY || 
  '';

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const content = (
    <html lang="en" suppressHydrationWarning>
      <head suppressHydrationWarning>
        <link rel="alternate" type="text/markdown" href="/llms.txt" title="JobMerge LLM Summary" />
        <link rel="alternate" type="text/markdown" href="/llms-full.txt" title="JobMerge Full AI Knowledge Base" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,100..1000;1,9..40,100..1000&family=Poppins:ital,wght@0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,400&family=Inter:wght@300;400;500;600;700;800;900&family=Merriweather:ital,wght@0,300;0,400;0,700;1,300;1,400&family=JetBrains+Mono:wght@400;500;600;700&display=swap" rel="stylesheet" suppressHydrationWarning />
        <script src="https://checkout.razorpay.com/v1/checkout.js" async suppressHydrationWarning />
      </head>
      <body className="bg-[#f8f9fa] antialiased" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );

  if (clerkPublishableKey) {
    return (
      <ClerkProvider publishableKey={clerkPublishableKey}>
        {content}
      </ClerkProvider>
    );
  }

  // Safe fallback if Clerk publishable key is not set in Vercel environment variables
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="bg-[#f8f9fa] antialiased min-h-screen flex items-center justify-center p-6 font-sans" suppressHydrationWarning>
        <div className="max-w-md w-full bg-white rounded-3xl p-8 border border-gray-200 shadow-xl text-center space-y-4">
          <div className="w-12 h-12 bg-amber-100 text-amber-700 rounded-2xl flex items-center justify-center text-xl font-bold mx-auto">
            ⚠️
          </div>
          <h1 className="text-xl font-black text-gray-900 tracking-tight font-display">Configuration Needed</h1>
          <p className="text-xs text-gray-600 leading-relaxed font-medium">
            <code>NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY</code> is missing from your Vercel Environment Variables.
          </p>
          <div className="text-left bg-slate-900 text-slate-100 rounded-xl p-3 text-[11px] font-mono break-all">
            NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY = pk_test_...
          </div>
          <p className="text-[11px] text-gray-400">
            Please add your Clerk key in <b>Vercel Project Settings → Environment Variables</b>, then click Redeploy.
          </p>
        </div>
      </body>
    </html>
  );
}
