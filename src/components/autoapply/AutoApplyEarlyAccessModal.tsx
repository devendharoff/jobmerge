'use client';

import React, { useState, useEffect } from 'react';
import { 
  Sparkles, CheckCircle2, Clock, Download, ArrowRight, X, 
  ShieldCheck, Terminal, Laptop, HelpCircle, AlertCircle, FileText,
  ExternalLink, Copy, Check
} from 'lucide-react';
import { WaterButton } from '../ui/WaterButton';

interface AutoApplyEarlyAccessModalProps {
  isOpen: boolean;
  onClose: () => void;
  userEmail?: string;
  userName?: string;
  onAccessApproved?: () => void;
}

export default function AutoApplyEarlyAccessModal({
  isOpen,
  onClose,
  userEmail = '',
  userName = '',
  onAccessApproved
}: AutoApplyEarlyAccessModalProps) {
  const [name, setName] = useState(userName || '');
  const [email, setEmail] = useState(userEmail || '');
  const [targetRole, setTargetRole] = useState('Software Engineer');
  const [purpose, setPurpose] = useState('Automating job applications with tailored ATS resumes across LinkedIn and Indeed.');
  const [status, setStatus] = useState<'none' | 'pending' | 'approved' | 'rejected'>('none');
  const [isLoading, setIsLoading] = useState(false);
  const [copiedStep, setCopiedStep] = useState<string | null>(null);

  // Sync props when opening
  useEffect(() => {
    if (userName) setName(userName);
    if (userEmail) setEmail(userEmail);
  }, [userName, userEmail, isOpen]);

  // Check current user status on open
  useEffect(() => {
    if (!isOpen || !email) return;

    fetch(`/api/auto-apply/early-access?email=${encodeURIComponent(email)}`)
      .then(r => r.json())
      .then(data => {
        if (data.status) {
          setStatus(data.status);
          if (data.status === 'approved' && onAccessApproved) {
            onAccessApproved();
          }
        }
      })
      .catch(() => {});
  }, [isOpen, email, onAccessApproved]);

  const handleSubmitRequest = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes('@')) return;

    setIsLoading(true);
    try {
      const res = await fetch('/api/auto-apply/early-access', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'request',
          name,
          email,
          targetRole,
          purpose
        })
      });
      const data = await res.json();
      if (data.success) {
        setStatus(data.status || 'pending');
      }
    } catch (err) {
      console.warn('Could not submit early access request:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const copyToClipboard = (text: string, stepId: string) => {
    navigator.clipboard.writeText(text);
    setCopiedStep(stepId);
    setTimeout(() => setCopiedStep(null), 2000);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-900/60 backdrop-blur-sm animate-fadeIn">
      <div 
        role="dialog"
        aria-modal="true"
        className="bg-white rounded-3xl border border-slate-200/90 shadow-2xl p-5 sm:p-7 max-w-xl w-full max-h-[88vh] overflow-y-auto overscroll-contain space-y-5 sm:space-y-6 relative animate-scaleUp"
      >
        {/* Close Button with 44x44px touch target */}
        <WaterButton
          onClick={onClose}
          aria-label="Close dialog"
          className="absolute top-4 right-4 sm:top-5 sm:right-5 min-w-[44px] min-h-[44px] p-2.5 rounded-xl text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors cursor-pointer flex items-center justify-center"
        >
          <X className="w-5 h-5" />
        </WaterButton>

        {/* Modal Header */}
        <div className="flex items-start gap-3 sm:gap-4 pr-10">
          <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-gradient-to-tr from-indigo-600 to-indigo-500 text-white flex items-center justify-center shrink-0 shadow-md shadow-indigo-500/20">
            <Sparkles className="w-5 h-5 sm:w-6 sm:h-6" />
          </div>
          <div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-indigo-50 text-indigo-700 border border-indigo-200 mb-1">
              Private Beta • Limited Cohort
            </div>
            <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 font-display">
              Auto-Apply Early Access
            </h2>
            <p className="text-[11px] sm:text-xs text-slate-500 mt-0.5">
              Autonomous job submissions on LinkedIn &amp; Indeed via the JobMerge Chrome Extension.
            </p>
          </div>
        </div>

        {/* =================================================================== */}
        {/* CASE 1: APPROVED — SHOW EXTENSION DOWNLOAD & DEVELOPER MODE GUIDE   */}
        {/* =================================================================== */}
        {status === 'approved' ? (
          <div className="space-y-5 sm:space-y-6 animate-fadeIn">
            <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 space-y-1">
              <div className="flex items-center gap-2 text-xs font-black text-emerald-800">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Early Access Granted by Admin!</span>
              </div>
              <p className="text-[11px] text-emerald-700 leading-relaxed">
                You have been approved for the private Auto-Apply cohort. Download the extension ZIP below and follow the 5-step Developer Mode guide to install.
              </p>
            </div>

            {/* Download Button */}
            <a
              href="/jobmerge-extension.zip"
              download="jobmerge-extension.zip"
              className="w-full min-h-[48px] py-3.5 px-5 rounded-2xl bg-gradient-to-r from-indigo-600 to-indigo-700 hover:from-indigo-700 hover:to-indigo-800 text-white font-bold text-xs sm:text-sm shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer active:scale-98"
            >
              <Download className="w-4 h-4" />
              <span>Download Chrome Extension (.ZIP)</span>
            </a>

            {/* Detailed Unzip & Developer Mode Instructions */}
            <div className="space-y-3 pt-2 border-t border-slate-100">
              <h4 className="text-xs font-black uppercase tracking-wider text-slate-900 flex items-center gap-1.5">
                <Terminal className="w-3.5 h-3.5 text-indigo-600" />
                <span>How to Install in Chrome Developer Mode:</span>
              </h4>

              <ol className="space-y-2.5 sm:space-y-3 text-xs text-slate-700">
                <li className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-50 border border-slate-100">
                  <span className="w-5 h-5 rounded-full bg-indigo-100 text-indigo-700 font-black text-[11px] flex items-center justify-center shrink-0 mt-0.5">1</span>
                  <div className="space-y-0.5">
                    <strong>Extract / Unzip the File:</strong>
                    <p className="text-[11px] text-slate-500">Unzip <code>jobmerge-extension.zip</code> into a folder on your computer (e.g. <code>Downloads/jobmerge-extension</code>). Ensure <code>manifest.json</code> is inside.</p>
                  </div>
                </li>

                <li className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-50 border border-slate-100">
                  <span className="w-5 h-5 rounded-full bg-indigo-100 text-indigo-700 font-black text-[11px] flex items-center justify-center shrink-0 mt-0.5">2</span>
                  <div className="space-y-1 w-full">
                    <div className="flex items-center justify-between">
                      <strong>Open Extensions Page in Chrome:</strong>
                      <WaterButton
                        type="button"
                        onClick={() => copyToClipboard('chrome://extensions', 'step2')}
                        className="text-[10px] text-indigo-600 hover:underline flex items-center gap-1 cursor-pointer min-h-[36px] py-1 px-2"
                      >
                        {copiedStep === 'step2' ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3" />}
                        <span>{copiedStep === 'step2' ? 'Copied URL' : 'Copy URL'}</span>
                      </WaterButton>
                    </div>
                    <p className="text-[11px] text-slate-500">Open a new tab in Google Chrome, paste <code className="bg-white px-1.5 py-0.5 rounded border border-slate-200">chrome://extensions</code> in the address bar, and press Enter.</p>
                  </div>
                </li>

                <li className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-50 border border-slate-100">
                  <span className="w-5 h-5 rounded-full bg-indigo-100 text-indigo-700 font-black text-[11px] flex items-center justify-center shrink-0 mt-0.5">3</span>
                  <div className="space-y-0.5">
                    <strong>Toggle ON Developer Mode:</strong>
                    <p className="text-[11px] text-slate-500">In the top-right corner of Chrome's Extensions page, toggle the <strong>Developer mode</strong> switch to <strong>ON</strong>.</p>
                  </div>
                </li>

                <li className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-50 border border-slate-100">
                  <span className="w-5 h-5 rounded-full bg-indigo-100 text-indigo-700 font-black text-[11px] flex items-center justify-center shrink-0 mt-0.5">4</span>
                  <div className="space-y-0.5">
                    <strong>Click &ldquo;Load unpacked&rdquo;:</strong>
                    <p className="text-[11px] text-slate-500">In the top-left corner, click the <strong>Load unpacked</strong> button and select your unzipped extension directory.</p>
                  </div>
                </li>

                <li className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-50 border border-slate-100">
                  <span className="w-5 h-5 rounded-full bg-indigo-100 text-indigo-700 font-black text-[11px] flex items-center justify-center shrink-0 mt-0.5">5</span>
                  <div className="space-y-0.5">
                    <strong>Pin &amp; Run:</strong>
                    <p className="text-[11px] text-slate-500">Click the puzzle icon in Chrome's top toolbar, pin <strong>JobMerge Auto-Apply</strong>, and return to this page to start applying!</p>
                  </div>
                </li>
              </ol>
            </div>
          </div>
        ) : status === 'pending' ? (
          /* =================================================================== */
          /* CASE 2: PENDING REVIEW                                              */
          /* =================================================================== */
          <div className="space-y-4 animate-fadeIn">
            <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 space-y-2">
              <div className="flex items-center gap-2 text-xs font-black text-amber-900">
                <Clock className="w-4 h-4 text-amber-600 animate-pulse shrink-0" />
                <span>Request Submitted — In Admin Review</span>
              </div>
              <p className="text-[11px] text-amber-800 leading-relaxed">
                Thank you, <strong>{name}</strong>! Your early access application for <em>{targetRole}</em> has been submitted to the admin review queue.
              </p>
              <p className="text-[11px] text-amber-700 leading-relaxed">
                As soon as your request is approved by an admin, the Chrome Extension ZIP download and step-by-step developer instructions will unlock automatically right here.
              </p>
            </div>

            <WaterButton
              onClick={onClose}
              className="w-full min-h-[48px] py-3 px-5 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs transition-all cursor-pointer active:scale-98"
            >
              Got it, close
            </WaterButton>
          </div>
        ) : (
          /* =================================================================== */
          /* CASE 3: REQUEST FORM                                                */
          /* =================================================================== */
          <form onSubmit={handleSubmitRequest} className="space-y-4 animate-fadeIn">
            <div className="p-3 sm:p-3.5 rounded-2xl bg-slate-50 border border-slate-100 text-[11px] sm:text-xs text-slate-600 leading-relaxed">
              Auto-Apply is currently open to an invite-only limited cohort. Enter your details below to request access from the JobMerge team.
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700">Full Name</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Alex Johnson"
                className="w-full px-4 py-3 sm:py-2.5 text-base sm:text-xs rounded-xl bg-slate-50 border border-slate-200 focus:border-indigo-600 focus:ring-1 focus:ring-indigo-600 outline-none"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700">Email Address</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="e.g. alex@example.com"
                className="w-full px-4 py-3 sm:py-2.5 text-base sm:text-xs rounded-xl bg-slate-50 border border-slate-200 focus:border-indigo-600 focus:ring-1 focus:ring-indigo-600 outline-none"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700">Target Role(s)</label>
              <input
                type="text"
                required
                value={targetRole}
                onChange={(e) => setTargetRole(e.target.value)}
                placeholder="e.g. Senior Frontend Engineer, React/Next.js Developer"
                className="w-full px-4 py-3 sm:py-2.5 text-base sm:text-xs rounded-xl bg-slate-50 border border-slate-200 focus:border-indigo-600 focus:ring-1 focus:ring-indigo-600 outline-none"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700">Purpose / Application Goal</label>
              <textarea
                rows={3}
                required
                value={purpose}
                onChange={(e) => setPurpose(e.target.value)}
                placeholder="Tell us what jobs you are targeting and why you want to use the auto-apply extension..."
                className="w-full px-4 py-3 sm:py-2.5 text-base sm:text-xs rounded-xl bg-slate-50 border border-slate-200 focus:border-indigo-600 focus:ring-1 focus:ring-indigo-600 outline-none resize-none"
              />
            </div>

            <div className="pt-2">
              <WaterButton
                type="submit"
                disabled={isLoading}
                className="w-full min-h-[48px] py-3.5 px-5 rounded-2xl bg-gradient-to-r from-indigo-600 to-indigo-700 hover:from-indigo-700 hover:to-indigo-800 text-white font-bold text-xs sm:text-sm shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 active:scale-98"
              >
                <span>{isLoading ? 'Submitting Request...' : 'Submit Early Access Request'}</span>
                <ArrowRight className="w-4 h-4" />
              </WaterButton>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
