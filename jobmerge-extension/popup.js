// popup.js - Interactive Companion & Direct Launcher for JobMerge Extension
document.addEventListener('DOMContentLoaded', () => {
  // Elements
  const statusBadge = document.getElementById('statusBadge');
  const statusText = document.getElementById('statusText');
  const statusDot = document.getElementById('statusDot');
  const closePopupBtn = document.getElementById('closePopupBtn');
  const tierBadge = document.getElementById('tierBadge');
  const userEmailText = document.getElementById('userEmailText');

  // Views
  const runningView = document.getElementById('runningView');
  const launcherView = document.getElementById('launcherView');

  // Running View Elements
  const activityTitle = document.getElementById('activityTitle');
  const activitySubtext = document.getElementById('activitySubtext');
  const progressBar = document.getElementById('progressBar');
  const progressCount = document.getElementById('progressCount');
  const pauseBtn = document.getElementById('pauseBtn');
  const pauseBtnText = document.getElementById('pauseBtnText');
  const pauseIcon = document.getElementById('pauseIcon');
  const stopBtn = document.getElementById('stopBtn');
  const ringArc = document.getElementById('ringArc');
  const agentAvatar = document.getElementById('agentAvatar');
  const openDashboardBtn = document.getElementById('openDashboardBtn');
  const openDashboardIdleBtn = document.getElementById('openDashboardIdleBtn');

  // Launcher View Form Elements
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

  // Screening Questionnaire Form Elements
  const toggleQuestionnaireBtn = document.getElementById('toggleQuestionnaireBtn');
  const questionnaireChevron = document.getElementById('questionnaireChevron');
  const questionnaireContent = document.getElementById('questionnaireContent');
  const qCandidateType = document.getElementById('qCandidateType');
  const qExperience = document.getElementById('qExperience');
  const qNoticePeriod = document.getElementById('qNoticePeriod');
  const qCurrentCtc = document.getElementById('qCurrentCtc');
  const qDesiredSalary = document.getElementById('qDesiredSalary');
  const qAuthorized = document.getElementById('qAuthorized');
  const qVisa = document.getElementById('qVisa');
  const qRelocate = document.getElementById('qRelocate');
  const qPhone = document.getElementById('qPhone');
  const saveQuestionnaireBtn = document.getElementById('saveQuestionnaireBtn');
  const qSaveNotice = document.getElementById('qSaveNotice');

  let hostUrl = 'http://localhost:3000';
  let activeResumeMode = 'pre_existing';
  let isCurrentlyRunning = false;
  let isCurrentlyPaused = false;
  let currentApplied = 0;
  let currentLimit = 15;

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

  // Resume file text extraction
  if (resumeFileInput) {
    resumeFileInput.addEventListener('change', async (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;

      const filename = file.name;
      if (resumeNameInput) resumeNameInput.value = filename;

      try {
        const text = await file.text();
        const emailMatch = text.match(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/);
        const phoneMatch = text.match(/(?:\+?\d{1,3}[-.\s]?)?\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}/);
        const expMatch = text.match(/(\d+)\+?\s*years?(?:\s+of)?\s+experience/i);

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

  // Screening Questionnaire Toggle & Handlers
  if (toggleQuestionnaireBtn && questionnaireContent) {
    toggleQuestionnaireBtn.addEventListener('click', () => {
      const isHidden = questionnaireContent.style.display === 'none';
      questionnaireContent.style.display = isHidden ? 'block' : 'none';
      if (questionnaireChevron) {
        questionnaireChevron.textContent = isHidden ? '▲ Collapse' : '▼ View & Edit';
      }
    });
  }

  if (qCandidateType) {
    qCandidateType.addEventListener('change', () => {
      const type = qCandidateType.value;
      if (type === 'student_intern') {
        if (qExperience) qExperience.value = '0';
        if (qNoticePeriod) qNoticePeriod.value = '0';
        if (qCurrentCtc) qCurrentCtc.value = '0';
        if (qDesiredSalary) qDesiredSalary.value = '25000';
      } else if (type === 'fresher') {
        if (qExperience) qExperience.value = '0';
        if (qNoticePeriod) qNoticePeriod.value = '0';
        if (qCurrentCtc) qCurrentCtc.value = '0';
        if (qDesiredSalary) qDesiredSalary.value = '600000';
      } else if (type === 'experienced') {
        if (qExperience && qExperience.value === '0') qExperience.value = '3';
        if (qNoticePeriod && qNoticePeriod.value === '0') qNoticePeriod.value = '30';
        if (qCurrentCtc && qCurrentCtc.value === '0') qCurrentCtc.value = '1000000';
        if (qDesiredSalary && (qDesiredSalary.value === '25000' || qDesiredSalary.value === '600000')) qDesiredSalary.value = '1400000';
      }
    });
  }

  if (saveQuestionnaireBtn) {
    saveQuestionnaireBtn.addEventListener('click', () => {
      chrome.storage.local.get(['candidateInfo'], (storeData) => {
        const prev = storeData.candidateInfo || {};
        const updated = {
          ...prev,
          candidateType: qCandidateType ? qCandidateType.value : (prev.candidateType || 'experienced'),
          experienceYears: qExperience ? qExperience.value : (prev.experienceYears || '3'),
          noticePeriod: qNoticePeriod ? qNoticePeriod.value : (prev.noticePeriod || '30'),
          currentCtc: qCurrentCtc ? qCurrentCtc.value : (prev.currentCtc || '1000000'),
          desiredSalary: qDesiredSalary ? qDesiredSalary.value : (prev.desiredSalary || '1400000'),
          legallyAuthorized: qAuthorized ? qAuthorized.value : (prev.legallyAuthorized || 'Yes'),
          requireVisa: qVisa ? qVisa.value : (prev.requireVisa || 'No'),
          willingToRelocate: qRelocate ? qRelocate.value : (prev.willingToRelocate || 'Yes'),
          phone: qPhone ? qPhone.value : (prev.phone || '9876543210'),
          phoneNumber: qPhone ? qPhone.value : (prev.phoneNumber || '9876543210')
        };

        chrome.storage.local.set({ candidateInfo: updated }, () => {
          if (qSaveNotice) {
            qSaveNotice.style.display = 'block';
            setTimeout(() => { if (qSaveNotice) qSaveNotice.style.display = 'none'; }, 3000);
          }
        });
      });
    });
  }

  // Update Running UI State
  function updateUIState(isRunning, isPaused, state = 'running', meta = {}) {
    isCurrentlyRunning = isRunning;
    isCurrentlyPaused = isPaused;

    if (!isRunning) {
      if (runningView) runningView.style.display = 'none';
      if (launcherView) launcherView.style.display = 'block';
      if (statusBadge) statusBadge.className = 'jm-status-pill idle';
      if (statusDot) statusDot.className = 'jm-status-dot';
      if (statusText) statusText.textContent = 'Idle';
      return;
    }

    if (runningView) runningView.style.display = 'block';
    if (launcherView) launcherView.style.display = 'none';

    if (typeof meta.applied === 'number') currentApplied = meta.applied;
    if (typeof meta.limit === 'number' && meta.limit > 0) currentLimit = meta.limit;

    const pct = currentLimit > 0 ? Math.min(100, Math.round((currentApplied / currentLimit) * 100)) : 0;
    if (progressBar) progressBar.style.width = `${pct}%`;
    if (progressCount) progressCount.textContent = `${currentApplied} / ${currentLimit}`;

    if (isPaused || state === 'paused') {
      if (statusBadge) statusBadge.className = 'jm-status-pill paused';
      if (statusDot) statusDot.className = 'jm-status-dot';
      if (statusText) statusText.textContent = 'Auto Apply';
      if (activityTitle) activityTitle.textContent = 'Agent Paused';
      if (activitySubtext) activitySubtext.textContent = 'Tap Resume to continue applying';
      if (pauseBtnText) pauseBtnText.textContent = 'Resume';
      if (pauseIcon) {
        pauseIcon.innerHTML = `<polygon points="6 4 20 12 6 20 6 4" fill="currentColor" stroke="none"/>`;
      }
      if (ringArc) ringArc.classList.remove('spinning');
      if (agentAvatar) agentAvatar.style.animationPlayState = 'paused';
      if (pauseBtn) pauseBtn.style.display = 'inline-flex';
      return;
    }

    if (state === 'completed' || (currentLimit > 0 && currentApplied >= currentLimit)) {
      if (statusBadge) statusBadge.className = 'jm-status-pill completed';
      if (statusDot) statusDot.className = 'jm-status-dot';
      if (statusText) statusText.textContent = 'Completed';
      if (activityTitle) activityTitle.textContent = 'Applications Completed';
      if (activitySubtext) activitySubtext.textContent = `Successfully submitted ${currentApplied} jobs cleanly`;
      if (ringArc) ringArc.classList.remove('spinning');
      if (agentAvatar) agentAvatar.style.animationPlayState = 'paused';
      if (pauseBtn) pauseBtn.style.display = 'none';
      if (progressBar) progressBar.style.width = '100%';
      return;
    }

    if (state === 'needs_user_input' || state === 'failed') {
      if (statusBadge) statusBadge.className = 'jm-status-pill failed';
      if (statusDot) statusDot.className = 'jm-status-dot';
      if (statusText) statusText.textContent = 'Action Required';
      if (activityTitle) activityTitle.textContent = 'Action Required';
      if (activitySubtext) activitySubtext.textContent = meta.log || 'Review required to proceed with application';
      if (ringArc) ringArc.classList.remove('spinning');
      if (pauseBtn) pauseBtn.style.display = 'inline-flex';
      return;
    }

    // Active Running State
    if (statusBadge) statusBadge.className = 'jm-status-pill';
    if (statusDot) statusDot.className = 'jm-status-dot pulsing';
    if (statusText) statusText.textContent = 'Auto Apply';
    if (activityTitle) activityTitle.textContent = 'Agent Running...';

    let sub = 'Applying to selected jobs';
    if (meta.log) {
      sub = meta.log;
    } else if (meta.currentJob?.title) {
      sub = meta.currentJob.company ? `${meta.currentJob.title} at ${meta.currentJob.company}` : meta.currentJob.title;
    } else if (state === 'scanning') {
      sub = 'Scanning target job listings...';
    } else if (state === 'evaluating') {
      sub = 'Evaluating job requirements...';
    } else if (state === 'tailoring_resume') {
      sub = 'Tailoring resume to role...';
    } else if (state === 'filling_form') {
      sub = 'Auto-filling application fields...';
    } else if (state === 'submitting') {
      sub = 'Submitting application form...';
    }
    if (activitySubtext) activitySubtext.textContent = sub;

    if (pauseBtn) pauseBtn.style.display = 'inline-flex';
    if (pauseBtnText) pauseBtnText.textContent = 'Pause';
    if (pauseIcon) {
      pauseIcon.innerHTML = `
        <rect x="6" y="4" width="3.5" height="16" rx="1.5" fill="currentColor"/>
        <rect x="14.5" y="4" width="3.5" height="16" rx="1.5" fill="currentColor"/>
      `;
    }
    if (ringArc) ringArc.classList.add('spinning');
    if (agentAvatar) agentAvatar.style.animationPlayState = 'running';
  }

  // Load Current State from Chrome Storage
  chrome.storage.local.get([
    'backendUrl', 'userEmail', 'targetPortal', 'searchKeyword', 'searchLocation',
    'appliedCount', 'failedCount', 'isApplying', 'isPaused', 'currentState', 'appLimit',
    'resumeStrategy', 'candidateInfo', 'targetResumeName', 'currentJob'
  ], (data) => {
    if (data.backendUrl) hostUrl = data.backendUrl;

    if (data.userEmail && userEmailText && tierBadge) {
      userEmailText.textContent = data.userEmail;
      userEmailText.title = data.userEmail;
      tierBadge.textContent = 'Active Sync';
      tierBadge.style.background = '#dcfce7';
      tierBadge.style.color = '#15803d';
    } else if (userEmailText && tierBadge) {
      userEmailText.textContent = 'Candidate Profile Linked';
      tierBadge.textContent = 'Ready';
      tierBadge.style.background = '#eff6ff';
      tierBadge.style.color = '#2563eb';
    }

    if (data.targetPortal && portalSelect) portalSelect.value = data.targetPortal;
    if (data.searchKeyword && keywordInput) keywordInput.value = data.searchKeyword;
    if (data.searchLocation && locationInput) locationInput.value = data.searchLocation;
    if (data.appLimit && limitInput) limitInput.value = data.appLimit;
    if (data.resumeStrategy && strategySelect) strategySelect.value = data.resumeStrategy;

    if (data.targetResumeName && resumeNameInput) {
      resumeNameInput.value = data.targetResumeName;
    } else if (data.candidateInfo?.targetResumeName && resumeNameInput) {
      resumeNameInput.value = data.candidateInfo.targetResumeName;
    }

    if (data.candidateInfo) {
      const c = data.candidateInfo;
      if (qCandidateType && c.candidateType) qCandidateType.value = c.candidateType;
      if (qExperience && (c.experienceYears !== undefined && c.experienceYears !== null)) qExperience.value = c.experienceYears;
      if (qNoticePeriod && c.noticePeriod) qNoticePeriod.value = c.noticePeriod;
      if (qCurrentCtc && c.currentCtc) qCurrentCtc.value = c.currentCtc;
      if (qDesiredSalary && c.desiredSalary) qDesiredSalary.value = c.desiredSalary;
      if (qAuthorized && c.legallyAuthorized) qAuthorized.value = c.legallyAuthorized;
      if (qVisa && c.requireVisa) qVisa.value = c.requireVisa;
      if (qRelocate && c.willingToRelocate) qRelocate.value = c.willingToRelocate;
      if (qPhone && (c.phoneNumber || c.phone)) qPhone.value = c.phoneNumber || c.phone;
    }

    currentApplied = typeof data.appliedCount === 'number' ? data.appliedCount : 0;
    currentLimit = typeof data.appLimit === 'number' ? data.appLimit : 15;

    updateUIState(Boolean(data.isApplying), Boolean(data.isPaused), data.currentState || 'scanning', {
      applied: currentApplied,
      limit: currentLimit,
      currentJob: data.currentJob
    });
  });

  // Start Automation Handler
  if (startBtn) {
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

        if (qCandidateType) candidateInfo.candidateType = qCandidateType.value;
        if (qExperience) candidateInfo.experienceYears = qExperience.value;
        if (qNoticePeriod) candidateInfo.noticePeriod = qNoticePeriod.value;
        if (qCurrentCtc) candidateInfo.currentCtc = qCurrentCtc.value;
        if (qDesiredSalary) candidateInfo.desiredSalary = qDesiredSalary.value;
        if (qAuthorized) candidateInfo.legallyAuthorized = qAuthorized.value;
        if (qVisa) candidateInfo.requireVisa = qVisa.value;
        if (qRelocate) candidateInfo.willingToRelocate = qRelocate.value;
        if (qPhone) {
          candidateInfo.phone = qPhone.value;
          candidateInfo.phoneNumber = qPhone.value;
        }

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

          currentApplied = 0;
          currentLimit = limit;
          updateUIState(true, false, 'initializing', { applied: 0, limit });
        });
      });
    });
  }

  // Pause / Resume Button Handler
  if (pauseBtn) {
    pauseBtn.addEventListener('click', () => {
      isCurrentlyPaused = !isCurrentlyPaused;
      if (isCurrentlyPaused) {
        chrome.runtime.sendMessage({ action: 'PAUSE_BOT' }, () => {});
        updateUIState(true, true, 'paused', { applied: currentApplied, limit: currentLimit });
      } else {
        chrome.runtime.sendMessage({ action: 'RESUME_BOT' }, () => {});
        updateUIState(true, false, 'scanning', { applied: currentApplied, limit: currentLimit });
      }
    });
  }

  // Stop Button Handler
  if (stopBtn) {
    stopBtn.addEventListener('click', () => {
      chrome.storage.local.set({ isApplying: false, isPaused: false }, () => {
        chrome.runtime.sendMessage({ action: 'STOP_BOT' }, () => {});
        updateUIState(false, false, 'idle');
      });
    });
  }

  // Close Popup (does NOT stop automation)
  if (closePopupBtn) {
    closePopupBtn.addEventListener('click', () => {
      window.close();
    });
  }

  // Open Dashboard Link Handlers
  function openDashboard() {
    chrome.tabs.query({}, (tabs) => {
      const existingTab = tabs.find(t => t.url && (t.url.includes('localhost:3000') || t.url.includes('jobmerge.com') || t.url.includes(hostUrl)));
      if (existingTab && existingTab.id) {
        chrome.tabs.update(existingTab.id, { active: true });
        chrome.windows.update(existingTab.windowId, { focused: true });
      } else {
        chrome.tabs.create({ url: hostUrl });
      }
    });
  }
  if (openDashboardBtn) openDashboardBtn.addEventListener('click', openDashboard);
  if (openDashboardIdleBtn) openDashboardIdleBtn.addEventListener('click', openDashboard);

  // Runtime Message Listener
  chrome.runtime.onMessage.addListener((message) => {
    if (message.action === 'STATE_MACHINE_UPDATE' || message.action === 'STATE_TRANSITION') {
      if (typeof message.applied === 'number') currentApplied = message.applied;
      if (typeof message.limit === 'number') currentLimit = message.limit;
      const isPaused = message.state === 'paused';
      updateUIState(true, isPaused, message.state, message);
    } else if (message.action === 'JOB_APPLIED') {
      if (typeof message.appliedCount === 'number') currentApplied = message.appliedCount;
      updateUIState(true, false, 'syncing', {
        applied: currentApplied,
        limit: currentLimit,
        currentJob: { title: message.title, company: message.company },
        log: `Submitted application for ${message.title || 'job'}`
      });
    } else if (message.action === 'JOB_FAILED') {
      updateUIState(true, false, 'failed', {
        log: message.reason || 'Application step could not be completed'
      });
    } else if (message.action === 'BOT_STOPPED' || message.action === 'STOP_BOT') {
      updateUIState(false, false, 'idle');
    }
  });
});