import React from 'react';
import type { Metadata } from 'next';
import LegalLayout from '@/components/legal/LegalLayout';
import { Lock, Cookie, ShieldCheck, Check, Settings2, HelpCircle } from 'lucide-react';
import { SITE_NAME, SITE_URL } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'Cookie Policy',
  description:
    'Understand how JobMerge uses essential session cookies, local storage, and privacy-preserving preferences to deliver your career tools.',
  alternates: {
    canonical: `${SITE_URL}/cookies`,
  },
  openGraph: {
    title: 'Cookie Policy | JobMerge',
    description:
      'Understand how JobMerge uses essential cookies and local storage to deliver your career tools.',
    url: `${SITE_URL}/cookies`,
    siteName: SITE_NAME,
    type: 'website',
  },
};

export default function CookiePolicyPage() {
  const toc = [
    { id: 'what-are-cookies', label: 'What Are Cookies?' },
    { id: 'essential', label: 'Essential System Cookies' },
    { id: 'functional', label: 'Functional & Preferences' },
    { id: 'analytics', label: 'Analytics & Performance' },
    { id: 'managing', label: 'How to Manage Your Cookies' },
    { id: 'contact', label: 'Questions & Inquiries' },
  ];

  return (
    <LegalLayout
      title="Cookie Policy"
      subtitle="We believe in full transparency about the data we store on your device. We use cookies and local storage exclusively to keep your session secure and remember your preferences."
      lastUpdated="November 17, 2026"
      badge="Cookies & Local Storage"
      toc={toc}
    >
      <div className="space-y-8 text-sm text-gray-700 leading-relaxed">
        {/* Intro */}
        <div className="p-4 sm:p-5 rounded-2xl bg-amber-50/70 border border-amber-200/80 flex items-start gap-4">
          <div className="w-10 h-10 rounded-xl bg-amber-600 text-white flex items-center justify-center shrink-0 font-bold">
            <Cookie className="w-5 h-5" />
          </div>
          <div>
            <h4 className="font-extrabold text-amber-950 text-base mb-1">Privacy-First Cookie Philosophy</h4>
            <p className="text-xs sm:text-sm text-amber-900 leading-relaxed">
              JobMerge does not use third-party behavioral advertising cookies or cross-site fingerprinting trackers. The cookies and tokens we use are strictly required to operate your authenticated account and preserve your workflow settings.
            </p>
          </div>
        </div>

        {/* Section 1 */}
        <section id="what-are-cookies" className="space-y-3 pt-2">
          <h2 className="text-xl font-bold text-gray-900 border-b border-gray-100 pb-2">
            1. What Are Cookies & Local Storage?
          </h2>
          <p>
            Cookies are small text files stored on your computer or mobile device by websites you visit. They are widely used to make websites work properly, improve user experience, and provide aggregated analytics.
          </p>
          <p>
            In addition to HTTP cookies, JobMerge utilizes standard browser <strong>localStorage</strong> to securely remember your unsaved resume drafts, custom filter criteria, and dark/light UI preference without repeatedly querying backend servers.
          </p>
        </section>

        {/* Section 2 */}
        <section id="essential" className="space-y-3 pt-4">
          <h2 className="text-xl font-bold text-gray-900 border-b border-gray-100 pb-2">
            2. Essential System Cookies (Always Active)
          </h2>
          <p>
            These cookies and session tokens are strictly necessary for the platform to function. Without them, secure authentication, page transitions, and payment checkouts cannot operate:
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border border-gray-200 rounded-xl overflow-hidden">
              <thead className="bg-gray-50 border-b border-gray-200 font-bold text-gray-800">
                <tr>
                  <th className="p-3">Name / Provider</th>
                  <th className="p-3">Purpose</th>
                  <th className="p-3">Expiration</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 text-gray-600">
                <tr>
                  <td className="p-3 font-mono font-semibold text-gray-900">__session, __client_uat</td>
                  <td className="p-3">Clerk authentication tokens maintaining encrypted session state</td>
                  <td className="p-3">Session / 1 Year</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono font-semibold text-gray-900">sb-access-token, sb-refresh-token</td>
                  <td className="p-3">Supabase client-side JWT for secure database row-level security</td>
                  <td className="p-3">Persistent (until logout)</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono font-semibold text-gray-900">rzp_checkout</td>
                  <td className="p-3">Razorpay gateway token for processing checkout transactions</td>
                  <td className="p-3">Duration of payment session</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* Section 3 */}
        <section id="functional" className="space-y-3 pt-4">
          <h2 className="text-xl font-bold text-gray-900 border-b border-gray-100 pb-2">
            3. Functional & Preference Cookies
          </h2>
          <p>
            These items enable enhanced functionality and personalization, such as remembering your selected job search filters, active tabs, and display density:
          </p>
          <ul className="list-disc pl-5 space-y-1 text-gray-600 text-xs sm:text-sm">
            <li><strong>jobmerge_active_filters:</strong> Stores your active search filters (e.g. Remote only, minimum salary, engineering tags).</li>
            <li><strong>jobmerge_saved_jobs:</strong> Caches your bookmarked jobs for offline access.</li>
            <li><strong>theme_mode:</strong> Stores your preferred theme (Light or Dark).</li>
          </ul>
        </section>

        {/* Section 4 */}
        <section id="analytics" className="space-y-3 pt-4">
          <h2 className="text-xl font-bold text-gray-900 border-b border-gray-100 pb-2">
            4. Analytics & Performance
          </h2>
          <p>
            We may use aggregate telemetry to measure application loading speeds, detect client-side exceptions, and identify broken links. All performance telemetry is completely anonymized and does not track individual user identity across external websites.
          </p>
        </section>

        {/* Section 5 */}
        <section id="managing" className="space-y-3 pt-4">
          <h2 className="text-xl font-bold text-gray-900 border-b border-gray-100 pb-2">
            5. How to Manage or Disable Cookies
          </h2>
          <p>
            You can modify your browser settings to refuse or delete cookies. However, please note that disabling essential cookies will prevent you from signing in or saving resume drafts.
          </p>
          <ul className="list-disc pl-5 space-y-1 text-gray-600 text-xs sm:text-sm">
            <li><a href="https://support.google.com/chrome/answer/95647" target="_blank" rel="noopener noreferrer" className="text-indigo-600 font-semibold hover:underline">Google Chrome Cookie Settings</a></li>
            <li><a href="https://support.mozilla.org/en-US/kb/enhanced-tracking-protection-firefox-desktop" target="_blank" rel="noopener noreferrer" className="text-indigo-600 font-semibold hover:underline">Mozilla Firefox Cookie Settings</a></li>
            <li><a href="https://support.apple.com/guide/safari/manage-cookies-sfri11471/mac" target="_blank" rel="noopener noreferrer" className="text-indigo-600 font-semibold hover:underline">Apple Safari Cookie Settings</a></li>
            <li><a href="https://support.microsoft.com/en-us/microsoft-edge/delete-cookies-in-microsoft-edge-63947406-40ac-c3b8-57b9-2a946a29ae09" target="_blank" rel="noopener noreferrer" className="text-indigo-600 font-semibold hover:underline">Microsoft Edge Cookie Settings</a></li>
          </ul>
        </section>

        {/* Section 6 */}
        <section id="contact" className="space-y-3 pt-4">
          <h2 className="text-xl font-bold text-gray-900 border-b border-gray-100 pb-2">
            6. Questions & Inquiries
          </h2>
          <div className="p-4 bg-gray-50 border border-gray-200 rounded-xl space-y-1 text-xs">
            <p><strong>JobMerge Data Privacy Team</strong></p>
            <p>Email: <a href="mailto:privacy@jobmerge.ai" className="text-indigo-600 hover:underline font-bold">privacy@jobmerge.ai</a></p>
            <p>Support: <a href="mailto:support@jobmerge.ai" className="text-indigo-600 hover:underline font-bold">support@jobmerge.ai</a></p>
          </div>
        </section>
      </div>
    </LegalLayout>
  );
}
