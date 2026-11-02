// dashboard-sync.js - Bidirectional Dashboard <-> Chrome Extension Data Pipeline
(function() {
  const EXTENSION_VERSION = "2.4.0";

  // Fast exit on external websites (don't interfere with LinkedIn, Google, etc.)
  const isLocalHost = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1';
  const isJobMergeDomain = window.location.hostname.includes('jobmerge') || window.location.hostname.includes('vercel.app');
  const hasSyncElement = !!document.getElementById('jobmerge-sync-auth');

  if (!isLocalHost && !isJobMergeDomain && !hasSyncElement) {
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
    let candidateInfo = null;

    if (authSyncEl) {
      candidateInfo = {
        firstName: authSyncEl.getAttribute('data-first-name') || '',
        lastName: authSyncEl.getAttribute('data-last-name') || '',
        phone: authSyncEl.getAttribute('data-phone') || '',
        city: authSyncEl.getAttribute('data-city') || '',
        experienceYears: authSyncEl.getAttribute('data-experience') || '3',
        desiredSalary: authSyncEl.getAttribute('data-salary') || '120000',
        requireVisa: authSyncEl.getAttribute('data-visa') || 'No',
        websiteUrl: authSyncEl.getAttribute('data-website') || '',
        linkedinUrl: authSyncEl.getAttribute('data-linkedin') || '',
        resumeStrategy: authSyncEl.getAttribute('data-resume-strategy') || 'single_master',
        targetResumeName: authSyncEl.getAttribute('data-target-resume-name') || authSyncEl.getAttribute('data-resume-filename') || '',
        resumeFilename: authSyncEl.getAttribute('data-target-resume-name') || authSyncEl.getAttribute('data-resume-filename') || ''
      };
      authSyncEl.setAttribute('data-extension-ready', 'true');
      authSyncEl.setAttribute('data-extension-version', EXTENSION_VERSION);
    }

    // Fallback to localStorage persona if DOM element not hydrated yet
    if (!candidateInfo) {
      try {
        const savedPersona = localStorage.getItem('jobmerge_auto_apply_persona');
        if (savedPersona) {
          const parsed = JSON.parse(savedPersona);
          candidateInfo = {
            firstName: parsed.firstName || '',
            lastName: parsed.lastName || '',
            phone: parsed.phoneNumber || parsed.phone || '',
            city: parsed.currentCity || parsed.city || '',
            experienceYears: parsed.experienceYears || '3',
            desiredSalary: parsed.desiredSalary || '120000',
            requireVisa: parsed.requireVisa || 'No',
            websiteUrl: parsed.websiteUrl || '',
            linkedinUrl: parsed.linkedinUrl || ''
          };
        }
      } catch (_) {}
    }

    const token = authSyncEl?.getAttribute('data-token') || 'jobmerge_vip_token_2026';
    const apiUrl = authSyncEl?.getAttribute('data-api-url') || window.location.origin || 'http://localhost:3000';
    const geminiKey = authSyncEl?.getAttribute('data-gemini-key') || '';
    const userEmail = authSyncEl?.getAttribute('data-user-email') || '';

    const saveObj = {
      apiToken: token,
      backendUrl: apiUrl,
      geminiApiKey: geminiKey,
      userEmail: userEmail,
      resumeStrategy: candidateInfo?.resumeStrategy || 'single_master',
      targetResumeName: candidateInfo?.targetResumeName || '',
      ...(candidateInfo ? { candidateInfo } : {})
    };

    try {
      if (chrome?.storage?.local) {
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
  chrome.runtime.onMessage.addListener((msg) => {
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
