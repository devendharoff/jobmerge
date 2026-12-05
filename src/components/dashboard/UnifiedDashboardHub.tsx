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

  const firstName = useMemo(() => {
    if (!userProfile?.name) return 'Devender';
    const trimmed = userProfile.name.trim();
    if (!trimmed || trimmed === 'Candidate') return 'Devender';
    return trimmed.split(' ')[0];
  }, [userProfile?.name]);

  const completionPercentage = useMemo(() => {
    return computeProfileCompleteness(userProfile);
  }, [userProfile]);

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

  const ringSize = 84;
  const strokeWidth = 8;
  const radius = (ringSize - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (completionPercentage / 100) * circumference;

  return (
    <div className="relative w-full max-w-7xl mx-auto space-y-7 animate-fade-in text-black">
      {/* ===================================================================== */}
      {/* 1. EDITORIAL WELCOME HEADER */}
      {/* ===================================================================== */}
      <section aria-label="Welcome" className="relative z-10 pt-2 pb-1 space-y-3">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-black/10 text-[11px] font-bold uppercase tracking-[0.14em] text-black">
            <span className="w-2 h-2 rounded-full bg-[#FF5400]" />
            <span>Career Studio</span>
          </div>
          <h1
            className="text-3xl sm:text-5xl font-extrabold uppercase tracking-tight text-black leading-[0.98]"
            style={{ fontFamily: '"Barlow Condensed", Inter, sans-serif' }}
          >
            Good morning, <span className="text-[#FF5400]">{firstName}</span>
          </h1>
          <p className="text-sm sm:text-base text-[#5c5652] font-medium">
            Let&apos;s take the next step in your career journey.
          </p>
        </div>

        <div className="pt-1">
          <WaterButton
            onClick={() => setIsViewAllModalOpen(true)}
            className="group inline-flex items-center gap-2.5 pl-5 pr-2 py-2.5 min-h-[44px] bg-black hover:bg-[#FF5400] active:scale-[0.98] text-white text-sm font-semibold rounded-full shadow-md transition-all duration-200 cursor-pointer"
          >
            <span>Explore Tools</span>
            <span className="w-7 h-7 rounded-full bg-[#FF5400] group-hover:bg-black text-white flex items-center justify-center transition-colors">
              <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
            </span>
          </WaterButton>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* 2. YOUR CAREER TOOLS (3-COLUMN BENTO ROW) */}
      {/* ===================================================================== */}
      <section aria-label="Your Career Tools" className="relative z-10 space-y-3.5">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-[#FF5400]" />
          <h2 className="text-base sm:text-lg font-bold text-black">
            Your Career Tools
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
          {/* Card 1: Resume Studio */}
          <div
            onClick={onNavigateToResumeStudio}
            className="bg-white rounded-3xl border border-black/10 p-5 flex items-center justify-between gap-4 hover:border-[#FF5400] hover:shadow-md transition-all cursor-pointer group"
          >
            <div className="space-y-3 min-w-0">
              <div className="w-10 h-10 rounded-xl bg-[#F9E2E1] border border-[#FF5400]/25 text-[#FF5400] flex items-center justify-center">
                <FileText className="w-4.5 h-4.5 stroke-[2.2]" />
              </div>
              <div>
                <h3 className="text-sm sm:text-[15px] font-bold text-black group-hover:text-[#FF5400] transition-colors">
                  Resume Studio
                </h3>
                <p className="text-xs text-[#5c5652] mt-0.5 truncate">
                  Build &amp; tailor your resume with AI
                </p>
              </div>
            </div>
            <div className="w-8 h-8 rounded-full bg-[#EBEAE6] text-black group-hover:bg-[#FF5400] group-hover:text-white flex items-center justify-center transition-all shrink-0 self-end sm:self-center">
              <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </div>

          {/* Card 2: Auto Apply */}
          <div
            onClick={onNavigateToAutoApply}
            className="bg-white rounded-3xl border border-black/10 p-5 flex items-center justify-between gap-4 hover:border-[#FF5400] hover:shadow-md transition-all cursor-pointer group"
          >
            <div className="space-y-3 min-w-0">
              <div className="w-10 h-10 rounded-xl bg-[#F9E2E1] border border-[#FF5400]/25 text-[#FF5400] flex items-center justify-center">
                <Zap className="w-4.5 h-4.5 text-[#FF5400]" />
              </div>
              <div>
                <h3 className="text-sm sm:text-[15px] font-bold text-black group-hover:text-[#FF5400] transition-colors">
                  Auto Apply
                </h3>
                <p className="text-xs text-[#5c5652] mt-0.5 truncate">
                  Apply to jobs with one click
                </p>
              </div>
            </div>
            <div className="w-8 h-8 rounded-full bg-[#EBEAE6] text-black group-hover:bg-[#FF5400] group-hover:text-white flex items-center justify-center transition-all shrink-0 self-end sm:self-center">
              <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </div>

          {/* Card 3: Career Roadmaps */}
          <div
            onClick={onNavigateToRoadmap}
            className="bg-white rounded-3xl border border-black/10 p-5 flex items-center justify-between gap-4 hover:border-[#FF5400] hover:shadow-md transition-all cursor-pointer group"
          >
            <div className="space-y-3 min-w-0">
              <div className="w-10 h-10 rounded-xl bg-[#F9E2E1] border border-[#FF5400]/25 text-[#FF5400] flex items-center justify-center">
                <Map className="w-4.5 h-4.5 stroke-[2.2]" />
              </div>
              <div>
                <h3 className="text-sm sm:text-[15px] font-bold text-black group-hover:text-[#FF5400] transition-colors">
                  Career Roadmaps
                </h3>
                <p className="text-xs text-[#5c5652] mt-0.5 truncate">
                  Plan your career step by step
                </p>
              </div>
            </div>
            <div className="w-8 h-8 rounded-full bg-[#EBEAE6] text-black group-hover:bg-[#FF5400] group-hover:text-white flex items-center justify-center transition-all shrink-0 self-end sm:self-center">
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
        <div className="lg:col-span-8 bg-white rounded-3xl border border-black/10 p-5 sm:p-6 shadow-2xs flex flex-col justify-between gap-5">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <BarChart3 className="w-4 h-4 text-[#FF5400] stroke-[2.5]" />
              <h3 className="text-sm sm:text-[15px] font-bold text-black">
                Your Progress
              </h3>
            </div>
            <WaterButton
              onClick={onNavigateToProfile}
              className="text-xs font-semibold text-[#FF5400] hover:text-black inline-flex items-center gap-1 cursor-pointer group"
            >
              <span>View Details</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
            </WaterButton>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="relative flex items-center justify-center shrink-0" style={{ width: ringSize, height: ringSize }}>
                <svg className="-rotate-90" width={ringSize} height={ringSize}>
                  <defs>
                    <linearGradient id="progressRingGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#FF5400" />
                      <stop offset="100%" stopColor="#ff8547" />
                    </linearGradient>
                  </defs>
                  <circle
                    cx={ringSize / 2}
                    cy={ringSize / 2}
                    r={radius}
                    stroke="#F9E2E1"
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
                <span className="absolute text-base font-extrabold text-black">
                  {completionPercentage}%
                </span>
              </div>

              <div className="space-y-1">
                <h4 className="text-sm sm:text-base font-bold text-black leading-tight">
                  Career Ready
                </h4>
                <p className="text-xs text-[#5c5652]">
                  You&apos;re on the right track!
                </p>
                <div className="w-32 h-1.5 bg-[#F9E2E1] rounded-full overflow-hidden mt-2">
                  <div
                    className="h-full bg-[#FF5400] rounded-full transition-all duration-700"
                    style={{ width: `${completionPercentage}%` }}
                  />
                </div>
              </div>
            </div>

            <div className="hidden sm:block w-px h-14 bg-black/10 shrink-0" />

            <div className="grid grid-cols-3 gap-4 sm:gap-6 flex-1 max-w-sm">
              <div
                onClick={onNavigateToAutoApply}
                className="space-y-1 cursor-pointer group"
              >
                <Briefcase className="w-4 h-4 text-[#FF5400]" />
                <p className="text-lg font-extrabold text-black leading-none pt-1 group-hover:text-[#FF5400] transition-colors">
                  {progressMetrics.jobsExplored}
                </p>
                <p className="text-[11px] text-[#5c5652] leading-tight">
                  Jobs Explored
                </p>
              </div>

              <div
                onClick={onNavigateToSaved || onNavigateToProfile}
                className="space-y-1 cursor-pointer group"
              >
                <Bookmark className="w-4 h-4 text-[#FF5400]" />
                <p className="text-lg font-extrabold text-black leading-none pt-1 group-hover:text-[#FF5400] transition-colors">
                  {progressMetrics.savedJobs}
                </p>
                <p className="text-[11px] text-[#5c5652] leading-tight">
                  Saved Jobs
                </p>
              </div>

              <div
                onClick={onNavigateToRoadmap}
                className="space-y-1 cursor-pointer group"
              >
                <Star className="w-4 h-4 text-[#FF5400]" />
                <p className="text-lg font-extrabold text-black leading-none pt-1 group-hover:text-[#FF5400] transition-colors">
                  {progressMetrics.roadmapsViewed}
                </p>
                <p className="text-[11px] text-[#5c5652] leading-tight">
                  Roadmaps Viewed
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Card: Upgrade to Premium */}
        <div className="lg:col-span-4 relative overflow-hidden rounded-3xl bg-[#F9E2E1] border border-[#FF5400]/35 p-5 sm:p-6 flex items-center justify-between gap-3">
          <div className="relative z-10 space-y-2 max-w-[68%]">
            <h3 className="text-sm sm:text-base font-bold text-black">
              Upgrade to Premium
            </h3>
            <p className="text-xs text-[#5c5652] leading-relaxed">
              Get more AI tools, advanced features and priority support.
            </p>
            <div className="pt-2">
              <WaterButton
                onClick={onOpenPricing}
                className="group inline-flex items-center gap-2 pl-4 pr-2 py-1.5 bg-black hover:bg-[#FF5400] text-white text-xs font-semibold rounded-full shadow-sm transition-all cursor-pointer"
              >
                <span>Go Premium</span>
                <span className="w-5 h-5 rounded-full bg-[#FF5400] group-hover:bg-black text-white flex items-center justify-center transition-colors">
                  <ArrowRight className="w-3 h-3" />
                </span>
              </WaterButton>
            </div>
          </div>

          {/* Layered Geometric SVG Emblem */}
          <div className="relative z-10 shrink-0 select-none w-16 h-16 rounded-2xl bg-[#FF5400] border border-black/10 flex items-center justify-center shadow-md">
            <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" />
              <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" />
              <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0" />
              <path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" />
            </svg>
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* VIEW ALL TOOLS MODAL */}
      {/* ===================================================================== */}
      {isViewAllModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setIsViewAllModalOpen(false)}
        >
          <div
            className="bg-white rounded-3xl border border-black/10 max-w-2xl w-full p-6 shadow-2xl space-y-5 animate-in fade-in zoom-in-95 duration-150"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-3 border-b border-black/10">
              <div>
                <h3 className="text-lg font-bold text-black">All Career Studios &amp; Tools</h3>
                <p className="text-xs text-[#5c5652]">Explore every tool available in your JobMerge suite.</p>
              </div>
              <WaterButton
                onClick={() => setIsViewAllModalOpen(false)}
                className="p-1.5 text-black/50 hover:text-black rounded-full hover:bg-[#EBEAE6] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </WaterButton>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 max-h-[60vh] overflow-y-auto pr-1">
              <div
                onClick={() => { setIsViewAllModalOpen(false); onNavigateToResumeStudio(); }}
                className="p-4 rounded-2xl border border-black/10 hover:border-[#FF5400] hover:bg-[#F9E2E1]/40 transition-all cursor-pointer flex items-start gap-3"
              >
                <div className="p-2.5 rounded-xl bg-[#F9E2E1] text-[#FF5400] shrink-0">
                  <FileText className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-black">Resume Studio</h4>
                  <p className="text-xs text-[#5c5652] mt-0.5">99 ATS-compliant resume templates with AI enhancement.</p>
                </div>
              </div>

              <div
                onClick={() => { setIsViewAllModalOpen(false); onNavigateToAutoApply(); }}
                className="p-4 rounded-2xl border border-black/10 hover:border-[#FF5400] hover:bg-[#F9E2E1]/40 transition-all cursor-pointer flex items-start gap-3"
              >
                <div className="p-2.5 rounded-xl bg-[#F9E2E1] text-[#FF5400] shrink-0">
                  <Bot className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-black">Auto Apply Engine</h4>
                  <p className="text-xs text-[#5c5652] mt-0.5">Automated multi-portal job application dispatcher.</p>
                </div>
              </div>

              <div
                onClick={() => { setIsViewAllModalOpen(false); onNavigateToRoadmap(); }}
                className="p-4 rounded-2xl border border-black/10 hover:border-[#FF5400] hover:bg-[#F9E2E1]/40 transition-all cursor-pointer flex items-start gap-3"
              >
                <div className="p-2.5 rounded-xl bg-[#F9E2E1] text-[#FF5400] shrink-0">
                  <Compass className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-black">Career Roadmaps</h4>
                  <p className="text-xs text-[#5c5652] mt-0.5">20+ skill trees and milestone roadmaps for tech roles.</p>
                </div>
              </div>

              <div
                onClick={() => { setIsViewAllModalOpen(false); onNavigateToPortfolios?.(); }}
                className="p-4 rounded-2xl border border-black/10 hover:border-[#FF5400] hover:bg-[#F9E2E1]/40 transition-all cursor-pointer flex items-start gap-3"
              >
                <div className="p-2.5 rounded-xl bg-[#F9E2E1] text-[#FF5400] shrink-0">
                  <Star className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-black">Portfolio Studio</h4>
                  <p className="text-xs text-[#5c5652] mt-0.5">22 developer &amp; creative portfolio prompts and templates.</p>
                </div>
              </div>

              <div
                onClick={() => { setIsViewAllModalOpen(false); onNavigateToReadmeStudio?.(); }}
                className="p-4 rounded-2xl border border-black/10 hover:border-[#FF5400] hover:bg-[#F9E2E1]/40 transition-all cursor-pointer flex items-start gap-3"
              >
                <div className="p-2.5 rounded-xl bg-[#F9E2E1] text-[#FF5400] shrink-0">
                  <Code2 className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-black">README Studio</h4>
                  <p className="text-xs text-[#5c5652] mt-0.5">69 GitHub profile skins and markdown documentation builders.</p>
                </div>
              </div>

              {onNavigateToScoreChecker && (
                <div
                  onClick={() => { setIsViewAllModalOpen(false); onNavigateToScoreChecker(); }}
                  className="p-4 rounded-2xl border border-black/10 hover:border-[#FF5400] hover:bg-[#F9E2E1]/40 transition-all cursor-pointer flex items-start gap-3"
                >
                  <div className="p-2.5 rounded-xl bg-[#F9E2E1] text-[#FF5400] shrink-0">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-black">Resume Score Checker</h4>
                    <p className="text-xs text-[#5c5652] mt-0.5">ATS scan against target job requirements.</p>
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
