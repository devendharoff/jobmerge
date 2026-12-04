import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import { 
  Sun, Search, MapPin, SlidersHorizontal, ArrowRight, Check, 
  Briefcase, Bolt, Users, ShieldCheck, Heart, Sparkles, 
  TrendingUp, Bookmark, MessageSquare, ArrowUpRight, Mail, Send, Globe, ChevronDown, Bell,
  FileText, Cpu, BarChart3, Layers, Bot, CheckCircle2, DollarSign, Activity, FileSpreadsheet, Play, Lock, Laptop, Building2, Menu, X, Key, ExternalLink, ShieldAlert, Compass, Eye, Filter,
  LayoutDashboard, Home as HomeIcon
} from 'lucide-react';
import { ActiveScreen, Job } from '../types';
import { sanitizeInput, sanitizeUrl, isValidEmail, checkRateLimit } from '../utils/security';
import { PortfoliosShowcaseSection } from './portfolios/PortfoliosShowcaseSection';
import { GORESUME_TEMPLATES_CATALOG, GoResumeTemplate } from '../data/goresumeTemplates';
import SupportChatWidget from './SupportChatWidget';
import { WaterButton } from './ui/WaterButton';
import UniversalFooter from './layout/UniversalFooter';
import { ColdEmailCrowdHero } from './ui/cold-email-crowd-hero';
import RadialCardCarousel from './ui/radial-card-carousel';

interface LandingPageProps {
  onNavigate: (screen: ActiveScreen, tab?: string) => void;
  onSearch: (query: string, location: string) => void;
  jobs: Job[];
  onSelectJob: (job: Job) => void;
  isSignedIn?: boolean;
  onAdminLogin?: () => void;
  onAuthRequired?: (targetJob?: Job | null, subtitle?: string) => void;
}

export default function LandingPage({ onNavigate, onSearch, jobs = [], onSelectJob, isSignedIn, onAdminLogin, onAuthRequired }: LandingPageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [locationQuery, setLocationQuery] = useState('');
  const [emailInput, setEmailInput] = useState('');
  const [isSubscribing, setIsSubscribing] = useState(false);
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);
  const [newsletterError, setNewsletterError] = useState<string | null>(null);
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);

  // Security & Compliance Modal States
  const [activeModal, setActiveModal] = useState<'privacy' | 'terms' | 'cookies' | 'contact' | 'employers' | 'security' | null>(null);
  const [contactSubject, setContactSubject] = useState('');
  const [contactMessage, setContactMessage] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactSuccess, setContactSuccess] = useState(false);
  const [contactError, setContactError] = useState<string | null>(null);

  // Cookie Settings Preferences
  const [cookiePrefs, setCookiePrefs] = useState({
    essential: true,
    analytics: true,
    functional: true,
    marketing: false
  });
  const [cookieSaved, setCookieSaved] = useState(false);
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const lenis = new Lenis({
      autoRaf: true,
      anchors: true,
      lerp: 0.1,
      smoothWheel: true,
      respectReducedMotion: true,
    });
    lenisRef.current = lenis;

    return () => {
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (activeModal) {
      lenisRef.current?.stop();
    } else {
      lenisRef.current?.start();
    }
  }, [activeModal]);

  const scrollToTarget = (target: string | number) => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, {
        offset: typeof target === 'string' ? -72 : 0,
        duration: 1.1,
      });
      return;
    }
    if (typeof target === 'number') {
      window.scrollTo({ top: target, behavior: 'smooth' });
      return;
    }
    const selector = target.startsWith('#') ? target.slice(1) : target;
    document.getElementById(selector)?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleFeatureClick = (sectionId?: string, targetScreen: ActiveScreen = 'Dashboard') => {
    if (sectionId) {
      const el = document.getElementById(sectionId);
      if (el) {
        scrollToTarget(`#${sectionId}`);
        return;
      }
    }
    if (!isSignedIn && targetScreen === 'Dashboard') {
      if (onAuthRequired) {
        onAuthRequired(null, "Sign in or create a free account to access the candidate dashboard and AI career tools.");
      } else {
        onNavigate('SignIn');
      }
      return;
    }
    onNavigate(targetScreen);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const sanitizedSearch = sanitizeInput(searchQuery).trim();
    const sanitizedLoc = sanitizeInput(locationQuery).trim();

    if (isSignedIn) {
      onSearch(sanitizedSearch, sanitizedLoc);
      onNavigate('Dashboard');
    } else if (onAuthRequired) {
      onAuthRequired(null, "Sign in or create your free account to access AI job search and career tools.");
    } else {
      onNavigate('SignUp');
    }
  };

  const handleNewsletterSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    setNewsletterError(null);
    const cleanEmail = sanitizeInput(emailInput);
    if (!isValidEmail(cleanEmail)) {
      setNewsletterError('Please enter a valid email address.');
      return;
    }
    const rateCheck = checkRateLimit('newsletter_sub', 3, 60000);
    if (!rateCheck.allowed) {
      setNewsletterError(`Rate limit reached. Please wait ${rateCheck.remainingSeconds}s before trying again.`);
      return;
    }
    setIsSubscribing(true);
    setTimeout(() => {
      setIsSubscribing(false);
      setNewsletterSubscribed(true);
      setEmailInput('');
    }, 600);
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setContactError(null);
    const cleanEmail = sanitizeInput(contactEmail);
    const cleanSubject = sanitizeInput(contactSubject);
    const cleanMessage = sanitizeInput(contactMessage);

    if (!isValidEmail(cleanEmail)) {
      setContactError('Please provide a valid email address.');
      return;
    }
    if (!cleanSubject || !cleanMessage) {
      setContactError('Subject and message content cannot be empty.');
      return;
    }

    const rateCheck = checkRateLimit('contact_support', 2, 60000);
    if (!rateCheck.allowed) {
      setContactError(`Too many requests. Please wait ${rateCheck.remainingSeconds}s before retrying.`);
      return;
    }

    setContactSuccess(true);
    setContactSubject('');
    setContactMessage('');
    setContactEmail('');
    setTimeout(() => {
      setContactSuccess(false);
      setActiveModal(null);
    }, 2500);
  };

  return (
    <div className="min-h-screen bg-[#f8f9fa] text-gray-900 font-sans selection:bg-[#4f46e5]/10 selection:text-[#4f46e5] bg-grid-pattern animate-fade-in">
      {/* Crowd Hero & Navbar */}
      <ColdEmailCrowdHero
        brand="JobMerge"
        isSignedIn={isSignedIn}
        onLogoClick={() => onNavigate('Landing')}
        onHomeClick={() => scrollToTarget(0)}
        onResumeClick={() => scrollToTarget('#resume-templates-showcase')}
        onCareerPathsClick={() => onNavigate('CareerPaths')}
        onPortfoliosClick={() => onNavigate('Portfolios')}
        onPricingClick={() => handleFeatureClick('pricing-section')}
        onSignInClick={() => onNavigate('SignIn')}
        onSignUpClick={() => onNavigate('SignUp')}
        onDashboardClick={() => onNavigate('Dashboard')}
        onPrimaryCtaClick={() => {
          try {
            sessionStorage.setItem('jobmerge_open_onboarding', 'true');
          } catch (_) {}
          if (isSignedIn) {
            onNavigate('Dashboard', 'JobStudio');
          } else if (onAuthRequired) {
            onAuthRequired(null, "Sign in to build your ATS-friendly job-ready resume with AI.");
          } else {
            onNavigate('SignUp');
          }
        }}
        onSecondaryCtaClick={() => scrollToTarget('#resume-templates-showcase')}
      />



      {/* Trusted By Section */}
      <section id="top-companies" className="py-12 bg-white border-y border-gray-100 overflow-hidden">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-6">Trusted by job seekers from</p>
          
          {/* Infinite Marquee Wrapper */}
          <div className="relative w-full overflow-hidden py-3">
            {/* Fade overlays on borders for modern blend */}
            <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none"></div>
            <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none"></div>
            
            <div className="animate-marquee flex items-center gap-14 whitespace-nowrap hover:[animation-play-state:paused] cursor-pointer">
              {Array(3).fill([
                { name: 'Google', domain: 'google.com' },
                { name: 'Microsoft', domain: 'microsoft.com' },
                { name: 'Apple', domain: 'apple.com' },
                { name: 'Amazon', domain: 'amazon.com' },
                { name: 'Adobe', domain: 'adobe.com' },
                { name: 'Meta', domain: 'meta.com' },
                { name: 'Oracle', domain: 'oracle.com' },
                { name: 'IBM', domain: 'ibm.com' },
                { name: 'Salesforce', domain: 'salesforce.com' },
                { name: 'Nvidia', domain: 'nvidia.com' },
                { name: 'SAP', domain: 'sap.com' },
                { name: 'PayPal', domain: 'paypal.com' },
                { name: 'Cisco', domain: 'cisco.com' }
              ]).flat().map((logo, idx) => (
                <div key={idx} className="flex items-center gap-2.5 hover:scale-105 transition-all duration-300 shrink-0 px-2">
                  <img 
                    alt={logo.name} 
                    className="h-7 w-7 md:h-8 md:w-8 object-contain rounded-md" 
                    src={`https://www.google.com/s2/favicons?sz=128&domain=${logo.domain}`} 
                    loading="lazy"
                  />
                  <span className="font-display font-black text-sm md:text-base text-gray-800 tracking-tight">{logo.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ATS & Professional Resume Templates Showcase — 2-Column Split */}
      <section id="resume-templates-showcase" className="py-20 lg:py-24 bg-white border-b border-gray-100 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Column: Details & Conversion */}
            <div className="lg:col-span-5 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-50/90 border border-indigo-200/80 text-[#4f46e5] text-[11px] font-bold uppercase tracking-[0.14em]">
                <Sparkles className="w-3.5 h-3.5 text-[#4f46e5]" />
                <span>ATS-Safe &amp; Recruiter-Certified</span>
              </div>

              <div className="space-y-4">
                <h2
                  className="text-4xl sm:text-5xl font-normal text-gray-900 tracking-tight leading-[1.08]"
                  style={{ fontFamily: '"Source Serif 4", ui-serif, Georgia, serif' }}
                >
                  Create Your ATS-Friendly{' '}
                  <em className="italic text-[#4f46e5]">Job-Ready Resume</em>
                </h2>
                <p className="text-base text-slate-600 font-medium leading-relaxed">
                  Single-column, parser-tested templates engineered to breeze through Workday, Greenhouse, Lever, and Taleo with 98%+ keyword accuracy.
                </p>
              </div>

              {/* Scannable ATS Proof Points */}
              <ul className="space-y-3 pt-1">
                <li className="flex items-start gap-3">
                  <span className="mt-0.5 w-6 h-6 rounded-full bg-indigo-50 border border-indigo-100 flex items-center justify-center text-[#4f46e5] shrink-0">
                    <Check className="w-3.5 h-3.5 stroke-[2.75]" />
                  </span>
                  <span className="text-sm text-slate-700 font-medium">
                    <strong className="font-semibold text-slate-900">98%+ ATS parsing accuracy</strong> across major hiring portals
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-0.5 w-6 h-6 rounded-full bg-indigo-50 border border-indigo-100 flex items-center justify-center text-[#4f46e5] shrink-0">
                    <Check className="w-3.5 h-3.5 stroke-[2.75]" />
                  </span>
                  <span className="text-sm text-slate-700 font-medium">
                    <strong className="font-semibold text-slate-900">1-click AI tailoring</strong> to match any job description
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-0.5 w-6 h-6 rounded-full bg-indigo-50 border border-indigo-100 flex items-center justify-center text-[#4f46e5] shrink-0">
                    <Check className="w-3.5 h-3.5 stroke-[2.75]" />
                  </span>
                  <span className="text-sm text-slate-700 font-medium">
                    <strong className="font-semibold text-slate-900">24+ recruiter-approved layouts</strong> for technical, executive &amp; fresher roles
                  </span>
                </li>
              </ul>

              {/* Primary CTA */}
              <div className="pt-2 space-y-3">
                <WaterButton
                  type="button"
                  onClick={() => {
                    if (isSignedIn) {
                      onNavigate('Dashboard');
                    } else if (onAuthRequired) {
                      onAuthRequired(null, "Sign in to access all 24+ ATS and executive resume templates.");
                    } else {
                      onNavigate('SignUp');
                    }
                  }}
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 min-h-[46px] bg-[#4f46e5] hover:bg-[#4338ca] text-white rounded-xl font-bold text-sm shadow-lg shadow-indigo-500/20 hover:shadow-indigo-500/30 transition-all duration-200 cursor-pointer"
                >
                  <Sparkles className="w-4 h-4 text-amber-300" />
                  <span>Create Your ATS-Friendly Job-Ready Resume</span>
                  <ArrowRight className="w-4 h-4" />
                </WaterButton>
                <p className="text-xs font-medium text-slate-400">
                  Drag, scroll, or click any resume card on the right to inspect
                </p>
              </div>
            </div>

            {/* Right Column: Radial 3D Resume Templates Carousel */}
            <div className="lg:col-span-7 relative h-[460px] sm:h-[540px] lg:h-[600px] w-full">
              <div
                className="pointer-events-none absolute inset-6 rounded-full bg-indigo-100/45 blur-3xl"
                aria-hidden="true"
              />
              <RadialCardCarousel
                items={GORESUME_TEMPLATES_CATALOG.filter((template) => Boolean(template.thumbnail))
                  .slice(0, 10)
                  .map((t) => t.thumbnail)}
                background="transparent"
                scale={86}
                aspect={136}
                rounded={16}
                speed={55}
              />
            </div>
          </div>
        </div>
      </section>

      {/* AI Portfolio Prompt Library Showcase Segment */}
      <PortfoliosShowcaseSection 
        onExploreAll={() => onNavigate('Portfolios')} 
        theme="light"
        isSignedIn={isSignedIn}
        onAuthRequired={(msg) => {
          if (onAuthRequired) {
            onAuthRequired(null, msg || "Sign in or create your free account to copy AI prompts and explore templates.");
          } else {
            onNavigate('SignIn');
          }
        }}
      />

      {/* Pricing Section (Plans Will Be Revealed Soon) */}
      <section id="pricing-section" className="py-20 bg-white border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-6 space-y-12">
          {/* Header */}
          <div className="text-center space-y-3 max-w-2xl mx-auto">
            <span className="px-3.5 py-1 rounded-full bg-indigo-50 text-[#4f46e5] text-xs font-black uppercase tracking-wider border border-indigo-200">
              ✨ Early Access Phase • Launch Special
            </span>
            <h2 className="text-3xl md:text-4xl font-black text-gray-900 tracking-tight font-display">
              Plans Will Be Revealed Soon
            </h2>
            <p className="text-sm font-semibold text-gray-500 leading-relaxed">
              We are currently welcoming early adopters with full feature access unlocked. Official subscription tiers, recruiter plans, and enterprise packages will be revealed soon!
            </p>
          </div>

          {/* Pricing Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
            
            {/* Plan 1: Starter Free Plan */}
            <div className="bg-gray-50/80 border border-gray-200 rounded-3xl p-8 flex flex-col justify-between space-y-6 relative hover:shadow-lg transition-all">
              <div className="space-y-4">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-xl font-black text-gray-900 font-display">Free Starter</h3>
                    <p className="text-xs font-bold text-gray-400 mt-1">Core job search & application tools</p>
                  </div>
                  <span className="px-3 py-1 bg-emerald-100 text-emerald-800 text-[10px] font-black uppercase rounded-full">
                    Active
                  </span>
                </div>

                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-black text-gray-900 font-display">Free</span>
                  <span className="text-xs font-bold text-emerald-600 font-black">/ Early Access</span>
                </div>

                <div className="space-y-3 pt-4 border-t border-gray-200/80 text-xs font-bold text-gray-700">
                  <div className="flex items-center gap-2.5">
                    <Check className="w-4 h-4 text-emerald-600 shrink-0 stroke-[3]" />
                    <span>📄 <strong>Unlimited Resumes</strong></span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Check className="w-4 h-4 text-emerald-600 shrink-0 stroke-[3]" />
                    <span>🚀 <strong>Auto Applications</strong> (LinkedIn + Indeed Bot)</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Check className="w-4 h-4 text-emerald-600 shrink-0 stroke-[3]" />
                    <span>⚡ Unlimited Job Searches & Details</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Check className="w-4 h-4 text-emerald-600 shrink-0 stroke-[3]" />
                    <span>🤖 AI ATS Resume Score & Matcher</span>
                  </div>
                </div>
              </div>

              <WaterButton
                type="button"
                onClick={() => onNavigate('SignUp')}
                className="w-full py-3.5 bg-white border border-gray-300 hover:bg-gray-100 text-gray-900 rounded-2xl text-xs font-black transition-all cursor-pointer shadow-xs text-center"
              >
                Get Started Free
              </WaterButton>
            </div>

            {/* Plan 2: Pro Plan (Highlighted / Most Popular) */}
            <div className="bg-white border-2 border-[#4f46e5] rounded-3xl p-8 flex flex-col justify-between space-y-6 relative shadow-xl shadow-indigo-500/10 scale-105 z-10">
              <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 bg-gradient-to-r from-[#4f46e5] to-indigo-600 text-white text-[10px] font-black uppercase tracking-wider rounded-full shadow-sm">
                🔥 Most Anticipated
              </div>

              <div className="space-y-4 pt-2">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-xl font-black text-gray-900 font-display">Job Hunter Pro</h3>
                    <p className="text-xs font-bold text-[#4f46e5] mt-1">Accelerate your job search 10x</p>
                  </div>
                  <span className="px-3 py-1 bg-amber-50 text-amber-700 border border-amber-200 text-[10px] font-black uppercase rounded-full">
                    Coming Soon
                  </span>
                </div>

                <div className="flex items-baseline gap-2">
                  <span className="text-2xl font-black text-gray-900 font-display">Revealing Soon</span>
                  <span className="text-xs font-bold text-indigo-600 font-black">• Launch Perks</span>
                </div>

                <div className="space-y-3 pt-4 border-t border-gray-100 text-xs font-bold text-gray-800">
                  <div className="flex items-center gap-2.5">
                    <Check className="w-4 h-4 text-[#4f46e5] shrink-0 stroke-[3]" />
                    <span>📄 <strong>Unlimited Resumes with any template</strong></span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Check className="w-4 h-4 text-[#4f46e5] shrink-0 stroke-[3]" />
                    <span>🤖 <strong>Unlimited ATS Score Checkers</strong> & Optimizer</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Check className="w-4 h-4 text-[#4f46e5] shrink-0 stroke-[3]" />
                    <span>🚀 <strong>Multi-Portal Auto-Applying</strong> (LinkedIn + Indeed Bot)</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Check className="w-4 h-4 text-[#4f46e5] shrink-0 stroke-[3]" />
                    <span>⚡ Priority Job Alerts & Salary Insights</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Check className="w-4 h-4 text-[#4f46e5] shrink-0 stroke-[3]" />
                    <span>🎯 Direct Recruiter Referral Alerts</span>
                  </div>
                </div>
              </div>

              <WaterButton
                type="button"
                onClick={() => onNavigate('SignUp')}
                className="w-full py-3.5 bg-[#4f46e5] hover:bg-[#3f37c9] text-white rounded-2xl text-xs font-black shadow-md shadow-[#4f46e5]/20 transition-all cursor-pointer text-center active:scale-98"
              >
                Join Pro Early Access →
              </WaterButton>
            </div>

            {/* Plan 3: Enterprise / Career Accelerator */}
            <div className="bg-gray-50/80 border border-gray-200 rounded-3xl p-8 flex flex-col justify-between space-y-6 relative hover:shadow-lg transition-all">
              <div className="space-y-4">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-xl font-black text-gray-900 font-display">Career Accelerator</h3>
                    <p className="text-xs font-bold text-gray-400 mt-1">Full-suite VIP career support</p>
                  </div>
                  <span className="px-3 py-1 bg-purple-50 text-purple-700 border border-purple-200 text-[10px] font-black uppercase rounded-full">
                    VIP Executive
                  </span>
                </div>

                <div className="flex items-baseline gap-2">
                  <span className="text-2xl font-black text-gray-900 font-display">Revealing Soon</span>
                  <span className="text-xs font-bold text-purple-600 font-black">• VIP Access</span>
                </div>

                <div className="space-y-3 pt-4 border-t border-gray-200/80 text-xs font-bold text-gray-700">
                  <div className="flex items-center gap-2.5">
                    <Check className="w-4 h-4 text-purple-600 shrink-0 stroke-[3]" />
                    <span>♾️ <strong>ALL UNLIMITED</strong> (Resumes, ATS & Auto-Apply)</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Check className="w-4 h-4 text-purple-600 shrink-0 stroke-[3]" />
                    <span>📊 <strong>AI-Enabled Custom Application Reports</strong></span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Check className="w-4 h-4 text-purple-600 shrink-0 stroke-[3]" />
                    <span>🎙️ <strong>1-on-1 AI Mock Interview Practice</strong></span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Check className="w-4 h-4 text-purple-600 shrink-0 stroke-[3]" />
                    <span>👨‍💼 <strong>Senior Recruiter Human Resume Review</strong></span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Check className="w-4 h-4 text-purple-600 shrink-0 stroke-[3]" />
                    <span>✍️ Custom AI Cover Letters for top tech firms</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Check className="w-4 h-4 text-purple-600 shrink-0 stroke-[3]" />
                    <span>💬 24/7 Priority VIP Support & Setup Guidance</span>
                  </div>
                </div>
              </div>

              <WaterButton
                type="button"
                onClick={() => onNavigate('SignUp')}
                className="w-full py-3.5 bg-gray-900 hover:bg-black text-white rounded-2xl text-xs font-black transition-all cursor-pointer shadow-xs text-center"
              >
                Claim Early VIP Spot
              </WaterButton>
            </div>

          </div>
        </div>
      </section>

      {/* CTA Conversion Banner */}
      <section className="py-16 bg-[#f8f9fa]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="bg-gradient-to-r from-[#3730a3] via-[#4f46e5] to-indigo-600 rounded-[28px] p-10 md:p-14 flex flex-col md:flex-row items-center justify-between gap-8 relative overflow-hidden shadow-2xl shadow-indigo-500/20">
            {/* Background design glow */}
            <div className="absolute top-0 right-0 w-80 h-80 bg-white/10 blur-[80px] rounded-full pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-purple-900/30 blur-[60px] rounded-full pointer-events-none" />

            <div className="relative z-10 flex flex-col md:flex-row items-center gap-6 text-center md:text-left">
              {/* Stacked candidate avatars */}
              <div className="flex items-center -space-x-3 shrink-0">
                <img alt="User portrait" className="w-12 h-12 rounded-full border-3 border-white/80 object-cover shadow-sm" src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=80&h=80&q=80" />
                <img alt="User portrait" className="w-12 h-12 rounded-full border-3 border-white/80 object-cover shadow-sm" src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=80&h=80&q=80" />
                <img alt="User portrait" className="w-12 h-12 rounded-full border-3 border-white/80 object-cover shadow-sm" src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=80&h=80&q=80" />
              </div>
              <div className="space-y-1.5">
                <h2 className="text-2xl md:text-3xl font-black text-white font-display tracking-tight leading-tight">
                  Ready to accelerate your job search?
                </h2>
                <p className="text-white/80 text-xs sm:text-sm font-semibold max-w-lg leading-relaxed">
                  Join thousands of candidates landing verified engineering, design, and analytics roles with JobMerge.
                </p>
              </div>
            </div>

            <div className="relative z-10 flex flex-col items-center gap-3 shrink-0 w-full md:w-auto">
              <WaterButton 
                type="button"
                onClick={() => onNavigate('SignUp')}
                className="w-full md:w-auto px-8 py-3.5 bg-white text-indigo-700 hover:bg-slate-50 rounded-xl font-black text-xs sm:text-sm hover:shadow-xl transition-all flex items-center justify-center gap-2 cursor-pointer active:scale-98"
                id="cta-signup-btn"
              >
                <span>Get Started Free</span>
                <ArrowRight className="w-4 h-4" />
              </WaterButton>
              <div className="flex items-center gap-4 text-white/90 text-xs font-bold mt-1">
                <div className="flex items-center gap-1.5">
                  <Check className="w-4 h-4 text-emerald-300 stroke-[3]" />
                  <span>Early Access Active</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Check className="w-4 h-4 text-emerald-300 stroke-[3]" />
                  <span>No credit card required</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <UniversalFooter
        onOpenEmployers={() => setActiveModal('employers')}
        onOpenSecurity={() => setActiveModal('security')}
        onOpenContact={() => setActiveModal('contact')}
      />
      {/* Floating Support Chat & Help Desk Widget */}
      <SupportChatWidget />
    </div>
  );
}
