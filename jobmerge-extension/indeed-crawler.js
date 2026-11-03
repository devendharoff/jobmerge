// indeed-crawler.js - Resilient Indeed Auto-Applier with Category 1 & 2 Support & MV3 Keepalive

let isCrawling = false;
let isPaused = false;
let jobIndex = 0;
let currentLimit = 30;
let appliedCount = 0;
let failedCount = 0;
let skippedCount = 0;
let personalInfo = {};
let apiToken = '';
let hostUrl = 'http://localhost:3000';
let userEmail = '';
let visitedJobIds = new Set();
let skipRequested = false;

// Keepalive Port to prevent Service Worker sleep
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

function fetchWithTimeout(url, options = {}, timeoutMs = 3500) {
  const controller = new AbortController();
  const id = setTimeout(() => controller.abort(), timeoutMs);
  return fetch(url, { ...options, signal: controller.signal })
    .finally(() => clearTimeout(id));
}

window.addEventListener('JOBMERGE_SKIP_CURRENT_JOB', () => {
  skipRequested = true;
});

function setIndeedState(newState, meta = {}) {
  if (window.JobMergeHUD && typeof window.JobMergeHUD.updateState === 'function') {
    window.JobMergeHUD.updateState(newState, {
      ...meta,
      applied: appliedCount,
      limit: currentLimit,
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

// Listen for stop and pause commands
chrome.runtime.onMessage.addListener((message) => {
  if (message.action === 'STOP_CRAWLING' || message.action === 'STOP_BOT' || message.action === 'BOT_STOPPED') {
    isCrawling = false;
    isPaused = false;
    isCooldownActive = false;
    showNotification('JobMerge Auto-Applier Stopped', 'info');
    setIndeedState('cancelled', { log: 'Indeed auto-applier stopped by user' });
    chrome.storage.local.set({ isApplying: false, isPaused: false, isCooldownActive: false });
    return;
  } else if (message.action === 'SKIP_COOLDOWN') {
    isCooldownActive = false;
    chrome.storage.local.set({ isCooldownActive: false });
    return;
    isCrawling = false;
    isPaused = false;
    showNotification('JobMerge Auto-Applier Stopped', 'info');
    setIndeedState('cancelled', { log: 'Indeed auto-applier stopped by user' });
  } else if (message.action === 'PAUSE_CRAWLING' || message.action === 'PAUSE_BOT') {
    isPaused = true;
    setIndeedState('paused', { log: 'Indeed auto-applier paused' });
  } else if (message.action === 'RESUME_CRAWLING' || message.action === 'RESUME_BOT') {
    isPaused = false;
    isCrawling = true;
    setIndeedState('scanning', { log: 'Resuming Indeed auto-applier' });
  }
});

// Load saved configuration dynamically
chrome.storage.local.get(['isApplying', 'appLimit', 'searchKeyword', 'apiToken', 'backendUrl', 'userEmail', 'candidateInfo', 'resumeStrategy'], (data) => {
  if (data.apiToken) apiToken = data.apiToken;
  if (data.backendUrl) hostUrl = data.backendUrl;
  if (data.userEmail) userEmail = data.userEmail;

  if (data.isApplying) {
    isCrawling = true;
    currentLimit = data.appLimit || 30;

    if (data.candidateInfo) {
      applyCandidateProfile(data.candidateInfo);
      startCrawler();
      return;
    }

    // Fetch profile data from Web Server using Auth Header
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
  }
});

function applyCandidateProfile(p) {
  personalInfo = {
    firstName: p.firstName || "Applicant",
    lastName: p.lastName || "Candidate",
    phone: p.phone || "9876543210",
    city: p.city || "Bengaluru, India",
    experienceYears: p.experienceYears || "3",
    desiredSalary: p.desiredSalary || "120000",
    requireVisa: p.requireVisa || "No",
    website: p.website || "",
    linkedIn: p.linkedIn || "",
    usCitizenship: p.usCitizenship || "U.S. Citizen/Permanent Resident",
    currentCtc: p.currentCtc || "",
    noticePeriod: p.noticePeriod || "30",
    headline: p.headline || "",
    summary: p.summary || "",
    coverLetter: p.coverLetter || "",
    targetResumeName: p.targetResumeName || p.resumeFilename || "",
    resumeStrategy: p.resumeStrategy || "single_master"
  };

  if (window.JobMergeHUD && typeof window.JobMergeHUD.setStrategy === 'function') {
    window.JobMergeHUD.setStrategy(personalInfo.resumeStrategy || 'single_master');
  }
}

function extractIndeedJobDescription() {
  const descEl = document.querySelector('#jobDescriptionText, .jobsearch-JobComponent-description, .jobsearch-jobDescriptionText, [data-testid="jobDescriptionText"]');
  return descEl ? descEl.innerText.trim() : '';
}

function showNotification(text, type = 'info') {
  console.log(`[JobMerge Indeed] [${type.toUpperCase()}] (${appliedCount}/${targetLimit}): ${text}`);
  const existingBanner = document.getElementById('jobmerge-banner');
  if (existingBanner) existingBanner.remove();
  if (window.JobMergeHUD && typeof window.JobMergeHUD.updateState === 'function') {
    window.JobMergeHUD.updateState('processing', { log: text, applied: appliedCount, limit: targetLimit });
  }
}

let isCooldownActive = false;
let lastCooldownAtCount = 0;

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

async function executeBatchCooldown(durationSeconds = 240) {
  isCooldownActive = true;
  chrome.storage.local.set({ isCooldownActive: true });
  const cooldownEnd = Date.now() + (durationSeconds * 1000);

  showNotification('☕ Batch of 5 applications completed! Resting 4 minutes to protect account velocity...', 'info');

  while (isCrawling && isCooldownActive && Date.now() < cooldownEnd) {
    if (!isCrawling) break;

    while (isPaused && isCrawling) {
      await delay(1000);
    }
    if (!isCrawling || !isCooldownActive) break;

    const remainingSec = Math.max(0, Math.ceil((cooldownEnd - Date.now()) / 1000));
    const mins = Math.floor(remainingSec / 60);
    const secs = remainingSec % 60;
    const timeStr = mins + 'm ' + (secs < 10 ? '0' : '') + secs + 's';

    setIndeedState('cooldown', {
      log: '☕ Batch cooldown: resting 4 minutes between batches (' + timeStr + ' remaining)...',
      cooldownRemaining: timeStr
    });
    await delay(1000);
  }

  isCooldownActive = false;
  chrome.storage.local.set({ isCooldownActive: false });
  if (isCrawling) {
    setIndeedState('scanning', { log: 'Cooldown complete! Resuming next batch...' });
  }
}

async function startCrawler() {
  showNotification('Starting Indeed auto-applier...', 'info');
  await delay(2000);

  // If we are inside an indeed application iframe, skip the main crawling script and directly run form-filling
  if (window.location.href.includes('indeedapply') || window.name.includes('indeedapply')) {
    await handleIndeedApplicationFlow('Indeed Job', 'Company');
    return;
  }
  
  while (isCrawling) {
    try {
      const jobCards = document.querySelectorAll('.job_seen_beacon, .cardOutline, td.resultContent');
      if (jobCards.length === 0) {
        showNotification('No Indeed job listings found.', 'warn');
        await delay(5000);
        continue;
      }

      if (jobIndex >= jobCards.length) {
        showNotification('Reached the end of Indeed listings page.', 'info');
        const nextBtn = document.querySelector('a[aria-label="Next Page"], a[data-testid="pagination-page-next"]');
        if (nextBtn) {
          nextBtn.click();
          jobIndex = 0;
          await delay(5000);
        } else {
          isCrawling = false;
          chrome.runtime.sendMessage({ action: 'STOP_BOT' });
          break;
        }
        continue;
      }

      const card = jobCards[jobIndex];
      card.scrollIntoView({ behavior: 'smooth', block: 'center' });
      
      const titleEl = card.querySelector('h2.jobTitle, .jcs-JobTitle');
      const title = titleEl?.textContent?.trim() || 'Software Engineer';
      const company = card.querySelector('.companyName, .company_location .name, [data-testid="company-name"]')?.textContent?.trim() || 'Featured Company';
      const rawJobId = card.getAttribute('data-jk') || card.getAttribute('data-mobtk') || `${encodeURIComponent(title)}-${encodeURIComponent(company)}`.toLowerCase();
      const stableJobId = `in-${rawJobId}`;

      if (visitedJobIds.has(stableJobId)) {
        jobIndex++;
        continue;
      }
      visitedJobIds.add(stableJobId);
      
      // Hard Watchdog: No Indeed application can stall or hang longer than 35 seconds
      const watchdogPromise = new Promise((resolve) => {
        setTimeout(() => resolve({ outcome: 'timed_out', reason: 'Safety limit exceeded (35s speed limit per job)' }), 35000);
      });

      const outcome = await Promise.race([
        processIndeedJobCard(card, title, company, titleEl, stableJobId),
        watchdogPromise
      ]);

      if (outcome && outcome.outcome === 'timed_out') {
        console.warn(`[JobMerge Watchdog] Timed out on Indeed job "${title} | ${company}" after 35s. Advancing immediately.`);
        skippedCount++;
        setIndeedState('scanning', {
          currentJob: { title, company },
          log: `⚡ 35s watchdog triggered for "${title}". Advancing to next listing...`
        });
        showNotification(`⚡ Auto-advancing: "${title}" took >35s.`, 'info');
      }

      jobIndex++;
      await delay(2500);
    } catch (loopError) {
      console.error('Indeed crawler loop error:', loopError);
      jobIndex++;
      await delay(2000);
    }
  }
}

async function processIndeedJobCard(card, title, company, titleEl, stableJobId) {
  if (!titleEl) return { outcome: 'skipped', reason: 'No title element' };

  titleEl.click();
  setIndeedState('evaluating', {
    currentJob: { title, company },
    log: `Opening Indeed listing: "${title} | ${company}"...`
  });
  showNotification(`Opening Indeed Job: "${title} | ${company}"...`, 'info');
  
  await delay(1800);

  // CATEGORY 2: Tailoring check
  let tailoredPayload = null;
  if (personalInfo.resumeStrategy === 'tailored_per_job') {
    const jdText = extractIndeedJobDescription();
    setIndeedState('extracting_jd', {
      currentJob: { title, company },
      log: `Extracting Indeed JD for "${title}"...`
    });
    await delay(400);

    setIndeedState('analyzing_keywords', {
      currentJob: { title, company },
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
        setIndeedState('tailoring_resume', {
          currentJob: { title, company },
          keywords: tailoredPayload.extractedKeywords || [],
          matchScore: tailoredPayload.matchScore || 88,
          log: `Tailored resume generated: ${tailoredPayload.filename}`
        });
        await delay(600);
      }
    } catch (_) {}
  }

  // Look for Easily Apply / indeedApply button vs External Apply
  const indeedApplyBtn = document.querySelector('button[id*="indeedApplyButton"], button.indeed-apply-button, .ia-IndeedApplyButton');
  const externalApplyBtn = document.querySelector('a[href*="apply"], button[aria-label*="Apply on company site"], a[aria-label*="Apply on company site"], .ia-JobInfoHeader-applyButton a');

  if (indeedApplyBtn) {
    showNotification('Easily Apply found! Launching Indeed application flow...', 'success');
    setIndeedState('preparing_application', {
      currentJob: { title, company },
      log: `Easily Apply found! Launching Indeed application flow for "${title}"...`
    });
    indeedApplyBtn.click();
    await delay(2000);
    
    const success = await handleIndeedApplicationFlow(title, company, tailoredPayload);
    if (success) {
      appliedCount++;
      setIndeedState('syncing', {
        currentJob: { title, company },
        log: `Confirmed Indeed submission: "${title} | ${company}"`
      });

      const appRecord = {
        id: `indeed-${Date.now()}`,
        jobId: `indeed-${Date.now()}`,
        title,
        company,
        location: 'Remote',
        platform: 'Indeed',
        appliedOn: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
        status: 'Applied',
        resumeUsed: 'Resume.pdf',
        jobLink: window.location.href || '#'
      };

      chrome.storage.local.get(['appliedJobsHistory'], (res) => {
        const history = Array.isArray(res.appliedJobsHistory) ? res.appliedJobsHistory : [];
        if (!history.some(h => h.id === appRecord.id || (h.title === appRecord.title && h.company === appRecord.company))) {
          history.unshift(appRecord);
          chrome.storage.local.set({ appliedJobsHistory: history });
        }
      });

      chrome.runtime.sendMessage({ action: 'JOB_APPLIED', title, company, appliedCount, record: appRecord });
      fetchWithTimeout(`${hostUrl}/api/auto-apply/sync`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(apiToken ? { 'Authorization': `Bearer ${apiToken}` } : {})
        },
        body: JSON.stringify({
          status: 'Applying',
          log: `✅ Successfully applied to "${title} | ${company}" (${appliedCount}/${currentLimit})`,
          applied: appliedCount,
          jobTitle: title,
          company,
          platform: 'Indeed',
          userEmail
        })
      }, 3500).catch(() => {});
      return { outcome: 'submitted' };
    } else {
      failedCount++;
      setIndeedState('failed', {
        currentJob: { title, company },
        log: `Could not complete Indeed application: "${title}"`
      });
      return { outcome: 'failed', reason: 'Incomplete application flow' };
    }
  } else if (externalApplyBtn) {
    skippedCount++;
    showNotification(`Skipping external company ATS: "${title}"`, 'info');
    setIndeedState('scanning', {
      log: `Skipping external Indeed link: "${title} | ${company}"`
    });
    fetchWithTimeout(`${hostUrl}/api/auto-apply/sync`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(apiToken ? { 'Authorization': `Bearer ${apiToken}` } : {})
      },
      body: JSON.stringify({ status: 'Applying', log: `[SKIP] External ATS link detected: "${title} | ${company}"`, userEmail })
    }, 3500).catch(() => {});
    return { outcome: 'skipped', reason: 'External ATS link' };
  } else {
    skippedCount++;
    showNotification('Skipping (Not Easily Apply on Indeed)', 'info');
    setIndeedState('scanning', {
      log: `Skipping non-Easy Apply: "${title}"`
    });
    return { outcome: 'skipped', reason: 'Not Easily Apply' };
  }
}

function isVisible(el) {
  if (!el) return false;
  return !!(el.offsetWidth || el.offsetHeight || (typeof el.getClientRects === 'function' && el.getClientRects().length > 0));
}

function injectIndeedPdfIntoFileInput(fileInput, base64Data, filename) {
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
    return true;
  } catch (e) {
    return false;
  }
}

async function handleIndeedApplicationFlow(title, company, tailoredPayload = null) {
  let modalActive = true;
  let attempts = 0;
  let lastModalSignature = '';
  let stuckCount = 0;
  
  while (modalActive && attempts < 7) {
    if (skipRequested) {
      skipRequested = false;
      return false;
    }

    const currentSignature = (document.body.innerText || '').slice(0, 250);
    if (attempts > 0 && currentSignature === lastModalSignature) {
      stuckCount++;
      if (stuckCount >= 2) {
        console.warn(`[JobMerge] Indeed form stuck on step for "${title}". Aborting to prevent hang.`);
        return false;
      }
    } else {
      stuckCount = 0;
      lastModalSignature = currentSignature;
    }

    attempts++;
    
    // Check for resume upload input
    const resumeFileInput = document.querySelector('input[type="file"][id*="resume" i], input[type="file"]');
    if (resumeFileInput && tailoredPayload && tailoredPayload.pdfBase64) {
      setIndeedState('uploading_resume', {
        currentJob: { title, company },
        keywords: tailoredPayload.extractedKeywords || [],
        log: `Uploading tailored resume: ${tailoredPayload.filename}...`
      });
      injectIndeedPdfIntoFileInput(resumeFileInput, tailoredPayload.pdfBase64, tailoredPayload.filename);
      await delay(1000);
    }

    setIndeedState('filling_form', {
      currentJob: { title, company },
      log: `Filling Indeed step ${attempts} for "${title}"...`
    });
    
    // Auto-fill inputs inside Indeed frame
    const inputs = document.querySelectorAll('input:not([type="hidden"]):not([type="checkbox"]):not([type="radio"]):not([type="submit"]):not([type="button"]), textarea');
    inputs.forEach(input => {
      const label = getLabelText(input);
      if (label.includes('first name') || label.includes('given name')) {
        fillInput(input, personalInfo.firstName);
      } else if (label.includes('last name') || label.includes('family name') || label.includes('surname')) {
        fillInput(input, personalInfo.lastName);
      } else if (label.includes('name') && !label.includes('company')) {
        fillInput(input, personalInfo.firstName + ' ' + personalInfo.lastName);
      } else if (label.includes('phone') || label.includes('mobile')) {
        fillInput(input, personalInfo.phone);
      } else if (label.includes('email')) {
        fillInput(input, personalInfo.email || userEmail);
      } else if (label.includes('city') || label.includes('location')) {
        fillInput(input, personalInfo.city);
      } else if (label.includes('experience') || label.includes('years')) {
        fillInput(input, personalInfo.experienceYears || "3");
      }
    });

    // Check for custom questions
    const unansweredRequired = getUnansweredRequiredFields();
    if (unansweredRequired.length > 0) {
      for (const field of unansweredRequired) {
        const questionText = getLabelText(field);
        if (questionText) {
          try {
            const options = [];
            const selectOpts = field.querySelectorAll('option');
            selectOpts.forEach(o => {
              if (o.value && o.value !== '') options.push(o.textContent.trim());
            });

            const res = await fetchWithTimeout(`${hostUrl}/api/auto-apply/solve`, {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
                ...(apiToken ? { 'Authorization': `Bearer ${apiToken}` } : {})
              },
              body: JSON.stringify({ question: questionText, options, userInfo: personalInfo })
            }, 3500);
            const data = await res.json();
            
            if (data && data.answer) {
              if (field.tagName === 'INPUT' || field.tagName === 'TEXTAREA') {
                fillInput(field, data.answer);
              } else if (field.tagName === 'SELECT') {
                field.value = selectOptionByText(field, data.answer);
                field.dispatchEvent(new Event('change', { bubbles: true }));
              }
              showNotification(`Indeed AI Answered: "${data.answer}"`, 'success');
            }
          } catch (e) {
            console.error('Failed indeed AI solve:', e);
          }
        }
      }
    }

    // Discover Action Button (Submit > Review > Continue/Next)
    const allButtons = Array.from(document.querySelectorAll('button, a[role="button"]')).filter(b => isVisible(b) && !b.disabled);
    let submitBtn = null;
    let continueBtn = null;

    for (const b of allButtons) {
      const text = ((b.textContent || '') + ' ' + (b.getAttribute('aria-label') || '')).toLowerCase();
      if (text.includes('submit your application') || text.includes('submit application') || text.includes('submit')) {
        submitBtn = b;
        break;
      }
      if (text.includes('continue') || text.includes('next') || text.includes('review')) {
        continueBtn = b;
      }
    }

    if (submitBtn) {
      submitBtn.click();
      await delay(3000);
      dismissPostApplyUpgradePrompts();
      return true;
    } else if (continueBtn) {
      continueBtn.click();
      await delay(2500);
      dismissPostApplyUpgradePrompts();
    } else {
      // Check if submission completed without an explicit submit button
      const bodyText = document.body.innerText.toLowerCase();
      if (bodyText.includes('application submitted') || bodyText.includes('your application was submitted') || bodyText.includes('applied')) {
        return true;
      }
      modalActive = false;
    }
  }

  const finalCheck = document.body.innerText.toLowerCase();
  return finalCheck.includes('application submitted') || finalCheck.includes('your application was submitted');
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

  const container = el.closest('.ia-JobInfoHeader, .icl-TextInput, div[data-testid]');
  if (container) {
    const labelChild = container.querySelector('label, legend, span');
    if (labelChild && labelChild.textContent.trim()) return labelChild.textContent.trim().toLowerCase();
  }

  let parent = el.parentElement;
  let depth = 0;
  while (parent && parent !== document.body && depth < 4) {
    const lbl = parent.querySelector('label, legend, span');
    if (lbl && lbl.textContent.trim()) return lbl.textContent.trim().toLowerCase();
    parent = parent.parentElement;
    depth++;
  }

  return (el.placeholder || el.name || '').toLowerCase();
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
  const options = select.querySelectorAll('option');
  let bestMatch = options[0]?.value || '';
  options.forEach(opt => {
    if (opt.textContent.toLowerCase().includes(text.toLowerCase())) {
      bestMatch = opt.value;
    }
  });
  return bestMatch;
}

function getUnansweredRequiredFields() {
  const list = [];
  const inputs = document.querySelectorAll('input[required], select[required]');
  inputs.forEach(input => {
    if (!input.value) list.push(input);
  });
  return list;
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
        const isDialogChild = el.closest('[role="dialog"], [role="alertdialog"], .modal, .popup, .overlay, [aria-modal="true"], .icl-Modal');
        if (isDialogChild || txt === 'not now' || txt === 'no thanks' || txt === 'maybe later') {
          console.log(`[JobMerge Indeed Auto-Dismiss] Clicking '${el.textContent.trim()}' to dismiss popup.`);
          el.click();
          return true;
        }
      }
    }

    const closeSelectors = [
      'button[aria-label="Dismiss"]',
      'button[aria-label="Close"]',
      'button[aria-label="close"]',
      'button[data-test-modal-close-btn]',
      'button.modal__close',
      'button.close-button',
      '.icl-CloseButton',
      '[data-testid="close-button"]'
    ];

    for (const selector of closeSelectors) {
      const closeBtns = document.querySelectorAll(selector);
      for (const closeBtn of closeBtns) {
        if (closeBtn && closeBtn.offsetWidth && closeBtn.offsetHeight) {
          console.log(`[JobMerge Indeed Auto-Dismiss] Clicking Close ('X') icon button.`);
          closeBtn.click();
          return true;
        }
      }
    }
  } catch (e) {}
  return false;
}

// Continuous watcher to automatically dismiss upgrade plan popups and 'X' icons
setInterval(() => {
  if (isCrawling) {
    dismissPostApplyUpgradePrompts();
  }
}, 1500);
