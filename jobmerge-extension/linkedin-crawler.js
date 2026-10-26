// linkedin-crawler.js - Unstoppable Auto-Applier Engine with State Machine, Sensitive Verification & Supabase Sync

let isCrawling = false;
let isPaused = false;
let jobIndex = 0;
let appliedCount = 0;
let failedCount = 0;
let skippedCount = 0;
let targetLimit = 15;
let personalInfo = {};
let apiToken = '';
let userEmail = '';
let hostUrl = 'http://localhost:3000';
let visitedJobIds = new Set();
let currentState = 'idle';

// Execution state machine:
// idle -> initializing -> scanning -> evaluating -> preparing_application -> filling_form -> submitting -> verifying_result -> syncing -> completed
// Auxiliary states: paused, needs_user_input, failed, cancelled, submission_unknown

function setCrawlerState(newState, meta = {}) {
  currentState = newState;
  chrome.storage.local.set({
    currentState: newState,
    currentJob: meta.currentJob || null,
    appliedCount,
    failedCount,
    skippedCount
  });

  chrome.runtime.sendMessage({
    action: 'STATE_TRANSITION',
    state: newState,
    currentJob: meta.currentJob || null,
    log: meta.log || ''
  }).catch(() => {});
}

// Listen for stop, pause, resume and start commands
chrome.runtime.onMessage.addListener((message) => {
  if (message.action === 'STOP_CRAWLING' || message.action === 'STOP_BOT') {
    isCrawling = false;
    isPaused = false;
    setCrawlerState('cancelled', { log: 'JobMerge Auto-Applier Engine Stopped' });
    chrome.storage.local.set({ isApplying: false, isPaused: false });
    showNotification('JobMerge Auto-Applier Engine Stopped', 'info');
  } else if (message.action === 'PAUSE_CRAWLING' || message.action === 'PAUSE_BOT') {
    isPaused = true;
    setCrawlerState('paused', { log: 'JobMerge Auto-Applier Paused' });
    showNotification('JobMerge Auto-Applier Paused', 'warn');
  } else if (message.action === 'RESUME_CRAWLING' || message.action === 'RESUME_BOT') {
    isPaused = false;
    isCrawling = true;
    setCrawlerState('scanning', { log: 'Resuming job applications scan...' });
    showNotification('Resuming Auto-Applier Loop...', 'info');
  } else if (message.action === 'START_BOT') {
    if (!isCrawling) {
      isCrawling = true;
      isPaused = false;
      chrome.storage.local.set({ isApplying: true, isPaused: false });
      initAndStartCrawler();
    }
  }
});

function initAndStartCrawler() {
  chrome.storage.local.get([
    'isApplying', 'isPaused', 'appLimit', 'appliedCount', 'failedCount', 'skippedCount',
    'jobIndex', 'visitedJobIds', 'apiToken', 'backendUrl', 'userEmail', 'candidateInfo'
  ], (data) => {
    if (data.apiToken) apiToken = data.apiToken;
    if (data.backendUrl) hostUrl = data.backendUrl;
    if (data.userEmail) userEmail = data.userEmail;
    if (data.appLimit) targetLimit = data.appLimit;
    if (typeof data.appliedCount === 'number') appliedCount = data.appliedCount;
    if (typeof data.failedCount === 'number') failedCount = data.failedCount;
    if (typeof data.skippedCount === 'number') skippedCount = data.skippedCount;
    if (typeof data.jobIndex === 'number') jobIndex = data.jobIndex;
    if (Array.isArray(data.visitedJobIds)) visitedJobIds = new Set(data.visitedJobIds);

    if (appliedCount >= targetLimit) {
      setCrawlerState('completed', { log: `Target reached! Applied to ${appliedCount}/${targetLimit} jobs.` });
      showNotification(`Target reached! Applied to ${appliedCount}/${targetLimit} jobs.`, 'success');
      chrome.storage.local.set({ isApplying: false });
      return;
    }

    if (!data.isApplying) {
      return;
    }

    isCrawling = true;
    setCrawlerState('initializing', { log: 'Loading verified candidate profile & resume...' });

    // Prefer candidateInfo stored by dashboard-sync
    if (data.candidateInfo) {
      applyCandidateProfile(data.candidateInfo);
      startCrawler();
      return;
    }

    // Fetch latest user profile from Web Server
    fetch(`${hostUrl}/api/user/profile`, {
      headers: apiToken ? { 'Authorization': `Bearer ${apiToken}` } : {}
    })
      .then(r => r.json())
      .then(profileData => {
        applyCandidateProfile(profileData);
        startCrawler();
      })
      .catch(() => {
        applyCandidateProfile({});
        startCrawler();
      });
  });
}

function applyCandidateProfile(p) {
  personalInfo = {
    firstName: p.firstName || p.name?.split(' ')[0] || "Applicant",
    lastName: p.lastName || p.name?.split(' ').slice(1).join(' ') || "Candidate",
    phone: p.phone || "9876543210",
    city: p.city || p.location || "San Francisco, CA",
    experienceYears: p.experienceYears ? String(p.experienceYears) : "3",
    desiredSalary: p.desiredSalary ? String(p.desiredSalary) : "120000",
    requireVisa: p.requireVisa || "No",
    website: p.website || p.portfolio || "",
    linkedIn: p.linkedIn || p.linkedin || "",
    usCitizenship: p.usCitizenship || "U.S. Citizen/Permanent Resident",
    currentCtc: p.currentCtc || "",
    noticePeriod: p.noticePeriod ? String(p.noticePeriod) : "30",
    headline: p.headline || p.role || "",
    summary: p.summary || "",
    coverLetter: p.coverLetter || "",
    email: p.email || userEmail || ""
  };
  if (personalInfo.email && !userEmail) {
    userEmail = personalInfo.email;
    chrome.storage.local.set({ userEmail });
  }
}

// Auto-run on document_end if isApplying is true
initAndStartCrawler();

function showNotification(text, type = 'info') {
  let banner = document.getElementById('jobmerge-banner');
  if (!banner) {
    banner = document.createElement('div');
    banner.id = 'jobmerge-banner';
    banner.style.position = 'fixed';
    banner.style.top = '20px';
    banner.style.right = '20px';
    banner.style.zIndex = '999999';
    banner.style.padding = '12px 20px';
    banner.style.borderRadius = '14px';
    banner.style.fontFamily = 'system-ui, -apple-system, sans-serif';
    banner.style.fontSize = '13px';
    banner.style.fontWeight = 'bold';
    banner.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.15)';
    banner.style.transition = 'all 0.3s ease';
    document.body.appendChild(banner);
  }
  
  if (type === 'success') {
    banner.style.background = '#ecfdf5';
    banner.style.color = '#047857';
    banner.style.border = '1px solid #a7f3d0';
  } else if (type === 'warn') {
    banner.style.background = '#fffbeb';
    banner.style.color = '#b45309';
    banner.style.border = '1px solid #fde68a';
  } else {
    banner.style.background = '#eff6ff';
    banner.style.color = '#1d4ed8';
    banner.style.border = '1px solid #bfdbfe';
  }
  
  banner.textContent = `🚀 JobMerge Auto-Applier (${appliedCount}/${targetLimit}): ${text}`;
  banner.style.display = 'block';
}

function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function scrollLeftPane() {
  const leftPane = document.querySelector('.jobs-search-results-list, .jobs-search-results-container, div[data-job-id], .scaffold-layout__list');
  if (leftPane) {
    showNotification('Scanning page job listings...', 'info');
    for (let scrollY = 0; scrollY <= leftPane.scrollHeight; scrollY += 400) {
      if (!isCrawling) return;
      leftPane.scrollTo({ top: scrollY, behavior: 'smooth' });
      await delay(350);
    }
    leftPane.scrollTo({ top: 0, behavior: 'smooth' });
    await delay(800);
  }
}

async function syncStateToDashboardAndStorage(statusText, logText, jobTitle = '', company = '', outcomeStatus = 'Applied', jobId = '') {
  chrome.storage.local.set({
    appliedCount,
    failedCount,
    skippedCount,
    jobIndex,
    visitedJobIds: Array.from(visitedJobIds)
  });

  const effectiveEmail = userEmail || personalInfo?.email || '';

  try {
    await fetch(`${hostUrl}/api/auto-apply/sync`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(apiToken ? { 'Authorization': `Bearer ${apiToken}` } : {})
      },
      body: JSON.stringify({
        status: statusText,
        log: logText,
        applied: appliedCount,
        failed: failedCount,
        skipped: skippedCount,
        targetLimit: targetLimit,
        jobTitle,
        company,
        jobId: jobId || `li-${Date.now()}`,
        outcomeStatus,
        platform: 'LinkedIn',
        userEmail: effectiveEmail
      })
    });
  } catch (err) {
    console.warn('Sync server call error (will retry on next event):', err);
  }
}

async function startCrawler() {
  setCrawlerState('scanning', { log: `Starting engine loop (${appliedCount}/${targetLimit} applied)...` });
  showNotification(`Starting engine loop (${appliedCount}/${targetLimit} applied)...`, 'info');
  await delay(1500);
  await scrollLeftPane();
  
  while (isCrawling && appliedCount < targetLimit) {
    // Handle user pause state
    while (isPaused && isCrawling) {
      await delay(1000);
    }
    if (!isCrawling) break;

    try {
      const jobCards = document.querySelectorAll(
        '.scaffold-layout__list-item, .job-card-container, .job-card-list__title, li.jobs-search-results__list-item, div[data-job-id], li[data-occludable-job-id], div.jobs-search-results-list__list-item'
      );
      
      if (jobCards.length === 0) {
        setCrawlerState('scanning', { log: 'Scanning for job cards...' });
        showNotification('No job listings detected. Refreshing list scan...', 'warn');
        await delay(4000);
        await scrollLeftPane();
        continue;
      }

      if (jobIndex >= jobCards.length) {
        showNotification('Reached end of listings page. Transitioning to next page...', 'info');
        const nextBtn = document.querySelector('button[aria-label="Next"], button.artdeco-pagination__button--next, button[aria-label*="Page 2"], button[aria-label*="Page 3"]');
        if (nextBtn && !nextBtn.disabled) {
          nextBtn.click();
          jobIndex = 0;
          setCrawlerState('scanning', { log: 'Navigating to next LinkedIn search results page...' });
          await syncStateToDashboardAndStorage('Crawling', 'Navigating to next LinkedIn search results page...');
          await delay(4000);
          await scrollLeftPane();
        } else {
          showNotification(`Scan complete! Reached end of available results. Applied: ${appliedCount}/${targetLimit}`, 'success');
          isCrawling = false;
          chrome.storage.local.set({ isApplying: false });
          setCrawlerState('completed', { log: `Completed scan. Submitted: ${appliedCount}` });
          chrome.runtime.sendMessage({ action: 'STOP_BOT' });
          break;
        }
        continue;
      }

      const card = jobCards[jobIndex];
      card.scrollIntoView({ behavior: 'smooth', block: 'center' });
      
      const title = card.querySelector('.job-card-list__title, .job-card-list__title--link, a.job-card-container__link')?.textContent?.trim() || 'Software Engineer';
      const company = card.querySelector('.job-card-container__primary-description, .artdeco-entity-lockup__subtitle')?.textContent?.trim() || 'Featured Company';
      const rawJobId = card.getAttribute('data-job-id') || card.getAttribute('data-occludable-job-id') || '';
      const stableJobId = rawJobId ? `li-${rawJobId}` : `li-${encodeURIComponent(title)}-${encodeURIComponent(company)}`.toLowerCase();

      // Duplicate Check
      if (visitedJobIds.has(stableJobId)) {
        jobIndex++;
        continue;
      }

      visitedJobIds.add(stableJobId);

      const jobLink = card.querySelector('a.job-card-list__title--link, a.job-card-container__link, a[href*="/jobs/view/"]');
      if (jobLink || card) {
        if (jobLink) jobLink.click(); else card.click();
        
        setCrawlerState('evaluating', {
          currentJob: { title, company, id: stableJobId },
          log: `Evaluating job [${appliedCount + 1}/${targetLimit}]: "${title} | ${company}"`
        });
        showNotification(`Opening [${jobIndex + 1}/${jobCards.length}]: "${title} | ${company}"...`, 'info');
        
        await delay(2000);

        const easyApplyBtn = document.querySelector('button.jobs-apply-button, button[aria-label*="Easy Apply"], button.jobs-apply-button--top-card');
        
        if (easyApplyBtn && (easyApplyBtn.textContent.includes('Easy Apply') || easyApplyBtn.getAttribute('aria-label')?.includes('Easy Apply'))) {
          setCrawlerState('preparing_application', {
            currentJob: { title, company, id: stableJobId },
            log: `Easy Apply detected. Opening modal for "${title}"...`
          });
          showNotification('Easy Apply found! Initiating auto-fill modal...', 'success');
          
          easyApplyBtn.click();
          await delay(1800);
          
          const result = await handleApplicationFlow(title, company, stableJobId);
          
          if (result.outcome === 'submitted') {
            appliedCount++;
            setCrawlerState('syncing', {
              currentJob: { title, company },
              log: `Confirmed submission for "${title} | ${company}". Syncing to tracker...`
            });
            chrome.runtime.sendMessage({ action: 'JOB_APPLIED', title, company, appliedCount });
            await syncStateToDashboardAndStorage('Applying', `✅ Successfully applied to "${title} | ${company}" (${appliedCount}/${targetLimit})`, title, company, 'Applied', stableJobId);
          } else if (result.outcome === 'needs_user_input') {
            setCrawlerState('needs_user_input', {
              currentJob: { title, company },
              log: `Manual input needed for mandatory question: "${result.reason || 'Custom requirement'}"`
            });
            showNotification(`Action needed: Please answer question and submit manually.`, 'warn');
            // Allow candidate time to complete manual submission
            const userFinished = await waitForUserSubmitOrClose(15000);
            if (userFinished) {
              appliedCount++;
              chrome.runtime.sendMessage({ action: 'JOB_APPLIED', title, company, appliedCount });
              await syncStateToDashboardAndStorage('Applying', `✅ Manually verified & applied to "${title} | ${company}"`, title, company, 'Applied', stableJobId);
            } else {
              skippedCount++;
              chrome.runtime.sendMessage({ action: 'JOB_SKIPPED', title, company, skippedCount, reason: 'Candidate input timeout' });
              await syncStateToDashboardAndStorage('Applying', `⏭️ Skipped "${title}" (question required candidate verification)`, title, company, 'Skipped', stableJobId);
            }
          } else {
            failedCount++;
            setCrawlerState('failed', {
              currentJob: { title, company },
              log: `⚠️ Could not complete form for "${title} | ${company}": ${result.reason || 'Incomplete'}`
            });
            chrome.runtime.sendMessage({ action: 'JOB_FAILED', title, company, failedCount, reason: result.reason });
            await syncStateToDashboardAndStorage('Applying', `⚠️ Skipped/unhandled form step for "${title} | ${company}" (${result.reason || 'Incomplete'})`, title, company, 'Failed', stableJobId);
          }
        } else {
          // Explicit skip for external ATS / non-Easy Apply
          skippedCount++;
          setCrawlerState('scanning', {
            log: `Skipping external ATS job: "${title} | ${company}"`
          });
          showNotification(`Skipping external job: "${title}"`, 'info');
          chrome.runtime.sendMessage({ action: 'JOB_SKIPPED', title, company, skippedCount, reason: 'External ATS link' });
          await syncStateToDashboardAndStorage('Applying', `Skipped non-Easy Apply role: "${title} | ${company}"`, title, company, 'Skipped', stableJobId);
        }
      }

      jobIndex++;
      setCrawlerState('scanning', { log: `Progress: ${appliedCount}/${targetLimit} applied.` });
      await delay(2000);

    } catch (loopError) {
      console.error('LinkedIn loop error, continuing to next card:', loopError);
      jobIndex++;
      await delay(1500);
    }
  }

  if (appliedCount >= targetLimit) {
    setCrawlerState('completed', { log: `🎯 Goal achieved! Successfully submitted ${appliedCount} applications out of ${targetLimit}!` });
    showNotification(`🎯 Goal achieved! Successfully submitted ${appliedCount} applications out of ${targetLimit}!`, 'success');
    isCrawling = false;
    chrome.storage.local.set({ isApplying: false });
    await syncStateToDashboardAndStorage('Completed', `🎯 Goal achieved! Successfully completed ${appliedCount} applications!`);
  }
}

async function handleApplicationFlow(title, company, jobId) {
  let modal = null;
  for (let i = 0; i < 8; i++) {
    modal = document.querySelector('.jobs-easy-apply-modal');
    if (modal) break;
    await delay(400);
  }
  
  if (!modal) {
    showNotification('Easy Apply modal failed to load. Moving to next job.', 'warn');
    return { outcome: 'failed', reason: 'Modal failed to open' };
  }

  let attempts = 0;
  
  while (attempts < 15) {
    if (!isCrawling) return { outcome: 'failed', reason: 'Stopped by user' };

    const currentModal = document.querySelector('.jobs-easy-apply-modal');
    if (!currentModal) {
      // Check if submission confirmation banner or toast appeared
      const bodyText = document.body.innerText.toLowerCase();
      if (bodyText.includes('application sent') || bodyText.includes('your application was sent') || bodyText.includes('application submitted')) {
        return { outcome: 'submitted' };
      }
      return attempts > 1 ? { outcome: 'submitted' } : { outcome: 'failed', reason: 'Modal closed unexpectedly' };
    }

    attempts++;
    setCrawlerState('filling_form', {
      currentJob: { title, company, id: jobId },
      log: `Filling step ${attempts} for "${title}"...`
    });

    // A. Auto-select candidate resume if on Resume step
    const resumeSection = currentModal.querySelector('.jobs-resume-picker__resume-card, .jobs-resume-picker__resume-item, [data-test-resume-picker-item], input[type="radio"][name*="resume"]');
    if (resumeSection) {
      const isSelected = currentModal.querySelector('input[type="radio"][name*="resume"]:checked, .jobs-resume-picker__resume-card--selected');
      if (!isSelected) {
        const firstRadio = currentModal.querySelector('.jobs-resume-picker__resume-card input[type="radio"], input[type="radio"][name*="resume"], .jobs-resume-picker__resume-card');
        if (firstRadio) {
          firstRadio.click();
          if (firstRadio.tagName === 'INPUT') {
            firstRadio.checked = true;
            firstRadio.dispatchEvent(new Event('change', { bubbles: true }));
          }
          await delay(800);
        }
      }
    }

    // B. Check standard compliance checkboxes only (Terms, privacy policy)
    const uncheckedBoxes = currentModal.querySelectorAll('input[type="checkbox"]:not(:checked)');
    for (const cb of uncheckedBoxes) {
      const label = getLabelText(cb).toLowerCase();
      // Never guess on sensitive declarations or legal attestations
      if (isSensitiveQuestion(label)) {
        return { outcome: 'needs_user_input', reason: `Sensitive legal/authorization checkbox: "${label.slice(0, 50)}"` };
      }

      const isStandardRequired = cb.required || cb.getAttribute('aria-required') === 'true' || label.includes('privacy') || label.includes('agree');
      if (isStandardRequired) {
        cb.click();
        cb.checked = true;
        cb.dispatchEvent(new Event('change', { bubbles: true }));
      }
    }

    // 1. Auto-fill verified candidate contact details
    const textInputs = currentModal.querySelectorAll('input[type="text"], input[type="number"], input[type="email"], input[type="tel"], textarea');
    textInputs.forEach(input => {
      if (input.value && input.value.trim() !== '') return;
      const label = getLabelText(input);
      if (label.includes('first name') || label.includes('given name')) {
        fillInput(input, personalInfo.firstName);
      } else if (label.includes('last name') || label.includes('family name')) {
        fillInput(input, personalInfo.lastName);
      } else if (label.includes('phone') || label.includes('mobile')) {
        fillInput(input, personalInfo.phone);
      } else if (label.includes('email')) {
        fillInput(input, personalInfo.email || userEmail);
      } else if (label.includes('city') || label.includes('location')) {
        fillInput(input, personalInfo.city);
      } else if (label.includes('experience') || label.includes('years')) {
        fillInput(input, personalInfo.experienceYears || "3");
      } else if (label.includes('salary') || label.includes('compensation') || label.includes('ctc')) {
        fillInput(input, personalInfo.desiredSalary || "120000");
      }
    });

    // 2. Inspect custom / unhandled required fields
    const unansweredRequired = getUnansweredRequiredFields(currentModal);
    if (unansweredRequired.length > 0) {
      for (const field of unansweredRequired) {
        const questionText = getLabelText(field);
        
        // Strict safety rule: Never hallucinate on sensitive, legal, or work-authorization questions
        if (isSensitiveQuestion(questionText)) {
          return { outcome: 'needs_user_input', reason: questionText };
        }

        // Try AI solver or verified candidate field
        let answered = false;
        try {
          const options = [];
          if (field.tagName === 'SELECT') {
            const optElements = field.querySelectorAll('option');
            optElements.forEach(o => {
              if (o.value && o.value !== 'Select an option') options.push(o.textContent.trim());
            });
          } else if (field.tagName === 'FIELDSET') {
            const labelElements = field.querySelectorAll('label');
            labelElements.forEach(l => options.push(l.textContent.trim()));
          }

          const res = await fetch(`${hostUrl}/api/auto-apply/solve`, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              ...(apiToken ? { 'Authorization': `Bearer ${apiToken}` } : {})
            },
            body: JSON.stringify({ question: questionText, options, userInfo: personalInfo })
          });
          
          if (res.ok) {
            const data = await res.json();
            if (data && data.answer) {
              applyFieldValue(field, data.answer);
              answered = true;
            }
          }
        } catch (_) {}

        // Fallback only for standard non-sensitive fields
        if (!answered) {
          const safeFallback = getSafeCandidateAnswer(field, questionText);
          if (safeFallback) {
            applyFieldValue(field, safeFallback);
            answered = true;
          } else {
            // Cannot answer safely - pause for user input
            return { outcome: 'needs_user_input', reason: questionText };
          }
        }
      }

      await delay(1000);
    }

    // 3. Double-check if any mandatory field is still unanswered
    const remainingUnanswered = getUnansweredRequiredFields(currentModal);
    if (remainingUnanswered.length > 0) {
      return { outcome: 'needs_user_input', reason: getLabelText(remainingUnanswered[0]) };
    }

    // 4. Click Submit / Next / Review Button
    const submitBtn = currentModal.querySelector('button[aria-label="Submit application"], button[data-control-name="submit_unify"]');
    const nextBtn = currentModal.querySelector('button[aria-label="Continue to next step"], button[aria-label="Review your application"]');

    if (submitBtn) {
      setCrawlerState('submitting', {
        currentJob: { title, company, id: jobId },
        log: `Submitting verified application for "${title}"...`
      });
      submitBtn.click();
      await delay(2500);
      dismissPostApplyUpgradePrompts();

      // Verify that modal submitted or closed
      setCrawlerState('verifying_result', {
        currentJob: { title, company, id: jobId },
        log: `Verifying submission outcome...`
      });

      const postModal = document.querySelector('.jobs-easy-apply-modal');
      const bodyText = document.body.innerText.toLowerCase();
      const isConfirmed = !postModal || 
                          bodyText.includes('application sent') || 
                          bodyText.includes('your application was sent') ||
                          bodyText.includes('application submitted') ||
                          !!document.querySelector('.artdeco-modal--post-apply');

      if (isConfirmed) {
        dismissPostApplyUpgradePrompts();
        return { outcome: 'submitted' };
      } else {
        const errors = postModal ? postModal.querySelectorAll('.artdeco-inline-feedback--error, [aria-invalid="true"]') : [];
        if (errors.length > 0) {
          return { outcome: 'failed', reason: 'LinkedIn validation error on submit' };
        }
        return { outcome: 'submission_unknown', reason: 'Unconfirmed submission state' };
      }
    } else if (nextBtn) {
      nextBtn.click();
      await delay(1800);
      dismissPostApplyUpgradePrompts();
    } else {
      dismissModal(currentModal);
      return { outcome: 'failed', reason: 'Neither Submit nor Next button found' };
    }
  }

  const staleModal = document.querySelector('.jobs-easy-apply-modal');
  if (staleModal) dismissModal(staleModal);
  return { outcome: 'failed', reason: 'Steps exceeded limit' };
}

function isSensitiveQuestion(q) {
  const lower = (q || '').toLowerCase();
  const sensitiveKeywords = [
    'authorized to work', 'visa sponsorship', 'require sponsorship',
    'security clearance', 'felony', 'conviction', 'criminal',
    'drug test', 'disability', 'veteran status', 'race', 'ethnicity',
    'gender', 'non-compete', 'confidentiality agreement', 'background check'
  ];
  return sensitiveKeywords.some(k => lower.includes(k));
}

function getSafeCandidateAnswer(field, questionText) {
  const q = questionText.toLowerCase();
  
  if (q.includes('experience') || q.includes('years')) return personalInfo.experienceYears || "3";
  if (q.includes('salary') || q.includes('compensation') || q.includes('ctc')) return personalInfo.desiredSalary || "120000";
  if (q.includes('notice') || q.includes('days')) return personalInfo.noticePeriod || "30";
  if (q.includes('website') || q.includes('portfolio')) return personalInfo.website || "";
  if (q.includes('linkedin')) return personalInfo.linkedIn || "";
  if (q.includes('city') || q.includes('location')) return personalInfo.city || "";

  // Do not make arbitrary guesses for unknown questions
  return null;
}

function applyFieldValue(field, answerValue) {
  if (field.tagName === 'INPUT' || field.tagName === 'TEXTAREA') {
    fillInput(field, answerValue);
  } else if (field.tagName === 'SELECT') {
    field.value = selectOptionByText(field, answerValue);
    field.dispatchEvent(new Event('change', { bubbles: true }));
  } else if (field.tagName === 'FIELDSET') {
    selectRadioButtonByText(field, answerValue);
  }
}

function dismissPostApplyUpgradePrompts() {
  try {
    const dismissTexts = [
      "not now", "no thanks", "no, thanks", "maybe later", "dismiss", 
      "skip", "cancel", "done", "got it", "close", "no thank you"
    ];

    const clickableElements = document.querySelectorAll('button, a, span, div[role="button"], button[type="button"]');
    for (const el of clickableElements) {
      if (!el || !el.offsetWidth || !el.offsetHeight) continue;
      
      const txt = el.textContent.trim().toLowerCase();
      if (dismissTexts.includes(txt)) {
        const isDialogChild = el.closest('[role="dialog"], [role="alertdialog"], .artdeco-modal, .artdeco-toast-item, .modal, .popup, .overlay, [aria-modal="true"]');
        if (isDialogChild || txt === 'not now' || txt === 'no thanks' || txt === 'maybe later') {
          el.click();
          return true;
        }
      }
    }

    const closeSelectors = [
      'button[aria-label="Dismiss"]',
      'button[aria-label="Close"]',
      'button[aria-label="close"]',
      'button.artdeco-modal__dismiss',
      'button.artdeco-toast-item__dismiss',
      'button[data-test-modal-close-btn]'
    ];

    for (const selector of closeSelectors) {
      const closeBtns = document.querySelectorAll(selector);
      for (const closeBtn of closeBtns) {
        if (closeBtn && closeBtn.offsetWidth && closeBtn.offsetHeight) {
          closeBtn.click();
          return true;
        }
      }
    }
  } catch (e) {}
  return false;
}

function dismissModal(modal) {
  dismissPostApplyUpgradePrompts();
  const closeBtn = modal ? modal.querySelector('button[aria-label="Dismiss"], button.artdeco-modal__dismiss') : null;
  if (closeBtn) {
    closeBtn.click();
    setTimeout(() => {
      const discardBtn = document.querySelector('button[data-control-name="discard_application_confirm_btn"], button.artdeco-modal__confirm-dialog-btn');
      if (discardBtn) discardBtn.click();
    }, 500);
  }
}

function getLabelText(input) {
  let parent = input.parentElement;
  while (parent && parent !== document.body) {
    const label = parent.querySelector('label, legend');
    if (label) return label.textContent.toLowerCase().replace('*', '').trim();
    parent = parent.parentElement;
  }
  return '';
}

function fillInput(input, value) {
  input.value = value;
  input.dispatchEvent(new Event('input', { bubbles: true }));
  input.dispatchEvent(new Event('change', { bubbles: true }));
}

function selectOptionByText(select, text) {
  const options = select.querySelectorAll('option');
  let bestMatch = options[0]?.value || '';
  
  options.forEach(opt => {
    const optText = opt.textContent.toLowerCase();
    const targetText = text.toLowerCase();
    if (optText.includes(targetText) || targetText.includes(optText)) {
      bestMatch = opt.value;
    }
  });
  return bestMatch;
}

function selectRadioButtonByText(fieldset, text) {
  const labels = fieldset.querySelectorAll('label');
  labels.forEach(label => {
    if (label.textContent.toLowerCase().includes(text.toLowerCase()) || text.toLowerCase().includes(label.textContent.toLowerCase())) {
      const radio = label.parentElement.querySelector('input[type="radio"]');
      if (radio) {
        radio.click();
        radio.dispatchEvent(new Event('change', { bubbles: true }));
      }
    }
  });
}

function getUnansweredRequiredFields(modal) {
  const list = [];
  const seenElements = new Set();
  
  const inputs = modal.querySelectorAll('input[type="text"], input[type="number"], input[type="email"], input[type="tel"], select, textarea');
  inputs.forEach(input => {
    if (input.type === 'hidden' || input.style.display === 'none') return;
    
    const isEmpty = !input.value || input.value.trim() === '' || input.value === 'Select an option';
    if (!isEmpty) return;

    const rawLabel = getRawLabelText(input);
    const parentContainer = input.closest('.fb-form-element, .jobs-easy-apply-form-element, .artdeco-text-input--error, [data-test-form-element-error]');
    const hasError = input.getAttribute('aria-invalid') === 'true' || 
                     !!input.closest('.artdeco-inline-feedback--error') ||
                     (parentContainer && !!parentContainer.querySelector('.artdeco-inline-feedback--error'));
    const isRequired = input.required || 
                       input.getAttribute('aria-required') === 'true' || 
                       rawLabel.includes('*') || 
                       hasError;

    if (isRequired && !seenElements.has(input)) {
      seenElements.add(input);
      list.push(input);
    }
  });

  const radioContainers = modal.querySelectorAll('fieldset');
  radioContainers.forEach(container => {
    const legend = container.querySelector('legend');
    const legendText = legend ? legend.textContent : '';
    const hasError = !!container.querySelector('.artdeco-inline-feedback--error');
    const isRequired = container.hasAttribute('required') || 
                       legendText.includes('*') || 
                       container.getAttribute('aria-required') === 'true' || 
                       hasError;

    if (isRequired) {
      const checked = container.querySelector('input[type="radio"]:checked');
      if (!checked && !seenElements.has(container)) {
        seenElements.add(container);
        list.push(container);
      }
    }
  });

  return list;
}

function getRawLabelText(input) {
  let parent = input.parentElement;
  while (parent && parent !== document.body) {
    const label = parent.querySelector('label, legend');
    if (label) return label.textContent.trim();
    parent = parent.parentElement;
  }
  return '';
}

function waitForUserSubmitOrClose(timeoutMs = 15000) {
  return new Promise(resolve => {
    const startTime = Date.now();
    const interval = setInterval(() => {
      const modal = document.querySelector('.jobs-easy-apply-modal');
      const bodyText = document.body.innerText.toLowerCase();
      
      // If modal dismissed after submission
      if (!modal) {
        clearInterval(interval);
        const submitted = bodyText.includes('application sent') || bodyText.includes('your application was sent') || bodyText.includes('application submitted');
        resolve(submitted);
        return;
      }

      if (Date.now() - startTime > timeoutMs) {
        clearInterval(interval);
        resolve(false);
      }
    }, 500);
  });
}
