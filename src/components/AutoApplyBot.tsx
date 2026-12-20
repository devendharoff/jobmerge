import React, { useState, useEffect, useMemo } from 'react';
import { motion } from 'motion/react';
import {
  Play,
  Square,
  Pause,
  Search,
  SlidersHorizontal,
  ArrowRight,
  FileText,
  X,
  Plus,
  ExternalLink,
  CheckCircle2,
  Clock,
  AlertCircle,
} from 'lucide-react';
import { JobApplication, UserProfile } from '../types';
import AutoApplyTemplateSelectorModal from './dashboard/AutoApplyTemplateSelectorModal';
import {
  ATS_CORE_SIX_TEMPLATES,
  getStoredAutoApplyPreference,
  AutoApplyStylePreference,
} from '../data/atsCoreTemplates';
import {
  TargetPortal,
  STRATEGY_PRESETS,
  AutoApplyPersona,
  AutoApplyStats,
  ActivityTimelineItem,
  ApplicationRecord,
  StrategyPreset,
} from './autoapply/types';
import ApplicationDetailDrawer from './autoapply/ApplicationDetailDrawer';
import ExtensionHelpModal from './autoapply/ExtensionHelpModal';
import FormAnswersDrawer from './autoapply/FormAnswersDrawer';
import { WaterButton } from './ui/WaterButton';

export type { TargetPortal } from './autoapply/types';

interface AutoApplyBotProps {
  userProfile?: UserProfile;
  onSyncApplications: (newApps: JobApplication[]) => void;
  onOpenPricing?: () => void;
  onNavigateToResumeStudio?: () => void;
}

const PORTALS: TargetPortal[] = ['LinkedIn', 'Indeed', 'Naukri', 'Unstop', 'Glassdoor'];

export default function AutoApplyBot({
  userProfile,
  onSyncApplications,
  onNavigateToResumeStudio,
}: AutoApplyBotProps) {
  const [targetPortal, setTargetPortal] = useState<TargetPortal>(() => {
    try {
      if (typeof window !== 'undefined') {
        return (localStorage.getItem('jobmerge_target_portal') as TargetPortal) || 'LinkedIn';
      }
    } catch (_) {}
    return 'LinkedIn';
  });

  const [targetJobTitles, setTargetJobTitles] = useState<string[]>([
    'Software Engineer',
    'Full Stack Developer',
    'React Developer',
  ]);
  const [targetLocations, setTargetLocations] = useState<string[]>(['Bengaluru', 'Remote']);
  const [roleInput, setRoleInput] = useState('');
  const [locationInput, setLocationInput] = useState('');
  const [easyApplyOnly, setEasyApplyOnly] = useState<boolean>(true);
  const [datePosted, setDatePosted] = useState<string>('Past week');
  const [totalApplicationsLimit, setTotalApplicationsLimit] = useState<number>(30);
  const [selectedPresetId, setSelectedPresetId] = useState<string>('intern-student');

  const loadSavedPersona = (): AutoApplyPersona => {
    try {
      if (typeof window !== 'undefined') {
        const saved = localStorage.getItem('jobmerge_auto_apply_persona');
        if (saved) return JSON.parse(saved);
      }
    } catch (_) {}
    const parts = (userProfile?.name || 'Candidate User').split(' ');
    return {
      candidateType: 'experienced',
      graduationYear: '2025',
      isCurrentlyEnrolled: 'No',
      internshipAvailability: 'Immediate',
      gpaScore: '8.5',
      firstName: parts[0] || 'Candidate',
      lastName: parts.slice(1).join(' ') || '',
      email: userProfile?.email || '',
      phoneNumber: userProfile?.phone || '',
      phoneCountryCode: '+91',
      currentCity: userProfile?.location || 'Bengaluru',
      postalCode: '',
      experienceYears: '1',
      desiredSalary: '12 LPA',
      currentCtc: '',
      noticePeriod: 'Immediate',
      legallyAuthorized: 'Yes',
      requireVisa: 'No',
      comfortableCommute: 'Yes',
      willingToRelocate: 'Yes',
      educationLevel: "Bachelor's Degree",
      englishProficiency: 'Fluent',
      websiteUrl: userProfile?.portfolio || userProfile?.github || '',
      linkedinUrl: userProfile?.linkedin || '',
      targetResumeName: `${(userProfile?.name || 'Candidate').replace(/\s+/g, '_')}_Resume.pdf`,
      resumeFilename: `${(userProfile?.name || 'Candidate').replace(/\s+/g, '_')}_Resume.pdf`,
      popupDismissAction: 'discard',
      resumeStrategy: 'single_master',
    };
  };

  const [persona, setPersona] = useState<AutoApplyPersona>(loadSavedPersona);

  const updatePersona = (updates: Partial<AutoApplyPersona>) => {
    setPersona((prev) => {
      const next = { ...prev, ...updates };
      try {
        localStorage.setItem('jobmerge_auto_apply_persona', JSON.stringify(next));
      } catch (_) {}
      return next;
    });
  };

  const [isFormDrawerOpen, setIsFormDrawerOpen] = useState(false);
  const [startOnFormSave, setStartOnFormSave] = useState(false);
  const [showExtensionHelp, setShowExtensionHelp] = useState(false);
  const [isTemplateModalOpen, setIsTemplateModalOpen] = useState(false);
  const [selectedApplication, setSelectedApplication] = useState<ApplicationRecord | null>(null);
  const [toastNotice, setToastNotice] = useState<string | null>(null);

  const [autoApplyPref, setAutoApplyPref] = useState<AutoApplyStylePreference>(getStoredAutoApplyPreference);
  const activeAtsTemplate =
    ATS_CORE_SIX_TEMPLATES.find((t) => t.id === autoApplyPref.templateId) || ATS_CORE_SIX_TEMPLATES[0];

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
    } catch (_) {}
    return undefined;
  }, []);

  const [isExtensionConnected, setIsExtensionConnected] = useState(false);
  const [extensionVersion, setExtensionVersion] = useState('');
  const [engineState, setEngineState] = useState('idle');
  const [isPaused, setIsPaused] = useState(false);
  const [isBotRunning, setIsBotRunning] = useState(false);
  const [activeFeedTab, setActiveFeedTab] = useState<'live' | 'history'>('live');
  const [historySearch, setHistorySearch] = useState('');

  const [stats, setStats] = useState<AutoApplyStats>({
    applied: 0,
    failed: 0,
    skipped: 0,
    remaining: 30,
  });
  const [liveFeed, setLiveFeed] = useState<ActivityTimelineItem[]>([]);
  const [historyJobs, setHistoryJobs] = useState<ApplicationRecord[]>(() => {
    try {
      const saved = localStorage.getItem('jobmerge_auto_apply_history');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch (_) {}
    return [];
  });

  const showToast = (msg: string) => {
    setToastNotice(msg);
    setTimeout(() => setToastNotice(null), 4000);
  };

  const handleApplyPreset = (preset: StrategyPreset) => {
    setSelectedPresetId(preset.id);
    if (preset.titles?.length) setTargetJobTitles(preset.titles);
    if (preset.location?.length) setTargetLocations(preset.location);
    if (preset.portal) setTargetPortal(preset.portal);
    if (preset.datePosted) setDatePosted(preset.datePosted);
  };

  // Fetch applied history
  useEffect(() => {
    const fetchAppliedHistory = () => {
      const emailQuery = userProfile?.email ? `?email=${encodeURIComponent(userProfile.email)}` : '';
      fetch('/api/auto-apply/history' + emailQuery)
        .then((r) => r.json())
        .then((data) => {
          if (Array.isArray(data) && data.length > 0) {
            const mapped: ApplicationRecord[] = data.map((d: any, idx: number) => ({
              id: d.Job_ID || `hist-${idx}`,
              jobId: d.Job_ID,
              title: d.Title || 'Role',
              company: d.Company || 'Company',
              location: d.Work_Location || 'Remote',
              platform: (d.Platform as TargetPortal) || 'LinkedIn',
              appliedOn: d.Date_Applied || 'Recently',
              status: (d.Status as any) || 'Applied',
              jobLink: d.Job_Link || '#',
            }));
            setHistoryJobs((prev) => {
              const combined = [...prev];
              mapped.forEach((m) => {
                if (!combined.some((c) => c.jobId === m.jobId || (c.title === m.title && c.company === m.company))) {
                  combined.unshift(m);
                }
              });
              try {
                localStorage.setItem('jobmerge_auto_apply_history', JSON.stringify(combined));
              } catch (_) {}
              return combined;
            });
          }
        })
        .catch(() => null);
    };

    fetchAppliedHistory();
    window.addEventListener('JOBMERGE_JOB_APPLIED', fetchAppliedHistory);
    window.addEventListener('focus', fetchAppliedHistory);
    return () => {
      window.removeEventListener('JOBMERGE_JOB_APPLIED', fetchAppliedHistory);
      window.removeEventListener('focus', fetchAppliedHistory);
    };
  }, [userProfile?.email]);

  // Chrome Extension Ping & State Sync
  useEffect(() => {
    const handlePong = (e: Event) => {
      const detail = (e as CustomEvent).detail || {};
      setIsExtensionConnected(true);
      if (detail.version) setExtensionVersion(detail.version);
    };

    const handleReady = (e: Event) => {
      const detail = (e as CustomEvent).detail || {};
      setIsExtensionConnected(true);
      if (detail.version) setExtensionVersion(detail.version);
    };

    const handleStateChanged = (e: Event) => {
      const detail = (e as CustomEvent).detail || {};
      if (detail.state) {
        setEngineState(detail.state);
        setIsBotRunning(detail.state !== 'idle' && detail.state !== 'completed' && detail.state !== 'cancelled' && detail.state !== 'failed');
      }
      if (detail.log) {
        const now = new Date();
        const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        const status: ActivityTimelineItem['status'] =
          detail.status === 'Success' ? 'Success' : detail.status === 'Error' ? 'Error' : detail.status === 'Skipped' ? 'Skipped' : 'Processing';
        setLiveFeed((prev) => [
          {
            id: `ext-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
            timestamp: now.toISOString(),
            timeString: timeStr,
            action: detail.action || 'Processing Job',
            role: detail.jobTitle || targetJobTitles[0] || 'Role',
            company: detail.company || 'Employer',
            portal: (detail.platform as TargetPortal) || targetPortal,
            status,
            rawLog: detail.log,
          },
          ...prev,
        ].slice(0, 50));

        if (status === 'Success' && detail.jobTitle && detail.company) {
          const newRecord: ApplicationRecord = {
            id: detail.jobId || `app-${Date.now()}`,
            jobId: detail.jobId || `auto-${Date.now()}`,
            title: detail.jobTitle,
            company: detail.company,
            location: persona.currentCity || targetLocations[0] || 'Remote',
            platform: (detail.platform as TargetPortal) || targetPortal,
            appliedOn: `Today, ${timeStr}`,
            status: 'Applied',
            resumeUsed: persona.targetResumeName || persona.resumeFilename,
            jobLink: detail.url || '#',
          };
          setHistoryJobs((prev) => {
            if (prev.some((p) => p.jobId === newRecord.jobId)) return prev;
            const updated = [newRecord, ...prev];
            try {
              localStorage.setItem('jobmerge_auto_apply_history', JSON.stringify(updated));
            } catch (_) {}
            return updated;
          });
          onSyncApplications?.([
            {
              id: newRecord.id,
              jobId: newRecord.jobId || newRecord.id,
              jobTitle: newRecord.title,
              company: newRecord.company,
              appliedDate: 'Today',
              status: 'Applied',
              logoUrl: '',
            },
          ]);
        }
      }
      if (typeof detail.applied === 'number') {
        setStats((prev) => ({
          ...prev,
          applied: detail.applied,
          remaining: Math.max(0, totalApplicationsLimit - detail.applied),
        }));
      }
      if (typeof detail.failed === 'number') setStats((prev) => ({ ...prev, failed: detail.failed }));
      if (typeof detail.skipped === 'number') setStats((prev) => ({ ...prev, skipped: detail.skipped }));
    };

    const handleBotStarted = () => {
      setIsBotRunning(true);
      setIsPaused(false);
      setEngineState('initializing');
    };
    const handleBotStopped = () => {
      setIsBotRunning(false);
      setIsPaused(false);
      setEngineState('cancelled');
    };
    const handlePersonaUpdate = (e: Event) => {
      const customEvt = e as CustomEvent;
      if (customEvt.detail) setPersona((prev) => ({ ...prev, ...customEvt.detail }));
    };

    window.addEventListener('JOBMERGE_PONG', handlePong);
    window.addEventListener('JOBMERGE_EXTENSION_READY', handleReady);
    window.addEventListener('JOBMERGE_STATE_CHANGED', handleStateChanged);
    window.addEventListener('JOBMERGE_BOT_STARTED', handleBotStarted);
    window.addEventListener('JOBMERGE_BOT_STOPPED', handleBotStopped);
    window.addEventListener('JOBMERGE_PERSONA_UPDATE', handlePersonaUpdate);

    const checkDomReady = () => {
      const el = document.getElementById('jobmerge-sync-auth');
      if (el?.getAttribute('data-extension-ready') === 'true') {
        setIsExtensionConnected(true);
        const ver = el.getAttribute('data-extension-version');
        if (ver) setExtensionVersion(ver);
      }
    };
    checkDomReady();
    window.dispatchEvent(new CustomEvent('JOBMERGE_PING'));
    const pingInterval = setInterval(() => {
      checkDomReady();
      window.dispatchEvent(new CustomEvent('JOBMERGE_PING'));
    }, 3000);

    return () => {
      window.removeEventListener('JOBMERGE_PONG', handlePong);
      window.removeEventListener('JOBMERGE_EXTENSION_READY', handleReady);
      window.removeEventListener('JOBMERGE_STATE_CHANGED', handleStateChanged);
      window.removeEventListener('JOBMERGE_BOT_STARTED', handleBotStarted);
      window.removeEventListener('JOBMERGE_BOT_STOPPED', handleBotStopped);
      window.removeEventListener('JOBMERGE_PERSONA_UPDATE', handlePersonaUpdate);
      clearInterval(pingInterval);
    };
  }, [totalApplicationsLimit, targetPortal, targetJobTitles, targetLocations, persona, onSyncApplications]);

  // Backend Status Polling & SSE Stream
  useEffect(() => {
    const fetchStatus = async () => {
      try {
        const res = await fetch('/api/auto-apply/status');
        if (res.ok) {
          const data = await res.json();
          setIsBotRunning(data.isRunning);
          if (data.stats) {
            setStats({
              applied: data.stats.applied || 0,
              failed: data.stats.failed || 0,
              skipped: data.stats.skipped || 0,
              remaining: Math.max(0, totalApplicationsLimit - (data.stats.applied || 0)),
            });
          }
        }
      } catch (_) {}
    };
    fetchStatus();
    const interval = setInterval(fetchStatus, 3000);

    let eventSource: EventSource | null = null;
    try {
      if (typeof window !== 'undefined' && 'EventSource' in window) {
        eventSource = new EventSource('/api/auto-apply/live-stream');
        eventSource.onmessage = (event) => {
          try {
            const data = JSON.parse(event.data);
            if (data.status) {
              const lowerStatus = data.status.toLowerCase();
              setIsBotRunning(lowerStatus === 'applying' || lowerStatus === 'running');
              setEngineState(lowerStatus);
            }
            if (data.log) {
              const now = new Date();
              const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
              const isSuccess = data.log.includes('Successfully applied') || data.log.includes('Applied');
              const isError = data.log.includes('failed') || data.log.includes('Error');
              const isSkipped = data.log.includes('Skipped');
              const status: ActivityTimelineItem['status'] = isSuccess
                ? 'Success'
                : isError
                ? 'Error'
                : isSkipped
                ? 'Skipped'
                : 'Processing';

              setLiveFeed((prev) => [
                {
                  id: `feed-sse-${Date.now()}-${Math.random().toString(36).substring(2, 5)}`,
                  timestamp: now.toISOString(),
                  timeString: timeStr,
                  action: isSuccess ? 'Application Submitted' : isError ? 'Application Failed' : isSkipped ? 'Job Skipped' : 'Scanning Portals',
                  role: data.jobTitle || targetJobTitles[0] || 'Software Engineer',
                  company: data.company || 'Employer',
                  portal: (data.platform as TargetPortal) || targetPortal,
                  status,
                  rawLog: data.log,
                },
                ...prev,
              ].slice(0, 50));
            }
          } catch (_) {}
        };
      }
    } catch (_) {}

    return () => {
      clearInterval(interval);
      if (eventSource) eventSource.close();
    };
  }, [totalApplicationsLimit, targetPortal, targetJobTitles]);

  function buildPortalSearchUrl(portal: string, keyword: string, location: string): string {
    const k = encodeURIComponent(keyword || 'Software Engineer');
    const l = encodeURIComponent(location || 'Bengaluru, India');
    switch (portal) {
      case 'Indeed':
        return `https://www.indeed.com/jobs?q=${k}&l=${l}`;
      case 'Naukri':
        return `https://www.naukri.com/${k.toLowerCase()}-jobs-in-${l.toLowerCase()}`;
      case 'Unstop':
        return `https://unstop.com/jobs?searchTerm=${k}`;
      case 'Glassdoor':
        return `https://www.glassdoor.com/Job/jobs.htm?sc.keyword=${k}&locT=C&locKeyword=${l}`;
      case 'LinkedIn':
      default:
        return `https://www.linkedin.com/jobs/search/?keywords=${k}&location=${l}&f_AL=true`;
    }
  }

  const handleLaunchAutomation = async () => {
    const isMobile =
      typeof window !== 'undefined' &&
      /Android|iPhone|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);

    if (isMobile) {
      try {
        localStorage.setItem('jobmerge_target_portal', targetPortal);
        localStorage.setItem('jobmerge_auto_apply_persona', JSON.stringify(persona));
      } catch (_) {}
      showToast('Chrome Auto-Apply runs on desktop. Your form answers and target preferences are saved.');
      return;
    }

    const targetUrl = buildPortalSearchUrl(
      targetPortal,
      targetJobTitles[0] || 'Software Engineer',
      targetLocations[0] || 'Bengaluru, India'
    );

    try {
      localStorage.setItem('jobmerge_target_portal', targetPortal);
      localStorage.setItem('jobmerge_auto_apply_persona', JSON.stringify(persona));
      localStorage.setItem('jobmerge_auto_apply_running', 'true');
    } catch (_) {}

    const candidatePayload = {
      ...persona,
      phone: persona.phoneNumber,
      city: persona.currentCity,
      skills: userProfile?.skills || ['React', 'JavaScript', 'TypeScript', 'Node.js'],
      website: persona.websiteUrl,
      linkedIn: persona.linkedinUrl,
      email: userProfile?.email || '',
      preferredTemplateId: autoApplyPref.templateId,
      preferredTemplateName: activeAtsTemplate.name,
      preferredTemplateColor: autoApplyPref.color,
      preferredTemplateFont: autoApplyPref.fontFamily,
      resumeFilename: persona.targetResumeName || persona.resumeFilename,
      targetResumeName: persona.targetResumeName || persona.resumeFilename,
      resumeStrategy: persona.resumeStrategy || 'single_master',
      resumeData: candidateMasterData || null,
    };

    window.dispatchEvent(
      new CustomEvent('JOBMERGE_START_BOT', {
        detail: {
          keyword: targetJobTitles.join(', '),
          location: targetLocations.join(', '),
          limit: totalApplicationsLimit,
          portal: targetPortal,
          targetUrl,
          userEmail: userProfile?.email || '',
          userInfo: candidatePayload,
          filters: { easyApplyOnly, datePosted },
        },
      })
    );

    try {
      window.open(targetUrl, '_blank');
    } catch (_) {}

    setIsBotRunning(true);
    setIsPaused(false);
    setEngineState('initializing');
    setActiveFeedTab('live');
    showToast(`Opening ${targetPortal} in a new tab. Auto-Apply is starting.`);

    fetch('/api/auto-apply/start', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        portal: targetPortal,
        searchTerms: targetJobTitles,
        searchLocation: targetLocations.join(', '),
        easyApplyOnly,
        datePosted,
        safetyConfig: { switchNumber: 30, totalApplicationsLimit },
        userInfo: candidatePayload,
      }),
    }).catch(() => null);
  };

  const handlePauseBot = () => {
    window.dispatchEvent(new CustomEvent('JOBMERGE_PAUSE_BOT'));
    setIsPaused(true);
    setEngineState('paused');
    showToast('Auto-Apply paused.');
  };

  const handleResumeBot = () => {
    window.dispatchEvent(new CustomEvent('JOBMERGE_RESUME_BOT'));
    setIsPaused(false);
    setEngineState('scanning');
    showToast('Auto-Apply resumed.');
  };

  const handleStopBot = () => {
    window.dispatchEvent(new CustomEvent('JOBMERGE_STOP_BOT'));
    setIsBotRunning(false);
    setIsPaused(false);
    setEngineState('cancelled');
    showToast('Auto-Apply stopped.');
    fetch('/api/auto-apply/stop', { method: 'POST' }).catch(() => null);
  };

  const handleInitiateStartFlow = () => {
    const isCompleted =
      persona.screeningCompleted ||
      Boolean(persona.firstName && persona.phoneNumber && persona.currentCity) ||
      (typeof window !== 'undefined' && localStorage.getItem('jobmerge_screening_completed') === 'true');

    if (!isCompleted) {
      setStartOnFormSave(true);
      setIsFormDrawerOpen(true);
    } else {
      handleLaunchAutomation();
    }
  };

  const isFormReady = Boolean(persona.firstName && persona.phoneNumber && persona.currentCity);
  const progressPct = totalApplicationsLimit > 0 ? Math.min(100, Math.round((stats.applied / totalApplicationsLimit) * 100)) : 0;

  const filteredHistory = useMemo(() => {
    const q = historySearch.trim().toLowerCase();
    if (!q) return historyJobs;
    return historyJobs.filter(
      (j) =>
        j.title.toLowerCase().includes(q) ||
        j.company.toLowerCase().includes(q) ||
        j.platform.toLowerCase().includes(q)
    );
  }, [historyJobs, historySearch]);

  return (
    <div className="w-full max-w-7xl mx-auto space-y-6 text-black pb-12">
      {/* Toast Notice */}
      {toastNotice && (
        <div className="fixed bottom-5 right-5 z-50 bg-black text-white px-4 py-2.5 rounded-full text-xs font-semibold border border-[#FF5400]/50">
          {toastNotice}
        </div>
      )}

      {/* ===================================================================== */}
      {/* 1. TOP CONTROL BAR */}
      {/* ===================================================================== */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-5 border-b border-black/10">
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-black/10 text-[11px] font-bold uppercase tracking-[0.14em] text-black">
              <span className={`w-2 h-2 rounded-full ${isExtensionConnected ? 'bg-[#FF5400]' : 'bg-black/30'}`} />
              {isExtensionConnected
                ? `Extension Connected${extensionVersion ? ` v${extensionVersion}` : ''}`
                : 'Extension Not Detected'}
            </span>
            {!isExtensionConnected && (
              <WaterButton
                onClick={() => setShowExtensionHelp(true)}
                className="text-xs font-bold text-[#FF5400] hover:underline cursor-pointer"
              >
                Connect Extension →
              </WaterButton>
            )}
          </div>

          <h1
            className="text-4xl sm:text-5xl font-extrabold uppercase tracking-tight text-black leading-[0.95]"
            style={{ fontFamily: '"Barlow Condensed", Inter, sans-serif' }}
          >
            AUTO APPLY <span className="text-[#FF5400]">ENGINE</span>
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="px-4 py-2 rounded-full bg-white border border-black/10 text-xs font-mono font-bold text-black">
            {stats.applied} / {totalApplicationsLimit} RUN
          </div>

          {!isBotRunning ? (
            <WaterButton
              onClick={handleInitiateStartFlow}
              className="group inline-flex items-center gap-2.5 pl-5 pr-2.5 py-2.5 min-h-[44px] bg-black hover:bg-[#FF5400] active:scale-[0.98] text-white text-xs sm:text-sm font-bold rounded-full transition-all cursor-pointer"
            >
              <Play className="w-3.5 h-3.5 fill-current" />
              <span>Start Auto-Apply</span>
              <span className="w-7 h-7 rounded-full bg-[#FF5400] group-hover:bg-black text-white flex items-center justify-center transition-colors">
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </WaterButton>
          ) : (
            <div className="flex items-center gap-2">
              {isPaused ? (
                <WaterButton
                  onClick={handleResumeBot}
                  className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[44px] bg-[#FF5400] text-white text-xs font-bold rounded-full cursor-pointer"
                >
                  <Play className="w-3.5 h-3.5 fill-current" />
                  <span>Resume</span>
                </WaterButton>
              ) : (
                <WaterButton
                  onClick={handlePauseBot}
                  className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[44px] bg-white border border-black/15 text-black text-xs font-bold rounded-full cursor-pointer"
                >
                  <Pause className="w-3.5 h-3.5" />
                  <span>Pause</span>
                </WaterButton>
              )}
              <WaterButton
                onClick={handleStopBot}
                className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[44px] bg-black text-white text-xs font-bold rounded-full cursor-pointer"
              >
                <Square className="w-3.5 h-3.5 fill-current" />
                <span>Stop</span>
              </WaterButton>
            </div>
          )}
        </div>
      </div>

      {/* ===================================================================== */}
      {/* 2. 2-COLUMN COCKPIT: TARGET & RULES (4) + LIVE FEED & HISTORY (8) */}
      {/* ===================================================================== */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* LEFT COLUMN: Target & Form Rules */}
        <div className="lg:col-span-4 bg-white rounded-3xl border border-black/10 divide-y divide-black/10 overflow-hidden">
          {/* 1. Portal Selector */}
          <div className="p-5 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#5c5652]">
                01 — Target Portal
              </span>
              <select
                value={selectedPresetId}
                onChange={(e) => {
                  const found = STRATEGY_PRESETS.find((p) => p.id === e.target.value);
                  if (found) handleApplyPreset(found);
                }}
                aria-label="Strategy preset"
                className="text-[11px] font-semibold bg-[#EBEAE6] text-black px-2.5 py-1 rounded-full border border-black/10 focus:outline-none cursor-pointer"
              >
                {STRATEGY_PRESETS.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name.split(' (')[0]}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {PORTALS.map((portal) => {
                const active = targetPortal === portal;
                return (
                  <button
                    key={portal}
                    type="button"
                    onClick={() => setTargetPortal(portal)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#FF5400] text-white'
                        : 'bg-[#EBEAE6]/70 text-black hover:bg-[#F9E2E1]'
                    }`}
                  >
                    {portal}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 2. Target Roles & Locations */}
          <div className="p-5 space-y-4">
            <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#5c5652] block">
              02 — Roles &amp; Locations
            </span>

            {/* Roles */}
            <div className="space-y-2">
              <div className="flex flex-wrap gap-1.5">
                {targetJobTitles.map((title) => (
                  <span
                    key={title}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#F9E2E1] text-black text-xs font-semibold"
                  >
                    <span>{title}</span>
                    <button
                      type="button"
                      onClick={() => setTargetJobTitles((prev) => prev.filter((t) => t !== title))}
                      className="text-black/60 hover:text-black cursor-pointer"
                      aria-label={`Remove ${title}`}
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                ))}
              </div>
              <div className="flex gap-1.5">
                <input
                  type="text"
                  value={roleInput}
                  onChange={(e) => setRoleInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && roleInput.trim()) {
                      e.preventDefault();
                      if (!targetJobTitles.includes(roleInput.trim())) {
                        setTargetJobTitles((prev) => [...prev, roleInput.trim()]);
                      }
                      setRoleInput('');
                    }
                  }}
                  placeholder="Add job title + Enter"
                  className="flex-1 min-w-0 px-3 py-1.5 rounded-full border border-black/15 text-xs text-black focus:outline-none focus:border-[#FF5400]"
                />
                <button
                  type="button"
                  onClick={() => {
                    if (roleInput.trim() && !targetJobTitles.includes(roleInput.trim())) {
                      setTargetJobTitles((prev) => [...prev, roleInput.trim()]);
                      setRoleInput('');
                    }
                  }}
                  aria-label="Add role"
                  className="w-8 h-8 rounded-full bg-black text-white flex items-center justify-center shrink-0 cursor-pointer hover:bg-[#FF5400]"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Locations */}
            <div className="space-y-2">
              <div className="flex flex-wrap gap-1.5">
                {targetLocations.map((loc) => (
                  <span
                    key={loc}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#EBEAE6] text-black text-xs font-semibold"
                  >
                    <span>{loc}</span>
                    <button
                      type="button"
                      onClick={() => setTargetLocations((prev) => prev.filter((l) => l !== loc))}
                      className="text-black/60 hover:text-black cursor-pointer"
                      aria-label={`Remove ${loc}`}
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                ))}
              </div>
              <div className="flex gap-1.5">
                <input
                  type="text"
                  value={locationInput}
                  onChange={(e) => setLocationInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && locationInput.trim()) {
                      e.preventDefault();
                      if (!targetLocations.includes(locationInput.trim())) {
                        setTargetLocations((prev) => [...prev, locationInput.trim()]);
                      }
                      setLocationInput('');
                    }
                  }}
                  placeholder="Add location + Enter"
                  className="flex-1 min-w-0 px-3 py-1.5 rounded-full border border-black/15 text-xs text-black focus:outline-none focus:border-[#FF5400]"
                />
                <button
                  type="button"
                  onClick={() => {
                    if (locationInput.trim() && !targetLocations.includes(locationInput.trim())) {
                      setTargetLocations((prev) => [...prev, locationInput.trim()]);
                      setLocationInput('');
                    }
                  }}
                  aria-label="Add location"
                  className="w-8 h-8 rounded-full bg-black text-white flex items-center justify-center shrink-0 cursor-pointer hover:bg-[#FF5400]"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>

          {/* 3. Resume & Run Limits */}
          <div className="p-5 space-y-4">
            <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#5c5652] block">
              03 — Resume &amp; Limits
            </span>

            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 min-w-0">
                <FileText className="w-4 h-4 text-[#FF5400] shrink-0" />
                <div className="min-w-0">
                  <p className="text-xs font-bold text-black truncate">{activeAtsTemplate.name}</p>
                  <p className="text-[11px] text-[#5c5652]">ATS Master Style</p>
                </div>
              </div>
              <WaterButton
                onClick={() => setIsTemplateModalOpen(true)}
                className="px-3 py-1 rounded-full bg-[#EBEAE6] hover:bg-black text-black hover:text-white text-[11px] font-bold transition-colors cursor-pointer shrink-0"
              >
                Change
              </WaterButton>
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs font-bold">
                <span className="text-[#5c5652]">Max Applications</span>
                <span className="font-mono text-black">{totalApplicationsLimit}</span>
              </div>
              <input
                type="range"
                min={5}
                max={100}
                step={5}
                value={totalApplicationsLimit}
                onChange={(e) => {
                  const val = Number(e.target.value);
                  setTotalApplicationsLimit(val);
                  setStats((prev) => ({ ...prev, remaining: Math.max(0, val - prev.applied) }));
                }}
                className="w-full accent-[#FF5400] cursor-pointer"
              />
            </div>

            <label className="flex items-center justify-between text-xs font-bold text-black cursor-pointer">
              <span>Easy Apply Only</span>
              <input
                type="checkbox"
                checked={easyApplyOnly}
                onChange={(e) => setEasyApplyOnly(e.target.checked)}
                className="w-4 h-4 accent-[#FF5400] cursor-pointer"
              />
            </label>
          </div>

          {/* 4. Form Answers Readiness */}
          <div className="p-5 flex items-center justify-between gap-3 bg-[#F9E2E1]/40">
            <div className="min-w-0">
              <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#FF5400] block">
                04 — Form Answers
              </span>
              <p className="text-xs font-bold text-black mt-0.5 truncate">
                {isFormReady ? 'Ready for autofill' : 'Missing contact or location'}
              </p>
            </div>
            <WaterButton
              onClick={() => {
                setStartOnFormSave(false);
                setIsFormDrawerOpen(true);
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-black hover:bg-[#FF5400] text-white text-xs font-bold transition-colors cursor-pointer shrink-0"
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>Edit Answers</span>
            </WaterButton>
          </div>
        </div>

        {/* RIGHT COLUMN: Stats Strip + Tabbed Live/History Feed */}
        <div className="lg:col-span-8 space-y-5">
          {/* 3-Stat Strip */}
          <div className="bg-white rounded-3xl border border-black/10 grid grid-cols-3 divide-x divide-black/10">
            <div className="p-5">
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#5c5652]">Applied</p>
              <p className="text-2xl sm:text-3xl font-extrabold font-mono text-black mt-1 tabular-nums">
                {stats.applied}
              </p>
            </div>
            <div className="p-5">
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#5c5652]">Skipped</p>
              <p className="text-2xl sm:text-3xl font-extrabold font-mono text-black mt-1 tabular-nums">
                {stats.skipped}
              </p>
            </div>
            <div className="p-5">
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#5c5652]">Remaining</p>
              <p className="text-2xl sm:text-3xl font-extrabold font-mono text-[#FF5400] mt-1 tabular-nums">
                {stats.remaining}
              </p>
            </div>
          </div>

          {/* Live Run Progress Bar (when active or has progress) */}
          {(isBotRunning || stats.applied > 0) && (
            <div className="bg-white rounded-2xl border border-black/10 p-4 space-y-2">
              <div className="flex items-center justify-between text-xs font-bold">
                <span className="uppercase tracking-wider text-black">
                  Engine: <span className="text-[#FF5400]">{engineState.replace(/_/g, ' ')}</span>
                </span>
                <span className="font-mono text-black">{progressPct}%</span>
              </div>
              <div className="h-2 w-full rounded-full bg-[#EBEAE6] overflow-hidden">
                <div
                  className="h-full bg-[#FF5400] rounded-full transition-all duration-300"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
            </div>
          )}

          {/* Tabbed Feed Container */}
          <div className="bg-white rounded-3xl border border-black/10 overflow-hidden">
            {/* Tab Bar */}
            <div className="px-5 py-3.5 border-b border-black/10 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-1.5 p-1 rounded-full bg-[#EBEAE6]">
                <button
                  type="button"
                  onClick={() => setActiveFeedTab('live')}
                  className={`px-4 py-1.5 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                    activeFeedTab === 'live' ? 'bg-black text-white' : 'text-black/70 hover:text-black'
                  }`}
                >
                  Live Run ({liveFeed.length})
                </button>
                <button
                  type="button"
                  onClick={() => setActiveFeedTab('history')}
                  className={`px-4 py-1.5 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                    activeFeedTab === 'history' ? 'bg-black text-white' : 'text-black/70 hover:text-black'
                  }`}
                >
                  Applied History ({historyJobs.length})
                </button>
              </div>

              {activeFeedTab === 'history' && (
                <div className="relative w-full sm:w-64">
                  <Search className="w-3.5 h-3.5 text-[#5c5652] absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={historySearch}
                    onChange={(e) => setHistorySearch(e.target.value)}
                    placeholder="Filter history..."
                    className="w-full pl-8 pr-3 py-1.5 rounded-full border border-black/15 text-xs text-black focus:outline-none focus:border-[#FF5400]"
                  />
                </div>
              )}
            </div>

            {/* Feed Body */}
            <div className="divide-y divide-black/10 max-h-[520px] overflow-y-auto">
              {activeFeedTab === 'live' ? (
                liveFeed.length === 0 ? (
                  <div className="p-10 text-center space-y-3">
                    <p
                      className="text-2xl font-extrabold uppercase text-black"
                      style={{ fontFamily: '"Barlow Condensed", Inter, sans-serif' }}
                    >
                      READY TO RUN ON {targetPortal.toUpperCase()}
                    </p>
                    <p className="text-xs sm:text-sm text-[#5c5652] max-w-md mx-auto">
                      Verify your target roles and form answers on the left, then click Start Auto-Apply to stream live submissions here.
                    </p>
                  </div>
                ) : (
                  liveFeed.map((item, idx) => (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.2, delay: Math.min(idx * 0.03, 0.2) }}
                      className="px-5 py-4 flex items-center justify-between gap-4 hover:bg-[#EBEAE6]/40 transition-colors"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        {item.status === 'Success' ? (
                          <CheckCircle2 className="w-4 h-4 text-[#FF5400] shrink-0" />
                        ) : item.status === 'Error' ? (
                          <AlertCircle className="w-4 h-4 text-black shrink-0" />
                        ) : (
                          <Clock className="w-4 h-4 text-[#5c5652] shrink-0" />
                        )}
                        <div className="min-w-0">
                          <p className="text-xs sm:text-sm font-bold text-black truncate">
                            {item.role} — {item.company}
                          </p>
                          <p className="text-[11px] text-[#5c5652] truncate">
                            {item.action} · {item.portal} · {item.timeString}
                          </p>
                        </div>
                      </div>
                      <span
                        className={`px-2.5 py-1 rounded-full text-[11px] font-bold shrink-0 ${
                          item.status === 'Success'
                            ? 'bg-[#F9E2E1] text-[#FF5400]'
                            : 'bg-[#EBEAE6] text-black'
                        }`}
                      >
                        {item.status}
                      </span>
                    </motion.div>
                  ))
                )
              ) : filteredHistory.length === 0 ? (
                <div className="p-10 text-center space-y-2">
                  <p className="text-sm font-bold text-black">No applications recorded yet</p>
                  <p className="text-xs text-[#5c5652]">
                    Submitted roles from your Auto-Apply runs appear here automatically.
                  </p>
                </div>
              ) : (
                filteredHistory.map((job) => (
                  <div
                    key={job.id}
                    onClick={() => setSelectedApplication(job)}
                    className="px-5 py-4 flex items-center justify-between gap-4 hover:bg-[#EBEAE6]/40 transition-colors cursor-pointer group"
                  >
                    <div className="min-w-0">
                      <p className="text-xs sm:text-sm font-bold text-black group-hover:text-[#FF5400] truncate transition-colors">
                        {job.title}
                      </p>
                      <p className="text-[11px] text-[#5c5652] truncate">
                        {job.company} · {job.platform} · {job.appliedOn}
                      </p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <span className="px-2.5 py-1 rounded-full bg-[#F9E2E1] text-black text-[11px] font-bold">
                        {job.status}
                      </span>
                      <ExternalLink className="w-3.5 h-3.5 text-black/40 group-hover:text-[#FF5400]" />
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Drawers & Modals */}
      <FormAnswersDrawer
        isOpen={isFormDrawerOpen}
        onClose={() => setIsFormDrawerOpen(false)}
        persona={persona}
        onUpdatePersona={updatePersona}
        startOnSave={startOnFormSave}
        onSaveAndContinue={handleLaunchAutomation}
      />

      <ApplicationDetailDrawer
        application={selectedApplication}
        onClose={() => setSelectedApplication(null)}
        persona={persona}
      />

      <ExtensionHelpModal
        isOpen={showExtensionHelp}
        onClose={() => setShowExtensionHelp(false)}
        onRetry={() => {
          window.dispatchEvent(new CustomEvent('JOBMERGE_PING'));
          setShowExtensionHelp(false);
        }}
      />

      <AutoApplyTemplateSelectorModal
        isOpen={isTemplateModalOpen}
        onClose={() => setIsTemplateModalOpen(false)}
        candidateResumeData={candidateMasterData}
        onSavedPreference={(newPref) => setAutoApplyPref(newPref)}
      />
    </div>
  );
}
