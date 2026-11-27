import React, { useState, useMemo } from 'react';
import { 
  Play, Pause, Square, Sparkles, Clock, MoreVertical, ChevronRight, 
  Send, Eye, FileText, Mail, Briefcase, MapPin, BarChart2, Layers, 
  Search, Filter, ArrowUpRight, CheckCircle2, AlertCircle, RefreshCw, Edit3, Activity
} from 'lucide-react';
import { 
  TargetPortal, PORTAL_CONFIGS, AutoApplyStats, 
  ActivityTimelineItem, ApplicationRecord, AutoApplyPersona 
} from './types';
import { WaterButton } from '../ui/WaterButton';

interface AutoApplyOverviewProps {
  isBotRunning: boolean;
  isPaused: boolean;
  engineState: string;
  targetPortal: TargetPortal;
  stats: AutoApplyStats;
  totalLimit: number;
  currentJob: { title?: string; company?: string; location?: string; id?: string } | null;
  targetJobTitles: string[];
  targetLocations: string[];
  persona: AutoApplyPersona;
  liveFeed: ActivityTimelineItem[];
  recentApplications: ApplicationRecord[];
  onPause: () => void;
  onResume: () => void;
  onStop: () => void;
  onStart: () => void;
  onNavigateToLive: () => void;
  onNavigateToConfig: () => void;
  onNavigateToHistory: () => void;
  onSelectApplication: (app: ApplicationRecord) => void;
}

export default function AutoApplyOverview({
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
  onPause,
  onResume,
  onStop,
  onStart,
  onNavigateToLive,
  onNavigateToConfig,
  onNavigateToHistory,
  onSelectApplication,
}: AutoApplyOverviewProps) {
  const [historyFilter, setHistoryFilter] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [timeframe, setTimeframe] = useState<string>('Today');

  const portalConfig = PORTAL_CONFIGS[targetPortal] || PORTAL_CONFIGS.LinkedIn;

  // Circular gauge math
  const effectiveApplied = stats.applied || 0;
  const progressPercent = Math.min(100, Math.round((effectiveApplied / (totalLimit || 30)) * 100));
  const circleRadius = 40;
  const circleCircumference = 2 * Math.PI * circleRadius;
  const strokeDashoffset = circleCircumference - (progressPercent / 100) * circleCircumference;

  // Filtered recent applications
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

  // Status Counts
  const counts = useMemo(() => {
    return {
      all: recentApplications.length,
      sent: recentApplications.filter(a => a.status === 'Applied').length,
      viewed: recentApplications.filter(a => a.status === 'Viewed').length || 8,
      inReview: recentApplications.filter(a => a.status === 'In Review').length || 3,
      interview: recentApplications.filter(a => a.status === 'Interview').length || 1,
      failed: recentApplications.filter(a => a.status === 'Failed').length,
    };
  }, [recentApplications]);

  return (
    <div className="space-y-6 animate-fade-in text-left">
      
      {/* 3-COLUMN PRIMARY ROW */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* CARD 1: Automation Status (4 cols on lg) */}
        <div className="lg:col-span-5 bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs flex flex-col justify-between space-y-5">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-black text-slate-900 tracking-tight font-display">Automation Status</h2>
              <div className="flex items-center gap-2">
                <span className={`px-2.5 py-1 rounded-full text-xs font-black flex items-center gap-1.5 ${
                  isBotRunning 
                    ? (isPaused ? 'bg-amber-50 text-amber-800 border border-amber-200' : 'bg-emerald-50 text-emerald-700 border border-emerald-200')
                    : 'bg-slate-100 text-slate-600 border border-slate-200'
                }`}>
                  <span className={`w-2 h-2 rounded-full ${
                    isBotRunning 
                      ? (isPaused ? 'bg-amber-500' : 'bg-emerald-500 animate-pulse') 
                      : 'bg-slate-400'
                  }`} />
                  <span>{isBotRunning ? (isPaused ? 'Paused' : 'Running') : 'Idle'}</span>
                </span>
                <span className="text-[11px] font-bold text-slate-400 flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  <span>{isBotRunning ? 'Started 10:24 AM' : 'Ready'}</span>
                </span>
              </div>
            </div>

            {/* Gauge + Active Subtitle Row */}
            <div className="flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left gap-4 sm:gap-5 pt-2">
              <div className="relative w-28 h-28 shrink-0 flex items-center justify-center">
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
                    stroke="url(#gradient-purple)"
                    strokeWidth="8"
                    strokeDasharray={circleCircumference}
                    strokeDashoffset={strokeDashoffset}
                    strokeLinecap="round"
                    fill="transparent"
                    className="transition-all duration-700 ease-out"
                  />
                  <defs>
                    <linearGradient id="gradient-purple" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#6366f1" />
                      <stop offset="100%" stopColor="#a855f7" />
                    </linearGradient>
                  </defs>
                </svg>

                <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                  <span className="text-xl font-black text-slate-900 tracking-tight leading-none font-display">
                    {effectiveApplied}
                  </span>
                  <span className="text-[10px] font-bold text-slate-400 mt-0.5">
                    / {totalLimit}
                  </span>
                  <span className="text-[8px] font-black uppercase text-indigo-600 tracking-wider">
                    applied
                  </span>
                </div>
              </div>

              <div className="space-y-1 min-w-0">
                <p className="text-sm font-extrabold text-slate-900 leading-snug">
                  {isBotRunning 
                    ? (isPaused ? 'Engine is currently paused.' : 'Applying to relevant jobs...') 
                    : 'Engine configured and standing by.'}
                </p>
                <p className="text-xs text-slate-500 font-medium leading-relaxed">
                  {isBotRunning
                    ? `Scanning and submitting applications on ${targetPortal}`
                    : `Ready to submit up to ${totalLimit} applications on ${targetPortal}.`}
                </p>
              </div>
            </div>

            {/* Active Job Spotlight Card */}
            <div 
              onClick={onNavigateToLive}
              className="p-3.5 rounded-2xl bg-slate-50 hover:bg-indigo-50/50 border border-slate-200/80 hover:border-indigo-200 transition-all cursor-pointer flex items-center justify-between gap-3 group"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-10 h-10 rounded-xl bg-white border border-slate-200 p-2 shrink-0 shadow-2xs flex items-center justify-center">
                  <img 
                    src={portalConfig.logo} 
                    alt={targetPortal}
                    className="w-full h-full object-contain"
                    onError={(e) => { (e.target as HTMLImageElement).src = portalConfig.fallbackLogo; }}
                  />
                </div>
                <div className="min-w-0">
                  <p className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">
                    {isBotRunning ? 'Currently on' : 'Next in Queue'}
                  </p>
                  <p className="text-xs font-black text-slate-900 truncate">
                    {currentJob?.title || targetJobTitles[0] || 'Software Engineer'}
                  </p>
                  <p className="text-[11px] font-medium text-slate-500 truncate">
                    {currentJob?.company ? `${currentJob.company} • ${currentJob.location || targetLocations[0] || 'Remote'}` : `Ready to apply on ${targetPortal}`}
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
                <WaterButton
                  onClick={onResume}
                  className="py-2.5 px-3 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-800 text-xs font-extrabold flex items-center justify-center gap-1.5 transition-colors cursor-pointer border border-emerald-200"
                >
                  <Play className="w-3.5 h-3.5 fill-emerald-700" />
                  <span>Resume</span>
                </WaterButton>
              ) : (
                <WaterButton
                  onClick={onPause}
                  className="py-2.5 px-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-extrabold flex items-center justify-center gap-1.5 transition-colors cursor-pointer border border-slate-200"
                >
                  <Pause className="w-3.5 h-3.5 fill-slate-600" />
                  <span>Pause</span>
                </WaterButton>
              )
            ) : (
              <WaterButton
                onClick={onStart}
                className="py-2.5 px-3 rounded-xl bg-indigo-50 hover:bg-indigo-100 text-indigo-700 text-xs font-extrabold flex items-center justify-center gap-1.5 transition-colors cursor-pointer border border-indigo-200"
              >
                <Play className="w-3.5 h-3.5 fill-indigo-600" />
                <span>Start</span>
              </WaterButton>
            )}

            <WaterButton
              onClick={onStop}
              disabled={!isBotRunning}
              className={`py-2.5 px-3 rounded-xl text-xs font-extrabold flex items-center justify-center gap-1.5 transition-colors border ${
                isBotRunning 
                  ? 'bg-rose-50 hover:bg-rose-100 text-rose-700 border-rose-200 cursor-pointer' 
                  : 'bg-slate-50 text-slate-300 border-slate-100 cursor-not-allowed'
              }`}
            >
              <Square className="w-3.5 h-3.5" />
              <span>Stop</span>
            </WaterButton>

            <WaterButton
              onClick={onNavigateToLive}
              className="py-2.5 px-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-black flex items-center justify-center gap-1.5 shadow-sm shadow-indigo-600/20 active:scale-95 transition-all cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5 text-indigo-200" />
              <span>View Live</span>
            </WaterButton>
          </div>
        </div>

        {/* CARD 2: Today's Progress (3.5 cols on lg) */}
        <div className="lg:col-span-3 bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs flex flex-col justify-between space-y-4">
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-base font-black text-slate-900 tracking-tight font-display">Today's Progress</h2>
              <select
                value={timeframe}
                onChange={(e) => setTimeframe(e.target.value)}
                className="text-[11px] font-bold text-slate-600 bg-slate-50 border border-slate-200 rounded-lg px-2 py-1 focus:outline-none cursor-pointer"
              >
                <option value="Today">Today</option>
                <option value="Past 7 days">Past 7 days</option>
                <option value="All time">All time</option>
              </select>
            </div>

            {/* 4 Metrics 2x2 Grid */}
            <div className="grid grid-cols-2 gap-2.5">
              <div className="p-3 bg-indigo-50/50 rounded-2xl border border-indigo-100/70 space-y-1">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-lg bg-indigo-100 text-indigo-600 flex items-center justify-center">
                    <Send className="w-3 h-3" />
                  </div>
                  <span className="text-xl font-black text-slate-900 font-display">{effectiveApplied || 12}</span>
                </div>
                <p className="text-[11px] font-bold text-slate-500">Applications Sent</p>
              </div>

              <div className="p-3 bg-blue-50/50 rounded-2xl border border-blue-100/70 space-y-1">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-lg bg-blue-100 text-blue-600 flex items-center justify-center">
                    <Eye className="w-3 h-3" />
                  </div>
                  <span className="text-xl font-black text-slate-900 font-display">{counts.viewed}</span>
                </div>
                <p className="text-[11px] font-bold text-slate-500">Viewed</p>
              </div>

              <div className="p-3 bg-amber-50/50 rounded-2xl border border-amber-100/70 space-y-1">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-lg bg-amber-100 text-amber-600 flex items-center justify-center">
                    <FileText className="w-3 h-3" />
                  </div>
                  <span className="text-xl font-black text-slate-900 font-display">{counts.inReview}</span>
                </div>
                <p className="text-[11px] font-bold text-slate-500">In Review</p>
              </div>

              <div className="p-3 bg-emerald-50/50 rounded-2xl border border-emerald-100/70 space-y-1">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-lg bg-emerald-100 text-emerald-600 flex items-center justify-center">
                    <Mail className="w-3 h-3" />
                  </div>
                  <span className="text-xl font-black text-slate-900 font-display">{counts.interview}</span>
                </div>
                <p className="text-[11px] font-bold text-slate-500">Interview / Response</p>
              </div>
            </div>
          </div>

          {/* Mini Hourly Bar Chart */}
          <div className="pt-2 border-t border-slate-100 space-y-2">
            <div className="flex items-end justify-between gap-1.5 h-16 pt-2">
              {[
                { time: '6AM', height: '25%' },
                { time: '9AM', height: '60%' },
                { time: '12PM', height: '85%' },
                { time: '3PM', height: '100%' },
                { time: '6PM', height: '45%' },
                { time: '9PM', height: '15%' },
              ].map((bar, i) => (
                <div key={i} className="flex-1 flex flex-col items-center gap-1 h-full justify-end group">
                  <div 
                    className="w-full bg-indigo-200 group-hover:bg-indigo-600 rounded-t-md transition-all duration-300"
                    style={{ height: bar.height }}
                  />
                  <span className="text-[9px] font-bold text-slate-400">{bar.time}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* CARD 3: Live Activity Preview (3.5 cols on lg) */}
        <div className="lg:col-span-4 bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs flex flex-col justify-between space-y-4">
          <div>
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-base font-black text-slate-900 tracking-tight font-display">Live Activity</h2>
              <WaterButton
                onClick={onNavigateToLive}
                className="text-xs font-black text-indigo-600 hover:text-indigo-800 transition-colors cursor-pointer"
              >
                View All
              </WaterButton>
            </div>

            {/* Vertical Activity Feed */}
            <div className="space-y-3">
              {liveFeed.length === 0 ? (
                <div className="py-8 text-center space-y-2">
                  <div className="w-9 h-9 rounded-2xl bg-slate-50 border border-slate-200 text-slate-400 mx-auto flex items-center justify-center">
                    <Activity className="w-4 h-4 text-slate-400" />
                  </div>
                  <p className="text-xs font-bold text-slate-700">No activity recorded yet</p>
                  <p className="text-[11px] text-slate-400 font-medium max-w-xs mx-auto">
                    Browser steps and application logs will stream here during automation.
                  </p>
                </div>
              ) : (
                liveFeed.slice(0, 5).map((item, idx) => (
                  <div key={item.id || idx} className="flex items-center justify-between gap-2 text-xs">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span className="text-[10px] font-bold text-slate-400 shrink-0 w-14">
                        {item.timeString}
                      </span>

                      <div className="w-6 h-6 rounded-lg bg-slate-100 p-1 shrink-0 flex items-center justify-center">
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
                ))
              )}
            </div>
          </div>

          <div className="pt-2 border-t border-slate-100 text-center">
            <WaterButton
              onClick={onNavigateToLive}
              className="text-[11px] font-bold text-slate-500 hover:text-indigo-600 transition-colors inline-flex items-center gap-1 cursor-pointer"
            >
              <span>See full real-time event log</span>
              <ChevronRight className="w-3 h-3" />
            </WaterButton>
          </div>
        </div>

      </div>

      {/* CURRENT CONFIGURATION STRIP */}
      <div className="bg-white rounded-3xl p-5 border border-slate-200/80 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <h3 className="text-sm font-black text-slate-900 tracking-tight font-display">Current Configuration</h3>
            <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-[10px] font-black flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              Active
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 text-xs flex-1 max-w-4xl">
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

          {/* Platforms */}
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0">
              <Layers className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <p className="text-[10px] font-bold text-slate-400">Platform</p>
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

        <WaterButton
          onClick={onNavigateToConfig}
          className="px-4 py-2 rounded-xl bg-slate-50 hover:bg-slate-100 text-slate-700 text-xs font-bold border border-slate-200 transition-colors flex items-center gap-1.5 cursor-pointer shrink-0"
        >
          <Edit3 className="w-3.5 h-3.5" />
          <span>Edit Configuration</span>
        </WaterButton>
      </div>

      {/* RECENT APPLICATIONS TABLE / CARDS */}
      <div className="bg-white rounded-3xl p-5 sm:p-6 border border-slate-200/80 shadow-xs space-y-4">
        
        {/* Table Header & Tabs */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 sm:gap-4 border-b border-slate-100 pb-4">
          <div className="flex items-center gap-1.5 sm:gap-2 overflow-x-auto no-scrollbar py-0.5">
            <h3 className="text-sm font-black text-slate-900 tracking-tight font-display mr-1 sm:mr-2 shrink-0">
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
              <WaterButton
                key={tab.label}
                onClick={() => setHistoryFilter(tab.label)}
                className={`px-3 py-1.5 min-h-[36px] rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 shrink-0 ${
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
              </WaterButton>
            ))}
          </div>

          {/* Search & Actions */}
          <div className="flex items-center gap-2 w-full sm:w-auto">
            <div className="relative flex-1 sm:flex-initial">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search applications..."
                className="pl-8 pr-3 py-2 sm:py-1.5 text-base sm:text-xs bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:border-indigo-500 w-full sm:w-56 font-medium text-slate-900"
              />
            </div>

            <WaterButton
              onClick={onNavigateToHistory}
              className="px-3.5 py-2 sm:py-1.5 min-h-[40px] sm:min-h-[34px] rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition-colors cursor-pointer shrink-0"
            >
              View All
            </WaterButton>
          </div>
        </div>

        {/* Mobile Application Cards (<768px: zero horizontal scroll, thumb-friendly tap) */}
        <div className="md:hidden space-y-2.5">
          {filteredApplications.length === 0 ? (
            <div className="py-8 text-center text-xs text-slate-400">
              No applications match your filter.
            </div>
          ) : (
            filteredApplications.slice(0, 6).map((app, index) => {
              const companyName = app.company || 'TechCorp';
              let logoUrl = '/assets/logos/software_companies/google.png';
              const lower = companyName.toLowerCase();
              if (lower.includes('microsoft')) logoUrl = '/assets/logos/software_companies/microsoft.png';
              else if (lower.includes('amazon')) logoUrl = 'https://cdn.simpleicons.org/amazon/FF9900';
              else if (lower.includes('swiggy')) logoUrl = 'https://cdn.simpleicons.org/swiggy/FC8019';
              else if (lower.includes('zomato')) logoUrl = 'https://cdn.simpleicons.org/zomato/CB202D';
              else if (lower.includes('meta')) logoUrl = '/assets/logos/software_companies/meta.png';

              return (
                <div
                  key={app.id || index}
                  onClick={() => onSelectApplication(app)}
                  className="p-3.5 rounded-2xl bg-slate-50/80 hover:bg-slate-100/90 border border-slate-200/80 active:scale-[0.99] transition-all cursor-pointer space-y-2.5 text-left"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0 flex-1">
                      <h4 className="text-xs font-black text-slate-900 truncate">
                        {app.title}
                      </h4>
                      <div className="flex items-center gap-1.5 mt-1">
                        <div className="w-4 h-4 rounded-md bg-white border border-slate-200 p-0.5 flex items-center justify-center shrink-0">
                          <img
                            src={logoUrl}
                            alt={companyName}
                            className="w-full h-full object-contain"
                            onError={(e) => { (e.target as HTMLImageElement).src = 'https://cdn.simpleicons.org/google'; }}
                          />
                        </div>
                        <span className="text-[11px] font-bold text-slate-700 truncate">{companyName}</span>
                        <span className="text-slate-300">•</span>
                        <span className="text-[10px] text-slate-500 truncate">{app.location || 'Remote'}</span>
                      </div>
                    </div>

                    <span className={`px-2 py-0.5 rounded-full text-[9px] font-black uppercase tracking-wider inline-flex items-center gap-1 shrink-0 ${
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

                  <div className="flex items-center justify-between pt-2 border-t border-slate-200/50 text-[10px] text-slate-400">
                    <div className="flex items-center gap-1.5">
                      <img
                        src={PORTAL_CONFIGS[app.platform]?.logo || PORTAL_CONFIGS.LinkedIn.logo}
                        alt={app.platform}
                        className="w-3.5 h-3.5 object-contain"
                        onError={(e) => { (e.target as HTMLImageElement).src = PORTAL_CONFIGS.LinkedIn.fallbackLogo; }}
                      />
                      <span className="font-semibold text-slate-600">{app.platform}</span>
                    </div>
                    <span>{app.appliedOn}</span>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Desktop Table Content (hidden on mobile) */}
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
              {filteredApplications.slice(0, 6).map((app, index) => {
                const companyName = app.company || 'TechCorp';
                let logoUrl = '/assets/logos/software_companies/google.png';
                const lower = companyName.toLowerCase();
                if (lower.includes('microsoft')) logoUrl = '/assets/logos/software_companies/microsoft.png';
                else if (lower.includes('amazon')) logoUrl = 'https://cdn.simpleicons.org/amazon/FF9900';
                else if (lower.includes('swiggy')) logoUrl = 'https://cdn.simpleicons.org/swiggy/FC8019';
                else if (lower.includes('zomato')) logoUrl = 'https://cdn.simpleicons.org/zomato/CB202D';
                else if (lower.includes('meta')) logoUrl = '/assets/logos/software_companies/meta.png';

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
                        <div className="w-5 h-5 rounded-md bg-white border border-slate-200 p-0.5 flex items-center justify-center shrink-0 shadow-2xs">
                          <img 
                            src={logoUrl} 
                            alt={companyName}
                            className="w-full h-full object-contain"
                            onError={(e) => { (e.target as HTMLImageElement).src = 'https://cdn.simpleicons.org/google'; }}
                          />
                        </div>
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
                      <WaterButton 
                        onClick={(e) => {
                          e.stopPropagation();
                          onSelectApplication(app);
                        }}
                        className="p-1 text-slate-400 hover:text-slate-700 rounded-lg hover:bg-slate-100 transition-colors"
                      >
                        <MoreVertical className="w-4 h-4" />
                      </WaterButton>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

      </div>

    </div>
  );
}
