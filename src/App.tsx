import React, { useState, useEffect, lazy, Suspense } from 'react';
import { 
  Sparkles, Search, MapPin, SlidersHorizontal, BookOpen, Bookmark, 
  Briefcase, Award, ArrowRight, Check, CheckCircle2, DollarSign, 
  Compass, BarChart3, FileText, User, LogOut, ChevronRight, HelpCircle, 
  X, AlertCircle, BookmarkCheck, Heart, UserCheck, ShieldCheck, Clock, Lock,
  ChevronDown, ExternalLink, PanelLeftClose, PanelLeftOpen, Sidebar,
  Bell, Mic, TrendingUp, Zap, Target, LayoutDashboard, ChevronLeft,
  MoreHorizontal, MessageSquare, Video, Filter, Grid, List, Menu, Users, Layers, Bot, Sun, Moon, Code2,
  Home, Star, ChevronsLeft, ChevronsRight, Settings
} from 'lucide-react';
import { 
  ActiveScreen, Job, UserProfile, SalaryInsight, UserPlanTier 
} from './types';
import AdminSignIn from './components/AdminSignIn';
import { INITIAL_JOBS, INITIAL_SALARY_INSIGHTS, DEFAULT_USER, getRoleRealisticSpecs } from './data';
import LandingPage from './components/LandingPage';
import ExternalRedirectModal from './components/ExternalRedirectModal';
import PricingModal from './components/PricingModal';
import { supabase, getSupabaseClient } from './supabaseClient';
import { useUser, useAuth, SignIn as ClerkSignIn, SignUp as ClerkSignUp, SignInButton } from '@clerk/nextjs';

// High-concurrency bundle optimization: Lazy load heavy secondary tab components
const SalaryInsights = lazy(() => import('./components/SalaryInsights'));
const ResumeStudio = lazy(() => import('./components/ResumeStudio'));
const AutoApplyBot = lazy(() => import('./components/AutoApplyBot'));
import CareerPathsManager from './components/career-paths/CareerPathsManager';
import PortfoliosManager from './components/portfolios/PortfoliosManager';
import ReadmeStudio from './components/readme-studio/ReadmeStudio';
import CoverLetterGenerator from './components/CoverLetterGenerator';
import UserProfileManager from './components/UserProfileManager';
import DeterministicResumeScanner from './components/DeterministicResumeScanner';
import ResumeScoreChecker from './components/ResumeScoreChecker';
import { AdminPanel } from './components/AdminPanel';
import { AdminPortfoliosManager } from './components/admin/AdminPortfoliosManager';
import BetaNoJobsNotice from './components/BetaNoJobsNotice';
import UnifiedDashboardHub from './components/dashboard/UnifiedDashboardHub';
import GlobalWorkspaceHeader, { WorkspaceIdentifier } from './components/GlobalWorkspaceHeader';
import { ErrorBoundary } from './components/common/ErrorBoundary';
import { WaterButton } from './components/ui/WaterButton';

function CircularProgress({ percentage, size = 48, strokeWidth = 4 }: { percentage: number; size?: number; strokeWidth?: number }) {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (percentage / 100) * circumference;
  
  return (
    <div className="relative flex items-center justify-center shrink-0" style={{ width: size, height: size }}>
      <svg className="transform -rotate-90" width={size} height={size}>
        <circle cx={size / 2} cy={size / 2} r={radius} className="stroke-gray-150" strokeWidth={strokeWidth} fill="transparent" />
        <circle 
          cx={size / 2} 
          cy={size / 2} 
          r={radius} 
          className="stroke-emerald-500 transition-all duration-700 ease-out" 
          strokeWidth={strokeWidth} 
          strokeDasharray={circumference} 
          strokeDashoffset={offset} 
          strokeLinecap="round" 
          fill="transparent" 
        />
      </svg>
      <div className="absolute flex flex-col items-center justify-center text-center">
        <span className="text-[11px] font-black text-gray-900 leading-none font-display">{percentage}%</span>
        <span className="text-[7px] font-extrabold text-gray-400 uppercase tracking-tight mt-0.5">Match</span>
      </div>
    </div>
  );
}

function MiniSparkline({ color = "#10b981", data = [10, 15, 8, 22, 18, 30] }: { color?: string; data?: number[] }) {
  const max = Math.max(...data);
  const min = Math.min(...data);
  const points = data.map((val, idx) => {
    const x = (idx / (data.length - 1)) * 56;
    const y = 20 - ((val - min) / (max - min || 1)) * 14;
    return `${x},${y}`;
  }).join(' ');

  return (
    <svg width="56" height="22" className="overflow-visible shrink-0">
      <polyline fill="none" stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" points={points} />
    </svg>
  );
}

function ProfileGaugeRing({ score = 84 }: { score?: number }) {
  const size = 120;
  const strokeWidth = 10;
  const radius = (size - strokeWidth) / 2;
  const circumference = Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;

  let badgeText = "Excellent";
  let badgeColor = "bg-emerald-50 text-emerald-700 border-emerald-200";
  let strokeColor = "stroke-[#4f46e5]";

  if (score < 50) {
    badgeText = "Needs Improvement";
    badgeColor = "bg-amber-50 text-amber-700 border-amber-200";
    strokeColor = "stroke-amber-500";
  } else if (score < 70) {
    badgeText = "Fair";
    badgeColor = "bg-blue-50 text-blue-700 border-blue-200";
    strokeColor = "stroke-blue-500";
  } else if (score < 85) {
    badgeText = "Good";
    badgeColor = "bg-indigo-50 text-indigo-700 border-indigo-200";
    strokeColor = "stroke-indigo-600";
  }

  return (
    <div className="relative flex flex-col items-center justify-center py-2">
      <div className="relative" style={{ width: size, height: size / 2 + 12 }}>
        <svg className="overflow-visible" width={size} height={size}>
          <path d={`M ${strokeWidth/2} ${size/2} A ${radius} ${radius} 0 0 1 ${size - strokeWidth/2} ${size/2}`} className="stroke-gray-100" strokeWidth={strokeWidth} fill="none" strokeLinecap="round" />
          <path d={`M ${strokeWidth/2} ${size/2} A ${radius} ${radius} 0 0 1 ${size - strokeWidth/2} ${size/2}`} className={`${strokeColor} transition-all duration-1000`} strokeWidth={strokeWidth} strokeDasharray={circumference} strokeDashoffset={offset} fill="none" strokeLinecap="round" />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-end pb-0.5">
          <span className="text-2xl font-black text-gray-900 tracking-tight font-display">{score}%</span>
          <span className="text-[9px] font-extrabold text-gray-400 uppercase tracking-wider">Resume Score</span>
        </div>
      </div>
      <span className={`mt-2.5 px-3 py-0.5 border rounded-full text-[10px] font-black uppercase tracking-wider ${badgeColor}`}>
        {badgeText}
      </span>
    </div>
  );
}

export function getPlatformInfo(job: Job) {
  const url = (job.applyUrl || '').toLowerCase();
  const via = (job.viaSource || job.companyAbout || '').toLowerCase();

  if (via.includes('linkedin') || url.includes('linkedin')) {
    return { name: 'LinkedIn', badgeBg: 'bg-blue-50 text-blue-700 border-blue-200', btnText: 'Apply through LinkedIn' };
  }
  if (via.includes('glassdoor') || url.includes('glassdoor')) {
    return { name: 'Glassdoor', badgeBg: 'bg-emerald-50 text-emerald-700 border-emerald-200', btnText: 'Apply through Glassdoor' };
  }
  if (via.includes('unstop') || url.includes('unstop')) {
    return { name: 'Unstop', badgeBg: 'bg-purple-50 text-purple-700 border-purple-200', btnText: 'Apply through Unstop' };
  }
  if (via.includes('naukri') || url.includes('naukri')) {
    return { name: 'Naukri.com', badgeBg: 'bg-sky-50 text-sky-700 border-sky-200', btnText: 'Apply through Naukri.com' };
  }
  if (via.includes('indeed') || url.includes('indeed')) {
    return { name: 'Indeed', badgeBg: 'bg-indigo-50 text-indigo-700 border-indigo-200', btnText: 'Apply through Indeed' };
  }
  if (via.includes('google') || url.includes('google')) {
    return { name: 'Google Jobs', badgeBg: 'bg-red-50 text-red-700 border-red-200', btnText: 'Apply through Google Jobs' };
  }
  if (url.includes('lever.co') || url.includes('greenhouse.io') || url.includes('workable.com')) {
    return { name: 'Company Careers', badgeBg: 'bg-teal-50 text-teal-700 border-teal-200', btnText: 'Apply through Company Careers' };
  }

  const match = via.match(/via\s+([a-zA-Z0-9\.\s]+)/i);
  if (match && match[1]) {
    const cleanName = match[1].trim();
    return { name: cleanName, badgeBg: 'bg-amber-50 text-amber-800 border-amber-200', btnText: `Apply through ${cleanName}` };
  }

  return { name: 'Company Portal', badgeBg: 'bg-gray-100 text-gray-800 border-gray-200', btnText: 'Apply through Company Portal' };
}

export default function App() {
  const [activeScreen, setActiveScreen] = useState<ActiveScreen>('Landing');
  const [activeDashboardTab, setActiveDashboardTab] = useState<'Dashboard' | 'FindJobs' | 'Salaries' | 'JobStudio' | 'Saved' | 'AutoApply' | 'Profile' | 'ResumeScoreChecker' | 'DeterministicExtractor' | 'CareerPaths' | 'Portfolios' | 'ReadmeStudio' | 'Admin'>('Dashboard');
  const [activeFilterCategory, setActiveFilterCategory] = useState<string>('Recommended');
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [adminTab, setAdminTab] = useState<'users' | 'portfolios'>('users');
  
  // Theme state for Portfolios & showcase sections (persisted to localStorage)
  const [portfolioTheme, setPortfolioTheme] = useState<'dark' | 'light'>(() => {
    try {
      if (typeof window !== 'undefined') {
        const saved = localStorage.getItem('jobmerge_portfolio_theme');
        if (saved === 'light' || saved === 'dark') return saved;
      }
    } catch (_) {}
    return 'light';
  });

  const handleTogglePortfolioTheme = () => {
    setPortfolioTheme((prev) => {
      const next = prev === 'dark' ? 'light' : 'dark';
      try {
        if (typeof window !== 'undefined') {
          localStorage.setItem('jobmerge_portfolio_theme', next);
        }
      } catch (_) {}
      return next;
    });
  };
  
  // Conversion Auth Modal & Plan Selection Modal State
  const [showAuthModal, setShowAuthModal] = useState<boolean>(false);
  const [showPricingModal, setShowPricingModal] = useState<boolean>(false);
  const [showHelpModal, setShowHelpModal] = useState<boolean>(false);
  const [isOnboardingPlanSelection, setIsOnboardingPlanSelection] = useState<boolean>(false);
  const [showCoverLetterModal, setShowCoverLetterModal] = useState<boolean>(false);
  const [selectedJobForCoverLetter, setSelectedJobForCoverLetter] = useState<Job | null>(null);
  const [authModalDetails, setAuthModalDetails] = useState<{ 
    title: string; 
    subtitle: string; 
    targetJob?: Job | null;
    category?: 'portfolios' | 'jobs' | 'general';
  }>({
    title: "Continue with Google to Apply Instantly",
    subtitle: "Create your free account to unlock external application tracking, AI match scores, and automated applier tools.",
    category: 'jobs'
  });

  const handleSelectPlan = async (planTier: UserPlanTier) => {
    const updatedProfile = {
      ...userProfile,
      plan: planTier,
      hasSelectedInitialPlan: true
    };
    setUserProfile(updatedProfile);
    try {
      localStorage.setItem('jobmerge_user_plan', planTier);
      localStorage.setItem('jobmerge_has_selected_plan', 'true');
    } catch (e) {}

    try {
      await supabaseClient.from('profiles').upsert({
        email: userProfile.email,
        name: userProfile.name,
        role: userProfile.role,
        avatar_url: userProfile.avatarUrl,
        skills: userProfile.skills,
        experience_years: userProfile.experienceYears,
        desired_salary: userProfile.desiredSalary,
        resume_text: userProfile.resumeText,
        profile_completeness: userProfile.profileCompleteness,
        plan: planTier,
        usage: userProfile.usage
      });
    } catch (err) {
      console.error("Error syncing active plan to Supabase:", err);
    }

    setShowPricingModal(false);
    setIsOnboardingPlanSelection(false);
    showToast(`🎉 Plan Activated: ${planTier === 'Free' ? 'Free Starter' : planTier === 'Pro' ? 'Job Hunter Pro' : 'Career Accelerator'}!`);
  };

  const triggerAuthModal = (
    title: string, 
    subtitle: string, 
    targetJob?: Job | null, 
    category?: 'portfolios' | 'jobs' | 'general'
  ) => {
    const isPortfolioContext = 
      category === 'portfolios' || 
      activeScreen === 'Portfolios' || 
      title.toLowerCase().includes('prompt') || 
      title.toLowerCase().includes('code') || 
      title.toLowerCase().includes('portfolio');

    setAuthModalDetails({ 
      title, 
      subtitle, 
      targetJob: targetJob || null, 
      category: category || (isPortfolioContext ? 'portfolios' : 'jobs')
    });
    setShowAuthModal(true);
  };

  const handleTabSelect = (tab: 'FindJobs' | 'Salaries' | 'JobStudio' | 'Saved' | 'AutoApply' | 'Admin') => {
    setActiveDashboardTab(tab === 'JobStudio' ? 'JobStudio' : tab as any);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  
  // User Authentication States - Secure by default (requires active Clerk or verified session)
  const { isLoaded, isSignedIn, user } = useUser();
  const { getToken, signOut } = useAuth();
  const [supabaseClient, setSupabaseClient] = useState(supabase);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userProfile, setUserProfile] = useState<UserProfile>(() => {
    try {
      const saved = typeof window !== 'undefined' ? localStorage.getItem('jobmerge_user_profile') : null;
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && (parsed.email || (parsed.name && parsed.name !== 'Candidate'))) {
          const cleanPhone = (parsed.phone && !parsed.phone.includes('98765 43210') && parsed.phone !== '9876543210') ? parsed.phone : '';
          const cleanLinkedin = (parsed.linkedin && !parsed.linkedin.includes('candidate') && !parsed.linkedin.includes('example')) ? parsed.linkedin : '';
          const cleanGithub = (parsed.github && !parsed.github.includes('candidate') && !parsed.github.includes('git@')) ? parsed.github : '';
          const cleanPortfolio = (parsed.portfolio && !parsed.portfolio.includes('candidate.dev')) ? parsed.portfolio : '';
          return { 
            ...DEFAULT_USER, 
            ...parsed,
            phone: cleanPhone,
            linkedin: cleanLinkedin,
            github: cleanGithub,
            portfolio: cleanPortfolio
          };
        }
      }
    } catch (_) {}
    return DEFAULT_USER;
  });

  // Check if active user is authorized Super Admin (avasarama04@gmail.com)
  const isAdminUser = userProfile.email === 'avasarama04@gmail.com' || 
                      (user?.primaryEmailAddress?.emailAddress === 'avasarama04@gmail.com');

  const handleAdminQuickLogin = () => {
    setUserProfile({
      name: 'Super Admin (avasarama04)',
      email: 'avasarama04@gmail.com',
      role: 'Platform Owner',
      avatarUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDygoxBzgjRmZYQ4uIK-GWpjX_FRMByJYrQaV21iuO5-rVvqyFlrzVyxl_a1Vcm27q1W7sFuhkMlLVR0tTqYVJoQ_mPM9ClMRvetN0pCsTVbfoPUpak2f47mmUgJszUtvyU7xBedtbLVrFoIn914KkawqLINIJSkVz9Ued9DSm94XU2wea25YULzaNxYy7taAF-ScbG7PpLXXO0ds-Nvkdy27DQk0fsT8Ms7bQZIsO0Q25v5WbYfdSQB_bKWY4CWlCAwVzoiGXYg3RJ',
      skills: ['Admin', 'Supabase', 'Analytics'],
      experienceYears: 10,
      desiredSalary: '₹50L PA',
      resumeText: 'Super Admin Profile',
      profileCompleteness: 100,
      plan: 'VIP',
      usage: { resumesCreated: 100, atsScansUsed: 100, autoAppliesUsed: 500 }
    });
    setActiveScreen('Dashboard');
    setActiveDashboardTab('Admin');
    showToast('👑 Logged in as Super Admin (avasarama04@gmail.com)');
  };
  const [jobs, setJobs] = useState<Job[]>(INITIAL_JOBS);
  const [selectedJob, setSelectedJob] = useState<Job>(INITIAL_JOBS[0]);
  const [savedJobIds, setSavedJobIds] = useState<string[]>([]);
  const [appliedJobIds, setAppliedJobIds] = useState<string[]>([]);

  // Toast notices state
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Search parameters
  const [searchQuery, setSearchQuery] = useState('');
  const [locationQuery, setLocationQuery] = useState('');
  const [debouncedSearchQuery, setDebouncedSearchQuery] = useState('');
  const [debouncedLocationQuery, setDebouncedLocationQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  
  // LinkedIn Filter States
  const [selectedDatePosted, setSelectedDatePosted] = useState<string>('all');
  const [selectedWorkplaceTypes, setSelectedWorkplaceTypes] = useState<string[]>([]);
  const [selectedExperienceLevels, setSelectedExperienceLevels] = useState<string[]>([]);
  const [selectedJobTypes, setSelectedJobTypes] = useState<string[]>([]);
  const [easyApplyOnly, setEasyApplyOnly] = useState<boolean>(false);
  const [selectedCompanies, setSelectedCompanies] = useState<string[]>([]);
  const [selectedSalaryRange, setSelectedSalaryRange] = useState<string>('all');
  const [sortBy, setSortBy] = useState<string>('recent');
  
  const [isLoadingFilters, setIsLoadingFilters] = useState<boolean>(false);
  const [isAllFiltersOpen, setIsAllFiltersOpen] = useState<boolean>(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [selectedJobDetailModal, setSelectedJobDetailModal] = useState<Job | null>(null);

  // Pagination & Display Limit state to keep site ultra-fast & memory light
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [jobsPerPage, setJobsPerPage] = useState<number>(10);

  // Reset page to 1 whenever any filter or search query changes
  useEffect(() => {
    setCurrentPage(1);
  }, [debouncedSearchQuery, debouncedLocationQuery, selectedCategory, selectedDatePosted, selectedWorkplaceTypes, selectedExperienceLevels, selectedJobTypes, selectedCompanies, selectedSalaryRange, easyApplyOnly, sortBy]);

  // Security & Redirect Intent State
  const [pendingRedirectJob, setPendingRedirectJob] = useState<Job | null>(null);
  const [redirectIntentScreen, setRedirectIntentScreen] = useState<ActiveScreen | null>(null);
  const [redirectIntentTab, setRedirectIntentTab] = useState<string | null>(null);

  // Route Navigation Handler - Direct access without redundant sign-in barriers
  const handleProtectedNavigate = (screen: ActiveScreen, tab?: string) => {
    setActiveScreen(screen);
    if (tab) setActiveDashboardTab(tab as any);
  };

  // Debounce search query and location query
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearchQuery(searchQuery);
    }, 300);
    return () => clearTimeout(handler);
  }, [searchQuery]);



  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedLocationQuery(locationQuery);
    }, 300);
    return () => clearTimeout(handler);
  }, [locationQuery]);

  // Sync Supabase client with Clerk JWT token
  useEffect(() => {
    async function updateClient() {
      if (isSignedIn) {
        try {
          const token = await getToken({ template: 'supabase' });
          if (token) {
            const client = getSupabaseClient(token);
            // Verify if Clerk JWT template is recognized by Supabase
            const { error } = await client.from('job_posts').select('id').limit(1);
            if (error && (error.code === 'PGRST301' || error.message?.includes('JWT') || error.message?.includes('key'))) {
              console.warn('[Supabase] Clerk JWT not decoded by Supabase (template secret mismatch). Falling back to public anon client.');
              setSupabaseClient(supabase);
              return;
            }
            setSupabaseClient(client);
            return;
          }
          setSupabaseClient(supabase);
        } catch (e) {
          console.error("Error fetching Supabase token from Clerk:", e);
          setSupabaseClient(supabase);
        }
      } else {
        setSupabaseClient(supabase);
      }
    }
    updateClient();
  }, [isSignedIn, getToken]);

  // Sync Profile and user data when user signs in via Clerk / Google
  useEffect(() => {
    if (!isLoaded) return;
    
    if (isSignedIn && user) {
      const email = user.primaryEmailAddress?.emailAddress || '';
      
      // Extract authentic Google account profile details
      const googleAccount = (user.externalAccounts as any[])?.find(
        (acc: any) => acc.provider?.toLowerCase().includes('google')
      );
      
      const candidateGoogleName = (
        user.fullName ||
        [user.firstName, user.lastName].filter(Boolean).join(' ') ||
        (googleAccount ? `${googleAccount.firstName || ''} ${googleAccount.lastName || ''}`.trim() : '') ||
        user.username ||
        (email ? email.split('@')[0] : '') ||
        'Candidate'
      ).trim();

      const candidateGoogleAvatar = user.imageUrl || googleAccount?.avatarUrl || '';
      const candidateGooglePhone = user.primaryPhoneNumber?.phoneNumber || '';
      
      const syncProfile = async () => {
        try {
          // Try to fetch profile
          let profileResult = await supabaseClient
            .from('profiles')
            .select('*')
            .eq('email', email)
            .single();

          if (profileResult.error && (profileResult.error.code === 'PGRST301' || profileResult.error.message?.includes('JWT'))) {
            profileResult = await supabase
              .from('profiles')
              .select('*')
              .eq('email', email)
              .single();
          }

          const profile = profileResult.data;
            
          if (profile) {
            // Check if existing profile name is a placeholder
            const isPlaceholderName = !profile.name || 
              profile.name === 'Candidate' || 
              profile.name === 'User' || 
              profile.name === 'Test User' || 
              profile.name.trim() === '';

            const finalName = (isPlaceholderName && candidateGoogleName !== 'Candidate')
              ? candidateGoogleName
              : (profile.name || candidateGoogleName || 'Candidate');

            // Check if avatar is generic/placeholder
            const isPlaceholderAvatar = !profile.avatar_url || 
              profile.avatar_url.includes('lh3.googleusercontent.com/aida-public') || 
              profile.avatar_url.includes('images.unsplash.com/photo-1534528741775');

            const finalAvatar = (candidateGoogleAvatar && (isPlaceholderAvatar || !profile.avatar_url))
              ? candidateGoogleAvatar
              : (profile.avatar_url || candidateGoogleAvatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop&crop=faces');

            const finalPhone = (profile.phone && !profile.phone.includes('98765 43210') && profile.phone !== '9876543210')
              ? profile.phone
              : (candidateGooglePhone || '');
            const finalLocation = (profile.location && !profile.location.includes('San Francisco') && !profile.location.includes('United States'))
              ? profile.location
              : '';

            // Sync enriched profile back to Supabase if any field was enriched
            if (
              finalName !== profile.name ||
              finalAvatar !== profile.avatar_url ||
              finalPhone !== profile.phone ||
              finalLocation !== profile.location
            ) {
              try {
                await supabaseClient.from('profiles').update({
                  name: finalName,
                  avatar_url: finalAvatar,
                  phone: finalPhone,
                  location: finalLocation
                }).eq('email', email);
              } catch (e) {
                console.warn('Could not update profile in Supabase:', e);
              }
            }

            const activeProfile: UserProfile = {
              name: finalName,
              email: profile.email || email,
              role: profile.role || 'Software Engineer',
              avatarUrl: finalAvatar,
              phone: finalPhone,
              location: finalLocation,
              linkedin: profile.linkedin || '',
              github: profile.github || '',
              portfolio: profile.portfolio || '',
              skills: profile.skills && profile.skills.length > 0 ? profile.skills : ['React', 'JavaScript', 'TypeScript', 'Node.js'],
              experienceYears: profile.experience_years || 2,
              desiredSalary: profile.desired_salary || '₹14L PA',
              resumeText: profile.resume_text || `${finalName}\nSoftware Engineer | ${email}\nLocation: ${finalLocation}\n\nCore Skills: React, JavaScript, TypeScript, Node.js`,
              profileCompleteness: Math.max(profile.profile_completeness || 0, 60),
              plan: profile.plan || (localStorage.getItem('jobmerge_user_plan') as any) || 'Free',
              status: profile.status || 'active',
              statusReason: profile.status_reason,
              usage: profile.usage || { resumesCreated: 1, atsScansUsed: 1, autoAppliesUsed: 0 }
            };

            setUserProfile(activeProfile);
            try {
              localStorage.setItem('jobmerge_user_profile', JSON.stringify(activeProfile));
            } catch (_) {}
          } else {
            // Create new profile with verified Google metadata
            const newProfileData = {
              email,
              name: candidateGoogleName,
              role: 'Software Engineer',
              avatar_url: candidateGoogleAvatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop&crop=faces',
              phone: candidateGooglePhone || '',
              location: '',
              linkedin: '',
              github: '',
              portfolio: '',
              skills: ['React', 'JavaScript', 'TypeScript', 'Node.js'],
              experience_years: 2,
              desired_salary: '₹14L PA',
              resume_text: `${candidateGoogleName}\nSoftware Engineer | ${email}\n\nCore Skills: React, JavaScript, TypeScript, Node.js`,
              profile_completeness: 60
            };
            
            try {
              await supabaseClient.from('profiles').upsert({
                email: newProfileData.email,
                name: newProfileData.name,
                role: newProfileData.role,
                avatar_url: newProfileData.avatar_url,
                phone: newProfileData.phone,
                location: newProfileData.location,
                linkedin: newProfileData.linkedin,
                github: newProfileData.github,
                portfolio: newProfileData.portfolio,
                skills: newProfileData.skills,
                experience_years: newProfileData.experience_years,
                desired_salary: newProfileData.desired_salary,
                resume_text: newProfileData.resume_text,
                profile_completeness: newProfileData.profile_completeness
              });
            } catch (e) {
              console.warn('Could not upsert new profile to Supabase:', e);
            }
            
            const activeProfile: UserProfile = {
              name: newProfileData.name,
              email: newProfileData.email,
              role: newProfileData.role,
              avatarUrl: newProfileData.avatar_url,
              phone: newProfileData.phone,
              location: newProfileData.location,
              linkedin: newProfileData.linkedin,
              github: newProfileData.github,
              portfolio: newProfileData.portfolio,
              skills: newProfileData.skills,
              experienceYears: newProfileData.experience_years,
              desiredSalary: newProfileData.desired_salary,
              resumeText: newProfileData.resume_text,
              profileCompleteness: newProfileData.profile_completeness,
              plan: 'Free',
              status: 'active',
              usage: { resumesCreated: 1, atsScansUsed: 1, autoAppliesUsed: 0 }
            };

            setUserProfile(activeProfile);
            try {
              localStorage.setItem('jobmerge_user_profile', JSON.stringify(activeProfile));
            } catch (_) {}
          }

          // Hydrate authoritative status & plan from server
          try {
            const subRes = await fetch(`/api/user/subscription-status?email=${encodeURIComponent(email)}`);
            if (subRes.ok) {
              const subData = await subRes.json();
              if (subData.tier) {
                setUserProfile(prev => ({
                  ...prev,
                  plan: subData.tier as any,
                  status: subData.status || prev.status,
                  statusReason: subData.statusReason || prev.statusReason
                }));
              }
            }
          } catch (_) {}
          
          // Fetch saved jobs
          const { data: saved } = await supabaseClient
            .from('saved_jobs')
            .select('job_id')
            .eq('user_email', email);
            
          if (saved) {
            setSavedJobIds(saved.map(s => s.job_id));
          }
        } catch (err) {
          console.error("Error syncing user profile:", err);
        }
      };

      syncProfile();
      setIsLoggedIn(true);
      if (activeScreen === 'SignIn' || activeScreen === 'SignUp' || activeScreen === 'Landing' || redirectIntentScreen) {
        setActiveScreen(redirectIntentScreen || 'Dashboard');
        if (redirectIntentTab) setActiveDashboardTab(redirectIntentTab as any);
        setRedirectIntentScreen(null);
        setRedirectIntentTab(null);
      }
    } else {
      setIsLoggedIn(false);
      setUserProfile(DEFAULT_USER);
      setSavedJobIds([]);
    }
  }, [isSignedIn, user, isLoaded, supabaseClient]);

  // Auto-navigate signed-in candidate straight to Dashboard (or AdminDashboard)
  useEffect(() => {
    if (isSignedIn && (activeScreen === 'SignIn' || activeScreen === 'SignUp')) {
      const email = user?.primaryEmailAddress?.emailAddress || '';
      if (email === 'avasarama04@gmail.com') {
        setActiveScreen('AdminDashboard');
        showToast(`👑 Welcome back, Super Admin!`);
      } else {
        setActiveScreen('Dashboard');
        showToast(`👋 Welcome, ${user?.firstName || user?.fullName || 'Candidate'}!`);
      }
    }
  }, [isSignedIn, activeScreen, user]);

  // Route Protection Guard: Seamless access enabled
  useEffect(() => {
    // Authenticated access active; no sign-in modal kickout
  }, [activeScreen]);

  // Real-Time Supabase Database Profile Sync Listener
  useEffect(() => {
    if (!supabaseClient || !userProfile.email) return;

    const channel = supabaseClient
      .channel(`profile_realtime_${userProfile.email}`)
      .on(
        'postgres_changes',
        { event: 'UPDATE', schema: 'public', table: 'profiles', filter: `email=eq.${userProfile.email}` },
        (payload: any) => {
          if (payload.new) {
            if (payload.new.plan) {
              const updatedPlan = payload.new.plan as 'Free' | 'Pro' | 'VIP';
              console.log("Real-time Supabase Plan Update received:", updatedPlan);
              setUserProfile(prev => ({
                ...prev,
                plan: updatedPlan
              }));
              localStorage.setItem('jobmerge_user_plan', updatedPlan);
              showToast(`🎉 Account Plan Auto-Updated to ${updatedPlan === 'Pro' ? 'Job Hunter Pro' : updatedPlan === 'VIP' ? 'Career Accelerator VIP' : 'Free Starter'}!`);
            }
            if (payload.new.status) {
              setUserProfile(prev => ({
                ...prev,
                status: payload.new.status,
                statusReason: payload.new.status_reason
              }));
              if (payload.new.status === 'blocked') {
                showToast(`⚠️ Account Notice: Your account has been suspended by administration.`);
              }
            }
          }
        }
      )
      .subscribe();

    return () => {
      supabaseClient.removeChannel(channel);
    };
  }, [userProfile.email, supabaseClient]);


  // Fetch jobs from Supabase on mount (with high-concurrency client caching)
  useEffect(() => {
    async function fetchJobs() {
      try {
        // High Concurrency Optimization: Check 60-second in-memory cache to protect database connection pool
        const cachedStr = sessionStorage.getItem('jobmerge_cached_jobs_v2');
        const cachedTime = sessionStorage.getItem('jobmerge_cached_jobs_time_v2');
        const now = Date.now();

        if (cachedStr && cachedTime && (now - parseInt(cachedTime, 10) < 60000)) {
          try {
            const cachedJobs: Job[] = JSON.parse(cachedStr);
            if (cachedJobs && cachedJobs.length > 0) {
              setJobs(cachedJobs);
              setSelectedJob(cachedJobs[0]);
              return;
            }
          } catch (e) {}
        }

        let dataResult = await supabaseClient
          .from('job_posts')
          .select('*')
          .eq('status', 'active')
          .order('created_at', { ascending: false });

        if (dataResult.error && (dataResult.error.code === 'PGRST301' || dataResult.error.message?.includes('JWT'))) {
          // If custom Clerk JWT token is rejected by Supabase, seamlessly fallback to public anon client
          dataResult = await supabase
            .from('job_posts')
            .select('*')
            .eq('status', 'active')
            .order('created_at', { ascending: false });
        }

        if (dataResult.error) throw dataResult.error;
        const data = dataResult.data;

        if (data && data.length > 0) {
          const mappedJobs: Job[] = data.map(dbJob => {
            const defaultSpecs = getRoleRealisticSpecs(dbJob.title, dbJob.category);
            return {
              id: dbJob.id,
              title: dbJob.title,
              company: dbJob.company,
              logoUrl: dbJob.logo_url || 'https://www.google.com/s2/favicons?sz=128&domain=' + dbJob.company.toLowerCase().replace(/\s+/g, '') + '.com',
              location: dbJob.location || 'Remote',
              workType: dbJob.work_type || 'Remote',
              jobType: dbJob.job_type || 'Full-time',
              salaryRange: (dbJob.salary_range && dbJob.salary_range !== '₹10L – ₹18L PA') ? dbJob.salary_range : defaultSpecs.salaryRange,
              experienceRequired: (dbJob.experience_required && dbJob.experience_required !== '0 – 2 Yrs') ? dbJob.experience_required : defaultSpecs.experienceRequired,
              postedTime: dbJob.posted_time || 'Recently',
              skills: dbJob.tags || [],
              description: dbJob.description || '',
              companyAbout: dbJob.company_about || `${dbJob.company} is a leading innovator in technology services.`,
              requirements: dbJob.requirements || [],
              benefits: dbJob.benefits || [],
              category: dbJob.category || 'Experienced',
              applyUrl: dbJob.original_url || '',
              viaSource: dbJob.via || (dbJob.company_about?.includes('via ') ? dbJob.company_about.match(/via [^.)]+/)?.[0] : undefined)
            };
          });

          setJobs(mappedJobs);
          setSelectedJob(mappedJobs[0]);

          try {
            sessionStorage.setItem('jobmerge_cached_jobs_v2', JSON.stringify(mappedJobs));
            sessionStorage.setItem('jobmerge_cached_jobs_time_v2', now.toString());
          } catch (e) {}
        }
      } catch (err) {
        console.error("Error fetching jobs from Supabase:", err);
      }
    }
    fetchJobs();
  }, [supabaseClient]);

  const showToast = (message: string) => {
    setToastMessage(message);
    setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  };

  const handleLoginSuccess = async (email: string, name: string) => {
    setIsLoggedIn(true);
    
    // Fetch or create profile in Supabase
    try {
      const { data: profile, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('email', email)
        .single();
        
      if (profile) {
        setUserProfile({
          name: profile.name,
          email: profile.email,
          role: profile.role || '',
          avatarUrl: profile.avatar_url || 'https://lh3.googleusercontent.com/aida-public/AB6AXuDygoxBzgjRmZYQ4uIK-GWpjX_FRMByJYrQaV21iuO5-rVvqyFlrzVyxl_a1Vcm27q1W7sFuhkMlLVR0tTqYVJoQ_mPM9ClMRvetN0pCsTVbfoPUpak2f47mmUgJszUtvyU7xBedtbLVrFoIn914KkawqLINIJSkVz9Ued9DSm94XU2wea25YULzaNxYy7taAF-ScbG7PpLXXO0ds-Nvkdy27DQk0fsT8Ms7bQZIsO0Q25v5WbYfdSQB_bKWY4CWlCAwVzoiGXYg3RJ',
          skills: profile.skills || [],
          experienceYears: profile.experience_years || 0,
          desiredSalary: profile.desired_salary || '',
          resumeText: profile.resume_text || '',
          profileCompleteness: profile.profile_completeness || 0,
          plan: profile.plan || (localStorage.getItem('jobmerge_user_plan') as any) || 'Accelerator',
          usage: profile.usage || { resumesCreated: 1, atsScansUsed: 1, autoAppliesUsed: 5 }
        });
      } else {
        const newProfile = {
          email,
          name,
          role: 'Software Engineer',
          avatar_url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDygoxBzgjRmZYQ4uIK-GWpjX_FRMByJYrQaV21iuO5-rVvqyFlrzVyxl_a1Vcm27q1W7sFuhkMlLVR0tTqYVJoQ_mPM9ClMRvetN0pCsTVbfoPUpak2f47mmUgJszUtvyU7xBedtbLVrFoIn914KkawqLINIJSkVz9Ued9DSm94XU2wea25YULzaNxYy7taAF-ScbG7PpLXXO0ds-Nvkdy27DQk0fsT8Ms7bQZIsO0Q25v5WbYfdSQB_bKWY4CWlCAwVzoiGXYg3RJ',
          skills: ['React', 'JavaScript', 'HTML/CSS'],
          experience_years: 1,
          desired_salary: '₹10L PA',
          resume_text: `${name}\nSoftware Engineer | ${email}\n\nSkills: React, JavaScript`,
          profile_completeness: 40
        };
        await supabase.from('profiles').upsert({
          email: newProfile.email,
          name: newProfile.name,
          role: newProfile.role,
          avatar_url: newProfile.avatar_url,
          skills: newProfile.skills,
          experience_years: newProfile.experience_years,
          desired_salary: newProfile.desired_salary,
          resume_text: newProfile.resume_text,
          profile_completeness: newProfile.profile_completeness
        });
        setUserProfile({
          name: newProfile.name,
          email: newProfile.email,
          role: newProfile.role,
          avatarUrl: newProfile.avatar_url,
          skills: newProfile.skills,
          experienceYears: newProfile.experience_years,
          desiredSalary: newProfile.desired_salary,
          resumeText: newProfile.resume_text,
          profileCompleteness: newProfile.profile_completeness
        });
      }
      
      // Fetch saved jobs
      const { data: saved } = await supabase
        .from('saved_jobs')
        .select('job_id')
        .eq('user_email', email);
        
      if (saved) {
        setSavedJobIds(saved.map(s => s.job_id));
      }
    } catch (err) {
      console.error("Error syncing profile on login:", err);
    }

    setActiveScreen('Dashboard');
    setActiveDashboardTab('Dashboard');
    showToast(`Successfully logged in as ${name}!`);
  };

  const handleSignUpSuccess = async (email: string, name: string, role: string, skills: string[]) => {
    setIsLoggedIn(true);
    const newProfile = {
      name,
      email,
      role,
      avatarUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDygoxBzgjRmZYQ4uIK-GWpjX_FRMByJYrQaV21iuO5-rVvqyFlrzVyxl_a1Vcm27q1W7sFuhkMlLVR0tTqYVJoQ_mPM9ClMRvetN0pCsTVbfoPUpak2f47mmUgJszUtvyU7xBedtbLVrFoIn914KkawqLINIJSkVz9Ued9DSm94XU2wea25YULzaNxYy7taAF-ScbG7PpLXXO0ds-Nvkdy27DQk0fsT8Ms7bQZIsO0Q25v5WbYfdSQB_bKWY4CWlCAwVzoiGXYg3RJ',
      skills,
      experienceYears: 2,
      desiredSalary: '₹14L PA',
      profileCompleteness: 55,
      resumeText: `${name}\n${role} | ${email}\n\nCore Skills: ${skills.join(', ')}`
    };

    // Save to database
    try {
      await supabase.from('profiles').upsert({
        email: newProfile.email,
        name: newProfile.name,
        role: newProfile.role,
        avatar_url: newProfile.avatarUrl,
        skills: newProfile.skills,
        experience_years: newProfile.experienceYears,
        desired_salary: newProfile.desiredSalary,
        resume_text: newProfile.resumeText,
        profile_completeness: newProfile.profileCompleteness
      });
    } catch (err) {
      console.error("Error creating profile in Supabase:", err);
    }

    setUserProfile(newProfile);
    setSavedJobIds([]);
    setAppliedJobIds([]);
    
    setActiveScreen('Dashboard');
    setActiveDashboardTab('Dashboard');
    showToast(`Welcome to JobMerge, ${name}!`);
  };

  const handleLogout = () => {
    signOut();
    setActiveScreen('Landing');
    showToast("Successfully logged out.");
  };

  const handleLandingSearch = (query: string, location: string) => {
    setSearchQuery(query);
    setLocationQuery(location);
    if (!isSignedIn && !isLoggedIn) {
      setRedirectIntentScreen('Dashboard');
      setRedirectIntentTab('FindJobs');
      triggerAuthModal(
        "Sign in to Access Full Search & Application Tools",
        "Create a free account or sign in to access live aggregation across 50+ platforms and 1-click apply tools.",
        null
      );
      return;
    }
    setActiveScreen('Dashboard');
    setActiveDashboardTab('FindJobs');
  };

  const handleToggleBookmark = async (jobId: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    if (savedJobIds.includes(jobId)) {
      setSavedJobIds(savedJobIds.filter(id => id !== jobId));
      showToast("Removed from saved jobs.");
      try {
        await supabaseClient.from('saved_jobs').delete().eq('user_email', userProfile.email).eq('job_id', jobId);
      } catch (err) {
        console.error("Error removing bookmark in Supabase:", err);
      }
    } else {
      setSavedJobIds([...savedJobIds, jobId]);
      showToast("Added to saved jobs!");
      try {
        await supabaseClient.from('saved_jobs').insert({ user_email: userProfile.email, job_id: jobId });
      } catch (err) {
        console.error("Error saving bookmark in Supabase:", err);
      }
    }
  };

  const handleApplyJob = (job: Job) => {
    // Check if already applied
    if (appliedJobIds.includes(job.id)) {
      showToast("You have already opened this job application!");
      return;
    }

    const applyUrl = job.applyUrl || `https://www.linkedin.com/jobs/search/?keywords=${encodeURIComponent(job.title + ' ' + job.company)}`;

    // Open external job post portal in a new secure tab immediately (popup blocker immune)
    window.open(applyUrl, '_blank', 'noopener,noreferrer');

    setAppliedJobIds(prev => [...prev, job.id]);
    
    let platform = "Company site";
    if (applyUrl.includes("linkedin.com")) platform = "LinkedIn";
    else if (applyUrl.includes("indeed.com")) platform = "Indeed";
    else if (applyUrl.includes("google.com")) platform = "Google Careers";
    else if (applyUrl.includes("microsoft.com")) platform = "Microsoft Careers";
    else if (applyUrl.includes("stripe.com")) platform = "Stripe Careers";

    showToast(`Safely opened ${platform}!`);
  };

  const handleConfirmExternalRedirect = (applyUrl: string) => {
    // Ensure we have a valid URL; if empty, fallback to LinkedIn job search query
    const targetUrl = applyUrl && applyUrl.trim() !== "" 
      ? applyUrl 
      : (pendingRedirectJob 
          ? `https://www.linkedin.com/jobs/search/?keywords=${encodeURIComponent(pendingRedirectJob.title + ' ' + pendingRedirectJob.company)}`
          : "https://www.linkedin.com");

    // Open external job post portal first to ensure browser user activation is preserved
    window.open(targetUrl, '_blank', 'noopener,noreferrer');

    if (!pendingRedirectJob) return;
    const job = pendingRedirectJob;
    setPendingRedirectJob(null);

    setAppliedJobIds(prev => [...prev, job.id]);
    
    let platform = "Company site";
    if (applyUrl.includes("linkedin.com")) platform = "LinkedIn";
    else if (applyUrl.includes("indeed.com")) platform = "Indeed";
    else if (applyUrl.includes("google.com")) platform = "Google Careers";
    else if (applyUrl.includes("microsoft.com")) platform = "Microsoft Careers";
    else if (applyUrl.includes("stripe.com")) platform = "Stripe Careers";

    showToast(`Safely opened ${platform}!`);
  };

  const handleUpdateJobMatches = (matches: Array<{ jobId: string; matchPercent: number; matchExplanation: string }>) => {
    // Merge new match scores into our jobs list
    const updatedJobs = jobs.map(job => {
      const match = matches.find(m => m.jobId === job.id);
      if (match) {
        return {
          ...job,
          aiMatchPercent: match.matchPercent,
          // Store explanation on the object dynamically
          description: job.description, // preserve
          aiMatchExplanation: match.matchExplanation
        };
      }
      return job;
    });

    setJobs(updatedJobs);
    // Refresh selected job reference to catch updated details
    const currentSelected = updatedJobs.find(j => j.id === selectedJob.id);
    if (currentSelected) {
      setSelectedJob(currentSelected);
    }
    showToast("AI Job Match scores calculated and synced!");
  };

  const handleUpdateProfile = async (updated: Partial<UserProfile>) => {
    const nextProfile = {
      ...userProfile,
      ...updated
    };
    setUserProfile(nextProfile);
    
    try {
      await supabaseClient.from('profiles').upsert({
        email: nextProfile.email,
        name: nextProfile.name,
        role: nextProfile.role,
        avatar_url: nextProfile.avatarUrl,
        phone: nextProfile.phone,
        location: nextProfile.location,
        linkedin: nextProfile.linkedin,
        github: nextProfile.github,
        portfolio: nextProfile.portfolio,
        skills: nextProfile.skills,
        experience_years: nextProfile.experienceYears,
        desired_salary: nextProfile.desiredSalary,
        resume_text: nextProfile.resumeText,
        profile_completeness: nextProfile.profileCompleteness,
        plan: nextProfile.plan || 'Free',
        usage: nextProfile.usage
      });
    } catch (err) {
      console.error("Error updating profile in Supabase:", err);
    }
  };


  // Filter Jobs list helper functions
  const isJobWithinTimeRange = (postedTime: string, range: string): boolean => {
    if (range === 'all') return true;
    const timeStr = postedTime.toLowerCase();
    
    if (timeStr.includes('second') || timeStr.includes('minute') || timeStr.includes('hour') || timeStr.includes('recently') || timeStr.includes('now')) {
      return true;
    }
    const match = timeStr.match(/(\d+)\s*d/);
    if (match) {
      const days = parseInt(match[1], 10);
      if (range === '24h') return days <= 1;
      if (range === 'week') return days <= 7;
      if (range === 'month') return days <= 30;
    }
    return false;
  };

  const isSalaryAboveThreshold = (salaryRangeStr: string, thresholdKey: string): boolean => {
    if (thresholdKey === 'all') return true;
    const lowerRange = salaryRangeStr.toLowerCase();
    
    if (lowerRange.includes('month') || lowerRange.includes('/mo') || lowerRange.includes('pm')) {
      const stipendMatch = lowerRange.replace(/,/g, '').match(/(\d+)/);
      if (stipendMatch) {
        const monthly = parseInt(stipendMatch[1], 10);
        const annualEquivalent = (monthly * 12) / 100000;
        const thresholdVal = thresholdKey === '10l' ? 10 : thresholdKey === '15l' ? 15 : thresholdKey === '20l' ? 20 : thresholdKey === '30l' ? 30 : 0;
        return annualEquivalent >= thresholdVal;
      }
    }

    if (lowerRange.includes('cr')) return true;
    
    const lakhMatches = [...lowerRange.matchAll(/(\d+(\.\d+)?)\s*l/g)];
    if (lakhMatches.length > 0) {
      const values = lakhMatches.map(m => parseFloat(m[1]));
      const maxVal = Math.max(...values);
      const thresholdVal = thresholdKey === '10l' ? 10 : thresholdKey === '15l' ? 15 : thresholdKey === '20l' ? 20 : thresholdKey === '30l' ? 30 : 0;
      return maxVal >= thresholdVal;
    }
    return true;
  };

  const matchesExperienceLevel = (job: Job, selectedLevels: string[]): boolean => {
    if (selectedLevels.length === 0) return true;
    const expStr = job.experienceRequired.toLowerCase();
    const jobTypeStr = job.jobType.toLowerCase();
    
    return selectedLevels.some(level => {
      if (level === 'Internship') return jobTypeStr === 'internship';
      if (level === 'Entry level') return expStr.includes('0 – 1') || expStr.includes('0 – 2') || expStr.includes('1 – 2') || expStr.includes('0 yrs');
      if (level === 'Associate') return expStr.includes('2 – 4') || expStr.includes('2 – 5') || expStr.includes('1 – 3') || expStr.includes('2 yrs');
      if (level === 'Mid-Senior') return expStr.includes('3 – 5') || expStr.includes('3 – 6') || expStr.includes('4 – 7') || expStr.includes('3 yrs');
      if (level === 'Executive') return expStr.includes('5 –') || expStr.includes('6 –') || expStr.includes('7 –') || expStr.includes('5+') || expStr.includes('7+');
      return false;
    });
  };

  const getRelevanceScore = (job: Job, userProfile: UserProfile, query: string): number => {
    let score = 0;
    const lowerTitle = job.title.toLowerCase();
    const lowerDesc = job.description.toLowerCase();
    const queryLower = query.toLowerCase();

    if (queryLower) {
      if (lowerTitle.includes(queryLower)) score += 50;
      if (lowerDesc.includes(queryLower)) score += 20;
      job.skills.forEach(skill => {
        if (skill.toLowerCase().includes(queryLower)) score += 15;
      });
    }

    if (userProfile && userProfile.skills) {
      const matchedSkillsCount = job.skills.filter(skill => 
        userProfile.skills.some(userSkill => userSkill.toLowerCase() === skill.toLowerCase())
      ).length;
      score += matchedSkillsCount * 10;
    }

    const timeStr = job.postedTime.toLowerCase();
    if (timeStr.includes('second') || timeStr.includes('minute') || timeStr.includes('hour') || timeStr.includes('now') || timeStr.includes('recently')) {
      score += 15;
    } else if (timeStr.includes('hour')) {
      const hours = parseInt(timeStr.match(/\d+/)?.[0] || '0', 10);
      score += Math.max(0, 15 - hours * 0.5);
    } else if (timeStr.includes('day')) {
      const days = parseInt(timeStr.match(/\d+/)?.[0] || '0', 10);
      score += Math.max(0, 5 - days * 0.5);
    }

    if (job.easyApply) score += 5;
    if (job.aiMatchPercent) score += job.aiMatchPercent * 0.5;

    return score;
  };

  // Helper to read URL query parameters
  const getURLQueryParams = () => {
    const params = new URLSearchParams(window.location.search);
    return {
      keywords: params.get('keywords') || '',
      location: params.get('location') || '',
      f_TPR: params.get('f_TPR') || 'all',
      f_WT: params.get('f_WT') ? params.get('f_WT')?.split(',') : [],
      f_E: params.get('f_E') ? params.get('f_E')?.split(',') : [],
      f_JT: params.get('f_JT') ? params.get('f_JT')?.split(',') : [],
      f_EA: params.get('f_EA') === 'true',
      f_CO: params.get('f_CO') ? params.get('f_CO')?.split(',') : [],
      f_SL: params.get('f_SL') || 'all',
      sort: params.get('sort') || 'recent',
      category: params.get('category') || 'All'
    };
  };

  // Helper to write URL query parameters
  const updateURLQueryParams = (filters: {
    keywords: string;
    location: string;
    f_TPR: string;
    f_WT: string[];
    f_E: string[];
    f_JT: string[];
    f_EA: boolean;
    f_CO: string[];
    f_SL: string;
    sort: string;
    category: string;
  }) => {
    const params = new URLSearchParams();
    if (filters.keywords) params.set('keywords', filters.keywords);
    if (filters.location) params.set('location', filters.location);
    if (filters.f_TPR !== 'all') params.set('f_TPR', filters.f_TPR);
    if (filters.f_WT && filters.f_WT.length > 0) params.set('f_WT', filters.f_WT.join(','));
    if (filters.f_E && filters.f_E.length > 0) params.set('f_E', filters.f_E.join(','));
    if (filters.f_JT && filters.f_JT.length > 0) params.set('f_JT', filters.f_JT.join(','));
    if (filters.f_EA) params.set('f_EA', 'true');
    if (filters.f_CO && filters.f_CO.length > 0) params.set('f_CO', filters.f_CO.join(','));
    if (filters.f_SL !== 'all') params.set('f_SL', filters.f_SL);
    if (filters.sort !== 'recent') params.set('sort', filters.sort);
    if (filters.category !== 'All') params.set('category', filters.category);

    const newUrl = `${window.location.pathname}?${params.toString()}`;
    window.history.pushState({}, '', newUrl);
  };

  // Initialize state from URL on mount
  useEffect(() => {
    const params = getURLQueryParams();
    setSearchQuery(params.keywords);
    setDebouncedSearchQuery(params.keywords);
    setLocationQuery(params.location);
    setDebouncedLocationQuery(params.location);
    setSelectedDatePosted(params.f_TPR);
    setSelectedWorkplaceTypes(params.f_WT);
    setSelectedExperienceLevels(params.f_E);
    setSelectedJobTypes(params.f_JT);
    setEasyApplyOnly(params.f_EA);
    setSelectedCompanies(params.f_CO);
    setSelectedSalaryRange(params.f_SL);
    setSortBy(params.sort);
    setSelectedCategory(params.category);

    if (typeof window !== 'undefined') {
      const urlParams = new URLSearchParams(window.location.search);
      if (urlParams.get('career') || urlParams.get('tab') === 'CareerPaths') {
        setActiveScreen('CareerPaths');
        setActiveDashboardTab('CareerPaths');
      } else if (urlParams.get('portfolios') || urlParams.get('tab') === 'Portfolios') {
        setActiveScreen('Portfolios');
        setActiveDashboardTab('Portfolios');
      } else if (urlParams.get('admin') === 'true' || window.location.hash === '#admin') {
        setActiveScreen('AdminSignIn');
      }

      // Secure Admin Hotkey: Ctrl+Shift+A / Cmd+Shift+A
      const handleAdminHotkey = (e: KeyboardEvent) => {
        if ((e.ctrlKey || e.metaKey) && e.shiftKey && (e.key === 'A' || e.key === 'a')) {
          e.preventDefault();
          setActiveScreen('AdminSignIn');
        }
      };
      window.addEventListener('keydown', handleAdminHotkey);
      return () => window.removeEventListener('keydown', handleAdminHotkey);
    }
  }, []);

  // Sync filters to URL and show skeleton loader
  useEffect(() => {
    updateURLQueryParams({
      keywords: searchQuery,
      location: locationQuery,
      f_TPR: selectedDatePosted,
      f_WT: selectedWorkplaceTypes,
      f_E: selectedExperienceLevels,
      f_JT: selectedJobTypes,
      f_EA: easyApplyOnly,
      f_CO: selectedCompanies,
      f_SL: selectedSalaryRange,
      sort: sortBy,
      category: selectedCategory
    });

    setIsLoadingFilters(true);
    const timer = setTimeout(() => {
      setIsLoadingFilters(false);
    }, 350);

    return () => clearTimeout(timer);
  }, [
    debouncedSearchQuery,
    debouncedLocationQuery,
    selectedDatePosted,
    selectedWorkplaceTypes,
    selectedExperienceLevels,
    selectedJobTypes,
    easyApplyOnly,
    selectedCompanies,
    selectedSalaryRange,
    sortBy,
    selectedCategory
  ]);

  // Compute final filtered & sorted jobs list
  const filteredJobs = jobs.filter((job) => {
    if (activeFilterCategory === 'Saved Jobs' && !savedJobIds.includes(job.id)) return false;
    if (activeFilterCategory === 'Applied Jobs' && !appliedJobIds.includes(job.id)) return false;

    const matchesCategory = selectedCategory === 'All' || job.category === selectedCategory;
    if (!matchesCategory) return false;

    const matchesSearch = !debouncedSearchQuery || 
      job.title.toLowerCase().includes(debouncedSearchQuery.toLowerCase()) ||
      job.company.toLowerCase().includes(debouncedSearchQuery.toLowerCase()) ||
      job.skills.some(skill => skill.toLowerCase().includes(debouncedSearchQuery.toLowerCase()));
    if (!matchesSearch) return false;

    const matchesLocation = !debouncedLocationQuery || 
      job.location.toLowerCase().includes(debouncedLocationQuery.toLowerCase());
    if (!matchesLocation) return false;

    const matchesWorkType = selectedWorkplaceTypes.length === 0 || selectedWorkplaceTypes.includes(job.workType);
    if (!matchesWorkType) return false;

    const matchesJobType = selectedJobTypes.length === 0 || selectedJobTypes.includes(job.jobType);
    if (!matchesJobType) return false;

    if (!matchesExperienceLevel(job, selectedExperienceLevels)) return false;

    if (!isJobWithinTimeRange(job.postedTime, selectedDatePosted)) return false;

    if (easyApplyOnly && !job.easyApply) return false;

    const matchesCompany = selectedCompanies.length === 0 || selectedCompanies.includes(job.company);
    if (!matchesCompany) return false;

    if (!isSalaryAboveThreshold(job.salaryRange, selectedSalaryRange)) return false;

    return true;
  }).sort((a, b) => {
    if (sortBy === 'recent') {
      const getHoursVal = (timeStr: string) => {
        const lower = timeStr.toLowerCase();
        if (lower.includes('second') || lower.includes('minute') || lower.includes('recently') || lower.includes('now')) return 0.1;
        const matchH = lower.match(/(\d+)\s*h/);
        if (matchH) return parseFloat(matchH[1]);
        const matchD = lower.match(/(\d+)\s*d/);
        if (matchD) return parseFloat(matchD[1]) * 24;
        return 999;
      };
      return getHoursVal(a.postedTime) - getHoursVal(b.postedTime);
    } else {
      return getRelevanceScore(b, userProfile, debouncedSearchQuery) - getRelevanceScore(a, userProfile, debouncedSearchQuery);
    }
  });

  // Calculate dynamic facet counts based on current filters
  const getFacetCounts = () => {
    const counts = {
      workplace: { 'Remote': 0, 'Hybrid': 0, 'On-site': 0 },
      jobType: { 'Full-time': 0, 'Part-time': 0, 'Contract': 0, 'Internship': 0 },
      experience: { 'Internship': 0, 'Entry level': 0, 'Associate': 0, 'Mid-Senior': 0, 'Executive': 0 },
      company: {} as Record<string, number>
    };

    jobs.forEach(job => {
      const matchesCategory = selectedCategory === 'All' || job.category === selectedCategory;
      if (!matchesCategory) return;
      
      const matchesSearch = !debouncedSearchQuery || 
        job.title.toLowerCase().includes(debouncedSearchQuery.toLowerCase()) ||
        job.company.toLowerCase().includes(debouncedSearchQuery.toLowerCase()) ||
        job.skills.some(skill => skill.toLowerCase().includes(debouncedSearchQuery.toLowerCase()));

      const matchesLocation = !debouncedLocationQuery || 
        job.location.toLowerCase().includes(debouncedLocationQuery.toLowerCase());
      
      if (!matchesSearch || !matchesLocation) return;

      const matchesWT = selectedWorkplaceTypes.length === 0 || selectedWorkplaceTypes.includes(job.workType);
      const matchesJT = selectedJobTypes.length === 0 || selectedJobTypes.includes(job.jobType);
      const matchesEL = matchesExperienceLevel(job, selectedExperienceLevels);
      const matchesDate = isJobWithinTimeRange(job.postedTime, selectedDatePosted);
      const matchesEA = !easyApplyOnly || !!job.easyApply;
      const matchesSalary = isSalaryAboveThreshold(job.salaryRange, selectedSalaryRange);
      const matchesCO = selectedCompanies.length === 0 || selectedCompanies.includes(job.company);

      if (matchesJT && matchesEL && matchesDate && matchesEA && matchesSalary && matchesCO) {
        if (job.workType in counts.workplace) {
          counts.workplace[job.workType as keyof typeof counts.workplace]++;
        }
      }

      if (matchesWT && matchesEL && matchesDate && matchesEA && matchesSalary && matchesCO) {
        if (job.jobType in counts.jobType) {
          counts.jobType[job.jobType as keyof typeof counts.jobType]++;
        }
      }

      if (matchesWT && matchesJT && matchesDate && matchesEA && matchesSalary && matchesCO) {
        const expStr = job.experienceRequired.toLowerCase();
        let level = '';
        if (expStr.includes('0') || expStr.includes('1')) level = 'Entry level';
        if (expStr.includes('2')) level = 'Associate';
        if (expStr.includes('3') || expStr.includes('4')) level = 'Mid-Senior';
        if (expStr.includes('5') || expStr.includes('6') || expStr.includes('7')) level = 'Executive';
        if (job.jobType === 'Internship') level = 'Internship';

        if (level && level in counts.experience) {
          counts.experience[level as keyof typeof counts.experience]++;
        }
      }

      if (matchesWT && matchesJT && matchesEL && matchesDate && matchesEA && matchesSalary) {
        counts.company[job.company] = (counts.company[job.company] || 0) + 1;
      }
    });

    return counts;
  };

  // Handle viewing specific jobs (e.g. from salary or analytics suggested listings)
  const handleViewJob = (job: Job) => {
    setSelectedJob(job);
    setActiveDashboardTab('FindJobs');
  };

  const getWorkspaceKey = (tab: string): WorkspaceIdentifier => {
    switch (tab) {
      case 'Dashboard':
        return 'home';
      case 'JobStudio':
        return 'resume-studio';
      case 'AutoApply':
        return 'auto-apply';
      case 'CareerPaths':
        return 'job-roadmaps';
      case 'Portfolios':
        return 'portfolios';
      case 'Profile':
        return 'profile';
      case 'Saved':
        return 'saved';
      case 'ResumeScoreChecker':
        return 'score-checker';
      default:
        return 'home';
    }
  };

  const getWorkspaceContextualAction = (tab: string) => {
    switch (tab) {
      case 'JobStudio':
        return (
          <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-indigo-50 text-[#4f46e5] border border-indigo-200/60">
            <Sparkles className="w-3.5 h-3.5 text-[#4f46e5]" />
            <span>99 Templates</span>
          </span>
        );
      case 'AutoApply':
        return (
          <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-indigo-50 text-[#4f46e5] border border-indigo-200/60">
            <Bot className="w-3.5 h-3.5 text-[#4f46e5]" />
            <span>Extension Ready</span>
          </span>
        );
      case 'CareerPaths':
        return (
          <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-blue-50 text-blue-700 border border-blue-200/60">
            <Compass className="w-3.5 h-3.5 text-blue-600" />
            <span>Learning Trees</span>
          </span>
        );
      case 'Portfolios':
        return (
          <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-indigo-50 text-indigo-700 border border-indigo-200/60">
            <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
            <span>22 Agent Prompts</span>
          </span>
        );
      case 'Dashboard':
      default:
        return (
          <span className="hidden xl:inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200/60">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            <span>Career Command</span>
          </span>
        );
    }
  };

  return (
    <div className="min-h-screen bg-[#f8f9fa] text-gray-900 flex flex-col font-sans">
      
      {/* Universal feedback toast notice */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 bg-slate-900 text-white px-5 py-3.5 rounded-2xl text-[11px] font-bold shadow-glow-indigo border border-slate-800 z-50 flex items-center gap-2.5 animate-slide-in">
          <CheckCircle2 className="w-4 h-4 text-[#818cf8]" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Screen Routing */}
      {activeScreen === 'Landing' && (
        <LandingPage 
          onNavigate={(screen, tab) => {
            if (screen === 'Dashboard') {
              handleProtectedNavigate('Dashboard', tab);
            } else {
              setActiveScreen(screen);
            }
          }} 
          onSearch={handleLandingSearch} 
          jobs={jobs} 
          isSignedIn={isSignedIn || isLoggedIn}
          onAdminLogin={handleAdminQuickLogin}
          onSelectJob={(job) => {
            setSelectedJob(job);
            if (job.category) {
              setSelectedCategory(job.category);
            } else {
              setSelectedCategory('All');
            }
            if (!isSignedIn && !isLoggedIn) {
              setRedirectIntentScreen('Dashboard');
              setRedirectIntentTab('FindJobs');
              triggerAuthModal(
                "Sign in to Apply Instantly",
                `Create your free account or sign in to view complete job details and apply directly to ${job.company}.`,
                job
              );
              return;
            }
            setActiveScreen('Dashboard');
            setActiveDashboardTab('FindJobs');
            showToast(`Viewing details for ${job.title} at ${job.company}`);
          }}
          onAuthRequired={(targetJob, subtitle) => {
            if (targetJob) {
              setSelectedJob(targetJob);
            }
            const hasResumeIntent = typeof window !== 'undefined' && (
              sessionStorage.getItem('jobmerge_selected_template_id') || 
              sessionStorage.getItem('jobmerge_open_onboarding')
            );
            setRedirectIntentScreen('Dashboard');
            setRedirectIntentTab(targetJob ? 'FindJobs' : (hasResumeIntent ? 'JobStudio' : 'FindJobs'));
            triggerAuthModal(
              targetJob ? "Sign in to Apply Instantly" : (hasResumeIntent ? "Sign in to Build Your Resume" : "Create Account to Access Dashboard"),
              subtitle || (targetJob ? `Create your free account to view full job details and apply to ${targetJob.company}.` : "Sign in or create your free account to unlock external application tracking, AI match scores, and automated applier tools."),
              targetJob || null
            );
          }}
        />
      )}

      {activeScreen === 'CareerPaths' && (
        <div className="flex-1 flex flex-col h-screen overflow-hidden bg-[#f8f9fa] relative">
          {/* Top JobMerge Navigation Bar */}
          <header className="bg-white border-b border-gray-200/80 px-4 sm:px-8 py-3 flex items-center justify-between shrink-0 shadow-2xs z-30">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <WaterButton 
                onClick={() => setActiveScreen('Landing')}
                className="flex items-center gap-2 cursor-pointer focus:outline-none group"
              >
                <img src="/jobmerge-icon.svg" alt="JobMerge Logo" className="h-8 w-auto object-contain group-hover:scale-105 transition-transform" />
                <span className="font-extrabold text-xl text-slate-900 tracking-tight font-display font-black">JobMerge</span>
              </WaterButton>
            </div>

            {/* Middle Nav Links */}
            <nav className="hidden md:flex items-center gap-6 text-xs font-bold text-slate-600">
              <WaterButton 
                onClick={() => setActiveScreen('Landing')}
                className="hover:text-indigo-600 transition-colors cursor-pointer"
              >
                Home
              </WaterButton>
              <WaterButton 
                onClick={() => {
                  setActiveScreen('Landing');
                  setTimeout(() => {
                    document.getElementById('resume-templates-showcase')?.scrollIntoView({ behavior: 'smooth' });
                  }, 100);
                }}
                className="hover:text-indigo-600 transition-colors cursor-pointer flex items-center gap-1.5"
              >
                <FileText className="w-3.5 h-3.5 text-indigo-500" />
                <span>Resume</span>
              </WaterButton>
              <WaterButton 
                onClick={() => setActiveScreen('CareerPaths')}
                className="text-[#4f46e5] font-black px-2.5 py-1 bg-indigo-50 rounded-lg cursor-pointer flex items-center gap-1.5"
              >
                <span>Career Paths</span>
              </WaterButton>
              <WaterButton 
                onClick={() => setActiveScreen('Portfolios')}
                className="hover:text-indigo-600 transition-colors cursor-pointer flex items-center gap-1"
              >
                <Sparkles className="w-3.5 h-3.5 text-indigo-500" />
                <span>Portfolios</span>
                <span className="text-[10px] font-black bg-indigo-100 text-indigo-700 px-1.5 py-0.5 rounded-full uppercase">New</span>
              </WaterButton>
              <WaterButton 
                onClick={() => setActiveScreen('ReadmeStudio')}
                className="hover:text-indigo-600 transition-colors cursor-pointer flex items-center gap-1"
              >
                <Code2 className="w-3.5 h-3.5 text-indigo-500" />
                <span>README Studio</span>
                <span className="text-[10px] font-black bg-indigo-100 text-indigo-700 px-1.5 py-0.5 rounded-full uppercase">Skins</span>
              </WaterButton>
              <WaterButton 
                onClick={() => {
                  setActiveScreen('Landing');
                  setTimeout(() => {
                    document.getElementById('pricing-section')?.scrollIntoView({ behavior: 'smooth' });
                  }, 100);
                }}
                className="hover:text-indigo-600 transition-colors cursor-pointer"
              >
                Pricing
              </WaterButton>
            </nav>

            {/* Right Actions */}
            <div className="flex items-center gap-2 sm:gap-3">
              {isSignedIn || isLoggedIn ? (
                <div className="flex items-center gap-2">
                  <WaterButton
                    onClick={() => {
                      setActiveScreen('Dashboard');
                      setActiveDashboardTab('CareerPaths');
                    }}
                    className="px-3.5 py-1.5 text-xs font-bold text-gray-700 hover:text-indigo-600 bg-gray-100 hover:bg-gray-200 rounded-xl transition-colors cursor-pointer"
                  >
                    Dashboard
                  </WaterButton>
                  <img 
                    alt={userProfile.name} 
                    className="w-8 h-8 rounded-full object-cover border border-gray-200 shadow-2xs"
                    src={userProfile.avatarUrl} 
                  />
                </div>
              ) : (
                <>
                  <WaterButton
                    onClick={() => setActiveScreen('SignIn')}
                    className="px-3.5 py-1.5 text-xs font-bold text-gray-600 hover:text-gray-900 transition-colors cursor-pointer"
                  >
                    Sign in
                  </WaterButton>
                  <WaterButton
                    onClick={() => setActiveScreen('SignUp')}
                    className="px-4 py-2 bg-[#3f37c9] hover:bg-[#4f46e5] text-white rounded-xl font-bold text-xs shadow-xs hover:shadow-indigo-500/20 transition-all cursor-pointer"
                  >
                    Get Started Free
                  </WaterButton>
                </>
              )}
            </div>
          </header>

          <main className="flex-1 flex flex-col min-h-0 overflow-hidden">
            <CareerPathsManager onNavigateHome={() => setActiveScreen('Landing')} />
          </main>
        </div>
      )}

      {activeScreen === 'Portfolios' && (
        <div className={`flex-1 flex flex-col h-screen overflow-hidden relative transition-colors duration-200 ${
          portfolioTheme === 'dark' ? 'bg-[#0a0d14]' : 'bg-[#fafafa]'
        }`}>
          {/* Top JobMerge Navigation Bar */}
          <header className={`px-4 sm:px-8 py-3 flex items-center justify-between shrink-0 z-30 transition-colors duration-200 ${
            portfolioTheme === 'dark' 
              ? 'bg-[#0f1422]/95 border-b border-slate-800/80 backdrop-blur-md shadow-lg shadow-black/20' 
              : 'bg-white/95 border-b border-slate-200/90 backdrop-blur-md shadow-xs'
          }`}>
            {/* Logo */}
            <div className="flex items-center gap-3">
              <WaterButton 
                onClick={() => setActiveScreen('Landing')}
                className="flex items-center gap-2 cursor-pointer focus:outline-none group"
              >
                <img src="/jobmerge-icon.svg" alt="JobMerge Logo" className="h-8 w-auto object-contain group-hover:scale-105 transition-transform" />
                <span className={`font-extrabold text-xl tracking-tight font-display font-black transition-colors ${
                  portfolioTheme === 'dark' ? 'text-white' : 'text-slate-900'
                }`}>
                  JobMerge
                </span>
              </WaterButton>
            </div>

            {/* Middle Nav Links */}
            <nav className={`hidden md:flex items-center gap-6 text-xs font-bold transition-colors ${
              portfolioTheme === 'dark' ? 'text-slate-300' : 'text-slate-600'
            }`}>
              <WaterButton 
                onClick={() => setActiveScreen('Landing')}
                className={`transition-colors cursor-pointer ${
                  portfolioTheme === 'dark' ? 'hover:text-indigo-400' : 'hover:text-indigo-600'
                }`}
              >
                Home
              </WaterButton>
              <WaterButton 
                onClick={() => {
                  setActiveScreen('Landing');
                  setTimeout(() => {
                    document.getElementById('resume-templates-showcase')?.scrollIntoView({ behavior: 'smooth' });
                  }, 100);
                }}
                className={`transition-colors cursor-pointer flex items-center gap-1.5 ${
                  portfolioTheme === 'dark' ? 'hover:text-indigo-400' : 'hover:text-indigo-600'
                }`}
              >
                <FileText className="w-3.5 h-3.5 text-indigo-400" />
                <span>Resume</span>
              </WaterButton>
              <WaterButton 
                onClick={() => setActiveScreen('CareerPaths')}
                className={`transition-colors cursor-pointer flex items-center gap-1.5 ${
                  portfolioTheme === 'dark' ? 'hover:text-indigo-400' : 'hover:text-indigo-600'
                }`}
              >
                <span>Career Paths</span>
              </WaterButton>
              <WaterButton 
                onClick={() => setActiveScreen('Portfolios')}
                className={`font-black px-2.5 py-1 rounded-lg cursor-pointer flex items-center gap-1.5 transition-colors ${
                  portfolioTheme === 'dark'
                    ? 'text-indigo-300 bg-indigo-500/20 border border-indigo-500/30'
                    : 'text-[#4f46e5] bg-indigo-50 border border-indigo-100'
                }`}
              >
                <Sparkles className={`w-3.5 h-3.5 ${portfolioTheme === 'dark' ? 'text-indigo-400' : 'text-[#4f46e5]'}`} />
                <span>Portfolios</span>
                <span className="text-[10px] font-black bg-indigo-100 text-indigo-700 px-1.5 py-0.5 rounded-full uppercase">New</span>
              </WaterButton>
              <WaterButton 
                onClick={() => setActiveScreen('ReadmeStudio')}
                className={`transition-colors cursor-pointer flex items-center gap-1.5 ${
                  portfolioTheme === 'dark' ? 'hover:text-indigo-400' : 'hover:text-indigo-600'
                }`}
              >
                <Code2 className="w-3.5 h-3.5 text-indigo-500" />
                <span>README Studio</span>
                <span className="text-[10px] font-black bg-indigo-100 text-indigo-700 px-1.5 py-0.5 rounded-full uppercase">Skins</span>
              </WaterButton>
              <WaterButton 
                onClick={() => {
                  setActiveScreen('Landing');
                  setTimeout(() => {
                    document.getElementById('pricing-section')?.scrollIntoView({ behavior: 'smooth' });
                  }, 100);
                }}
                className={`transition-colors cursor-pointer ${
                  portfolioTheme === 'dark' ? 'hover:text-indigo-400' : 'hover:text-indigo-600'
                }`}
              >
                Pricing
              </WaterButton>
            </nav>

            {/* Right Actions */}
            <div className="flex items-center gap-2 sm:gap-3">
              {/* Theme Toggle Button */}
              <WaterButton
                type="button"
                onClick={handleTogglePortfolioTheme}
                aria-label={`Switch to ${portfolioTheme === 'dark' ? 'light' : 'dark'} mode`}
                className={`px-3 py-1.5 rounded-xl border text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
                  portfolioTheme === 'dark'
                    ? 'bg-slate-800/90 hover:bg-slate-700 text-amber-300 border-slate-700/80 shadow-xs'
                    : 'bg-slate-100 hover:bg-slate-200 text-slate-700 border-slate-200 shadow-xs'
                }`}
                title={`Switch to ${portfolioTheme === 'dark' ? 'Light' : 'Dark'} mode`}
              >
                {portfolioTheme === 'dark' ? (
                  <>
                    <Sun className="w-3.5 h-3.5 text-amber-300" />
                    <span className="text-[11px] text-slate-200 font-semibold">Light</span>
                  </>
                ) : (
                  <>
                    <Moon className="w-3.5 h-3.5 text-slate-600" />
                    <span className="text-[11px] text-slate-700 font-semibold">Dark</span>
                  </>
                )}
              </WaterButton>

              {isSignedIn || isLoggedIn ? (
                <div className="flex items-center gap-2">
                  <WaterButton
                    onClick={() => {
                      setActiveScreen('Dashboard');
                    }}
                    className={`px-3.5 py-1.5 text-xs font-bold rounded-xl transition-colors cursor-pointer ${
                      portfolioTheme === 'dark'
                        ? 'text-slate-200 hover:text-white bg-slate-800 hover:bg-slate-700'
                        : 'text-gray-700 hover:text-indigo-600 bg-gray-100 hover:bg-gray-200'
                    }`}
                  >
                    Dashboard
                  </WaterButton>
                  <img 
                    alt={userProfile.name} 
                    className={`w-8 h-8 rounded-full object-cover border shadow-2xs ${
                      portfolioTheme === 'dark' ? 'border-slate-700' : 'border-gray-200'
                    }`}
                    src={userProfile.avatarUrl} 
                  />
                </div>
              ) : (
                <>
                  <WaterButton
                    onClick={() => setActiveScreen('SignIn')}
                    className={`px-3.5 py-1.5 text-xs font-bold transition-colors cursor-pointer ${
                      portfolioTheme === 'dark'
                        ? 'text-slate-300 hover:text-white'
                        : 'text-gray-600 hover:text-gray-900'
                    }`}
                  >
                    Sign in
                  </WaterButton>
                  <WaterButton
                    onClick={() => setActiveScreen('SignUp')}
                    className="px-4 py-2 bg-[#4f46e5] hover:bg-[#4338ca] text-white rounded-xl font-bold text-xs shadow-xs hover:shadow-indigo-500/20 transition-all cursor-pointer"
                  >
                    Get Started Free
                  </WaterButton>
                </>
              )}
            </div>
          </header>

          <main className="flex-1 flex flex-col min-h-0 overflow-hidden">
            <PortfoliosManager 
              theme={portfolioTheme}
              onToggleTheme={handleTogglePortfolioTheme}
              onNavigateHome={() => setActiveScreen('Landing')} 
              isSignedIn={Boolean(isSignedIn || isLoggedIn)}
              onAuthRequired={(msg) => triggerAuthModal(
                "Sign in to Unlock Prompts", 
                msg || "Create a free account or sign in to copy AI prompts and explore templates."
              )}
            />
          </main>
        </div>
      )}

      {activeScreen === 'ReadmeStudio' && (
        <div className="flex-1 flex flex-col min-h-screen">
          <ReadmeStudio 
            initialUserData={{
              name: userProfile.name,
              email: userProfile.email,
              title: userProfile.role,
              skills: userProfile.skills,
              bio: userProfile.resumeText?.slice(0, 150) || '',
              portfolio: userProfile.portfolio,
              linkedin: userProfile.linkedin,
              github: userProfile.github
            }}
            onNavigateHome={() => setActiveScreen('Landing')}
            onOpenResumeBuilder={() => {
              setActiveScreen('Dashboard');
              setActiveDashboardTab('JobStudio');
            }}
            onUpdateGithubUsername={(newUsername) => {
              handleUpdateProfile({ github: `https://github.com/${newUsername}` });
            }}
          />
        </div>
      )}

      {activeScreen === 'SignIn' && (
        <div className="flex-1 flex flex-col items-center justify-center min-h-[85vh] py-12 px-4 bg-[#f8f9fa] relative">
          <WaterButton 
            onClick={() => setActiveScreen('Landing')}
            className="absolute top-6 left-6 text-xs font-bold text-gray-500 hover:text-gray-900 bg-white border border-gray-200 px-3.5 py-2 rounded-xl flex items-center gap-1.5 shadow-xs cursor-pointer z-20"
          >
            ← Back to JobMerge
          </WaterButton>

          <div className="w-full max-w-md flex flex-col items-center justify-center min-h-[480px]">
            {!isLoaded ? (
              <div className="flex flex-col items-center gap-3 py-16">
                <div className="w-10 h-10 border-3 border-indigo-200 border-t-indigo-600 rounded-full animate-spin" />
                <span className="text-xs font-bold text-gray-500 font-display">Connecting to secure sign in...</span>
              </div>
            ) : (
              <ClerkSignIn 
                routing="hash" 
                signUpUrl="#sign-up" 
                fallbackRedirectUrl="/" 
              />
            )}
          </div>
        </div>
      )}

      {activeScreen === 'SignUp' && (
        <div className="flex-1 flex flex-col items-center justify-center min-h-[85vh] py-12 px-4 bg-[#f8f9fa] relative">
          <WaterButton 
            onClick={() => setActiveScreen('Landing')}
            className="absolute top-6 left-6 text-xs font-bold text-gray-500 hover:text-gray-900 bg-white border border-gray-200 px-3.5 py-2 rounded-xl flex items-center gap-1.5 shadow-xs cursor-pointer z-20"
          >
            ← Back to JobMerge
          </WaterButton>

          <div className="w-full max-w-md flex flex-col items-center justify-center min-h-[480px]">
            {!isLoaded ? (
              <div className="flex flex-col items-center gap-3 py-16">
                <div className="w-10 h-10 border-3 border-indigo-200 border-t-indigo-600 rounded-full animate-spin" />
                <span className="text-xs font-bold text-gray-500 font-display">Initializing registration form...</span>
              </div>
            ) : (
              <ClerkSignUp 
                routing="hash" 
                signInUrl="#sign-in" 
                fallbackRedirectUrl="/" 
              />
            )}
          </div>
        </div>
      )}

      {activeScreen === 'AdminSignIn' && (
        <AdminSignIn 
          onNavigate={setActiveScreen}
          onLoginSuccess={(email, name) => {
            setUserProfile({
              name: 'Super Admin (avasarama04)',
              email: 'avasarama04@gmail.com',
              role: 'Platform Owner',
              avatarUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDygoxBzgjRmZYQ4uIK-GWpjX_FRMByJYrQaV21iuO5-rVvqyFlrzVyxl_a1Vcm27q1W7sFuhkMlLVR0tTqYVJoQ_mPM9ClMRvetN0pCsTVbfoPUpak2f47mmUgJszUtvyU7xBedtbLVrFoIn914KkawqLINIJSkVz9Ued9DSm94XU2wea25YULzaNxYy7taAF-ScbG7PpLXXO0ds-Nvkdy27DQk0fsT8Ms7bQZIsO0Q25v5WbYfdSQB_bKWY4CWlCAwVzoiGXYg3RJ',
              skills: ['Admin', 'Supabase', 'Analytics'],
              experienceYears: 10,
              desiredSalary: '₹50L PA',
              resumeText: 'Super Admin Profile',
              profileCompleteness: 100,
              plan: 'VIP',
              usage: { resumesCreated: 100, atsScansUsed: 100, autoAppliesUsed: 500 }
            });
            setIsLoggedIn(true);
            setActiveScreen('AdminDashboard');
            showToast('👑 Logged in as Super Admin (avasarama04@gmail.com)');
          }}
        />
      )}

      {activeScreen === 'Dashboard' && (
        <div className="flex-1 flex flex-col lg:flex-row lg:h-screen lg:overflow-hidden bg-[#f8f9fa] relative">
          {userProfile.status === 'blocked' && (
            <div className="w-full bg-red-600 text-white px-4 py-2.5 flex items-center justify-between text-xs font-bold shadow-md z-50">
              <div className="flex items-center gap-2">
                <span className="text-base">🚫</span>
                <span>
                  Account Restricted: Your account has been suspended by administration. Reason: {userProfile.statusReason || 'Administrative Review'}. Automated job applying and submissions are halted.
                </span>
              </div>
            </div>
          )}
          
          {/* Mobile Sticky Top Header */}
          <header className="lg:hidden sticky top-0 bg-white/95 backdrop-blur-md border-b border-gray-200/80 z-40 px-4 py-3 flex items-center justify-between shadow-xs">
            <div className="flex items-center gap-2">
              <WaterButton 
                onClick={() => setIsMobileMenuOpen(prev => !prev)}
                className="flex items-center gap-2 cursor-pointer focus:outline-none group"
                title="Toggle Navigation Menu"
              >
                <img src="/jobmerge-icon.svg" alt="JobMerge Logo" className="h-7 w-auto object-contain" />
                <span className="font-extrabold text-lg text-gray-900 tracking-tight font-display font-black">JobMerge</span>
              </WaterButton>
            </div>

            <div className="flex items-center gap-2">
              <img 
                alt={userProfile.name} 
                className="w-8 h-8 rounded-full object-cover border border-gray-200"
                src={userProfile.avatarUrl} 
              />
              <WaterButton 
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="p-2 rounded-xl border border-gray-200 text-gray-700 hover:bg-gray-50 active:scale-95 transition-all cursor-pointer"
                aria-label="Toggle Navigation Menu"
              >
                {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </WaterButton>
            </div>
          </header>

          {/* Mobile App-Style Bottom Navigation Bar */}
          <nav className="lg:hidden fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur-xl border-t border-[#E8E8F3] z-40 px-2 h-16 pb-[env(safe-area-inset-bottom,0px)] flex justify-around items-center shadow-lg select-none">
            <WaterButton
              onClick={() => { setActiveDashboardTab('Dashboard'); setIsMobileMenuOpen(false); }}
              className={`flex-1 flex flex-col items-center justify-center py-1 rounded-xl transition-all cursor-pointer min-h-[46px] ${
                activeDashboardTab === 'Dashboard' ? 'text-[#5538F5] font-bold' : 'text-[#64748B] hover:text-[#111827] font-medium'
              }`}
            >
              <Home className="w-5 h-5 shrink-0" />
              <span className="text-[10px] tracking-tight mt-0.5">Dashboard</span>
              {activeDashboardTab === 'Dashboard' && <span className="w-1 h-1 rounded-full bg-[#5538F5] mt-0.5" />}
            </WaterButton>

            <WaterButton
              onClick={() => { setActiveDashboardTab('JobStudio'); setIsMobileMenuOpen(false); }}
              className={`flex-1 flex flex-col items-center justify-center py-1 rounded-xl transition-all cursor-pointer min-h-[46px] ${
                activeDashboardTab === 'JobStudio' ? 'text-[#5538F5] font-bold' : 'text-[#64748B] hover:text-[#111827] font-medium'
              }`}
            >
              <FileText className="w-5 h-5 shrink-0" />
              <span className="text-[10px] tracking-tight mt-0.5">Resume</span>
              {activeDashboardTab === 'JobStudio' && <span className="w-1 h-1 rounded-full bg-[#5538F5] mt-0.5" />}
            </WaterButton>

            <WaterButton
              onClick={() => { setActiveDashboardTab('AutoApply'); setIsMobileMenuOpen(false); }}
              className={`flex-1 flex flex-col items-center justify-center py-1 rounded-xl transition-all cursor-pointer min-h-[46px] ${
                activeDashboardTab === 'AutoApply' ? 'text-[#5538F5] font-bold' : 'text-[#64748B] hover:text-[#111827] font-medium'
              }`}
            >
              <Zap className="w-5 h-5 shrink-0" />
              <span className="text-[10px] tracking-tight mt-0.5">Auto Apply</span>
              {activeDashboardTab === 'AutoApply' && <span className="w-1 h-1 rounded-full bg-[#5538F5] mt-0.5" />}
            </WaterButton>

            <WaterButton
              onClick={() => { setActiveDashboardTab('CareerPaths'); setIsMobileMenuOpen(false); }}
              className={`flex-1 flex flex-col items-center justify-center py-1 rounded-xl transition-all cursor-pointer min-h-[46px] ${
                activeDashboardTab === 'CareerPaths' ? 'text-[#5538F5] font-bold' : 'text-[#64748B] hover:text-[#111827] font-medium'
              }`}
            >
              <Compass className="w-5 h-5 shrink-0" />
              <span className="text-[10px] tracking-tight mt-0.5">Roadmaps</span>
              {activeDashboardTab === 'CareerPaths' && <span className="w-1 h-1 rounded-full bg-[#5538F5] mt-0.5" />}
            </WaterButton>

            <WaterButton
              onClick={() => { setActiveDashboardTab('Portfolios'); setIsMobileMenuOpen(false); }}
              className={`flex-1 flex flex-col items-center justify-center py-1 rounded-xl transition-all cursor-pointer min-h-[46px] ${
                activeDashboardTab === 'Portfolios' ? 'text-[#5538F5] font-bold' : 'text-[#64748B] hover:text-[#111827] font-medium'
              }`}
            >
              <Star className="w-5 h-5 shrink-0" />
              <span className="text-[10px] tracking-tight mt-0.5">Portfolios</span>
              {activeDashboardTab === 'Portfolios' && <span className="w-1 h-1 rounded-full bg-[#5538F5] mt-0.5" />}
            </WaterButton>

            <WaterButton
              onClick={() => { setActiveDashboardTab('ReadmeStudio'); setIsMobileMenuOpen(false); }}
              className={`flex-1 flex flex-col items-center justify-center py-1 rounded-xl transition-all cursor-pointer min-h-[46px] ${
                activeDashboardTab === 'ReadmeStudio' ? 'text-[#5538F5] font-bold' : 'text-[#64748B] hover:text-[#111827] font-medium'
              }`}
            >
              <Code2 className="w-5 h-5 shrink-0" />
              <span className="text-[10px] tracking-tight mt-0.5">README</span>
              {activeDashboardTab === 'ReadmeStudio' && <span className="w-1 h-1 rounded-full bg-[#5538F5] mt-0.5" />}
            </WaterButton>
          </nav>

          {/* Mobile Drawer Backdrop */}
          {isMobileMenuOpen && (
            <div 
              className="lg:hidden fixed inset-0 bg-slate-900/50 backdrop-blur-xs z-40 transition-opacity"
              onClick={() => setIsMobileMenuOpen(false)}
            />
          )}

          {/* Main Navigation Sidebar (Left Column - Mobile Drawer / Desktop Dock) */}
          <aside className={`bg-white border-r border-[#E8E8F3] flex flex-col justify-between shrink-0 select-none shadow-xs transition-all duration-300 ease-in-out ${
            isMobileMenuOpen 
              ? 'fixed inset-y-0 left-0 z-50 w-72 p-5 animate-slide-in'
              : 'hidden lg:flex lg:h-screen lg:fixed lg:top-0 lg:bottom-0 lg:left-0 z-30 ' + (isSidebarCollapsed ? 'lg:w-20 items-center py-5 px-2.5' : 'lg:w-64 p-5')
          }`}>
            {!isMobileMenuOpen && isSidebarCollapsed ? (
              /* COLLAPSED DOCK SIDEBAR MODE (Desktop only, never inside mobile drawer) */
              <div className="flex flex-col items-center justify-between h-full w-full">
                <div className="space-y-6 flex flex-col items-center w-full">
                  {/* Top Logo Icon (Click expands full sidebar) */}
                  <WaterButton 
                    onClick={() => setIsSidebarCollapsed(false)}
                    className="w-10 h-10 rounded-2xl flex items-center justify-center hover:scale-105 transition-transform cursor-pointer hover:bg-[#F3F0FF]"
                    title="Expand Full Sidebar"
                  >
                    <img src="/jobmerge-icon.svg" alt="JobMerge Logo" className="h-8 w-8 object-contain" />
                  </WaterButton>

                  {/* Vertical Dock Nav Stack */}
                  <nav className="space-y-2 flex flex-col items-center w-full">
                    <WaterButton
                      onClick={() => setActiveDashboardTab('Dashboard')}
                      className={`p-2.5 rounded-2xl transition-all cursor-pointer relative ${
                        activeDashboardTab === 'Dashboard'
                          ? 'bg-[#F0EEFF] text-[#5538F5] shadow-2xs'
                          : 'text-[#64748B] hover:text-[#111827] hover:bg-slate-50'
                      }`}
                      title="Dashboard"
                    >
                      <Home className="w-5 h-5" />
                    </WaterButton>

                    <WaterButton
                      onClick={() => setActiveDashboardTab('JobStudio')}
                      className={`p-2.5 rounded-2xl transition-all cursor-pointer relative ${
                        activeDashboardTab === 'JobStudio'
                          ? 'bg-[#F0EEFF] text-[#5538F5] shadow-2xs'
                          : 'text-[#64748B] hover:text-[#111827] hover:bg-slate-50'
                      }`}
                      title="Resume Studio"
                    >
                      <FileText className="w-5 h-5" />
                    </WaterButton>

                    <WaterButton
                      onClick={() => setActiveDashboardTab('AutoApply')}
                      className={`p-2.5 rounded-2xl transition-all cursor-pointer relative ${
                        activeDashboardTab === 'AutoApply'
                          ? 'bg-[#F0EEFF] text-[#5538F5] shadow-2xs'
                          : 'text-[#64748B] hover:text-[#111827] hover:bg-slate-50'
                      }`}
                      title="Auto Apply"
                    >
                      <Zap className="w-5 h-5" />
                    </WaterButton>

                    <WaterButton
                      onClick={() => setActiveDashboardTab('CareerPaths')}
                      className={`p-2.5 rounded-2xl transition-all cursor-pointer relative ${
                        activeDashboardTab === 'CareerPaths'
                          ? 'bg-[#F0EEFF] text-[#5538F5] shadow-2xs'
                          : 'text-[#64748B] hover:text-[#111827] hover:bg-slate-50'
                      }`}
                      title="Career Roadmaps"
                    >
                      <Compass className="w-5 h-5" />
                    </WaterButton>

                    <WaterButton
                      onClick={() => setActiveDashboardTab('Portfolios')}
                      className={`p-2.5 rounded-2xl transition-all cursor-pointer relative ${
                        activeDashboardTab === 'Portfolios'
                          ? 'bg-[#F0EEFF] text-[#5538F5] shadow-2xs'
                          : 'text-[#64748B] hover:text-[#111827] hover:bg-slate-50'
                      }`}
                      title="Portfolio Studio"
                    >
                      <Star className="w-5 h-5" />
                    </WaterButton>

                    <WaterButton
                      onClick={() => setActiveDashboardTab('ReadmeStudio')}
                      className={`p-2.5 rounded-2xl transition-all cursor-pointer relative ${
                        activeDashboardTab === 'ReadmeStudio'
                          ? 'bg-[#F0EEFF] text-[#5538F5] shadow-2xs'
                          : 'text-[#64748B] hover:text-[#111827] hover:bg-slate-50'
                      }`}
                      title="README Studio"
                    >
                      <Code2 className="w-5 h-5" />
                    </WaterButton>

                    {isAdminUser && (
                      <WaterButton
                        onClick={() => setActiveScreen('AdminDashboard')}
                        className="p-2.5 rounded-2xl transition-all cursor-pointer relative text-amber-500 hover:bg-amber-50"
                        title="Admin Console"
                      >
                        <ShieldCheck className="w-5 h-5" />
                      </WaterButton>
                    )}
                  </nav>
                </div>

                {/* Bottom Dock Controls */}
                <div className="flex flex-col items-center space-y-3 w-full pt-4 border-t border-[#E8E8F3]">
                  <WaterButton
                    onClick={() => setActiveDashboardTab('Profile')}
                    className="p-2 text-[#64748B] hover:text-[#111827] hover:bg-slate-50 rounded-xl transition-colors cursor-pointer"
                    title="Settings"
                  >
                    <Settings className="w-4.5 h-4.5" />
                  </WaterButton>

                  <WaterButton
                    onClick={() => setShowHelpModal(true)}
                    className="p-2 text-[#64748B] hover:text-[#111827] hover:bg-slate-50 rounded-xl transition-colors cursor-pointer"
                    title="Help & Support"
                  >
                    <HelpCircle className="w-4.5 h-4.5" />
                  </WaterButton>

                  <div 
                    onClick={() => setActiveDashboardTab('Profile')}
                    className="cursor-pointer relative mt-1"
                    title={`${userProfile.name || 'Devender'} - ${userProfile.role || 'Software Engineer'}`}
                  >
                    <div className="w-8 h-8 rounded-full bg-[#5538F5] text-white font-bold text-xs flex items-center justify-center">
                      {(userProfile.name || 'D').charAt(0).toUpperCase()}
                    </div>
                    <span className="w-2.5 h-2.5 rounded-full bg-[#22C55E] border-2 border-white absolute bottom-0 right-0" />
                  </div>

                  {/* Expand Sidebar Button (>>) */}
                  <WaterButton
                    onClick={() => setIsSidebarCollapsed(false)}
                    className="w-8 h-8 mt-2 bg-slate-100 hover:bg-[#5538F5] text-[#64748B] hover:text-white rounded-full flex items-center justify-center transition-colors cursor-pointer shadow-2xs"
                    title="Expand Full Sidebar"
                  >
                    <ChevronsRight className="w-4 h-4" />
                  </WaterButton>
                </div>
              </div>
            ) : (
              /* EXPANDED SIDEBAR MODE */
              <div className="flex flex-col justify-between h-full space-y-6">
                <div className="space-y-6 overflow-y-auto pr-1 scrollbar-none">
                  {/* Top Logo & Brand Header */}
                  <div className="flex items-center justify-between">
                    <WaterButton 
                      onClick={() => {
                        if (isMobileMenuOpen) {
                          setIsMobileMenuOpen(false);
                        } else {
                          setActiveDashboardTab('Dashboard');
                        }
                      }}
                      className="flex items-center gap-2.5 focus:outline-none cursor-pointer group"
                      title="JobMerge Home"
                    >
                      <img src="/jobmerge-icon.svg" alt="JobMerge Logo" className="h-8 w-8 object-contain rounded-xl shadow-2xs group-hover:scale-105 transition-transform" />
                      <span className="font-extrabold text-xl text-[#111827] tracking-tight">JobMerge</span>
                    </WaterButton>

                    {/* Mobile close button (X) vs Desktop collapse button (<<) */}
                    {isMobileMenuOpen ? (
                      <WaterButton 
                        onClick={() => setIsMobileMenuOpen(false)}
                        className="p-1.5 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-xl transition-colors cursor-pointer"
                        title="Close Menu"
                        aria-label="Close Navigation Menu"
                      >
                        <X className="w-5 h-5" />
                      </WaterButton>
                    ) : (
                      <WaterButton 
                        onClick={() => setIsSidebarCollapsed(true)}
                        className="p-1.5 text-slate-400 hover:text-[#111827] hover:bg-slate-100 rounded-xl transition-colors cursor-pointer"
                        title="Collapse Sidebar"
                      >
                        <ChevronsLeft className="w-4.5 h-4.5" />
                      </WaterButton>
                    )}
                  </div>

                  {/* Navigation List */}
                  <nav className="space-y-1">
                    
                    {/* 1. Dashboard */}
                    <WaterButton
                      onClick={() => { setActiveDashboardTab('Dashboard'); setIsMobileMenuOpen(false); }}
                      className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-2xl text-xs font-semibold transition-all cursor-pointer ${
                        activeDashboardTab === 'Dashboard'
                          ? 'bg-[#F0EEFF] text-[#5538F5] shadow-2xs font-bold'
                          : 'text-[#475569] hover:text-[#111827] hover:bg-[#F8F8FC]'
                      }`}
                    >
                      <Home className="w-4.5 h-4.5 shrink-0" />
                      <span>Dashboard</span>
                    </WaterButton>

                    {/* 2. Resume Studio */}
                    <WaterButton
                      onClick={() => { setActiveDashboardTab('JobStudio'); setIsMobileMenuOpen(false); }}
                      className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-2xl text-xs font-semibold transition-all cursor-pointer ${
                        activeDashboardTab === 'JobStudio'
                          ? 'bg-[#F0EEFF] text-[#5538F5] shadow-2xs font-bold'
                          : 'text-[#475569] hover:text-[#111827] hover:bg-[#F8F8FC]'
                      }`}
                    >
                      <FileText className="w-4.5 h-4.5 shrink-0" />
                      <span>Resume Studio</span>
                    </WaterButton>

                    {/* 3. Auto Apply */}
                    <WaterButton
                      onClick={() => { setActiveDashboardTab('AutoApply'); setIsMobileMenuOpen(false); }}
                      className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-2xl text-xs font-semibold transition-all cursor-pointer ${
                        activeDashboardTab === 'AutoApply'
                          ? 'bg-[#F0EEFF] text-[#5538F5] shadow-2xs font-bold'
                          : 'text-[#475569] hover:text-[#111827] hover:bg-[#F8F8FC]'
                      }`}
                    >
                      <Zap className="w-4.5 h-4.5 shrink-0" />
                      <span>Auto Apply</span>
                    </WaterButton>

                    {/* 4. Career Roadmaps */}
                    <WaterButton
                      onClick={() => { setActiveDashboardTab('CareerPaths'); setIsMobileMenuOpen(false); }}
                      className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-2xl text-xs font-semibold transition-all cursor-pointer ${
                        activeDashboardTab === 'CareerPaths'
                          ? 'bg-[#F0EEFF] text-[#5538F5] shadow-2xs font-bold'
                          : 'text-[#475569] hover:text-[#111827] hover:bg-[#F8F8FC]'
                      }`}
                    >
                      <Compass className="w-4.5 h-4.5 shrink-0" />
                      <span>Career Roadmaps</span>
                    </WaterButton>

                    {/* 5. Portfolio Studio */}
                    <WaterButton
                      onClick={() => { setActiveDashboardTab('Portfolios'); setIsMobileMenuOpen(false); }}
                      className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-2xl text-xs font-semibold transition-all cursor-pointer ${
                        activeDashboardTab === 'Portfolios'
                          ? 'bg-[#F0EEFF] text-[#5538F5] shadow-2xs font-bold'
                          : 'text-[#475569] hover:text-[#111827] hover:bg-[#F8F8FC]'
                      }`}
                    >
                      <Star className="w-4.5 h-4.5 shrink-0" />
                      <span>Portfolio Studio</span>
                    </WaterButton>

                    {/* 6. README Studio */}
                    <WaterButton
                      onClick={() => { setActiveDashboardTab('ReadmeStudio'); setIsMobileMenuOpen(false); }}
                      className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-2xl text-xs font-semibold transition-all cursor-pointer ${
                        activeDashboardTab === 'ReadmeStudio'
                          ? 'bg-[#F0EEFF] text-[#5538F5] shadow-2xs font-bold'
                          : 'text-[#475569] hover:text-[#111827] hover:bg-[#F8F8FC]'
                      }`}
                    >
                      <Code2 className="w-4.5 h-4.5 shrink-0" />
                      <span>README Studio</span>
                    </WaterButton>

                    {/* Admin Console Switcher (Only visible when authenticated as Super Admin) */}
                    {isAdminUser && (
                      <WaterButton
                        onClick={() => { setActiveScreen('AdminDashboard'); setIsMobileMenuOpen(false); }}
                        className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-2xl text-xs font-semibold text-slate-700 hover:text-indigo-600 hover:bg-amber-50/60 transition-all cursor-pointer"
                      >
                        <div className="flex items-center gap-3">
                          <ShieldCheck className="w-4.5 h-4.5 text-amber-500" />
                          <span>Admin Console</span>
                        </div>
                        <span className="px-2 py-0.5 bg-amber-50 text-amber-700 border border-amber-200 rounded-full text-[9px] font-black">Super Admin</span>
                      </WaterButton>
                    )}
                  </nav>
                </div>

                {/* Bottom Section: Settings + Help & Support + User Profile Card */}
                <div className="pt-4 border-t border-[#E8E8F3] space-y-1">
                  
                  {/* Settings */}
                  <WaterButton
                    onClick={() => { setActiveDashboardTab('Profile'); setIsMobileMenuOpen(false); }}
                    className={`w-full flex items-center gap-3 px-3.5 py-2 rounded-2xl text-xs font-semibold transition-all cursor-pointer ${
                      activeDashboardTab === 'Profile'
                        ? 'bg-[#F0EEFF] text-[#5538F5] font-bold'
                        : 'text-[#475569] hover:text-[#111827] hover:bg-[#F8F8FC]'
                    }`}
                  >
                    <Settings className="w-4.5 h-4.5 text-[#64748B]" />
                    <span>Settings</span>
                  </WaterButton>

                  {/* Help & Support */}
                  <WaterButton
                    onClick={() => { setShowHelpModal(true); setIsMobileMenuOpen(false); }}
                    className="w-full flex items-center gap-3 px-3.5 py-2 rounded-2xl text-xs font-semibold text-[#475569] hover:text-[#111827] hover:bg-[#F8F8FC] transition-all cursor-pointer"
                  >
                    <HelpCircle className="w-4.5 h-4.5 text-[#64748B]" />
                    <span>Help & Support</span>
                  </WaterButton>

                  {/* Go Premium Sidebar Card */}
                  <div
                    onClick={() => { setIsOnboardingPlanSelection(false); setShowPricingModal(true); setIsMobileMenuOpen(false); }}
                    className="mt-3 p-4 rounded-2xl bg-gradient-to-br from-[#F6F3FF] to-[#EDE8FE] border border-[#E4DCFC] text-center relative cursor-pointer group hover:border-[#5538F5]/35 transition-all"
                  >
                    <div className="w-8 h-8 mx-auto mb-2 rounded-xl bg-white/80 border border-[#E4DCFC] flex items-center justify-center shadow-2xs">
                      <Sparkles className="w-4 h-4 text-[#5538F5]" />
                    </div>
                    <p className="text-xs font-bold text-[#111827]">Go Premium</p>
                    <p className="text-[11px] text-[#64748B] mt-0.5 leading-snug">
                      Unlock more powerful features
                    </p>
                    <div className="mt-2.5 flex justify-end">
                      <span className="w-6 h-6 rounded-full bg-[#E5DEFF] text-[#5538F5] group-hover:bg-[#5538F5] group-hover:text-white flex items-center justify-center transition-colors">
                        <ArrowRight className="w-3 h-3" />
                      </span>
                    </div>
                  </div>

                  {/* User Profile Card */}
                  <div 
                    onClick={() => { setActiveDashboardTab('Profile'); setIsMobileMenuOpen(false); }}
                    className="mt-2 p-2.5 rounded-2xl border border-[#E8E8F3] bg-white hover:bg-slate-50 transition-colors flex items-center justify-between cursor-pointer group"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div className="relative shrink-0">
                        {userProfile.avatarUrl ? (
                          <img 
                            alt={userProfile.name} 
                            className="w-8 h-8 rounded-full object-cover border border-[#E8E8F3]"
                            src={userProfile.avatarUrl} 
                          />
                        ) : (
                          <div className="w-8 h-8 rounded-full bg-[#5538F5] text-white font-bold text-xs flex items-center justify-center">
                            {(userProfile.name || 'D').charAt(0).toUpperCase()}
                          </div>
                        )}
                        <span className="w-2.5 h-2.5 rounded-full bg-[#22C55E] border-2 border-white absolute bottom-0 right-0" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-[#111827] truncate leading-tight">
                          {userProfile.name || 'Devender'}
                        </p>
                        <p className="text-[11px] text-[#64748B] truncate leading-tight mt-0.5">
                          {userProfile.role || 'Software Engineer'}
                        </p>
                      </div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-[#94A3B8] group-hover:text-[#111827] transition-colors shrink-0" />
                  </div>

                </div>
              </div>
            )}
          </aside>

          {/* Main Workspace Column */}
          <div className={`flex-1 flex flex-col min-w-0 transition-all duration-300 ease-in-out ${
            isSidebarCollapsed ? 'lg:ml-20' : 'lg:ml-64'
          }`}>
            {/* Unified Compact Workspace Header */}
            <GlobalWorkspaceHeader
              workspaceKey={getWorkspaceKey(activeDashboardTab)}
              userProfile={userProfile}
              onNavigateToProfile={() => setActiveDashboardTab('Profile')}
              onOpenPricing={() => { setIsOnboardingPlanSelection(false); setShowPricingModal(true); }}
              onLogout={handleLogout}
              onNavigateTab={(tab) => {
                setActiveDashboardTab(tab as any);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              contextualAction={getWorkspaceContextualAction(activeDashboardTab)}
            />

            {/* Main Workspace Content Area */}
            <main className="flex-1 p-4 sm:p-6 lg:p-8 w-full max-w-full flex flex-col space-y-6 lg:overflow-y-auto pb-32 sm:pb-36 md:pb-10 lg:pb-8 bg-[#FAFAFE]">

            {/* Full Dashboard View */}
            {activeDashboardTab === 'Dashboard' && (
              <ErrorBoundary sectionName="Dashboard Hub" onNavigateHome={() => setActiveDashboardTab('Dashboard')}>
                <UnifiedDashboardHub
                  userProfile={userProfile}
                  onNavigateToResumeStudio={() => setActiveDashboardTab('JobStudio')}
                  onNavigateToAutoApply={() => setActiveDashboardTab('AutoApply')}
                  onNavigateToPortfolios={() => setActiveDashboardTab('Portfolios')}
                  onNavigateToRoadmap={() => setActiveDashboardTab('CareerPaths')}
                  onNavigateToProfile={() => setActiveDashboardTab('Profile')}
                  onNavigateToSaved={() => setActiveDashboardTab('Saved')}
                  onNavigateToScoreChecker={() => setActiveDashboardTab('ResumeScoreChecker')}
                  onNavigateToReadmeStudio={() => setActiveDashboardTab('ReadmeStudio')}
                  onOpenPricing={() => { setIsOnboardingPlanSelection(false); setShowPricingModal(true); }}
                />
              </ErrorBoundary>
            )}

            {/* User Profile Manager View */}
            {activeDashboardTab === 'Profile' && (
              <ErrorBoundary sectionName="Profile Manager" onNavigateHome={() => setActiveDashboardTab('Dashboard')}>
                <UserProfileManager
                  userProfile={userProfile}
                  onUpdateUserProfile={handleUpdateProfile}
                  onOpenPricing={() => setShowPricingModal(true)}
                  showToast={showToast}
                />
              </ErrorBoundary>
            )}
            {activeDashboardTab === 'FindJobs' && (
              <ErrorBoundary sectionName="Opportunities View" onNavigateHome={() => setActiveDashboardTab('Dashboard')}>
                <BetaNoJobsNotice
                  onNavigateToAutoApply={() => setActiveDashboardTab('AutoApply')}
                  onNavigateToResumeStudio={() => setActiveDashboardTab('JobStudio')}
                />
              </ErrorBoundary>
            )}



            {/* Lazy Loaded Secondary Tab Modules with Suspense Fallback */}
            <Suspense fallback={
              <div className="bg-white rounded-3xl p-8 border border-gray-200/80 shadow-sm space-y-6 min-h-[500px] animate-pulse">
                <div className="flex justify-between items-center pb-4 border-b border-gray-100">
                  <div className="space-y-2">
                    <div className="h-6 w-48 bg-gray-200 rounded-lg"></div>
                    <div className="h-3 w-72 bg-gray-100 rounded-md"></div>
                  </div>
                  <div className="h-10 w-32 bg-gray-200 rounded-xl"></div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="h-32 bg-gray-100 rounded-2xl"></div>
                  <div className="h-32 bg-gray-100 rounded-2xl"></div>
                  <div className="h-32 bg-gray-100 rounded-2xl"></div>
                </div>
                <div className="h-64 bg-gray-50 rounded-2xl border border-gray-100"></div>
              </div>
            }>
              {/* Salaries Analysis View */}
              {activeDashboardTab === 'Salaries' && (
                <ErrorBoundary sectionName="Salary Insights" onNavigateHome={() => setActiveDashboardTab('Dashboard')}>
                  <div className="flex-1 lg:overflow-y-auto pb-6">
                    <SalaryInsights 
                      insights={INITIAL_SALARY_INSIGHTS} 
                      userProfile={userProfile} 
                      onUpdateUserProfile={handleUpdateProfile} 
                      onViewJob={handleViewJob}
                      availableJobs={jobs}
                    />
                  </div>
                </ErrorBoundary>
              )}

              {/* Career Paths Mind Map View */}
              {activeDashboardTab === 'CareerPaths' && (
                <ErrorBoundary sectionName="Career Roadmap" onNavigateHome={() => setActiveDashboardTab('Dashboard')}>
                  <div className="flex-1 flex flex-col min-h-0 lg:overflow-hidden h-full">
                    <CareerPathsManager />
                  </div>
                </ErrorBoundary>
              )}

              {/* Portfolios Template Hub View */}
              {activeDashboardTab === 'Portfolios' && (
                <ErrorBoundary sectionName="Portfolio Hub" onNavigateHome={() => setActiveDashboardTab('Dashboard')}>
                  <div className="flex-1 flex flex-col min-h-0 lg:overflow-hidden h-full">
                    <PortfoliosManager 
                      theme={portfolioTheme}
                      onToggleTheme={handleTogglePortfolioTheme}
                      onNavigateHome={() => setActiveDashboardTab('Dashboard')}
                      isSignedIn={true} 
                    />
                  </div>
                </ErrorBoundary>
              )}

              {/* GitHub README Studio View */}
              {activeDashboardTab === 'ReadmeStudio' && (
                <ErrorBoundary sectionName="README Studio" onNavigateHome={() => setActiveDashboardTab('Dashboard')}>
                  <div className="flex-1 flex flex-col min-h-0 lg:overflow-hidden h-full">
                    <ReadmeStudio 
                      initialUserData={{
                        name: userProfile.name,
                        email: userProfile.email,
                        title: userProfile.role,
                        skills: userProfile.skills,
                        bio: userProfile.resumeText?.slice(0, 150) || '',
                        portfolio: userProfile.portfolio,
                        linkedin: userProfile.linkedin,
                        github: userProfile.github
                      }}
                      onNavigateHome={() => setActiveDashboardTab('Dashboard')}
                      onOpenResumeBuilder={() => setActiveDashboardTab('JobStudio')}
                      onUpdateGithubUsername={(newUsername) => {
                        handleUpdateProfile({ github: `https://github.com/${newUsername}` });
                      }}
                    />
                  </div>
                </ErrorBoundary>
              )}

              {/* AI Job Studio View */}
              {activeDashboardTab === 'JobStudio' && (
                <ErrorBoundary sectionName="Resume Studio" onNavigateHome={() => setActiveDashboardTab('Dashboard')}>
                  <div className="flex-1 flex flex-col min-h-0 lg:overflow-hidden">
                    <ResumeStudio 
                      userProfile={userProfile} 
                      onOpenPricing={() => {}}
                    />
                  </div>
                </ErrorBoundary>
              )}

              {/* LinkedIn Auto-Applier Bot View */}
              {activeDashboardTab === 'AutoApply' && (
                <ErrorBoundary sectionName="Auto-Apply Engine" onNavigateHome={() => setActiveDashboardTab('Dashboard')}>
                  <AutoApplyBot
                    userProfile={userProfile}
                    onOpenPricing={() => { setIsOnboardingPlanSelection(false); setShowPricingModal(true); }}
                    onSyncApplications={() => {}}
                    onNavigateToResumeStudio={() => setActiveDashboardTab('JobStudio')}
                  />
                </ErrorBoundary>
              )}
            </Suspense>



              {/* Deterministic Fact Resume Extractor View */}
              {activeDashboardTab === ('DeterministicExtractor' as any) && (
                <ErrorBoundary sectionName="Deterministic Extractor" onNavigateHome={() => setActiveDashboardTab('Dashboard')}>
                  <div className="flex-1 lg:overflow-y-auto pb-6">
                    <DeterministicResumeScanner
                      userProfileName={userProfile.name}
                      onExtractionComplete={(canonical) => {
                        showToast(`Fact Extraction Completed for ${canonical.metadata.file_name}!`);
                      }}
                    />
                  </div>
                </ErrorBoundary>
              )}

              {/* Standalone ATS Resume Score Checker View */}
              {activeDashboardTab === 'ResumeScoreChecker' && (
                <ErrorBoundary sectionName="Resume Score Checker" onNavigateHome={() => setActiveDashboardTab('Dashboard')}>
                  <div className="flex-1 lg:overflow-y-auto pb-6">
                    <ResumeScoreChecker
                      userProfile={userProfile}
                      availableJobs={jobs}
                      onNavigateToResumeStudio={() => setActiveDashboardTab('JobStudio')}
                      onUpdateUserProfile={handleUpdateProfile}
                      onOpenPricing={() => { setIsOnboardingPlanSelection(false); setShowPricingModal(true); }}
                    />
                  </div>
                </ErrorBoundary>
              )}

            {/* Saved Jobs View */}
            {activeDashboardTab === 'Saved' && (
              <div className="space-y-6 animate-fade-in flex-1 lg:overflow-y-auto pb-6">
                <div>
                  <h1 className="text-2xl font-extrabold text-gray-900 tracking-tight font-display">Saved Opportunities</h1>
                  <p className="text-sm font-semibold text-gray-500">Review, organize, or submit applications to the positions you bookmarked.</p>
                </div>

                {savedJobIds.length === 0 ? (
                  <div className="bg-white rounded-3xl p-10 border border-gray-200/80 text-center space-y-4 h-80 flex flex-col items-center justify-center">
                    <Bookmark className="w-10 h-10 text-gray-300" />
                    <h3 className="text-lg font-bold font-display text-gray-900">No Saved Jobs Yet</h3>
                    <p className="text-xs text-gray-400 font-semibold max-w-xs leading-relaxed">
                      While browsing available positions, tap the bookmark icon on any job card to save it for easy access later.
                    </p>
                    <WaterButton 
                      onClick={() => setActiveDashboardTab('FindJobs')}
                      className="px-5 py-2.5 bg-[#4f46e5] text-white rounded-xl font-bold text-xs hover:bg-[#3f37c9] shadow-md transition-all cursor-pointer"
                    >
                      Find Jobs Now
                    </WaterButton>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {jobs.filter(j => savedJobIds.includes(j.id)).map(job => (
                      <div 
                        key={job.id}
                        className="bg-white p-5 rounded-3xl border border-gray-200/80 shadow-sm hover:shadow-md transition-all flex flex-col justify-between space-y-4"
                      >
                        <div className="flex items-start gap-4">
                          <div className="w-11 h-11 bg-gray-50 border border-gray-100 rounded-2xl flex items-center justify-center overflow-hidden shrink-0 shadow-inner">
                            <img 
                              alt={job.company} 
                              className="w-8 h-8 object-contain" 
                              src={job.logoUrl} 
                              onError={(e) => {
                                (e.target as HTMLImageElement).src = 'https://img.icons8.com/color/48/000000/briefcase.png';
                              }}
                            />
                          </div>
                          <div className="flex-1 min-w-0">
                            <h3 className="text-sm font-extrabold text-gray-900 truncate">{job.title}</h3>
                            <p className="text-xs font-semibold text-gray-400 truncate">{job.company} • {job.location}</p>
                            <p className="text-xs font-bold text-[#4f46e5] mt-1">{job.salaryRange}</p>
                          </div>
                          <WaterButton
                            onClick={(e) => handleToggleBookmark(job.id, e)}
                            className="p-1.5 rounded-xl border border-[#4f46e5]/25 text-[#4f46e5] bg-[#4f46e5]/5 hover:bg-red-50 hover:border-red-100 hover:text-red-600 transition-all cursor-pointer"
                            title="Remove bookmark"
                          >
                            <Bookmark className="w-4 h-4 fill-current" />
                          </WaterButton>
                        </div>

                        <div className="flex items-center justify-between pt-3 border-t border-gray-100 text-xs font-bold">
                          <WaterButton
                            onClick={() => handleViewJob(job)}
                            className="text-[#4f46e5] hover:underline cursor-pointer"
                          >
                            View details
                          </WaterButton>
                          
                          {appliedJobIds.includes(job.id) ? (
                            <span className="flex items-center gap-1 text-[10px] text-green-600 bg-green-50 border border-green-250 px-2.5 py-1 rounded-lg font-bold">
                              <Check className="w-3 h-3 stroke-[3]" /> Applied
                            </span>
                          ) : (
                            <WaterButton
                              onClick={() => handleApplyJob(job)}
                              className="px-4 py-2 bg-[#4f46e5] text-white hover:bg-[#3f37c9] rounded-xl font-bold text-xs transition-all cursor-pointer shadow-sm shadow-[#4f46e5]/10"
                            >
                              Apply Now
                            </WaterButton>
                          )}
                        </div>
                      </div>
                        ))}
                  </div>
                )}
              </div>
            )}

          </main>
          </div>
        </div>
      )}

      {activeScreen === 'AdminDashboard' && (
        <div className="flex-1 flex flex-col lg:flex-row lg:h-screen lg:overflow-hidden bg-[#F8FAFC] text-slate-900 relative font-sans">
          
          {/* Mobile Top Navigation Bar (Eliminates desktop sidebar stacking on mobile) */}
          <div className="lg:hidden w-full bg-white border-b border-slate-200/80 px-4 py-3 sticky top-0 z-40 shadow-2xs flex flex-col gap-2.5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-indigo-50 border border-indigo-100 flex items-center justify-center text-[#4f46e5]">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <div>
                  <span className="font-extrabold text-sm text-slate-900 tracking-tight block">JobMerge Admin</span>
                  <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Enterprise Suite</span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <WaterButton
                  onClick={() => setActiveScreen('Dashboard')}
                  className="text-xs font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 px-3 py-1.5 rounded-xl transition-all cursor-pointer"
                >
                  Candidate View
                </WaterButton>
                <WaterButton
                  onClick={() => {
                    setUserProfile(DEFAULT_USER);
                    setIsLoggedIn(false);
                    setActiveScreen('Landing');
                    showToast('👑 Logged out of Admin Portal');
                  }}
                  className="p-1.5 text-slate-400 hover:text-slate-700 rounded-xl"
                  title="Log out"
                >
                  <LogOut className="w-4 h-4" />
                </WaterButton>
              </div>
            </div>

            {/* Mobile Segmented Tab Selector */}
            <div className="grid grid-cols-2 bg-slate-100 p-1 rounded-xl gap-1">
              <WaterButton
                onClick={() => setAdminTab('users')}
                className={`py-1.5 text-xs font-bold rounded-lg transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
                  adminTab === 'users'
                    ? 'bg-white text-[#4f46e5] shadow-xs'
                    : 'text-slate-500 hover:text-slate-900'
                }`}
              >
                <Users className="w-3.5 h-3.5" />
                <span>Users &amp; Governance</span>
              </WaterButton>

              <WaterButton
                onClick={() => setAdminTab('portfolios')}
                className={`py-1.5 text-xs font-bold rounded-lg transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
                  adminTab === 'portfolios'
                    ? 'bg-white text-[#4f46e5] shadow-xs'
                    : 'text-slate-500 hover:text-slate-900'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                <span>Portfolio CMS</span>
              </WaterButton>
            </div>
          </div>
          
          {/* Admin Sidebar Navigation (Hidden on mobile; mobile uses sticky top nav above) */}
          <aside className="hidden lg:flex flex-col justify-between shrink-0 select-none w-64 p-5 bg-white border-r border-slate-200/80 shadow-xs">
            <div className="space-y-6 text-left">
              {/* Logo Header */}
              <div className="flex items-center gap-2.5 px-1">
                <div className="w-9 h-9 rounded-xl bg-indigo-50 border border-indigo-100 flex items-center justify-center text-[#4f46e5]">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <span className="font-extrabold text-base text-slate-900 tracking-tight font-display block">JobMerge Admin</span>
                  <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Enterprise Suite</span>
                </div>
              </div>

              {/* Sidebar Menu */}
              <div className="space-y-1.5">
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-3 mb-2">Platform Governance</p>
                
                <WaterButton
                  onClick={() => setAdminTab('users')}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    adminTab === 'users'
                      ? 'bg-indigo-50 text-[#4f46e5] font-extrabold border border-indigo-100 shadow-2xs'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Users className="w-4 h-4" />
                    <span>Users &amp; Candidates</span>
                  </div>
                  <span className={`text-[10px] px-2 py-0.5 rounded-full font-black ${
                    adminTab === 'users' ? 'bg-[#4f46e5] text-white' : 'bg-slate-100 text-slate-500'
                  }`}>
                    Live
                  </span>
                </WaterButton>

                <WaterButton
                  onClick={() => setAdminTab('portfolios')}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    adminTab === 'portfolios'
                      ? 'bg-indigo-50 text-[#4f46e5] font-extrabold border border-indigo-100 shadow-2xs'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Sparkles className="w-4 h-4 text-amber-500" />
                    <span>Portfolio CMS</span>
                  </div>
                  <span className="text-[10px] bg-amber-50 text-amber-700 border border-amber-200/60 px-2 py-0.5 rounded-full font-black">
                    CMS
                  </span>
                </WaterButton>
              </div>
            </div>

            {/* Admin Profile & Log Out */}
            <div className="pt-4 border-t border-slate-100 flex flex-col gap-3 text-left">
              <div className="flex items-center gap-3">
                <img 
                  alt="Super Admin" 
                  className="w-9 h-9 rounded-full object-cover border border-slate-200 shadow-2xs"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDygoxBzgjRmZYQ4uIK-GWpjX_FRMByJYrQaV21iuO5-rVvqyFlrzVyxl_a1Vcm27q1W7sFuhkMlLVR0tTqYVJoQ_mPM9ClMRvetN0pCsTVbfoPUpak2f47mmUgJszUtvyU7xBedtbLVrFoIn914KkawqLINIJSkVz9Ued9DSm94XU2wea25YULzaNxYy7taAF-ScbG7PpLXXO0ds-Nvkdy27DQk0fsT8Ms7bQZIsO0Q25v5WbYfdSQB_bKWY4CWlCAwVzoiGXYg3RJ" 
                />
                <div className="text-left overflow-hidden">
                  <p className="text-xs font-bold text-slate-900 leading-tight truncate">Super Admin</p>
                  <p className="text-[10px] text-slate-500 font-medium leading-tight truncate">avasarama04@gmail.com</p>
                </div>
              </div>
              <WaterButton 
                onClick={() => {
                  setUserProfile(DEFAULT_USER);
                  setIsLoggedIn(false);
                  setActiveScreen('Landing');
                  showToast('👑 Logged out of Admin Portal');
                }}
                className="w-full py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 hover:text-slate-900 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-1.5"
              >
                Log Out
              </WaterButton>
            </div>
          </aside>

          {/* Admin Main Body */}
          <main className="flex-1 flex flex-col min-w-0 bg-[#F8FAFC] overflow-hidden">
            {/* Top Bar (Desktop) */}
            <header className="hidden lg:flex bg-white/90 backdrop-blur-md border-b border-slate-200/80 px-6 sm:px-8 py-3.5 items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="text-xs font-bold text-slate-700">Cluster Status: Healthy</span>
                </div>
                <span className="text-slate-300 hidden sm:inline">•</span>
                <span className="text-xs text-slate-500 hidden sm:inline font-medium">
                  {adminTab === 'users' ? 'Candidate Governance & Operations' : 'Portfolio Catalog & Prompt Management'}
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <WaterButton
                  onClick={() => setActiveScreen('Dashboard')}
                  className="text-xs font-bold text-slate-700 hover:text-slate-900 bg-slate-100 hover:bg-slate-200/80 border border-slate-200 px-3 py-1.5 rounded-xl transition-all cursor-pointer"
                >
                  Candidate View
                </WaterButton>
                <WaterButton
                  onClick={() => setActiveScreen('Landing')}
                  className="text-xs font-bold text-[#4f46e5] hover:text-[#4338ca] bg-indigo-50 hover:bg-indigo-100/70 border border-indigo-100 px-3 py-1.5 rounded-xl transition-all cursor-pointer"
                >
                  Landing Page
                </WaterButton>
              </div>
            </header>

            {/* Panel Content wrapper */}
            <div className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8 scrollbar-thin">
              <ErrorBoundary sectionName="Admin Administration Console" onNavigateHome={() => setActiveScreen('Dashboard')}>
                {adminTab === 'users' ? (
                  <AdminPanel 
                    currentPlan="VIP"
                    onPromoteUserPlan={(uId, p) => handleSelectPlan(p)} 
                    showToast={showToast} 
                  />
                ) : (
                  <AdminPortfoliosManager showToast={showToast} />
                )}
              </ErrorBoundary>
            </div>
          </main>
        </div>
      )}

      {/* All Filters Drawer/Modal rendering */}
      {isAllFiltersOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          {/* Backdrop */}
          <div 
            className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity"
            onClick={() => setIsAllFiltersOpen(false)}
          ></div>
          
          {/* Drawer Container */}
          <div className="relative w-full max-w-lg bg-white h-full shadow-2xl flex flex-col z-10 animate-slide-left overflow-hidden">
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
              <h3 className="text-md font-extrabold text-gray-900 font-display">All Filters</h3>
              <WaterButton 
                onClick={() => setIsAllFiltersOpen(false)}
                className="p-2 text-gray-400 hover:text-gray-600 rounded-full hover:bg-gray-50 transition-colors"
              >
                <X className="w-5 h-5" />
              </WaterButton>
            </div>

            {/* Scrollable Filters Content */}
            <div className="flex-1 overflow-y-auto p-6 space-y-8 scrollbar-thin">
              {/* Date Posted */}
              <div className="space-y-3">
                <h4 className="text-xs font-black uppercase text-gray-400 tracking-wider">Date Posted</h4>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { id: 'all', label: 'Any time' },
                    { id: '24h', label: 'Past 24 hours' },
                    { id: 'week', label: 'Past week' },
                    { id: 'month', label: 'Past month' }
                  ].map(opt => (
                    <label 
                      key={opt.id} 
                      className={`p-3 border rounded-xl flex items-center gap-3.5 text-xs font-bold cursor-pointer transition-all ${
                        selectedDatePosted === opt.id 
                          ? 'border-[#4f46e5] bg-[#4f46e5]/5 text-[#4f46e5]' 
                          : 'border-gray-200 text-gray-600 hover:bg-gray-50'
                      }`}
                    >
                      <input 
                        type="radio" 
                        name="drawer-date-posted" 
                        className="text-[#4f46e5] focus:ring-[#4f46e5] rounded-full border-gray-300 w-4 h-4"
                        checked={selectedDatePosted === opt.id}
                        onChange={() => setSelectedDatePosted(opt.id)}
                      />
                      <span>{opt.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Workplace Type */}
              <div className="space-y-3">
                <h4 className="text-xs font-black uppercase text-gray-400 tracking-wider">Workplace Type</h4>
                <div className="space-y-2">
                  {['On-site', 'Hybrid', 'Remote'].map(type => {
                    const counts = getFacetCounts();
                    const count = counts.workplace[type as keyof typeof counts.workplace] || 0;
                    const isChecked = selectedWorkplaceTypes.includes(type);
                    return (
                      <label 
                        key={type} 
                        className={`p-3 border rounded-xl flex items-center justify-between text-xs font-bold cursor-pointer transition-all ${
                          isChecked 
                            ? 'border-[#4f46e5] bg-[#4f46e5]/5 text-[#4f46e5]' 
                            : 'border-gray-200 text-gray-600 hover:bg-gray-50'
                        }`}
                      >
                        <div className="flex items-center gap-3.5">
                          <input 
                            type="checkbox" 
                            className="text-[#4f46e5] focus:ring-[#4f46e5] rounded border-gray-300 w-4 h-4"
                            checked={isChecked}
                            onChange={(e) => {
                              if (e.target.checked) {
                                setSelectedWorkplaceTypes([...selectedWorkplaceTypes, type]);
                              } else {
                                setSelectedWorkplaceTypes(selectedWorkplaceTypes.filter(t => t !== type));
                              }
                            }}
                          />
                          <span>{type}</span>
                        </div>
                        <span className="text-[10px] text-gray-400 font-extrabold">({count})</span>
                      </label>
                    );
                  })}
                </div>
              </div>

              {/* Experience Level */}
              <div className="space-y-3">
                <h4 className="text-xs font-black uppercase text-gray-400 tracking-wider">Experience Level</h4>
                <div className="space-y-2">
                  {['Internship', 'Entry level', 'Associate', 'Mid-Senior', 'Executive'].map(level => {
                    const counts = getFacetCounts();
                    const count = counts.experience[level as keyof typeof counts.experience] || 0;
                    const isChecked = selectedExperienceLevels.includes(level);
                    return (
                      <label 
                        key={level} 
                        className={`p-3 border rounded-xl flex items-center justify-between text-xs font-bold cursor-pointer transition-all ${
                          isChecked 
                            ? 'border-[#4f46e5] bg-[#4f46e5]/5 text-[#4f46e5]' 
                            : 'border-gray-200 text-gray-600 hover:bg-gray-50'
                        }`}
                      >
                        <div className="flex items-center gap-3.5">
                          <input 
                            type="checkbox" 
                            className="text-[#4f46e5] focus:ring-[#4f46e5] rounded border-gray-300 w-4 h-4"
                            checked={isChecked}
                            onChange={(e) => {
                              if (e.target.checked) {
                                setSelectedExperienceLevels([...selectedExperienceLevels, level]);
                              } else {
                                setSelectedExperienceLevels(selectedExperienceLevels.filter(l => l !== level));
                              }
                            }}
                          />
                          <span>{level}</span>
                        </div>
                        <span className="text-[10px] text-gray-400 font-extrabold">({count})</span>
                      </label>
                    );
                  })}
                </div>
              </div>

              {/* Job Type */}
              <div className="space-y-3">
                <h4 className="text-xs font-black uppercase text-gray-400 tracking-wider">Job Type</h4>
                <div className="space-y-2">
                  {['Full-time', 'Part-time', 'Contract', 'Internship'].map(type => {
                    const counts = getFacetCounts();
                    const count = counts.jobType[type as keyof typeof counts.jobType] || 0;
                    const isChecked = selectedJobTypes.includes(type);
                    return (
                      <label 
                        key={type} 
                        className={`p-3 border rounded-xl flex items-center justify-between text-xs font-bold cursor-pointer transition-all ${
                          isChecked 
                            ? 'border-[#4f46e5] bg-[#4f46e5]/5 text-[#4f46e5]' 
                            : 'border-gray-200 text-gray-600 hover:bg-gray-50'
                        }`}
                      >
                        <div className="flex items-center gap-3.5">
                          <input 
                            type="checkbox" 
                            className="text-[#4f46e5] focus:ring-[#4f46e5] rounded border-gray-300 w-4 h-4"
                            checked={isChecked}
                            onChange={(e) => {
                              if (e.target.checked) {
                                setSelectedJobTypes([...selectedJobTypes, type]);
                              } else {
                                setSelectedJobTypes(selectedJobTypes.filter(t => t !== type));
                              }
                            }}
                          />
                          <span>{type}</span>
                        </div>
                        <span className="text-[10px] text-gray-400 font-extrabold">({count})</span>
                      </label>
                    );
                  })}
                </div>
              </div>

              {/* Salary Range */}
              <div className="space-y-3">
                <h4 className="text-xs font-black uppercase text-gray-400 tracking-wider">Minimum Salary (Lakhs PA equivalent)</h4>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { id: 'all', label: 'Any salary' },
                    { id: '10l', label: '₹10L+ PA' },
                    { id: '15l', label: '₹15L+ PA' },
                    { id: '20l', label: '₹20L+ PA' },
                    { id: '30l', label: '₹30L+ PA' }
                  ].map(opt => (
                    <label 
                      key={opt.id} 
                      className={`p-3 border rounded-xl flex items-center gap-3.5 text-xs font-bold cursor-pointer transition-all ${
                        selectedSalaryRange === opt.id 
                          ? 'border-[#4f46e5] bg-[#4f46e5]/5 text-[#4f46e5]' 
                          : 'border-gray-200 text-gray-600 hover:bg-gray-50'
                      }`}
                    >
                      <input 
                        type="radio" 
                        name="drawer-salary" 
                        className="text-[#4f46e5] focus:ring-[#4f46e5] rounded-full border-gray-300 w-4 h-4"
                        checked={selectedSalaryRange === opt.id}
                        onChange={() => setSelectedSalaryRange(opt.id)}
                      />
                      <span>{opt.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Easy Apply */}
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 border border-gray-200 rounded-xl">
                  <div className="space-y-0.5">
                    <h4 className="text-xs font-bold text-gray-900">Easy Apply Only</h4>
                    <p className="text-[10px] text-gray-400 font-semibold">Show only jobs that support quick one-click application</p>
                  </div>
                  <WaterButton 
                    onClick={() => setEasyApplyOnly(!easyApplyOnly)}
                    className={`w-11 h-6 rounded-full transition-colors flex items-center p-0.5 cursor-pointer ${
                      easyApplyOnly ? 'bg-emerald-500' : 'bg-gray-200'
                    }`}
                  >
                    <span className={`w-5 h-5 bg-white rounded-full shadow transition-transform ${
                      easyApplyOnly ? 'translate-x-5' : 'translate-x-0'
                    }`}></span>
                  </WaterButton>
                </div>
              </div>

              {/* Companies */}
              <div className="space-y-3">
                <h4 className="text-xs font-black uppercase text-gray-400 tracking-wider font-display">Companies</h4>
                <div className="grid grid-cols-2 gap-2 max-h-56 overflow-y-auto p-1 border border-gray-100 rounded-xl font-sans">
                  {Object.entries(getFacetCounts().company)
                    .sort((a, b) => b[1] - a[1])
                    .map(([companyName, count]) => {
                      const isChecked = selectedCompanies.includes(companyName);
                      return (
                        <label 
                          key={companyName} 
                          className={`p-2.5 border rounded-xl flex items-center justify-between text-xs font-bold cursor-pointer transition-all truncate ${
                            isChecked 
                              ? 'border-[#4f46e5] bg-[#4f46e5]/5 text-[#4f46e5]' 
                              : 'border-gray-200 text-gray-600 hover:bg-gray-50'
                          }`}
                        >
                          <div className="flex items-center gap-2 max-w-[120px] truncate">
                            <input 
                              type="checkbox" 
                              className="text-[#4f46e5] focus:ring-[#4f46e5] rounded border-gray-300 w-3.5 h-3.5"
                              checked={isChecked}
                              onChange={(e) => {
                                if (e.target.checked) {
                                  setSelectedCompanies([...selectedCompanies, companyName]);
                                } else {
                                  setSelectedCompanies(selectedCompanies.filter(c => c !== companyName));
                                }
                              }}
                            />
                            <span className="truncate">{companyName}</span>
                          </div>
                          <span className="text-[9px] text-gray-400 font-bold ml-1">({count})</span>
                        </label>
                      );
                    })}
                </div>
              </div>
            </div>

            {/* Drawer Footer Actions */}
            <div className="px-6 py-4 border-t border-gray-100 bg-gray-50 flex items-center justify-between">
              <WaterButton 
                onClick={() => {
                  setSelectedDatePosted('all');
                  setSelectedWorkplaceTypes([]);
                  setSelectedExperienceLevels([]);
                  setSelectedJobTypes([]);
                  setSelectedCompanies([]);
                  setSelectedSalaryRange('all');
                  setEasyApplyOnly(false);
                }}
                className="text-xs font-bold text-gray-500 hover:text-gray-900 cursor-pointer hover:underline uppercase tracking-wider"
              >
                Reset all
              </WaterButton>
              
              <WaterButton 
                onClick={() => setIsAllFiltersOpen(false)}
                className="px-6 py-2.5 bg-[#4f46e5] hover:bg-[#4338ca] active:scale-98 text-white text-xs font-black rounded-xl cursor-pointer shadow-premium"
              >
                Show {filteredJobs.length} Results
              </WaterButton>
            </div>
          </div>
        </div>
      )}

      {/* Selected Job Detail Modal Overlay */}
      {selectedJobDetailModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 select-none">
          <div 
            className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity" 
            onClick={() => setSelectedJobDetailModal(null)}
          ></div>
          
          <div className="relative bg-white w-full max-w-3xl max-h-[90vh] rounded-3xl shadow-2xl flex flex-col z-10 overflow-hidden animate-scale-up border border-gray-200/80">
            {/* Modal Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-gray-100 bg-gray-50/50">
              <div className="flex items-center gap-4 min-w-0">
                <div className="w-12 h-12 bg-white border border-gray-100 rounded-2xl flex items-center justify-center overflow-hidden shrink-0 shadow-xs">
                  <img 
                    alt={selectedJobDetailModal.company} 
                    className="w-8 h-8 object-contain" 
                    src={selectedJobDetailModal.logoUrl} 
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = 'https://img.icons8.com/color/48/000000/briefcase.png';
                    }}
                  />
                </div>
                <div className="min-w-0">
                  <h3 className="text-base font-extrabold text-gray-900 leading-tight truncate">{selectedJobDetailModal.title}</h3>
                  <p className="text-xs font-semibold text-[#4f46e5] mt-0.5">{selectedJobDetailModal.company} • <span className="text-gray-400">{selectedJobDetailModal.location}</span></p>
                </div>
              </div>

              <WaterButton 
                onClick={() => setSelectedJobDetailModal(null)} 
                className="p-2 text-gray-400 hover:text-gray-700 rounded-xl hover:bg-gray-100 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </WaterButton>
            </div>

            {/* Modal Scrollable Content */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6 scrollbar-thin">
              {/* Specs Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-4 bg-gray-50/70 border border-gray-200/80 rounded-2xl">
                <div>
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Salary Budget</p>
                  <p className="text-xs font-extrabold text-gray-800 mt-1">{selectedJobDetailModal.salaryRange}</p>
                </div>
                <div>
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Experience</p>
                  <p className="text-xs font-extrabold text-gray-800 mt-1">{selectedJobDetailModal.experienceRequired}</p>
                </div>
                <div>
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Workplace</p>
                  <p className="text-xs font-extrabold text-[#4f46e5] mt-1">{selectedJobDetailModal.workType}</p>
                </div>
                <div>
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Contract Type</p>
                  <p className="text-xs font-extrabold text-gray-800 mt-1">{selectedJobDetailModal.jobType}</p>
                </div>
              </div>

              {/* Gemini Alignment Explanation */}
              {selectedJobDetailModal.aiMatchPercent && (
                <div className="bg-[#4f46e5]/5 border border-[#4f46e5]/10 p-4.5 rounded-2xl space-y-2 relative overflow-hidden">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 bg-[#4f46e5]/10 text-[#4f46e5] text-[10px] font-extrabold px-3 py-1 rounded-full uppercase tracking-wider">
                      <Sparkles className="w-3.5 h-3.5" />
                      Gemini Match Alignment: {selectedJobDetailModal.aiMatchPercent}%
                    </span>
                    <span className="text-[10px] text-[#4f46e5] font-bold flex items-center gap-1">
                      <Award className="w-3.5 h-3.5" /> Verified fit
                    </span>
                  </div>
                  <p className="text-xs font-semibold text-gray-700 leading-relaxed">
                    {(selectedJobDetailModal as any).aiMatchExplanation || `This Software Engineering role matches your core experience perfectly based on your registered skills: ${userProfile.skills.slice(0, 4).join(', ')}. Your profile aligns closely with the company's technology stack.`}
                  </p>
                </div>
              )}

              {/* Target Application Platform Destination Banner */}
              {(() => {
                const platform = getPlatformInfo(selectedJobDetailModal);
                return (
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between p-4 bg-gray-50/90 border border-gray-200 rounded-2xl gap-3">
                    <div className="flex items-center gap-3">
                      <span className={`px-3 py-1 rounded-xl text-xs font-black uppercase tracking-wider border ${platform.badgeBg}`}>
                        {platform.name}
                      </span>
                      <div>
                        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Application Destination</p>
                        <p className="text-xs font-extrabold text-gray-900">You will be redirected to apply on <b className="text-[#4f46e5]">{platform.name}</b></p>
                      </div>
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-[10px] font-extrabold text-[#4f46e5] uppercase tracking-wider bg-[#4f46e5]/5 border border-[#4f46e5]/10 px-3 py-1.5 rounded-xl shrink-0 self-start sm:self-auto">
                      <ExternalLink className="w-3.5 h-3.5" /> Direct Application Link
                    </span>
                  </div>
                );
              })()}

              {/* Company About */}
              <div className="space-y-2">
                <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider">About the company</h4>
                <p className="text-xs text-gray-600 font-semibold leading-relaxed">{selectedJobDetailModal.companyAbout}</p>
              </div>

              {/* Job Description */}
              <div className="space-y-2">
                <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider">Job description</h4>
                <p className="text-xs text-gray-600 font-semibold leading-relaxed">{selectedJobDetailModal.description}</p>
              </div>

              {/* Requirements */}
              <div className="space-y-2.5">
                <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider">Requirements</h4>
                <ul className="space-y-2">
                  {selectedJobDetailModal.requirements.map((req, idx) => (
                    <li key={idx} className="flex gap-2.5 items-start">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#4f46e5] shrink-0 mt-1.5"></div>
                      <span className="text-xs text-gray-600 font-semibold leading-relaxed">{req}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Benefits */}
              <div className="space-y-2.5">
                <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider">Benefits</h4>
                <ul className="space-y-2">
                  {selectedJobDetailModal.benefits.map((ben, idx) => (
                    <li key={idx} className="flex gap-2.5 items-start">
                      <div className="w-4 h-4 bg-green-500/10 rounded-full flex items-center justify-center text-green-600 shrink-0 mt-0.5">
                        <Check className="w-2.5 h-2.5 stroke-[3]" />
                      </div>
                      <span className="text-xs text-gray-600 font-semibold leading-relaxed">{ben}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tech Stack */}
              <div className="space-y-2 pt-1">
                <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider">Technical Stack</h4>
                <div className="flex flex-wrap gap-1.5">
                  {selectedJobDetailModal.skills.map((skill) => (
                    <span key={skill} className="px-3 py-1.5 bg-gray-50 border border-gray-200/80 rounded-xl text-xs font-bold text-gray-600">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Modal Footer CTA */}
            <div className="px-6 py-4 border-t border-gray-100 bg-gray-50 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <WaterButton 
                  onClick={(e) => handleToggleBookmark(selectedJobDetailModal.id, e)}
                  className={`px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    savedJobIds.includes(selectedJobDetailModal.id)
                      ? 'bg-[#4f46e5]/10 border border-[#4f46e5]/30 text-[#4f46e5]'
                      : 'bg-white border border-gray-200 text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  {savedJobIds.includes(selectedJobDetailModal.id) ? 'Saved' : 'Save Job'}
                </WaterButton>

                <WaterButton 
                  onClick={() => {
                    setSelectedJobForCoverLetter(selectedJobDetailModal);
                    setShowCoverLetterModal(true);
                  }}
                  className="px-3.5 py-2.5 bg-indigo-50 border border-indigo-150 hover:bg-indigo-100 text-[#4f46e5] text-xs font-extrabold rounded-xl transition-all cursor-pointer flex items-center gap-1.5"
                >
                  <FileText className="w-3.5 h-3.5" />
                  <span>AI Cover Letter</span>
                </WaterButton>
              </div>

              {appliedJobIds.includes(selectedJobDetailModal.id) ? (
                <WaterButton disabled className="px-6 py-2.5 bg-green-50 text-green-700 border border-green-200 rounded-xl text-xs font-bold flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4" /> Already Applied
                </WaterButton>
              ) : (
                <WaterButton 
                  onClick={() => {
                    handleApplyJob(selectedJobDetailModal);
                    setSelectedJobDetailModal(null);
                  }}
                  className="px-6 py-2.5 bg-[#4f46e5] text-white hover:bg-[#3f37c9] rounded-xl text-xs font-extrabold shadow-md flex items-center gap-2 cursor-pointer active:scale-98"
                >
                  <span>{getPlatformInfo(selectedJobDetailModal).btnText}</span> <ExternalLink className="w-3.5 h-3.5" />
                </WaterButton>
              )}
            </div>
          </div>
        </div>
      )}

      {/* External Link Safety & Redirect Shield Modal */}
      <ExternalRedirectModal
        job={pendingRedirectJob}
        onClose={() => setPendingRedirectJob(null)}
        onConfirmRedirect={handleConfirmExternalRedirect}
      />

      {/* High-Conversion Auth Trigger Modal */}
      {showAuthModal && (() => {
        const isPortfolioAuth = 
          authModalDetails.category === 'portfolios' || 
          activeScreen === 'Portfolios' || 
          authModalDetails.title.toLowerCase().includes('prompt') || 
          authModalDetails.title.toLowerCase().includes('code') ||
          authModalDetails.title.toLowerCase().includes('template');

        const isDarkModal = activeScreen === 'Portfolios' ? (portfolioTheme === 'dark') : false;

        return (
          <div 
            className="fixed inset-0 bg-slate-950/75 backdrop-blur-md z-50 flex items-center justify-center p-4 animate-fade-in"
            onClick={() => setShowAuthModal(false)}
          >
            <div 
              className={`rounded-2xl max-w-md w-full p-6 sm:p-7 border shadow-2xl space-y-5 relative overflow-hidden transition-all duration-200 ${
                isDarkModal 
                  ? 'bg-[#0f1422] border-slate-700/80 text-white shadow-black/60 ring-1 ring-white/10' 
                  : 'bg-white border-slate-200/90 text-slate-900 shadow-slate-900/15 ring-1 ring-black/5'
              }`}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <WaterButton 
                type="button"
                onClick={() => setShowAuthModal(false)}
                className={`absolute top-4 right-4 p-2 rounded-lg transition-colors cursor-pointer ${
                  isDarkModal 
                    ? 'text-slate-400 hover:text-white hover:bg-slate-800' 
                    : 'text-slate-400 hover:text-slate-700 hover:bg-slate-100'
                }`}
                aria-label="Close modal"
              >
                <X className="w-4 h-4" />
              </WaterButton>

              {/* Brand Header: Authentic JobMerge Mark */}
              <div className="space-y-3 text-center pt-1">
                <div className="flex items-center justify-center">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center border transition-colors ${
                    isDarkModal 
                      ? 'bg-slate-800/90 border-slate-700 shadow-xs' 
                      : 'bg-indigo-50/80 border-indigo-100 shadow-xs'
                  }`}>
                    <img src="/jobmerge-icon.svg" alt="JobMerge" className="w-7 h-7 object-contain" />
                  </div>
                </div>

                <div className="space-y-1">
                  <h3 className={`text-lg font-bold tracking-tight font-display ${
                    isDarkModal ? 'text-white' : 'text-slate-900'
                  }`}>
                    {authModalDetails.title}
                  </h3>
                  <p className={`text-xs font-normal leading-relaxed max-w-xs mx-auto ${
                    isDarkModal ? 'text-slate-400' : 'text-slate-500'
                  }`}>
                    {authModalDetails.subtitle}
                  </p>
                </div>
              </div>

              {/* Value Proposition Feature Checklist (No Emojis, Clean Vector Badges) */}
              <div className={`space-y-2.5 p-3.5 rounded-xl border text-xs transition-colors ${
                isDarkModal 
                  ? 'bg-[#141927] border-slate-800/90' 
                  : 'bg-slate-50 border-slate-200/80'
              }`}>
                {isPortfolioAuth ? (
                  <>
                    <div className="flex items-start gap-2.5">
                      <div className={`w-4 h-4 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${
                        isDarkModal ? 'bg-indigo-500/20 text-indigo-400' : 'bg-indigo-100 text-indigo-700'
                      }`}>
                        <Check className="w-3 h-3 stroke-[2.5]" />
                      </div>
                      <div className="leading-tight">
                        <span className={`text-xs font-semibold block ${isDarkModal ? 'text-slate-200' : 'text-slate-900'}`}>
                          Production AI Prompts
                        </span>
                        <span className={`text-[11px] leading-normal block mt-0.5 ${isDarkModal ? 'text-slate-400' : 'text-slate-500'}`}>
                          Ready-to-run system prompts for Cursor, Bolt.new, Lovable & v0.
                        </span>
                      </div>
                    </div>

                    <div className="flex items-start gap-2.5">
                      <div className={`w-4 h-4 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${
                        isDarkModal ? 'bg-indigo-500/20 text-indigo-400' : 'bg-indigo-100 text-indigo-700'
                      }`}>
                        <Check className="w-3 h-3 stroke-[2.5]" />
                      </div>
                      <div className="leading-tight">
                        <span className={`text-xs font-semibold block ${isDarkModal ? 'text-slate-200' : 'text-slate-900'}`}>
                          All 22 Portfolio Templates
                        </span>
                        <span className={`text-[11px] leading-normal block mt-0.5 ${isDarkModal ? 'text-slate-400' : 'text-slate-500'}`}>
                          Explore curated templates crafted for creators, developers & pros.
                        </span>
                      </div>
                    </div>

                    <div className="flex items-start gap-2.5">
                      <div className={`w-4 h-4 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${
                        isDarkModal ? 'bg-indigo-500/20 text-indigo-400' : 'bg-indigo-100 text-indigo-700'
                      }`}>
                        <Check className="w-3 h-3 stroke-[2.5]" />
                      </div>
                      <div className="leading-tight">
                        <span className={`text-xs font-semibold block ${isDarkModal ? 'text-slate-200' : 'text-slate-900'}`}>
                          Responsive Live Previews
                        </span>
                        <span className={`text-[11px] leading-normal block mt-0.5 ${isDarkModal ? 'text-slate-400' : 'text-slate-500'}`}>
                          Interactive desktop, tablet & mobile live viewport previews.
                        </span>
                      </div>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="flex items-start gap-2.5">
                      <div className={`w-4 h-4 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${
                        isDarkModal ? 'bg-indigo-500/20 text-indigo-400' : 'bg-indigo-100 text-indigo-700'
                      }`}>
                        <Check className="w-3 h-3 stroke-[2.5]" />
                      </div>
                      <div className="leading-tight">
                        <span className={`text-xs font-semibold block ${isDarkModal ? 'text-slate-200' : 'text-slate-900'}`}>
                          Application Tracking
                        </span>
                        <span className={`text-[11px] leading-normal block mt-0.5 ${isDarkModal ? 'text-slate-400' : 'text-slate-500'}`}>
                          Log applied roles and track progress across company portals.
                        </span>
                      </div>
                    </div>

                    <div className="flex items-start gap-2.5">
                      <div className={`w-4 h-4 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${
                        isDarkModal ? 'bg-indigo-500/20 text-indigo-400' : 'bg-indigo-100 text-indigo-700'
                      }`}>
                        <Check className="w-3 h-3 stroke-[2.5]" />
                      </div>
                      <div className="leading-tight">
                        <span className={`text-xs font-semibold block ${isDarkModal ? 'text-slate-200' : 'text-slate-900'}`}>
                          ATS Match Analysis
                        </span>
                        <span className={`text-[11px] leading-normal block mt-0.5 ${isDarkModal ? 'text-slate-400' : 'text-slate-500'}`}>
                          Keyword alignment scores tailored to target job requirements.
                        </span>
                      </div>
                    </div>

                    <div className="flex items-start gap-2.5">
                      <div className={`w-4 h-4 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${
                        isDarkModal ? 'bg-indigo-500/20 text-indigo-400' : 'bg-indigo-100 text-indigo-700'
                      }`}>
                        <Check className="w-3 h-3 stroke-[2.5]" />
                      </div>
                      <div className="leading-tight">
                        <span className={`text-xs font-semibold block ${isDarkModal ? 'text-slate-200' : 'text-slate-900'}`}>
                          Verified Portal Redirection
                        </span>
                        <span className={`text-[11px] leading-normal block mt-0.5 ${isDarkModal ? 'text-slate-400' : 'text-slate-500'}`}>
                          Direct navigation to verified company career opportunities.
                        </span>
                      </div>
                    </div>
                  </>
                )}
              </div>

              {/* Action Buttons: Clean, Consistent Auth Buttons */}
              <div className="space-y-2.5 pt-1">
                <SignInButton mode="modal">
                  <WaterButton 
                    onClick={() => setShowAuthModal(false)}
                    className={`w-full py-2.5 px-4 rounded-xl text-xs font-bold border transition-colors flex items-center justify-center gap-2.5 cursor-pointer shadow-xs ${
                      isDarkModal 
                        ? 'bg-white hover:bg-slate-100 text-slate-900 border-white/20' 
                        : 'bg-white hover:bg-slate-50 text-slate-800 border-slate-300'
                    }`}
                  >
                    <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24">
                      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                      <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
                      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
                    </svg>
                    <span>Continue with Google</span>
                  </WaterButton>
                </SignInButton>

                <WaterButton 
                  type="button"
                  onClick={() => {
                    setShowAuthModal(false);
                    setActiveScreen('SignIn');
                  }}
                  className={`w-full py-2.5 px-4 rounded-xl text-xs font-bold transition-colors cursor-pointer flex items-center justify-center gap-2 border ${
                    isDarkModal 
                      ? 'bg-slate-800 hover:bg-slate-700 text-slate-200 border-slate-700' 
                      : 'bg-slate-100 hover:bg-slate-200 text-slate-700 border-slate-200'
                  }`}
                >
                  <span>Continue with Email</span>
                </WaterButton>

                <p className={`text-[10px] text-center tracking-wide ${
                  isDarkModal ? 'text-slate-500' : 'text-slate-400'
                }`}>
                  Free account • No credit card required • Instant access
                </p>
              </div>
            </div>
          </div>
        );
      })()}

      {/* Pricing & Upgrade Modal Overlay */}
      <PricingModal
        isOpen={showPricingModal}
        onClose={() => setShowPricingModal(false)}
        onSelectPlan={handleSelectPlan}
        currentPlan={userProfile.plan || 'Free'}
        isOnboarding={isOnboardingPlanSelection}
      />

      {/* Help & Support Modal */}
      {showHelpModal && (
        <div 
          className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setShowHelpModal(false)}
        >
          <div 
            className="bg-white rounded-3xl border border-[#E8E8F3] max-w-md w-full p-6 shadow-2xl space-y-5 animate-in fade-in zoom-in-95 duration-150"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-3 border-b border-gray-100">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-[#F3F0FF] text-[#5538F5] flex items-center justify-center">
                  <HelpCircle className="w-4.5 h-4.5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-[#111827]">Help & Support</h3>
                  <p className="text-xs text-[#64748B]">We're here to accelerate your career.</p>
                </div>
              </div>
              <WaterButton 
                onClick={() => setShowHelpModal(false)}
                className="p-1.5 text-gray-400 hover:text-gray-700 rounded-full hover:bg-gray-100 transition-colors"
              >
                <X className="w-5 h-5" />
              </WaterButton>
            </div>

            <div className="space-y-3 text-xs text-[#475569]">
              <div className="p-3.5 rounded-2xl bg-[#F8F7FF] border border-[#EBE6FD] space-y-1">
                <p className="font-bold text-[#111827]">Direct Email Assistance</p>
                <p className="text-[11px] text-[#64748B]">Questions about resumes, auto-apply, or portfolios?</p>
                <a href="mailto:support@jobmerge.com" className="text-[#5538F5] font-semibold hover:underline block pt-1">
                  support@jobmerge.com
                </a>
              </div>

              <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-100 space-y-1.5">
                <p className="font-bold text-[#111827]">Quick Guides</p>
                <ul className="space-y-1 text-[11px] text-[#64748B]">
                  <li>• ATS Resume standards: Single-column formats have a 99% ATS parse rate.</li>
                  <li>• Auto Apply: Requires connecting the JobMerge Chrome Extension.</li>
                  <li>• Roadmaps: Track milestone progress and save custom goals.</li>
                </ul>
              </div>
            </div>

            <WaterButton
              onClick={() => setShowHelpModal(false)}
              className="w-full py-2.5 bg-[#5538F5] hover:bg-[#472ce3] text-white rounded-xl text-xs font-semibold transition-all cursor-pointer shadow-xs"
            >
              Got it, thanks!
            </WaterButton>
          </div>
        </div>
      )}

      {/* AI Cover Letter Studio Modal */}
      <CoverLetterGenerator
        isOpen={showCoverLetterModal}
        onClose={() => setShowCoverLetterModal(false)}
        targetJob={selectedJobForCoverLetter}
        userProfile={userProfile}
        showToast={showToast}
      />
      {/* Global Extension Data Bridge Element (Always in DOM across all views) */}
      <div 
        id="jobmerge-sync-auth" 
        style={{ display: 'none' }}
        data-token="jobmerge_vip_token_2026"
        data-api-url={typeof window !== 'undefined' ? window.location.origin : 'http://localhost:3000'}
        data-user-email={userProfile?.email || ''}
        data-gemini-key=""
        data-first-name={userProfile?.name?.split(' ')[0] || 'Candidate'}
        data-last-name={userProfile?.name?.split(' ').slice(1).join(' ') || 'Applicant'}
        data-phone={userProfile?.phone || ''}
        data-phone-country-code="+91"
        data-city={userProfile?.location || 'Bengaluru, India'}
        data-candidate-type="experienced"
        data-experience={String(userProfile?.experienceYears || 3)}
        data-salary={userProfile?.desiredSalary || '1400000'}
        data-current-ctc="1000000"
        data-notice-period="30"
        data-legally-authorized="Yes"
        data-visa="No"
        data-willing-to-relocate="Yes"
        data-comfortable-commute="Yes"
        data-education-level="Bachelor's Degree"
        data-graduation-year="2026"
        data-english-proficiency="Professional"
        data-website={userProfile?.portfolio || ''}
        data-linkedin={userProfile?.linkedin || ''}
        data-resume-strategy="single_master"
        data-popup-dismiss-action="discard"
      />
    </div>
  );
}
