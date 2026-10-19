// popup.js - Clean Companion Status View for JobMerge Extension

document.addEventListener('DOMContentLoaded', () => {
  const statusBadge = document.getElementById('statusBadge');
  const statusText = document.getElementById('statusText');
  const tierBadge = document.getElementById('tierBadge');
  const userEmailText = document.getElementById('userEmailText');
  const targetPortalText = document.getElementById('targetPortalText');
  const targetKeywordsText = document.getElementById('targetKeywordsText');
  const appliedCount = document.getElementById('appliedCount');
  const failedCount = document.getElementById('failedCount');
  const openDashboardBtn = document.getElementById('openDashboardBtn');
  const stopBtn = document.getElementById('stopBtn');

  let hostUrl = 'http://localhost:3000';

  // Load current state from storage
  chrome.storage.local.get([
    'backendUrl', 'userEmail', 'targetPortal', 'searchKeyword', 'searchLocation',
    'appliedCount', 'failedCount', 'applied', 'failed', 'isApplying', 'appLimit'
  ], (data) => {
    if (data.backendUrl) hostUrl = data.backendUrl;

    // Display user email
    if (data.userEmail) {
      userEmailText.textContent = data.userEmail;
      userEmailText.title = data.userEmail;
      tierBadge.textContent = 'Active Sync';
      tierBadge.style.background = '#dcfce7';
      tierBadge.style.color = '#15803d';
    } else {
      userEmailText.textContent = 'Not linked (open dashboard)';
      tierBadge.textContent = 'Standby';
      tierBadge.style.background = '#f1f5f9';
      tierBadge.style.color = '#64748b';
    }

    // Display session details
    if (data.targetPortal) {
      targetPortalText.textContent = data.targetPortal;
    }
    if (data.searchKeyword) {
      targetKeywordsText.textContent = `${data.searchKeyword}${data.searchLocation ? ' • ' + data.searchLocation : ''}`;
    }

    // Display counts
    const countApplied = typeof data.appliedCount === 'number' ? data.appliedCount : (data.applied || 0);
    const countFailed = typeof data.failedCount === 'number' ? data.failedCount : (data.failed || 0);
    appliedCount.textContent = countApplied;
    failedCount.textContent = countFailed;

    // Running state
    updateRunningUI(Boolean(data.isApplying));
  });

  function updateRunningUI(isRunning) {
    if (isRunning) {
      statusBadge.classList.add('active');
      statusText.textContent = 'Automating';
      stopBtn.style.display = 'flex';
      openDashboardBtn.innerHTML = '<span>View Live Progress</span><span>→</span>';
    } else {
      statusBadge.classList.remove('active');
      statusText.textContent = 'Idle';
      stopBtn.style.display = 'none';
      openDashboardBtn.innerHTML = '<span>Open JobMerge Dashboard</span><span>→</span>';
    }
  }

  // Open Dashboard handler
  openDashboardBtn.addEventListener('click', () => {
    chrome.tabs.query({}, (tabs) => {
      const existingTab = tabs.find(t => t.url && (t.url.includes('localhost:3000') || t.url.includes('jobmerge.com') || t.url.includes(hostUrl)));
      if (existingTab && existingTab.id) {
        chrome.tabs.update(existingTab.id, { active: true });
        chrome.windows.update(existingTab.windowId, { focused: true });
      } else {
        chrome.tabs.create({ url: hostUrl });
      }
    });
  });

  // Stop button handler
  stopBtn.addEventListener('click', () => {
    chrome.storage.local.set({ isApplying: false }, () => {
      chrome.runtime.sendMessage({ action: 'STOP_BOT' });
      updateRunningUI(false);
    });
  });

  // Real-time updates from background worker or content scripts
  chrome.runtime.onMessage.addListener((message) => {
    if (message.action === 'UPDATE_STATS' || message.action === 'JOB_APPLIED') {
      if (typeof message.applied === 'number') appliedCount.textContent = message.applied;
      if (typeof message.appliedCount === 'number') appliedCount.textContent = message.appliedCount;
      if (typeof message.failed === 'number') failedCount.textContent = message.failed;
      if (typeof message.failedCount === 'number') failedCount.textContent = message.failedCount;
      updateRunningUI(true);
    } else if (message.action === 'BOT_STOPPED' || message.action === 'STOP_BOT') {
      updateRunningUI(false);
    }
  });
});
