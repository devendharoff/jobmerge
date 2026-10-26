import React, { useState } from 'react';
import { 
  Sparkles, Zap, Compass, Briefcase, ArrowRight, CheckCircle2, 
  Lock, Bell, ShieldCheck, Users, Layers, TrendingUp, Check, 
  ExternalLink, Bot, ChevronRight, FileText
} from 'lucide-react';
import { UserProfile } from '../../types';

interface UnifiedDashboardHubProps {
  userProfile: UserProfile;
  onNavigateToResumeStudio: () => void;
  onNavigateToAutoApply: () => void;
  onNavigateToRoadmap: () => void;
  onNavigateToProfile?: () => void;
  onNavigateToSaved?: () => void;
  onNavigateToScoreChecker?: () => void;
}

export default function UnifiedDashboardHub({
  userProfile,
  onNavigateToResumeStudio,
  onNavigateToAutoApply,
  onNavigateToRoadmap,
  onNavigateToProfile,
  onNavigateToSaved,
  onNavigateToScoreChecker
}: UnifiedDashboardHubProps) {
  const [isNotified, setIsNotified] = useState(false);
  const candidateGoalCurrent = 3420;
  const candidateGoalTarget = 5000;
  const progressPercent = Math.round((candidateGoalCurrent / candidateGoalTarget) * 100);

  const handleNotifyMe = () => {
    setIsNotified(true);
    setTimeout(() => {
      // Keep state active
    }, 4000);
  };

  return (
    <div className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-8 animate-fade-in text-slate-800">
      
      {/* ===================================================================== */}
      {/* WELCOME HERO BANNER */}
      {/* ===================================================================== */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-slate-900 via-[#1e1b4b] to-[#312e81] p-6 sm:p-8 md:p-10 text-white shadow-xl border border-slate-800">
        
        {/* Subtle Ambient Background Glows */}
        <div className="absolute -top-24 -right-24 w-80 h-80 rounded-full bg-purple-500/15 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-80 h-80 rounded-full bg-indigo-500/15 blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-3xl space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md text-indigo-200 text-xs font-bold uppercase tracking-wider border border-white/10">
            <Sparkles className="w-3.5 h-3.5 text-purple-300" />
            <span>Unified Career Command Center</span>
          </div>

          <h1 className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tight text-white leading-tight">
            Welcome back, {userProfile.name ? userProfile.name.split(' ')[0] : 'Candidate'} 👋
          </h1>

          <p className="text-xs sm:text-sm md:text-base text-slate-300 font-medium leading-relaxed max-w-2xl">
            Choose what you would like to achieve today: craft an ATS-guaranteed resume, launch autonomous multi-portal job applications, or chart your career roadmap.
          </p>

          {/* Quick Metrics Badges */}
          <div className="pt-2 flex flex-wrap items-center gap-2.5 text-xs font-semibold text-slate-300">
            <span className="flex items-center gap-1.5 px-3 py-1 rounded-xl bg-white/5 border border-white/10">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              99 ATS Templates
            </span>
            <span className="flex items-center gap-1.5 px-3 py-1 rounded-xl bg-white/5 border border-white/10">
              <span className="w-2 h-2 rounded-full bg-indigo-400" />
              Multi-Portal Auto Apply
            </span>
            <span className="flex items-center gap-1.5 px-3 py-1 rounded-xl bg-white/5 border border-white/10">
              <span className="w-2 h-2 rounded-full bg-purple-400" />
              20+ Tech Roadmaps
            </span>
          </div>
        </div>

      </div>

      {/* ===================================================================== */}
      {/* 3 PRIMARY ACTION CARDS (Resume, Auto-Apply, Roadmap) */}
      {/* ===================================================================== */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Layers className="w-5 h-5 text-[#635ba9]" />
            <h2 className="text-lg sm:text-xl font-black text-slate-900 tracking-tight">
              Core Capabilities
            </h2>
          </div>
          <span className="text-xs text-slate-500 font-medium">Select a feature to get started</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          
          {/* CARD 1: CREATE YOUR RESUME */}
          <div 
            onClick={onNavigateToResumeStudio}
            className="group bg-white rounded-3xl border-2 border-slate-200/90 hover:border-[#635ba9] p-6 sm:p-7 shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between cursor-pointer relative overflow-hidden transform hover:-translate-y-1"
          >
            {/* Top Accent Gradient Bar */}
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-[#635ba9] via-[#8b5cf6] to-[#a855f7]" />

            <div>
              <div className="flex items-center justify-between mb-5">
                <div className="w-14 h-14 rounded-2xl bg-purple-50 text-[#635ba9] flex items-center justify-center group-hover:scale-110 group-hover:bg-[#635ba9] group-hover:text-white transition-all duration-300 shadow-xs">
                  <Sparkles className="w-7 h-7" />
                </div>
                <span className="px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-wider bg-purple-100 text-[#635ba9]">
                  99 Templates
                </span>
              </div>

              <h3 className="text-xl font-black text-slate-900 tracking-tight group-hover:text-[#635ba9] transition-colors">
                Create Your Resume
              </h3>
              <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                Build an interview-ready resume from 99 ATS-safe layouts or upload your existing file for instant, accurate extraction.
              </p>

              {/* Feature Highlights */}
              <div className="mt-5 space-y-2 text-xs text-slate-600 font-medium">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span>99 verified ATS & executive layouts</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span>Instant ATS readability & scoring breakdown</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span>Vector PDF & Microsoft Word (.docx) export</span>
                </div>
              </div>
            </div>

            <div className="pt-6 mt-6 border-t border-slate-100">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onNavigateToResumeStudio();
                }}
                className="w-full py-3 px-4 rounded-xl bg-[#635ba9] hover:bg-[#524a91] text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-md group-hover:shadow-lg transition-all active:scale-98"
              >
                <span>Open Resume Studio</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>

          {/* CARD 2: AUTO JOB APPLICATIONS */}
          <div 
            onClick={onNavigateToAutoApply}
            className="group bg-white rounded-3xl border-2 border-slate-200/90 hover:border-indigo-600 p-6 sm:p-7 shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between cursor-pointer relative overflow-hidden transform hover:-translate-y-1"
          >
            {/* Top Accent Gradient Bar */}
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-indigo-500 via-blue-600 to-sky-500" />

            <div>
              <div className="flex items-center justify-between mb-5">
                <div className="w-14 h-14 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center group-hover:scale-110 group-hover:bg-indigo-600 group-hover:text-white transition-all duration-300 shadow-xs">
                  <Bot className="w-7 h-7" />
                </div>
                <span className="px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-wider bg-indigo-100 text-indigo-800">
                  Multi-Portal Bot
                </span>
              </div>

              <h3 className="text-xl font-black text-slate-900 tracking-tight group-hover:text-indigo-600 transition-colors">
                Auto Job Applications
              </h3>
              <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                Automate your entire job hunt. Let our intelligent application bot submit tailored applications across top platforms.
              </p>

              {/* Feature Highlights */}
              <div className="mt-5 space-y-2 text-xs text-slate-600 font-medium">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span>LinkedIn Easy Apply & 1-click automation</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span>Indeed & Naukri application synchronizer</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span>Deterministic screening questions answering</span>
                </div>
              </div>
            </div>

            <div className="pt-6 mt-6 border-t border-slate-100">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onNavigateToAutoApply();
                }}
                className="w-full py-3 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-md group-hover:shadow-lg transition-all active:scale-98"
              >
                <span>Launch Auto Apply Bot</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>

          {/* CARD 3: CAREER ROADMAP */}
          <div 
            onClick={onNavigateToRoadmap}
            className="group bg-white rounded-3xl border-2 border-slate-200/90 hover:border-emerald-600 p-6 sm:p-7 shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between cursor-pointer relative overflow-hidden transform hover:-translate-y-1"
          >
            {/* Top Accent Gradient Bar */}
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500" />

            <div>
              <div className="flex items-center justify-between mb-5">
                <div className="w-14 h-14 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center group-hover:scale-110 group-hover:bg-emerald-600 group-hover:text-white transition-all duration-300 shadow-xs">
                  <Compass className="w-7 h-7" />
                </div>
                <span className="px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-wider bg-emerald-100 text-emerald-800">
                  Interactive Maps
                </span>
              </div>

              <h3 className="text-xl font-black text-slate-900 tracking-tight group-hover:text-emerald-600 transition-colors">
                Career Roadmap
              </h3>
              <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                Explore interactive node-based skill roadmaps for 20+ engineering and product careers with step-by-step milestones.
              </p>

              {/* Feature Highlights */}
              <div className="mt-5 space-y-2 text-xs text-slate-600 font-medium">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span>20+ Tech roles (Frontend, Backend, AI, DevOps)</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span>Interactive zoom, drag & node navigation</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span>Role salaries, milestones, and learning resources</span>
                </div>
              </div>
            </div>

            <div className="pt-6 mt-6 border-t border-slate-100">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onNavigateToRoadmap();
                }}
                className="w-full py-3 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-md group-hover:shadow-lg transition-all active:scale-98"
              >
                <span>Explore Roadmap Mind Map</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>

        </div>
      </div>

      {/* ===================================================================== */}
      {/* 4TH CARD: POSTING JOBS (COMING SOON / MILESTONE LOCKED) */}
      {/* ===================================================================== */}
      <div className="bg-gradient-to-br from-white via-slate-50 to-indigo-50/40 rounded-3xl border-2 border-slate-200 p-6 sm:p-8 shadow-xs relative overflow-hidden">
        
        {/* Subtle Watermark Icon */}
        <Briefcase className="absolute right-4 bottom-4 w-44 h-44 text-slate-100/70 pointer-events-none" />

        <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          
          <div className="max-w-2xl space-y-3">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-amber-100 text-amber-800 border border-amber-200 flex items-center gap-1">
                <Lock className="w-3 h-3 text-amber-600" />
                <span>Coming Soon • Milestone Locked</span>
              </span>
              <span className="text-xs font-bold text-slate-400">Employer Suite</span>
            </div>

            <h3 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
              Post Jobs & Hire Top Candidates
            </h3>

            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              We are building a direct hiring portal for employers to post openings and source verified candidates with zero recruiter spam. This feature will automatically unlock once JobMerge achieves our candidate milestone.
            </p>

            {/* Goal Progress Bar */}
            <div className="pt-2 max-w-md space-y-1.5">
              <div className="flex justify-between items-center text-xs font-bold text-slate-700">
                <span className="flex items-center gap-1">
                  <Users className="w-3.5 h-3.5 text-[#635ba9]" />
                  <span>Candidate Milestone Goal</span>
                </span>
                <span className="text-[#635ba9] font-black">
                  {candidateGoalCurrent.toLocaleString()} / {candidateGoalTarget.toLocaleString()} ({progressPercent}%)
                </span>
              </div>
              
              <div className="w-full bg-slate-200/80 rounded-full h-2.5 overflow-hidden">
                <div 
                  className="bg-gradient-to-r from-[#635ba9] to-[#8b5cf6] h-full rounded-full transition-all duration-500"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>

              <p className="text-[11px] text-slate-500">
                Only {(candidateGoalTarget - candidateGoalCurrent).toLocaleString()} more candidates needed to activate public job posting.
              </p>
            </div>
          </div>

          {/* Action / Notification Opt-in */}
          <div className="shrink-0 w-full lg:w-auto">
            {isNotified ? (
              <div className="px-5 py-3 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold flex items-center gap-2 shadow-xs">
                <Check className="w-4 h-4 text-emerald-600 stroke-3" />
                <span>You're on the priority employer list!</span>
              </div>
            ) : (
              <button
                onClick={handleNotifyMe}
                className="w-full lg:w-auto px-6 py-3.5 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-md transition-all active:scale-98"
              >
                <Bell className="w-4 h-4 text-amber-400" />
                <span>Notify Me When Live</span>
              </button>
            )}
          </div>

        </div>
      </div>

      {/* ===================================================================== */}
      {/* QUICK STATUS BAR / ACCELERATOR LINKS */}
      {/* ===================================================================== */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
        
        {/* Score Checker Link */}
        <div 
          onClick={onNavigateToScoreChecker}
          className="p-4 rounded-2xl bg-white border border-slate-200 hover:border-[#635ba9] transition-all cursor-pointer flex items-center justify-between shadow-2xs group"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-purple-50 text-[#635ba9] flex items-center justify-center">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-bold text-slate-900 group-hover:text-[#635ba9] transition-colors">
                Resume ATS Checker
              </p>
              <p className="text-[10px] text-slate-500">Test against 100-pt ATS filter</p>
            </div>
          </div>
          <ChevronRight className="w-4 h-4 text-slate-400 group-hover:translate-x-0.5 transition-transform" />
        </div>

        {/* Profile Manager Link */}
        <div 
          onClick={onNavigateToProfile}
          className="p-4 rounded-2xl bg-white border border-slate-200 hover:border-indigo-600 transition-all cursor-pointer flex items-center justify-between shadow-2xs group"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
              <Users className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">
                Candidate Profile
              </p>
              <p className="text-[10px] text-slate-500">Update skills, experience & role</p>
            </div>
          </div>
          <ChevronRight className="w-4 h-4 text-slate-400 group-hover:translate-x-0.5 transition-transform" />
        </div>

        {/* Saved Jobs Link */}
        <div 
          onClick={onNavigateToSaved}
          className="p-4 rounded-2xl bg-white border border-slate-200 hover:border-emerald-600 transition-all cursor-pointer flex items-center justify-between shadow-2xs group"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <Briefcase className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-bold text-slate-900 group-hover:text-emerald-600 transition-colors">
                Saved Applications
              </p>
              <p className="text-[10px] text-slate-500">Track and review submissions</p>
            </div>
          </div>
          <ChevronRight className="w-4 h-4 text-slate-400 group-hover:translate-x-0.5 transition-transform" />
        </div>

      </div>

    </div>
  );
}
