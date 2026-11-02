// popup.js - Interactive Companion & Direct Launcher for JobMerge Extension
document.addEventListener('DOMContentLoaded', () => {
  const statusBadge = document.getElementById('statusBadge');
  const statusText = document.getElementById('statusText');
  const tierBadge = document.getElementById('tierBadge');
  const userEmailText = document.getElementById('userEmailText');
  const statsCard = document.getElementById('statsCard');
  const launcherCard = document.getElementById('launcherCard');
  const targetPortalText = document.getElementById('targetPortalText');
  const targetKeywordsText = document.getElementById('targetKeywordsText');
  const appliedCount = document.getElementById('appliedCount');
  const failedCount = document.getElementById('failedCount');
  const openDashboardBtn = document.getElementById('openDashboardBtn');
  const stopBtn = document.getElementById('stopBtn');
  const startBtn = document.getElementById('startBtn');
  const portalSelect = document.getElementById('portalSelect');
  const keywordInput = document.getElementById('keywordInput');
  const locationInput = document.getElementById('locationInput');
  const limitInput = document.getElementById('limitInput');
  const strategySelect = document.getElementById('strategySelect');
  const radioResumePreExisting = document.getElementById('radioResumePreExisting');
  const radioResumeUpload = document.getElementById('radioResumeUpload');
  const choiceLabelPreExisting = document.getElementById('choiceLabelPreExisting');
  const choiceLabelUpload = document.getElementById('choiceLabelUpload');
  const preExistingBox = document.getElementById('preExistingBox');
  const uploadResumeBox = document.getElementById('uploadResumeBox');
  const resumeNameInput = document.getElementById('resumeNameInput');
  const resumeFileInput = document.getElementById('resumeFileInput');
  const uploadExtractNotice = document.getElementById('uploadExtractNotice');

  let hostUrl = 'http://localhost:3000';
  let activeResumeMode = 'pre_existing';

  function setResumeChoice(mode) {
    activeResumeMode = mode;
    if (mode === 'pre_existing') {
      if (radioResumePreExisting) radioResumePreExisting.checked = true;
      if (choiceLabelPreExisting) {
        choiceLabelPreExisting.style.background = '#eff6ff';
        choiceLabelPreExisting.style.borderColor = '#3b82f6';
      }
      if (choiceLabelUpload) {
        choiceLabelUpload.style.background = '#ffffff';
        choiceLabelUpload.style.borderColor = '#cbd5e1';
      }
      if (preExistingBox) preExistingBox.style.display = 'block';
      if (uploadResumeBox) uploadResumeBox.style.display = 'none';
    } else {
      if (radioResumeUpload) radioResumeUpload.checked = true;
      if (choiceLabelUpload) {
        choiceLabelUpload.style.background = '#eff6ff';
        choiceLabelUpload.style.borderColor = '#3b82f6';
      }
      if (choiceLabelPreExisting) {
        choiceLabelPreExisting.style.background = '#ffffff';
        choiceLabelPreExisting.style.borderColor = '#cbd5e1';
      }
      if (uploadResumeBox) uploadResumeBox.style.display = 'block';
      if (preExistingBox) preExistingBox.style.display = 'none';
    }
  }

  if (radioResumePreExisting) {
    radioResumePreExisting.addEventListener('change', () => setResumeChoice('pre_existing'));
  }
  if (choiceLabelPreExisting) {
    choiceLabelPreExisting.addEventListener('click', () => setResumeChoice('pre_existing'));
  }
  if (radioResumeUpload) {
    radioResumeUpload.addEventListener('change', () => setResumeChoice('upload'));
  }
  if (choiceLabelUpload) {
    choiceLabelUpload.addEventListener('click', () => setResumeChoice('upload'));
  }

  // Pure Deterministic Local Resume Extraction (0 Token Cost, 0 API Calls)
  if (resumeFileInput) {
    resumeFileInput.addEventListener('change', async (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;

      const filename = file.name;
      if (resumeNameInput) resumeNameInput.value = filename;

      try {
        const text = await file.text();
        // Deterministic Extraction Heuristics
        const emailMatch = text.match(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/);
        const phoneMatch = text.match(/(?:\+?\d{1,3}[-.\s]?)?\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}/);
        const expMatch = text.match(/(\d+)\+?\s*years?(?:\s+of)?\s+experience/i);

        // Approximate total years from date ranges (e.g. 2021 - 2024 or 2022 - Present)
        let computedYears = 0;
        const yearMatches = Array.from(text.matchAll(/\b(20\d\d)\b\s*[-–—to]+\s*\b(20\d\d|present|current)\b/gi));
        if (yearMatches.length > 0) {
          const currentYear = new Date().getFullYear();
          yearMatches.forEach(m => {
            const startY = parseInt(m[1], 10);
            const endY = /present|current/i.test(m[2]) ? currentYear : parseInt(m[2], 10);
            if (endY >= startY && endY - startY <= 30) {
              computedYears += (endY - startY);
            }
          });
        }
        if (expMatch && parseInt(expMatch[1], 10) > computedYears) {
          computedYears = parseInt(expMatch[1], 10);
        }

        chrome.storage.local.get(['candidateInfo'], (storageData) => {
          const currentInfo = storageData.candidateInfo || {};
          const updated = {
            ...currentInfo,
            targetResumeName: filename,
            resumeFilename: filename,
            ...(emailMatch ? { email: emailMatch[0] } : {}),
            ...(phoneMatch ? { phone: phoneMatch[0] } : {}),
            ...(computedYears > 0 ? { experienceYears: String(computedYears) } : {})
          };

          chrome.storage.local.set({
            targetResumeName: filename,
            candidateInfo: updated
          }, () => {
            if (uploadExtractNotice) {
              uploadExtractNotice.textContent = `✓ Extracted: ${filename} (${computedYears || currentInfo.experienceYears || '0'} yrs exp) • 0 tokens used`;
              uploadExtractNotice.style.display = 'block';
            }
          });
        });
      } catch (err) {
        console.warn('Local text extraction fallback for binary PDF:', err);
        chrome.storage.local.set({ targetResumeName: filename });
        if (uploadExtractNotice) {
          uploadExtractNotice.textContent = `✓ Selected: ${filename}`;
          uploadExtractNotice.style.display = 'block';
        }
      }
    });
  }

  // Load current state from storage
  chrome.storage.local.get([
    'backendUrl', 'userEmail', 'targetPortal', 'searchKeyword', 'searchLocation',
    'appliedCount', 'failedCount', 'isApplying', 'appLimit', 'resumeStrategy', 'candidateInfo', 'targetResumeName'
  ], (data) => {
    if (data.backendUrl) hostUrl = data.backendUrl;

    if (data.userEmail) {
      userEmailText.textContent = data.userEmail;
      userEmailText.title = data.userEmail;
      tierBadge.textContent = 'Active Sync';
      tierBadge.style.background = '#dcfce7';
      tierBadge.style.color = '#15803d';
    } else {
      userEmailText.textContent = 'Candidate Profile Linked';
      tierBadge.textContent = 'Ready';
      tierBadge.style.background = '#eff6ff';
      tierBadge.style.color = '#2563eb';
    }

    if (data.targetPortal && portalSelect) {
      portalSelect.value = data.targetPortal;
      targetPortalText.textContent = data.targetPortal;
    }
    if (data.searchKeyword && keywordInput) {
      keywordInput.value = data.searchKeyword;
      targetKeywordsText.textContent = `${data.searchKeyword}${data.searchLocation ? ' • ' + data.searchLocation : ''}`;
    }
    if (data.searchLocation && locationInput) {
      locationInput.value = data.searchLocation;
    }
    if (data.appLimit && limitInput) {
      limitInput.value = data.appLimit;
    }
    if (data.resumeStrategy && strategySelect) {
      strategySelect.value = data.resumeStrategy;
    }
    if (data.targetResumeName && resumeNameInput) {
      resumeNameInput.value = data.targetResumeName;
    } else if (data.candidateInfo?.targetResumeName && resumeNameInput) {
      resumeNameInput.value = data.candidateInfo.targetResumeName;
    }

    const countApplied = typeof data.appliedCount === 'number' ? data.appliedCount : 0;
    const countFailed = typeof data.failedCount === 'number' ? data.failedCount : 0;
    appliedCount.textContent = countApplied;
    failedCount.textContent = countFailed;

    updateRunningUI(Boolean(data.isApplying));
  });

  function updateRunningUI(isRunning) {
    if (isRunning) {
      statusBadge.classList.add('active');
      statusText.textContent = 'Automating';
      statsCard.style.display = 'block';
      launcherCard.style.display = 'none';
      stopBtn.style.display = 'flex';
      openDashboardBtn.innerHTML = '<span>View Live Dashboard</span><span>→</span>';
    } else {
      statusBadge.classList.remove('active');
      statusText.textContent = 'Idle';
      statsCard.style.display = 'none';
      launcherCard.style.display = 'block';
      stopBtn.style.display = 'none';
      openDashboardBtn.innerHTML = '<span>Open JobMerge Dashboard</span><span>→</span>';
    }
  }

  // Direct Start from Popup
  startBtn.addEventListener('click', () => {
    const portal = portalSelect.value;
    const keyword = keywordInput.value.trim() || 'Software Engineer';
    const location = locationInput.value.trim() || 'Bengaluru, India';
    const limit = parseInt(limitInput.value, 10) || 15;
    const strategy = strategySelect.value;
    const resumeName = (resumeNameInput ? resumeNameInput.value.trim() : '') || 'Candidate_Resume.pdf';

    chrome.storage.local.get(['candidateInfo'], (storeData) => {
      const candidateInfo = storeData.candidateInfo || {};
      candidateInfo.targetResumeName = resumeName;
      candidateInfo.resumeFilename = resumeName;
      candidateInfo.resumeStrategy = strategy;

      chrome.storage.local.set({
        targetPortal: portal,
        searchKeyword: keyword,
        searchLocation: location,
        appLimit: limit,
        resumeStrategy: strategy,
        targetResumeName: resumeName,
        candidateInfo: candidateInfo,
        isApplying: true,
        isPaused: false,
        currentState: 'initializing',
        appliedCount: 0,
        failedCount: 0,
        skippedCount: 0,
        jobIndex: 0,
        visitedJobIds: []
      }, () => {
        chrome.runtime.sendMessage({
          action: 'START_BOT',
          portal,
          keyword,
          location,
          limit,
          resumeStrategy: strategy,
          targetResumeName: resumeName
        }, () => {});

        targetPortalText.textContent = portal;
        targetKeywordsText.textContent = `${keyword} • ${location}`;
        appliedCount.textContent = '0';
        failedCount.textContent = '0';
        updateRunningUI(true);
      });
    });
  });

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
    chrome.storage.local.set({ isApplying: false, isPaused: false }, () => {
      chrome.runtime.sendMessage({ action: 'STOP_BOT' }, () => {});
      updateRunningUI(false);
    });
  });

  // Real-time updates from background worker or content scripts
  chrome.runtime.onMessage.addListener((message) => {
    if (message.action === 'STATE_MACHINE_UPDATE' || message.action === 'UPDATE_STATS' || message.action === 'JOB_APPLIED') {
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
