import React, { useState, useRef, useEffect } from 'react';
import { 
  Play, Pause, Square, Terminal, Sparkles, CheckCircle2, 
  AlertCircle, Clock, ExternalLink, ChevronRight, Activity, 
  Layers, ShieldAlert, FileText, ChevronDown, ChevronUp, Copy, Check
} from 'lucide-react';
import { 
  TargetPortal, PORTAL_CONFIGS, AutoApplyStats, 
  ActivityTimelineItem, AutoApplyState 
} from './types';
import { WaterButton } from '../ui/WaterButton';

interface AutoApplyLiveActivityProps {
  isBotRunning: boolean;
  isPaused: boolean;
  engineState: string;
  targetPortal: TargetPortal;
  stats: AutoApplyStats;
  totalLimit: number;
  currentJob: { title?: string; company?: string; location?: string; id?: string; url?: string } | null;
  liveFeed: ActivityTimelineItem[];
  rawLogs: string[];
  onPause: () => void;
  onResume: () => void;
  onStop: () => void;
  onStart: () => void;
}

const LIFECYCLE_STAGES = [
  { id: 'initializing', label: 'Initialize' },
  { id: 'scanning', label: 'Scan Jobs' },
  { id: 'evaluating', label: 'Evaluate Fit' },
  { id: 'preparing_application', label: 'Prepare ATS' },
  { id: 'filling_form', label: 'Fill Questions' },
  { id: 'submitting', label: 'Submit' },
  { id: 'syncing', label: 'Sync DB' },
];

export default function AutoApplyLiveActivity({
  isBotRunning,
  isPaused,
  engineState,
  targetPortal,
  stats,
  totalLimit,
  currentJob,
  liveFeed,
  rawLogs,
  onPause,
  onResume,
  onStop,
  onStart,
}: AutoApplyLiveActivityProps) {
  const [showDebugTerminal, setShowDebugTerminal] = useState(false);
  const [copiedLogs, setCopiedLogs] = useState(false);
  const terminalEndRef = useRef<HTMLDivElement>(null);

  const portalConfig = PORTAL_CONFIGS[targetPortal] || PORTAL_CONFIGS.LinkedIn;

  // Determine active stage index
  const normalizedState = engineState.toLowerCase();
  let currentStageIndex = 0;
  if (normalizedState.includes('init')) currentStageIndex = 0;
  else if (normalizedState.includes('scan')) currentStageIndex = 1;
  else if (normalizedState.includes('eval')) currentStageIndex = 2;
  else if (normalizedState.includes('prep')) currentStageIndex = 3;
  else if (normalizedState.includes('fill')) currentStageIndex = 4;
  else if (normalizedState.includes('submit')) currentStageIndex = 5;
  else if (normalizedState.includes('sync')) currentStageIndex = 6;
  else if (normalizedState.includes('completed')) currentStageIndex = 7;

  const handleCopyLogs = () => {
    navigator.clipboard.writeText(rawLogs.join('\n'));
    setCopiedLogs(true);
    setTimeout(() => setCopiedLogs(false), 2000);
  };

  return (
    <div className="space-y-6 text-left animate-fade-in max-w-6xl mx-auto">
      
      {/* REAL-TIME STATUS HERO CARD */}
      <div className="bg-white rounded-3xl p-6 md:p-8 border border-slate-200/80 shadow-xs space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 pb-6">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-slate-50 border border-slate-200 p-2.5 flex items-center justify-center shadow-2xs shrink-0">
              <img 
                src={portalConfig.logo} 
                alt={targetPortal}
                className="w-full h-full object-contain"
                onError={(e) => { (e.target as HTMLImageElement).src = portalConfig.fallbackLogo; }}
              />
            </div>

            <div>
              <div className="flex items-center gap-2">
                <span className={`px-2.5 py-0.5 rounded-full text-xs font-black flex items-center gap-1.5 ${
                  isBotRunning 
                    ? (isPaused ? 'bg-amber-50 text-amber-800 border border-amber-200' : 'bg-emerald-50 text-emerald-700 border border-emerald-200')
                    : 'bg-slate-100 text-slate-700 border border-slate-200'
                }`}>
                  <span className={`w-2 h-2 rounded-full ${
                    isBotRunning 
                      ? (isPaused ? 'bg-amber-500' : 'bg-emerald-500 animate-ping') 
                      : 'bg-slate-400'
                  }`} />
                  <span>{isBotRunning ? (isPaused ? 'Paused' : 'Active Automation') : 'Idle'}</span>
                </span>
                <span className="text-slate-300">•</span>
                <span className="text-xs font-bold text-slate-500">
                  {targetPortal} Engine
                </span>
              </div>

              <h2 className="text-xl font-black text-slate-900 tracking-tight font-display mt-1">
                {isBotRunning 
                  ? (isPaused ? 'Automation paused by user' : `Currently executing: ${engineState.replace(/_/g, ' ')}`)
                  : 'Engine is idle and waiting for commands'}
              </h2>
            </div>
          </div>

          {/* Engine Lifecycle Controls */}
          <div className="flex items-center gap-2 shrink-0">
            {isBotRunning ? (
              <>
                {isPaused ? (
                  <WaterButton
                    onClick={onResume}
                    className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-black text-xs flex items-center gap-2 shadow-xs transition-colors cursor-pointer"
                  >
                    <Play className="w-3.5 h-3.5 fill-white" />
                    <span>Resume Crawl</span>
                  </WaterButton>
                ) : (
                  <WaterButton
                    onClick={onPause}
                    className="px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-black text-xs flex items-center gap-2 shadow-xs transition-colors cursor-pointer"
                  >
                    <Pause className="w-3.5 h-3.5 fill-white" />
                    <span>Pause</span>
                  </WaterButton>
                )}
                <WaterButton
                  onClick={onStop}
                  className="px-5 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-black text-xs flex items-center gap-2 shadow-xs transition-colors cursor-pointer"
                >
                  <Square className="w-3.5 h-3.5 fill-white" />
                  <span>Stop Engine</span>
                </WaterButton>
              </>
            ) : (
              <WaterButton
                onClick={onStart}
                className="px-6 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-black text-xs flex items-center gap-2 shadow-sm transition-colors cursor-pointer"
              >
                <Play className="w-3.5 h-3.5 fill-white" />
                <span>Start Automation</span>
              </WaterButton>
            )}
          </div>
        </div>

        {/* PROGRESS STEPPER BAR */}
        <div className="space-y-3">
          <div className="flex items-center justify-between text-xs font-bold text-slate-500">
            <span>Execution Lifecycle</span>
            <span>
              {stats.applied} of {totalLimit} applied ({stats.skipped} skipped, {stats.failed} errors)
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-7 gap-2">
            {LIFECYCLE_STAGES.map((stg, idx) => {
              const isPast = idx < currentStageIndex;
              const isCurrent = idx === currentStageIndex && isBotRunning;
              return (
                <div 
                  key={stg.id}
                  className={`p-3 rounded-2xl border text-center transition-all ${
                    isCurrent
                      ? 'bg-indigo-50 border-indigo-500 text-indigo-900 ring-2 ring-indigo-500/20 font-black'
                      : isPast
                      ? 'bg-emerald-50/60 border-emerald-200 text-emerald-800 font-bold'
                      : 'bg-slate-50 border-slate-200 text-slate-400 font-medium'
                  }`}
                >
                  <div className="flex items-center justify-center gap-1.5 mb-1">
                    {isPast ? (
                      <span className="w-4 h-4 rounded-full bg-emerald-500 text-white flex items-center justify-center text-[10px]">
                        ✓
                      </span>
                    ) : isCurrent ? (
                      <span className="w-4 h-4 rounded-full bg-indigo-600 text-white flex items-center justify-center text-[10px] animate-pulse">
                        ●
                      </span>
                    ) : (
                      <span className="w-4 h-4 rounded-full bg-slate-200 text-slate-500 flex items-center justify-center text-[10px]">
                        {idx + 1}
                      </span>
                    )}
                  </div>
                  <p className="text-[11px] leading-tight truncate">{stg.label}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* ACTIVE JOB SPOTLIGHT CONTAINER */}
        {currentJob && (
          <div className="p-4 rounded-2xl bg-indigo-50/60 border border-indigo-150 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-white border border-indigo-200 p-2 flex items-center justify-center shrink-0 shadow-2xs">
                <img 
                  src={portalConfig.logo} 
                  alt={targetPortal}
                  className="w-full h-full object-contain"
                  onError={(e) => { (e.target as HTMLImageElement).src = portalConfig.fallbackLogo; }}
                />
              </div>
              <div>
                <span className="text-[10px] font-black uppercase text-indigo-600 tracking-wider">
                  Active Opportunity Being Evaluated
                </span>
                <p className="text-sm font-black text-slate-900">
                  {currentJob.title || 'Software Engineer'}
                </p>
                <p className="text-xs font-medium text-slate-600">
                  {currentJob.company || 'Company'} • {currentJob.location || 'Location'}
                </p>
              </div>
            </div>

            {currentJob.url && (
              <a
                href={currentJob.url}
                target="_blank"
                rel="noreferrer"
                className="px-4 py-2 rounded-xl bg-white hover:bg-slate-50 border border-indigo-200 text-indigo-600 text-xs font-bold flex items-center justify-center gap-1.5 transition-colors shrink-0"
              >
                <span>View on {targetPortal}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
          </div>
        )}

      </div>

      {/* HUMANIZED ACTIVITY TIMELINE FEED */}
      <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs space-y-4">
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <div className="flex items-center gap-2">
            <span className="p-1.5 rounded-xl bg-indigo-50 text-indigo-600">
              <Activity className="w-4 h-4" />
            </span>
            <h3 className="text-sm font-black text-slate-900 tracking-tight font-display">
              Activity Stream
            </h3>
          </div>
          <span className="text-xs font-bold text-slate-400">
            {liveFeed.length} recorded events
          </span>
        </div>

        <div className="space-y-3">
          {liveFeed.length === 0 ? (
            <div className="py-12 text-center space-y-2">
              <Clock className="w-8 h-8 text-slate-300 mx-auto" />
              <p className="text-xs font-bold text-slate-500">No activity events recorded yet.</p>
              <p className="text-[11px] text-slate-400">Start the engine to view real-time application steps.</p>
            </div>
          ) : (
            liveFeed.map((item, idx) => (
              <div 
                key={item.id || idx}
                className="p-3.5 rounded-2xl bg-slate-50 hover:bg-indigo-50/30 border border-slate-100 transition-all flex items-center justify-between gap-4 text-xs"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="text-[10px] font-bold text-slate-400 shrink-0 w-16">
                    {item.timeString}
                  </span>

                  <div className="w-7 h-7 rounded-lg bg-white border border-slate-200 p-1 shrink-0 flex items-center justify-center shadow-2xs">
                    <img 
                      src={PORTAL_CONFIGS[item.portal]?.logo || PORTAL_CONFIGS.LinkedIn.logo}
                      alt={item.portal}
                      className="w-full h-full object-contain"
                      onError={(e) => { (e.target as HTMLImageElement).src = PORTAL_CONFIGS.LinkedIn.fallbackLogo; }}
                    />
                  </div>

                  <div className="min-w-0">
                    <p className="font-extrabold text-slate-900 truncate">
                      {item.action}
                    </p>
                    <p className="text-[11px] text-slate-500 font-medium truncate">
                      {item.role} at {item.company}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase ${
                    item.status === 'Success'
                      ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                      : item.status === 'Processing'
                      ? 'bg-indigo-50 text-indigo-700 border border-indigo-200'
                      : 'bg-amber-50 text-amber-700 border border-amber-200'
                  }`}>
                    {item.status}
                  </span>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* COLLAPSIBLE DEVELOPER / DIAGNOSTIC TERMINAL */}
      <div className="bg-slate-950 border border-slate-800 rounded-3xl p-5 text-slate-200 shadow-xl space-y-3 font-mono text-[11px]">
        <div className="flex items-center justify-between font-sans">
          <WaterButton
            onClick={() => setShowDebugTerminal(!showDebugTerminal)}
            className="flex items-center gap-2 text-xs font-bold text-slate-300 hover:text-white transition-colors cursor-pointer"
          >
            <Terminal className="w-4 h-4 text-emerald-400" />
            <span>Developer Diagnostics & Raw Extension Terminal</span>
            {showDebugTerminal ? <ChevronUp className="w-3.5 h-3.5 text-slate-400" /> : <ChevronDown className="w-3.5 h-3.5 text-slate-400" />}
          </WaterButton>

          {showDebugTerminal && (
            <WaterButton
              onClick={handleCopyLogs}
              className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white text-[10px] font-bold flex items-center gap-1 transition-colors cursor-pointer"
            >
              {copiedLogs ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
              <span>{copiedLogs ? 'Copied' : 'Copy Logs'}</span>
            </WaterButton>
          )}
        </div>

        {showDebugTerminal && (
          <div className="max-h-64 overflow-y-auto space-y-1 pr-2 text-[10px] pt-2 border-t border-slate-800 text-slate-400">
            {rawLogs.length === 0 ? (
              <p className="text-slate-600 italic py-4 text-center">No terminal logs recorded yet.</p>
            ) : (
              rawLogs.map((log, idx) => (
                <div key={idx} className="whitespace-pre-wrap break-words">
                  {log.includes('[ERROR]') ? (
                    <span className="text-rose-400 font-semibold">{log}</span>
                  ) : log.includes('[SUCCESS]') || log.includes('Applied') ? (
                    <span className="text-emerald-400 font-semibold">{log}</span>
                  ) : (
                    <span className="text-slate-300">{log}</span>
                  )}
                </div>
              ))
            )}
            <div ref={terminalEndRef} />
          </div>
        )}
      </div>

    </div>
  );
}
