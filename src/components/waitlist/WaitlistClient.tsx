/* eslint-disable @next/next/no-img-element */
'use client';

import React, { useState, useEffect, useRef } from 'react';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import { GradientWave } from '@/components/ui/hero-02-utils/gradient-wave';
import { Button } from '@/components/ui/button';
import {
  ClaudeAI,
  Cursor,
  Github,
  GoogleWordmark as Google,
  Grok,
  OpenAI,
} from '@aliimam/logos';
import { Marquee } from '@/components/ui/hero-02-utils/marquee';

const features = [
  {
    name: '1-Click Auto Apply',
    designation: 'Chrome Extension',
    description: 'Autofills Greenhouse, Lever, Workday & Ashby with tailored answers.',
    logo: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&auto=format&fit=crop&q=80',
    icon: <OpenAI className="h-6 w-6 text-black" />,
  },
  {
    name: '50+ Job Boards Radar',
    designation: 'Unified Aggregator',
    description: 'Consolidated feed from LinkedIn, Indeed, Wellfound & YC with zero ghost jobs.',
    logo: 'https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?w=800&auto=format&fit=crop&q=80',
    icon: <Google className="h-6 w-6 text-black" />,
  },
  {
    name: 'ATS Resume Scorer',
    designation: 'Deterministic AI',
    description: 'Instant JD keyword matching, scoring, and bullet optimization.',
    logo: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&auto=format&fit=crop&q=80',
    icon: <ClaudeAI className="h-6 w-6 text-black" />,
  },
  {
    name: '50+ Portfolio Templates',
    designation: 'Instant Deploy',
    description: 'Curated developer and creator portfolios deployable in under 3 minutes.',
    logo: 'https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?w=800&auto=format&fit=crop&q=80',
    icon: <Github className="h-6 w-6 text-black" />,
  },
];

const platforms = features;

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
    <div className="min-h-screen relative text-foreground">
      <div className="overflow-hidden flex flex-col px-6 items-center justify-center">
        <GradientWave className="absolute inset-0 opacity-50 dark:opacity-10" />

        {/* Top bar with Logo and Website Email Contact */}
        <div className="flex w-full absolute z-20 top-4 px-4 sm:px-8 justify-between items-center">
          <div className="flex items-center gap-2.5">
            <img
              src="/jobmerge-icon.svg"
              alt="JobMerge Logo"
              height={40}
              width={40}
              className="h-10 w-auto object-contain"
            />
            <span className="font-extrabold text-xl tracking-tight hidden sm:inline">JobMerge</span>
          </div>
          <a
            href="mailto:support@jobmerge.ai"
            className="inline-block transition-transform active:scale-95"
            title="Contact our website team"
          >
            <Button className="rounded-full px-5 py-2 text-xs sm:text-sm font-semibold">
              support@jobmerge.ai
            </Button>
          </a>
        </div>

        {/* Central Hero 02 Box Structure */}
        <div className="z-10 mt-28 my-20 space-y-10 border shadow-2xl backdrop-blur-sm rounded-xl p-8 lg:p-20 mx-auto max-w-7xl flex flex-col bg-white/40 dark:bg-black/30 border-slate-200/60 dark:border-white/10">
          <div className="flex justify-center flex-col lg:flex-row items-center gap-6 lg:gap-10">
            <h1 className="text-3xl font-medium mix-blend-overlay md:text-5xl lg:text-8xl text-center tracking-tight">
              JobMerge 2.0
            </h1>
            <p className="max-w-md text-sm text-center lg:text-left text-slate-700 dark:text-slate-300">
              The all-in-one autonomous career platform. Aggregates 50+ job boards,
              auto-applies across ATS platforms with tailored answers, scores resumes against
              job descriptions, and launches ready-to-deploy portfolios.
            </p>
          </div>

          {/* Logos Row */}
          <div className="flex flex-col lg:flex-row items-center gap-10">
            <div className="flex justify-center flex-wrap -space-y-4 -space-x-6">
              <OpenAI
                className="bg-white border text-black shadow-2xl h-16 w-16 sm:h-20 sm:w-20 rounded-full p-4 sm:p-5"
                size={20}
                height={25}
              />
              <ClaudeAI
                className="bg-white border shadow-2xl h-16 w-16 sm:h-20 sm:w-20 rounded-full p-4 sm:p-5"
                size={20}
                height={24}
              />
              <Cursor
                className="bg-white hidden md:block h-16 w-16 sm:h-20 sm:w-20 text-black border shadow-2xl rounded-full p-4 sm:p-5"
                size={20}
                height={16}
              />
              <Github
                className="bg-white h-16 w-16 sm:h-20 sm:w-20 border text-black shadow-2xl rounded-full p-4 sm:p-5"
                size={20}
                height={20}
              />
              <Grok
                className="bg-white hidden md:block h-16 w-16 sm:h-20 sm:w-20 text-black border shadow-2xl rounded-full p-4 sm:p-5"
                size={20}
                height={30}
              />
              <Google
                className="bg-white h-16 w-16 sm:h-20 sm:w-20 border shadow-2xl rounded-full p-4 sm:p-5"
                size={20}
                height={30}
              />
            </div>
            <h1 className="text-3xl font-medium mix-blend-overlay md:text-5xl lg:text-8xl text-center tracking-tight">
              Core Features
            </h1>
          </div>

          {/* Waitlist Action Row */}
          <div className="flex flex-col lg:flex-row lg:items-end gap-10">
            <h1 className="underline font-medium text-3xl mix-blend-overlay md:text-5xl lg:text-8xl text-center">
              Join Waitlist
            </h1>

            <form
              onSubmit={handleJoinWaitlist}
              className="flex-1 w-full max-w-lg mx-auto lg:mx-0 flex flex-col sm:flex-row gap-3 items-center"
            >
              <input
                type="email"
                required
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full sm:flex-1 h-14 sm:h-20 px-6 rounded-full border border-slate-300 dark:border-white/20 bg-white/80 dark:bg-black/50 text-sm sm:text-base outline-none focus:ring-2 focus:ring-indigo-500 shadow-inner"
              />
              <Button
                type="submit"
                disabled={isSubmitting}
                className="w-full sm:w-auto px-8 sm:px-12 h-14 sm:h-20 rounded-full font-bold text-sm sm:text-base cursor-pointer shrink-0"
              >
                {isSubmitting ? 'Joining...' : 'Get Early Access'}
              </Button>
            </form>
          </div>

          {/* Feedback & Website Email context */}
          <div className="text-center pt-2 space-y-1">
            {statusMessage && (
              <p
                className={`text-sm font-semibold ${
                  isSuccess ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-600 dark:text-red-400'
                }`}
              >
                {statusMessage}
              </p>
            )}
            <p className="text-xs text-muted-foreground">
              Questions or enterprise inquiries? Contact us at{' '}
              <a
                href="mailto:support@jobmerge.ai"
                className="underline hover:text-indigo-600 transition-colors font-medium"
              >
                support@jobmerge.ai
              </a>
            </p>
          </div>
        </div>
      </div>

      {/* Bottom Marquee Row */}
      <div className="w-full z-10 relative flex flex-col items-center pb-20">
        <p className="text-center text-muted-foreground mb-10 text-lg z-10 relative px-4">
          Everything included in JobMerge 2.0 Early Access
        </p>
        <Marquee className="w-full">
          {features.map((tech, index) => (
            <div key={index} className="h-full">
              <div className="flex items-center gap-3 h-full overflow-visible border backdrop-blur-md rounded-xl mx-6 sm:mx-10 min-w-[240px] bg-white/50 dark:bg-black/30 border-slate-200/60 dark:border-white/10">
                <div className="absolute bg-white border-r -z-50 p-3 rounded-l-md -left-12.5 top-6">
                  {tech.icon}
                </div>
                <div className="flex flex-col px-4 py-3 flex-1">
                  <h3 className="font-semibold text-md">{tech.name}</h3>
                  <p className="text-sm text-muted-foreground">{tech.designation}</p>
                  <p className="text-xs text-muted-foreground mt-1">{tech.description}</p>
                </div>
                <img
                  src={tech.logo}
                  alt={tech.name}
                  className="h-full w-38 object-cover rounded-r-xl"
                />
              </div>
            </div>
          ))}
        </Marquee>
      </div>
    </div>
  );
}
