'use client';

import React, { useState, useEffect, useRef } from 'react';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import DoodleCrewFooter from '@/src/components/ui/doodle-crew-footer';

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
    <div className="min-h-screen bg-[#F8F7FF] flex flex-col justify-center selection:bg-[#5538F5]/10 selection:text-[#5538F5]">
      {/* Main Waitlist Experience using the JobMerge Doodle Crew Design */}
      <main className="flex-1 flex flex-col justify-center">
        <DoodleCrewFooter
          showTop={false}
          showBar={false}
          brand=""
          blurb=""
          wordmark="JOBMERGE"
          tagline="Craft your resume, ship your portfolio, and land your next role."
          preset="jobmerge"
          palette={{ background: '#F8F7FF', ink: '#111827', accent: '#5538F5' }}
          className="bg-transparent"
          columns={[]}
          doodles={[]}
          doodleCount={0}
          copyright=""
          legal={[]}
          socials={[]}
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

            {/* Links rearranged in the middle of the screen */}
            <div className="flex items-center justify-center gap-6 pt-3 text-xs font-semibold text-[#111827]/70">
              <a
                href="https://github.com/devendharoff"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#5538F5] transition-colors"
              >
                GitHub
              </a>
              <span className="text-[#111827]/25">•</span>
              <a
                href="https://www.linkedin.com/in/devender-goud-033875338/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#5538F5] transition-colors"
              >
                LinkedIn
              </a>
              <span className="text-[#111827]/25">•</span>
              <a
                href="https://www.instagram.com/devendharoff/?hl=en"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#5538F5] transition-colors"
              >
                Instagram
              </a>
            </div>
          </div>
        </DoodleCrewFooter>
      </main>
    </div>
  );
}
