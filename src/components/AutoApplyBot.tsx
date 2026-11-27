import React, { useState, useEffect, useMemo } from 'react';
import { 
  Sparkles, Square, Lock, Bell, CheckCircle2, ShieldCheck, Zap, ArrowRight, FileText, Check, Download, Laptop, ExternalLink, Clock, Sliders
} from 'lucide-react';
import { JobApplication, UserProfile, PLAN_LIMITS } from '../types';
import AutoApplyTemplateSelectorModal from './dashboard/AutoApplyTemplateSelectorModal';
import { 
  ATS_CORE_SIX_TEMPLATES, 
  getStoredAutoApplyPreference, 
  AutoApplyStylePreference 
} from '../data/atsCoreTemplates';

import { 
  TargetPortal, PORTAL_CONFIGS, STRATEGY_PRESETS, 
  AutoApplyPersona, AutoApplyStats, 
  ActivityTimelineItem, ApplicationRecord,
  StrategyPreset, AutoApplyTab
} from './autoapply/types';
import AutoApplySimpleDashboard from './autoapply/AutoApplySimpleDashboard';
import AutoApplySetupModal from './autoapply/AutoApplySetupModal';
import ApplicationDetailDrawer from './autoapply/ApplicationDetailDrawer';
import ExtensionHelpModal from './autoapply/ExtensionHelpModal';
import ResumeIoScreeningWizardModal from './autoapply/ResumeIoScreeningWizardModal';
import AutoApplyPreflightDrawer from './autoapply/AutoApplyPreflightDrawer';
import AutoApplyEarlyAccessBanner from './autoapply/AutoApplyEarlyAccessBanner';
import AutoApplyEarlyAccessModal from './autoapply/AutoApplyEarlyAccessModal';
import { WaterButton } from './ui/WaterButton';

export type { TargetPortal } from './autoapply/types';

interface AutoApplyBotProps {
  userProfile?: UserProfile;
  onSyncApplications: (newApps: JobApplication[]) => void;
  onOpenPricing?: () => void;
  onNavigateToResumeStudio?: () => void;
}

export default function AutoApplyBot({ 
  userProfile, 
  onSyncApplications, 
  onOpenPricing,
  onNavigateToResumeStudio
}: AutoApplyBotProps) {
  // Early Access Program State
  const [isEarlyAccessModalOpen, setIsEarlyAccessModalOpen] = useState<boolean>(false);
  const [earlyAccessStatus, setEarlyAccessStatus] = useState<'none' | 'pending' | 'approved' | 'rejected'>('none');
  const [activeView, setActiveView] = useState<'announcement' | 'dashboard'>('dashboard');

  // Query early access status for candidate on mount / userProfile change
  useEffect(() => {
    const candidateEmail = userProfile?.email || 
      (typeof window !== 'undefined' ? localStorage.getItem('jobmerge_user_email') || localStorage.getItem('jobmerge_early_access_email') : null);
    
    if (candidateEmail) {
      fetch(`/api/auto-apply/early-access?email=${encodeURIComponent(candidateEmail)}`)
        .then(r => r.json())
        .then(data => {
          if (data.status) {
            setEarlyAccessStatus(data.status);
            if (data.status === 'approved') {
              // Approved cohort members default to dashboard or can toggle
              setActiveView('dashboard');
            }
          }
        })
        .catch(() => {});
    }
  }, [userProfile?.email]);
  // Target Portal Selection State
  const [targetPortal, setTargetPortal] = useState<TargetPortal>(() => {
    try {
      if (typeof window !== 'undefined') {
        return (localStorage.getItem('jobmerge_target_portal') as any) || 'LinkedIn';
      }
    } catch (_) {}
    return 'LinkedIn';
  });

  // Target Job Titles & Locations Tag State
  const [targetJobTitles, setTargetJobTitles] = useState<string[]>([
    'Software Engineer', 'Full Stack Developer', 'React Developer'
  ]);
  const [targetLocations, setTargetLocations] = useState<string[]>([
    'Bengaluru', 'India'
  ]);

  // Filters & Limits State
  const [easyApplyOnly, setEasyApplyOnly] = useState<boolean>(true);
  const [datePosted, setDatePosted] = useState<string>('Past week');
  const [switchNumber, setSwitchNumber] = useState<number>(30);
  const [totalApplicationsLimit, setTotalApplicationsLimit] = useState<number>(30);
  const [botStartTime, setBotStartTime] = useState<string | null>(null);
  const [selectedPresetId, setSelectedPresetId] = useState<string>('intern-student');

  const handleApplyPreset = (preset: StrategyPreset) => {
    setSelectedPresetId(preset.id);
    if (preset.titles && preset.titles.length > 0) setTargetJobTitles(preset.titles);
    if (preset.location && preset.location.length > 0) setTargetLocations(preset.location);
    if (preset.portal) setTargetPortal(preset.portal);
    if (preset.datePosted) setDatePosted(preset.datePosted);
    if (preset.candidateType) updatePersona({ candidateType: preset.candidateType });
    showToast(`🎯 Applied Preset: ${preset.name}`);
  };

  const handleSaveCustomPreset = (name: string) => {
    showToast(`💾 Saved custom preset "${name}"`);
  };

  const handleExportHistoryCSV = () => {
    if (historyJobs.length === 0) {
      showToast('No applications to export yet.');
      return;
    }
    const headers = ['Title', 'Company', 'Location', 'Platform', 'Status', 'Date Applied', 'Job Link'];
    const rows = historyJobs.map(j => [
      `"${(j.title || '').replace(/"/g, '""')}"`,
      `"${(j.company || '').replace(/"/g, '""')}"`,
      `"${(j.location || '').replace(/"/g, '""')}"`,
      `"${j.platform || ''}"`,
      `"${j.status || ''}"`,
      `"${j.appliedOn || ''}"`,
      `"${j.jobLink || ''}"`
    ]);
    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `jobmerge_applications_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast('📥 Downloaded application history CSV');
  };

  // Persona State for Form Auto-Fill
  const loadSavedPersona = (): AutoApplyPersona => {
    try {
      const saved = localStorage.getItem('jobmerge_auto_apply_persona');
      if (saved) return JSON.parse(saved);
    } catch (e) {}

    const defaultResumeName = userProfile?.name && userProfile.name !== 'Candidate'
      ? `${userProfile.name.trim().replace(/\s+/g, '_')}_Resume.pdf`
      : 'Candidate_Resume.pdf';

    return {
      candidateType: 'experienced',
      graduationYear: '2026',
      isCurrentlyEnrolled: 'No',
      internshipAvailability: 'Yes',
      gpaScore: '8.0 CGPA',
      firstName: userProfile?.name?.split(' ')[0] || 'Candidate',
      lastName: userProfile?.name?.split(' ').slice(1).join(' ') || '',
      phoneNumber: userProfile?.phone || '',
      phoneCountryCode: '+91',
      currentCity: userProfile?.location || 'Bengaluru, India',
      postalCode: '560001',
      experienceYears: userProfile?.experienceYears?.toString() || '2',
      currentCtc: '800000',
      desiredSalary: '1200000',
      noticePeriod: '30',
      legallyAuthorized: 'Yes',
      requireVisa: 'No',
      comfortableCommute: 'Yes',
      willingToRelocate: 'Yes',
      educationLevel: "Bachelor's Degree",
      englishProficiency: 'Professional',
      websiteUrl: userProfile?.portfolio || '',
      linkedinUrl: userProfile?.linkedin || '',
      targetResumeName: defaultResumeName,
      resumeFilename: defaultResumeName,
      // Default to "Discard & Continue" to instantly clear post-apply popups on LinkedIn
      popupDismissAction: 'discard',
      // Category 1: "Single Resume for All Jobs" mode | Category 2: "Tailored Resume Per Job" mode
      resumeStrategy: 'single_master',
    };
  };

  const [persona, setPersona] = useState<AutoApplyPersona>(loadSavedPersona);

  const updatePersona = (updates: Partial<AutoApplyPersona>) => {
    setPersona(prev => {
      const next = { ...prev, ...updates };
      try {
        localStorage.setItem('jobmerge_auto_apply_persona', JSON.stringify(next));
      } catch (_) {}
      return next;
    });
  };

  // Centered Setup Modal State
  const [isSetupModalOpen, setIsSetupModalOpen] = useState<boolean>(false);
  const [isScreeningModalOpen, setIsScreeningModalOpen] = useState<boolean>(false);
  const [isPreflightDrawerOpen, setIsPreflightDrawerOpen] = useState<boolean>(false);
  const [showDisconnectHelp, setShowDisconnectHelp] = useState<boolean>(false);
  const [isTemplateModalOpen, setIsTemplateModalOpen] = useState<boolean>(false);
  const [selectedApplication, setSelectedApplication] = useState<ApplicationRecord | null>(null);
  const [toastNotice, setToastNotice] = useState<string | null>(null);

  // ATS Style Preference State
  const [autoApplyPref, setAutoApplyPref] = useState<AutoApplyStylePreference>(getStoredAutoApplyPreference);
  const activeAtsTemplate = ATS_CORE_SIX_TEMPLATES.find(t => t.id === autoApplyPref.templateId) || ATS_CORE_SIX_TEMPLATES[0];

  // Retrieve candidate's active master resume if available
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

  // Chrome Extension Presence & State Machine Integration
  const [isExtensionConnected, setIsExtensionConnected] = useState<boolean>(false);
  const [extensionVersion, setExtensionVersion] = useState<string>('');
  const [engineState, setEngineState] = useState<string>('idle');
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const [isBotRunning, setIsBotRunning] = useState<boolean>(false);
  const [currentJobProcessing, setCurrentJobProcessing] = useState<{ title?: string; company?: string; location?: string; id?: string; url?: string } | null>(null);

  // Real Stats & Real Live Feed (ZERO fake mock rows)
  const [stats, setStats] = useState<AutoApplyStats>({ 
    applied: 0, 
    failed: 0, 
    skipped: 0, 
    remaining: 30 
  });
  const [rawLogs, setRawLogs] = useState<string[]>([]);
  const [liveFeed, setLiveFeed] = useState<ActivityTimelineItem[]>([]);

  // Real Historical Applications (Loaded from localStorage & /api/auto-apply/history)
  const [historyJobs, setHistoryJobs] = useState<ApplicationRecord[]>(() => {
    try {
      const saved = localStorage.getItem('jobmerge_auto_apply_history');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch (e) {}
    return [];
  });

  // Fetch real applied history from backend & local on mount and on window focus/event
  useEffect(() => {
    const fetchAppliedHistory = () => {
      try {
        const saved = localStorage.getItem('jobmerge_auto_apply_history');
        if (saved) {
          const parsed = JSON.parse(saved);
          if (Array.isArray(parsed) && parsed.length > 0) {
            setHistoryJobs(parsed);
          }
        }
      } catch (_) {}

      const emailQuery = userProfile?.email ? `?email=${encodeURIComponent(userProfile.email)}` : '';
      fetch('/api/auto-apply/history' + emailQuery)
        .then(r => r.json())
        .then(data => {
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
              jobLink: d.Job_Link || '#'
            }));
            setHistoryJobs(prev => {
              const combined = [...prev];
              mapped.forEach(m => {
                if (!combined.some(c => c.jobId === m.jobId || (c.title === m.title && c.company === m.company))) {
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
  }, []);

  const showToast = (msg: string) => {
    setToastNotice(msg);
    setTimeout(() => setToastNotice(null), 4000);
  };

  // Tag manipulation handlers
  const handleAddJobTitle = (title: string) => {
    if (title.trim() && !targetJobTitles.includes(title.trim())) {
      setTargetJobTitles(prev => [...prev, title.trim()]);
    }
  };

  const handleRemoveJobTitle = (title: string) => {
    setTargetJobTitles(prev => prev.filter(t => t !== title));
  };

  const handleAddLocation = (loc: string) => {
    if (loc.trim() && !targetLocations.includes(loc.trim())) {
      setTargetLocations(prev => [...prev, loc.trim()]);
    }
  };

  const handleRemoveLocation = (loc: string) => {
    setTargetLocations(prev => prev.filter(l => l !== loc));
  };

  // Extension Ping-Pong Handshake & Real-Time DOM Event Listener
  useEffect(() => {
    const handlePong = (e: any) => {
      const detail = e.detail || {};
      setIsExtensionConnected(true);
      if (detail.version) setExtensionVersion(detail.version);
      if (detail.currentState) setEngineState(detail.currentState);
      if (detail.currentJob) setCurrentJobProcessing(detail.currentJob);
      if (typeof detail.isApplying === 'boolean') {
        setIsBotRunning(detail.isApplying);
        if (detail.isApplying && detail.currentState !== 'paused') setIsPaused(false);
      }
    };

    const handleReady = (e: any) => {
      setIsExtensionConnected(true);
      if (e.detail?.version) setExtensionVersion(e.detail.version);
    };

    const handleStateChanged = (e: any) => {
      const detail = e.detail || {};
      if (detail.state) {
        setEngineState(detail.state);
        if (detail.state === 'paused') setIsPaused(true);
        else if (['scanning', 'filling_form', 'submitting', 'preparing_application', 'evaluating'].includes(detail.state)) {
          setIsBotRunning(true);
          setIsPaused(false);
        } else if (['completed', 'cancelled'].includes(detail.state)) {
          setIsBotRunning(false);
          setIsPaused(false);
        }
      }

      if (detail.currentJob) {
        setCurrentJobProcessing(detail.currentJob);
      }

      if (detail.log) {
        setRawLogs(prev => [detail.log, ...prev].slice(0, 100));

        const now = new Date();
        const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        const isSuccess = detail.log.includes('[SUCCESS]') || detail.log.includes('Successfully submitted') || detail.log.includes('Applied');
        const isError = detail.log.includes('[ERROR]') || detail.log.includes('failed');
        const isSkipped = detail.log.includes('Skipped');

        let actionDesc = 'Processing application step';
        if (detail.state === 'scanning') actionDesc = 'Scanning portal search results';
        else if (detail.state === 'evaluating') actionDesc = 'Analyzing job description & fit';
        else if (detail.state === 'preparing_application') actionDesc = 'Matching with verified ATS resume';
        else if (detail.state === 'filling_form') actionDesc = 'Filling application screening form';
        else if (detail.state === 'submitting') actionDesc = 'Submitting application';
        else if (isSuccess) actionDesc = 'Application submitted successfully';
        else if (isError) actionDesc = 'Submission encountered error';

        const newFeedItem: ActivityTimelineItem = {
          id: `feed-${Date.now()}-${Math.random()}`,
          timestamp: now.toISOString(),
          timeString: timeStr,
          action: actionDesc,
          role: detail.currentJob?.title || targetJobTitles[0] || 'Software Engineer',
          company: detail.currentJob?.company || 'Company',
          portal: targetPortal,
          status: isSuccess ? 'Success' : isError ? 'Error' : isSkipped ? 'Skipped' : 'Processing',
          rawLog: detail.log
        };

        setLiveFeed(prev => [newFeedItem, ...prev].slice(0, 50));

        if (isSuccess && detail.currentJob?.title && detail.currentJob?.company) {
          const newAppRecord: ApplicationRecord = {
            id: `app-${Date.now()}`,
            jobId: `auto-${Date.now()}`,
            title: detail.currentJob.title,
            company: detail.currentJob.company,
            location: detail.currentJob.location || targetLocations[0] || 'Remote',
            platform: targetPortal,
            appliedOn: 'Today, ' + timeStr,
            status: 'Applied',
            resumeUsed: persona.targetResumeName || persona.resumeFilename,
            jobLink: detail.currentJob.url || '#'
          };

          setHistoryJobs(prev => {
            const updated = [newAppRecord, ...prev];
            try {
              localStorage.setItem('jobmerge_auto_apply_history', JSON.stringify(updated));
            } catch (_) {}
            return updated;
          });

          onSyncApplications?.([{
            id: newAppRecord.id,
            jobId: newAppRecord.jobId || newAppRecord.id,
            jobTitle: newAppRecord.title,
            company: newAppRecord.company,
            appliedDate: 'Today',
            status: 'Applied',
            logoUrl: ''
          }]);
        }
      }

      if (typeof detail.applied === 'number') {
        setStats(prev => ({ 
          ...prev, 
          applied: detail.applied, 
          remaining: Math.max(0, totalApplicationsLimit - detail.applied) 
        }));
      }
      if (typeof detail.failed === 'number') {
        setStats(prev => ({ ...prev, failed: detail.failed }));
      }
      if (typeof detail.skipped === 'number') {
        setStats(prev => ({ ...prev, skipped: detail.skipped }));
      }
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
      if (customEvt.detail) {
        setPersona(prev => ({ ...prev, ...customEvt.detail }));
      }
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
    const t1 = setTimeout(() => { checkDomReady(); window.dispatchEvent(new CustomEvent('JOBMERGE_PING')); }, 100);
    const t2 = setTimeout(() => { checkDomReady(); window.dispatchEvent(new CustomEvent('JOBMERGE_PING')); }, 400);
    const t3 = setTimeout(() => { checkDomReady(); window.dispatchEvent(new CustomEvent('JOBMERGE_PING')); }, 1200);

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
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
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
          setRawLogs(data.logs || []);
          if (data.stats) {
            setStats({
              applied: data.stats.applied || 0,
              failed: data.stats.failed || 0,
              skipped: data.stats.skipped || 0,
              remaining: Math.max(0, totalApplicationsLimit - (data.stats.applied || 0))
            });
          }
        }
      } catch (err) {}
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
              setRawLogs(prev => [data.log, ...prev].slice(0, 100));

              const now = new Date();
              const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
              const isSuccess = data.log.includes('✅') || data.log.includes('Successfully applied') || data.log.includes('Applied');
              const isError = data.log.includes('⚠️') || data.log.includes('failed') || data.log.includes('Error');
              const isSkipped = data.log.includes('⏭️') || data.log.includes('Skipped');

              const newFeedItem: ActivityTimelineItem = {
                id: `feed-sse-${Date.now()}-${Math.random().toString(36).substring(2, 5)}`,
                timestamp: now.toISOString(),
                timeString: timeStr,
                action: isSuccess ? 'Application Submitted' : isError ? 'Application Failed' : isSkipped ? 'Job Skipped' : 'Scanning Portals',
                role: data.jobTitle || targetJobTitles[0] || 'Software Engineer',
                company: data.company || 'Employer',
                portal: (data.platform as TargetPortal) || targetPortal,
                status: isSuccess ? 'Success' : isError ? 'Error' : isSkipped ? 'Skipped' : 'Processing',
                rawLog: data.log
              };

              setLiveFeed(prev => [newFeedItem, ...prev].slice(0, 50));

              // Real-time synchronization to recent applications table
              if (isSuccess && data.jobTitle && data.company) {
                const newRecord: ApplicationRecord = {
                  id: data.jobId || `app-${Date.now()}`,
                  jobId: data.jobId || `auto-${Date.now()}`,
                  title: data.jobTitle,
                  company: data.company,
                  location: persona.currentCity || targetLocations[0] || 'Remote',
                  platform: data.platform || targetPortal,
                  appliedOn: 'Today, ' + timeStr,
                  status: 'Applied',
                  resumeUsed: persona.targetResumeName || persona.resumeFilename,
                  jobLink: '#'
                };

                setHistoryJobs(prev => {
                  if (prev.some(p => p.jobId === newRecord.jobId || (p.title === newRecord.title && p.company === newRecord.company))) {
                    return prev;
                  }
                  const updated = [newRecord, ...prev];
                  try {
                    localStorage.setItem('jobmerge_auto_apply_history', JSON.stringify(updated));
                  } catch (_) {}
                  return updated;
                });

                onSyncApplications?.([{
                  id: newRecord.id,
                  jobId: newRecord.jobId || newRecord.id,
                  jobTitle: newRecord.title,
                  company: newRecord.company,
                  appliedDate: 'Today',
                  status: 'Applied',
                  logoUrl: ''
                }]);
              }
            }
            if (typeof data.applied === 'number') {
              setStats(prev => ({
                ...prev,
                applied: data.applied,
                remaining: Math.max(0, totalApplicationsLimit - data.applied)
              }));
            }
            if (typeof data.failed === 'number') {
              setStats(prev => ({ ...prev, failed: data.failed }));
            }
            if (typeof data.skipped === 'number') {
              setStats(prev => ({ ...prev, skipped: data.skipped }));
            }
          } catch (e) {}
        };
      }
    } catch (sseErr) {}

    return () => {
      clearInterval(interval);
      if (eventSource) eventSource.close();
    };
  }, [totalApplicationsLimit, targetPortal, targetLocations, persona, onSyncApplications]);

  function buildPortalSearchUrl(portal: string, keyword: string, location: string): string {
    const keywordEncoded = encodeURIComponent(keyword || 'Software Engineer');
    const locationEncoded = encodeURIComponent(location || 'Bengaluru, India');
    
    switch (portal) {
      case 'Indeed':
        return `https://www.indeed.com/jobs?q=${keywordEncoded}&l=${locationEncoded}`;
      case 'Naukri':
        return `https://www.naukri.com/${keywordEncoded.toLowerCase()}-jobs-in-${locationEncoded.toLowerCase()}`;
      case 'Unstop':
        return `https://unstop.com/jobs?searchTerm=${keywordEncoded}`;
      case 'Glassdoor':
        return `https://www.glassdoor.com/Job/jobs.htm?sc.keyword=${keywordEncoded}&locT=C&locKeyword=${locationEncoded}`;
      case 'ZipRecruiter':
        return `https://www.ziprecruiter.com/jobs?search=${keywordEncoded}&location=${locationEncoded}`;
      case 'LinkedIn':
      default:
        return `https://www.linkedin.com/jobs/search/?keywords=${keywordEncoded}&location=${locationEncoded}&f_AL=true`;
    }
  }

  // Direct Start from Modal & Dashboard buttons (instantly launches next tab & triggers extension)
  const handleLaunchAutomation = async () => {
    const isMobileDevice = typeof window !== 'undefined' && /Android|iPhone|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);

    if (isMobileDevice) {
      try {
        if (typeof window !== 'undefined') localStorage.setItem('jobmerge_target_portal', targetPortal);
        localStorage.setItem('jobmerge_auto_apply_persona', JSON.stringify(persona));
      } catch (_) {}
      showToast('💻 Chrome Auto-Apply is available on desktop only. Your screening answers and preferences are saved!');
      return;
    }

    const targetUrl = buildPortalSearchUrl(
      targetPortal,
      targetJobTitles[0] || 'Software Engineer',
      targetLocations[0] || 'Bengaluru, India'
    );

    const nowStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setBotStartTime(nowStr);
    try {
      if (typeof window !== 'undefined') {
        localStorage.setItem('jobmerge_target_portal', targetPortal);
        localStorage.setItem('jobmerge_auto_apply_persona', JSON.stringify(persona));
        localStorage.setItem('jobmerge_auto_apply_running', 'true');
      }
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
      resumeData: candidateMasterData || null
    };

    // 1. Dispatch DOM Event to Chrome Extension
    window.dispatchEvent(new CustomEvent('JOBMERGE_START_BOT', {
      detail: {
        keyword: targetJobTitles.join(', '),
        location: targetLocations.join(', '),
        limit: totalApplicationsLimit,
        portal: targetPortal,
        targetUrl,
        userEmail: userProfile?.email || '',
        userInfo: candidatePayload,
        filters: { easyApplyOnly, datePosted }
      }
    }));

    // 2. Open Target Portal immediately in next tab so user sees redirect and extension crawler activates
    try {
      if (typeof window !== 'undefined') {
        window.open(targetUrl, '_blank');
      }
    } catch (openErr) {
      console.warn('[JobMerge] Tab redirect error:', openErr);
    }

    setIsBotRunning(true);
    setIsPaused(false);
    setEngineState('initializing');
    showToast(`🚀 Opening ${targetPortal} in next tab! Auto-Apply bot is starting...`);

    fetch('/api/auto-apply/start', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        portal: targetPortal,
        searchTerms: targetJobTitles,
        searchLocation: targetLocations.join(', '),
        easyApplyOnly,
        datePosted,
        safetyConfig: { switchNumber, totalApplicationsLimit },
        userInfo: candidatePayload
      })
    })
    .then(async res => {
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        showToast(`ℹ️ Server Notice: ${data.error || 'Running in browser-direct mode'}`);
      }
    })
    .catch(() => null);
  };

  const handlePauseBot = () => {
    window.dispatchEvent(new CustomEvent('JOBMERGE_PAUSE_BOT'));
    setIsPaused(true);
    setEngineState('paused');
    showToast('⏸️ Auto-Apply engine paused.');
  };

  const handleResumeBot = () => {
    window.dispatchEvent(new CustomEvent('JOBMERGE_RESUME_BOT'));
    setIsPaused(false);
    setEngineState('scanning');
    showToast('▶️ Auto-Apply engine resumed.');
  };

  const handleStopBot = async () => {
    window.dispatchEvent(new CustomEvent('JOBMERGE_STOP_BOT'));
    setIsBotRunning(false);
    setIsPaused(false);
    setEngineState('cancelled');
    setBotStartTime(null);
    showToast('⏹️ Auto-Apply engine stopped.');
    fetch('/api/auto-apply/stop', { method: 'POST' }).catch(() => null);
  };

  const handleInitiateStartFlow = () => {
    const isCompleted = persona.screeningCompleted || 
      (typeof window !== 'undefined' && localStorage.getItem('jobmerge_screening_completed') === 'true');
    
    if (!isCompleted) {
      setIsScreeningModalOpen(true);
    } else {
      setIsPreflightDrawerOpen(true);
    }
  };

  return (
    <div className="w-full flex-1 flex flex-col items-center justify-start min-h-[calc(100vh-14rem)] py-4 sm:py-6 px-4 font-sans relative">
      
      {/* Toast Notice */}
      {toastNotice && (
        <div className="fixed top-16 left-3 right-3 sm:top-6 sm:left-auto sm:right-6 z-50 bg-slate-900/95 backdrop-blur-md text-white px-4 py-3 sm:px-5 sm:py-3.5 rounded-2xl shadow-2xl flex items-center gap-3 border border-slate-700 animate-slide-in text-left">
          <Sparkles className="w-4 h-4 text-emerald-400 shrink-0" />
          <span className="text-xs font-black truncate">{toastNotice}</span>
        </div>
      )}

      {/* Subtle, Clean Radial Glow Accents (Zero clutter, zero distraction) */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden -z-10 flex items-center justify-center">
        <div className="w-[500px] h-[350px] bg-indigo-500/5 rounded-full blur-3xl" />
        <div className="w-[400px] h-[300px] bg-amber-500/5 rounded-full blur-3xl ml-32 -mt-20" />
      </div>

      {/* Top Program Announcement Banner - Only displayed on Dashboard view to prevent duplicate banner stacking on mobile */}
      {activeView === 'dashboard' && (
        <div className="w-full max-w-5xl mb-4 sm:mb-6">
          <AutoApplyEarlyAccessBanner
            status={earlyAccessStatus}
            onOpenModal={() => setIsEarlyAccessModalOpen(true)}
          />
        </div>
      )}

      {/* Active View: Dashboard for approved members vs Announcement / Early Access Card */}
      {activeView === 'dashboard' ? (
        <div className="w-full max-w-7xl">
          <div className="flex items-center justify-between mb-4 px-2">
            <span className="text-xs font-bold text-slate-500 flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>Cohort Workspace Active</span>
            </span>
            <WaterButton
              onClick={() => setActiveView('announcement')}
              className="text-xs font-bold text-indigo-600 hover:text-indigo-800 transition-colors cursor-pointer"
            >
              ← Back to Program Overview &amp; Setup Guide
            </WaterButton>
          </div>

          <AutoApplySimpleDashboard
            isBotRunning={isBotRunning || engineState === 'running' || engineState === 'applying'}
            isPaused={isPaused}
            engineState={engineState}
            targetPortal={targetPortal}
            stats={stats}
            totalLimit={totalApplicationsLimit}
            currentJob={currentJobProcessing}
            targetJobTitles={targetJobTitles}
            targetLocations={targetLocations}
            persona={persona}
            liveFeed={liveFeed}
            recentApplications={historyJobs}
            isExtensionConnected={isExtensionConnected}
            extensionVersion={extensionVersion}
            botStartTime={botStartTime}
            onStart={handleInitiateStartFlow}
            onPause={handlePauseBot}
            onResume={handleResumeBot}
            onStop={handleStopBot}
            onOpenConfigDrawer={() => setIsSetupModalOpen(true)}
            onOpenScreeningModal={() => setIsScreeningModalOpen(true)}
            onOpenExtensionHelp={() => setShowDisconnectHelp(true)}
            onSelectApplication={(app) => setSelectedApplication(app)}
            onUpdatePersona={updatePersona}
            activeTemplate={activeAtsTemplate}
            onOpenTemplateModal={() => setIsTemplateModalOpen(true)}
            onSelectPortal={(p) => setTargetPortal(p)}
            onAddJobTitle={handleAddJobTitle}
            onRemoveJobTitle={handleRemoveJobTitle}
            onAddLocation={handleAddLocation}
            onRemoveLocation={handleRemoveLocation}
            datePosted={datePosted}
            onChangeDatePosted={setDatePosted}
            easyApplyOnly={easyApplyOnly}
            onToggleEasyApply={() => setEasyApplyOnly(!easyApplyOnly)}
            onChangeTotalLimit={setTotalApplicationsLimit}
            switchLimit={switchNumber}
            onChangeSwitchLimit={setSwitchNumber}
            selectedPresetId={selectedPresetId}
            onApplyPreset={handleApplyPreset}
            onSaveCustomPreset={handleSaveCustomPreset}
            rawLogs={rawLogs}
            onExportReport={handleExportHistoryCSV}
          />
        </div>
      ) : (
        /* CENTERED CLEAN ANNOUNCEMENT & EARLY ACCESS HERO CARD */
        <div className="w-full max-w-xl bg-white border border-slate-200/90 rounded-3xl p-5 sm:p-9 shadow-xl relative text-center animate-fade-in my-auto">
          
          {/* Lock / Rocket Icon with Glowing Ping */}
          <div className="relative inline-flex items-center justify-center w-12 h-12 sm:w-16 sm:h-16 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-600 mb-3 sm:mb-5">
            {earlyAccessStatus === 'approved' ? (
              <CheckCircle2 className="w-6 h-6 sm:w-8 sm:h-8 text-emerald-600" />
            ) : earlyAccessStatus === 'pending' ? (
              <Clock className="w-6 h-6 sm:w-8 sm:h-8 text-amber-600 animate-pulse" />
            ) : (
              <Sparkles className="w-6 h-6 sm:w-8 sm:h-8" />
            )}
            <span className="absolute -top-1 -right-1 flex h-3.5 w-3.5">
              <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${
                earlyAccessStatus === 'approved' ? 'bg-emerald-400' : earlyAccessStatus === 'pending' ? 'bg-amber-400' : 'bg-indigo-400'
              }`}></span>
              <span className={`relative inline-flex rounded-full h-3.5 w-3.5 ${
                earlyAccessStatus === 'approved' ? 'bg-emerald-500' : earlyAccessStatus === 'pending' ? 'bg-amber-500' : 'bg-indigo-500'
              }`}></span>
            </span>
          </div>

          {/* Status Badge */}
          <div className="flex items-center justify-center gap-2 mb-2.5 sm:mb-3">
            {earlyAccessStatus === 'approved' ? (
              <span className="px-3 py-1 rounded-full text-[11px] sm:text-xs font-black uppercase tracking-wider bg-emerald-50 text-emerald-700 border border-emerald-200 flex items-center gap-1.5">
                <Check className="w-3.5 h-3.5 text-emerald-600" />
                <span>Developer Cohort • Access Approved</span>
              </span>
            ) : earlyAccessStatus === 'pending' ? (
              <span className="px-3 py-1 rounded-full text-[11px] sm:text-xs font-black uppercase tracking-wider bg-amber-50 text-amber-700 border border-amber-200 flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-amber-600 animate-pulse" />
                <span>Request Under Admin Review</span>
              </span>
            ) : (
              <span className="px-3 py-1 rounded-full text-[10px] sm:text-xs font-black uppercase tracking-wider bg-indigo-50 text-indigo-700 border border-indigo-200">
                Limited Early Access Program • Private Cohort
              </span>
            )}
          </div>

          {/* Heading & Subtitle */}
          <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
            Autonomous Auto-Apply Bot
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
            {earlyAccessStatus === 'approved'
              ? 'Your developer cohort access is active! Download your Chrome Extension package (.zip) and follow our step-by-step developer mode guide to unpack and run.'
              : earlyAccessStatus === 'pending'
              ? 'Your early access request is in the administrator queue. Once approved, the extension ZIP and developer mode instructions will unlock right here.'
              : 'Our high-speed submission bot runs via a specialized desktop Chrome extension. Apply for limited early access with your name and purpose to join the private beta cohort.'}
          </p>

          {/* Highlights: Compact on mobile, 3-card on desktop */}
          <div className="mt-4 sm:mt-6 grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-3 text-left">
            <div className="p-2.5 sm:p-3.5 rounded-xl sm:rounded-2xl bg-slate-50 border border-slate-200/70 flex sm:flex-col items-center sm:items-start gap-2.5 sm:gap-0 justify-between">
              <div className="flex items-center gap-1.5 text-indigo-600 font-bold text-xs sm:mb-1 shrink-0">
                <Zap className="w-3.5 h-3.5 shrink-0" />
                <span>Multi-Portal</span>
              </div>
              <p className="text-[11px] text-slate-600 leading-snug">
                LinkedIn Easy Apply, Internshala &amp; Naukri sync.
              </p>
            </div>

            <div className="p-2.5 sm:p-3.5 rounded-xl sm:rounded-2xl bg-slate-50 border border-slate-200/70 flex sm:flex-col items-center sm:items-start gap-2.5 sm:gap-0 justify-between">
              <div className="flex items-center gap-1.5 text-emerald-600 font-bold text-xs sm:mb-1 shrink-0">
                <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                <span>Deterministic</span>
              </div>
              <p className="text-[11px] text-slate-600 leading-snug">
                Pure ATS accuracy from verified master profile.
              </p>
            </div>

            <div className="p-2.5 sm:p-3.5 rounded-xl sm:rounded-2xl bg-slate-50 border border-slate-200/70 flex sm:flex-col items-center sm:items-start gap-2.5 sm:gap-0 justify-between">
              <div className="flex items-center gap-1.5 text-sky-600 font-bold text-xs sm:mb-1 shrink-0">
                <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
                <span>Anti-Ban</span>
              </div>
              <p className="text-[11px] text-slate-600 leading-snug">
                Human-cadence scrolling &amp; jitter rate limits.
              </p>
            </div>
          </div>

          {/* Action CTAs */}
          <div className="mt-5 sm:mt-7 flex flex-col sm:flex-row items-center justify-center gap-2.5 sm:gap-3">
            {earlyAccessStatus === 'approved' ? (
              <>
                <WaterButton
                  onClick={() => setIsEarlyAccessModalOpen(true)}
                  className="w-full sm:w-auto min-h-[48px] px-5 py-3 rounded-2xl font-black text-xs sm:text-sm flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white shadow-md hover:shadow-lg transition-all cursor-pointer active:scale-98"
                >
                  <Download className="w-4 h-4" />
                  <span>Download Extension &amp; Setup Guide</span>
                </WaterButton>

                <WaterButton
                  onClick={() => setActiveView('dashboard')}
                  className="w-full sm:w-auto min-h-[48px] px-5 py-3 rounded-2xl font-black text-xs sm:text-sm flex items-center justify-center gap-2 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border border-indigo-200 transition-all cursor-pointer active:scale-98"
                >
                  <Sliders className="w-4 h-4" />
                  <span>Open Auto-Apply Dashboard</span>
                </WaterButton>
              </>
            ) : earlyAccessStatus === 'pending' ? (
              <WaterButton
                onClick={() => setIsEarlyAccessModalOpen(true)}
                className="w-full sm:w-auto min-h-[48px] px-5 py-3 rounded-2xl font-black text-xs sm:text-sm flex items-center justify-center gap-2 bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-300 transition-all cursor-pointer active:scale-98"
              >
                <Clock className="w-4 h-4 text-amber-600 animate-pulse" />
                <span>View Request Status (In Admin Review)</span>
              </WaterButton>
            ) : (
              <WaterButton
                onClick={() => setIsEarlyAccessModalOpen(true)}
                className="w-full sm:w-auto min-h-[48px] px-6 py-3 rounded-2xl font-black text-xs sm:text-sm flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white shadow-md hover:shadow-lg transition-all cursor-pointer active:scale-98"
              >
                <Sparkles className="w-4 h-4" />
                <span>Request Early Access</span>
                <ArrowRight className="w-4 h-4" />
              </WaterButton>
            )}

            {onNavigateToResumeStudio && (
              <WaterButton
                onClick={onNavigateToResumeStudio}
                className="w-full sm:w-auto px-5 py-2.5 rounded-xl font-bold text-xs sm:text-sm flex items-center justify-center gap-2 bg-slate-100 hover:bg-slate-200 text-slate-800 transition-all cursor-pointer active:scale-98"
              >
                <FileText className="w-4 h-4 text-[#4f46e5]" />
                <span>Build ATS Resume Now</span>
                <ArrowRight className="w-4 h-4 ml-0.5 text-slate-400" />
              </WaterButton>
            )}
          </div>

          <p className="mt-4 text-[11px] text-slate-400">
            Approved members receive direct extension (.zip) download and step-by-step Chrome Developer Mode instructions.
          </p>
        </div>
      )}

      {/* Early Access Request & Developer Mode Instructions Modal */}
      <AutoApplyEarlyAccessModal
        isOpen={isEarlyAccessModalOpen}
        onClose={() => setIsEarlyAccessModalOpen(false)}
        userName={userProfile?.name}
        userEmail={userProfile?.email}
        onAccessApproved={() => {
          setEarlyAccessStatus('approved');
          setActiveView('dashboard');
        }}
      />

      {/* CENTERED, PROPERLY SIZED, ENGAGING SETUP MODAL */}
      <AutoApplySetupModal
        isOpen={isSetupModalOpen}
        onClose={() => setIsSetupModalOpen(false)}
        targetPortal={targetPortal}
        onSelectPortal={(p) => {
          setTargetPortal(p);
          try {
            if (typeof window !== 'undefined') localStorage.setItem('jobmerge_target_portal', p);
          } catch (_) {}
          showToast(`Target portal updated to ${p}`);
        }}
        targetJobTitles={targetJobTitles}
        onAddJobTitle={handleAddJobTitle}
        onRemoveJobTitle={handleRemoveJobTitle}
        targetLocations={targetLocations}
        onAddLocation={handleAddLocation}
        onRemoveLocation={handleRemoveLocation}
        datePosted={datePosted}
        onChangeDatePosted={setDatePosted}
        easyApplyOnly={easyApplyOnly}
        onToggleEasyApply={() => setEasyApplyOnly(!easyApplyOnly)}
        totalLimit={totalApplicationsLimit}
        onChangeTotalLimit={setTotalApplicationsLimit}
        persona={persona}
        onUpdatePersona={updatePersona}
        onOpenTemplateModal={() => setIsTemplateModalOpen(true)}
        activeTemplate={activeAtsTemplate}
        onCompleteAndStart={() => {
          setIsSetupModalOpen(false);
          setIsPreflightDrawerOpen(true);
        }}
      />

      {/* Application Detail Inspection Drawer */}
      <ApplicationDetailDrawer
        application={selectedApplication}
        onClose={() => setSelectedApplication(null)}
        persona={persona}
      />

      {/* Extension Troubleshooting Modal */}
      <ExtensionHelpModal
        isOpen={showDisconnectHelp}
        onClose={() => setShowDisconnectHelp(false)}
        onRetry={() => {
          setShowDisconnectHelp(false);
          window.dispatchEvent(new CustomEvent('JOBMERGE_PING'));
        }}
        version={extensionVersion}
      />

      {/* Auto-Apply 6 Core ATS Style Selector Modal */}
      <AutoApplyTemplateSelectorModal
        isOpen={isTemplateModalOpen}
        onClose={() => setIsTemplateModalOpen(false)}
        candidateResumeData={candidateMasterData}
        onSavedPreference={(newPref) => setAutoApplyPref(newPref)}
      />

      {/* Resume.io Exact Architecture Screening Wizard Modal */}
      <ResumeIoScreeningWizardModal
        isOpen={isScreeningModalOpen}
        onClose={() => setIsScreeningModalOpen(false)}
        persona={persona}
        onUpdatePersona={updatePersona}
        onProceedToPreflight={() => {
          setIsScreeningModalOpen(false);
          setIsPreflightDrawerOpen(true);
        }}
      />

      {/* Auto-Apply Review & Launch Pre-flight Drawer */}
      <AutoApplyPreflightDrawer
        isOpen={isPreflightDrawerOpen}
        onClose={() => setIsPreflightDrawerOpen(false)}
        targetPortal={targetPortal}
        targetJobTitles={targetJobTitles}
        targetLocations={targetLocations}
        persona={persona}
        totalLimit={totalApplicationsLimit}
        easyApplyOnly={easyApplyOnly}
        datePosted={datePosted}
        activeTemplate={activeAtsTemplate}
        isExtensionConnected={isExtensionConnected}
        extensionVersion={extensionVersion}
        onEditScreening={() => {
          setIsPreflightDrawerOpen(false);
          setIsScreeningModalOpen(true);
        }}
        onEditPreferences={() => {
          setIsPreflightDrawerOpen(false);
          setIsSetupModalOpen(true);
        }}
        onStartAutomation={handleLaunchAutomation}
      />

      {/* Chrome Extension Auth Bridge Container (NON-NEGOTIABLE DOM ELEMENT) */}
      <div 
        id="jobmerge-sync-auth" 
        style={{ display: 'none' }}
        data-token="jobmerge_vip_token_2026"
        data-api-url={typeof window !== 'undefined' ? window.location.origin : 'http://localhost:3000'}
        data-user-email={userProfile?.email || ''}
        data-gemini-key=""
        data-first-name={persona.firstName}
        data-last-name={persona.lastName}
        data-phone={persona.phoneNumber}
        data-phone-country-code={persona.phoneCountryCode || '+91'}
        data-city={persona.currentCity}
        data-candidate-type={persona.candidateType || 'experienced'}
        data-experience={persona.experienceYears}
        data-salary={persona.desiredSalary}
        data-current-ctc={persona.currentCtc}
        data-notice-period={persona.noticePeriod}
        data-legally-authorized={persona.legallyAuthorized}
        data-visa={persona.requireVisa}
        data-willing-to-relocate={persona.willingToRelocate}
        data-comfortable-commute={persona.comfortableCommute}
        data-education-level={persona.educationLevel}
        data-graduation-year={persona.graduationYear}
        data-english-proficiency={persona.englishProficiency}
        data-website={persona.websiteUrl}
        data-linkedin={persona.linkedinUrl}
        data-resume-strategy={persona.resumeStrategy || 'single_master'}
        data-target-resume-name={persona.targetResumeName || persona.resumeFilename || ''}
        data-resume-filename={persona.targetResumeName || persona.resumeFilename || ''}
        data-popup-dismiss-action={persona.popupDismissAction || 'discard'}
      />

    </div>
  );
}
