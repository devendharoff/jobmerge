import React, { useState, useMemo } from 'react';
import { 
  Sparkles, Zap, Compass, Briefcase, ArrowRight, CheckCircle2, 
  Lock, Bell, ShieldCheck, Users, Layers, TrendingUp, Check, 
  ExternalLink, Bot, ChevronRight, FileText, Sliders, Palette, Eye
} from 'lucide-react';
import { UserProfile, JobApplication } from '../../types';
import AutoApplyTemplateSelectorModal from './AutoApplyTemplateSelectorModal';
import { 
  ATS_CORE_SIX_TEMPLATES, 
  getStoredAutoApplyPreference, 
  AutoApplyStylePreference 
} from '../../data/atsCoreTemplates';

interface UnifiedDashboardHubProps {
  userProfile: UserProfile;
  applications?: JobApplication[];
  onNavigateToResumeStudio: () => void;
  onNavigateToAutoApply: () => void;
  onNavigateToRoadmap: () => void;
  onNavigateToPortfolios?: () => void;
  onNavigateToProfile?: () => void;
  onNavigateToSaved?: () => void;
  onNavigateToScoreChecker?: () => void;
  onNavigateToApplications?: () => void;
}

export default function UnifiedDashboardHub({
  userProfile,
  applications = [],
  onNavigateToResumeStudio,
  onNavigateToAutoApply,
  onNavigateToRoadmap,
  onNavigateToPortfolios,
  onNavigateToProfile,
  onNavigateToSaved,
  onNavigateToScoreChecker,
  onNavigateToApplications
}: UnifiedDashboardHubProps) {
  const [isNotified, setIsNotified] = useState(false);
  const [isTemplateModalOpen, setIsTemplateModalOpen] = useState(false);
  const [autoApplyPref, setAutoApplyPref] = useState<AutoApplyStylePreference>(getStoredAutoApplyPreference);

  // Retrieve candidate's active master resume if available in local storage
  const candidateMasterData = useMemo(() => {
    try {
      const raw = localStorage.getItem('jobmerge_goresume_resumes_v3');
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) {
          const master = parsed.find((r: any) => r.isMaster) || parsed[0];
          return master.data;
        }
      }
    } catch (e) {}
    return undefined;
  }, []);

  const activeAtsTemplate = ATS_CORE_SIX_TEMPLATES.find(t => t.id === autoApplyPref.templateId) || ATS_CORE_SIX_TEMPLATES[0];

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
        <div className="absolute -top-24 -right-24 w-80 h-80 rounded-full bg-indigo-500/15 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-80 h-80 rounded-full bg-indigo-500/15 blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-3xl space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md text-indigo-200 text-xs font-bold uppercase tracking-wider border border-white/10">
            <Sparkles className="w-3.5 h-3.5 text-indigo-300" />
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
              <span className="w-2 h-2 rounded-full bg-indigo-400" />
              20+ Tech Roadmaps
            </span>
          </div>
        </div>

      </div>

      {/* ===================================================================== */}
      {/* AUTO-APPLY RESUME SIGNATURE (CORE 6 ATS PACK) */}
      {/* ===================================================================== */}
      <div className="bg-white rounded-3xl border-2 border-indigo-200/90 shadow-md p-6 sm:p-7 relative overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-indigo-600 via-indigo-700 to-indigo-800" />

        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="flex items-start sm:items-center gap-4">
            {/* Template Thumbnail with Badge */}
            <div className="relative w-16 h-20 sm:w-20 sm:h-24 rounded-xl overflow-hidden bg-slate-100 border border-slate-200 shrink-0 shadow-xs">
              <img 
                src={activeAtsTemplate.thumbnail} 
                alt={activeAtsTemplate.name}
                className="w-full h-full object-cover object-top"
              />
              <span className="absolute bottom-1 right-1 w-3.5 h-3.5 rounded-full border border-white shadow-xs" style={{ backgroundColor: autoApplyPref.color }} />
            </div>

            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-emerald-100 text-emerald-800 flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>100% ATS Guaranteed</span>
                </span>
                <span className="px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider bg-indigo-50 text-indigo-700">
                  Auto-Apply Signature Style
                </span>
              </div>

              <h3 className="text-base sm:text-lg font-black text-slate-900 tracking-tight flex items-center gap-2">
                <span>Active Template: {activeAtsTemplate.name}</span>
                <span className="text-xs font-bold text-slate-400 font-normal">({activeAtsTemplate.tagline})</span>
              </h3>

              <p className="text-xs text-slate-600 max-w-2xl leading-relaxed">
                Every application submitted by JobMerge will automatically adopt this single-column ATS layout. The auto-apply engine dynamically tailors keywords, reorders verified skills, and sharpens bullet points for each specific job description without touching your master resume.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap sm:flex-nowrap items-center gap-3 w-full lg:w-auto shrink-0 pt-2 lg:pt-0 border-t lg:border-t-0 border-slate-100">
            <button
              onClick={() => setIsTemplateModalOpen(true)}
              className="w-full sm:w-auto px-4 py-2.5 rounded-xl border border-slate-200 hover:border-indigo-600 bg-slate-50 hover:bg-indigo-50/50 text-slate-800 font-bold text-xs flex items-center justify-center gap-2 transition-all shadow-2xs"
            >
              <Palette className="w-4 h-4 text-indigo-600" />
              <span>Change ATS Style (6 Core)</span>
            </button>
            <button
              onClick={() => setIsTemplateModalOpen(true)}
              className="w-full sm:w-auto px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs flex items-center justify-center gap-2 transition-all shadow-md active:scale-98"
            >
              <Eye className="w-4 h-4" />
              <span>Preview Live</span>
            </button>
          </div>
        </div>
      </div>

      {/* ===================================================================== */}
      {/* 3 PRIMARY ACTION CARDS (Resume, Auto-Apply, Roadmap) */}
      {/* ===================================================================== */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Layers className="w-5 h-5 text-indigo-600" />
            <h2 className="text-lg sm:text-xl font-black text-slate-900 tracking-tight">
              Core Capabilities
            </h2>
          </div>
          <span className="text-xs text-slate-500 font-medium">Select a feature to get started</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
          
          {/* CARD 1: CREATE YOUR RESUME */}
          <div 
            onClick={onNavigateToResumeStudio}
            className="group bg-white rounded-3xl border-2 border-slate-200/90 hover:border-indigo-600 p-6 sm:p-7 shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between cursor-pointer relative overflow-hidden transform hover:-translate-y-1"
          >
            {/* Top Accent Gradient Bar */}
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-indigo-600 via-indigo-700 to-indigo-800" />

            <div>
              <div className="flex items-center justify-between mb-5">
                <div className="w-14 h-14 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center group-hover:scale-110 group-hover:bg-indigo-600 group-hover:text-white transition-all duration-300 shadow-xs">
                  <Sparkles className="w-7 h-7" />
                </div>
                <span className="px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-wider bg-indigo-100 text-indigo-800">
                  99 Templates
                </span>
              </div>

              <h3 className="text-xl font-black text-slate-900 tracking-tight group-hover:text-indigo-600 transition-colors">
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
                className="w-full py-3 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-md group-hover:shadow-lg transition-all active:scale-98"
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

          {/* CARD 4: PORTFOLIO PROMPTS */}
          <div 
            onClick={onNavigateToPortfolios}
            className="group bg-white rounded-3xl border-2 border-slate-200/90 hover:border-violet-600 p-6 sm:p-7 shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between cursor-pointer relative overflow-hidden transform hover:-translate-y-1"
          >
            {/* Top Accent Gradient Bar */}
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-violet-600 via-purple-600 to-indigo-600" />

            <div>
              <div className="flex items-center justify-between mb-5">
                <div className="w-14 h-14 rounded-2xl bg-violet-50 text-violet-600 flex items-center justify-center group-hover:scale-110 group-hover:bg-violet-600 group-hover:text-white transition-all duration-300 shadow-xs">
                  <Sparkles className="w-7 h-7" />
                </div>
                <span className="px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-wider bg-violet-100 text-violet-800">
                  22 Templates
                </span>
              </div>

              <h3 className="text-xl font-black text-slate-900 tracking-tight group-hover:text-violet-600 transition-colors">
                Portfolio Prompts
              </h3>
              <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                Browse 22 interactive portfolio websites. Copy production prompts ready for Cursor, Bolt.new, v0 & Claude.
              </p>

              {/* Feature Highlights */}
              <div className="mt-5 space-y-2 text-xs text-slate-600 font-medium">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span>22 Handcrafted creator & engineer designs</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span>Interactive desktop, tablet & mobile previews</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span>1-Click production prompts for AI coding</span>
                </div>
              </div>
            </div>

            <div className="pt-6 mt-6 border-t border-slate-100">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onNavigateToPortfolios?.();
                }}
                className="w-full py-3 px-4 rounded-xl bg-violet-600 hover:bg-violet-700 text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-md group-hover:shadow-lg transition-all active:scale-98"
              >
                <span>Browse Portfolios</span>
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
              We are building a direct hiring portal for employers to post openings and source verified candidates with zero recruiter spam. Join the priority waitlist to get notified when public hiring opens.
            </p>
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
      {/* RECENT APPLIED APPLICATIONS (SYNCED FROM CHROME EXTENSION & SUPABASE) */}
      {/* ===================================================================== */}
      <div className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-100">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600">
              <Briefcase className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base font-black text-slate-900 tracking-tight font-display">Applied Applications</h3>
                <span className="px-2.5 py-0.5 rounded-full text-xs font-black bg-indigo-100 text-indigo-700">
                  {applications.length} Synced
                </span>
              </div>
              <p className="text-xs text-slate-500 font-medium">
                Live applications submitted across LinkedIn, Indeed, Naukri & Unstop via JobMerge
              </p>
            </div>
          </div>
          {onNavigateToApplications && (
            <button
              onClick={onNavigateToApplications}
              className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 self-start sm:self-auto cursor-pointer shadow-xs active:scale-98"
            >
              <span>View Full Tracker</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {applications.length === 0 ? (
          <div className="py-8 text-center flex flex-col items-center justify-center space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-center text-slate-400">
              <Bot className="w-6 h-6" />
            </div>
            <div className="space-y-1 max-w-sm">
              <p className="text-sm font-bold text-slate-800">No applications recorded yet</p>
              <p className="text-xs text-slate-500">
                Launch the Auto-Apply bot or use the JobMerge Chrome Extension on any supported job portal to automatically submit and track applications here.
              </p>
            </div>
            <button
              onClick={onNavigateToAutoApply}
              className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 shadow-sm cursor-pointer"
            >
              <Zap className="w-3.5 h-3.5" />
              <span>Launch Auto-Apply</span>
            </button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="text-[11px] font-black uppercase tracking-wider text-slate-400 border-b border-slate-100">
                  <th className="pb-2.5 px-3">Role & Company</th>
                  <th className="pb-2.5 px-3">Platform</th>
                  <th className="pb-2.5 px-3">Date Applied</th>
                  <th className="pb-2.5 px-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50 text-xs">
                {applications.slice(0, 5).map((app, idx) => (
                  <tr key={app.id || idx} className="hover:bg-slate-50/70 transition-colors">
                    <td className="py-3 px-3">
                      <div className="font-bold text-slate-900">{app.jobTitle}</div>
                      <div className="text-[11px] text-slate-500">{app.company}</div>
                    </td>
                    <td className="py-3 px-3">
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md text-[11px] font-bold bg-slate-100 text-slate-700">
                        {app.platform || (app.notes?.includes('Indeed') ? 'Indeed' : app.notes?.includes('Naukri') ? 'Naukri' : app.notes?.includes('Unstop') ? 'Unstop' : 'LinkedIn')}
                      </span>
                    </td>
                    <td className="py-3 px-3 text-slate-500 font-medium">
                      {app.appliedDate || 'Recently'}
                    </td>
                    <td className="py-3 px-3">
                      <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-black ${
                        app.status === 'Interviewing' ? 'bg-amber-100 text-amber-800' :
                        app.status === 'Offered' ? 'bg-emerald-100 text-emerald-800' :
                        app.status === 'Rejected' ? 'bg-rose-100 text-rose-800' :
                        'bg-blue-100 text-blue-800'
                      }`}>
                        <span className="w-1.5 h-1.5 rounded-full bg-current"></span>
                        {app.status || 'Applied'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* ===================================================================== */}
      {/* QUICK STATUS BAR / ACCELERATOR LINKS */}
      {/* ===================================================================== */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
        
        {/* Score Checker Link */}
        <div 
          onClick={onNavigateToScoreChecker}
          className="p-4 rounded-2xl bg-white border border-slate-200 hover:border-indigo-600 transition-all cursor-pointer flex items-center justify-between shadow-2xs group"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">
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

        {/* Applications Tracker Link */}
        <div 
          onClick={onNavigateToApplications || onNavigateToSaved}
          className="p-4 rounded-2xl bg-white border border-slate-200 hover:border-emerald-600 transition-all cursor-pointer flex items-center justify-between shadow-2xs group"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <Briefcase className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-bold text-slate-900 group-hover:text-emerald-600 transition-colors">
                Applications Tracker
              </p>
              <p className="text-[10px] text-slate-500">{applications.length} submitted across portals</p>
            </div>
          </div>
          <ChevronRight className="w-4 h-4 text-slate-400 group-hover:translate-x-0.5 transition-transform" />
        </div>

      </div>

      {/* Auto-Apply 6 Core ATS Style Selector Modal */}
      <AutoApplyTemplateSelectorModal
        isOpen={isTemplateModalOpen}
        onClose={() => setIsTemplateModalOpen(false)}
        candidateResumeData={candidateMasterData}
        onSavedPreference={(newPref) => setAutoApplyPref(newPref)}
      />

    </div>
  );
}
