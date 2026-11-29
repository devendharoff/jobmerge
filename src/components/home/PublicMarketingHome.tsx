import React from 'react';
import Link from 'next/link';
import {
  Sparkles,
  Search,
  FileText,
  Briefcase,
  Layers,
  Bot,
  Compass,
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  Zap,
  Code2,
  ExternalLink,
  HelpCircle,
  FolderGit2,
} from 'lucide-react';

interface PublicMarketingHomeProps {
  onOpenApp?: () => void;
  onSignIn?: () => void;
  onSignUp?: () => void;
}

export const HOMEPAGE_FAQS = [
  {
    question: 'What makes JobMerge different from traditional job boards?',
    answer:
      'JobMerge is an AI career platform built for students, freshers, and job seekers. Rather than acting as a closed recruiter database, JobMerge aggregates verified openings across 50+ platforms, helps you pass ATS filters with deterministic resume scoring, provides recruiter-ready portfolio templates, and simplifies applications.',
  },
  {
    question: 'Who is JobMerge designed for?',
    answer:
      'JobMerge is designed specifically for college students, new graduates, early-career software engineers, UI/UX designers, data analysts, and active job seekers who want to streamline their entire job search workflow in one unified platform.',
  },
  {
    question: 'How does the ATS Resume Score Checker evaluate resumes?',
    answer:
      'Our deterministic ATS scoring engine parses your resume against criteria used by enterprise applicant tracking systems (such as Workday, Greenhouse, and Lever). It evaluates contact header parseability, standard section structures, role-relevant keyword density, action-verb impact, and quantifiable metrics.',
  },
  {
    question: 'Can I preview portfolio templates before customizing them?',
    answer:
      'Yes. Our Portfolio Library includes over 30 interactive, production-ready portfolio templates for full-stack developers, designers, video editors, and creators. You can preview every template live in your browser.',
  },
  {
    question: 'Is JobMerge free for job seekers?',
    answer:
      'Yes. Job seekers, students, and freshers can search aggregated job openings, check resume scores, explore portfolio previews, and generate GitHub profile README files for free during our launch phase.',
  },
];

export default function PublicMarketingHome({
  onOpenApp,
  onSignIn,
  onSignUp,
}: PublicMarketingHomeProps) {
  return (
    <div className="min-h-screen bg-[#f8f9fa] text-slate-900 flex flex-col selection:bg-indigo-500 selection:text-white">
      {/* 1. Primary Navigation Header */}
      <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between gap-4">
          <Link
            href="/"
            className="flex items-center gap-2.5 font-extrabold text-xl tracking-tight text-slate-900 group"
          >
            <img
              src="/jobmerge-icon.svg"
              alt="JobMerge Logo"
              className="h-8 w-8 object-contain transition-transform group-hover:scale-105"
            />
            <span className="font-display">JobMerge</span>
          </Link>

          {/* Desktop Feature Navigation */}
          <nav
            aria-label="Core Capabilities"
            className="hidden md:flex items-center gap-6 text-xs sm:text-sm font-semibold text-slate-600"
          >
            <Link
              href="/job-search"
              className="hover:text-indigo-600 transition-colors py-1"
            >
              Job Search
            </Link>
            <Link
              href="/resume"
              className="hover:text-indigo-600 transition-colors py-1"
            >
              ATS Resume
            </Link>
            <Link
              href="/portfolios"
              className="hover:text-indigo-600 transition-colors py-1"
            >
              Portfolios
            </Link>
            <Link
              href="/readme"
              className="hover:text-indigo-600 transition-colors py-1"
            >
              README Studio
            </Link>
            <Link
              href="/auto-apply"
              className="hover:text-indigo-600 transition-colors py-1"
            >
              Auto Apply
            </Link>
          </nav>

          {/* Action CTAs */}
          <div className="flex items-center gap-3">
            {onSignIn ? (
              <button
                type="button"
                onClick={onSignIn}
                className="px-4 py-2 rounded-xl text-xs sm:text-sm font-bold text-slate-700 hover:text-slate-900 hover:bg-slate-100 transition-colors cursor-pointer"
              >
                Sign In
              </button>
            ) : (
              <Link
                href="/?tab=Dashboard"
                className="px-4 py-2 rounded-xl text-xs sm:text-sm font-bold text-slate-700 hover:text-slate-900 hover:bg-slate-100 transition-colors"
              >
                Sign In
              </Link>
            )}

            {onOpenApp ? (
              <button
                type="button"
                onClick={onOpenApp}
                className="px-4 sm:px-5 py-2.5 rounded-xl bg-indigo-600 text-white text-xs sm:text-sm font-bold hover:bg-indigo-700 transition-all shadow-sm hover:shadow-indigo-500/20 cursor-pointer"
              >
                Launch Workspace
              </button>
            ) : (
              <Link
                href="/?tab=Dashboard"
                className="px-4 sm:px-5 py-2.5 rounded-xl bg-indigo-600 text-white text-xs sm:text-sm font-bold hover:bg-indigo-700 transition-all shadow-sm hover:shadow-indigo-500/20"
              >
                Launch Workspace
              </Link>
            )}
          </div>
        </div>
      </header>

      {/* 2. Hero Section */}
      <main className="flex-1">
        <section
          aria-labelledby="hero-heading"
          className="relative pt-12 pb-16 sm:pt-20 sm:pb-24 overflow-hidden border-b border-slate-200/70"
        >
          {/* Subtle Ambient Background Gradients */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 bg-gradient-to-b from-indigo-50/80 via-transparent to-transparent -z-10 pointer-events-none" />
          <div className="absolute top-12 right-10 w-72 h-72 bg-purple-200/30 rounded-full blur-3xl -z-10 pointer-events-none" />
          <div className="absolute top-24 left-10 w-72 h-72 bg-blue-200/30 rounded-full blur-3xl -z-10 pointer-events-none" />

          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
            {/* Positioning Pill */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-50 border border-indigo-200/80 text-indigo-700 text-xs sm:text-sm font-bold shadow-2xs">
              <Sparkles className="w-4 h-4 text-amber-500 shrink-0" />
              <span>AI Career Platform for Students, Freshers &amp; Job Seekers</span>
            </div>

            {/* Primary H1 */}
            <h1
              id="hero-heading"
              className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-slate-900 leading-[1.08] font-display"
            >
              Build Your Career.{' '}
              <span className="block text-indigo-600">Find Opportunities.</span>{' '}
              <span className="relative inline-block">
                Get Hired.
                <span className="absolute bottom-2 left-0 w-full h-3 bg-indigo-200/60 -z-10 rounded-sm" />
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-base sm:text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed font-normal">
              Search verified openings across 50+ hiring platforms, pass ATS resume checks
              with deterministic scoring, launch recruiter-ready portfolios, and simplify your
              application workflow with JobMerge.
            </p>

            {/* Main Action CTAs */}
            <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
              <Link
                href="/resume"
                className="px-6 sm:px-8 py-3.5 rounded-2xl bg-indigo-600 text-white text-sm sm:text-base font-bold hover:bg-indigo-700 transition-all shadow-md shadow-indigo-600/20 hover:scale-[1.01]"
              >
                Build ATS Resume Free
              </Link>
              <Link
                href="/job-search"
                className="px-6 sm:px-8 py-3.5 rounded-2xl bg-white border border-slate-300 text-slate-800 text-sm sm:text-base font-bold hover:border-indigo-400 hover:bg-slate-50 transition-all shadow-2xs"
              >
                Search 50+ Job Boards
              </Link>
              <Link
                href="/portfolios"
                className="px-6 sm:px-8 py-3.5 rounded-2xl bg-white border border-slate-300 text-slate-800 text-sm sm:text-base font-bold hover:border-indigo-400 hover:bg-slate-50 transition-all shadow-2xs"
              >
                Browse Portfolios
              </Link>
            </div>

            {/* Trust and Key Value Badges */}
            <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 pt-6 text-xs sm:text-sm font-semibold text-slate-600">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Deterministic ATS Scoring</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>50+ Multi-Site Job Radar</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Recruiter-Approved Portfolio Previews</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Private &amp; Confidential Data</span>
              </div>
            </div>
          </div>
        </section>

        {/* 3. Core Product Modules Grid */}
        <section
          aria-labelledby="features-heading"
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 space-y-12"
        >
          <div className="max-w-3xl space-y-3">
            <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">
              Complete Career Workspace
            </span>
            <h2
              id="features-heading"
              className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 font-display"
            >
              Everything you need to launch and advance your career
            </h2>
            <p className="text-base text-slate-600 leading-relaxed">
              JobMerge combines essential job discovery and career acceleration tools into a single,
              privacy-conscious workspace.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {/* Feature 1: Job Search */}
            <article className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-8 space-y-4 shadow-2xs hover:border-indigo-300 hover:shadow-md transition-all flex flex-col justify-between">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600 font-bold">
                  <Search className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-slate-900">
                  AI Job Search Aggregator
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Search active engineering, product, design, and analytics openings indexed across
                  50+ job portals and direct career pages. Filter by remote status, experience level,
                  and keyword fit.
                </p>
              </div>
              <div className="pt-4 border-t border-slate-100">
                <Link
                  href="/job-search"
                  className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-indigo-600 hover:text-indigo-800"
                >
                  Explore Job Search <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </article>

            {/* Feature 2: ATS Resume Builder */}
            <article className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-8 space-y-4 shadow-2xs hover:border-indigo-300 hover:shadow-md transition-all flex flex-col justify-between">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-600 font-bold">
                  <FileText className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-slate-900">
                  ATS Resume Builder &amp; Score Checker
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Evaluate your resume against real-world parsing rules for Workday, Greenhouse,
                  and Lever. Pinpoint missing target keywords, fix formatting flaws, and export clean
                  DOCX or PDF files.
                </p>
              </div>
              <div className="pt-4 border-t border-slate-100">
                <Link
                  href="/resume"
                  className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-emerald-600 hover:text-emerald-800"
                >
                  Optimize Resume <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </article>

            {/* Feature 3: Portfolio Library */}
            <article className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-8 space-y-4 shadow-2xs hover:border-indigo-300 hover:shadow-md transition-all flex flex-col justify-between">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-purple-50 border border-purple-100 flex items-center justify-center text-purple-600 font-bold">
                  <Layers className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-slate-900">
                  Developer &amp; Designer Portfolio Library
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Browse over 30 live interactive portfolio templates for full-stack developers,
                  UI/UX designers, creators, and analysts. Showcase your case studies and shipped
                  projects with high visual standards.
                </p>
              </div>
              <div className="pt-4 border-t border-slate-100">
                <Link
                  href="/portfolios"
                  className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-purple-600 hover:text-purple-800"
                >
                  Preview Templates <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </article>

            {/* Feature 4: Auto Apply */}
            <article className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-8 space-y-4 shadow-2xs hover:border-indigo-300 hover:shadow-md transition-all flex flex-col justify-between">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-amber-50 border border-amber-100 flex items-center justify-center text-amber-600 font-bold">
                  <Bot className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-slate-900">
                  Auto Apply Application Assistant
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Eliminate manual copy-pasting on repetitive application forms. Connect your JobMerge
                  profile to our companion Chrome extension to autofill verified work history and track
                  submissions cleanly.
                </p>
              </div>
              <div className="pt-4 border-t border-slate-100">
                <Link
                  href="/auto-apply"
                  className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-amber-600 hover:text-amber-800"
                >
                  Learn About Auto Apply <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </article>

            {/* Feature 5: GitHub README Studio */}
            <article className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-8 space-y-4 shadow-2xs hover:border-indigo-300 hover:shadow-md transition-all flex flex-col justify-between">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-sky-50 border border-sky-100 flex items-center justify-center text-sky-600 font-bold">
                  <FolderGit2 className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-slate-900">
                  GitHub Profile README Studio
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Generate standout GitHub profile README.md files with real-time markdown preview,
                  customizable tech stack badges, stats cards, and social links designed for hiring
                  managers and recruiters.
                </p>
              </div>
              <div className="pt-4 border-t border-slate-100">
                <Link
                  href="/readme"
                  className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-sky-600 hover:text-sky-800"
                >
                  Build GitHub README <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </article>

            {/* Feature 6: Career Roadmaps */}
            <article className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-8 space-y-4 shadow-2xs hover:border-indigo-300 hover:shadow-md transition-all flex flex-col justify-between">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-teal-50 border border-teal-100 flex items-center justify-center text-teal-600 font-bold">
                  <Compass className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-slate-900">
                  Curated Career Roadmaps
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Navigate milestone-driven learning paths for AI/ML Engineering, Full-Stack
                  Development, DevOps, Cloud Architecture, and Product Management with vetted topic
                  checklists.
                </p>
              </div>
              <div className="pt-4 border-t border-slate-100">
                <Link
                  href="/?tab=Dashboard"
                  className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-teal-600 hover:text-teal-800"
                >
                  Explore In Dashboard <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </article>
          </div>
        </section>

        {/* 4. ATS Scoring & Compliance Section */}
        <section
          aria-labelledby="ats-heading"
          className="bg-slate-900 text-white py-16 sm:py-24 relative overflow-hidden"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-300 text-xs font-semibold border border-indigo-400/30">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>Deterministic ATS Evaluation</span>
                </span>
                <h2
                  id="ats-heading"
                  className="text-3xl sm:text-5xl font-extrabold tracking-tight font-display leading-tight"
                >
                  Stop guessing why your resume isn’t getting callbacks.
                </h2>
                <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
                  Applicant Tracking Systems automatically parse and rank incoming resumes before human
                  recruiters ever open them. Our deterministic scanner checks your file against
                  real-world parsing requirements to ensure your achievements are never hidden behind
                  broken formatting.
                </p>

                <div className="space-y-3 pt-2">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                    <p className="text-sm text-slate-300">
                      <strong>Standard Section Hierarchy:</strong> Verifies standard headings
                      (Experience, Education, Skills, Projects) so parsers map your background cleanly.
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                    <p className="text-sm text-slate-300">
                      <strong>Quantifiable Metric Density:</strong> Identifies bullet points with
                      measurable outcomes (revenue, latency, scale, performance) to prove your impact.
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                    <p className="text-sm text-slate-300">
                      <strong>Strict Data Privacy:</strong> Your candidate information is never sold to
                      third-party data brokers or ad platforms.
                    </p>
                  </div>
                </div>

                <div className="pt-4">
                  <Link
                    href="/resume"
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-indigo-600 text-white text-sm font-bold hover:bg-indigo-500 transition-colors shadow-lg shadow-indigo-600/30"
                  >
                    Check Your Resume Score Now <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>

              {/* Technical ATS Criteria Card */}
              <div className="bg-slate-800/90 border border-slate-700 rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl">
                <div className="flex items-center justify-between border-b border-slate-700/80 pb-4">
                  <div>
                    <h3 className="text-base font-bold text-white">ATS Parser Verification</h3>
                    <p className="text-xs text-slate-400">Target benchmarks: Workday, Greenhouse &amp; Lever</p>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-bold border border-emerald-500/30">
                    Live Analyzer
                  </span>
                </div>

                <div className="space-y-4 text-xs sm:text-sm">
                  <div className="bg-slate-900/60 rounded-xl p-4 border border-slate-700/50 space-y-1">
                    <div className="flex justify-between font-bold text-slate-200">
                      <span>Header &amp; Contact Parsing</span>
                      <span className="text-emerald-400">Pass</span>
                    </div>
                    <p className="text-slate-400 text-xs">
                      Clean plain-text contact information with email, phone, location, and verified links.
                    </p>
                  </div>

                  <div className="bg-slate-900/60 rounded-xl p-4 border border-slate-700/50 space-y-1">
                    <div className="flex justify-between font-bold text-slate-200">
                      <span>Keyword &amp; Skill Alignment</span>
                      <span className="text-indigo-400">AI Analyzed</span>
                    </div>
                    <p className="text-slate-400 text-xs">
                      Compares your technical and professional skills against target job description requirements.
                    </p>
                  </div>

                  <div className="bg-slate-900/60 rounded-xl p-4 border border-slate-700/50 space-y-1">
                    <div className="flex justify-between font-bold text-slate-200">
                      <span>Layout &amp; Font Safety</span>
                      <span className="text-emerald-400">100% Parser-Safe</span>
                    </div>
                    <p className="text-slate-400 text-xs">
                      Zero multi-column table entrapment, floating text boxes, or unparseable graphic icons.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 5. Frequently Asked Questions */}
        <section
          aria-labelledby="faq-heading"
          className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 space-y-12"
        >
          <div className="text-center space-y-3">
            <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">
              Clear Answers
            </span>
            <h2
              id="faq-heading"
              className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 font-display"
            >
              Frequently Asked Questions
            </h2>
            <p className="text-sm sm:text-base text-slate-600 max-w-2xl mx-auto">
              Learn how JobMerge helps students, freshers, and job seekers navigate opportunities and
              optimize career materials.
            </p>
          </div>

          <div className="space-y-4">
            {HOMEPAGE_FAQS.map((faq) => (
              <details
                key={faq.question}
                className="group bg-white rounded-2xl border border-slate-200/90 p-5 sm:p-6 open:border-indigo-300 open:shadow-xs transition-all cursor-pointer"
              >
                <summary className="flex items-center justify-between font-bold text-slate-900 text-base sm:text-lg list-none focus:outline-hidden">
                  <span>{faq.question}</span>
                  <span className="text-indigo-600 group-open:rotate-180 transition-transform text-lg ml-4">
                    ↓
                  </span>
                </summary>
                <p className="mt-3 text-sm text-slate-600 leading-relaxed font-normal pt-2 border-t border-slate-100">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </section>
      </main>

      {/* 6. Footer & Internal Linking Directory */}
      <footer className="border-t border-slate-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-xs sm:text-sm">
            {/* Column 1: Core Capabilities */}
            <div className="space-y-3">
              <h4 className="font-bold text-slate-900 uppercase tracking-wider text-xs">
                Platform Tools
              </h4>
              <ul className="space-y-2 text-slate-600">
                <li>
                  <Link href="/job-search" className="hover:text-indigo-600 transition-colors">
                    AI Job Search
                  </Link>
                </li>
                <li>
                  <Link href="/resume" className="hover:text-indigo-600 transition-colors">
                    ATS Resume Studio
                  </Link>
                </li>
                <li>
                  <Link href="/portfolios" className="hover:text-indigo-600 transition-colors">
                    Portfolio Library
                  </Link>
                </li>
                <li>
                  <Link href="/readme" className="hover:text-indigo-600 transition-colors">
                    GitHub README Studio
                  </Link>
                </li>
                <li>
                  <Link href="/auto-apply" className="hover:text-indigo-600 transition-colors">
                    Auto Apply Bot
                  </Link>
                </li>
              </ul>
            </div>

            {/* Column 2: Career Resources */}
            <div className="space-y-3">
              <h4 className="font-bold text-slate-900 uppercase tracking-wider text-xs">
                Resources
              </h4>
              <ul className="space-y-2 text-slate-600">
                <li>
                  <Link href="/resume" className="hover:text-indigo-600 transition-colors">
                    Resume Score Checker
                  </Link>
                </li>
                <li>
                  <Link href="/portfolios" className="hover:text-indigo-600 transition-colors">
                    Developer Templates
                  </Link>
                </li>
                <li>
                  <Link href="/job-search" className="hover:text-indigo-600 transition-colors">
                    50+ Aggregated Boards
                  </Link>
                </li>
                <li>
                  <Link href="/llms.txt" className="hover:text-indigo-600 transition-colors">
                    LLM Documentation (llms.txt)
                  </Link>
                </li>
              </ul>
            </div>

            {/* Column 3: Trust & Compliance */}
            <div className="space-y-3">
              <h4 className="font-bold text-slate-900 uppercase tracking-wider text-xs">
                Trust &amp; Legal
              </h4>
              <ul className="space-y-2 text-slate-600">
                <li>
                  <Link href="/privacy" className="hover:text-indigo-600 transition-colors">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link href="/terms" className="hover:text-indigo-600 transition-colors">
                    Terms of Service
                  </Link>
                </li>
                <li>
                  <Link href="/cookies" className="hover:text-indigo-600 transition-colors">
                    Cookie Policy
                  </Link>
                </li>
                <li>
                  <Link href="/refund-policy" className="hover:text-indigo-600 transition-colors">
                    Refund &amp; Cancellation
                  </Link>
                </li>
              </ul>
            </div>

            {/* Column 4: Help Desk */}
            <div className="space-y-3">
              <h4 className="font-bold text-slate-900 uppercase tracking-wider text-xs">
                Support Desk
              </h4>
              <ul className="space-y-2 text-slate-600">
                <li>
                  <Link href="/contact" className="hover:text-indigo-600 transition-colors">
                    Contact Support
                  </Link>
                </li>
                <li>
                  <span className="text-slate-500">support@jobmerge.ai</span>
                </li>
                <li>
                  <span className="text-slate-500">Official Domain: www.jobmerge.in</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-slate-200 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
            <p>
              &copy; {new Date().getFullYear()} JobMerge (www.jobmerge.in). All rights reserved.
              Built for students, freshers, and job seekers.
            </p>
            <div className="flex items-center gap-4">
              <Link href="/privacy" className="hover:text-slate-900">
                Privacy
              </Link>
              <Link href="/terms" className="hover:text-slate-900">
                Terms
              </Link>
              <Link href="/contact" className="hover:text-slate-900">
                Contact
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
