// background.js - Chrome Extension Service Worker with Lifecycle State Machine & MV3 Keepalive

let isBotRunning = false;
let isBotPaused = false;
let appliedCount = 0;
let failedCount = 0;
let skippedCount = 0;
let botLimit = 15;
let currentExecutionState = 'idle';
let currentJobInfo = null;

// Long-lived Port connection for MV3 Service Worker Keepalive
const activeKeepalivePorts = new Set();
chrome.runtime.onConnect.addListener((port) => {
  if (port.name === 'jobmerge-crawler-keepalive') {
    activeKeepalivePorts.add(port);
    port.onDisconnect.addListener(() => {
      activeKeepalivePorts.delete(port);
    });
    port.onMessage.addListener((msg) => {
      if (msg.action === 'HEARTBEAT_PING') {
        port.postMessage({ action: 'HEARTBEAT_PONG', timestamp: Date.now() });
      }
    });
  }
});

// Alarm heartbeat backup
if (chrome.alarms) {
  chrome.alarms.onAlarm.addListener((alarm) => {
    if (alarm.name === 'jobmerge-worker-keepalive') {
      chrome.storage.local.get(['isApplying'], (data) => {
        if (!data.isApplying) {
          chrome.alarms.clear('jobmerge-worker-keepalive');
        } else {
          // Keep active tabs awake
          chrome.tabs.query({}, (tabs) => {
            tabs.forEach(tab => {
              if (tab.id) chrome.tabs.sendMessage(tab.id, { action: 'KEEPALIVE_TICK' }).catch(() => {});
            });
          });
        }
      });
    }
  });
}

// Valid states
// idle -> initializing -> scanning -> evaluating -> preparing_application -> filling_form -> submitting -> verifying_result -> syncing -> completed
// Auxiliary: paused, needs_user_input, failed, cancelled, submission_unknown

const TRUSTED_BROADCAST_HOSTS = [
  'jobmerge.ai',
  'jobmerge.in',
  'localhost',
  '127.0.0.1',
  'linkedin.com',
  'indeed.com',
  'ziprecruiter.com',
  'glassdoor.com',
  'naukri.com',
  'unstop.com',
  'lever.co',
  'greenhouse.io',
  'wellfound.com',
  'ashbyhq.com',
  'workatastartup.com'
];

function isTrustedBroadcastTab(tab) {
  if (!tab?.id || !tab.url) return false;
  try {
    const u = new URL(tab.url);
    const h = u.hostname.toLowerCase();
    return TRUSTED_BROADCAST_HOSTS.some(domain => h === domain || h.endsWith(`.${domain}`));
  } catch (_) {
    return false;
  }
}

function broadcastToTrustedTabs(payload) {
  chrome.tabs.query({}, (tabs) => {
    tabs.forEach(tab => {
      if (isTrustedBroadcastTab(tab)) {
        chrome.tabs.sendMessage(tab.id, payload).catch(() => {});
      }
    });
  });
}

function broadcastState(state, extra = {}) {
  currentExecutionState = state;
  if (extra.currentJob !== undefined) currentJobInfo = extra.currentJob;

  chrome.storage.local.set({
    currentState: state,
    currentJob: currentJobInfo,
    appliedCount,
    failedCount,
    skippedCount,
    lastActivityAt: Date.now()
  });

  const payload = {
    action: 'STATE_MACHINE_UPDATE',
    state,
    currentJob: currentJobInfo,
    applied: appliedCount,
    failed: failedCount,
    skipped: skippedCount,
    lastActivityAt: Date.now(),
    ...extra
  };

  chrome.runtime.sendMessage(payload).catch(() => {});
  broadcastToTrustedTabs(payload);
}

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (sender?.id && sender.id !== chrome.runtime.id) return false;
  if (message.action === 'START_BOT') {
    isBotRunning = true;
    isBotPaused = false;
    appliedCount = 0;
    failedCount = 0;
    skippedCount = 0;
    botLimit = message.limit || 15;
    
    // Save state across sessions
    chrome.storage.local.set({ 
      isApplying: true,
      isPaused: false,
      currentState: 'initializing',
      appliedCount: 0,
      failedCount: 0,
      skippedCount: 0,
      jobIndex: 0,
      visitedJobIds: [],
      appLimit: botLimit
    });

    if (chrome.alarms) {
      chrome.alarms.create('jobmerge-worker-keepalive', { periodInMinutes: 0.3 });
    }

    broadcastState('initializing', { log: 'Extension initializing auto-apply session...' });

    const keywordEncoded = encodeURIComponent(message.keyword || 'Software Engineer');
    const locationEncoded = message.location ? encodeURIComponent(message.location) : 'Bengaluru%2C%20India';
    const filters = message.filters || {};
    const remoteOnly = Boolean(filters.remoteOnly);
    const datePosted = filters.datePosted || 'any';
    let targetUrl = '';

    if (message.portal === 'Indeed') {
      const fromage = datePosted === '24h' ? '&fromage=1' : datePosted === 'week' ? '&fromage=7' : datePosted === 'month' ? '&fromage=30' : '';
      const remoteParam = remoteOnly ? '&remotejob=032b3046-06a3-4876-8dfd-474eb5e7ed11' : '';
      targetUrl = `https://www.indeed.com/jobs?q=${keywordEncoded}&l=${locationEncoded}${fromage}${remoteParam}`;
    } else if (message.portal === 'ZipRecruiter') {
      const daysParam = datePosted === '24h' ? '&days=1' : datePosted === 'week' ? '&days=7' : datePosted === 'month' ? '&days=30' : '';
      const remoteParam = remoteOnly ? '&refine_by_location_type=only_remote' : '';
      targetUrl = `https://www.ziprecruiter.com/jobs?search=${keywordEncoded}&location=${locationEncoded}${daysParam}${remoteParam}`;
    } else if (message.portal === 'Glassdoor') {
      const ageParam = datePosted === '24h' ? '&fromAge=1' : datePosted === 'week' ? '&fromAge=7' : datePosted === 'month' ? '&fromAge=30' : '';
      const remoteParam = remoteOnly ? '&remoteWorkType=1' : '';
      targetUrl = `https://www.glassdoor.com/Job/jobs.htm?sc.keyword=${keywordEncoded}&locT=C&locKeyword=${locationEncoded}${ageParam}${remoteParam}`;
    } else if (message.portal === 'Naukri') {
      const wfhParam = remoteOnly ? '?wfhType=2' : '';
      targetUrl = `https://www.naukri.com/${keywordEncoded.toLowerCase()}-jobs-in-${locationEncoded.toLowerCase()}${wfhParam}`;
    } else if (message.portal === 'Unstop') {
      targetUrl = `https://unstop.com/jobs?searchTerm=${keywordEncoded}`;
    } else if (message.portal === 'Wellfound') {
      targetUrl = `https://wellfound.com/jobs`;
    } else if (message.portal === 'Work at a Startup') {
      targetUrl = `https://www.workatastartup.com/jobs?query=${keywordEncoded}`;
    } else if (message.portal === 'Ashby') {
      targetUrl = `https://www.google.com/search?q=site:jobs.ashbyhq.com+${keywordEncoded}`;
    } else if (message.portal === 'Lever') {
      targetUrl = `https://www.google.com/search?q=site:jobs.lever.co+${keywordEncoded}`;
    } else if (message.portal === 'Greenhouse') {
      targetUrl = `https://www.google.com/search?q=site:boards.greenhouse.io+${keywordEncoded}`;
    } else {
      // LinkedIn (Default with Easy Apply Filter f_AL=true)
      const tprParam = datePosted === '24h' ? '&f_TPR=r86400' : datePosted === 'week' ? '&f_TPR=r604800' : datePosted === 'month' ? '&f_TPR=r2592000' : '';
      const remoteParam = remoteOnly ? '&f_WT=2' : '';
      targetUrl = `https://www.linkedin.com/jobs/search/?keywords=${keywordEncoded}&location=${locationEncoded}&f_AL=true${tprParam}${remoteParam}`;
    }

    console.log('[JobMerge Background] Launching target portal:', message.portal, '->', targetUrl);

    // Always create a fresh active tab so user sees the immediate redirect
    chrome.tabs.create({ url: targetUrl, active: true }, (newTab) => {
      console.log('[JobMerge Background] Successfully created new target tab:', newTab?.id);
    });

    if (typeof sendResponse === 'function') {
      sendResponse({ success: true, targetUrl });
    }
    return true;
  }

  else if (message.action === 'PAUSE_BOT') {
    isBotPaused = true;
    chrome.storage.local.set({ isPaused: true, currentState: 'paused' });
    broadcastState('paused', { log: 'Auto-Apply engine paused by user' });
    chrome.tabs.query({}, (tabs) => {
      tabs.forEach(tab => {
        if (tab.id) chrome.tabs.sendMessage(tab.id, { action: 'PAUSE_CRAWLING' }).catch(() => {});
      });
    });
  }

  else if (message.action === 'RESUME_BOT') {
    isBotPaused = false;
    isBotRunning = true;
    chrome.storage.local.set({ isPaused: false, isApplying: true, currentState: 'scanning' });
    broadcastState('scanning', { log: 'Auto-Apply engine resumed' });
    chrome.tabs.query({}, (tabs) => {
      tabs.forEach(tab => {
        if (tab.id) chrome.tabs.sendMessage(tab.id, { action: 'RESUME_CRAWLING' }).catch(() => {});
      });
    });
  }

  else if (message.action === 'STOP_BOT') {
    isBotRunning = false;
    isBotPaused = false;
    if (chrome.alarms) {
      chrome.alarms.clear('jobmerge-worker-keepalive');
      chrome.alarms.clear('jobmerge-batch-cooldown');
    }
    chrome.storage.local.set({ isApplying: false, isPaused: false, currentState: 'cancelled', isCooldownActive: false }, () => {
      broadcastState('cancelled', { log: 'Auto-Applier session stopped by user' });
      chrome.tabs.query({}, (tabs) => {
        tabs.forEach(tab => {
          if (tab.id) {
            chrome.tabs.sendMessage(tab.id, { action: 'STOP_CRAWLING' }).catch(() => {});
            chrome.tabs.sendMessage(tab.id, { action: 'STOP_BOT' }).catch(() => {});
            chrome.tabs.sendMessage(tab.id, { action: 'BOT_STOPPED' }).catch(() => {});
          }
        });
      });
    });
  }

  else if (message.action === 'STATE_TRANSITION') {
    broadcastState(message.state, {
      currentJob: message.currentJob,
      log: message.log,
      keywords: message.keywords,
      matchScore: message.matchScore,
      applied: appliedCount,
      limit: botLimit,
      failed: failedCount,
      skipped: skippedCount
    });
  }

  else if (message.action === 'JOB_APPLIED') {
    appliedCount = message.appliedCount || (appliedCount + 1);
    const appliedRecord = message.record || {
      id: message.jobId || `job-${Date.now()}`,
      jobId: message.jobId || `job-${Date.now()}`,
      title: message.title || 'Software Engineer',
      company: message.company || 'Employer',
      platform: message.platform || 'LinkedIn',
      appliedOn: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      status: 'Applied',
      resumeUsed: message.resumeUsed || 'Resume.pdf'
    };

    chrome.storage.local.get(['appliedJobsHistory'], (store) => {
      const history = Array.isArray(store.appliedJobsHistory) ? store.appliedJobsHistory : [];
      if (!history.some(h => h.id === appliedRecord.id || (h.title === appliedRecord.title && h.company === appliedRecord.company))) {
        history.unshift(appliedRecord);
        chrome.storage.local.set({ appliedJobsHistory: history });
      }
    });

    broadcastState('syncing', {
      applied: appliedCount,
      currentJob: { title: message.title, company: message.company },
      log: `✅ Successfully submitted application for ${message.title} at ${message.company}`,
      appliedJob: appliedRecord
    });

    broadcastToTrustedTabs({
      action: 'JOB_APPLIED',
      title: message.title,
      company: message.company,
      appliedCount: appliedCount,
      record: appliedRecord
    });

    if (appliedCount >= botLimit) {
      isBotRunning = false;
      if (chrome.alarms) {
        chrome.alarms.clear('jobmerge-worker-keepalive');
      }
      chrome.storage.local.set({ isApplying: false });
      broadcastState('completed', { log: `🎯 Goal achieved! Completed ${appliedCount}/${botLimit} applications.` });
      chrome.tabs.query({}, (tabs) => {
        tabs.forEach(tab => {
          if (tab.id) chrome.tabs.sendMessage(tab.id, { action: 'STOP_CRAWLING' }).catch(() => {});
        });
      });
    }
  }

  else if (message.action === 'JOB_SKIPPED') {
    skippedCount = message.skippedCount || (skippedCount + 1);
    broadcastState('scanning', {
      skipped: skippedCount,
      log: `⏭️ Skipped: ${message.reason || 'Criteria mismatch'} (${message.title || 'listing'})`
    });
  }

  else if (message.action === 'JOB_FAILED') {
    failedCount = message.failedCount || (failedCount + 1);
    broadcastState('failed', {
      failed: failedCount,
      currentJob: { title: message.title, company: message.company },
      log: `⚠️ Application failed for ${message.title || 'job'}: ${message.reason || 'Unknown error'}`
    });
  }
});
