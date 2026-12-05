import React from 'react';
import type { Metadata } from 'next';
import LegalLayout from '@/components/legal/LegalLayout';
import { FileText, ShieldAlert, Award, Cpu, Scale, AlertTriangle } from 'lucide-react';
import { SITE_NAME, SITE_URL } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'Terms of Service',
  description:
    'Review the terms and conditions governing your use of JobMerge job aggregation, AI resume scanning, and career acceleration tools.',
  alternates: {
    canonical: `${SITE_URL}/terms`,
  },
  openGraph: {
    title: 'Terms of Service | JobMerge',
    description:
      'Review the terms and conditions governing your use of JobMerge career and job search tools.',
    url: `${SITE_URL}/terms`,
    siteName: SITE_NAME,
    type: 'website',
  },
};

export default function TermsOfServicePage() {
  const toc = [
    { id: 'acceptance', label: 'Acceptance of Terms' },
    { id: 'accounts', label: 'User Accounts & Security' },
    { id: 'services', label: 'Platform Features & Scope' },
    { id: 'billing', label: 'Subscriptions & Payments' },
    { id: 'ai-disclaimer', label: 'AI Output & Job Accuracy' },
    { id: 'prohibited', label: 'Prohibited Activities' },
    { id: 'ip-rights', label: 'Intellectual Property' },
    { id: 'liability', label: 'Limitation of Liability' },
    { id: 'governing-law', label: 'Governing Law' },
    { id: 'contact', label: 'Contact Us' },
  ];

  return (
    <LegalLayout
      title="Terms of Service"
      subtitle="Please read these terms carefully before accessing or using the JobMerge platform, AI resume suite, or automated application tooling."
      lastUpdated="November 17, 2026"
      badge="User Agreement & Terms"
      toc={toc}
    >
      <div className="space-y-8 text-sm text-gray-700 leading-relaxed">
        {/* Callout */}
        <div className="p-4 sm:p-5 rounded-2xl bg-[#F9E2E1]/70 border border-[#FF5400]/25 flex items-start gap-4">
          <div className="w-9 h-9 rounded-xl bg-[#FF5400] text-white flex items-center justify-center shrink-0 font-bold">
            <FileText className="w-5 h-5" />
          </div>
          <div>
            <h4 className="font-extrabold text-blue-950 text-sm mb-1">Agreement Overview</h4>
            <p className="text-xs sm:text-sm text-blue-900/80 leading-relaxed">
              By creating an account, subscribing to a tier, or accessing JobMerge, you agree to be bound by these Terms of Service. If you do not agree to these terms, please discontinue using JobMerge immediately.
            </p>
          </div>
        </div>

        {/* Section 1 */}
        <section id="acceptance" className="space-y-3 pt-2">
          <h2 className="text-xl font-bold text-gray-900 border-b border-gray-100 pb-2">
            1. Acceptance of Terms
          </h2>
          <p>
            These Terms of Service ("Terms") constitute a legally binding agreement between you ("User", "you") and JobMerge Inc. ("JobMerge", "we", "us"). These Terms apply to all visitors, registered candidates, recruiters, and others who access or use our websites, APIs, and software applications.
          </p>
          <p>
            You affirm that you are at least 18 years old or possess legal parental or guardian consent to enter into these Terms.
          </p>
        </section>

        {/* Section 2 */}
        <section id="accounts" className="space-y-3 pt-4">
          <h2 className="text-xl font-bold text-gray-900 border-b border-gray-100 pb-2">
            2. User Accounts & Security
          </h2>
          <p>
            When registering for JobMerge, you agree to provide true, accurate, current, and complete information. You are solely responsible for maintaining the confidentiality of your login credentials and for all activities that occur under your account.
          </p>
          <ul className="list-disc pl-5 space-y-1 text-gray-600 text-xs sm:text-sm">
            <li>You must promptly notify JobMerge if you discover any unauthorized use or security compromise of your account.</li>
            <li>We reserve the right to suspend or terminate accounts that register with fraudulent or disposable credentials.</li>
          </ul>
        </section>

        {/* Section 3 */}
        <section id="services" className="space-y-3 pt-4">
          <h2 className="text-xl font-bold text-gray-900 border-b border-gray-100 pb-2">
            3. Platform Features & Auto-Apply Bot Usage
          </h2>
          <p>
            JobMerge provides an integrated career platform offering job aggregation from external hiring platforms, AI resume scanning, portfolio prompts, and automated application tracking.
          </p>
          <p>
            <strong>Auto Apply & Browser Tools:</strong> If you utilize automated application features, you certify that all information populated into third-party career portals (e.g. Workday, Greenhouse, Lever, LinkedIn) represents your genuine work history and qualifications. JobMerge is not responsible for any rejection or employment consequence resulting from automated submissions.
          </p>
        </section>

        {/* Section 4 */}
        <section id="billing" className="space-y-3 pt-4">
          <h2 className="text-xl font-bold text-gray-900 border-b border-gray-100 pb-2">
            4. Subscriptions, Payments & Renewal
          </h2>
          <p>
            Certain features of JobMerge (such as unlimited AI resume tailoring, priority job alerts, and advanced portfolio code generation) are offered under subscription plans (e.g., Pro, Enterprise) or credit packs.
          </p>
          <ul className="list-disc pl-5 space-y-1.5 text-gray-600 text-xs sm:text-sm">
            <li><strong>Billing Cycle:</strong> Subscriptions are billed in advance on a recurring monthly or annual basis depending on your selected plan.</li>
            <li><strong>Payment Gateways:</strong> Payments are processed securely via PCI-DSS certified gateways (Razorpay and Stripe). All charges are displayed clearly prior to checkout.</li>
            <li><strong>Cancellation:</strong> You can cancel your subscription renewal at any time through your Account Settings. Upon cancellation, you retain access until the end of the current billing cycle.</li>
            <li><strong>Refunds:</strong> Refund requests are governed by our separate <a href="/refund-policy" className="text-[#FF5400] hover:underline font-bold">Refund & Cancellation Policy</a>.</li>
          </ul>
        </section>

        {/* Section 5 */}
        <section id="ai-disclaimer" className="space-y-3 pt-4">
          <h2 className="text-xl font-bold text-gray-900 border-b border-gray-100 pb-2">
            5. AI Output & Job Listing Accuracy Disclaimer
          </h2>
          <div className="p-4 bg-amber-50/70 border border-amber-200/80 rounded-xl space-y-2 text-xs sm:text-sm text-amber-950">
            <div className="flex items-center gap-2 font-bold text-amber-900">
              <AlertTriangle className="w-4 h-4 text-amber-600" />
              <span>Informational & Assistive Nature of AI Tools</span>
            </div>
            <p>
              AI-generated resume scores, keyword suggestions, cover letters, and match percentages are provided as career assistance recommendations. While JobMerge strives for high precision, AI models may occasionally generate imperfect suggestions. Candidates should review and verify all generated copy prior to submitting to employers.
            </p>
          </div>
          <p className="text-xs text-gray-600">
            External job listings are aggregated in real-time from third-party boards. JobMerge does not guarantee that third-party postings remain open, or that hiring managers will respond to your submission.
          </p>
        </section>

        {/* Section 6 */}
        <section id="prohibited" className="space-y-3 pt-4">
          <h2 className="text-xl font-bold text-gray-900 border-b border-gray-100 pb-2">
            6. Prohibited Activities
          </h2>
          <p>You agree not to engage in any of the following unauthorized activities:</p>
          <ul className="list-disc pl-5 space-y-1 text-gray-600 text-xs sm:text-sm">
            <li>Reverse engineering, decompiling, or attempting to extract proprietary algorithms of JobMerge.</li>
            <li>Automated scraping or harvesting of JobMerge job data without explicit written permission.</li>
            <li>Bypassing rate limits, security tokens, or authentication controls.</li>
            <li>Uploading malicious code, viruses, or Trojan payloads through resume file inputs.</li>
            <li>Reselling, sublicensing, or syndicating JobMerge candidate data to third parties.</li>
          </ul>
        </section>

        {/* Section 7 */}
        <section id="ip-rights" className="space-y-3 pt-4">
          <h2 className="text-xl font-bold text-gray-900 border-b border-gray-100 pb-2">
            7. Intellectual Property
          </h2>
          <p>
            <strong>Your Content:</strong> You retain full copyright and ownership of all resume files, portfolio links, and personal biographical details you upload.
          </p>
          <p>
            <strong>JobMerge IP:</strong> The JobMerge logos, designs, frontend code, UI layouts, deterministic scoring engines, and brand assets are the exclusive intellectual property of JobMerge Inc. and protected by copyright and trademark laws.
          </p>
        </section>

        {/* Section 8 */}
        <section id="liability" className="space-y-3 pt-4">
          <h2 className="text-xl font-bold text-gray-900 border-b border-gray-100 pb-2">
            8. Limitation of Liability
          </h2>
          <p className="text-xs sm:text-sm text-gray-600">
            To the maximum extent permitted by applicable law, in no event shall JobMerge Inc., its directors, employees, or partners be liable for any indirect, incidental, special, consequential, or punitive damages, including loss of profits, data, employment opportunities, or goodwill arising out of your access to or use of the platform.
          </p>
        </section>

        {/* Section 9 */}
        <section id="governing-law" className="space-y-3 pt-4">
          <h2 className="text-xl font-bold text-gray-900 border-b border-gray-100 pb-2">
            9. Governing Law & Dispute Resolution
          </h2>
          <p className="text-xs sm:text-sm text-gray-600">
            These Terms shall be governed by and construed in accordance with the laws of the jurisdiction in which JobMerge Inc. is incorporated, without regard to its conflict of law provisions. Any dispute shall be resolved through good-faith mutual consultation, or through binding arbitration.
          </p>
        </section>

        {/* Section 10 */}
        <section id="contact" className="space-y-3 pt-4">
          <h2 className="text-xl font-bold text-gray-900 border-b border-gray-100 pb-2">
            10. Contact Us
          </h2>
          <div className="p-4 bg-gray-50 border border-gray-200 rounded-xl space-y-1 text-xs">
            <p><strong>JobMerge Legal Team</strong></p>
            <p>Email: <a href="mailto:legal@jobmerge.ai" className="text-[#FF5400] hover:underline font-bold">legal@jobmerge.ai</a></p>
            <p>Support: <a href="mailto:support@jobmerge.ai" className="text-[#FF5400] hover:underline font-bold">support@jobmerge.ai</a></p>
          </div>
        </section>
      </div>
    </LegalLayout>
  );
}
