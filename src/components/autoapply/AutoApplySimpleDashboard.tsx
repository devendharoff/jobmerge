import React, { useState, useMemo } from 'react';
import { 
  Play, Pause, Square, Sparkles, Clock, MoreVertical, ChevronRight, 
  Send, Eye, FileText, Mail, Briefcase, MapPin, BarChart2, Layers, 
  Search, ArrowRight, CheckCircle2, Sliders, ExternalLink, RefreshCw,
  Activity, Inbox, ShieldCheck, Laptop
} from 'lucide-react';
import { 
  TargetPortal, PORTAL_CONFIGS, AutoApplyStats, 
  ActivityTimelineItem, ApplicationRecord, AutoApplyPersona 
} from './types';
import AutoApplyResumeCategoryManager from './AutoApplyResumeCategoryManager';
import { ATS_CORE_SIX_TEMPLATES, AtsCoreTemplateConfig } from '../../data/atsCoreTemplates';

interface AutoApplySimpleDashboardProps {
  isBotRunning: boolean;
  isPaused: boolean;
  engineState: string;
  targetPortal: TargetPortal;
  stats: AutoApplyStats;
  totalLimit: number;
  currentJob: { title?: string; company?: string; location?: string; id?: string; url?: string } | null;
  targetJobTitles: string[];
  targetLocations: string[];
  persona: AutoApplyPersona;
  liveFeed: ActivityTimelineItem[];
  recentApplications: ApplicationRecord[];
  isExtensionConnected: boolean;
  extensionVersion: string;
  botStartTime: string | null;
  onStart: () => void;
  onPause: () => void;
  onResume: () => void;
  onStop: () => void;
  onOpenConfigDrawer: () => void;
  onOpenScreeningModal?: () => void;
  onOpenExtensionHelp: () => void;
  onSelectApplication: (app: ApplicationRecord) => void;
  onUpdatePersona?: (updates: Partial<AutoApplyPersona>) => void;
  activeTemplate?: AtsCoreTemplateConfig;
  onOpenTemplateModal?: () => void;
}

export default function AutoApplySimpleDashboard({
  isBotRunning,
  isPaused,
  engineState,
  targetPortal,
  stats,
  totalLimit,
  currentJob,
  targetJobTitles,
  targetLocations,
  persona,
  liveFeed,
  recentApplications,
  isExtensionConnected,
  extensionVersion,
  botStartTime,
  onStart,
  onPause,
  onResume,
  onStop,
  onOpenConfigDrawer,
  onOpenScreeningModal = () => {},
  onOpenExtensionHelp,
  onSelectApplication,
  onUpdatePersona,
  activeTemplate = ATS_CORE_SIX_TEMPLATES[0],
  onOpenTemplateModal = () => {},
}: AutoApplySimpleDashboardProps) {
  const [historyFilter, setHistoryFilter] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [timeframe, setTimeframe] = useState<string>('Today');

  const portalConfig = PORTAL_CONFIGS[targetPortal] || PORTAL_CONFIGS.LinkedIn;

  // Real circular gauge calculations
  const effectiveApplied = stats.applied || 0;
  const progressPercent = Math.min(100, Math.round((effectiveApplied / (totalLimit || 30)) * 100));
  const circleRadius = 38;
  const circleCircumference = 2 * Math.PI * circleRadius;
  const strokeDashoffset = circleCircumference - (progressPercent / 100) * circleCircumference;

  // Real filtered applications
  const filteredApplications = useMemo(() => {
    return recentApplications.filter(app => {
      const matchesSearch = 
        app.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        app.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
        app.location.toLowerCase().includes(searchQuery.toLowerCase());

      if (!matchesSearch) return false;
      if (historyFilter === 'All') return true;
      if (historyFilter === 'Sent') return app.status === 'Applied';
      if (historyFilter === 'Viewed') return app.status === 'Viewed';
      if (historyFilter === 'In Review') return app.status === 'In Review';
      if (historyFilter === 'Interview') return app.status === 'Interview';
      if (historyFilter === 'Failed') return app.status === 'Failed';
      return true;
    });
  }, [recentApplications, historyFilter, searchQuery]);

  // Real metrics counts from user applications
  const counts = useMemo(() => {
    return {
      all: recentApplications.length,
      sent: recentApplications.filter(a => a.status === 'Applied').length,
      viewed: recentApplications.filter(a => a.status === 'Viewed').length,
      inReview: recentApplications.filter(a => a.status === 'In Review').length,
      interview: recentApplications.filter(a => a.status === 'Interview').length,
      failed: recentApplications.filter(a => a.status === 'Failed').length,
    };
  }, [recentApplications]);

  return (
    <div className="space-y-6 text-left animate-fade-in max-w-7xl mx-auto">
      
      {/* 1. HERO BANNER WITH STEPPER */}
      <section className="relative overflow-hidden rounded-2xl sm:rounded-3xl bg-gradient-to-r from-white via-indigo-50/20 to-purple-50/30 border border-slate-200/90 p-4 sm:p-6 md:p-8 shadow-xs">
        
        {/* Subtle decorative portal logos */}
        <div className="absolute top-1/2 right-12 -translate-y-1/2 hidden lg:flex items-center gap-3 opacity-90 pointer-events-none">
          <div className="w-12 h-12 rounded-2xl bg-white shadow-md border border-slate-100 p-2 flex items-center justify-center transform -rotate-6">
            <img 
              src={PORTAL_CONFIGS.LinkedIn.logo} 
              alt="LinkedIn" 
              className="w-full h-full object-contain"
              onError={(e) => { (e.target as HTMLImageElement).src = PORTAL_CONFIGS.LinkedIn.fallbackLogo; }}
            />
          </div>
          <div className="w-14 h-14 rounded-2xl bg-white shadow-lg border border-slate-100 p-2.5 flex items-center justify-center transform translate-y-2 rotate-3">
            <img 
              src={PORTAL_CONFIGS.Indeed.logo} 
              alt="Indeed" 
              className="w-full h-full object-contain"
              onError={(e) => { (e.target as HTMLImageElement).src = PORTAL_CONFIGS.Indeed.fallbackLogo; }}
            />
          </div>
          <div className="w-11 h-11 rounded-2xl bg-white shadow-md border border-slate-100 p-2 flex items-center justify-center transform -translate-y-3 rotate-12">
            <img 
              src={PORTAL_CONFIGS.Glassdoor.logo} 
              alt="Glassdoor" 
              className="w-full h-full object-contain"
              onError={(e) => { (e.target as HTMLImageElement).src = PORTAL_CONFIGS.Glassdoor.fallbackLogo; }}
            />
          </div>
        </div>

        {/* Hero Title & Actions */}
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-4 sm:gap-6">
          <div className="space-y-1.5 max-w-2xl">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200">
                Auto Apply
              </span>
              <span className="text-slate-300">•</span>
              <div 
                onClick={onOpenExtensionHelp}
                className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] font-bold border transition-colors cursor-pointer ${
                  isExtensionConnected 
                    ? 'bg-emerald-50 text-emerald-700 border-emerald-200' 
                    : 'bg-amber-50 text-amber-800 border-amber-200 hover:bg-amber-100'
                }`}
              >
                <span className={`w-1.5 h-1.5 rounded-full ${isExtensionConnected ? 'bg-emerald-500 animate-pulse' : 'bg-amber-500'}`} />
                <span>{isExtensionConnected ? `Extension v${extensionVersion || '2.3'} Active` : 'Extension Disconnected'}</span>
              </div>
              <span className="text-slate-300">•</span>
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-slate-100 text-slate-700 border border-slate-200/80">
                <Laptop className="w-3 h-3 text-slate-500" />
                <span>Desktop Chrome Only</span>
              </span>
            </div>

            <h1 className="text-xl sm:text-2xl md:text-3xl font-black text-slate-900 tracking-tight font-display leading-tight">
              Automate your <span className="text-indigo-600">job applications.</span>
            </h1>
            <p className="text-xs sm:text-sm font-medium text-slate-500 leading-relaxed">
              Set your preferences, run automation, and track your progress — all in one place.
            </p>

            {/* Mobile Notice Pill: Auto-apply is available on desktop only */}
            <div className="lg:hidden mt-2 flex items-start gap-2 p-2.5 rounded-xl bg-amber-50/90 border border-amber-200/80 text-amber-900 text-xs font-semibold">
              <Laptop className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
              <span className="leading-snug">
                <strong>Desktop Only:</strong> Chrome auto-apply requires the JobMerge Chrome Extension on desktop. Configure screening answers here and start applying on your computer.
              </span>
            </div>
          </div>

          <div className="w-full lg:w-auto flex flex-col sm:flex-row items-stretch sm:items-center gap-2 sm:gap-2.5 shrink-0 pt-2 lg:pt-0">
            {!isBotRunning ? (
              <>
                <button
                  onClick={onStart}
                  className="w-full sm:w-auto h-11 sm:h-12 px-6 rounded-xl sm:rounded-2xl bg-indigo-600 hover:bg-indigo-700 active:scale-[0.98] text-white font-extrabold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-md shadow-indigo-600/20 transition-all cursor-pointer order-1 sm:order-3"
                >
                  <Play className="w-4 h-4 fill-white shrink-0" />
                  <span>Start Automation</span>
                </button>

                <div className="grid grid-cols-2 gap-2 w-full sm:w-auto order-2 sm:order-1">
                  <button
                    onClick={onOpenScreeningModal}
                    className="h-10 sm:h-12 px-3 sm:px-4 rounded-xl sm:rounded-2xl bg-white hover:bg-slate-50 text-slate-700 font-bold text-xs sm:text-sm border border-slate-200 shadow-2xs transition-all cursor-pointer flex items-center justify-center gap-1.5"
                  >
                    <ShieldCheck className="w-3.5 h-3.5 text-indigo-600 shrink-0" />
                    <span className="truncate">Screening</span>
                  </button>
                  <button
                    onClick={onOpenConfigDrawer}
                    className="h-10 sm:h-12 px-3 sm:px-4 rounded-xl sm:rounded-2xl bg-white hover:bg-slate-50 text-slate-700 font-bold text-xs sm:text-sm border border-slate-200 shadow-2xs transition-all cursor-pointer flex items-center justify-center gap-1.5"
                  >
                    <Sliders className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                    <span className="truncate">Configure</span>
                  </button>
                </div>
              </>
            ) : (
              <div className="grid grid-cols-2 gap-2 w-full sm:w-auto">
                {isPaused ? (
                  <button
                    onClick={onResume}
                    className="h-11 sm:h-12 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-black text-xs sm:text-sm flex items-center justify-center gap-1.5 shadow-sm active:scale-95 transition-all cursor-pointer"
                  >
                    <Play className="w-3.5 h-3.5 fill-white" />
                    <span>Resume</span>
                  </button>
                ) : (
                  <button
                    onClick={onPause}
                    className="h-11 sm:h-12 px-4 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-black text-xs sm:text-sm flex items-center justify-center gap-1.5 shadow-sm active:scale-95 transition-all cursor-pointer"
                  >
                    <Pause className="w-3.5 h-3.5 fill-white" />
                    <span>Pause</span>
                  </button>
                )}
                <button
                  onClick={onStop}
                  className="h-11 sm:h-12 px-4 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-black text-xs sm:text-sm flex items-center justify-center gap-1.5 shadow-sm active:scale-95 transition-all cursor-pointer"
                >
                  <Square className="w-3.5 h-3.5 fill-white" />
                  <span>Stop</span>
                </button>
              </div>
            )}
          </div>
        </div>

        {/* 4 Steps Stepper Row (Desktop) */}
        <div className="mt-8 pt-6 border-t border-slate-200/60 hidden md:grid grid-cols-4 gap-4">
          <div onClick={onOpenConfigDrawer} className="flex items-start gap-3 cursor-pointer group">
            <div className="w-7 h-7 rounded-full bg-indigo-600 text-white font-black text-xs flex items-center justify-center shrink-0 shadow-xs group-hover:scale-105 transition-transform">
              1
            </div>
            <div>
              <p className="text-xs font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">Set Preferences</p>
              <p className="text-[11px] text-slate-400 font-medium">Choose roles, locations, filters</p>
            </div>
          </div>

          <div onClick={onOpenTemplateModal} className="flex items-start gap-3 cursor-pointer group">
            <div className="w-7 h-7 rounded-full bg-slate-100 text-slate-700 font-bold text-xs flex items-center justify-center shrink-0 border border-slate-200 group-hover:border-indigo-400 transition-colors">
              2
            </div>
            <div>
              <p className="text-xs font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">Select Resume</p>
              <p className="text-[11px] text-slate-400 font-medium">Pick or customize ATS style</p>
            </div>
          </div>

          <div onClick={onOpenScreeningModal} className="flex items-start gap-3 cursor-pointer group">
            <div className="w-7 h-7 rounded-full bg-slate-100 text-slate-700 font-bold text-xs flex items-center justify-center shrink-0 border border-slate-200 group-hover:border-indigo-400 transition-colors">
              3
            </div>
            <div>
              <p className="text-xs font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">Screening Questions</p>
              <p className="text-[11px] text-slate-400 font-medium">{persona.screeningCompleted ? '100% completed' : 'Answers & eligibility'}</p>
            </div>
          </div>

          <div onClick={onStart} className="flex items-start gap-3 cursor-pointer group">
            <div className={`w-7 h-7 rounded-full font-bold text-xs flex items-center justify-center shrink-0 transition-all ${
              isBotRunning 
                ? 'bg-emerald-500 text-white shadow-xs' 
                : 'bg-slate-100 text-slate-700 border border-slate-200 group-hover:border-indigo-400'
            }`}>
              4
            </div>
            <div>
              <p className="text-xs font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">Review & Launch</p>
              <p className="text-[11px] text-slate-400 font-medium">Pre-flight check & start</p>
            </div>
          </div>
        </div>

        {/* 4 Steps Mobile App Strip */}
        <div className="mt-4 pt-3.5 border-t border-slate-200/60 md:hidden grid grid-cols-4 gap-1.5 select-none">
          {[
            { step: 1, label: 'Target', action: onOpenConfigDrawer },
            { step: 2, label: 'Resume', action: onOpenTemplateModal },
            { step: 3, label: 'Screening', action: onOpenScreeningModal },
            { step: 4, label: 'Launch', action: onStart },
          ].map((s) => (
            <button
              key={s.step}
              onClick={s.action}
              className="p-2 rounded-xl bg-white/80 border border-slate-200/90 flex flex-col items-center justify-center text-center cursor-pointer active:scale-95 transition-all shadow-2xs"
            >
              <div className="w-5 h-5 rounded-full bg-indigo-50 text-indigo-700 font-black text-[10px] flex items-center justify-center mb-0.5">
                {s.step}
              </div>
              <span className="text-[10px] font-bold text-slate-800 truncate w-full">{s.label}</span>
            </button>
          ))}
        </div>

      </section>

      {/* 2. DEDICATED CATEGORY & RESUME MANAGER (Category 1: One Resume vs Category 2: Tailor Per JD) */}
      <AutoApplyResumeCategoryManager
        persona={persona}
        onUpdatePersona={onUpdatePersona || (() => {})}
        activeTemplate={activeTemplate}
        onOpenTemplateModal={onOpenTemplateModal}
        isBotRunning={isBotRunning}
        isPaused={isPaused}
        targetPortal={targetPortal}
        totalLimit={totalLimit}
        onStartAutomation={onStart}
        onPauseAutomation={onPause}
        onResumeAutomation={onResume}
        onStopAutomation={onStop}
        onOpenFullConfig={onOpenConfigDrawer}
      />

      {/* 3. THREE-COLUMN COMMAND ROW */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* CARD 1: Automation Status */}
        <div className="lg:col-span-5 bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-6 border border-slate-200/80 shadow-xs flex flex-col justify-between space-y-4 sm:space-y-5">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-sm sm:text-base font-black text-slate-900 tracking-tight font-display">Automation Status</h2>
              <div className="flex items-center gap-2">
                <span className={`px-2 sm:px-2.5 py-0.5 rounded-full text-[11px] sm:text-xs font-black flex items-center gap-1.5 ${
                  isBotRunning 
                    ? (isPaused ? 'bg-amber-50 text-amber-800 border border-amber-200' : 'bg-emerald-50 text-emerald-700 border border-emerald-200')
                    : 'bg-slate-100 text-slate-600 border border-slate-200'
                }`}>
                  <span className={`w-1.5 sm:w-2 h-1.5 sm:h-2 rounded-full ${
                    isBotRunning 
                      ? (isPaused ? 'bg-amber-500' : 'bg-emerald-500 animate-pulse') 
                      : 'bg-slate-400'
                  }`} />
                  <span>{isBotRunning ? (isPaused ? 'Paused' : 'Running') : 'Idle'}</span>
                </span>
                <span className="text-[10px] sm:text-[11px] font-bold text-slate-400 flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  <span>{isBotRunning ? (botStartTime ? `Started ${botStartTime}` : 'Running') : 'Ready'}</span>
                </span>
              </div>
            </div>

            {/* Gauge + Active Subtitle Row */}
            <div className="flex items-center gap-4 sm:gap-5 pt-1">
              <div className="relative w-20 h-20 sm:w-24 sm:h-24 shrink-0 flex items-center justify-center">
                <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                  <circle
                    cx="50"
                    cy="50"
                    r={circleRadius}
                    stroke="#f1f5f9"
                    strokeWidth="8"
                    fill="transparent"
                  />
                  <circle
                    cx="50"
                    cy="50"
                    r={circleRadius}
                    stroke="#6366f1"
                    strokeWidth="8"
                    strokeDasharray={circleCircumference}
                    strokeDashoffset={strokeDashoffset}
                    strokeLinecap="round"
                    fill="transparent"
                    className="transition-all duration-700 ease-out"
                  />
                </svg>

                <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                  <span className="text-base sm:text-lg font-black text-slate-900 tracking-tight leading-none font-display">
                    {effectiveApplied}
                  </span>
                  <span className="text-[9px] sm:text-[10px] font-bold text-slate-400 mt-0.5">
                    / {totalLimit}
                  </span>
                  <span className="text-[7px] sm:text-[8px] font-black uppercase text-indigo-600 tracking-wider">
                    applications
                  </span>
                </div>
              </div>

              <div className="space-y-1 min-w-0 flex-1">
                <p className="text-xs sm:text-sm font-extrabold text-slate-900 leading-snug">
                  {isBotRunning 
                    ? (isPaused ? 'Engine is paused.' : 'Applying to relevant jobs...') 
                    : 'Standing by for automation run.'}
                </p>
                <p className="text-[11px] sm:text-xs text-slate-500 font-medium leading-relaxed line-clamp-2">
                  {isBotRunning
                    ? `Scanning and submitting applications on ${targetPortal}`
                    : `Configured to apply up to ${totalLimit} roles on ${targetPortal}.`}
                </p>
              </div>
            </div>

            {/* Currently Processing Job Spotlight Card */}
            <div 
              onClick={onOpenConfigDrawer}
              className="p-3 sm:p-3.5 rounded-xl sm:rounded-2xl bg-slate-50 hover:bg-indigo-50/50 border border-slate-200/80 transition-all cursor-pointer flex items-center justify-between gap-3 group"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-9 sm:w-10 h-9 sm:h-10 rounded-xl bg-white border border-slate-200 p-2 shrink-0 shadow-2xs flex items-center justify-center">
                  <img 
                    src={portalConfig.logo} 
                    alt={targetPortal}
                    className="w-full h-full object-contain"
                    onError={(e) => { (e.target as HTMLImageElement).src = portalConfig.fallbackLogo; }}
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-[9px] sm:text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">
                    {isBotRunning && currentJob?.title ? 'Currently on' : 'Configured Target'}
                  </p>
                  <p className="text-xs font-black text-slate-900 truncate">
                    {currentJob?.title || targetJobTitles[0] || 'Software Engineer'}
                  </p>
                  <p className="text-[10px] sm:text-[11px] font-medium text-slate-500 truncate">
                    {currentJob?.company ? `${currentJob.company} • ${currentJob.location || targetLocations[0] || 'Remote'}` : `Targeting ${targetLocations.join(', ') || 'Remote'} on ${targetPortal}`}
                  </p>
                </div>
              </div>

              <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-indigo-600 group-hover:translate-x-0.5 transition-all shrink-0" />
            </div>
          </div>

          {/* Action Buttons Row */}
          <div className="grid grid-cols-3 gap-2 pt-2 border-t border-slate-100">
            {isBotRunning ? (
              isPaused ? (
                <button
                  onClick={onResume}
                  className="py-2.5 px-2 sm:px-3 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-800 text-xs font-extrabold flex items-center justify-center gap-1.5 transition-colors cursor-pointer border border-emerald-200 min-w-0"
                >
                  <Play className="w-3.5 h-3.5 fill-emerald-700 shrink-0" />
                  <span className="truncate">Resume</span>
                </button>
              ) : (
                <button
                  onClick={onPause}
                  className="py-2.5 px-2 sm:px-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-extrabold flex items-center justify-center gap-1.5 transition-colors cursor-pointer border border-slate-200 min-w-0"
                >
                  <Pause className="w-3.5 h-3.5 fill-slate-600 shrink-0" />
                  <span className="truncate">Pause</span>
                </button>
              )
            ) : (
              <button
                onClick={onStart}
                className="py-2.5 px-2 sm:px-3 rounded-xl bg-indigo-50 hover:bg-indigo-100 text-indigo-700 text-xs font-extrabold flex items-center justify-center gap-1.5 transition-colors cursor-pointer border border-indigo-200 min-w-0"
              >
                <Play className="w-3.5 h-3.5 fill-indigo-600 shrink-0" />
                <span className="truncate">Start</span>
              </button>
            )}

            <button
              onClick={onStop}
              disabled={!isBotRunning}
              className={`py-2.5 px-2 sm:px-3 rounded-xl text-xs font-extrabold flex items-center justify-center gap-1.5 transition-colors border min-w-0 ${
                isBotRunning 
                  ? 'bg-rose-50 hover:bg-rose-100 text-rose-700 border-rose-200 cursor-pointer' 
                  : 'bg-slate-50 text-slate-300 border-slate-100 cursor-not-allowed'
              }`}
            >
              <Square className="w-3.5 h-3.5 shrink-0" />
              <span className="truncate">Stop</span>
            </button>

            <button
              onClick={onOpenConfigDrawer}
              className="py-2.5 px-2 sm:px-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-black flex items-center justify-center gap-1.5 shadow-sm shadow-indigo-600/20 active:scale-95 transition-all cursor-pointer min-w-0"
            >
              <Sliders className="w-3.5 h-3.5 shrink-0" />
              <span className="truncate">Configure</span>
            </button>
          </div>
        </div>

        {/* CARD 2: Today's Progress */}
        <div className="lg:col-span-3 bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-6 border border-slate-200/80 shadow-xs flex flex-col justify-between space-y-4">
          <div>
            <div className="flex items-center justify-between mb-3 sm:mb-4">
              <h2 className="text-sm sm:text-base font-black text-slate-900 tracking-tight font-display">Today's Progress</h2>
              <select
                value={timeframe}
                onChange={(e) => setTimeframe(e.target.value)}
                className="text-[11px] font-bold text-slate-600 bg-slate-50 border border-slate-200 rounded-lg px-2 py-1 focus:outline-none cursor-pointer"
              >
                <option value="Today">Today</option>
                <option value="All time">All time</option>
              </select>
            </div>

            {/* 4 Real Metric Boxes */}
            <div className="grid grid-cols-2 gap-2 sm:gap-2.5">
              <div className="p-2.5 sm:p-3 bg-indigo-50/50 rounded-xl sm:rounded-2xl border border-indigo-100/70 space-y-1">
                <div className="flex items-center gap-2">
                  <div className="w-5 sm:w-6 h-5 sm:h-6 rounded-lg bg-indigo-100 text-indigo-600 flex items-center justify-center">
                    <Send className="w-3 h-3" />
                  </div>
                  <span className="text-lg sm:text-xl font-black text-slate-900 font-display">{effectiveApplied}</span>
                </div>
                <p className="text-[10px] sm:text-[11px] font-bold text-slate-500 truncate">Sent</p>
              </div>

              <div className="p-2.5 sm:p-3 bg-blue-50/50 rounded-xl sm:rounded-2xl border border-blue-100/70 space-y-1">
                <div className="flex items-center gap-2">
                  <div className="w-5 sm:w-6 h-5 sm:h-6 rounded-lg bg-blue-100 text-blue-600 flex items-center justify-center">
                    <Eye className="w-3 h-3" />
                  </div>
                  <span className="text-lg sm:text-xl font-black text-slate-900 font-display">{counts.viewed}</span>
                </div>
                <p className="text-[10px] sm:text-[11px] font-bold text-slate-500 truncate">Viewed</p>
              </div>

              <div className="p-2.5 sm:p-3 bg-amber-50/50 rounded-xl sm:rounded-2xl border border-amber-100/70 space-y-1">
                <div className="flex items-center gap-2">
                  <div className="w-5 sm:w-6 h-5 sm:h-6 rounded-lg bg-amber-100 text-amber-600 flex items-center justify-center">
                    <FileText className="w-3 h-3" />
                  </div>
                  <span className="text-lg sm:text-xl font-black text-slate-900 font-display">{counts.inReview}</span>
                </div>
                <p className="text-[10px] sm:text-[11px] font-bold text-slate-500 truncate">In Review</p>
              </div>

              <div className="p-2.5 sm:p-3 bg-emerald-50/50 rounded-xl sm:rounded-2xl border border-emerald-100/70 space-y-1">
                <div className="flex items-center gap-2">
                  <div className="w-5 sm:w-6 h-5 sm:h-6 rounded-lg bg-emerald-100 text-emerald-600 flex items-center justify-center">
                    <Mail className="w-3 h-3" />
                  </div>
                  <span className="text-lg sm:text-xl font-black text-slate-900 font-display">{counts.interview}</span>
                </div>
                <p className="text-[10px] sm:text-[11px] font-bold text-slate-500 truncate">Response</p>
              </div>
            </div>
          </div>

          {/* Activity Status Bar */}
          <div className="pt-2 border-t border-slate-100">
            {effectiveApplied > 0 ? (
              <div className="flex items-center justify-between text-[11px] text-slate-500 font-medium">
                <span>Active session</span>
                <span className="font-bold text-indigo-600">{effectiveApplied} submitted</span>
              </div>
            ) : (
              <p className="text-[11px] text-slate-400 font-medium text-center py-1">
                No applications sent today yet.
              </p>
            )}
          </div>
        </div>

        {/* CARD 3: Live Activity */}
        <div className="lg:col-span-4 bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-6 border border-slate-200/80 shadow-xs flex flex-col justify-between space-y-4">
          <div>
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-sm sm:text-base font-black text-slate-900 tracking-tight font-display">Live Activity</h2>
              <span className="text-xs font-extrabold text-indigo-600">
                Real-Time Feed
              </span>
            </div>

            {liveFeed.length === 0 ? (
              <div className="py-6 sm:py-8 text-center space-y-2">
                <div className="w-9 h-9 rounded-2xl bg-slate-50 border border-slate-200 text-slate-400 mx-auto flex items-center justify-center">
                  <Activity className="w-4 h-4 text-slate-400" />
                </div>
                <p className="text-xs font-bold text-slate-700">No activity recorded yet</p>
                <p className="text-[11px] text-slate-400 font-medium max-w-xs mx-auto">
                  Browser steps and application logs will stream here during automation.
                </p>
              </div>
            ) : (
              <div className="space-y-2.5">
                {liveFeed.slice(0, 5).map((item, idx) => (
                  <div key={item.id || idx} className="flex items-center justify-between gap-2 text-xs">
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="text-[10px] font-bold text-slate-400 shrink-0 w-12 sm:w-14">
                        {item.timeString}
                      </span>

                      <div className="w-5 sm:w-6 h-5 sm:h-6 rounded-lg bg-slate-100 p-1 shrink-0 flex items-center justify-center">
                        <img 
                          src={PORTAL_CONFIGS[item.portal]?.logo || PORTAL_CONFIGS.LinkedIn.logo}
                          alt={item.company}
                          className="w-full h-full object-contain"
                          onError={(e) => { (e.target as HTMLImageElement).src = PORTAL_CONFIGS.LinkedIn.fallbackLogo; }}
                        />
                      </div>

                      <div className="min-w-0">
                        <p className="font-bold text-slate-800 text-[11px] truncate">
                          {item.action}
                        </p>
                        <p className="text-[10px] text-slate-400 font-medium truncate">
                          {item.role} at {item.company}
                        </p>
                      </div>
                    </div>

                    <span className={`px-2 py-0.5 rounded-full text-[9px] font-extrabold uppercase shrink-0 ${
                      item.status === 'Success'
                        ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                        : item.status === 'Processing'
                        ? 'bg-indigo-50 text-indigo-700 border border-indigo-200'
                        : 'bg-amber-50 text-amber-700 border border-amber-200'
                    }`}>
                      {item.status}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="pt-2 border-t border-slate-100 text-center">
            <p className="text-[10px] font-medium text-slate-400">
              {isBotRunning ? 'Live connection active' : 'Standing by for automation'}
            </p>
          </div>
        </div>

      </div>

      {/* 3. CURRENT CONFIGURATION SUMMARY BAR */}
      <div className="bg-white rounded-3xl p-5 border border-slate-200/80 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <h3 className="text-sm font-black text-slate-900 tracking-tight font-display">Current Configuration</h3>
          <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-[10px] font-black flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
            Active
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs flex-1 max-w-4xl">
          {/* Target Roles */}
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0">
              <Briefcase className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <p className="text-[10px] font-bold text-slate-400">Target Roles</p>
              <p className="text-xs font-black text-slate-900 truncate">
                {targetJobTitles.slice(0, 2).join(', ')} {targetJobTitles.length > 2 && `+ ${targetJobTitles.length - 2} more`}
              </p>
            </div>
          </div>

          {/* Location */}
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
              <MapPin className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <p className="text-[10px] font-bold text-slate-400">Location</p>
              <p className="text-xs font-black text-slate-900 truncate">
                {targetLocations.slice(0, 2).join(', ')} {targetLocations.length > 2 && `+ ${targetLocations.length - 2} more`}
              </p>
            </div>
          </div>

          {/* Experience Level */}
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center shrink-0">
              <BarChart2 className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <p className="text-[10px] font-bold text-slate-400">Experience Level</p>
              <p className="text-xs font-black text-slate-900 truncate capitalize">
                {persona.candidateType === 'student_intern' 
                  ? 'Student / Intern' 
                  : persona.candidateType === 'fresher' 
                  ? 'Fresher, 0–1 yrs' 
                  : `${persona.experienceYears || '3'} yrs exp`}
              </p>
            </div>
          </div>

          {/* Platform */}
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0">
              <Layers className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <p className="text-[10px] font-bold text-slate-400">Platforms</p>
              <div className="flex items-center gap-1.5 mt-0.5">
                <img 
                  src={portalConfig.logo} 
                  alt={portalConfig.name} 
                  className="w-4 h-4 object-contain"
                  onError={(e) => { (e.target as HTMLImageElement).src = portalConfig.fallbackLogo; }}
                />
                <span className="text-xs font-black text-slate-900">{portalConfig.name}</span>
              </div>
            </div>
          </div>
        </div>

        <button
          onClick={onOpenConfigDrawer}
          className="px-4 py-2 rounded-xl bg-slate-50 hover:bg-slate-100 text-slate-700 text-xs font-bold border border-slate-200 transition-colors flex items-center gap-1.5 cursor-pointer shrink-0"
        >
          <Sliders className="w-3.5 h-3.5" />
          <span>Edit Configuration</span>
        </button>
      </div>

      {/* 4. RECENT APPLICATIONS */}
      <div className="bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-6 border border-slate-200/80 shadow-xs space-y-4">
        
        {/* Table Tabs & Search */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-3 sm:pb-4">
          <div className="flex items-center gap-1.5 sm:gap-2 overflow-x-auto no-scrollbar py-0.5">
            <h3 className="text-xs sm:text-sm font-black text-slate-900 tracking-tight font-display mr-1 sm:mr-2 shrink-0">
              Recent Applications
            </h3>

            {[
              { label: 'All', count: counts.all },
              { label: 'Sent', count: counts.sent },
              { label: 'Viewed', count: counts.viewed },
              { label: 'In Review', count: counts.inReview },
              { label: 'Interview', count: counts.interview },
              { label: 'Failed', count: counts.failed },
            ].map((tab) => (
              <button
                key={tab.label}
                onClick={() => setHistoryFilter(tab.label)}
                className={`px-2.5 sm:px-3 py-1.5 rounded-xl text-[11px] sm:text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 shrink-0 ${
                  historyFilter === tab.label
                    ? 'bg-indigo-600 text-white shadow-xs'
                    : 'bg-slate-50 text-slate-600 hover:bg-slate-100'
                }`}
              >
                <span>{tab.label}</span>
                <span className={`px-1.5 py-0.2 rounded-full text-[10px] ${
                  historyFilter === tab.label ? 'bg-white/20 text-white' : 'bg-slate-200/60 text-slate-600'
                }`}>
                  {tab.count}
                </span>
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-56 shrink-0">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search applications..."
              className="w-full pl-8 pr-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:border-indigo-500 font-medium text-slate-900 shadow-2xs"
            />
          </div>
        </div>

        {/* Mobile Responsive Application Cards (Hidden on md+) */}
        <div className="md:hidden space-y-2.5">
          {filteredApplications.length === 0 ? (
            <div className="py-10 text-center bg-slate-50/50 rounded-2xl border border-dashed border-slate-200 p-6">
              <div className="w-10 h-10 rounded-2xl bg-slate-100 border border-slate-200 text-slate-400 mx-auto mb-2 flex items-center justify-center">
                <Inbox className="w-5 h-5" />
              </div>
              <p className="text-xs font-bold text-slate-700">No applications recorded yet</p>
              <p className="text-[11px] text-slate-400 mt-0.5">
                Click "Start Automation" above to launch your first run.
              </p>
            </div>
          ) : (
            filteredApplications.map((app, index) => {
              const companyName = app.company || 'Employer';
              const portal = PORTAL_CONFIGS[app.platform] || PORTAL_CONFIGS.LinkedIn;

              return (
                <div
                  key={app.id || index}
                  onClick={() => onSelectApplication(app)}
                  className="p-3.5 rounded-2xl border border-slate-200/90 bg-white hover:bg-slate-50 active:scale-[0.99] transition-all cursor-pointer shadow-2xs space-y-2.5"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0 flex-1">
                      <h4 className="text-xs font-black text-slate-900 truncate leading-snug">
                        {app.title}
                      </h4>
                      <div className="flex items-center gap-1.5 mt-0.5 text-[11px] text-slate-500 font-medium">
                        <span className="font-bold text-slate-700 truncate">{companyName}</span>
                        <span>•</span>
                        <span className="truncate">{app.location || 'Remote'}</span>
                      </div>
                    </div>
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-black shrink-0 inline-flex items-center gap-1 ${
                      app.status === 'Applied'
                        ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                        : app.status === 'Processing'
                        ? 'bg-indigo-50 text-indigo-700 border border-indigo-200'
                        : app.status === 'In Review'
                        ? 'bg-amber-50 text-amber-700 border border-amber-200'
                        : app.status === 'Interview'
                        ? 'bg-indigo-50 text-indigo-700 border border-indigo-200'
                        : 'bg-rose-50 text-rose-700 border border-rose-200'
                    }`}>
                      <span className={`w-1.5 h-1.5 rounded-full ${
                        app.status === 'Applied' ? 'bg-emerald-500' :
                        app.status === 'Processing' ? 'bg-indigo-500 animate-pulse' :
                        app.status === 'In Review' ? 'bg-amber-500' :
                        app.status === 'Interview' ? 'bg-indigo-500' : 'bg-rose-500'
                      }`} />
                      <span>{app.status}</span>
                    </span>
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-slate-100 text-[10px] text-slate-400 font-bold">
                    <div className="flex items-center gap-1.5">
                      <img 
                        src={portal.logo} 
                        alt={app.platform} 
                        className="w-3.5 h-3.5 object-contain"
                        onError={(e) => { (e.target as HTMLImageElement).src = portal.fallbackLogo; }}
                      />
                      <span>{app.platform}</span>
                      <span>•</span>
                      <span>{app.appliedOn}</span>
                    </div>
                    <span className="text-indigo-600 font-extrabold flex items-center gap-0.5">
                      View details <ChevronRight className="w-3 h-3" />
                    </span>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Desktop Table (Hidden on Mobile) */}
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-100 text-slate-400 font-bold uppercase text-[10px] tracking-wider">
                <th className="pb-3 font-extrabold">Job Title</th>
                <th className="pb-3 font-extrabold">Company</th>
                <th className="pb-3 font-extrabold">Location</th>
                <th className="pb-3 font-extrabold">Platform</th>
                <th className="pb-3 font-extrabold">Applied On</th>
                <th className="pb-3 font-extrabold">Status</th>
                <th className="pb-3 font-extrabold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredApplications.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-12 text-center">
                    <div className="w-10 h-10 rounded-2xl bg-slate-50 border border-slate-200 text-slate-400 mx-auto mb-2 flex items-center justify-center">
                      <Inbox className="w-5 h-5" />
                    </div>
                    <p className="text-xs font-bold text-slate-700">No applications recorded yet</p>
                    <p className="text-[11px] text-slate-400 mt-0.5">
                      Click "Start Automation" above to launch your first automation run.
                    </p>
                  </td>
                </tr>
              ) : (
                filteredApplications.map((app, index) => {
                  const companyName = app.company || 'Employer';

                  return (
                    <tr 
                      key={app.id || index}
                      onClick={() => onSelectApplication(app)}
                      className="hover:bg-slate-50/80 transition-colors cursor-pointer group"
                    >
                      <td className="py-3.5 font-black text-slate-900 group-hover:text-indigo-600 transition-colors">
                        {app.title}
                      </td>

                      <td className="py-3.5">
                        <div className="flex items-center gap-2">
                          <span className="font-extrabold text-slate-800">{companyName}</span>
                        </div>
                      </td>

                      <td className="py-3.5 font-medium text-slate-500">
                        {app.location || 'Remote'}
                      </td>

                      <td className="py-3.5">
                        <div className="w-6 h-6 rounded-lg bg-slate-100 p-1 flex items-center justify-center">
                          <img 
                            src={PORTAL_CONFIGS[app.platform]?.logo || PORTAL_CONFIGS.LinkedIn.logo}
                            alt={app.platform}
                            className="w-full h-full object-contain"
                            onError={(e) => { (e.target as HTMLImageElement).src = PORTAL_CONFIGS.LinkedIn.fallbackLogo; }}
                          />
                        </div>
                      </td>

                      <td className="py-3.5 font-semibold text-slate-500">
                        {app.appliedOn}
                      </td>

                      <td className="py-3.5">
                        <span className={`px-2.5 py-1 rounded-full text-[10px] font-black inline-flex items-center gap-1.5 ${
                          app.status === 'Applied'
                            ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                            : app.status === 'Processing'
                            ? 'bg-indigo-50 text-indigo-700 border border-indigo-200'
                            : app.status === 'In Review'
                            ? 'bg-amber-50 text-amber-700 border border-amber-200'
                            : app.status === 'Interview'
                            ? 'bg-indigo-50 text-indigo-700 border border-indigo-200'
                            : 'bg-rose-50 text-rose-700 border border-rose-200'
                        }`}>
                          <span className={`w-1.5 h-1.5 rounded-full ${
                            app.status === 'Applied' ? 'bg-emerald-500' :
                            app.status === 'Processing' ? 'bg-indigo-500 animate-pulse' :
                            app.status === 'In Review' ? 'bg-amber-500' :
                            app.status === 'Interview' ? 'bg-indigo-500' : 'bg-rose-500'
                          }`} />
                          <span>{app.status}</span>
                        </span>
                      </td>

                      <td className="py-3.5 text-right">
                        <button 
                          onClick={(e) => {
                            e.stopPropagation();
                            onSelectApplication(app);
                          }}
                          className="p-1 text-slate-400 hover:text-slate-700 rounded-lg hover:bg-slate-100 transition-colors"
                        >
                          <MoreVertical className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

      </div>

    </div>
  );
}
