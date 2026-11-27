import React, { useState, useMemo } from 'react';
import { 
  Zap, ArrowRight, FileText, Compass, Star, BarChart3, 
  X, Bot, Code2, Sparkles, CheckCircle2, Map, Briefcase, Bookmark
} from 'lucide-react';
import { UserProfile } from '../../types';
import { WaterButton } from '../ui/WaterButton';

interface UnifiedDashboardHubProps {
  userProfile: UserProfile;
  onNavigateToResumeStudio: () => void;
  onNavigateToAutoApply: () => void;
  onNavigateToRoadmap: () => void;
  onNavigateToPortfolios?: () => void;
  onNavigateToProfile?: () => void;
  onNavigateToSaved?: () => void;
  onNavigateToScoreChecker?: () => void;
  onNavigateToReadmeStudio?: () => void;
  onOpenPricing?: () => void;
}

function computeProfileCompleteness(profile: UserProfile): number {
  if (typeof profile.profileCompleteness === 'number' && profile.profileCompleteness > 0) {
    return profile.profileCompleteness;
  }
  let score = 30;
  if (profile.name && profile.name.trim() !== '' && profile.name !== 'Candidate') score += 15;
  if (profile.role && profile.role.trim() !== '') score += 15;
  if (profile.skills && profile.skills.length >= 3) score += 15;
  if (profile.skills && profile.skills.length >= 6) score += 10;
  if (profile.resumeText && profile.resumeText.length > 50) score += 15;
  return Math.min(100, Math.max(30, score));
}

export default function UnifiedDashboardHub({
  userProfile,
  onNavigateToResumeStudio,
  onNavigateToAutoApply,
  onNavigateToRoadmap,
  onNavigateToPortfolios,
  onNavigateToProfile,
  onNavigateToSaved,
  onNavigateToScoreChecker,
  onNavigateToReadmeStudio,
  onOpenPricing
}: UnifiedDashboardHubProps) {
  const [isViewAllModalOpen, setIsViewAllModalOpen] = useState(false);

  // Extract authenticated user first name dynamically
  const firstName = useMemo(() => {
    if (!userProfile?.name) return 'Devender';
    const trimmed = userProfile.name.trim();
    if (!trimmed || trimmed === 'Candidate') return 'Devender';
    return trimmed.split(' ')[0];
  }, [userProfile?.name]);

  // Actual profile completion percentage
  const completionPercentage = useMemo(() => {
    return computeProfileCompleteness(userProfile);
  }, [userProfile]);

  // Read real saved/explored counts from localStorage when available
  const progressMetrics = useMemo(() => {
    let savedJobs = 0;
    let roadmapsViewed = 0;
    let jobsExplored = 0;
    try {
      if (typeof window !== 'undefined') {
        const savedRaw = localStorage.getItem('jobmerge_saved_jobs');
        if (savedRaw) {
          const parsed = JSON.parse(savedRaw);
          if (Array.isArray(parsed)) savedJobs = parsed.length;
        }
        const roadmapRaw = localStorage.getItem('jobmerge_viewed_roadmaps');
        if (roadmapRaw) {
          const parsed = JSON.parse(roadmapRaw);
          if (Array.isArray(parsed)) roadmapsViewed = parsed.length;
        }
        const appliedRaw = localStorage.getItem('jobmerge_applied_jobs');
        if (appliedRaw) {
          const parsed = JSON.parse(appliedRaw);
          if (Array.isArray(parsed)) jobsExplored = parsed.length;
        }
      }
    } catch (_) {}
    return {
      jobsExplored: jobsExplored > 0 ? `${jobsExplored}+` : '0',
      savedJobs,
      roadmapsViewed
    };
  }, []);

  // SVG Circular Progress Ring geometry
  const ringSize = 84;
  const strokeWidth = 8;
  const radius = (ringSize - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (completionPercentage / 100) * circumference;

  return (
    <div className="relative w-full max-w-7xl mx-auto space-y-7 animate-fade-in text-[#111827]">
      
      {/* Subtle Top-Right Atmospheric Lavender Swooshes */}
      <div className="pointer-events-none fixed top-14 right-0 w-[520px] h-[340px] overflow-hidden -z-0 opacity-70 hidden md:block">
        <svg viewBox="0 0 520 340" fill="none" className="w-full h-full">
          <defs>
            <linearGradient id="swoosh1" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#DDD6FE" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#EDE9FE" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="swoosh2" x1="100%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#C4B5FD" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#F5F3FF" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d="M120 -40 C 260 60, 320 220, 560 180 L 560 -40 Z" fill="url(#swoosh1)" />
          <path d="M220 340 C 280 180, 410 110, 560 130 L 560 340 Z" fill="url(#swoosh2)" />
        </svg>
      </div>

      {/* ===================================================================== */}
      {/* 1. OPEN WELCOME HEADER (NO BOX) */}
      {/* ===================================================================== */}
      <section aria-label="Welcome" className="relative z-10 pt-2 pb-1 space-y-3">
        <div className="space-y-1.5">
          <h1 className="text-2xl sm:text-3xl lg:text-[34px] font-extrabold tracking-tight text-[#111827] leading-tight">
            Good morning, {firstName} 👋
          </h1>
          <p className="text-sm sm:text-base text-[#64748B] font-normal">
            Let's take the next step in your career journey.
          </p>
        </div>

        <div className="pt-1">
          <WaterButton
            onClick={() => setIsViewAllModalOpen(true)}
            className="inline-flex items-center gap-2 px-6 py-2.5 bg-[#5538F5] hover:bg-[#472ce3] active:scale-[0.98] text-white text-sm font-semibold rounded-full shadow-[0_8px_22px_-4px_rgba(85,56,245,0.45)] hover:shadow-[0_10px_26px_-4px_rgba(85,56,245,0.55)] hover:-translate-y-0.5 transition-all duration-200 cursor-pointer group"
          >
            <span>Explore Tools</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
          </WaterButton>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* 2. YOUR CAREER TOOLS (3-COLUMN BENTO ROW) */}
      {/* ===================================================================== */}
      <section aria-label="Your Career Tools" className="relative z-10 space-y-3.5">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-[#5538F5] fill-[#5538F5]" />
          <h2 className="text-base sm:text-lg font-bold text-[#111827]">
            Your Career Tools
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
          
          {/* Card 1: Resume Studio */}
          <div
            onClick={onNavigateToResumeStudio}
            className="bg-white rounded-2xl border border-[#E8E8F3] p-5 flex items-center justify-between gap-4 hover:border-[#5538F5]/40 hover:shadow-sm transition-all cursor-pointer group"
          >
            <div className="space-y-3 min-w-0">
              <div className="w-10 h-10 rounded-xl bg-[#F3F0FF] text-[#5538F5] flex items-center justify-center">
                <FileText className="w-4.5 h-4.5 stroke-[2.2]" />
              </div>
              <div>
                <h3 className="text-sm sm:text-[15px] font-bold text-[#111827] group-hover:text-[#5538F5] transition-colors">
                  Resume Studio
                </h3>
                <p className="text-xs text-[#64748B] mt-0.5 truncate">
                  Build &amp; tailor your resume with AI
                </p>
              </div>
            </div>
            <div className="w-8 h-8 rounded-full bg-[#F5F3FF] text-[#5538F5] group-hover:bg-[#5538F5] group-hover:text-white flex items-center justify-center transition-all shrink-0 self-end sm:self-center">
              <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </div>

          {/* Card 2: Auto Apply */}
          <div
            onClick={onNavigateToAutoApply}
            className="bg-white rounded-2xl border border-[#E8E8F3] p-5 flex items-center justify-between gap-4 hover:border-[#5538F5]/40 hover:shadow-sm transition-all cursor-pointer group"
          >
            <div className="space-y-3 min-w-0">
              <div className="w-10 h-10 rounded-xl bg-[#F3F0FF] text-[#5538F5] flex items-center justify-center">
                <Zap className="w-4.5 h-4.5 fill-[#5538F5] text-[#5538F5]" />
              </div>
              <div>
                <h3 className="text-sm sm:text-[15px] font-bold text-[#111827] group-hover:text-[#5538F5] transition-colors">
                  Auto Apply
                </h3>
                <p className="text-xs text-[#64748B] mt-0.5 truncate">
                  Apply to jobs with one click
                </p>
              </div>
            </div>
            <div className="w-8 h-8 rounded-full bg-[#F5F3FF] text-[#5538F5] group-hover:bg-[#5538F5] group-hover:text-white flex items-center justify-center transition-all shrink-0 self-end sm:self-center">
              <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </div>

          {/* Card 3: Career Roadmaps */}
          <div
            onClick={onNavigateToRoadmap}
            className="bg-white rounded-2xl border border-[#E8E8F3] p-5 flex items-center justify-between gap-4 hover:border-[#5538F5]/40 hover:shadow-sm transition-all cursor-pointer group"
          >
            <div className="space-y-3 min-w-0">
              <div className="w-10 h-10 rounded-xl bg-[#F3F0FF] text-[#5538F5] flex items-center justify-center">
                <Map className="w-4.5 h-4.5 stroke-[2.2]" />
              </div>
              <div>
                <h3 className="text-sm sm:text-[15px] font-bold text-[#111827] group-hover:text-[#5538F5] transition-colors">
                  Career Roadmaps
                </h3>
                <p className="text-xs text-[#64748B] mt-0.5 truncate">
                  Plan your career step by step
                </p>
              </div>
            </div>
            <div className="w-8 h-8 rounded-full bg-[#F5F3FF] text-[#5538F5] group-hover:bg-[#5538F5] group-hover:text-white flex items-center justify-center transition-all shrink-0 self-end sm:self-center">
              <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </div>

        </div>
      </section>

      {/* ===================================================================== */}
      {/* 3. BOTTOM BENTO ROW: YOUR PROGRESS (8 COLS) + UPGRADE CARD (4 COLS) */}
      {/* ===================================================================== */}
      <section aria-label="Progress and Upgrade" className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5 items-stretch">
        
        {/* Left Card: Your Progress */}
        <div className="lg:col-span-8 bg-white rounded-2xl border border-[#E8E8F3] p-5 sm:p-6 shadow-2xs flex flex-col justify-between gap-5">
          {/* Card Header */}
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <BarChart3 className="w-4 h-4 text-[#5538F5] stroke-[2.5]" />
              <h3 className="text-sm sm:text-[15px] font-bold text-[#111827]">
                Your Progress
              </h3>
            </div>
            <WaterButton
              onClick={onNavigateToProfile}
              className="text-xs font-semibold text-[#5538F5] hover:text-[#472ce3] inline-flex items-center gap-1 cursor-pointer group"
            >
              <span>View Details</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
            </WaterButton>
          </div>

          {/* Card Body: Ring + Career Ready + 3 Metrics */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            
            {/* Ring + Status */}
            <div className="flex items-center gap-4">
              <div className="relative flex items-center justify-center shrink-0" style={{ width: ringSize, height: ringSize }}>
                <svg className="-rotate-90" width={ringSize} height={ringSize}>
                  <defs>
                    <linearGradient id="progressRingGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#5538F5" />
                      <stop offset="100%" stopColor="#8B5CF6" />
                    </linearGradient>
                  </defs>
                  <circle
                    cx={ringSize / 2}
                    cy={ringSize / 2}
                    r={radius}
                    stroke="#EDE9FE"
                    strokeWidth={strokeWidth}
                    fill="transparent"
                  />
                  <circle
                    cx={ringSize / 2}
                    cy={ringSize / 2}
                    r={radius}
                    stroke="url(#progressRingGrad)"
                    strokeWidth={strokeWidth}
                    strokeDasharray={circumference}
                    strokeDashoffset={strokeDashoffset}
                    strokeLinecap="round"
                    fill="transparent"
                    className="transition-all duration-700 ease-out"
                  />
                </svg>
                <span className="absolute text-base font-extrabold text-[#111827]">
                  {completionPercentage}%
                </span>
              </div>

              <div className="space-y-1">
                <h4 className="text-sm sm:text-base font-bold text-[#111827] leading-tight">
                  Career Ready
                </h4>
                <p className="text-xs text-[#64748B]">
                  You're on the right track!
                </p>
                <div className="w-32 h-1.5 bg-[#EDE9FE] rounded-full overflow-hidden mt-2">
                  <div
                    className="h-full bg-[#5538F5] rounded-full transition-all duration-700"
                    style={{ width: `${completionPercentage}%` }}
                  />
                </div>
              </div>
            </div>

            {/* Vertical Divider */}
            <div className="hidden sm:block w-px h-14 bg-[#E8E8F3] shrink-0" />

            {/* 3 Mini Metrics */}
            <div className="grid grid-cols-3 gap-4 sm:gap-6 flex-1 max-w-sm">
              <div
                onClick={onNavigateToAutoApply}
                className="space-y-1 cursor-pointer group"
              >
                <Briefcase className="w-4 h-4 text-[#5538F5]" />
                <p className="text-lg font-extrabold text-[#111827] leading-none pt-1 group-hover:text-[#5538F5] transition-colors">
                  {progressMetrics.jobsExplored}
                </p>
                <p className="text-[11px] text-[#64748B] leading-tight">
                  Jobs Explored
                </p>
              </div>

              <div
                onClick={onNavigateToSaved || onNavigateToProfile}
                className="space-y-1 cursor-pointer group"
              >
                <Bookmark className="w-4 h-4 text-[#5538F5]" />
                <p className="text-lg font-extrabold text-[#111827] leading-none pt-1 group-hover:text-[#5538F5] transition-colors">
                  {progressMetrics.savedJobs}
                </p>
                <p className="text-[11px] text-[#64748B] leading-tight">
                  Saved Jobs
                </p>
              </div>

              <div
                onClick={onNavigateToRoadmap}
                className="space-y-1 cursor-pointer group"
              >
                <Star className="w-4 h-4 text-[#5538F5]" />
                <p className="text-lg font-extrabold text-[#111827] leading-none pt-1 group-hover:text-[#5538F5] transition-colors">
                  {progressMetrics.roadmapsViewed}
                </p>
                <p className="text-[11px] text-[#64748B] leading-tight">
                  Roadmaps Viewed
                </p>
              </div>
            </div>

          </div>
        </div>

        {/* Right Card: Upgrade to Premium */}
        <div className="lg:col-span-4 relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#F4F0FF] via-[#EDE8FE] to-[#E3DAFD] border border-[#E2DAFC] p-5 sm:p-6 flex items-center justify-between gap-3">
          <div className="relative z-10 space-y-2 max-w-[65%]">
            <h3 className="text-sm sm:text-base font-bold text-[#111827]">
              Upgrade to Premium
            </h3>
            <p className="text-xs text-[#475569] leading-relaxed">
              Get more AI tools, advanced features and priority support.
            </p>
            <div className="pt-2">
              <WaterButton
                onClick={onOpenPricing}
                className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#0F0A2C] hover:bg-[#1E164B] text-white text-xs font-semibold rounded-full shadow-sm hover:-translate-y-0.5 transition-all cursor-pointer group"
              >
                <span>Go Premium</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
              </WaterButton>
            </div>
          </div>

          {/* 3D-Style Rocket SVG Illustration */}
          <div className="relative z-10 shrink-0 select-none">
            <svg width="76" height="76" viewBox="0 0 80 80" fill="none" className="drop-shadow-md">
              <defs>
                <linearGradient id="rocketBody" x1="20" y1="15" x2="60" y2="55" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#FFFFFF" />
                  <stop offset="100%" stopColor="#DDD6FE" />
                </linearGradient>
                <linearGradient id="rocketFin" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#6366F1" />
                  <stop offset="100%" stopColor="#4338CA" />
                </linearGradient>
                <linearGradient id="rocketFlame" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#FBBF24" />
                  <stop offset="100%" stopColor="#F97316" />
                </linearGradient>
              </defs>
              {/* Flame */}
              <path d="M24 56 C18 60, 14 66, 16 68 C18 70, 24 66, 28 60 Z" fill="url(#rocketFlame)" />
              <path d="M22 57 C19 60, 17 63, 18 64 C19 65, 22 63, 25 60 Z" fill="#FEF08A" />
              {/* Left & Right Fins */}
              <path d="M32 36 L20 40 L26 48 Z" fill="url(#rocketFin)" />
              <path d="M44 48 L40 60 L32 54 Z" fill="url(#rocketFin)" />
              {/* Main Rocket Body */}
              <path d="M58 22 C48 22, 34 30, 26 44 L36 54 C50 46, 58 32, 58 22 Z" fill="url(#rocketBody)" stroke="#C4B5FD" strokeWidth="1.5" />
              {/* Nose Cone Accent */}
              <path d="M58 22 C53 22, 48 24, 44 27 L53 36 C56 32, 58 27, 58 22 Z" fill="#5538F5" />
              {/* Window */}
              <circle cx="42" cy="38" r="5" fill="#4338CA" stroke="#FFFFFF" strokeWidth="2" />
              <circle cx="41" cy="37" r="1.5" fill="#A5B4FC" />
            </svg>
          </div>
        </div>

      </section>

      {/* ===================================================================== */}
      {/* VIEW ALL TOOLS MODAL (Preserves Portfolio, README Studio & All Tools) */}
      {/* ===================================================================== */}
      {isViewAllModalOpen && (
        <div 
          className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setIsViewAllModalOpen(false)}
        >
          <div 
            className="bg-white rounded-3xl border border-[#E8E8F3] max-w-2xl w-full p-6 shadow-2xl space-y-5 animate-in fade-in zoom-in-95 duration-150"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-3 border-b border-gray-100">
              <div>
                <h3 className="text-lg font-bold text-[#111827]">All Career Studios &amp; Tools</h3>
                <p className="text-xs text-[#64748B]">Explore every tool available in your JobMerge suite.</p>
              </div>
              <WaterButton 
                onClick={() => setIsViewAllModalOpen(false)}
                className="p-1.5 text-gray-400 hover:text-gray-700 rounded-full hover:bg-gray-100 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </WaterButton>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 max-h-[60vh] overflow-y-auto pr-1">
              
              <div 
                onClick={() => { setIsViewAllModalOpen(false); onNavigateToResumeStudio(); }}
                className="p-4 rounded-2xl border border-gray-100 hover:border-[#5538F5]/40 hover:bg-[#F9F8FE] transition-all cursor-pointer flex items-start gap-3"
              >
                <div className="p-2.5 rounded-xl bg-[#F3F0FF] text-[#5538F5] shrink-0">
                  <FileText className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-[#111827]">Resume Studio</h4>
                  <p className="text-xs text-[#64748B] mt-0.5">99 ATS-compliant resume templates with AI enhancement.</p>
                </div>
              </div>

              <div 
                onClick={() => { setIsViewAllModalOpen(false); onNavigateToAutoApply(); }}
                className="p-4 rounded-2xl border border-gray-100 hover:border-[#5538F5]/40 hover:bg-[#F9F8FE] transition-all cursor-pointer flex items-start gap-3"
              >
                <div className="p-2.5 rounded-xl bg-[#F3F0FF] text-[#5538F5] shrink-0">
                  <Bot className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-[#111827]">Auto Apply Engine</h4>
                  <p className="text-xs text-[#64748B] mt-0.5">Automated multi-portal job application dispatcher.</p>
                </div>
              </div>

              <div 
                onClick={() => { setIsViewAllModalOpen(false); onNavigateToRoadmap(); }}
                className="p-4 rounded-2xl border border-gray-100 hover:border-[#5538F5]/40 hover:bg-[#F9F8FE] transition-all cursor-pointer flex items-start gap-3"
              >
                <div className="p-2.5 rounded-xl bg-[#F3F0FF] text-[#5538F5] shrink-0">
                  <Compass className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-[#111827]">Career Roadmaps</h4>
                  <p className="text-xs text-[#64748B] mt-0.5">20+ skill trees and milestone roadmaps for tech roles.</p>
                </div>
              </div>

              <div 
                onClick={() => { setIsViewAllModalOpen(false); onNavigateToPortfolios?.(); }}
                className="p-4 rounded-2xl border border-gray-100 hover:border-[#5538F5]/40 hover:bg-[#F9F8FE] transition-all cursor-pointer flex items-start gap-3"
              >
                <div className="p-2.5 rounded-xl bg-[#F3F0FF] text-[#5538F5] shrink-0">
                  <Star className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-[#111827]">Portfolio Studio</h4>
                  <p className="text-xs text-[#64748B] mt-0.5">22 developer &amp; creative portfolio prompts and templates.</p>
                </div>
              </div>

              <div 
                onClick={() => { setIsViewAllModalOpen(false); onNavigateToReadmeStudio?.(); }}
                className="p-4 rounded-2xl border border-gray-100 hover:border-[#5538F5]/40 hover:bg-[#F9F8FE] transition-all cursor-pointer flex items-start gap-3"
              >
                <div className="p-2.5 rounded-xl bg-[#F3F0FF] text-[#5538F5] shrink-0">
                  <Code2 className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-[#111827]">README Studio</h4>
                  <p className="text-xs text-[#64748B] mt-0.5">69 GitHub profile skins and markdown documentation builders.</p>
                </div>
              </div>

              {onNavigateToScoreChecker && (
                <div 
                  onClick={() => { setIsViewAllModalOpen(false); onNavigateToScoreChecker(); }}
                  className="p-4 rounded-2xl border border-gray-100 hover:border-[#5538F5]/40 hover:bg-[#F9F8FE] transition-all cursor-pointer flex items-start gap-3"
                >
                  <div className="p-2.5 rounded-xl bg-[#F3F0FF] text-[#5538F5] shrink-0">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-[#111827]">Resume Score Checker</h4>
                    <p className="text-xs text-[#64748B] mt-0.5">ATS scan against target job requirements.</p>
                  </div>
                </div>
              )}

            </div>
          </div>
        </div>
      )}

    </div>
  );
}
