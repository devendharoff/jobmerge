import React, { useState } from 'react';
import Link from 'next/link';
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

interface LandingPageProps {
  onNavigate: (screen: ActiveScreen) => void;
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
  const [selectedResumeCategory, setSelectedResumeCategory] = useState<string>('All');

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

  const handleFeatureClick = (sectionId?: string, targetScreen: ActiveScreen = 'Dashboard') => {
    if (sectionId) {
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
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
      {/* Top Navbar */}
      <nav className="bg-white/85 backdrop-blur-xl sticky top-0 z-50 border-b border-slate-200/80 shadow-[0_2px_15px_-3px_rgba(15,23,42,0.04)] transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex justify-between items-center">
          <div className="flex items-center gap-8 lg:gap-10">
            {/* Logo */}
            <button 
              type="button"
              onClick={() => onNavigate('Landing')}
              className="flex items-center gap-2.5 cursor-pointer focus:outline-none group"
              id="navbar-logo"
            >
              <img 
                src="/jobmerge-icon.svg" 
                alt="JobMerge Logo" 
                className="h-8 sm:h-9 w-auto object-contain group-hover:scale-105 transition-transform" 
              />
              <span className="font-extrabold text-xl sm:text-2xl text-slate-900 tracking-tight font-display font-black">JobMerge</span>
            </button>

            {/* Live Status Indicator (Desktop) */}
            <div className="hidden lg:flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-50/90 border border-emerald-200/70 text-[11px] font-semibold text-emerald-700">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span>Live Job Sync</span>
            </div>

            {/* Desktop Menu Navigation */}
            <div className="hidden md:flex items-center gap-1 lg:gap-2 text-[13px] font-semibold text-slate-600">
              <button 
                onClick={() => {
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }} 
                className="px-3 py-1.5 rounded-lg hover:text-indigo-600 hover:bg-slate-50 transition-all cursor-pointer"
              >
                Home
              </button>
              <button 
                onClick={() => {
                  document.getElementById('job-listings-section')?.scrollIntoView({ behavior: 'smooth' });
                }} 
                className="px-3 py-1.5 rounded-lg hover:text-indigo-600 hover:bg-slate-50 transition-all cursor-pointer flex items-center gap-1.5 group"
                id="nav-jobs"
              >
                <Briefcase className="w-3.5 h-3.5 text-slate-400 group-hover:text-indigo-600 transition-colors" />
                <span>Jobs</span>
              </button>
              <button 
                onClick={() => {
                  document.getElementById('resume-templates-showcase')?.scrollIntoView({ behavior: 'smooth' });
                }} 
                className="px-3 py-1.5 rounded-lg hover:text-indigo-600 hover:bg-slate-50 transition-all cursor-pointer flex items-center gap-1.5 group text-slate-700"
                id="nav-resume-templates"
              >
                <FileText className="w-3.5 h-3.5 text-indigo-500 group-hover:text-indigo-600 transition-colors" />
                <span>Resume</span>
                <span className="text-[10px] font-bold bg-slate-100 text-slate-600 px-1.5 py-0.2 rounded border border-slate-200/80">ATS</span>
              </button>
              <button 
                onClick={() => onNavigate('CareerPaths')} 
                className="px-3 py-1.5 rounded-lg hover:text-indigo-600 hover:bg-slate-50 transition-all cursor-pointer flex items-center gap-1.5 group"
                id="nav-career-paths"
              >
                <Compass className="w-3.5 h-3.5 text-slate-400 group-hover:text-indigo-600 transition-colors" />
                <span>Career Paths</span>
              </button>
              <button 
                onClick={() => onNavigate('Portfolios')} 
                className="px-3 py-1.5 rounded-lg hover:text-indigo-600 hover:bg-slate-50 transition-all cursor-pointer flex items-center gap-1.5 group"
                id="nav-portfolios"
              >
                <Sparkles className="w-3.5 h-3.5 text-indigo-500 group-hover:rotate-12 transition-transform" />
                <span>Portfolios</span>
                <span className="text-[10px] font-black bg-indigo-50 text-indigo-700 px-1.5 py-0.2 rounded-full border border-indigo-200/70 uppercase tracking-wider">New</span>
              </button>
              <button 
                onClick={() => handleFeatureClick('pricing-section')} 
                className="px-3 py-1.5 rounded-lg hover:text-indigo-600 hover:bg-slate-50 transition-all cursor-pointer flex items-center gap-1.5"
              >
                <span>Pricing</span>
                <span className="text-[10px] font-bold bg-amber-50 text-amber-700 px-1.5 py-0.2 rounded border border-amber-200/70">Soon</span>
              </button>
            </div>
          </div>

          {/* Right Action Buttons */}
          <div className="flex items-center gap-2 sm:gap-3">
            {isSignedIn ? (
              <button 
                onClick={() => onNavigate('Dashboard')}
                className="inline-flex items-center gap-2 px-4 sm:px-5 py-2 sm:py-2.5 bg-gradient-to-r from-indigo-600 to-indigo-700 hover:from-indigo-500 hover:to-indigo-600 text-white rounded-xl font-bold text-xs sm:text-[13px] shadow-sm hover:shadow-md hover:shadow-indigo-600/25 active:scale-[0.98] transition-all cursor-pointer"
                id="btn-dashboard-nav"
              >
                <LayoutDashboard className="w-4 h-4" />
                <span>Dashboard</span>
                <ArrowRight className="w-3.5 h-3.5 opacity-80" />
              </button>
            ) : (
              <>
                <button 
                  onClick={() => onNavigate('SignIn')}
                  className="hidden sm:inline-flex items-center px-3.5 py-2 text-slate-600 font-bold text-[13px] hover:text-indigo-600 hover:bg-slate-50 rounded-xl transition-all cursor-pointer"
                  id="btn-signin-nav"
                >
                  Sign in
                </button>
                <button 
                  onClick={() => onNavigate('SignUp')}
                  className="inline-flex items-center gap-1.5 px-4 sm:px-5 py-2 sm:py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold text-xs sm:text-[13px] shadow-md shadow-indigo-600/20 hover:shadow-lg hover:shadow-indigo-600/30 active:scale-[0.98] transition-all cursor-pointer"
                  id="btn-signup-nav"
                >
                  <span>Get Started Free</span>
                  <ArrowRight className="w-3.5 h-3.5 opacity-85" />
                </button>
              </>
            )}

            {/* Mobile Nav Hamburger Toggle Button */}
            <button
              onClick={() => setIsMobileNavOpen(!isMobileNavOpen)}
              className="md:hidden p-2 text-slate-700 hover:text-slate-900 rounded-xl hover:bg-slate-100 transition-colors cursor-pointer"
              aria-label="Toggle Menu"
            >
              {isMobileNavOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Slide-Down Drawer & Backdrop */}
        {isMobileNavOpen && (
          <>
            <div 
              className="fixed inset-0 top-[61px] bg-slate-950/25 backdrop-blur-xs z-40 md:hidden"
              onClick={() => setIsMobileNavOpen(false)}
            />
            <div className="relative z-50 md:hidden bg-white border-b border-slate-200/80 px-5 py-4 space-y-1.5 shadow-xl animate-fade-in">
              <button 
                onClick={() => {
                  setIsMobileNavOpen(false);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="w-full text-left py-2.5 px-3 rounded-xl hover:bg-slate-50 text-sm font-semibold text-slate-700 hover:text-indigo-600 flex items-center justify-between cursor-pointer transition-colors"
              >
                <span className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center text-slate-600">
                    <HomeIcon className="w-4 h-4" />
                  </div>
                  <span>Home</span>
                </span>
              </button>
              <button 
                onClick={() => {
                  setIsMobileNavOpen(false);
                  document.getElementById('job-listings-section')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="w-full text-left py-2.5 px-3 rounded-xl hover:bg-slate-50 text-sm font-semibold text-slate-700 hover:text-indigo-600 flex items-center justify-between cursor-pointer transition-colors"
              >
                <span className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-indigo-50 flex items-center justify-center text-indigo-600">
                    <Briefcase className="w-4 h-4" />
                  </div>
                  <span>Explore Jobs</span>
                </span>
                <span className="text-[10px] bg-emerald-50 border border-emerald-200/60 px-2 py-0.5 rounded-full font-bold text-emerald-700">Live</span>
              </button>
              <button 
                onClick={() => {
                  setIsMobileNavOpen(false);
                  document.getElementById('resume-templates-showcase')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="w-full text-left py-2.5 px-3 rounded-xl hover:bg-slate-50 text-sm font-semibold text-slate-700 hover:text-indigo-600 flex items-center justify-between cursor-pointer transition-colors"
              >
                <span className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-indigo-50 flex items-center justify-center text-indigo-600">
                    <FileText className="w-4 h-4" />
                  </div>
                  <span>Resume Templates</span>
                </span>
                <span className="text-[10px] bg-slate-100 border border-slate-200 px-2 py-0.5 rounded-full font-bold text-slate-700">ATS Ready</span>
              </button>
              <button 
                onClick={() => { onNavigate('CareerPaths'); setIsMobileNavOpen(false); }}
                className="w-full text-left py-2.5 px-3 rounded-xl hover:bg-slate-50 text-sm font-semibold text-slate-700 hover:text-indigo-600 flex items-center justify-between cursor-pointer transition-colors"
                id="mobile-nav-career-paths"
              >
                <span className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center text-slate-600">
                    <Compass className="w-4 h-4" />
                  </div>
                  <span>Career Paths</span>
                </span>
                <span className="text-[10px] bg-slate-100 border border-slate-200 px-2 py-0.5 rounded-full font-bold text-slate-600">Roadmaps</span>
              </button>
              <button 
                onClick={() => { onNavigate('Portfolios'); setIsMobileNavOpen(false); }}
                className="w-full text-left py-2.5 px-3 rounded-xl hover:bg-slate-50 text-sm font-semibold text-slate-700 hover:text-indigo-600 flex items-center justify-between cursor-pointer transition-colors"
                id="mobile-nav-portfolios"
              >
                <span className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-indigo-50 flex items-center justify-center text-indigo-600">
                    <Sparkles className="w-4 h-4" />
                  </div>
                  <span>Portfolios</span>
                </span>
                <span className="text-[10px] bg-indigo-100 text-indigo-700 px-2 py-0.5 rounded-full font-black uppercase">New</span>
              </button>
              <button 
                onClick={() => { handleFeatureClick('pricing-section'); setIsMobileNavOpen(false); }}
                className="w-full text-left py-2.5 px-3 rounded-xl hover:bg-slate-50 text-sm font-semibold text-slate-700 hover:text-indigo-600 flex items-center justify-between cursor-pointer transition-colors"
              >
                <span className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-amber-50 flex items-center justify-center text-amber-600">
                    <DollarSign className="w-4 h-4" />
                  </div>
                  <span>Pricing & Plans</span>
                </span>
                <span className="text-[10px] bg-amber-50 border border-amber-200/60 px-2 py-0.5 rounded-full font-bold text-amber-700">Soon</span>
              </button>

              <div className="pt-3 border-t border-slate-100 flex flex-col gap-2">
                {isSignedIn ? (
                  <button 
                    onClick={() => { onNavigate('Dashboard'); setIsMobileNavOpen(false); }}
                    className="w-full py-2.5 text-center text-sm font-bold text-white bg-indigo-600 hover:bg-indigo-700 rounded-xl shadow-sm flex items-center justify-center gap-2 cursor-pointer transition-colors"
                  >
                    <LayoutDashboard className="w-4 h-4" />
                    <span>Go to Dashboard</span>
                  </button>
                ) : (
                  <>
                    <button 
                      onClick={() => { onNavigate('SignIn'); setIsMobileNavOpen(false); }}
                      className="w-full py-2.5 text-center text-sm font-bold text-slate-700 hover:text-indigo-600 border border-slate-200 rounded-xl cursor-pointer hover:bg-slate-50 transition-colors"
                    >
                      Sign in
                    </button>
                    <button 
                      onClick={() => { onNavigate('SignUp'); setIsMobileNavOpen(false); }}
                      className="w-full py-2.5 text-center text-sm font-bold text-white bg-indigo-600 hover:bg-indigo-700 rounded-xl shadow-md shadow-indigo-600/20 flex items-center justify-center gap-1.5 cursor-pointer transition-all"
                    >
                      <span>Get Started Free</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </>
                )}
              </div>
            </div>
          </>
        )}
      </nav>

      {/* Hero Section */}
      <section className="pt-10 pb-16 max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Content */}
          <div className="lg:col-span-6 space-y-7 animate-fade-in">
            {/* AI Agent Badge */}
            <div className="flex flex-wrap items-center gap-2">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#4f46e5]/5 text-[#4f46e5] rounded-full border border-[#4f46e5]/10">
                <Sparkles className="w-4 h-4 text-amber-500 animate-spin-slow" />
                <span className="text-[11px] font-extrabold tracking-wide uppercase">AI Resume Builder & Auto-Apply Bot</span>
              </div>
            </div>

            <div className="space-y-4">
              <h1 className="text-4xl md:text-5xl lg:text-[62px] font-extrabold tracking-tight text-gray-900 leading-[1.08] font-display">
                Build smarter,<br />
                apply faster, <span className="text-[#4f46e5] relative inline-block">get hired.<span className="absolute bottom-1.5 left-0 w-full h-2.5 bg-[#4f46e5]/10 -z-10 rounded"></span></span>
              </h1>
              <p className="text-[15px] text-gray-500 max-w-lg leading-relaxed font-semibold">
                Tailor ATS-friendly resumes perfectly matched to target role descriptions, and automate your applications across LinkedIn, Indeed, Glassdoor, and 50+ job portals.
              </p>
            </div>

            {/* Verification Checklist */}
            <div className="flex flex-wrap gap-x-6 gap-y-2">
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 bg-[#4f46e5]/10 rounded-full flex items-center justify-center text-[#4f46e5]">
                  <Check className="w-3.5 h-3.5 stroke-[3]" />
                </div>
                <span className="text-[13px] font-bold text-gray-700">50+ Auto-Apply Portals</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 bg-[#4f46e5]/10 rounded-full flex items-center justify-center text-[#4f46e5]">
                  <Check className="w-3.5 h-3.5 stroke-[3]" />
                </div>
                <span className="text-[13px] font-bold text-gray-700">100% ATS-Safe Tailoring</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 bg-[#4f46e5]/10 rounded-full flex items-center justify-center text-[#4f46e5]">
                  <Check className="w-3.5 h-3.5 stroke-[3]" />
                </div>
                <span className="text-[13px] font-bold text-gray-700">Instant JD Alignment</span>
              </div>
            </div>

            {/* Flagship Hero CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
              <button 
                type="button"
                onClick={() => {
                  if (isSignedIn) {
                    onNavigate('Dashboard');
                  } else if (onAuthRequired) {
                    onAuthRequired(null, "Sign in to build your ATS-friendly job-ready resume with AI.");
                  } else {
                    onNavigate('SignUp');
                  }
                }}
                className="px-6 py-4 bg-[#3f37c9] hover:bg-[#4f46e5] text-white rounded-2xl flex items-center justify-center gap-2.5 font-bold text-sm shadow-xl shadow-[#3f37c9]/25 hover:shadow-[#4f46e5]/35 active:scale-[0.98] transition-all cursor-pointer"
                id="hero-create-resume-btn"
              >
                <Sparkles className="w-4 h-4 text-amber-300" />
                <span>Create Your ATS-Friendly Job-Ready Resume</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              
              <button 
                type="button"
                onClick={() => {
                  document.getElementById('resume-templates-showcase')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="px-5 py-4 bg-white hover:bg-gray-50 border border-gray-200 text-gray-800 rounded-2xl flex items-center justify-center gap-2 font-bold text-sm shadow-sm hover:border-gray-300 transition-all cursor-pointer"
                id="hero-explore-templates-btn"
              >
                <FileText className="w-4 h-4 text-[#4f46e5]" />
                <span>Explore Resume Templates</span>
              </button>
            </div>
          </div>

          {/* Right Dashboard Mockup Column */}
          <div className="lg:col-span-6 space-y-6">
            {/* Auto-Apply Sources Component */}
            <div className="bg-[#ffffff] rounded-3xl p-6 border border-gray-200/80 shadow-lg shadow-gray-200/20">
              <div className="flex justify-between items-center mb-5">
                <div>
                  <h3 className="text-sm font-extrabold text-gray-900 font-display">Auto-Apply Sources</h3>
                  <p className="text-[11px] text-gray-400 font-medium">Supported portals for seamless 1-click browser auto-application</p>
                </div>
                <button onClick={() => handleFeatureClick(undefined, 'Dashboard')} className="text-[#4f46e5] text-xs font-extrabold flex items-center gap-0.5 hover:underline cursor-pointer">
                  View portals <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
              <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
                {/* LinkedIn */}
                <div className="flex flex-col items-center gap-1.5">
                  <div className="w-14 h-14 bg-white border border-gray-200 hover:border-[#4f46e5]/40 rounded-2xl flex items-center justify-center shadow-sm hover:shadow-md transition-all cursor-pointer">
                    <img 
                      alt="LinkedIn" 
                      className="w-8 h-8 object-contain" 
                      src="/assets/logos/job_websites/linkedin.png" 
                      onError={(e) => { (e.target as HTMLImageElement).src = 'https://cdn.simpleicons.org/linkedin/0A66C2'; }}
                    />
                  </div>
                  <span className="text-[10px] font-extrabold text-gray-500">LinkedIn</span>
                </div>
                {/* Indeed */}
                <div className="flex flex-col items-center gap-1.5">
                  <div className="w-14 h-14 bg-white border border-gray-200 hover:border-[#4f46e5]/40 rounded-2xl flex items-center justify-center shadow-sm hover:shadow-md transition-all cursor-pointer">
                    <img 
                      alt="Indeed" 
                      className="w-8 h-8 object-contain" 
                      src="/assets/logos/job_websites/indeed.png" 
                      onError={(e) => { (e.target as HTMLImageElement).src = 'https://cdn.simpleicons.org/indeed/003A9B'; }}
                    />
                  </div>
                  <span className="text-[10px] font-extrabold text-gray-500">Indeed</span>
                </div>
                {/* Glassdoor */}
                <div className="flex flex-col items-center gap-1.5">
                  <div className="w-14 h-14 bg-white border border-gray-200 hover:border-[#4f46e5]/40 rounded-2xl flex items-center justify-center shadow-sm hover:shadow-md transition-all cursor-pointer">
                    <img 
                      alt="Glassdoor" 
                      className="w-8 h-8 object-contain" 
                      src="/assets/logos/job_websites/glassdoor.png" 
                      onError={(e) => { (e.target as HTMLImageElement).src = 'https://cdn.simpleicons.org/glassdoor/0CAA41'; }}
                    />
                  </div>
                  <span className="text-[10px] font-extrabold text-gray-500">Glassdoor</span>
                </div>
                {/* ZipRecruiter */}
                <div className="flex flex-col items-center gap-1.5">
                  <div className="w-14 h-14 bg-white border border-gray-200 hover:border-[#4f46e5]/40 rounded-2xl flex items-center justify-center shadow-sm hover:shadow-md transition-all cursor-pointer">
                    <img 
                      alt="ZipRecruiter" 
                      className="w-8 h-8 object-contain" 
                      src="/assets/logos/job_websites/ziprecruiter.png" 
                      onError={(e) => { (e.target as HTMLImageElement).src = 'https://www.google.com/s2/favicons?sz=128&domain=ziprecruiter.com'; }}
                    />
                  </div>
                  <span className="text-[10px] font-extrabold text-gray-500">ZipRecruiter</span>
                </div>
                {/* Monster */}
                <div className="flex flex-col items-center gap-1.5">
                  <div className="w-14 h-14 bg-white border border-gray-200 hover:border-[#4f46e5]/40 rounded-2xl flex items-center justify-center shadow-sm hover:shadow-md transition-all cursor-pointer">
                    <img alt="Monster" className="w-8 h-8 object-contain" src="https://cdn.simpleicons.org/monster/8A2BE2" />
                  </div>
                  <span className="text-[10px] font-extrabold text-gray-500">Monster</span>
                </div>
                {/* More */}
                <div className="flex flex-col items-center gap-1.5">
                  <div className="w-14 h-14 bg-indigo-50/50 border border-indigo-100 hover:border-[#4f46e5]/40 rounded-2xl flex items-center justify-center shadow-sm hover:shadow-md transition-all cursor-pointer text-[#4f46e5] font-black text-lg">
                    •••
                  </div>
                  <span className="text-[10px] font-extrabold text-gray-500">+ 50 more</span>
                </div>
              </div>
            </div>

            {/* Trending & Market Insights Row */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
              {/* Trending Searches Component */}
              <div className="md:col-span-6 bg-white rounded-3xl p-6 border border-gray-200/80 shadow-lg shadow-gray-200/20 flex flex-col justify-between">
                <div>
                  <h3 className="text-sm font-extrabold text-gray-900 font-display mb-5">Trending searches</h3>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center text-xs font-bold text-gray-700">
                      <span className="text-gray-800 font-extrabold">Software Engineer</span>
                      <span className="text-green-600 flex items-center gap-0.5 font-extrabold">
                        <ArrowRight className="w-3 h-3 -rotate-45" /> 28%
                      </span>
                    </div>
                    <div className="flex justify-between items-center text-xs font-bold text-gray-700">
                      <span className="text-gray-800 font-extrabold">Product Designer</span>
                      <span className="text-green-600 flex items-center gap-0.5 font-extrabold">
                        <ArrowRight className="w-3 h-3 -rotate-45" /> 21%
                      </span>
                    </div>
                    <div className="flex justify-between items-center text-xs font-bold text-gray-700">
                      <span className="text-gray-800 font-extrabold">Data Analyst</span>
                      <span className="text-green-600 flex items-center gap-0.5 font-extrabold">
                        <ArrowRight className="w-3 h-3 -rotate-45" /> 16%
                      </span>
                    </div>
                    <div className="flex justify-between items-center text-xs font-bold text-gray-700">
                      <span className="text-gray-800 font-extrabold">UI/UX Designer</span>
                      <span className="text-green-600 flex items-center gap-0.5 font-extrabold">
                        <ArrowRight className="w-3 h-3 -rotate-45" /> 14%
                      </span>
                    </div>
                    <div className="flex justify-between items-center text-xs font-bold text-gray-700">
                      <span className="text-gray-800 font-extrabold">DevOps Engineer</span>
                      <span className="text-green-600 flex items-center gap-0.5 font-extrabold">
                        <ArrowRight className="w-3 h-3 -rotate-45" /> 12%
                      </span>
                    </div>
                  </div>
                </div>
                <button onClick={() => handleFeatureClick(undefined, 'Dashboard')} className="mt-6 text-[#4f46e5] text-xs font-extrabold flex items-center gap-0.5 hover:underline cursor-pointer text-left">
                  Explore all trends <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Market Insights Component */}
              <div className="md:col-span-6 bg-white rounded-3xl p-6 border border-gray-200/80 shadow-lg shadow-gray-200/20 flex flex-col justify-between">
                <div>
                  <h3 className="text-sm font-extrabold text-gray-900 font-display mb-4">Market insights</h3>
                  <div className="space-y-1">
                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Average Salary</p>
                    <div className="flex items-end gap-1.5">
                      <span className="text-2xl font-extrabold font-display text-gray-900 leading-none">₹16.8 LPA</span>
                      <span className="text-xs font-bold text-green-600 flex items-center gap-0.5 leading-none mb-0.5">
                        <ArrowRight className="w-3.5 h-3.5 -rotate-45" /> 12%
                      </span>
                    </div>
                    <p className="text-[10px] text-gray-400 font-semibold">vs last month</p>
                  </div>
                </div>

                {/* SVG Trend Graph */}
                <div className="h-10 my-4 relative overflow-visible">
                  <svg className="w-full h-full" preserveAspectRatio="none" viewBox="0 0 100 30">
                    <defs>
                      <linearGradient id="chart-grad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#4f46e5" stopOpacity="0.18" />
                        <stop offset="100%" stopColor="#4f46e5" stopOpacity="0" />
                      </linearGradient>
                    </defs>
                    <path d="M 0 25 Q 15 20 30 22 T 60 15 T 80 18 T 100 5" fill="none" stroke="#4f46e5" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M 0 25 Q 15 20 30 22 T 60 15 T 80 18 T 100 5 L 100 30 L 0 30 Z" fill="url(#chart-grad)" />
                    <circle cx="100" cy="5" r="3" fill="#4f46e5" />
                    <circle cx="80" cy="18" r="2" fill="#4f46e5" />
                    <circle cx="60" cy="15" r="2" fill="#4f46e5" />
                    <circle cx="30" cy="22" r="2" fill="#4f46e5" />
                    <circle cx="0" cy="25" r="2" fill="#4f46e5" />
                  </svg>
                </div>

                <div className="space-y-2">
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Top in-demand skills</p>
                  <div className="flex flex-wrap gap-1.5">
                    <span className="px-2 py-1 bg-gray-50 border border-gray-200 rounded-lg text-[9px] font-extrabold text-gray-600">React</span>
                    <span className="px-2 py-1 bg-gray-50 border border-gray-200 rounded-lg text-[9px] font-extrabold text-gray-600">Python</span>
                    <span className="px-2 py-1 bg-gray-50 border border-gray-200 rounded-lg text-[9px] font-extrabold text-gray-600">AWS</span>
                    <span className="px-2 py-1 bg-gray-50 border border-gray-200 rounded-lg text-[9px] font-extrabold text-gray-600">SQL</span>
                    <span className="px-2 py-1 bg-gray-50 border border-gray-200 rounded-lg text-[9px] font-extrabold text-gray-600">Node.js</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Stats Grid */}
      <section className="py-8 max-w-7xl mx-auto px-6">
        <div className="bg-white rounded-3xl py-6 px-8 border border-gray-200/80 shadow-lg shadow-gray-250/10 grid grid-cols-2 md:grid-cols-5 gap-6 md:gap-4 divide-y md:divide-y-0 md:divide-x divide-gray-100">
          <div className="flex items-center gap-3.5 w-full justify-start md:justify-center p-2 md:p-0">
            <div className="w-11 h-11 bg-[#4f46e5]/10 rounded-full flex items-center justify-center text-[#4f46e5] shrink-0">
              <Briefcase className="w-5.5 h-5.5 stroke-[2.2]" />
            </div>
            <div>
              <p className="text-xl font-black text-gray-900 font-display">50+</p>
              <p className="text-[11px] font-bold text-gray-400 uppercase tracking-wide">Auto-Apply Portals</p>
            </div>
          </div>
          
          <div className="flex items-center gap-3.5 w-full justify-start md:justify-center p-2 md:p-0 pt-4 md:pt-0">
            <div className="w-11 h-11 bg-emerald-500/10 rounded-full flex items-center justify-center text-emerald-600 shrink-0">
              <Bolt className="w-5.5 h-5.5 stroke-[2.2]" />
            </div>
            <div>
              <p className="text-xl font-black text-gray-900 font-display">100%</p>
              <p className="text-[11px] font-bold text-gray-400 uppercase tracking-wide">ATS Parser Safe</p>
            </div>
          </div>

          <div className="flex items-center gap-3.5 w-full justify-start md:justify-center p-2 md:p-0 pt-4 md:pt-0">
            <div className="w-11 h-11 bg-blue-500/10 rounded-full flex items-center justify-center text-blue-600 shrink-0">
              <Users className="w-5.5 h-5.5 stroke-[2.2]" />
            </div>
            <div>
              <p className="text-xl font-black text-gray-900 font-display">500K+</p>
              <p className="text-[11px] font-bold text-gray-400 uppercase tracking-wide">Resumes Tailored</p>
            </div>
          </div>

          <div className="flex items-center gap-3.5 w-full justify-start md:justify-center p-2 md:p-0 pt-4 md:pt-0">
            <div className="w-11 h-11 bg-orange-500/10 rounded-full flex items-center justify-center text-orange-500 shrink-0">
              <ShieldCheck className="w-5.5 h-5.5 stroke-[2.2]" />
            </div>
            <div>
              <p className="text-xl font-black text-gray-900 font-display">98%</p>
              <p className="text-[11px] font-bold text-gray-400 uppercase tracking-wide">Screening Pass Rate</p>
            </div>
          </div>

          <div className="flex items-center gap-3.5 w-full justify-start md:justify-center p-2 md:p-0 pt-4 md:pt-0">
            <div className="w-11 h-11 bg-rose-500/10 rounded-full flex items-center justify-center text-rose-500 shrink-0">
              <Heart className="w-5.5 h-5.5 stroke-[2.2]" />
            </div>
            <div>
              <p className="text-xl font-black text-gray-900 font-display">4.8/5</p>
              <p className="text-[11px] font-bold text-gray-400 uppercase tracking-wide">User Satisfaction</p>
            </div>
          </div>
        </div>
        <p className="text-center text-[11px] text-gray-400 font-semibold mt-3">
          Platform metrics updated November 2026 • Verified across 50+ integrated job portals and user placement reports.
        </p>
      </section>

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

      {/* ATS & Professional Resume Templates Showcase */}
      <section id="resume-templates-showcase" className="py-20 bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6 space-y-10">
          {/* Section Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-50 border border-indigo-200 text-[#4f46e5] text-xs font-black uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5 text-[#4f46e5]" />
                <span>ATS-Safe & Recruiter-Certified Templates</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-extrabold font-display text-gray-900 tracking-tight leading-tight">
                Create Your ATS-Friendly <br className="hidden sm:inline" />
                <span className="text-[#4f46e5]">Job-Ready Resume</span>
              </h2>
              <p className="text-sm text-gray-500 font-semibold leading-relaxed">
                Choose from our library of single-column, parser-tested resume templates designed to breeze through Workday, Greenhouse, Lever, and Taleo with guaranteed 98%+ keyword parsing accuracy.
              </p>
            </div>

            {/* Categories filter pills */}
            <div className="flex flex-wrap items-center gap-1.5 p-1.5 bg-gray-50 border border-gray-200 rounded-2xl">
              {['All', 'ATS Safe', 'Popular', 'Technical', 'Executive', 'Creative', 'Minimalist'].map((category) => (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedResumeCategory(category)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    selectedResumeCategory === category
                      ? 'bg-[#3f37c9] text-white shadow-xs'
                      : 'text-gray-600 hover:text-gray-900 hover:bg-white'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          {/* Templates Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {GORESUME_TEMPLATES_CATALOG
              .filter(template => {
                if (selectedResumeCategory === 'All') return true;
                if (selectedResumeCategory === 'ATS Safe') return template.isAts;
                if (selectedResumeCategory === 'Popular') return template.isPopular;
                return template.category === selectedResumeCategory;
              })
              .slice(0, 8)
              .map((template) => (
                <div
                  key={template.id}
                  className="group bg-white rounded-2xl border border-gray-200 hover:border-indigo-400 hover:shadow-xl transition-all duration-300 flex flex-col justify-between overflow-hidden"
                >
                  {/* Thumbnail Container */}
                  <div className="relative aspect-[3/4] bg-slate-100 overflow-hidden border-b border-gray-100">
                    <img
                      src={template.thumbnail}
                      alt={template.name}
                      loading="lazy"
                      className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                    />
                    
                    {/* ATS Badge */}
                    <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                      {template.isAts ? (
                        <span className="px-2.5 py-1 bg-emerald-600/90 backdrop-blur-xs text-white text-[10px] font-black uppercase rounded-lg shadow-xs flex items-center gap-1">
                          <Check className="w-3 h-3 stroke-[3]" />
                          100% ATS Safe
                        </span>
                      ) : (
                        <span className="px-2.5 py-1 bg-indigo-600/90 backdrop-blur-xs text-white text-[10px] font-black uppercase rounded-lg shadow-xs">
                          {template.category}
                        </span>
                      )}
                    </div>

                    {/* Hover Overlay with Create Button */}
                    <div className="absolute inset-0 bg-slate-950/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center p-4 backdrop-blur-[2px]">
                      <button
                        type="button"
                        onClick={() => {
                          if (isSignedIn) {
                            onNavigate('Dashboard');
                          } else if (onAuthRequired) {
                            onAuthRequired(null, `Sign in or create your free account to build your resume with the "${template.name}" template.`);
                          } else {
                            onNavigate('SignUp');
                          }
                        }}
                        className="w-full py-3 bg-[#3f37c9] hover:bg-[#4f46e5] text-white rounded-xl font-bold text-xs shadow-xl flex items-center justify-center gap-2 transform translate-y-2 group-hover:translate-y-0 transition-all cursor-pointer"
                      >
                        <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                        <span>Use This Template</span>
                      </button>
                    </div>
                  </div>

                  {/* Card Info & CTA */}
                  <div className="p-4 space-y-3">
                    <div className="flex items-center justify-between">
                      <h4 className="font-extrabold text-sm text-gray-900 font-display">{template.name}</h4>
                      <span className="text-[11px] font-bold text-gray-400 capitalize">{template.layout.replace(/-/g, ' ')}</span>
                    </div>
                    <p className="text-xs text-gray-500 font-medium line-clamp-2 leading-relaxed">
                      {template.description}
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        if (isSignedIn) {
                          onNavigate('Dashboard');
                        } else if (onAuthRequired) {
                          onAuthRequired(null, `Sign in or create your free account to build your resume with the "${template.name}" template.`);
                        } else {
                          onNavigate('SignUp');
                        }
                      }}
                      className="w-full py-2.5 px-3 bg-indigo-50 hover:bg-[#3f37c9] text-[#4f46e5] hover:text-white rounded-xl font-bold text-xs flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                    >
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>Create Your First Resume</span>
                    </button>
                  </div>
                </div>
              ))}
          </div>

          <div className="text-center pt-2">
            <button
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
              className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#3f37c9] hover:bg-[#4f46e5] text-white rounded-xl font-bold text-xs shadow-md hover:shadow-indigo-500/25 transition-all cursor-pointer"
            >
              <Sparkles className="w-4 h-4 text-amber-300" />
              <span>Create Your ATS-Friendly Job-Ready Resume</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* 6 Core Superpowers Feature Grid Section */}
      <section id="feature-superpowers" className="py-20 bg-[#f8f9fa] border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16 space-y-3">
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-[#4f46e5]/10 text-[#4f46e5] text-xs font-extrabold rounded-full border border-[#4f46e5]/20 uppercase tracking-wider">
              <Bolt className="w-3.5 h-3.5 fill-[#4f46e5]" />
              Supercharge Your Job Search
            </div>
            <h2 className="text-3xl md:text-4xl font-extrabold font-display text-gray-900 leading-tight">
              Everything You Need to Land Your Next Role
            </h2>
            <p className="text-gray-500 max-w-2xl mx-auto font-semibold text-sm md:text-base">
              JobMerge brings together live job feeds, 9 recruiter-tested ATS resume templates, automated application tools, and salary intelligence into one seamless workspace.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Superpower 1: 50+ Job Aggregator */}
            <div className="bg-white p-8 rounded-3xl border border-gray-200/80 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group flex flex-col justify-between">
              <div className="space-y-4">
                <div className="w-14 h-14 bg-indigo-50 text-[#4f46e5] rounded-2xl flex items-center justify-center border border-indigo-100 group-hover:scale-110 transition-transform">
                  <Globe className="w-7 h-7" />
                </div>
                <div className="inline-flex items-center gap-1 text-[10px] font-black uppercase tracking-wider text-indigo-600 bg-indigo-50 px-2.5 py-1 rounded-full border border-indigo-100">
                  50+ Global Portals
                </div>
                <h3 className="text-xl font-extrabold text-gray-900 font-display">Unified Multi-Site Aggregator</h3>
                <p className="text-xs text-gray-500 font-semibold leading-relaxed">
                  Search LinkedIn, Indeed, Glassdoor, ZipRecruiter, Upwork & 45+ hiring platforms simultaneously in a single real-time feed with zero duplicates.
                </p>
              </div>
              <div className="pt-6">
                <button onClick={() => handleFeatureClick('Dashboard')} className="text-xs font-extrabold text-[#4f46e5] hover:underline flex items-center gap-1 group-hover:gap-2 transition-all cursor-pointer">
                  Explore Live Aggregator <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Superpower 2: Unstoppable Auto Apply Bot */}
            <div className="bg-white p-8 rounded-3xl border border-gray-200/80 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group flex flex-col justify-between relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-purple-500/10 to-transparent rounded-bl-full pointer-events-none"></div>
              <div className="space-y-4 relative">
                <div className="w-14 h-14 bg-purple-50 text-purple-600 rounded-2xl flex items-center justify-center border border-purple-100 group-hover:scale-110 transition-transform">
                  <Bot className="w-7 h-7" />
                </div>
                <div className="inline-flex items-center gap-1 text-[10px] font-black uppercase tracking-wider text-purple-600 bg-purple-50 px-2.5 py-1 rounded-full border border-purple-100">
                  Chrome Extension Sync
                </div>
                <h3 className="text-xl font-extrabold text-gray-900 font-display">Unstoppable Auto-Apply Bot</h3>
                <p className="text-xs text-gray-500 font-semibold leading-relaxed">
                  Submit 50+ targeted applications with 1 click. Watch live SSE progress logs stream applications directly into employers' career portals.
                </p>
              </div>
              <div className="pt-6 relative">
                <button onClick={() => handleFeatureClick('Dashboard')} className="text-xs font-extrabold text-purple-600 hover:underline flex items-center gap-1 group-hover:gap-2 transition-all cursor-pointer">
                  Try Auto-Apply Bot <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Superpower 3: 9 ATS Resume Templates */}
            <div className="bg-white p-8 rounded-3xl border border-gray-200/80 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group flex flex-col justify-between">
              <div className="space-y-4">
                <div className="w-14 h-14 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center border border-emerald-100 group-hover:scale-110 transition-transform">
                  <FileText className="w-7 h-7" />
                </div>
                <div className="inline-flex items-center gap-1 text-[10px] font-black uppercase tracking-wider text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-100">
                  Recruiter Vetted
                </div>
                <h3 className="text-xl font-extrabold text-gray-900 font-display">9 World-Class ATS Templates</h3>
                <p className="text-xs text-gray-500 font-semibold leading-relaxed">
                  Choose from Executive CEO, Harvard/Ivy League, Tech Engineer ATS, Corporate PM, and Modern Split Sidebar templates with 1-click PDF download.
                </p>
              </div>
              <div className="pt-6">
                <button onClick={() => handleFeatureClick('Dashboard')} className="text-xs font-extrabold text-emerald-600 hover:underline flex items-center gap-1 group-hover:gap-2 transition-all cursor-pointer">
                  Build ATS Resume <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Superpower 4: Application Pipeline */}
            <div className="bg-white p-8 rounded-3xl border border-gray-200/80 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group flex flex-col justify-between">
              <div className="space-y-4">
                <div className="w-14 h-14 bg-amber-50 text-amber-600 rounded-2xl flex items-center justify-center border border-amber-100 group-hover:scale-110 transition-transform">
                  <Layers className="w-7 h-7" />
                </div>
                <div className="inline-flex items-center gap-1 text-[10px] font-black uppercase tracking-wider text-amber-600 bg-amber-50 px-2.5 py-1 rounded-full border border-amber-100">
                  Kanban Board
                </div>
                <h3 className="text-xl font-extrabold text-gray-900 font-display">Kanban Application Tracker</h3>
                <p className="text-xs text-gray-500 font-semibold leading-relaxed">
                  Track every submission through Saved, Applied, Interviewing, and Offer stages with custom follow-up dates and interviewer notes.
                </p>
              </div>
              <div className="pt-6">
                <button onClick={() => handleFeatureClick('Dashboard')} className="text-xs font-extrabold text-amber-600 hover:underline flex items-center gap-1 group-hover:gap-2 transition-all cursor-pointer">
                  View Pipeline Board <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Superpower 5: Salary Analytics */}
            <div className="bg-white p-8 rounded-3xl border border-gray-200/80 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group flex flex-col justify-between">
              <div className="space-y-4">
                <div className="w-14 h-14 bg-teal-50 text-teal-600 rounded-2xl flex items-center justify-center border border-teal-100 group-hover:scale-110 transition-transform">
                  <BarChart3 className="w-7 h-7" />
                </div>
                <div className="inline-flex items-center gap-1 text-[10px] font-black uppercase tracking-wider text-teal-600 bg-teal-50 px-2.5 py-1 rounded-full border border-teal-100">
                  Compensation Benchmarks
                </div>
                <h3 className="text-xl font-extrabold text-gray-900 font-display">Salary & Equity Insights</h3>
                <p className="text-xs text-gray-500 font-semibold leading-relaxed">
                  Access verified pay ranges across 25+ tech and corporate roles. Compare base salary, stock options, performance bonuses, and remote stipends.
                </p>
              </div>
              <div className="pt-6">
                <button onClick={() => handleFeatureClick('Dashboard')} className="text-xs font-extrabold text-teal-600 hover:underline flex items-center gap-1 group-hover:gap-2 transition-all cursor-pointer">
                  Calculate Salary Bands <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Superpower 6: SSL Shield Guard */}
            <div className="bg-white p-8 rounded-3xl border border-gray-200/80 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group flex flex-col justify-between">
              <div className="space-y-4">
                <div className="w-14 h-14 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center border border-blue-100 group-hover:scale-110 transition-transform">
                  <ShieldCheck className="w-7 h-7" />
                </div>
                <div className="inline-flex items-center gap-1 text-[10px] font-black uppercase tracking-wider text-blue-600 bg-blue-50 px-2.5 py-1 rounded-full border border-blue-100">
                  OAuth 2.0 & SSL
                </div>
                <h3 className="text-xl font-extrabold text-gray-900 font-display">Safe External Redirect Shield</h3>
                <p className="text-xs text-gray-500 font-semibold leading-relaxed">
                  256-Bit SSL protection validates link protocols before redirecting to official company hiring portals with noopener, noreferrer headers.
                </p>
              </div>
              <div className="pt-6">
                <button onClick={() => handleFeatureClick('Dashboard')} className="text-xs font-extrabold text-blue-600 hover:underline flex items-center gap-1 group-hover:gap-2 transition-all cursor-pointer">
                  Learn About Security <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How JobMerge Works: 3-Step Guided Workflow */}
      <section className="py-20 bg-white border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16 space-y-3">
            <span className="px-3.5 py-1 rounded-full bg-indigo-50 text-[#4f46e5] text-xs font-black uppercase tracking-wider border border-indigo-100">
              ⚡ Streamlined Workflow
            </span>
            <h2 className="text-3xl md:text-4xl font-black font-display text-gray-900 tracking-tight leading-tight">
              How JobMerge Lands You Interviews
            </h2>
            <p className="text-gray-500 max-w-xl mx-auto font-semibold text-sm leading-relaxed">
              From crafting your ATS-optimized resume to automating submissions across 50+ job portals in 3 straightforward steps.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            {/* Step 1 */}
            <div className="bg-gradient-to-b from-gray-50/80 to-white p-8 rounded-3xl border border-gray-200/80 shadow-xs hover:shadow-lg hover:border-indigo-200 transition-all duration-300 flex flex-col justify-between relative group">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 bg-indigo-50 text-[#4f46e5] rounded-2xl flex items-center justify-center border border-indigo-100 font-black text-lg group-hover:scale-105 transition-transform">
                    01
                  </div>
                  <span className="text-[10px] font-black uppercase tracking-wider bg-indigo-100/70 text-indigo-700 px-2.5 py-1 rounded-full">
                    Resume Tailoring
                  </span>
                </div>
                <h3 className="text-xl font-black font-display text-gray-900">Build Your ATS Resume</h3>
                <p className="text-xs text-gray-500 font-semibold leading-relaxed">
                  Choose from 9 recruiter-tested single-column templates. Our AI scans target job descriptions and aligns your skills, experience, and keywords for a guaranteed 95%+ ATS pass rate.
                </p>
              </div>
              <div className="pt-6 border-t border-gray-100/80 flex items-center justify-between text-xs font-bold text-gray-400">
                <span>Workday • Greenhouse • Lever Safe</span>
                <Check className="w-4 h-4 text-emerald-600 stroke-[3]" />
              </div>
            </div>

            {/* Step 2 */}
            <div className="bg-gradient-to-b from-gray-50/80 to-white p-8 rounded-3xl border border-gray-200/80 shadow-xs hover:shadow-lg hover:border-indigo-200 transition-all duration-300 flex flex-col justify-between relative group">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 bg-purple-50 text-purple-600 rounded-2xl flex items-center justify-center border border-purple-100 font-black text-lg group-hover:scale-105 transition-transform">
                    02
                  </div>
                  <span className="text-[10px] font-black uppercase tracking-wider bg-purple-100/70 text-purple-700 px-2.5 py-1 rounded-full">
                    Smart Aggregator
                  </span>
                </div>
                <h3 className="text-xl font-black font-display text-gray-900">Explore 50+ Live Portals</h3>
                <p className="text-xs text-gray-500 font-semibold leading-relaxed">
                  Search millions of openings aggregated across LinkedIn, Indeed, Glassdoor, ZipRecruiter, and remote job boards in a single unified feed with zero duplicate postings.
                </p>
              </div>
              <div className="pt-6 border-t border-gray-100/80 flex items-center justify-between text-xs font-bold text-gray-400">
                <span>Real-Time Deduped Feed</span>
                <Check className="w-4 h-4 text-emerald-600 stroke-[3]" />
              </div>
            </div>

            {/* Step 3 */}
            <div className="bg-gradient-to-b from-gray-50/80 to-white p-8 rounded-3xl border border-gray-200/80 shadow-xs hover:shadow-lg hover:border-indigo-200 transition-all duration-300 flex flex-col justify-between relative group">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center border border-emerald-100 font-black text-lg group-hover:scale-105 transition-transform">
                    03
                  </div>
                  <span className="text-[10px] font-black uppercase tracking-wider bg-emerald-100/70 text-emerald-700 px-2.5 py-1 rounded-full">
                    Auto-Apply
                  </span>
                </div>
                <h3 className="text-xl font-black font-display text-gray-900">1-Click Auto Application</h3>
                <p className="text-xs text-gray-500 font-semibold leading-relaxed">
                  Activate our browser auto-apply extension to submit 50+ customized applications directly into career portals while tracking real-time status in your Kanban pipeline board.
                </p>
              </div>
              <div className="pt-6 border-t border-gray-100/80 flex items-center justify-between text-xs font-bold text-gray-400">
                <span>Kanban Pipeline Tracking</span>
                <Check className="w-4 h-4 text-emerald-600 stroke-[3]" />
              </div>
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

              <button
                type="button"
                onClick={() => onNavigate('SignUp')}
                className="w-full py-3.5 bg-white border border-gray-300 hover:bg-gray-100 text-gray-900 rounded-2xl text-xs font-black transition-all cursor-pointer shadow-xs text-center"
              >
                Get Started Free
              </button>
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

              <button
                type="button"
                onClick={() => onNavigate('SignUp')}
                className="w-full py-3.5 bg-[#4f46e5] hover:bg-[#3f37c9] text-white rounded-2xl text-xs font-black shadow-md shadow-[#4f46e5]/20 transition-all cursor-pointer text-center active:scale-98"
              >
                Join Pro Early Access →
              </button>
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

              <button
                type="button"
                onClick={() => onNavigate('SignUp')}
                className="w-full py-3.5 bg-gray-900 hover:bg-black text-white rounded-2xl text-xs font-black transition-all cursor-pointer shadow-xs text-center"
              >
                Claim Early VIP Spot
              </button>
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
              <button 
                type="button"
                onClick={() => onNavigate('SignUp')}
                className="w-full md:w-auto px-8 py-3.5 bg-white text-indigo-700 hover:bg-slate-50 rounded-xl font-black text-xs sm:text-sm hover:shadow-xl transition-all flex items-center justify-center gap-2 cursor-pointer active:scale-98"
                id="cta-signup-btn"
              >
                <span>Get Started Free</span>
                <ArrowRight className="w-4 h-4" />
              </button>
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
      <footer className="bg-white border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-6 pt-12 pb-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 mb-12">
            <div className="md:col-span-4 space-y-4">
              <button 
                onClick={() => onNavigate('Landing')}
                className="flex items-center gap-2 text-left cursor-pointer focus:outline-none group"
              >
                <img 
                  src="/jobmerge-icon.svg" 
                  alt="JobMerge Logo" 
                  className="h-9 w-auto object-contain group-hover:scale-105 transition-transform" 
                />
                <span className="font-extrabold text-xl text-gray-900 tracking-tight font-display font-black">JobMerge</span>
              </button>
              <p className="text-gray-400 text-xs font-bold leading-relaxed max-w-xs">
                Simplifying the job search by aggregating the world's best opportunities into one powerful interface.
              </p>
              <div className="flex gap-3">
                <button onClick={() => setActiveModal('security')} className="w-8 h-8 bg-gray-50 text-gray-400 rounded-lg flex items-center justify-center hover:bg-[#4f46e5] hover:text-white transition-all border border-gray-100 cursor-pointer" title="Security Center">
                  <ShieldCheck className="w-4 h-4" />
                </button>
                <button onClick={() => setActiveModal('contact')} className="w-8 h-8 bg-gray-50 text-gray-400 rounded-lg flex items-center justify-center hover:bg-[#4f46e5] hover:text-white transition-all border border-gray-100 cursor-pointer" title="Contact Us">
                  <MessageSquare className="w-4 h-4" />
                </button>
                <button onClick={() => setActiveModal('contact')} className="w-8 h-8 bg-gray-50 text-gray-400 rounded-lg flex items-center justify-center hover:bg-[#4f46e5] hover:text-white transition-all border border-gray-100 cursor-pointer" title="Support Mail">
                  <Mail className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="md:col-span-2 space-y-3">
              <h4 className="font-black text-gray-900 text-xs uppercase tracking-wider">Product</h4>
              <ul className="space-y-2">
                <li><button type="button" onClick={() => handleFeatureClick('Dashboard')} className="text-gray-400 text-xs font-bold hover:text-[#4f46e5] cursor-pointer">Find Jobs</button></li>
                <li><button type="button" onClick={() => handleFeatureClick('Dashboard')} className="text-gray-400 text-xs font-bold hover:text-[#4f46e5] cursor-pointer">Salaries</button></li>
                <li><button type="button" onClick={() => handleFeatureClick('Dashboard')} className="text-gray-400 text-xs font-bold hover:text-[#4f46e5] cursor-pointer">AI Matching</button></li>
                <li><button type="button" onClick={() => onNavigate('Portfolios')} className="text-gray-400 text-xs font-bold hover:text-[#4f46e5] cursor-pointer flex items-center gap-1.5"><span>Portfolio Prompts</span><span className="text-[9px] bg-indigo-50 text-indigo-600 px-1 py-0.2 rounded font-black uppercase">New</span></button></li>
                <li><button type="button" onClick={() => setActiveModal('security')} className="text-gray-400 text-xs font-bold hover:text-[#4f46e5] cursor-pointer">Security Shield</button></li>
              </ul>
            </div>

            <div className="md:col-span-2 space-y-3">
              <h4 className="font-black text-gray-900 text-xs uppercase tracking-wider">Company & Legal</h4>
              <ul className="space-y-2">
                <li><button type="button" onClick={() => handleFeatureClick('feature-superpowers')} className="text-gray-400 text-xs font-bold hover:text-[#4f46e5] cursor-pointer">About Us</button></li>
                <li><button type="button" onClick={() => handleFeatureClick(undefined, 'Dashboard')} className="text-gray-400 text-xs font-bold hover:text-[#4f46e5] cursor-pointer">Careers</button></li>
                <li><button type="button" onClick={() => setActiveModal('employers')} className="text-gray-400 text-xs font-bold hover:text-[#4f46e5] cursor-pointer">For Employers</button></li>
                <li><Link href="/privacy" className="text-gray-400 text-xs font-bold hover:text-[#4f46e5] transition-colors block">Privacy Policy</Link></li>
                <li><Link href="/terms" className="text-gray-400 text-xs font-bold hover:text-[#4f46e5] transition-colors block">Terms of Service</Link></li>
                <li><Link href="/refund-policy" className="text-gray-400 text-xs font-bold hover:text-[#4f46e5] transition-colors block">Refund Policy</Link></li>
                <li><Link href="/contact" className="text-gray-400 text-xs font-bold hover:text-[#4f46e5] transition-colors block">Contact Support</Link></li>
              </ul>
            </div>

            <div className="md:col-span-4 space-y-3.5">
              <h4 className="font-black text-gray-900 text-xs uppercase tracking-wider">Subscribe to our newsletter</h4>
              <p className="text-gray-400 text-xs font-bold leading-relaxed">Get the latest job trends and insights delivered to your inbox.</p>
              
              {newsletterError && (
                <div className="p-2.5 bg-red-50 text-red-700 text-xs rounded-xl border border-red-200 font-bold flex items-center gap-1.5" role="alert" aria-live="polite">
                  <ShieldAlert className="w-4 h-4 shrink-0 text-red-600" />
                  <span>{newsletterError}</span>
                </div>
              )}

              {newsletterSubscribed ? (
                <div className="bg-green-50 text-green-700 text-xs p-3 rounded-xl border border-green-200 font-bold flex items-center justify-between gap-2" role="status" aria-live="polite">
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 stroke-[3] text-emerald-600 shrink-0" />
                    <span>Awesome! You've successfully subscribed to our weekly newsletter.</span>
                  </div>
                  <button 
                    type="button" 
                    onClick={() => setNewsletterSubscribed(false)} 
                    className="text-xs text-green-800 underline hover:no-underline font-semibold cursor-pointer shrink-0"
                  >
                    Subscribe another
                  </button>
                </div>
              ) : (
                <form onSubmit={handleNewsletterSubscribe} className="flex gap-2" id="newsletter-form">
                  <label htmlFor="footer-newsletter-email" className="sr-only">
                    Email address for weekly newsletter
                  </label>
                  <input 
                    id="footer-newsletter-email"
                    name="newsletterEmail"
                    aria-label="Email address for weekly newsletter"
                    className="flex-1 bg-gray-50 border border-gray-200/80 rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-[#4f46e5] text-xs font-semibold text-gray-800 placeholder-gray-400 shadow-inner" 
                    placeholder="Enter your email" 
                    type="email" 
                    value={emailInput}
                    onChange={(e) => setEmailInput(e.target.value)}
                    required
                  />
                  <button 
                    type="submit"
                    disabled={isSubscribing}
                    className="px-4 py-2.5 bg-[#4f46e5] text-white rounded-xl font-bold text-xs hover:bg-[#3f37c9] disabled:opacity-75 shadow-md shadow-[#4f46e5]/10 active:scale-[0.98] transition-all flex items-center gap-1.5 cursor-pointer"
                  >
                    {isSubscribing ? (
                      <div className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    ) : (
                      <>
                        <span>Join</span>
                        <Send className="w-3.5 h-3.5" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>

          <div className="pt-6 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center gap-3">
            <p className="text-gray-400 text-[11px] font-bold">© 2026 JobMerge Inc. All rights reserved.</p>
            <div className="flex flex-wrap justify-center gap-5 text-[11px] font-bold text-gray-400 items-center">
              <Link href="/privacy" className="hover:text-[#4f46e5] transition-colors cursor-pointer">Privacy Policy</Link>
              <Link href="/terms" className="hover:text-[#4f46e5] transition-colors cursor-pointer">Terms of Service</Link>
              <Link href="/refund-policy" className="hover:text-[#4f46e5] transition-colors cursor-pointer">Refund Policy</Link>
              <Link href="/cookies" className="hover:text-[#4f46e5] transition-colors cursor-pointer">Cookie Settings</Link>
              <Link href="/contact" className="hover:text-[#4f46e5] transition-colors cursor-pointer">Contact Support</Link>
              <span className="text-gray-200">|</span>
              <button onClick={() => setActiveModal('security')} className="hover:text-emerald-600 text-emerald-600 font-extrabold transition-colors cursor-pointer uppercase tracking-wider text-[10px] flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5" /> Security Shield
              </button>

            </div>
          </div>
        </div>
      </footer>

      {/* ---------------------------------------------------- */}
      {/* SECURITY & COMPLIANCE MODAL DIALOGS                  */}
      {/* ---------------------------------------------------- */}

      {/* 1. Privacy Policy Modal */}
      {activeModal === 'privacy' && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in">
          <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[85vh] flex flex-col shadow-2xl border border-gray-200/80 overflow-hidden">
            <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-extrabold text-gray-900 text-lg font-display">Privacy Policy & Data Security</h3>
                  <p className="text-gray-400 text-xs font-semibold">Last updated: October 2026</p>
                </div>
              </div>
              <button onClick={() => setActiveModal(null)} className="p-2 text-gray-400 hover:text-gray-600 rounded-xl hover:bg-gray-100 transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 overflow-y-auto space-y-4 text-xs text-gray-600 leading-relaxed font-medium">
              <h4 className="font-bold text-gray-900 text-sm">1. Data Ownership & Confidentiality</h4>
              <p>JobMerge respects your privacy. Your resume data, contact info, and job search preferences belong exclusively to you. We do not sell your candidate profile data to third-party ad networks or brokers.</p>
              <h4 className="font-bold text-gray-900 text-sm">2. AI & Parsing Data Retention</h4>
              <p>All automated resume extraction and keyword match processing is performed using encrypted transmission pipelines. Resume text stored locally in your browser workspace remains private to your device.</p>
              <h4 className="font-bold text-gray-900 text-sm">3. Compliance Standards</h4>
              <p>We comply with GDPR and CCPA standards. You maintain the right to delete, export, or modify your stored credentials and resume data at any time through your Account Settings.</p>
            </div>
            <div className="p-4 border-t border-gray-100 bg-gray-50 flex justify-between items-center">
              <Link href="/privacy" className="text-xs font-bold text-indigo-600 hover:text-indigo-800 flex items-center gap-1">
                <span>View Full Privacy Document</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
              <button onClick={() => setActiveModal(null)} className="px-6 py-2 bg-gray-900 text-white rounded-xl font-bold text-xs hover:bg-gray-800 transition-colors cursor-pointer">
                Close Policy
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 2. Terms of Service Modal */}
      {activeModal === 'terms' && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in">
          <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[85vh] flex flex-col shadow-2xl border border-gray-200/80 overflow-hidden">
            <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold">
                  <FileText className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-extrabold text-gray-900 text-lg font-display">Terms of Service</h3>
                  <p className="text-gray-400 text-xs font-semibold">User agreement & acceptable use guidelines</p>
                </div>
              </div>
              <button onClick={() => setActiveModal(null)} className="p-2 text-gray-400 hover:text-gray-600 rounded-xl hover:bg-gray-100 transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 overflow-y-auto space-y-4 text-xs text-gray-600 leading-relaxed font-medium">
              <h4 className="font-bold text-gray-900 text-sm">1. Platform Services</h4>
              <p>JobMerge provides AI-powered resume building, job aggregation, and automated application tooling. By accessing JobMerge, you agree to comply with fair usage standards.</p>
              <h4 className="font-bold text-gray-900 text-sm">2. Automated Application & Browser Extensions</h4>
              <p>Users utilizing the JobMerge Auto Apply extension must ensure that all candidate information submitted to employer career portals is truthful, accurate, and up-to-date.</p>
              <h4 className="font-bold text-gray-900 text-sm">3. Prohibited Activities</h4>
              <p>Scraping JobMerge proprietary APIs, brute-forcing authorization gateways, or distributing malicious payloads through candidate uploads will result in immediate permanent account termination.</p>
            </div>
            <div className="p-4 border-t border-gray-100 bg-gray-50 flex justify-between items-center">
              <Link href="/terms" className="text-xs font-bold text-blue-600 hover:text-blue-800 flex items-center gap-1">
                <span>View Full Terms of Service</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
              <button onClick={() => setActiveModal(null)} className="px-6 py-2 bg-gray-900 text-white rounded-xl font-bold text-xs hover:bg-gray-800 transition-colors cursor-pointer">
                I Understand & Agree
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 3. Cookie Preference Settings Modal */}
      {activeModal === 'cookies' && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in">
          <div className="bg-white rounded-3xl max-w-xl w-full flex flex-col shadow-2xl border border-gray-200/80 overflow-hidden">
            <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center font-bold">
                  <Lock className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-extrabold text-gray-900 text-lg font-display">Cookie Preferences</h3>
                  <p className="text-gray-400 text-xs font-semibold">Manage your tracking & storage consent</p>
                </div>
              </div>
              <button onClick={() => setActiveModal(null)} className="p-2 text-gray-400 hover:text-gray-600 rounded-xl hover:bg-gray-100 transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 space-y-4 text-xs">
              {cookieSaved && (
                <div className="p-3 bg-emerald-50 text-emerald-700 font-bold rounded-xl border border-emerald-200 flex items-center gap-2">
                  <Check className="w-4 h-4 stroke-[3]" />
                  Your cookie preferences have been successfully updated!
                </div>
              )}
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-xl border border-gray-100">
                <div>
                  <h4 className="font-bold text-gray-900">Essential System Cookies</h4>
                  <p className="text-gray-500 text-[11px]">Required for login, navigation state, and security authentication.</p>
                </div>
                <span className="text-xs font-extrabold text-indigo-600 uppercase tracking-wider bg-indigo-50 px-2.5 py-1 rounded-lg">Always Active</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-xl border border-gray-100">
                <div>
                  <h4 className="font-bold text-gray-900">Analytics & Diagnostics</h4>
                  <p className="text-gray-500 text-[11px]">Helps us analyze site performance and fix application crashes.</p>
                </div>
                <input 
                  type="checkbox" 
                  checked={cookiePrefs.analytics} 
                  onChange={(e) => setCookiePrefs({...cookiePrefs, analytics: e.target.checked})} 
                  className="w-4 h-4 rounded text-indigo-600 focus:ring-indigo-500 cursor-pointer"
                />
              </div>
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-xl border border-gray-100">
                <div>
                  <h4 className="font-bold text-gray-900">Personalization & Workspace Memory</h4>
                  <p className="text-gray-500 text-[11px]">Saves your default job filters and preferred layout views.</p>
                </div>
                <input 
                  type="checkbox" 
                  checked={cookiePrefs.functional} 
                  onChange={(e) => setCookiePrefs({...cookiePrefs, functional: e.target.checked})} 
                  className="w-4 h-4 rounded text-indigo-600 focus:ring-indigo-500 cursor-pointer"
                />
              </div>
            </div>
            <div className="p-4 border-t border-gray-100 bg-gray-50 flex justify-between items-center gap-2">
              <Link href="/cookies" className="text-xs font-bold text-amber-700 hover:text-amber-900 flex items-center gap-1">
                <span>View Full Cookie Policy</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
              <button 
                onClick={() => { setCookieSaved(true); setTimeout(() => setActiveModal(null), 1200); }} 
                className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold text-xs transition-colors shadow-md shadow-indigo-600/10 cursor-pointer"
              >
                Save Preferences
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 4. Contact & Support Modal */}
      {activeModal === 'contact' && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in">
          <div className="bg-white rounded-3xl max-w-lg w-full flex flex-col shadow-2xl border border-gray-200/80 overflow-hidden">
            <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center font-bold">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-extrabold text-gray-900 text-lg font-display">Contact & Security Support</h3>
                  <p className="text-gray-400 text-xs font-semibold">We respond to candidate inquiries within 24h</p>
                </div>
              </div>
              <button onClick={() => setActiveModal(null)} className="p-2 text-gray-400 hover:text-gray-600 rounded-xl hover:bg-gray-100 transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>
            {contactSuccess ? (
              <div className="p-8 text-center space-y-3">
                <div className="w-12 h-12 rounded-2xl bg-green-100 text-green-600 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h4 className="text-lg font-bold text-gray-900">Message Sent Successfully!</h4>
                <p className="text-xs text-gray-500 font-medium">Our engineering and support team has received your ticket and will follow up shortly.</p>
              </div>
            ) : (
              <form onSubmit={handleContactSubmit} className="p-6 space-y-4 text-xs">
                {contactError && (
                  <div className="p-3 bg-red-50 text-red-700 font-bold rounded-xl border border-red-200 flex items-center gap-2">
                    <ShieldAlert className="w-4 h-4 text-red-600 shrink-0" />
                    <span>{contactError}</span>
                  </div>
                )}
                <div className="space-y-1">
                  <label className="font-bold text-gray-700 uppercase text-[10px] tracking-wider">Your Email Address</label>
                  <input 
                    type="email" 
                    required 
                    value={contactEmail} 
                    onChange={(e) => setContactEmail(e.target.value)} 
                    placeholder="name@example.com" 
                    className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 font-semibold focus:outline-none"
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-bold text-gray-700 uppercase text-[10px] tracking-wider">Subject</label>
                  <input 
                    type="text" 
                    required 
                    value={contactSubject} 
                    onChange={(e) => setContactSubject(e.target.value)} 
                    placeholder="Bug report / Feature feedback / Security inquiry" 
                    className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 font-semibold focus:outline-none"
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-bold text-gray-700 uppercase text-[10px] tracking-wider">Detailed Message</label>
                  <textarea 
                    rows={4} 
                    required 
                    value={contactMessage} 
                    onChange={(e) => setContactMessage(e.target.value)} 
                    placeholder="Describe how we can assist you..." 
                    className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 font-semibold focus:outline-none"
                  />
                </div>
                <div className="pt-2 flex justify-end gap-2">
                  <button type="submit" className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold transition-colors cursor-pointer">
                    Submit Ticket
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      {/* 5. Employers & Recruiters Modal */}
      {activeModal === 'employers' && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in">
          <div className="bg-white rounded-3xl max-w-xl w-full flex flex-col shadow-2xl border border-gray-200/80 overflow-hidden">
            <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold">
                  <Building2 className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-extrabold text-gray-900 text-lg font-display">JobMerge Enterprise for Employers</h3>
                  <p className="text-gray-400 text-xs font-semibold">Connect directly with vetted tech talent</p>
                </div>
              </div>
              <button onClick={() => setActiveModal(null)} className="p-2 text-gray-400 hover:text-gray-600 rounded-xl hover:bg-gray-100 transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 space-y-4 text-xs text-gray-600 font-medium">
              <div className="p-4 bg-emerald-50/60 border border-emerald-200/80 rounded-2xl space-y-2">
                <h4 className="font-bold text-emerald-950 text-sm">Direct Employer Job Sync</h4>
                <p className="text-emerald-800 leading-relaxed">
                  Post high-priority openings directly into the JobMerge AI Matching engine to receive pre-ranked, keyword-validated candidate applications.
                </p>
              </div>
              <div className="space-y-2">
                <h4 className="font-bold text-gray-900 text-xs uppercase tracking-wider">Enterprise Features</h4>
                <ul className="space-y-2 text-gray-700">
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" /> Verified Candidate Pool with ATS-compatible resumes</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" /> Automated interview scheduling integration</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" /> Enterprise SLA & dedicated recruitment success manager</li>
                </ul>
              </div>
            </div>
            <div className="p-4 border-t border-gray-100 bg-gray-50 flex justify-between items-center">
              <span className="text-[11px] font-bold text-gray-400">Questions? Contact sales@jobmerge.ai</span>
              <button onClick={() => setActiveModal('contact')} className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-bold text-xs transition-colors cursor-pointer">
                Request Employer Demo
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 6. Security Architecture Shield Modal */}
      {activeModal === 'security' && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in">
          <div className="bg-slate-950 text-slate-100 rounded-3xl max-w-2xl w-full flex flex-col shadow-2xl border border-slate-800 overflow-hidden">
            <div className="p-6 border-b border-slate-800 flex justify-between items-center bg-slate-900/80">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 flex items-center justify-center font-bold">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-extrabold text-white text-lg font-display">JobMerge Security Shield Architecture</h3>
                  <p className="text-slate-400 text-xs font-semibold">OWASP Top 10 defense & Client-side protection status</p>
                </div>
              </div>
              <button onClick={() => setActiveModal(null)} className="p-2 text-slate-400 hover:text-white rounded-xl hover:bg-slate-800 transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 overflow-y-auto space-y-4 text-xs font-medium text-slate-300">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <div className="p-3 bg-slate-900 border border-slate-800 rounded-2xl space-y-1">
                  <div className="text-emerald-400 font-black text-xs flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" /> XSS Sanitized
                  </div>
                  <p className="text-[11px] text-slate-400">Strict HTML stripping on all forms and query parameters.</p>
                </div>
                <div className="p-3 bg-slate-900 border border-slate-800 rounded-2xl space-y-1">
                  <div className="text-emerald-400 font-black text-xs flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" /> URI Sanitization
                  </div>
                  <p className="text-[11px] text-slate-400">Blocks javascript: & data: URI scheme injection attempts.</p>
                </div>
                <div className="p-3 bg-slate-900 border border-slate-800 rounded-2xl space-y-1">
                  <div className="text-emerald-400 font-black text-xs flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Rate Limiting
                  </div>
                  <p className="text-[11px] text-slate-400">Sliding-window throttling on forms and login attempts.</p>
                </div>
              </div>

              <div className="p-4 bg-slate-900/60 border border-slate-800 rounded-2xl space-y-2">
                <h4 className="font-bold text-white text-xs uppercase tracking-wider">Encryption & External Links</h4>
                <p className="text-slate-400 text-xs leading-relaxed">
                  All outbound candidate links utilize strict <code className="text-emerald-400 bg-slate-950 px-1 py-0.5 rounded">rel="noopener noreferrer"</code> attributes with security verification to protect against window opener tab-jacking.
                </p>
              </div>
            </div>
            <div className="p-4 border-t border-slate-800 bg-slate-900/80 flex justify-end">
              <button onClick={() => setActiveModal(null)} className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl font-bold text-xs transition-colors cursor-pointer">
                Close Security Dashboard
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Floating Support Chat & Help Desk Widget */}
      <SupportChatWidget />
    </div>
  );
}
