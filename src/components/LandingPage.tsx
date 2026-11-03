import React, { useState } from 'react';
import { 
  Sun, Search, MapPin, SlidersHorizontal, ArrowRight, Check, 
  Briefcase, Bolt, Users, ShieldCheck, Heart, Sparkles, 
  TrendingUp, Bookmark, MessageSquare, ArrowUpRight, Mail, Send, Globe, ChevronDown, Bell,
  FileText, Cpu, BarChart3, Layers, Bot, CheckCircle2, DollarSign, Activity, FileSpreadsheet, Play, Lock, Laptop, Building2, Menu, X, Key, ExternalLink, ShieldAlert, Compass
} from 'lucide-react';
import { ActiveScreen, Job } from '../types';
import { sanitizeInput, sanitizeUrl, isValidEmail, checkRateLimit } from '../utils/security';
import { PortfoliosShowcaseSection } from './portfolios/PortfoliosShowcaseSection';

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
  const [appliedSearch, setAppliedSearch] = useState<{ query: string; location: string }>({
    query: '',
    location: ''
  });
  const [emailInput, setEmailInput] = useState('');
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);
  const [newsletterError, setNewsletterError] = useState<string | null>(null);
  const [activeCategory, setActiveCategory] = useState<'Students' | 'Freshers' | 'Graduates' | 'Experienced'>('Students');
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

  const hasActiveSearch = Boolean(appliedSearch.query || appliedSearch.location);

  const displayedJobs = jobs.filter((job) => {
    const q = appliedSearch.query.toLowerCase().trim();
    const loc = appliedSearch.location.toLowerCase().trim();

    const matchesQuery = !q ||
      job.title.toLowerCase().includes(q) ||
      job.company.toLowerCase().includes(q) ||
      job.skills.some((skill) => skill.toLowerCase().includes(q)) ||
      (job.description && job.description.toLowerCase().includes(q));

    const matchesLocation = !loc ||
      job.location.toLowerCase().includes(loc) ||
      (loc.includes('remote') && job.workType.toLowerCase().includes('remote'));

    return matchesQuery && matchesLocation;
  });

  const categoryFilteredJobs = hasActiveSearch
    ? (displayedJobs.some(j => j.category === activeCategory)
        ? displayedJobs.filter(j => j.category === activeCategory)
        : displayedJobs)
    : displayedJobs.filter(j => j.category === activeCategory);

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
      return;
    }

    // Guest / Unauthenticated flow: filter jobs on the Landing Page and smoothly scroll to the showcase
    setAppliedSearch({ query: sanitizedSearch, location: sanitizedLoc });
    const el = document.getElementById('jobs-showcase');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handlePopularSearch = (term: string) => {
    const sanitizedTerm = sanitizeInput(term).trim();
    setSearchQuery(sanitizedTerm);
    if (isSignedIn) {
      onSearch(sanitizedTerm, '');
      return;
    }
    setAppliedSearch({ query: sanitizedTerm, location: '' });
    const el = document.getElementById('jobs-showcase');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleClearSearch = () => {
    setSearchQuery('');
    setLocationQuery('');
    setAppliedSearch({ query: '', location: '' });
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
    setNewsletterSubscribed(true);
    setEmailInput('');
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
      <nav className="bg-white/80 backdrop-blur-md sticky top-0 z-50 border-b border-gray-100/80 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-10">
            {/* Logo */}
            <button 
              type="button"
              onClick={() => onNavigate('Landing')}
              className="flex items-center gap-2 cursor-pointer focus:outline-none group"
              id="navbar-logo"
            >
              <img 
                src="/jobmerge-icon.svg" 
                alt="JobMerge Logo" 
                className="h-8 md:h-9 w-auto object-contain group-hover:scale-105 transition-transform" 
              />
              <span className="font-extrabold text-xl text-gray-900 tracking-tight font-display font-black">JobMerge</span>
            </button>

            {/* Menu items */}
            <div className="hidden md:flex items-center gap-7 text-[13px] font-bold text-gray-600">
              <button onClick={() => handleFeatureClick('jobs-showcase')} className="hover:text-[#4f46e5] transition-colors cursor-pointer flex items-center gap-1">
                Find Jobs <ChevronDown className="w-3.5 h-3.5 text-gray-400" />
              </button>
              <button 
                onClick={() => onNavigate('CareerPaths')} 
                className="hover:text-[#4f46e5] transition-colors cursor-pointer flex items-center gap-1.5 text-indigo-600 font-extrabold"
                id="nav-career-paths"
              >
                <Compass className="w-4 h-4 text-[#4f46e5]" />
                <span>Career Paths</span>
              </button>
              <button 
                onClick={() => onNavigate('Portfolios')} 
                className="hover:text-[#4f46e5] transition-colors cursor-pointer flex items-center gap-1.5 text-indigo-600 font-extrabold group"
                id="nav-portfolios"
              >
                <Sparkles className="w-4 h-4 text-[#4f46e5] group-hover:rotate-12 transition-transform" />
                <span>Portfolios</span>
                <span className="text-[10px] font-black bg-indigo-100 text-indigo-700 px-1.5 py-0.5 rounded-full uppercase tracking-wider">New</span>
              </button>
              <button onClick={() => handleFeatureClick('top-companies')} className="hover:text-[#4f46e5] transition-colors cursor-pointer flex items-center gap-1">
                Companies <ChevronDown className="w-3.5 h-3.5 text-gray-400" />
              </button>
              <button onClick={() => handleFeatureClick('feature-superpowers')} className="hover:text-[#4f46e5] transition-colors cursor-pointer flex items-center gap-1">
                Resources <ChevronDown className="w-3.5 h-3.5 text-gray-400" />
              </button>
              <a href="#" className="hover:text-[#4f46e5] transition-colors">For Employers</a>
              <button onClick={() => handleFeatureClick('pricing-section')} className="hover:text-[#4f46e5] transition-colors cursor-pointer">Pricing</button>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-4">
            <button 
              onClick={() => onNavigate('SignIn')}
              className="hidden sm:block px-4 py-2 text-gray-600 font-bold text-[13px] hover:text-[#4f46e5] transition-colors cursor-pointer"
              id="btn-signin-nav"
            >
              Sign in
            </button>
            <button 
              onClick={() => onNavigate('SignUp')}
              className="px-4 sm:px-5 py-2 sm:py-2.5 bg-[#3f37c9] hover:bg-[#4f46e5] text-white rounded-xl font-bold text-xs sm:text-[13px] hover:shadow-lg hover:shadow-[#4f46e5]/20 active:scale-[0.98] transition-all cursor-pointer"
              id="btn-signup-nav"
            >
              Get Started Free
            </button>

            {/* Mobile Nav Hamburger Toggle Button */}
            <button
              onClick={() => setIsMobileNavOpen(!isMobileNavOpen)}
              className="md:hidden p-2 text-gray-700 hover:text-gray-900 rounded-xl hover:bg-gray-100 transition-colors cursor-pointer"
              aria-label="Toggle Menu"
            >
              {isMobileNavOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Slide-Down Dropdown Menu */}
        {isMobileNavOpen && (
          <div className="md:hidden bg-white border-b border-gray-100 px-6 py-4 space-y-3 animate-fade-in shadow-lg">
            <button 
              onClick={() => { handleFeatureClick('jobs-showcase'); setIsMobileNavOpen(false); }}
              className="w-full text-left py-2 text-sm font-bold text-gray-700 hover:text-[#4f46e5] flex items-center justify-between"
            >
              <span>Find Jobs</span>
              <ChevronDown className="w-4 h-4 text-gray-400" />
            </button>
            <button 
              onClick={() => { onNavigate('CareerPaths'); setIsMobileNavOpen(false); }}
              className="w-full text-left py-2 text-sm font-black text-[#4f46e5] hover:text-[#3f37c9] flex items-center justify-between"
              id="mobile-nav-career-paths"
            >
              <span className="flex items-center gap-2">
                <Compass className="w-4 h-4 text-[#4f46e5]" />
                <span>Career Paths</span>
              </span>
              <span className="text-[10px] bg-indigo-50 border border-indigo-200 px-2 py-0.5 rounded-full font-black text-[#4f46e5]">Roadmaps</span>
            </button>
            <button 
              onClick={() => { onNavigate('Portfolios'); setIsMobileNavOpen(false); }}
              className="w-full text-left py-2 text-sm font-black text-[#4f46e5] hover:text-[#3f37c9] flex items-center justify-between"
              id="mobile-nav-portfolios"
            >
              <span className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#4f46e5]" />
                <span>Portfolios (AI Templates)</span>
              </span>
              <span className="text-[10px] bg-indigo-100 text-indigo-700 px-2 py-0.5 rounded-full font-black uppercase">New</span>
            </button>
            <button 
              onClick={() => { handleFeatureClick('top-companies'); setIsMobileNavOpen(false); }}
              className="w-full text-left py-2 text-sm font-bold text-gray-700 hover:text-[#4f46e5] flex items-center justify-between"
            >
              <span>Companies</span>
              <ChevronDown className="w-4 h-4 text-gray-400" />
            </button>
            <button 
              onClick={() => { handleFeatureClick('feature-superpowers'); setIsMobileNavOpen(false); }}
              className="w-full text-left py-2 text-sm font-bold text-gray-700 hover:text-[#4f46e5] flex items-center justify-between"
            >
              <span>Resources</span>
              <ChevronDown className="w-4 h-4 text-gray-400" />
            </button>
            <div className="pt-2 border-t border-gray-100 flex flex-col gap-2">
              <button 
                onClick={() => { onNavigate(isSignedIn ? 'Dashboard' : 'SignIn'); setIsMobileNavOpen(false); }}
                className="w-full py-2.5 text-center text-sm font-bold text-gray-700 hover:text-[#4f46e5] border border-gray-200 rounded-xl"
              >
                {isSignedIn ? 'Dashboard' : 'Sign in'}
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="pt-10 pb-16 max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Content */}
          <div className="lg:col-span-6 space-y-7 animate-fade-in">
            {/* Sun Badge */}
            <div className="flex flex-wrap items-center gap-2">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#4f46e5]/5 text-[#4f46e5] rounded-full border border-[#4f46e5]/10">
                <Sun className="w-4 h-4 text-amber-500 animate-spin-slow" />
                <span className="text-[11px] font-extrabold tracking-wide uppercase">One Search. Every Opportunity.</span>
              </div>
            </div>

            <div className="space-y-4">
              <h1 className="text-4xl md:text-5xl lg:text-[62px] font-extrabold tracking-tight text-gray-900 leading-[1.08] font-display">
                All Jobs.<br />
                One <span className="text-[#4f46e5] relative inline-block">Powerful<span className="absolute bottom-1.5 left-0 w-full h-2.5 bg-[#4f46e5]/10 -z-10 rounded"></span></span> Search.
              </h1>
              <p className="text-[15px] text-gray-500 max-w-lg leading-relaxed font-semibold">
                We collect the best opportunities from LinkedIn, Upstock, Indeed, Glassdoor and 50+ platforms — so you can find the right job faster.
              </p>
            </div>

            {/* Verification Checklist */}
            <div className="flex flex-wrap gap-x-6 gap-y-2">
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 bg-[#4f46e5]/10 rounded-full flex items-center justify-center text-[#4f46e5]">
                  <Check className="w-3.5 h-3.5 stroke-[3]" />
                </div>
                <span className="text-[13px] font-bold text-gray-700">50+ Job Sources</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 bg-[#4f46e5]/10 rounded-full flex items-center justify-center text-[#4f46e5]">
                  <Check className="w-3.5 h-3.5 stroke-[3]" />
                </div>
                <span className="text-[13px] font-bold text-gray-700">Real-time Updates</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 bg-[#4f46e5]/10 rounded-full flex items-center justify-center text-[#4f46e5]">
                  <Check className="w-3.5 h-3.5 stroke-[3]" />
                </div>
                <span className="text-[13px] font-bold text-gray-700">Smarter Matching</span>
              </div>
            </div>

            {/* Interactive Search Bar */}
            <form 
              onSubmit={handleSearchSubmit}
              className="p-1.5 bg-white rounded-2xl shadow-xl shadow-gray-200/50 border border-gray-100 flex flex-col md:flex-row items-center gap-2 hover:border-gray-200 focus-within:border-[#4f46e5] focus-within:ring-4 focus-within:ring-[#4f46e5]/5 transition-all duration-300"
              id="hero-search-form"
            >
              <div className="flex-1 flex items-center px-3.5 w-full gap-2">
                <Search className="text-gray-400 w-4.5 h-4.5 shrink-0" />
                <input 
                  className="w-full border-none focus:outline-none focus:ring-0 text-[13px] py-2 text-gray-800 placeholder-gray-400 bg-transparent font-semibold" 
                  placeholder="Job title, keyword or company" 
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  id="hero-search-input"
                />
              </div>
              <div className="hidden md:block w-px h-6 bg-gray-100"></div>
              <div className="flex-1 flex items-center px-3.5 w-full gap-2">
                <MapPin className="text-gray-400 w-4.5 h-4.5 shrink-0" />
                <input 
                  className="w-full border-none focus:outline-none focus:ring-0 text-[13px] py-2 text-gray-800 placeholder-gray-400 bg-transparent font-semibold" 
                  placeholder="Location" 
                  type="text"
                  value={locationQuery}
                  onChange={(e) => setLocationQuery(e.target.value)}
                  id="hero-location-input"
                />
              </div>
              <button 
                type="button"
                onClick={() => {
                  if (isSignedIn) {
                    onNavigate('Dashboard');
                  } else {
                    const el = document.getElementById('jobs-showcase');
                    if (el) {
                      el.scrollIntoView({ behavior: 'smooth' });
                    }
                  }
                }}
                className="flex items-center gap-1.5 px-3 py-2 text-gray-500 font-bold text-[13px] hover:text-[#4f46e5] transition-colors shrink-0 cursor-pointer"
              >
                <SlidersHorizontal className="w-4 h-4" />
                Filters
              </button>
              <button 
                type="submit"
                className="w-full md:w-auto px-6 py-3 bg-[#3f37c9] hover:bg-[#4f46e5] text-white rounded-xl flex items-center justify-center gap-1.5 font-bold text-[13px] whitespace-nowrap active:scale-[0.98] hover:shadow-lg hover:shadow-[#3f37c9]/25 transition-all cursor-pointer"
                id="hero-search-btn"
              >
                Search Jobs
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>

            {/* Popular Searches */}
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="text-gray-400 font-bold uppercase tracking-wider text-[10px]">Popular:</span>
              <button type="button" onClick={() => handlePopularSearch('Software Engineer')} className="px-3 py-1.5 bg-white hover:bg-[#4f46e5] border border-gray-100 hover:text-white rounded-xl font-bold text-gray-600 cursor-pointer transition-all shadow-sm">Software Engineer</button>
              <button type="button" onClick={() => handlePopularSearch('Product Designer')} className="px-3 py-1.5 bg-white hover:bg-[#4f46e5] border border-gray-100 hover:text-white rounded-xl font-bold text-gray-600 cursor-pointer transition-all shadow-sm">Product Designer</button>
              <button type="button" onClick={() => handlePopularSearch('Data Analyst')} className="px-3 py-1.5 bg-white hover:bg-[#4f46e5] border border-gray-100 hover:text-white rounded-xl font-bold text-gray-600 cursor-pointer transition-all shadow-sm">Data Analyst</button>
              <button type="button" onClick={() => handlePopularSearch('UI/UX Designer')} className="px-3 py-1.5 bg-white hover:bg-[#4f46e5] border border-gray-100 hover:text-white rounded-xl font-bold text-gray-600 cursor-pointer transition-all shadow-sm">UI/UX Designer</button>
              <button type="button" onClick={() => handlePopularSearch('Remote')} className="px-3 py-1.5 bg-white hover:bg-[#4f46e5] border border-gray-100 hover:text-white rounded-xl font-bold text-gray-600 cursor-pointer transition-all shadow-sm">Remote Jobs</button>
              <button 
                type="button" 
                onClick={() => {
                  if (isSignedIn) {
                    onNavigate('Dashboard');
                  } else {
                    const el = document.getElementById('jobs-showcase');
                    if (el) {
                      el.scrollIntoView({ behavior: 'smooth' });
                    }
                  }
                }} 
                className="text-[#4f46e5] font-extrabold flex items-center gap-0.5 hover:underline ml-1 cursor-pointer"
              >
                View all <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Right Dashboard Mockup Column */}
          <div className="lg:col-span-6 space-y-6">
            {/* Top Job Sources Component */}
            <div className="bg-[#ffffff] rounded-3xl p-6 border border-gray-200/80 shadow-lg shadow-gray-200/20">
              <div className="flex justify-between items-center mb-5">
                <h3 className="text-sm font-extrabold text-gray-900 font-display">Top job sources</h3>
                <button onClick={() => handleFeatureClick(undefined, 'Dashboard')} className="text-[#353df6] text-xs font-extrabold flex items-center gap-0.5 hover:underline cursor-pointer">
                  View all sources <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
              <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
                {/* LinkedIn */}
                <div className="flex flex-col items-center gap-1.5">
                  <div className="w-14 h-14 bg-white border border-gray-200 hover:border-[#353df6]/30 rounded-2xl flex items-center justify-center shadow-sm hover:shadow-md transition-all cursor-pointer">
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
                  <div className="w-14 h-14 bg-white border border-gray-200 hover:border-[#353df6]/30 rounded-2xl flex items-center justify-center shadow-sm hover:shadow-md transition-all cursor-pointer">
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
                  <div className="w-14 h-14 bg-white border border-gray-200 hover:border-[#353df6]/30 rounded-2xl flex items-center justify-center shadow-sm hover:shadow-md transition-all cursor-pointer">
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
                  <div className="w-14 h-14 bg-white border border-gray-200 hover:border-[#353df6]/30 rounded-2xl flex items-center justify-center shadow-sm hover:shadow-md transition-all cursor-pointer">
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
                  <div className="w-14 h-14 bg-white border border-gray-200 hover:border-[#353df6]/30 rounded-2xl flex items-center justify-center shadow-sm hover:shadow-md transition-all cursor-pointer">
                    <img alt="Monster" className="w-8 h-8 object-contain" src="https://cdn.simpleicons.org/monster/8A2BE2" />
                  </div>
                  <span className="text-[10px] font-extrabold text-gray-500">Monster</span>
                </div>
                {/* More */}
                <div className="flex flex-col items-center gap-1.5">
                  <div className="w-14 h-14 bg-blue-50/50 border border-blue-100 hover:border-[#353df6]/30 rounded-2xl flex items-center justify-center shadow-sm hover:shadow-md transition-all cursor-pointer text-[#353df6] font-black text-lg">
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
                <button onClick={() => handleFeatureClick(undefined, 'Dashboard')} className="mt-6 text-[#353df6] text-xs font-extrabold flex items-center gap-0.5 hover:underline cursor-pointer text-left">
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
                        <stop offset="0%" stopColor="#353df6" stopOpacity="0.15" />
                        <stop offset="100%" stopColor="#353df6" stopOpacity="0" />
                      </linearGradient>
                    </defs>
                    <path d="M 0 25 Q 15 20 30 22 T 60 15 T 80 18 T 100 5" fill="none" stroke="#353df6" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M 0 25 Q 15 20 30 22 T 60 15 T 80 18 T 100 5 L 100 30 L 0 30 Z" fill="url(#chart-grad)" />
                    <circle cx="100" cy="5" r="3" fill="#353df6" />
                    <circle cx="80" cy="18" r="2" fill="#353df6" />
                    <circle cx="60" cy="15" r="2" fill="#353df6" />
                    <circle cx="30" cy="22" r="2" fill="#353df6" />
                    <circle cx="0" cy="25" r="2" fill="#353df6" />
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

            {/* Notification Strip */}
            <div className="bg-[#353df6]/5 rounded-2xl p-4 border border-[#353df6]/10 flex items-center justify-between shadow-sm">
              <div className="flex items-center gap-3 text-[#353df6]">
                <div className="w-8 h-8 bg-[#353df6]/10 rounded-xl flex items-center justify-center">
                  <Bell className="w-4.5 h-4.5 text-[#353df6] stroke-[2.2]" />
                </div>
                <span className="text-xs font-extrabold text-gray-800">New jobs added in last 24 hours</span>
              </div>
              <div className="flex items-center gap-4">
                <span className="text-md font-extrabold text-[#353df6]">1,256</span>
                <button onClick={() => handleFeatureClick(undefined, 'Dashboard')} className="text-[#353df6] text-xs font-extrabold flex items-center gap-0.5 hover:underline cursor-pointer">
                  View all new jobs <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Stats Grid */}
      <section className="py-8 max-w-7xl mx-auto px-6">
        <div className="bg-white rounded-3xl py-6 px-8 border border-gray-200/80 shadow-lg shadow-gray-250/10 grid grid-cols-2 md:grid-cols-5 gap-6 md:gap-4 divide-y md:divide-y-0 md:divide-x divide-gray-100">
          <div className="flex items-center gap-3.5 w-full justify-start md:justify-center p-2 md:p-0">
            <div className="w-11 h-11 bg-[#353df6]/10 rounded-full flex items-center justify-center text-[#353df6] shrink-0">
              <Briefcase className="w-5.5 h-5.5 stroke-[2.2]" />
            </div>
            <div>
              <p className="text-xl font-black text-gray-900 font-display">50+</p>
              <p className="text-[11px] font-bold text-gray-400 uppercase tracking-wide">Job Sources</p>
            </div>
          </div>
          
          <div className="flex items-center gap-3.5 w-full justify-start md:justify-center p-2 md:p-0 pt-4 md:pt-0">
            <div className="w-11 h-11 bg-emerald-500/10 rounded-full flex items-center justify-center text-emerald-600 shrink-0">
              <Bolt className="w-5.5 h-5.5 stroke-[2.2]" />
            </div>
            <div>
              <p className="text-xl font-black text-gray-900 font-display">1M+</p>
              <p className="text-[11px] font-bold text-gray-400 uppercase tracking-wide">Jobs Indexed</p>
            </div>
          </div>

          <div className="flex items-center gap-3.5 w-full justify-start md:justify-center p-2 md:p-0 pt-4 md:pt-0">
            <div className="w-11 h-11 bg-blue-500/10 rounded-full flex items-center justify-center text-blue-600 shrink-0">
              <Users className="w-5.5 h-5.5 stroke-[2.2]" />
            </div>
            <div>
              <p className="text-xl font-black text-gray-900 font-display">500K+</p>
              <p className="text-[11px] font-bold text-gray-400 uppercase tracking-wide">Active Seekers</p>
            </div>
          </div>

          <div className="flex items-center gap-3.5 w-full justify-start md:justify-center p-2 md:p-0 pt-4 md:pt-0">
            <div className="w-11 h-11 bg-orange-500/10 rounded-full flex items-center justify-center text-orange-500 shrink-0">
              <ShieldCheck className="w-5.5 h-5.5 stroke-[2.2]" />
            </div>
            <div>
              <p className="text-xl font-black text-gray-900 font-display">98%</p>
              <p className="text-[11px] font-bold text-gray-400 uppercase tracking-wide">Verified Listings</p>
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
                { name: 'Google', url: 'https://cdn.simpleicons.org/google/4285F4' },
                { name: 'Microsoft', url: 'https://cdn.simpleicons.org/microsoft/00A4EF' },
                { name: 'Apple', url: 'https://cdn.simpleicons.org/apple/000000' },
                { name: 'Amazon', url: 'https://cdn.simpleicons.org/amazon/FF9900' },
                { name: 'Adobe', url: 'https://cdn.simpleicons.org/adobe/FF0000' },
                { name: 'Meta', url: 'https://cdn.simpleicons.org/meta/0668E1' },
                { name: 'Oracle', url: 'https://cdn.simpleicons.org/oracle/F80000' },
                { name: 'IBM', url: 'https://cdn.simpleicons.org/ibm/052FAD' },
                { name: 'Salesforce', url: 'https://cdn.simpleicons.org/salesforce/00A1E0' },
                { name: 'Nvidia', url: 'https://cdn.simpleicons.org/nvidia/76B900' },
                { name: 'SAP', url: 'https://cdn.simpleicons.org/sap/008FD3' },
                { name: 'PayPal', url: 'https://cdn.simpleicons.org/paypal/003087' },
                { name: 'Cisco', url: 'https://cdn.simpleicons.org/cisco/1BA0D7' }
              ]).flat().map((logo, idx) => (
                <div key={idx} className="flex items-center gap-2.5 hover:scale-105 transition-all duration-300 shrink-0 px-2">
                  <img 
                    alt={logo.name} 
                    className="h-8 md:h-9 object-contain" 
                    src={logo.url} 
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = `https://www.google.com/s2/favicons?sz=128&domain=${logo.name.toLowerCase()}.com`;
                    }}
                  />
                  <span className="font-display font-black text-sm md:text-base text-gray-800 tracking-tight">{logo.name}</span>
                </div>
              ))}
            </div>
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

      {/* Interactive Jobs Showcase Section */}
      <section id="jobs-showcase" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12 space-y-3">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#4f46e5]/5 text-[#4f46e5] text-xs font-bold rounded-lg border border-[#4f46e5]/10 uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" />
              Explore Opportunities
            </div>
            <h2 className="text-3xl font-extrabold font-display text-gray-900 leading-tight">
              Tailored Openings for Every Career Stage
            </h2>
            <p className="text-gray-500 max-w-xl mx-auto font-semibold text-sm">
              Discover verified opportunities collected from over 50 platforms, perfectly matching your experience profile.
            </p>

            {/* Experience Category Tabs */}
            <div className="flex flex-wrap justify-center gap-2 pt-6">
              {(['Students', 'Freshers', 'Graduates', 'Experienced'] as const).map((category) => {
                const isActive = activeCategory === category;
                let label = '';
                if (category === 'Students') {
                  label = '🎓 Students (Internships)';
                } else if (category === 'Freshers') {
                  label = '🌱 Freshers (Entry-level)';
                } else if (category === 'Graduates') {
                  label = '🎓 Graduates (Junior Roles)';
                } else {
                  label = '💼 Experienced (Mid-Senior)';
                }

                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setActiveCategory(category)}
                    className={`px-5 py-2.5 rounded-2xl text-xs font-bold transition-all duration-300 cursor-pointer flex items-center gap-1.5 ${
                      isActive
                        ? 'bg-[#3f37c9] text-white shadow-lg shadow-[#3f37c9]/25 scale-[1.02]'
                        : 'bg-gray-50 hover:bg-gray-100 text-gray-600 border border-gray-200/80'
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Search Filter Banner */}
          {hasActiveSearch && (
            <div className="flex flex-wrap items-center justify-between gap-3 bg-indigo-50/80 border border-indigo-100 rounded-2xl p-4 mt-6 text-left">
              <div className="flex items-center gap-2.5 text-xs font-bold text-gray-700">
                <Search className="w-4 h-4 text-[#4f46e5] shrink-0" />
                <span>
                  Showing {categoryFilteredJobs.length} {categoryFilteredJobs.length === 1 ? 'opening' : 'openings'}
                  {appliedSearch.query ? <span> for <span className="text-[#4f46e5] font-extrabold">"{appliedSearch.query}"</span></span> : null}
                  {appliedSearch.location ? <span> in <span className="text-gray-900 font-extrabold">"{appliedSearch.location}"</span></span> : null}
                </span>
              </div>
              <button
                type="button"
                onClick={handleClearSearch}
                className="text-xs font-bold text-[#4f46e5] hover:text-[#3f37c9] hover:underline cursor-pointer flex items-center gap-1 shrink-0"
              >
                <X className="w-3.5 h-3.5" />
                Clear search filter
              </button>
            </div>
          )}

          {/* Job Grid or Empty State */}
          {categoryFilteredJobs.length === 0 ? (
            <div className="text-center py-12 px-4 bg-gray-50 border border-dashed border-gray-200 rounded-3xl space-y-3 mt-8">
              <Search className="w-10 h-10 text-gray-400 mx-auto" />
              <h3 className="text-sm font-extrabold text-gray-800">No matching jobs found</h3>
              <p className="text-xs text-gray-500 font-medium max-w-sm mx-auto">
                We couldn't find any openings matching your search criteria. Try modifying your keywords or clear the filter.
              </p>
              <button
                type="button"
                onClick={handleClearSearch}
                className="mt-2 px-4 py-2 bg-[#4f46e5] hover:bg-[#3f37c9] text-white text-xs font-bold rounded-xl transition-all cursor-pointer"
              >
                Reset search
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
              {categoryFilteredJobs.slice(0, hasActiveSearch ? 6 : 3).map((job) => (
                <div
                  key={job.id}
                  className="bg-white p-6 rounded-3xl border border-gray-200/80 hover:border-gray-200 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between h-full group"
                >
                  <div className="space-y-4">
                    {/* Logo & Bookmark Icon */}
                    <div className="flex justify-between items-start">
                      <div className="w-11 h-11 bg-gray-50 border border-gray-100 rounded-2xl flex items-center justify-center overflow-hidden shrink-0 shadow-inner">
                        <img
                          alt={job.company}
                          className="w-7 h-7 object-contain"
                          src={job.logoUrl}
                          onError={(e) => {
                            (e.target as HTMLImageElement).src = 'https://img.icons8.com/color/48/000000/briefcase.png';
                          }}
                        />
                      </div>
                      <span className="text-[10px] font-extrabold text-[#4f46e5] bg-[#4f46e5]/5 border border-[#4f46e5]/10 px-2.5 py-1 rounded-full uppercase tracking-wider">
                        {job.workType}
                      </span>
                    </div>

                    {/* Job Title & Company */}
                    <div>
                      <h3 className="text-sm font-extrabold text-gray-900 truncate group-hover:text-[#4f46e5] transition-colors duration-200">
                        {job.title}
                      </h3>
                      <p className="text-xs font-semibold text-gray-400 truncate">
                        {job.company} • {job.location}
                      </p>
                    </div>

                    {/* Details Row */}
                    <div className="grid grid-cols-2 gap-2 py-2 border-y border-gray-100 text-[10px] font-bold text-gray-500 uppercase tracking-wide">
                      <div>
                        <span className="text-gray-400 block font-semibold text-[8px] uppercase tracking-widest text-left">Experience</span>
                        <span className="text-gray-700 font-extrabold">{job.experienceRequired}</span>
                      </div>
                      <div>
                        <span className="text-gray-400 block font-semibold text-[8px] uppercase tracking-widest text-left">Stipend/Salary</span>
                        <span className="text-[#4f46e5] font-extrabold text-xs truncate block max-w-full">{job.salaryRange}</span>
                      </div>
                    </div>

                    {/* Skills badges */}
                    <div className="flex flex-wrap gap-1">
                      {job.skills.slice(0, 3).map((skill) => (
                        <span
                          key={skill}
                          className="px-2 py-1 bg-gray-50 border border-gray-100 rounded-lg text-[9px] font-extrabold text-gray-600"
                        >
                          {skill}
                        </span>
                      ))}
                      {job.skills.length > 3 && (
                        <span className="px-2 py-1 bg-gray-50 border border-gray-200/80 rounded-lg text-[9px] font-extrabold text-gray-400">
                          +{job.skills.length - 3} more
                        </span>
                      )}
                    </div>
                  </div>

                  {/* View details Action button */}
                  <div className="pt-5">
                    <button
                      type="button"
                      onClick={() => {
                        if (isSignedIn) {
                          onSelectJob(job);
                        } else {
                          if (onAuthRequired) {
                            onAuthRequired(
                              job,
                              `Create your free account to view full job details and apply directly to ${job.company}.`
                            );
                          } else {
                            onNavigate('SignUp');
                          }
                        }
                      }}
                      className="w-full py-3 bg-[#4f46e5]/5 hover:bg-[#3f37c9] text-[#4f46e5] hover:text-white rounded-2xl text-xs font-bold transition-all duration-300 flex items-center justify-center gap-1.5 cursor-pointer shadow-sm group-hover:shadow-md"
                    >
                      View details & Apply
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Bottom Action callout */}
          <div className="text-center mt-10">
            <button
              type="button"
              onClick={() => {
                if (isSignedIn) {
                  onNavigate('Dashboard');
                } else {
                  if (onAuthRequired) {
                    onAuthRequired(
                      null,
                      "Sign in or create your free account to explore all verified opportunities across 50+ platforms."
                    );
                  } else {
                    onNavigate('SignUp');
                  }
                }
              }}
              className="text-[#4f46e5] text-[13px] font-black inline-flex items-center gap-1 hover:underline cursor-pointer group"
            >
              Explore all {jobs.length} opportunities
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </section>

      {/* Why JobMerge Features Section */}
      <section className="py-20 bg-[#f8f9fa] border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16 space-y-2">
            <h2 className="text-3xl font-extrabold font-display text-gray-900 leading-tight">Why JobMerge?</h2>
            <p className="text-gray-500 max-w-md mx-auto font-semibold text-sm">The tools you need to land your next big role, all in one place.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Feature 1 */}
            <div className="bg-white p-7 rounded-3xl border border-gray-200/80 shadow-md hover:-translate-y-1 transition-transform duration-300">
              <div className="w-10 h-10 bg-blue-50 text-[#3b82f6] rounded-xl flex items-center justify-center mb-5 border border-blue-100">
                <Search className="w-5 h-5 stroke-[2.5]" />
              </div>
              <h3 className="text-sm font-extrabold font-display text-gray-900 mb-2">One Search. Everywhere.</h3>
              <p className="text-gray-400 text-xs leading-relaxed font-semibold">
                Search once and get results from 50+ job platforms.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="bg-white p-7 rounded-3xl border border-gray-200/80 shadow-md hover:-translate-y-1 transition-transform duration-300">
              <div className="w-10 h-10 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center mb-5 border border-emerald-100">
                <SlidersHorizontal className="w-5 h-5 stroke-[2.5]" />
              </div>
              <h3 className="text-sm font-extrabold font-display text-gray-900 mb-2">Smart Filters</h3>
              <p className="text-gray-400 text-xs leading-relaxed font-semibold">
                Filter by salary, experience, skills, location and more.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="bg-white p-7 rounded-3xl border border-gray-200/80 shadow-md hover:-translate-y-1 transition-transform duration-300">
              <div className="w-10 h-10 bg-blue-50 text-blue-500 rounded-xl flex items-center justify-center mb-5 border border-blue-100">
                <Sparkles className="w-5 h-5 stroke-[2.5]" />
              </div>
              <h3 className="text-sm font-extrabold font-display text-gray-900 mb-2">AI Match Score</h3>
              <p className="text-gray-400 text-xs leading-relaxed font-semibold">
                Get AI-powered match score and job recommendations.
              </p>
            </div>

            {/* Feature 4 */}
            <div className="bg-white p-7 rounded-3xl border border-gray-200/80 shadow-md hover:-translate-y-1 transition-transform duration-300">
              <div className="w-10 h-10 bg-orange-50 text-orange-500 rounded-xl flex items-center justify-center mb-5 border border-orange-100">
                <Bell className="w-5 h-5 stroke-[2.5]" />
              </div>
              <h3 className="text-sm font-extrabold font-display text-gray-900 mb-2">Real-time Alerts</h3>
              <p className="text-gray-400 text-xs leading-relaxed font-semibold">
                Get instant alerts for new jobs that match your profile.
              </p>
            </div>

            {/* Feature 5 */}
            <div className="bg-white p-7 rounded-3xl border border-gray-200/80 shadow-md hover:-translate-y-1 transition-transform duration-300">
              <div className="w-10 h-10 bg-rose-50 text-rose-500 rounded-xl flex items-center justify-center mb-5 border border-rose-100">
                <Bookmark className="w-5 h-5 stroke-[2.5]" />
              </div>
              <h3 className="text-sm font-extrabold font-display text-gray-900 mb-2">Save & Track</h3>
              <p className="text-gray-400 text-xs leading-relaxed font-semibold">
                Save jobs and track your applications in one place.
              </p>
            </div>

            {/* Feature 6 */}
            <div className="bg-white p-7 rounded-3xl border border-gray-200/80 shadow-md hover:-translate-y-1 transition-transform duration-300">
              <div className="w-10 h-10 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center mb-5 border border-indigo-100">
                <TrendingUp className="w-5 h-5 stroke-[2.5]" />
              </div>
              <h3 className="text-sm font-extrabold font-display text-gray-900 mb-2">Insights & Trends</h3>
              <p className="text-gray-400 text-xs leading-relaxed font-semibold">
                Explore salary trends, top skills and in-demand roles.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* AI Portfolio Prompt Library Showcase Segment */}
      <PortfoliosShowcaseSection 
        onExploreAll={() => onNavigate('Portfolios')} 
        isSignedIn={isSignedIn}
        onAuthRequired={(msg) => {
          if (onAuthRequired) {
            onAuthRequired(null, msg || "Sign in or create your free account to copy prompts and view component code.");
          } else {
            onNavigate('SignIn');
          }
        }}
      />

      {/* Pricing Section (Free vs Pro vs Enterprise) */}
      <section id="pricing-section" className="py-20 bg-white border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-6 space-y-12">
          {/* Header */}
          <div className="text-center space-y-3 max-w-2xl mx-auto">
            <span className="px-3.5 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-black uppercase tracking-wider border border-emerald-200">
              100% Free VIP Access
            </span>
            <h2 className="text-3xl md:text-4xl font-black text-gray-900 tracking-tight font-display">
              All features unlocked for every job seeker
            </h2>
            <p className="text-sm font-semibold text-gray-500 leading-relaxed">
              No credit card required. Enjoy unlimited auto-applications, AI ATS resume scoring, resume downloads, and full suite tools completely free.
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
                    <p className="text-xs font-bold text-gray-400 mt-1">Full core features unlocked</p>
                  </div>
                  <span className="px-3 py-1 bg-emerald-100 text-emerald-800 text-[10px] font-black uppercase rounded-full">
                    100% Free
                  </span>
                </div>

                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-black text-gray-900 font-display">₹0</span>
                  <span className="text-xs font-bold text-emerald-600 font-black">/ forever</span>
                </div>

                <div className="space-y-3 pt-4 border-t border-gray-200/80 text-xs font-bold text-gray-700">
                  <div className="flex items-center gap-2.5">
                    <Check className="w-4 h-4 text-emerald-600 shrink-0 stroke-[3]" />
                    <span>📄 <strong>Unlimited Resumes</strong></span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Check className="w-4 h-4 text-emerald-600 shrink-0 stroke-[3]" />
                    <span>🚀 <strong>Unlimited Auto Applications</strong> (LinkedIn + Indeed Bot)</span>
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
                🔥 Popular Candidate Choice
              </div>

              <div className="space-y-4 pt-2">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-xl font-black text-gray-900 font-display">Job Hunter Pro</h3>
                    <p className="text-xs font-bold text-[#4f46e5] mt-1">Accelerate your job search 10x</p>
                  </div>
                  <span className="px-3 py-1 bg-emerald-100 text-emerald-800 border border-emerald-200 text-[10px] font-black uppercase rounded-full">
                    Free VIP
                  </span>
                </div>

                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-black text-gray-900 font-display">₹0</span>
                  <span className="text-xs font-bold text-emerald-600 font-black">/ 100% Free</span>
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
                    <span>🚀 <strong>Unlimited Auto-Applying Jobs</strong> (LinkedIn + Indeed Bot)</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Check className="w-4 h-4 text-[#4f46e5] shrink-0 stroke-[3]" />
                    <span>⚡ Unlimited Job Searches & Salary Insights</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Check className="w-4 h-4 text-[#4f46e5] shrink-0 stroke-[3]" />
                    <span>🎯 Direct Recruiter Referral & Instant Email Alerts</span>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onNavigate('SignUp')}
                className="w-full py-3.5 bg-[#4f46e5] hover:bg-[#3f37c9] text-white rounded-2xl text-xs font-black shadow-md shadow-[#4f46e5]/20 transition-all cursor-pointer text-center active:scale-98"
              >
                Access Pro Free →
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

                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-black text-gray-900 font-display">₹0</span>
                  <span className="text-xs font-bold text-emerald-600 font-black">/ 100% Free VIP</span>
                </div>

                <div className="space-y-3 pt-4 border-t border-gray-200/80 text-xs font-bold text-gray-700">
                  <div className="flex items-center gap-2.5">
                    <Check className="w-4 h-4 text-purple-600 shrink-0 stroke-[3]" />
                    <span>♾️ <strong>ALL UNLIMITED</strong> (Resumes, ATS & Auto-Apply)</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Check className="w-4 h-4 text-purple-600 shrink-0 stroke-[3]" />
                    <span>📊 <strong>Fully AI-enabled custom reports after applying jobs</strong></span>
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
                    <span>✍️ Custom AI Cover Letters for top companies</span>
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
                Access VIP Accelerator Free
              </button>
            </div>

          </div>
        </div>
      </section>

      {/* CTA Conversion Banner */}
      <section className="py-12 bg-[#f8f9fa]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="bg-[#353df6] rounded-[24px] p-10 md:p-14 flex flex-col md:flex-row items-center justify-between gap-8 relative overflow-hidden shadow-2xl shadow-[#353df6]/25">
            {/* Background design glow */}
            <div className="absolute top-0 right-0 w-72 h-72 bg-white/10 blur-[80px] rounded-full"></div>

            <div className="relative z-10 flex flex-col md:flex-row items-center gap-6 text-center md:text-left">
              {/* Stacked candidate avatars */}
              <div className="flex items-center -space-x-3 shrink-0">
                <img alt="User portrait" className="w-12 h-12 rounded-full border-4 border-[#353df6] object-cover" src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=80&h=80&q=80" />
                <img alt="User portrait" className="w-12 h-12 rounded-full border-4 border-[#353df6] object-cover" src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=80&h=80&q=80" />
                <img alt="User portrait" className="w-12 h-12 rounded-full border-4 border-[#353df6] object-cover" src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=80&h=80&q=80" />
              </div>
              <div className="space-y-1">
                <h2 className="text-2xl md:text-[28px] font-extrabold text-white font-display tracking-tight leading-tight">
                  Ready to find your dream job?
                </h2>
                <p className="text-white/80 text-sm font-semibold">
                  Join thousands of job seekers finding the right opportunities every day.
                </p>
              </div>
            </div>

            <div className="relative z-10 flex flex-col items-center gap-3 shrink-0 w-full md:w-auto">
              <button 
                type="button"
                onClick={() => onNavigate('SignUp')}
                className="w-full md:w-auto px-8 py-3.5 bg-white text-[#353df6] hover:bg-gray-50 rounded-xl font-bold text-sm hover:shadow-lg transition-all flex items-center justify-center gap-1.5 cursor-pointer active:scale-98"
                id="cta-signup-btn"
              >
                Get Started Free
                <ArrowRight className="w-4 h-4" />
              </button>
              <div className="flex items-center gap-4 text-white/90 text-xs font-bold mt-1">
                <div className="flex items-center gap-1">
                  <Check className="w-4 h-4 text-emerald-400 stroke-[3]" />
                  <span>Free forever</span>
                </div>
                <div className="flex items-center gap-1">
                  <Check className="w-4 h-4 text-emerald-400 stroke-[3]" />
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
                <button onClick={() => setActiveModal('security')} className="w-8 h-8 bg-gray-50 text-gray-400 rounded-lg flex items-center justify-center hover:bg-[#353df6] hover:text-white transition-all border border-gray-100 cursor-pointer" title="Security Center">
                  <ShieldCheck className="w-4 h-4" />
                </button>
                <button onClick={() => setActiveModal('contact')} className="w-8 h-8 bg-gray-50 text-gray-400 rounded-lg flex items-center justify-center hover:bg-[#353df6] hover:text-white transition-all border border-gray-100 cursor-pointer" title="Contact Us">
                  <MessageSquare className="w-4 h-4" />
                </button>
                <button onClick={() => setActiveModal('contact')} className="w-8 h-8 bg-gray-50 text-gray-400 rounded-lg flex items-center justify-center hover:bg-[#353df6] hover:text-white transition-all border border-gray-100 cursor-pointer" title="Support Mail">
                  <Mail className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="md:col-span-2 space-y-3">
              <h4 className="font-black text-gray-900 text-xs uppercase tracking-wider">Product</h4>
              <ul className="space-y-2">
                <li><button type="button" onClick={() => handleFeatureClick('Dashboard')} className="text-gray-400 text-xs font-bold hover:text-[#353df6] cursor-pointer">Find Jobs</button></li>
                <li><button type="button" onClick={() => handleFeatureClick('Dashboard')} className="text-gray-400 text-xs font-bold hover:text-[#353df6] cursor-pointer">Salaries</button></li>
                <li><button type="button" onClick={() => handleFeatureClick('Dashboard')} className="text-gray-400 text-xs font-bold hover:text-[#353df6] cursor-pointer">AI Matching</button></li>
                <li><button type="button" onClick={() => onNavigate('Portfolios')} className="text-gray-400 text-xs font-bold hover:text-[#353df6] cursor-pointer flex items-center gap-1.5"><span>Portfolio Prompts</span><span className="text-[9px] bg-indigo-50 text-indigo-600 px-1 py-0.2 rounded font-black uppercase">New</span></button></li>
                <li><button type="button" onClick={() => setActiveModal('security')} className="text-gray-400 text-xs font-bold hover:text-[#353df6] cursor-pointer">Security Shield</button></li>
              </ul>
            </div>

            <div className="md:col-span-2 space-y-3">
              <h4 className="font-black text-gray-900 text-xs uppercase tracking-wider">Company</h4>
              <ul className="space-y-2">
                <li><button type="button" onClick={() => handleFeatureClick('feature-superpowers')} className="text-gray-400 text-xs font-bold hover:text-[#353df6] cursor-pointer">About Us</button></li>
                <li><button type="button" onClick={() => handleFeatureClick('jobs-showcase')} className="text-gray-400 text-xs font-bold hover:text-[#353df6] cursor-pointer">Careers</button></li>
                <li><button type="button" onClick={() => setActiveModal('employers')} className="text-gray-400 text-xs font-bold hover:text-[#353df6] cursor-pointer">For Employers</button></li>
                <li><button type="button" onClick={() => setActiveModal('contact')} className="text-gray-400 text-xs font-bold hover:text-[#353df6] cursor-pointer">Contact Support</button></li>
              </ul>
            </div>

            <div className="md:col-span-4 space-y-3.5">
              <h4 className="font-black text-gray-900 text-xs uppercase tracking-wider">Subscribe to our newsletter</h4>
              <p className="text-gray-400 text-xs font-bold leading-relaxed">Get the latest job trends and insights delivered to your inbox.</p>
              
              {newsletterError && (
                <div className="p-2.5 bg-red-50 text-red-700 text-xs rounded-xl border border-red-200 font-bold flex items-center gap-1.5">
                  <ShieldAlert className="w-4 h-4 shrink-0 text-red-600" />
                  <span>{newsletterError}</span>
                </div>
              )}

              {newsletterSubscribed ? (
                <div className="bg-green-50 text-green-700 text-xs p-3 rounded-xl border border-green-200 font-bold flex items-center gap-2">
                  <Check className="w-4 h-4 stroke-[3]" />
                  Awesome! You've successfully subscribed to our weekly newsletter.
                </div>
              ) : (
                <form onSubmit={handleNewsletterSubscribe} className="flex gap-2" id="newsletter-form">
                  <input 
                    className="flex-1 bg-gray-50 border border-gray-200/80 rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-[#353df6] text-xs font-semibold text-gray-800 placeholder-gray-400 shadow-inner" 
                    placeholder="Enter your email" 
                    type="email" 
                    value={emailInput}
                    onChange={(e) => setEmailInput(e.target.value)}
                    required
                  />
                  <button 
                    type="submit"
                    className="px-4 py-2.5 bg-[#353df6] text-white rounded-xl font-bold text-xs hover:bg-[#252ccb] shadow-md shadow-[#353df6]/10 active:scale-[0.98] transition-all flex items-center gap-1 cursor-pointer"
                  >
                    Join
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </form>
              )}
            </div>
          </div>

          <div className="pt-6 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center gap-3">
            <p className="text-gray-400 text-[11px] font-bold">© 2026 JobMerge Inc. All rights reserved.</p>
            <div className="flex flex-wrap justify-center gap-5 text-[11px] font-bold text-gray-400 items-center">
              <button onClick={() => setActiveModal('privacy')} className="hover:text-[#353df6] transition-colors cursor-pointer">Privacy Policy</button>
              <button onClick={() => setActiveModal('terms')} className="hover:text-[#353df6] transition-colors cursor-pointer">Terms of Service</button>
              <button onClick={() => setActiveModal('cookies')} className="hover:text-[#353df6] transition-colors cursor-pointer">Cookie Settings</button>
              <button onClick={() => setActiveModal('contact')} className="hover:text-[#353df6] transition-colors cursor-pointer">Contact Support</button>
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
            <div className="p-4 border-t border-gray-100 bg-gray-50 flex justify-end">
              <button onClick={() => setActiveModal(null)} className="px-6 py-2.5 bg-gray-900 text-white rounded-xl font-bold text-xs hover:bg-gray-800 transition-colors">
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
            <div className="p-4 border-t border-gray-100 bg-gray-50 flex justify-end">
              <button onClick={() => setActiveModal(null)} className="px-6 py-2.5 bg-gray-900 text-white rounded-xl font-bold text-xs hover:bg-gray-800 transition-colors">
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
            <div className="p-4 border-t border-gray-100 bg-gray-50 flex justify-end gap-2">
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
    </div>
  );
}
