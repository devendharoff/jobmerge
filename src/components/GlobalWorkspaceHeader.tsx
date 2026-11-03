import React, { useState, useRef, useEffect } from 'react';
import { 
  ChevronDown, User, Sparkles, LogOut, CheckCircle2, ShieldCheck, 
  Layers, Bot, Compass, FileText, Bell
} from 'lucide-react';

export type WorkspaceIdentifier = 
  | 'home' 
  | 'resume-studio' 
  | 'auto-apply' 
  | 'job-roadmaps'
  | 'portfolios'
  | 'profile'
  | 'saved'
  | 'score-checker';

export interface WorkspaceHeaderConfig {
  workspaceName: string;
  headline: string;
  description: string;
}

export const WORKSPACE_HEADER_CONFIGS: Record<WorkspaceIdentifier, WorkspaceHeaderConfig> = {
  home: {
    workspaceName: 'Home',
    headline: 'Your next move starts here.',
    description: 'Build your resume, automate applications, and grow your career.',
  },
  'resume-studio': {
    workspaceName: 'Resume Studio',
    headline: 'Make your experience stand out.',
    description: 'Build, refine, and tailor your resume for the opportunities you want.',
  },
  'auto-apply': {
    workspaceName: 'Auto Apply',
    headline: 'Make your application process smarter.',
    description: 'Manage your application workflow and monitor your progress.',
  },
  'job-roadmaps': {
    workspaceName: 'Job Roadmaps',
    headline: "Build the career you're working towards.",
    description: 'Explore career paths, develop skills, and follow your learning journey.',
  },
  portfolios: {
    workspaceName: 'Portfolio Prompts',
    headline: 'Build & vibe-code your portfolio in minutes.',
    description: 'Curated portfolio templates with production-ready prompts for your AI agent.',
  },
  profile: {
    workspaceName: 'Profile & Settings',
    headline: 'Manage your career profile.',
    description: 'Keep your information, credentials, and preferences up to date.',
  },
  saved: {
    workspaceName: 'Saved Opportunities',
    headline: 'Track your bookmarked roles.',
    description: 'Organize and revisit opportunities you want to pursue.',
  },
  'score-checker': {
    workspaceName: 'Resume Score Checker',
    headline: 'Evaluate your resume impact.',
    description: 'Review ATS compatibility and scan against target job benchmarks.',
  },
};

export interface GlobalWorkspaceHeaderProps {
  workspaceKey: WorkspaceIdentifier | string;
  userProfile: {
    name: string;
    email?: string;
    role?: string;
    avatarUrl?: string;
    plan?: string;
  };
  headlineOverride?: string;
  descriptionOverride?: string;
  workspaceNameOverride?: string;
  contextualAction?: React.ReactNode;
  onNavigateToProfile?: () => void;
  onOpenPricing?: () => void;
  onLogout?: () => void;
  hasActiveNotifications?: boolean;
  onOpenNotifications?: () => void;
  className?: string;
}

export default function GlobalWorkspaceHeader({
  workspaceKey,
  userProfile,
  headlineOverride,
  descriptionOverride,
  workspaceNameOverride,
  contextualAction,
  onNavigateToProfile,
  onOpenPricing,
  onLogout,
  hasActiveNotifications = false,
  onOpenNotifications,
  className = ''
}: GlobalWorkspaceHeaderProps) {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [avatarError, setAvatarError] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Derive candidate initials for fallback
  const userInitials = (userProfile.name || 'Candidate')
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map(part => part[0]?.toUpperCase())
    .join('') || 'C';

  // Retrieve matching workspace copy with safe fallback
  const config = (WORKSPACE_HEADER_CONFIGS[workspaceKey as WorkspaceIdentifier] || {
    workspaceName: 'Workspace',
    headline: 'Your next move starts here.',
    description: 'Build your resume, automate applications, and grow your career.',
  });

  const displayWorkspace = workspaceNameOverride || config.workspaceName;
  const displayHeadline = headlineOverride || config.headline;
  const displayDescription = descriptionOverride || config.description;

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header className={`w-full max-w-full overflow-x-hidden bg-white border-b border-slate-200/80 px-4 py-3.5 sm:px-6 sm:py-5 lg:px-8 lg:py-6 shrink-0 transition-colors ${className}`}>
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 sm:gap-6">
        
        {/* Left Column: Contextual Workspace Indicator + Editorial Headline + Description */}
        <div className="min-w-0 flex-1">
          {/* Subtle Workspace Indicator (12–13px, medium) */}
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-indigo-50 border border-indigo-200/60 text-[#4f46e5] text-[11px] sm:text-xs font-semibold tracking-wide mb-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#4f46e5]" />
            <span>Workspace • {displayWorkspace}</span>
          </div>

          {/* Main Headline */}
          <h1 className="text-xl sm:text-2xl lg:text-[28px] font-semibold text-slate-900 tracking-tight leading-tight">
            {displayHeadline}
          </h1>

          {/* Supporting Description */}
          <p className="text-xs sm:text-[14px] font-normal text-slate-500 leading-relaxed mt-1 max-w-2xl line-clamp-2 sm:line-clamp-none">
            {displayDescription}
          </p>
        </div>

        {/* Right Column: Contextual Action + Active Notifications + User Profile Controls */}
        <div className="flex items-center gap-2.5 sm:gap-3 shrink-0 self-start md:self-center">
          
          {/* Contextual Action (if provided) */}
          {contextualAction && (
            <div className="flex items-center">
              {contextualAction}
            </div>
          )}

          {/* Notifications Icon (ONLY if active notifications functionality is enabled) */}
          {hasActiveNotifications && onOpenNotifications && (
            <button
              onClick={onOpenNotifications}
              className="p-2 sm:p-2.5 rounded-xl border border-slate-200 hover:border-slate-300 text-slate-600 hover:text-slate-900 bg-white transition-colors cursor-pointer"
              title="Notifications"
            >
              <Bell className="w-4 h-4" />
            </button>
          )}

          {/* User Profile Pill & Dropdown (Desktop only - mobile uses top bar profile) */}
          <div className="relative hidden lg:block" ref={dropdownRef}>
            <button
              onClick={() => setIsDropdownOpen(prev => !prev)}
              className="group flex items-center gap-2.5 p-1.5 pr-3 bg-white border border-slate-200 hover:border-indigo-300 rounded-xl transition-all shadow-2xs hover:shadow-xs cursor-pointer text-left"
              title="Account Settings & Profile"
            >
              {userProfile.avatarUrl && !avatarError ? (
                <img
                  src={userProfile.avatarUrl}
                  alt={userProfile.name}
                  onError={() => setAvatarError(true)}
                  className="w-8 h-8 rounded-lg object-cover border border-slate-200/80 shrink-0"
                />
              ) : (
                <div className="w-8 h-8 rounded-lg bg-indigo-600 text-white font-bold text-xs flex items-center justify-center shrink-0 shadow-2xs">
                  {userInitials}
                </div>
              )}

              <div className="hidden sm:block min-w-0">
                <p className="text-sm font-medium text-slate-900 truncate max-w-[130px] lg:max-w-[180px] leading-tight">
                  {userProfile.name}
                </p>
                {userProfile.role && (
                  <p className="text-xs text-slate-400 truncate max-w-[130px] lg:max-w-[180px] leading-tight mt-0.5">
                    {userProfile.role}
                  </p>
                )}
              </div>

              <ChevronDown className={`w-3.5 h-3.5 text-slate-400 group-hover:text-slate-600 transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`} />
            </button>

            {/* Profile Dropdown Menu */}
            {isDropdownOpen && (
              <div className="absolute right-0 mt-2 w-64 bg-white border border-slate-200 rounded-2xl shadow-xl py-2 z-50 animate-in fade-in zoom-in-95 duration-100">
                {/* Header Profile Info */}
                <div className="px-4 py-3 border-b border-slate-100">
                  <p className="text-sm font-semibold text-slate-900 truncate">{userProfile.name}</p>
                  {userProfile.email && (
                    <p className="text-xs text-slate-400 truncate mt-0.5">{userProfile.email}</p>
                  )}
                  <div className="mt-2 flex items-center gap-1.5">
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-semibold bg-indigo-50 text-indigo-700 border border-indigo-200/60">
                      <Sparkles className="w-3 h-3 text-indigo-500" />
                      <span>{userProfile.plan || 'Free'} Plan</span>
                    </span>
                  </div>
                </div>

                {/* Dropdown Navigation Actions */}
                <div className="py-1">
                  {onNavigateToProfile && (
                    <button
                      onClick={() => {
                        setIsDropdownOpen(false);
                        onNavigateToProfile();
                      }}
                      className="w-full px-4 py-2 text-left text-sm text-slate-700 hover:text-slate-900 hover:bg-slate-50 flex items-center gap-2.5 transition-colors cursor-pointer"
                    >
                      <User className="w-4 h-4 text-slate-400" />
                      <span>Profile & Settings</span>
                    </button>
                  )}

                  {onOpenPricing && (
                    <button
                      onClick={() => {
                        setIsDropdownOpen(false);
                        onOpenPricing();
                      }}
                      className="w-full px-4 py-2 text-left text-sm text-slate-700 hover:text-slate-900 hover:bg-slate-50 flex items-center gap-2.5 transition-colors cursor-pointer"
                    >
                      <Sparkles className="w-4 h-4 text-indigo-500" />
                      <span>Plan & Billing</span>
                    </button>
                  )}

                  {onLogout && (
                    <button
                      onClick={() => {
                        setIsDropdownOpen(false);
                        onLogout();
                      }}
                      className="w-full px-4 py-2 text-left text-sm text-rose-600 hover:bg-rose-50 flex items-center gap-2.5 transition-colors border-t border-slate-100 mt-1 cursor-pointer"
                    >
                      <LogOut className="w-4 h-4 text-rose-500" />
                      <span>Sign Out</span>
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>

        </div>

      </div>
    </header>
  );
}
