import React from 'react';
import type { Metadata } from 'next';
import { ClerkProvider } from '@clerk/nextjs';
import './globals.css';

export const metadata: Metadata = {
  title: "JobMerge - Smart Job Aggregator & AI Resume Reviewer",
  description: "JobMerge - Aggregating the world's best software engineering, design, and analytics opportunities from LinkedIn, Upstock, Indeed, Glassdoor and 50+ platforms with smart AI resume scanner matching.",
  keywords: "jobs, job aggregator, software engineer, product designer, data analyst, AI resume scanner, resume optimizer, salary trends",
  icons: {
    icon: '/jobmerge-icon.svg',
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
