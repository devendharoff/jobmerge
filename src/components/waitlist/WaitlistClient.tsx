'use client';

import React, { useState, useEffect, useRef, useTransition } from 'react';
import Link from 'next/link';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import {
  Sparkles,
  ArrowRight,
  CheckCircle2,
  Share2,
  Copy,
  Check,
  Bot,
  Zap,
  Briefcase,
  ShieldCheck,
  TrendingUp,
  FileText,
  Globe,
  ChevronDown,
  Gift,
  Star,
  Users,
  Compass,
  Code2,
  Lock,
  Layers,
  Award,
  ExternalLink,
  MessageSquare
} from 'lucide-react';

const TARGET_ROLES = [
  'Software Engineer',
  'Full-Stack Developer',
  'Frontend Developer',
  'Backend / Systems',
  'AI / ML Engineer',
  'Product Manager',
  'UI/UX Designer',
  'DevOps / Cloud',
  'Data Scientist',
];

const EXPERIENCE_LEVELS = [
  { id: 'entry', label: '0 - 1 years', sub: 'Early Career' },
  { id: 'mid', label: '2 - 4 years', sub: 'Mid Level' },
  { id: 'senior', label: '5+ years', sub: 'Senior / Lead' },
];

const INTEREST_OPTIONS = [
  { id: 'auto-apply', label: 'Autonomous Auto-Apply Bot', icon: Bot },
  { id: 'job-radar', label: '50+ Job Board Unified Feed', icon: Globe },
  { id: 'ats-scanner', label: 'ATS Resume Scorer & Rewriter', icon: FileText },
  { id: 'portfolios', label: '1-Click Developer Portfolios', icon: Code2 },
  { id: 'salary-intel', label: 'Salary Benchmarks & Ghosting Radar', icon: TrendingUp },
];

const SNEAK_PEEK_FEATURES = [
  {
    icon: Bot,
    color: 'from-violet-500 to-indigo-600',
    title: 'Autonomous Auto-Apply 2.0',
    tag: 'Flagship Feature',
    desc: 'Our intelligent Chrome extension detects Greenhouse, Lever, Workday, Ashby, and 20+ ATS forms, tailoring answers to your actual resume in 1 click.',
    badge: '10x Faster',
  },
  {
    icon: Globe,
    color: 'from-blue-500 to-cyan-500',
    title: '50+ Job Board Unified Radar',
    tag: 'Zero Tab Fatigue',
    desc: 'Aggregates listings from LinkedIn, Indeed, Wellfound, YC, RemoteOK, and corporate career pages, deduplicated and filtered for real, non-ghost postings.',
    badge: 'Real-time Feed',
  },
  {
    icon: FileText,
    color: 'from-emerald-500 to-teal-500',
    title: 'Smart ATS Resume Optimizer',
    tag: 'Deterministic AI',
    desc: 'Target any job description and receive immediate keyword gap analysis, bullet rewrites, and an ATS pass score before you hit submit.',
    badge: '95%+ Pass Rate',
  },
  {
    icon: Code2,
    color: 'from-purple-500 to-pink-500',
    title: 'Curated 1-Click Portfolios',
    tag: '50+ Templates',
    desc: 'Launch a showcase developer, designer, or creator portfolio in under 3 minutes with pre-wired components and 1-click Vercel/Netlify deployment.',
    badge: 'Ready to Deploy',
  },
  {
    icon: TrendingUp,
    color: 'from-amber-500 to-orange-500',
    title: 'Salary & Ghosting Intelligence',
    tag: 'Community Insights',
    desc: 'Know the true verified compensation band and employer response velocity before investing your valuable time applying.',
    badge: 'Transparent Pay',
  },
  {
    icon: ShieldCheck,
    color: 'from-rose-500 to-red-500',
    title: 'Privacy-First & Anti-Spam Guard',
    tag: 'Zero Data Selling',
    desc: 'Your credentials, resumes, and career logs remain encrypted and fully under your control. No third-party ad brokers or recruiters spamming you.',
    badge: 'Encrypted',
  },
];

const REWARD_TIERS = [
  {
    tier: 'Bronze',
    referrals: '1 Invite',
    perk: 'Early Beta Access + 100 Free Auto-Apply Credits',
    color: 'border-amber-700/50 text-amber-300 bg-amber-950/20',
  },
  {
    tier: 'Silver',
    referrals: '3 Invites',
    perk: '3 Months JobMerge Pro ($45 value) + Skip 100 Spots',
    color: 'border-slate-400/50 text-slate-200 bg-slate-800/30',
  },
  {
    tier: 'Gold',
    referrals: '5 Invites',
    perk: '1 Year JobMerge Pro + Direct ATS Resume Review by Senior Tech Recruiters',
    color: 'border-yellow-500/50 text-yellow-300 bg-yellow-950/20',
  },
  {
    tier: 'Founder Club',
    referrals: '10 Invites',
    perk: 'Lifetime VIP Access + Private Founder Slack Channel & Feature Voting Rights',
    color: 'border-indigo-500/50 text-indigo-300 bg-indigo-950/30',
  },
];

const FAQS = [
  {
    q: 'What is JobMerge 2.0?',
    a: 'JobMerge 2.0 is the complete overhaul of our career operating system. It combines a real-time aggregator across 50+ job platforms, an autonomous 1-click auto-apply extension for ATS portals (Greenhouse, Lever, Workday, etc.), an ATS resume rewriter, and 50+ developer portfolio templates into a single high-efficiency workspace.',
  },
  {
    q: 'When will early access be granted to waitlist members?',
    a: 'We are rolling out beta invitations in prioritized batches starting this week. The higher your position on the waitlist, the faster you get access. You can boost your queue position by sharing your unique invite link with colleagues.',
  },
  {
    q: 'How does the Autonomous Auto-Apply Chrome Extension work?',
    a: 'Once installed, the JobMerge extension detects when you are on a supported job application page. With one click, it intelligently maps your verified resume details, generates custom answers tailored to the job description, and autofills the form for your review.',
  },
  {
    q: 'Is joining the waitlist completely free?',
    a: 'Yes, 100% free! Furthermore, early waitlist members receive complimentary JobMerge Pro credits and exclusive early-adopter badges upon public launch.',
  },
  {
    q: 'How does the referral system boost my spot?',
    a: 'Every time someone joins using your personal referral link, you automatically jump 25 spots ahead in the queue. Refer 3 or more candidates to unlock free JobMerge Pro subscription tiers.',
  },
  {
    q: 'How is my data protected?',
    a: 'We take privacy seriously. Your resume, personal contacts, and job search history are strictly encrypted. We do not sell user data to data brokers or third-party marketing companies.',
  },
];

const RECENT_JOINERS_TICKER = [
  { name: 'Sarah L.', role: 'Senior Full-Stack Dev', loc: 'San Francisco, CA', time: '1m ago' },
  { name: 'Rohan M.', role: 'AI/ML Engineer', loc: 'Bengaluru, IN', time: '3m ago' },
  { name: 'Elena K.', role: 'Product Designer', loc: 'Berlin, DE', time: '5m ago' },
  { name: 'Marcus T.', role: 'DevOps / Cloud Architect', loc: 'London, UK', time: '8m ago' },
  { name: 'David C.', role: 'Backend Go Engineer', loc: 'Austin, TX', time: '11m ago' },
  { name: 'Priya N.', role: 'Frontend React Engineer', loc: 'Toronto, CA', time: '14m ago' },
];

export default function WaitlistClient() {
  const lenisRef = useRef<Lenis | null>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  // Form states
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [selectedRole, setSelectedRole] = useState(TARGET_ROLES[0]);
  const [selectedExp, setSelectedExp] = useState(EXPERIENCE_LEVELS[1].id);
  const [selectedInterests, setSelectedInterests] = useState<string[]>([
    'Autonomous Auto-Apply Bot',
    '50+ Job Board Unified Feed',
  ]);
  const [referralCodeInput, setReferralCodeInput] = useState('');

  // UI status states
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successData, setSuccessData] = useState<{
    position: number;
    referralCode: string;
    totalCount: number;
    alreadyRegistered?: boolean;
  } | null>(null);
  const [copiedLink, setCopiedLink] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [liveCount, setLiveCount] = useState<number>(14842);

  // 1. Initialize Lenis Smooth Scroll per lenis-smooth-scroll skill
  useEffect(() => {
    const lenis = new Lenis({
      autoRaf: true,
      anchors: true,
      lerp: 0.08,
      smoothWheel: true,
      respectReducedMotion: true,
    });
    lenisRef.current = lenis;

    const unsubscribeScroll = lenis.on('scroll', (e: { progress: number }) => {
      setScrollProgress(Math.min(1, Math.max(0, e.progress || 0)));
    });

    return () => {
      unsubscribeScroll?.();
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Fetch initial aggregate count and check URL for referrer code
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const urlParams = new URLSearchParams(window.location.search);
      const refParam = urlParams.get('ref');
      if (refParam) {
        setReferralCodeInput(refParam.toUpperCase());
      }
    }

    fetch('/api/waitlist')
      .then((res) => res.json())
      .then((data) => {
        if (data.success && data.totalCount) {
          setLiveCount(data.totalCount);
        }
      })
      .catch(() => {});
  }, []);

  // Programmatic smooth scroll helper
  const scrollToTarget = (target: string) => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, {
        offset: -80,
        duration: 1.2,
      });
      return;
    }
    const element = document.querySelector(target);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  const toggleInterest = (label: string) => {
    setSelectedInterests((prev) =>
      prev.includes(label) ? prev.filter((i) => i !== label) : [...prev, label]
    );
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    if (!name.trim()) {
      setErrorMessage('Please enter your full name.');
      return;
    }
    if (!email.trim() || !email.includes('@')) {
      setErrorMessage('Please enter a valid email address.');
      return;
    }

    setIsSubmitting(true);
    try {
      const expObj = EXPERIENCE_LEVELS.find((e) => e.id === selectedExp);
      const res = await fetch('/api/waitlist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          role: selectedRole,
          experienceLevel: expObj?.label || 'Mid Level',
          interests: selectedInterests,
          referredBy: referralCodeInput.trim() || undefined,
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Failed to submit. Please try again.');
      }

      setSuccessData({
        position: data.position,
        referralCode: data.referralCode,
        totalCount: data.totalCount || liveCount + 1,
        alreadyRegistered: data.alreadyRegistered,
      });
      if (data.totalCount) {
        setLiveCount(data.totalCount);
      }

      // Smoothly scroll back to the success card
      scrollToTarget('#join-form');
    } catch (err: any) {
      setErrorMessage(err.message || 'Something went wrong. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const getShareableUrl = () => {
    if (typeof window === 'undefined') return 'https://jobmerge.in/waitlist';
    const baseUrl = `${window.location.origin}/waitlist`;
    return successData ? `${baseUrl}?ref=${successData.referralCode}` : baseUrl;
  };

  const handleCopyLink = () => {
    const url = getShareableUrl();
    navigator.clipboard.writeText(url);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2500);
  };

  return (
    <div className="min-h-screen bg-[#07090e] text-slate-100 selection:bg-indigo-500 selection:text-white font-sans relative overflow-x-hidden">
      {/* Scroll Progress Bar driven by Lenis */}
      <div
        className="fixed top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-indigo-500 via-purple-500 to-cyan-400 z-50 transition-transform origin-left duration-75"
        style={{ transform: `scaleX(${scrollProgress})` }}
      />

      {/* Ambient Radial Glow Gradients */}
      <div className="pointer-events-none absolute top-[-10%] left-1/2 -translate-x-1/2 w-[1000px] h-[550px] bg-gradient-to-b from-indigo-600/20 via-purple-600/10 to-transparent blur-[140px] rounded-full" />
      <div className="pointer-events-none absolute top-[35%] right-[-10%] w-[600px] h-[600px] bg-cyan-600/10 blur-[130px] rounded-full" />
      <div className="pointer-events-none absolute top-[65%] left-[-10%] w-[600px] h-[600px] bg-violet-600/10 blur-[130px] rounded-full" />

      {/* Floating Glass Navigation */}
      <header className="sticky top-0 z-40 backdrop-blur-xl bg-[#07090e]/75 border-b border-white/[0.06] transition-all">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 sm:h-20 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-700 flex items-center justify-center shadow-lg shadow-indigo-600/25 group-hover:scale-105 transition-transform">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <div className="flex flex-col">
              <span className="font-extrabold text-lg sm:text-xl tracking-tight text-white font-display">
                JobMerge <span className="text-indigo-400 font-mono text-xs px-1.5 py-0.5 rounded-full bg-indigo-500/10 border border-indigo-500/30 ml-1">2.0</span>
              </span>
              <span className="text-[10px] text-slate-400 tracking-wider font-mono uppercase">Early Access Portal</span>
            </div>
          </Link>

          {/* Desktop Nav Anchors */}
          <nav className="hidden md:flex items-center gap-6 text-xs sm:text-[13px] font-medium text-slate-300">
            <button
              onClick={() => scrollToTarget('#features')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              What&apos;s New
            </button>
            <button
              onClick={() => scrollToTarget('#perks')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              VIP Rewards
            </button>
            <button
              onClick={() => scrollToTarget('#comparison')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Why JobMerge 2.0
            </button>
            <button
              onClick={() => scrollToTarget('#faq')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              FAQ
            </button>
          </nav>

          <div className="flex items-center gap-3">
            <button
              onClick={() => scrollToTarget('#join-form')}
              className="inline-flex items-center gap-2 px-4 sm:px-5 py-2 sm:py-2.5 bg-gradient-to-r from-indigo-500 to-violet-600 hover:from-indigo-400 hover:to-violet-500 text-white font-semibold text-xs sm:text-sm rounded-xl shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40 active:scale-95 transition-all cursor-pointer"
            >
              <span>Join Waitlist</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </header>

      {/* Live Activity Marquee Ticker */}
      <div className="w-full bg-white/[0.02] border-b border-white/[0.04] py-2 px-4 overflow-hidden">
        <div className="max-w-6xl mx-auto flex items-center justify-between gap-4 text-xs">
          <div className="flex items-center gap-2 text-indigo-400 font-mono font-medium shrink-0">
            <span className="inline-block w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>LIVE WAITLIST ACTIVITY:</span>
          </div>
          <div className="flex items-center gap-8 text-slate-400 font-medium overflow-x-auto no-scrollbar py-0.5">
            {RECENT_JOINERS_TICKER.map((item, idx) => (
              <div key={idx} className="flex items-center gap-2 shrink-0">
                <span className="text-slate-200 font-semibold">{item.name}</span>
                <span className="text-slate-500">({item.role})</span>
                <span className="text-slate-600">·</span>
                <span className="text-indigo-300/80">{item.loc}</span>
                <span className="text-[10px] text-slate-500 bg-white/[0.05] px-1.5 py-0.2 rounded font-mono">{item.time}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <section className="relative pt-16 sm:pt-24 pb-16 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          {/* Tagline Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-300 text-xs sm:text-[13px] font-medium backdrop-blur-md shadow-inner">
            <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
            <span>Exclusive Beta Waitlist · Cohort 1 Opening Soon</span>
            <span className="w-1.5 h-1.5 rounded-full bg-indigo-400" />
            <span className="text-slate-400">Limited to 15,000 Founders & Builders</span>
          </div>

          {/* High-Impact Headline */}
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white font-display leading-[1.1]">
            Stop Applying Manually.{' '}
            <span className="block mt-1 bg-gradient-to-r from-indigo-400 via-purple-300 to-cyan-300 bg-clip-text text-transparent">
              Let Autonomous AI Land Your Next Role.
            </span>
          </h1>

          {/* Subtext */}
          <p className="max-w-2xl mx-auto text-base sm:text-lg text-slate-300 leading-relaxed font-normal">
            JobMerge 2.0 unifies <span className="text-white font-semibold">50+ job platforms</span>, an autonomous ATS auto-apply bot, AI resume rewrites, and 1-click portfolio deployments so you can skip the repetitive application grind.
          </p>

          {/* Live Counter & Social Proof */}
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4 text-xs sm:text-sm text-slate-300 font-medium">
            <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/[0.04] border border-white/[0.08] backdrop-blur-md">
              <div className="flex -space-x-2">
                <div className="w-6 h-6 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 flex items-center justify-center text-[10px] font-bold text-white border border-[#07090e]">AK</div>
                <div className="w-6 h-6 rounded-full bg-gradient-to-tr from-cyan-500 to-blue-500 flex items-center justify-center text-[10px] font-bold text-white border border-[#07090e]">ML</div>
                <div className="w-6 h-6 rounded-full bg-gradient-to-tr from-pink-500 to-rose-500 flex items-center justify-center text-[10px] font-bold text-white border border-[#07090e]">JD</div>
                <div className="w-6 h-6 rounded-full bg-gradient-to-tr from-emerald-500 to-teal-500 flex items-center justify-center text-[10px] font-bold text-white border border-[#07090e]">TS</div>
              </div>
              <span>
                <strong className="text-white font-bold">{liveCount.toLocaleString()}+</strong> candidates already registered
              </span>
            </div>

            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 font-mono text-xs">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Priority Spots Filling Rapidly</span>
            </div>
          </div>

          {/* Quick Action Scroll Trigger */}
          <div className="pt-4 flex items-center justify-center gap-4">
            <button
              onClick={() => scrollToTarget('#join-form')}
              className="inline-flex items-center gap-2.5 px-6 sm:px-8 py-3.5 sm:py-4 bg-gradient-to-r from-indigo-500 via-indigo-600 to-violet-600 hover:from-indigo-400 hover:to-violet-500 text-white font-bold text-sm sm:text-base rounded-2xl shadow-xl shadow-indigo-500/30 hover:shadow-indigo-500/50 hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer"
            >
              <span>Claim Your Priority Spot</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => scrollToTarget('#features')}
              className="inline-flex items-center gap-2 px-5 sm:px-6 py-3.5 sm:py-4 bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.1] text-slate-200 font-semibold text-sm sm:text-base rounded-2xl backdrop-blur-md transition-all cursor-pointer"
            >
              <span>Explore Features</span>
              <ChevronDown className="w-4 h-4 text-slate-400" />
            </button>
          </div>
        </div>
      </section>

      {/* Main Waitlist Interactive Form Card Section */}
      <section id="join-form" className="py-12 px-4 sm:px-6 relative">
        <div className="max-w-2xl mx-auto">
          <div className="relative rounded-3xl p-6 sm:p-10 backdrop-blur-2xl bg-white/[0.03] border border-white/[0.1] shadow-2xl shadow-black/80 overflow-hidden">
            {/* Ambient card top border glow */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-cyan-400" />

            {successData ? (
              /* Success State Card */
              <div className="text-center space-y-6 py-4 animate-fade-in">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-emerald-500 to-teal-400 flex items-center justify-center text-white mx-auto shadow-xl shadow-emerald-500/25">
                  <Check className="w-8 h-8 stroke-[3]" />
                </div>

                <div className="space-y-2">
                  <span className="text-xs font-mono font-semibold tracking-wider text-emerald-400 uppercase bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20">
                    {successData.alreadyRegistered ? 'Entry Found' : 'Spot Successfully Reserved!'}
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-white font-display">
                    You&apos;re <span className="text-indigo-400 font-mono">#{successData.position.toLocaleString()}</span> in line
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 max-w-md mx-auto">
                    We&apos;ve reserved your priority spot in Cohort 1. You will receive an invitation email as soon as beta access unlocks.
                  </p>
                </div>

                {/* Referral Booster Box */}
                <div className="rounded-2xl p-5 bg-gradient-to-b from-indigo-950/40 to-white/[0.02] border border-indigo-500/30 text-left space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-indigo-300 font-bold text-sm">
                      <Gift className="w-4 h-4 text-indigo-400" />
                      <span>Want to skip the line?</span>
                    </div>
                    <span className="text-[11px] font-mono text-indigo-400 bg-indigo-500/10 px-2 py-0.5 rounded border border-indigo-500/20">
                      Jump 25 spots per friend
                    </span>
                  </div>

                  <p className="text-xs text-slate-300 leading-relaxed">
                    Share your unique referral link with fellow developers and job seekers. Each person who signs up boosts your spot and unlocks free Pro credits!
                  </p>

                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      readOnly
                      value={getShareableUrl()}
                      className="flex-1 bg-black/40 border border-white/[0.1] rounded-xl px-3.5 py-2.5 text-xs text-slate-200 font-mono select-all focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={handleCopyLink}
                      className="px-4 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer shrink-0"
                    >
                      {copiedLink ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copiedLink ? 'Copied!' : 'Copy Link'}</span>
                    </button>
                  </div>

                  {/* Share shortcuts */}
                  <div className="flex items-center gap-2 pt-1 text-xs">
                    <span className="text-slate-400 text-[11px]">Quick share:</span>
                    <a
                      href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(
                        `Just joined the @jobmerge 2.0 waitlist for autonomous AI job search and auto-apply! Claim your spot here:`
                      )}&url=${encodeURIComponent(getShareableUrl())}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-2.5 py-1 rounded-lg bg-white/[0.05] hover:bg-white/[0.1] text-slate-300 text-[11px] font-medium transition-colors"
                    >
                      Share on X / Twitter
                    </a>
                    <a
                      href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(getShareableUrl())}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-2.5 py-1 rounded-lg bg-white/[0.05] hover:bg-white/[0.1] text-slate-300 text-[11px] font-medium transition-colors"
                    >
                      Share on LinkedIn
                    </a>
                    <a
                      href={`https://wa.me/?text=${encodeURIComponent(`Check out JobMerge 2.0 waitlist: ${getShareableUrl()}`)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-2.5 py-1 rounded-lg bg-white/[0.05] hover:bg-white/[0.1] text-slate-300 text-[11px] font-medium transition-colors"
                    >
                      WhatsApp
                    </a>
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      setSuccessData(null);
                      setName('');
                      setEmail('');
                    }}
                    className="text-xs text-slate-400 hover:text-white underline transition-colors cursor-pointer"
                  >
                    Register another email address
                  </button>
                </div>
              </div>
            ) : (
              /* Waitlist Input Form */
              <form onSubmit={handleFormSubmit} className="space-y-6">
                <div className="text-center space-y-2 pb-2">
                  <span className="text-[11px] font-mono tracking-wider uppercase text-indigo-400 bg-indigo-500/10 px-2.5 py-1 rounded-full border border-indigo-500/20">
                    Cohort 1 Registration
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-display">
                    Secure Your VIP Beta Invitation
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-300 max-w-md mx-auto">
                    Fill out your profile below to get placed in the priority onboarding queue.
                  </p>
                </div>

                {errorMessage && (
                  <div className="p-3.5 rounded-xl bg-red-950/40 border border-red-500/40 text-red-300 text-xs flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-red-400 shrink-0" />
                    <span>{errorMessage}</span>
                  </div>
                )}

                {/* Name & Email */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-slate-300">Full Name</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Alex Morgan"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full bg-black/40 border border-white/[0.1] focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 transition-all outline-none"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-slate-300">Email Address</label>
                    <input
                      type="email"
                      required
                      placeholder="alex@company.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-black/40 border border-white/[0.1] focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 transition-all outline-none"
                    />
                  </div>
                </div>

                {/* Target Role Selector */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-semibold text-slate-300">Target Role / Specialty</label>
                    <span className="text-[11px] text-slate-500 font-mono">Select your primary target</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {TARGET_ROLES.map((role) => (
                      <button
                        type="button"
                        key={role}
                        onClick={() => setSelectedRole(role)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                          selectedRole === role
                            ? 'bg-indigo-600 text-white font-semibold shadow-md shadow-indigo-600/30'
                            : 'bg-white/[0.04] text-slate-300 hover:bg-white/[0.08] border border-white/[0.06]'
                        }`}
                      >
                        {role}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Experience Level */}
                <div className="space-y-2">
                  <label className="text-xs font-semibold text-slate-300">Years of Experience</label>
                  <div className="grid grid-cols-3 gap-2 sm:gap-3">
                    {EXPERIENCE_LEVELS.map((exp) => (
                      <button
                        type="button"
                        key={exp.id}
                        onClick={() => setSelectedExp(exp.id)}
                        className={`p-3 rounded-xl text-left border transition-all cursor-pointer ${
                          selectedExp === exp.id
                            ? 'bg-indigo-600/20 border-indigo-500 text-white'
                            : 'bg-white/[0.02] border-white/[0.06] text-slate-400 hover:border-white/[0.12]'
                        }`}
                      >
                        <div className="text-xs font-bold text-slate-200">{exp.label}</div>
                        <div className="text-[10px] text-slate-400 font-mono mt-0.5">{exp.sub}</div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Primary Interests */}
                <div className="space-y-2">
                  <label className="text-xs font-semibold text-slate-300">
                    What features are you most excited to try first?
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {INTEREST_OPTIONS.map((item) => {
                      const Icon = item.icon;
                      const isSelected = selectedInterests.includes(item.label);
                      return (
                        <button
                          type="button"
                          key={item.id}
                          onClick={() => toggleInterest(item.label)}
                          className={`flex items-center gap-2.5 p-2.5 rounded-xl text-left text-xs transition-all cursor-pointer border ${
                            isSelected
                              ? 'bg-indigo-500/15 border-indigo-500/50 text-indigo-200 font-semibold'
                              : 'bg-white/[0.02] border-white/[0.06] text-slate-400 hover:text-slate-200 hover:border-white/[0.12]'
                          }`}
                        >
                          <div
                            className={`w-6 h-6 rounded-lg flex items-center justify-center shrink-0 ${
                              isSelected ? 'bg-indigo-500 text-white' : 'bg-white/[0.05] text-slate-400'
                            }`}
                          >
                            <Icon className="w-3.5 h-3.5" />
                          </div>
                          <span className="truncate">{item.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Referral Code (Optional) */}
                <div className="space-y-1.5 pt-1">
                  <label className="text-xs font-semibold text-slate-300 flex items-center justify-between">
                    <span>Referral Code (Optional)</span>
                    <span className="text-[11px] text-indigo-400 font-mono">Unlock +25 spot boost</span>
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. RO-492B"
                    value={referralCodeInput}
                    onChange={(e) => setReferralCodeInput(e.target.value.toUpperCase())}
                    className="w-full bg-black/40 border border-white/[0.1] focus:border-indigo-500 rounded-xl px-4 py-2.5 text-xs text-white placeholder-slate-500 font-mono uppercase transition-all outline-none"
                  />
                </div>

                {/* Submit CTA */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 px-6 bg-gradient-to-r from-indigo-500 via-indigo-600 to-violet-600 hover:from-indigo-400 hover:to-violet-500 text-white font-bold text-sm sm:text-base rounded-2xl shadow-xl shadow-indigo-600/30 hover:shadow-indigo-600/50 active:scale-[0.99] disabled:opacity-50 disabled:cursor-not-allowed transition-all cursor-pointer flex items-center justify-center gap-2"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      <span>Securing Your Spot...</span>
                    </>
                  ) : (
                    <>
                      <span>Join JobMerge 2.0 VIP Waitlist</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>

                <p className="text-[11px] text-center text-slate-500">
                  By joining, you agree to receive beta testing updates and product milestones. No spam, ever. Unsubscribe anytime.
                </p>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Feature Showcase Grid Section */}
      <section id="features" className="py-20 px-4 sm:px-6 relative">
        <div className="max-w-6xl mx-auto space-y-14">
          <div className="text-center space-y-3 max-w-2xl mx-auto">
            <span className="text-xs font-mono uppercase text-indigo-400 tracking-wider bg-indigo-500/10 px-3 py-1 rounded-full border border-indigo-500/20">
              Next-Gen Career OS
            </span>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-white font-display">
              What&apos;s Coming in JobMerge 2.0
            </h2>
            <p className="text-sm sm:text-base text-slate-300">
              Engineered from the ground up for developers, designers, and tech professionals who want to eliminate tedious job search friction.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SNEAK_PEEK_FEATURES.map((feat, idx) => {
              const Icon = feat.icon;
              return (
                <div
                  key={idx}
                  className="rounded-3xl p-7 bg-white/[0.02] hover:bg-white/[0.04] border border-white/[0.08] hover:border-indigo-500/40 transition-all duration-300 space-y-4 group relative overflow-hidden flex flex-col justify-between"
                >
                  {/* Subtle hover gradient indicator */}
                  <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/5 group-hover:bg-indigo-500/15 blur-2xl rounded-full transition-all" />

                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div
                        className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${feat.color} flex items-center justify-center text-white shadow-lg`}
                      >
                        <Icon className="w-6 h-6" />
                      </div>
                      <span className="text-[11px] font-mono text-indigo-300 bg-indigo-500/10 border border-indigo-500/20 px-2.5 py-1 rounded-full">
                        {feat.badge}
                      </span>
                    </div>

                    <div className="space-y-1">
                      <span className="text-[11px] font-mono text-slate-400 uppercase tracking-wider">
                        {feat.tag}
                      </span>
                      <h3 className="text-xl font-bold text-white font-display group-hover:text-indigo-300 transition-colors">
                        {feat.title}
                      </h3>
                    </div>

                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-normal">
                      {feat.desc}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-white/[0.05] flex items-center justify-between text-xs font-mono text-slate-400">
                    <span>Beta Included</span>
                    <span className="text-indigo-400 group-hover:translate-x-1 transition-transform">→</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* VIP Referral Rewards Ladder Section */}
      <section id="perks" className="py-20 px-4 sm:px-6 relative bg-white/[0.01] border-y border-white/[0.04]">
        <div className="max-w-5xl mx-auto space-y-12">
          <div className="text-center space-y-3 max-w-2xl mx-auto">
            <span className="text-xs font-mono uppercase text-amber-400 tracking-wider bg-amber-500/10 px-3 py-1 rounded-full border border-amber-500/20">
              VIP Tier Perks
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-display">
              Refer Colleagues, Unlock Lifetime Superpowers
            </h2>
            <p className="text-xs sm:text-sm text-slate-300">
              Every friend who joins using your link advances you up the queue and unlocks premium perks for when JobMerge 2.0 launches.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {REWARD_TIERS.map((tier, idx) => (
              <div
                key={idx}
                className={`rounded-2xl p-6 border ${tier.color} backdrop-blur-md flex flex-col justify-between space-y-4`}
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono font-bold uppercase">{tier.tier}</span>
                    <Award className="w-4 h-4 opacity-80" />
                  </div>
                  <div className="text-xl font-black text-white font-display">{tier.referrals}</div>
                </div>
                <p className="text-xs text-slate-200 leading-relaxed font-medium">
                  {tier.perk}
                </p>
              </div>
            ))}
          </div>

          <div className="text-center pt-2">
            <button
              onClick={() => scrollToTarget('#join-form')}
              className="inline-flex items-center gap-2 text-xs sm:text-sm text-indigo-400 hover:text-indigo-300 font-semibold transition-colors cursor-pointer"
            >
              <span>Get your referral link by joining the waitlist above</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Comparison Grid: Traditional vs JobMerge 2.0 */}
      <section id="comparison" className="py-20 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto space-y-10">
          <div className="text-center space-y-3">
            <span className="text-xs font-mono uppercase text-indigo-400 tracking-wider bg-indigo-500/10 px-3 py-1 rounded-full border border-indigo-500/20">
              The Reality Check
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-display">
              The Old Way vs. JobMerge 2.0
            </h2>
          </div>

          <div className="rounded-3xl border border-white/[0.08] bg-white/[0.02] overflow-hidden">
            <div className="grid grid-cols-2 bg-white/[0.03] border-b border-white/[0.08] p-4 text-xs sm:text-sm font-bold font-mono">
              <div className="text-slate-400">Manual Job Search Grind</div>
              <div className="text-indigo-400 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                <span>JobMerge 2.0 Autopilot</span>
              </div>
            </div>

            <div className="divide-y divide-white/[0.05] text-xs sm:text-sm">
              <div className="grid grid-cols-2 p-4">
                <div className="text-slate-400 pr-4">Open 30 browser tabs across LinkedIn, Indeed, and Dice every morning.</div>
                <div className="text-slate-100 font-medium pl-4">1 unified dashboard indexing 50+ platforms with ghost-job filters.</div>
              </div>
              <div className="grid grid-cols-2 p-4">
                <div className="text-slate-400 pr-4">Spend 25 minutes manually filling repetitive Workday/Greenhouse fields.</div>
                <div className="text-slate-100 font-medium pl-4">1-click autonomous autofill with answers generated from your real credentials.</div>
              </div>
              <div className="grid grid-cols-2 p-4">
                <div className="text-slate-400 pr-4">Sending the same generic PDF into ATS black holes without keyword checks.</div>
                <div className="text-slate-100 font-medium pl-4">Instant keyword alignment score and AI bullet revisions tailored to the role.</div>
              </div>
              <div className="grid grid-cols-2 p-4">
                <div className="text-slate-400 pr-4">Weeks spent designing and debugging a portfolio website from scratch.</div>
                <div className="text-slate-100 font-medium pl-4">50+ production-ready developer templates deployable in 3 minutes.</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Frequently Asked Questions */}
      <section id="faq" className="py-20 px-4 sm:px-6 bg-white/[0.01]">
        <div className="max-w-3xl mx-auto space-y-10">
          <div className="text-center space-y-3">
            <span className="text-xs font-mono uppercase text-indigo-400 tracking-wider bg-indigo-500/10 px-3 py-1 rounded-full border border-indigo-500/20">
              Clear Answers
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-display">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-3" data-lenis-prevent>
            {FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={idx}
                  className="rounded-2xl border border-white/[0.07] bg-white/[0.02] overflow-hidden transition-colors"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full p-5 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-white/[0.02]"
                  >
                    <span className="text-sm sm:text-base font-bold text-white font-display">
                      {faq.q}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-slate-400 shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-indigo-400' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-slate-300 leading-relaxed font-normal border-t border-white/[0.03]">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Final Call to Action */}
      <section className="py-20 px-4 sm:px-6 relative overflow-hidden">
        <div className="max-w-4xl mx-auto rounded-3xl p-8 sm:p-14 bg-gradient-to-b from-indigo-950/60 to-purple-950/30 border border-indigo-500/30 text-center space-y-6 relative">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/20 border border-indigo-400/30 text-indigo-300 text-xs font-mono">
            <span>Cohort 1 Limited to 15,000 Seats</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold text-white font-display tracking-tight">
            Ready to Supercharge Your Job Search?
          </h2>

          <p className="max-w-xl mx-auto text-sm sm:text-base text-slate-300">
            Join thousands of smart software engineers, creators, and professionals stepping into the future of autonomous career growth.
          </p>

          <div className="pt-2">
            <button
              onClick={() => scrollToTarget('#join-form')}
              className="inline-flex items-center gap-2.5 px-8 py-4 bg-white text-slate-950 hover:bg-slate-100 font-extrabold text-sm sm:text-base rounded-2xl shadow-2xl hover:scale-105 active:scale-95 transition-all cursor-pointer"
            >
              <span>Join the Waitlist Now</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 sm:px-6 border-t border-white/[0.06] text-xs text-slate-500">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="w-7 h-7 rounded-lg bg-indigo-600 flex items-center justify-center text-white">
              <Sparkles className="w-3.5 h-3.5" />
            </div>
            <span className="text-slate-300 font-bold font-display">JobMerge</span>
            <span className="text-slate-600">·</span>
            <span>© {new Date().getFullYear()} JobMerge Inc. All rights reserved.</span>
          </div>

          <div className="flex items-center gap-6">
            <Link href="/" className="hover:text-slate-300 transition-colors">
              Home
            </Link>
            <Link href="/privacy" className="hover:text-slate-300 transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-slate-300 transition-colors">
              Terms of Service
            </Link>
            <button
              onClick={() => {
                if (lenisRef.current) {
                  lenisRef.current.scrollTo(0, { duration: 1.5 });
                } else {
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }
              }}
              className="hover:text-slate-300 transition-colors cursor-pointer"
            >
              Back to Top ↑
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
