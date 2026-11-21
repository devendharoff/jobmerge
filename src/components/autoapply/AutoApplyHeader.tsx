import React from 'react';
import { 
  Play, Pause, Square, Settings, Radio, Sparkles, CheckCircle2, 
  Layers, Sliders, Activity, Clock, ShieldCheck, ArrowRight, ExternalLink
} from 'lucide-react';
import { TargetPortal, AutoApplyTab, PORTAL_CONFIGS } from './types';

interface AutoApplyHeaderProps {
  currentTab: AutoApplyTab;
  onSelectTab: (tab: AutoApplyTab) => void;
  isBotRunning: boolean;
  isPaused: boolean;
  engineState: string;
  targetPortal: TargetPortal;
  isExtensionConnected: boolean;
  extensionVersion: string;
  onStart: () => void;
  onPause: () => void;
  onResume: () => void;
  onStop: () => void;
  onOpenExtensionHelp: () => void;
  onOpenConfiguration: () => void;
  onOpenTemplateModal?: () => void;
  onOpenScreeningModal?: () => void;
}

export default function AutoApplyHeader({
  currentTab,
  onSelectTab,
  isBotRunning,
  isPaused,
  engineState,
  targetPortal,
  isExtensionConnected,
  extensionVersion,
  onStart,
  onPause,
  onResume,
  onStop,
  onOpenExtensionHelp,
  onOpenConfiguration,
  onOpenTemplateModal,
  onOpenScreeningModal,
}: AutoApplyHeaderProps) {
  const portalConfig = PORTAL_CONFIGS[targetPortal] || PORTAL_CONFIGS.LinkedIn;

  return (
    <div className="space-y-4">
      {/* Top Banner Card */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-white via-slate-50/70 to-indigo-50/30 border border-slate-200/80 shadow-xs p-6 md:p-8">
        
        {/* Subtle Decorative Backdrop Elements */}
        <div className="absolute -top-12 -right-12 w-80 h-80 rounded-full bg-gradient-to-br from-indigo-500/10 via-purple-500/5 to-transparent blur-2xl pointer-events-none" />
        <div className="absolute top-1/2 right-12 -translate-y-1/2 hidden xl:flex items-center gap-4 opacity-80 pointer-events-none">
          <div className="w-12 h-12 rounded-2xl bg-white shadow-md border border-slate-100 p-2 flex items-center justify-center transform -rotate-6">
            <img 
              src={PORTAL_CONFIGS.LinkedIn.logo} 
              alt="LinkedIn" 
              className="w-full h-full object-contain"
              onError={(e) => { (e.target as HTMLImageElement).src = PORTAL_CONFIGS.LinkedIn.fallbackLogo; }}
            />
          </div>
          <div className="w-14 h-14 rounded-2xl bg-white shadow-lg border border-slate-100 p-2.5 flex items-center justify-center transform translate-y-3 rotate-3">
            <img 
              src={PORTAL_CONFIGS.Indeed.logo} 
              alt="Indeed" 
              className="w-full h-full object-contain"
              onError={(e) => { (e.target as HTMLImageElement).src = PORTAL_CONFIGS.Indeed.fallbackLogo; }}
            />
          </div>
          <div className="w-11 h-11 rounded-2xl bg-white shadow-md border border-slate-100 p-2 flex items-center justify-center transform -translate-y-4 rotate-12">
            <img 
              src={PORTAL_CONFIGS.Glassdoor.logo} 
              alt="Glassdoor" 
              className="w-full h-full object-contain"
              onError={(e) => { (e.target as HTMLImageElement).src = PORTAL_CONFIGS.Glassdoor.fallbackLogo; }}
            />
          </div>
        </div>

        {/* Header Main Row */}
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-1.5 max-w-2xl">
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-indigo-100 text-indigo-700 border border-indigo-200">
                Auto Apply
              </span>
              <span className="text-slate-300">•</span>
              <div 
                onClick={onOpenExtensionHelp}
                className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold border transition-colors cursor-pointer ${
                  isExtensionConnected 
                    ? 'bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100/70' 
                    : 'bg-amber-50 text-amber-800 border-amber-200 hover:bg-amber-100'
                }`}
                title={isExtensionConnected ? 'Extension connected and ready' : 'Click for setup help'}
              >
                <span className={`w-2 h-2 rounded-full ${isExtensionConnected ? 'bg-emerald-500 animate-pulse' : 'bg-amber-500'}`} />
                <span>{isExtensionConnected ? `Extension v${extensionVersion || '2.3'} Active` : 'Extension Missing'}</span>
              </div>
            </div>

            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight font-display">
              Automate your <span className="text-indigo-600 bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">job applications.</span>
            </h1>
            <p className="text-xs sm:text-sm font-medium text-slate-500 leading-relaxed">
              Set your preferences, run automation, and track your progress — all in one place.
            </p>
          </div>

          {/* Header Action Controls */}
          <div className="flex items-center gap-3 shrink-0 flex-wrap sm:flex-nowrap">
            {!isBotRunning ? (
              <button
                onClick={onStart}
                className="px-6 py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold text-xs sm:text-sm flex items-center justify-center gap-2.5 shadow-md shadow-indigo-600/20 active:scale-98 transition-all cursor-pointer"
              >
                <span>Configure & Start</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <div className="flex items-center gap-2">
                {isPaused ? (
                  <button
                    onClick={onResume}
                    className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-black text-xs flex items-center gap-1.5 shadow-sm active:scale-95 transition-all cursor-pointer"
                  >
                    <Play className="w-3.5 h-3.5 fill-white" />
                    <span>Resume</span>
                  </button>
                ) : (
                  <button
                    onClick={onPause}
                    className="px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-black text-xs flex items-center gap-1.5 shadow-sm active:scale-95 transition-all cursor-pointer"
                  >
                    <Pause className="w-3.5 h-3.5 fill-white" />
                    <span>Pause</span>
                  </button>
                )}
                <button
                  onClick={onStop}
                  className="px-4 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white font-black text-xs flex items-center gap-1.5 shadow-sm active:scale-95 transition-all cursor-pointer"
                >
                  <Square className="w-3.5 h-3.5 fill-white" />
                  <span>Stop Engine</span>
                </button>
              </div>
            )}

            <button
              onClick={onOpenConfiguration}
              className="p-3 rounded-2xl bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 hover:border-slate-300 shadow-2xs transition-colors cursor-pointer"
              title="Configure Application Settings"
            >
              <Settings className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Stepper Progress Bar (Desktop) */}
        <div className="mt-8 pt-6 border-t border-slate-200/60 hidden md:grid grid-cols-4 gap-4">
          <div 
            onClick={() => onSelectTab('configuration')}
            className="flex items-start gap-3 cursor-pointer group"
          >
            <div className={`w-7 h-7 rounded-full font-black text-xs flex items-center justify-center shrink-0 shadow-xs transition-transform group-hover:scale-105 ${
              currentTab === 'configuration'
                ? 'bg-indigo-600 text-white'
                : 'bg-slate-100 text-slate-700 border border-slate-200 group-hover:border-indigo-400'
            }`}>
              1
            </div>
            <div>
              <p className="text-xs font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">Set Preferences</p>
              <p className="text-[11px] text-slate-400 font-medium">Roles, locations &amp; limits</p>
            </div>
          </div>

          <div 
            onClick={() => onOpenTemplateModal ? onOpenTemplateModal() : onSelectTab('overview')}
            className="flex items-start gap-3 cursor-pointer group"
          >
            <div className="w-7 h-7 rounded-full bg-slate-100 text-slate-700 font-bold text-xs flex items-center justify-center shrink-0 border border-slate-200 group-hover:border-indigo-400 group-hover:scale-105 transition-all">
              2
            </div>
            <div>
              <p className="text-xs font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">Select Resume</p>
              <p className="text-[11px] text-slate-400 font-medium">ATS Style &amp; strategy</p>
            </div>
          </div>

          <div 
            onClick={() => onOpenScreeningModal ? onOpenScreeningModal() : onSelectTab('configuration')}
            className="flex items-start gap-3 cursor-pointer group"
          >
            <div className="w-7 h-7 rounded-full bg-slate-100 text-slate-700 font-bold text-xs flex items-center justify-center shrink-0 border border-slate-200 group-hover:border-indigo-400 group-hover:scale-105 transition-all">
              3
            </div>
            <div>
              <p className="text-xs font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">Screening Questions</p>
              <p className="text-[11px] text-slate-400 font-medium">Eligibility &amp; answers</p>
            </div>
          </div>

          <div 
            onClick={onStart}
            className="flex items-start gap-3 cursor-pointer group"
          >
            <div className={`w-7 h-7 rounded-full font-bold text-xs flex items-center justify-center shrink-0 transition-all group-hover:scale-105 ${
              isBotRunning 
                ? 'bg-emerald-500 text-white shadow-xs animate-pulse' 
                : 'bg-indigo-600 text-white shadow-xs'
            }`}>
              4
            </div>
            <div>
              <p className="text-xs font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">
                {isBotRunning ? 'Running Automation' : 'Review & Launch'}
              </p>
              <p className="text-[11px] text-slate-400 font-medium">
                {isBotRunning ? 'Live portal execution' : 'Pre-flight check & start'}
              </p>
            </div>
          </div>
        </div>

        {/* 4 Steps Mobile App Strip */}
        <div className="mt-4 pt-3.5 border-t border-slate-200/60 md:hidden grid grid-cols-4 gap-1.5 select-none">
          {[
            { step: 1, label: 'Preferences', action: () => onSelectTab('configuration') },
            { step: 2, label: 'Resume', action: () => onOpenTemplateModal ? onOpenTemplateModal() : onSelectTab('overview') },
            { step: 3, label: 'Screening', action: () => onOpenScreeningModal ? onOpenScreeningModal() : onSelectTab('configuration') },
            { step: 4, label: 'Launch', action: onStart },
          ].map((s) => (
            <button
              key={s.step}
              onClick={s.action}
              className="p-2 rounded-xl bg-white/80 border border-slate-200/90 flex flex-col items-center justify-center text-center cursor-pointer active:scale-95 transition-all shadow-2xs"
            >
              <div className={`w-5 h-5 rounded-full font-black text-[10px] flex items-center justify-center mb-0.5 ${
                s.step === 4 && isBotRunning 
                  ? 'bg-emerald-500 text-white' 
                  : 'bg-indigo-50 text-indigo-700'
              }`}>
                {s.step}
              </div>
              <span className="text-[10px] font-bold text-slate-800 truncate w-full">{s.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Navigation Sub-Tabs Bar */}
      <div className="flex items-center justify-between border-b border-slate-200/80 px-1">
        <div className="flex items-center gap-1 sm:gap-2">
          <button
            onClick={() => onSelectTab('overview')}
            className={`px-4 py-2.5 rounded-t-xl text-xs sm:text-sm font-extrabold transition-all cursor-pointer flex items-center gap-2 border-b-2 -mb-px ${
              currentTab === 'overview'
                ? 'border-indigo-600 text-indigo-600 bg-white/70'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>Overview</span>
          </button>

          <button
            onClick={() => onSelectTab('configuration')}
            className={`px-4 py-2.5 rounded-t-xl text-xs sm:text-sm font-extrabold transition-all cursor-pointer flex items-center gap-2 border-b-2 -mb-px ${
              currentTab === 'configuration'
                ? 'border-indigo-600 text-indigo-600 bg-white/70'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <Sliders className="w-3.5 h-3.5" />
            <span>Configuration</span>
          </button>

          <button
            onClick={() => onSelectTab('live')}
            className={`px-4 py-2.5 rounded-t-xl text-xs sm:text-sm font-extrabold transition-all cursor-pointer flex items-center gap-2 border-b-2 -mb-px ${
              currentTab === 'live'
                ? 'border-indigo-600 text-indigo-600 bg-white/70'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <Activity className="w-3.5 h-3.5" />
            <span>Live Activity</span>
            {isBotRunning && (
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
            )}
          </button>

          <button
            onClick={() => onSelectTab('history')}
            className={`px-4 py-2.5 rounded-t-xl text-xs sm:text-sm font-extrabold transition-all cursor-pointer flex items-center gap-2 border-b-2 -mb-px ${
              currentTab === 'history'
                ? 'border-indigo-600 text-indigo-600 bg-white/70'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <Clock className="w-3.5 h-3.5" />
            <span>Application History</span>
          </button>
        </div>

        {/* Current Active Platform Tag on Right */}
        <div className="hidden sm:flex items-center gap-2 text-xs font-bold text-slate-600">
          <span className="text-slate-400 text-[11px]">Target:</span>
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-slate-100 border border-slate-200">
            <img 
              src={portalConfig.logo} 
              alt={portalConfig.name} 
              className="w-3.5 h-3.5 object-contain" 
              onError={(e) => { (e.target as HTMLImageElement).src = portalConfig.fallbackLogo; }}
            />
            <span className="text-slate-800 font-extrabold text-[11px]">{portalConfig.name}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
