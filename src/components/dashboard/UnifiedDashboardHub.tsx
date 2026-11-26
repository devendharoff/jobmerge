import React, { useState, useMemo } from 'react';
import { 
  Zap, ArrowRight, FileText, Compass, Star, BarChart3, 
  X, ExternalLink, Bot, Code2, Sparkles, CheckCircle2, ChevronRight
} from 'lucide-react';
import { UserProfile } from '../../types';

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
  onNavigateToReadmeStudio
}: UnifiedDashboardHubProps) {
  const [isViewAllModalOpen, setIsViewAllModalOpen] = useState(false);

  // Extract authenticated user first name dynamically
  const firstName = useMemo(() => {
    if (!userProfile?.name) return 'Devender';
    const trimmed = userProfile.name.trim();
    if (!trimmed || trimmed === 'Candidate') return 'Devender';
    return trimmed.split(' ')[0];
  }, [userProfile?.name]);

  // Actual profile completion percentage (not hardcoded)
  const completionPercentage = useMemo(() => {
    return computeProfileCompleteness(userProfile);
  }, [userProfile]);

  // Determine if a resume has already been completed by the user
  const hasResume = useMemo(() => {
    try {
      if (typeof window !== 'undefined') {
        const raw = localStorage.getItem('jobmerge_goresume_resumes_v3');
        if (raw) {
          const parsed = JSON.parse(raw);
          if (Array.isArray(parsed) && parsed.length > 0) return true;
        }
        if (userProfile.resumeText && userProfile.resumeText.trim().length > 30) return true;
      }
    } catch (_) {}
    return false;
  }, [userProfile.resumeText]);

  // Dynamic hero configuration based on user progression
  const heroConfig = useMemo(() => {
    if (!hasResume) {
      return {
        heading: 'Create Your Resume',
        subtitle: 'Build a professional, ATS-ready resume in minutes with AI.',
        buttonText: 'Start Now',
        previewBadge: 'AI Builder',
        onAction: onNavigateToResumeStudio
      };
    }
    if (completionPercentage < 80) {
      return {
        heading: 'Tailor Your Resume',
        subtitle: 'Customize your resume for your target roles with AI.',
        buttonText: 'Start Now',
        previewBadge: '98% ATS Match',
        onAction: onNavigateToResumeStudio
      };
    }
    return {
      heading: 'Start Applying',
      subtitle: 'Apply with one click across top job portals with AI.',
      buttonText: 'Start Now',
      previewBadge: 'Auto-Apply Ready',
      onAction: onNavigateToAutoApply
    };
  }, [hasResume, completionPercentage, onNavigateToResumeStudio, onNavigateToAutoApply]);

  const previewSkills = useMemo(() => {
    if (userProfile?.skills && userProfile.skills.length > 0) {
      return userProfile.skills.slice(0, 3);
    }
    return ['React', 'TypeScript', 'Node.js'];
  }, [userProfile?.skills]);

  return (
    <div className="w-full max-w-7xl mx-auto space-y-7 animate-fade-in text-[#111827]">
      
      {/* ===================================================================== */}
      {/* 4. WELCOME SECTION */}
      {/* ===================================================================== */}
      <div className="space-y-1">
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#111827]">
          Good morning, {firstName} 👋
        </h1>
        <p className="text-sm sm:text-base text-[#64748B] font-normal">
          Let's take the next step in your career journey.
        </p>
      </div>

      {/* ===================================================================== */}
      {/* 5. MAIN HERO — YOUR NEXT STEP */}
      {/* ===================================================================== */}
      <section 
        aria-label="Your Next Step"
        className="relative overflow-hidden rounded-[24px] bg-gradient-to-br from-white via-[#F6F3FF] to-[#EAE3FF] border border-[#E2DAFC] p-6 sm:p-8 lg:px-10 lg:py-9 shadow-[0_1px_2px_rgba(85,56,245,0.04),0_16px_40px_-16px_rgba(85,56,245,0.14)]"
      >
        {/* Subtle Architectural Dot Grid & Ambient Glow */}
        <div 
          className="absolute inset-0 pointer-events-none opacity-45"
          style={{
            backgroundImage: 'radial-gradient(#C4B5FD 1px, transparent 1px)',
            backgroundSize: '20px 20px',
            maskImage: 'radial-gradient(ellipse 65% 85% at 85% 50%, black 20%, transparent 100%)',
            WebkitMaskImage: 'radial-gradient(ellipse 65% 85% at 85% 50%, black 20%, transparent 100%)',
          }}
        />
        <div className="absolute -right-12 -top-12 w-72 h-72 rounded-full bg-[#5538F5]/10 blur-3xl pointer-events-none" />
        <div className="absolute right-24 -bottom-16 w-64 h-64 rounded-full bg-[#8B5CF6]/15 blur-3xl pointer-events-none" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center relative z-10">
          
          {/* Left Column Content */}
          <div className="lg:col-span-7 space-y-4">
            {/* Small Label Badge */}
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/95 border border-[#DFD7FD] text-[#5538F5] text-xs font-semibold shadow-2xs">
              <Zap className="w-3.5 h-3.5 fill-[#5538F5] text-[#5538F5]" />
              <span>Your next step</span>
            </div>

            {/* Dynamic Main Heading */}
            <h2 className="text-2xl sm:text-3xl lg:text-[36px] font-black text-[#111827] tracking-tight leading-[1.15]">
              {heroConfig.heading}
            </h2>

            {/* Supporting Text */}
            <p className="text-sm sm:text-[15px] text-[#475569] font-normal leading-relaxed max-w-md">
              {heroConfig.subtitle}
            </p>

            {/* Primary Action & Subtle Highlights */}
            <div className="pt-2 flex flex-wrap items-center gap-4 sm:gap-5">
              <button
                onClick={heroConfig.onAction}
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#5538F5] hover:bg-[#472ce3] active:scale-[0.98] text-white text-sm font-semibold rounded-full shadow-[0_8px_20px_-4px_rgba(85,56,245,0.4)] hover:shadow-[0_10px_24px_-4px_rgba(85,56,245,0.5)] hover:-translate-y-0.5 transition-all duration-200 cursor-pointer group"
              >
                <span>{heroConfig.buttonText}</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </button>

              <div className="flex items-center gap-4 text-xs font-medium text-[#475569]">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#5538F5] shrink-0" />
                  <span>ATS-ready format</span>
                </span>
                <span className="hidden sm:inline-flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-[#5538F5] shrink-0" />
                  <span>AI keyword match</span>
                </span>
              </div>
            </div>
          </div>

          {/* Right Column Product-Preview Illustration */}
          <div className="lg:col-span-5 hidden sm:flex items-center justify-center lg:justify-end select-none">
            <div className="relative w-full max-w-[295px] py-2">
              {/* Secondary Depth Layer Behind */}
              <div className="absolute inset-x-0 top-3 bottom-1 translate-x-2.5 rounded-2xl bg-white/60 border border-white/80 rotate-2 pointer-events-none" />

              {/* Primary Interactive-Style Resume Preview Card */}
              <div className="relative bg-white rounded-2xl border border-[#E6E0FB] p-4.5 shadow-[0_20px_40px_-14px_rgba(85,56,245,0.18)] -rotate-1 hover:rotate-0 transition-transform duration-300 space-y-3.5">
                
                {/* Mini Resume Header */}
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#5538F5] to-[#7C3AED] text-white text-xs font-bold flex items-center justify-center shrink-0 shadow-xs">
                      {firstName.charAt(0).toUpperCase()}
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-[#111827] truncate leading-tight">
                        {firstName}
                      </p>
                      <p className="text-[10px] text-[#64748B] truncate leading-tight mt-0.5">
                        {userProfile?.role || 'Software Engineer'}
                      </p>
                    </div>
                  </div>
                  <span className="px-2 py-0.5 rounded-full bg-emerald-50 border border-emerald-200/80 text-emerald-700 text-[10px] font-semibold shrink-0">
                    ATS Ready
                  </span>
                </div>

                <div className="w-full h-px bg-[#F1EDFD]" />

                {/* Mini Experience Block */}
                <div className="space-y-2">
                  <span className="block text-[9px] font-bold tracking-wider text-[#5538F5] uppercase">
                    Experience
                  </span>
                  <div className="pl-2.5 border-l-2 border-[#DDD6FE] space-y-1.5">
                    <div className="w-28 h-2 rounded-full bg-[#E5DEFF]" />
                    <div className="w-full h-1.5 rounded-full bg-[#F3F0FF]" />
                    <div className="w-5/6 h-1.5 rounded-full bg-[#F3F0FF]" />
                  </div>
                </div>

                {/* Mini Skills Pills */}
                <div className="space-y-1.5">
                  <span className="block text-[9px] font-bold tracking-wider text-[#64748B] uppercase">
                    Key Skills
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {previewSkills.map((skill, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-0.5 rounded-md bg-[#F4F0FF] border border-[#E8E2FC] text-[#5538F5] text-[10px] font-semibold truncate max-w-[90px]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Floating AI Match Pill */}
              <div className="absolute -bottom-1 -left-4 bg-white/95 backdrop-blur-md border border-[#E2DCFB] rounded-xl px-3 py-2 shadow-[0_10px_25px_-5px_rgba(85,56,245,0.2)] flex items-center gap-2">
                <div className="w-6 h-6 rounded-lg bg-[#F3F0FF] text-[#5538F5] flex items-center justify-center shrink-0">
                  <Sparkles className="w-3.5 h-3.5" />
                </div>
                <div>
                  <p className="text-[9px] font-medium text-[#64748B] leading-none">AI Optimization</p>
                  <p className="text-[11px] font-bold text-[#111827] mt-0.5 leading-none">{heroConfig.previewBadge}</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* ===================================================================== */}
      {/* 6. QUICK ACCESS SECTION */}
      {/* ===================================================================== */}
      <section aria-label="Quick Access" className="space-y-3.5">
        
        {/* Section Heading & View All Link */}
        <div className="flex items-center justify-between">
          <h2 className="text-lg sm:text-xl font-bold text-[#111827]">
            Quick Access
          </h2>
          <button
            onClick={() => setIsViewAllModalOpen(true)}
            className="text-xs sm:text-sm font-semibold text-[#5538F5] hover:text-[#472ce3] transition-colors cursor-pointer flex items-center gap-1 group"
          >
            <span>View all</span>
            <span className="transition-transform group-hover:translate-x-0.5">→</span>
          </button>
        </div>

        {/* Four Compact Horizontal Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          
          {/* Card 1: Resume Studio */}
          <div
            onClick={onNavigateToResumeStudio}
            className="bg-white rounded-2xl border border-[#E8E8F3] p-5 flex flex-col justify-between h-36 hover:border-[#5538F5]/40 hover:shadow-sm transition-all cursor-pointer group"
          >
            <div className="space-y-3">
              <div className="w-9 h-9 rounded-xl bg-[#F3F0FF] text-[#5538F5] flex items-center justify-center">
                <FileText className="w-4 h-4 stroke-[2.2]" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-[#111827] group-hover:text-[#5538F5] transition-colors">
                  Resume Studio
                </h3>
                <p className="text-xs text-[#64748B] mt-0.5">
                  Build & tailor resumes
                </p>
              </div>
            </div>
            <div className="flex justify-end">
              <div className="w-7 h-7 rounded-full bg-[#F3F0FF] text-[#5538F5] group-hover:bg-[#5538F5] group-hover:text-white flex items-center justify-center transition-all shadow-2xs">
                <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </div>
          </div>

          {/* Card 2: Auto Apply */}
          <div
            onClick={onNavigateToAutoApply}
            className="bg-white rounded-2xl border border-[#E8E8F3] p-5 flex flex-col justify-between h-36 hover:border-[#5538F5]/40 hover:shadow-sm transition-all cursor-pointer group"
          >
            <div className="space-y-3">
              <div className="w-9 h-9 rounded-xl bg-[#F3F0FF] text-[#5538F5] flex items-center justify-center">
                <Zap className="w-4 h-4 fill-[#5538F5] text-[#5538F5]" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-[#111827] group-hover:text-[#5538F5] transition-colors">
                  Auto Apply
                </h3>
                <p className="text-xs text-[#64748B] mt-0.5">
                  Apply with one click
                </p>
              </div>
            </div>
            <div className="flex justify-end">
              <div className="w-7 h-7 rounded-full bg-[#F3F0FF] text-[#5538F5] group-hover:bg-[#5538F5] group-hover:text-white flex items-center justify-center transition-all shadow-2xs">
                <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </div>
          </div>

          {/* Card 3: Career Roadmaps */}
          <div
            onClick={onNavigateToRoadmap}
            className="bg-white rounded-2xl border border-[#E8E8F3] p-5 flex flex-col justify-between h-36 hover:border-[#5538F5]/40 hover:shadow-sm transition-all cursor-pointer group"
          >
            <div className="space-y-3">
              <div className="w-9 h-9 rounded-xl bg-[#F3F0FF] text-[#5538F5] flex items-center justify-center">
                <Compass className="w-4 h-4 stroke-[2.2]" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-[#111827] group-hover:text-[#5538F5] transition-colors">
                  Career Roadmaps
                </h3>
                <p className="text-xs text-[#64748B] mt-0.5">
                  Plan your growth
                </p>
              </div>
            </div>
            <div className="flex justify-end">
              <div className="w-7 h-7 rounded-full bg-[#F3F0FF] text-[#5538F5] group-hover:bg-[#5538F5] group-hover:text-white flex items-center justify-center transition-all shadow-2xs">
                <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </div>
          </div>

          {/* Card 4: Portfolio Studio */}
          <div
            onClick={onNavigateToPortfolios}
            className="bg-white rounded-2xl border border-[#E8E8F3] p-5 flex flex-col justify-between h-36 hover:border-[#5538F5]/40 hover:shadow-sm transition-all cursor-pointer group"
          >
            <div className="space-y-3">
              <div className="w-9 h-9 rounded-xl bg-[#F3F0FF] text-[#5538F5] flex items-center justify-center">
                <Star className="w-4 h-4 stroke-[2.2]" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-[#111827] group-hover:text-[#5538F5] transition-colors">
                  Portfolio Studio
                </h3>
                <p className="text-xs text-[#64748B] mt-0.5">
                  Showcase your work
                </p>
              </div>
            </div>
            <div className="flex justify-end">
              <div className="w-7 h-7 rounded-full bg-[#F3F0FF] text-[#5538F5] group-hover:bg-[#5538F5] group-hover:text-white flex items-center justify-center transition-all shadow-2xs">
                <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* ===================================================================== */}
      {/* 7. PROFILE COMPLETION SECTION */}
      {/* ===================================================================== */}
      <section 
        aria-label="Profile Completion"
        className="bg-[#F6F4FE] rounded-2xl border border-[#E9E4F8] p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-4"
      >
        {/* Left Side: Progress Icon + Headings */}
        <div className="flex items-center gap-3.5 min-w-0">
          <div className="w-10 h-10 rounded-xl bg-[#EDE8FD] text-[#5538F5] flex items-center justify-center shrink-0">
            <BarChart3 className="w-5 h-5 stroke-[2.2]" />
          </div>
          <div className="min-w-0">
            <h3 className="text-sm sm:text-base font-bold text-[#111827] truncate">
              Complete your profile
            </h3>
            <p className="text-xs text-[#64748B] truncate">
              Get better job recommendations.
            </p>
          </div>
        </div>

        {/* Middle: Dynamic Progress Bar & Percentage */}
        <div className="flex items-center gap-3 flex-1 max-w-sm md:max-w-md w-full px-1 sm:px-4">
          <div className="flex-1 h-2 bg-[#E3DCFA] rounded-full overflow-hidden">
            <div 
              className="h-full bg-[#5538F5] rounded-full transition-all duration-700 ease-out"
              style={{ width: `${completionPercentage}%` }}
            />
          </div>
          <span className="text-xs sm:text-sm font-bold text-[#111827] whitespace-nowrap min-w-[36px] text-right">
            {completionPercentage}%
          </span>
        </div>

        {/* Right Side: Update Profile Button */}
        <div className="shrink-0 flex justify-end">
          <button
            onClick={onNavigateToProfile}
            className="px-5 py-2 rounded-full border border-[#5538F5] bg-white text-[#5538F5] hover:bg-[#5538F5] hover:text-white text-xs sm:text-sm font-semibold transition-all shadow-2xs cursor-pointer inline-flex items-center gap-1.5 group"
          >
            <span>Update Profile</span>
            <span className="transition-transform group-hover:translate-x-0.5">→</span>
          </button>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* VIEW ALL TOOLS MODAL (Preserves README Studio & All Modules Access) */}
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
                <h3 className="text-lg font-bold text-[#111827]">All Career Studios & Tools</h3>
                <p className="text-xs text-[#64748B]">Explore every tool available in your JobMerge suite.</p>
              </div>
              <button 
                onClick={() => setIsViewAllModalOpen(false)}
                className="p-1.5 text-gray-400 hover:text-gray-700 rounded-full hover:bg-gray-100 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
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
                  <p className="text-xs text-[#64748B] mt-0.5">22 developer & creative portfolio prompts and templates.</p>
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
