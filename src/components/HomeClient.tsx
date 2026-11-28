'use client';

import dynamic from 'next/dynamic';
import Link from 'next/link';

const App = dynamic(() => import('../App'), {
  ssr: false,
  loading: () => (
    <main className="min-h-screen bg-[#f8f9fa] text-slate-900 flex flex-col items-center justify-center px-6 py-16">
      <div className="max-w-3xl w-full text-center space-y-6">
        <div className="w-12 h-12 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin mx-auto" />
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight font-display">
          JobMerge — AI Job Search, Portfolio Library, Resume Builder &amp; Auto Apply
        </h1>
        <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
          Search curated jobs across 50+ boards, deploy developer &amp; designer portfolio templates,
          optimize your resume for ATS parsers, generate GitHub profile README files, and automate
          applications with JobMerge Auto Apply.
        </p>
        <nav aria-label="JobMerge Core Features" className="flex flex-wrap items-center justify-center gap-3 pt-2 text-xs font-semibold">
          <Link href="/job-search" className="px-3.5 py-2 rounded-lg bg-white border border-slate-200 hover:border-indigo-300">
            AI Job Search
          </Link>
          <Link href="/portfolios" className="px-3.5 py-2 rounded-lg bg-white border border-slate-200 hover:border-indigo-300">
            Portfolio Library
          </Link>
          <Link href="/resume" className="px-3.5 py-2 rounded-lg bg-white border border-slate-200 hover:border-indigo-300">
            Resume &amp; ATS Scanner
          </Link>
          <Link href="/readme" className="px-3.5 py-2 rounded-lg bg-white border border-slate-200 hover:border-indigo-300">
            GitHub README Studio
          </Link>
          <Link href="/auto-apply" className="px-3.5 py-2 rounded-lg bg-white border border-slate-200 hover:border-indigo-300">
            Auto Apply Extension
          </Link>
        </nav>
      </div>
    </main>
  ),
});

export default function HomeClient() {
  return <App />;
}
