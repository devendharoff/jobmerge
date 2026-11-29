import React from 'react';
import type { Metadata } from 'next';
import LegalLayout from '@/components/legal/LegalLayout';
import { Shield, Lock, Eye, UserCheck, Database, CreditCard, Bell, HelpCircle } from 'lucide-react';
import { SITE_NAME, SITE_URL } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description:
    'Learn how JobMerge collects, protects, encrypts, and processes your candidate profile and resume data in compliance with GDPR and CCPA.',
  alternates: {
    canonical: `${SITE_URL}/privacy`,
  },
  openGraph: {
    title: 'Privacy Policy | JobMerge',
    description:
      'Learn how JobMerge safeguards your personal data, candidate profile, and resume information with enterprise-grade encryption.',
    url: `${SITE_URL}/privacy`,
    siteName: SITE_NAME,
    type: 'website',
  },
};

export default function PrivacyPolicyPage() {
  const toc = [
    { id: 'collection', label: 'Information We Collect' },
    { id: 'usage', label: 'How We Use Your Data' },
    { id: 'ai-privacy', label: 'AI Resume & Match Processing' },
    { id: 'payments', label: 'Payment Processing & Razorpay' },
    { id: 'sharing', label: 'Third-Party Disclosures' },
    { id: 'rights', label: 'Your Rights (GDPR / CCPA)' },
    { id: 'retention', label: 'Data Retention & Deletion' },
    { id: 'security', label: 'Security & Encryption Standards' },
    { id: 'contact', label: 'Contact Our Privacy Team' },
  ];

  return (
    <LegalLayout
      title="JobMerge Privacy Policy"
      subtitle="We are committed to safeguarding your personal data, resume information, and job search privacy with enterprise-grade encryption and complete transparency."
      lastUpdated="November 17, 2026"
      badge="Data Protection & Privacy"
      toc={toc}
    >
      <div className="space-y-8 text-sm text-gray-700 leading-relaxed">
        {/* Intro Highlight Box */}
        <div className="p-4 sm:p-5 rounded-2xl bg-indigo-50/70 border border-indigo-100 flex items-start gap-4">
          <div className="w-9 h-9 rounded-xl bg-indigo-600 text-white flex items-center justify-center shrink-0 font-bold">
            <Shield className="w-5 h-5" />
          </div>
          <div>
            <h4 className="font-extrabold text-indigo-950 text-sm mb-1">Our Core Privacy Promise</h4>
            <p className="text-xs sm:text-sm text-indigo-900/80 leading-relaxed">
              JobMerge does not sell, broker, or monetize your resume, contact information, or application history to data brokers or advertising networks. Your professional profile and personal data belong exclusively to you.
            </p>
          </div>
        </div>

        {/* Section 1 */}
        <section id="collection" className="space-y-3 pt-2">
          <h2 className="text-xl font-bold text-gray-900 border-b border-gray-100 pb-2">
            1. Information We Collect
          </h2>
          <p>
            When you use JobMerge to search for jobs, build resumes, scan ATS compatibility, or track applications, we collect the following categories of information:
          </p>
          <ul className="list-disc pl-5 space-y-2 text-gray-600">
            <li>
              <strong className="text-gray-900">Account Credentials:</strong> Name, email address, profile avatar, and authentication identifiers provided through Clerk or email sign-in.
            </li>
            <li>
              <strong className="text-gray-900">Candidate & Career Profile:</strong> Work experience, education history, portfolio URLs, skills, certifications, and target salary ranges you choose to add.
            </li>
            <li>
              <strong className="text-gray-900">Uploaded Resume Documents:</strong> PDF, DOCX, or text files you upload for ATS scoring, keyword extraction, and AI resume tailoring.
            </li>
            <li>
              <strong className="text-gray-900">Usage & Telemetry Data:</strong> IP address, browser type, device information, operating system, and anonymized interaction metrics used strictly to prevent abuse and ensure platform stability.
            </li>
          </ul>
        </section>

        {/* Section 2 */}
        <section id="usage" className="space-y-3 pt-4">
          <h2 className="text-xl font-bold text-gray-900 border-b border-gray-100 pb-2">
            2. How We Use Your Data
          </h2>
          <p>Your information is processed strictly for the following operational purposes:</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
            <div className="p-3.5 bg-gray-50 border border-gray-200/70 rounded-xl space-y-1">
              <span className="font-bold text-xs text-gray-900 block">Personalized Job Matching</span>
              <p className="text-xs text-gray-600">Calculating relevancy scores and matching your skills against 50+ aggregated job boards.</p>
            </div>
            <div className="p-3.5 bg-gray-50 border border-gray-200/70 rounded-xl space-y-1">
              <span className="font-bold text-xs text-gray-900 block">ATS Resume Optimization</span>
              <p className="text-xs text-gray-600">Analyzing keyword density, readability, and formatting compatibility against real employer ATS parsers.</p>
            </div>
            <div className="p-3.5 bg-gray-50 border border-gray-200/70 rounded-xl space-y-1">
              <span className="font-bold text-xs text-gray-900 block">Application Tracking</span>
              <p className="text-xs text-gray-600">Maintaining your personal Kanban board of applied, interviewed, offered, and archived applications.</p>
            </div>
            <div className="p-3.5 bg-gray-50 border border-gray-200/70 rounded-xl space-y-1">
              <span className="font-bold text-xs text-gray-900 block">Platform Security & Fraud Prevention</span>
              <p className="text-xs text-gray-600">Rate limiting, DDoS mitigation, and stopping automated credential stuffing or scraping attacks.</p>
            </div>
          </div>
        </section>

        {/* Section 3 */}
        <section id="ai-privacy" className="space-y-3 pt-4">
          <h2 className="text-xl font-bold text-gray-900 border-b border-gray-100 pb-2">
            3. AI Resume & Match Processing
          </h2>
          <p>
            JobMerge uses advanced AI models for resume scoring, cover letter generation, and GitHub README generation. We maintain strict security agreements with our AI infrastructure providers:
          </p>
          <ul className="list-disc pl-5 space-y-1.5 text-gray-600">
            <li>Your uploaded resumes are never used to train public foundation models without your express consent.</li>
            <li>All AI processing calls are transmitted over TLS 1.3 encrypted sockets and discarded from temporary inferencing memory once output is returned.</li>
            <li>You can clear all parsed AI tokens and cache at any time from your Profile settings.</li>
          </ul>
        </section>

        {/* Section 4 */}
        <section id="payments" className="space-y-3 pt-4">
          <h2 className="text-xl font-bold text-gray-900 border-b border-gray-100 pb-2">
            4. Payment Processing & Razorpay
          </h2>
          <div className="p-4 bg-emerald-50/70 border border-emerald-200/80 rounded-xl flex items-start gap-3">
            <CreditCard className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
            <div className="text-xs sm:text-sm text-emerald-900">
              <strong className="block mb-0.5 font-bold">Zero Credit Card Storage on JobMerge Servers</strong>
              All payment transactions and subscriptions on JobMerge are securely processed via PCI-DSS Level 1 certified payment gateways (including <strong>Razorpay</strong> and Stripe). JobMerge never captures, stores, or has access to your full credit card numbers, CVV codes, or net banking passwords.
            </div>
          </div>
          <p className="text-xs text-gray-600">
            When you purchase a subscription or credits, Razorpay securely receives your billing information, tokenizes the payment, and sends JobMerge only an encrypted transaction confirmation ID.
          </p>
        </section>

        {/* Section 5 */}
        <section id="sharing" className="space-y-3 pt-4">
          <h2 className="text-xl font-bold text-gray-900 border-b border-gray-100 pb-2">
            5. Third-Party Disclosures
          </h2>
          <p>
            We do not share your personal information with external parties except in the following limited circumstances:
          </p>
          <ul className="list-disc pl-5 space-y-1.5 text-gray-600">
            <li><strong>Service Providers:</strong> Cloud hosting (Cloudflare, Supabase, Vercel), authentication (Clerk), and payment handling (Razorpay). Each provider is bound by strict Data Processing Agreements (DPAs).</li>
            <li><strong>Employer Submissions:</strong> If you explicitly choose to submit your resume to an employer via an external link or auto-apply feature, your data is transmitted directly to that respective employer.</li>
            <li><strong>Legal Requirements:</strong> We may disclose information if required to do so by applicable law, court order, or governmental regulation.</li>
          </ul>
        </section>

        {/* Section 6 */}
        <section id="rights" className="space-y-3 pt-4">
          <h2 className="text-xl font-bold text-gray-900 border-b border-gray-100 pb-2">
            6. Your Rights (GDPR & CCPA)
          </h2>
          <p>
            Regardless of your geographic location, JobMerge affords all registered users full control over their data:
          </p>
          <div className="space-y-2 text-xs sm:text-sm">
            <p><strong>Right to Access:</strong> You can download a complete JSON export of all your stored applications, resumes, and profile entries.</p>
            <p><strong>Right to Rectification:</strong> You can update or amend any inaccurate profile detail directly in your User Profile Manager.</p>
            <p><strong>Right to Erasure ("Right to be Forgotten"):</strong> You can permanently delete your account and all associated records. Deletion is instantaneous and irrevocable.</p>
            <p><strong>Right to Opt-Out:</strong> You can unsubscribe from promotional newsletters at any time with a single click in any email footer.</p>
          </div>
        </section>

        {/* Section 7 */}
        <section id="retention" className="space-y-3 pt-4">
          <h2 className="text-xl font-bold text-gray-900 border-b border-gray-100 pb-2">
            7. Data Retention & Account Deletion
          </h2>
          <p>
            We retain candidate data only for as long as your account remains active. If you delete your account, your resumes, job tracking history, and personalized preferences are purged from active databases immediately and wiped from automated disaster backups within 30 days.
          </p>
        </section>

        {/* Section 8 */}
        <section id="security" className="space-y-3 pt-4">
          <h2 className="text-xl font-bold text-gray-900 border-b border-gray-100 pb-2">
            8. Security & Encryption Standards
          </h2>
          <p>
            We implement comprehensive technical and organizational safeguards:
          </p>
          <ul className="list-disc pl-5 space-y-1 text-gray-600 text-xs sm:text-sm">
            <li>Strict HTTPS with TLS 1.3 encryption across all network boundaries.</li>
            <li>AES-256 encryption at rest for sensitive database fields.</li>
            <li>Sliding-window IP and token-based rate limiting to prevent brute-force attacks.</li>
            <li>Strict Content Security Policy (CSP), HTTP Strict Transport Security (HSTS), and XSS sanitization.</li>
          </ul>
        </section>

        {/* Section 9 */}
        <section id="contact" className="space-y-3 pt-4">
          <h2 className="text-xl font-bold text-gray-900 border-b border-gray-100 pb-2">
            9. Contact Our Privacy Team
          </h2>
          <p>
            If you have questions, feedback, or wish to exercise any of your data protection rights, please contact our Data Protection Officer:
          </p>
          <div className="p-4 bg-gray-50 border border-gray-200 rounded-xl space-y-1 text-xs">
            <p><strong>JobMerge Inc. — Privacy & Compliance Office</strong></p>
            <p>Email: <a href="mailto:privacy@jobmerge.ai" className="text-indigo-600 hover:underline font-bold">privacy@jobmerge.ai</a></p>
            <p>Support Desk: <a href="mailto:support@jobmerge.ai" className="text-indigo-600 hover:underline font-bold">support@jobmerge.ai</a></p>
            <p>Response SLA: Within 24-48 business hours</p>
          </div>
        </section>
      </div>
    </LegalLayout>
  );
}
