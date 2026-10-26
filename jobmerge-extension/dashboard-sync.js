// dashboard-sync.js - Bidirectional Dashboard <-> Chrome Extension Data Pipeline

const EXTENSION_VERSION = "2.3.0";

function syncKeys() {
  const authSyncEl = document.getElementById('jobmerge-sync-auth');
  const token = authSyncEl?.getAttribute('data-token') || 'jobmerge_vip_token_2026';
  const apiUrl = authSyncEl?.getAttribute('data-api-url') || window.location.origin || 'http://localhost:3000';
  const geminiKey = authSyncEl?.getAttribute('data-gemini-key') || '';
  const userEmail = authSyncEl?.getAttribute('data-user-email') || '';
  
  const saveObj = {
    apiToken: token,
    backendUrl: apiUrl,
    geminiApiKey: geminiKey,
    userEmail: userEmail
  };

  chrome.storage.local.set(saveObj);

  // Announce presence to page DOM
  if (authSyncEl) {
    authSyncEl.setAttribute('data-extension-ready', 'true');
    authSyncEl.setAttribute('data-extension-version', EXTENSION_VERSION);
  }
  window.dispatchEvent(new CustomEvent('JOBMERGE_EXTENSION_READY', {
    detail: { version: EXTENSION_VERSION, ready: true, userEmail }
  }));
}

syncKeys();

// Listen for PING requests from web dashboard to verify connection status
window.addEventListener('JOBMERGE_PING', () => {
  syncKeys();
  chrome.storage.local.get(['isApplying', 'appliedCount', 'failedCount', 'skippedCount', 'currentState', 'currentJob'], (data) => {
    window.dispatchEvent(new CustomEvent('JOBMERGE_PONG', {
      detail: {
        version: EXTENSION_VERSION,
        ready: true,
        isApplying: !!data.isApplying,
        appliedCount: data.appliedCount || 0,
        failedCount: data.failedCount || 0,
        skippedCount: data.skippedCount || 0,
        currentState: data.currentState || 'idle',
        currentJob: data.currentJob || null
      }
    }));
  });
});

// Listen for Start event from web dashboard
window.addEventListener('JOBMERGE_START_BOT', (e) => {
  const { keyword, location, limit, portal, userEmail, userInfo, filters } = e.detail || {};
  const targetLimit = parseInt(limit, 10) || 15;
  
  chrome.storage.local.set({
    searchKeyword: keyword || 'Software Engineer',
    searchLocation: location || 'United States',
    appLimit: targetLimit,
    targetPortal: portal || 'LinkedIn',
    isApplying: true,
    isPaused: false,
    currentState: 'initializing',
    appliedCount: 0,
    failedCount: 0,
    skippedCount: 0,
    jobIndex: 0,
    visitedJobIds: [],
    ...(userEmail ? { userEmail } : {}),
    ...(userInfo ? { candidateInfo: userInfo } : {}),
    ...(filters ? { searchFilters: filters } : {})
  }, () => {
    chrome.runtime.sendMessage({
      action: 'START_BOT',
      keyword: keyword || 'Software Engineer',
      location: location || 'United States',
      limit: targetLimit,
      portal: portal || 'LinkedIn',
      userEmail: userEmail || '',
      userInfo: userInfo || null
    });

    window.dispatchEvent(new CustomEvent('JOBMERGE_BOT_STARTED', {
      detail: { portal: portal || 'LinkedIn', limit: targetLimit }
    }));
  });
});

// Listen for Pause event from web dashboard
window.addEventListener('JOBMERGE_PAUSE_BOT', () => {
  chrome.storage.local.set({ isPaused: true, currentState: 'paused' }, () => {
    chrome.runtime.sendMessage({ action: 'PAUSE_BOT' });
    window.dispatchEvent(new CustomEvent('JOBMERGE_STATE_CHANGED', { detail: { state: 'paused' } }));
  });
});

// Listen for Resume event from web dashboard
window.addEventListener('JOBMERGE_RESUME_BOT', () => {
  chrome.storage.local.set({ isPaused: false, isApplying: true, currentState: 'scanning' }, () => {
    chrome.runtime.sendMessage({ action: 'RESUME_BOT' });
    window.dispatchEvent(new CustomEvent('JOBMERGE_STATE_CHANGED', { detail: { state: 'scanning' } }));
  });
});

// Listen for Stop event from web dashboard
window.addEventListener('JOBMERGE_STOP_BOT', () => {
  chrome.storage.local.set({ isApplying: false, isPaused: false, currentState: 'cancelled' }, () => {
    chrome.runtime.sendMessage({ action: 'STOP_BOT' });
    window.dispatchEvent(new CustomEvent('JOBMERGE_BOT_STOPPED', { detail: { state: 'cancelled' } }));
  });
});

// Relay background / content-script runtime messages back to web dashboard
chrome.runtime.onMessage.addListener((msg) => {
  if (msg.action === 'STATE_MACHINE_UPDATE' || msg.action === 'UPDATE_STATS') {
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
