import React from 'react';
import Link from 'next/link';
import { 
  ShieldCheck, 
  ArrowLeft, 
  FileText, 
  Lock, 
  HelpCircle, 
  Mail, 
  RefreshCw, 
  ExternalLink,
  ChevronRight,
  CheckCircle2
} from 'lucide-react';

interface LegalLayoutProps {
  title: string;
  subtitle: string;
  lastUpdated: string;
  badge?: string;
  toc?: { id: string; label: string }[];
  children: React.ReactNode;
}

export default function LegalLayout({
  title,
  subtitle,
  lastUpdated,
  badge = "Legal Compliance & Protection",
  toc = [],
  children,
}: LegalLayoutProps) {
  return (
    <div className="min-h-screen bg-[#fafbfc] text-slate-800 flex flex-col font-sans">
      {/* Top Header */}
      <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-gray-200/80 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link 
              href="/"
              className="flex items-center gap-2 group text-gray-900 transition-colors"
            >
              <img 
                src="/jobmerge-icon.svg" 
                alt="JobMerge Logo" 
                className="h-8 w-auto object-contain group-hover:scale-105 transition-transform" 
              />
              <span className="font-extrabold text-xl tracking-tight font-display">JobMerge</span>
            </Link>
            <span className="text-gray-300 hidden sm:inline">|</span>
            <span className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-indigo-50 text-indigo-700 border border-indigo-100">
              <ShieldCheck className="w-3.5 h-3.5 text-indigo-600" />
              Verified Legal Center
            </span>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-bold text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-xl transition-all"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to App</span>
            </Link>
          </div>
        </div>

        {/* Quick Tabs */}
        <div className="border-t border-gray-100 bg-gray-50/70 overflow-x-auto scrollbar-none">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center gap-2 py-2 text-xs font-semibold">
            <Link
              href="/privacy"
              className="px-3 py-1 rounded-lg hover:bg-white text-gray-600 hover:text-indigo-600 transition-colors whitespace-nowrap"
            >
              Privacy Policy
            </Link>
            <span className="text-gray-300">•</span>
            <Link
              href="/terms"
              className="px-3 py-1 rounded-lg hover:bg-white text-gray-600 hover:text-indigo-600 transition-colors whitespace-nowrap"
            >
              Terms of Service
            </Link>
            <span className="text-gray-300">•</span>
            <Link
              href="/refund-policy"
              className="px-3 py-1 rounded-lg hover:bg-white text-gray-600 hover:text-indigo-600 transition-colors whitespace-nowrap"
            >
              Refund Policy
            </Link>
            <span className="text-gray-300">•</span>
            <Link
              href="/cookies"
              className="px-3 py-1 rounded-lg hover:bg-white text-gray-600 hover:text-indigo-600 transition-colors whitespace-nowrap"
            >
              Cookie Policy
            </Link>
            <span className="text-gray-300">•</span>
            <Link
              href="/contact"
              className="px-3 py-1 rounded-lg hover:bg-white text-gray-600 hover:text-indigo-600 transition-colors whitespace-nowrap"
            >
              Contact Support
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Banner */}
      <section className="bg-gradient-to-b from-indigo-50/50 via-white to-[#fafbfc] border-b border-gray-200/60 py-10 sm:py-14">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold bg-indigo-100/70 text-indigo-800 mb-4">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>{badge}</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight font-display mb-3">
            {title}
          </h1>
          <p className="text-base text-gray-600 max-w-2xl leading-relaxed">
            {subtitle}
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-4 text-xs font-semibold text-gray-500">
            <span className="flex items-center gap-1.5">
              <RefreshCw className="w-3.5 h-3.5 text-gray-400" />
              Effective Date: {lastUpdated}
            </span>
            <span className="text-gray-300">•</span>
            <span className="flex items-center gap-1.5 text-emerald-600 font-bold">
              <CheckCircle2 className="w-3.5 h-3.5" />
              GDPR & CCPA Compliant
            </span>
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex-1 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Table of Contents (Desktop Sidebar) */}
          {toc.length > 0 && (
            <aside className="hidden lg:block lg:col-span-3 sticky top-28 bg-white p-5 rounded-2xl border border-gray-200/80 shadow-xs">
              <h3 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-3">
                Contents
              </h3>
              <nav className="space-y-1">
                {toc.map((item, idx) => (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    className="flex items-center gap-2 text-xs font-semibold text-gray-600 hover:text-indigo-600 py-1.5 px-2 rounded-lg hover:bg-indigo-50/50 transition-colors"
                  >
                    <span className="text-gray-400 text-[10px] w-4">{idx + 1}.</span>
                    <span className="truncate">{item.label}</span>
                  </a>
                ))}
              </nav>

              <div className="mt-6 pt-5 border-t border-gray-100 space-y-2">
                <span className="text-[11px] font-bold text-gray-400 block uppercase tracking-wider">
                  Need Help?
                </span>
                <p className="text-xs text-gray-500">
                  Have questions about these terms or our security safeguards?
                </p>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-indigo-600 hover:text-indigo-700"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>support@jobmerge.ai</span>
                </Link>
              </div>
            </aside>
          )}

          {/* Document Content */}
          <article className={`${toc.length > 0 ? 'lg:col-span-9' : 'lg:col-span-12'} bg-white p-6 sm:p-10 rounded-2xl border border-gray-200/80 shadow-xs prose prose-slate max-w-none`}>
            {children}
          </article>
        </div>
      </main>

      {/* Global Footer */}
      <footer className="bg-white border-t border-gray-200 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-6 border-b border-gray-100">
            <div className="flex items-center gap-3">
              <img src="/jobmerge-icon.svg" alt="JobMerge Logo" className="h-7 w-auto" />
              <span className="font-extrabold text-base text-gray-900 font-display">JobMerge Inc.</span>
              <span className="text-xs text-gray-400">© 2026 JobMerge. All rights reserved.</span>
            </div>

            <div className="flex flex-wrap items-center gap-5 text-xs font-bold text-gray-500">
              <Link href="/privacy" className="hover:text-indigo-600 transition-colors">Privacy Policy</Link>
              <Link href="/terms" className="hover:text-indigo-600 transition-colors">Terms of Service</Link>
              <Link href="/refund-policy" className="hover:text-indigo-600 transition-colors">Refund Policy</Link>
              <Link href="/cookies" className="hover:text-indigo-600 transition-colors">Cookie Policy</Link>
              <Link href="/contact" className="hover:text-indigo-600 transition-colors">Support Desk</Link>
            </div>
          </div>

          <div className="pt-4 text-center sm:text-left text-[11px] text-gray-400 font-medium">
            <p>
              JobMerge provides smart job aggregation, AI resume scanning, automated application tracking, and career tools. All candidate information and resume documents are protected by strict end-to-end encryption and compliance controls.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
