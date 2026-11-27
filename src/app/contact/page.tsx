'use client';

import React, { useState } from 'react';
import LegalLayout from '@/components/legal/LegalLayout';
import { 
  Mail, 
  MessageSquare, 
  HelpCircle, 
  ShieldCheck, 
  CheckCircle2, 
  Send, 
  Clock, 
  ChevronDown, 
  AlertCircle,
  Building2,
  FileQuestion
} from 'lucide-react';
import { WaterButton } from '../../components/ui/WaterButton';

export default function ContactSupportPage() {
  const [category, setCategory] = useState<'general' | 'billing' | 'security' | 'employer'>('general');
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate instantaneous secure ticket dispatch
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
    }, 700);
  };

  const faqs = [
    {
      q: 'How does the AI Resume Scanner evaluate my resume?',
      a: 'Our deterministic scoring engine scans your resume against real-world ATS parser criteria (Workday, Greenhouse, Lever), analyzing skill keyword density, typography hierarchies, layout parseability, and quantifiable metrics.',
    },
    {
      q: 'How do I cancel my Pro subscription or request a refund?',
      a: 'You can cancel anytime directly under your Account Settings or email billing@jobmerge.ai. We offer a full 7-day money-back satisfaction guarantee on initial purchases.',
    },
    {
      q: 'Does JobMerge share my resume or personal details with third-party advertisers?',
      a: 'No. We enforce strict GDPR and CCPA policies. Your candidate profile and resumes are strictly confidential and never sold to third-party ad brokers.',
    },
    {
      q: 'How often are aggregated jobs refreshed?',
      a: 'Our scraping and indexing pipelines scan major hiring boards every 15 minutes to guarantee that expired positions are pruned and newly opened roles are surfaced in real time.',
    },
  ];

  return (
    <LegalLayout
      title="Contact Support & Help Desk"
      subtitle="Have questions, need help with your account, or want to report an issue? Our engineering and support team is here to assist you."
      lastUpdated="November 17, 2026"
      badge="Customer Help Center & Inquiries"
    >
      <div className="space-y-10">
        {/* Support Highlights */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="p-4 rounded-xl bg-indigo-50/60 border border-indigo-100 space-y-1 text-center sm:text-left">
            <div className="w-8 h-8 rounded-lg bg-indigo-600 text-white flex items-center justify-center mx-auto sm:mx-0 font-bold mb-2">
              <Clock className="w-4 h-4" />
            </div>
            <h4 className="font-bold text-gray-900 text-xs">Fast Response SLA</h4>
            <p className="text-xs text-gray-600">Tickets responded to in under 24 business hours.</p>
          </div>

          <div className="p-4 rounded-xl bg-emerald-50/60 border border-emerald-100 space-y-1 text-center sm:text-left">
            <div className="w-8 h-8 rounded-lg bg-emerald-600 text-white flex items-center justify-center mx-auto sm:mx-0 font-bold mb-2">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <h4 className="font-bold text-gray-900 text-xs">Security Verified</h4>
            <p className="text-xs text-gray-600">All submissions are TLS encrypted and spam-filtered.</p>
          </div>

          <div className="p-4 rounded-xl bg-purple-50/60 border border-purple-100 space-y-1 text-center sm:text-left">
            <div className="w-8 h-8 rounded-lg bg-purple-600 text-white flex items-center justify-center mx-auto sm:mx-0 font-bold mb-2">
              <Mail className="w-4 h-4" />
            </div>
            <h4 className="font-bold text-gray-900 text-xs">Direct Email Desk</h4>
            <p className="text-xs text-gray-600">support@jobmerge.ai / billing@jobmerge.ai</p>
          </div>
        </div>

        {/* Contact Form Section */}
        <div className="bg-gray-50/70 border border-gray-200/80 rounded-2xl p-6 sm:p-8">
          <h2 className="text-xl font-bold text-gray-900 mb-1">Submit a Support Request</h2>
          <p className="text-xs sm:text-sm text-gray-600 mb-6">
            Fill in your details below and our team will get back to you shortly.
          </p>

          {submitted ? (
            <div className="p-8 text-center space-y-3 bg-white rounded-xl border border-emerald-200">
              <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-gray-900">Support Ticket Received!</h3>
              <p className="text-xs sm:text-sm text-gray-600 max-w-md mx-auto">
                Thank you for reaching out. We have logged your request under ticket reference <strong>#JM-{Math.floor(100000 + Math.random() * 900000)}</strong>. A support engineer will reply to <strong>{email}</strong> within 24 hours.
              </p>
              <WaterButton
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setMessage('');
                  setSubject('');
                }}
                className="mt-4 px-5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold text-xs cursor-pointer transition-colors"
              >
                Submit Another Request
              </WaterButton>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4 text-xs sm:text-sm">
              <div className="space-y-1.5">
                <label className="font-bold text-gray-700 uppercase text-[10px] tracking-wider">
                  Inquiry Category
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {[
                    { id: 'general', label: 'General Help' },
                    { id: 'billing', label: 'Billing & Refunds' },
                    { id: 'security', label: 'Security & Bug' },
                    { id: 'employer', label: 'For Employers' },
                  ].map((cat) => (
                    <WaterButton
                      key={cat.id}
                      type="button"
                      onClick={() => setCategory(cat.id as any)}
                      className={`p-2.5 rounded-xl border font-bold text-xs text-center transition-all cursor-pointer ${
                        category === cat.id
                          ? 'bg-indigo-600 text-white border-indigo-600 shadow-sm'
                          : 'bg-white text-gray-700 border-gray-200 hover:bg-gray-100'
                      }`}
                    >
                      {cat.label}
                    </WaterButton>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="font-bold text-gray-700 uppercase text-[10px] tracking-wider">
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Alex Morgan"
                    className="w-full p-2.5 sm:p-3 bg-white border border-gray-200 rounded-xl font-semibold focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-bold text-gray-700 uppercase text-[10px] tracking-wider">
                    Email Address
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="alex@example.com"
                    className="w-full p-2.5 sm:p-3 bg-white border border-gray-200 rounded-xl font-semibold focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="font-bold text-gray-700 uppercase text-[10px] tracking-wider">
                  Subject
                </label>
                <input
                  type="text"
                  required
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="How can we assist you today?"
                  className="w-full p-2.5 sm:p-3 bg-white border border-gray-200 rounded-xl font-semibold focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="font-bold text-gray-700 uppercase text-[10px] tracking-wider">
                  Message Description
                </label>
                <textarea
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Please provide details, relevant links, or screenshots if applicable..."
                  className="w-full p-2.5 sm:p-3 bg-white border border-gray-200 rounded-xl font-semibold focus:ring-2 focus:ring-indigo-500 focus:outline-none resize-none"
                />
              </div>

              <div className="pt-2 flex justify-end">
                <WaterButton
                  type="submit"
                  disabled={isSubmitting}
                  className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-75 text-white rounded-xl font-bold text-xs sm:text-sm flex items-center gap-2 cursor-pointer transition-all shadow-md shadow-indigo-600/10"
                >
                  {isSubmitting ? (
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : (
                    <>
                      <span>Send Support Ticket</span>
                      <Send className="w-4 h-4" />
                    </>
                  )}
                </WaterButton>
              </div>
            </form>
          )}
        </div>

        {/* FAQ Accordion */}
        <div className="space-y-4 pt-4">
          <h2 className="text-xl font-bold text-gray-900 border-b border-gray-100 pb-2">
            Frequently Asked Questions
          </h2>
          <div className="space-y-2">
            {faqs.map((faq, idx) => (
              <div
                key={idx}
                className="border border-gray-200/80 rounded-xl bg-white overflow-hidden transition-all"
              >
                <WaterButton
                  type="button"
                  onClick={() => setActiveFaq(activeFaq === idx ? null : idx)}
                  className="w-full p-4 text-left font-bold text-xs sm:text-sm text-gray-800 flex justify-between items-center hover:bg-gray-50/50 cursor-pointer"
                >
                  <span>{faq.q}</span>
                  <ChevronDown
                    className={`w-4 h-4 text-gray-400 transition-transform ${
                      activeFaq === idx ? 'rotate-180 text-indigo-600' : ''
                    }`}
                  />
                </WaterButton>
                {activeFaq === idx && (
                  <div className="p-4 pt-0 text-xs sm:text-sm text-gray-600 leading-relaxed border-t border-gray-50 bg-gray-50/30">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </LegalLayout>
  );
}
