// dashboard-sync.js - Bidirectional Dashboard <-> Chrome Extension Data Pipeline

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
}

syncKeys();

// Listen for Start event from web dashboard
window.addEventListener('JOBMERGE_START_BOT', (e) => {
  const { keyword, location, limit, portal, userEmail } = e.detail || {};
  const targetLimit = parseInt(limit, 10) || 15;
  
  chrome.storage.local.set({
    searchKeyword: keyword || 'Software Engineer',
    searchLocation: location || 'United States',
    appLimit: targetLimit,
    targetPortal: portal || 'LinkedIn',
    isApplying: true,
    appliedCount: 0,
    failedCount: 0,
    jobIndex: 0,
    visitedJobIds: [],
    ...(userEmail ? { userEmail } : {})
  }, () => {
    chrome.runtime.sendMessage({
      action: 'START_BOT',
      keyword: keyword || 'Software Engineer',
      location: location || 'United States',
      limit: targetLimit,
      portal: portal || 'LinkedIn'
    });
  });
});

// Listen for Stop event from web dashboard
window.addEventListener('JOBMERGE_STOP_BOT', () => {
  chrome.storage.local.set({ isApplying: false }, () => {
    chrome.runtime.sendMessage({ action: 'STOP_BOT' });
  });
});
