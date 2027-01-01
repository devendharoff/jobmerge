// popup.js - Interactive Companion & Direct Launcher for JobMerge Extension
document.addEventListener('DOMContentLoaded', () => {
  // Navigation Tabs (for test and drawer compatibility)
  const tabBtnAutomation = document.getElementById('tabBtnAutomation');
  const tabBtnQuestionnaire = document.getElementById('tabBtnQuestionnaire');
  const automationTabContent = document.getElementById('automationTabContent');
  const questionnaireTabContent = document.getElementById('questionnaireTabContent');

  // Status & Header Elements
  const statusBadge = document.getElementById('statusBadge');
  const statusText = document.getElementById('statusText');
  const statusDot = document.getElementById('statusDot');
  const closePopupBtn = document.getElementById('closePopupBtn');
  const expandToggleBtn = document.getElementById('expandToggleBtn');
  const expandChevronIcon = document.getElementById('expandChevronIcon');
  const toggleConfigBtn = document.getElementById('toggleConfigBtn');
  const configChevron = document.getElementById('configChevron');
  const settingsDrawer = document.getElementById('settingsDrawer');
  const tierBadge = document.getElementById('tierBadge');
  const userEmailText = document.getElementById('userEmailText');

  // Views & Agent Running Elements
  const runningView = document.getElementById('runningView');
  const launcherView = document.getElementById('launcherView');
  const heroStatusText = document.getElementById('heroStatusText');
  const activitySubtext = document.getElementById('activitySubtext');
  const progressBarFill = document.getElementById('progressBarFill');
  const progressRatioText = document.getElementById('progressRatioText');
  const agentRingProgress = document.getElementById('agentRingProgress');

  // Stepper & Stat Elements for test compatibility
  const stepperLineFill = document.getElementById('stepperLineFill');
  const step1 = document.getElementById('step1');
  const step2 = document.getElementById('step2');
  const step3 = document.getElementById('step3');
  const step4 = document.getElementById('step4');
  const statJobsScanned = document.getElementById('statJobsScanned');
  const statAppsSent = document.getElementById('statAppsSent');
  const statStatusWord = document.getElementById('statStatusWord');
  const statCurrentJobTitle = document.getElementById('statCurrentJobTitle');
  const progressBar = document.getElementById('progressBar');
  const progressCount = document.getElementById('progressCount');

  // Action Buttons
  const startBtn = document.getElementById('startBtn');
  const pauseBtn = document.getElementById('pauseBtn');
  const pauseBtnText = document.getElementById('pauseBtnText');
  const pauseIcon = document.getElementById('pauseIcon');
  const stopBtn = document.getElementById('stopBtn');
  const openDashboardBtn = document.getElementById('openDashboardBtn');
  const openDashboardIdleBtn = document.getElementById('openDashboardIdleBtn');

  // Form & Portal Elements
  const portalSelect = document.getElementById('portalSelect');
  const keywordInput = document.getElementById('keywordInput');
  const locationInput = document.getElementById('locationInput');
  const limitInput = document.getElementById('limitInput');
  const strategySelect = document.getElementById('strategySelect');
  const radioResumePreExisting = document.getElementById('radioResumePreExisting');
  const radioResumeUpload = document.getElementById('radioResumeUpload');
  const preExistingBox = document.getElementById('preExistingBox');
  const uploadResumeBox = document.getElementById('uploadResumeBox');
  const resumeNameInput = document.getElementById('resumeNameInput');
  const resumeFileInput = document.getElementById('resumeFileInput');
  const uploadExtractNotice = document.getElementById('uploadExtractNotice');

  // Questionnaire Elements
  const qFirstName = document.getElementById('qFirstName');
  const qLastName = document.getElementById('qLastName');
  const qPhone = document.getElementById('qPhone');
  const qCity = document.getElementById('qCity');
  const qCandidateType = document.getElementById('qCandidateType');
  const qExperience = document.getElementById('qExperience');
  const qNoticePeriod = document.getElementById('qNoticePeriod');
  const qCurrentCtc = document.getElementById('qCurrentCtc');
  const qDesiredSalary = document.getElementById('qDesiredSalary');
  const qAuthorized = document.getElementById('qAuthorized');
  const qVisa = document.getElementById('qVisa');
  const qRelocate = document.getElementById('qRelocate');
  const qCommute = document.getElementById('qCommute');
  const qEducation = document.getElementById('qEducation');
  const qGraduationYear = document.getElementById('qGraduationYear');
  const qEnglishProficiency = document.getElementById('qEnglishProficiency');
  const filterDatePosted = document.getElementById('filterDatePosted');
  const filterRemoteOnly = document.getElementById('filterRemoteOnly');
  const excludedCompaniesInput = document.getElementById('excludedCompaniesInput');
  const excludedKeywordsInput = document.getElementById('excludedKeywordsInput');
  const saveQuestionnaireBtn = document.getElementById('saveQuestionnaireBtn');
  const qSaveNotice = document.getElementById('qSaveNotice');

  let hostUrl = 'http://localhost:3000';
  let activeResumeMode = 'pre_existing';
  let isCurrentlyRunning = false;
  let isCurrentlyPaused = false;
  let currentApplied = 0;
  let currentScanned = 0;
  let currentLimit = 15;

  // -------------------------------------------------------------
  // PLATFORM CHIPS CLICK HANDLERS (LinkedIn, Indeed, Naukri, Glassdoor, Unstop, ZipRecruiter)
  // -------------------------------------------------------------
  const pchips = document.querySelectorAll('.jm-pchip');
  pchips.forEach(chip => {
    chip.addEventListener('click', () => {
      const portal = chip.dataset.portal;
      if (portal && portalSelect) {
        portalSelect.value = portal;
        pchips.forEach(c => c.style.outline = 'none');
        chip.style.outline = '2px solid #6366f1';
        chip.style.outlineOffset = '2px';
      }
    });
  });

  // -------------------------------------------------------------
  // SETTINGS & QUESTIONNAIRE DRAWER TOGGLE
  // -------------------------------------------------------------
  function toggleSettingsDrawer(forceState) {
    if (!settingsDrawer) return;
    const shouldOpen = typeof forceState === 'boolean'
      ? forceState
      : (settingsDrawer.style.display === 'none' || !settingsDrawer.style.display);
    
    settingsDrawer.style.display = shouldOpen ? 'block' : 'none';
    if (configChevron) configChevron.textContent = shouldOpen ? '▴' : '▾';
    if (expandChevronIcon) {
      expandChevronIcon.innerHTML = shouldOpen
        ? '<polyline points="6 9 12 15 18 9"></polyline>'
        : '<polyline points="18 15 12 9 6 15"></polyline>';
    }
  }

  if (expandToggleBtn) expandToggleBtn.addEventListener('click', () => toggleSettingsDrawer());
  if (toggleConfigBtn) toggleConfigBtn.addEventListener('click', () => toggleSettingsDrawer());
  if (closePopupBtn) closePopupBtn.addEventListener('click', () => window.close());

  // Test suite compatibility: switchTab
  function switchTab(activeTab) {
    if (activeTab === 'automation') {
      if (tabBtnAutomation) tabBtnAutomation.classList.add('active');
      if (tabBtnQuestionnaire) tabBtnQuestionnaire.classList.remove('active');
      toggleSettingsDrawer(false);
    } else {
      if (tabBtnAutomation) tabBtnAutomation.classList.remove('active');
      if (tabBtnQuestionnaire) tabBtnQuestionnaire.classList.add('active');
      toggleSettingsDrawer(true);
    }
  }

  if (tabBtnAutomation) tabBtnAutomation.addEventListener('click', () => switchTab('automation'));
  if (tabBtnQuestionnaire) tabBtnQuestionnaire.addEventListener('click', () => switchTab('questionnaire'));

  // -------------------------------------------------------------
  // RESUME MODE SELECTION
  // -------------------------------------------------------------
  function setResumeChoice(mode) {
    activeResumeMode = mode;
    if (mode === 'pre_existing') {
      if (radioResumePreExisting) radioResumePreExisting.checked = true;
      if (preExistingBox) preExistingBox.style.display = 'block';
      if (uploadResumeBox) uploadResumeBox.style.display = 'none';
    } else {
      if (radioResumeUpload) radioResumeUpload.checked = true;
      if (uploadResumeBox) uploadResumeBox.style.display = 'block';
      if (preExistingBox) preExistingBox.style.display = 'none';
    }
  }

  if (radioResumePreExisting) {
    radioResumePreExisting.addEventListener('change', () => setResumeChoice('pre_existing'));
  }
  if (radioResumeUpload) {
    radioResumeUpload.addEventListener('change', () => setResumeChoice('upload'));
  }

  // Resume file text extraction
  if (resumeFileInput) {
    resumeFileInput.addEventListener('change', async (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;

      const filename = file.name;
      if (resumeNameInput) resumeNameInput.value = filename;

      try {
        // Persist raw base64 bytes so single_master mode can bypass portal preset resumes
        let resumeBase64 = '';
        try {
          const buf = await file.arrayBuffer();
          const bytes = new Uint8Array(buf);
          let binary = '';
          const chunkSize = 0x8000;
          for (let i = 0; i < bytes.length; i += chunkSize) {
            binary += String.fromCharCode.apply(null, bytes.subarray(i, i + chunkSize));
          }
          resumeBase64 = btoa(binary);
        } catch (_) {}

        const text = await file.text();
        const emailMatch = text.match(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/);
        const phoneMatch = text.match(/(?:\+?\d{1,3}[-.\s]?)?\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}/);
        const expMatch = text.match(/(\d+)\+?\s*(?:years?|yrs?)(?:\s+of)?\s+experience/i);

        chrome.storage.local.get(['candidateInfo'], (storeData) => {
          const currentInfo = storeData.candidateInfo || {};
          const computedYears = expMatch ? parseInt(expMatch[1], 10) : currentInfo.experienceYears;

          const updated = {
            ...currentInfo,
            targetResumeName: filename,
            resumeFilename: filename,
            ...(resumeBase64 ? { resumeBase64 } : {}),
            email: emailMatch ? emailMatch[0] : currentInfo.email,
            phone: phoneMatch ? phoneMatch[0] : (currentInfo.phone || currentInfo.phoneNumber),
            phoneNumber: phoneMatch ? phoneMatch[0] : (currentInfo.phone || currentInfo.phoneNumber),
            experienceYears: computedYears !== undefined ? computedYears : currentInfo.experienceYears
          };

          chrome.storage.local.set({
            targetResumeName: filename,
            ...(resumeBase64 ? { resumeBase64 } : {}),
            candidateInfo: updated
          }, () => {
            if (uploadExtractNotice) {
              uploadExtractNotice.textContent = `✓ Extracted: ${filename} (${computedYears || currentInfo.experienceYears || '0'} yrs exp)`;
              uploadExtractNotice.style.display = 'block';
            }
            broadcastCandidateSync(updated);
          });
        });
      } catch (err) {
        chrome.storage.local.set({ targetResumeName: filename });
        if (uploadExtractNotice) {
          uploadExtractNotice.textContent = `✓ Selected: ${filename}`;
          uploadExtractNotice.style.display = 'block';
        }
      }
    });
  }

  // -------------------------------------------------------------
  // QUESTIONNAIRE HANDLING & TWO-WAY SILENT SYNC
  // -------------------------------------------------------------
  function broadcastCandidateSync(candidateInfo) {
    try {
      chrome.runtime.sendMessage({
        action: 'SYNC_CANDIDATE_TO_DASHBOARD',
        candidateInfo
      }, () => {});
    } catch (_) {}

    try {
      chrome.tabs.query({}, (tabs) => {
        tabs.forEach(tab => {
          if (!tab.url) return;
          try {
            const u = new URL(tab.url);
            const h = u.hostname.toLowerCase();
            const isTrustedDashboard =
              h === 'localhost' ||
              h === '127.0.0.1' ||
              h === 'jobmerge.ai' ||
              h.endsWith('.jobmerge.ai') ||
              h === 'jobmerge.in' ||
              h.endsWith('.jobmerge.in');
            if (isTrustedDashboard) {
              chrome.tabs.sendMessage(tab.id, {
                action: 'SYNC_CANDIDATE_TO_DASHBOARD',
                candidateInfo
              }, () => {});
            }
          } catch (_) {}
        });
      });
    } catch (_) {}
  }

  function getQuestionnaireValues() {
    return {
      firstName: qFirstName ? qFirstName.value.trim() : '',
      lastName: qLastName ? qLastName.value.trim() : '',
      phone: qPhone ? qPhone.value.trim() : '',
      phoneNumber: qPhone ? qPhone.value.trim() : '',
      currentCity: qCity ? qCity.value.trim() : '',
      city: qCity ? qCity.value.trim() : '',
      candidateType: qCandidateType ? qCandidateType.value : 'experienced',
      experienceYears: qExperience ? qExperience.value : '3',
      noticePeriod: qNoticePeriod ? qNoticePeriod.value : '30',
      currentCtc: qCurrentCtc ? qCurrentCtc.value.trim() : '1000000',
      desiredSalary: qDesiredSalary ? qDesiredSalary.value.trim() : '1400000',
      legallyAuthorized: qAuthorized ? qAuthorized.value : 'Yes',
      requireVisa: qVisa ? qVisa.value : 'No',
      willingToRelocate: qRelocate ? qRelocate.value : 'Yes',
      comfortableCommute: qCommute ? qCommute.value : 'Yes',
      educationLevel: qEducation ? qEducation.value : "Bachelor's Degree",
      graduationYear: qGraduationYear ? qGraduationYear.value.trim() : '2026',
      englishProficiency: qEnglishProficiency ? qEnglishProficiency.value : 'Professional'
    };
  }

  function saveAndSyncQuestionnaire(showToast = true) {
    chrome.storage.local.get(['candidateInfo'], (storeData) => {
      const prev = storeData.candidateInfo || {};
      const currentValues = getQuestionnaireValues();
      const updated = {
        ...prev,
        ...currentValues
      };

      const searchFilters = {
        datePosted: (filterDatePosted && filterDatePosted.value) || 'any',
        remoteOnly: Boolean(filterRemoteOnly && filterRemoteOnly.checked)
      };
      const excludedCompanies = excludedCompaniesInput
        ? excludedCompaniesInput.value.split(',').map(s => s.trim()).filter(Boolean)
        : [];
      const excludedKeywords = excludedKeywordsInput
        ? excludedKeywordsInput.value.split(',').map(s => s.trim()).filter(Boolean)
        : [];

      chrome.storage.local.set({
        candidateInfo: updated,
        searchFilters,
        excludedCompanies,
        excludedKeywords
      }, () => {
        broadcastCandidateSync(updated);
        if (showToast && qSaveNotice) {
          qSaveNotice.style.display = 'block';
          setTimeout(() => { if (qSaveNotice) qSaveNotice.style.display = 'none'; }, 3200);
        }
      });
    });
  }

  if (saveQuestionnaireBtn) {
    saveQuestionnaireBtn.addEventListener('click', () => saveAndSyncQuestionnaire(true));
  }

  // Candidate archetype presets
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
      saveAndSyncQuestionnaire(false);
    });
  }

  // Auto-sync debounced on input change
  const inputElements = [qFirstName, qLastName, qPhone, qCity, qExperience, qNoticePeriod, qCurrentCtc, qDesiredSalary, qAuthorized, qVisa, qRelocate, qCommute, qEducation, qGraduationYear, qEnglishProficiency, filterDatePosted, filterRemoteOnly, excludedCompaniesInput, excludedKeywordsInput];
  inputElements.forEach(el => {
    if (el) {
      el.addEventListener('change', () => saveAndSyncQuestionnaire(false));
    }
  });

  // -------------------------------------------------------------
  // STEPPER PROGRESS (For test compatibility)
  // -------------------------------------------------------------
  function setStepperState(stage) {
    if (!step1 || !step2 || !step3 || !step4) return;

    step1.className = 'jm-step-item';
    step2.className = 'jm-step-item';
    step3.className = 'jm-step-item';
    step4.className = 'jm-step-item';

    if (stage === 'scanning' || stage === 'initializing') {
      step1.classList.add('active');
      if (stepperLineFill) stepperLineFill.style.width = '10%';
      if (statStatusWord) statStatusWord.textContent = 'Scanning';
    } else if (stage === 'filling' || stage === 'filling_form' || stage === 'tailoring_resume') {
      step1.classList.add('completed');
      step2.classList.add('active');
      if (stepperLineFill) stepperLineFill.style.width = '35%';
      if (statStatusWord) statStatusWord.textContent = 'Filling Form';
    } else if (stage === 'submitting') {
      step1.classList.add('completed');
      step2.classList.add('completed');
      step3.classList.add('active');
      if (stepperLineFill) stepperLineFill.style.width = '70%';
      if (statStatusWord) statStatusWord.textContent = 'Submitting';
    } else if (stage === 'next' || stage === 'syncing' || stage === 'completed') {
      step1.classList.add('completed');
      step2.classList.add('completed');
      step3.classList.add('completed');
      step4.classList.add(stage === 'completed' ? 'completed' : 'active');
      if (stepperLineFill) stepperLineFill.style.width = '100%';
      if (statStatusWord) statStatusWord.textContent = stage === 'completed' ? 'Completed' : 'Next Job';
    }
  }

  // -------------------------------------------------------------
  // UPDATE UI STATE (Matching reference mockup image)
  // -------------------------------------------------------------
  function updateUIState(isRunning, isPaused, state = 'running', meta = {}) {
    isCurrentlyRunning = isRunning;
    isCurrentlyPaused = isPaused;

    if (runningView) runningView.style.display = 'flex';

    if (typeof meta.applied === 'number') currentApplied = meta.applied;
    if (typeof meta.scanned === 'number') currentScanned = meta.scanned;
    if (typeof meta.limit === 'number' && meta.limit > 0) currentLimit = meta.limit;

    // Progress calculations
    const pct = currentLimit > 0 ? Math.min(100, Math.round((currentApplied / currentLimit) * 100)) : 0;
    if (progressBarFill) progressBarFill.style.width = `${pct}%`;
    if (progressRatioText) progressRatioText.textContent = `${currentApplied} / ${currentLimit}`;

    // Circular SVG Progress Ring (circumference: 2 * PI * 30 ≈ 188.5)
    if (agentRingProgress) {
      const circ = 188.5;
      const offset = circ - (circ * (pct / 100));
      agentRingProgress.style.strokeDashoffset = String(offset);
    }

    // Update test anchors
    if (statAppsSent) statAppsSent.textContent = String(currentApplied);
    if (statJobsScanned) statJobsScanned.textContent = String(currentScanned || Math.max(currentApplied, 1));
    if (progressBar) progressBar.style.width = `${pct}%`;
    if (progressCount) progressCount.textContent = `${currentApplied} / ${currentLimit}`;

    // Job details in subtext
    if (meta.currentJob?.title) {
      const titleStr = meta.currentJob.company ? `${meta.currentJob.title} • ${meta.currentJob.company}` : meta.currentJob.title;
      if (activitySubtext) activitySubtext.textContent = titleStr;
      if (statCurrentJobTitle) statCurrentJobTitle.textContent = titleStr;
    } else if (meta.log) {
      if (activitySubtext) activitySubtext.textContent = meta.log;
      if (statCurrentJobTitle) statCurrentJobTitle.textContent = meta.log;
    }

    // IDLE STATE
    if (!isRunning) {
      if (heroStatusText) heroStatusText.textContent = 'Ready to Apply';
      if (activitySubtext) activitySubtext.textContent = 'Select a portal & click Start Auto-Apply';
      if (statusBadge) statusBadge.className = 'jm-status-pill idle';
      if (statusText) statusText.textContent = 'Idle';
      if (statStatusWord) statStatusWord.textContent = 'Idle';

      if (startBtn) startBtn.style.display = 'inline-flex';
      if (pauseBtn) pauseBtn.style.display = 'none';
      if (stopBtn) stopBtn.style.display = 'none';
      return;
    }

    // COOLDOWN STATE (Between 5-job batches)
    if (state === 'cooldown' || state === 'batch_cooldown') {
      if (heroStatusText) heroStatusText.textContent = 'Agent Resting...';
      if (statusBadge) statusBadge.className = 'jm-status-pill paused';
      if (statusText) statusText.textContent = 'Cooling Down';
      if (activitySubtext) activitySubtext.textContent = meta.log || 'Resting 4 minutes to protect account velocity...';
      if (statStatusWord) statStatusWord.textContent = 'Cooling Down';
      if (pauseBtn) pauseBtn.style.display = 'inline-flex';
      if (stopBtn) stopBtn.style.display = 'inline-flex';
      if (startBtn) startBtn.style.display = 'none';
      return;
    }

    // PAUSED STATE
    if (isPaused || state === 'paused') {
      if (heroStatusText) heroStatusText.textContent = 'Agent Paused';
      if (statusBadge) statusBadge.className = 'jm-status-pill paused';
      if (statusText) statusText.textContent = 'Paused';
      if (statStatusWord) statStatusWord.textContent = 'Paused';
      if (pauseBtnText) pauseBtnText.textContent = 'Resume';
      if (pauseIcon) {
        pauseIcon.innerHTML = `<polygon points="5 3 19 12 5 21 5 3" fill="currentColor"/>`;
      }
      if (pauseBtn) pauseBtn.style.display = 'inline-flex';
      if (stopBtn) stopBtn.style.display = 'inline-flex';
      if (startBtn) startBtn.style.display = 'none';
      return;
    }

    // COMPLETED STATE
    if (state === 'completed' || (currentLimit > 0 && currentApplied >= currentLimit)) {
      if (heroStatusText) heroStatusText.textContent = 'Batch Completed';
      if (statusBadge) statusBadge.className = 'jm-status-pill';
      if (statusText) statusText.textContent = 'Finished';
      if (activitySubtext) activitySubtext.textContent = `Completed ${currentApplied} applications cleanly.`;
      setStepperState('completed');
      if (pauseBtn) pauseBtn.style.display = 'none';
      if (stopBtn) stopBtn.style.display = 'inline-flex';
      if (startBtn) startBtn.style.display = 'none';
      return;
    }

    // ACTIVE RUNNING STATE
    if (heroStatusText) heroStatusText.textContent = 'Agent Running...';
    if (statusBadge) statusBadge.className = 'jm-status-pill';
    if (statusText) statusText.textContent = 'Auto Apply';

    if (state === 'scanning' || state === 'initializing') {
      setStepperState('scanning');
      if (activitySubtext && !meta.currentJob) activitySubtext.textContent = 'Scanning available job openings...';
    } else if (state === 'filling_form' || state === 'tailoring_resume' || state === 'evaluating') {
      setStepperState('filling');
      if (activitySubtext && !meta.currentJob) activitySubtext.textContent = 'Applying to selected jobs';
    } else if (state === 'submitting') {
      setStepperState('submitting');
      if (activitySubtext && !meta.currentJob) activitySubtext.textContent = 'Submitting application to company...';
    } else {
      setStepperState('next');
    }

    if (startBtn) startBtn.style.display = 'none';
    if (pauseBtn) pauseBtn.style.display = 'inline-flex';
    if (stopBtn) stopBtn.style.display = 'inline-flex';
    if (pauseBtnText) pauseBtnText.textContent = 'Pause';
    if (pauseIcon) {
      pauseIcon.innerHTML = `
        <svg viewBox="0 0 24 24" fill="currentColor">
          <rect x="6" y="5" width="3.5" height="14" rx="1.5"/>
          <rect x="14.5" y="5" width="3.5" height="14" rx="1.5"/>
        </svg>
      `;
    }
  }

  // -------------------------------------------------------------
  // LOAD INITIAL STATE FROM CHROME STORAGE
  // -------------------------------------------------------------
  chrome.storage.local.get([
    'backendUrl', 'userEmail', 'targetPortal', 'searchKeyword', 'searchLocation',
    'appliedCount', 'failedCount', 'isApplying', 'isPaused', 'currentState', 'appLimit',
    'resumeStrategy', 'candidateInfo', 'targetResumeName', 'currentJob',
    'searchFilters', 'excludedCompanies', 'excludedKeywords'
  ], (data) => {
    if (data.backendUrl) hostUrl = data.backendUrl;

    if (data.targetPortal && portalSelect) {
      portalSelect.value = data.targetPortal;
      const matchingChip = document.querySelector(`.jm-pchip[data-portal="${data.targetPortal}"]`);
      if (matchingChip) {
        matchingChip.style.outline = '2px solid #6366f1';
        matchingChip.style.outlineOffset = '2px';
      }
    }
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
      if (qFirstName && c.firstName) qFirstName.value = c.firstName;
      if (qLastName && c.lastName) qLastName.value = c.lastName;
      if (qPhone && (c.phoneNumber || c.phone)) qPhone.value = c.phoneNumber || c.phone;
      if (qCity && (c.currentCity || c.city)) qCity.value = c.currentCity || c.city;
      if (qCandidateType && c.candidateType) qCandidateType.value = c.candidateType;
      if (qExperience && (c.experienceYears !== undefined && c.experienceYears !== null)) qExperience.value = c.experienceYears;
      if (qNoticePeriod && c.noticePeriod) qNoticePeriod.value = c.noticePeriod;
      if (qCurrentCtc && c.currentCtc) qCurrentCtc.value = c.currentCtc;
      if (qDesiredSalary && c.desiredSalary) qDesiredSalary.value = c.desiredSalary;
      if (qAuthorized && c.legallyAuthorized) qAuthorized.value = c.legallyAuthorized;
      if (qVisa && c.requireVisa) qVisa.value = c.requireVisa;
      if (qRelocate && c.willingToRelocate) qRelocate.value = c.willingToRelocate;
      if (qCommute && c.comfortableCommute) qCommute.value = c.comfortableCommute;
      if (qEducation && c.educationLevel) qEducation.value = c.educationLevel;
      if (qGraduationYear && c.graduationYear) qGraduationYear.value = c.graduationYear;
      if (qEnglishProficiency && c.englishProficiency) qEnglishProficiency.value = c.englishProficiency;
    }

    if (data.searchFilters) {
      if (filterDatePosted && data.searchFilters.datePosted) filterDatePosted.value = data.searchFilters.datePosted;
      if (filterRemoteOnly) filterRemoteOnly.checked = Boolean(data.searchFilters.remoteOnly);
    }
    if (excludedCompaniesInput && Array.isArray(data.excludedCompanies)) {
      excludedCompaniesInput.value = data.excludedCompanies.join(', ');
    }
    if (excludedKeywordsInput && Array.isArray(data.excludedKeywords)) {
      excludedKeywordsInput.value = data.excludedKeywords.join(', ');
    }

    currentApplied = typeof data.appliedCount === 'number' ? data.appliedCount : 0;
    currentLimit = typeof data.appLimit === 'number' ? data.appLimit : 15;

    updateUIState(Boolean(data.isApplying), Boolean(data.isPaused), data.currentState || 'idle', {
      applied: currentApplied,
      limit: currentLimit,
      currentJob: data.currentJob
    });
  });

  // -------------------------------------------------------------
  // START AUTOMATION (Runs bot & directs to job portal)
  // -------------------------------------------------------------
  function launchAutomationNow() {
    const portal = (portalSelect && portalSelect.value) || 'LinkedIn';
    const keyword = (keywordInput && keywordInput.value.trim()) || 'Software Engineer';
    const location = (locationInput && locationInput.value.trim()) || 'Bengaluru, India';
    const limit = (limitInput && parseInt(limitInput.value, 10)) || 12;
    const strategy = (strategySelect && strategySelect.value) || 'single_master';
    const resumeName = (resumeNameInput ? resumeNameInput.value.trim() : '') || 'Candidate_Resume.pdf';
    const filters = {
      datePosted: (filterDatePosted && filterDatePosted.value) || 'any',
      remoteOnly: Boolean(filterRemoteOnly && filterRemoteOnly.checked)
    };
    const excludedCompanies = excludedCompaniesInput
      ? excludedCompaniesInput.value.split(',').map(s => s.trim()).filter(Boolean)
      : [];
    const excludedKeywords = excludedKeywordsInput
      ? excludedKeywordsInput.value.split(',').map(s => s.trim()).filter(Boolean)
      : [];

    chrome.storage.local.get(['candidateInfo'], (storeData) => {
      const candidateInfo = storeData.candidateInfo || {};
      candidateInfo.targetResumeName = resumeName;
      candidateInfo.resumeFilename = resumeName;
      candidateInfo.resumeStrategy = strategy;

      Object.assign(candidateInfo, getQuestionnaireValues());

      chrome.storage.local.set({
        targetPortal: portal,
        searchKeyword: keyword,
        searchLocation: location,
        appLimit: limit,
        resumeStrategy: strategy,
        targetResumeName: resumeName,
        searchFilters: filters,
        excludedCompanies,
        excludedKeywords,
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
        // Let background.js START_BOT open the single target tab for the selected portal
        chrome.runtime.sendMessage({
          action: 'START_BOT',
          portal,
          keyword,
          location,
          limit,
          filters,
          resumeStrategy: strategy,
          targetResumeName: resumeName
        }, () => {});

        broadcastCandidateSync(candidateInfo);

        currentApplied = 0;
        currentLimit = limit;
        updateUIState(true, false, 'initializing', { applied: 0, limit });
      });
    });
  }

  if (startBtn) {
    startBtn.addEventListener('click', launchAutomationNow);
  }

  // -------------------------------------------------------------
  // PAUSE / RESUME / STOP
  // -------------------------------------------------------------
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

  if (stopBtn) {
    stopBtn.addEventListener('click', () => {
      chrome.storage.local.set({ isApplying: false, isPaused: false, currentState: 'cancelled', isCooldownActive: false }, () => {
        chrome.runtime.sendMessage({ action: 'STOP_BOT' }, () => {});
        updateUIState(false, false, 'idle');
      });
    });
  }

  // Open Dashboard Link Handlers
  function openDashboard() {
    chrome.tabs.query({}, (tabs) => {
      const existingTab = tabs.find(t => t.url && (t.url.includes('localhost:3000') || t.url.includes('jobmerge.ai') || t.url.includes('jobmerge.in') || t.url.includes(hostUrl)));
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

  // -------------------------------------------------------------
  // RUNTIME MESSAGE LISTENER (Live Stepper & Status)
  // -------------------------------------------------------------
  chrome.runtime.onMessage.addListener((message) => {
    if (message.action === 'STATE_MACHINE_UPDATE' || message.action === 'STATE_TRANSITION') {
      if (typeof message.applied === 'number') currentApplied = message.applied;
      if (typeof message.scanned === 'number') currentScanned = message.scanned;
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
    } else if (message.action === 'BOT_STOPPED' || message.action === 'STOP_BOT' || message.action === 'STOP_CRAWLING') {
      updateUIState(false, false, 'idle');
    }
  });
});
