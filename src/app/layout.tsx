import React from 'react';
import type { Metadata } from 'next';
import { Inter, Space_Grotesk, JetBrains_Mono } from 'next/font/google';
import { ClerkProvider } from '@clerk/nextjs';
import { clerkAppearance } from '@/lib/clerkAppearance';
import './globals.css';
import { SITE_NAME, SITE_URL } from '@/lib/seo';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-sans',
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-display',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-mono',
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'JobMerge — AI Career Platform for Students, Freshers & Job Seekers',
    template: `%s | ${SITE_NAME}`,
  },
  description:
    'Find verified jobs across 50+ platforms, build ATS-friendly resumes, launch professional portfolios, and automate job applications with JobMerge, your AI-powered career platform.',
  keywords: [
    'JobMerge',
    'AI career platform',
    'student job search',
    'fresher jobs',
    'AI job search',
    'job aggregator',
    'developer portfolio templates',
    'designer portfolio website',
    'ATS resume builder',
    'ATS resume scanner',
    'resume score checker',
    'GitHub README generator',
    'auto apply jobs',
    'career roadmaps',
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
    title: 'JobMerge — AI Career Platform for Students, Freshers & Job Seekers',
    description:
      'Search curated jobs across 50+ platforms, build ATS-friendly resumes, launch developer portfolios, and streamline job applications with JobMerge.',
    images: [
      {
        url: '/jobmerge-logo.svg',
        width: 1200,
        height: 630,
        alt: 'JobMerge — AI Career Platform',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'JobMerge — AI Career Platform for Students, Freshers & Job Seekers',
    description:
      'Find jobs across 50+ platforms, build ATS-friendly resumes, launch developer portfolios, and automate applications with JobMerge.',
    images: ['/jobmerge-logo.svg'],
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
    apple: '/jobmerge-icon.svg',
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
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <head suppressHydrationWarning>
        <link rel="alternate" type="text/markdown" href="/llms.txt" title="JobMerge LLM Summary" />
        <link rel="alternate" type="text/markdown" href="/llms-full.txt" title="JobMerge Full AI Knowledge Base" />
      </head>
      <body className="bg-[#f8f9fa] antialiased" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );

  if (clerkPublishableKey) {
    return (
      <ClerkProvider publishableKey={clerkPublishableKey} appearance={clerkAppearance}>
        {content}
      </ClerkProvider>
    );
  }

  // Safe fallback if Clerk publishable key is not set in Vercel environment variables
  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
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
