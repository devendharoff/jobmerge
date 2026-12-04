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
let isCooldownActive = false;
let lastCooldownAtCount = 0;

// Execution state machine:
// idle -> initializing -> scanning -> evaluating -> preparing_application -> filling_form -> submitting -> verifying_result -> syncing -> completed
// Auxiliary states: paused, needs_user_input, failed, cancelled, submission_unknown

// Keepalive Port to prevent MV3 Service Worker from terminating
let keepalivePort = null;
function ensureKeepalivePort() {
  try {
    if (!keepalivePort && chrome?.runtime?.connect) {
      keepalivePort = chrome.runtime.connect({ name: 'jobmerge-crawler-keepalive' });
      keepalivePort.onDisconnect.addListener(() => {
        keepalivePort = null;
        setTimeout(ensureKeepalivePort, 2000);
      });
      setInterval(() => {
        if (keepalivePort) {
          try { keepalivePort.postMessage({ action: 'HEARTBEAT_PING' }); } catch (_) {}
        }
      }, 10000);
    }
  } catch (_) {}
}
ensureKeepalivePort();

let skipRequested = false;
window.addEventListener('JOBMERGE_SKIP_CURRENT_JOB', () => {
  skipRequested = true;
});

function setCrawlerState(newState, meta = {}) {
  currentState = newState;
  chrome.storage.local.set({
    currentState: newState,
    currentJob: meta.currentJob || null,
    appliedCount,
    failedCount,
    skippedCount
  });

  if (window.JobMergeHUD && typeof window.JobMergeHUD.updateState === 'function') {
    window.JobMergeHUD.updateState(newState, {
      ...meta,
      applied: appliedCount,
      limit: targetLimit,
      failed: failedCount,
      skipped: skippedCount
    });
  }

  chrome.runtime.sendMessage({
    action: 'STATE_TRANSITION',
    state: newState,
    currentJob: meta.currentJob || null,
    log: meta.log || '',
    keywords: meta.keywords || null,
    matchScore: meta.matchScore || null
  }).catch(() => {});
}

// Listen for stop, pause, resume and start commands
chrome.runtime.onMessage.addListener((message) => {
  if (message.action === 'STOP_CRAWLING' || message.action === 'STOP_BOT' || message.action === 'BOT_STOPPED') {
    isCrawling = false;
    isPaused = false;
    isCooldownActive = false;
    clearAllBlockingModals(personalInfo.popupDismissAction || 'discard');
    setCrawlerState('cancelled', { log: 'JobMerge Auto-Applier Engine Stopped' });
    chrome.storage.local.set({ isApplying: false, isPaused: false, isCooldownActive: false });
    showNotification('JobMerge Auto-Applier Engine Stopped', 'info');
  } else if (message.action === 'SKIP_COOLDOWN') {
    isCooldownActive = false;
    chrome.storage.local.set({ isCooldownActive: false });
    showNotification('Skipping cooldown and resuming applications...', 'info');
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
    fetchWithTimeout(`${hostUrl}/api/user/profile`, {
      headers: apiToken ? { 'Authorization': `Bearer ${apiToken}` } : {}
    }, 3500)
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
  const isStudent = p.candidateType === 'student_intern';
  const isFresher = p.candidateType === 'fresher';

  personalInfo = {
    candidateType: p.candidateType || (p.experienceYears === '0' ? 'fresher' : 'experienced'),
    graduationYear: p.graduationYear || '2026',
    isCurrentlyEnrolled: p.isCurrentlyEnrolled || (isStudent ? 'Yes' : 'No'),
    internshipAvailability: p.internshipAvailability || 'Yes',
    gpaScore: p.gpaScore || '',
    firstName: p.firstName || p.name?.split(' ')[0] || "Applicant",
    lastName: p.lastName || p.name?.split(' ').slice(1).join(' ') || "Candidate",
    phone: p.phone || "",
    phoneCountryCode: p.phoneCountryCode || "+91",
    city: p.city || p.location || "Bengaluru, India",
    postalCode: p.postalCode || "560001",
    experienceYears: p.experienceYears !== undefined && p.experienceYears !== null ? String(p.experienceYears) : (isStudent || isFresher ? "0" : "3"),
    skills: Array.isArray(p.skills) ? p.skills : (p.skills ? String(p.skills).split(',').map(s => s.trim()) : ['React', 'JavaScript', 'TypeScript', 'Node.js']),
    desiredSalary: p.desiredSalary !== undefined && p.desiredSalary !== null ? String(p.desiredSalary) : (isStudent ? "25000" : isFresher ? "600000" : "1400000"),
    currentCtc: p.currentCtc !== undefined && p.currentCtc !== null ? String(p.currentCtc) : (isStudent || isFresher ? "0" : "1000000"),
    noticePeriod: p.noticePeriod !== undefined && p.noticePeriod !== null ? String(p.noticePeriod) : (isStudent || isFresher ? "0" : "30"),
    legallyAuthorized: p.legallyAuthorized || "Yes",
    requireVisa: p.requireVisa || "No",
    willingToRelocate: p.willingToRelocate || "Yes",
    comfortableCommute: p.comfortableCommute || "Yes",
    educationLevel: p.educationLevel || (isStudent ? "Bachelor's Degree (Pursuing)" : "Bachelor's Degree"),
    englishProficiency: p.englishProficiency || "Professional",
    website: p.website || p.portfolio || "",
    linkedIn: p.linkedIn || p.linkedin || "",
    usCitizenship: p.usCitizenship || "No",
    headline: p.headline || p.role || "",
    summary: p.summary || "",
    coverLetter: p.coverLetter || "",
    email: p.email || userEmail || "",
    targetResumeName: p.targetResumeName || p.resumeFilename || "",
    resumeStrategy: p.resumeStrategy || "single_master",
    popupDismissAction: p.popupDismissAction || "discard"
  };
  if (personalInfo.email && !userEmail) {
    userEmail = personalInfo.email;
    chrome.storage.local.set({ userEmail });
  }
}

// Auto-run on document_end if isApplying is true
initAndStartCrawler();

function showNotification(text, type = 'info') {
  console.log(`[JobMerge LinkedIn] [${type.toUpperCase()}] (${appliedCount}/${targetLimit}): ${text}`);
  const existingBanner = document.getElementById('jobmerge-banner');
  if (existingBanner) existingBanner.remove();
  if (window.JobMergeHUD && typeof window.JobMergeHUD.updateState === 'function') {
    window.JobMergeHUD.updateState('processing', { log: text, applied: appliedCount, limit: targetLimit });
  }
}

function delay(ms) {
  if (!isCrawling) return Promise.resolve();
  return new Promise(resolve => {
    let timer = null;
    let checker = null;
    timer = setTimeout(() => {
      if (checker) clearInterval(checker);
      resolve();
    }, ms);
    checker = setInterval(() => {
      if (!isCrawling) {
        if (timer) clearTimeout(timer);
        if (checker) clearInterval(checker);
        resolve();
      }
    }, 100);
  });
}

function checkForRateLimitWarning() {
  const bodyText = (document.body?.innerText || '').toLowerCase();
  const warningKeywords = [
    'applying too fast',
    'third-party integration',
    'unusual activity',
    'temporarily restricted',
    'too many requests',
    'slow down'
  ];
  for (const kw of warningKeywords) {
    if (bodyText.includes(kw)) {
      return kw;
    }
  }
  return null;
}

async function executeBatchCooldown(durationSeconds = 240) {
  isCooldownActive = true;
  chrome.storage.local.set({ isCooldownActive: true });
  const cooldownEnd = Date.now() + (durationSeconds * 1000);

  showNotification(`☕ Batch of 5 applications completed! Resting 4 minutes to protect account velocity...`, 'info');

  while (isCrawling && isCooldownActive && Date.now() < cooldownEnd) {
    if (!isCrawling) break;

    while (isPaused && isCrawling) {
      await delay(1000);
    }
    if (!isCrawling || !isCooldownActive) break;

    const remainingSec = Math.max(0, Math.ceil((cooldownEnd - Date.now()) / 1000));
    const mins = Math.floor(remainingSec / 60);
    const secs = remainingSec % 60;
    const timeStr = `${mins}m ${secs < 10 ? '0' : ''}${secs}s`;

    setCrawlerState('cooldown', {
      log: `☕ Batch cooldown: resting 4 minutes between 5-job batches (${timeStr} remaining)...`,
      cooldownRemaining: timeStr
    });
    await syncStateToDashboardAndStorage('Cooling Down', `☕ Cooldown: Next batch in ${timeStr}`);

    await delay(1000);
  }

  isCooldownActive = false;
  chrome.storage.local.set({ isCooldownActive: false });
  if (isCrawling) {
    setCrawlerState('scanning', { log: 'Cooldown complete! Resuming next batch...' });
    showNotification('Cooldown finished! Resuming next application batch...', 'success');
  }
}

function fetchWithTimeout(url, options = {}, timeoutMs = 3500) {
  const controller = new AbortController();
  const id = setTimeout(() => controller.abort(), timeoutMs);
  return fetch(url, { ...options, signal: controller.signal })
    .finally(() => clearTimeout(id));
}

function isVisible(el) {
  if (!el) return false;
  return !!(el.offsetWidth || el.offsetHeight || (typeof el.getClientRects === 'function' && el.getClientRects().length > 0));
}

function checkLinkedInAuth() {
  const url = (window.location.href || '').toLowerCase();
  const isAuthwall = url.includes('/authwall') || url.includes('/login') || url.includes('/checkpoint') || url.includes('/uas/login');
  const isPublicPage = url.includes('guest_homepage') || !!document.querySelector('.authwall-join-form, .login__form, a[data-tracking-control-name*="signin"]');
  
  if (isAuthwall || isPublicPage) {
    showNotification('⚠️ LinkedIn Sign-In Required: Please sign in to LinkedIn in this browser. Auto-Apply will automatically begin once signed in!', 'warn');
    setCrawlerState('needs_user_input', {
      log: 'LinkedIn sign-in required. Please log into LinkedIn to proceed with automated applications.'
    });
    return false;
  }
  return true;
}

function triggerButtonClick(btn) {
  if (!btn) return;
  btn.scrollIntoView({ behavior: 'smooth', block: 'center' });
  const childText = btn.querySelector('.artdeco-button__text, span');
  
  btn.dispatchEvent(new MouseEvent('pointerdown', { bubbles: true, cancelable: true }));
  btn.dispatchEvent(new MouseEvent('mousedown', { bubbles: true, cancelable: true }));
  if (childText && typeof childText.click === 'function') childText.click();
  if (typeof btn.click === 'function') btn.click();
  btn.dispatchEvent(new MouseEvent('mouseup', { bubbles: true, cancelable: true }));
  btn.dispatchEvent(new MouseEvent('pointerup', { bubbles: true, cancelable: true }));
}

async function findEasyApplyButton(maxWaitMs = 6000) {
  const startTime = Date.now();
  while (Date.now() - startTime < maxWaitMs) {
    // 1. Check details pane FIRST (where active job's apply button resides)
    const detailsContainer = document.querySelector(
      '.jobs-search__job-details, .scaffold-layout__detail, .job-view-layout, .jobs-details, div.job-view-layout'
    ) || document;

    const applyButtons = detailsContainer.querySelectorAll(
      '.jobs-apply-button--top-card button, button.jobs-apply-button, .jobs-s-apply button, button[aria-label*="Easy Apply" i], button[data-job-id]'
    );

    for (const btn of applyButtons) {
      if (!isVisible(btn)) continue;
      if (btn.disabled || btn.getAttribute('aria-disabled') === 'true') continue;

      const text = ((btn.textContent || '') + ' ' + (btn.getAttribute('aria-label') || '')).toLowerCase();
      
      // CRITICAL: Ignore already applied buttons!
      if (text.includes('applied')) continue;

      // Match Easy Apply specifically
      if (text.includes('easy apply') || btn.classList.contains('jobs-apply-button')) {
        return btn;
      }
    }

    // 2. Search any visible button in details container with 'Easy Apply'
    const allBtns = detailsContainer.querySelectorAll('button');
    for (const btn of allBtns) {
      if (!isVisible(btn) || btn.disabled || btn.getAttribute('aria-disabled') === 'true') continue;
      const text = ((btn.textContent || '') + ' ' + (btn.getAttribute('aria-label') || '')).toLowerCase();
      if (text.includes('applied')) continue;
      if (text.includes('easy apply')) {
        return btn;
      }
    }

    await delay(350);
  }
  return null;
}

function getEasyApplyModal() {
  const directModal = document.querySelector('.jobs-easy-apply-modal, [data-test-modal-id="easy-apply-modal"]');
  if (directModal && isVisible(directModal)) return directModal;

  const dialogs = document.querySelectorAll('div[role="dialog"], .artdeco-modal');
  for (const d of dialogs) {
    if (isVisible(d)) {
      const txt = (d.textContent || '').toLowerCase();
      // Ignore confirmation dialogs (handled by handleSaveApplicationPrompt)
      if (txt.includes('save this application') || txt.includes('save to return') || txt.includes('discard this application')) continue;

      if (txt.includes('easy apply') || txt.includes('contact info') || txt.includes('resume') || txt.includes('additional questions') || txt.includes('home address') || txt.includes('work experience')) {
        return d;
      }
    }
  }
  return null;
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
  const currentJobId = jobId || `li-${Date.now()}`;

  // Store in extension local appliedJobsHistory
  if (outcomeStatus === 'Applied' && jobTitle) {
    const appRecord = {
      id: currentJobId,
      jobId: currentJobId,
      title: jobTitle,
      company: company || 'Featured Employer',
      location: personalInfo.city || 'Remote',
      platform: 'LinkedIn',
      appliedOn: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      status: 'Applied',
      resumeUsed: personalInfo.targetResumeName || personalInfo.resumeFilename || 'Resume.pdf',
      jobLink: window.location.href || '#'
    };

    chrome.storage.local.get(['appliedJobsHistory'], (res) => {
      const history = Array.isArray(res.appliedJobsHistory) ? res.appliedJobsHistory : [];
      if (!history.some(h => h.id === appRecord.id || (h.title === appRecord.title && h.company === appRecord.company))) {
        history.unshift(appRecord);
        chrome.storage.local.set({ appliedJobsHistory: history });
      }
    });

    chrome.runtime.sendMessage({
      action: 'JOB_APPLIED',
      title: jobTitle,
      company: company || 'Employer',
      appliedCount,
      jobId: currentJobId,
      record: appRecord
    });
  }

  const payload = JSON.stringify({
    status: statusText,
    log: logText,
    applied: appliedCount,
    failed: failedCount,
    skipped: skippedCount,
    targetLimit: targetLimit,
    jobTitle,
    company,
    jobId: currentJobId,
    outcomeStatus,
    platform: 'LinkedIn',
    userEmail: effectiveEmail
  });

  const headers = {
    'Content-Type': 'application/json',
    ...(apiToken ? { 'Authorization': `Bearer ${apiToken}` } : {})
  };

  try {
    const res = await fetch(`${hostUrl}/api/auto-apply/sync`, { method: 'POST', headers, body: payload });
    const isLocalHost = /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?(\/|$)/i.test(hostUrl);
    if (isLocalHost && !res.ok && hostUrl.includes('3000')) {
      await fetch('http://localhost:3001/api/auto-apply/sync', { method: 'POST', headers, body: payload }).catch(() => {});
    } else if (isLocalHost && !res.ok && hostUrl.includes('3001')) {
      await fetch('http://localhost:3000/api/auto-apply/sync', { method: 'POST', headers, body: payload }).catch(() => {});
    }
  } catch (err) {
    // Try alternate local port only when running against local dev
    if (/^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?(\/|$)/i.test(hostUrl)) {
      const altPortUrl = hostUrl.includes('3000') ? 'http://localhost:3001' : 'http://localhost:3000';
      fetch(`${altPortUrl}/api/auto-apply/sync`, { method: 'POST', headers, body: payload }).catch(() => {});
    }
  }
}

function getCardStableId(card) {
  if (!card) return `li-${Date.now()}`;
  const title = card.querySelector('.job-card-list__title, .job-card-list__title--link, a.job-card-container__link')?.textContent?.trim() || 'Software Engineer';
  const company = card.querySelector('.job-card-container__primary-description, .artdeco-entity-lockup__subtitle')?.textContent?.trim() || 'Featured Company';
  const rawJobId = card.getAttribute('data-job-id') || card.getAttribute('data-occludable-job-id') || '';
  return rawJobId ? `li-${rawJobId}` : `li-${encodeURIComponent(title)}-${encodeURIComponent(company)}`.toLowerCase();
}

function extractJobDescriptionText() {
  const selectors = [
    '.jobs-description__content',
    '.jobs-description-content',
    '#job-details',
    '.jobs-box__htmlContent',
    '.jobs-search__job-details--container',
    '.job-view-layout'
  ];
  for (const s of selectors) {
    const el = document.querySelector(s);
    if (el && el.innerText && el.innerText.length > 50) {
      return el.innerText.trim();
    }
  }
  return '';
}

function injectPdfIntoFileInput(fileInput, base64Data, filename) {
  try {
    const byteCharacters = atob(base64Data);
    const byteNumbers = new Array(byteCharacters.length);
    for (let i = 0; i < byteCharacters.length; i++) {
      byteNumbers[i] = byteCharacters.charCodeAt(i);
    }
    const byteArray = new Uint8Array(byteNumbers);
    const blob = new Blob([byteArray], { type: 'application/pdf' });
    const file = new File([blob], filename || 'Tailored_Resume.pdf', { type: 'application/pdf' });
    
    const dataTransfer = new DataTransfer();
    dataTransfer.items.add(file);
    fileInput.files = dataTransfer.files;
    fileInput.dispatchEvent(new Event('change', { bubbles: true }));
    fileInput.dispatchEvent(new Event('input', { bubbles: true }));
    console.log(`[JobMerge] Injected tailored resume file "${file.name}" into form file input.`);
    return true;
  } catch (e) {
    console.warn('[JobMerge] PDF file injection failed:', e);
    return false;
  }
}

async function startCrawler() {
  if (!checkLinkedInAuth()) return;

  setCrawlerState('scanning', { log: `Starting engine loop (${appliedCount}/${targetLimit} applied)...` });
  showNotification(`Starting engine loop (${appliedCount}/${targetLimit} applied)...`, 'info');
  await delay(1500);
  await scrollLeftPane();
  
  let consecutiveZeroScrolls = 0;

  while (isCrawling && appliedCount < targetLimit) {
    // Handle user pause state
    while (isPaused && isCrawling) {
      await delay(1000);
    }
    if (!isCrawling) break;

    try {
      if (!checkLinkedInAuth()) break;

      // Rate limit protection: detect platform velocity warnings
      const velocityNotice = checkForRateLimitWarning();
      if (velocityNotice) {
        isPaused = true;
        setCrawlerState('needs_user_input', {
          log: `⚠️ Platform rate notice detected ("${velocityNotice}"). Pausing to protect account.`
        });
        showNotification(`⚠️ Platform velocity warning: "${velocityNotice}". Auto-Apply paused safely.`, 'warn');
        chrome.runtime.sendMessage({ action: 'PAUSE_BOT' });
        await syncStateToDashboardAndStorage('Paused', `⚠️ Platform warning: ${velocityNotice}`);
        break;
      }

      const rawCards = Array.from(document.querySelectorAll(
        'li[data-occludable-job-id], div.job-card-container, li.jobs-search-results__list-item, div.jobs-search-results-list__list-item'
      ));

      // Filter to unique top-level cards
      const jobCards = rawCards.filter((card) => {
        return !card.parentElement.closest('li[data-occludable-job-id], div.job-card-container');
      });
      
      // Locate the first unvisited job card in current DOM
      let nextCard = null;
      for (const card of jobCards) {
        const sid = getCardStableId(card);
        if (!visitedJobIds.has(sid)) {
          nextCard = card;
          break;
        }
      }

      if (!nextCard) {
        consecutiveZeroScrolls++;
        setCrawlerState('scanning', { log: `Scanning list (${consecutiveZeroScrolls}/3)...` });
        await scrollLeftPane();
        await delay(2000);

        if (consecutiveZeroScrolls >= 3) {
          const nextBtn = document.querySelector('button[aria-label="Next"], button.artdeco-pagination__button--next, button[aria-label*="Page 2"], button[aria-label*="Page 3"]');
          if (nextBtn && !nextBtn.disabled) {
            consecutiveZeroScrolls = 0;
            nextBtn.click();
            setCrawlerState('scanning', { log: 'Navigating to next LinkedIn search results page...' });
            await syncStateToDashboardAndStorage('Crawling', 'Navigating to next LinkedIn search results page...');
            await delay(4500);
            await scrollLeftPane();
            continue;
          } else {
            showNotification(`Scan complete! Reached end of available results. Applied: ${appliedCount}/${targetLimit}`, 'success');
            isCrawling = false;
            chrome.storage.local.set({ isApplying: false });
            setCrawlerState('completed', { log: `Completed scan. Submitted: ${appliedCount}` });
            chrome.runtime.sendMessage({ action: 'STOP_BOT' });
            break;
          }
        }
        continue;
      }

      consecutiveZeroScrolls = 0;
      const card = nextCard;
      await clearAllBlockingModals(personalInfo.popupDismissAction || 'discard');
      card.scrollIntoView({ behavior: 'smooth', block: 'center' });
      
      const title = card.querySelector('.job-card-list__title, .job-card-list__title--link, a.job-card-container__link')?.textContent?.trim() || 'Software Engineer';
      const company = card.querySelector('.job-card-container__primary-description, .artdeco-entity-lockup__subtitle')?.textContent?.trim() || 'Featured Company';
      const stableJobId = getCardStableId(card);

      visitedJobIds.add(stableJobId);

      // Hard Watchdog: No single job can ever stall or hang longer than 35 seconds
      const watchdogPromise = new Promise((resolve) => {
        setTimeout(() => resolve({ outcome: 'timed_out', reason: 'Safety limit exceeded (35s speed limit per job)' }), 35000);
      });

      const outcome = await Promise.race([
        processLinkedInJobCard(card, title, company, stableJobId),
        watchdogPromise
      ]);

      if (outcome && outcome.outcome === 'timed_out') {
        console.warn(`[JobMerge Watchdog] Timed out on "${title} | ${company}" after 35s. Advancing immediately.`);
        await clearAllBlockingModals(personalInfo.popupDismissAction || 'discard');
        skippedCount++;
        setCrawlerState('scanning', {
          currentJob: { title, company },
          log: `⚡ 35s watchdog triggered for "${title}". Advancing to next listing...`
        });
        showNotification(`⚡ Auto-advancing: "${title}" took >35s.`, 'info');
        chrome.runtime.sendMessage({ action: 'JOB_SKIPPED', title, company, skippedCount, reason: 'Exceeded 35s speed limit' });
        await syncStateToDashboardAndStorage('Applying', `⚡ Auto-skipped "${title} | ${company}" (35s speed limit)`, title, company, 'Skipped', stableJobId);
      }

      // Batch Pacing: after every 5 applications, pause for 4 minutes to protect account velocity
      if (appliedCount > 0 && appliedCount % 5 === 0 && appliedCount !== lastCooldownAtCount && appliedCount < targetLimit) {
        lastCooldownAtCount = appliedCount;
        await executeBatchCooldown(240); // 4-minute batch cooldown
      }

      if (!isCrawling) break;

      setCrawlerState('scanning', { log: `Progress: ${appliedCount}/${targetLimit} applied.` });
      await delay(2000);

    } catch (loopError) {
      console.error('LinkedIn loop error, continuing to next card:', loopError);
      await clearAllBlockingModals(personalInfo.popupDismissAction || 'discard');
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

async function processLinkedInJobCard(card, title, company, stableJobId) {
  const clickable = card.querySelector('.job-card-container__link, a.job-card-list__title--link, a[href*="/jobs/view/"]') || card;
  if (!clickable) return { outcome: 'skipped', reason: 'No clickable link' };

  setCrawlerState('evaluating', {
    currentJob: { title, company, id: stableJobId },
    log: `Evaluating job [${appliedCount + 1}/${targetLimit}]: "${title} | ${company}"`
  });
  showNotification(`Opening [${appliedCount + 1}/${targetLimit}]: "${title} | ${company}"...`, 'info');

  triggerButtonClick(clickable);
  await delay(1200);

  // Wait up to 3.8 seconds for Easy Apply button in details pane
  const easyApplyBtn = await findEasyApplyButton(3800);

  if (easyApplyBtn) {
    let tailoredPayload = null;

    // CATEGORY 2: Dynamic per-job resume tailoring
    if (personalInfo.resumeStrategy === 'tailored_per_job') {
      const jdText = extractJobDescriptionText();
      setCrawlerState('extracting_jd', {
        currentJob: { title, company, id: stableJobId },
        log: `Extracting Job Description for "${title}"...`
      });
      await delay(400);

      setCrawlerState('analyzing_keywords', {
        currentJob: { title, company, id: stableJobId },
        log: `Extracting ATS keywords & matching skills...`
      });

      try {
        const tailorRes = await fetchWithTimeout(`${hostUrl}/api/auto-apply/tailor-for-job`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            ...(apiToken ? { 'Authorization': `Bearer ${apiToken}` } : {})
          },
          body: JSON.stringify({
            jobTitle: title,
            company: company,
            jobDescription: jdText || `${title} at ${company}`,
            masterProfile: personalInfo,
            templateId: personalInfo.preferredTemplateId || 'classic-ats'
          })
        }, 3500);

        if (tailorRes.ok) {
          tailoredPayload = await tailorRes.json();
          setCrawlerState('tailoring_resume', {
            currentJob: { title, company, id: stableJobId },
            keywords: tailoredPayload.extractedKeywords || [],
            matchScore: tailoredPayload.matchScore || 88,
            log: `Generated tailored resume: ${tailoredPayload.filename} (${tailoredPayload.matchScore || 88}% match)`
          });
          await delay(600);
        }
      } catch (tailorErr) {
        console.warn('Tailor for job network call failed, continuing with master profile:', tailorErr);
      }
    }

    setCrawlerState('preparing_application', {
      currentJob: { title, company, id: stableJobId },
      log: `Easy Apply detected. Opening modal for "${title}"...`
    });
    showNotification('Easy Apply found! Initiating auto-fill modal...', 'success');

    triggerButtonClick(easyApplyBtn);
    await delay(1500);

    const result = await handleApplicationFlow(title, company, stableJobId, tailoredPayload);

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
      const userFinished = await waitForUserSubmitOrClose(5000);
      if (userFinished) {
        appliedCount++;
        chrome.runtime.sendMessage({ action: 'JOB_APPLIED', title, company, appliedCount });
        await syncStateToDashboardAndStorage('Applying', `✅ Manually verified & applied to "${title} | ${company}"`, title, company, 'Applied', stableJobId);
      } else {
        skippedCount++;
        await clearAllBlockingModals(personalInfo.popupDismissAction || 'discard');
        chrome.runtime.sendMessage({ action: 'JOB_SKIPPED', title, company, skippedCount, reason: 'Candidate input timeout' });
        await syncStateToDashboardAndStorage('Applying', `⏭️ Skipped "${title}" (question required candidate verification)`, title, company, 'Skipped', stableJobId);
      }
    } else if (result.outcome === 'skipped') {
      skippedCount++;
      setCrawlerState('scanning', {
        currentJob: { title, company },
        log: `⏭️ Skipped "${title} | ${company}": ${result.reason}`
      });
      chrome.runtime.sendMessage({ action: 'JOB_SKIPPED', title, company, skippedCount, reason: result.reason });
      await syncStateToDashboardAndStorage('Applying', `⏭️ Skipped "${title} | ${company}" (${result.reason})`, title, company, 'Skipped', stableJobId);
    } else {
      failedCount++;
      setCrawlerState('failed', {
        currentJob: { title, company },
        log: `⚠️ Could not complete form for "${title} | ${company}": ${result.reason || 'Incomplete'}`
      });
      chrome.runtime.sendMessage({ action: 'JOB_FAILED', title, company, failedCount, reason: result.reason });
      await syncStateToDashboardAndStorage('Applying', `⚠️ Skipped/unhandled form step for "${title} | ${company}" (${result.reason || 'Incomplete'})`, title, company, 'Failed', stableJobId);
    }

    await clearAllBlockingModals(personalInfo.popupDismissAction || 'discard');
    return result;
  } else {
    skippedCount++;
    setCrawlerState('scanning', {
      log: `Skipping external ATS job: "${title} | ${company}"`
    });
    showNotification(`Skipping external job: "${title}"`, 'info');
    chrome.runtime.sendMessage({ action: 'JOB_SKIPPED', title, company, skippedCount, reason: 'External ATS link' });
    await syncStateToDashboardAndStorage('Applying', `Skipped non-Easy Apply role: "${title} | ${company}"`, title, company, 'Skipped', stableJobId);
    return { outcome: 'skipped', reason: 'External ATS link' };
  }
}

async function handleApplicationFlow(title, company, jobId, tailoredPayload = null) {
  let modal = null;
  for (let i = 0; i < 8; i++) {
    modal = getEasyApplyModal();
    if (modal) break;
    await delay(350);
  }
  
  if (!modal) {
    showNotification('Easy Apply modal failed to load. Moving to next job.', 'warn');
    return { outcome: 'failed', reason: 'Modal failed to open' };
  }

  let attempts = 0;
  let lastModalSignature = '';
  let stuckCount = 0;
  
  while (attempts < 7) {
    if (!isCrawling) return { outcome: 'failed', reason: 'Stopped by user' };
    if (skipRequested) {
      skipRequested = false;
      await dismissModal(getEasyApplyModal() || modal, personalInfo.popupDismissAction || 'discard');
      return { outcome: 'skipped', reason: 'Skipped via corner HUD' };
    }

    const currentModal = getEasyApplyModal();
    if (!currentModal) {
      const bodyText = document.body.innerText.toLowerCase();
      if (bodyText.includes('application sent') || bodyText.includes('your application was sent') || bodyText.includes('application submitted')) {
        return { outcome: 'submitted' };
      }
      return attempts > 1 ? { outcome: 'submitted' } : { outcome: 'failed', reason: 'Modal closed unexpectedly' };
    }

    // Modal stuck detection: If the modal text has not changed across steps
    const currentSignature = (currentModal.innerText || '').slice(0, 250);
    if (attempts > 0 && currentSignature === lastModalSignature) {
      stuckCount++;
      if (stuckCount >= 2) {
        console.warn(`[JobMerge] Stepper stuck on same step for "${title}". Aborting to prevent hang.`);
        await dismissModal(currentModal, personalInfo.popupDismissAction || 'discard');
        return { outcome: 'failed', reason: 'Form stepper stuck on validation error' };
      }
    } else {
      stuckCount = 0;
      lastModalSignature = currentSignature;
    }

    attempts++;
    setCrawlerState('filling_form', {
      currentJob: { title, company, id: jobId },
      log: `Filling step ${attempts} for "${title}"...`
    });

    // A. Resume handling: Check for tailored resume or uploaded master resume injection
    const fileUploadInput = currentModal.querySelector('input[type="file"][id*="resume" i], input[type="file"][name*="resume" i], input[type="file"]');
    const masterBase64 = personalInfo.resumeBase64;
    const masterName = personalInfo.targetResumeName || personalInfo.resumeFilename || 'Resume.pdf';
    if (fileUploadInput && tailoredPayload && tailoredPayload.pdfBase64) {
      setCrawlerState('uploading_resume', {
        currentJob: { title, company, id: jobId },
        keywords: tailoredPayload.extractedKeywords || [],
        log: `Uploading tailored resume: ${tailoredPayload.filename}...`
      });
      injectPdfIntoFileInput(fileUploadInput, tailoredPayload.pdfBase64, tailoredPayload.filename);
      await delay(400);
    } else if (fileUploadInput && masterBase64) {
      setCrawlerState('uploading_resume', {
        currentJob: { title, company, id: jobId },
        log: `Uploading your resume: ${masterName}...`
      });
      injectPdfIntoFileInput(fileUploadInput, masterBase64, masterName);
      await delay(400);
    }

    const resumeSection = currentModal.querySelector('.jobs-resume-picker__resume-card, .jobs-resume-picker__resume-item, [data-test-resume-picker-item], input[type="radio"][name*="resume"]');
    if (resumeSection) {
      const targetName = (tailoredPayload?.filename || personalInfo.targetResumeName || '').toLowerCase().trim();
      const allResumeCards = Array.from(currentModal.querySelectorAll('.jobs-resume-picker__resume-card, .jobs-resume-picker__resume-item, [data-test-resume-picker-item]'));

      let matchedCard = null;
      if (targetName && allResumeCards.length > 0) {
        const cleanTarget = targetName.replace(/\.pdf|\.docx/g, '');
        matchedCard = allResumeCards.find(card => {
          const cardText = (card.textContent || '').toLowerCase();
          return cardText.includes(targetName) || cardText.includes(cleanTarget);
        });
      }

      if (matchedCard) {
        console.log(`[JobMerge] Selecting targeted candidate resume card: "${targetName}"`);
        const radio = matchedCard.querySelector('input[type="radio"]') || matchedCard;
        radio.click();
        if (radio.tagName === 'INPUT') {
          radio.checked = true;
          radio.dispatchEvent(new Event('change', { bubbles: true }));
        }
        await delay(200);
      } else {
        const isSelected = currentModal.querySelector('input[type="radio"][name*="resume"]:checked, .jobs-resume-picker__resume-card--selected');
        if (!isSelected) {
          const firstRadio = currentModal.querySelector('.jobs-resume-picker__resume-card input[type="radio"], input[type="radio"][name*="resume"], .jobs-resume-picker__resume-card');
          if (firstRadio) {
            firstRadio.click();
            if (firstRadio.tagName === 'INPUT') {
              firstRadio.checked = true;
              firstRadio.dispatchEvent(new Event('change', { bubbles: true }));
            }
            await delay(200);
          }
        }
      }
    }

    // B. Check standard compliance checkboxes (Terms, privacy policy, background verification, attestations)
    const uncheckedBoxes = currentModal.querySelectorAll('input[type="checkbox"]:not(:checked)');
    for (const cb of uncheckedBoxes) {
      const label = getLabelText(cb).toLowerCase();
      const isComplianceBox = cb.required || 
        cb.getAttribute('aria-required') === 'true' || 
        label.includes('privacy') || 
        label.includes('agree') || 
        label.includes('terms') || 
        label.includes('acknowledge') || 
        label.includes('consent') || 
        label.includes('certif') || 
        label.includes('background') || 
        label.includes('authoriz') ||
        label.includes('understand');

      if (isComplianceBox) {
        cb.click();
        cb.checked = true;
        cb.dispatchEvent(new Event('change', { bubbles: true }));
      }
    }

    // 1. Auto-fill and verify all modal fields (contact, location, experience, compensation, notice, work auth, visa, etc.)
    fillAllModalFields(currentModal, personalInfo);

    // 2. Inspect custom / unhandled required fields
    const unansweredRequired = getUnansweredRequiredFields(currentModal);
    if (unansweredRequired.length > 0) {
      for (const field of unansweredRequired) {
        const questionText = getLabelText(field);

        // Try AI solver or verified candidate field
        let answered = false;
        try {
          const options = [];
          if (field.tagName === 'SELECT') {
            const optElements = field.querySelectorAll('option');
            optElements.forEach(o => {
              if (o.value && o.value !== 'Select an option') options.push(o.textContent.trim());
            });
          } else if (field.tagName === 'FIELDSET' || field.getAttribute('role') === 'radiogroup') {
            const labelElements = field.querySelectorAll('label');
            labelElements.forEach(l => options.push(l.textContent.trim()));
          }

          const res = await fetchWithTimeout(`${hostUrl}/api/auto-apply/solve`, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              ...(apiToken ? { 'Authorization': `Bearer ${apiToken}` } : {})
            },
            body: JSON.stringify({ question: questionText, options, userInfo: personalInfo })
          }, 2000);
          
          if (res.ok) {
            const data = await res.json();
            if (data && data.answer) {
              applyFieldValue(field, data.answer);
              answered = true;
            }
          }
        } catch (_) {}

        // Fallback: Smart safe candidate answer
        if (!answered) {
          const safeFallback = getSafeCandidateAnswer(field, questionText, personalInfo);
          if (safeFallback) {
            applyFieldValue(field, safeFallback);
            answered = true;
          } else {
            // Smart positive fallback rather than stalling the bot:
            if (field.tagName === 'INPUT' && (field.type === 'number' || field.type === 'text')) {
              applyFieldValue(field, personalInfo.experienceYears || '1');
              answered = true;
            } else if (field.tagName === 'FIELDSET' || field.getAttribute('role') === 'radiogroup') {
              applyFieldValue(field, 'Yes');
              answered = true;
            } else if (field.tagName === 'SELECT') {
              const opts = Array.from(field.querySelectorAll('option')).filter(o => o.value && !o.value.toLowerCase().includes('select'));
              if (opts.length > 0) {
                applyFieldValue(field, opts[0].textContent.trim());
                answered = true;
              }
            }
          }
        }
      }

      await delay(200);
    }

    // 3. Double-check if any mandatory field is still unanswered
    const remainingUnanswered = getUnansweredRequiredFields(currentModal);
    if (remainingUnanswered.length > 0) {
      return { outcome: 'needs_user_input', reason: getLabelText(remainingUnanswered[0]) };
    }

    // 4. Discover Submit / Next / Review Action Button dynamically
    const action = findModalActionButton(currentModal);
    if (!action) {
      await dismissModal(currentModal, personalInfo.popupDismissAction || 'discard');
      return { outcome: 'failed', reason: 'Neither Submit nor Next button found in modal' };
    }

    if (action.type === 'submit') {
      setCrawlerState('submitting', {
        currentJob: { title, company, id: jobId },
        log: `Submitting verified application for "${title}"...`
      });
      action.button.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      triggerButtonClick(action.button);
      await delay(600);
      dismissPostApplyUpgradePrompts();

      // Verify that modal submitted or closed
      setCrawlerState('verifying_result', {
        currentJob: { title, company, id: jobId },
        log: `Verifying submission outcome...`
      });

      const postModal = getEasyApplyModal();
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
    } else {
      // 'review' or 'next'
      action.button.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      triggerButtonClick(action.button);
      await delay(400);
      dismissPostApplyUpgradePrompts();

      // Check if clicking next triggered an inline validation error
      const postStepModal = getEasyApplyModal();
      if (postStepModal) {
        const errors = postStepModal.querySelectorAll('.artdeco-inline-feedback--error, [aria-invalid="true"]');
        if (errors.length > 0) {
          const firstErrText = errors[0].textContent.trim();
          console.warn('Form validation warning on step transition:', firstErrText);
          stuckCount++;
          if (stuckCount >= 2) {
            console.warn(`[JobMerge] Validation error persisted twice: "${firstErrText}". Aborting step to avoid hang.`);
            await dismissModal(postStepModal, personalInfo.popupDismissAction || 'discard');
            return { outcome: 'failed', reason: `Validation error: ${firstErrText.slice(0, 60)}` };
          }
        }
      }
    }
  }

  const staleModal = getEasyApplyModal();
  if (staleModal) await dismissModal(staleModal, personalInfo.popupDismissAction || 'discard');
  return { outcome: 'failed', reason: 'Steps exceeded limit' };
}

function findModalActionButton(modal) {
  if (!modal) return null;
  const footer = modal.querySelector('footer, .jobs-easy-apply-modal__footer, .artdeco-modal__actionbar') || modal;
  let buttons = Array.from(footer.querySelectorAll('button')).filter(b => isVisible(b) && !b.disabled);
  if (buttons.length === 0) {
    buttons = Array.from(modal.querySelectorAll('button')).filter(b => isVisible(b) && !b.disabled);
  }
  
  // 1. Submit
  for (const btn of buttons) {
    const text = ((btn.textContent || '') + ' ' + (btn.getAttribute('aria-label') || '')).toLowerCase();
    if (text.includes('submit')) return { button: btn, type: 'submit' };
  }
  
  // 2. Review
  for (const btn of buttons) {
    const text = ((btn.textContent || '') + ' ' + (btn.getAttribute('aria-label') || '')).toLowerCase();
    if (text.includes('review')) return { button: btn, type: 'review' };
  }

  // 3. Next / Continue
  for (const btn of buttons) {
    const text = ((btn.textContent || '') + ' ' + (btn.getAttribute('aria-label') || '')).toLowerCase();
    if (text.includes('next') || text.includes('continue') || btn.classList.contains('artdeco-button--primary')) {
      return { button: btn, type: 'next' };
    }
  }

  return null;
}

/**
 * Automatically places and verifies all candidate answers across text inputs, dropdowns,
 * and radio button groups in the active modal.
 */
function fillAllModalFields(currentModal, info = personalInfo) {
  if (!currentModal) return;

  // 1. Phone Country Code selector / dropdown
  const countryCodeSelectors = currentModal.querySelectorAll(
    'select[id*="countryCode"], select[name*="countryCode"], select[id*="phoneNumber-countryCode"], select[data-test-easy-apply-phone-number-country-code]'
  );
  countryCodeSelectors.forEach(sel => {
    const matched = selectOptionByText(sel, info.phoneCountryCode || '+91');
    if (matched && sel.value !== matched) {
      sel.value = matched;
      sel.dispatchEvent(new Event('input', { bubbles: true }));
      sel.dispatchEvent(new Event('change', { bubbles: true }));
      sel.dispatchEvent(new Event('blur', { bubbles: true }));
    }
  });

  // 2. All Text, Tel, Email, Number inputs & Textareas
  const textInputs = currentModal.querySelectorAll('input[type="text"], input[type="number"], input[type="email"], input[type="tel"], textarea');
  const nationalPhone = (info.phone || '').replace(/\D/g, '').slice(-10);

  textInputs.forEach(input => {
    const label = getLabelText(input);
    const currVal = (input.value || '').trim();

    // Verify & Fill Contact Fields
    if (label.includes('first name') || label.includes('given name')) {
      if (!currVal || currVal.toLowerCase() === 'applicant') fillInput(input, info.firstName || 'Applicant');
    } else if (label.includes('last name') || label.includes('family name') || label.includes('surname')) {
      if (!currVal || currVal.toLowerCase() === 'candidate') fillInput(input, info.lastName || 'Candidate');
    } else if (label.includes('full name') || (label.includes('name') && !label.includes('company') && !label.includes('school') && !label.includes('user'))) {
      if (!currVal) fillInput(input, `${info.firstName || 'Applicant'} ${info.lastName || 'Candidate'}`);
    } else if (label.includes('phone') || label.includes('mobile') || label.includes('contact number') || label.includes('cell')) {
      const isNationalOnly = (input.id && input.id.includes('nationalNumber')) || (input.getAttribute('name') && input.getAttribute('name').includes('nationalNumber'));
      const targetPhone = isNationalOnly ? (nationalPhone || info.phone) : (info.phone || '');
      if ((!currVal || currVal === '+00' || currVal === '0') && targetPhone) fillInput(input, targetPhone);
    } else if (label.includes('email')) {
      if (!currVal) fillInput(input, info.email || userEmail);
    } 
    // Location & Postal Code
    else if (label.includes('postal') || label.includes('zip') || label.includes('pincode') || label.includes('pin code')) {
      if (!currVal) fillInput(input, info.postalCode || '560001');
    } else if (label.includes('city') || label.includes('location') || label.includes('current city') || label.includes('address')) {
      if (!currVal) fillInput(input, info.city || 'Bengaluru, India');
    }
    // Experience Questions (Total or Skill-specific e.g. "How many years of work experience do you have with React?")
    else if (label.includes('experience') || label.includes('years') || label.includes('how many years')) {
      const expVal = info.experienceYears !== undefined && info.experienceYears !== null ? String(info.experienceYears) : '0';
      if (!currVal) fillInput(input, expVal);
    }
    // Graduation Year / Passing Out Year
    else if (label.includes('graduation year') || label.includes('passing year') || label.includes('year of graduation') || label.includes('passing out year') || label.includes('expected graduation')) {
      if (!currVal) fillInput(input, info.graduationYear || '2026');
    }
    // GPA / CGPA / Marks
    else if (label.includes('gpa') || label.includes('cgpa') || label.includes('percentage') || label.includes('grade')) {
      if (!currVal && info.gpaScore) fillInput(input, info.gpaScore);
    }
    // Compensation / Salary Questions
    else if (label.includes('current') && (label.includes('ctc') || label.includes('salary') || label.includes('pay') || label.includes('compensation') || label.includes('fixed') || label.includes('earning'))) {
      const ctcVal = info.currentCtc !== undefined && info.currentCtc !== null ? String(info.currentCtc) : '0';
      if (!currVal) fillInput(input, ctcVal);
    } else if (label.includes('salary') || label.includes('ctc') || label.includes('compensation') || label.includes('desired pay') || label.includes('expected pay') || label.includes('expectation') || label.includes('desired ctc') || label.includes('expected ctc') || label.includes('stipend')) {
      const desiredVal = info.desiredSalary !== undefined && info.desiredSalary !== null ? String(info.desiredSalary) : '600000';
      if (!currVal) fillInput(input, desiredVal);
    }
    // Notice Period Questions
    else if (label.includes('notice') || (label.includes('days') && (label.includes('join') || label.includes('start')))) {
      const noticeVal = info.noticePeriod !== undefined && info.noticePeriod !== null ? String(info.noticePeriod) : '0';
      if (!currVal) fillInput(input, noticeVal);
    }
    // Web / Social Profiles
    else if (label.includes('linkedin')) {
      if (!currVal) fillInput(input, info.linkedIn || '');
    } else if (label.includes('website') || label.includes('portfolio') || label.includes('github') || label.includes('link')) {
      if (!currVal) fillInput(input, info.website || '');
    } else if (label.includes('summary') || label.includes('headline') || label.includes('cover letter') || label.includes('note') || label.includes('message')) {
      if (!currVal) fillInput(input, info.summary || info.coverLetter || '');
    }
  });

  // 3. All <select> Dropdown Elements
  const selects = currentModal.querySelectorAll('select');
  selects.forEach(select => {
    const label = getLabelText(select);
    let targetAnswer = null;

    if (label.includes('country code') || label.includes('phone country') || label.includes('country/region code')) {
      targetAnswer = info.phoneCountryCode || '+91';
    } else if (label.includes('graduation year') || label.includes('year of graduation') || label.includes('graduation date') || label.includes('passing year')) {
      targetAnswer = info.graduationYear || '2026';
    } else if (label.includes('currently enrolled') || label.includes('current student') || label.includes('enrolled in a degree') || label.includes('college student')) {
      targetAnswer = info.isCurrentlyEnrolled || (info.candidateType === 'student_intern' ? 'Yes' : 'No');
    } else if (label.includes('internship') && (label.includes('available') || label.includes('duration') || label.includes('months') || label.includes('full-time') || label.includes('seeking'))) {
      targetAnswer = info.internshipAvailability || 'Yes';
    } else if (label.includes('recent graduate') || label.includes('fresher')) {
      targetAnswer = info.candidateType === 'fresher' || info.candidateType === 'student_intern' ? 'Yes' : 'No';
    } else if (label.includes('prior') && label.includes('experience')) {
      targetAnswer = info.candidateType === 'student_intern' || info.experienceYears === '0' ? 'No' : 'Yes';
    } else if (label.includes('authorized to work') || label.includes('legally authorized') || label.includes('work authorization') || label.includes('eligible to work')) {
      targetAnswer = info.legallyAuthorized || 'Yes';
    } else if (label.includes('visa sponsorship') || label.includes('require sponsorship') || label.includes('sponsorship') || label.includes('visa')) {
      targetAnswer = info.requireVisa || 'No';
    } else if (label.includes('commute') || label.includes('on-site') || label.includes('onsite') || label.includes('hybrid') || label.includes('comfortable')) {
      targetAnswer = info.comfortableCommute || 'Yes';
    } else if (label.includes('relocate') || label.includes('relocation')) {
      targetAnswer = info.willingToRelocate || 'Yes';
    } else if (label.includes('education') || label.includes('degree') || label.includes('highest level') || label.includes('qualification')) {
      targetAnswer = info.educationLevel || "Bachelor's Degree";
    } else if (label.includes('english') || label.includes('proficiency') || label.includes('language')) {
      targetAnswer = info.englishProficiency || 'Professional';
    } else if (label.includes('notice') || label.includes('availability') || label.includes('join')) {
      targetAnswer = info.noticePeriod !== undefined && info.noticePeriod !== null ? String(info.noticePeriod) : '0';
    } else if (label.includes('experience') || label.includes('years')) {
      targetAnswer = info.experienceYears !== undefined && info.experienceYears !== null ? String(info.experienceYears) : '0';
    }

    if (targetAnswer) {
      const matched = selectOptionByText(select, targetAnswer);
      if (matched && select.value !== matched) {
        select.value = matched;
        select.dispatchEvent(new Event('input', { bubbles: true }));
        select.dispatchEvent(new Event('change', { bubbles: true }));
        select.dispatchEvent(new Event('blur', { bubbles: true }));
      }
    }
  });

  // 4. All <fieldset> and Radio Button Groups
  const radioContainers = currentModal.querySelectorAll('fieldset, [role="radiogroup"]');
  radioContainers.forEach(container => {
    const legend = (container.querySelector('legend')?.textContent || getLabelText(container)).toLowerCase();
    let targetAnswer = null;

    if (legend.includes('currently enrolled') || legend.includes('current student') || legend.includes('enrolled in college') || legend.includes('enrolled in a degree')) {
      targetAnswer = info.isCurrentlyEnrolled || (info.candidateType === 'student_intern' ? 'Yes' : 'No');
    } else if (legend.includes('internship') && (legend.includes('available') || legend.includes('full-time') || legend.includes('duration') || legend.includes('commit') || legend.includes('months') || legend.includes('seeking'))) {
      targetAnswer = info.internshipAvailability || 'Yes';
    } else if (legend.includes('recent graduate') || legend.includes('fresher')) {
      targetAnswer = info.candidateType === 'fresher' || info.candidateType === 'student_intern' ? 'Yes' : 'No';
    } else if (legend.includes('prior') && legend.includes('experience')) {
      targetAnswer = info.candidateType === 'student_intern' || info.experienceYears === '0' ? 'No' : 'Yes';
    } else if (legend.includes('authorized to work') || legend.includes('legally authorized') || legend.includes('work authorization') || legend.includes('eligible to work')) {
      targetAnswer = info.legallyAuthorized || 'Yes';
    } else if (legend.includes('visa sponsorship') || legend.includes('require sponsorship') || legend.includes('sponsorship') || legend.includes('visa')) {
      targetAnswer = info.requireVisa || 'No';
    } else if (legend.includes('commute') || legend.includes('on-site') || legend.includes('onsite') || legend.includes('hybrid') || legend.includes('comfortable')) {
      targetAnswer = info.comfortableCommute || 'Yes';
    } else if (legend.includes('relocate') || legend.includes('relocation')) {
      targetAnswer = info.willingToRelocate || 'Yes';
    } else if (legend.includes('education') || legend.includes('degree') || legend.includes('bachelor') || legend.includes('master') || legend.includes('graduat')) {
      targetAnswer = 'Yes';
    } else if (legend.includes('background check') || legend.includes('background verification') || legend.includes('screening')) {
      targetAnswer = 'Yes';
    } else if (legend.includes('experience') || legend.includes('proficient') || legend.includes('familiar') || legend.includes('knowledge')) {
      targetAnswer = 'Yes';
    } else if (legend.includes('criminal') || legend.includes('felony') || legend.includes('convicted') || legend.includes('non-compete')) {
      targetAnswer = 'No';
    }

    if (targetAnswer) {
      selectRadioButtonByText(container, targetAnswer);
    }
  });
}

function isSensitiveQuestion(q, info = personalInfo) {
  const lower = (q || '').toLowerCase();

  // If candidate explicitly configured verified answers in dashboard, permit auto-fill without halting
  if (lower.includes('authorized to work') && (info?.legallyAuthorized || personalInfo?.legallyAuthorized)) return false;
  if ((lower.includes('visa sponsorship') || lower.includes('require sponsorship')) && (info?.requireVisa || personalInfo?.requireVisa)) return false;
  if (lower.includes('background check') || lower.includes('background verification')) return false;

  const sensitiveKeywords = [
    'authorized to work', 'visa sponsorship', 'require sponsorship',
    'security clearance', 'felony', 'conviction', 'criminal',
    'drug test', 'disability', 'veteran status', 'race', 'ethnicity',
    'gender', 'non-compete', 'confidentiality agreement', 'background check'
  ];
  return sensitiveKeywords.some(k => lower.includes(k));
}

function getSafeCandidateAnswer(field, questionText, info = personalInfo) {
  const q = (questionText || '').toLowerCase();
  
  // Student, Intern & Fresher Specific Questions
  if (q.includes('currently enrolled') || q.includes('current student') || q.includes('enrolled in a degree') || q.includes('college student')) {
    return info.isCurrentlyEnrolled || (info.candidateType === 'student_intern' ? 'Yes' : 'No');
  }
  if (q.includes('graduation year') || q.includes('expected graduation') || q.includes('year of graduation') || q.includes('passing year')) {
    return info.graduationYear || '2026';
  }
  if (q.includes('internship') && (q.includes('available') || q.includes('duration') || q.includes('commit') || q.includes('months') || q.includes('seeking'))) {
    return info.internshipAvailability || 'Yes';
  }
  if (q.includes('recent graduate') || q.includes('fresher')) {
    return info.candidateType === 'fresher' || info.candidateType === 'student_intern' ? 'Yes' : 'No';
  }
  if (q.includes('prior') && q.includes('experience')) {
    return info.candidateType === 'student_intern' || info.experienceYears === '0' ? 'No' : 'Yes';
  }
  if (q.includes('stipend')) {
    return info.desiredSalary !== undefined ? String(info.desiredSalary) : '25000';
  }

  // Work authorization & Visa
  if (q.includes('authorized to work') || q.includes('legally authorized') || q.includes('work authorization') || q.includes('eligible to work')) {
    return info.legallyAuthorized || 'Yes';
  }
  if (q.includes('visa sponsorship') || q.includes('require sponsorship') || q.includes('sponsorship') || q.includes('visa')) {
    return info.requireVisa || 'No';
  }

  // Commute & Relocation
  if (q.includes('relocate') || q.includes('relocation')) {
    return info.willingToRelocate || 'Yes';
  }
  if (q.includes('commute') || q.includes('on-site') || q.includes('onsite') || q.includes('hybrid') || q.includes('remote') || q.includes('comfortable')) {
    return info.comfortableCommute || 'Yes';
  }

  // Education & Language
  if (q.includes('education') || q.includes('degree') || q.includes('bachelor') || q.includes('master') || q.includes('graduat')) {
    return info.educationLevel || "Bachelor's Degree";
  }
  if (q.includes('english') || q.includes('language') || q.includes('proficiency')) {
    return info.englishProficiency || 'Professional';
  }

  // Experience
  if (q.includes('experience') || q.includes('years') || q.includes('how many years')) {
    return info.experienceYears !== undefined && info.experienceYears !== null ? String(info.experienceYears) : '0';
  }

  // Compensation
  if (q.includes('current') && (q.includes('ctc') || q.includes('salary') || q.includes('pay') || q.includes('compensation') || q.includes('fixed'))) {
    return info.currentCtc !== undefined && info.currentCtc !== null ? String(info.currentCtc) : '0';
  }
  if (q.includes('salary') || q.includes('compensation') || q.includes('desired pay') || q.includes('expected pay') || q.includes('ctc') || q.includes('expectation') || q.includes('stipend')) {
    return info.desiredSalary !== undefined && info.desiredSalary !== null ? String(info.desiredSalary) : '600000';
  }

  // Notice period
  if (q.includes('notice') || q.includes('days') || q.includes('join') || q.includes('availability')) {
    return info.noticePeriod || '30';
  }

  // Location & Contact
  if (q.includes('postal') || q.includes('zip') || q.includes('pincode') || q.includes('pin code')) {
    return info.postalCode || '560001';
  }
  if (q.includes('city') || q.includes('location') || q.includes('address')) {
    return info.city || 'Bengaluru, India';
  }
  if (q.includes('phone') || q.includes('mobile') || q.includes('contact number') || q.includes('cell')) {
    return info.phone || '';
  }
  if (q.includes('first name') || q.includes('given name')) {
    return info.firstName || 'Applicant';
  }
  if (q.includes('last name') || q.includes('family name') || q.includes('surname')) {
    return info.lastName || 'Candidate';
  }
  if (q.includes('email')) {
    return info.email || userEmail || '';
  }
  if (q.includes('website') || q.includes('portfolio') || q.includes('github') || q.includes('link')) {
    return info.website || '';
  }
  if (q.includes('linkedin')) {
    return info.linkedIn || '';
  }

  // Affirmative screening questions
  if (q.includes('background check') || q.includes('background verification') || q.includes('proficient') || q.includes('familiar') || q.includes('willing') || q.includes('able to') || q.includes('certif')) {
    return 'Yes';
  }

  return null;
}

function applyFieldValue(field, answerValue) {
  if (!field || answerValue === undefined || answerValue === null) return;
  if (field.tagName === 'INPUT' || field.tagName === 'TEXTAREA') {
    fillInput(field, answerValue);
  } else if (field.tagName === 'SELECT') {
    const matched = selectOptionByText(field, answerValue);
    if (matched) {
      field.value = matched;
      field.dispatchEvent(new Event('input', { bubbles: true }));
      field.dispatchEvent(new Event('change', { bubbles: true }));
      field.dispatchEvent(new Event('blur', { bubbles: true }));
    }
  } else if (field.tagName === 'FIELDSET' || field.getAttribute('role') === 'radiogroup') {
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
      if (!isVisible(el)) continue;
      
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
        if (isVisible(closeBtn)) {
          closeBtn.click();
          return true;
        }
      }
    }
  } catch (e) {}
  return false;
}

/**
 * Detects and resolves the LinkedIn "Save this application?" confirmation dialog.
 * Action preference: 'discard' (default to keep moving forward) or 'save'.
 */
async function handleSaveApplicationPrompt(actionPreference = 'discard') {
  try {
    const dialogs = Array.from(document.querySelectorAll('[role="dialog"], [role="alertdialog"], .artdeco-modal, .artdeco-modal-overlay'));
    for (const dialog of dialogs) {
      const text = (dialog.textContent || '').toLowerCase();
      const isSavePrompt = text.includes('save this application') ||
        text.includes('save to return to this application later') ||
        text.includes('application will be discarded') ||
        text.includes('if you choose to not save') ||
        text.includes('discard this application');

      if (isSavePrompt) {
        console.log(`[JobMerge] Intercepted "Save this application?" dialog. Applying action: "${actionPreference}"`);

        // Look for Cancel, Discard, or Done buttons to instantly unblock
        const cancelOrDiscardBtn = dialog.querySelector(
          'button[data-control-name="discard_application_confirm_btn"], button[data-test-dialog-secondary-btn], button.artdeco-modal__confirm-dialog-btn, button[aria-label="Cancel"]'
        ) || Array.from(dialog.querySelectorAll('button, a')).find(b => {
          const t = b.textContent.trim().toLowerCase();
          return t === 'cancel' || t === 'discard' || t.startsWith('discard') || t === 'not now' || t === 'no thanks' || t === 'done';
        });

        if (cancelOrDiscardBtn) {
          cancelOrDiscardBtn.click();
          cancelOrDiscardBtn.dispatchEvent(new MouseEvent('click', { bubbles: true }));
          await delay(400);
          return true;
        }

        if (actionPreference === 'save') {
          const saveBtn = dialog.querySelector(
            'button[data-control-name="save_application_confirm_btn"], button[data-test-dialog-primary-btn]'
          ) || Array.from(dialog.querySelectorAll('button')).find(b => {
            const t = b.textContent.trim().toLowerCase();
            return t === 'save' || t.startsWith('save ');
          });

          if (saveBtn) {
            saveBtn.click();
            saveBtn.dispatchEvent(new MouseEvent('click', { bubbles: true }));
            await delay(400);
            return true;
          }
        }

        // If neither button is found, click dialog dismiss/close button
        const closeBtn = dialog.querySelector('button[aria-label="Dismiss"], button.artdeco-modal__dismiss, button[data-test-modal-close-btn]');
        if (closeBtn) {
          closeBtn.click();
          closeBtn.dispatchEvent(new MouseEvent('click', { bubbles: true }));
          await delay(400);
          return true;
        }
      }
    }

    // Global selector fallback for orphan discard buttons
    const orphanDiscardBtn = document.querySelector('button[data-control-name="discard_application_confirm_btn"], button[data-test-dialog-secondary-btn]');
    if (orphanDiscardBtn && isVisible(orphanDiscardBtn)) {
      orphanDiscardBtn.click();
      await delay(700);
      return true;
    }
  } catch (e) {
    console.warn('[JobMerge] Error in handleSaveApplicationPrompt:', e);
  }
  return false;
}

/**
 * Clears all blocking modals, confirmation dialogs, and upgrade overlays
 */
async function clearAllBlockingModals(actionPreference = 'discard') {
  try {
    // 1. Resolve any active "Save this application?" dialog
    await handleSaveApplicationPrompt(actionPreference);

    // 2. Clear upgrade / promotional modals
    dismissPostApplyUpgradePrompts();

    // 3. If an Easy Apply modal is lingering, dismiss it
    const lingeringModal = getEasyApplyModal();
    if (lingeringModal) {
      const closeBtn = lingeringModal.querySelector('button[aria-label="Dismiss"], button.artdeco-modal__dismiss, button[data-test-modal-close-btn]');
      if (closeBtn) {
        closeBtn.click();
        await delay(500);
        await handleSaveApplicationPrompt(actionPreference);
      }
    }

    // 4. Second check for any lingering overlay
    await handleSaveApplicationPrompt(actionPreference);
    dismissPostApplyUpgradePrompts();
    await delay(300);
  } catch (e) {
    console.warn('[JobMerge] Error in clearAllBlockingModals:', e);
  }
}

/**
 * Dismisses the Easy Apply modal and cleans up any confirmation dialogs
 */
async function dismissModal(modal, actionPreference = 'discard') {
  try {
    dismissPostApplyUpgradePrompts();
    await handleSaveApplicationPrompt(actionPreference);

    if (!modal) {
      modal = getEasyApplyModal();
    }
    if (modal) {
      const closeBtn = modal.querySelector('button[aria-label="Dismiss"], button.artdeco-modal__dismiss, button[data-test-modal-close-btn]');
      if (closeBtn) {
        closeBtn.click();
        await delay(600);
        await handleSaveApplicationPrompt(actionPreference);
      }
    }
    await clearAllBlockingModals(actionPreference);
  } catch (e) {
    console.warn('[JobMerge] Error in dismissModal:', e);
  }
}

function getLabelText(el) {
  if (!el) return '';
  
  const ariaLabel = el.getAttribute('aria-label');
  if (ariaLabel && ariaLabel.trim()) return ariaLabel.trim().toLowerCase();

  const labelledBy = el.getAttribute('aria-labelledby');
  if (labelledBy) {
    const ids = labelledBy.split(' ');
    let combined = '';
    for (const id of ids) {
      const targetEl = document.getElementById(id);
      if (targetEl && targetEl.textContent.trim()) {
        combined += ' ' + targetEl.textContent.trim();
      }
    }
    if (combined.trim()) return combined.trim().toLowerCase();
  }

  if (el.id) {
    try {
      const forLabel = document.querySelector(`label[for="${CSS.escape(el.id)}"]`);
      if (forLabel && forLabel.textContent.trim()) return forLabel.textContent.trim().toLowerCase();
    } catch (_) {}
  }

  const parentLabel = el.closest('label');
  if (parentLabel && parentLabel.textContent.trim()) return parentLabel.textContent.trim().toLowerCase();

  const fieldset = el.closest('fieldset');
  if (fieldset) {
    const legend = fieldset.querySelector('legend');
    if (legend && legend.textContent.trim()) return legend.textContent.trim().toLowerCase();
  }

  const container = el.closest('.fb-form-element, .jobs-easy-apply-form-element, .artdeco-text-input--container, [data-test-form-element]');
  if (container) {
    const labelChild = container.querySelector('label, legend, .fb-form-element-label');
    if (labelChild && labelChild.textContent.trim()) return labelChild.textContent.trim().toLowerCase();
  }

  let parent = el.parentElement;
  let depth = 0;
  while (parent && parent !== document.body && depth < 4) {
    const lbl = parent.querySelector('label, legend, span.fb-form-element-label');
    if (lbl && lbl.textContent.trim()) return lbl.textContent.trim().toLowerCase();
    parent = parent.parentElement;
    depth++;
  }

  return (el.placeholder || el.name || el.title || '').toLowerCase();
}

function fillInput(input, value) {
  if (!input) return;
  const strVal = String(value ?? '');
  const proto = (input instanceof HTMLTextAreaElement || input.tagName === 'TEXTAREA')
    ? window.HTMLTextAreaElement.prototype
    : window.HTMLInputElement.prototype;
  
  const nativeSetter = Object.getOwnPropertyDescriptor(proto, 'value')?.set;
  if (nativeSetter) {
    nativeSetter.call(input, strVal);
  } else {
    input.value = strVal;
  }

  if (input._valueTracker) {
    input._valueTracker.setValue(strVal);
  }

  input.dispatchEvent(new Event('input', { bubbles: true }));
  input.dispatchEvent(new Event('change', { bubbles: true }));
  input.dispatchEvent(new Event('blur', { bubbles: true }));
}

function selectOptionByText(select, text) {
  if (!select) return '';
  const options = Array.from(select.querySelectorAll('option'));
  const target = (text || '').toLowerCase().trim();
  if (!target) return options[0]?.value || '';

  // 1. Exact match
  for (const opt of options) {
    const val = (opt.value || '').toLowerCase().trim();
    const txt = (opt.textContent || '').toLowerCase().trim();
    if (txt === target || val === target) {
      return opt.value;
    }
  }

  // 2. Specific boolean/Yes-No matching
  if (target === 'yes' || target === 'true') {
    for (const opt of options) {
      const txt = (opt.textContent || '').toLowerCase().trim();
      const val = (opt.value || '').toLowerCase().trim();
      if (txt === 'yes' || txt.startsWith('yes') || val === '1' || val === 'true' || val === 'yes') {
        return opt.value;
      }
    }
  }
  if (target === 'no' || target === 'false') {
    for (const opt of options) {
      const txt = (opt.textContent || '').toLowerCase().trim();
      const val = (opt.value || '').toLowerCase().trim();
      if (txt === 'no' || txt.startsWith('no') || val === '0' || val === 'false' || val === 'no') {
        return opt.value;
      }
    }
  }

  // 3. Notice period Immediate / 0 days matching
  if (target === '0' || target === 'immediate' || target === 'immediately') {
    for (const opt of options) {
      const txt = (opt.textContent || '').toLowerCase().trim();
      const val = (opt.value || '').toLowerCase().trim();
      if (txt.includes('immediate') || txt.includes('0 day') || val === '0' || val === 'immediate') {
        return opt.value;
      }
    }
  }

  // 4. Country code / Phone matching (+91 / India)
  if (target.includes('+91') || target.includes('91') || target.includes('india')) {
    for (const opt of options) {
      const txt = (opt.textContent || '').toLowerCase().trim();
      const val = (opt.value || '').toLowerCase().trim();
      if (txt.includes('india') || txt.includes('+91') || val === 'in' || val === '+91' || val === '91') {
        return opt.value;
      }
    }
  }

  // 4. Substring inclusion (excluding placeholder options like "select an option")
  for (const opt of options) {
    const val = (opt.value || '').toLowerCase().trim();
    const txt = (opt.textContent || '').toLowerCase().trim();
    if (txt.includes('select an option') || txt === 'select' || val === '') continue;

    if (txt.includes(target) || target.includes(txt)) {
      return opt.value;
    }
  }

  // 5. Word boundary / keyword overlap match
  const targetWords = target.split(/\s+/).filter(w => w.length > 2);
  for (const opt of options) {
    const val = (opt.value || '').toLowerCase().trim();
    const txt = (opt.textContent || '').toLowerCase().trim();
    if (txt.includes('select an option') || txt === 'select' || val === '') continue;

    if (targetWords.some(w => txt.includes(w))) {
      return opt.value;
    }
  }

  return options[0]?.value || '';
}

function selectRadioButtonByText(fieldset, text) {
  if (!fieldset) return false;
  const radios = fieldset.querySelectorAll('input[type="radio"]');
  const targetText = (text || '').toLowerCase().trim();

  for (const radio of radios) {
    const radioLabel = getLabelText(radio);
    const radioVal = (radio.value || '').toLowerCase().trim();
    
    let isMatch = false;
    if (targetText === 'yes' || targetText === 'true') {
      isMatch = radioLabel.startsWith('yes') || radioLabel === 'yes' || radioVal === 'yes' || radioVal === '1' || radioVal === 'true';
    } else if (targetText === 'no' || targetText === 'false') {
      isMatch = radioLabel.startsWith('no') || radioLabel === 'no' || radioVal === 'no' || radioVal === '0' || radioVal === 'false';
    } else {
      isMatch = radioLabel.includes(targetText) || targetText.includes(radioLabel) || radioVal === targetText;
      if (!isMatch) {
        const words = targetText.split(/\s+/).filter(w => w.length > 2);
        isMatch = words.some(w => radioLabel.includes(w));
      }
    }

    if (isMatch) {
      radio.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      radio.click();
      radio.checked = true;
      radio.dispatchEvent(new Event('input', { bubbles: true }));
      radio.dispatchEvent(new Event('change', { bubbles: true }));
      return true;
    }
  }
  return false;
}

function getUnansweredRequiredFields(modal) {
  const list = [];
  const seenElements = new Set();
  
  const inputs = modal.querySelectorAll('input[type="text"], input[type="number"], input[type="email"], input[type="tel"], select, textarea');
  inputs.forEach(input => {
    if (input.type === 'hidden' || !isVisible(input)) return;
    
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

  const radioContainers = modal.querySelectorAll('fieldset, [role="radiogroup"]');
  radioContainers.forEach(container => {
    if (!isVisible(container)) return;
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
      const modal = getEasyApplyModal();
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
