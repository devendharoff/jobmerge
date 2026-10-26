// background.js - Chrome Extension Service Worker with Lifecycle State Machine

let isBotRunning = false;
let isBotPaused = false;
let appliedCount = 0;
let failedCount = 0;
let skippedCount = 0;
let botLimit = 15;
let currentExecutionState = 'idle';
let currentJobInfo = null;

// Valid states
// idle -> initializing -> scanning -> evaluating -> preparing_application -> filling_form -> submitting -> verifying_result -> syncing -> completed
// Auxiliary: paused, needs_user_input, failed, cancelled, submission_unknown

function broadcastState(state, extra = {}) {
  currentExecutionState = state;
  if (extra.currentJob !== undefined) currentJobInfo = extra.currentJob;

  chrome.storage.local.set({
    currentState: state,
    currentJob: currentJobInfo,
    appliedCount,
    failedCount,
    skippedCount
  });

  const payload = {
    action: 'STATE_MACHINE_UPDATE',
    state,
    currentJob: currentJobInfo,
    applied: appliedCount,
    failed: failedCount,
    skipped: skippedCount,
    ...extra
  };

  chrome.runtime.sendMessage(payload).catch(() => {});

  // Relay to all active tabs (including JobMerge dashboard)
  chrome.tabs.query({}, (tabs) => {
    tabs.forEach(tab => {
      if (tab.id) {
        chrome.tabs.sendMessage(tab.id, payload).catch(() => {});
      }
    });
  });
}

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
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

    broadcastState('initializing', { log: 'Extension initializing auto-apply session...' });

    // Find active tab and direct to target search URL
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      const activeTab = tabs[0];
      const keywordEncoded = encodeURIComponent(message.keyword || 'Software Engineer');
      const locationEncoded = message.location ? encodeURIComponent(message.location) : 'United%20States';
      let targetUrl = '';

      if (message.portal === 'Indeed') {
        targetUrl = `https://www.indeed.com/jobs?q=${keywordEncoded}&l=${locationEncoded}`;
      } else if (message.portal === 'ZipRecruiter') {
        targetUrl = `https://www.ziprecruiter.com/jobs?search=${keywordEncoded}&location=${locationEncoded}`;
      } else if (message.portal === 'Glassdoor') {
        targetUrl = `https://www.glassdoor.com/Job/jobs.htm?sc.keyword=${keywordEncoded}&locT=C&locKeyword=${locationEncoded}`;
      } else if (message.portal === 'Naukri') {
        targetUrl = `https://www.naukri.com/${keywordEncoded.toLowerCase()}-jobs-in-${locationEncoded.toLowerCase()}`;
      } else if (message.portal === 'Unstop') {
        targetUrl = `https://unstop.com/jobs?searchTerm=${keywordEncoded}`;
      } else if (message.portal === 'Lever' || message.portal === 'Greenhouse') {
        targetUrl = activeTab?.url || 'https://www.google.com/search?q=' + keywordEncoded + '+careers';
      } else {
        // LinkedIn (Default with Easy Apply Filter f_AL=true)
        targetUrl = `https://www.linkedin.com/jobs/search/?keywords=${keywordEncoded}&location=${locationEncoded}&f_AL=true`;
      }
      
      const portalDomains = ['linkedin.com', 'indeed.com', 'ziprecruiter.com', 'glassdoor.com', 'naukri.com', 'unstop.com', 'lever.co', 'greenhouse.io'];
      const matchesPortal = activeTab && activeTab.url && portalDomains.some(d => activeTab.url.includes(d));

      if (matchesPortal) {
        chrome.tabs.update(activeTab.id, { url: targetUrl });
      } else {
        chrome.tabs.create({ url: targetUrl });
      }
    });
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
    chrome.storage.local.set({ isApplying: false, isPaused: false, currentState: 'cancelled' }, () => {
      broadcastState('cancelled', { log: 'Auto-Applier session stopped by user' });
      chrome.tabs.query({}, (tabs) => {
        tabs.forEach(tab => {
          if (tab.id) {
            chrome.tabs.sendMessage(tab.id, { action: 'STOP_CRAWLING' }).catch(() => {});
          }
        });
      });
    });
  }

  else if (message.action === 'STATE_TRANSITION') {
    broadcastState(message.state, {
      currentJob: message.currentJob,
      log: message.log
    });
  }

  else if (message.action === 'JOB_APPLIED') {
    appliedCount = message.appliedCount || (appliedCount + 1);
    broadcastState('syncing', {
      applied: appliedCount,
      currentJob: { title: message.title, company: message.company },
      log: `✅ Successfully submitted application for ${message.title} at ${message.company}`
    });

    if (appliedCount >= botLimit) {
      isBotRunning = false;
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
