// dashboard-sync.js - Bidirectional Dashboard <-> Chrome Extension Data Pipeline
(function() {
  const EXTENSION_VERSION = "2.4.0";

  // Strict origin allowlist: only run on JobMerge production domains or local dev
  const hostname = window.location.hostname;
  const isLocalHost = hostname === 'localhost' || hostname === '127.0.0.1';
  const isJobMergeDomain =
    hostname === 'jobmerge.ai' ||
    hostname.endsWith('.jobmerge.ai') ||
    hostname === 'jobmerge.in' ||
    hostname.endsWith('.jobmerge.in');

  if (!isLocalHost && !isJobMergeDomain) {
    return;
  }

  // Announce presence immediately to document root
  function announceReadiness(userEmail = '') {
    try {
      if (document.documentElement) {
        document.documentElement.setAttribute('data-extension-ready', 'true');
        document.documentElement.setAttribute('data-extension-version', EXTENSION_VERSION);
        document.documentElement.setAttribute('data-jobmerge-extension', 'true');
      }
      window.__JOBMERGE_EXTENSION_INSTALLED__ = true;
      window.__JOBMERGE_EXTENSION_VERSION__ = EXTENSION_VERSION;

      window.dispatchEvent(new CustomEvent('JOBMERGE_EXTENSION_READY', {
        detail: { version: EXTENSION_VERSION, ready: true, userEmail }
      }));
    } catch (_) {}
  }

  announceReadiness();

  function syncKeys() {
    const authSyncEl = document.getElementById('jobmerge-sync-auth');
    let candidateInfo = {};

    // 1. Pull rich screening questionnaire directly from localStorage if present
    try {
      const savedPersona = localStorage.getItem('jobmerge_auto_apply_persona');
      if (savedPersona) {
        const parsed = JSON.parse(savedPersona);
        candidateInfo = { ...parsed };
      }
    } catch (_) {}

    // 2. Overlay / populate from DOM auth bridge attributes
    if (authSyncEl) {
      const domInfo = {
        firstName: authSyncEl.getAttribute('data-first-name') || candidateInfo.firstName || '',
        lastName: authSyncEl.getAttribute('data-last-name') || candidateInfo.lastName || '',
        phone: authSyncEl.getAttribute('data-phone') || candidateInfo.phoneNumber || candidateInfo.phone || '',
        phoneCountryCode: authSyncEl.getAttribute('data-phone-country-code') || candidateInfo.phoneCountryCode || '+91',
        city: authSyncEl.getAttribute('data-city') || candidateInfo.currentCity || candidateInfo.city || '',
        candidateType: authSyncEl.getAttribute('data-candidate-type') || candidateInfo.candidateType || 'experienced',
        experienceYears: authSyncEl.getAttribute('data-experience') || candidateInfo.experienceYears || '3',
        desiredSalary: authSyncEl.getAttribute('data-salary') || candidateInfo.desiredSalary || '1400000',
        currentCtc: authSyncEl.getAttribute('data-current-ctc') || candidateInfo.currentCtc || '1000000',
        noticePeriod: authSyncEl.getAttribute('data-notice-period') || candidateInfo.noticePeriod || '30',
        legallyAuthorized: authSyncEl.getAttribute('data-legally-authorized') || candidateInfo.legallyAuthorized || 'Yes',
        requireVisa: authSyncEl.getAttribute('data-visa') || candidateInfo.requireVisa || 'No',
        willingToRelocate: authSyncEl.getAttribute('data-willing-to-relocate') || candidateInfo.willingToRelocate || 'Yes',
        comfortableCommute: authSyncEl.getAttribute('data-comfortable-commute') || candidateInfo.comfortableCommute || 'Yes',
        educationLevel: authSyncEl.getAttribute('data-education-level') || candidateInfo.educationLevel || "Bachelor's Degree",
        graduationYear: authSyncEl.getAttribute('data-graduation-year') || candidateInfo.graduationYear || '2026',
        englishProficiency: authSyncEl.getAttribute('data-english-proficiency') || candidateInfo.englishProficiency || 'Professional',
        websiteUrl: authSyncEl.getAttribute('data-website') || candidateInfo.websiteUrl || '',
        linkedinUrl: authSyncEl.getAttribute('data-linkedin') || candidateInfo.linkedinUrl || '',
        resumeStrategy: authSyncEl.getAttribute('data-resume-strategy') || candidateInfo.resumeStrategy || 'single_master',
        targetResumeName: authSyncEl.getAttribute('data-target-resume-name') || authSyncEl.getAttribute('data-resume-filename') || candidateInfo.targetResumeName || candidateInfo.resumeFilename || '',
        resumeFilename: authSyncEl.getAttribute('data-target-resume-name') || authSyncEl.getAttribute('data-resume-filename') || candidateInfo.targetResumeName || candidateInfo.resumeFilename || '',
        popupDismissAction: authSyncEl.getAttribute('data-popup-dismiss-action') || candidateInfo.popupDismissAction || 'discard'
      };

      candidateInfo = { ...candidateInfo, ...domInfo };
      authSyncEl.setAttribute('data-extension-ready', 'true');
      authSyncEl.setAttribute('data-extension-version', EXTENSION_VERSION);
    }

    const token = authSyncEl?.getAttribute('data-token') || '';
    const rawApiUrl = authSyncEl?.getAttribute('data-api-url') || window.location.origin || 'http://localhost:3000';
    const userEmail = authSyncEl?.getAttribute('data-user-email') || '';

    function isTrustedBackendUrl(urlStr) {
      try {
        const parsed = new URL(urlStr);
        const h = parsed.hostname.toLowerCase();
        if (parsed.protocol === 'https:' && (h === 'jobmerge.ai' || h.endsWith('.jobmerge.ai') || h === 'jobmerge.in' || h.endsWith('.jobmerge.in'))) {
          return true;
        }
        if (parsed.protocol === 'http:' && (h === 'localhost' || h === '127.0.0.1')) {
          return true;
        }
      } catch (_) {}
      return false;
    }

    const apiUrl = isTrustedBackendUrl(rawApiUrl) ? rawApiUrl : window.location.origin;

    const saveObj = {
      apiToken: token,
      backendUrl: apiUrl,
      userEmail: userEmail,
      resumeStrategy: candidateInfo?.resumeStrategy || 'single_master',
      targetResumeName: candidateInfo?.targetResumeName || '',
      ...(candidateInfo ? { candidateInfo } : {})
    };

    try {
      if (chrome?.storage?.local) {
        chrome.storage.local.remove('geminiApiKey');
        chrome.storage.local.set(saveObj);
      }
    } catch (err) {
      console.warn('[JobMerge Extension] Storage sync error:', err);
    }

    announceReadiness(userEmail);
  }

  function syncAppliedHistoryFromExtension() {
    try {
      chrome.storage.local.get(['appliedJobsHistory'], (data) => {
        const extHistory = Array.isArray(data?.appliedJobsHistory) ? data.appliedJobsHistory : [];
        if (extHistory.length === 0) return;

        let localHistory = [];
        try {
          const raw = localStorage.getItem('jobmerge_auto_apply_history');
          if (raw) localHistory = JSON.parse(raw);
          if (!Array.isArray(localHistory)) localHistory = [];
        } catch (_) {}

        let hasNew = false;
        extHistory.forEach(job => {
          if (!localHistory.some(lh => lh.id === job.id || (lh.title === job.title && lh.company === job.company))) {
            localHistory.unshift(job);
            hasNew = true;
          }
        });

        if (hasNew) {
          try {
            localStorage.setItem('jobmerge_auto_apply_history', JSON.stringify(localHistory));
          } catch (_) {}
          window.dispatchEvent(new CustomEvent('JOBMERGE_JOB_APPLIED', { detail: { history: localHistory } }));
        }
      });
    } catch (_) {}
  }

  // Initial sync attempt
  syncKeys();
  syncAppliedHistoryFromExtension();

  // Watch for DOM changes (React hydration)
  const observer = new MutationObserver((mutations) => {
    for (const mutation of mutations) {
      if (mutation.type === 'childList' && document.getElementById('jobmerge-sync-auth')) {
        syncKeys();
      } else if (mutation.type === 'attributes' && mutation.target && mutation.target.id === 'jobmerge-sync-auth') {
        syncKeys();
      }
    }
  });

  try {
    observer.observe(document.documentElement, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ['data-user-email', 'data-api-url', 'data-first-name', 'data-phone']
    });
  } catch (_) {}

  // Periodic fallback sync check
  let syncAttempts = 0;
  const syncInterval = setInterval(() => {
    syncAttempts++;
    syncKeys();
    if (syncAttempts > 10) clearInterval(syncInterval);
  }, 600);

  // Listen for PING requests from web dashboard
  window.addEventListener('JOBMERGE_PING', () => {
    syncKeys();
    try {
      chrome.storage.local.get(['isApplying', 'appliedCount', 'failedCount', 'skippedCount', 'currentState', 'currentJob'], (data) => {
        window.dispatchEvent(new CustomEvent('JOBMERGE_PONG', {
          detail: {
            version: EXTENSION_VERSION,
            ready: true,
            isApplying: !!data?.isApplying,
            appliedCount: data?.appliedCount || 0,
            failedCount: data?.failedCount || 0,
            skippedCount: data?.skippedCount || 0,
            currentState: data?.currentState || 'idle',
            currentJob: data?.currentJob || null
          }
        }));
      });
    } catch (_) {}
  });

  // Listen for Start event from web dashboard
  window.addEventListener('JOBMERGE_START_BOT', (e) => {
    console.log('[JobMerge Extension] Received JOBMERGE_START_BOT event:', e.detail);
    const { keyword, location, limit, portal, userEmail, userInfo, filters } = e.detail || {};
    const targetLimit = parseInt(limit, 10) || 15;
    const defaultLocation = 'Bengaluru, India';
    const chosenPortal = portal || 'LinkedIn';
    const chosenKeyword = keyword || 'Software Engineer';
    const chosenLocation = location || defaultLocation;
    const strategy = userInfo?.resumeStrategy || 'single_master';

    const sessionData = {
      searchKeyword: chosenKeyword,
      searchLocation: chosenLocation,
      appLimit: targetLimit,
      targetPortal: chosenPortal,
      isApplying: true,
      isPaused: false,
      currentState: 'initializing',
      appliedCount: 0,
      failedCount: 0,
      skippedCount: 0,
      jobIndex: 0,
      visitedJobIds: [],
      resumeStrategy: strategy,
      popupDismissAction: userInfo?.popupDismissAction || 'discard',
      targetResumeName: userInfo?.targetResumeName || userInfo?.resumeFilename || '',
      candidateType: userInfo?.candidateType || 'experienced',
      ...(userEmail ? { userEmail } : {}),
      ...(userInfo ? { candidateInfo: userInfo } : {}),
      ...(filters ? { searchFilters: filters } : {})
    };

    chrome.storage.local.set(sessionData, () => {
      chrome.runtime.sendMessage({
        action: 'START_BOT',
        keyword: chosenKeyword,
        location: chosenLocation,
        limit: targetLimit,
        portal: chosenPortal,
        userEmail: userEmail || '',
        userInfo: userInfo || null,
        resumeStrategy: strategy
      }, (res) => {
        if (chrome.runtime.lastError) {
          console.warn('[JobMerge] START_BOT background response error:', chrome.runtime.lastError.message);
        } else {
          console.log('[JobMerge] START_BOT successfully initiated:', res);
        }
      });

      window.dispatchEvent(new CustomEvent('JOBMERGE_BOT_STARTED', {
        detail: { portal: chosenPortal, limit: targetLimit }
      }));
    });
  });

  // Listen for Pause event
  window.addEventListener('JOBMERGE_PAUSE_BOT', () => {
    chrome.storage.local.set({ isPaused: true, currentState: 'paused' }, () => {
      chrome.runtime.sendMessage({ action: 'PAUSE_BOT' }, () => {});
      window.dispatchEvent(new CustomEvent('JOBMERGE_STATE_CHANGED', { detail: { state: 'paused' } }));
    });
  });

  // Listen for Resume event
  window.addEventListener('JOBMERGE_RESUME_BOT', () => {
    chrome.storage.local.set({ isPaused: false, isApplying: true, currentState: 'scanning' }, () => {
      chrome.runtime.sendMessage({ action: 'RESUME_BOT' }, () => {});
      window.dispatchEvent(new CustomEvent('JOBMERGE_STATE_CHANGED', { detail: { state: 'scanning' } }));
    });
  });

  // Listen for Stop event
  window.addEventListener('JOBMERGE_STOP_BOT', () => {
    chrome.storage.local.set({ isApplying: false, isPaused: false, currentState: 'cancelled' }, () => {
      chrome.runtime.sendMessage({ action: 'STOP_BOT' }, () => {});
      window.dispatchEvent(new CustomEvent('JOBMERGE_BOT_STOPPED', { detail: { state: 'cancelled' } }));
    });
  });

  // Relay background / content-script runtime messages back to web dashboard
  chrome.runtime.onMessage.addListener((msg, sender) => {
    if (sender?.id && sender.id !== chrome.runtime.id) return;
    if (msg.action === 'JOB_APPLIED') {
      const record = msg.record || {
        id: msg.jobId || `app-${Date.now()}`,
        jobId: msg.jobId || `auto-${Date.now()}`,
        title: msg.title || 'Software Engineer',
        company: msg.company || 'Featured Employer',
        location: 'Remote',
        platform: msg.platform || 'LinkedIn',
        appliedOn: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
        status: 'Applied',
        resumeUsed: 'Resume.pdf',
        jobLink: '#'
      };

      try {
        let localHistory = [];
        const raw = localStorage.getItem('jobmerge_auto_apply_history');
        if (raw) localHistory = JSON.parse(raw);
        if (!Array.isArray(localHistory)) localHistory = [];

        if (!localHistory.some(lh => lh.id === record.id || (lh.title === record.title && lh.company === record.company))) {
          localHistory.unshift(record);
          localStorage.setItem('jobmerge_auto_apply_history', JSON.stringify(localHistory));
        }

        window.dispatchEvent(new CustomEvent('JOBMERGE_JOB_APPLIED', { detail: { record, history: localHistory } }));
      } catch (_) {}

      window.dispatchEvent(new CustomEvent('JOBMERGE_STATE_CHANGED', {
        detail: {
          state: 'syncing',
          currentJob: { title: msg.title, company: msg.company },
          applied: msg.appliedCount ?? null,
          log: `✅ Successfully applied to ${msg.title} at ${msg.company}`
        }
      }));
    } else if (msg.action === 'SYNC_CANDIDATE_TO_DASHBOARD') {
      try {
        const candidateInfo = msg.candidateInfo || {};
        const savedPersona = localStorage.getItem('jobmerge_auto_apply_persona');
        const existing = savedPersona ? JSON.parse(savedPersona) : {};
        const merged = { ...existing, ...candidateInfo };

        localStorage.setItem('jobmerge_auto_apply_persona', JSON.stringify(merged));

        // Update DOM auth bridge attributes if present
        const authSyncEl = document.getElementById('jobmerge-sync-auth');
        if (authSyncEl) {
          if (merged.firstName) authSyncEl.setAttribute('data-first-name', merged.firstName);
          if (merged.lastName) authSyncEl.setAttribute('data-last-name', merged.lastName);
          if (merged.phone || merged.phoneNumber) authSyncEl.setAttribute('data-phone', merged.phone || merged.phoneNumber);
          if (merged.currentCity || merged.city) authSyncEl.setAttribute('data-city', merged.currentCity || merged.city);
          if (merged.candidateType) authSyncEl.setAttribute('data-candidate-type', merged.candidateType);
          if (merged.experienceYears) authSyncEl.setAttribute('data-experience', String(merged.experienceYears));
          if (merged.desiredSalary) authSyncEl.setAttribute('data-salary', String(merged.desiredSalary));
          if (merged.currentCtc) authSyncEl.setAttribute('data-current-ctc', String(merged.currentCtc));
          if (merged.noticePeriod) authSyncEl.setAttribute('data-notice-period', String(merged.noticePeriod));
          if (merged.legallyAuthorized) authSyncEl.setAttribute('data-legally-authorized', merged.legallyAuthorized);
          if (merged.requireVisa) authSyncEl.setAttribute('data-visa', merged.requireVisa);
          if (merged.willingToRelocate) authSyncEl.setAttribute('data-willing-to-relocate', merged.willingToRelocate);
          if (merged.comfortableCommute) authSyncEl.setAttribute('data-comfortable-commute', merged.comfortableCommute);
          if (merged.educationLevel) authSyncEl.setAttribute('data-education-level', merged.educationLevel);
          if (merged.graduationYear) authSyncEl.setAttribute('data-graduation-year', String(merged.graduationYear));
          if (merged.englishProficiency) authSyncEl.setAttribute('data-english-proficiency', merged.englishProficiency);
          if (merged.resumeStrategy) authSyncEl.setAttribute('data-resume-strategy', merged.resumeStrategy);
          if (merged.targetResumeName) authSyncEl.setAttribute('data-target-resume-name', merged.targetResumeName);
        }

        window.dispatchEvent(new CustomEvent('JOBMERGE_PERSONA_UPDATE', { detail: merged }));
      } catch (err) {
        console.warn('[JobMerge Extension] Failed to sync candidate info to dashboard:', err);
      }
    } else if (msg.action === 'STOP_BOT' || msg.action === 'STOP_CRAWLING' || msg.action === 'BOT_STOPPED') {
      window.dispatchEvent(new CustomEvent('JOBMERGE_BOT_STOPPED', { detail: { state: 'cancelled' } }));
      window.dispatchEvent(new CustomEvent('JOBMERGE_STATE_CHANGED', { detail: { state: 'cancelled', log: 'Stopped by user' } }));
    } else if (msg.action === 'STATE_MACHINE_UPDATE' || msg.action === 'UPDATE_STATS') {
      window.dispatchEvent(new CustomEvent('JOBMERGE_STATE_CHANGED', {
        detail: {
          state: msg.state || msg.status,
          currentJob: msg.currentJob || null,
          applied: msg.applied ?? null,
          failed: msg.failed ?? null,
          skipped: msg.skipped ?? null,
          log: msg.log ?? null
        }
      }));
    }
  });

  console.log('[JobMerge Extension] Dashboard Bridge v' + EXTENSION_VERSION + ' Active');
})();
