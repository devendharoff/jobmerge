import React from 'react';
import type { Metadata } from 'next';
import LegalLayout from '@/components/legal/LegalLayout';
import { RefreshCw, CheckCircle2, CreditCard, Clock, AlertCircle, HelpCircle } from 'lucide-react';
import { SITE_NAME, SITE_URL } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'Refund & Cancellation Policy',
  description:
    'Understand the JobMerge 7-day money-back satisfaction guarantee, subscription cancellation terms, and Razorpay payment refund process.',
  alternates: {
    canonical: `${SITE_URL}/refund-policy`,
  },
  openGraph: {
    title: 'Refund & Cancellation Policy | JobMerge',
    description:
      'Understand the JobMerge 7-day satisfaction guarantee, subscription cancellation terms, and refund process.',
    url: `${SITE_URL}/refund-policy`,
    siteName: SITE_NAME,
    type: 'website',
  },
};

export default function RefundPolicyPage() {
  const toc = [
    { id: 'guarantee', label: '7-Day Money-Back Guarantee' },
    { id: 'cancellation', label: 'How to Cancel a Subscription' },
    { id: 'processing', label: 'Refund Processing & Timelines' },
    { id: 'eligibility', label: 'Eligibility & Non-Refundable Items' },
    { id: 'chargebacks', label: 'Billing Disputes & Inquiries' },
    { id: 'contact', label: 'Billing Support Desk' },
  ];

  return (
    <LegalLayout
      title="Refund & Cancellation Policy"
      subtitle="We want you to be 100% confident in your JobMerge experience. Here is our straightforward, transparent policy regarding cancellations and refunds."
      lastUpdated="November 17, 2026"
      badge="Customer Protection & Billing Transparency"
      toc={toc}
    >
      <div className="space-y-8 text-sm text-gray-700 leading-relaxed">
        {/* Money-Back Guarantee Badge */}
        <div className="p-4 sm:p-5 rounded-2xl bg-emerald-50/80 border border-emerald-200/80 flex items-start gap-4">
          <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0 font-bold">
            <RefreshCw className="w-5 h-5" />
          </div>
          <div>
            <h4 className="font-extrabold text-emerald-950 text-base mb-1">7-Day Risk-Free Satisfaction Guarantee</h4>
            <p className="text-xs sm:text-sm text-emerald-900 leading-relaxed">
              If you subscribe to JobMerge Pro or Premium and find that our AI resume tools or job aggregations do not meet your expectations, simply reach out to us within <strong>7 days</strong> of your initial purchase for a full, hassle-free refund.
            </p>
          </div>
        </div>

        {/* Section 1 */}
        <section id="guarantee" className="space-y-3 pt-2">
          <h2 className="text-xl font-bold text-gray-900 border-b border-gray-100 pb-2">
            1. 7-Day Money-Back Guarantee
          </h2>
          <p>
            JobMerge offers a 7-day money-back guarantee on all new first-time subscription purchases. If for any reason our platform has not provided the value you anticipated:
          </p>
          <ul className="list-disc pl-5 space-y-1.5 text-gray-600 text-xs sm:text-sm">
            <li>Submit a request via our Contact form or email <a href="mailto:support@jobmerge.ai" className="text-indigo-600 font-bold underline">support@jobmerge.ai</a> within 7 calendar days of your payment date.</li>
            <li>Include your registered email address and the payment transaction reference provided by Razorpay / Stripe.</li>
            <li>Our billing team will review and process your refund within 24 to 48 hours without friction.</li>
          </ul>
        </section>

        {/* Section 2 */}
        <section id="cancellation" className="space-y-3 pt-4">
          <h2 className="text-xl font-bold text-gray-900 border-b border-gray-100 pb-2">
            2. How to Cancel Your Subscription
          </h2>
          <p>
            You can cancel your subscription at any time without having to call or speak to a representative. We provide two easy methods:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
            <div className="p-4 bg-gray-50 border border-gray-200/80 rounded-xl space-y-2">
              <span className="font-bold text-gray-900 text-sm block">Option A: Self-Serve In-App</span>
              <p className="text-xs text-gray-600 leading-relaxed">
                Log into JobMerge, click on your profile avatar in the upper right, open <strong>Account & Billing</strong>, and select <strong>"Cancel Subscription"</strong>.
              </p>
            </div>
            <div className="p-4 bg-gray-50 border border-gray-200/80 rounded-xl space-y-2">
              <span className="font-bold text-gray-900 text-sm block">Option B: Email Support</span>
              <p className="text-xs text-gray-600 leading-relaxed">
                Send an email from your registered account to <a href="mailto:billing@jobmerge.ai" className="text-indigo-600 font-bold">billing@jobmerge.ai</a> with the subject line <em>"Cancel Subscription"</em>.
              </p>
            </div>
          </div>
          <p className="text-xs text-gray-500 pt-1">
            * Note: When you cancel a recurring plan, your premium features remain active until the end of your current paid billing period. You will never be billed again unless you reactivate.
          </p>
        </section>

        {/* Section 3 */}
        <section id="processing" className="space-y-3 pt-4">
          <h2 className="text-xl font-bold text-gray-900 border-b border-gray-100 pb-2">
            3. Refund Processing & Timelines
          </h2>
          <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-2">
            <div className="flex items-center gap-2 font-bold text-slate-800 text-xs sm:text-sm">
              <Clock className="w-4 h-4 text-indigo-600" />
              <span>Standard Banking Timelines: 5 to 7 Business Days</span>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              Once JobMerge initiates your refund through Razorpay or Stripe, the funds are credited back directly to the original payment instrument (Credit Card, Debit Card, UPI, or Net Banking) used during purchase.
            </p>
          </div>
          <ul className="list-disc pl-5 space-y-1 text-gray-600 text-xs sm:text-sm">
            <li><strong>UPI & Net Banking:</strong> Typically reflected within 2 to 4 business days.</li>
            <li><strong>Credit & Debit Cards:</strong> Typically reflected within 5 to 7 business days depending on your bank's settlement cycle.</li>
          </ul>
        </section>

        {/* Section 4 */}
        <section id="eligibility" className="space-y-3 pt-4">
          <h2 className="text-xl font-bold text-gray-900 border-b border-gray-100 pb-2">
            4. Eligibility & Non-Refundable Items
          </h2>
          <p>
            To prevent fraud and maintain fair access for all job seekers, the following scenarios are exempt from standard automatic refunds:
          </p>
          <ul className="list-disc pl-5 space-y-1.5 text-gray-600 text-xs sm:text-sm">
            <li>Requests submitted after the 7-day money-back guarantee window has elapsed.</li>
            <li>One-off consumed bulk credit packs where more than 80% of credits have already been utilized.</li>
            <li>Accounts terminated due to violations of our Terms of Service (e.g. API abuse, malicious scraping, or fraudulent credentials).</li>
          </ul>
        </section>

        {/* Section 5 */}
        <section id="chargebacks" className="space-y-3 pt-4">
          <h2 className="text-xl font-bold text-gray-900 border-b border-gray-100 pb-2">
            5. Billing Disputes & Inquiries
          </h2>
          <p>
            If you notice any unexpected charges or billing discrepancies on your bank statement, please contact us at <a href="mailto:billing@jobmerge.ai" className="text-indigo-600 font-bold underline">billing@jobmerge.ai</a> before initiating a formal bank chargeback. Our support team can resolve genuine billing misunderstandings within a few hours.
          </p>
        </section>

        {/* Section 6 */}
        <section id="contact" className="space-y-3 pt-4">
          <h2 className="text-xl font-bold text-gray-900 border-b border-gray-100 pb-2">
            6. Billing Support Desk
          </h2>
          <div className="p-4 bg-gray-50 border border-gray-200 rounded-xl space-y-1 text-xs">
            <p><strong>JobMerge Billing Department</strong></p>
            <p>Direct Inquiries: <a href="mailto:billing@jobmerge.ai" className="text-indigo-600 hover:underline font-bold">billing@jobmerge.ai</a></p>
            <p>Customer Support: <a href="mailto:support@jobmerge.ai" className="text-indigo-600 hover:underline font-bold">support@jobmerge.ai</a></p>
            <p>Response SLA: Under 24 hours</p>
          </div>
        </section>
      </div>
    </LegalLayout>
  );
}
