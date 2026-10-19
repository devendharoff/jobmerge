import React from 'react';
import type { Metadata } from 'next';
import { ClerkProvider } from '@clerk/nextjs';
import './globals.css';

export const metadata: Metadata = {
  title: "JobMerge - Smart Job Aggregator & AI Resume Reviewer",
  description: "JobMerge - Aggregating the world's best software engineering, design, and analytics opportunities from LinkedIn, Upstock, Indeed, Glassdoor and 50+ platforms with smart AI resume scanner matching.",
  keywords: "jobs, job aggregator, software engineer, product designer, data analyst, AI resume scanner, resume optimizer, salary trends",
  icons: {
    icon: '/jobmerge-icon.png',
  },
};

const clerkPublishableKey = 
  process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY || 
  process.env.VITE_CLERK_PUBLISHABLE_KEY || 
  '';

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const content = (
    <html lang="en">
      <head>
        <script src="https://checkout.razorpay.com/v1/checkout.js" async />
      </head>
      <body className="bg-[#f8f9fa] antialiased">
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

  return (
    <ClerkProvider>
      {content}
    </ClerkProvider>
  );
}
