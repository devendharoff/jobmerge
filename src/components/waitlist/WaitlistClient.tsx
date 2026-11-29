'use client';

import React, { useState, useEffect, useRef } from 'react';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import DoodleCrewFooter from '@/components/ui/doodle-crew-footer';

export default function WaitlistClient() {
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [isSuccess, setIsSuccess] = useState(false);
  const [position, setPosition] = useState<number | null>(null);
  const [referralCode, setReferralCode] = useState<string | null>(null);
  const lenisRef = useRef<Lenis | null>(null);

  // Initialize Lenis smooth scroll
  useEffect(() => {
    const lenis = new Lenis({
      autoRaf: true,
      anchors: true,
      lerp: 0.08,
      smoothWheel: true,
      respectReducedMotion: true,
    });
    lenisRef.current = lenis;

    return () => {
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const handleJoinWaitlist = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes('@')) {
      setStatusMessage('Please enter a valid email address.');
      setIsSuccess(false);
      return;
    }

    setIsSubmitting(true);
    setStatusMessage(null);

    try {
      const res = await fetch('/api/waitlist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: email.trim(),
          name: name.trim() || email.split('@')[0],
          role: 'Technology Professional',
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Failed to join waitlist. Please try again.');
      }

      setIsSuccess(true);
      setPosition(data.position);
      setReferralCode(data.referralCode);
      setStatusMessage(
        data.alreadyRegistered
          ? `You're already on the waitlist at spot #${data.position.toLocaleString()}!`
          : `You're on the waitlist! Reserved spot #${data.position.toLocaleString()}.`
      );
    } catch (err: any) {
      setIsSuccess(false);
      setStatusMessage(err.message || 'Something went wrong. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8F7FF] flex flex-col justify-between selection:bg-[#5538F5]/10 selection:text-[#5538F5]">
      {/* Top Navbar */}
      <header className="w-full max-w-7xl mx-auto px-6 py-6 flex items-center justify-between z-20">
        <a href="/" className="flex items-center gap-2.5 group">
          <img
            src="/jobmerge-icon.svg"
            alt="JobMerge Logo"
            height={36}
            width={36}
            className="h-9 w-auto object-contain group-hover:scale-105 transition-transform"
          />
          <span className="font-extrabold text-xl text-[#111827] tracking-tight">JobMerge</span>
        </a>

        <a
          href="mailto:support@jobmerge.ai"
          className="text-xs sm:text-sm font-semibold text-[#111827] hover:text-[#5538F5] px-4 py-2 rounded-full border-2 border-[#111827] shadow-[0_2px_0_#111827] hover:shadow-[0_4px_0_#111827] hover:-translate-y-0.5 active:translate-y-0.5 transition-all bg-white"
        >
          support@jobmerge.ai
        </a>
      </header>

      {/* Main Waitlist Experience using the JobMerge Doodle Crew Design */}
      <main className="flex-1 flex flex-col justify-center">
        <DoodleCrewFooter
          wordmark="JOBMERGE"
          brand="JobMerge"
          blurb="Join the exclusive JobMerge 2.0 waitlist. 50+ job boards, 1-click auto-apply, and ATS resume scoring."
          tagline="Craft your resume, ship your portfolio, and land your next role."
          preset="jobmerge"
          palette={{ background: '#F8F7FF', ink: '#111827', accent: '#5538F5' }}
          className="bg-transparent"
          columns={[
            {
              title: 'Features',
              links: [
                { label: '50+ Job Boards', href: '/job-search' },
                { label: '1-Click Auto Apply', href: '/auto-apply' },
                { label: 'ATS Resume Scorer', href: '/resume' },
                { label: 'Portfolio Studio', href: '/portfolios' },
              ],
            },
            {
              title: 'Support',
              links: [
                { label: 'support@jobmerge.ai', href: 'mailto:support@jobmerge.ai' },
                { label: 'Privacy Policy', href: '/privacy' },
                { label: 'Terms of Service', href: '/terms' },
              ],
            },
          ]}
          copyright="© 2026 JobMerge Inc. All rights reserved."
          legal={[
            { label: 'Privacy', href: '/privacy' },
            { label: 'Terms', href: '/terms' },
            { label: 'Cookies', href: '/cookies' },
          ]}
          socials={[
            { label: 'GitHub', href: 'https://github.com' },
            { label: 'LinkedIn', href: 'https://linkedin.com' },
            { label: 'Twitter / X', href: 'https://x.com' },
          ]}
          backToTop={false}
        >
          {/* Email input form replacing 'Explore portfolios or start free' */}
          <div className="w-full flex flex-col items-center gap-3">
            <form onSubmit={handleJoinWaitlist} className="dcf-custom-action">
              <input
                type="email"
                required
                placeholder="Enter your email for early access..."
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="dcf-input"
              />
              <button
                type="submit"
                disabled={isSubmitting}
                className="dcf-btn is-solid"
              >
                <svg viewBox="-16 -16 32 32" width="18" height="18" aria-hidden="true">
                  <path d="M-8 6 C-10 1 -4 -5 0 -12 C4 -5 10 1 8 6 C5 10 -5 10 -8 6 Z" fill="currentColor" />
                </svg>
                <span>{isSubmitting ? 'Joining...' : 'Get Early Access'}</span>
              </button>
            </form>

            {statusMessage && (
              <p
                className={`text-xs sm:text-sm font-semibold tracking-tight transition-all ${
                  isSuccess ? 'text-emerald-700' : 'text-rose-600'
                }`}
              >
                {statusMessage}
              </p>
            )}

            <p className="text-xs text-[#111827]/60 font-medium pt-1">
              Questions or enterprise inquiries? Contact{' '}
              <a href="mailto:support@jobmerge.ai" className="underline hover:text-[#5538F5] font-semibold">
                support@jobmerge.ai
              </a>
            </p>
          </div>
        </DoodleCrewFooter>
      </main>
    </div>
  );
}
